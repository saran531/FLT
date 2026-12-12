/**
 * Ambient luminous orange-gold curved light wave overlay used between
 * dark sections on the redesigned Contact page (matching Image 2 aesthetic).
 */
export function ContactWaveOverlay({ variant = 'hero' }) {
  return (
    <svg
      className={`flt-contact-wave-svg flt-contact-wave-svg--${variant}`}
      viewBox="0 0 1440 420"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`cw-g1-${variant}`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF6B00" stopOpacity="0" />
          <stop offset="32%" stopColor="#FF6B00" stopOpacity="0.62" />
          <stop offset="68%" stopColor="#FF8C00" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#FFC107" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`cw-g2-${variant}`} x1="100%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#FF8C00" stopOpacity="0" />
          <stop offset="45%" stopColor="#FF6B00" stopOpacity="0.52" />
          <stop offset="82%" stopColor="#FFC107" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FF6B00" stopOpacity="0" />
        </linearGradient>
        <filter id={`cw-blur-${variant}`} x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      {/* Broad soft luminous glow ribbon */}
      <path
        d="M-60 360 C 260 280, 520 390, 860 240 C 1140 115, 1300 40, 1500 20"
        stroke={`url(#cw-g1-${variant})`}
        strokeWidth="28"
        strokeLinecap="round"
        filter={`url(#cw-blur-${variant})`}
      />
      {/* Crisp glowing core filament */}
      <path
        d="M-60 360 C 260 280, 520 390, 860 240 C 1140 115, 1300 40, 1500 20"
        stroke={`url(#cw-g1-${variant})`}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Counter harmonic wave */}
      <path
        d="M-40 90 C 310 190, 620 80, 980 230 C 1220 330, 1360 360, 1500 320"
        stroke={`url(#cw-g2-${variant})`}
        strokeWidth="12"
        strokeLinecap="round"
        filter={`url(#cw-blur-${variant})`}
      />
      <path
        d="M-40 90 C 310 190, 620 80, 980 230 C 1220 330, 1360 360, 1500 320"
        stroke={`url(#cw-g2-${variant})`}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * Atmospheric warm orange sunset, mountain ridges and standing visionary silhouette
 * for the Closing CTA section right canvas (exact visual reference from Image 2).
 */
export function ContactClosingSunsetIllus() {
  return (
    <svg
      className="flt-contact-closing-sunset-svg"
      viewBox="0 0 960 360"
      fill="none"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="ccs-sun" cx="76%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#FFF7D6" stopOpacity="1" />
          <stop offset="16%" stopColor="#FFC107" stopOpacity="0.92" />
          <stop offset="42%" stopColor="#FF8C00" stopOpacity="0.68" />
          <stop offset="75%" stopColor="#9C3604" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#120905" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ccs-sky" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#100D0B" stopOpacity="1" />
          <stop offset="32%" stopColor="#1A100A" stopOpacity="0.82" />
          <stop offset="68%" stopColor="#6E2808" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#B84B0A" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="ccs-mtn-far" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7C2E09" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#2A1107" stopOpacity="0.98" />
        </linearGradient>
        <linearGradient id="ccs-mtn-mid" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4A1A06" />
          <stop offset="100%" stopColor="#180A04" />
        </linearGradient>
        <linearGradient id="ccs-rock" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#260F06" />
          <stop offset="100%" stopColor="#0E0704" />
        </linearGradient>
        <linearGradient id="ccs-left-fade" x1="0%" y1="0%" x2="60%" y2="0%">
          <stop offset="0%" stopColor="#12100E" stopOpacity="1" />
          <stop offset="52%" stopColor="#12100E" stopOpacity="0.86" />
          <stop offset="100%" stopColor="#12100E" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Base sky + solar burst */}
      <rect width="960" height="360" fill="url(#ccs-sky)" />
      <rect width="960" height="360" fill="url(#ccs-sun)" />

      {/* Soft sun rays */}
      <g opacity="0.22">
        <polygon points="730,172 440,0 520,0" fill="#FFF3C4" />
        <polygon points="730,172 605,0 670,0" fill="#FFC107" />
        <polygon points="730,172 860,0 940,0" fill="#FFC107" />
      </g>

      {/* Solar core disk */}
      <circle cx="732" cy="176" r="46" fill="#FFF9E0" fillOpacity="0.95" />
      <circle cx="732" cy="176" r="82" fill="#FFC107" fillOpacity="0.32" />

      {/* Distant mountain ridges */}
      <path
        d="M280 360 L410 232 L495 270 L595 190 L690 250 L795 178 L890 228 L960 198 L960 360 Z"
        fill="url(#ccs-mtn-far)"
      />
      {/* Rim highlights on distant peaks */}
      <path
        d="M595 190 L690 250 L795 178 L890 228"
        stroke="#FF9D2E"
        strokeOpacity="0.55"
        strokeWidth="2"
        fill="none"
      />

      {/* Mid mountain range */}
      <path
        d="M220 360 L345 275 L460 315 L575 235 L685 288 L825 225 L960 278 L960 360 Z"
        fill="url(#ccs-mtn-mid)"
      />

      {/* Foreground rocky crag on right */}
      <path
        d="M560 360 L635 305 L690 282 L752 246 L810 248 L868 278 L935 316 L960 330 L960 360 Z"
        fill="url(#ccs-rock)"
      />
      {/* Warm rim light along summit rock edge */}
      <path
        d="M690 282 L752 246 L810 248"
        stroke="#FFC107"
        strokeOpacity="0.7"
        strokeWidth="2"
      />

      {/* Explorer silhouette standing on the summit facing sunrise */}
      <g transform="translate(768, 128)" fill="#160904">
        {/* Head */}
        <circle cx="14" cy="10" r="8.5" fill="#180904" stroke="#FFC107" strokeOpacity="0.45" strokeWidth="1" />
        {/* Backpack */}
        <rect x="0" y="21" width="9" height="28" rx="4" />
        {/* Torso / jacket */}
        <path d="M8 20 C12 18, 22 18, 24 24 L25 56 L7 56 Z" />
        {/* Right arm reaching out / holding walking stick */}
        <path d="M22 24 L31 39 L28 42 L19 28 Z" />
        {/* Walking pole */}
        <line x1="30" y1="32" x2="33" y2="119" stroke="#220D05" strokeWidth="2.4" strokeLinecap="round" />
        {/* Left arm */}
        <path d="M8 23 L2 40 L6 42 L12 28 Z" />
        {/* Legs planted on rock */}
        <path d="M9 55 L15 55 L11 118 L5 118 Z" />
        <path d="M16 55 L23 55 L26 118 L19 118 Z" />
      </g>

      {/* Atmospheric embers */}
      <g fill="#FFE082" opacity="0.75">
        <circle cx="640" cy="110" r="1.5" />
        <circle cx="885" cy="96" r="2" />
        <circle cx="830" cy="145" r="1.4" />
        <circle cx="595" cy="150" r="1.6" />
        <circle cx="710" cy="78" r="1.3" />
      </g>

      {/* Smooth dark fade gradient on left for guaranteed high contrast white typography */}
      <rect width="960" height="360" fill="url(#ccs-left-fade)" />
    </svg>
  )
}

