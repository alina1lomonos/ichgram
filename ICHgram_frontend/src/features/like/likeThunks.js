import { createAsyncThunk } from "@reduxjs/toolkit";
import * as likeApi from "../../api/like.api.js";

/* Toggle like (add / remove) */
export const toggleLike = createAsyncThunk(
  "like/toggleLike",
  async (postId, { rejectWithValue }) => {
    try {
      const { data } = await likeApi.toggleLike(postId);
      return { postId, ...data };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message);
    }
  },
);

/* Get likes for post */
export const fetchLikesByPost = createAsyncThunk(
  "like/fetchLikesByPost",
  async (postId, { rejectWithValue }) => {
    try {
      const { data } = await likeApi.getLikesByPost(postId);
      return { postId, likes: data };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message);
    }
  },
);
