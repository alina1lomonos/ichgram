import { createAsyncThunk } from "@reduxjs/toolkit";
import { login, register } from "../../api/auth.api";
import { getMyProfile } from "../../api/user.api";

/* Логин */
export const loginThunk = createAsyncThunk(
  "auth/login",
  async (data, { rejectWithValue }) => {
    try {
      const res = await login(data);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Login failed");
    }
  },
);

/* Регистрация */
export const registerThunk = createAsyncThunk(
  "auth/register",
  async (data, { rejectWithValue }) => {
    try {
      const res = await register(data);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Registration failed",
      );
    }
  },
);

/* Получение текущего пользователя по токену */
export const getMeThunk = createAsyncThunk(
  "auth/getMyProfile",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getMyProfile();
      return res.data;
    } catch (error) {
      return rejectWithValue("Unauthorized");
    }
  },
);
