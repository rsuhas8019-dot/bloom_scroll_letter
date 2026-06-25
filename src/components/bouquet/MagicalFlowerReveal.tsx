import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import "./MagicalFlowerReveal.css";

/**
 * MagicalFlowerReveal
 * -------------------
 * Implements the first two phases of the 7‑phase magical flower reveal animation:
 *   1️⃣ Initial Load – a subtle glowing core appears at the centre of the screen.
 *   2️⃣ Floral Spiral Generation – concentric rings of SVG flower blossoms expand outward,
 *      each ring rotates clockwise while individual flowers bloom (scale‑up) in place.
 *
 * Design goals:
 *   • Premium, cinematic feel – smooth easing, 60 FPS, mobile‑responsive.
 *   • Pure SVG / CSS – no raster assets, no particle systems.
 *   • Fully controllable via React state so later phases can be chained.
 */
const MagicalFlowerReveal: React.FC = () => {
  // Number of rings to generate (Phase 2). Each ring appears after a short delay.
  const [rings, setRings] = useState<number>(0);

  // Refs for GSAP rotation of each ring container.
  const ringRefs = React.useRef<Array<HTMLDivElement | null>>([]);

  // Phase 1 – trigger glowing core on mount.
  useEffect(() => {
    // After a short pause, start spawning rings.
    const ringTimer = setTimeout(() => setRings(1), 800); // start first ring after core appears
    return () => clearTimeout(ringTimer);
  }, []);

  // Phase 2 – schedule subsequent rings (max 4 rings for demo; can be extended).
  useEffect(() => {
    if (rings === 0) return;
    if (rings >= 4) return; // stop after 4 rings – later phases will handle continuation.
    const nextRingTimer = setTimeout(() => setRings(rings + 1), 1200); // stagger 1.2 s between rings
    return () => clearTimeout(nextRingTimer);
  }, [rings]);

  // Apply continuous clockwise rotation to each ring using GSAP.
  useEffect(() => {
    ringRefs.current.forEach((el, idx) => {
      if (!el) return;
      const rotation = gsap.to(el, {
        rotate: 360,
        duration: 10 + idx * 2, // slightly different speeds for visual depth
        ease: "none",
        repeat: -1,
      });
      return () => rotation.kill();
    });
  }, [rings]);

  /**
   * Render a single flower SVG.
   * The shape is deliberately simple (five‑petal rose) to keep the bundle light.
   * Scale animates from 0 → 1 using Framer Motion for a smooth bloom effect.
   */
  const Flower = ({ size }: { size: number }) => (
    <motion.svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      initial={{ scale: 0, rotate: -15 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      style={{ originX: "50%", originY: "100%" }} // transform‑origin at bottom centre (bud point)
    >
      {/* Petal paths – using a basic rose‑like shape */}
      <path
        d="M50 10 C65 30, 80 45, 50 80 C20 45, 35 30, 50 10 Z"
        fill="#f8c1d0"
        stroke="#d28ca5"
        strokeWidth="2"
      />
      {/* Centre */}
      <circle cx="50" cy="50" r="8" fill="#e09ca4" />
    </motion.svg>
  );

  /**
   * Render a ring of flowers.
   * radius – distance from centre.
   * count – number of flowers on the ring.
   * size – base SVG size for each flower.
   */
  const FlowerRing: React.FC<{ radius: number; count: number; size: number; index: number }> = ({ radius, count, size, index }) => {
    const flowers = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * 2 * Math.PI;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      // Each flower is positioned absolutely relative to the centre container.
      flowers.push(
        <motion.div
          key={i}
          className="flower-item"
          style={{
            position: "absolute",
            left: `calc(50% + ${x}px)`,
            top: `calc(50% + ${y}px)`,
            transform: "translate(-50%, -50%)",
          }}
        >
          <Flower size={size} />
        </motion.div>
      );
    }
    return (
      <div
        className="flower-ring"
        ref={(el) => {
          ringRefs.current[index] = el;
        }}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: "100%",
        }}
      >
        {flowers}
      </div>
    );
  };

  return (
    <div className="magical-reveal-container">
      {/* Phase 1 – glowing core */}
      <div className="glow-core" />

      {/* Phase 2 – concentric flower rings */}
      <AnimatePresence>
        {Array.from({ length: rings }).map((_, idx) => {
          // Progressively increase radius & flower count for depth.
          const radius = 60 + idx * 80; // px distance from centre
          const count = 8 + idx * 4; // more flowers on outer rings
          const size = 30 - idx * 4; // slightly smaller outward
          return (
            <FlowerRing key={idx} radius={radius} count={count} size={size} index={idx} />
          );
        })}
      </AnimatePresence>
    </div>
  );
};

export default MagicalFlowerReveal;
