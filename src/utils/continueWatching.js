const CW_KEY = "pvr_prime_continue_watching";

export const getContinueWatching = () => {
  try {
    const raw = localStorage.getItem(CW_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const recordWatching = (movie, progress = 42) => {
  if (!movie || !movie.id) return;
  const list = getContinueWatching().filter(
    (item) => String(item.id) !== String(movie.id)
  );
  const entry = {
    id: movie.id,
    title:
      movie.original_title || movie.original_name || movie.title || movie.name,
    poster_path: movie.poster_path || null,
    backdrop_path: movie.backdrop_path || null,
    vote_average: movie.vote_average || 0,
    release_date: movie.release_date || movie.first_air_date || "",
    progress,
    updatedAt: Date.now(),
  };
  const updated = [entry, ...list].slice(0, 12);
  localStorage.setItem(CW_KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event("continue-watching-updated"));
};
