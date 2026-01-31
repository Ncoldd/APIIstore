import React, {useState} from "react";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import CartItem from "./components/CartItem";


function App() {
    const [cart, setCart] = useState([]);

    const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
  setCart(cart.filter(item => item.id !== id));
};
  
  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0).toFixed(2);


  const onAddToCart = (product) => {
  console.log("Added to cart:", product);
  setCart([...cart, product]);
};

  const products = [
  { 
    id: 1, 
    name: "Winsome Wireless Headphones", 
    price: 99.99, 
    image: "https://placehold.co/600x400",
    description: "Premium noise-cancelling headphones with 30-hour battery life"
  },
  { 
    id: 2, 
    name: "Spirited Smart Watch", 
    price: 249.99, 
    image: "https://placehold.co/600x400",
    description: "Fitness tracker with heart rate monitor and GPS"
  },
  { 
    id: 3, 
    name: "Bubbly Bluetooth Speaker", 
    price: 79.99, 
    image: "https://placehold.co/600x400",
    description: "Portable waterproof speaker with 360-degree sound"
  },
  { 
    id: 4, 
    name: "Luxurious Laptop Stand", 
    price: 49.99, 
    image: "https://placehold.co/600x400",
    description: "Ergonomic aluminum stand for laptops and tablets"
  },
  { 
    id: 5, 
    name: "Wonderous Webcam", 
    price: 129.99, 
    image: "https://placehold.co/600x400",
    description: "4K webcam with auto-focus and noise reduction"
  },
  { 
    id: 6, 
    name: "Magical Mechanical Keyboard", 
    price: 159.99, 
    image: "https://placehold.co/600x400",
    description: "RGB backlit keyboard with custom switches"
  }
];
  return (
    <div>
      <Header storeName="Component Corner" cartCount={cart.length} />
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

       {products.map(product => (
       <ProductCard
         key={product.id}
         product={product}
         onAddToCart={addToCart}
       />
       ))}

    </div>

    <div
  className="cart-section"
  style={{
    maxWidth: "600px",
    margin: "20px auto",
    display: "flex", //
    flexDirection: "column", //
    alignItems: "center"  //
  }}
>
  <h2>Your Cart</h2>
  {cart.length === 0 && (
    <p style={{ fontStyle: "italic", marginTop: "10px" }}>
      Cart is empty.
    </p>
  )}
  {cart.map(item => (
    <CartItem key={item.id} item={item} onRemove={removeFromCart} />
  ))}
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
