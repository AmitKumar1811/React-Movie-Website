import React, { useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, RoundedBox, useTexture } from "@react-three/drei";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { movieId } from "../../Store/MovieSlice";
import { isInWatchlist, toggleWatchlist } from "../../utils/watchlist";

const UniverseNode = ({ item, position, onSelect }) => {
  const url = item.poster_path
    ? `https://image.tmdb.org/t/p/w300${item.poster_path}`
    : "https://static.displate.com/857x1200/displate/2022-04-15/7422bfe15b3ea7b5933dffd896e9c7f9_46003a1b7353dc7b5a02949bd074432a.jpg";
  const texture = useTexture(url);

  return (
    <group position={position} onClick={() => onSelect(item)}>
      <RoundedBox args={[1.3, 1.95, 0.06]} radius={0.05} smoothness={3}>
        <meshStandardMaterial map={texture} roughness={0.35} />
      </RoundedBox>
    </group>
  );
};

const CinemaUniverse3D = () => {
  const [movies, setMovies] = useState([]);
  const [selected, setSelected] = useState(null);
  const [, setTick] = useState(0);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    fetch(
      "https://api.themoviedb.org/3/trending/movie/week?api_key=1c00b53723982daca17d66f3b4630986"
    )
      .then((r) => r.json())
      .then((d) => setMovies((d.results || []).slice(0, 18)))
      .catch(() => setMovies([]));
  }, []);

  const positions = useMemo(() => {
    return movies.map((_, i) => {
      const phi = Math.acos(-1 + (2 * i) / Math.max(movies.length, 1));
      const theta = Math.sqrt(movies.length * Math.PI) * phi;
      const r = 6.5;
      return [
        r * Math.cos(theta) * Math.sin(phi),
        r * Math.sin(theta) * Math.sin(phi) * 0.6,
        r * Math.cos(phi),
      ];
    });
  }, [movies]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100vh", background: "#05070c" }}>
      <Canvas camera={{ position: [0, 0, 12], fov: 50 }} dpr={[1, 2]}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} />
        <OrbitControls enableDamping dampingFactor={0.06} />
        <React.Suspense fallback={null}>
          {movies.map((m, idx) => (
            <UniverseNode
              key={m.id}
              item={m}
              position={positions[idx]}
              onSelect={setSelected}
            />
          ))}
        </React.Suspense>
      </Canvas>

      <div
        style={{
          position: "absolute",
          top: "5.5rem",
          left: "2rem",
          pointerEvents: "none",
        }}
      >
        <span className="view_more_kicker">3D SPATIAL DISCOVERY</span>
        <h2 style={{ color: "#fff", margin: 0 }}>Cinema Universe</h2>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>
          Drag to orbit • Scroll to zoom • Click any poster
        </p>
      </div>

      {selected && (
        <div
          style={{
            position: "absolute",
            bottom: "2rem",
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(10,12,18,0.9)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,0.16)",
            borderRadius: "16px",
            padding: "1rem 1.5rem",
            display: "flex",
            alignItems: "center",
            gap: "1.25rem",
            zIndex: 20,
          }}
        >
          <div>
            <h5 style={{ color: "#fff", margin: 0 }}>
              {selected.title || selected.original_title}
            </h5>
            <span style={{ color: "var(--accent-gold)", fontSize: "0.82rem" }}>
              ★ {selected.vote_average?.toFixed(1)}
            </span>
          </div>
          <button
            type="button"
            className="btn-glass"
            onClick={() => {
              toggleWatchlist(selected);
              setTick((t) => t + 1);
            }}
          >
            <i
              className={
                isInWatchlist(selected.id) ? "fa-solid fa-check" : "fa-solid fa-plus"
              }
            />
            {isInWatchlist(selected.id) ? "In My List" : "My List"}
          </button>
          <button
            type="button"
            className="btn-netflix"
            onClick={() => {
              dispatch(movieId(selected.id));
              navigate(`/movie/${selected.id}`);
            }}
          >
            Open Details
          </button>
        </div>
      )}
    </div>
  );
};

export default CinemaUniverse3D;
