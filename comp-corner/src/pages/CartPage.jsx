import CartItem from "../components/CartItem";

const CartPage = ({ cart, removeFromCart, cartTotal }) => {
  return (
    <div className="page">
      <h2 style={{ textAlign: "center" }}>Your Cart</h2>

      {/*nothing in cart*/}
      {cart.length === 0 && (
        <p style={{ textAlign: "center", fontStyle: "italic" }}>
          Cart is empty.
        </p>
      )}

      {cart.map(item => (
        <CartItem
          key={item.id}
          item={item}
          onRemove={removeFromCart}
        />
      ))}

      {/*something in cart*/}
      {cart.length > 0 && (
        <h3 style={{ textAlign: "center", marginTop: "20px" }}>
          Total: ${cartTotal.toFixed(2)}
        </h3>
      )}
    </div>
  );
};

export default CartPage;
