import React, { useEffect } from "react";
import "../assests/Css/Movie.css";
import { useDispatch, useSelector } from "react-redux";
import Poster from "./Poster";
import Movie1 from "./Movie1";
import { useNavigate } from "react-router-dom";
import {
  fetchnowplaying,
  fetchtoprated,
  fetchtvpopular,
  fetchtvrated,
} from "../utils/middleware";

const Movies = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const contents1 = useSelector((state) => state.HomeExplore.content1);
  const contents2 = useSelector((state) => state.HomeExplore.content2);
  const contents3 = useSelector((state) => state.HomeExplore.content3);
  const contents4 = useSelector((state) => state.HomeExplore.content4);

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
