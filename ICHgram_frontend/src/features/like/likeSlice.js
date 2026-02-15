import { createSlice } from "@reduxjs/toolkit";
import { toggleLike, fetchLikesByPost } from "./likeThunks";

const initialState = {
  byPostId: {},
  isLoading: false,
  error: null,
};

const likeSlice = createSlice({
  name: "like",
  initialState,
  reducers: {
    clearLikeError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetch likes
      .addCase(fetchLikesByPost.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchLikesByPost.fulfilled, (state, action) => {
        state.isLoading = false;
        state.byPostId[action.payload.postId] = action.payload.likes;
      })
      .addCase(fetchLikesByPost.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // toggle like
      .addCase(toggleLike.fulfilled, (state, action) => {
        const { postId, likes } = action.payload;
        state.byPostId[postId] = likes;
      });
  },
});

export const { clearLikeError } = likeSlice.actions;
export default likeSlice.reducer;
