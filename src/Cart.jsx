import React from 'react';
import CartItem from './CartItem';

const Cart = (props) => {
  const { products } = props;
  return (
    <section className="section cart" aria-labelledby="cart-heading">
      <h2 id="cart-heading">Your cart</h2>
      {products.length === 0 && <p>Your cart is empty.</p>}
      {products.map((product) => {
        return (
          <CartItem
            product={product}
            key={product.id}
            onIncreaseQuantity={props.onIncreaseQuantity}
            onDecreaseQuantity={props.onDecreaseQuantity}
            onDeleteProduct={props.onDeleteProduct}
          />
        )
      })}
    </section>
  );
}

export default Cart;