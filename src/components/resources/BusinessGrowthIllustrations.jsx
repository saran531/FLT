/**
 * Custom 3D-styled vector illustrations for the Business Growth page.
 * Matches the dark amber/golden-orange corporate aesthetic of the reference.
 */

export function BusinessGrowthHeroIllustration() {
  return (
    <svg viewBox="0 0 560 390" fill="none" className="flt-bg-hero-svg" aria-hidden="true">
      <defs>
        <radialGradient id="bgh-aura" cx="48%" cy="44%" r="52%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0.44" />
          <stop offset="45%" stopColor="#FF6B00" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bgh-screen" x1="155" y1="68" x2="430" y2="256" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B2310" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#1A1008" stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id="bgh-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4A2B14" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#1E120A" stopOpacity="0.94" />
        </linearGradient>
        <linearGradient id="bgh-bar" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#FF6B00" />
          <stop offset="100%" stopColor="#FFD54F" />
        </linearGradient>
      </defs>

      <circle cx="285" cy="175" r="200" fill="url(#bgh-aura)" />

      {/* Main Large Holographic Analytics Dashboard */}
      <rect x="168" y="64" width="268" height="178" rx="16" fill="url(#bgh-screen)" stroke="#FFB300" strokeWidth="1.8" />
      {/* Subtle Grid Lines */}
      <g stroke="#FF8C00" strokeWidth="0.8" strokeOpacity="0.25">
        <line x1="184" y1="106" x2="420" y2="106" />
        <line x1="184" y1="138" x2="420" y2="138" />
        <line x1="184" y1="170" x2="420" y2="170" />
        <line x1="184" y1="202" x2="420" y2="202" />
      </g>
      {/* Ascending Growth Bars */}
      <rect x="206" y="196" width="18" height="30" rx="3" fill="#FF6B00" />
      <rect x="234" y="180" width="18" height="46" rx="3" fill="#FF7A00" />
      <rect x="262" y="164" width="18" height="62" rx="3" fill="#FF8C00" />
      <rect x="290" y="148" width="18" height="78" rx="3" fill="#FFA000" />
      <rect x="318" y="130" width="18" height="96" rx="3" fill="#FFB300" />
      <rect x="346" y="114" width="18" height="112" rx="3" fill="#FFD54F" />
      {/* Bold Sweeping Growth Arrow */}
      <path d="M188 194 L254 166 L296 146 L362 96" stroke="#FFF3C4" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M344 92 L372 88 L366 115 Z" fill="#FFD54F" />
      {/* Target Badge on Right of Dashboard */}
      <circle cx="398" cy="140" r="24" fill="#3B210E" stroke="#FFC107" strokeWidth="2.4" />
      <circle cx="398" cy="140" r="14" stroke="#FF8C00" strokeWidth="3.5" />
      <circle cx="398" cy="140" r="5" fill="#FFD54F" />

      {/* Floating Glass Badge: Team (Top-Left) */}
      <g transform="translate(88, 72) rotate(-4)">
        <rect width="74" height="58" rx="12" fill="url(#bgh-glass)" stroke="#FFC107" strokeWidth="1.5" />
        <circle cx="37" cy="23" r="6.5" fill="#FFE082" />
        <path d="M23 43 C23 35 51 35 51 43" fill="#FFB300" />
        <circle cx="22" cy="27" r="4.5" fill="#FFB300" />
        <circle cx="52" cy="27" r="4.5" fill="#FFB300" />
      </g>

      {/* Floating Glass Badge: Chess Strategy (Mid-Left) */}
      <g transform="translate(106, 152) rotate(-3)">
        <rect width="70" height="72" rx="12" fill="url(#bgh-glass)" stroke="#FF9800" strokeWidth="1.5" />
        <path d="M35 16 V24 M31 20 H39" stroke="#FFE082" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M27 26 H43 L40 34 H30 Z" fill="#FFD54F" />
        <path d="M30 34 L25 54 H45 L40 34 Z" fill="#FFB300" />
        <rect x="22" y="54" width="26" height="6" rx="2" fill="#FF8C00" />
      </g>

      {/* Floating Glass Badge: Lightbulb (Top-Center-Right) */}
      <g transform="translate(324, 34) rotate(4)">
        <rect width="58" height="56" rx="12" fill="url(#bgh-glass)" stroke="#FFC107" strokeWidth="1.5" />
        <path d="M29 14 C22 14 17 19 17 25 C17 29 20 32 23 35 V39 H35 V35 C38 32 41 29 41 25 C41 19 36 14 29 14 Z" fill="#FFD54F" />
        <rect x="24" y="40" width="10" height="4" rx="1.5" fill="#FF8C00" />
      </g>

      {/* Desk Surface */}
      <path d="M60 302 H500 L520 332 H40 Z" fill="#2A1A0E" stroke="#FF8C00" strokeOpacity="0.4" strokeWidth="1.5" />
      {/* Potted Plant */}
      <rect x="108" y="274" width="34" height="28" rx="4" fill="#3D2615" />
      <path d="M125 274 C112 260, 102 256, 100 246 C112 246, 120 256, 125 274 Z" fill="#6D8C3F" />
      <path d="M125 274 C126 254, 134 244, 146 242 C142 256, 134 264, 125 274 Z" fill="#84A84D" />
      <path d="M125 274 C121 255, 124 242, 126 236 C130 248, 129 262, 125 274 Z" fill="#9BBF5E" />
      {/* Coffee Mug */}
      <rect x="206" y="280" width="24" height="22" rx="4" fill="#8C5328" />
      <path d="M230 285 C237 285, 237 296, 230 296" stroke="#8C5328" strokeWidth="3" />
      {/* Desk Laptop */}
      <path d="M266 252 H346 L354 296 H258 Z" fill="#1A120B" stroke="#FFC107" strokeWidth="1.6" />
      <path d="M254 296 H358 L368 304 H244 Z" fill="#D5CCC0" />

      {/* Businessman Seated Right Analysing Dashboard */}
      <g>
        {/* Chair Back */}
        <path d="M472 224 C490 224, 502 240, 498 272 L486 334 H456 L464 252 Z" fill="#18120E" stroke="#3B281A" strokeWidth="2" />
        {/* Suit Torso & Arm */}
        <path d="M366 322 C372 262, 412 232, 456 236 C486 240, 504 268, 500 322 Z" fill="#1F1915" stroke="#FF8C00" strokeOpacity="0.35" strokeWidth="1.5" />
        {/* Thoughtful Hand on Chin */}
        <path d="M396 276 L418 228" stroke="#2D231C" strokeWidth="14" strokeLinecap="round" />
        {/* Head & Glasses */}
        <circle cx="436" cy="186" r="26" fill="#D69E72" />
        <path d="M412 180 C412 158, 464 156, 462 184 C456 172, 434 170, 420 180 Z" fill="#1E1814" />
        <rect x="412" y="181" width="15" height="9" rx="3" stroke="#18120E" strokeWidth="2" fill="none" />
      </g>
    </svg>
  )
}

