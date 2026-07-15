import React from "react";
import { motion } from "motion/react";

/**
 * SlidingNumber Component
 * A highly polished, physics-backed sliding digital ticker using Framer Motion (motion/react).
 * Fits perfectly in monospace blocks and scales nicely using 'em' typography measurements.
 */
export function SlidingNumber({ value = 0, className = "" }) {
  const stringValue = String(value);
  const chars = stringValue.split("");

  return (
    <span className={`inline-flex items-center overflow-hidden font-mono tracking-tight ${className}`}>
      {chars.map((char, index) => {
        // If it's a digit (0-9), render the sliding vertical cylinder
        if (/[0-9]/.test(char)) {
          const digit = parseInt(char, 10);
          return (
            <DigitColumn key={`${index}-${char}`} digit={digit} />
          );
        }
        // Otherwise, render a static character placeholder (e.g. delimiters, negative sign, plus, percent)
        return (
          <span key={`${index}-${char}`} className="inline-block px-px select-none">
            {char}
          </span>
        );
      })}
    </span>
  );
}

function DigitColumn({ digit }) {
  const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <span className="relative inline-block h-[1.3em] w-[0.62em] overflow-hidden leading-none select-none align-middle">
      <motion.span
        className="absolute left-0 right-0 flex flex-col text-center"
        initial={{ y: `-${digit * 10}%` }}
        animate={{ y: `-${digit * 10}%` }}
        transition={{
          type: "spring",
          damping: 16,
          stiffness: 140,
          mass: 0.8
        }}
        style={{ height: "1000%" }}
      >
        {digits.map((d) => (
          <span
            key={d}
            className="flex items-center justify-center font-bold"
            style={{ height: "1.3em" }}
          >
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}
