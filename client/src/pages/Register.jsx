import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { saveSession } from '../utils/storage.js';

const API_URL = 'http://localhost:5000/api/users';

function Register({ onRegister }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    const fullName = form.name.trim();
    const email = form.email.trim().toLowerCase();
    const password = form.password;

    if (!fullName || !email || !password) {
      setError('Name, email and password are required.');
      return;
    }

    if (password !== form.confirmPassword) {
      setError('Password and confirm password must be the same.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName,
          email,
          password,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || result.success === false) {
        throw new Error(result.message || 'Registration failed. User was not saved in MongoDB.');
      }

      if (!result.data?._id && !result.data?.id) {
        throw new Error('MongoDB did not return saved user data. Please check server response.');
      }

      const savedUser = result.data;
      const sessionUser = {
        id: savedUser._id || savedUser.id,
        name: savedUser.fullName || savedUser.name,
        email: savedUser.email,
      };

      saveSession(sessionUser);
      onRegister(sessionUser);
      navigate('/products');
    } catch (apiError) {
      setError(apiError.message || 'Registration failed. Please check backend and MongoDB.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="auth-page section-wrap">
      <div className="auth-panel">
        <p className="eyebrow">Create account</p>
        <h1>Register for WatchStore</h1>
        <p className="muted">After successful registration, logout will appear in the header.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div className="alert error">{error}</div>}

          <label>
            Full name
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={updateField}
              placeholder="Enter your name"
              minLength="2"
              required
            />
          </label>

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
              placeholder="Minimum 6 characters"
              minLength="6"
              required
            />
          </label>

          <label>
            Confirm password
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={updateField}
              placeholder="Re-enter password"
              minLength="6"
              required
            />
          </label>

          <button className="btn btn-primary full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving to MongoDB...' : 'Register'}
          </button>
        </form>

        <p className="switch-link">
          Already registered? <Link to="/login">Login here</Link>
        </p>
      </div>
    </section>
  );
}

export default Register;
