/**
 * Custom SVG artwork for the RequestConsultation.jsx dark-orange UI redesign:
 * 1. RcHeroConsultIllus   — Laptop + AI neural badge + analytics chart + target + code/checklist panels
 * 2. RcTopicMiniIllus     — Compact themed vector accents for the 8 consultation categories
 * 3. RcFormClipboardIllus — 3D-styled clipboard checklist & golden pen for the form left wing
 * 4. RcClosingCommsIllus  — Dual illuminated speech bubbles + orbiting comms icons for Final CTA
 */

export function RcHeroConsultIllus() {
  return (
    <svg viewBox="0 0 600 410" fill="none" className="flt-rc-hero-illus-svg" aria-hidden="true">
      <defs>
        <radialGradient id="rc-hero-glow" cx="52%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0.48" />
          <stop offset="45%" stopColor="#FF6B00" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#120B08" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rc-panel-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#32190C" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#160B06" stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id="rc-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="45%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
        <linearGradient id="rc-screen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2B140A" />
          <stop offset="100%" stopColor="#120804" />
        </linearGradient>
        <linearGradient id="rc-metal" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4E2A17" />
          <stop offset="50%" stopColor="#F5CF99" />
          <stop offset="100%" stopColor="#4E2A17" />
        </linearGradient>
      </defs>

      {/* Ambient illumination */}
      <ellipse cx="305" cy="220" rx="260" ry="165" fill="url(#rc-hero-glow)" />

      {/* Circular stage pedestal */}
      <ellipse cx="305" cy="346" rx="205" ry="30" fill="#1C0E07" stroke="#FF8C00" strokeOpacity="0.5" strokeWidth="2" />
      <ellipse cx="305" cy="342" rx="170" ry="22" fill="#2A1409" stroke="#FFC107" strokeOpacity="0.45" strokeWidth="1.2" />

      {/* Dotted concentric orbital arc */}
      <ellipse cx="305" cy="215" rx="235" ry="125" stroke="#FF8C00" strokeOpacity="0.24" strokeDasharray="5 7" strokeWidth="1.5" />

      {/* Top Left Panel: </> Code Window */}
      <g transform="translate(88, 36)">
        <rect width="108" height="72" rx="10" fill="url(#rc-panel-bg)" stroke="#FF8C00" strokeOpacity="0.6" strokeWidth="1.5" />
        <circle cx="16" cy="14" r="3.5" fill="#FF6B00" />
        <circle cx="28" cy="14" r="3.5" fill="#FFC107" />
        <circle cx="40" cy="14" r="3.5" fill="#FFF3C4" fillOpacity="0.7" />
        <text x="54" y="50" textAnchor="middle" fill="#FFC107" fontSize="20" fontWeight="800" fontFamily="monospace">&lt;/&gt;</text>
      </g>

      {/* Top Center Badge: AI Neural Core */}
      <g transform="translate(262, 16)">
        <g stroke="#FFC107" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round">
          <line x1="22" y1="0" x2="22" y2="8" />
          <line x1="38" y1="0" x2="38" y2="8" />
          <line x1="54" y1="0" x2="54" y2="8" />
          <line x1="22" y1="68" x2="22" y2="76" />
          <line x1="38" y1="68" x2="38" y2="76" />
          <line x1="54" y1="68" x2="54" y2="76" />
          <line x1="0" y1="22" x2="8" y2="22" />
          <line x1="0" y1="38" x2="8" y2="38" />
          <line x1="0" y1="54" x2="8" y2="54" />
          <line x1="68" y1="22" x2="76" y2="22" />
          <line x1="68" y1="38" x2="76" y2="38" />
          <line x1="68" y1="54" x2="76" y2="54" />
        </g>
        <rect x="8" y="8" width="60" height="60" rx="14" fill="url(#rc-panel-bg)" stroke="url(#rc-gold)" strokeWidth="2" />
        <text x="38" y="45" textAnchor="middle" fill="#FFF3C4" fontSize="22" fontWeight="900">AI</text>
      </g>

      {/* Top Right Panel: Analytics Dashboard */}
      <g transform="translate(382, 28)">
        <rect width="128" height="82" rx="10" fill="url(#rc-panel-bg)" stroke="#FF8C00" strokeOpacity="0.65" strokeWidth="1.5" />
        <rect x="16" y="48" width="14" height="20" rx="3" fill="#FF6B00" />
        <rect x="36" y="38" width="14" height="30" rx="3" fill="#FF8C00" />
        <rect x="56" y="28" width="14" height="40" rx="3" fill="#FFA726" />
        <rect x="76" y="18" width="14" height="50" rx="3" fill="#FFC107" />
        <rect x="96" y="24" width="14" height="44" rx="3" fill="#FFF3C4" />
        <path d="M16 42 L44 30 L76 16 L108 12" stroke="#FFF3C4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="108" cy="12" r="3.5" fill="#FFC107" />
      </g>

      {/* Mid-Left Floating Strategy Bulb + Cloud Sync */}
      <g transform="translate(36, 130)">
        <circle cx="32" cy="30" r="24" fill="url(#rc-panel-bg)" stroke="#FFC107" strokeOpacity="0.55" strokeWidth="1.4" />
        <path d="M32 16 C25 16, 20 21, 20 27 C20 31, 23 34, 26 37 L26 41 L38 41 L38 37 C41 34, 44 31, 44 27 C44 21, 39 16, 32 16 Z" fill="url(#rc-gold)" />
        <rect x="27" y="43" width="10" height="3.5" rx="1.5" fill="#FFF3C4" />
      </g>

      <g transform="translate(26, 212)">
        <rect width="112" height="74" rx="14" fill="url(#rc-panel-bg)" stroke="#FF8C00" strokeOpacity="0.55" strokeWidth="1.5" />
        <path
          d="M36 52 H78 C85 52, 90 47, 90 40 C90 34, 86 29, 80 28 C78 20, 70 15, 61 15 C51 15, 43 21, 41 30 C34 31, 29 36, 29 42 C29 48, 32 52, 36 52 Z"
          fill="url(#rc-gold)"
          fillOpacity="0.9"
        />
        <path d="M51 30 L51 44 M46 35 L51 30 L56 35" stroke="#1C0E07" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M65 44 L65 30 M60 39 L65 44 L70 39" stroke="#1C0E07" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Right Floating Target Panel */}
      <g transform="translate(490, 122)">
        <rect width="84" height="84" rx="14" fill="url(#rc-panel-bg)" stroke="#FFC107" strokeOpacity="0.7" strokeWidth="1.5" />
        <circle cx="42" cy="42" r="24" fill="#FFFDF8" stroke="#FF6B00" strokeWidth="5" />
        <circle cx="42" cy="42" r="14" fill="#FFFDF8" stroke="#FF8C00" strokeWidth="4" />
        <circle cx="42" cy="42" r="5" fill="#FF6B00" />
        <line x1="42" y1="42" x2="66" y2="18" stroke="#FFC107" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Right Mobile Preview + Checklist Card */}
      <g transform="translate(462, 224)">
        <rect width="46" height="80" rx="10" fill="url(#rc-panel-bg)" stroke="#FF8C00" strokeWidth="1.5" />
        <rect x="6" y="10" width="34" height="60" rx="6" fill="#2A150A" />
        <rect x="10" y="16" width="11" height="11" rx="3" fill="#FF6B00" />
        <rect x="25" y="16" width="11" height="11" rx="3" fill="#FFC107" />
        <rect x="10" y="32" width="11" height="11" rx="3" fill="#FF8C00" />
        <rect x="25" y="32" width="11" height="11" rx="3" fill="#FFF3C4" fillOpacity="0.85" />
        <rect x="10" y="48" width="26" height="12" rx="3" fill="#FF6B00" fillOpacity="0.7" />
      </g>

      <g transform="translate(514, 232)">
        <rect width="74" height="92" rx="10" fill="#FFFDF8" stroke="#FF8C00" strokeWidth="2" />
        <rect x="22" y="-6" width="30" height="12" rx="4" fill="#FF8C00" />
        <rect x="12" y="20" width="12" height="12" rx="3" fill="#FF6B00" />
        <path d="M15 26 L17.5 28.5 L22 23" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        <rect x="30" y="23" width="32" height="5" rx="2.5" fill="#B8A389" />
        <rect x="12" y="42" width="12" height="12" rx="3" fill="#FF8C00" />
        <path d="M15 48 L17.5 50.5 L22 45" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        <rect x="30" y="45" width="28" height="5" rx="2.5" fill="#B8A389" />
        <rect x="12" y="64" width="12" height="12" rx="3" fill="#FFC107" />
        <path d="M15 70 L17.5 72.5 L22 67" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        <rect x="30" y="67" width="32" height="5" rx="2.5" fill="#B8A389" />
      </g>

      {/* Center Hero Laptop */}
      <g transform="translate(152, 134)">
        {/* Screen Lid */}
        <path
          d="M28 8 L280 2 C289 2 295 8 293 17 L272 162 L14 166 Z"
          fill="url(#rc-screen)"
          stroke="url(#rc-gold)"
          strokeWidth="2.8"
        />
        <path d="M38 18 L272 13 L254 150 L25 154 Z" fill="#1E0E07" />

        {/* UI Consultation Dialog Inside Laptop Screen */}
        <circle cx="88" cy="84" r="24" fill="url(#rc-gold)" fillOpacity="0.92" />
        <circle cx="88" cy="77" r="7.5" fill="#1C0E07" />
        <path d="M74 96 C74 88, 102 88, 102 96" fill="#1C0E07" />

        {/* Speech Bubble inside Laptop Screen */}
        <rect x="126" y="42" width="126" height="66" rx="12" fill="url(#rc-gold)" />
        <polygon points="136,108 152,108 134,122" fill="#FF8C00" />
        <rect x="142" y="58" width="90" height="7" rx="3.5" fill="#FFFFFF" />
        <rect x="142" y="74" width="70" height="6" rx="3" fill="#FFF3C4" />
        <rect x="142" y="88" width="52" height="6" rx="3" fill="#FFF3C4" fillOpacity="0.8" />

        {/* Laptop Keyboard Base */}
        <path
          d="M14 166 L272 162 L308 196 C312 201 306 206 296 206 L-12 210 C-22 210 -26 204 -20 198 Z"
          fill="#26140B"
          stroke="url(#rc-metal)"
          strokeWidth="2.2"
        />
        <path d="M18 174 L268 171 L286 188 L4 191 Z" fill="#140A05" stroke="#FF8C00" strokeOpacity="0.32" strokeWidth="1" />
        <rect x="108" y="195" width="76" height="7" rx="3" fill="#3D2212" />
      </g>
    </svg>
  )
}

