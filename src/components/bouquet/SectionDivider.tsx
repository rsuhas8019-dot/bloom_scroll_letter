import { motion } from "motion/react";

interface SectionDividerProps {
  icon?: "heart" | "sparkle" | "bond" | "star";
}

export function SectionDivider({ icon = "heart" }: SectionDividerProps) {
  const renderIcon = () => {
    switch (icon) {
      case "heart":
        return (
          <motion.div
            animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="text-2xl"
          >
            💕
          </motion.div>
        );
      case "sparkle":
        return (
          <motion.div
            animate={{ scale: [1, 1.15, 1], rotate: [0, 180, 360] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className="text-2xl"
          >
            ✨
          </motion.div>
        );
      case "bond":
        return (
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="text-2xl"
          >
            🫶
          </motion.div>
        );
      case "star":
        return (
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="text-2xl"
          >
            ⭐
          </motion.div>
        );
    }
  };

  return (
    <motion.div
      className="w-full flex items-center justify-center gap-6 py-12 select-none"
      initial={{ opacity: 0, scaleX: 0.5 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Left decorative line with gradient */}
      <div className="flex-1 max-w-[200px] h-px relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-pink-400/40 to-pink-400/60" />
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-pink-300/80 to-transparent"
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Animated center icon */}
      <div className="relative">
        {/* Glow effect behind icon */}
        <div className="absolute inset-0 bg-pink-400/20 blur-xl rounded-full scale-[2.5] pointer-events-none" />
        <div className="relative">{renderIcon()}</div>
      </div>

      {/* Right decorative line with gradient */}
      <div className="flex-1 max-w-[200px] h-px relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-pink-400/40 to-pink-400/60" />
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-pink-300/80 to-transparent"
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        />
      </div>
    </motion.div>
  );
}

export default SectionDivider;
