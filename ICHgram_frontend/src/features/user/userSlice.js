import { createSlice } from "@reduxjs/toolkit";
import {
  getUserThunk,
  updateProfileThunk,
  getMyProfileThunk,
  getMyPostsThunk,
} from "./userThunks";

const initialState = {
  profile: null,
  posts: [],
  isLoading: false,
  error: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    clearUserError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      /* GET USER BY ID */
      .addCase(getUserThunk.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getUserThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.profile = action.payload;
      })
      .addCase(getUserThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      /* UPDATE PROFILE */
      .addCase(updateProfileThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateProfileThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.profile = action.payload;
      })
      .addCase(updateProfileThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      /* GET MY PROFILE */
      .addCase(getMyProfileThunk.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getMyProfileThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.profile = action.payload;
      })
      .addCase(getMyProfileThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      /* GET MY POSTS */
      .addCase(getMyPostsThunk.fulfilled, (state, action) => {
        state.posts = action.payload;
      });
  },
});

export const { clearUserError } = userSlice.actions;
export default userSlice.reducer;
