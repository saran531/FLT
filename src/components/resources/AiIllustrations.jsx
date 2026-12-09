/**
 * Custom 3D-styled vector illustrations for the AI & Innovation page.
 * Matches the dark amber/golden-orange futuristic AI aesthetic of the reference.
 */

export function AiHeroBrainIllustration() {
  return (
    <svg viewBox="0 0 560 410" fill="none" className="flt-ai-hero-svg" aria-hidden="true">
      <defs>
        <radialGradient id="ai-h-aura" cx="54%" cy="42%" r="50%">
          <stop offset="0%" stopColor="#FFD54F" stopOpacity="0.48" />
          <stop offset="42%" stopColor="#FF6B00" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ai-brain-grad" cx="46%" cy="38%" r="55%">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="40%" stopColor="#FFC107" />
          <stop offset="80%" stopColor="#FF6B00" />
          <stop offset="100%" stopColor="#8C2D00" />
        </radialGradient>
        <linearGradient id="ai-ped" x1="120" y1="320" x2="480" y2="372" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B210D" />
          <stop offset="50%" stopColor="#8A4B16" />
          <stop offset="100%" stopColor="#261508" />
        </linearGradient>
        <linearGradient id="ai-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#462814" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#1D1109" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="ai-chip-gold" x1="210" y1="265" x2="395" y2="325" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE082" />
          <stop offset="55%" stopColor="#FF8C00" />
          <stop offset="100%" stopColor="#D94E00" />
        </linearGradient>
      </defs>

      <circle cx="305" cy="175" r="205" fill="url(#ai-h-aura)" />

      {/* Orbital Energy Rings */}
      <ellipse cx="305" cy="195" rx="228" ry="86" transform="rotate(-10 305 195)" stroke="#FFC107" strokeWidth="1.4" strokeOpacity="0.5" />
      <ellipse cx="305" cy="202" rx="205" ry="68" transform="rotate(8 305 202)" stroke="#FF8C00" strokeWidth="1.2" strokeDasharray="5 5" strokeOpacity="0.4" />

      {/* Circular Glowing Pedestal */}
      <ellipse cx="305" cy="346" rx="185" ry="34" fill="url(#ai-ped)" stroke="#FF8C00" strokeWidth="1.6" strokeOpacity="0.72" />
      <ellipse cx="305" cy="340" rx="158" ry="26" fill="none" stroke="#FFC107" strokeWidth="2.2" strokeOpacity="0.85" />
      <ellipse cx="305" cy="336" rx="116" ry="17" fill="#FFB300" opacity="0.2" />

      {/* AI Processor Chip Under Brain */}
      <g>
        {/* Circuit Pins */}
        <g stroke="#FFB300" strokeWidth="4" strokeLinecap="round">
          <line x1="226" y1="305" x2="195" y2="314" />
          <line x1="238" y1="316" x2="205" y2="328" />
          <line x1="384" y1="305" x2="415" y2="314" />
          <line x1="372" y1="316" x2="405" y2="328" />
          <line x1="270" y1="324" x2="262" y2="338" />
          <line x1="305" y1="326" x2="305" y2="340" />
          <line x1="340" y1="324" x2="348" y2="338" />
        </g>
        {/* Chip Base */}
        <path d="M225 292 L305 268 L385 292 L305 320 Z" fill="#4A260D" stroke="#FFC107" strokeWidth="2.2" />
        <path d="M225 292 L305 320 V332 L225 304 Z" fill="#8C420D" />
        <path d="M385 292 L305 320 V332 L385 304 Z" fill="#5E2B07" />
        <path d="M244 292 L305 273 L366 292 L305 312 Z" fill="url(#ai-chip-gold)" />
        <text x="305" y="299" textAnchor="middle" fill="#2A1204" fontSize="22" fontWeight="900" fontFamily="Inter, sans-serif">
          AI
        </text>
      </g>

      {/* Vertical Golden Energy Beams Connecting Chip & Brain */}
      <g stroke="#FFD54F" strokeWidth="2" opacity="0.72">
        <line x1="275" y1="205" x2="275" y2="275" />
        <line x1="295" y1="210" x2="295" y2="270" />
        <line x1="315" y1="210" x2="315" y2="270" />
        <line x1="335" y1="205" x2="335" y2="275" />
      </g>

      {/* Glowing 3D Human Brain */}
      <g>
        <ellipse cx="305" cy="126" rx="108" ry="82" fill="#FF8C00" opacity="0.22" />
        {/* Brain Silhouette */}
        <path
          d="M305 52 C270 50 240 66 226 92 C210 100 202 122 212 142 C212 162 228 178 248 182 C264 192 284 194 302 188 C312 194 328 194 342 186 C362 198 378 214 386 226 C394 222 396 206 390 192 C406 180 416 158 412 134 C416 106 396 76 368 64 C350 54 328 52 305 52 Z"
          fill="url(#ai-brain-grad)"
          stroke="#FFE082"
          strokeWidth="2.4"
        />
        {/* Neural Folds & Synapses */}
        <g stroke="#FFF8E1" strokeWidth="2" strokeLinecap="round" opacity="0.78">
          <path d="M242 104 C258 90, 280 94, 290 112" />
          <path d="M234 134 C252 124, 272 130, 282 146" />
          <path d="M268 78 C286 72, 305 84, 305 104" />
          <path d="M318 82 C338 76, 360 88, 368 108" />
          <path d="M314 118 C334 112, 358 122, 370 140" />
          <path d="M294 146 C318 144, 344 156, 354 172" />
        </g>
        {/* Glowing Neural Nodes */}
        <circle cx="290" cy="112" r="4" fill="#FFFFFF" />
        <circle cx="326" cy="118" r="4.5" fill="#FFFFFF" />
        <circle cx="268" cy="134" r="3.5" fill="#FFF3C4" />
        <circle cx="354" cy="140" r="3.5" fill="#FFF3C4" />
      </g>

      {/* Floating Glass Module 1: Analytics Dashboard (Top-Left) */}
      <g transform="translate(114, 52) rotate(-6)">
        <rect width="92" height="78" rx="14" fill="url(#ai-glass)" stroke="#FF9800" strokeWidth="1.6" />
        <rect x="16" y="42" width="10" height="20" rx="2" fill="#FF6B00" />
        <rect x="31" y="34" width="10" height="28" rx="2" fill="#FF8C00" />
        <rect x="46" y="26" width="10" height="36" rx="2" fill="#FFB300" />
        <rect x="61" y="18" width="10" height="44" rx="2" fill="#FFD54F" />
      </g>

      {/* Floating Glass Module 2: Mini Chip (Mid-Left) */}
      <g transform="translate(86, 178) rotate(-5)">
        <rect width="84" height="72" rx="14" fill="url(#ai-glass)" stroke="#FFC107" strokeWidth="1.6" />
        <rect x="25" y="19" width="34" height="34" rx="6" fill="#FF8C00" fillOpacity="0.24" stroke="#FFC107" strokeWidth="2" />
        <rect x="34" y="28" width="16" height="16" rx="3" fill="#FFD54F" />
        <g stroke="#FFC107" strokeWidth="2" strokeLinecap="round">
          <line x1="34" y1="12" x2="34" y2="18" />
          <line x1="42" y1="12" x2="42" y2="18" />
          <line x1="50" y1="12" x2="50" y2="18" />
          <line x1="34" y1="54" x2="34" y2="60" />
          <line x1="42" y1="54" x2="42" y2="60" />
          <line x1="50" y1="54" x2="50" y2="60" />
        </g>
      </g>

      {/* Floating Glass Module 3: Coding Window (Top-Right) */}
      <g transform="translate(422, 46) rotate(6)">
        <rect width="98" height="76" rx="14" fill="url(#ai-glass)" stroke="#FF9800" strokeWidth="1.6" />
        <path d="M0 14 C0 6.3 6.3 0 14 0 H84 C91.7 0 98 6.3 98 14 V20 H0 V14 Z" fill="#FF8C00" fillOpacity="0.32" />
        <path d="M35 38 L25 47 L35 56 M63 38 L73 47 L63 56 M53 34 L45 60" stroke="#FFD54F" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Floating Glass Module 4: Video Play (Mid-Right) */}
      <g transform="translate(454, 146) rotate(4)">
        <rect width="80" height="66" rx="14" fill="url(#ai-glass)" stroke="#FFC107" strokeWidth="1.6" />
        <rect x="16" y="16" width="48" height="34" rx="8" stroke="#FFE082" strokeWidth="2" />
        <path d="M36 26 L48 33 L36 40 Z" fill="#FFC107" />
      </g>

      {/* Floating Glass Module 5: Settings Gear (Lower-Right) */}
      <g transform="translate(414, 228) rotate(-4)">
        <rect width="78" height="70" rx="14" fill="url(#ai-glass)" stroke="#FF8C00" strokeWidth="1.6" />
        <g transform="translate(39, 35)">
          <path
            d="M-4,-19 L4,-19 L6,-13.8 C7.5,-13.3 9,-12.6 10.4,-11.7 L14.8,-14.3 L19,-9.2 L15,-5.6 C15.7,-4.1 16,-2.5 16.2,-0.8 L21,1 L19.6,7.5 L14.5,7.9 C13.8,9.4 12.8,10.8 11.6,12 L13.7,16.8 L8,20 L4.8,15.8 C3.2,16.3 1.6,16.5 0,16.5 C-1.6,16.5 -3.2,16.3 -4.8,15.8 L-8,20 L-13.7,16.8 L-11.6,12 C-12.8,10.8 -13.8,9.4 -14.5,7.9 L-19.6,7.5 L-21,1 L-16.2,-0.8 C-16,-2.5 -15.7,-4.1 -15,-5.6 L-19,-9.2 L-14.8,-14.3 L-10.4,-11.7 C-9,-12.6 -7.5,-13.3 -6,-13.8 Z"
            fill="#FFB300"
          />
          <circle cx="0" cy="0" r="6" fill="#2A170A" />
        </g>
      </g>

      {/* Sparkles */}
      <circle cx="195" cy="128" r="2.4" fill="#FFD54F" />
      <circle cx="420" cy="128" r="2.4" fill="#FFC107" />
      <circle cx="164" cy="285" r="2.2" fill="#FF8C00" />
      <circle cx="485" cy="245" r="2" fill="#FFD54F" />
    </svg>
  )
}

