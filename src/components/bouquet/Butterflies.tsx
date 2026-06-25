import { motion, useScroll } from "motion/react";
import { useEffect, useState, useRef } from "react";

/* ─────────────────────────────────────────────────────────────────────
   SVG Butterfly Wings – hand-crafted realistic wing shapes
   Each butterfly is drawn entirely in SVG with proper:
   - Upper / lower wing lobes with organic bezier paths
   - Wing veins
   - Spot / eye-spot details
   - A proper body + antennae
   ──────────────────────────────────────────────────────────────────── */

interface WingProps {
  side: "left" | "right";
  variant: "monarch" | "morpho";
}

function Wing({ side, variant }: WingProps) {
  const flip = side === "right" ? -1 : 1;
  const monarchColor = "#E8721A";
  const morphoColor  = "#1a8fe8";
  const wingFill     = variant === "monarch" ? monarchColor : morphoColor;
  const darkFill     = "#0a0a0a";

  /* All paths drawn for the LEFT side; right side is mirrored via scaleX(-1) */
  return (
    <g transform={side === "right" ? "scale(-1,1) translate(-120,0)" : ""}>
      {/* ── Upper Wing ── */}
      <path
        d="M 60,55
           C 50,40 20,10 5,5
           C -10,0 -5,30 10,45
           C 25,60 45,65 60,70
           Z"
        fill={wingFill}
        opacity={0.92}
      />
      {/* Upper wing dark border */}
      <path
        d="M 60,55
           C 50,40 20,10 5,5
           C -10,0 -5,30 10,45
           C 25,60 45,65 60,70
           Z"
        fill="none"
        stroke={darkFill}
        strokeWidth={2.5}
        opacity={0.8}
      />
      {/* Upper wing vein 1 */}
      <path d="M 60,62 C 35,52 15,28 7,12" fill="none" stroke={darkFill} strokeWidth={1} opacity={0.5} />
      {/* Upper wing vein 2 */}
      <path d="M 60,62 C 42,56 28,46 12,36" fill="none" stroke={darkFill} strokeWidth={1} opacity={0.5} />
      {/* Upper wing vein 3 */}
      <path d="M 60,65 C 46,62 32,60 18,52" fill="none" stroke={darkFill} strokeWidth={1} opacity={0.5} />
      {/* Upper wing spots – white dots along border */}
      <circle cx={7}  cy={10} r={2.5} fill="white" opacity={0.9} />
      <circle cx={13} cy={20} r={2}   fill="white" opacity={0.9} />
      <circle cx={18} cy={32} r={2}   fill="white" opacity={0.9} />
      <circle cx={26} cy={43} r={2}   fill="white" opacity={0.9} />
      <circle cx={36} cy={51} r={1.5} fill="white" opacity={0.9} />
      <circle cx={46} cy={56} r={1.5} fill="white" opacity={0.9} />
      {/* Upper wing inner highlight */}
      <path
        d="M 60,60
           C 48,48 32,30 18,18"
        fill="none"
        stroke="rgba(255,255,255,0.25)"
        strokeWidth={4}
        strokeLinecap="round"
      />

      {/* ── Lower Wing ── */}
      <path
        d="M 60,68
           C 52,72 30,88 12,90
           C -6,92 -2,70 14,62
           C 28,55 48,60 60,65
           Z"
        fill={wingFill}
        opacity={0.85}
      />
      {/* Lower wing dark border */}
      <path
        d="M 60,68
           C 52,72 30,88 12,90
           C -6,92 -2,70 14,62
           C 28,55 48,60 60,65
           Z"
        fill="none"
        stroke={darkFill}
        strokeWidth={2.5}
        opacity={0.8}
      />
      {/* Lower wing vein */}
      <path d="M 60,66 C 40,70 22,80 12,82" fill="none" stroke={darkFill} strokeWidth={1} opacity={0.5} />
      <path d="M 60,66 C 44,66 28,65 16,66" fill="none" stroke={darkFill} strokeWidth={1} opacity={0.5} />
      {/* Lower wing spots */}
      <circle cx={14} cy={88} r={2.5} fill="white" opacity={0.9} />
      <circle cx={22} cy={84} r={2}   fill="white" opacity={0.9} />
      <circle cx={30} cy={82} r={1.5} fill="white" opacity={0.9} />
      {/* Lower wing eye-spot (inner circle detail) */}
      <circle cx={24} cy={75} r={4}   fill={darkFill} opacity={0.7} />
      <circle cx={24} cy={75} r={2}   fill={wingFill} opacity={0.6} />
      <circle cx={24} cy={75} r={0.8} fill="white"   opacity={0.9} />
    </g>
  );
}

function ButterflyBody() {
  return (
    <g>
      {/* Thorax */}
      <ellipse cx={60} cy={60} rx={3.5} ry={6} fill="#1a0a00" />
      {/* Abdomen */}
      <path
        d="M 57,66 C 56,80 57,92 60,96 C 63,92 64,80 63,66 Z"
        fill="#1a0a00"
      />
      {/* Abdomen segments */}
      <line x1={57.5} y1={72} x2={62.5} y2={72} stroke="#3a2000" strokeWidth={0.8} />
      <line x1={57}   y1={78} x2={63}   y2={78} stroke="#3a2000" strokeWidth={0.8} />
      <line x1={57}   y1={84} x2={63}   y2={84} stroke="#3a2000" strokeWidth={0.8} />
      <line x1={57.5} y1={90} x2={62.5} y2={90} stroke="#3a2000" strokeWidth={0.8} />
      {/* Head */}
      <ellipse cx={60} cy={53} rx={4} ry={3.5} fill="#1a0a00" />
      {/* Antennae */}
      <path d="M 58,50 Q 45,30 38,18" fill="none" stroke="#1a0a00" strokeWidth={1.2} strokeLinecap="round" />
      <circle cx={38} cy={18} r={2.5} fill="#1a0a00" />
      <path d="M 62,50 Q 75,30 82,18" fill="none" stroke="#1a0a00" strokeWidth={1.2} strokeLinecap="round" />
      <circle cx={82} cy={18} r={2.5} fill="#1a0a00" />
    </g>
  );
}