export function GrowthEntrepreneurshipIllustration() {
  return (
    <svg viewBox="0 0 240 136" fill="none" className="flt-bg-card-svg" aria-hidden="true">
      <ellipse cx="118" cy="112" rx="88" ry="15" fill="#FF8C00" opacity="0.24" />
      {/* Ascending Growth Bars Right */}
      <rect x="158" y="88" width="14" height="26" rx="2.5" fill="#FF6B00" />
      <rect x="178" y="74" width="14" height="40" rx="2.5" fill="#FF8C00" />
      <rect x="198" y="56" width="14" height="58" rx="2.5" fill="#FFC107" />
      {/* Launch Clouds */}
      <circle cx="54" cy="102" r="16" fill="#FFE0A3" opacity="0.5" />
      <circle cx="76" cy="106" r="14" fill="#FFC107" opacity="0.42" />
      <circle cx="102" cy="105" r="13" fill="#FF9800" opacity="0.38" />
      {/* Flame */}
      <path d="M74 80 L54 106 L86 90 Z" fill="#FF6B00" />
      {/* Golden Rocket */}
      <g transform="rotate(38 112 56)">
        <path d="M112 12 C96 28, 92 50, 96 74 H128 C132 50, 128 28, 112 12 Z" fill="#FFF3E0" stroke="#FF8C00" strokeWidth="2" />
        <path d="M112 12 C104 20, 99 28, 97 35 H127 C125 28, 120 20, 112 12 Z" fill="#FF6B00" />
        <path d="M96 56 L80 74 H96 Z" fill="#FF8C00" />
        <path d="M128 56 L144 74 H128 Z" fill="#FF8C00" />
        <circle cx="112" cy="48" r="9" fill="#FF6B00" />
        <circle cx="112" cy="48" r="5.5" fill="#FFF8E1" />
      </g>
    </svg>
  )
}

