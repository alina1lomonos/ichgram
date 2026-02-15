import api from "./axios";

export const getUserById = (userId) => api.get(`/users/${userId}`);

export const updateProfile = (formData) =>
  api.patch("/users/profile", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const searchUsers = (query) => api.get(`/users/search?q=${query}`);

export const checkUsername = (username) =>
  api.get("/users/check-username", {
    params: { username },
  });

// Получение профиля текущего пользователя
export const getMyProfile = () => api.get("/users/me");

// Получение постов пользователя
export const getUserPosts = (userId) => api.get(`/users/${userId}/posts`);
