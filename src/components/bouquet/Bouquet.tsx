import { useState } from "react";
import { motion } from "motion/react";
import { Reveal } from "./Reveal";
import bouquet from "@/assets/bouquet.png";
import { SvgRoseBloom, renderSvgDefs } from "./BloomingVines";

const bouquetOverlays = [
  { top: "18%", left: "12%", size: 75, delay: 0.1, rotate: -15, scale: 0.95 },
  { top: "12%", right: "15%", size: 85, delay: 0.3, rotate: 25, scale: 1.05 },
  { bottom: "25%", left: "16%", size: 80, delay: 0.2, rotate: -8, scale: 1 },
  { bottom: "20%", right: "18%", size: 70, delay: 0.4, rotate: 12, scale: 0.9 },
  { top: "35%", left: "8%", size: 65, delay: 0.5, rotate: -20, scale: 0.85 },
];

export function Bouquet() {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    // Limit rotation to maximum 12 degrees
    setRotateX(-y / (box.height / 24));
    setRotateY(x / (box.width / 24));
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <section className="relative overflow-hidden px-6 py-16 w-full max-w-2xl mx-auto flex flex-col items-center select-none">
      
      {/* Title Header */}
      <Reveal className="mx-auto text-center z-10 mb-6">
        <span className="text-[10px] font-sans tracking-[0.4em] uppercase text-pink-300 font-bold">
          A Gift For You
        </span>
        <h2 className="mt-3 font-serif text-5xl md:text-6xl italic text-pink-100 drop-shadow-md">
          A bouquet, just because.
        </h2>
      </Reveal>

      {/* 3D Tilting Glass Frame Card */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full max-w-md rounded-3xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all duration-500"
        style={{
          transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transformStyle: "preserve-3d",
          background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(244,114,182,0.06) 50%, rgba(168,85,247,0.04) 100%)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.15)",
          boxShadow: "0 30px 70px rgba(244,114,182,0.16), 0 0 40px rgba(168,85,247,0.08), inset 0 1px 0 rgba(255,255,255,0.1)",
        }}
      >
        {/* Animated gradient border overlay */}
        <div className="absolute inset-0 rounded-3xl pointer-events-none overflow-hidden">
          <div className="absolute inset-0 rounded-3xl" style={{
            background: "linear-gradient(135deg, rgba(244,114,182,0.3), rgba(168,85,247,0.2), rgba(251,191,36,0.15), rgba(244,114,182,0.3))",
            mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
            maskComposite: "exclude",
            WebkitMaskComposite: "xor",
            padding: "1px",
            borderRadius: "inherit",
          }} />
        </div>

        {/* Soft gold/pink radial glow behind bouquet inside the card */}
        <div 
          className="absolute w-64 h-64 rounded-full blur-3xl -z-10 pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(244,114,182,0.2) 0%, rgba(168,85,247,0.1) 50%, transparent 70%)", transform: "translateZ(-40px)" }}
        />

        {/* Base Bouquet Image with 3D Z translation depth */}
        <motion.img
          src={bouquet}
          alt="A blooming bouquet"
          className="w-[70vw] max-w-xs drop-shadow-[0_20px_40px_rgba(180,40,60,0.15)] z-10 select-none pointer-events-none"
          initial={{ opacity: 0, scale: 0.85, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ transform: "translateZ(30px)" }}
        />

        {/* 3D Overlaid Flowers with parallax depth (higher Z-index translation) */}
        {bouquetOverlays.map((f, i) => {
          const themes = ["pink", "blush", "ivory"] as const;
          const theme = themes[i % 3];
          return (
            <motion.div
              key={i}
              className="absolute z-20 pointer-events-none drop-shadow-[0_8px_16px_rgba(0,0,0,0.15)]"
              style={{
                width: f.size,
                height: f.size,
                top: f.top,
                left: f.left,
                right: f.right,
                bottom: f.bottom,
                transform: "translateZ(60px)",
              }}
              initial={{ opacity: 0, scale: 0, rotate: f.rotate - 30 }}
              animate={{
                opacity: 1,
                scale: f.scale,
                rotate: [f.rotate, f.rotate + 3, f.rotate],
                y: [0, -6, 0],
              }}
              transition={{
                opacity: { duration: 0.8, delay: f.delay },
                scale: { type: "spring", stiffness: 80, damping: 15, delay: f.delay },
                y: { duration: 4 + i, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 5 + i, repeat: Infinity, ease: "easeInOut" },
              }}
            >
              <svg width="100%" height="100%" viewBox="-50 -50 100 100">
                {renderSvgDefs(`bq-overlay-${i}`)}
                <SvgRoseBloom size={80} idPrefix={`bq-overlay-${i}`} theme={theme} />
              </svg>
            </motion.div>
          );
        })}
      </div>

    </section>
  );
}
export default Bouquet;