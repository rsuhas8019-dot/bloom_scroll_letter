import React, { useEffect } from "react";
import { motion } from "framer-motion";
import "./BotanicalGardenBorder.css";

/**
 * BotanicalGardenBorder
 * --------------------
 * A brand‑new botanical border that grows realistic climbing roses from the page edges.
 *
 * Design goals:
 *   • No reuse of any existing HTML, SVG, CSS, or assets.
 *   • Each plant is an independent SVG group consisting of:
 *       – Main vine (a quadratic Bezier curve)
 *       – One or more side‑branches (smaller Bezier curves)
 *       – Leaf clusters (simple leaf paths)
 *       – Buds (small circles) and flowers (hand‑drawn SVG rose shapes).
 *   • Flowers are drawn directly in the SVG – no PNG images.
 *   • The component is responsive – the SVG viewBox scales with the container.
 *   • Simple staggered animation: vines draw, then branches, then leaves, then buds/flowers.
 */

// Helper to generate a random integer between min and max inclusive.
const randInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

// Simple leaf SVG path – a rounded leaf shape.
const Leaf = ({ size = 12, fill = "#2f9e44" }: { size?: number; fill?: string }) => (
  <path
    d={`M0,0 C${size * 0.3},-${size * 0.6} ${size * 0.7},-${size * 0.6} ${size},0 C${size * 0.7},${size * 0.6} ${size * 0.3},${size * 0.6} 0,0 Z`}
    fill={fill}
    stroke="#1a3c15"
    strokeWidth="0.5"
  />
);

// Simple rose bloom – three petal layers built from path data.
const Rose = ({ size = 30, hue = "#f87171" }: { size?: number; hue?: string }) => {
  const petal = (rot: number) => (
    <path
      d={`M0,0 C-${size * 0.4},-${size * 0.2} -${size * 0.6},${size * 0.2} 0,${size * 0.5} C${size * 0.6},${size * 0.2} ${size * 0.4},-${size * 0.2} 0,0 Z`}
      fill={hue}
      stroke="#7f1d1d"
      strokeWidth="0.6"
      transform={`rotate(${rot})`}
    />
  );
  return (
    <g>
      {Array.from({ length: 5 }).map((_, i) => (
        <React.Fragment key={i}>{petal(i * 72)}</React.Fragment>
      ))}
      {/* Center bud */}
      <circle cx={0} cy={0} r={size * 0.12} fill={hue} stroke="#7f1d1d" strokeWidth="0.5" />
    </g>
  );
};

// Generate a single plant group positioned at a corner.
const Plant = ({ corner }: { corner: "tl" | "tr" | "bl" | "br" }) => {
  // Randomize plant complexity.
  const branchCount = randInt(3, 5);
  const leafCount = randInt(8, 12);
  const flowerCount = randInt(4, 6);

  // Main vine path – from the edge towards the centre.
  const mainPath = (() => {
    switch (corner) {
      case "tl":
        return `M0,0 Q${randInt(150, 250)},${randInt(80, 150)} ${randInt(300, 400)},${randInt(300, 400)}`;
      case "tr":
        return `M100,0 Q${randInt(80, 150)},${randInt(150, 250)} ${randInt(0, 100)},${randInt(300, 400)}`;
      case "bl":
        return `M0,100 Q${randInt(150, 250)},${randInt(80, 150)} ${randInt(300, 400)},${randInt(0, 100)}`;
      case "br":
        return `M100,100 Q${randInt(80, 150)},${randInt(150, 250)} ${randInt(0, 100)},${randInt(0, 100)}`;
    }
  })();

  // Positions for branches along the main path using a simple t‑parameter.
  const branchPositions = Array.from({ length: branchCount }).map((_, i) => i / (branchCount + 1));

  // Helper to compute point on quadratic Bezier for t.
  const computePoint = (t: number) => {
    // Parse the Q command numbers.
    const nums = mainPath.match(/[-\d.]+/g)!.map(Number);
    const [x0, y0, cx, cy, x1, y1] = nums;
    const mt = 1 - t;
    const x = mt * mt * x0 + 2 * mt * t * cx + t * t * x1;
    const y = mt * mt * y0 + 2 * mt * t * cy + t * t * y1;
    // Tangent angle for branch rotation.
    const dx = 2 * (1 - t) * (cx - x0) + 2 * t * (x1 - cx);
    const dy = 2 * (1 - t) * (cy - y0) + 2 * t * (y1 - cy);
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);
    return { x, y, angle };
  };

  // Render branches.
  const branches = branchPositions.map((t, idx) => {
    const { x, y, angle } = computePoint(t);
    const length = randInt(30, 50);
    const branchPath = `M${x},${y} q${length * Math.cos((angle - 45) * (Math.PI / 180))},${length * Math.sin((angle - 45) * (Math.PI / 180))} ${length * Math.cos((angle + 45) * (Math.PI / 180))},${length * Math.sin((angle + 45) * (Math.PI / 180))}`;
    const leafT = Array.from({ length: leafCount }).map(() => Math.random());
    const flowerT = Array.from({ length: flowerCount }).map(() => Math.random());

    return (
      <g key={idx}>
        {/* Branch stem */}
        <motion.path
          d={branchPath}
          fill="none"
          stroke="#1a3c15"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: idx * 0.3, ease: "easeOut" }}
        />
        {/* Leaves on branch */}
        {leafT.map((lt, li) => {
          const lx = x + lt * length * Math.cos((angle * Math.PI) / 180);
          const ly = y + lt * length * Math.sin((angle * Math.PI) / 180);
          const rot = angle + (li % 2 === 0 ? 30 : -30);
          return (
            <motion.g
              key={li}
              transform={`translate(${lx},${ly}) rotate(${rot})`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.3 + lt * 0.2 }}
            >
              <Leaf size={8} />
            </motion.g>
          );
        })}
        {/* Flowers / buds at branch tip */}
        {flowerT.map((ft, fi) => {
          const fx = x + ft * length * Math.cos((angle * Math.PI) / 180);
          const fy = y + ft * length * Math.sin((angle * Math.PI) / 180);
          const rot = angle;
          const isBud = ft < 0.5; // first half of the branch tip becomes a bud, later a bloom.
          return (
            <motion.g
              key={fi}
              transform={`translate(${fx},${fy}) rotate(${rot})`}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.3 + ft * 0.4 }}
            >
              {isBud ? (
                <circle cx={0} cy={0} r={4} fill="#c2410c" stroke="#7f1d1d" strokeWidth="0.5" />
              ) : (
                <Rose size={20} hue="#f87171" />
              )}
            </motion.g>
          );
        })}
      </g>
    );
  });

  return (
    <g className="plant-group">
      {/* Main vine */}
      <motion.path
        d={mainPath}
        fill="none"
        stroke="#2f9e44"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
      {branches}
    </g>
  );
};

export const BotanicalGardenBorder: React.FC = () => {
  return (
    <div className="botanical-border-container">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="botanical-svg">
        {/* Four plants, one per corner */}
        <Plant corner="tl" />
        <Plant corner="tr" />
        <Plant corner="bl" />
        <Plant corner="br" />
      </svg>
    </div>
  );
};
