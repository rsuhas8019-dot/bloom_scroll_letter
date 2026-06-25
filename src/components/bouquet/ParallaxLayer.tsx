import { useScroll, useTransform, motion } from "motion/react";
import { ReactNode } from "react";

interface ParallaxLayerProps {
  speed: number; // 1.0 is normal speed, < 1.0 is slower (background), > 1.0 is faster (foreground)
  children: ReactNode;
  className?: string;
  horizontalOffset?: number; // Optional horizontal translation speed multiplier
}

export function ParallaxLayer({ speed, children, className = "", horizontalOffset = 0 }: ParallaxLayerProps) {
  const { scrollY } = useScroll();
  
  // Calculate relative vertical offset
  // e.g., speed = 0.5 moves at half-speed, so translation = scrollY * 0.5
  const y = useTransform(scrollY, (s) => -s * (1 - speed));
  
  // Optional horizontal translation (e.g. for swimming fish)
  const x = useTransform(scrollY, (s) => s * horizontalOffset);

  return (
    <motion.div
      style={{ y, x, pointerEvents: "none" }}
      className={`absolute inset-0 select-none ${className}`}
    >
      {children}
    </motion.div>
  );
}
