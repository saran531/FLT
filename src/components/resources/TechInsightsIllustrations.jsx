/**
 * Custom 3D-styled vector illustrations for the Technology Insights page.
 * Matches the dark amber/golden-orange aesthetic of the design reference.
 */

export function TechInsightsHeroIllustration() {
  return (
    <svg viewBox="0 0 560 400" fill="none" className="flt-ti-hero-svg" aria-hidden="true">
      <defs>
        <radialGradient id="ti-aura" cx="55%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0.45" />
          <stop offset="45%" stopColor="#FF6B00" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ti-ped" x1="120" y1="315" x2="490" y2="365" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B210D" />
          <stop offset="50%" stopColor="#7C4616" />
          <stop offset="100%" stopColor="#261508" />
        </linearGradient>
        <linearGradient id="ti-scr" x1="205" y1="120" x2="420" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2B1B10" />
          <stop offset="100%" stopColor="#140D08" />
        </linearGradient>
        <linearGradient id="ti-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#462814" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#1D1109" stopOpacity="0.94" />
        </linearGradient>
        <linearGradient id="ti-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE082" />
          <stop offset="55%" stopColor="#FF8C00" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>

      {/* Ambient Glow */}
      <circle cx="305" cy="195" r="205" fill="url(#ti-aura)" />

      {/* Orbital Arcs */}
      <ellipse cx="305" cy="200" rx="225" ry="92" transform="rotate(-12 305 200)" stroke="#FFC107" strokeWidth="1.5" strokeOpacity="0.52" />
      <ellipse cx="305" cy="205" rx="205" ry="74" transform="rotate(8 305 205)" stroke="#FF8C00" strokeWidth="1.2" strokeDasharray="5 5" strokeOpacity="0.4" />

      {/* Glowing Circular Pedestal */}
      <ellipse cx="302" cy="336" rx="188" ry="32" fill="url(#ti-ped)" stroke="#FF8C00" strokeWidth="1.6" strokeOpacity="0.7" />
      <ellipse cx="302" cy="330" rx="164" ry="26" fill="none" stroke="#FFC107" strokeWidth="2.2" strokeOpacity="0.85" />
      <ellipse cx="302" cy="328" rx="126" ry="18" fill="#FFB300" opacity="0.16" />

      {/* Central Laptop */}
      <g transform="rotate(-4 310 220)">
        <rect x="208" y="124" width="202" height="134" rx="10" fill="url(#ti-scr)" stroke="#EAE3D8" strokeWidth="3.5" />
        {/* Screen UI: Bars & Donut Chart */}
        <rect x="224" y="142" width="60" height="5" rx="2.5" fill="#FF8C00" opacity="0.8" />
        <rect x="224" y="153" width="38" height="4" rx="2" fill="#FFE082" opacity="0.55" />
        <rect x="224" y="216" width="12" height="24" rx="2.5" fill="#FF6B00" />
        <rect x="242" y="206" width="12" height="34" rx="2.5" fill="#FF7B00" />
        <rect x="260" y="194" width="12" height="46" rx="2.5" fill="#FF9800" />
        <rect x="278" y="182" width="12" height="58" rx="2.5" fill="#FFB300" />
        <rect x="296" y="168" width="12" height="72" rx="2.5" fill="#FFD54F" />
        <path d="M224 205 L264 180 L304 152" stroke="#FFF3C4" strokeWidth="2.5" strokeLinecap="round" />
        {/* Donut Chart */}
        <circle cx="360" cy="184" r="24" stroke="#3D2614" strokeWidth="10" />
        <circle cx="360" cy="184" r="24" stroke="#FFC107" strokeWidth="10" strokeDasharray="106 46" strokeLinecap="round" />
        <rect x="336" y="220" width="48" height="5" rx="2.5" fill="#FF8C00" opacity="0.7" />
        <rect x="336" y="231" width="34" height="5" rx="2.5" fill="#FFD54F" opacity="0.6" />
        {/* Keyboard Base */}
        <path d="M180 258 H418 L434 282 H164 Z" fill="#EFEAE2" />
        <path d="M196 263 H402 L410 272 H188 Z" fill="#2A241E" />
        <rect x="266" y="274" width="66" height="5" rx="2" fill="#C4B9AA" />
      </g>

      {/* Floating Module 1: Cloud Upload (Top-Left) */}
      <g transform="translate(114, 52) rotate(-5)">
        <rect width="96" height="78" rx="14" fill="url(#ti-glass)" stroke="#FF9800" strokeWidth="1.6" />
        <path
          d="M27 54 H68 C74 54 78.5 49.4 78.5 43.8 C78.5 38.6 74.7 34.4 69.7 33.6 C68 26.2 61.5 21 53.7 21 C44.5 21 37 28.5 37 37.7 C37 38.1 37 38.5 37.1 38.8 C32.3 39.7 28.7 43.9 28.7 49 C28.7 51.8 25.5 54 27 54 Z"
          fill="url(#ti-gold)"
        />
        <path d="M51 48 V34 M45 40 L51 34 L57 40" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Floating Module 2: AI Chip (Mid-Left) */}
      <g transform="translate(88, 178) rotate(-4)">
        <rect width="92" height="84" rx="14" fill="url(#ti-glass)" stroke="#FFC107" strokeWidth="1.6" />
        <rect x="28" y="24" width="36" height="36" rx="7" fill="#FF8C00" fillOpacity="0.25" stroke="#FFC107" strokeWidth="2.2" />
        <rect x="37" y="33" width="18" height="18" rx="3" fill="#FFD54F" />
        <g stroke="#FFC107" strokeWidth="2.2" strokeLinecap="round">
          <line x1="36" y1="16" x2="36" y2="23" />
          <line x1="46" y1="16" x2="46" y2="23" />
          <line x1="56" y1="16" x2="56" y2="23" />
          <line x1="36" y1="61" x2="36" y2="68" />
          <line x1="46" y1="61" x2="46" y2="68" />
          <line x1="56" y1="61" x2="56" y2="68" />
          <line x1="20" y1="32" x2="27" y2="32" />
          <line x1="20" y1="42" x2="27" y2="42" />
          <line x1="20" y1="52" x2="27" y2="52" />
          <line x1="65" y1="32" x2="72" y2="32" />
          <line x1="65" y1="42" x2="72" y2="42" />
          <line x1="65" y1="52" x2="72" y2="52" />
        </g>
      </g>

      {/* Floating Module 3: Code Window (Top-Right) */}
      <g transform="translate(362, 26) rotate(4)">
        <rect width="114" height="82" rx="14" fill="url(#ti-glass)" stroke="#FF8C00" strokeWidth="1.6" />
        <path d="M0 14 C0 6.268 6.268 0 14 0 H100 C107.732 0 114 6.268 114 14 V22 H0 V14 Z" fill="#FF8C00" fillOpacity="0.35" />
        <circle cx="14" cy="11" r="2.5" fill="#FFE082" />
        <circle cx="23" cy="11" r="2.5" fill="#FFB300" />
        <circle cx="32" cy="11" r="2.5" fill="#FF6B00" />
        <path
          d="M42 44 L31 53 L42 62 M72 44 L83 53 L72 62 M61 40 L53 66"
          stroke="#FFD54F"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Floating Module 4: Cybersecurity Shield (Mid-Right) */}
      <g transform="translate(458, 128) rotate(5)">
        <path
          d="M42 8 L76 22 V48 C76 70 59 86 42 93 C25 86 8 70 8 48 V22 L42 8 Z"
          fill="url(#ti-gold)"
          stroke="#FFF3C4"
          strokeWidth="2"
        />
        <path d="M32 45 V39 C32 33.5 36.5 29 42 29 C47.5 29 52 33.5 52 39 V45" stroke="#2D1909" strokeWidth="4" strokeLinecap="round" />
        <rect x="27" y="45" width="30" height="24" rx="5" fill="#2D1909" />
        <circle cx="42" cy="56" r="3" fill="#FFD54F" />
      </g>

      {/* Floating Module 5: Settings Gear (Lower-Right) */}
      <g transform="translate(422, 232) rotate(-3)">
        <rect width="78" height="72" rx="14" fill="url(#ti-glass)" stroke="#FFC107" strokeWidth="1.6" />
        <g transform="translate(39, 36)">
          <path
            d="M-4,-20 L4,-20 L6,-14.5 C7.6,-14 9.2,-13.3 10.6,-12.4 L15.2,-15.1 L19.6,-9.8 L15.5,-6 C16.2,-4.4 16.6,-2.7 16.8,-0.9 L22,1 L20.5,7.8 L15,8.2 C14.3,9.8 13.3,11.3 12.1,12.6 L14.2,17.6 L8.4,21 L5,16.5 C3.4,17 1.7,17.2 0,17.2 C-1.7,17.2 -3.4,17 -5,16.5 L-8.4,21 L-14.2,17.6 L-12.1,12.6 C-13.3,11.3 -14.3,9.8 -15,8.2 L-20.5,7.8 L-22,1 L-16.8,-0.9 C-16.6,-2.7 -16.2,-4.4 -15.5,-6 L-19.6,-9.8 L-15.2,-15.1 L-10.6,-12.4 C-9.2,-13.3 -7.6,-14 -6,-14.5 Z"
            fill="url(#ti-gold)"
          />
          <circle cx="0" cy="0" r="6.5" fill="#2A170A" />
        </g>
      </g>

      {/* Sparkles */}
      <circle cx="132" cy="148" r="2.4" fill="#FFD54F" />
      <circle cx="242" cy="90" r="2.2" fill="#FFC107" />
      <circle cx="495" cy="96" r="2.6" fill="#FF8C00" />
      <circle cx="515" cy="240" r="2" fill="#FFD54F" />
    </svg>
  )
}

