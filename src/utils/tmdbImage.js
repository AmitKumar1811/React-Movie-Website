const FALLBACK_POSTER =
  "https://static.displate.com/857x1200/displate/2022-04-15/7422bfe15b3ea7b5933dffd896e9c7f9_46003a1b7353dc7b5a02949bd074432a.jpg";

export const getTmdbImageUrl = (path, size = "w500") => {
  if (!path) return FALLBACK_POSTER;
  const cleanPath = String(path).replace(/^\/+/, "");
  return `https://image.tmdb.org/t/p/${size}/${cleanPath}`;
};
