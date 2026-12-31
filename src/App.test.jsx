import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

const button = (name) => screen.getByRole('button', { name });
const cart = () => within(screen.getByRole('region', { name: 'Your cart' }));
const quantities = () =>
  screen.queryAllByText(/^Qty:/).map((el) => Number(el.textContent.replace('Qty:', '')));
const total = () => Number(screen.getByText(/^TOTAL:/).textContent.replace('TOTAL: Rs', ''));
const count = () => Number(screen.getByRole('img', { name: 'Cart' }).nextSibling.textContent);

// Saved cart for each test: Watch 99 x 1, Mobile Phone 999 x 10, Laptop 999 x 4
beforeEach(() => {
  window.localStorage.setItem(
    'cart',
    JSON.stringify([{ id: 1, qty: 1 }, { id: 2, qty: 10 }, { id: 3, qty: 4 }])
  );
});
afterEach(() => window.localStorage.clear());

test('the cart starts empty for a first-time visitor', () => {
  window.localStorage.clear();
  render(<App />);
  expect(cart().getByText('Your cart is empty.')).toBeInTheDocument();
  expect(quantities()).toEqual([]);
  expect(count()).toBe(0);
  expect(total()).toBe(0);
});

test('shows the saved quantities, count and total', () => {
  render(<App />);
  expect(quantities()).toEqual([1, 10, 4]);
  expect(count()).toBe(15);
  expect(total()).toBe(14085);
});

test('increase adds one to that product only', () => {
  render(<App />);
  userEvent.click(button('Increase quantity of Watch'));
  expect(quantities()).toEqual([2, 10, 4]);
  expect(count()).toBe(16);
  expect(total()).toBe(14184);
});

test('decrease removes one from that product only', () => {
  render(<App />);
  userEvent.click(button('Decrease quantity of Laptop'));
  expect(quantities()).toEqual([1, 10, 3]);
  expect(count()).toBe(14);
  expect(total()).toBe(13086);
});

test('quantity stops at 1', () => {
  render(<App />);
  const decrease = button('Decrease quantity of Laptop');
  for (let i = 0; i < 6; i += 1) userEvent.click(decrease);
  expect(quantities()).toEqual([1, 10, 1]);
  expect(decrease).toBeDisabled();

  userEvent.click(button('Increase quantity of Laptop'));
  expect(decrease).toBeEnabled();
});

test('the decrease handler itself never goes below 1', () => {
  const ref = React.createRef();
  render(<App ref={ref} />);
  ref.current.handleDecreaseQuantity(ref.current.state.products[0]);
  expect(quantities()).toEqual([1, 10, 4]);
});

test('delete removes the product, and an empty cart totals 0', () => {
  render(<App />);
  userEvent.click(button('Delete Mobile Phone'));
  expect(cart().queryByText('Mobile Phone')).not.toBeInTheDocument();
  expect(count()).toBe(5);
  expect(total()).toBe(4095);

  userEvent.click(button('Delete Watch'));
  userEvent.click(button('Delete Laptop'));
  expect(quantities()).toEqual([]);
  expect(count()).toBe(0);
  expect(total()).toBe(0);
});

test('changing a quantity does not mutate the previous state', () => {
  const ref = React.createRef();
  render(<App ref={ref} />);
  const before = ref.current.state.products;
  userEvent.click(button('Increase quantity of Watch'));
  expect(before[0].qty).toBe(1);
  expect(ref.current.state.products[0].qty).toBe(2);
});

test('quantities and deletions survive a reload', () => {
  const { unmount } = render(<App />);
  userEvent.click(button('Increase quantity of Watch'));
  userEvent.click(button('Delete Mobile Phone'));
  unmount();

  render(<App />);
  expect(cart().queryByText('Mobile Phone')).not.toBeInTheDocument();
  expect(quantities()).toEqual([2, 4]);
  expect(total()).toBe(4194);
});

test('an emptied cart stays empty after a reload', () => {
  const { unmount } = render(<App />);
  ['Watch', 'Mobile Phone', 'Laptop'].forEach((title) => userEvent.click(button(`Delete ${title}`)));
  unmount();

  render(<App />);
  expect(quantities()).toEqual([]);
});

test.each(['not json', 'null', '{"id":1}', '[null]', '[{"id":1,"qty":-5},{"id":2,"qty":"x"},{"id":3}]'])(
  'starts empty when saved data is invalid: %s',
  (saved) => {
    window.localStorage.setItem('cart', saved);
    render(<App />);
    expect(quantities()).toEqual([]);
  }
);

test('still works when storage is blocked', () => {
  const blocked = () => {
    throw new Error('blocked');
  };
  const get = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
  const set = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);
  try {
    render(<App />);
    userEvent.click(button('Add to cart: Watch'));
    expect(set).toHaveBeenCalled();
    expect(quantities()).toEqual([1]);
  } finally {
    get.mockRestore();
    set.mockRestore();
  }
});

test('adding a product already in the cart increases its quantity', () => {
  render(<App />);
  userEvent.click(button('Add to cart: Watch'));
  expect(quantities()).toEqual([2, 10, 4]);
  expect(total()).toBe(14184);
});

test('a deleted product can be added back, with quantity 1, and stays after a reload', () => {
  const { unmount } = render(<App />);
  userEvent.click(button('Delete Mobile Phone'));
  userEvent.click(button('Add to cart: Mobile Phone'));
  expect(cart().getByText('Mobile Phone')).toBeInTheDocument();
  expect(quantities()).toEqual([1, 4, 1]);
  expect(total()).toBe(5094);
  unmount();

  render(<App />);
  expect(quantities()).toEqual([1, 4, 1]);
});

test('an empty cart says so until something is added', () => {
  window.localStorage.setItem('cart', '[]');
  render(<App />);
  expect(cart().getByText('Your cart is empty.')).toBeInTheDocument();
  userEvent.click(button('Add to cart: Laptop'));
  expect(cart().queryByText('Your cart is empty.')).not.toBeInTheDocument();
  expect(count()).toBe(1);
});

test('saved products that are no longer sold are left out', () => {
  window.localStorage.setItem('cart', '[{"id":999,"qty":2},{"id":3,"qty":2}]');
  render(<App />);
  expect(quantities()).toEqual([2]);
  expect(total()).toBe(1998);
});
