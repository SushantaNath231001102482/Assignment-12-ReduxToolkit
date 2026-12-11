import { configureStore } from "@reduxjs/toolkit";

import productsReducer from "../features/products/productsSlice";
import productsViewReducer from "../features/products/productsViewSlice";
import cartReducer from "../features/cart/cartSlice";
import authReducer from "../features/auth/authSlice";
import ordersReducer from "../features/orders/ordersSlice";

import { actionLogger } from "./middleware";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    productsView: productsViewReducer,
    cart: cartReducer,
    auth: authReducer,
    orders: ordersReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(actionLogger),
});

// Persist cart, user session and order history
store.subscribe(() => {
  const state = store.getState();

  try {
    localStorage.setItem(
      "shopease-cart",
      JSON.stringify(state.cart.items)
    );

    localStorage.setItem(
      "shopease-user",
      JSON.stringify(state.auth.user)
    );

    localStorage.setItem(
      "shopease-orders",
      JSON.stringify(state.orders.items)
    );
  } catch (error) {
    console.warn("Persistence error:", error);
  }
});
