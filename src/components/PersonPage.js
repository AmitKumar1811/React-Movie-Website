import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { movieId } from "../Store/MovieSlice";
import { getTmdbImageUrl } from "../utils/tmdbImage";
import "../assests/Css/SingeMovie.css";
import "../assests/Css/Movie.css";

const TMDB_KEY = "1c00b53723982daca17d66f3b4630986";

const PersonPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [person, setPerson] = useState(null);
  const [credits, setCredits] = useState([]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    fetch(
      `https://api.themoviedb.org/3/person/${id}?api_key=${TMDB_KEY}&append_to_response=combined_credits`
    )
      .then((r) => r.json())
      .then((data) => {
        setPerson(data);
        const cast = data?.combined_credits?.cast || [];
        const sorted = [...cast].sort(
          (a, b) => (b.popularity || 0) - (a.popularity || 0)
        );
        setCredits(sorted.slice(0, 18));
      })
      .catch(() => setPerson(null));
  }, [id]);

  if (!person) {
    return (
      <div className="view_more_page" style={{ textAlign: "center", paddingTop: "8rem" }}>
        <span className="modern-spinner" />
      </div>
    );
  }

  return (
    <div className="view_more_page">
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "flex",
          gap: "2.5rem",
          flexWrap: "wrap",
          alignItems: "flex-start",
          marginBottom: "3rem",
        }}
      >
        <img
          src={getTmdbImageUrl(person.profile_path, "w500")}
          alt={person.name}
          style={{
            width: 240,
            borderRadius: "var(--radius-lg)",
            border: "1px solid var(--border-subtle)",
            boxShadow: "var(--shadow-card)",
          }}
        />
        <div style={{ flex: 1, minWidth: 260 }}>
          <span className="view_more_kicker">
            {person.known_for_department || "ARTIST"}
          </span>
          <h1 style={{ color: "#fff", marginBottom: "0.75rem" }}>{person.name}</h1>
          <div style={{ display: "flex", gap: "1.25rem", color: "var(--text-secondary)", fontSize: "0.88rem", marginBottom: "1rem", flexWrap: "wrap" }}>
            {person.birthday && <span>Born: {person.birthday}</span>}
            {person.place_of_birth && <span>From: {person.place_of_birth}</span>}
          </div>
          <p style={{ color: "#d1d5db", lineHeight: 1.7, maxWidth: 760 }}>
            {person.biography || "No biography available."}
          </p>
        </div>
      </div>

      <h2 className="single-section-title">Known For</h2>
      <div className="view_more_grid">
        {credits.map((item, idx) => {
          const title = item.title || item.name || item.original_title;
          return (
            <div
              key={`${item.id}-${idx}`}
              className="stream-card"
              onClick={() => {
                dispatch(movieId(item.id));
                navigate(`/movie/${item.id}`);
              }}
            >
              <div className="stream-card-poster">
                <img
                  src={getTmdbImageUrl(item.poster_path, "w500")}
                  alt={title}
                  loading="lazy"
                />
                {item.vote_average > 0 && (
                  <span className="stream-card-rating">
                    <i className="fa-solid fa-star" /> {item.vote_average.toFixed(1)}
                  </span>
                )}
                <div className="stream-card-overlay">
                  <div className="stream-card-play">
                    <i className="fa-solid fa-play" />
                  </div>
                  <h5 className="stream-card-title">{title}</h5>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PersonPage;
