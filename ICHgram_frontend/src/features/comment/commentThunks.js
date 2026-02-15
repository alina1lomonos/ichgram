import { createAsyncThunk } from "@reduxjs/toolkit";
import * as commentApi from "../../api/comment.api.js";

/* Add comment */
export const addComment = createAsyncThunk(
  "comment/addComment",
  async ({ postId, text }, { rejectWithValue }) => {
    try {
      const { data } = await commentApi.addComment(postId, text);
      return { postId, comment: data };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message);
    }
  },
);

/* Get comments for post */
export const fetchCommentsByPost = createAsyncThunk(
  "comment/fetchCommentsByPost",
  async (postId, { rejectWithValue }) => {
    try {
      const { data } = await commentApi.getCommentsByPost(postId);
      return { postId, comments: data };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message);
    }
  },
);
