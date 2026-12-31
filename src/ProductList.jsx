import React from 'react';

const ProductList = ({ products, onAddProduct }) => (
  <section className="section" aria-labelledby="products-heading">
    <h2 id="products-heading">Products</h2>
    <ul className="product-list">
      {products.map((product) => (
        <li className="product-card" key={product.id}>
          <img src={product.img} alt={product.title} />
          <div className="product-title">{product.title}</div>
          <div className="product-price">Rs {product.price}</div>
          <button
            type="button"
            aria-label={`Add to cart: ${product.title}`}
            onClick={() => onAddProduct(product)}
          >
            Add to cart
          </button>
        </li>
      ))}
    </ul>
  </section>
);

export default ProductList;
