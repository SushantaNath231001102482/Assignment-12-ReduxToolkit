import {
  describe,
  it,
  expect,
} from "vitest";

import { configureStore } from "@reduxjs/toolkit";

import cartReducer, {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  selectSubtotal,
  selectDiscount,
  selectTax,
  selectCartTotal,
} from "../features/cart/cartSlice";

import productsReducer, {
  fetchProducts,
} from "../features/products/productsSlice";

import { vi } from "vitest";

const product = {
  id: 1,
  title: "Test Product",
  price: 20,
  image: "test.png",
};

describe("Cart Reducer", () => {
  it("adds product to cart", () => {
    let state = {
      items: [],
      discountCode: "",
    };

    state = cartReducer(
      state,
      addToCart(product)
    );

    expect(state.items).toHaveLength(1);
  });

  it("increments quantity", () => {
    let state = {
      items: [
        {
          ...product,
          quantity: 1,
        },
      ],
      discountCode: "",
    };

    state = cartReducer(
      state,
      increaseQuantity(1)
    );

    expect(state.items[0].quantity).toBe(2);
  });

  it("decreases and removes quantity", () => {
    let state = {
      items: [
        {
          ...product,
          quantity: 1,
        },
      ],
      discountCode: "",
    };

    state = cartReducer(
      state,
      decreaseQuantity(1)
    );

    expect(state.items).toHaveLength(0);
  });
});

describe("Cart Selectors", () => {
  it("calculates subtotal, discount, tax and total", () => {
    const state = {
      cart: {
        items: [
          {
            ...product,
            quantity: 2,
          },
        ],
        discountCode: "SAVE10",
      },
    };

    expect(selectSubtotal(state)).toBe(40);
    expect(selectDiscount(state)).toBe(4);
    expect(selectTax(state)).toBe(1.8);
    expect(selectCartTotal(state)).toBe(37.8);
  });
});

describe("Async Product Request", () => {
  it("fetches products successfully", async () => {
    const mockProducts = [
      {
        id: 99,
        title: "Mock Product",
        price: 12,
        category: "test",
        description: "Demo product",
        image: "test.png",
        rating: {
          rate: 5,
          count: 1,
        },
      },
    ];

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockProducts,
      })
    );

    const testStore = configureStore({
      reducer: {
        products: productsReducer,
      },
    });

    await testStore.dispatch(fetchProducts());

    expect(
      testStore.getState().products.status
    ).toBe("succeeded");

    expect(
      testStore.getState().products.ids
    ).toContain(99);

    vi.unstubAllGlobals();
  });

  it("handles API failure", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(
        new Error("offline")
      )
    );

    const testStore = configureStore({
      reducer: {
        products: productsReducer,
      },
    });

    await testStore.dispatch(fetchProducts());

    expect(
      testStore.getState().products.status
    ).toBe("failed");

    expect(
      testStore.getState().products.error
    ).toBe("offline");

    vi.unstubAllGlobals();
  });
});