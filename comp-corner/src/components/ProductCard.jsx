import React from "react";
import "./ProductCard.css";

const ProductCard = ({ name, price, image, description }) => {

  return (
    <div className="product-card">
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <p>{description}</p>
      <p className="price">${price}</p>
    </div>
  );
};

export default ProductCard;