export function TopicTrendsIllustration() {
  return (
    <svg viewBox="0 0 260 140" fill="none" className="flt-ti-card-svg" aria-hidden="true">
      <ellipse cx="130" cy="108" rx="100" ry="20" fill="#FF8C00" opacity="0.22" />
      {/* Laptop */}
      <g transform="rotate(-5 110 72)">
        <rect x="44" y="22" width="112" height="72" rx="7" fill="#23160D" stroke="#EAE2D6" strokeWidth="2.8" />
        <rect x="56" y="64" width="10" height="20" rx="2" fill="#FF6B00" />
        <rect x="71" y="56" width="10" height="28" rx="2" fill="#FF8C00" />
        <rect x="86" y="48" width="10" height="36" rx="2" fill="#FFB300" />
        <rect x="101" y="38" width="10" height="46" rx="2" fill="#FFD54F" />
        <path d="M56 58 Q88 46 122 29" stroke="#FFF3C4" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M116 28 L125 27 L123 36 Z" fill="#FFD54F" />
        <path d="M28 94 H168 L178 112 H20 Z" fill="#F2ECE2" />
        <path d="M44 98 H152 L158 106 H38 Z" fill="#32261D" />
      </g>
      {/* Floating Rising 3D Bars Right */}
      <rect x="174" y="84" width="16" height="30" rx="3" fill="#FF6B00" />
      <rect x="195" y="70" width="16" height="44" rx="3" fill="#FF8C00" />
      <rect x="216" y="52" width="16" height="62" rx="3" fill="#FFC107" />
    </svg>
  )
}

