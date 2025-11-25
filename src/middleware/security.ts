export const sanitizeMailBody = (body: string) => body.replace(/(\r\n|\r|\n)+/g, "\n").trim();

export const enforceHttps = (url?: string) => {
  if (!url) return undefined;
  if (url.startsWith("https://")) return url;
  if (url.startsWith("http://")) {
    return url.replace("http://", "https://");
  }
  if (url.startsWith("//")) {
    return `https:${url}`;
  }
  return url;
};
