/**
 * Custom 3D-styled vector illustrations for the Guides & Downloads page.
 * Matches the dark amber/golden-orange digital resource library aesthetic.
 */

export function GuidesHeroIllustration() {
  return (
    <svg viewBox="0 0 560 400" fill="none" className="flt-gd-hero-svg" aria-hidden="true">
      <defs>
        <radialGradient id="gdh-aura" cx="54%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0.46" />
          <stop offset="44%" stopColor="#FF6B00" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gdh-ped" x1="120" y1="322" x2="495" y2="372" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B210D" />
          <stop offset="50%" stopColor="#8A4B16" />
          <stop offset="100%" stopColor="#261508" />
        </linearGradient>
        <linearGradient id="gdh-folder" x1="252" y1="196" x2="366" y2="274" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFD54F" />
          <stop offset="100%" stopColor="#FF7A00" />
        </linearGradient>
        <linearGradient id="gdh-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#462814" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#1D1109" stopOpacity="0.94" />
        </linearGradient>
      </defs>

      <circle cx="315" cy="192" r="202" fill="url(#gdh-aura)" />
      <ellipse cx="315" cy="202" rx="220" ry="88" transform="rotate(-8 315 202)" stroke="#FFC107" strokeWidth="1.4" strokeOpacity="0.48" />

      {/* Circular Glowing Pedestal */}
      <ellipse cx="315" cy="342" rx="190" ry="32" fill="url(#gdh-ped)" stroke="#FF8C00" strokeWidth="1.6" strokeOpacity="0.72" />
      <ellipse cx="315" cy="336" rx="164" ry="25" fill="none" stroke="#FFC107" strokeWidth="2.2" strokeOpacity="0.86" />

      {/* Stack of Books Left */}
      <rect x="122" y="294" width="110" height="22" rx="5" fill="#D97B29" />
      <rect x="132" y="299" width="88" height="12" rx="2" fill="#FFF3C4" />
      <rect x="128" y="270" width="104" height="22" rx="5" fill="#FF8C00" />
      <rect x="138" y="275" width="82" height="12" rx="2" fill="#FFFDF8" />
      <rect x="134" y="246" width="96" height="22" rx="5" fill="#C43D14" />
      <rect x="144" y="251" width="76" height="12" rx="2" fill="#FFE8C8" />

      {/* Central Laptop */}
      <rect x="218" y="138" width="204" height="134" rx="10" fill="#1F140D" stroke="#EFEAE2" strokeWidth="3.2" />
      <path d="M188 272 H436 L450 296 H174 Z" fill="#EFEAE2" />
      <path d="M204 277 H420 L428 286 H196 Z" fill="#2A211A" />
      {/* Large Golden Download Folder on Laptop Screen */}
      <path d="M262 192 H298 L308 202 H374 C378.4 202 382 205.6 382 210 V256 C382 260.4 378.4 264 374 264 H262 C257.6 264 254 260.4 254 256 V200 C254 195.6 257.6 192 262 192 Z" fill="url(#gdh-folder)" />
      <path d="M318 214 V246 M304 234 L318 248 L332 234" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Small Green Plant Right */}
      <rect x="448" y="286" width="32" height="30" rx="5" fill="#FF9800" />
      <path d="M464 286 C450 270, 438 262, 436 250 C450 250, 458 264, 464 286 Z" fill="#689F38" />
      <path d="M464 286 C468 262, 478 248, 494 246 C488 264, 476 274, 464 286 Z" fill="#8BC34A" />
      <path d="M464 286 C460 264, 462 246, 466 238 C472 252, 470 270, 464 286 Z" fill="#9CCC65" />

      {/* Floating PDF Document Top-Left */}
      <g transform="translate(154, 44) rotate(-7)">
        <path d="M8 0 H56 L72 16 V86 C72 90.4 68.4 94 64 94 H8 C3.6 94 0 90.4 0 86 V8 C0 3.6 3.6 0 8 0 Z" fill="#FFFDF8" />
        <path d="M56 0 V16 H72 Z" fill="#F2B872" />
        <rect x="10" y="34" width="52" height="22" rx="4" fill="#D9381E" />
        <text x="36" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800" fontFamily="Inter, sans-serif">
          PDF
        </text>
        <rect x="14" y="66" width="44" height="4.5" rx="2.25" fill="#E0B680" />
        <rect x="14" y="76" width="32" height="4.5" rx="2.25" fill="#E0B680" />
      </g>

      {/* Floating Checklist Document Top-Center */}
      <g transform="translate(278, 72) rotate(3)">
        <rect width="78" height="92" rx="10" fill="#FFFDF8" stroke="#F2C88C" strokeWidth="1.8" />
        <rect x="12" y="18" width="12" height="12" rx="3" fill="#4CAF50" />
        <path d="M15 24 L17.5 26.5 L21 21.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="30" y="21" width="36" height="5" rx="2.5" fill="#E0B680" />
        <rect x="12" y="39" width="12" height="12" rx="3" fill="#FF8C00" />
        <path d="M15 45 L17.5 47.5 L21 42.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="30" y="42" width="32" height="5" rx="2.5" fill="#E0B680" />
        <rect x="12" y="60" width="12" height="12" rx="3" fill="#4CAF50" />
        <path d="M15 66 L17.5 68.5 L21 63.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="30" y="63" width="28" height="5" rx="2.5" fill="#E0B680" />
      </g>

      {/* Floating Cloud Download Top-Right */}
      <g transform="translate(394, 42)">
        <path
          d="M20 56 H86 C96.5 56 105 47.5 105 37 C105 27.6 98.2 19.7 89.2 18.2 C85.8 7.6 76 0 64.5 0 C49.8 0 38 11.8 38 26.5 C38 27.1 38 27.8 38.1 28.4 C29.8 29.8 23.5 37 23.5 45.7 C23.5 51.4 21.9 56 20 56 Z"
          fill="#FF9800"
        />
        <path d="M62 20 V44 M52 35 L62 45 L72 35" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Floating Digital Resource Panel Right */}
      <g transform="translate(432, 134) rotate(5)">
        <rect width="84" height="68" rx="12" fill="url(#gdh-glass)" stroke="#FFC107" strokeWidth="1.5" />
        <rect x="14" y="18" width="56" height="5" rx="2.5" fill="#FFE082" />
        <rect x="14" y="30" width="46" height="5" rx="2.5" fill="#FF8C00" />
        <rect x="14" y="42" width="36" height="5" rx="2.5" fill="#FFB300" />
      </g>
    </svg>
  )
}