export function GrowthStrategyIllustration() {
  return (
    <svg viewBox="0 0 240 136" fill="none" className="flt-bg-card-svg" aria-hidden="true">
      <ellipse cx="116" cy="112" rx="84" ry="16" fill="#FF8C00" opacity="0.25" />
      <ellipse cx="116" cy="110" rx="64" ry="12" fill="none" stroke="#FFC107" strokeWidth="2" />
      {/* Left Growth Bars */}
      <rect x="34" y="84" width="12" height="22" rx="2" fill="#FF6B00" />
      <rect x="50" y="72" width="12" height="34" rx="2" fill="#FF8C00" />
      <rect x="66" y="60" width="12" height="46" rx="2" fill="#FFC107" />
      {/* Strategy Board Right */}
      <g transform="translate(148, 28) rotate(5)">
        <rect width="68" height="60" rx="10" fill="#3B2210" stroke="#FFC107" strokeWidth="1.8" />
        <path d="M14 44 Q32 34 48 16" stroke="#FFE082" strokeWidth="3" strokeLinecap="round" />
        <path d="M40 14 L52 13 L50 24 Z" fill="#FFD54F" />
        <path d="M16 20 L24 28 M24 20 L16 28" stroke="#FF8C00" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="48" cy="42" r="5" stroke="#FFB300" strokeWidth="2.4" />
      </g>
      {/* Center Golden Chess King */}
      <g>
        <path d="M116 14 V26 M110 20 H122" stroke="#FFF3C4" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M100 30 H132 L126 44 H106 Z" fill="#FFD54F" />
        <path d="M106 44 L96 92 H136 L126 44 Z" fill="#FF9800" stroke="#FFE082" strokeWidth="1.5" />
        <rect x="90" y="92" width="52" height="12" rx="5" fill="#FFC107" />
      </g>
    </svg>
  )
}

export function GrowthBrandingIllustration() {
  return (
    <svg viewBox="0 0 180 128" fill="none" className="flt-bg-card-svg" aria-hidden="true">
      <ellipse cx="90" cy="112" rx="68" ry="12" fill="#FF8C00" opacity="0.24" />
      {/* Target Card Back */}
      <g transform="translate(96, 16) rotate(4)">
        <rect width="50" height="52" rx="9" fill="#3B2210" stroke="#FFC107" strokeWidth="1.6" />
        <circle cx="25" cy="26" r="15" fill="#FFF8E1" stroke="#FF6B00" strokeWidth="3.5" />
        <circle cx="25" cy="26" r="6" fill="#FF6B00" />
      </g>
      {/* Megaphone */}
      <g transform="rotate(-18 60 52)">
        <path d="M22 44 H42 L78 24 V74 L42 56 H22 C17 56 17 44 22 44 Z" fill="#FF8C00" stroke="#FFE082" strokeWidth="1.6" />
        <path d="M40 56 L46 76 H36 L30 56 Z" fill="#2A1A0E" />
      </g>
      {/* Video Marketing Laptop */}
      <rect x="52" y="68" width="76" height="44" rx="6" fill="#24160C" stroke="#EFEAE2" strokeWidth="2.2" />
      <path d="M84 82 L100 90 L84 98 Z" fill="#FFC107" />
      <path d="M42 112 H138 L146 120 H34 Z" fill="#EFEAE2" />
    </svg>
  )
}

