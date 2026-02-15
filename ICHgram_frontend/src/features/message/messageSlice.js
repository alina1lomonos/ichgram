import { createSlice } from "@reduxjs/toolkit";
import { fetchMessagesThunk } from "./messageThunks";

const initialState = {
  messages: [],
  isLoading: false,
};

const messageSlice = createSlice({
  name: "message",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMessagesThunk.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchMessagesThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.messages = action.payload;
      });
  },
});

export default messageSlice.reducer;
