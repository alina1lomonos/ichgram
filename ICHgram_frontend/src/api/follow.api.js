import api from "./axios";

export const toggleFollow = (userId) => api.post(`/follow/${userId}`);

export const getFollowers = (userId) => api.get(`/followers/${userId}`);

export const getFollowing = (userId) => api.get(`/following/${userId}`);
