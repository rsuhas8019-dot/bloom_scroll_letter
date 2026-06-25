import { useRef, useState, useEffect } from "react";
import { Play, Pause, ExternalLink } from "lucide-react";
import { useScroll, useTransform, motion } from "motion/react";
import { Reveal } from "./Reveal";
import ourPhoto from "@/assets/our_photo.jpg";
import cuddlingCouple from "@/assets/cuddling_couple.png";
import giraffeMonkeyImg from "@/assets/giraffe_monkey.png";
import m1 from "@/assets/memory1.jpg";
import m2 from "@/assets/memory2.jpg";
import m3 from "@/assets/memory3.jpg";
import m4 from "@/assets/memory4.jpg";
import memFeb7 from "@/assets/mem_feb_7.png";
import memJun26 from "@/assets/mem_jun_26.png";
import memApr5 from "@/assets/mem_apr_5.png";
import memJan23 from "@/assets/mem_jan_23.png";
import memNov22 from "@/assets/mem_nov_22.png";
import memNov8 from "@/assets/mem_nov_8.png";
import memNov5 from "@/assets/mem_nov_5.png";
import memOct19 from "@/assets/mem_oct_19.png";
import memOct4 from "@/assets/mem_oct_4.png";
import memAug23 from "@/assets/mem_aug_23.png";
import memMar15 from "@/assets/mem_mar_15.png";
import memMar14 from "@/assets/mem_mar_14.png";
import memFeb7New from "@/assets/mem_feb_7_new.png";
import memMay13 from "@/assets/mem_may_13.jpg";

const photos = [
  { key: "p1", src: memJun26, caption: "Jun 26th, 2025", rotate: 20, frameStyle: "polaroid", imgRotate: 90 },
  { key: "p2", src: memFeb7, caption: "Feb 7th, 2026", rotate: -6, frameStyle: "wood" },
  { key: "p3", src: memApr5, caption: "Apr 5th, 2025", rotate: 12, frameStyle: "gold" },
  { key: "p4", src: memNov22, caption: "Nov 22, 2024", rotate: -4, frameStyle: "polaroid" },
  { key: "p5", src: memJan23, caption: "Jan 23, 2025", rotate: 8, frameStyle: "wood" },
  { key: "p6", src: memNov8, caption: "Nov 8, 2024", rotate: -10, frameStyle: "gold" },
  { key: "p7", src: memNov5, caption: "Nov 5, 2024", rotate: 5, frameStyle: "polaroid" },
  { key: "p8", src: memOct19, caption: "Oct 19, 2024", rotate: 15, frameStyle: "wood", imgRotate: 90 },
  { key: "p9", src: memOct4, caption: "Oct 4th, 2024", rotate: -15, frameStyle: "gold", imgRotate: -90 },
  { key: "p10", src: memAug23, caption: "Aug 23, 2024", rotate: -7, frameStyle: "polaroid" },
  { key: "p11", src: memMar15, caption: "Mar 15th, 2024", rotate: 9, frameStyle: "wood" },
  { key: "p12", src: memMar14, caption: "Mar 14th, 2023", rotate: -5, frameStyle: "gold" },
  { key: "p13", src: memFeb7New, caption: "Feb 7th, 2026", rotate: 7, frameStyle: "polaroid" },
  { key: "p14", src: memMay13, caption: "May 13th, 2025", rotate: -9, frameStyle: "wood" },
];

const getFrameClasses = (style: string) => {
  switch (style) {
    case "polaroid":
      return "bg-[#fffdf6]/95 p-2.5 pb-7 shadow-[0_12px_28px_rgba(80,30,40,0.2)] border border-white/30 rounded-lg text-neutral-800 backdrop-blur-sm";
    case "wood":
      return "bg-gradient-to-br from-[#2d1b12] to-[#4a2c1a] p-3 shadow-[0_15px_35px_rgba(0,0,0,0.35)] border-[3px] border-[#8b5e3c]/60 rounded-lg text-amber-100";
    case "gold":
      return "bg-neutral-900/90 p-2 shadow-[0_14px_30px_rgba(212,175,55,0.2)] border-2 border-[#d4af37]/50 rounded-lg text-white backdrop-blur-sm";
    default:
      return "bg-white/90 p-2.5 shadow-lg rounded-lg text-neutral-800 backdrop-blur-sm";
  }
};

