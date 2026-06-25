import { useState } from "react";
import { motion } from "motion/react";
import { Reveal } from "./Reveal";

interface NeonShape {
  id: number;
  type: "circle" | "square" | "squircle" | "hexagon" | "bubble" | "heart";
  color: string;
  glowColor: string;
  sizeClass: string;
  positionClass: string;
  delay: number;
  rotation: number;
}

interface IgNote {
  id: number;
  user: "giraffe" | "kothi";
  avatarUrl: string;
  songTitle: string;
  artist: string;
  extra?: string;
  hasGreenDot?: boolean;
  hasHeartReaction?: boolean;
  hasOverlapReaction?: boolean;
  overlapAvatarUrl?: string;
  rotation: number;
}

interface IgNotePair {
  id: number;
  leftNote: IgNote;
  rightNote: IgNote;
}

// Background Overlapping Neon Shapes
const bgShapes: NeonShape[] = [
  { id: 1, type: "circle", color: "border-cyan-400/20 text-cyan-400/20", glowColor: "rgba(34,211,238,0.15)", sizeClass: "w-72 h-72 sm:w-96 sm:h-96 rounded-full", positionClass: "left-[8%] top-[12%]", delay: 0, rotation: 0 },
  { id: 2, type: "square", color: "border-pink-500/20 text-pink-500/20", glowColor: "rgba(236,72,153,0.15)", sizeClass: "w-72 h-72 sm:w-88 sm:h-88 rounded-[2.5rem]", positionClass: "left-[25%] top-[5%]", delay: 0.4, rotation: 15 },
  { id: 3, type: "squircle", color: "border-yellow-400/15 text-yellow-400/15", glowColor: "rgba(250,204,21,0.15)", sizeClass: "w-80 h-80 sm:w-[400px] sm:h-[400px] rounded-[4rem]", positionClass: "right-[15%] top-[10%]", delay: 0.8, rotation: -10 },
  { id: 4, type: "heart", color: "text-rose-500/20", glowColor: "rgba(244,63,94,0.2)", sizeClass: "w-80 h-80 sm:w-[420px] sm:h-[420px]", positionClass: "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", delay: 0.2, rotation: -5 },
  { id: 5, type: "hexagon", color: "text-emerald-400/15", glowColor: "rgba(52,211,153,0.15)", sizeClass: "w-64 h-64 sm:w-80 sm:h-80", positionClass: "left-[10%] bottom-[10%]", delay: 0.6, rotation: 35 },
  { id: 6, type: "bubble", color: "text-purple-500/20", glowColor: "rgba(168,85,247,0.2)", sizeClass: "w-72 h-60 sm:w-96 sm:h-80", positionClass: "right-[10%] bottom-[12%]", delay: 1.0, rotation: -12 }
];

