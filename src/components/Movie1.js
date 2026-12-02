import React, { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { movieId } from "../Store/MovieSlice";
import { useNavigate } from "react-router-dom";
import "react-loading-skeleton/dist/skeleton.css";
import "../assests/Css/Movie.css";
import Loader from "./Loader";

const Movie1 = ({ Data }) => {
  const [data, setData] = useState([]);
  const rowRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (Data && Data.results && Data.results.length > 0) {
      setData(Data.results.slice(0, 15));
    }
  }, [Data]);

  const handleMovie = (value) => {
    dispatch(movieId(value));
    navigate(`/movie/${value}`);
  };

  const scrollRow = (direction) => {
    if (!rowRef.current) return;
    const scrollAmount = rowRef.current.clientWidth * 0.78;
    rowRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  if (!Data || Data.length === 0) {
    return (
      <div className="movie-slider-track">
        {[...Array(6)].map((_, i) => (
          <div className="movie-card-skeleton" key={i}>
            <Loader />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="movie-slider-wrapper">
      <button
        type="button"
        className="slider-arrow slider-arrow-left"
        onClick={() => scrollRow("left")}
        aria-label="Scroll left"
      >
        <i className="fa-solid fa-chevron-left"></i>
      </button>

      <div className="movie-slider-track" ref={rowRef}>
        {data.map((item, index) => {
          const title = item.original_title || item.original_name || item.title || item.name;
          const year = (item.release_date || item.first_air_date || "").slice(0, 4);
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

      <button
        type="button"
        className="slider-arrow slider-arrow-right"
        onClick={() => scrollRow("right")}
        aria-label="Scroll right"
      >
        <i className="fa-solid fa-chevron-right"></i>
      </button>
    </div>
  );
};

export default Movie1;
