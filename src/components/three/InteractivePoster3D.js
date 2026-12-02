import React, { useState } from "react";
import { motion } from "framer-motion";

const InteractivePoster3D = ({ posterUrl }) => {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  if (!posterUrl) return null;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 18, y: nx * 18 });
  };

  return (
    <div
      onClick={() => setFlipped((f) => !f)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      title="Click to flip 3D Poster"
      style={{
        perspective: "1000px",
        width: "100%",
        cursor: "pointer",
        position: "relative",
      }}
    >
      <motion.div
        animate={{
          rotateX: tilt.x,
          rotateY: (flipped ? 180 : 0) + tilt.y,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        style={{
          transformStyle: "preserve-3d",
          position: "relative",
          width: "100%",
          borderRadius: "16px",
        }}
      >
        {/* Front Poster */}
        <div
          style={{
            backfaceVisibility: "hidden",
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 24px 54px rgba(0,0,0,0.8)",
          }}
        >
          <img
            src={posterUrl}
            alt="Movie Poster"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>

        {/* Back Card */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            background: "linear-gradient(145deg, #181c28 0%, #0a0c12 100%)",
            border: "1px solid rgba(255,255,255,0.16)",
            borderRadius: "16px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "1.5rem",
            textAlign: "center",
            color: "#fff",
          }}
        >
          <span style={{ color: "var(--accent-red)", fontWeight: 800, letterSpacing: "0.15em", fontSize: "0.75rem", marginBottom: "0.5rem" }}>
            PVR PRIME
          </span>
          <h4 style={{ marginBottom: "0.5rem" }}>Collector Edition</h4>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>
            Click again to flip back to poster
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default InteractivePoster3D;