// 6 Pairs of high-fidelity notes matching the uploaded screenshots with original high-res DPs
const notePairs: IgNotePair[] = [
  {
    id: 1,
    leftNote: {
      id: 1,
      user: "giraffe",
      avatarUrl: "/original_guy_red_dp.png",
      songTitle: "cheluveye",
      artist: "Dr Rajku...",
      extra: "✨",
      rotation: -3
    },
    rightNote: {
      id: 2,
      user: "kothi",
      avatarUrl: "/original_girl_dp.png",
      songTitle: "Nane Bha",
      artist: "Vasundha...",
      extra: "✨",
      rotation: 3
    }
  },
  {
    id: 2,
    leftNote: {
      id: 3,
      user: "giraffe",
      avatarUrl: "/original_guy_silhouette_dp.png",
      songTitle: "Subbalaksh",
      artist: "V. Harikrish...",
      extra: "@_.sruju._",
      hasOverlapReaction: true,
      overlapAvatarUrl: "/original_girl_dp.png",
      rotation: -2
    },
    rightNote: {
      id: 4,
      user: "kothi",
      avatarUrl: "/original_girl_dp.png",
      songTitle: "Yene Kelu",
      artist: "S P Balasub...",
      extra: "💜 💫",
      hasGreenDot: true,
      hasHeartReaction: true,
      rotation: 4
    }
  },
  {
    id: 3,
    leftNote: {
      id: 5,
      user: "giraffe",
      avatarUrl: "/original_guy_silhouette_dp.png",
      songTitle: "Ishq Hai",
      artist: "Anurag Sai...",
      extra: "More miles...",
      hasOverlapReaction: true,
      overlapAvatarUrl: "/original_girl_dp.png",
      rotation: -3
    },
    rightNote: {
      id: 6,
      user: "kothi",
      avatarUrl: "/original_girl_dp.png",
      songTitle: "Tu Hain T..",
      artist: "Neeti Moh...",
      extra: "✨ 🫶",
      hasGreenDot: true,
      rotation: 2
    }
  },
  {
    id: 4,
    leftNote: {
      id: 7,
      user: "giraffe",
      avatarUrl: "/original_guy_silhouette_dp.png",
      songTitle: "Aakaash..",
      artist: "S. P. Balas...",
      extra: "✨",
      rotation: -2
    },
    rightNote: {
      id: 8,
      user: "kothi",
      avatarUrl: "/original_girl_dp.png",
      songTitle: "Saaluthill..",
      artist: "Shreya Gh...",
      extra: "💜 ✨",
      hasHeartReaction: true,
      rotation: 3
    }
  },
  {
    id: 5,
    leftNote: {
      id: 9,
      user: "giraffe",
      avatarUrl: "/original_guy_silhouette_dp.png",
      songTitle: "Paravasha",
      artist: "Sonu Niga...",
      extra: "✨",
      rotation: -3
    },
    rightNote: {
      id: 10,
      user: "kothi",
      avatarUrl: "/original_girl_dp.png",
      songTitle: "Paravasha",
      artist: "Sonu Niga...",
      extra: "💜 ✨",
      hasGreenDot: true,
      rotation: 3
    }
  },
  {
    id: 6,
    leftNote: {
      id: 11,
      user: "giraffe",
      avatarUrl: "/original_guy_silhouette_dp.png",
      songTitle: "College..",
      artist: "Hamsalekh...",
      extra: "❤️‍🔥",
      rotation: -2
    },
    rightNote: {
      id: 12,
      user: "kothi",
      avatarUrl: "/original_girl_dp.png",
      songTitle: "Kanasalu",
      artist: "Shreya Gh...",
      extra: "💫",
      rotation: 3
    }
  }
];

