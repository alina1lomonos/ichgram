import { createAsyncThunk } from "@reduxjs/toolkit";
import * as postApi from "../../api/post.api";

export const fetchPostsThunk = createAsyncThunk(
  "post/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await postApi.getPosts();
      return res.data;
    } catch {
      return rejectWithValue("Failed to load posts");
    }
  },
);

export const createPostThunk = createAsyncThunk(
  "post/create",
  async (data, { rejectWithValue }) => {
    try {
      const res = await postApi.createPost(data);
      return res.data;
    } catch {
      return rejectWithValue("Failed to create post");
    }
  },
);