export function GrowthDigitalBizIllustration() {
  return (
    <svg viewBox="0 0 180 128" fill="none" className="flt-bg-card-svg" aria-hidden="true">
      <ellipse cx="90" cy="112" rx="72" ry="12" fill="#FF8C00" opacity="0.24" />
      {/* Floating Web Panels */}
      <rect x="20" y="20" width="46" height="34" rx="6" fill="#3B2210" stroke="#FF9800" strokeWidth="1.4" />
      <rect x="27" y="29" width="32" height="4" rx="2" fill="#FFE082" />
      <rect x="27" y="38" width="22" height="4" rx="2" fill="#FF8C00" />
      <rect x="108" y="18" width="48" height="36" rx="6" fill="#3B2210" stroke="#FFC107" strokeWidth="1.4" />
      <rect x="116" y="28" width="32" height="4" rx="2" fill="#FFE082" />
      <rect x="116" y="37" width="24" height="4" rx="2" fill="#FFB300" />
      {/* Central Laptop with Digital Globe */}
      <rect x="44" y="44" width="84" height="54" rx="6" fill="#24160C" stroke="#EFEAE2" strokeWidth="2.4" />
      <circle cx="86" cy="71" r="18" fill="#FF8C00" fillOpacity="0.32" stroke="#FFD54F" strokeWidth="1.8" />
      <ellipse cx="86" cy="71" rx="8" ry="18" stroke="#FFE082" strokeWidth="1.2" />
      <line x1="68" y1="71" x2="104" y2="71" stroke="#FFE082" strokeWidth="1.2" />
      <path d="M32 98 H140 L148 108 H24 Z" fill="#EFEAE2" />
      {/* Mobile Device Right */}
      <rect x="132" y="64" width="28" height="46" rx="5" fill="#2B1A0E" stroke="#FFC107" strokeWidth="1.8" />
      <rect x="137" y="72" width="18" height="10" rx="2" fill="#FF8C00" />
      <rect x="137" y="87" width="18" height="3.5" rx="1.75" fill="#FFE082" />
    </svg>
  )
}

export function GrowthProcessIllustration() {
  return (
    <svg viewBox="0 0 180 128" fill="none" className="flt-bg-card-svg" aria-hidden="true">
      <ellipse cx="90" cy="110" rx="68" ry="12" fill="#FF8C00" opacity="0.22" />
      {/* Large Golden Gear */}
      <g transform="translate(86, 54)">
        <path
          d="M-6,-32 L6,-32 L8,-23.5 C10.8,-22.8 13.5,-21.6 15.8,-20 L23.5,-24.6 L30.2,-15.8 L23.8,-9.8 C25,-7.2 25.8,-4.5 26.2,-1.6 L34,1.5 L31.8,12 L23.4,12.8 C22.2,15.5 20.6,18 18.8,20 L22.2,28 L13.2,33.4 L8,26.2 C5.4,27 2.7,27.4 0,27.4 C-2.7,27.4 -5.4,27 -8,26.2 L-13.2,33.4 L-22.2,28 L-18.8,20 C-20.6,18 -22.2,15.5 -23.4,12.8 L-31.8,12 L-34,1.5 L-26.2,-1.6 C-25.8,-4.5 -25,-7.2 -23.8,-9.8 L-30.2,-15.8 L-23.5,-24.6 L-15.8,-20 C-13.5,-21.6 -10.8,-22.8 -8,-23.5 Z"
          fill="#FFB300"
        />
        <circle cx="0" cy="0" r="15" fill="#3B1D08" stroke="#FFE082" strokeWidth="2" />
        <path d="M-6 0 L-1.5 4.5 L7 -4.5" stroke="#FFD54F" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Workflow Connector Arrows & Nodes */}
      <path d="M40 54 H48 M124 54 H136 V78" stroke="#FFC107" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="20" y="42" width="22" height="24" rx="5" fill="#3B2210" stroke="#FF9800" strokeWidth="1.5" />
      <rect x="126" y="76" width="26" height="22" rx="5" fill="#3B2210" stroke="#FFC107" strokeWidth="1.5" />
      <rect x="86" y="92" width="28" height="20" rx="5" fill="#3B2210" stroke="#FF8C00" strokeWidth="1.5" />
      <path d="M126 88 H114" stroke="#FFC107" strokeWidth="2" />
    </svg>
  )
}