/**
 * 3D-styled Clipboard Checklist + Golden Pen illustration for the left wing
 * of the Consultation Requirements Form container (matches Image 2).
 */
export function RcFormClipboardIllus() {
  return (
    <svg viewBox="0 0 240 300" fill="none" className="flt-rc-form-clipboard-svg" aria-hidden="true">
      <defs>
        <linearGradient id="rc-clip-board" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6D2D0A" />
          <stop offset="100%" stopColor="#341405" />
        </linearGradient>
        <linearGradient id="rc-clip-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>

      {/* Drop shadow */}
      <ellipse cx="118" cy="268" rx="76" ry="14" fill="#1C0902" fillOpacity="0.48" />

      {/* Clipboard backing */}
      <rect x="34" y="34" width="154" height="214" rx="18" fill="url(#rc-clip-board)" stroke="#FFC107" strokeOpacity="0.65" strokeWidth="2" />

      {/* Paper */}
      <rect x="46" y="48" width="130" height="186" rx="10" fill="#FFFDF8" />

      {/* Metallic Gold Top Clip */}
      <rect x="76" y="22" width="70" height="24" rx="8" fill="url(#rc-clip-gold)" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.2" />
      <circle cx="111" cy="30" r="4" fill="#4A1E06" />

      {/* Checkmark Row 1 */}
      <rect x="62" y="76" width="24" height="24" rx="6" fill="#FF6B00" />
      <path d="M68 88 L73 93 L81 83" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="96" y="80" width="64" height="6" rx="3" fill="#4A321F" fillOpacity="0.7" />
      <rect x="96" y="91" width="46" height="5" rx="2.5" fill="#B59B7E" />

      {/* Checkmark Row 2 */}
      <rect x="62" y="122" width="24" height="24" rx="6" fill="#FF8C00" />
      <path d="M68 134 L73 139 L81 129" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="96" y="126" width="64" height="6" rx="3" fill="#4A321F" fillOpacity="0.7" />
      <rect x="96" y="137" width="52" height="5" rx="2.5" fill="#B59B7E" />

      {/* Checkmark Row 3 */}
      <rect x="62" y="168" width="24" height="24" rx="6" fill="#FFC107" />
      <path d="M68 180 L73 185 L81 175" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="96" y="172" width="58" height="6" rx="3" fill="#4A321F" fillOpacity="0.7" />
      <rect x="96" y="183" width="38" height="5" rx="2.5" fill="#B59B7E" />

      {/* Signature Pen Tilted Right */}
      <g transform="translate(182, 118) rotate(22)">
        <rect x="0" y="0" width="16" height="96" rx="5" fill="url(#rc-clip-gold)" stroke="#4A1E06" strokeWidth="1.5" />
        <polygon points="0,96 16,96 8,118" fill="#FFF3C4" stroke="#4A1E06" strokeWidth="1.2" />
        <polygon points="5.5,111 10.5,111 8,118" fill="#1F1209" />
        <rect x="2" y="10" width="12" height="10" rx="2" fill="#FFFDF8" fillOpacity="0.7" />
      </g>
    </svg>
  )
}

