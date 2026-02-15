export const formatImageSrc = (src, baseUrl) => {
  if (!src) return null;

  if (src.startsWith("data:") || src.startsWith("http")) {
    return src;
  }

  const cleanBaseUrl = baseUrl.replace(/\/api$/, "").replace(/\/$/, "");
  const cleanSrc = src.startsWith("/") ? src : `/${src}`;

  return `${cleanBaseUrl}${cleanSrc}`;
};
