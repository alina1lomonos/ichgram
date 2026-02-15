import api from "./axios";

export const getNotifications = () => api.get("/notifications");

export const markNotificationAsRead = (notificationId) =>
  api.put(`/notifications/${notificationId}/read`);