/**
 * Dual illuminated orange & light-yellow speech bubbles surrounded by orbiting
 * communication icons for the Closing Reassurance section (matches Image 2).
 */
export function RcClosingCommsIllus() {
  return (
    <svg viewBox="0 0 460 280" fill="none" className="flt-rc-closing-illus-svg" aria-hidden="true">
      <defs>
        <radialGradient id="rc-close-glow" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0.46" />
          <stop offset="50%" stopColor="#FF6B00" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#120B08" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rc-bubble-orange" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF8C00" />
          <stop offset="100%" stopColor="#FF5500" />
        </linearGradient>
        <linearGradient id="rc-bubble-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF8DC" />
          <stop offset="55%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF8C00" />
        </linearGradient>
      </defs>

      <ellipse cx="230" cy="150" rx="200" ry="118" fill="url(#rc-close-glow)" />

      {/* Circular stage platform */}
      <ellipse cx="230" cy="238" rx="145" ry="22" fill="#1F1008" stroke="#FF8C00" strokeOpacity="0.55" strokeWidth="2" />
      <ellipse cx="230" cy="235" rx="115" ry="15" fill="#2D1609" stroke="#FFC107" strokeOpacity="0.5" strokeWidth="1.2" />

      {/* Orbital dotted ring */}
      <ellipse cx="230" cy="145" rx="185" ry="96" stroke="#FF8C00" strokeOpacity="0.3" strokeDasharray="4 7" strokeWidth="1.4" />

      {/* Orbiting Mini Node Icons */}
      {/* Top Left Laptop */}
      <g transform="translate(86, 42)">
        <rect width="46" height="36" rx="8" fill="#29140A" stroke="#FF8C00" strokeOpacity="0.6" strokeWidth="1.3" />
        <rect x="11" y="9" width="24" height="14" rx="2" fill="#FFC107" fillOpacity="0.85" />
        <rect x="8" y="25" width="30" height="3" rx="1.5" fill="#FF8C00" />
      </g>

      {/* Bottom Left Mail */}
      <g transform="translate(36, 148)">
        <rect width="48" height="36" rx="8" fill="#29140A" stroke="#FF8C00" strokeOpacity="0.6" strokeWidth="1.3" />
        <rect x="10" y="9" width="28" height="18" rx="3" fill="#FFF3C4" />
        <path d="M11 10 L24 20 L37 10" stroke="#FF6B00" strokeWidth="2" fill="none" />
      </g>

      {/* Top Right Phone */}
      <g transform="translate(328, 36)">
        <circle cx="20" cy="20" r="20" fill="#29140A" stroke="#FFC107" strokeOpacity="0.65" strokeWidth="1.4" />
        <path
          d="M14 12 L17 12 L19 16 L17 18 C18.5 21, 20 22.5, 23 24 L25 22 L29 24 L29 27 C29 28.5, 27.5 29.5, 25.5 29 C18 27.5, 12.5 22, 11 14.5 C10.5 13, 12 12, 14 12 Z"
          fill="#FFC107"
        />
      </g>

      {/* Right Calendar */}
      <g transform="translate(376, 120)">
        <rect width="44" height="40" rx="8" fill="#29140A" stroke="#FF8C00" strokeOpacity="0.6" strokeWidth="1.3" />
        <rect x="9" y="10" width="26" height="22" rx="3" fill="#FFF3C4" />
        <rect x="9" y="10" width="26" height="6" rx="2" fill="#FF6B00" />
        <circle cx="17" cy="23" r="2" fill="#FF6B00" />
        <circle cx="24" cy="23" r="2" fill="#FF8C00" />
        <circle cx="30" cy="23" r="2" fill="#FFC107" />
      </g>

      {/* Bottom Right Team Nodes */}
      <g transform="translate(328, 194)">
        <rect width="48" height="38" rx="8" fill="#29140A" stroke="#FFC107" strokeOpacity="0.6" strokeWidth="1.3" />
        <circle cx="18" cy="15" r="4" fill="#FFC107" />
        <circle cx="30" cy="15" r="4" fill="#FF8C00" />
        <path d="M11 28 C11 22, 25 22, 25 28" fill="#FFC107" />
        <path d="M23 28 C23 22, 37 22, 37 28" fill="#FF8C00" />
      </g>

      {/* Back Orange Speech Bubble */}
      <g transform="translate(126, 78)">
        <rect width="128" height="90" rx="22" fill="url(#rc-bubble-orange)" />
        <polygon points="34,90 54,90 26,112" fill="#FF5500" />
        <circle cx="42" cy="45" r="5" fill="#FFF3C4" />
        <circle cx="64" cy="45" r="5" fill="#FFF3C4" />
        <circle cx="86" cy="45" r="5" fill="#FFF3C4" />
      </g>

      {/* Front Golden Cream Speech Bubble */}
      <g transform="translate(202, 102)">
        <rect width="136" height="96" rx="24" fill="url(#rc-bubble-gold)" stroke="#FFFDF8" strokeOpacity="0.7" strokeWidth="1.6" />
        <polygon points="94,96 114,96 118,118" fill="#FF8C00" />
        <circle cx="44" cy="48" r="5.5" fill="#FFFFFF" />
        <circle cx="68" cy="48" r="5.5" fill="#FFFFFF" />
        <circle cx="92" cy="48" r="5.5" fill="#FFFFFF" />
      </g>
    </svg>
  )
}
