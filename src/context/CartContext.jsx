import { createContext, useContext, useMemo, useReducer } from "react";
import { COUPONS, GST_RATE } from "../data/products";

const CartContext = createContext(null);

const initialState = {
  items: [],
  appliedCoupon: null,
  couponInput: "",
  couponMessage: "",
  couponError: "",
};

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const product = action.payload;
      const existing = state.items.find((item) => item.id === product.id);

      const updatedItems = existing
        ? state.items.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [
            ...state.items,
            {
              id: product.id,
              name: product.name,
              price: product.price,
              category: product.category,
              quantity: 1,
            },
          ];

      return { ...state, items: updatedItems };
    }

    case "REMOVE_ITEM": {
      const filteredItems = state.items.filter((item) => item.id !== action.payload);
      return {
        ...state,
        items: filteredItems,
        appliedCoupon: filteredItems.length === 0 ? null : state.appliedCoupon,
        couponMessage: filteredItems.length === 0 ? "" : state.couponMessage,
      };
    }

    case "UPDATE_QUANTITY": {
      const { id, quantity } = action.payload;
      if (quantity <= 0) {
        const filteredItems = state.items.filter((item) => item.id !== id);
        return {
          ...state,
          items: filteredItems,
          appliedCoupon: filteredItems.length === 0 ? null : state.appliedCoupon,
          couponMessage: filteredItems.length === 0 ? "" : state.couponMessage,
        };
      }

      return {
        ...state,
        items: state.items.map((item) =>
          item.id === id ? { ...item, quantity } : item
        ),
      };
    }

    case "SET_COUPON_INPUT":
      return { ...state, couponInput: action.payload, couponError: "" };

    case "APPLY_COUPON": {
      const code = state.couponInput.trim().toUpperCase();

      if (state.items.length === 0) {
        return {
          ...state,
          appliedCoupon: null,
          couponMessage: "",
          couponError: "Add at least one item to the cart before applying a coupon.",
        };
      }

      if (!code) {
        return {
          ...state,
          couponError: "Please enter a coupon code (e.g., SAVE10, SAVE20, STUDENT15).",
        };
      }

      const matchedCoupon = COUPONS[code];
      if (!matchedCoupon) {
        return {
          ...state,
          appliedCoupon: null,
          couponMessage: "",
          couponError: `Invalid coupon "${code}". Try SAVE10, SAVE20, or STUDENT15.`,
        };
      }

      return {
        ...state,
        appliedCoupon: matchedCoupon,
        couponInput: code,
        couponError: "",
        couponMessage: `Coupon ${matchedCoupon.code} applied (${matchedCoupon.discountPercent}% off).`,
      };
    }

    case "REMOVE_COUPON":
      return {
        ...state,
        appliedCoupon: null,
        couponInput: "",
        couponMessage: "",
        couponError: "",
      };

    case "CLEAR_CART":
      return { ...initialState };

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const summary = useMemo(() => {
    const subtotal = state.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const discountPercent =
      state.items.length > 0 && state.appliedCoupon
        ? state.appliedCoupon.discountPercent
        : 0;
    const discountAmount = (subtotal * discountPercent) / 100;
    const discountedSubtotal = Math.max(0, subtotal - discountAmount);
    const gstAmount = discountedSubtotal * GST_RATE;
    const grandTotal = discountedSubtotal + gstAmount;
    const totalItemsCount = state.items.reduce(
      (sum, item) => sum + item.quantity,
      0
    );

    return {
      subtotal,
      discountPercent,
      discountAmount,
      discountedSubtotal,
      gstAmount,
      grandTotal,
      totalItemsCount,
    };
  }, [state.items, state.appliedCoupon]);

  const value = {
    items: state.items,
    appliedCoupon: state.appliedCoupon,
    couponInput: state.couponInput,
    couponMessage: state.couponMessage,
    couponError: state.couponError,
    summary,
    addToCart: (product) => dispatch({ type: "ADD_TO_CART", payload: product }),
    removeItem: (id) => dispatch({ type: "REMOVE_ITEM", payload: id }),
    updateQuantity: (id, quantity) =>
      dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } }),
    setCouponInput: (valueText) =>
      dispatch({ type: "SET_COUPON_INPUT", payload: valueText }),
    applyCoupon: () => dispatch({ type: "APPLY_COUPON" }),
    removeCoupon: () => dispatch({ type: "REMOVE_COUPON" }),
    clearCart: () => dispatch({ type: "CLEAR_CART" }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}