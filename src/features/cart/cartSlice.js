import { createSelector, createSlice } from "@reduxjs/toolkit";

const getSavedCart = () => {
  try {
    return JSON.parse(
      localStorage.getItem("shopease-cart") || "[]"
    );
  } catch {
    return [];
  }
};

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    items: getSavedCart(),
    discountCode: "",
  },

  reducers: {
    addToCart(state, action) {
      const product = action.payload;

      const existing = state.items.find(
        (item) => item.id === product.id
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          ...product,
          quantity: 1,
        });
      }
    },

    increaseQuantity(state, action) {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item) item.quantity += 1;
    },

    decreaseQuantity(state, action) {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      } else {
        state.items = state.items.filter(
          (item) => item.id !== action.payload
        );
      }
    },

    removeFromCart(state, action) {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    clearCart(state) {
      state.items = [];
      state.discountCode = "";
    },

    applyDiscount(state, action) {
      state.discountCode = action.payload
        .trim()
        .toUpperCase();
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
  applyDiscount,
} = cartSlice.actions;

// Selectors
export const selectCartItems = (state) =>
  state.cart.items;

export const selectCartCount = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) => total + item.quantity,
      0
    )
);

export const selectSubtotal = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) =>
        total + item.price * item.quantity,
      0
    )
);

export const selectDiscount = createSelector(
  [
    (state) => state.cart.discountCode,
    selectSubtotal,
  ],
  (code, subtotal) =>
    code === "SAVE10" ? subtotal * 0.1 : 0
);

export const selectTax = createSelector(
  [selectSubtotal, selectDiscount],
  (subtotal, discount) =>
    (subtotal - discount) * 0.05
);

export const selectCartTotal = createSelector(
  [
    selectSubtotal,
    selectDiscount,
    selectTax,
  ],
  (subtotal, discount, tax) =>
    subtotal - discount + tax
);

export default cartSlice.reducer;