export function AiToolsIllustration() {
  return (
    <svg viewBox="0 0 240 136" fill="none" className="flt-ai-card-svg" aria-hidden="true">
      <ellipse cx="110" cy="112" rx="88" ry="16" fill="#FF8C00" opacity="0.22" />
      {/* Laptop */}
      <g transform="rotate(-5 95 72)">
        <rect x="34" y="22" width="114" height="72" rx="8" fill="#25160C" stroke="#EFEAE2" strokeWidth="2.8" />
        <rect x="68" y="38" width="44" height="38" rx="7" fill="#FF8C00" fillOpacity="0.26" stroke="#FFC107" strokeWidth="2" />
        <text x="90" y="64" textAnchor="middle" fill="#FFE082" fontSize="22" fontWeight="800" fontFamily="Inter, sans-serif">
          AI
        </text>
        <path d="M18 94 H164 L174 110 H10 Z" fill="#EFEAE2" />
      </g>
      {/* Floating App Cards Right */}
      <g transform="translate(154, 14) rotate(4)">
        <rect width="46" height="38" rx="8" fill="#3D2210" stroke="#FFC107" strokeWidth="1.5" />
        <path d="M10 28 L18 18 L26 24 L36 14 L38 28 Z" fill="#FFB300" />
      </g>
      <g transform="translate(166, 56) rotate(4)">
        <rect width="58" height="46" rx="9" fill="#321B0C" stroke="#FF9800" strokeWidth="1.5" />
        <rect x="10" y="26" width="8" height="12" rx="1.5" fill="#FF6B00" />
        <rect x="22" y="20" width="8" height="18" rx="1.5" fill="#FF8C00" />
        <rect x="34" y="14" width="8" height="24" rx="1.5" fill="#FFD54F" />
      </g>
    </svg>
  )
}

