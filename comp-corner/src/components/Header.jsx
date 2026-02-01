import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const Header = ({ storeName, cartCount }) => {
  return (
    <header className="header">
      <h1>{storeName}</h1>

      <nav>
        <ul
          style={{
            display: "flex",
            listStyle: "none",
            gap: "16px",
            margin: 0,
            padding: 0,
            alignItems: "center"
          }}
        >
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/products">Products</Link>
          </li>

          <li className="cart-container">
            <Link to="/cart" style={{ position: "relative" }}>
              <span className="cart-icon">🛒</span>
              <span className="cart-count">{cartCount}</span>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
