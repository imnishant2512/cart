const STORAGE_KEY = 'cart';

// Only ids and quantities are saved, so title, price and image changes in the
// code still show up for people who already have a saved cart.
export const saveCart = (products) => {
  try {
    const saved = products.map(({ id, qty }) => ({ id, qty }));
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  } catch (error) {
    // Storage can be full or blocked; the cart still works without it.
  }
};

// Returns defaultProducts if nothing usable has been saved.
export const loadCart = (defaultProducts) => {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(saved)) return defaultProducts;

    const quantities = new Map(saved.map(({ id, qty }) => [id, qty]));
    return defaultProducts
      .filter(({ id }) => quantities.has(id))
      .map((product) => {
        const qty = quantities.get(product.id);
        return Number.isInteger(qty) && qty >= 1 ? { ...product, qty } : product;
      });
  } catch (error) {
    return defaultProducts;
  }
};