export function GrowthCustomerIllustration() {
  return (
    <svg viewBox="0 0 240 132" fill="none" className="flt-bg-card-svg" aria-hidden="true">
      <ellipse cx="120" cy="112" rx="80" ry="14" fill="#FF8C00" opacity="0.24" />
      {/* Speech Bubble Top Left */}
      <path d="M52 24 H94 C98.4 24 102 27.6 102 32 V52 C102 56.4 98.4 60 94 60 H74 L62 70 V60 H52 C47.6 60 44 56.4 44 52 V32 C44 27.6 47.6 24 52 24 Z" fill="#FF9800" stroke="#FFE082" strokeWidth="1.5" />
      <circle cx="62" cy="42" r="2.8" fill="#FFF8E1" />
      <circle cx="73" cy="42" r="2.8" fill="#FFF8E1" />
      <circle cx="84" cy="42" r="2.8" fill="#FFF8E1" />
      {/* Connected Team Icons Foreground */}
      <g fill="#FFB300">
        <circle cx="48" cy="84" r="9" />
        <path d="M32 106 C32 97 64 97 64 106" />
        <circle cx="76" cy="86" r="8" fill="#FF8C00" />
        <path d="M62 106 C62 98 90 98 90 106" fill="#FF8C00" />
      </g>
      <g fill="#FF8C00">
        <circle cx="192" cy="82" r="9" />
        <path d="M176 106 C176 96 208 96 208 106" />
      </g>
      {/* Central Customer Support Representative with Headset */}
      <circle cx="132" cy="64" r="36" fill="#3B2210" stroke="#FFC107" strokeWidth="2.4" />
      <circle cx="132" cy="56" r="12" fill="#FFE082" />
      <path d="M110 88 C110 74 154 74 154 88" fill="#FFB300" />
      <path d="M118 56 C118 44 146 44 146 56" stroke="#FF6B00" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="115" y="54" width="5" height="9" rx="2.5" fill="#FF6B00" />
      <rect x="144" y="54" width="5" height="9" rx="2.5" fill="#FF6B00" />
    </svg>
  )
}

export function GrowthSopIllustration() {
  return (
    <svg viewBox="0 0 240 132" fill="none" className="flt-bg-card-svg" aria-hidden="true">
      <ellipse cx="120" cy="112" rx="84" ry="14" fill="#FF8C00" opacity="0.22" />
      {/* SOP Document */}
      <path d="M48 16 H104 L120 32 V106 C120 109.3 117.3 112 114 112 H48 C44.7 112 42 109.3 42 106 V22 C42 18.7 44.7 16 48 16 Z" fill="#FFFDF8" stroke="#E8C698" strokeWidth="1.8" />
      <path d="M104 16 V32 H120 Z" fill="#F2B872" />
      <rect x="52" y="28" width="44" height="18" rx="4" fill="#FF8C00" />
      <text x="74" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800" fontFamily="Inter, sans-serif">
        SOP
      </text>
      {/* Checklist Rows */}
      <path d="M54 58 L58 62 L65 55 M54 74 L58 78 L65 71 M54 90 L58 94 L65 87" stroke="#FF6B00" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="72" y="57" width="36" height="4.5" rx="2.25" fill="#D5A66E" />
      <rect x="72" y="73" width="32" height="4.5" rx="2.25" fill="#D5A66E" />
      <rect x="72" y="89" width="28" height="4.5" rx="2.25" fill="#D5A66E" />
      {/* Golden Folders */}
      <path d="M106 80 H126 L132 86 H156 V112 H106 Z" fill="#FFB300" stroke="#FFF3C4" strokeWidth="1.4" />
      {/* Workflow Hierarchy Diagram Right */}
      <g stroke="#FFC107" strokeWidth="2">
        <line x1="186" y1="50" x2="186" y2="66" />
        <line x1="158" y1="66" x2="214" y2="66" />
        <line x1="158" y1="66" x2="158" y2="78" />
        <line x1="186" y1="66" x2="186" y2="78" />
        <line x1="214" y1="66" x2="214" y2="78" />
      </g>
      <rect x="174" y="34" width="24" height="16" rx="4" fill="#FF8C00" stroke="#FFE082" strokeWidth="1.5" />
      <rect x="148" y="78" width="20" height="14" rx="3.5" fill="#FFB300" />
      <rect x="176" y="78" width="20" height="14" rx="3.5" fill="#FFB300" />
      <rect x="204" y="78" width="20" height="14" rx="3.5" fill="#FFB300" />
    </svg>
  )
}

