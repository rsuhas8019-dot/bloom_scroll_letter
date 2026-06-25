import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { CinematicBloomTransition } from "@/components/bouquet/CinematicBloomTransition";
import { ParallaxLayer } from "@/components/bouquet/ParallaxLayer";
import { HeroPhoto } from "@/components/bouquet/HeroPhoto";
import { Bouquet } from "@/components/bouquet/Bouquet";
import { LetterScene } from "@/components/bouquet/LetterScene";
import { MusicPlayer } from "@/components/bouquet/MusicPlayer";
import { MyFavoo } from "@/components/bouquet/MyFavoo";
import { MemoryMap } from "@/components/bouquet/MemoryMap";
import { FavTexts } from "@/components/bouquet/FavTexts";
import { IgNotes } from "@/components/bouquet/IgNotes";
import { UnderwaterCanvas } from "@/components/bouquet/UnderwaterCanvas";
import { Butterflies } from "@/components/bouquet/Butterflies";
import { FloatingHearts } from "@/components/bouquet/FloatingHearts";
import { SectionDivider } from "@/components/bouquet/SectionDivider";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A Digital Bouquet — For Sruj" },
      { name: "description", content: "An immersive, deeply layered parallax letter, bouquet, and memories — unlocked just for you." },
      { property: "og:title", content: "A Digital Bouquet — For Sruj" },
      { property: "og:description", content: "An immersive, deeply layered parallax letter, bouquet, and memories — unlocked just for you." },
    ],
  }),
  component: Index,
});
function Index() {
  const [isEnvelopeOpened, setIsEnvelopeOpened] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const { scrollY } = useScroll();

  // Background layers cross-fade based on scroll
  const beigeOpacity = useTransform(scrollY, [400, 950], [1, 0]);
  const scrollLiquidOpacity = useTransform(scrollY, [350, 900, 2500, 3100], [0, 0.9, 0.9, 0]);
  const liquidOpacity = isEnvelopeOpened && !isUnlocked ? 0.45 : scrollLiquidOpacity;
  const seaOpacity = useTransform(scrollY, [2500, 3100], [0, 1]);

  // Lock body scroll while envelope is closed
  useEffect(() => {
    if (!isUnlocked) {
      document.body.style.overflow = "hidden";
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isUnlocked]);


  const [isTaglineTriggered, setIsTaglineTriggered] = useState(false);
  const [displayedLetterText, setDisplayedLetterText] = useState("");

  const letterText = `hey drlg,
ಜನ್ಮದಿನದ ಶುಭಾಶಯಗಳು!!

Hope the web was good enough and you enjoyed it. If not, definitely you'll enjoy later. That's why I sent gaandu on 24th June 2026.

Nin asth chenagie madirolla or efforts akirolla, but yeno ondh churu nam hudgi ge madona antha maddhe for memories and etc. stuff.

Sari kelu, nin thara long paragraphs nann kaiyalli agolla bro, but thanks and sorry.

Enjoy ur day!!

At last I would like to say one thing,

"ನನ್ನ ಕೈಲಾದಷ್ಟು ನಮ್ಮ ಸ್ನೇಹನಾ ಕಾಪಾಡ್ಕೊಳ್ಳೋಕೆ ಪ್ರಯತ್ನ ಪಡ್ತೀನಿ ಕಣೇ"

Love you!!

~ Your just friend`;

  // Typewriter typing effect triggered by scroll
  useEffect(() => {
    if (!isTaglineTriggered) return;

    let interval: ReturnType<typeof setInterval>;

    const typingTimeout = setTimeout(() => {
      let currentIndex = 0;
      setDisplayedLetterText(""); 
      interval = setInterval(() => {
        if (currentIndex < letterText.length) {
          currentIndex++;
          setDisplayedLetterText(letterText.slice(0, currentIndex));
        } else {
          clearInterval(interval);
        }
      }, 20); 
    }, 1500);

    return () => {
      clearTimeout(typingTimeout);
      if (interval) clearInterval(interval);
    };
  }, [isTaglineTriggered, letterText]);

  return (
    <main className="relative min-h-[520vh] w-full overflow-x-hidden select-none">
      {/* Dynamic Font Import and Cursor Blinking Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Noto+Serif+Kannada:wght@300;400;700&family=Science+Gothic:wght@400..900&display=swap');
        
        @keyframes cursorBlink {
          50% { opacity: 0; }
        }
        .animate-cursor-blink {
          animation: cursorBlink 0.8s step-end infinite;
        }
      `}</style>
      
      {/* ----------------- Z-LEVEL 0: THE VOID (BACKGROUNDS) ----------------- */}
      <div className="fixed inset-0 -z-30 h-full w-full pointer-events-none">
        {/* Warm Beige Background */}
        <motion.div
          style={{ opacity: beigeOpacity }}
          className="absolute inset-0 bg-[#F5EEDB]"
        />

        {/* Flower + Aquatic Liquid Painting Wallpaper */}
        <motion.div
          style={{ opacity: liquidOpacity }}
          className="absolute inset-0 bg-gradient-to-tr from-[#fbcfe8]/40 via-[#dbeafe]/30 to-[#fef3c7]/20 overflow-hidden"
        >
          <div className="liquid-container absolute inset-0 w-full h-full">
            <div className="liquid-blob-1 absolute top-[10%] left-[20%] w-[320px] h-[320px] rounded-full bg-[#f472b6] opacity-45 mix-blend-multiply" />
            <div className="liquid-blob-2 absolute top-[30%] right-[15%] w-[420px] h-[420px] rounded-full bg-[#38bdf8] opacity-40 mix-blend-multiply" />
            <div className="liquid-blob-3 absolute bottom-[20%] left-[10%] w-[380px] h-[380px] rounded-full bg-[#34d399] opacity-35 mix-blend-multiply" />
            <div className="liquid-blob-1 absolute bottom-[35%] right-[25%] w-[340px] h-[340px] rounded-full bg-[#fbbf24] opacity-30 mix-blend-multiply" />
            <div className="liquid-blob-2 absolute top-[60%] left-[40%] w-[300px] h-[300px] rounded-full bg-[#a78bfa] opacity-35 mix-blend-multiply" />
          </div>
        </motion.div>

        {/* Deep Sea Gradient */}
        <motion.div
          style={{ opacity: seaOpacity }}
          className="absolute inset-0 bg-gradient-to-b from-[#0f172a] via-[#1e1338] to-[#0c1220]"
        />
      </div>

      {/* ----------------- Z-LEVEL 10: DEEP BACKGROUND ----------------- */}
      {isUnlocked && (
        <>
          {/* Bubbles in deep background */}
          <ParallaxLayer speed={0.15}>
            <div className="absolute inset-x-0 bottom-0 h-[200vh] opacity-35 pointer-events-none">
              {Array.from({ length: 18 }).map((_, i) => (
                <span
                  key={i}
                  className="bubble absolute bottom-0 rounded-full bg-white/20"
                  style={{
                    left: `${(i * 7.4 + 6) % 90}%`,
                    width: `${7 + (i % 4) * 7}px`,
                    height: `${7 + (i % 4) * 7}px`,
                    animationDuration: `${11 + (i % 5) * 4}s`,
                    animationDelay: `${i * 0.7}s`,
                    boxShadow: "inset 0 0 5px rgba(255,255,255,0.4)",
                  }}
                />
              ))}
            </div>
          </ParallaxLayer>
        </>
      )}

      {/* ----------------- Z-LEVEL 20: MID-GROUND FAUNA / FLORA ----------------- */}
      {isUnlocked && (
        <>
          {/* Beautiful 3D-shaded Marine Life Canvas (now elegant bokeh particles) */}
          <UnderwaterCanvas />

          {/* Colourful butterflies fly across the screen twice when unlocked */}
          <Butterflies />
        </>
      )}

      {/* ----------------- Z-LEVEL 30: THE CONTENT TRACK ----------------- */}
      {/* Spacer to hold envelope/lock states */}
      {!isUnlocked && <div className="h-[90vh] w-full pointer-events-none" />}

      {/* Full-Screen Animated Hero Photo at the top */}
      {isUnlocked && <HeroPhoto />}

      {/* Bouquet revealed below the photo */}
      {isUnlocked && (
        <div className="mt-32 relative z-30 mx-auto flex max-w-4xl flex-col items-center px-4 sm:px-6">
          <div className="w-full">
            <Bouquet />
          </div>
        </div>
      )}

      {/* Birthday Greeting */}
      {isUnlocked && (
        <div className="mt-24 sm:mt-32 relative z-30 mx-auto flex flex-col items-center justify-center px-4 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="text-center flex flex-col items-center relative py-16 px-8 sm:px-16 w-full rounded-[2.5rem] border border-white/10 bg-neutral-900/60 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] overflow-hidden group"
          >
            {/* Elegant Subdued Background */}
            <div className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
              <div className="absolute -left-20 -top-20 w-72 h-72 bg-pink-500/20 rounded-full blur-[80px] group-hover:bg-pink-500/30 transition-colors duration-700" />
              <div className="absolute -right-20 -bottom-20 w-72 h-72 bg-purple-500/20 rounded-full blur-[80px] group-hover:bg-purple-500/30 transition-colors duration-700" />
            </div>
            
            <div className="absolute inset-0 w-full h-full pointer-events-none opacity-40 group-hover:opacity-60 transition-opacity duration-500">
              {/* Sparkle Left */}
              <svg className="absolute left-6 top-8 w-6 h-6 text-purple-300/60 fill-current animate-pulse" viewBox="0 0 24 24">
                <path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
              </svg>
              {/* Sparkle Right */}
              <svg className="absolute right-8 bottom-10 w-5 h-5 text-pink-300/60 fill-current animate-pulse" viewBox="0 0 24 24">
                <path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
              </svg>
            </div>

            <h2 className="font-serif italic text-5xl md:text-7xl text-purple-200 tracking-wider mb-2 relative drop-shadow-[0_0_15px_rgba(168,85,247,0.4)]">
              Happy Birthday
            </h2>
            <p className="text-6xl md:text-8xl text-pink-300 -mt-2 drop-shadow-[0_0_15px_rgba(236,72,153,0.4)] relative" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontStyle: "italic" }}>
              Drlg
            </p>
          </motion.div>
        </div>
      )}

      {/* Elegant Letter Section */}
      {isUnlocked && (
        <div className="mt-36 sm:mt-48 relative z-30 w-full">
          <LetterScene />
        </div>
      )}

      {/* Floating Hearts - ambient love particles */}
      {isUnlocked && <FloatingHearts />}

      <div className="relative z-30 mx-auto flex max-w-4xl flex-col items-center px-4 py-8 sm:px-6">
        {/* Dynamic Cards Section */}
        {isUnlocked && (
          <div className="w-full space-y-16 sm:space-y-24 mt-24">
            {/* Music Embed */}
            <MusicPlayer />

            <SectionDivider icon="heart" />

            {/* My Favoo Memory Space */}
            <MyFavoo />

            <SectionDivider icon="sparkle" />

            {/* Vietnam Memory Map */}
            <MemoryMap />
          </div>
        )}
      </div>

      {/* Section Divider before notes */}
      {isUnlocked && (
        <div className="relative z-30 mx-auto flex max-w-4xl flex-col items-center px-4 sm:px-6 mt-16">
          <SectionDivider icon="bond" />
        </div>
      )}

      {/* Favorite Texts - OUTSIDE max-w-4xl so it natively occupies 100% viewport width without offset hacks */}
      {isUnlocked && (
        <div className="w-full mt-16 sm:mt-24 relative z-30">
          <FavTexts />
        </div>
      )}

      {/* IG Notes Section */}
      {isUnlocked && (
        <div className="w-full mt-16 sm:mt-24 relative z-30">
          <SectionDivider icon="star" />
          <IgNotes />
        </div>
      )}

      {/* Tagline - Back inside max-w-4xl */}
      <div className="relative z-30 mx-auto flex max-w-4xl flex-col items-center px-4 pb-8 sm:px-6">
        {isUnlocked && (
          <div className="w-full">
            <motion.div 
              className="flex flex-col items-center justify-center py-32"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "0px 0px -50% 0px" }}
              onViewportEnter={() => setIsTaglineTriggered(true)}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-pink-500/10 blur-3xl rounded-full scale-150 pointer-events-none" />
                <p className="font-serif italic text-2xl md:text-3xl text-pink-200 tracking-wider text-center px-6 relative">
                  To the beautiful memories we've made,
                </p>
                <p className="font-serif italic text-xl md:text-2xl text-pink-200 mt-2 tracking-wide text-center px-6 relative">
                  and the ones yet to come.
                </p>
              </div>
              
              <motion.div
                className="mt-8 text-pink-400/80 text-4xl cursor-default select-none filter drop-shadow-[0_0_8px_rgba(244,114,182,0.5)]"
                animate={isTaglineTriggered 
                  ? { rotate: 180, scale: 0, opacity: 0 } 
                  : { rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }
                }
                transition={isTaglineTriggered
                  ? { duration: 1.5, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 6, repeat: Infinity, ease: "easeInOut" }
                }
              >
                ∞
              </motion.div>

              {/* Typewriter Scroll-Triggered Letter */}
              {isTaglineTriggered && (
                <>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 1.0 }}
                    className="w-full max-w-2xl mx-auto mt-10 p-6 sm:p-8 rounded-2xl border border-pink-500/10 bg-neutral-950/40 backdrop-blur-md shadow-[0_0_50px_rgba(236,72,153,0.05)] text-left"
                  >
                    <p 
                      className="text-pink-100/90 text-sm sm:text-base md:text-lg leading-relaxed whitespace-pre-wrap select-text"
                      spellCheck={false}
                      translate="no"
                      style={{ 
                        fontFamily: "'Bank Gothic', 'Science Gothic', 'Kar Gopalakrishna Adiga', 'Noto Serif Kannada', sans-serif",
                        fontVariationSettings: "'wdth' 100, 'wght' 400"
                      }}
                    >
                      {displayedLetterText}
                      {displayedLetterText.length < letterText.length && (
                        <span className="inline-block w-[6px] h-4 ml-0.5 bg-pink-400 animate-cursor-blink" />
                      )}
                    </p>
                  </motion.div>

                  {/* Final Infinity Symbol that appears after typing completes */}
                  {displayedLetterText.length === letterText.length && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180, opacity: 0 }}
                      animate={{ scale: 1, rotate: 0, opacity: 1 }}
                      transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                      className="mt-12 text-pink-400/80 text-4xl cursor-default select-none filter drop-shadow-[0_0_8px_rgba(244,114,182,0.5)]"
                    >
                      ∞
                    </motion.div>
                  )}
                </>
              )}
            </motion.div>
          </div>
        )}
        
        {/* Final Spacer */}
        <div className="h-[40vh]" />
      </div>

      {/* ----------------- Z-LEVEL 50: HERO OVERLAYS (ENVELOPE & LOCK) ----------------- */}
      <CinematicBloomTransition
        onUnlock={() => {
          setIsEnvelopeOpened(true);
          setIsUnlocked(true);
        }}
        isUnlocked={isUnlocked}
      />
    </main>
  );
}
export default Index;
