import React from "react";
import "./CartItem.css";

const CartItem = ({ item, onRemove }) => {
  return (
    <div className="cart-item">
      <p className="cart-item-name">{item.name}</p>
      <p className="cart-item-price">${item.price.toFixed(2)}</p>
      <button 
      className="cart-item-remove" 
      onClick={() => onRemove(item.id)}>
        Remove
      </button>
    </div>
  );
};

export default CartItem;

