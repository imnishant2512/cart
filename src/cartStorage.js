import { products } from './products';

const STORAGE_KEY = 'cart';

// Only ids and quantities are saved, so title, price and image changes in the
// code still show up for people who already have a saved cart.
export const saveCart = (cart) => {
  try {
    const saved = cart.map(({ id, qty }) => ({ id, qty }));
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  } catch (error) {
    // Storage can be full or blocked; the cart still works without it.
  }
};

const isValidCart = (saved) =>
  Array.isArray(saved) &&
  saved.every((entry) => entry && Number.isInteger(entry.qty) && entry.qty >= 1) &&
  new Set(saved.map(({ id }) => id)).size === saved.length;

// The cart is empty if nothing usable has been saved.
const readSavedCart = () => {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    return isValidCart(saved) ? saved : [];
  } catch (error) {
    return [];
  }
};

// Saved products that are no longer sold are left out.
export const loadCart = () =>
  readSavedCart().flatMap(({ id, qty }) => {
    const product = products.find((item) => item.id === id);
    return product ? [{ ...product, qty }] : [];
  });
