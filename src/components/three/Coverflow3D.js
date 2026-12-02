import React, { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, useTexture } from "@react-three/drei";
import * as THREE from "three";

const ArcPoster = ({ item, index, activeIndex, onSelect }) => {
  const meshRef = useRef();
  const posterUrl = item.poster_path
    ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
    : "https://static.displate.com/857x1200/displate/2022-04-15/7422bfe15b3ea7b5933dffd896e9c7f9_46003a1b7353dc7b5a02949bd074432a.jpg";
  const texture = useTexture(posterUrl);

  const offset = index - activeIndex;
  const angle = offset * 0.35;
  const radius = 5.5;
  const targetX = Math.sin(angle) * radius;
  const targetZ = Math.cos(angle) * radius - radius;
  const targetRotY = -angle * 0.85;
  const isCenter = index === activeIndex;

  useFrame(() => {
    if (!meshRef.current) return;
    meshRef.current.position.x = THREE.MathUtils.lerp(
      meshRef.current.position.x,
      targetX,
      0.1
    );
    meshRef.current.position.z = THREE.MathUtils.lerp(
      meshRef.current.position.z,
      targetZ + (isCenter ? 0.6 : 0),
      0.1
    );
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      targetRotY,
      0.1
    );
  });

  return (
    <group
      ref={meshRef}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(index, item);
      }}
    >
      <RoundedBox args={[1.9, 2.85, 0.08]} radius={0.08} smoothness={4}>
        <meshPhysicalMaterial
          map={texture}
          roughness={0.25}
          metalness={0.1}
          clearcoat={0.5}
        />
      </RoundedBox>
    </group>
  );
};

const Coverflow3D = ({ items = [], onOpenMovie }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const visibleItems = items.slice(0, 15);
  const activeItem = visibleItems[activeIndex];

  const handleSelect = (idx, item) => {
    if (idx === activeIndex) {
      onOpenMovie(item.id);
    } else {
      setActiveIndex(idx);
    }
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "68vh",
        minHeight: "480px",
        background: "radial-gradient(circle at center, #161a26 0%, #0a0c12 75%)",
        borderRadius: "16px",
        overflow: "hidden",
        border: "1px solid var(--border-subtle)",
      }}
    >
      <Canvas camera={{ position: [0, 0.2, 5.8], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={1.1} />
        <directionalLight position={[3, 5, 6]} intensity={1.6} />
        <React.Suspense fallback={null}>
          {visibleItems.map((item, idx) => (
            <ArcPoster
              key={item.id || idx}
              item={item}
              index={idx}
              activeIndex={activeIndex}
              onSelect={handleSelect}
            />
          ))}
        </React.Suspense>
      </Canvas>

      {activeItem && (
        <div
          style={{
            position: "absolute",
            bottom: "1.5rem",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            alignItems: "center",
            gap: "1.25rem",
            background: "rgba(10,12,18,0.85)",
            backdropFilter: "blur(12px)",
            padding: "0.8rem 1.5rem",
            borderRadius: "999px",
            border: "1px solid rgba(255,255,255,0.14)",
            zIndex: 10,
          }}
        >
          <button
            type="button"
            className="btn-glass"
            style={{ padding: "0.4rem 0.75rem" }}
            disabled={activeIndex === 0}
            onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
          >
            <i className="fa-solid fa-chevron-left" />
          </button>
          <div style={{ textAlign: "center", minWidth: "180px" }}>
            <div style={{ fontWeight: 700, color: "#fff", fontSize: "0.95rem" }}>
              {activeItem.original_title || activeItem.original_name || activeItem.title}
            </div>
            <div style={{ fontSize: "0.78rem", color: "var(--accent-gold)" }}>
              ★ {activeItem.vote_average?.toFixed(1)} • Click center poster to open
            </div>
          </div>
          <button
            type="button"
            className="btn-glass"
            style={{ padding: "0.4rem 0.75rem" }}
            disabled={activeIndex === visibleItems.length - 1}
            onClick={() =>
              setActiveIndex((i) => Math.min(visibleItems.length - 1, i + 1))
            }
          >
            <i className="fa-solid fa-chevron-right" />
          </button>
        </div>
      )}
    </div>
  );
};

export default Coverflow3D;
