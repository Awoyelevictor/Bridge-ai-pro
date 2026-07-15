import React from "react";
import { motion, useAnimation } from "motion/react";

/**
 * AnimatedSparkles (Animate UI)
 * Stars twinkle, scale, and rotate asynchronously with rich spring physics.
 */
export function AnimatedSparkles({ size = 20, className = "" }) {
  return (
    <motion.div
      className={`relative inline-flex items-center justify-center ${className}`}
      whileHover={{ scale: 1.15, rotate: 15 }}
      whileTap={{ scale: 0.95 }}
      animate={{
        rotate: [0, 3, -3, 0],
      }}
      transition={{
        rotate: { repeat: Infinity, duration: 3, ease: "easeInOut" },
        scale: { type: "spring", stiffness: 300, damping: 15 }
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Main large star outline */}
        <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.3-6.3l-.7.7M6.7 17.3l-.7.7m12.6 0l-.7-.7M6.7 6.7l-.7-.7" />
        <motion.path
          d="M10 8.5L12 6l2 2.5L16.5 8l-2 2 2 2.5-2.5-1-2 2-1-2.5-2.5 1 2-2-2-2.5z"
          fill="currentColor"
          fillOpacity="0.25"
          animate={{ scale: [1, 1.15, 0.9, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          style={{ transformOrigin: "center" }}
        />
      </svg>
    </motion.div>
  );
}

/**
 * AnimatedPlus (Animate UI)
 * Rotates on a precise 90-degree axis with a snappy elastic spring curve.
 */
export function AnimatedPlus({ size = 20, className = "" }) {
  return (
    <motion.div
      className={`inline-flex items-center justify-center ${className}`}
      whileHover={{ scale: 1.25, rotate: 90 }}
      whileTap={{ scale: 0.85, rotate: 180 }}
      transition={{ type: "spring", stiffness: 400, damping: 12 }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </svg>
    </motion.div>
  );
}

/**
 * AnimatedClock (Animate UI)
 * Hands rotate dynamically with continuous elegant ambient motion and accelerated hover.
 */
export function AnimatedClock({ size = 20, className = "" }) {
  return (
    <motion.div
      className={`inline-flex items-center justify-center ${className}`}
      whileHover="hover"
      whileTap={{ scale: 0.95 }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        {/* Hour Hand */}
        <motion.line
          x1="12"
          y1="12"
          x2="12"
          y2="8"
          style={{ transformOrigin: "12px 12px" }}
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 12,
            ease: "linear"
          }}
          variants={{
            hover: {
              rotate: 1080,
              transition: { duration: 6, ease: "linear", repeat: Infinity }
            }
          }}
        />
        {/* Minute Hand */}
        <motion.line
          x1="12"
          y1="12"
          x2="15.5"
          y2="12"
          style={{ transformOrigin: "12px 12px" }}
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 3,
            ease: "linear"
          }}
          variants={{
            hover: {
              rotate: 2160,
              transition: { duration: 3, ease: "linear", repeat: Infinity }
            }
          }}
        />
      </svg>
    </motion.div>
  );
}

/**
 * AnimatedLanguages (Animate UI)
 * Orbit axis rotating layout that swaps letters and pivots gracefully.
 */
export function AnimatedLanguages({ size = 20, className = "" }) {
  return (
    <motion.div
      className={`inline-flex items-center justify-center ${className}`}
      whileHover={{ rotate: 360, scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 260, damping: 12 }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m5 8 6 6" />
        <path d="m4 14 6-6 2-3" />
        <path d="M2 5h12" />
        <path d="M7 2h1" />
        <path d="m22 22-5-10-5 10" />
        <path d="M14 18h6" />
      </svg>
    </motion.div>
  );
}

/**
 * AnimatedCopy (Animate UI)
 * Inter-sheet slide animation providing clear state persistence and snappy bounces.
 */
export function AnimatedCopy({ size = 20, className = "" }) {
  return (
    <motion.div
      className={`inline-flex items-center justify-center ${className}`}
      whileHover="hover"
      whileTap={{ scale: 0.88 }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Rear document sheet */}
        <motion.rect
          x="9"
          y="9"
          width="13"
          height="13"
          rx="2"
          ry="2"
          variants={{
            hover: { x: 2, y: 2 }
          }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        />
        {/* Front document sheet */}
        <motion.path
          d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
          variants={{
            hover: { x: -2, y: -2 }
          }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        />
      </svg>
    </motion.div>
  );
}

/**
 * AnimatedTrash (Animate UI)
 * Lid flies and rotates outwards on hover, revealing the empty bucket.
 */
export function AnimatedTrash({ size = 20, className = "" }) {
  return (
    <motion.div
      className={`inline-flex items-center justify-center ${className}`}
      whileHover="hover"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Bin Lid */}
        <motion.path
          d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"
          style={{ transformOrigin: "6px 6px" }}
          variants={{
            hover: { rotate: -18, y: -2 }
          }}
          transition={{ type: "spring", stiffness: 350, damping: 15 }}
        />
        <line x1="10" y1="11" x2="10" y2="17" />
        <line x1="14" y1="11" x2="14" y2="17" />
      </svg>
    </motion.div>
  );
}

/**
 * AnimatedUpload (Animate UI)
 * Floating cloud outline with an upward-jumping arrow group on hover.
 */
export function AnimatedUpload({ size = 22, className = "" }) {
  return (
    <motion.div
      className={`inline-flex items-center justify-center ${className}`}
      whileHover="hover"
      whileTap={{ scale: 0.95 }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Floating Cloud Outline */}
        <motion.path
          d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"
          animate={{ y: [0, -1.5, 0] }}
          transition={{
            repeat: Infinity,
            duration: 2.2,
            ease: "easeInOut"
          }}
          variants={{
            hover: {
              scale: 1.03,
              y: -2.5,
              transition: { type: "spring", stiffness: 300, damping: 10 }
            }
          }}
          style={{ originX: "12px", originY: "12px" }}
        />
        {/* Snappy arrow upward jump */}
        <motion.g
          variants={{
            hover: {
              y: [0, -6, 0, -3, 0],
              transition: {
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }
          }}
        >
          <path d="M12 12v9" />
          <path d="m16 16-4-4-4 4" />
        </motion.g>
      </svg>
    </motion.div>
  );
}

/**
 * AnimatedCamera (Animate UI)
 * Shutter dial lens scaling up upon exact mouse target.
 */
export function AnimatedCamera({ size = 20, className = "" }) {
  return (
    <motion.div
      className={`inline-flex items-center justify-center ${className}`}
      whileHover="hover"
      whileTap={{ scale: 0.88 }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
        {/* Interactive inner lens */}
        <motion.circle
          cx="12"
          cy="13"
          r="3"
          variants={{
            hover: { scale: 1.35, strokeWidth: 2.5 }
          }}
          style={{ transformOrigin: "12px 13px" }}
          transition={{ type: "spring", stiffness: 300, damping: 10 }}
        />
      </svg>
    </motion.div>
  );
}

/**
 * AnimatedArrowLeft (Animate UI)
 * Left back icon that shifts elegantly on hover.
 */
export function AnimatedArrowLeft({ size = 20, className = "" }) {
  return (
    <motion.span
      className={`inline-flex items-center justify-center ${className}`}
      whileHover="hover"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <motion.line
          x1="19"
          y1="12"
          x2="5"
          y2="12"
          variants={{
            hover: { x: -3 }
          }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        />
        <motion.polyline
          points="12 19 5 12 12 5"
          variants={{
            hover: { x: -4 }
          }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        />
      </svg>
    </motion.span>
  );
}

/**
 * AnimatedVolume (Animate UI)
 * Dynamic interactive wavebars that scale up/down depending on TTS status.
 */
export function AnimatedVolume({ size = 20, className = "", isPlaying = false }) {
  return (
    <div className={`inline-flex items-center justify-center gap-1 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      </svg>
      {/* Interactive Sound Wave bars */}
      <div className="flex items-end gap-[2px] h-3 ml-0.5">
        <motion.span
          className="w-[2px] bg-currentColor rounded-sm"
          animate={isPlaying ? { height: [4, 14, 4] } : { height: 4 }}
          transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }}
        />
        <motion.span
          className="w-[2px] bg-currentColor rounded-sm"
          animate={isPlaying ? { height: [3, 11, 3] } : { height: 6 }}
          transition={{ repeat: Infinity, duration: 0.4, ease: "easeInOut", delay: 0.1 }}
        />
        <motion.span
          className="w-[2px] bg-currentColor rounded-sm"
          animate={isPlaying ? { height: [2, 13, 2] } : { height: 3 }}
          transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut", delay: 0.2 }}
        />
      </div>
    </div>
  );
}

/**
 * AnimatedFileText (Animate UI)
 * Paper icon with writing lines that reveal on hover.
 */
export function AnimatedFileText({ size = 20, className = "" }) {
  return (
    <motion.div
      className={`inline-flex items-center justify-center ${className}`}
      whileHover="hover"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
        <motion.line
          x1="16"
          y1="13"
          x2="8"
          y2="13"
          variants={{ hover: { scaleX: 1.15, originX: 0 } }}
          transition={{ duration: 0.25 }}
        />
        <motion.line
          x1="16"
          y1="17"
          x2="8"
          y2="17"
          variants={{ hover: { scaleX: 1.2, originX: 0 } }}
          transition={{ duration: 0.25, delay: 0.05 }}
        />
      </svg>
    </motion.div>
  );
}

/**
 * AnimatedShield (Animate UI)
 * Shield that generates a protective ripple or bounce.
 */
export function AnimatedShield({ size = 20, className = "" }) {
  return (
    <motion.div
      className={`inline-flex items-center justify-center ${className}`}
      whileHover={{ scale: 1.18, rotate: [0, 8, -8, 0] }}
      transition={{ type: "spring", stiffness: 300, damping: 10 }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    </motion.div>
  );
}

/**
 * AnimatedLogin (Animate UI)
 * Door entry slide arrow.
 */
export function AnimatedLogin({ size = 18, className = "" }) {
  return (
    <motion.div
      className={`inline-flex items-center justify-center ${className}`}
      whileHover="hover"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
        <motion.polyline
          points="10 17 15 12 10 7"
          variants={{
            hover: { x: 4 }
          }}
          transition={{ type: "spring", stiffness: 350, damping: 12 }}
        />
        <motion.line
          x1="15"
          y1="12"
          x2="3"
          y2="12"
          variants={{
            hover: { x: 3 }
          }}
          transition={{ type: "spring", stiffness: 350, damping: 12 }}
        />
      </svg>
    </motion.div>
  );
}

/**
 * AnimatedLoader (Animate UI)
 * A premium, ultra-smooth spinning loader loop powered by native motion.
 */
export function AnimatedLoader({ size = 16, className = "" }) {
  return (
    <motion.div
      className={`inline-flex items-center justify-center ${className}`}
      animate={{ rotate: 360 }}
      transition={{
        repeat: Infinity,
        duration: 0.95,
        ease: "linear"
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 12a9 9 0 1 1-6.219-8.56" />
      </svg>
    </motion.div>
  );
}

/**
 * AnimatedUsersRound (Animate UI)
 * Multiple users bob, bounce, and scale asynchronously with spring feedback on hover.
 */
export function AnimatedUsersRound({ size = 20, className = "" }) {
  return (
    <motion.div
      className={`inline-flex items-center justify-center ${className}`}
      whileHover="hover"
      whileTap={{ scale: 0.95 }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Main/Left User Chest/Body */}
        <motion.path
          d="M18 21a8 8 0 0 0-16 0"
          variants={{
            hover: { y: -1.5, transition: { type: "spring", stiffness: 300, damping: 12 } }
          }}
        />
        {/* Main/Left User Head */}
        <motion.circle
          cx="10"
          cy="8"
          r="5"
          variants={{
            hover: { y: -3, transition: { type: "spring", stiffness: 300, damping: 10 } }
          }}
        />
        {/* Secondary/Right User Head and Chest */}
        <motion.path
          d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"
          variants={{
            hover: { y: -2, x: 1, transition: { type: "spring", stiffness: 300, damping: 11, delay: 0.06 } }
          }}
        />
      </svg>
    </motion.div>
  );
}

/**
 * AnimatedSendHorizontal (Animate UI)
 * Dynamic paper airplane that glides forward and charges up on hover.
 */
export function AnimatedSendHorizontal({ size = 20, className = "" }) {
  return (
    <motion.div
      className={`inline-flex items-center justify-center ${className}`}
      whileHover="hover"
      whileTap={{ scale: 0.95 }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <motion.path
          d="m3 3 3 9-3 9 19-9Z"
          variants={{
            hover: {
              x: 3,
              y: -1.5,
              rotate: -5,
              transition: {
                type: "spring",
                stiffness: 300,
                damping: 10
              }
            }
          }}
          style={{ originX: "6px", originY: "12px" }}
        />
        <motion.path
          d="M6 12h16"
          variants={{
            hover: {
              scaleX: 1.15,
              x: 1.5,
              opacity: 0.9,
              transition: {
                type: "spring",
                stiffness: 350,
                damping: 12
              }
            }
          }}
          style={{ originX: "6px", originY: "12px" }}
        />
      </svg>
    </motion.div>
  );
}


