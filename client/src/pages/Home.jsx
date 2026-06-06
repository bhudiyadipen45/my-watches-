import { Link } from 'react-router-dom';

function Home({ user }) {
  return (
    <>
      <section className="hero-section section-wrap">
        <div className="hero-copy">
          <p className="eyebrow">Sell a Luxury Watch</p>
          <h1>Sell luxury watches with a clean and professional storefront.</h1>
         

          <div className="hero-actions">
            <Link className="btn btn-primary" to="/products">
              View Products
            </Link>
            {user ? (
              <Link className="btn btn-light" to="/cart">
                Open Cart
              </Link>
            ) : (
              <Link className="btn btn-light" to="/register">
                Create Account
              </Link>
            )}
          </div>

          <div className="stats-row">
            <div>
              <strong>AnyCategory</strong>
              <span>Product</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Trustable</span>
            </div>
            <div>
              <strong>Vintage</strong>
              <span>Product</span>
            </div>
          </div>
        </div>

        <div className="watch-hero-card" aria-label="Featured watch preview">
          <div className="watch-bezel">
            <div className="watch-face">
              <span className="watch-dot top" />
              <span className="watch-dot right" />
              <span className="watch-dot bottom" />
              <span className="watch-dot left" />
              <span className="hand hour" />
              <span className="hand minute" />
            </div>
          </div>
          <div className="feature-tag">New Collection</div>
          <h3>Rolex Submariner Date</h3>
          <p>Premium luxury diver styling with elegant steel finish and a bold black dial.</p>
        </div>
      </section>

      <section className="section-wrap feature-grid">
        {/* <article className="feature-card">
          <span>01</span>
          <h3>Register and login</h3>
          <p>Users can create an account, login, and logout with localStorage demo flow.</p>
        </article> */}
        {/* <article className="feature-card">
          <span>02</span>
          <h3>MongoDB product catalog</h3>
          <p>Browse premium watch products fetched from the backend database API.</p>
        </article> */}
        {/* <article className="feature-card">
          <span>03</span>
          <h3>Hidden product entry</h3>
          <p>Add products from a direct URL only, without showing the form in the main website menu.</p>
        </article> */}
      </section>
    </>
  );
}

export default Home;
