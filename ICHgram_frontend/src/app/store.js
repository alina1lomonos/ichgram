import { configureStore } from "@reduxjs/toolkit";
import authReducer, { logout } from "../features/auth/authSlice";
import { setLogoutHandler } from "../utils/logoutHandler";
import userReducer from "../features/user/userSlice";
import postReducer from "../features/post/postSlice";
import likeReducer from "../features/like/likeSlice";
import commentReducer from "../features/comment/commentSlice";
import followReducer from "../features/follow/followSlice";
import messageReducer from "../features/message/messageSlice";
import notificationReducer from "../features/notification/notificationSlice";

setLogoutHandler(() => store.dispatch(logout()));

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    posts: postReducer,
    like: likeReducer,
    comment: commentReducer,
    follow: followReducer,
    messages: messageReducer,
    notifications: notificationReducer,
  },
  devTools: import.meta.env.MODE !== "production",
});

setLogoutHandler(() => {
  store.dispatch(logout());
});

// Типы и утилиты
export const dispatch = store.dispatch;
export const getState = store.getState;
export default store;
