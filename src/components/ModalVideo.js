import { useEffect, useState } from "react";
import Modal from "react-bootstrap/Modal";
import "../assests/Css/SingeMovie.css";
import { useSelector } from "react-redux";

const ModalVideo = ({ id }) => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const MovieId = useSelector((state) => state.Movie.value.payload) || id;
  const [data, setData] = useState([]);

  useEffect(() => {
    if (!MovieId) return;
    const fetchVideoData = async () => {
      try {
        const result = await fetch(
          `https://api.themoviedb.org/3/movie/${MovieId}/videos?api_key=1c00b53723982daca17d66f3b4630986`
        );
        const res = await result.json();
        setData(res.results || []);
      } catch (err) {
        setData([]);
      }
    };
    fetchVideoData();
  }, [MovieId]);

  const trailer =
    data?.find((v) => v.type === "Trailer" && v.site === "YouTube") ||
    data?.[0];

  if (!data || data.length === 0 || !trailer) {
    return (
      <span className="trailer-unavailable">
        <i className="fa-solid fa-film"></i> Trailer Unavailable
      </span>
    );
  }

  return (
    <>
      <button onClick={handleShow} className="btn-netflix">
        <i className="fa-solid fa-play"></i> Watch Trailer
      </button>

      <Modal
        show={show}
        onHide={handleClose}
        size="xl"
        centered
        className="netflix-trailer-modal"
      >
        <div className="trailer-modal-container">
          <div className="trailer-modal-header">
            <span className="trailer-modal-title">{trailer.name}</span>
            <button
              type="button"
              className="trailer-close-btn"
              onClick={handleClose}
              aria-label="Close trailer"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
          <div className="trailer-video-wrapper">
            <iframe
              src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&rel=0`}
              title={trailer.name || "Trailer"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default ModalVideo;
