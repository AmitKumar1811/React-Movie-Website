import React, { useEffect, useState, useRef } from "react";
import "../assests/Css/Navbar.css";
import Img from "../assests/image/pvr.png";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { movieId } from "../Store/MovieSlice";
import { fetchSearchdata } from "../utils/middleware";
import { getsearchloading } from "../Store/HomeSlice";
import { getWatchlist } from "../utils/watchlist";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const [searchfield, setSearchfield] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [enable, setEnable] = useState(false);
  const [watchlistCount, setWatchlistCount] = useState(getWatchlist().length);

  useEffect(() => {
    const syncWatchlist = () => setWatchlistCount(getWatchlist().length);
    window.addEventListener("watchlist-updated", syncWatchlist);
    return () => window.removeEventListener("watchlist-updated", syncWatchlist);
  }, []);

  const contents1 = useSelector((state) => state.HomeExplore.content1);
  const contents2 = useSelector((state) => state.HomeExplore.content2);
  const contents3 = useSelector((state) => state.HomeExplore.content3);
  const Searchloading = useSelector((state) => state.HomeExplore.searchloading);
  const Searchdata = useSelector((state) => state.HomeExplore.searchcontent);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMovie = (value) => {
    setSearchfield("");
    dispatch(getsearchloading());
    dispatch(movieId(value));
    navigate(`/movie/${value}`);
  };

  const handleLinkMovie = (value, data) => {
    navigate(`/movie_all/${value}`, { state: { data } });
  };

  const handleSearchMovie = (value, data) => {
    setSearchfield("");
    dispatch(getsearchloading());
    navigate(`/movie_all/${value}`, { state: { data } });
  };

  useEffect(() => {
    if (searchfield.length >= 3) {
      dispatch(fetchSearchdata(searchfield));
    } else {
      dispatch(getsearchloading());
    }
  }, [searchfield, dispatch]);

  const buttonRef = useRef(null);
  const handleLinkClick = () => {
    if (window.innerWidth <= 992 && buttonRef.current) {
      buttonRef.current.click();
    }
  };

  return (
    <nav
      className={`navbar navbar-expand-lg modern-navbar ${
        scrolled || enable ? "navbar-scrolled" : ""
      }`}
    >
      <div className="container-fluid modern-nav-container">
        <Link className="navbar-brand modern-brand" to="/">
          <img src={Img} alt="PVR Movies" />
          <span className="brand-badge">PRIME</span>
        </Link>

        <button
          ref={buttonRef}
          className="navbar-toggler modern-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarScroll"
          aria-controls="navbarScroll"
          aria-expanded={enable}
          aria-label="Toggle navigation"
          onClick={() => setEnable(!enable)}
        >
          {enable ? (
            <i className="fa-solid fa-xmark" style={{ color: "#ffffff" }}></i>
          ) : (
            <i className="fa-solid fa-bars" style={{ color: "#ffffff" }}></i>
          )}
        </button>

        <div className="collapse navbar-collapse" id="navbarScroll">
          <ul className="navbar-nav me-auto my-2 my-lg-0 modern-nav-links">
            <li className="nav-item" onClick={handleLinkClick}>
              <Link
                className={`nav-link modern-nav-link ${
                  location.pathname === "/" ? "active" : ""
                }`}
                to="/"
              >
                Home
              </Link>
            </li>
            <li
              className="nav-item"
              onClick={() => {
                handleLinkMovie("trending", contents1);
                handleLinkClick();
              }}
            >
              <span
                className={`nav-link modern-nav-link ${
                  location.pathname.includes("trending") &&
                  !location.pathname.includes("trending_tv")
                    ? "active"
                    : ""
                }`}
              >
                Trending
              </span>
            </li>
            <li
              className="nav-item"
              onClick={() => {
                handleLinkMovie("now_playing", contents2);
                handleLinkClick();
              }}
            >
              <span
                className={`nav-link modern-nav-link ${
                  location.pathname.includes("now_playing") ? "active" : ""
                }`}
              >
                Movies
              </span>
            </li>
            <li
              className="nav-item"
              onClick={() => {
                handleLinkMovie("trending_tv", contents3);
                handleLinkClick();
              }}
            >
              <span
                className={`nav-link modern-nav-link ${
                  location.pathname.includes("trending_tv") ? "active" : ""
                }`}
              >
                TV Series
              </span>
            </li>
            <li className="nav-item" onClick={handleLinkClick}>
              <Link
                className={`nav-link modern-nav-link ${
                  location.pathname === "/reels" ? "active" : ""
                }`}
                to="/reels"
              >
                Reels
              </Link>
            </li>
            <li className="nav-item" onClick={handleLinkClick}>
              <Link
                className={`nav-link modern-nav-link ${
                  location.pathname === "/match" ? "active" : ""
                }`}
                to="/match"
              >
                Group Match
              </Link>
            </li>
            <li className="nav-item" onClick={handleLinkClick}>
              <Link
                className={`nav-link modern-nav-link ${
                  location.pathname === "/universe" ? "active" : ""
                }`}
                to="/universe"
              >
                3D Universe
              </Link>
            </li>
            <li className="nav-item" onClick={handleLinkClick}>
              <Link
                className={`nav-link modern-nav-link ${
                  location.pathname === "/watchlist" ? "active" : ""
                }`}
                to="/watchlist"
              >
                My List{" "}
                {watchlistCount > 0 && (
                  <span
                    style={{
                      background: "var(--accent-red)",
                      color: "#fff",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      padding: "0.1rem 0.45rem",
                      borderRadius: "999px",
                      marginLeft: "0.25rem",
                    }}
                  >
                    {watchlistCount}
                  </span>
                )}
              </Link>
            </li>
          </ul>

          <div className="modern-nav-actions">
            <div className="modern-search-wrapper">
              <i className="fa-solid fa-magnifying-glass search-icon"></i>
              <input
                id="searchQueryInput"
                type="text"
                name="searchQueryInput"
                value={searchfield}
                onChange={(e) => setSearchfield(e.target.value)}
                placeholder="Search movies, shows..."
                autoComplete="off"
              />
              {searchfield && (
                <button
                  type="button"
                  className="search-clear-btn"
                  onClick={() => setSearchfield("")}
                  aria-label="Clear search"
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>
              )}

              {searchfield.length >= 2 && (
                <div className="modern-search-dropdown">
                  {Searchloading ? (
                    <div className="search-status-box">
                      <span className="modern-spinner"></span>
                      <span>Searching...</span>
                    </div>
                  ) : Searchdata?.results?.length > 0 ? (
                    <>
                      {Searchdata.results.slice(0, 4).map((movie, index) => (
                        <div
                          className="search-result-item"
                          onClick={() => {
                            handleMovie(movie.id);
                            handleLinkClick();
                          }}
                          key={movie.id || index}
                        >
                          <img
                            src={
                              movie.poster_path
                                ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`
                                : movie.backdrop_path
                                ? `https://image.tmdb.org/t/p/w300${movie.backdrop_path}`
                                : "https://static.displate.com/857x1200/displate/2022-04-15/7422bfe15b3ea7b5933dffd896e9c7f9_46003a1b7353dc7b5a02949bd074432a.jpg"
                            }
                            alt={movie.title || movie.name}
                            className="search-result-thumb"
                          />
                          <div className="search-result-info">
                            <h6 className="search-result-title">
                              {movie.title || movie.name}
                            </h6>
                            <div className="search-result-meta">
                              <span>
                                {(movie.release_date || movie.first_air_date || "").slice(
                                  0,
                                  4
                                ) || "N/A"}
                              </span>
                              <span className="dot">•</span>
                              <span className="search-rating">
                                <i className="fa-solid fa-star"></i>{" "}
                                {movie.vote_average
                                  ? movie.vote_average.toFixed(1)
                                  : "N/A"}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                      {Searchdata.results.length >= 3 && (
                        <button
                          type="button"
                          className="search-view-all"
                          onClick={() => {
                            handleSearchMovie("search_movies", Searchdata.results);
                            handleLinkClick();
                          }}
                        >
                          View all {Searchdata.results.length} results
                          <i className="fa-solid fa-arrow-right"></i>
                        </button>
                      )}
                    </>
                  ) : (
                    <div className="search-status-box">
                      <span>No movies found for "{searchfield}"</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              className="btn-netflix navbar-signin-btn"
              type="button"
              onClick={() => navigate("/")}
            >
              Sign In
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
