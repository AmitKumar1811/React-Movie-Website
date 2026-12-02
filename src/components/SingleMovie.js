import React, { useEffect, useState, Suspense, lazy } from "react";
import { StaggerSection } from "./motion/MotionPrimitives";
import { useDispatch, useSelector } from "react-redux";
import "../assests/Css/SingeMovie.css";
import "../assests/Css/Movie.css";
import { useNavigate, useParams } from "react-router-dom";
import { movieId } from "../Store/MovieSlice";
import ModalVideo from "./ModalVideo";
import { isInWatchlist, toggleWatchlist } from "../utils/watchlist";
import { recordWatching } from "../utils/continueWatching";
import { getTmdbImageUrl } from "../utils/tmdbImage";
import {
  fetchCredit,
  fetchSimiliar,
  fetchMoviedata,
} from "../utils/middleware";
import Loader from "./Loader";

const InteractivePoster3D = lazy(() => import("./three/InteractivePoster3D"));

const SingleMovie = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const data = useSelector((state) => state.Movie.moviedata);
  const similiar = useSelector((state) => state.Movie.similiar);
  const credit = useSelector((state) => state.Movie.credit);
  const isloading = useSelector((state) => state.Movie.isloading);
  const [saved, setSaved] = useState(isInWatchlist(id));
  const [copied, setCopied] = useState(false);
  const [providers, setProviders] = useState([]);

  const handleToggleWatchlist = () => {
    toggleWatchlist(data);
    setSaved(isInWatchlist(id));
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: data?.original_title || data?.title || "PVR Prime",
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    navigator.clipboard?.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
    setSaved(isInWatchlist(id));
    fetch(
      `https://api.themoviedb.org/3/movie/${id}/watch/providers?api_key=1c00b53723982daca17d66f3b4630986`
    )
      .then((r) => r.json())
      .then((res) => {
        const inData = res?.results?.IN;
        setProviders(inData?.flatrate || inData?.rent || []);
      })
      .catch(() => setProviders([]));
  }, [id, dispatch]);

  useEffect(() => {
    if (data && data.id) {
      recordWatching(data, 35);
    }
  }, [data]);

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
          {data?.poster_path ? (
            <Suspense
              fallback={
                <img
                  src={getTmdbImageUrl(data.poster_path, "w500")}
                  alt={data?.original_title || data?.title || "Movie Poster"}
                />
              }
            >
              <InteractivePoster3D
                posterUrl={getTmdbImageUrl(data.poster_path, "w500")}
              />
            </Suspense>
          ) : (
            <img
              src="https://static.displate.com/857x1200/displate/2022-04-15/7422bfe15b3ea7b5933dffd896e9c7f9_46003a1b7353dc7b5a02949bd074432a.jpg"
              alt="Movie Poster"
            />
          )}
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

          <div className="single-trailer-action" style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
            <ModalVideo id={data?.id} />
            <button
              type="button"
              className="btn-glass"
              onClick={handleToggleWatchlist}
            >
              <i className={saved ? "fa-solid fa-check" : "fa-solid fa-plus"}></i>
              {saved ? "In My List" : "My List"}
            </button>
            <button
              type="button"
              className="btn-glass"
              onClick={handleShare}
            >
              <i className={copied ? "fa-solid fa-check" : "fa-solid fa-share-nodes"}></i>
              {copied ? "Link Copied!" : "Share"}
            </button>
          </div>

          {data?.overview && (
            <p className="single-movie-overview">{data.overview}</p>
          )}

          {providers.length > 0 && (
            <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "1.25rem", flexWrap: "wrap" }}>
              <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase" }}>
                Streaming in India:
              </span>
              {providers.slice(0, 5).map((p) => (
                <img
                  key={p.provider_id}
                  src={`https://image.tmdb.org/t/p/w92${p.logo_path}`}
                  alt={p.provider_name}
                  title={p.provider_name}
                  style={{ width: 34, height: 34, borderRadius: 8, border: "1px solid var(--border-subtle)" }}
                />
              ))}
            </div>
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
        <StaggerSection className="single-section">
          <h2 className="single-section-title">Top Cast</h2>
          <div className="cast-scroll-row">
            {credit.cast.slice(0, 16).map((item, index) => (
              <div
                className="cast_profile_card cast-profile-card"
                key={item.id || index}
                style={{ cursor: "pointer" }}
                onClick={() => navigate(`/person/${item.id}`)}
              >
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
        </StaggerSection>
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
