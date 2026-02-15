import api from "./axios";

export const getAllPosts = () => api.get("/posts");

export const getUserPosts = (userId) => api.get(`/posts/user/${userId}`);

export const getPostById = (postId) => api.get(`/posts/${postId}`);

export const createPost = (formData) =>
  api.post("/posts", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const updatePost = (postId, data) => api.put(`/posts/${postId}`, data);

export const deletePost = (postId) => api.delete(`/posts/${postId}`);

export const getExplorePosts = () => api.get("/posts/explore");

// Получение постов текущего пользователя
export const getMyPosts = () => api.get("/posts/my");

export const getPosts = () => api.get("/posts");
