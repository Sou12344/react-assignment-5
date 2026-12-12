import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { items, addToCart } = useCart();
  const inCart = items.find((item) => item.id === product.id);

  return (
    <article className="product-card">
      <div className="product-top">
        <span className="product-category">{product.category}</span>
        <span className="product-price">₹{product.price.toLocaleString("en-IN")}</span>
      </div>

      <h3 className="product-title">{product.name}</h3>
      <p className="product-desc">{product.description}</p>

      <button
        type="button"
        className="add-btn"
        onClick={() => addToCart(product)}
      >
        {inCart ? `Add More (${inCart.quantity} in cart)` : "Add to Cart"}
      </button>
    </article>
  );
}

export default ProductCard;