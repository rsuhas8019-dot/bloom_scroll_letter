import { motion } from "motion/react";
import { Reveal } from "./Reveal";

// Import all your photos
import ft1 from "@/assets/fav_top_1.png";
import ft2 from "@/assets/fav_top_2.png";
import ft3 from "@/assets/fav_top_3.png";

import fn1 from "@/assets/fav_new_1.png";
import fn2 from "@/assets/fav_new_2.png";
import fn3 from "@/assets/fav_new_3.png";
import fn4 from "@/assets/fav_new_4.png";
import fn5 from "@/assets/fav_new_5.jpg";

type FrameStyle = "tape-polaroid" | "heart-frame" | "vintage-paper" | "neon-glow";

interface FavPhoto {
  key: string;
  src: string;
  caption: string;
  rotate: number;
  frameStyle: FrameStyle;
  // Left and top relative to a container, ignored on mobile grid but usable if scattered
  left: string;
  top: string;
}

const favPhotos: FavPhoto[] = [
  { key: "fav1", src: ft1, caption: "metro station silly", rotate: -6, frameStyle: "vintage-paper", left: "12%", top: "14%" },
  { key: "fav2", src: ft2, caption: "mall strolls",         rotate:  4, frameStyle: "tape-polaroid", left: "32%", top: "21%" },
  { key: "fav3", src: ft3, caption: "tilted screen smiles",  rotate: -5, frameStyle: "neon-glow",     left: "52%", top: "21%" },
  { key: "fav4", src: fn1, caption: "missing you loads",     rotate:  5, frameStyle: "heart-frame",   left: "72%", top: "14%" },
  { key: "fav5", src: fn2, caption: "always makes me smile", rotate: -4, frameStyle: "tape-polaroid", left: "10%", top: "50%" },
  { key: "fav6", src: fn3, caption: "candid cafe dates",     rotate:  6, frameStyle: "vintage-paper", left: "30%", top: "58%" },
  { key: "fav7", src: fn4, caption: "sleeping beauty",       rotate: -5, frameStyle: "neon-glow",     left: "50%", top: "57%" },
  { key: "fav8", src: fn5, caption: "happy little breaks",   rotate:  4, frameStyle: "heart-frame",   left: "70%", top: "49%" },
];

export function MyFavoo() {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-16 mt-20 relative select-none">
      <Reveal className="mb-14 text-center">
        <h2 className="font-serif text-5xl md:text-6xl italic text-pink-100 drop-shadow-md">my favoo</h2>
        <p className="mt-3 text-sm tracking-[0.2em] text-pink-300 uppercase font-semibold drop-shadow-sm">
          the best of the best
        </p>
      </Reveal>

      {/* Scattered overlapping container */}
      <div className="relative flex flex-col md:block items-center w-full mt-10 md:h-[1100px] space-y-[-30px] md:space-y-0">
        {favPhotos.map((p, i) => {
          // Define custom overlapping absolute positions for desktop
          const desktopPosition = [
            "md:left-[2%] md:top-[2%] md:z-10",
            "md:left-[28%] md:top-[18%] md:z-20",
            "md:left-[52%] md:top-[5%] md:z-10",
            "md:left-[72%] md:top-[28%] md:z-30",
            "md:left-[8%] md:top-[50%] md:z-20",
            "md:left-[32%] md:top-[70%] md:z-40",
            "md:left-[58%] md:top-[52%] md:z-20",
            "md:left-[78%] md:top-[75%] md:z-10",
          ][i];

          return (
            <motion.div
              key={p.key}
              style={{ rotate: p.rotate }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{
                scale: 1.15,
                rotate: 0,
                zIndex: 50,
                transition: { duration: 0.2 },
              }}
              className={`cursor-pointer w-[75%] sm:w-[60%] md:w-full md:max-w-[260px] md:absolute ${desktopPosition} drop-shadow-xl hover:drop-shadow-2xl`}
            >
              <div className={getFavFrameClasses(p.frameStyle)}>
                <div className="aspect-square w-full overflow-hidden rounded-sm bg-neutral-200">
                  <img
                    src={p.src}
                    alt={p.caption}
                    className="h-full w-full object-cover select-none pointer-events-none"
                    loading="lazy"
                  />
                </div>
                <div
                  className="mt-2 sm:mt-3 text-center text-sm sm:text-lg font-semibold truncate"
                  style={{ fontFamily: "var(--font-hand)" }}
                >
                  {p.caption}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function getFavFrameClasses(style: FrameStyle) {
  switch (style) {
    case "tape-polaroid":
      return "relative bg-white/95 p-3 sm:p-4 pb-6 sm:pb-8 shadow-[0_8px_30px_rgba(0,0,0,0.2)] rounded-xl border border-white/40 backdrop-blur-sm before:absolute before:-top-3 before:left-1/2 before:-translate-x-1/2 before:w-16 before:h-6 before:bg-white/50 before:border before:border-white/30 before:shadow-sm before:rotate-[-2deg] before:backdrop-blur-md before:rounded-sm";
    case "heart-frame":
      return "relative bg-rose-50/90 p-3 sm:p-4 pb-6 sm:pb-8 shadow-[0_8px_30px_rgba(244,114,182,0.2)] rounded-2xl border-2 border-rose-300/40 backdrop-blur-sm";
    case "vintage-paper":
      return "relative p-3 sm:p-4 pb-6 sm:pb-8 shadow-[0_8px_30px_rgba(180,130,80,0.2)] rounded-xl border border-amber-200/30 backdrop-blur-sm" + " bg-gradient-to-br from-[#f4e4bc] to-[#ebe0c8]";
    case "neon-glow":
      return "relative bg-neutral-900/95 p-3 sm:p-4 pb-6 sm:pb-8 shadow-[0_0_35px_rgba(236,72,153,0.25)] rounded-xl border border-pink-500/30 text-pink-100 backdrop-blur-sm";
    default:
      return "relative bg-white/90 p-3 sm:p-4 pb-6 sm:pb-8 shadow-md rounded-xl backdrop-blur-sm";
  }
}
