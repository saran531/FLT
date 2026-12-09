/**
 * Custom 3D-styled vector illustrations for the Faithandlifetech Resources main page.
 * Matches the dark amber/golden-orange theme and exact visual elements of the design reference.
 */

export function ResourcesHeroIllustration() {
  return (
    <svg viewBox="0 0 560 440" fill="none" className="flt-res-hero-svg" aria-hidden="true">
      <defs>
        <radialGradient id="rh-aura" cx="54%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0.45" />
          <stop offset="45%" stopColor="#FF6B00" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="rh-globe" cx="45%" cy="38%" r="55%">
          <stop offset="0%" stopColor="#FFD54F" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#FF8C00" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#5C2600" stopOpacity="0.2" />
        </radialGradient>
        <linearGradient id="rh-pedestal" x1="120" y1="365" x2="460" y2="395" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B2310" />
          <stop offset="50%" stopColor="#6E4014" />
          <stop offset="100%" stopColor="#2A190B" />
        </linearGradient>
        <linearGradient id="rh-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3A2312" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#1A1008" stopOpacity="0.94" />
        </linearGradient>
        <linearGradient id="rh-book-cover" x1="150" y1="335" x2="430" y2="375" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF6B00" />
          <stop offset="50%" stopColor="#FFB300" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
        <linearGradient id="rh-page-l" x1="165" y1="315" x2="290" y2="355" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE0A3" />
          <stop offset="100%" stopColor="#FFFDF8" />
        </linearGradient>
        <linearGradient id="rh-page-r" x1="290" y1="315" x2="415" y2="355" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="100%" stopColor="#FFD580" />
        </linearGradient>
      </defs>

      {/* Ambient Glow */}
      <circle cx="295" cy="210" r="215" fill="url(#rh-aura)" />

      {/* Wireframe Digital Globe Behind */}
      <g opacity="0.88">
        <circle cx="295" cy="182" r="118" fill="url(#rh-globe)" stroke="#FFB300" strokeWidth="1.4" strokeOpacity="0.55" />
        <ellipse cx="295" cy="182" rx="52" ry="118" stroke="#FFD54F" strokeWidth="1.2" strokeOpacity="0.45" />
        <ellipse cx="295" cy="182" rx="92" ry="118" stroke="#FF8C00" strokeWidth="1" strokeOpacity="0.35" />
        <ellipse cx="295" cy="182" rx="118" ry="38" stroke="#FFD54F" strokeWidth="1.2" strokeOpacity="0.45" />
        <ellipse cx="295" cy="144" rx="108" ry="26" stroke="#FF8C00" strokeWidth="1" strokeOpacity="0.35" />
        <ellipse cx="295" cy="220" rx="108" ry="26" stroke="#FF8C00" strokeWidth="1" strokeOpacity="0.35" />
      </g>

      {/* Orbital Glowing Light Rings */}
      <ellipse cx="295" cy="225" rx="215" ry="62" transform="rotate(-10 295 225)" stroke="#FFC107" strokeWidth="1.5" strokeOpacity="0.55" />
      <ellipse cx="295" cy="235" rx="235" ry="72" transform="rotate(8 295 235)" stroke="#FF6B00" strokeWidth="1.2" strokeDasharray="6 6" strokeOpacity="0.45" />

      {/* Pedestal Platform */}
      <ellipse cx="292" cy="382" rx="176" ry="28" fill="url(#rh-pedestal)" stroke="#FF8C00" strokeWidth="1.5" strokeOpacity="0.65" />
      <ellipse cx="292" cy="376" rx="146" ry="21" fill="none" stroke="#FFC107" strokeWidth="2" strokeOpacity="0.8" />

      {/* Open Book with Glowing Golden Pages */}
      <path d="M150 356 L292 368 L434 356 L422 368 L292 380 L162 368 Z" fill="url(#rh-book-cover)" />
      <path d="M162 346 C205 316, 255 316, 292 344 L292 365 C255 344, 205 344, 162 356 Z" fill="url(#rh-page-l)" />
      <path d="M422 346 C379 316, 329 316, 292 344 L292 365 C329 344, 379 344, 422 356 Z" fill="url(#rh-page-r)" />
      <path d="M174 334 C215 304, 258 306, 292 336" stroke="#FF8C00" strokeWidth="1.5" strokeOpacity="0.5" />
      <path d="M410 334 C369 304, 326 306, 292 336" stroke="#FF8C00" strokeWidth="1.5" strokeOpacity="0.5" />
      <ellipse cx="292" cy="336" rx="58" ry="18" fill="#FFD54F" opacity="0.35" />

      {/* Central Glowing Lightbulb with Brain Concept */}
      <circle cx="292" cy="212" r="56" fill="#FFC107" opacity="0.22" />
      <path
        d="M292 162 C266 162 248 181 248 205 C248 221 258 232 267 243 C271 248 273 254 273 261 H311 C311 254 313 248 317 243 C326 232 336 221 336 205 C336 181 318 162 292 162 Z"
        fill="#FFD54F"
        fillOpacity="0.28"
        stroke="#FFE082"
        strokeWidth="2.8"
      />
      {/* Brain / Innovation Circuit Inside Bulb */}
      <path
        d="M292 182 C282 182 275 189 275 198 C270 201 270 210 276 214 C277 221 284 225 291 224 M292 182 C302 182 309 189 309 198 C314 201 314 210 308 214 C307 221 300 225 293 224 M292 182 V226"
        stroke="#FFF8E1"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect x="275" y="263" width="34" height="7" rx="3.5" fill="#FFC107" />
      <rect x="279" y="273" width="26" height="6" rx="3" fill="#FF8C00" />

      {/* Floating Glass Card 1: AI Chip (Top-Left) */}
      <g transform="translate(152, 88) rotate(-6)">
        <rect width="84" height="80" rx="14" fill="url(#rh-card)" stroke="#FF9800" strokeWidth="1.6" />
        <rect x="24" y="22" width="36" height="36" rx="7" fill="#FF8C00" fillOpacity="0.24" stroke="#FFC107" strokeWidth="2" />
        <text x="42" y="46" textAnchor="middle" fill="#FFE082" fontSize="16" fontWeight="800" fontFamily="Inter, sans-serif">AI</text>
        <g stroke="#FFC107" strokeWidth="2" strokeLinecap="round">
          <line x1="33" y1="15" x2="33" y2="21" />
          <line x1="42" y1="15" x2="42" y2="21" />
          <line x1="51" y1="15" x2="51" y2="21" />
          <line x1="33" y1="59" x2="33" y2="65" />
          <line x1="42" y1="59" x2="42" y2="65" />
          <line x1="51" y1="59" x2="51" y2="65" />
          <line x1="17" y1="31" x2="23" y2="31" />
          <line x1="17" y1="40" x2="23" y2="40" />
          <line x1="17" y1="49" x2="23" y2="49" />
          <line x1="61" y1="31" x2="67" y2="31" />
          <line x1="61" y1="40" x2="67" y2="40" />
          <line x1="61" y1="49" x2="67" y2="49" />
        </g>
      </g>

      {/* Floating Glass Card 2: Business Growth Analytics (Top-Right) */}
      <g transform="translate(332, 66) rotate(6)">
        <rect width="92" height="76" rx="14" fill="url(#rh-card)" stroke="#FFC107" strokeWidth="1.6" />
        <rect x="18" y="45" width="9" height="16" rx="2" fill="#FF6B00" />
        <rect x="32" y="38" width="9" height="23" rx="2" fill="#FF8C00" />
        <rect x="46" y="31" width="9" height="30" rx="2" fill="#FFB300" />
        <rect x="60" y="23" width="9" height="38" rx="2" fill="#FFD54F" />
        <path d="M16 36 L44 24 L68 13" stroke="#FFF3C4" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M61 11 L70 12 L67 20" stroke="#FFF3C4" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Floating Glass Card 3: Video / Play (Far Right) */}
      <g transform="translate(432, 134) rotate(8)">
        <rect width="78" height="66" rx="14" fill="url(#rh-card)" stroke="#FF8C00" strokeWidth="1.6" />
        <rect x="16" y="16" width="46" height="34" rx="8" stroke="#FFE082" strokeWidth="2" />
        <path d="M35 26 L48 33 L35 40 Z" fill="#FFC107" />
      </g>

      {/* Floating Glass Card 4: Education / Graduation Cap (Lower Right) */}
      <g transform="translate(402, 226) rotate(-5)">
        <rect width="88" height="72" rx="14" fill="url(#rh-card)" stroke="#FFC107" strokeWidth="1.6" />
        <path d="M44 17 L72 28 L44 39 L16 28 Z" fill="#FFC107" />
        <path d="M27 33 V44 C27 48 34 51 44 51 C54 51 61 48 61 44 V33" fill="#FF8C00" />
        <line x1="68" y1="29" x2="68" y2="46" stroke="#FFE082" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Floating Glass Card 5 & 6: Documents (Left) */}
      <g transform="translate(66, 168) rotate(-8)">
        <rect width="78" height="72" rx="14" fill="url(#rh-card)" stroke="#FF8C00" strokeWidth="1.6" />
        <rect x="16" y="20" width="46" height="5" rx="2.5" fill="#FFE082" />
        <rect x="16" y="32" width="38" height="5" rx="2.5" fill="#FFB300" opacity="0.8" />
        <rect x="16" y="44" width="30" height="5" rx="2.5" fill="#FF8C00" opacity="0.7" />
      </g>
      <g transform="translate(116, 250) rotate(-4)">
        <rect width="70" height="56" rx="12" fill="url(#rh-card)" stroke="#FFC107" strokeWidth="1.5" />
        <rect x="14" y="16" width="42" height="4" rx="2" fill="#FFE082" />
        <rect x="14" y="26" width="32" height="4" rx="2" fill="#FFB300" opacity="0.8" />
        <rect x="14" y="36" width="24" height="4" rx="2" fill="#FF8C00" opacity="0.7" />
      </g>

      {/* Ambient Sparkles */}
      <circle cx="122" cy="118" r="2.5" fill="#FFD54F" />
      <circle cx="242" cy="78" r="2" fill="#FFC107" />
      <circle cx="445" cy="96" r="2.5" fill="#FF8C00" />
      <circle cx="496" cy="212" r="2" fill="#FFD54F" />
      <circle cx="96" cy="296" r="2.2" fill="#FFC107" />
    </svg>
  )
}