export function GuideWebsiteChecklistIllustration() {
  return (
    <svg viewBox="0 0 240 136" fill="none" className="flt-gd-card-svg" aria-hidden="true">
      <ellipse cx="120" cy="116" rx="88" ry="14" fill="#FF8C00" opacity="0.22" />
      {/* Browser Window */}
      <g transform="rotate(-4 95 68)">
        <rect x="26" y="20" width="128" height="84" rx="10" fill="#FFFDF8" stroke="#E8C698" strokeWidth="2" />
        <path d="M26 30 C26 24.477 30.477 20 36 20 H144 C149.523 20 154 24.477 154 30 V38 H26 V30 Z" fill="#2B1D13" />
        <circle cx="38" cy="29" r="2.6" fill="#FF6B00" />
        <circle cx="47" cy="29" r="2.6" fill="#FFC107" />
        <circle cx="56" cy="29" r="2.6" fill="#FFE082" />
        <rect x="34" y="46" width="52" height="44" rx="5" fill="#FFE0A3" />
        <path d="M34 90 L52 68 L68 90 Z" fill="#FF8C00" />
        <circle cx="72" cy="58" r="5" fill="#FFC107" />
        <rect x="94" y="50" width="48" height="6" rx="3" fill="#FF8C00" />
        <rect x="94" y="63" width="42" height="5" rx="2.5" fill="#E0B680" />
        <rect x="94" y="74" width="34" height="5" rx="2.5" fill="#E0B680" />
      </g>
      {/* Checklist Clipboard */}
      <g transform="translate(132, 34) rotate(5)">
        <rect width="68" height="84" rx="8" fill="#FFFDF8" stroke="#F2B872" strokeWidth="2" />
        <rect x="20" y="-5" width="28" height="11" rx="4" fill="#FF8C00" />
        <rect x="11" y="18" width="11" height="11" rx="2.5" fill="#4CAF50" />
        <path d="M13.5 23.5 L15.8 25.8 L19.5 21" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="27" y="21" width="30" height="4.5" rx="2.25" fill="#D9A86C" />
        <rect x="11" y="37" width="11" height="11" rx="2.5" fill="#4CAF50" />
        <path d="M13.5 42.5 L15.8 44.8 L19.5 40" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="27" y="40" width="26" height="4.5" rx="2.25" fill="#D9A86C" />
        <rect x="11" y="56" width="11" height="11" rx="2.5" fill="#FF8C00" />
        <path d="M13.5 61.5 L15.8 63.8 L19.5 59" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="27" y="59" width="22" height="4.5" rx="2.25" fill="#D9A86C" />
      </g>
    </svg>
  )
}