export function TopicWorkspaceIllustration() {
  return (
    <svg viewBox="0 0 260 140" fill="none" className="flt-ti-card-svg" aria-hidden="true">
      <ellipse cx="130" cy="110" rx="96" ry="18" fill="#FF8C00" opacity="0.22" />
      {/* Glowing Cloud */}
      <path
        d="M90 66 H168 C178.5 66 187 57.5 187 47 C187 37.8 180.5 30.1 171.8 28.3 C168.5 16.5 157.8 8 145 8 C129.6 8 117 20.6 117 36 C117 36.7 117 37.3 117.1 38 C109 39.4 103 46.4 103 54.8 C103 61 97.5 66 90 66 Z"
        fill="#FFB300"
      />
      {/* Left Desktop Monitor */}
      <rect x="40" y="54" width="56" height="40" rx="5" fill="#2A1B10" stroke="#FFD54F" strokeWidth="1.8" />
      <rect x="48" y="64" width="26" height="4" rx="2" fill="#FFE082" />
      <rect x="48" y="73" width="38" height="4" rx="2" fill="#FF8C00" />
      <rect x="63" y="94" width="10" height="10" fill="#B89F80" />
      {/* Right Document Panel */}
      <rect x="168" y="48" width="54" height="44" rx="5" fill="#3B2412" stroke="#FF9800" strokeWidth="1.8" />
      <rect x="176" y="58" width="36" height="4" rx="2" fill="#FFD54F" />
      <rect x="176" y="67" width="30" height="4" rx="2" fill="#FF8C00" />
      <rect x="176" y="76" width="24" height="4" rx="2" fill="#FFE082" opacity="0.7" />
      {/* Center Laptop */}
      <rect x="92" y="66" width="76" height="46" rx="6" fill="#23160D" stroke="#F0EAE0" strokeWidth="2.5" />
      <circle cx="130" cy="84" r="6" fill="#FFC107" />
      <path d="M116 100 C116 93 144 93 144 100" fill="#FF8C00" />
      <circle cx="114" cy="88" r="4.5" fill="#FFE082" />
      <circle cx="146" cy="88" r="4.5" fill="#FFE082" />
      <path d="M80 112 H180 L188 122 H72 Z" fill="#EFEAE2" />
    </svg>
  )
}