export function ResourceTechInsightsIcon() {
  return (
    <svg viewBox="0 0 140 112" fill="none" className="flt-res-card-svg" aria-hidden="true">
      <defs>
        <linearGradient id="rc-lap-scr" x1="20" y1="16" x2="104" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2A241E" />
          <stop offset="100%" stopColor="#14110E" />
        </linearGradient>
        <linearGradient id="rc-cloud" x1="76" y1="26" x2="128" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFD54F" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      {/* Ambient Glow */}
      <ellipse cx="68" cy="60" rx="56" ry="42" fill="#FF8C00" opacity="0.18" />
      {/* Laptop Screen */}
      <rect x="20" y="16" width="84" height="58" rx="8" fill="url(#rc-lap-scr)" stroke="#E5DDD0" strokeWidth="3" />
      {/* Analytics Bars */}
      <rect x="32" y="48" width="9" height="17" rx="2" fill="#FF6B00" />
      <rect x="45" y="40" width="9" height="25" rx="2" fill="#FF8C00" />
      <rect x="58" y="34" width="9" height="31" rx="2" fill="#FFB300" />
      <rect x="71" y="27" width="9" height="38" rx="2" fill="#FFD54F" />
      {/* Laptop Base */}
      <path d="M10 74 H114 L122 86 H18 Z" fill="#F2EDE4" />
      <rect x="52" y="77" width="20" height="3" rx="1.5" fill="#B8ADA0" />
      {/* Glowing Cloud Badge */}
      <path
        d="M84 58 H114 C120.627 58 126 52.627 126 46 C126 40.1 121.7 35.2 116 34.2 C114 26.2 106.8 20.5 98.2 20.5 C88 20.5 79.8 28.7 79.8 39 C79.8 39.4 79.8 39.8 79.9 40.2 C74.8 41.2 71 45.7 71 51 C71 54.9 74.1 58 78 58 H84 Z"
        fill="url(#rc-cloud)"
      />
    </svg>
  )
}

