import { motion } from "motion/react";
import { Download } from "lucide-react";
import { Reveal } from "./Reveal";
import { useSiteContent } from "@/hooks/useSiteContent";
import { SvgRoseBloom, SvgCherryBlossom, SvgPeony, renderSvgDefs } from "./BloomingVines";
import nervousBoyImg from "@/assets/nervous_boy.png";

export function LetterScene() {
  const { content } = useSiteContent();
  const { from, to, message } = content.letter;

  function downloadLetter() {
    const txt = `From: ${from} · For: ${to}\n\n${message}\n\n— ${from.charAt(0)}.`;
    const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `letter-for-${to.toLowerCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return (
    <section className="relative w-full max-w-5xl mx-auto px-4 py-8">
      {/* Svg Gradients Defs for Background Flowers */}
      <svg width="0" height="0" className="absolute pointer-events-none">{renderSvgDefs("letter-decor")}</svg>
      {/* ── LEFT SIDE DESIGNS ─────────────────────────────────── */}
      <div className="absolute top-0 -left-2 sm:left-4 w-48 h-full pointer-events-none hidden md:block z-0">
        {/* Tall floral branch */}
        <motion.svg
          animate={{ rotate: [-1, 1.5, -1], y: [0, -6, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 left-2 w-36 drop-shadow-md origin-bottom"
          viewBox="0 0 100 260"
        >
          <path d="M50,260 Q25,160 70,60 Q80,35 75,16" fill="none" stroke="#86efac" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M55,190 Q80,170 85,148" fill="none" stroke="#86efac" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M52,130 Q20,110 14,82" fill="none" stroke="#86efac" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M60,80 Q85,60 84,38" fill="none" stroke="#86efac" strokeWidth="1.4" strokeLinecap="round" />
          {/* Flower clusters */}
          {[[75,16],[85,148],[14,82],[84,38]].map(([cx,cy],i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={14-i*1.5} fill="#fbcfe8" opacity="0.88" />
              <circle cx={cx} cy={cy} r={7-i*0.5} fill="#f472b6" opacity="0.9" />
              <circle cx={cx} cy={cy} r={2.5} fill="white" opacity="0.8" />
            </g>
          ))}
          {/* Leaves */}
          <ellipse cx={30} cy={170} rx={10} ry={5} fill="#4ade80" opacity="0.6" transform="rotate(-35,30,170)" />
          <ellipse cx={68} cy={110} rx={9} ry={4} fill="#4ade80" opacity="0.6" transform="rotate(20,68,110)" />
        </motion.svg>

        {/* Floating petals */}
        {[0,1,2,3].map(i => (
          <motion.div
            key={i}
            className="absolute w-4 h-4"
            style={{ left: `${15+i*12}%`, top: 0 }}
            animate={{ y: [0, 350], rotate: [0, 360*((i%2===0)?1:-1)], x: [0, (i%2===0?20:-20), 0] }}
            transition={{ duration: 5+i*1.4, delay: i*1.2, repeat: Infinity, ease: "easeIn" }}
          >
            <svg viewBox="0 0 20 20" className="w-full h-full opacity-70">
              <ellipse cx="10" cy="10" rx="5" ry="9" fill="#f9a8d4" transform={`rotate(${i*45},10,10)`} />
            </svg>
          </motion.div>
        ))}

        {/* Sparkle stars */}
        {[0,1,2].map(i => (
          <motion.div
            key={`spark-l-${i}`}
            className="absolute text-yellow-200 text-sm select-none"
            style={{ left: `${20+i*30}%`, top: `${15+i*25}%` }}
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1.3, 0.5] }}
            transition={{ duration: 2.5, delay: i*1, repeat: Infinity, ease: "easeInOut" }}
          >✦</motion.div>
        ))}
      </div>

      {/* ── RIGHT SIDE DESIGNS ────────────────────────────────── */}
      <div className="absolute top-0 -right-2 sm:right-4 w-48 h-full pointer-events-none hidden md:block z-0">
        {/* Tall floral branch mirrored */}
        <motion.svg
          animate={{ rotate: [1, -1.5, 1], y: [0, 5, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-4 right-2 w-40 drop-shadow-md origin-bottom"
          viewBox="0 0 100 260"
        >
          <path d="M50,260 Q75,160 30,60 Q20,35 25,18" fill="none" stroke="#6ee7b7" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M45,200 Q18,178 12,152" fill="none" stroke="#6ee7b7" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M48,120 Q80,100 88,75" fill="none" stroke="#6ee7b7" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M38,70 Q16,52 16,30" fill="none" stroke="#6ee7b7" strokeWidth="1.4" strokeLinecap="round" />
          {[[25,18],[12,152],[88,75],[16,30]].map(([cx,cy],i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={16-i*2} fill="#fbcfe8" opacity="0.88" />
              <circle cx={cx} cy={cy} r={8-i} fill="#ec4899" opacity="0.85" />
              <circle cx={cx} cy={cy} r={3} fill="white" opacity="0.8" />
            </g>
          ))}
          <ellipse cx={70} cy={185} rx={11} ry={5} fill="#4ade80" opacity="0.55" transform="rotate(30,70,185)" />
          <ellipse cx={35} cy={105} rx={9} ry={4} fill="#4ade80" opacity="0.55" transform="rotate(-20,35,105)" />
        </motion.svg>

        {/* Floating petals */}
        {[0,1,2].map(i => (
          <motion.div
            key={i}
            className="absolute w-3 h-3"
            style={{ right: `${10+i*15}%`, top: 0 }}
            animate={{ y: [0, 320], rotate: [0, -360], x: [0, (i%2===0?-15:15), 0] }}
            transition={{ duration: 4.5+i*1.6, delay: i*0.9, repeat: Infinity, ease: "easeIn" }}
          >
            <svg viewBox="0 0 20 20" className="w-full h-full opacity-60">
              <ellipse cx="10" cy="10" rx="5" ry="8" fill="#fda4af" transform={`rotate(${i*60},10,10)`} />
            </svg>
          </motion.div>
        ))}

        {/* Sparkle stars */}
        {[0,1,2].map(i => (
          <motion.div
            key={`spark-r-${i}`}
            className="absolute text-pink-200 text-sm select-none"
            style={{ right: `${15+i*25}%`, top: `${20+i*22}%` }}
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1.4, 0.5] }}
            transition={{ duration: 2.2, delay: i*1.3, repeat: Infinity, ease: "easeInOut" }}
          >✦</motion.div>
        ))}

        {/* Ink-drop watercolor blobs */}
        <motion.div
          className="absolute bottom-20 right-4 w-16 h-16 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(244,114,182,0.25) 0%, transparent 70%)" }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-10 lg:gap-20">
        
        {/* Nervous Boy Illustration on the Left */}
        <motion.div
          initial={{ opacity: 0, x: -30, y: 20 }}
          animate={{ opacity: 1, x: 0, y: [0, -5, 0] }}
          transition={{ 
            opacity: { duration: 1.2, ease: "easeOut" },
            x: { duration: 1.2, ease: "easeOut" },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
          className="hidden md:block w-64 lg:w-80 flex-shrink-0 z-0 relative"
        >
          {/* Magical glowing aura behind the boy */}
          <div className="absolute inset-0 z-[-1] pointer-events-none flex justify-center items-center">
            {/* Redesigned fully finished rose behind the boy */}
            <motion.div
              className="absolute -top-12 -left-12 w-40 h-40 opacity-75 z-0 pointer-events-none"
              animate={{ rotate: 360, y: [0, 8, 0] }}
              transition={{ 
                rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              <svg width="100%" height="100%" viewBox="-60 -60 120 120" className="drop-shadow-[0_8px_20px_rgba(244,114,182,0.25)]">
                <SvgRoseBloom size={100} idPrefix="letter-decor" theme="pink" />
              </svg>
            </motion.div>

            <motion.div 
              className="absolute w-64 h-64 rounded-full mix-blend-multiply"
              style={{ background: "radial-gradient(circle, rgba(253,164,175,0.4) 0%, transparent 70%)" }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div 
              className="absolute w-80 h-80 rounded-full mix-blend-multiply"
              style={{ background: "radial-gradient(circle, rgba(252,165,165,0.3) 0%, transparent 70%)" }}
              animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Floating light particles around him */}
            {[0, 1, 2, 3, 4, 5].map(i => (
              <motion.div
                key={`particle-${i}`}
                className="absolute rounded-full bg-pink-300"
                style={{
                  width: i % 2 === 0 ? '6px' : '4px',
                  height: i % 2 === 0 ? '6px' : '4px',
                  left: `${15 + i * 15}%`,
                  top: `${10 + (i % 4) * 20}%`,
                  boxShadow: "0 0 8px 2px rgba(249, 168, 212, 0.6)"
                }}
                animate={{
                  y: [0, -30, 0],
                  opacity: [0, 1, 0],
                  scale: [0.8, 1.5, 0.8]
                }}
                transition={{
                  duration: 3 + i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.4
                }}
              />
            ))}
          </div>

          <img 
            src={nervousBoyImg} 
            alt="Nervous boy holding a rose" 
            className="w-full h-auto drop-shadow-2xl mix-blend-multiply"
          />
        </motion.div>

        <motion.div
          className="w-full max-w-xl relative z-10"
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -8, 0],
          }}
          transition={{
            opacity: { duration: 1.2, ease: "easeOut" },
            scale: { duration: 1.2, ease: "easeOut" },
            y: {
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }
          }}
        >
          {/* Envelope Backing / Satin Overlay Shadow */}
          <div className="relative w-full">
            {/* Redesigned fully finished peony behind the top-left of the letter */}
            <motion.div
              className="absolute -top-14 -left-14 w-36 h-36 opacity-70 z-[-2] pointer-events-none"
              animate={{ rotate: -360, y: [0, -6, 0] }}
              transition={{ 
                rotate: { duration: 30, repeat: Infinity, ease: "linear" },
                y: { duration: 5, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              <svg width="100%" height="100%" viewBox="-60 -60 120 120" className="drop-shadow-[0_8px_16px_rgba(251,113,133,0.2)]">
                <SvgPeony size={95} idPrefix="letter-decor" theme="blush" />
              </svg>
            </motion.div>

            {/* Redesigned fully finished rose bloom behind the bottom-right of the letter */}
            <motion.div
              className="absolute -bottom-12 -right-12 w-32 h-32 opacity-65 z-[-2] pointer-events-none"
              animate={{ rotate: 360, y: [0, 8, 0] }}
              transition={{ 
                rotate: { duration: 22, repeat: Infinity, ease: "linear" },
                y: { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              <svg width="100%" height="100%" viewBox="-60 -60 120 120" className="drop-shadow-[0_8px_16px_rgba(253,224,71,0.15)]">
                <SvgRoseBloom size={90} idPrefix="letter-decor" theme="ivory" />
              </svg>
            </motion.div>

            <div className="absolute inset-0 -z-10 translate-x-3.5 translate-y-3.5 rotate-[3deg] rounded-2xl bg-gradient-to-br from-pink-900/20 via-pink-400/10 to-transparent blur-md pointer-events-none" />
            <div className="absolute inset-0 -z-10 translate-x-2.5 translate-y-2.5 rotate-[2deg] rounded-2xl bg-pink-100/70 border border-pink-200/30 shadow-lg" />

            {/* Core Ivory Parchment Stationery Card with deckled-like double border */}
            <motion.div
              className="relative mx-auto rounded-2xl bg-gradient-to-b from-[#fffef8] via-[#faf5e6] to-[#f4ecd0] px-8 py-10 shadow-[0_25px_60px_rgba(40,10,20,0.15)] border border-amber-200/50 sm:px-12 sm:py-12 overflow-hidden group"
              whileHover={{ rotate: 0.5, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              {/* Luxury Gold Foil Inner Frame */}
              <div className="absolute inset-4 border border-amber-500/20 rounded-xl pointer-events-none z-10" />
              <div className="absolute inset-[18px] border-[0.5px] border-amber-500/10 rounded-lg pointer-events-none z-10" />

              {/* Gold Corner Ornaments inside frame */}
              <div className="absolute top-[18px] left-[18px] w-4 h-4 border-t border-l border-amber-500/40 rounded-tl-sm z-10" />
              <div className="absolute top-[18px] right-[18px] w-4 h-4 border-t border-r border-amber-500/40 rounded-tr-sm z-10" />
              <div className="absolute bottom-[18px] left-[18px] w-4 h-4 border-b border-l border-amber-500/40 rounded-bl-sm z-10" />
              <div className="absolute bottom-[18px] right-[18px] w-4 h-4 border-b border-r border-amber-500/40 rounded-br-sm z-10" />

              {/* Wax Seal Detail - 3D ruby-wax seal with molten gold monogram "S" */}
              <div className="absolute top-8 right-8 w-12 h-12 rounded-full bg-gradient-to-tr from-[#881337] to-[#e11d48] shadow-[inset_0_-2px_6px_rgba(0,0,0,0.4),0_4px_10px_rgba(0,0,0,0.25)] flex items-center justify-center border border-rose-500/40 transform rotate-12 select-none pointer-events-none opacity-90 z-20">
                <text
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  fontSize="22"
                  fontWeight="bold"
                  fill="#fcd34d"
                  className="font-bold select-none text-[#fcd34d] drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]"
                >
                  S
                </text>
              </div>

              {/* Horizontal Line Pattern Background (Sophisticated soft champagne pink) */}
              <div 
                className="absolute inset-0 -z-10 rounded-2xl opacity-10 pointer-events-none"
                style={{
                  backgroundImage: "repeating-linear-gradient(to bottom, transparent 0px, transparent 31px, #b91c1c 31px, #b91c1c 32px)",
                  backgroundSize: "100% 32px",
                  backgroundPosition: "0 14px"
                }}
              />

              <h2 className="relative z-10 text-[10px] font-sans tracking-[0.4em] text-amber-800/80 uppercase font-bold drop-shadow-[0_0.5px_0.5px_rgba(255,255,255,0.7)]">
                FROM: {from} &nbsp;·&nbsp; FOR: {to}
              </h2>
              
              <p
                className="relative z-10 mt-8 text-xl leading-[1.75] text-neutral-800/95 tracking-wide select-text selection:bg-pink-100/80"
                style={{ fontFamily: "var(--font-hand)", wordBreak: "break-word" }}
              >
                {message}
              </p>
              
              <p
                className="relative z-10 mt-10 text-right text-2xl font-semibold text-amber-900/85"
                style={{ fontFamily: "var(--font-hand)" }}
              >
                — {from}
              </p>
            </motion.div>
          </div>

          {/* Redesigned Pill Button with animated rose-gold gradient, gold border, and glow */}
          <div className="mt-8 flex justify-center">
            <button
              onClick={downloadLetter}
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full p-[1.5px] shadow-[0_4px_15px_rgba(244,114,182,0.15)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              {/* Outer animated gradient border */}
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-rose-400 to-amber-400 animate-pulse duration-3000 rounded-full" />
              
              {/* Inner button container */}
              <div className="relative flex items-center gap-2 rounded-full bg-slate-900/90 hover:bg-slate-900/80 px-6 py-3 text-xs tracking-[0.15em] font-bold text-pink-100 transition-colors">
                <Download className="h-4 w-4 text-pink-400 group-hover:animate-bounce" />
                <span className="uppercase font-semibold text-[10px]">Save this letter</span>
              </div>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}