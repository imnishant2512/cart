import React from 'react';
import Cart from './Cart';
import Navbar from './Navbar';
import { loadCart, saveCart } from './cartStorage';

class App extends React.Component {

  constructor () {
    super();
    this.state = {
      products: loadCart([
        {
          price: 99,
          title: 'Watch',
          qty: 1,
          img: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=634&q=80',
          id: 1
        },
        {
          price: 999,
          title: 'Mobile Phone',
          qty: 10,
          img: 'https://images.unsplash.com/photo-1520923642038-b4259acecbd7?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1306&q=80',
          id: 2
        },
        {
          price: 999,
          title: 'Laptop',
          qty: 4,
          img: 'https://images.unsplash.com/photo-1504707748692-419802cf939d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1330&q=80',
          id: 3
        }
      ])
    }
  }
  componentDidUpdate (prevProps, prevState) {
    if (prevState.products !== this.state.products) {
      saveCart(this.state.products);
    }
  }
  handleIncreaseQuantity = (product) => {
    this.changeQuantity(product.id, 1);
  }
  handleDecreaseQuantity = (product) => {
    this.changeQuantity(product.id, -1);
  }
  // Quantity never drops below 1; removing an item is done with delete.
  changeQuantity = (id, delta) => {
    this.setState(({ products }) => ({
      products: products.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    }));
  }
  handleDeleteProduct = (id) => {
    this.setState(({ products }) => ({
      products: products.filter((item) => item.id !== id)
    }));
  }

  getCartCount = () => {
    const { products } = this.state;

    let count = 0;

    products.forEach((product) => {
      count += product.qty;
    })

    return count;
  }

  getCartTotal = () => {
    const { products } = this.state;

    return products.reduce((total, product) => total + product.qty * product.price, 0);
  }
  render () {
    const { products } = this.state;
    return (
      <div className="App">
        <Navbar count={this.getCartCount()} />
        <Cart
          products={products}
          onIncreaseQuantity={this.handleIncreaseQuantity}
          onDecreaseQuantity={this.handleDecreaseQuantity}
          onDeleteProduct={this.handleDeleteProduct}
        />
        <div style={ {padding: 10, fontSize: 20} }>TOTAL: Rs {this.getCartTotal()} </div>
      </div>
    );
  }
}

export default App;
