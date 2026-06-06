import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../services/api.js';
import { saveSession } from '../utils/storage.js';

function Login({ onLogin }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const loggedInUser = await loginUser({
        email: form.email.trim(),
        password: form.password,
      });

      const sessionUser = {
        id: loggedInUser.id,
        name: loggedInUser.name || loggedInUser.fullName,
        email: loggedInUser.email,
      };

      saveSession(sessionUser);
      onLogin(sessionUser);
      navigate('/products');
    } catch (apiError) {
      setError(apiError.message || 'Invalid email or password. Please register first if you do not have an account.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="auth-page section-wrap">
      <div className="auth-panel">
        <p className="eyebrow">Welcome back</p>
        <h1>Login to WatchStore</h1>
        <p className="muted">Access the product page, cart, and logout option after login.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div className="alert error">{error}</div>}

          <label>
            Email address
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={updateField}
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={updateField}
              placeholder="Enter password"
              minLength="6"
              required
            />
          </label>

          <button className="btn btn-primary full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="switch-link">
          New user? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </section>
  );
}

export default Login;