export function TopicWebPlatformsIllustration() {
  return (
    <svg viewBox="0 0 260 140" fill="none" className="flt-ti-card-svg" aria-hidden="true">
      <ellipse cx="130" cy="114" rx="92" ry="15" fill="#FF8C00" opacity="0.22" />
      {/* Main Website Browser */}
      <rect x="44" y="24" width="136" height="88" rx="10" fill="#FFFDF8" stroke="#E8C698" strokeWidth="2" />
      <path d="M44 34 C44 28.477 48.477 24 54 24 H170 C175.523 24 180 28.477 180 34 V42 H44 V34 Z" fill="#2B1D13" />
      <circle cx="57" cy="33" r="2.8" fill="#FF6B00" />
      <circle cx="67" cy="33" r="2.8" fill="#FFC107" />
      <circle cx="77" cy="33" r="2.8" fill="#FFE082" />
      {/* Hero Banner Preview */}
      <rect x="54" y="50" width="54" height="46" rx="5" fill="#FFE0A3" />
      <path d="M54 96 L74 74 L92 96 Z" fill="#FF8C00" />
      <path d="M78 96 L96 80 L108 96 Z" fill="#FF6B00" />
      <circle cx="94" cy="62" r="5" fill="#FFC107" />
      {/* Content Lines */}
      <rect x="116" y="54" width="52" height="6" rx="3" fill="#FF6B00" />
      <rect x="116" y="66" width="44" height="4.5" rx="2.25" fill="#D5A66E" />
      <rect x="116" y="76" width="48" height="4.5" rx="2.25" fill="#D5A66E" />
      <rect x="116" y="88" width="32" height="10" rx="5" fill="#FF8C00" />
      {/* Mobile Device Overlapping Right */}
      <rect x="166" y="44" width="48" height="76" rx="9" fill="#24170E" stroke="#FFD54F" strokeWidth="2" />
      <rect x="172" y="54" width="36" height="18" rx="3" fill="#FF8C00" />
      <rect x="172" y="78" width="36" height="4" rx="2" fill="#FFE082" />
      <rect x="172" y="87" width="28" height="4" rx="2" fill="#FFB300" />
      <rect x="172" y="96" width="22" height="4" rx="2" fill="#FF6B00" />
    </svg>
  )
}

export function TopicCloudTechIllustration() {
  return (
    <svg viewBox="0 0 260 140" fill="none" className="flt-ti-card-svg" aria-hidden="true">
      <ellipse cx="130" cy="116" rx="90" ry="18" fill="#FF8C00" opacity="0.25" />
      <ellipse cx="130" cy="116" rx="68" ry="12" fill="none" stroke="#FFC107" strokeWidth="2" />
      {/* Large Glowing Cloud */}
      <path
        d="M84 68 H174 C187.255 68 198 57.255 198 44 C198 32.3 189.6 22.5 178.5 20.4 C174.5 9.6 164.1 2 152 2 C136.5 2 124 14.5 124 30 C124 30.8 124 31.6 124.1 32.4 C114.2 34.1 106.7 42.7 106.7 53 C106.7 61.3 96.5 68 84 68 Z"
        fill="#FFB300"
      />
      <path
        d="M90 68 H168 C179 68 188 59 188 48 C188 38 180.5 30 171 28.5 C167.5 18.5 158 12 147 12 C133 12 122 23 122 37"
        fill="#FFD54F"
        opacity="0.4"
      />
      {/* 3 Connected Server Racks */}
      {[84, 118, 152].map((xPos, idx) => (
        <g key={xPos} transform={`translate(${xPos}, ${idx === 1 ? 68 : 74})`}>
          <rect width="26" height="40" rx="4" fill="#3B2310" stroke="#FFC107" strokeWidth="1.6" />
          <rect x="4" y="6" width="18" height="5" rx="1.5" fill="#FF8C00" />
          <rect x="4" y="15" width="18" height="5" rx="1.5" fill="#FFB300" />
          <rect x="4" y="24" width="18" height="5" rx="1.5" fill="#FFD54F" />
          <circle cx="20" cy="34" r="1.8" fill="#FFF3C4" />
        </g>
      ))}
    </svg>
  )
}

