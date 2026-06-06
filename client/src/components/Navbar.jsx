import { NavLink, Link } from 'react-router-dom';

function Navbar({ user, cartCount, onLogout }) {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="WatchStore home">
        <span className="brand-mark">W</span>
        <span>
          <strong>WatchStore</strong>
          <small>Premium timepieces</small>
        </span>
      </Link>

      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/cart">Cart {cartCount > 0 && <span className="cart-pill">{cartCount}</span>}</NavLink>
      </nav>

      <div className="header-actions">
        {user ? (
          <>
            <span className="user-chip">Hi, {user.name}</span>
            <button className="btn btn-ghost" type="button" onClick={onLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink className="btn btn-ghost" to="/login">
              Login
            </NavLink>
            <NavLink className="btn btn-primary" to="/register">
              Register
            </NavLink>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;
