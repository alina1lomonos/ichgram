import { createAsyncThunk } from "@reduxjs/toolkit";
import * as messageApi from "../../api/message.api";

export const fetchMessagesThunk = createAsyncThunk(
  "message/fetch",
  async (chatId, { rejectWithValue }) => {
    try {
      const res = await messageApi.getMessages(chatId);
      return res.data;
    } catch {
      return rejectWithValue("Failed to load messages");
    }
  },
);
