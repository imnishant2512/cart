import React from 'react';
import { MinusIcon, PlusIcon, TrashIcon } from './icons';

const CartItem = (props) => {
  const { price, title, qty } = props.product;
  const {
    product,
    onIncreaseQuantity,
    onDecreaseQuantity,
    onDeleteProduct
  } = props;
  return (
    <div className="cart-item">
      <div className="left-block">
        <img style={styles.image} src={product.img} alt={title} />
      </div>
      <div className="right-block">
        <div style={ { fontSize: 25 } }>{title}</div>
        <div style={ { color: '#777' } }>Rs {price} </div>
        <div style={ { color: '#777' } }>Qty: {qty} </div>
        <div className="cart-item-actions">
          {/* Buttons */}
          <button
            type="button"
            className="action-icons"
            aria-label={`Increase quantity of ${title}`}
            onClick={() => onIncreaseQuantity(product)}
          >
            <PlusIcon />
          </button>
          <button
            type="button"
            className="action-icons"
            aria-label={`Decrease quantity of ${title}`}
            disabled={qty <= 1}
            onClick={() => onDecreaseQuantity(product)}
          >
            <MinusIcon />
          </button>
          <button
            type="button"
            className="action-icons"
            aria-label={`Delete ${title}`}
            onClick={() => onDeleteProduct(product.id)}
          >
            <TrashIcon />
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  image: {
    height: 110,
    width: 110,
    borderRadius: 4,
    background: '#ccc'
  }
}

export default CartItem;