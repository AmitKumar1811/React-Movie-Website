const STORAGE_KEY = "pvr_prime_watchlist";

export const getWatchlist = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const isInWatchlist = (id) => {
  const list = getWatchlist();
  return list.some((item) => String(item.id) === String(id));
};

export const toggleWatchlist = (movie) => {
  if (!movie || !movie.id) return getWatchlist();
  const list = getWatchlist();
  const exists = list.some((item) => String(item.id) === String(movie.id));
  const updated = exists
    ? list.filter((item) => String(item.id) !== String(movie.id))
    : [
        {
          id: movie.id,
          title: movie.original_title || movie.original_name || movie.title || movie.name,
          poster_path: movie.poster_path || null,
          backdrop_path: movie.backdrop_path || null,
          vote_average: movie.vote_average || 0,
          release_date: movie.release_date || movie.first_air_date || "",
        },
        ...list,
      ];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event("watchlist-updated"));
  return updated;
};
