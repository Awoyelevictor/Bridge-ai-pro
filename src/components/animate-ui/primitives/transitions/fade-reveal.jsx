import React from "react";
import { motion } from "motion/react";

/**
 * FadeReveal Component (Animate UI)
 * Wrap any visual screen block in a spring-loaded entry transition.
 * Beautifully curves opacity and vertical translation for natural UI entries.
 */
export function FadeReveal({ children, delay = 0, y = 16, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: y }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -y }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 14,
        mass: 0.8,
        delay: delay
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
