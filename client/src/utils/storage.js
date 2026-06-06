const KEYS = {
  users: 'watchstore_users',
  session: 'watchstore_session',
  cart: 'watchstore_cart',
};

const read = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const write = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const getUsers = () => read(KEYS.users, []);
export const saveUsers = (users) => write(KEYS.users, users);

export const getSession = () => read(KEYS.session, null);
export const saveSession = (user) => write(KEYS.session, user);
export const clearSession = () => localStorage.removeItem(KEYS.session);

export const getCart = () => read(KEYS.cart, []);
export const saveCart = (cart) => write(KEYS.cart, cart);
export const clearCart = () => localStorage.removeItem(KEYS.cart);