export function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTimeFormatted, setCurrentTimeFormatted] = useState("0:00");
  const [durationFormatted, setDurationFormatted] = useState("3:24");
  const audioRef = useRef<HTMLAudioElement>(null);

  const { scrollY } = useScroll();

  // Distinct parallax speeds for each of the 14 frames to construct deep spatial volume
  const yOffsets = [
    useTransform(scrollY, [800, 2800], [50, -50]),
    useTransform(scrollY, [800, 2800], [-30, 60]),
    useTransform(scrollY, [800, 2800], [70, -40]),
    useTransform(scrollY, [800, 2800], [-15, 35]),
    useTransform(scrollY, [800, 2800], [45, -55]),
    useTransform(scrollY, [800, 2800], [-25, 45]),
    useTransform(scrollY, [800, 2800], [35, -35]),
    useTransform(scrollY, [800, 2800], [-10, 30]),
    useTransform(scrollY, [800, 2800], [55, -65]),
    useTransform(scrollY, [800, 2800], [-40, 50]),
    useTransform(scrollY, [800, 2800], [60, -45]),
    useTransform(scrollY, [800, 2800], [-20, 40]),
    useTransform(scrollY, [800, 2800], [30, -30]),
    useTransform(scrollY, [800, 2800], [-50, 55]),
  ];

  const togglePlayback = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => console.warn("Audio play blocked:", err));
    }
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    const cur = audioRef.current.currentTime;
    const dur = audioRef.current.duration || 204; // 3:24 default
    setProgress(cur / dur);

    // Format current time
    const mins = Math.floor(cur / 60);
    const secs = Math.floor(cur % 60);
    setCurrentTimeFormatted(`${mins}:${secs < 10 ? "0" : ""}${secs}`);
  };

  const handleLoadedMetadata = () => {
    if (!audioRef.current) return;
    const dur = audioRef.current.duration;
    if (dur) {
      const mins = Math.floor(dur / 60);
      const secs = Math.floor(dur % 60);
      setDurationFormatted(`${mins}:${secs < 10 ? "0" : ""}${secs}`);
    }
  };

  const handleAudioEnded = () => {
    setPlaying(false);
    setProgress(0);
    setCurrentTimeFormatted("0:00");
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play().catch((err) => {
        console.warn("Autoplay failed or blocked by browser:", err);
      });
    }
  }, []);

  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-20 mt-24 sm:mt-32 select-none relative">
      <Reveal className="mb-16 text-center relative z-40">
        <h2 className="font-serif text-5xl md:text-6xl italic text-pink-100 drop-shadow-md">my storage</h2>
        <p className="mt-3 text-sm tracking-[0.2em] text-pink-300 uppercase font-semibold drop-shadow-sm">
          a collection of moments
        </p>
      </Reveal>

      {/* Full-width container — player floats top-left, photos spread behind and around */}
      <div className="relative w-full" style={{ minHeight: 1500 }}>

        {/* Giraffe behind player and photos */}
        <div className="absolute top-0 left-0 md:left-[-20px] lg:left-[-40px] xl:left-[-80px] z-0 pointer-events-none w-full max-w-[460px] h-[500px] flex items-center justify-center">
          <motion.div
            className="absolute w-[360px] sm:w-[410px] opacity-[0.55] mix-blend-multiply top-1/2 left-1/2 -translate-x-1/2"
            style={{ originY: 0.5 }}
            animate={{
              y: ["-52%", "-49%", "-52%"],
              rotate: [0, 1.5, -1.5, 0],
              scale: [1.32, 1.34, 1.30, 1.32],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          >
            <img src={giraffeMonkeyImg} alt="Cute Giraffe & Monkey Background" className="w-full h-auto object-contain" />
          </motion.div>
        </div>

        {/* ── Music Player (absolute, top-left) ── */}
        <div className="absolute top-0 left-0 md:left-[-20px] lg:left-[-40px] xl:left-[-80px] z-20 w-full max-w-[460px] flex flex-col justify-start items-start" style={{ minHeight: 500 }}>
          {/* Media Player Card */}
          <div className="w-full relative z-10 mt-72">
            <Reveal className="w-full">
              <div className="transform -rotate-2 hover:rotate-0 transition-transform duration-500 ease-out">
                <audio
                  ref={audioRef}
                  src="/unknown.mp3.mp3"
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  onEnded={handleAudioEnded}
                  preload="metadata"
                />
                <div className="rounded-3xl p-6 relative overflow-hidden" style={{
                  background: "linear-gradient(135deg, rgba(28,25,23,0.97) 0%, rgba(41,37,36,0.93) 50%, rgba(190,24,93,0.2) 100%)",
                  border: "1px solid rgba(219,39,119,0.2)",
                  backdropFilter: "blur(24px)",
                  boxShadow: `0 25px 60px rgba(219,39,119,${playing ? '0.3' : '0.15'}), 0 0 ${playing ? '50px' : '20px'} rgba(219,39,119,${playing ? '0.2' : '0.08'})`,
                  transition: "box-shadow 0.5s ease",
                }}>
                  {/* Shimmer sweep animation */}
                  <motion.div
                    className="absolute top-0 left-0 w-40 h-full pointer-events-none"
                    style={{ background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.03) 50%, transparent 100%)" }}
                    animate={{ x: ["-160px", "600px"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", repeatDelay: 5 }}
                  />
                  <div className="mb-4 flex items-center justify-between px-1 relative z-10">
                    <span className="text-[10px] font-sans tracking-[0.35em] text-neutral-400 uppercase font-semibold">Now Playing</span>
                    <a href="https://open.spotify.com/track/4xbYApZvp5daagV5PD75m0" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-[10px] font-sans tracking-wider text-pink-400 hover:text-pink-300 transition-colors uppercase font-bold">
                      <span>Spotify</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <div className="flex items-center gap-6 relative z-10">
                    <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-lg">
                      <img src={cuddlingCouple} alt="Album Cover" className={`h-full w-full object-cover transition-transform duration-700 ${playing ? "scale-105" : "scale-100"}`} />
                      {playing && <div className="absolute inset-0 bg-pink-500/10 animate-pulse pointer-events-none" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-serif text-2xl font-bold text-pink-100">our special</p>
                      <p className="truncate text-sm text-neutral-400 mt-1.5">unknown</p>
                      <div className="mt-5">
                        <div className="h-1.5 w-full rounded-full bg-neutral-800 overflow-hidden cursor-pointer">
                          <motion.div 
                            className="h-full rounded-full"
                            style={{ 
                              width: `${progress * 100}%`,
                              background: "linear-gradient(90deg, #ec4899, #f43f5e, #ec4899)",
                              backgroundSize: "200% 100%",
                            }}
                            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                          />
                        </div>
                        <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-neutral-500">
                          <span>{currentTimeFormatted}</span>
                          <span>{durationFormatted}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={togglePlayback}
                      aria-label={playing ? "Pause" : "Play"}
                      className="grid h-16 w-16 shrink-0 place-items-center rounded-full text-white shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
                      style={{
                        background: "linear-gradient(135deg, #ec4899, #f43f5e)",
                        boxShadow: `0 8px 25px rgba(236,72,153,${playing ? '0.4' : '0.2'})`,
                      }}
                    >
                      {playing ? <Pause className="h-7 w-7" /> : <Play className="ml-1 h-7 w-7" />}
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ── Full-width Scattered Photo Wall — 14 frames spread across entire section ── */}
        <div className="absolute inset-0 w-full" style={{ minHeight: 1600 }}>
          {photos.map((p, idx) => {
            const diffY = yOffsets[idx] || 0;

            /*
              Spread 14 cards across the FULL section width (~1280px max).
              Each card is w-[170px] sm:w-[240px]. 
              The player occupies the top-left (~460x500px). 
              Cards spread out dramatically, utilizing space below the player too.
            */
            const positions: { top: number; left: string; zIndex: number }[] = [
              // Row 0 (Top right area)
              { top: 50,  left: "42%",  zIndex: 10 },
              { top: 130, left: "64%",  zIndex: 12 },
              { top: 40,  left: "85%",  zIndex: 10 },
              
              // Row 1 (Mid right area)
              { top: 380, left: "40%",  zIndex: 16 },
              { top: 460, left: "62%",  zIndex: 18 },
              { top: 350, left: "83%",  zIndex: 18 },
              
              // Row 2 (Middle, starting to go under player)
              { top: 730, left: "4%",   zIndex: 14 },
              { top: 790, left: "28%",  zIndex: 20 },
              { top: 710, left: "54%",  zIndex: 12 },
              { top: 770, left: "77%",  zIndex: 18 },
              
              // Row 3 (Bottom area)
              { top: 1120, left: "6%",   zIndex: 10 },
              { top: 1180, left: "30%",  zIndex: 16 },
              { top: 1100, left: "55%",  zIndex: 14 },
              { top: 1160, left: "78%",  zIndex: 12 },
            ];

            const pos = positions[idx] ?? { top: idx * 60, left: "30%", zIndex: 10 };

            return (
              <motion.div
                key={p.key}
                style={{
                  position: "absolute",
                  top: pos.top,
                  left: pos.left,
                  zIndex: pos.zIndex,
                  y: diffY,
                  rotate: p.rotate,
                }}
                whileHover={{
                  scale: 1.12,
                  rotate: 0,
                  zIndex: 50,
                  transition: { duration: 0.2 },
                }}
                className="cursor-pointer w-[170px] sm:w-[240px]"
              >
                <div className={getFrameClasses(p.frameStyle)}>
                  <div 
                    className={`aspect-square w-full overflow-hidden rounded-sm bg-neutral-200 ${
                      p.imgRotate === 90 ? "rotate-90" : p.imgRotate === -90 ? "-rotate-90" : p.imgRotate === 180 ? "rotate-180" : ""
                    }`}
                  >
                    <img
                      src={p.src}
                      alt={p.caption}
                      className="h-full w-full object-cover select-none pointer-events-none"
                      loading="lazy"
                    />
                  </div>
                  <div
                    className={`mt-2 text-center text-xs font-semibold ${
                      p.frameStyle === "wood" 
                        ? "text-amber-100" 
                        : p.frameStyle === "gold" 
                        ? "text-neutral-300" 
                        : "text-neutral-800"
                    }`}
                    style={{ fontFamily: "var(--font-hand)" }}
                  >
                    {p.caption}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default MusicPlayer;