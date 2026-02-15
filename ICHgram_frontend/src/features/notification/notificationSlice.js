import { createSlice } from "@reduxjs/toolkit";
import { fetchNotificationsThunk } from "./notificationThunks";

const initialState = {
  notifications: [],
};

const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchNotificationsThunk.fulfilled, (state, action) => {
      state.notifications = action.payload;
    });
  },
});

export default notificationSlice.reducer;
