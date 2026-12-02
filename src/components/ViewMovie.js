import React, { useEffect, useState, Suspense, lazy } from "react";
import "../assests/Css/view_more.css";
import "../assests/Css/Movie.css";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Loader from "./Loader";
import { useDispatch, useSelector } from "react-redux";
import { movieId } from "../Store/MovieSlice";
import FilterOption from "./FilterCanvas";
import {
  fetchnowplaying,
  fetchtoprated,
  fetchtvpopular,
  fetchtvrated,
} from "../utils/middleware";

const Coverflow3D = lazy(() => import("./three/Coverflow3D"));

const TITLE_MAP = {
  trending: "Trending Movies",
  now_playing: "Now Playing in Theaters",
  trending_tv: "Popular TV Series",
  tv_top: "Top Rated TV Shows",
  search_movies: "Search Results",
};

const ViewMovie = () => {
  const data = useLocation();
  const { type } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [Moviedata, setMoviedata] = useState([]);
  const [viewMode, setViewMode] = useState("grid");

  const Movie = useSelector((state) => state.GenreExplore.GenresMovie);
  const contents1 = useSelector((state) => state.HomeExplore.content1);
  const contents2 = useSelector((state) => state.HomeExplore.content2);
  const contents3 = useSelector((state) => state.HomeExplore.content3);
  const contents4 = useSelector((state) => state.HomeExplore.content4);

  const handleMovie = (value) => {
    dispatch(movieId(value));
    navigate(`/movie/${value}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (data.state?.data) {
      if (data.pathname === "/movie_all/search_movies") {
        setMoviedata(data.state.data);
      } else {
        setMoviedata(data.state.data.results || []);
      }
    } else if (Movie && Movie.length !== 0 && Movie.results) {
      setMoviedata(Movie.results);
    } else {
      // Fallback for direct URL navigation or page refresh
      if (type === "trending") {
        if (contents1?.results) setMoviedata(contents1.results);
        else dispatch(fetchnowplaying());
      } else if (type === "now_playing") {
        if (contents2?.results) setMoviedata(contents2.results);
        else dispatch(fetchtoprated());
      } else if (type === "trending_tv") {
        if (contents3?.results) setMoviedata(contents3.results);
        else dispatch(fetchtvpopular());
      } else if (type === "tv_top") {
        if (contents4?.results) setMoviedata(contents4.results);
        else dispatch(fetchtvrated());
      }
    }
  }, [data.key, data.state, data.pathname, type, Movie, contents1, contents2, contents3, contents4, dispatch]);

  const pageTitle = TITLE_MAP[type] || "Explore Movies & Shows";

  return (
    <div className="view_more_page">
      <div className="view_more_header">
        <div>
          <span className="view_more_kicker">BROWSE COLLECTION</span>
          <h1>{pageTitle}</h1>
        </div>
        <div className="filter_wrapper" style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
          <div style={{ display: "flex", background: "rgba(255,255,255,0.06)", borderRadius: "8px", padding: "3px", border: "1px solid var(--border-subtle)" }}>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              style={{
                background: viewMode === "grid" ? "var(--accent-red)" : "transparent",
                color: "#fff",
                border: "none",
                padding: "0.35rem 0.8rem",
                borderRadius: "6px",
                fontSize: "0.8rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode("arc")}
              style={{
                background: viewMode === "arc" ? "var(--accent-red)" : "transparent",
                color: "#fff",
                border: "none",
                padding: "0.35rem 0.8rem",
                borderRadius: "6px",
                fontSize: "0.8rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              3D Arc
            </button>
          </div>
          <FilterOption />
        </div>
      </div>

      {!Moviedata || Moviedata.length === 0 ? (
        <div className="view_more_grid">
          {[...Array(12)].map((_, i) => (
            <div className="movie-card-skeleton" key={i}>
              <Loader />
            </div>
          ))}
        </div>
      ) : viewMode === "arc" ? (
        <Suspense fallback={<div style={{ padding: "4rem", textAlign: "center", color: "#fff" }}>Loading 3D Arc...</div>}>
          <Coverflow3D items={Moviedata} onOpenMovie={handleMovie} />
        </Suspense>
      ) : (
        <div className="view_more_grid">
          {Moviedata.map((item, index) => {
            const title =
              item.original_title || item.original_name || item.title || item.name;
            const year = (item.release_date || item.first_air_date || "").slice(
              0,
              4
            );
            return (
              <div
                className="stream-card"
                key={item.id || index}
                onClick={() => handleMovie(item.id)}
              >
                <div className="stream-card-poster">
                  <img
                    src={
                      item.poster_path
                        ? `https://image.tmdb.org/t/p/w500/${item.poster_path}`
                        : "https://static.displate.com/857x1200/displate/2022-04-15/7422bfe15b3ea7b5933dffd896e9c7f9_46003a1b7353dc7b5a02949bd074432a.jpg"
                    }
                    alt={title}
                    loading="lazy"
                  />
                  {item.vote_average > 0 && (
                    <span className="stream-card-rating">
                      <i className="fa-solid fa-star"></i>{" "}
                      {item.vote_average.toFixed(1)}
                    </span>
                  )}
                  <div className="stream-card-overlay">
                    <div className="stream-card-play">
                      <i className="fa-solid fa-play"></i>
                    </div>
                    <h5 className="stream-card-title">{title}</h5>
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

export default ViewMovie;
