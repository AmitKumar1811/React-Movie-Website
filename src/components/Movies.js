import React, { useEffect, useState } from "react";
import "../assests/Css/Movie.css";
import { useDispatch, useSelector } from "react-redux";
import Poster from "./Poster";
import Movie1 from "./Movie1";
import { useNavigate } from "react-router-dom";
import { getContinueWatching } from "../utils/continueWatching";
import {
  fetchnowplaying,
  fetchtoprated,
  fetchtvpopular,
  fetchtvrated,
} from "../utils/middleware";

const VIBES = [
  { id: "mind", label: "Mind-Bending", params: "with_genres=878,9648&sort_by=vote_average.desc&vote_count.gte=500" },
  { id: "short", label: "Under 90 Mins", params: "with_runtime.lte=90&sort_by=popularity.desc" },
  { id: "acclaimed", label: "8.5+ Acclaimed", params: "vote_average.gte=8.2&vote_count.gte=1000&sort_by=vote_average.desc" },
  { id: "action", label: "Action & Adrenaline", params: "with_genres=28,53&sort_by=popularity.desc" },
];

const Movies = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const contents1 = useSelector((state) => state.HomeExplore.content1);
  const contents2 = useSelector((state) => state.HomeExplore.content2);
  const contents3 = useSelector((state) => state.HomeExplore.content3);
  const contents4 = useSelector((state) => state.HomeExplore.content4);
  const [continueList, setContinueList] = useState(getContinueWatching());
  const [activeVibe, setActiveVibe] = useState(null);
  const [vibeResults, setVibeResults] = useState([]);

  const handleVibeSelect = async (vibe) => {
    if (activeVibe?.id === vibe.id) {
      setActiveVibe(null);
      setVibeResults([]);
      return;
    }
    setActiveVibe(vibe);
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/discover/movie?api_key=1c00b53723982daca17d66f3b4630986&${vibe.params}`
      );
      const data = await res.json();
      setVibeResults(data.results || []);
    } catch {
      setVibeResults([]);
    }
  };

  useEffect(() => {
    const syncCW = () => setContinueList(getContinueWatching());
    window.addEventListener("continue-watching-updated", syncCW);
    return () => window.removeEventListener("continue-watching-updated", syncCW);
  }, []);

  useEffect(() => {
    dispatch(fetchnowplaying());
    dispatch(fetchtoprated());
    dispatch(fetchtvpopular());
    dispatch(fetchtvrated());
  }, [dispatch]);

  const handleMovie = (value, data) => {
    navigate(`/movie_all/${value}`, { state: { data } });
  };

  const sections = [
    { title: "Trending Now", type: "trending", data: contents1, badge: "HOT" },
    { title: "Now Playing in Theaters", type: "now_playing", data: contents2 },
    { title: "Popular TV Series", type: "trending_tv", data: contents3, badge: "PRIME" },
    { title: "Top Rated TV Shows", type: "tv_top", data: contents4 },
  ];

  return (
    <main className="home-main">
      <Poster />
      <div className="movie-rows-container">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", alignItems: "center" }}>
          <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--text-muted)", letterSpacing: "0.08em", marginRight: "0.35rem" }}>
            SMART VIBES:
          </span>
          {VIBES.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => handleVibeSelect(v)}
              style={{
                background: activeVibe?.id === v.id ? "var(--accent-red)" : "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.14)",
                color: "#fff",
                padding: "0.38rem 0.9rem",
                borderRadius: "999px",
                fontSize: "0.82rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {v.label}
            </button>
          ))}
        </div>

        {activeVibe && vibeResults.length > 0 && (
          <section className="movie-row-section">
            <div className="movie-row-header">
              <div className="movie-row-title-group">
                <h2 className="movie-row-title">{activeVibe.label}</h2>
                <span className="row-badge badge-hot">VIBE</span>
              </div>
            </div>
            <Movie1 Data={{ results: vibeResults }} />
          </section>
        )}

        {continueList.length > 0 && (
          <section className="movie-row-section">
            <div className="movie-row-header">
              <div className="movie-row-title-group">
                <h2 className="movie-row-title">Continue Watching</h2>
                <span className="row-badge badge-prime">RESUME</span>
              </div>
            </div>
            <Movie1 Data={{ results: continueList }} />
          </section>
        )}
        {sections.map((section) => (
          <section className="movie-row-section" key={section.type}>
            <div className="movie-row-header">
              <div className="movie-row-title-group">
                <h2 className="movie-row-title">{section.title}</h2>
                {section.badge && (
                  <span
                    className={`row-badge ${
                      section.badge === "PRIME" ? "badge-prime" : "badge-hot"
                    }`}
                  >
                    {section.badge}
                  </span>
                )}
              </div>
              <button
                type="button"
                className="explore-all-btn"
                onClick={() => handleMovie(section.type, section.data)}
              >
                Explore All <i className="fa-solid fa-chevron-right"></i>
              </button>
            </div>
            <Movie1 Data={section.data} />
          </section>
        ))}
      </div>
    </main>
  );
};

export default Movies;
