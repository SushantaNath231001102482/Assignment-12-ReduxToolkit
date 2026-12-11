import {
  createAsyncThunk,
  createEntityAdapter,
  createSlice,
} from "@reduxjs/toolkit";

export const productsAdapter = createEntityAdapter({
  selectId: (product) => product.id,
  sortComparer: (a, b) => a.title.localeCompare(b.title),
});

// Fetch all products
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://fakestoreapi.com/products"
      );

      if (!response.ok) {
        return rejectWithValue(`API Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      return rejectWithValue(
        error.message || "Network error"
      );
    }
  }
);

// Fetch single product
export const fetchProductById = createAsyncThunk(
  "products/fetchProductById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `https://fakestoreapi.com/products/${id}`
      );

      if (!response.ok) {
        return rejectWithValue(`API Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      return rejectWithValue(
        error.message || "Network error"
      );
    }
  }
);

const productsSlice = createSlice({
  name: "products",

  initialState: productsAdapter.getInitialState({
    status: "idle",
    error: null,
    selectedProduct: null,
    selectedStatus: "idle",
    selectedError: null,
  }),

  reducers: {
    clearSelectedProduct(state) {
      state.selectedProduct = null;
      state.selectedStatus = "idle";
      state.selectedError = null;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        productsAdapter.setAll(state, action.payload);
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })

      .addCase(fetchProductById.pending, (state) => {
        state.selectedStatus = "loading";
        state.selectedError = null;
      })

      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.selectedStatus = "succeeded";
        state.selectedProduct = action.payload;

        productsAdapter.upsertOne(state, action.payload);
      })

      .addCase(fetchProductById.rejected, (state, action) => {
        state.selectedStatus = "failed";
        state.selectedError =
          action.payload || action.error.message;
      });
  },
});

export const { clearSelectedProduct } = productsSlice.actions;

export default productsSlice.reducer;