import { useState } from 'react';
import { Link } from 'react-router-dom';
import { createProduct } from '../services/api.js';

const initialForm = {
  name: '',
  brand: '',
  category: 'Luxury Diver',
  price: '',
  stock: '',
  rating: '4.5',
  badge: '',
  movement: '',
  caseSize: '',
  waterResistance: '',
  description: '',
  image: '',
};

const categoryOptions = [
  'Luxury Diver',
  'Chronograph',
  'Sport Luxury',
  'Diver',
  'Automatic',
  'Fashion',
  'Smart Watch',
  'Luxury Dress',
  
];

function ProductForm({ onProductCreated }) {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: '', message: '' });
    setIsSubmitting(true);

    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        rating: Number(form.rating),
      };

      const savedProduct = await createProduct(payload);
      onProductCreated(savedProduct);
      setForm(initialForm);
      setStatus({
        type: 'success',
        message: 'Product saved in MongoDB successfully. It is now visible on the Products page.',
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Product could not be saved. Please check backend and MongoDB.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="section-wrap product-form-page">
      <div className="page-heading">
        <p className="eyebrow">Hidden product entry page</p>
        <h1>Add a watch product</h1>
        <p>
          This form is not visible in the website navigation. Open this URL directly whenever you want
          to add a new product to MongoDB.
        </p>
      </div>

      <div className="product-layout">
        <form className="panel product-form" onSubmit={handleSubmit}>
          <div className="form-title">
            <h2>Product details</h2>
            <p>All fields are required so the product card keeps the same premium styling.</p>
          </div>

          {status.message && <div className={`alert ${status.type}`}>{status.message}</div>}

          <div className="form-grid">
            <label>
              Watch name
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={updateField}
                placeholder="Rolex Submariner Date"
                required
              />
            </label>

            <label>
              Brand
              <input
                type="text"
                name="brand"
                value={form.brand}
                onChange={updateField}
                placeholder="Rolex"
                required
              />
            </label>

            <label>
              Category
              <select name="category" value={form.category} onChange={updateField} required>
                {categoryOptions.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Badge
              <input
                type="text"
                name="badge"
                value={form.badge}
                onChange={updateField}
                placeholder="Best Seller"
                required
              />
            </label>

            <label>
              Price ₹
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={updateField}
                placeholder="749000"
                min="1"
                required
              />
            </label>

            <label>
              Stock
              <input
                type="number"
                name="stock"
                value={form.stock}
                onChange={updateField}
                placeholder="12"
                min="0"
                required
              />
            </label>

            <label>
              Rating
              <input
                type="number"
                name="rating"
                value={form.rating}
                onChange={updateField}
                min="0"
                max="5"
                step="0.1"
                required
              />
            </label>

            <label>
              Movement
              <input
                type="text"
                name="movement"
                value={form.movement}
                onChange={updateField}
                placeholder="Automatic"
                required
              />
            </label>

            <label>
              Case size
              <input
                type="text"
                name="caseSize"
                value={form.caseSize}
                onChange={updateField}
                placeholder="41mm"
                required
              />
            </label>

            <label>
              Water resistance
              <input
                type="text"
                name="waterResistance"
                value={form.waterResistance}
                onChange={updateField}
                placeholder="300m"
                required
              />
            </label>
          </div>

          <label>
            Product image URL
            <input
              type="url"
              name="image"
              value={form.image}
              onChange={updateField}
              placeholder="https://images.unsplash.com/..."
              required
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={updateField}
              placeholder="Write a clean product description for the card."
              rows="5"
              required
            />
          </label>

          <button className="btn btn-primary full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving Product...' : 'Save Product to MongoDB'}
          </button>
        </form>

        <aside className="panel summary-panel">
          <p className="eyebrow">Direct URL only</p>
          <h2>Hidden form route</h2>
          <p>
            Use <strong>/add-product</strong> directly in the browser. This link is intentionally not
            shown in the header menu.
          </p>
          <Link className="btn btn-light full" to="/products">
            View Product Page
          </Link>
        </aside>
      </div>
    </section>
  );
}

export default ProductForm;
