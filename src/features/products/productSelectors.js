import { createSelector } from "@reduxjs/toolkit";
import { productsAdapter } from "./productsSlice";

const adapterSelectors = productsAdapter.getSelectors(
  (state) => state.products
);

export const selectAllProducts =
  adapterSelectors.selectAll;

export const selectProductById =
  adapterSelectors.selectById;

export const selectFilteredProducts = createSelector(
  [
    selectAllProducts,
    (state) => state.productsView,
  ],

  (products, filters) => {
    const query = filters.search.trim().toLowerCase();

    const result = products.filter((product) => {
      const matchesSearch =
        !query ||
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      const matchesCategory =
        filters.category === "all" ||
        product.category === filters.category;

      const matchesPrice =
        !filters.maxPrice ||
        product.price <= Number(filters.maxPrice);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesPrice
      );
    });

    if (filters.sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (filters.sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (filters.sort === "rating") {
      result.sort(
        (a, b) => b.rating.rate - a.rating.rate
      );
    }

    if (filters.sort === "title") {
      result.sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    }

    return result;
  }
);

export const selectCategories = createSelector(
  [selectAllProducts],
  (products) => [
    "all",
    ...new Set(products.map((p) => p.category)),
  ]
);