export function TopicSecurityIllustration() {
  return (
    <svg viewBox="0 0 260 140" fill="none" className="flt-ti-card-svg" aria-hidden="true">
      <ellipse cx="130" cy="116" rx="88" ry="16" fill="#FF8C00" opacity="0.25" />
      <ellipse cx="130" cy="116" rx="64" ry="11" fill="none" stroke="#FFC107" strokeWidth="2" />
      {/* Translucent UI Panels Behind */}
      <rect x="44" y="42" width="60" height="48" rx="8" fill="#2E1B0E" stroke="#FF8C00" strokeWidth="1.4" opacity="0.9" />
      <rect x="52" y="54" width="38" height="4" rx="2" fill="#FFE082" />
      <rect x="52" y="64" width="28" height="4" rx="2" fill="#FF8C00" />
      <rect x="156" y="38" width="60" height="48" rx="8" fill="#2E1B0E" stroke="#FFC107" strokeWidth="1.4" opacity="0.9" />
      <rect x="166" y="50" width="38" height="4" rx="2" fill="#FFE082" />
      <rect x="166" y="60" width="28" height="4" rx="2" fill="#FFB300" />
      {/* Center Golden Shield */}
      <path
        d="M130 14 L174 32 V66 C174 92 152 110 130 118 C108 110 86 92 86 66 V32 L130 14 Z"
        fill="#FF9800"
        stroke="#FFE082"
        strokeWidth="3"
      />
      <path
        d="M130 22 L166 37 V65 C166 86 148 101 130 108 C112 101 94 86 94 65 V37 L130 22 Z"
        fill="#FFB300"
        opacity="0.45"
      />
      {/* Padlock */}
      <path d="M117 60 V51 C117 43.8 122.8 38 130 38 C137.2 38 143 43.8 143 51 V60" stroke="#FFF8E1" strokeWidth="5.5" strokeLinecap="round" />
      <rect x="110" y="58" width="40" height="32" rx="7" fill="#FFF3C4" stroke="#FF6B00" strokeWidth="2" />
      <circle cx="130" cy="72" r="4" fill="#D94E00" />
      <rect x="128" y="74" width="4" height="8" rx="2" fill="#D94E00" />
    </svg>
  )
}

export function TopicTransformationIllustration() {
  return (
    <svg viewBox="0 0 260 140" fill="none" className="flt-ti-card-svg" aria-hidden="true">
      <ellipse cx="130" cy="114" rx="92" ry="17" fill="#FF8C00" opacity="0.25" />
      <ellipse cx="130" cy="108" rx="84" ry="18" stroke="#FFC107" strokeWidth="1.5" strokeOpacity="0.65" />
      {/* Isometric Cubes Cluster */}
      {[
        { x: 96, y: 74, c1: '#FFB300', c2: '#FF8C00', c3: '#C75000' },
        { x: 132, y: 74, c1: '#FFD54F', c2: '#FF9800', c3: '#D95E00' },
        { x: 114, y: 50, c1: '#FFE082', c2: '#FFB300', c3: '#E66A00' },
        { x: 150, y: 50, c1: '#FFD54F', c2: '#FF8C00', c3: '#C75000' },
        { x: 132, y: 26, c1: '#FFF3C4', c2: '#FFC107', c3: '#FF6B00' },
      ].map((cube, i) => (
        <g key={i} transform={`translate(${cube.x}, ${cube.y})`}>
          <path d="M0 -14 L16 -5 L0 4 L-16 -5 Z" fill={cube.c1} />
          <path d="M-16 -5 L0 4 V22 L-16 13 Z" fill={cube.c2} />
          <path d="M16 -5 L0 4 V22 L16 13 Z" fill={cube.c3} />
        </g>
      ))}
      {/* Sweeping Golden Upward Arrow */}
      <path d="M68 96 Q135 84 196 34" stroke="#FFF3C4" strokeWidth="7" strokeLinecap="round" />
      <path d="M180 30 L205 27 L197 51 Z" fill="#FFD54F" />
    </svg>
  )
}
