/* Our Work page — cinematic sunset ridge backdrop used behind the closing CTA card. */
export function OwMountainSunsetIllus({ className = '' }) {
  return (
    <svg
      viewBox="0 0 800 340"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="owMtnSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#140A06" />
          <stop offset="34%" stopColor="#3B1708" />
          <stop offset="64%" stopColor="#8A3708" />
          <stop offset="86%" stopColor="#E07A10" />
          <stop offset="100%" stopColor="#FFC107" />
        </linearGradient>

        <radialGradient id="owSunCore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF2" stopOpacity="1" />
          <stop offset="38%" stopColor="#FFF3C4" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FFC107" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="owSunHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFB300" stopOpacity="0.62" />
          <stop offset="55%" stopColor="#FF6B00" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#FF6B00" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="owRidgeFar" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7A3A10" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#4A1F08" stopOpacity="0.95" />
        </linearGradient>

        <linearGradient id="owRidgeMid" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3D1A09" />
          <stop offset="100%" stopColor="#261005" />
        </linearGradient>

        <linearGradient id="owRidgeNear" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1A0C05" />
          <stop offset="100%" stopColor="#0C0603" />
        </linearGradient>

        <linearGradient id="owHaze" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0" />
          <stop offset="55%" stopColor="#FF9800" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FF6B00" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="owRay" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFF3C4" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FFF3C4" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect x="0" y="0" width="800" height="340" fill="url(#owMtnSky)" />

      {/* Sun */}
      <circle cx="618" cy="150" r="150" fill="url(#owSunHalo)" />
      <circle cx="618" cy="150" r="62" fill="url(#owSunCore)" />

      {/* Soft light rays fanning from the sun */}
      <g opacity="0.5">
        <polygon points="618,150 800,60 800,110" fill="url(#owRay)" />
        <polygon points="618,150 800,150 800,196" fill="url(#owRay)" />
        <polygon points="618,150 800,238 800,270" fill="url(#owRay)" />
      </g>

      {/* Drifting cloud bands */}
      <g fill="#2A1108" opacity="0.55">
        <ellipse cx="170" cy="86" rx="150" ry="15" />
        <ellipse cx="330" cy="120" rx="120" ry="10" />
        <ellipse cx="700" cy="74" rx="130" ry="12" />
      </g>
      <g fill="#FFC107" opacity="0.28">
        <ellipse cx="250" cy="146" rx="180" ry="9" />
        <ellipse cx="640" cy="118" rx="150" ry="8" />
      </g>

      {/* Far ridge line */}
      <polygon
        points="0,340 0,236 74,196 146,232 214,182 292,224 356,190 432,230 512,178 586,214 664,168 736,206 800,178 800,340"
        fill="url(#owRidgeFar)"
        opacity="0.75"
      />

      {/* Horizon haze */}
      <rect x="0" y="196" width="800" height="74" fill="url(#owHaze)" />

      {/* Mid ridge */}
      <polygon
        points="0,340 0,272 96,244 178,278 262,236 344,272 428,242 516,278 604,240 692,274 800,246 800,340"
        fill="url(#owRidgeMid)"
      />

      {/* Near ridge — carries the figure */}
      <polygon
        points="0,340 0,318 118,300 214,316 318,286 424,312 512,268 566,246 620,272 700,300 800,286 800,340"
        fill="url(#owRidgeNear)"
      />

      {/* Professional figure standing on the ridge, looking toward the sun */}
      <g transform="translate(566, 246)">
        <ellipse cx="0" cy="4" rx="16" ry="3" fill="#000000" opacity="0.45" />
        <circle cx="0" cy="-34" r="7.2" fill="#0B0503" />
        <path
          d="M-9 -24 C-9 -30 -4 -32 0 -32 C4 -32 9 -30 9 -24 L7 -6 L5 0 L5 22 L1 22 L0 4 L-1 22 L-5 22 L-5 0 L-7 -6 Z"
          fill="#0B0503"
        />
        {/* subtle rim light on the sun-facing edge */}
        <path d="M9 -24 L7 -6 L5 0 L5 22" stroke="#FFC107" strokeOpacity="0.75" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M0 -41 A7.2 7.2 0 0 1 6.6 -30" stroke="#FFF3C4" strokeOpacity="0.8" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </g>

      {/* Glowing embers / particles */}
      <g fill="#FFF3C4">
        <circle cx="132" cy="164" r="2.2" opacity="0.85" />
        <circle cx="238" cy="118" r="1.7" opacity="0.7" />
        <circle cx="386" cy="176" r="2" opacity="0.6" />
        <circle cx="472" cy="112" r="1.5" opacity="0.75" />
        <circle cx="694" cy="212" r="2.3" opacity="0.7" />
        <circle cx="748" cy="146" r="1.6" opacity="0.65" />
        <circle cx="58" cy="206" r="1.8" opacity="0.55" />
        <circle cx="546" cy="88" r="1.4" opacity="0.6" />
      </g>

      {/* Distant birds */}
      <g stroke="#1A0C05" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.8">
        <path d="M330 96 q7 -7 14 0 q7 -7 14 0" />
        <path d="M372 74 q5 -5 10 0 q5 -5 10 0" />
      </g>
    </svg>
  );
}