export function GrowthJourneyBottomIllustration() {
  return (
    <svg viewBox="0 0 1120 260" fill="none" className="flt-bg-bottom-svg" aria-hidden="true">
      <defs>
        <radialGradient id="bgj-sun" cx="56%" cy="54%" r="50%">
          <stop offset="0%" stopColor="#FFE082" stopOpacity="0.6" />
          <stop offset="44%" stopColor="#FF8C00" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bgj-stairs" x1="480" y1="255" x2="770" y2="115" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF6B00" />
          <stop offset="100%" stopColor="#FFE082" />
        </linearGradient>
      </defs>

      <ellipse cx="620" cy="145" rx="380" ry="130" fill="url(#bgj-sun)" />

      {/* Left City Skyline */}
      <g fill="#FF8C00" opacity="0.34">
        <rect x="54" y="138" width="24" height="72" rx="2" />
        <rect x="86" y="112" width="28" height="98" rx="2" />
        <rect x="122" y="142" width="22" height="68" rx="2" />
        <rect x="152" y="96" width="32" height="114" rx="2" />
        <rect x="192" y="128" width="24" height="82" rx="2" />
        <rect x="224" y="148" width="20" height="62" rx="2" />
      </g>

      {/* Right Mountains */}
      <path d="M680 220 L790 120 L920 220 Z" fill="#3B2312" opacity="0.85" />
      <path d="M810 220 L940 132 L1060 220 Z" fill="#2A190D" opacity="0.9" />

      {/* Glowing Golden Staircase Leading to Target */}
      <g fill="url(#bgj-stairs)" stroke="#FFF3C4" strokeWidth="1" strokeOpacity="0.4">
        <rect x="470" y="232" width="110" height="18" rx="3" />
        <rect x="515" y="212" width="106" height="18" rx="3" />
        <rect x="560" y="192" width="102" height="18" rx="3" />
        <rect x="605" y="172" width="98" height="18" rx="3" />
        <rect x="650" y="152" width="96" height="18" rx="3" />
        <rect x="695" y="132" width="94" height="18" rx="3" />
      </g>

      {/* Target Bullseye at Top of Stairs */}
      <circle cx="775" cy="96" r="32" fill="#FFFFFF" stroke="#FF6B00" strokeWidth="6" />
      <circle cx="775" cy="96" r="20" fill="#FFFFFF" stroke="#FF8C00" strokeWidth="5" />
      <circle cx="775" cy="96" r="8.5" fill="#FF6B00" />
      <line x1="812" y1="60" x2="778" y2="93" stroke="#FFF3C4" strokeWidth="3.5" strokeLinecap="round" />

      {/* Businessman Walking Up Stairs (From Behind) */}
      <g fill="#18120E" stroke="#FFB300" strokeOpacity="0.35" strokeWidth="1">
        <circle cx="534" cy="148" r="10.5" />
        <path d="M518 164 C518 158 550 158 550 164 L547 196 H521 Z" />
        <rect x="523" y="195" width="8" height="24" rx="3" />
        <rect x="537" y="195" width="8" height="22" rx="3" />
        {/* Briefcase */}
        <rect x="505" y="186" width="16" height="13" rx="2.5" fill="#2A1B10" stroke="#FF8C00" />
      </g>

      {/* Side Golden Digital Wave Framing */}
      <path d="M0 205 Q160 155 340 225 T680 235" stroke="#FF8C00" strokeWidth="2" opacity="0.55" />
      <path d="M740 225 Q930 160 1120 205" stroke="#FFC107" strokeWidth="2" opacity="0.55" />
    </svg>
  )
}
