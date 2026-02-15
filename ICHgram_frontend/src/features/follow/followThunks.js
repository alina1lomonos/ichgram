import { createAsyncThunk } from "@reduxjs/toolkit";
import * as followApi from "../../api/follow.api";

export const followUserThunk = createAsyncThunk(
  "follow/follow",
  async (userId) => {
    await followApi.followUser(userId);
    return userId;
  },
);

export const unfollowUserThunk = createAsyncThunk(
  "follow/unfollow",
  async (userId) => {
    await followApi.unfollowUser(userId);
    return userId;
  },
);
