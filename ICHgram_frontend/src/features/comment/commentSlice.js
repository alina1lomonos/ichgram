import { createSlice } from "@reduxjs/toolkit";
import { addComment, fetchCommentsByPost } from "./commentThunks";

const initialState = {
  byPostId: {},
  isLoading: false,
  error: null,
};

const commentSlice = createSlice({
  name: "comment",
  initialState,
  reducers: {
    clearCommentError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetch comments
      .addCase(fetchCommentsByPost.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchCommentsByPost.fulfilled, (state, action) => {
        state.isLoading = false;
        state.byPostId[action.payload.postId] = action.payload.comments;
      })
      .addCase(fetchCommentsByPost.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // add comment
      .addCase(addComment.fulfilled, (state, action) => {
        const { postId, comment } = action.payload;

        if (!state.byPostId[postId]) {
          state.byPostId[postId] = [];
        }

        state.byPostId[postId].push(comment);
      });
  },
});

export const { clearCommentError } = commentSlice.actions;
export default commentSlice.reducer;
