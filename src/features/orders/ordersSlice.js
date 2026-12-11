import { createSlice, nanoid } from "@reduxjs/toolkit";

const getSavedOrders = () => {
  try {
    return JSON.parse(
      localStorage.getItem("shopease-orders") || "[]"
    );
  } catch {
    return [];
  }
};

const ordersSlice = createSlice({
  name: "orders",

  initialState: {
    items: getSavedOrders(),
    lastOrder: null,
  },

  reducers: {
    placeOrder: {
      reducer(state, action) {
        state.items.unshift(action.payload);
        state.lastOrder = action.payload;
      },

      prepare(data) {
        return {
          payload: {
            ...data,
            id: `ORD-${Date.now()}-${nanoid(5)}`,
            date: new Date().toISOString(),
            status: "Confirmed",
          },
        };
      },
    },

    clearLastOrder(state) {
      state.lastOrder = null;
    },
  },
});

export const {
  placeOrder,
  clearLastOrder,
} = ordersSlice.actions;

export default ordersSlice.reducer;