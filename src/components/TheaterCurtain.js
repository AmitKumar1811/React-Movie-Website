import React, { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import "../assests/Css/TheaterCurtain.css";

const TheaterCurtain = () => {
  const mountRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isGone, setIsGone] = useState(false);
  const isOpenRef = useRef(false);
  const openProgressRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0, active: false });

  const handleOpen = useCallback(() => {
    if (isOpenRef.current) return;
    isOpenRef.current = true;
    setIsOpen(true);
    setTimeout(() => {
      setIsGone(true);
    }, 1500);
  }, []);

  useEffect(() => {
    const onWheel = (e) => {
      if (e.deltaY > 15 && !isOpenRef.current) {
        handleOpen();
      }
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [handleOpen]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 10);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Stage Lighting for realistic velvet folds
    const ambientLight = new THREE.AmbientLight(0x4a0c14, 1.3);
    scene.add(ambientLight);

    const mainSpot = new THREE.DirectionalLight(0xffd6c2, 2.2);
    mainSpot.position.set(2, 5, 8);
    scene.add(mainSpot);

    const rimLight = new THREE.DirectionalLight(0xff3355, 1.4);
    rimLight.position.set(-5, 2, 4);
    scene.add(rimLight);

    const cursorLight = new THREE.PointLight(0xffb86c, 1.5, 12);
    cursorLight.position.set(0, 0, 4);
    scene.add(cursorLight);

    // Calculate visible plane size at z = 0
    const vFov = (camera.fov * Math.PI) / 180;
    const visibleHeight = 2 * Math.tan(vFov / 2) * camera.position.z;
    const visibleWidth = visibleHeight * camera.aspect;

    const segX = 42;
    const segY = 30;
    const panelWidth = visibleWidth * 0.52;
    const panelHeight = visibleHeight * 1.05;

    const velvetMaterial = new THREE.MeshStandardMaterial({
      color: 0x7d0818,
      roughness: 0.78,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });

    const createCurtainMesh = (side) => {
      const geo = new THREE.PlaneGeometry(panelWidth, panelHeight, segX, segY);
      const pos = geo.attributes.position;
      const basePositions = new Float32Array(pos.array.length);
      basePositions.set(pos.array);
      geo.userData.basePositions = basePositions;
      geo.userData.side = side;

      const mesh = new THREE.Mesh(geo, velvetMaterial);
      mesh.position.x = side * (panelWidth * 0.49);
      return mesh;
    };

    const leftCurtain = createCurtainMesh(-1);
    const rightCurtain = createCurtainMesh(1);
    scene.add(leftCurtain);
    scene.add(rightCurtain);

    let animId;
    const clock = new THREE.Clock();

    const animateCurtain = (mesh, time, openProg) => {
      const geo = mesh.geometry;
      const pos = geo.attributes.position;
      const base = geo.userData.basePositions;
      const side = geo.userData.side;

      // Slide curtains outward when opening
      const targetOffset = side * (panelWidth * 0.49 + openProg * panelWidth * 1.15);
      mesh.position.x += (targetOffset - mesh.position.x) * 0.12;

      for (let i = 0; i < pos.count; i++) {
        const bx = base[i * 3];
        const by = base[i * 3 + 1];

        // Normalized coordinates: u in [0,1], v in [0,1] (1 = top, 0 = bottom)
        const u = (bx + panelWidth / 2) / panelWidth;
        const v = (by + panelHeight / 2) / panelHeight;
        const pinFactor = 1 - v; // 0 at top rod, 1 at bottom hem

        // Deep natural vertical velvet pleats
        const pleatFreq = 11;
        const pleatDepth = 0.28 * (0.4 + 0.6 * pinFactor);
        const pleatZ = Math.sin(u * Math.PI * pleatFreq + side * 0.5) * pleatDepth;

        // Gentle wind ripple
        const wind =
          Math.sin(u * 6 + time * 1.6 + v * 2.5) * 0.08 * pinFactor +
          Math.cos(v * 5 - time * 1.2) * 0.04 * pinFactor;

        // Cursor-reactive 3D cloth push
        let cursorPushZ = 0;
        let cursorPushX = 0;
        if (mouseRef.current.active) {
          const worldX = mesh.position.x + bx;
          const worldY = by;
          const dx = worldX - mouseRef.current.x * (visibleWidth / 2);
          const dy = worldY - mouseRef.current.y * (visibleHeight / 2);
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 2.8) {
            const force = Math.pow(1 - dist / 2.8, 2) * pinFactor;
            cursorPushZ = force * 0.85;
            cursorPushX = (dx / (dist + 0.01)) * force * 0.25;
          }
        }

        // Natural lag at bottom hem when parting open
        const openLagX = side * -openProg * pinFactor * 0.9;

        pos.setXYZ(
          i,
          bx + cursorPushX + openLagX,
          by,
          pleatZ + wind + cursorPushZ
        );
      }

      pos.needsUpdate = true;
      geo.computeVertexNormals();
    };

    const renderLoop = () => {
      animId = requestAnimationFrame(renderLoop);
      const time = clock.getElapsedTime();

      if (isOpenRef.current && openProgressRef.current < 1) {
        openProgressRef.current = Math.min(1, openProgressRef.current + 0.022);
      }

      if (mouseRef.current.active) {
        cursorLight.position.x = mouseRef.current.x * (visibleWidth / 2);
        cursorLight.position.y = mouseRef.current.y * (visibleHeight / 2);
      }

      animateCurtain(leftCurtain, time, openProgressRef.current);
      animateCurtain(rightCurtain, time, openProgressRef.current);

      renderer.render(scene, camera);
    };

    renderLoop();

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      velvetMaterial.dispose();
      leftCurtain.geometry.dispose();
      rightCurtain.geometry.dispose();
      renderer.dispose();
    };
  }, []);

  const handleMouseMove = (e) => {
    mouseRef.current = {
      x: (e.clientX / window.innerWidth) * 2 - 1,
      y: -(e.clientY / window.innerHeight) * 2 + 1,
      active: true,
    };
  };

  if (isGone) return null;

  return (
    <div
      className={`theater-curtain-overlay ${isOpen ? "curtain-open" : ""}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseRef.current.active = false;
      }}
      onClick={handleOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") handleOpen();
      }}
      aria-label="Open theater curtain"
    >
      <div className="curtain-rod" />
      <div ref={mountRef} className="curtain-canvas-mount" />

      <div className={`curtain-center-prompt ${isOpen ? "prompt-fade" : ""}`}>
        <span className="curtain-kicker">NOW SHOWING</span>
        <h1 className="curtain-heading">PVR PRIME</h1>
        <p className="curtain-subtext">
          Move cursor to ripple • Click or scroll to enter
        </p>
        <button
          type="button"
          className="curtain-enter-btn"
          onClick={(e) => {
            e.stopPropagation();
            handleOpen();
          }}
        >
          <i className="fa-solid fa-masks-theater"></i> Enter Theater
        </button>
      </div>
    </div>
  );
};

export default TheaterCurtain;
