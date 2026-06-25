import { useScroll, useTransform, motion } from "motion/react";
import { SvgRoseBloom, renderSvgDefs } from "./BloomingVines";

const flowerThemes = ["pink", "blush", "ivory"] as const;

// Generate 45 flower placements in concentric circles
const flowers = Array.from({ length: 45 }).map((_, i) => {
  const ring = i % 3;
  const countInRing = ring === 0 ? 10 : ring === 1 ? 15 : 20;
  const ringIndex = Math.floor(i / 3);
  
  const angle = (ringIndex / countInRing) * 2 * Math.PI;
  const baseRadius = ring === 0 ? 25 : ring === 1 ? 70 : 115;
  const r = baseRadius + (Math.sin(i * 1.7) * 10);
  
  const x = Math.cos(angle) * r;
  const y = Math.sin(angle) * r;

  // Alternate rotation direction: even index rotates clockwise, odd rotates counter-clockwise
  const rotateDirection = i % 2 === 0 ? 1 : -1;
  const maxRotation = rotateDirection * (180 + ring * 90);

  return {
    theme: flowerThemes[i % flowerThemes.length],
    initialX: x,
    initialY: y,
    initialRotate: (i * 47) % 360,
    maxRotation,
    size: ring === 0 ? 65 : ring === 1 ? 95 : 135,
    // Factor to accelerate outward movement for outer rings (creates depth)
    explosionSpeed: 1.2 + ring * 1.5,
  };
});

export function FloralBloom() {
  const { scrollY } = useScroll();

  // Scroll mapping range (Y = 0 to 750px)
  const progress = useTransform(scrollY, [0, 750], [0, 1]);
  const scale = useTransform(progress, [0, 1], [0.15, 38]);
  const opacity = useTransform(progress, [0, 0.7, 1], [1, 1, 0]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[45] overflow-hidden">
      <motion.div
        style={{
          scale,
          opacity,
          transformOrigin: "center center",
        }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="relative h-1 w-1">
          {flowers.map((f, i) => {
            // Programmatic individual rotation and radial translation based on scroll progress
            const itemRotate = useTransform(
              progress,
              [0, 1],
              [f.initialRotate, f.initialRotate + f.maxRotation]
            );

            const travelX = useTransform(
              progress,
              [0, 1],
              [f.initialX, f.initialX * f.explosionSpeed]
            );

            const travelY = useTransform(
              progress,
              [0, 1],
              [f.initialY, f.initialY * f.explosionSpeed]
            );

            return (
              <motion.div
                key={i}
                className="absolute select-none"
                style={{
                  width: `${f.size}px`,
                  height: `${f.size}px`,
                  x: travelX,
                  y: travelY,
                  rotate: itemRotate,
                  // Center the flower on its coordinate
                  left: `calc(50% - ${f.size / 2}px)`,
                  top: `calc(50% - ${f.size / 2}px)`,
                  willChange: "transform, opacity",
                }}
              >
                <svg width="100%" height="100%" viewBox="-50 -50 100 100">
                  {renderSvgDefs(`fb-overlay-${i}`)}
                  <SvgRoseBloom size={80} idPrefix={`fb-overlay-${i}`} theme={f.theme} />
                </svg>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
