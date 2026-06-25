import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import envelopeImg from "@/assets/envelope.png";
import {
  SvgRoseBloom,
  SvgRoseBud,
  SvgPeony,
  SvgCherryBlossom,
  SvgSinglePetal,
} from "./BloomingVines";
import { NumberLock } from "./NumberLock";

interface CinematicBloomTransitionProps {
  onUnlock: () => void;
  isUnlocked: boolean;
}

interface FlowerInstance {
  id: number;
  type: "rose" | "peony" | "cherry" | "petal";
  theme: "pink" | "blush" | "ivory" | "peach";
  size: number;
  angle: number;
  distanceX: number;
  distanceY: number;
  delay: number;
  rotationStart: number;
  rotationEnd: number;
  driftY: number;
  driftRotate: number;
  zIndex: number;
}

interface ParticleInstance {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

export function CinematicBloomTransition({ onUnlock, isUnlocked }: CinematicBloomTransitionProps) {
  // States: "idle" | "activating" | "blooming" | "covering" | "revealing" | "completed"
  const [phase, setPhase] = useState<"idle" | "activating" | "blooming" | "covering" | "revealing" | "completed">("idle");
  const [showLock, setShowLock] = useState(false);

  // Handle flow transitions based on time
  const handleEnvelopeClick = () => {
    if (phase !== "idle") return;
    
    // Step 1: Activate Envelope (0.8s)
    setPhase("activating");
  };

  useEffect(() => {
    if (phase === "activating") {
      // Step 2: Flower Bloom Explosion after 0.8s
      const timer = setTimeout(() => {
        setPhase("blooming");
      }, 800);
      return () => clearTimeout(timer);
    }

    if (phase === "blooming") {
      // Step 3: Full Floral Coverage begins after 2.0s of blooming
      const timer = setTimeout(() => {
        setPhase("covering");
      }, 2000);
      return () => clearTimeout(timer);
    }

    if (phase === "covering") {
      // Show the NumberLock after the flowers cover the screen
      const lockTimer = setTimeout(() => {
        setShowLock(true);
      }, 800);

      return () => {
        clearTimeout(lockTimer);
      };
    }

    if (phase === "revealing") {
      // Step 5: Transition completed (unmount overlay) after 1.5s of drifting
      const timer = setTimeout(() => {
        setPhase("completed");
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [phase, onUnlock]);

  // Generate 200 high-quality flower elements distributed across foreground, midground, and background layers
  const flowers = useMemo(() => {
    const flowerList: FlowerInstance[] = [];
    const count = 60;

    const types: ("rose" | "peony" | "cherry" | "petal")[] = ["rose", "peony", "cherry", "petal"];
    const themes: ("pink" | "blush" | "ivory" | "peach")[] = ["pink", "blush", "ivory", "peach"];

    const w = typeof window !== "undefined" ? window.innerWidth : 1024;
    const h = typeof window !== "undefined" ? window.innerHeight : 768;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      
      // Layers distribution: 30% background (far, small), 50% midground, 20% foreground (near, large)
      let size = 0;
      let distanceX = 0;
      let distanceY = 0;
      let zIndex = 0;
      const layerRand = Math.random();

      if (layerRand < 0.35) {
        // Background layer
        size = 28 + Math.random() * 20;
        distanceX = (30 + Math.random() * 45) * (w / 100);
        distanceY = (30 + Math.random() * 45) * (h / 100);
        zIndex = 10;
      } else if (layerRand < 0.85) {
        // Midground layer
        size = 48 + Math.random() * 32;
        distanceX = (15 + Math.random() * 40) * (w / 100);
        distanceY = (15 + Math.random() * 40) * (h / 100);
        zIndex = 20;
      } else {
        // Foreground layer
        size = 85 + Math.random() * 55;
        distanceX = (5 + Math.random() * 35) * (w / 100);
        distanceY = (5 + Math.random() * 35) * (h / 100);
        zIndex = 30;
      }

      // Staggered delays: spread across the 2-second explosion phase
      const delay = Math.random() * 1.6;

      flowerList.push({
        id: i,
        type: types[i % types.length],
        theme: themes[i % themes.length],
        size,
        angle,
        distanceX,
        distanceY,
        delay,
        rotationStart: Math.random() * 360,
        rotationEnd: Math.random() * 360 + (Math.random() > 0.5 ? 90 : -90),
        driftY: 60 + Math.random() * 140, // upward drift in Phase 4
        driftRotate: (Math.random() - 0.5) * 80,
        zIndex,
      });
    }

    return flowerList;
  }, []);

  // Generate 35 envelope activation particles (Phase 1)
  const particles = useMemo(() => {
    const list: ParticleInstance[] = [];
    for (let i = 0; i < 15; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 60 + Math.random() * 120;
      list.push({
        id: i,
        x: Math.cos(angle) * speed,
        y: Math.sin(angle) * speed - 20, // drift up slightly
        size: 8 + Math.random() * 10,
        delay: Math.random() * 0.35,
        duration: 0.6 + Math.random() * 0.5,
      });
    }
    return list;
  }, []);

  // Ambient falling petals for Phase 5 / completed state
  const ambientPetals = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: `${5 + Math.random() * 90}%`,
      size: 14 + Math.random() * 14,
      delay: Math.random() * 10,
      duration: 6 + Math.random() * 6,
      rotateStart: Math.random() * 360,
      sway: 30 + Math.random() * 50,
      theme: (["pink", "blush", "peach"] as const)[i % 3]
    }));
  }, []);

  // Calculate coordinates and transforms dynamically based on state
  const getFlowerStyle = (f: FlowerInstance) => {
    if (phase === "idle" || phase === "activating") {
      return {
        x: 0,
        y: 0,
        scale: 0,
        opacity: 0,
        rotate: f.rotationStart,
      };
    }

    if (phase === "blooming" || phase === "covering") {
      // Bloom outward radially from center
      const targetX = Math.cos(f.angle) * f.distanceX;
      const targetY = Math.sin(f.angle) * f.distanceY;
      return {
        x: targetX,
        y: targetY,
        scale: 1,
        opacity: 1,
        rotate: f.rotationEnd,
        transition: {
          duration: 1.8,
          delay: f.delay,
          ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number], // bouncy organic feel
        },
      };
    }

    // Phase 4 & 5: Drift apart, fade out
    const targetX = Math.cos(f.angle) * f.distanceX;
    const targetY = Math.sin(f.angle) * f.distanceY - f.driftY;
    return {
      x: targetX,
      y: targetY,
      scale: 0.35,
      opacity: 0,
      rotate: f.rotationEnd + f.driftRotate,
      transition: {
        duration: 1.4,
        ease: "easeIn" as const,
      },
    };
  };

  if (phase === "completed") {
    // Phase 5: Ambient falling petals in background
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {/* Soft background glow and occasional falling petals */}
        {ambientPetals.map((p) => (
          <motion.div
            key={`ambient-${p.id}`}
            initial={{ y: -50, x: 0, opacity: 0, rotate: p.rotateStart }}
            animate={{
              y: "110vh",
              x: [0, p.sway, -p.sway, p.sway / 2],
              opacity: [0, 0.85, 0.85, 0],
              rotate: p.rotateStart + 360,
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-0"
            style={{ left: p.left }}
          >
            <svg width={p.size} height={p.size} viewBox="-30 -30 60 60">
              <defs>
                <radialGradient id={`ambient-peach-${p.id}`} cx="45%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="#fed7aa" />
                  <stop offset="100%" stopColor="#f97316" />
                </radialGradient>
                <radialGradient id={`ambient-pink-${p.id}`} cx="45%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="#fbcfe8" />
                  <stop offset="100%" stopColor="#ec4899" />
                </radialGradient>
                <radialGradient id={`ambient-blush-${p.id}`} cx="45%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="#fca5a5" />
                  <stop offset="100%" stopColor="#ef4444" />
                </radialGradient>
              </defs>
              <SvgSinglePetal
                size={p.size * 1.5}
                idPrefix={`ambient-${p.theme}-${p.id}`}
                theme={p.theme === "peach" ? "pink" : (p.theme as any)}
              />
            </svg>
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ backgroundColor: "#F5EEDB" }}
      animate={{ backgroundColor: phase === "revealing" ? "rgba(245, 238, 219, 0)" : "#F5EEDB" }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
      className="fixed inset-0 w-full h-full z-[100] flex items-center justify-center select-none overflow-hidden"
      style={{ pointerEvents: phase === "revealing" ? "none" : "auto" }}
    >

      {/* NumberLock overlay — shown after flower animation covers screen */}
      {showLock && (
        <NumberLock onUnlock={() => {
          setShowLock(false);
          setPhase("revealing");
          onUnlock();
        }} />
      )}

      {/* Graphed gradients defs loaded once for high speed rendering */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <radialGradient id="transition-peach-center" cx="45%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#fed7aa" />
            <stop offset="70%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#ea580c" />
          </radialGradient>
          <linearGradient id="transition-peach-petal" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffedd5" />
            <stop offset="55%" stopColor="#fdba74" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>

          <radialGradient id="transition-pink-center" cx="45%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#fbcfe8" />
            <stop offset="70%" stopColor="#f472b6" />
            <stop offset="100%" stopColor="#be185d" />
          </radialGradient>
          <linearGradient id="transition-pink-petal" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fbcfe8" />
            <stop offset="55%" stopColor="#f472b6" />
            <stop offset="100%" stopColor="#db2777" />
          </linearGradient>

          <radialGradient id="transition-blush-center" cx="45%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#fca5a5" />
            <stop offset="70%" stopColor="#f87171" />
            <stop offset="100%" stopColor="#b91c1c" />
          </radialGradient>
          <linearGradient id="transition-blush-petal" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fca5a5" />
            <stop offset="55%" stopColor="#f87171" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>

          <radialGradient id="transition-ivory-center" cx="45%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#fffbeb" />
            <stop offset="70%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#ca8a04" />
          </radialGradient>
          <linearGradient id="transition-ivory-petal" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fffbeb" />
            <stop offset="55%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fcd34d" />
          </linearGradient>
        </defs>
      </svg>

      {/* Tiny particles emerging around envelope in Phase 1 */}
      <AnimatePresence>
        {phase === "activating" &&
          particles.map((p) => (
            <motion.div
              key={`part-${p.id}`}
              className="absolute pointer-events-none z-30"
              initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
              animate={{
                x: p.x,
                y: p.y,
                scale: [0, 1.3, 0.7],
                opacity: [0, 0.9, 0],
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                ease: "easeOut",
              }}
            >
              {p.id % 2 === 0 ? (
                <span className="text-amber-400 text-sm filter drop-shadow">✦</span>
              ) : (
                <svg width={p.size} height={p.size} viewBox="-20 -20 40 40">
                  <path d="M 0,0 C -5,-3 -7,-7 0,-10 C 7,-7 5,-3 0,0 Z" fill="#fca5a5" opacity="0.9" />
                </svg>
              )}
            </motion.div>
          ))}
      </AnimatePresence>

      {/* Envelope Container (Interactive initial state, transitions in Phase 1) */}
      <motion.div
        className="relative flex flex-col items-center max-w-md w-full z-20"
        onClick={handleEnvelopeClick}
        animate={
          phase === "activating"
            ? { scale: 1.06, y: -25, filter: "blur(0px)" }
            : phase !== "idle"
            ? { scale: 1.15, y: -40, opacity: 0, transition: { duration: 0.6 } }
            : { scale: 1, y: 0 }
        }
        transition={{ duration: 0.8, ease: "easeInOut" }}
      >
        <div className="relative cursor-pointer transition-transform duration-500 hover:scale-[1.03]">
          {/* Envelope Glow behind */}
          <motion.div
            className="absolute inset-0 -z-10 rounded-full bg-gradient-to-tr from-pink-300/40 via-amber-200/20 to-transparent blur-3xl scale-125"
            animate={phase === "activating" ? { opacity: 1, scale: 1.5 } : { opacity: 0.6 }}
            transition={{ duration: 0.8 }}
          />

          <img
            src={envelopeImg}
            alt="A vintage watercolor envelope"
            className="w-[85vw] max-w-md drop-shadow-[0_25px_50px_rgba(160,80,60,0.3)] relative z-10 select-none pointer-events-none"
            width={768}
            height={768}
          />

          {/* Name Cover Tag */}
          <div
            className="absolute top-[68%] left-1/2 -translate-x-1/2 px-5 py-0.5 text-center select-none pointer-events-none rounded-sm z-20"
            style={{
              backgroundColor: "#eeddb2",
              boxShadow: "0 0 12px 6px #eeddb2",
            }}
          >
            <span
              className="font-serif tracking-[0.2em] uppercase font-bold text-xs sm:text-sm"
              style={{
                color: "#9f7d45",
                textShadow: "0.5px 0.5px 0.5px rgba(255,255,255,0.6)",
              }}
            >
              Sruj
            </span>
          </div>

          {/* 3D Wax Seal */}
          <div className="absolute top-[58%] left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none z-20">
            <svg
              width="80"
              height="80"
              viewBox="0 0 100 100"
              className="drop-shadow-[0_4px_12px_rgba(100,10,20,0.5)] transform hover:scale-105 transition-transform"
            >
              <defs>
                <filter id="seal-bevel-transition" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur" />
                  <feSpecularLighting
                    in="blur"
                    surfaceScale="5"
                    specularConstant="0.9"
                    specularExponent="15"
                    lightingColor="#ffb3be"
                    result="specOut"
                  >
                    <fePointLight x="-50" y="-100" z="200" />
                  </feSpecularLighting>
                  <feComposite in="specOut" in2="SourceAlpha" operator="in" result="specOut" />
                  <feComposite in="SourceGraphic" in2="specOut" operator="arithmetic" k2="1" k3="1" result="lit" />
                </filter>
                <radialGradient id="wax-grad-trans" cx="45%" cy="40%" r="60%">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="60%" stopColor="#b91c1c" />
                  <stop offset="100%" stopColor="#7f1d1d" />
                </radialGradient>
                <radialGradient id="wax-rim-trans" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#dc2626" />
                  <stop offset="85%" stopColor="#991b1b" />
                  <stop offset="100%" stopColor="#450a0a" />
                </radialGradient>
              </defs>

              <path
                d="M 50 12 C 65 14, 85 22, 88 40 C 90 55, 84 75, 72 84 C 55 95, 30 88, 18 78 C 8 68, 10 45, 15 32 C 22 15, 35 10, 50 12 Z"
                fill="url(#wax-rim-trans)"
              />
              <circle cx="50" cy="50" r="32" fill="url(#wax-grad-trans)" filter="url(#seal-bevel-transition)" />
              <path
                d="M 50 38 Q 45 32 38 38 T 50 64 Q 62 48 62 38 T 50 38 Z"
                fill="#880808"
                opacity="0.75"
                className="transform origin-center"
              />
            </svg>
          </div>
        </div>

        {/* Text and interaction guides */}
        <h1 className="mt-8 font-serif text-3xl italic tracking-wide text-[#5c3d31] sm:text-5xl z-30 text-center">
          A little something for you
        </h1>
        <motion.p
          className="mt-6 font-sans text-xs tracking-[0.4em] text-[#8c6d62] uppercase z-30"
          animate={{ opacity: [0.35, 1, 0.35], y: [0, -3, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          Tap to reveal
        </motion.p>
      </motion.div>

      {/* 200+ Flower elements layered for Bloom Explosion (Phase 2, 3, 4) */}
      {phase !== "idle" && (
        <div className="absolute inset-0 w-full h-full pointer-events-none z-50">
          {flowers.map((f) => {
            const animProps = getFlowerStyle(f);
            
            return (
              <motion.div
                key={`bloom-${f.id}`}
                className="absolute"
                style={{
                  left: "50%",
                  top: "55%",
                  width: f.size,
                  height: f.size,
                  zIndex: f.zIndex,
                  marginLeft: -f.size / 2,
                  marginTop: -f.size / 2,
                  filter: f.zIndex > 20 
                    ? "drop-shadow(4px 10px 14px rgba(35,20,15,0.22))" 
                    : "drop-shadow(2px 5px 7px rgba(35,20,15,0.15))"
                }}
                initial={{ x: 0, y: 0, scale: 0, opacity: 0, rotate: f.rotationStart }}
                animate={animProps}
              >
                <svg width="100%" height="100%" viewBox="-60 -60 120 120">
                  {f.type === "rose" && (
                    <SvgRoseBloom size={105} idPrefix="transition" theme={f.theme === "peach" ? "pink" : f.theme} />
                  )}
                  {f.type === "peony" && (
                    <SvgPeony size={105} idPrefix="transition" theme={f.theme === "peach" ? "pink" : f.theme} />
                  )}
                  {f.type === "cherry" && (
                    <SvgCherryBlossom size={105} idPrefix="transition" theme={f.theme === "peach" ? "pink" : f.theme} />
                  )}
                  {f.type === "petal" && (
                    <SvgSinglePetal size={110} idPrefix="transition" theme={f.theme === "peach" ? "pink" : f.theme} />
                  )}
                </svg>
              </motion.div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
