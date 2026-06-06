import { useCallback, useEffect, useMemo, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import ProductForm from './pages/ProductForm.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Cart from './pages/Cart.jsx';
import { fetchProducts } from './services/api.js';
import {
  clearSession,
  getCart,
  getSession,
  saveCart,
} from './utils/storage.js';

function App() {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => getSession());
  const [products, setProducts] = useState([]);
  const [productsError, setProductsError] = useState('');
  const [isProductsLoading, setIsProductsLoading] = useState(true);
  const [cart, setCart] = useState(() => getCart());

  const loadProducts = useCallback(async () => {
    setIsProductsLoading(true);
    setProductsError('');

    try {
      const databaseProducts = await fetchProducts();
      setProducts(databaseProducts);
    } catch (error) {
      setProductsError(error.message || 'Backend API is not reachable.');
    } finally {
      setIsProductsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart],
  );

  const handleLogout = () => {
    clearSession();
    setUser(null);
    navigate('/login');
  };

  const handleProductCreated = (product) => {
    setProducts((currentProducts) => [product, ...currentProducts]);
  };

  const addToCart = (product) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === product.id);

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  const updateCartQuantity = (productId, type) => {
    setCart((currentCart) =>
      currentCart
        .map((item) => {
          if (item.id !== productId) return item;
          const nextQuantity = type === 'increase' ? item.quantity + 1 : item.quantity - 1;
          return { ...item, quantity: nextQuantity };
        })
        .filter((item) => item.quantity > 0),
    );
  };

  return (
    <div className="app-shell">
      <Navbar user={user} cartCount={cartCount} onLogout={handleLogout} />

      <main>
        <Routes>
          <Route path="/" element={<Home user={user} />} />
          <Route
            path="/products"
            element={
              <Products
                products={products}
                isLoading={isProductsLoading}
                error={productsError}
                onAddToCart={addToCart}
                onRetry={loadProducts}
              />
            }
          />
          <Route
            path="/add-product"
            element={<ProductForm onProductCreated={handleProductCreated} />}
          />
          <Route
            path="/cart"
            element={<Cart cart={cart} onUpdateQuantity={updateCartQuantity} />}
          />
          <Route
            path="/login"
            element={
              user ? <Navigate to="/products" replace /> : <Login onLogin={setUser} />
            }
          />
          <Route
            path="/register"
            element={
              user ? <Navigate to="/products" replace /> : <Register onRegister={setUser} />
            }
          />
          <Route
            path="*"
            element={
              <section className="section-wrap center-card">
                <p className="eyebrow">404</p>
                <h1>Page not found</h1>
                <p>The page you are opening does not exist in this WatchStore project.</p>
              </section>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
