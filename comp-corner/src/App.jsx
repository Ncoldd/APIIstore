import React from "react";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import Hero from "./components/Hero";
import Footer from "./components/Footer";


function App() {
  return (
    <div>
      <Header storeName="Component Corner"/>
      <Hero
        title="Welcome to Component Corner"
        subtitle="Quality tech. Clean components. No nonsense."
        ctaText="Shop Now"
      />
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        padding: "20px",
        flexWrap: "wrap"
      }}>
        <ProductCard
          name="Red Widget"
          price="29.99"
          image="https://placehold.co/600x400?text=Red+Widget"
        description="A sleek red widget for all your widget needs."
      />
      <ProductCard
        name="Blue Gadget"
        price="39.99"
        image="https://placehold.co/600x400?text=Blue+Gadget"
        description="The ultimate blue gadget for gadget lovers."
      />
      <ProductCard
        name="Green Thingamajig"
        price="24.99"
        image="https://placehold.co/600x400?text=Green+Thingamajig"
        description="Eco-friendly green thingamajig for everyone."
      />
    </div>
     <Footer
        storeName="Component Corner"
        contactEmail="n.colderwood@andersonuniversity.edu"
        contactPhone="555-123-5656"
        address="123 blvd, Silicon City"
      />
    </div>
  );
}

export default App;
