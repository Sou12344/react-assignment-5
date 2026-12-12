import { useCart } from "../context/CartContext";

function formatINR(amount) {
  return `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function CartPanel() {
  const {
    items,
    appliedCoupon,
    couponInput,
    couponMessage,
    couponError,
    summary,
    updateQuantity,
    removeItem,
    setCouponInput,
    applyCoupon,
    removeCoupon,
    clearCart,
  } = useCart();

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    applyCoupon();
  };

  return (
    <aside className="cart-panel">
      <div className="section-heading">
        <h2>Shopping Cart ({summary.totalItemsCount})</h2>
        {items.length > 0 && (
          <button type="button" className="clear-btn" onClick={clearCart}>
            Clear Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <p className="empty-cart">Your cart is empty. Add products from the list.</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((item) => (
              <li key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p>
                    ₹{item.price.toLocaleString("en-IN")} × {item.quantity} ={" "}
                    <strong>₹{(item.price * item.quantity).toLocaleString("en-IN")}</strong>
                  </p>
                </div>

                <div className="cart-item-actions">
                  <div className="qty-controls">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <form className="coupon-box" onSubmit={handleCouponSubmit}>
            <label htmlFor="coupon-input">Coupon Code (SAVE10, SAVE20, STUDENT15)</label>
            <div className="coupon-row">
              <input
                id="coupon-input"
                type="text"
                placeholder="Enter code..."
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
              />
              <button type="submit" className="apply-btn">
                Apply
              </button>
              {appliedCoupon && (
                <button type="button" className="remove-coupon-btn" onClick={removeCoupon}>
                  Remove
                </button>
              )}
            </div>
            {couponError && <p className="coupon-error">{couponError}</p>}
            {couponMessage && <p className="coupon-success">{couponMessage}</p>}
          </form>

          <div className="bill-summary">
            <div className="bill-row">
              <span>Subtotal</span>
              <span>{formatINR(summary.subtotal)}</span>
            </div>

            {summary.discountPercent > 0 && (
              <div className="bill-row discount-row">
                <span>Discount ({summary.discountPercent}%)</span>
                <span>− {formatINR(summary.discountAmount)}</span>
              </div>
            )}

            <div className="bill-row">
              <span>Taxable Amount</span>
              <span>{formatINR(summary.discountedSubtotal)}</span>
            </div>

            <div className="bill-row">
              <span>GST (18%)</span>
              <span>+ {formatINR(summary.gstAmount)}</span>
            </div>

            <div className="bill-row grand-total-row">
              <span>Grand Total</span>
              <span>{formatINR(summary.grandTotal)}</span>
            </div>
          </div>
        </>
      )}
    </aside>
  );
}

export default CartPanel;