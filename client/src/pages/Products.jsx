import { useMemo, useState } from 'react';

const baseCategories = ['All'];

function ProductVisual({ product }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (product.image && !imageFailed) {
    return (
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        onError={() => setImageFailed(true)}
      />
    );
  }

  return (
    <div className="generated-watch" aria-hidden="true">
      <div className="strap top-strap" />
      <div className="dial">
        <span className="tick t1" />
        <span className="tick t2" />
        <span className="tick t3" />
        <span className="small-hand" />
        <span className="long-hand" />
      </div>
      <div className="strap bottom-strap" />
    </div>
  );
}

function Products({ products, isLoading, error, onAddToCart, onRetry }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchText, setSearchText] = useState('');

  const categories = useMemo(() => {
    const productCategories = products.map((product) => product.category).filter(Boolean);
    return [...baseCategories, ...new Set(productCategories)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchText.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch =
        !normalizedSearch ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.brand.toLowerCase().includes(normalizedSearch) ||
        product.category.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [products, searchText, selectedCategory]);

  const totalStock = products.reduce((total, product) => total + Number(product.stock || 0), 0);
  const averageRating = products.length
    ? (products.reduce((total, product) => total + Number(product.rating || 0), 0) / products.length).toFixed(1)
    : '0.0';

  return (
    <section className="section-wrap products-page">
      <div className="catalog-hero panel">
        <div>
          <p className="eyebrow">Premium watch collection</p>
          <h1>Shop real watch-style products</h1>
          <p>
            Products shown here are fetched from MongoDB. Add a product from the hidden URL and it
            will appear here with the same premium card design.
          </p>
        </div>

        <div className="catalog-stats">
          <div>
            <strong>{products.length}</strong>
            <span>Products</span>
          </div>
          <div>
            <strong>{totalStock}</strong>
            <span>In stock</span>
          </div>
          <div>
            <strong>{averageRating}</strong>
            <span>Avg rating</span>
          </div>
        </div>
      </div>

      <div className="catalog-toolbar panel">
        <label className="search-box">
          Search watches
          <input
            type="search"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Search Rolex, Seiko, Chronograph..."
          />
        </label>

        <div className="category-tabs" aria-label="Watch categories">
          {categories.map((category) => (
            <button
              className={selectedCategory === category ? 'active' : ''}
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="panel empty-catalog">
          <h2>Loading products...</h2>
          <p>Please wait while products are fetched from MongoDB.</p>
        </div>
      ) : error ? (
        <div className="panel empty-catalog">
          <h2>Products could not be loaded</h2>
          <p>{error}</p>
          <button className="btn btn-primary" type="button" onClick={onRetry}>
            Retry
          </button>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="panel empty-catalog">
          <h2>No watches found</h2>
          <p>Try another search keyword, choose a different category, or add a new product from the hidden form URL.</p>
        </div>
      ) : (
        <div className="products-grid catalog-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <ProductVisual product={product} />
                <span className="product-badge">{product.badge}</span>
              </div>

              <div className="product-content">
                <div className="product-meta">
                  <span>{product.brand}</span>
                  <span>★ {product.rating}</span>
                </div>

                <h3>{product.name}</h3>
                <p>{product.description}</p>

                <div className="spec-grid">
                  <span>{product.movement}</span>
                  <span>{product.caseSize}</span>
                  <span>{product.waterResistance}</span>
                </div>

                <div className="product-bottom">
                  <strong>₹{Number(product.price).toLocaleString('en-IN')}</strong>
                  <span>{product.stock} in stock</span>
                </div>

                <button className="btn btn-primary full" type="button" onClick={() => onAddToCart(product)}>
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Products;
