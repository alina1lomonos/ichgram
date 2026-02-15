import { formatDistanceToNow, format } from "date-fns";

export const formatDateFromNow = (date) => {
  if (!date) return "";

  return formatDistanceToNow(new Date(date), {
    addSuffix: true,
  });
};

export const formatDate = (date, pattern = "dd.MM.yyyy HH:mm") => {
  if (!date) return "";

  return format(new Date(date), pattern);
};
