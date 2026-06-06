import { Link } from 'react-router-dom';

function Cart({ cart, onUpdateQuantity }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="section-wrap cart-page">
      <div className="page-heading">
        <p className="eyebrow">Shopping cart</p>
        <h1>Your selected watches</h1>
        <p>Update quantity or remove items before checkout.</p>
      </div>

      {cart.length === 0 ? (
        <div className="panel empty-cart">
          <h2>Your cart is empty</h2>
          <p>Add products from the product page to see them here.</p>
          <Link className="btn btn-primary" to="/products">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list panel">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.brand} • ₹{Number(item.price).toLocaleString('en-IN')}</p>
                </div>

                <div className="quantity-control">
                  <button type="button" onClick={() => onUpdateQuantity(item.id, 'decrease')}>−</button>
                  <span>{item.quantity}</span>
                  <button type="button" onClick={() => onUpdateQuantity(item.id, 'increase')}>+</button>
                </div>

                <strong>₹{Number(item.price * item.quantity).toLocaleString('en-IN')}</strong>
              </div>
            ))}
          </div>

          <aside className="panel checkout-card">
            <p className="eyebrow">Order summary</p>
            <div className="summary-line">
              <span>Items</span>
              <strong>{cart.reduce((sum, item) => sum + item.quantity, 0)}</strong>
            </div>
            <div className="summary-line">
              <span>Total</span>
              <strong>₹{total.toLocaleString('en-IN')}</strong>
            </div>
            <button className="btn btn-primary full" type="button">
              Checkout Demo
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}

export default Cart;
