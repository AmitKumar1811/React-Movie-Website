import React from "react";
import { Link } from "react-router-dom";
import "../assests/Css/Footer.css";
import Img from "../assests/image/pvr.png";

const Footer = () => {
  return (
    <footer className="modern-footer">
      <div className="modern-footer-inner">
        <div className="modern-footer-top">
          <div className="modern-footer-brand">
            <img src={Img} alt="PVR Movies" />
            <span className="brand-badge">PRIME</span>
          </div>

          <div className="modern-footer-links">
            <Link to="/">Home</Link>
            <Link to="/movie_all/trending">Trending</Link>
            <Link to="/movie_all/now_playing">Movies</Link>
            <Link to="/movie_all/trending_tv">TV Series</Link>
          </div>

          <div className="modern-footer-socials">
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
              <i className="fa-brands fa-github"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
              <i className="fa-brands fa-x-twitter"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <i className="fa-brands fa-instagram"></i>
            </a>
          </div>
        </div>

        <div className="modern-footer-bottom">
          <span>© {new Date().getFullYear()} PVR Prime Streaming. All rights reserved.</span>
          <span>Powered by TMDB</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