/* A single, complete butterfly as one SVG */
function ButterflyShape({ variant }: { variant: "monarch" | "morpho" }) {
  return (
    <svg
      width="120"
      height="110"
      viewBox="0 0 120 110"
      style={{ overflow: "visible", filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.4))" }}
    >
      <defs>
        <style>{`
          .wing-l-${variant} {
            transform-origin: 60px 65px;
            animation: flap-l-${variant} 0.22s infinite alternate cubic-bezier(0.25, 0.46, 0.45, 0.94);
          }
          .wing-r-${variant} {
            transform-origin: 60px 65px;
            animation: flap-r-${variant} 0.22s infinite alternate cubic-bezier(0.25, 0.46, 0.45, 0.94);
          }
          @keyframes flap-l-${variant} {
            from { transform: perspective(300px) rotateY(30deg) rotateX(8deg); }
            to   { transform: perspective(300px) rotateY(60deg) rotateX(-4deg); }
          }
          @keyframes flap-r-${variant} {
            from { transform: perspective(300px) rotateY(-30deg) rotateX(8deg); }
            to   { transform: perspective(300px) rotateY(-60deg) rotateX(-4deg); }
          }
        `}</style>
      </defs>

      {/* Left wings animate independently */}
      <g className={`wing-l-${variant}`}>
        <Wing side="left" variant={variant} />
      </g>

      {/* Right wings animate independently */}
      <g className={`wing-r-${variant}`}>
        <Wing side="right" variant={variant} />
      </g>

      {/* Body is always static and flat */}
      <ButterflyBody />
    </svg>
  );
}

/* ─── Flight container ─────────────────────────────────────────────── */
function FlyingButterfly({ delay, startY, scale, direction, variant }: {
  delay: number;
  startY: number;
  scale: number;
  direction: 1 | -1;
  variant: "monarch" | "morpho";
}) {
  const duration = 16 + Math.random() * 6;
  // Real butterflies have a gentle sinusoidal undulation, NOT a sharp zigzag.
  // We use many keyframes close together to approximate a smooth sine wave.
  const amp = 35 + Math.random() * 30;
  const steps = 12;
  const yPath = Array.from({ length: steps + 1 }, (_, k) => {
    return startY + Math.sin((k / steps) * Math.PI * 2.5) * amp;
  });
  const times = Array.from({ length: steps + 1 }, (_, k) => k / steps);

  // Forward lean angle: butterflies tilt ~20° in direction of travel
  const baseTilt = direction === 1 ? 20 : -20;

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ top: 0, left: 0, zIndex: 70 }}
      initial={{
        x: direction === 1 ? -160 : window.innerWidth + 160,
        y: startY,
        scale,
        scaleX: direction === 1 ? 1 : -1,
        rotate: baseTilt,
      }}
      animate={{
        x: direction === 1 ? window.innerWidth + 160 : -160,
        y: yPath,
        // The body pitches slightly as it goes up / down through the sine wave
        rotate: [
          baseTilt - 8, baseTilt + 5,
          baseTilt - 6, baseTilt + 7,
          baseTilt - 4, baseTilt + 5,
          baseTilt - 8,
        ],
      }}
      transition={{
        duration,
        delay,
        ease: "linear",
        repeat: 0,
        y: { duration, ease: "easeInOut", times },
        rotate: {
          duration,
          ease: "easeInOut",
          times: [0, 0.17, 0.33, 0.5, 0.67, 0.83, 1],
        },
      }}
    >
      {/* Wing-beat wobble stays subtle so the base tilt dominates */}
      <motion.div
        animate={{ y: [-3, 3, -3] }}
        transition={{
          y: { duration: 1.4, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" },
        }}
      >
        <ButterflyShape variant={variant} />
      </motion.div>
    </motion.div>
  );
}

/* ─── Export ───────────────────────────────────────────────────────── */
export function Butterflies() {
  const [mounted,     setMounted]     = useState(false);
  const [startFlying, setStartFlying] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      if (latest > window.innerHeight * 1.5 && !startFlying) {
        setStartFlying(true);
      }
    });
    return () => unsubscribe();
  }, [scrollY, startFlying]);

  if (!mounted || !startFlying) return null;

  // Reduced to 4 butterflies: 2 Monarchs + 2 Morphos
  const configs: Array<{ variant: "monarch" | "morpho"; direction: 1 | -1; delay: number }> = [
    { variant: "monarch", direction:  1, delay: 0.0 },
    { variant: "morpho",  direction: -1, delay: 0.8 },
    { variant: "monarch", direction:  1, delay: 1.6 },
    { variant: "morpho",  direction: -1, delay: 0.4 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-[70] overflow-hidden">
      {configs.map((cfg, i) => (
        <FlyingButterfly
          key={i}
          delay={cfg.delay}
          startY={120 + Math.random() * (window.innerHeight - 240)}
          scale={0.55 + Math.random() * 0.55}
          direction={cfg.direction}
          variant={cfg.variant}
        />
      ))}
    </div>
  );
}
