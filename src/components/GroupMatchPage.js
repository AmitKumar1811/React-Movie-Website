import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { movieId } from "../Store/MovieSlice";

const GroupMatchPage = () => {
  const [movies, setMovies] = useState([]);
  const [index, setIndex] = useState(0);
  const [player, setPlayer] = useState(1);
  const [p1Likes, setP1Likes] = useState(new Set());
  const [match, setMatch] = useState(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    fetch(
      "https://api.themoviedb.org/3/trending/movie/week?api_key=1c00b53723982daca17d66f3b4630986"
    )
      .then((r) => r.json())
      .then((d) => setMovies(d.results || []))
      .catch(() => setMovies([]));
  }, []);

  const current = movies[index];

  const handleVote = (liked) => {
    if (!current) return;
    if (player === 1) {
      if (liked) {
        setP1Likes((prev) => new Set(prev).add(current.id));
      }
      if (index + 1 < movies.length) {
        setIndex(index + 1);
      } else {
        setPlayer(2);
        setIndex(0);
      }
    } else {
      if (liked && p1Likes.has(current.id)) {
        setMatch(current);
        return;
      }
      if (index + 1 < movies.length) {
        setIndex(index + 1);
      } else {
        setIndex(0);
      }
    }
  };

  return (
    <div
      className="view_more_page"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <span className="view_more_kicker">2-PLAYER SWIPE-TO-DECIDE</span>
      <h1 style={{ marginBottom: "0.5rem" }}>Group Movie Match</h1>
      <p style={{ color: "var(--text-secondary)", marginBottom: "2rem" }}>
        {match
          ? "It's a Match! Both players picked this title."
          : `Player ${player}'s Turn — Swipe through trending movies`}
      </p>

      {match ? (
        <div
          style={{
            background: "var(--bg-card)",
            border: "2px solid var(--accent-red)",
            borderRadius: "var(--radius-lg)",
            padding: "1.5rem",
            maxWidth: 360,
          }}
        >
          <img
            src={`https://image.tmdb.org/t/p/w500${match.poster_path}`}
            alt={match.title}
            style={{ width: "100%", borderRadius: 12, marginBottom: "1rem" }}
          />
          <h3 style={{ color: "#fff" }}>{match.title || match.original_title}</h3>
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", marginTop: "1rem" }}>
            <button
              type="button"
              className="btn-netflix"
              onClick={() => {
                dispatch(movieId(match.id));
                navigate(`/movie/${match.id}`);
              }}
            >
              Watch & Book
            </button>
            <button
              type="button"
              className="btn-glass"
              onClick={() => {
                setMatch(null);
                setPlayer(1);
                setIndex(0);
                setP1Likes(new Set());
              }}
            >
              Play Again
            </button>
          </div>
        </div>
      ) : current ? (
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "var(--radius-lg)",
            padding: "1.25rem",
            maxWidth: 340,
            width: "100%",
          }}
        >
          <img
            src={`https://image.tmdb.org/t/p/w500${current.poster_path}`}
            alt={current.title}
            style={{ width: "100%", borderRadius: 12, marginBottom: "1rem" }}
          />
          <h4 style={{ color: "#fff", marginBottom: "0.25rem" }}>
            {current.title || current.original_title}
          </h4>
          <p style={{ color: "var(--accent-gold)", fontSize: "0.85rem", marginBottom: "1.25rem" }}>
            ★ {current.vote_average?.toFixed(1)} • {(current.release_date || "").slice(0, 4)}
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
            <button
              type="button"
              className="btn-glass"
              onClick={() => handleVote(false)}
            >
              <i className="fa-solid fa-xmark"></i> Pass
            </button>
            <button
              type="button"
              className="btn-netflix"
              onClick={() => handleVote(true)}
            >
              <i className="fa-solid fa-heart"></i> Like
            </button>
          </div>
          {player === 1 && (
            <button
              type="button"
              onClick={() => {
                setPlayer(2);
                setIndex(0);
              }}
              style={{
                marginTop: "1rem",
                background: "none",
                border: "none",
                color: "var(--accent-prime)",
                fontSize: "0.82rem",
                cursor: "pointer",
              }}
            >
              Pass device to Player 2 →
            </button>
          )}
        </div>
      ) : (
        <span className="modern-spinner" />
      )}
    </div>
  );
};

export default GroupMatchPage;
