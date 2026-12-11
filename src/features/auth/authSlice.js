import { createSlice } from "@reduxjs/toolkit";

const getSavedUser = () => {
  try {
    return JSON.parse(
      localStorage.getItem("shopease-user") || "null"
    );
  } catch {
    return null;
  }
};

const authSlice = createSlice({
  name: "auth",

  initialState: {
    user: getSavedUser(),
  },

  reducers: {
    login(state, action) {
      state.user = action.payload;
    },

    logout(state) {
      state.user = null;
    },
  },
});

export const { login, logout } = authSlice.actions;

export default authSlice.reducer;