export function GenerativeAiIllustration() {
  return (
    <svg viewBox="0 0 240 136" fill="none" className="flt-ai-card-svg" aria-hidden="true">
      <ellipse cx="122" cy="112" rx="76" ry="14" fill="#FF8C00" opacity="0.24" />
      <ellipse cx="122" cy="110" rx="56" ry="11" fill="none" stroke="#FFC107" strokeWidth="2" />
      {/* Glowing Image Canvas */}
      <g transform="translate(64, 16) rotate(-5)">
        <rect width="84" height="58" rx="9" fill="#2E1A0E" stroke="#FFE082" strokeWidth="2" />
        <rect x="6" y="6" width="72" height="46" rx="5" fill="#FF8C00" fillOpacity="0.3" />
        <path d="M10 50 L30 28 L46 42 L58 32 L74 50 Z" fill="#FFB300" />
        <circle cx="58" cy="20" r="6" fill="#FFF3C4" />
      </g>
      {/* Left Video & Right Content Cards */}
      <g transform="translate(26, 62) rotate(-6)">
        <rect width="48" height="36" rx="7" fill="#3B2210" stroke="#FF9800" strokeWidth="1.4" />
        <path d="M19 12 L31 18 L19 24 Z" fill="#FFC107" />
      </g>
      <g transform="translate(158, 58) rotate(5)">
        <rect width="54" height="42" rx="8" fill="#3B2210" stroke="#FFC107" strokeWidth="1.4" />
        <rect x="10" y="12" width="34" height="4" rx="2" fill="#FFE082" />
        <rect x="10" y="21" width="26" height="4" rx="2" fill="#FF8C00" />
        <rect x="10" y="30" width="20" height="4" rx="2" fill="#FFB300" />
      </g>
      {/* Glowing Golden Stylus / Creative Pen */}
      <g transform="rotate(24 134 64)">
        <rect x="128" y="18" width="12" height="62" rx="5" fill="#FFC107" />
        <path d="M128 76 L134 94 L140 76 Z" fill="#FFF8E1" />
      </g>
    </svg>
  )
}

