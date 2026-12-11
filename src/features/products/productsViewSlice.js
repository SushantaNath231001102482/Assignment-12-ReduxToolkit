import { createSlice } from "@reduxjs/toolkit";

const productsViewSlice = createSlice({
  name: "productsView",

  initialState: {
    search: "",
    category: "all",
    sort: "title",
    maxPrice: "",
  },

  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
    },

    setCategory(state, action) {
      state.category = action.payload;
    },

    setSort(state, action) {
      state.sort = action.payload;
    },

    setMaxPrice(state, action) {
      state.maxPrice = action.payload;
    },

    resetFilters(state) {
      state.search = "";
      state.category = "all";
      state.sort = "title";
      state.maxPrice = "";
    },
  },
});

export const {
  setSearch,
  setCategory,
  setSort,
  setMaxPrice,
  resetFilters,
} = productsViewSlice.actions;

export default productsViewSlice.reducer;