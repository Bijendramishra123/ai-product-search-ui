// Redux store configuration
import { configureStore } from "@reduxjs/toolkit";
import searchReducer from "./searchSlice";

// Global Redux store
export const store = configureStore({
  reducer: {
    search: searchReducer, // search state
  },
});
