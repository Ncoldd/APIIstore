import React from "react";
import "./Footer.css";

const Footer = ({ storeName, contactEmail, contactPhone, address }) => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-main">
            <p className="store-name">{storeName}</p>
            <p>{contactEmail}</p>
            <p>{contactPhone}</p>
            <p>{address}</p>
        </div>
        <div className="footer-links">
            <p>About</p>
            <p>Contact</p>
            <p>Privacy Policy</p>
            <p>Terms of Service</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