export function AiStartupsIllustration() {
  return (
    <svg viewBox="0 0 180 128" fill="none" className="flt-ai-card-svg" aria-hidden="true">
      <ellipse cx="90" cy="112" rx="68" ry="12" fill="#FF8C00" opacity="0.25" />
      {/* Growth Bars Right */}
      <rect x="112" y="88" width="12" height="22" rx="2.5" fill="#FF6B00" />
      <rect x="128" y="76" width="12" height="34" rx="2.5" fill="#FF8C00" />
      <rect x="144" y="62" width="12" height="48" rx="2.5" fill="#FFC107" />
      {/* Launch Smoke & Flame */}
      <circle cx="52" cy="102" r="14" fill="#FFE0A3" opacity="0.45" />
      <circle cx="72" cy="105" r="12" fill="#FFC107" opacity="0.4" />
      <path d="M58 84 L44 104 L68 94 Z" fill="#FF6B00" />
      {/* Rocket */}
      <g transform="rotate(34 86 58)">
        <path d="M86 16 C72 30 68 50 72 72 H100 C104 50 100 30 86 16 Z" fill="#FFF3E0" stroke="#FF8C00" strokeWidth="2" />
        <path d="M86 16 C79 23 75 30 73 36 H99 C97 30 93 23 86 16 Z" fill="#FF6B00" />
        <path d="M72 56 L58 72 L72 72 Z" fill="#FF8C00" />
        <path d="M100 56 L114 72 L100 72 Z" fill="#FF8C00" />
        <circle cx="86" cy="48" r="8" fill="#FF6B00" />
        <circle cx="86" cy="48" r="5" fill="#FFF8E1" />
      </g>
    </svg>
  )
}

