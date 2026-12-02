import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import "../assests/Css/SingeMovie.css";
import "../assests/Css/Movie.css";
import { useNavigate, useParams } from "react-router-dom";
import { movieId } from "../Store/MovieSlice";
import ModalVideo from "./ModalVideo";
import {
  fetchCredit,
  fetchSimiliar,
  fetchMoviedata,
} from "../utils/middleware";
import Loader from "./Loader";

const SingleMovie = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const data = useSelector((state) => state.Movie.moviedata);
  const similiar = useSelector((state) => state.Movie.similiar);
  const credit = useSelector((state) => state.Movie.credit);
  const isloading = useSelector((state) => state.Movie.isloading);

  const handleMovie = (value) => {
    dispatch(movieId(value));
    navigate(`/movie/${value}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    dispatch(fetchMoviedata(id));
    dispatch(fetchSimiliar(id));
    dispatch(fetchCredit(id));
  }, [id, dispatch]);

  const releaseYear = data?.release_date
    ? new Date(data.release_date).getFullYear()
    : "";

  return (
    <div className="single-movie-page">
      {/* Full-bleed Backdrop */}
      <div
        className="single-movie-backdrop"
        style={{
          backgroundImage: data?.backdrop_path
            ? `url('https://image.tmdb.org/t/p/w1920_and_h800_multi_faces/${data.backdrop_path}')`
            : "none",
        }}
      >
        <div className="single-backdrop-vignette" />
      </div>

      {/* Main Hero Content */}
      <div className="single-movie-hero">
        <div className="single-movie-poster">
          <img
            src={
              data?.poster_path
                ? `https://image.tmdb.org/t/p/w500/${data.poster_path}`
                : "https://static.displate.com/857x1200/displate/2022-04-15/7422bfe15b3ea7b5933dffd896e9c7f9_46003a1b7353dc7b5a02949bd074432a.jpg"
            }
            alt={data?.original_title || data?.title || "Movie Poster"}
          />
        </div>

        <div className="single-movie-info">
          <div className="single-meta-badges">
            {releaseYear && <span className="meta-pill">{releaseYear}</span>}
            <span className="meta-pill meta-pill-prime">MOVIE</span>
            {data?.vote_average > 0 && (
              <span className="rating-badge">
                <i className="fa-solid fa-star"></i>{" "}
                {Number(data.vote_average).toFixed(1)} TMDB
              </span>
            )}
            {data?.runtime > 0 && (
              <span className="meta-pill">
                <i className="fa-regular fa-clock"></i> {data.runtime} min
              </span>
            )}
          </div>

          <h1 className="single-movie-title">
            {data?.original_title || data?.title}
          </h1>

          {data?.tagline && (
            <p className="single-movie-tagline">"{data.tagline}"</p>
          )}

          {data?.genres?.length > 0 && (
            <div className="single-genres">
              {data.genres.map((item, index) => (
                <span key={item.id || index} className="genre-chip">
                  {item.name}
                </span>
              ))}
            </div>
          )}

          <div className="single-trailer-action">
            <ModalVideo id={data?.id} />
          </div>

          {data?.overview && (
            <p className="single-movie-overview">{data.overview}</p>
          )}

          <div className="single-specs-grid">
            <div className="spec-item">
              <span className="spec-label">Release Date</span>
              <span className="spec-value">{data?.release_date || "N/A"}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Status</span>
              <span className="spec-value">{data?.status || "N/A"}</span>
            </div>
            <div className="spec-item spec-item-wide">
              <span className="spec-label">Studios</span>
              <span className="spec-value">
                {data?.production_companies?.length > 0
                  ? data.production_companies.map((c) => c.name).join(", ")
                  : "N/A"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Cast Section */}
      {credit?.cast?.length > 0 && (
        <section className="single-section">
          <h2 className="single-section-title">Top Cast</h2>
          <div className="cast-scroll-row">
            {credit.cast.slice(0, 16).map((item, index) => (
              <div className="cast-profile-card" key={item.id || index}>
                <div className="cast-avatar">
                  <img
                    src={
                      item.profile_path
                        ? `https://image.tmdb.org/t/p/w300/${item.profile_path}`
                        : "https://www.pngitem.com/pimgs/m/42-424302_ic-ne-administrator-male-customer-image-black-and.png"
                    }
                    alt={item.original_name || item.name}
                    loading="lazy"
                  />
                </div>
                <p className="cast-actor-name">
                  {item.original_name || item.name}
                </p>
                <p className="cast-character-name">{item.character}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Similar Movies Section */}
      <section className="single-section">
        <h2 className="single-section-title">You May Also Like</h2>
        {isloading ? (
          <div className="movie-slider-track">
            {[...Array(6)].map((_, i) => (
              <div className="movie-card-skeleton" key={i}>
                <Loader />
              </div>
            ))}
          </div>
        ) : (
          <div className="similar-movies-grid">
            {similiar?.results?.slice(0, 12).map((item, index) => {
              const title =
                item.original_title || item.original_name || item.title;
              const year = (item.release_date || "").slice(0, 4);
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
      </section>
    </div>
  );
};

export default SingleMovie;
