import { createSlice } from "@reduxjs/toolkit";
import { followUserThunk, unfollowUserThunk } from "./followThunks";

const initialState = {
  following: [],
};

const followSlice = createSlice({
  name: "follow",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(followUserThunk.fulfilled, (state, action) => {
        state.following.push(action.payload);
      })
      .addCase(unfollowUserThunk.fulfilled, (state, action) => {
        state.following = state.following.filter((id) => id !== action.payload);
      });
  },
});

export default followSlice.reducer;
