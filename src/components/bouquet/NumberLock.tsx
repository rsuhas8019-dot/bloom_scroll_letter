import { useState, useRef, useEffect } from "react";
import { Lock, Unlock, ShieldAlert } from "lucide-react";
import { motion } from "motion/react";

interface NumberLockProps {
  onUnlock: () => void;
}

// Generate random flower petals for background animation
const petals = Array.from({ length: 18 }).map((_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  size: 10 + Math.random() * 16,
  delay: Math.random() * 8,
  duration: 6 + Math.random() * 10,
  rotateStart: Math.random() * 360,
  swayDist: 20 + Math.random() * 40,
}));

export function NumberLock({ onUnlock }: NumberLockProps) {
  const [code, setCode] = useState<string[]>(["", "", "", ""]);
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  // Prank states
  const [prankDisabled, setPrankDisabled] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [hoverCount, setHoverCount] = useState(0);
  const [prankMessage, setPrankMessage] = useState("");
  const [errorCount, setErrorCount] = useState(0);

  // Deactivate prank after 7 minutes
  useEffect(() => {
    const timer = setTimeout(() => {
      setPrankDisabled(true);
      setOffset({ x: 0, y: 0 });
      setPrankMessage("Time limit of 7 minutes reached! Prank deactivated. ❤️");
    }, 420000);
    return () => clearTimeout(timer);
  }, []);

  const prankMap: Record<string, string> = {
    "1": "4",
    "7": "3",
    "2": "8",
    "6": "1",
    "5": "7",
    "3": "9",
    "4": "2",
    "8": "5",
    "9": "6",
    "0": "0",
  };

  const handleInputHover = () => {
    if (prankDisabled) return;
    
    if (hoverCount < 14) {
      // Move randomly across the entire screen
      const newX = (Math.random() - 0.5) * (window.innerWidth * 0.7);
      const newY = (Math.random() - 0.5) * (window.innerHeight * 0.7);
      setOffset({ x: newX, y: newY });
      setHoverCount((prev) => prev + 1);
      setPrankMessage(
        [
          "Whoops, can't catch me! 🏃‍♂️",
          "Too slow! 💨",
          "Hovering is forbidden! 🚫",
          "Stop trying to click! 😂",
        ][Math.floor(Math.random() * 4)]
      );
    } else if (hoverCount === 14) {
      // Snap back to the center on the 12th attempt and stay fixed
      setOffset({ x: 0, y: 0 });
      setHoverCount((prev) => prev + 1);
      setPrankMessage("Okay, fine. You win! 🏳️ You can enter the code now.");
    }
  };

  const handleChange = (val: string, index: number) => {
    if (isNaN(Number(val))) return;
    let char = val.slice(-1);

    if (!prankDisabled && char && prankMap[char]) {
      char = prankMap[char];
      setPrankMessage(
        [
          "Oops, keyboard glitch! 😜",
          "Wait, did you mean to press that? 😂",
          "Are you sure that's correct? 🤔",
          "Auto-corrected for you! 😉",
        ][Math.floor(Math.random() * 4)]
      );
    }

    const nextCode = [...code];
    nextCode[index] = char;
    setCode(nextCode);

    if (char && index < 3) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  useEffect(() => {
    const entered = code.join("");
    if (entered.length === 4) {
      if (entered === "1726") {
        setSuccess(true);
        setError(false);
        setTimeout(() => {
          onUnlock();
        }, 900);
      } else {
        setError(true);
        setErrorCount((prev) => {
          const nextCount = prev + 1;
          if (nextCount >= 15) {
            setPrankDisabled(true);
            setOffset({ x: 0, y: 0 });
            setPrankMessage("Incorrect code!");
          } else {
            setPrankMessage(`Incorrect code! Pranks active! 😂`);
          }
          return nextCount;
        });
        setTimeout(() => {
          setCode(["", "", "", ""]);
          setError(false);
          inputsRef.current[0]?.focus();
        }, 800);
      }
    }
  }, [code, onUnlock]);

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-transparent px-4 overflow-hidden select-none">
      
      {/* ---------------- Live Animating Petals & Bubbles in Empty Space ---------------- */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Soft floating bubbles */}
        {Array.from({ length: 10 }).map((_, i) => (
          <span
            key={`b-${i}`}
            className="bubble absolute bottom-0 rounded-full bg-pink-300/15"
            style={{
              left: `${(i * 12 + 8) % 95}%`,
              width: `${12 + (i % 3) * 8}px`,
              height: `${12 + (i % 3) * 8}px`,
              animationDuration: `${9 + (i % 3) * 5}s`,
              animationDelay: `${i * 1.2}s`,
            }}
          />
        ))}

        {/* Falling Sakura Petals */}
        {petals.map((p) => (
          <motion.div
            key={p.id}
            initial={{ y: -50, x: 0, opacity: 0, rotate: p.rotateStart }}
            animate={{
              y: "110vh",
              x: [0, p.swayDist, -p.swayDist, p.swayDist / 2],
              opacity: [0, 0.8, 0.8, 0],
              rotate: p.rotateStart + 360,
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-0 pointer-events-none fill-pink-300/40 text-pink-300/40"
            style={{ left: p.left }}
          >
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              className="transform origin-center"
            >
              <path d="M12,2 C12,2 15,8 18,11 C21,14 22,17 19,20 C16,23 12,22 12,22 C12,22 8,23 5,20 C2,17 3,14 6,11 C9,8 12,2 12,2 Z" />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* ---------------- Glassmorphic Lock Card ---------------- */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -30, scale: 0.95 }}
        className="w-full max-w-md rounded-3xl border border-white/30 bg-[#F5EEDB]/40 p-8 text-center shadow-2xl backdrop-blur-xl z-10 border-white/20"
        style={{
          boxShadow: "0 20px 60px rgba(92, 61, 49, 0.15)",
        }}
      >
        {/* Animated Icon Container */}
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#5c3d31]/10 text-[#5c3d31] shadow-inner border border-white/20">
          {success ? (
            <Unlock className="h-7 w-7 text-emerald-600 animate-bounce" />
          ) : error ? (
            <ShieldAlert className="h-7 w-7 text-red-500 animate-shake" />
          ) : (
            <Lock className="h-7 w-7 text-[#5c3d31]/80" />
          )}
        </div>

        <h2 className="font-serif text-2xl italic text-[#5c3d31] font-semibold">For Sruj's Eyes Only ❤️</h2>
        
        <p className="mt-4 text-sm leading-relaxed text-[#735345]">
          You've reached a little secret garden of our memories.
        </p>
        
        <p className="mt-4 text-sm italic text-pink-700/80 font-serif leading-relaxed bg-[#fbcfe8]/20 border border-[#fbcfe8]/30 py-3.5 px-5 rounded-2xl">
          Enter the secret code to unlock it. If you forgot the numbers, call customer support (that's me! 😉) for a hint.
        </p>

        {/* 4 Digit Code Input */}
        <motion.div
          animate={{ x: offset.x, y: offset.y }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          onMouseEnter={handleInputHover}
          className="mt-8 flex justify-center gap-3 cursor-pointer"
        >
          {code.map((num, idx) => (
            <input
              key={idx}
              type="text"
              pattern="[0-9]*"
              inputMode="numeric"
              ref={(el) => {
                inputsRef.current[idx] = el;
              }}
              value={num}
              onChange={(e) => handleChange(e.target.value, idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              onFocus={(e) => {
                // If they manage to focus/catch it before 10 times, ignore and jump away
                if (hoverCount < 10) {
                  e.target.blur();
                  handleInputHover();
                } else if (hoverCount < 14) {
                  setOffset({ x: 0, y: 0 });
                  setHoverCount(15);
                  setPrankMessage("Wow, you're fast! 🏃‍♂️ Catching it stops the game! 🏳️");
                }
              }}
              className={`h-14 w-12 rounded-xl border-2 text-center text-2xl font-bold transition-all focus:outline-none focus:ring-2 focus:ring-[#8c6d62]/50 ${
                error
                  ? "border-red-400 bg-red-50 text-red-600 animate-shake"
                  : success
                    ? "border-emerald-400 bg-emerald-50 text-emerald-600"
                    : "border-[#8c6d62]/30 bg-[#fffdf6]/30 focus:border-[#5c3d31] text-[#5c3d31] backdrop-blur-sm shadow-inner"
              }`}
              disabled={success}
            />
          ))}
        </motion.div>

        {/* Prank Feedback Message */}
        {prankMessage && (
          <p className="mt-4 text-xs font-semibold text-rose-500 transition-all duration-300">
            {prankMessage}
          </p>
        )}
      </motion.div>
    </div>
  );
}
