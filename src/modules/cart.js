const CART_KEY = 'bookshop-cart';

export const getCart = () => {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  } catch {
    return [];
  }
};

export const toggleCartItem = (book) => {
  const cart = getCart();
  const exists = cart.some((item) => item.id === book.id);
  const updated = exists ? cart.filter((item) => item.id !== book.id) : [...cart, book];
  localStorage.setItem(CART_KEY, JSON.stringify(updated));
  return !exists;
};