/**
 * Luminous orange-gold upward light beam, screen flash & rising particles
 * connecting the hero 3D laptop display to the floating Faithandlifetech Connect card.
 */
export function ContactHeroEnergyBeam() {
  return (
    <svg
      className="flt-contact-hero-energy-beam"
      viewBox="0 0 540 520"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="chb-cone" x1="56%" y1="90%" x2="48%" y2="8%">
          <stop offset="0%" stopColor="#FFE082" stopOpacity="0.95" />
          <stop offset="22%" stopColor="#FF9800" stopOpacity="0.68" />
          <stop offset="58%" stopColor="#FF6B00" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FF6B00" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="chb-card-halo" cx="50%" cy="40%" r="48%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0.52" />
          <stop offset="52%" stopColor="#FF6B00" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#120B08" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="chb-screen-flash" cx="56%" cy="76%" r="30%">
          <stop offset="0%" stopColor="#FFF3C4" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#FFA000" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#FF6B00" stopOpacity="0" />
        </radialGradient>
        <filter id="chb-blur-lg" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="24" />
        </filter>
        <filter id="chb-blur-md" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      {/* Soft golden ambient aura behind floating contact card */}
      <ellipse cx="262" cy="212" rx="238" ry="188" fill="url(#chb-card-halo)" filter="url(#chb-blur-lg)" />

      {/* Upward volumetric light beam erupting from laptop display */}
      <path
        className="flt-hero-beam-cone"
        d="M175 430 L425 430 L488 70 L52 70 Z"
        fill="url(#chb-cone)"
        filter="url(#chb-blur-lg)"
      />
      <path
        className="flt-hero-beam-core"
        d="M218 424 L388 424 L430 175 L120 175 Z"
        fill="url(#chb-cone)"
        filter="url(#chb-blur-md)"
        opacity="0.72"
      />

      {/* Concentrated flash at laptop display emitter */}
      <ellipse cx="305" cy="398" rx="145" ry="44" fill="url(#chb-screen-flash)" filter="url(#chb-blur-md)" />

      {/* Subtle upward rising golden particles */}
      <g fill="#FFE082">
        <circle className="flt-beam-particle flt-beam-particle--1" cx="195" cy="380" r="2.2" />
        <circle className="flt-beam-particle flt-beam-particle--2" cx="255" cy="360" r="2.8" />
        <circle className="flt-beam-particle flt-beam-particle--3" cx="315" cy="390" r="1.9" />
        <circle className="flt-beam-particle flt-beam-particle--1" cx="372" cy="368" r="2.4" />
        <circle className="flt-beam-particle flt-beam-particle--2" cx="418" cy="340" r="2.0" />
        <circle className="flt-beam-particle flt-beam-particle--3" cx="148" cy="345" r="1.7" />
        <circle className="flt-beam-particle flt-beam-particle--1" cx="285" cy="312" r="2.2" />
        <circle className="flt-beam-particle flt-beam-particle--2" cx="350" cy="295" r="1.8" />
      </g>
    </svg>
  )
}
