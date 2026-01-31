import React from "react";
import "./Header.css"; 

const Header = ({ storeName, cartCount }) => {
  return (
    <header className="header">
      <h1>{storeName}</h1>

      <nav>
        <ul style={{
          display: "flex",
          listStyle: "none",
          gap: "16px",
          margin: 0,
          padding: 0
        }}>
          <li>Home</li>
          <li>Products</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>

      <div className="cart-container"> 
      <span className="cart-icon">🛒</span> 
      <span className="cart-count">{cartCount}</span>
      </div>

    </header>
  );
};

export default Header;
