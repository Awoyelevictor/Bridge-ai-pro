import React from "react";

// Cute minimalist vector illustration of a person reading a book in matching warm earth tones
export function ReadingIllustration({ className = "" }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background soft circle */}
      <circle cx="100" cy="110" r="70" fill="#fdf0e6" />
      
      {/* Leaves / plants decoration */}
      <path d="M40 160C45 140 60 135 65 150C60 165 45 170 40 160Z" fill="#e3ebd7" />
      <path d="M165 150C160 132 145 130 142 145C145 158 160 160 165 150Z" fill="#e3ebd7" />
      <path d="M30 140C25 125 35 120 42 130C38 140 32 145 30 140Z" fill="#efe1d5" />

      {/* Body & Clothes */}
      <path
        d="M60 180C60 145 140 145 140 180H60Z"
        fill="#784d2b"
      />
      <path
        d="M80 180C80 155 120 155 120 180H80Z"
        fill="#a77651"
      />
      
      {/* Neck */}
      <rect x="94" y="125" width="12" height="15" rx="3" fill="#ecbc95" />

      {/* Head */}
      <circle cx="100" cy="105" r="24" fill="#ecbc95" />
      
      {/* Cheeks */}
      <circle cx="86" cy="110" r="3" fill="#e29b7a" opacity="0.6" />
      <circle cx="114" cy="110" r="3" fill="#e29b7a" opacity="0.6" />

      {/* Hair (Beautiful dark curly bob) */}
      <path
        d="M74 105C72 90 85 76 100 76C115 76 128 90 126 105C128 115 126 125 124 130C120 125 120 115 120 110C120 88 80 88 80 110C80 115 80 125 76 130C74 125 72 115 74 105Z"
        fill="#32221a"
      />
      <circle cx="76" cy="95" r="10" fill="#32221a" />
      <circle cx="124" cy="95" r="10" fill="#32221a" />
      <circle cx="100" cy="80" r="12" fill="#32221a" />

      {/* Face details */}
      <path d="M94 103C95 101 97 101 98 103" stroke="#32221a" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M102 103C103 101 105 101 106 103" stroke="#32221a" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M98 112C99 114 101 114 102 112" stroke="#e29b7a" strokeWidth="1.5" strokeLinecap="round" />

      {/* Hands holding the book */}
      <path d="M85 165C83 158 75 160 76 168C78 172 84 172 85 165Z" fill="#ecbc95" />
      <path d="M115 165C117 158 125 160 124 168C122 172 116 172 115 165Z" fill="#ecbc95" />

      {/* Book (Open book, brown covers, off-white pages) */}
      <path d="M72 170L76 150L100 156L96 176L72 170Z" fill="#efe1d5" />
      <path d="M128 170L124 150L100 156L104 176L128 170Z" fill="#efe1d5" />
      <path d="M76 150C85 152 95 154 100 156C105 154 115 152 124 150L122 148C113 150 105 152 100 154C95 152 87 150 78 148L76 150Z" fill="#faf6f0" />
      
      {/* Little hearts/sparkles of knowledge floating up */}
      <path d="M135 75C135 70 145 70 140 80C140 80 135 77 135 75Z" fill="#e07a5f" />
      <path d="M55 70L57 74L61 75L57 76L55 80L53 76L49 75L53 74L55 70Z" fill="#f4a261" />
    </svg>
  );
}

// Group of people/friends talking/learning, sitting on floor, in warm matching palette
export function GroupIllustration({ className = "" }) {
  return (
    <svg
      viewBox="0 0 320 160"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background blob */}
      <path
        d="M20 130C40 90 280 90 300 130C310 150 10 150 20 130Z"
        fill="#fdf0e6"
        opacity="0.8"
      />

      {/* Left Person (Spotted sweater) */}
      <g id="person-left">
        {/* Body */}
        <path d="M55 145C55 125 90 120 90 145H55Z" fill="#a77651" />
        {/* Collar */}
        <path d="M68 123L72 127L76 123H68Z" fill="#efe1d5" />
        {/* Head */}
        <circle cx="72" cy="110" r="14" fill="#edd0b7" />
        {/* Hair */}
        <path d="M56 112C56 98 72 94 84 102C88 108 86 118 80 122C72 120 62 122 56 112Z" fill="#32221a" />
        {/* Hands & Paper */}
        <path d="M78 138L92 128L98 134L84 144L78 138Z" fill="#ffffff" />
        <circle cx="76" cy="142" r="3" fill="#edd0b7" />
      </g>

      {/* Middle Person (Dark sweater, short hair) */}
      <g id="person-middle">
        {/* Body */}
        <path d="M120 145C120 115 170 115 170 145H120Z" fill="#784d2b" />
        {/* Head */}
        <circle cx="145" cy="100" r="15" fill="#c38d62" />
        {/* Hair */}
        <path d="M128 92C128 85 140 80 155 86C162 90 162 100 158 105M128 98C126 102 130 110 132 112" stroke="#32221a" strokeWidth="7" strokeLinecap="round" />
        {/* Hands */}
        <circle cx="132" cy="142" r="4" fill="#c38d62" />
        <circle cx="158" cy="142" r="4" fill="#c38d62" />
      </g>

      {/* Right Person (Mustard orange sweater, glasses) */}
      <g id="person-right">
        {/* Body */}
        <path d="M200 145C200 120 240 120 240 145H200Z" fill="#e07a5f" />
        {/* Collar */}
        <circle cx="220" cy="122" r="6" fill="#fdf0e6" />
        {/* Head */}
        <circle cx="220" cy="108" r="13" fill="#ecd2b0" />
        {/* Hair */}
        <path d="M205 106C203 94 220 86 232 94C236 100 235 110 231 114C225 112 212 114 205 106Z" fill="#8d5c34" />
        {/* Book */}
        <path d="M194 136L210 126L214 132L198 142L194 136Z" fill="#efe1d5" />
        {/* Hands */}
        <circle cx="206" cy="140" r="3" fill="#ecd2b0" />
      </g>
    </svg>
  );
}
