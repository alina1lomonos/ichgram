import { createAsyncThunk } from "@reduxjs/toolkit";
import * as userApi from "../../api/user.api";
import * as postApi from "../../api/post.api";

export const getUserThunk = createAsyncThunk(
  "user/getById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await userApi.getUserById(id);
      return res.data;
    } catch {
      return rejectWithValue("User not found");
    }
  },
);

export const updateProfileThunk = createAsyncThunk(
  "user/updateProfile",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await userApi.updateProfile(formData);
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Profile update failed",
      );
    }
  },
);

export const getMyProfileThunk = createAsyncThunk(
  "user/getMyProfile",
  async (_, { rejectWithValue }) => {
    try {
      const res = await userApi.getMyProfile();
      return res.data;
    } catch (err) {
      return rejectWithValue("Failed to load profile");
    }
  },
);

export const getMyPostsThunk = createAsyncThunk(
  "user/getMyPosts",
  async (_, { rejectWithValue }) => {
    try {
      const res = await postApi.getMyPosts();
      return res.data;
    } catch (err) {
      return rejectWithValue("Failed to load posts");
    }
  },
);
