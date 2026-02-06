// Redux slice for search state
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  results: [],
  history: [],
  loading: false,
  error: null,
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    setResults: (state, action) => {
      state.results = action.payload;
      state.history.push(action.payload);
      state.error = null;
    },

    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const { setLoading, setResults, setError } = searchSlice.actions;
export default searchSlice.reducer;