export function GuideStartupChecklistIllustration() {
  return (
    <svg viewBox="0 0 240 136" fill="none" className="flt-gd-card-svg" aria-hidden="true">
      <ellipse cx="116" cy="116" rx="86" ry="14" fill="#FF8C00" opacity="0.24" />
      {/* Launch Clouds & Flame */}
      <circle cx="52" cy="102" r="15" fill="#FFE0A3" opacity="0.52" />
      <circle cx="74" cy="106" r="13" fill="#FFC107" opacity="0.42" />
      <path d="M68 82 L48 106 L80 92 Z" fill="#FF6B00" />
      {/* Rocket */}
      <g transform="rotate(34 92 56)">
        <path d="M92 14 C77 29, 73 50, 77 73 H107 C111 50, 107 29, 92 14 Z" fill="#FFF3E0" stroke="#FF8C00" strokeWidth="2" />
        <path d="M92 14 C84 22, 80 29, 78 36 H106 C104 29, 100 22, 92 14 Z" fill="#FF6B00" />
        <path d="M77 56 L62 73 H77 Z" fill="#FF8C00" />
        <path d="M107 56 L122 73 H107 Z" fill="#FF8C00" />
        <circle cx="92" cy="48" r="8" fill="#FF6B00" />
        <circle cx="92" cy="48" r="5" fill="#FFF8E1" />
      </g>
      {/* Checklist Sheet Right */}
      <g transform="translate(138, 22)">
        <rect width="74" height="90" rx="9" fill="#FFFDF8" stroke="#F2B872" strokeWidth="2" />
        {[20, 40, 60].map((yPos) => (
          <g key={yPos}>
            <rect x="12" y={yPos} width="12" height="12" rx="3" fill="#4CAF50" />
            <path d={`M15 ${yPos + 6} L17.5 ${yPos + 8.5} L21 ${yPos + 3.5}`} stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <rect x="30" y={yPos + 3.5} width="32" height="5" rx="2.5" fill="#D9A86C" />
          </g>
        ))}
      </g>
    </svg>
  )
}

export function GuideEmailSetupIllustration() {
  return (
    <svg viewBox="0 0 180 128" fill="none" className="flt-gd-card-svg" aria-hidden="true">
      <ellipse cx="90" cy="112" rx="68" ry="12" fill="#FF8C00" opacity="0.24" />
      {/* Cloud Behind */}
      <path
        d="M52 54 H134 C142.3 54 149 47.3 149 39 C149 31.6 143.6 25.4 136.5 24.2 C133.8 15.8 126 9.8 116.8 9.8 C105.2 9.8 95.8 19.2 95.8 30.8 C95.8 31.3 95.8 31.8 95.9 32.3 C89.3 33.4 84.3 39.1 84.3 46 C84.3 50.4 81.2 54 77 54 H52 Z"
        fill="#FFF3E0"
        opacity="0.92"
      />
      {/* Open Envelope */}
      <path d="M36 56 L90 26 L144 56 V104 C144 107.3 141.3 110 138 110 H42 C38.7 110 36 107.3 36 104 V56 Z" fill="#FF9800" />
      {/* Letter with @ Symbol */}
      <rect x="52" y="34" width="76" height="56" rx="7" fill="#FFFFFF" stroke="#F2C88C" strokeWidth="1.5" />
      <text x="90" y="72" textAnchor="middle" fill="#FF6B00" fontSize="34" fontWeight="800" fontFamily="Inter, sans-serif">
        @
      </text>
      <path d="M36 58 L90 90 L144 58 V104 C144 107.3 141.3 110 138 110 H42 C38.7 110 36 107.3 36 104 V58 Z" fill="#FFB300" />
    </svg>
  )
}

