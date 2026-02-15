import api from "./axios";

export const toggleLike = (postId) => api.post(`/likes/${postId}`);

export const getPostLikes = (postId) => api.get(`/likes/${postId}`);
