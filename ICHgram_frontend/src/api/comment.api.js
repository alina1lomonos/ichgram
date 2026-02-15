import api from "./axios";

export const getCommentsByPost = (postId) => api.get(`/comments/${postId}`);

export const addComment = (postId, text) =>
  api.post(`/comments/${postId}`, { text });

export const deleteComment = (commentId) =>
  api.delete(`/comments/${commentId}`);