export function GuideAiChecklistIllustration() {
  return (
    <svg viewBox="0 0 180 128" fill="none" className="flt-gd-card-svg" aria-hidden="true">
      <ellipse cx="90" cy="112" rx="70" ry="12" fill="#FF8C00" opacity="0.22" />
      {/* Checklist Sheet Right */}
      <g transform="translate(86, 18)">
        <rect width="68" height="84" rx="8" fill="#FFFDF8" stroke="#F2B872" strokeWidth="1.8" />
        <rect x="12" y="18" width="11" height="11" rx="2.5" fill="#4CAF50" />
        <rect x="28" y="21" width="28" height="4.5" rx="2.25" fill="#D9A86C" />
        <rect x="12" y="37" width="11" height="11" rx="2.5" fill="#FF8C00" />
        <rect x="28" y="40" width="26" height="4.5" rx="2.25" fill="#D9A86C" />
        <rect x="12" y="56" width="11" height="11" rx="2.5" fill="#4CAF50" />
        <rect x="28" y="59" width="22" height="4.5" rx="2.25" fill="#D9A86C" />
      </g>
      {/* Glowing AI Chip Front Left */}
      <g stroke="#FFB300" strokeWidth="3.5" strokeLinecap="round">
        <line x1="42" y1="32" x2="42" y2="42" />
        <line x1="56" y1="32" x2="56" y2="42" />
        <line x1="70" y1="32" x2="70" y2="42" />
        <line x1="42" y1="94" x2="42" y2="104" />
        <line x1="56" y1="94" x2="56" y2="104" />
        <line x1="70" y1="94" x2="70" y2="104" />
        <line x1="20" y1="54" x2="30" y2="54" />
        <line x1="20" y1="68" x2="30" y2="68" />
        <line x1="20" y1="82" x2="30" y2="82" />
      </g>
      <rect x="28" y="40" width="56" height="56" rx="11" fill="#FF9800" stroke="#FFE082" strokeWidth="2" />
      <rect x="36" y="48" width="40" height="40" rx="7" fill="#3B1D08" />
      <text x="56" y="76" textAnchor="middle" fill="#FFE082" fontSize="22" fontWeight="800" fontFamily="Inter, sans-serif">
        AI
      </text>
    </svg>
  )
}

export function GuideMarketingTemplateIllustration() {
  return (
    <svg viewBox="0 0 180 128" fill="none" className="flt-gd-card-svg" aria-hidden="true">
      <ellipse cx="90" cy="112" rx="72" ry="12" fill="#FF8C00" opacity="0.24" />
      {/* Target Badge Top */}
      <circle cx="116" cy="34" r="19" fill="#FFF8E1" stroke="#FF6B00" strokeWidth="4.5" />
      <circle cx="116" cy="34" r="8" fill="#FF6B00" />
      {/* Laptop Right */}
      <rect x="64" y="54" width="84" height="50" rx="6" fill="#23160D" stroke="#EFEAE2" strokeWidth="2.4" />
      <rect x="76" y="80" width="9" height="16" rx="2" fill="#FF6B00" />
      <rect x="89" y="72" width="9" height="24" rx="2" fill="#FF8C00" />
      <rect x="102" y="66" width="9" height="30" rx="2" fill="#FFB300" />
      <rect x="115" y="60" width="9" height="36" rx="2" fill="#FFD54F" />
      <path d="M52 104 H160 L168 114 H44 Z" fill="#EFEAE2" />
      {/* Megaphone Left */}
      <g transform="rotate(-14 50 68)">
        <path d="M18 58 H38 L74 40 V88 L38 70 H18 C13 70 13 58 18 58 Z" fill="#FF8C00" stroke="#FFE082" strokeWidth="1.6" />
        <path d="M36 70 L42 90 H32 L26 70 Z" fill="#2A1A0E" />
      </g>
    </svg>
  )
}