export function AiProductivityIllustration() {
  return (
    <svg viewBox="0 0 180 128" fill="none" className="flt-ai-card-svg" aria-hidden="true">
      <ellipse cx="90" cy="110" rx="70" ry="12" fill="#FF8C00" opacity="0.22" />
      {/* Laptop */}
      <rect x="22" y="34" width="90" height="58" rx="6" fill="#23160D" stroke="#EFEAE2" strokeWidth="2.4" />
      <rect x="32" y="45" width="44" height="4" rx="2" fill="#FFC107" />
      <rect x="32" y="55" width="38" height="4" rx="2" fill="#FF8C00" />
      <rect x="32" y="65" width="30" height="4" rx="2" fill="#FFE082" opacity="0.7" />
      <path d="M10 92 H124 L132 104 H4 Z" fill="#EFEAE2" />
      {/* Floating Checklist Card */}
      <rect x="92" y="16" width="46" height="54" rx="7" fill="#FF9800" stroke="#FFE082" strokeWidth="1.6" />
      <path d="M102 30 L106 34 L112 27 M102 42 L106 46 L112 39 M102 54 L106 58 L112 51" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="116" y="29" width="15" height="3.5" rx="1.75" fill="#FFF3C4" />
      <rect x="116" y="41" width="15" height="3.5" rx="1.75" fill="#FFF3C4" />
      <rect x="116" y="53" width="15" height="3.5" rx="1.75" fill="#FFF3C4" />
      {/* Clock Badge */}
      <circle cx="136" cy="84" r="20" fill="#FFC107" stroke="#FFF3C4" strokeWidth="2.2" />
      <circle cx="136" cy="84" r="14" fill="#3B1D08" />
      <path d="M136 75 V84 L143 88" stroke="#FFD54F" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  )
}

export function AiAutomationIllustration() {
  return (
    <svg viewBox="0 0 180 128" fill="none" className="flt-ai-card-svg" aria-hidden="true">
      <ellipse cx="92" cy="112" rx="70" ry="11" fill="#FF8C00" opacity="0.22" />
      {/* Conveyor Belt */}
      <rect x="46" y="92" width="114" height="16" rx="8" fill="#3B2310" stroke="#FFC107" strokeWidth="1.8" />
      <circle cx="60" cy="100" r="4" fill="#FFB300" />
      <circle cx="88" cy="100" r="4" fill="#FFB300" />
      <circle cx="116" cy="100" r="4" fill="#FFB300" />
      <circle cx="144" cy="100" r="4" fill="#FFB300" />
      {/* Golden Cubes on Belt */}
      <rect x="74" y="72" width="22" height="20" rx="3" fill="#FFB300" stroke="#FFF3C4" strokeWidth="1.2" />
      <rect x="108" y="72" width="22" height="20" rx="3" fill="#FF8C00" stroke="#FFE082" strokeWidth="1.2" />
      {/* Robotic Arm */}
      <rect x="26" y="96" width="28" height="12" rx="4" fill="#FF8C00" />
      <path d="M40 96 L34 52 L72 28 L98 44" stroke="#FFC107" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="34" cy="52" r="7" fill="#3B2310" stroke="#FFE082" strokeWidth="2.5" />
      <circle cx="72" cy="28" r="7" fill="#3B2310" stroke="#FFE082" strokeWidth="2.5" />
      {/* Held Gear */}
      <g transform="translate(106, 48)">
        <circle cx="0" cy="0" r="14" fill="#FF6B00" stroke="#FFE082" strokeWidth="2.5" strokeDasharray="5 3" />
        <circle cx="0" cy="0" r="5.5" fill="#2A170A" />
      </g>
    </svg>
  )
}

export function ResponsibleAiIllustration() {
  return (
    <svg viewBox="0 0 220 132" fill="none" className="flt-ai-card-svg" aria-hidden="true">
      <ellipse cx="110" cy="112" rx="76" ry="14" fill="#FF8C00" opacity="0.24" />
      <ellipse cx="110" cy="108" rx="64" ry="13" stroke="#FFC107" strokeWidth="1.5" strokeOpacity="0.65" />
      {/* Large Golden AI Shield */}
      <path
        d="M110 14 L156 32 V66 C156 92 134 110 110 118 C86 110 64 92 64 66 V32 L110 14 Z"
        fill="#FF8C00"
        stroke="#FFE082"
        strokeWidth="3"
      />
      <path
        d="M110 22 L148 37 V65 C148 86 130 101 110 108 C90 101 72 86 72 65 V37 L110 22 Z"
        fill="#FFB300"
        opacity="0.38"
      />
      <text x="110" y="75" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900" fontFamily="Inter, sans-serif">
        AI
      </text>
      {/* Team / Responsible User Badge */}
      <g transform="translate(148, 56)">
        <rect width="46" height="44" rx="10" fill="#3B2210" stroke="#FFC107" strokeWidth="1.8" />
        <circle cx="23" cy="16" r="5" fill="#FFE082" />
        <path d="M13 33 C13 27 33 27 33 33" fill="#FFB300" />
        <circle cx="13" cy="20" r="3.5" fill="#FFB300" />
        <circle cx="33" cy="20" r="3.5" fill="#FFB300" />
      </g>
    </svg>
  )
}

