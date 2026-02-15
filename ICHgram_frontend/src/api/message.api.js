import api from "./axios";

export const getMessages = (userId) => api.get(`/messages/${userId}`);

export const sendMessage = (data) => api.post("/messages", data);