export function GuideSopTemplateIllustration() {
  return (
    <svg viewBox="0 0 240 132" fill="none" className="flt-gd-card-svg" aria-hidden="true">
      <ellipse cx="120" cy="112" rx="84" ry="14" fill="#FF8C00" opacity="0.22" />
      {/* Folders Back */}
      <path d="M56 36 H88 L96 44 H140 V106 H56 Z" fill="#FF9800" opacity="0.88" />
      {/* SOP Document */}
      <g transform="translate(76, 16) rotate(-5)">
        <rect width="78" height="92" rx="9" fill="#FFFDF8" stroke="#E8C698" strokeWidth="2" />
        <rect x="14" y="12" width="50" height="20" rx="4" fill="#FF8C00" />
        <text x="39" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800" fontFamily="Inter, sans-serif">
          SOP
        </text>
        <path d="M16 46 L20 50 L27 43 M16 64 L20 68 L27 61" stroke="#FF6B00" strokeWidth="3" strokeLinecap="round" />
        <rect x="33" y="45" width="32" height="5" rx="2.5" fill="#D5A66E" />
        <rect x="33" y="63" width="28" height="5" rx="2.5" fill="#D5A66E" />
      </g>
      {/* Golden Gear Front Right */}
      <g transform="translate(166, 82)">
        <circle cx="0" cy="0" r="22" fill="#FFB300" stroke="#FFE082" strokeWidth="3" strokeDasharray="8 4" />
        <circle cx="0" cy="0" r="9" fill="#3B1D08" />
      </g>
    </svg>
  )
}

export function GuideAutomationChecklistIllustration() {
  return (
    <svg viewBox="0 0 240 132" fill="none" className="flt-gd-card-svg" aria-hidden="true">
      <ellipse cx="120" cy="112" rx="86" ry="14" fill="#FF8C00" opacity="0.24" />
      {/* Robotic Arm Left */}
      <rect x="36" y="96" width="32" height="14" rx="4" fill="#FF8C00" />
      <path d="M52 96 L46 46 L86 22 L114 40" stroke="#FFC107" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="46" cy="46" r="7" fill="#3B2310" stroke="#FFE082" strokeWidth="2.5" />
      <circle cx="86" cy="22" r="7" fill="#3B2310" stroke="#FFE082" strokeWidth="2.5" />
      {/* Golden Gear Center */}
      <g transform="translate(106, 84)">
        <circle cx="0" cy="0" r="22" fill="#FF9800" stroke="#FFE082" strokeWidth="3" strokeDasharray="8 4" />
        <circle cx="0" cy="0" r="9" fill="#2A170A" />
      </g>
      {/* Checklist Clipboard Right */}
      <g transform="translate(138, 22)">
        <rect width="72" height="86" rx="9" fill="#FFFDF8" stroke="#F2B872" strokeWidth="2" />
        <rect x="22" y="-5" width="28" height="10" rx="4" fill="#FF8C00" />
        {[20, 40, 60].map((yPos) => (
          <g key={yPos}>
            <rect x="12" y={yPos} width="12" height="12" rx="3" fill="#4CAF50" />
            <path d={`M15 ${yPos + 6} L17.5 ${yPos + 8.5} L21 ${yPos + 3.5}`} stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <rect x="30" y={yPos + 3.5} width="30" height="5" rx="2.5" fill="#D9A86C" />
          </g>
        ))}
      </g>
    </svg>
  )
}

