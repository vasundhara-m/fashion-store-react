import React from 'react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img src={item.image} alt={item.name} />
      </div>
      
      <div className="cart-item-details">
        <h4 className="item-name">{item.name}</h4>
        <div className="item-specs">
          <span className="spec">Size: <strong>{item.selectedSize}</strong></span>
          <span className="spec">Color: <strong>{item.color}</strong></span>
          <span className="spec">Material: <strong>{item.material}</strong></span>
        </div>
        <p className="item-price">₹{item.price} per item</p>
      </div>
      
      <div className="cart-item-quantity">
        <button 
          onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
          className="quantity-btn minus"
        >
          −
        </button>
        <span className="quantity">{item.quantity}</span>
        <button 
          onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
          className="quantity-btn plus"
        >
          +
        </button>
      </div>
      
      <div className="cart-item-total">
        <p className="total-amount">₹{item.price * item.quantity}</p>
        <p className="unit-price">(₹{item.price} × {item.quantity})</p>
      </div>
      
      <button 
        onClick={() => removeFromCart(item.id, item.selectedSize)}
        className="remove-btn"
        title="Remove item"
      >
        🗑️
      </button>
    </div>
  );
};

export default CartItem;