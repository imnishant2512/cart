import React from 'react';
import Cart from './Cart';
import Navbar from './Navbar';
import ProductList from './ProductList';
import { loadCart, saveCart } from './cartStorage';
import { products as catalogue } from './products';

class App extends React.Component {

  constructor () {
    super();
    this.state = {
      products: loadCart()
    }
  }
  componentDidUpdate (prevProps, prevState) {
    if (prevState.products !== this.state.products) {
      saveCart(this.state.products);
    }
  }
  handleAddProduct = (product) => {
    this.setState(({ products }) => ({
      products: products.some((item) => item.id === product.id)
        ? products.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + 1 } : item
          )
        : [...products, { ...product, qty: 1 }]
    }));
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
        <ProductList products={catalogue} onAddProduct={this.handleAddProduct} />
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
