import React from "react";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";

/**
 * SpotlightCard Component (Animate UI)
 * Dynamic micro-interaction container that illuminates under the mouse's exact
 * coordinate system using smooth native motion values, creating an premium, tactile feel.
 */
export function SpotlightCard({ children, className = "", glowColor = "rgba(120, 77, 43, 0.12)" }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({ currentTarget, clientX, clientY }) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  const hasOverflowClass = className.split(" ").some(c => c.startsWith("overflow-"));

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`group relative ${hasOverflowClass ? "" : "overflow-hidden"} rounded-3xl border border-[#f2ebdf] bg-white transition-all duration-300 hover:shadow-subtle ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              320px circle at ${mouseX}px ${mouseY}px,
              ${glowColor},
              transparent 85%
            )
          `,
        }}
      />
      <div className="relative z-10 h-full w-full">
        {children}
      </div>
    </div>
  );
}
