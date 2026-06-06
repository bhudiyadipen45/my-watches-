const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok || result.success === false) {
    throw new Error(result.message || 'API request failed.');
  }

  return result;
};

export const fetchProducts = async () => {
  const result = await request('/products');
  return result.data || [];
};

export const createProduct = async (product) => {
  const result = await request('/products', {
    method: 'POST',
    body: JSON.stringify(product),
  });

  return result.data;
};

export const createUser = async (user) => {
  const result = await request('/users', {
    method: 'POST',
    body: JSON.stringify(user),
  });

  return result.data;
};

export const loginUser = async (credentials) => {
  const result = await request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });

  return result.data;
};
