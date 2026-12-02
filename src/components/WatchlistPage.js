import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { movieId } from "../Store/MovieSlice";
import { getWatchlist, toggleWatchlist } from "../utils/watchlist";
import "../assests/Css/view_more.css";
import "../assests/Css/Movie.css";

const WatchlistPage = () => {
  const [items, setItems] = useState(getWatchlist());
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const sync = () => setItems(getWatchlist());
    window.addEventListener("watchlist-updated", sync);
    window.scrollTo({ top: 0, behavior: "smooth" });
    return () => window.removeEventListener("watchlist-updated", sync);
  }, []);

  const handleOpen = (id) => {
    dispatch(movieId(id));
    navigate(`/movie/${id}`);
  };

  return (
    <div className="view_more_page">
      <div className="view_more_header">
        <div>
          <span className="view_more_kicker">PERSONAL COLLECTION</span>
          <h1>My Watchlist ({items.length})</h1>
        </div>
        <button
          type="button"
          className="btn-glass"
          onClick={() => navigate("/")}
        >
          <i className="fa-solid fa-compass"></i> Discover More
        </button>
      </div>

      {items.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "5rem 1.5rem",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "var(--radius-lg)",
          }}
        >
          <i
            className="fa-regular fa-bookmark"
            style={{ fontSize: "3rem", color: "var(--text-muted)", marginBottom: "1rem" }}
          ></i>
          <h3 style={{ color: "#fff", marginBottom: "0.5rem" }}>
            Your Watchlist is Empty
          </h3>
          <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
            Save movies and TV shows you want to watch later by clicking "+ My List".
          </p>
          <button
            type="button"
            className="btn-netflix"
            onClick={() => navigate("/")}
          >
            Browse Movies
          </button>
        </div>
      ) : (
        <div className="view_more_grid">
          {items.map((item) => {
            const year = (item.release_date || "").slice(0, 4);
            return (
              <div
                className="stream-card"
                key={item.id}
                onClick={() => handleOpen(item.id)}
              >
                <div className="stream-card-poster">
                  <img
                    src={
                      item.poster_path
                        ? `https://image.tmdb.org/t/p/w500/${item.poster_path}`
                        : "https://static.displate.com/857x1200/displate/2022-04-15/7422bfe15b3ea7b5933dffd896e9c7f9_46003a1b7353dc7b5a02949bd074432a.jpg"
                    }
                    alt={item.title}
                    loading="lazy"
                  />
                  {item.vote_average > 0 && (
                    <span className="stream-card-rating">
                      <i className="fa-solid fa-star"></i>{" "}
                      {Number(item.vote_average).toFixed(1)}
                    </span>
                  )}
                  <div className="stream-card-overlay">
                    <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.6rem" }}>
                      <div className="stream-card-play" style={{ marginBottom: 0 }}>
                        <i className="fa-solid fa-play"></i>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWatchlist(item);
                        }}
                        title="Remove from My List"
                        style={{
                          width: "38px",
                          height: "38px",
                          borderRadius: "50%",
                          border: "1px solid rgba(255,255,255,0.25)",
                          background: "rgba(0,0,0,0.65)",
                          color: "#fff",
                          cursor: "pointer",
                        }}
                      >
                        <i className="fa-solid fa-trash-can"></i>
                      </button>
                    </div>
                    <h5 className="stream-card-title">{item.title}</h5>
                    {year && <span className="stream-card-year">{year}</span>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default WatchlistPage;
