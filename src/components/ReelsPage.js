import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { movieId } from "../Store/MovieSlice";
import { isInWatchlist, toggleWatchlist } from "../utils/watchlist";

const TMDB_KEY = "1c00b53723982daca17d66f3b4630986";

const ReelsPage = () => {
  const [reels, setReels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [, setTick] = useState(0);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const loadReels = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/trending/movie/week?api_key=${TMDB_KEY}`
        );
        const data = await res.json();
        const movies = (data.results || []).slice(0, 8);

        const withTrailers = await Promise.all(
          movies.map(async (m) => {
            try {
              const vRes = await fetch(
                `https://api.themoviedb.org/3/movie/${m.id}/videos?api_key=${TMDB_KEY}`
              );
              const vData = await vRes.json();
              const trailer =
                vData.results?.find(
                  (v) => v.type === "Trailer" && v.site === "YouTube"
                ) || vData.results?.[0];
              return trailer ? { ...m, trailerKey: trailer.key } : null;
            } catch {
              return null;
            }
          })
        );
        setReels(withTrailers.filter(Boolean));
      } finally {
        setLoading(false);
      }
    };
    loadReels();
  }, []);

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--bg-primary)",
          color: "#fff",
        }}
      >
        <span className="modern-spinner" style={{ width: 32, height: 32 }} />
      </div>
    );
  }

  return (
    <div
      style={{
        height: "100vh",
        overflowY: "scroll",
        scrollSnapType: "y mandatory",
        background: "#000",
        paddingTop: "68px",
      }}
    >
      {reels.map((item) => {
        const saved = isInWatchlist(item.id);
        return (
          <div
            key={item.id}
            style={{
              height: "calc(100vh - 68px)",
              scrollSnapAlign: "start",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#050608",
            }}
          >
            <iframe
              src={`https://www.youtube.com/embed/${item.trailerKey}?rel=0&modestbranding=1`}
              title={item.title}
              style={{
                width: "min(92vw, 960px)",
                height: "min(72vh, 540px)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: "16px",
              }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />

            <div
              style={{
                position: "absolute",
                bottom: "2.2rem",
                left: "50%",
                transform: "translateX(-50%)",
                width: "min(92vw, 960px)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "1rem",
                background: "rgba(10,12,18,0.82)",
                backdropFilter: "blur(12px)",
                padding: "0.9rem 1.25rem",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div>
                <h4 style={{ margin: 0, color: "#fff", fontSize: "1.1rem" }}>
                  {item.title || item.original_title}
                </h4>
                <span style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>
                  ★ {item.vote_average?.toFixed(1)} • {(item.release_date || "").slice(0, 4)}
                </span>
              </div>
              <div style={{ display: "flex", gap: "0.65rem" }}>
                <button
                  type="button"
                  className="btn-glass"
                  onClick={() => {
                    toggleWatchlist(item);
                    setTick((t) => t + 1);
                  }}
                >
                  <i className={saved ? "fa-solid fa-check" : "fa-solid fa-plus"} />
                  {saved ? "In My List" : "My List"}
                </button>
                <button
                  type="button"
                  className="btn-netflix"
                  onClick={() => {
                    dispatch(movieId(item.id));
                    navigate(`/movie/${item.id}`);
                  }}
                >
                  Details & Book
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ReelsPage;
