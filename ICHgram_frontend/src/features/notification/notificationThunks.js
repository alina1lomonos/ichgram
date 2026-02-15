import { createAsyncThunk } from "@reduxjs/toolkit";
import * as notificationApi from "../../api/notification.api";

export const fetchNotificationsThunk = createAsyncThunk(
  "notification/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const res = await notificationApi.getNotifications();
      return res.data;
    } catch {
      return rejectWithValue("Failed to load notifications");
    }
  },
);