export function AiNewsIllustration() {
  return (
    <svg viewBox="0 0 220 132" fill="none" className="flt-ai-card-svg" aria-hidden="true">
      <ellipse cx="110" cy="112" rx="74" ry="14" fill="#FF8C00" opacity="0.25" />
      {/* Glowing Digital Globe */}
      <circle cx="110" cy="60" r="44" fill="#FF8C00" fillOpacity="0.48" stroke="#FFE082" strokeWidth="2" />
      <ellipse cx="110" cy="60" rx="20" ry="44" stroke="#FFD54F" strokeWidth="1.3" opacity="0.7" />
      <ellipse cx="110" cy="60" rx="44" ry="16" stroke="#FFD54F" strokeWidth="1.3" opacity="0.7" />
      <circle cx="96" cy="48" r="10" fill="#FFE082" opacity="0.45" />
      <circle cx="125" cy="66" r="12" fill="#FFC107" opacity="0.4" />
      {/* Floating Media Panel Left */}
      <g transform="translate(26, 62) rotate(-6)">
        <rect width="44" height="34" rx="7" fill="#3B2210" stroke="#FF9800" strokeWidth="1.5" />
        <path d="M18 11 L29 17 L18 23 Z" fill="#FFC107" />
      </g>
      {/* Floating News Panel Right */}
      <g transform="translate(138, 46) rotate(4)">
        <rect width="58" height="46" rx="8" fill="#3B2210" stroke="#FFC107" strokeWidth="1.6" />
        <rect x="9" y="10" width="20" height="14" rx="2" fill="#FF8C00" />
        <rect x="33" y="11" width="16" height="4" rx="2" fill="#FFE082" />
        <rect x="33" y="19" width="14" height="4" rx="2" fill="#FFB300" />
        <rect x="9" y="30" width="40" height="4" rx="2" fill="#FFE082" opacity="0.7" />
      </g>
    </svg>
  )
}

