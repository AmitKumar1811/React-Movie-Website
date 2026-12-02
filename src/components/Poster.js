import React, { useEffect, Suspense, lazy } from "react";
import "../assests/Css/poster.css";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { movieId } from "../Store/MovieSlice";
import { fetchposterdata } from "../utils/middleware";
import loaderimage from "../assests/image/money.jpg";

const AmbientParticles = lazy(() => import("./three/AmbientParticles"));

const Poster = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loading = useSelector((state) => state.HomeExplore.posterloading);
  const data = useSelector((state) => state.HomeExplore.postercontent.results);

  const truncateOverview = (text = "") => {
    const words = text.split(" ");
    if (words.length <= 28) return text;
    return words.slice(0, 28).join(" ") + "...";
  };

  const handleMovie = (value) => {
    dispatch(movieId(value));
    navigate(`/movie/${value}`);
  };

  const carouselSettings = {
    autoPlay: true,
    autoPlayInterval: 4500,
    animationDuration: 800,
    infinite: true,
    items: 1,
    mouseTracking: true,
    disableButtonsControls: true,
    disableDotsControls: false,
  };

  useEffect(() => {
    dispatch(fetchposterdata());
  }, [dispatch]);

  return (
    <section className="hero-section">
      <Suspense fallback={null}>
        <AmbientParticles color="#e50914" />
      </Suspense>
      {loading || !data ? (
        <div className="hero-skeleton">
          <img src={loaderimage} alt="Loading featured" />
          <div className="hero-vignette" />
        </div>
      ) : (
        <AliceCarousel {...carouselSettings}>
          {data.slice(0, 6).map((item, index) => (
            <div className="hero-slide" key={item.id || index}>
              <img
                className="hero-backdrop"
                src={`https://www.themoviedb.org/t/p/w1920_and_h800_multi_faces/${item.backdrop_path}`}
                alt={item.original_title || item.original_name}
              />
              <div className="hero-vignette" />
              <div className="hero-content">
                <div className="hero-badges">
                  <span className="hero-trending-tag">
                    <i className="fa-solid fa-fire"></i> #{index + 1} Trending
                  </span>
                  {item.media_type && (
                    <span className="hero-type-tag">
                      {item.media_type.toUpperCase()}
                    </span>
                  )}
                  {item.vote_average > 0 && (
                    <span className="rating-badge">
                      <i className="fa-solid fa-star"></i>{" "}
                      {item.vote_average.toFixed(1)}
                    </span>
                  )}
                </div>

                <h1 className="hero-title">
                  {item.original_title || item.original_name || item.title}
                </h1>

                <p className="hero-overview">
                  {truncateOverview(item.overview)}
                </p>

                <div className="hero-actions">
                  <button
                    className="btn-netflix"
                    onClick={() => handleMovie(item.id)}
                  >
                    <i className="fa-solid fa-play"></i> Watch Now
                  </button>
                  <button
                    className="btn-glass"
                    onClick={() => handleMovie(item.id)}
                  >
                    <i className="fa-solid fa-circle-info"></i> More Info
                  </button>
                </div>
              </div>
            </div>
          ))}
        </AliceCarousel>
      )}
    </section>
  );
};

export default Poster;
