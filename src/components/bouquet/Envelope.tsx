import { useState, useEffect } from "react";
import envelopeImg from "@/assets/envelope.png";
import { motion, useAnimation } from "motion/react";

// Import flower assets
import flower1 from "@/assets/flower1.png";
import flower2 from "@/assets/flower2.png";
import flower3 from "@/assets/flower3.png";



interface EnvelopeProps {
  onReveal: () => void;
}

export function Envelope({ onReveal }: EnvelopeProps) {
  const controls = useAnimation();
  const [hasTriggered, setHasTriggered] = useState(false);

  const triggerReveal = async () => {
    if (hasTriggered) return;
    setHasTriggered(true);

    // Envelope exit animation
    await controls.start({
      scale: 1.08,
      y: -10,
      transition: { duration: 0.35, ease: "easeOut" }
    });

    await controls.start({
      opacity: 0,
      scale: 1.15,
      transition: { duration: 0.3, ease: "easeInOut" }
    });

    onReveal();
  };

  useEffect(() => {
    const handleScrollOrWheel = (e: Event) => {
      if (!hasTriggered) {
        e.preventDefault();
        triggerReveal();
      }
    };

    window.addEventListener("wheel", handleScrollOrWheel, { passive: false });
    window.addEventListener("touchmove", handleScrollOrWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleScrollOrWheel);
      window.removeEventListener("touchmove", handleScrollOrWheel);
    };
  }, [hasTriggered]);

  return (
    <motion.section
      animate={controls}
      className="fixed inset-0 z-[50] flex flex-col items-center justify-center bg-[#F5EEDB] px-6 text-center select-none overflow-hidden"
      onClick={triggerReveal}
    >


      {/* ── DESIGN LAYOUT 2: MAGIC DRIFTING FAIRY DUST & PETALS ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {Array.from({ length: 20 }).map((_, i) => {
          const isPetal = i % 2 === 0;
          const startX = 5 + (i * 7.1) % 90;
          const delay = i * 0.2;
          const duration = 7 + (i % 4) * 2;
          return (
            <motion.div
              key={`dust-${i}`}
              className="absolute"
              initial={{
                x: `${startX}%`,
                y: "110vh",
                opacity: 0,
                scale: 0.35 + (i % 4) * 0.15,
              }}
              animate={{
                y: "-15vh",
                opacity: [0, 0.85, 0.85, 0],
                x: [
                  `${startX}%`,
                  `${startX + (i % 2 === 0 ? 8 : -8)}%`,
                  `${startX}%`,
                ],
              }}
              transition={{
                duration: duration,
                delay: delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {isPetal ? (
                <svg width="16" height="16" viewBox="0 0 20 20" className="text-pink-300 opacity-70">
                  <ellipse cx="10" cy="10" rx="5" ry="9" fill="currentColor" transform="rotate(35, 10, 10)" />
                </svg>
              ) : (
                <span className="text-amber-300 text-sm drop-shadow-sm opacity-90">✦</span>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="relative flex flex-col items-center max-w-md w-full z-30">
        {/* Envelope Container */}
        <div className="relative cursor-pointer transition-transform duration-500 hover:scale-[1.03]">
          
          {/* ── DESIGN LAYOUT 3: 3X DENSE ASYMMETRIC TRIPLE-LAYER ROTATING WREATH ── */}
          <div className="absolute inset-0 -z-10 flex items-center justify-center pointer-events-none scale-[0.8] sm:scale-100">
            {/* Soft background glow */}
            <div className="absolute w-[480px] h-[480px] rounded-full bg-gradient-to-tr from-pink-300/40 via-amber-200/20 to-transparent blur-3xl" />

            {/* WREATH LAYER 1: Outer Clockwise Dense Ring (24 items overlapping tightly) */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              className="absolute w-[480px] h-[480px] flex items-center justify-center"
            >
              {Array.from({ length: 12 }).map((_, i) => {
                const angle = (i * 360) / 12;
                const flowerSrcs = [flower1, flower2, flower3];
                const flowerImg = flowerSrcs[i % 3];
                const size = i % 2 === 0 ? 60 : 48;
                return (
                  <motion.div
                    key={`wreath-l1-${i}`}
                    className="absolute"
                    style={{
                      transform: `rotate(${angle}deg) translate(220px) rotate(${-angle}deg)`,
                    }}
                    animate={{
                      y: [0, -6, 0],
                      scale: [1, 1.08, 1],
                      rotate: [0, (i % 2 === 0 ? 12 : -12), 0],
                    }}
                    transition={{
                      duration: 3.5 + (i % 4),
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.1,
                    }}
                  >
                    <img
                      src={flowerImg}
                      alt=""
                      className="drop-shadow-lg select-none pointer-events-none"
                      style={{ width: size, height: size }}
                    />
                  </motion.div>
                );
              })}
            </motion.div>

            {/* WREATH LAYER 2: Middle Counter-Clockwise Dense Ring (20 items) */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
              className="absolute w-[390px] h-[390px] flex items-center justify-center"
            >
              {Array.from({ length: 10 }).map((_, i) => {
                const angle = (i * 360) / 10;
                const flowerSrcs = [flower2, flower3, flower1];
                const flowerImg = flowerSrcs[i % 3];
                const size = i % 2 === 0 ? 46 : 38;
                return (
                  <motion.div
                    key={`wreath-l2-${i}`}
                    className="absolute"
                    style={{
                      transform: `rotate(${angle}deg) translate(175px) rotate(${-angle}deg)`,
                    }}
                    animate={{
                      y: [0, 5, 0],
                      scale: [0.95, 1.05, 0.95],
                    }}
                    transition={{
                      duration: 3 + (i % 3),
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.15,
                    }}
                  >
                    <img
                      src={flowerImg}
                      alt=""
                      className="drop-shadow-md select-none pointer-events-none opacity-95"
                      style={{ width: size, height: size }}
                    />
                  </motion.div>
                );
              })}
            </motion.div>

            {/* WREATH LAYER 3: Inner Clockwise Sparkling Ring (16 items) */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              className="absolute w-[300px] h-[300px] flex items-center justify-center"
            >
              {Array.from({ length: 8 }).map((_, i) => {
                const angle = (i * 360) / 8;
                return (
                  <motion.div
                    key={`wreath-l3-${i}`}
                    className="absolute flex items-center justify-center"
                    style={{
                      transform: `rotate(${angle}deg) translate(130px) rotate(${-angle}deg)`,
                    }}
                    animate={{
                      scale: [0.85, 1.15, 0.85],
                    }}
                    transition={{
                      duration: 2.5 + (i % 2),
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.2,
                    }}
                  >
                    {i % 2 === 0 ? (
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="drop-shadow-sm opacity-90">
                        <path
                          d="M12 2C12 2 17 8 17 12C17 16 14.5 18 12 18C9.5 18 7 16 7 12C7 8 12 2 12 2Z"
                          fill="#86efac"
                        />
                        <path
                          d="M12 2C12 2 14.5 8 14.5 12C14.5 14 13.5 15 12 15C10.5 15 9.5 14 9.5 12C9.5 8 12 2 12 2Z"
                          fill="#4ade80"
                        />
                      </svg>
                    ) : (
                      <span className="text-amber-400 text-base opacity-95 filter drop-shadow">✦</span>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          <img
            src={envelopeImg}
            alt="A vintage watercolor envelope"
            width={768}
            height={768}
            className="w-[85vw] max-w-md drop-shadow-[0_25px_50px_rgba(160,80,60,0.3)] relative z-10"
          />

          {/* Name Cover Overlay - Hides Jalenna with Sruj */}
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
                <filter id="seal-bevel" x="-20%" y="-20%" width="140%" height="140%">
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
                <radialGradient id="wax-grad" cx="45%" cy="40%" r="60%">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="60%" stopColor="#b91c1c" />
                  <stop offset="100%" stopColor="#7f1d1d" />
                </radialGradient>
                <radialGradient id="wax-rim" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#dc2626" />
                  <stop offset="85%" stopColor="#991b1b" />
                  <stop offset="100%" stopColor="#450a0a" />
                </radialGradient>
              </defs>

              <path
                d="M 50 12 C 65 14, 85 22, 88 40 C 90 55, 84 75, 72 84 C 55 95, 30 88, 18 78 C 8 68, 10 45, 15 32 C 22 15, 35 10, 50 12 Z"
                fill="url(#wax-rim)"
              />
              <circle cx="50" cy="50" r="32" fill="url(#wax-grad)" filter="url(#seal-bevel)" />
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
        <h1 className="mt-8 font-serif text-3xl italic tracking-wide text-[#5c3d31] sm:text-5xl z-30">
          A little something for you
        </h1>
        <motion.p
          className="mt-6 font-sans text-xs tracking-[0.4em] text-[#8c6d62] uppercase z-30"
          animate={{ opacity: [0.35, 1, 0.35], y: [0, -3, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          Tap to reveal
        </motion.p>
      </div>
    </motion.section>
  );
}