export function AiBottomVisionIllustration() {
  return (
    <svg viewBox="0 0 1120 260" fill="none" className="flt-ai-bottom-svg" aria-hidden="true">
      <defs>
        <radialGradient id="aib-dome" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0.45" />
          <stop offset="48%" stopColor="#FF6B00" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="aib-brain" cx="46%" cy="38%" r="55%">
          <stop offset="0%" stopColor="#FFF8E1" />
          <stop offset="42%" stopColor="#FFC107" />
          <stop offset="82%" stopColor="#FF6B00" />
          <stop offset="100%" stopColor="#7A2800" />
        </radialGradient>
        <linearGradient id="aib-floor" x1="560" y1="160" x2="560" y2="260" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF8C00" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Atmospheric Center Dome Glow */}
      <ellipse cx="560" cy="145" rx="340" ry="130" fill="url(#aib-dome)" />
      <path d="M350 220 C350 85, 770 85, 770 220" stroke="#FFB300" strokeWidth="1.5" strokeOpacity="0.42" />

      {/* Futuristic Digital City Silhouettes Left & Right */}
      <g fill="#FF8C00" opacity="0.28">
        <rect x="30" y="130" width="22" height="80" rx="2" />
        <rect x="60" y="108" width="26" height="102" rx="2" />
        <rect x="94" y="142" width="20" height="68" rx="2" />
        <rect x="122" y="96" width="28" height="114" rx="2" />
        <rect x="158" y="136" width="24" height="74" rx="2" />
        <rect x="936" y="134" width="24" height="76" rx="2" />
        <rect x="968" y="98" width="28" height="112" rx="2" />
        <rect x="1004" y="138" width="22" height="72" rx="2" />
        <rect x="1034" y="112" width="26" height="98" rx="2" />
        <rect x="1068" y="132" width="22" height="78" rx="2" />
      </g>

      {/* Floor Energy Grid & Concentric Platform */}
      <g stroke="url(#aib-floor)" strokeWidth="1.2">
        <line x1="560" y1="200" x2="40" y2="258" />
        <line x1="560" y1="200" x2="210" y2="258" />
        <line x1="560" y1="200" x2="380" y2="258" />
        <line x1="560" y1="200" x2="740" y2="258" />
        <line x1="560" y1="200" x2="910" y2="258" />
        <line x1="560" y1="200" x2="1080" y2="258" />
      </g>
      <ellipse cx="560" cy="222" rx="230" ry="30" fill="#2E190B" stroke="#FF8C00" strokeWidth="2" />
      <ellipse cx="560" cy="216" rx="184" ry="22" fill="none" stroke="#FFC107" strokeWidth="2.2" />
      <ellipse cx="560" cy="212" rx="128" ry="14" fill="#FFB300" opacity="0.22" />

      {/* Left Floating Analytics Panel */}
      <g transform="translate(272, 92)">
        <rect width="118" height="86" rx="14" fill="#2B190D" fillOpacity="0.9" stroke="#FF9800" strokeWidth="1.6" />
        <rect x="20" y="48" width="12" height="22" rx="2.5" fill="#FF6B00" />
        <rect x="38" y="38" width="12" height="32" rx="2.5" fill="#FF8C00" />
        <rect x="56" y="28" width="12" height="42" rx="2.5" fill="#FFB300" />
        <rect x="74" y="18" width="12" height="52" rx="2.5" fill="#FFD54F" />
      </g>

      {/* Right Floating Team Panel */}
      <g transform="translate(730, 92)">
        <rect width="118" height="86" rx="14" fill="#2B190D" fillOpacity="0.9" stroke="#FFC107" strokeWidth="1.6" />
        <circle cx="59" cy="34" r="10" fill="#FFE082" />
        <path d="M40 62 C40 51 78 51 78 62" fill="#FFB300" />
        <circle cx="38" cy="40" r="7" fill="#FFB300" />
        <circle cx="80" cy="40" r="7" fill="#FFB300" />
      </g>

      {/* Central Floating Glowing AI Brain */}
      <g>
        <path
          d="M560 44 C530 42 504 56 492 78 C478 86 472 104 480 120 C482 138 496 150 514 154 C528 162 545 164 560 158 C572 164 588 164 600 156 C616 164 630 174 638 182 C642 174 640 160 634 150 C648 140 654 120 650 100 C652 76 636 54 612 48 C596 42 578 44 560 44 Z"
          fill="url(#aib-brain)"
          stroke="#FFE082"
          strokeWidth="2.2"
        />
        <g stroke="#FFF8E1" strokeWidth="1.8" strokeLinecap="round" opacity="0.78">
          <path d="M510 88 C525 76, 544 82, 550 96" />
          <path d="M570 76 C588 70, 608 82, 614 98" />
          <path d="M524 120 C544 114, 574 118, 594 134" />
        </g>
        <line x1="540" y1="162" x2="540" y2="210" stroke="#FFD54F" strokeWidth="2" opacity="0.65" />
        <line x1="560" y1="164" x2="560" y2="210" stroke="#FFD54F" strokeWidth="2" opacity="0.85" />
        <line x1="580" y1="162" x2="580" y2="210" stroke="#FFD54F" strokeWidth="2" opacity="0.65" />
      </g>

      {/* Foreground Person Standing Looking Up at AI Brain */}
      <g fill="#18120E" stroke="#FF8C00" strokeOpacity="0.4" strokeWidth="1">
        <circle cx="560" cy="176" r="14" />
        <path d="M526 210 C526 196 594 196 594 210 L602 260 H518 Z" />
      </g>

      {/* Ambient Sparkles */}
      <circle cx="445" cy="72" r="2.5" fill="#FFD54F" />
      <circle cx="675" cy="72" r="2.5" fill="#FFC107" />
      <circle cx="385" cy="195" r="2" fill="#FF8C00" />
      <circle cx="735" cy="195" r="2" fill="#FFD54F" />
    </svg>
  )
}