export function GuidesBottomLibraryIllustration() {
  return (
    <svg viewBox="0 0 1120 260" fill="none" className="flt-gd-bottom-svg" aria-hidden="true">
      <defs>
        <radialGradient id="gdl-glow" cx="50%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#FFE082" stopOpacity="0.58" />
          <stop offset="44%" stopColor="#FF8C00" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gdl-book" x1="360" y1="190" x2="760" y2="245" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF6B00" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>

      <ellipse cx="560" cy="160" rx="380" ry="130" fill="url(#gdl-glow)" />

      {/* Left & Right Digital Bookshelves */}
      {[0, 1].map((side) => (
        <g
          key={side}
          transform={side === 1 ? 'translate(1120, 0) scale(-1, 1)' : undefined}
          opacity="0.72"
        >
          <path d="M10 120 L260 154 V246 L10 256 Z" fill="#23140A" stroke="#FF8C00" strokeOpacity="0.4" />
          <line x1="10" y1="164" x2="260" y2="184" stroke="#FF9800" strokeWidth="2" strokeOpacity="0.55" />
          <line x1="10" y1="208" x2="260" y2="218" stroke="#FF9800" strokeWidth="2" strokeOpacity="0.55" />
          {[24, 42, 60, 82, 100, 122, 144, 166, 188, 210, 232].map((bx, i) => (
            <rect
              key={bx}
              x={bx}
              y={132 + i * 2.5}
              width="12"
              height="34"
              rx="2"
              fill={i % 2 === 0 ? '#8C4A1E' : '#C4712B'}
            />
          ))}
          {[24, 46, 68, 92, 114, 138, 160, 184, 208, 230].map((bx, i) => (
            <rect
              key={`b2-${bx}`}
              x={bx}
              y={174 + i * 1.4}
              width="13"
              height="32"
              rx="2"
              fill={i % 2 === 0 ? '#A65824' : '#5E3214'}
            />
          ))}
        </g>
      ))}

      {/* Glowing Connecting Arcs */}
      <path d="M310 140 Q435 180 560 185 Q685 180 810 140" stroke="#FFC107" strokeWidth="1.5" strokeOpacity="0.65" />
      <path d="M390 106 Q475 155 560 185 Q645 155 730 106" stroke="#FF8C00" strokeWidth="1.4" strokeOpacity="0.6" />

      {/* 5 Floating Resource Icons Above Open Book */}
      {/* 1. Small Book */}
      <g transform="translate(268, 128)">
        <rect width="60" height="52" rx="12" fill="#3B2210" stroke="#FF9800" strokeWidth="1.6" />
        <rect x="16" y="14" width="28" height="24" rx="3" fill="#FFB300" />
        <line x1="30" y1="14" x2="30" y2="38" stroke="#3B2210" strokeWidth="2" />
      </g>
      {/* 2. Checklist */}
      <g transform="translate(366, 64)">
        <rect width="66" height="72" rx="12" fill="#3B2210" stroke="#FFC107" strokeWidth="1.6" />
        <path d="M16 24 L20 28 L27 21 M16 38 L20 42 L27 35 M16 52 L20 56 L27 49" stroke="#FFE082" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="33" y="23" width="20" height="4" rx="2" fill="#FFB300" />
        <rect x="33" y="37" width="18" height="4" rx="2" fill="#FFB300" />
        <rect x="33" y="51" width="15" height="4" rx="2" fill="#FFB300" />
      </g>
      {/* 3. Center PDF */}
      <g transform="translate(520, 32)">
        <rect width="80" height="86" rx="14" fill="#FFFDF8" stroke="#FFE082" strokeWidth="2" />
        <rect x="12" y="30" width="56" height="24" rx="5" fill="#D9381E" />
        <text x="40" y="47" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800" fontFamily="Inter, sans-serif">
          PDF
        </text>
      </g>
      {/* 4. Download Arrow */}
      <g transform="translate(686, 68)">
        <rect width="66" height="68" rx="12" fill="#3B2210" stroke="#FFC107" strokeWidth="1.6" />
        <path d="M33 20 V44 M23 35 L33 45 L43 35" stroke="#FFE082" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* 5. Golden Folder */}
      <g transform="translate(788, 122)">
        <rect width="66" height="58" rx="12" fill="#3B2210" stroke="#FF9800" strokeWidth="1.6" />
        <path d="M14 20 H28 L33 24 H52 V44 H14 Z" fill="#FFB300" />
      </g>

      {/* Large Open Glowing Book at Center */}
      <path d="M335 240 L560 250 L785 240 L768 254 L560 260 L352 254 Z" fill="url(#gdl-book)" />
      <path d="M350 226 C420 176, 500 176, 560 220 L560 246 C500 212, 420 212, 350 238 Z" fill="#FFF8E1" />
      <path d="M770 226 C700 176, 620 176, 560 220 L560 246 C620 212, 700 212, 770 238 Z" fill="#FFE0A3" />
      <ellipse cx="560" cy="210" rx="90" ry="26" fill="#FFD54F" opacity="0.38" />
    </svg>
  )
}