export function ResourceAiChipIcon() {
  return (
    <svg viewBox="0 0 140 112" fill="none" className="flt-res-card-svg" aria-hidden="true">
      <defs>
        <linearGradient id="rc-ai-body" x1="34" y1="20" x2="106" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE082" />
          <stop offset="50%" stopColor="#FF8C00" />
          <stop offset="100%" stopColor="#D94E00" />
        </linearGradient>
      </defs>
      <ellipse cx="70" cy="56" rx="54" ry="44" fill="#FF8C00" opacity="0.2" />
      {/* Chip Pins */}
      <g stroke="#FFB300" strokeWidth="4.2" strokeLinecap="round">
        <line x1="48" y1="10" x2="48" y2="21" />
        <line x1="62" y1="10" x2="62" y2="21" />
        <line x1="78" y1="10" x2="78" y2="21" />
        <line x1="92" y1="10" x2="92" y2="21" />
        <line x1="48" y1="91" x2="48" y2="102" />
        <line x1="62" y1="91" x2="62" y2="102" />
        <line x1="78" y1="91" x2="78" y2="102" />
        <line x1="92" y1="91" x2="92" y2="102" />
        <line x1="22" y1="34" x2="34" y2="34" />
        <line x1="22" y1="49" x2="34" y2="49" />
        <line x1="22" y1="63" x2="34" y2="63" />
        <line x1="22" y1="78" x2="34" y2="78" />
        <line x1="106" y1="34" x2="118" y2="34" />
        <line x1="106" y1="49" x2="118" y2="49" />
        <line x1="106" y1="63" x2="118" y2="63" />
        <line x1="106" y1="78" x2="118" y2="78" />
      </g>
      <rect x="34" y="20" width="72" height="72" rx="14" fill="url(#rc-ai-body)" />
      <rect x="44" y="30" width="52" height="52" rx="9" fill="#3B1D08" stroke="#FFE082" strokeWidth="2" />
      <text x="70" y="65" textAnchor="middle" fill="#FFE082" fontSize="27" fontWeight="800" fontFamily="Inter, sans-serif">
        AI
      </text>
    </svg>
  )
}