export function IgNotes() {
  const [playingNoteId, setPlayingNoteId] = useState<number | null>(null);

  const renderShapeOutline = (type: string) => {
    switch (type) {
      case "heart":
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full fill-none stroke-current stroke-[1.5]">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        );
      case "hexagon":
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current stroke-[1.5]">
            <polygon points="50,5 93,28 93,72 50,95 7,72 7,28" />
          </svg>
        );
      case "bubble":
        return (
          <svg viewBox="0 0 24 24" className="w-full h-full fill-none stroke-current stroke-[1.5]">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
        );
      case "circle":
      case "square":
      case "squircle":
      default:
        return <div className="w-full h-full border-[3px] border-inherit rounded-[inherit]" />;
    }
  };

  const handleNoteClick = (id: number) => {
    setPlayingNoteId(playingNoteId === id ? null : id);
  };

  const getCurvyPath = (id: number) => {
    switch (id) {
      case 1:
        return "M 0 25 C 20 2, 80 2, 100 25"; // Deep Upward Arch
      case 2:
        return "M 0 25 C 20 48, 80 48, 100 25"; // Deep Downward Dip
      case 3:
        return "M 0 25 C 25 2, 75 48, 100 25"; // High-amplitude S-Curve
      case 4:
        return "M 0 25 C 25 48, 75 2, 100 25"; // Inverted S-Curve
      case 5:
        return "M 0 25 Q 50 -10 100 25"; // High Arch
      case 6:
      default:
        return "M 0 25 Q 25 5 50 25 T 100 25"; // Wavy Double-Hump
    }
  };

  const getPairGradient = (id: number) => {
    switch (id) {
      case 1:
        return { start: "#22d3ee", mid: "#06b6d4", end: "#3b82f6" }; // Cyan-Blue
      case 2:
        return { start: "#f472b6", mid: "#ec4899", end: "#f43f5e" }; // Pink-Rose
      case 3:
        return { start: "#facc15", mid: "#eab308", end: "#f97316" }; // Yellow-Orange
      case 4:
        return { start: "#c084fc", mid: "#a855f7", end: "#6366f1" }; // Purple-Indigo
      case 5:
        return { start: "#34d399", mid: "#10b981", end: "#14b8a6" }; // Emerald-Teal
      case 6:
      default:
        return { start: "#fbbf24", mid: "#f59e0b", end: "#ef4444" }; // Amber-Red
    }
  };

  const getPairTransport = (id: number) => {
    switch (id) {
      case 1:
        return "💌"; // Love Letter
      case 2:
        return "💖"; // Sparkling Heart
      case 3:
        return "💕"; // Two Hearts
      case 4:
        return "💘"; // Heart with Arrow
      case 5:
        return "✉️"; // Flying Envelope
      case 6:
      default:
        return "💝"; // Heart Gift
    }
  };

  const getPairDuration = (id: number) => {
    switch (id) {
      case 1:
        return "4.5s";
      case 2:
        return "5.5s";
      case 3:
        return "6.5s";
      case 4:
        return "3.8s";
      case 5:
        return "5s";
      case 6:
      default:
        return "6s";
    }
  };

  const renderNoteBubble = (note: IgNote) => {
    const isPlaying = playingNoteId === note.id;

    return (
      <div 
        onClick={() => handleNoteClick(note.id)}
        className={`relative rounded-2xl bg-[#262626] border border-white/5 px-3 py-2 shadow-[0_10px_24px_rgba(0,0,0,0.5)] text-center w-[105px] sm:w-[120px] h-[74px] sm:h-[84px] flex flex-col justify-center select-none cursor-pointer group transition-all duration-300 ${
          isPlaying 
            ? "border-pink-500/60 ring-2 ring-pink-500/20 shadow-[0_12px_28px_rgba(236,72,153,0.25)]" 
            : "hover:border-white/25 hover:shadow-[0_12px_28px_rgba(0,0,0,0.6)]"
        }`}
      >
        {/* Instagram Music Wave & Title */}
        <div className="flex items-center justify-center gap-1 text-white">
          <span className={`text-pink-400 font-bold text-[11px] flex items-end gap-[1.5px] h-3`}>
            <span className={`w-[1.5px] bg-current rounded-full ${isPlaying ? "animate-wave-fast-1" : "animate-wave-slow-1 group-hover:animate-wave-fast-1"}`} style={{ height: "8px" }} />
            <span className={`w-[1.5px] bg-current rounded-full ${isPlaying ? "animate-wave-fast-2" : "animate-wave-slow-2 group-hover:animate-wave-fast-2"}`} style={{ height: "11px" }} />
            <span className={`w-[1.5px] bg-current rounded-full ${isPlaying ? "animate-wave-fast-3" : "animate-wave-slow-3 group-hover:animate-wave-fast-3"}`} style={{ height: "6px" }} />
          </span>
          <span className="font-semibold text-[10.5px] sm:text-[11.5px] truncate max-w-[75px] sm:max-w-[95px] tracking-wide">
            {note.songTitle}
          </span>
        </div>

        {/* Artist Subtitle */}
        <div className="text-[8.5px] sm:text-[9.5px] text-neutral-400 truncate mt-0.5 max-w-[90px] sm:max-w-[110px] mx-auto font-medium">
          {note.artist}
        </div>

        {/* Extra text / emojis */}
        {note.extra && (
          <div className="text-[9.5px] sm:text-[10.5px] text-pink-100/90 mt-0.5 font-medium leading-tight select-none">
            {note.extra}
          </div>
        )}

        {/* Instagram Note Reaction Heart Bubble */}
        {note.hasHeartReaction && (
          <div className="absolute -top-2 -right-2 w-5.5 h-5.5 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform z-10">
            <span className="text-[10px] animate-pulse">❤️</span>
          </div>
        )}

        {/* Speech Bubble Little Tails */}
        <div className="absolute -bottom-1 left-[42%] w-2.5 h-2.5 bg-[#262626] border-r border-b border-white/5 rotate-45 transform -translate-x-1/2 rounded-br-[1px] pointer-events-none group-hover:border-white/10" />
        <div className="absolute -bottom-2 left-[34%] w-1.5 h-1.5 bg-[#262626] border border-white/5 rounded-full pointer-events-none group-hover:border-white/10" />
      </div>
    );
  };

  const renderAvatar = (note: IgNote) => {
    return (
      <div className="mt-2.5 flex flex-col items-center select-none">
        <div className="relative">
          {/* Instagram Story Ring Gradient */}
          <div className="p-[2px] rounded-full bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#813d90] shadow-md transition-transform duration-500 hover:rotate-180">
            <div className="p-[1px] rounded-full bg-neutral-950">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-white/10 bg-neutral-900">
                <img 
                  src={note.avatarUrl} 
                  alt={note.user} 
                  className="w-full h-full object-cover select-none pointer-events-none"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Active Status Green Dot */}
          {note.hasGreenDot && (
            <div className="absolute bottom-0 right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-[2px] border-neutral-950 shadow-md animate-pulse" />
          )}

          {/* Overlapped Mention Reaction (Srujana's DP overlapping giraffe's DP with heart) */}
          {note.hasOverlapReaction && note.overlapAvatarUrl && (
            <div className="absolute -bottom-1 -left-1 flex items-center p-[1px] bg-neutral-950 rounded-full border border-white/10 shadow-md">
              <div className="w-3.5 h-3.5 rounded-full overflow-hidden">
                <img 
                  src={note.overlapAvatarUrl} 
                  alt="overlap reaction" 
                  className="w-full h-full object-cover" 
                />
              </div>
              <span className="text-[7px] ml-0.5 leading-none pr-0.5">❤️</span>
            </div>
          )}
        </div>

        {/* Username */}
        <span className="mt-1.5 text-[9px] sm:text-[10px] font-sans font-semibold text-neutral-300 tracking-wide lowercase">
          {note.user}
        </span>
      </div>
    );
  };

  return (
    <section className="w-full max-w-[1600px] mx-auto py-20 px-4 select-none flex flex-col justify-start items-center relative overflow-hidden">
      
      {/* 1. HEADER: Instagram Title Layer (z-20) */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center pt-4 mb-14 pointer-events-none">
        <Reveal>
          <h2 
            className="text-6xl md:text-7xl text-white tracking-normal font-normal drop-shadow-[0_4px_16px_rgba(255,255,255,0.35)] select-none py-2"
            style={{ fontFamily: "'Pacifico', cursive" }}
          >
            ig note's
          </h2>
          <p className="mt-3 text-[10px] tracking-[0.5em] text-pink-300/80 uppercase font-bold drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            instagram snippets & notes
          </p>
        </Reveal>
      </div>

      {/* 
        2. BODY SECTION (z-10): Integrated Glassmorphic Panel with Neon Backdrop
        - Contains the 6 pairs of beautiful side-by-side Instagram music notes.
        - Background features overlapping neon outline shapes.
      */}
      <div className="relative z-10 w-full max-w-5xl h-auto min-h-[750px] mx-auto rounded-[2.5rem] border border-white/10 bg-neutral-950/40 backdrop-blur-md p-4 sm:p-8 md:p-12 shadow-[inset_0_1px_2px_rgba(255,255,255,0.05),0_24px_64px_rgba(0,0,0,0.6)] overflow-hidden">
        
        {/* Background Layer: Overlapping large-scale neon outlines inside the body section */}
        <div className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-50">
          <div className="relative w-full h-full">
            {bgShapes.map((shape) => (
              <motion.div
                key={shape.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                animate={{
                  y: [0, -15, 0],
                  x: [0, 8, 0],
                  rotate: [shape.rotation, shape.rotation + 1.5, shape.rotation - 1.5, shape.rotation]
                }}
                transition={{
                  y: { duration: 6 + shape.delay * 2, repeat: Infinity, ease: "easeInOut" },
                  x: { duration: 7 + shape.delay * 2, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 8 + shape.delay * 2, repeat: Infinity, ease: "easeInOut" },
                  opacity: { duration: 1.2 }
                }}
                className={`absolute ${shape.positionClass} ${shape.sizeClass} ${shape.type === "heart" || shape.type === "hexagon" || shape.type === "bubble" ? shape.color : `border-[3px] border-dashed ${shape.color}`}`}
                style={{
                  filter: `drop-shadow(0 0 15px ${shape.glowColor})`,
                }}
              >
                {renderShapeOutline(shape.type)}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Foreground Grid: Note Pairs Layout - 3 columns on desktop, optimized to fit elegantly and prevent overlaps */}
        <div className="relative z-10 w-full h-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 py-4">
          {notePairs.map((pair) => {
            const colors = getPairGradient(pair.id);
            return (
              <motion.div
                key={pair.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: pair.id * 0.1 }}
                whileHover={{ 
                  y: -8, 
                  scale: 1.03
                }}
                className="w-full max-w-[280px] sm:max-w-[310px] mx-auto bg-neutral-900/30 border border-white/10 rounded-[2rem] p-4 sm:p-5 flex flex-col items-center shadow-[0_12px_24px_rgba(0,0,0,0.15)] relative transition-all duration-300 z-10 hover:z-50 hover:bg-[#121212] hover:border-pink-500/30 hover:shadow-[0_24px_48px_rgba(236,72,153,0.25)]"
              >
                {/* Side by side notes in a pair, brought close together and connected */}
                <div className="flex justify-center items-start w-full mt-2 gap-3 sm:gap-4 relative">
                  
                  {/* 
                    Connecting Glowing Neon Curved Passage between the speech note bubbles
                    - Positioned exactly at the vertical center level of the note bubbles
                    - Deep Bezier curves with 2:1 aspect ratio to guarantee highly visible bending (never straight)
                    - Scales naturally inside the SVG container
                  */}
                  <div className="absolute top-[9px] sm:top-[10px] left-1/2 -translate-x-1/2 w-28 sm:w-32 h-14 sm:h-16 pointer-events-none z-0 flex items-center justify-center">
                    <svg className="w-full h-full" viewBox="0 0 100 50">
                      <defs>
                        <linearGradient id={`connect-gradient-${pair.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor={colors.start} stopOpacity="0.6" />
                          <stop offset="50%" stopColor={colors.mid} stopOpacity="0.8" />
                          <stop offset="100%" stopColor={colors.end} stopOpacity="0.6" />
                        </linearGradient>
                      </defs>
                      
                      {/* The curvy dotted track/passage connecting note bubble to note bubble */}
                      <path 
                        id={`connect-path-${pair.id}`}
                        d={getCurvyPath(pair.id)}
                        fill="none" 
                        stroke={`url(#connect-gradient-${pair.id})`} 
                        strokeWidth="2.5" 
                        strokeDasharray="4 4"
                        className="opacity-40"
                        style={{ filter: `drop-shadow(0 0 3px ${colors.mid}aa)` }}
                      />
                      
                      {/* The animated love/message courier moving along the curvy path */}
                      <g>
                        <text 
                          x="0" 
                          y="0" 
                          fontSize="13" 
                          className="select-none"
                          textAnchor="middle" 
                          dominantBaseline="central"
                          style={{ filter: `drop-shadow(0 0 4px ${colors.mid})` }}
                        >
                          {getPairTransport(pair.id)}
                        </text>
                        <animateMotion 
                          dur={getPairDuration(pair.id)} 
                          repeatCount="indefinite" 
                          rotate="auto"
                        >
                          <mpath href={`#connect-path-${pair.id}`} />
                        </animateMotion>
                      </g>
                    </svg>
                  </div>

                  {/* Left User: giraffe */}
                  <motion.div 
                    className="relative flex flex-col items-center z-10"
                    style={{ rotate: pair.leftNote.rotation }}
                    whileHover={{ scale: 1.15, zIndex: 50, transition: { duration: 0.2 } }}
                  >
                    {renderNoteBubble(pair.leftNote)}
                    {renderAvatar(pair.leftNote)}
                  </motion.div>

                  {/* Right User: kothi */}
                  <motion.div 
                    className="relative flex flex-col items-center z-10"
                    style={{ rotate: pair.rightNote.rotation }}
                    whileHover={{ scale: 1.15, zIndex: 50, transition: { duration: 0.2 } }}
                  >
                    {renderNoteBubble(pair.rightNote)}
                    {renderAvatar(pair.rightNote)}
                  </motion.div>

                </div>

              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Embedded High-Fidelity Custom Styles & Keyframes */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Pacifico&display=swap');
        
        @keyframes musicWaveSlow {
          0%, 100% { height: 4px; }
          50% { height: 8px; }
        }
        @keyframes musicWaveFast {
          0%, 100% { height: 4px; }
          50% { height: 16px; }
        }

        .animate-wave-slow-1 { animation: musicWaveSlow 1.4s ease-in-out infinite; }
        .animate-wave-slow-2 { animation: musicWaveSlow 1.4s ease-in-out infinite 0.3s; }
        .animate-wave-slow-3 { animation: musicWaveSlow 1.4s ease-in-out infinite 0.6s; }

        .animate-wave-fast-1 { animation: musicWaveFast 0.5s ease-in-out infinite; }
        .animate-wave-fast-2 { animation: musicWaveFast 0.5s ease-in-out infinite 0.15s; }
        .animate-wave-fast-3 { animation: musicWaveFast 0.5s ease-in-out infinite 0.3s; }
      `}</style>
    </section>
  );
}

export default IgNotes;
