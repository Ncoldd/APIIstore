import ProductCard from "../components/ProductCard";

const ProductsPage = ({ products, addToCart }) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        padding: "20px",
        flexWrap: "wrap"
      }}
    >
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={addToCart}
        />
      ))}
    </div>
  );
};

export default ProductsPage;
