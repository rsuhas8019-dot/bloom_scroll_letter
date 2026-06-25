import { motion } from "motion/react";
import ourPhotoImg from "@/assets/our_photo.jpg";
import { Reveal } from "./Reveal";

export function HeroPhoto() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-neutral-950 flex flex-col items-center justify-center">
      
      {/* 1. Background Photo with smooth zoom-in and blur-fade intro animation */}
      <motion.img
        src={ourPhotoImg}
        alt="Us"
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
        initial={{ opacity: 0, scale: 1.15, filter: "blur(12px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* 2. Soft Bottom Shadow Overlay */}
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/70 via-black/30 to-transparent pointer-events-none" />

      {/* 3. Elegant Glassmorphic Friendship Quote Overlay */}
      <div className="absolute bottom-12 inset-x-4 mx-auto max-w-xl text-center z-25">
        <Reveal>
          <div className="relative">
            {/* Heartbeat glow pulse behind card */}
            <motion.div
              className="absolute inset-0 -z-10 rounded-2xl"
              style={{ background: "radial-gradient(ellipse, rgba(244,114,182,0.25) 0%, transparent 70%)" }}
              animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <div 
              className="rounded-2xl px-6 py-6 relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(18,24,36,0.7) 0%, rgba(30,19,56,0.6) 50%, rgba(18,24,36,0.7) 100%)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: "0 20px 50px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08), 0 0 30px rgba(244,114,182,0.1)",
              }}
            >
              {/* Shimmer line animation */}
              <motion.div
                className="absolute top-0 left-0 w-32 h-full pointer-events-none"
                style={{ background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 50%, transparent 100%)" }}
                animate={{ x: ["-128px", "600px"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", repeatDelay: 3 }}
              />
              <p className="font-serif text-lg sm:text-xl italic leading-relaxed text-pink-100/90 text-shadow-sm selection:bg-pink-500/30 relative z-10">
                "To my best friend: Though I have many friends, you have always stayed closest to my heart. Through all the ups and downs, thank you for being by my side. Love you, and I hope this bond of ours never breaks✨❤️"
              </p>
              
              <div className="mt-4 flex items-center justify-center gap-3 relative z-10">
                <motion.div 
                  className="h-[1px] w-8"
                  style={{ background: "linear-gradient(90deg, transparent, rgba(244,114,182,0.6))" }}
                  animate={{ width: ["32px", "48px", "32px"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
                <span className="text-[10px] font-sans tracking-[0.4em] uppercase text-pink-300 font-bold">
                  Our Bond
                </span>
                <motion.div 
                  className="h-[1px] w-8"
                  style={{ background: "linear-gradient(90deg, rgba(244,114,182,0.6), transparent)" }}
                  animate={{ width: ["32px", "48px", "32px"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>

    </section>
  );
}
export default HeroPhoto;