export function ResourceGrowthChartIcon() {
  return (
    <svg viewBox="0 0 140 112" fill="none" className="flt-res-card-svg" aria-hidden="true">
      <defs>
        <linearGradient id="rc-bar" x1="30" y1="90" x2="110" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF6B00" />
          <stop offset="100%" stopColor="#FFD54F" />
        </linearGradient>
      </defs>
      <ellipse cx="70" cy="92" rx="54" ry="10" fill="#FF8C00" opacity="0.24" />
      {/* 4 Ascending Bars */}
      <rect x="26" y="68" width="16" height="24" rx="4" fill="#FF6B00" />
      <rect x="48" y="56" width="16" height="36" rx="4" fill="#FF8C00" />
      <rect x="70" y="42" width="16" height="50" rx="4" fill="#FFB300" />
      <rect x="92" y="28" width="16" height="64" rx="4" fill="#FFD54F" />
      {/* Sweeping Arrow */}
      <path d="M22 64 Q64 46 106 14" stroke="#FFF3C4" strokeWidth="6" strokeLinecap="round" />
      <path d="M94 11 L114 9 L109 28 Z" fill="#FFD54F" />
    </svg>
  )
}

export function ResourceGuidesIcon() {
  return (
    <svg viewBox="0 0 150 112" fill="none" className="flt-res-card-svg" aria-hidden="true">
      <defs>
        <linearGradient id="rc-doc" x1="56" y1="14" x2="122" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FFE6C2" />
        </linearGradient>
      </defs>
      <ellipse cx="75" cy="60" rx="60" ry="42" fill="#FF8C00" opacity="0.18" />
      {/* Stacked Books Left */}
      <rect x="18" y="76" width="54" height="16" rx="4" fill="#FF6B00" />
      <rect x="22" y="79" width="44" height="10" rx="2" fill="#FFF3C4" />
      <rect x="22" y="58" width="50" height="16" rx="4" fill="#FFB300" />
      <rect x="26" y="61" width="40" height="10" rx="2" fill="#FFFDF8" />
      {/* Main Guide Document */}
      <path d="M58 14 H102 L120 32 V96 C120 99.3 117.3 102 114 102 H58 C54.7 102 52 99.3 52 96 V20 C52 16.7 54.7 14 58 14 Z" fill="url(#rc-doc)" />
      <path d="M102 14 V32 H120 Z" fill="#F5C478" />
      <rect x="64" y="34" width="32" height="5" rx="2.5" fill="#FF8C00" />
      <rect x="64" y="45" width="42" height="4.5" rx="2.25" fill="#E6A556" />
      <rect x="64" y="55" width="36" height="4.5" rx="2.25" fill="#E6A556" />
      {/* Download Badge Circle */}
      <circle cx="96" cy="78" r="16" fill="#FF6B00" stroke="#FFFFFF" strokeWidth="2.5" />
      <path d="M96 70 V84 M90 79 L96 85 L102 79" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ResourceFaqsIcon() {
  return (
    <svg viewBox="0 0 150 112" fill="none" className="flt-res-card-svg" aria-hidden="true">
      <defs>
        <linearGradient id="rc-faq-main" x1="48" y1="16" x2="128" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <ellipse cx="76" cy="58" rx="60" ry="42" fill="#FF8C00" opacity="0.2" />
      {/* Back Cream Speech Bubble */}
      <path d="M22 44 C22 37.4 27.4 32 34 32 H66 C72.6 32 78 37.4 78 44 V68 C78 74.6 72.6 80 66 80 H42 L28 92 V80 H34 C27.4 80 22 74.6 22 68 V44 Z" fill="#FFF3E0" />
      <rect x="34" y="48" width="26" height="4" rx="2" fill="#E59A45" />
      <rect x="34" y="58" width="18" height="4" rx="2" fill="#E59A45" />
      {/* Front Orange Question Bubble */}
      <path d="M52 28 C52 20.3 58.3 14 66 14 H116 C123.7 14 130 20.3 130 28 V66 C130 73.7 123.7 80 116 80 H108 V95 L88 80 H66 C58.3 80 52 73.7 52 66 V28 Z" fill="url(#rc-faq-main)" />
      <text x="91" y="61" textAnchor="middle" fill="#FFFFFF" fontSize="42" fontWeight="800" fontFamily="Inter, sans-serif">
        ?
      </text>
    </svg>
  )
}

export function SubscriptionEnvelopeIllustration() {
  return (
    <svg viewBox="0 0 360 220" fill="none" className="flt-res-sub-svg" aria-hidden="true">
      <defs>
        <radialGradient id="sub-glow" cx="46%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#FFD54F" stopOpacity="0.65" />
          <stop offset="55%" stopColor="#FF8C00" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#FFF6EB" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sub-env" x1="88" y1="88" x2="212" y2="178" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFD54F" />
          <stop offset="100%" stopColor="#FF7A00" />
        </linearGradient>
        <linearGradient id="sub-ped" x1="60" y1="168" x2="242" y2="196" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D69E56" />
          <stop offset="50%" stopColor="#FFE09E" />
          <stop offset="100%" stopColor="#C47E32" />
        </linearGradient>
      </defs>

      <circle cx="155" cy="110" r="105" fill="url(#sub-glow)" />

      {/* Circular Glowing Pedestal */}
      <ellipse cx="152" cy="184" rx="92" ry="18" fill="url(#sub-ped)" />
      <ellipse cx="152" cy="179" rx="82" ry="14" fill="#FFF3D6" stroke="#FF8C00" strokeWidth="1.5" />
      <ellipse cx="152" cy="176" rx="108" ry="22" stroke="#FFC107" strokeWidth="1.5" strokeOpacity="0.65" />

      {/* Books Right Side */}
      <rect x="248" y="148" width="90" height="22" rx="5" fill="#FF8C00" />
      <rect x="256" y="153" width="74" height="12" rx="2.5" fill="#FFF8E1" />
      <rect x="254" y="124" width="82" height="22" rx="5" fill="#D95E26" />
      <rect x="262" y="129" width="66" height="12" rx="2.5" fill="#FFE8C8" />

      {/* Open Golden Envelope */}
      <path d="M90 100 L152 62 L214 100 V168 C214 172.4 210.4 176 206 176 H98 C93.6 176 90 172.4 90 168 V100 Z" fill="#FF9E2C" />
      {/* Crisp Letter Emerging */}
      <rect x="106" y="54" width="92" height="86" rx="8" fill="#FFFFFF" stroke="#F5C678" strokeWidth="1.5" />
      <rect x="122" y="72" width="60" height="6" rx="3" fill="#FF8C00" />
      <rect x="122" y="86" width="52" height="5" rx="2.5" fill="#F2B872" />
      <rect x="122" y="98" width="44" height="5" rx="2.5" fill="#F2B872" />
      <rect x="122" y="110" width="34" height="5" rx="2.5" fill="#FFD580" />
      {/* Envelope Front Flaps */}
      <path d="M90 102 L152 142 L214 102 V168 C214 172.4 210.4 176 206 176 H98 C93.6 176 90 172.4 90 168 V102 Z" fill="url(#sub-env)" />
      <path d="M90 170 L152 132 L214 170" stroke="#FFE082" strokeWidth="2" strokeLinecap="round" />

      {/* Floating Notification Bell Badge */}
      <circle cx="206" cy="54" r="24" fill="#FFFFFF" stroke="#FFD580" strokeWidth="2" />
      <circle cx="206" cy="54" r="19" fill="#FF6B00" />
      <path
        d="M206 42 C201.5 42 198 45.6 198 50.2 V55.5 L195.5 58.5 V60 H216.5 V58.5 L214 55.5 V50.2 C214 45.6 210.5 42 206 42 Z"
        fill="#FFFFFF"
      />
      <circle cx="206" cy="63" r="2.2" fill="#FFF3C4" />
    </svg>
  )
}
