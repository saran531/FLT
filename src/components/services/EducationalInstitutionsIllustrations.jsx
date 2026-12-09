export function EdHeroIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 660 410" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="edHeroAura" cx="55%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0.48" />
          <stop offset="48%" stopColor="#FF6B00" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="edGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="46%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
        <linearGradient id="edGlass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5C2D12" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#1B0F09" stopOpacity="0.94" />
        </linearGradient>
      </defs>

      <ellipse cx="378" cy="222" rx="272" ry="184" fill="url(#edHeroAura)" />

      {/* Energy Network Lines */}
      <path d="M214 78 Q276 118 320 148" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
      <path d="M402 68 L388 122" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
      <path d="M558 96 Q494 134 446 164" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
      <path d="M188 264 Q244 252 288 242" stroke="#FF8C00" strokeOpacity="0.72" strokeWidth="2" />
      <path d="M554 226 Q504 234 468 238" stroke="#FF8C00" strokeOpacity="0.72" strokeWidth="2" />

      {/* Circular Glowing Platform under Central Campus */}
      <ellipse cx="378" cy="336" rx="188" ry="34" fill="#1E1008" stroke="#FF8C00" strokeWidth="2" />
      <ellipse cx="378" cy="328" rx="154" ry="26" fill="#32180A" stroke="url(#edGold)" strokeWidth="2.4" />
      <ellipse cx="378" cy="323" rx="112" ry="15" fill="#FFC107" fillOpacity="0.28" />

      {/* Central Educational Institution Building with Pediment Clock, Flag & Greenery */}
      <g transform="translate(268, 120)">
        {/* Campus Side Wings */}
        <rect x="6" y="88" width="208" height="92" rx="5" fill="#2A150A" stroke="#FFC107" strokeWidth="1.6" />
        {/* Warm Illuminated Windows in Wings */}
        {[20, 40, 166, 186].map((x) =>
          [104, 128].map((y) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="12" height="16" rx="2" fill="#FFC107" fillOpacity="0.88" />
          )),
        )}
        {/* Main Portico */}
        <rect x="58" y="64" width="104" height="116" fill="#FFF3E0" stroke="#FFC107" strokeWidth="1.6" />
        <polygon points="48,66 172,66 110,28" fill="#FF8C00" stroke="#FFF3C4" strokeWidth="1.4" />
        {/* Pediment Clock */}
        <circle cx="110" cy="49" r="9" fill="#FFF7EB" stroke="#24130D" strokeWidth="1.6" />
        <path d="M110 49 V44 M110 49 L114 51" stroke="#24130D" strokeWidth="1.5" strokeLinecap="round" />
        {/* Portico Columns & Grand Arched Door */}
        {[68, 86, 124, 142].map((x) => (
          <rect key={x} x={x} y="70" width="9" height="106" rx="2" fill="#E6C39C" />
        ))}
        <path d="M98 176 V136 C98 124 122 124 122 136 V176 Z" fill="#FF6B00" />
        {/* Giant Graduation Cap & Flag atop Pediment */}
        <polygon points="110,0 162,16 110,32 58,16" fill="#24130D" stroke="#FFC107" strokeWidth="2" />
        <line x1="110" y1="2" x2="110" y2="-22" stroke="#FFF3C4" strokeWidth="2.2" />
        <polygon points="110,-22 132,-15 110,-8" fill="#FF6B00" />
        {/* Campus Trees left & right */}
        <circle cx="12" cy="158" r="20" fill="#65A30D" />
        <circle cx="206" cy="158" r="20" fill="#65A30D" />
      </g>

      {/* Top-Left: Online Learning Laptop */}
      <g transform="translate(118, 20)">
        <rect x="8" y="0" width="108" height="68" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
        <rect x="14" y="6" width="96" height="56" rx="3" fill="#170E08" />
        <polygon points="62,18 88,27 62,36 36,27" fill="url(#edGold)" />
        <rect x="30" y="42" width="64" height="12" rx="3" fill="#3B1D0C" stroke="#FFC107" />
        <polygon points="0,68 124,68 136,80 -12,80" fill="#D9D9D9" />
      </g>

      {/* Top-Center: AI Processor Chip */}
      <g transform="translate(414, 52)">
        <rect x="-26" y="-26" width="52" height="52" rx="9" fill="url(#edGold)" />
        <rect x="-21" y="-21" width="42" height="42" rx="7" fill="#231209" />
        <text x="0" y="8" textAnchor="middle" fill="url(#edGold)" fontSize="20" fontWeight="900" fontFamily="system-ui, sans-serif">
          AI
        </text>
      </g>

      {/* Top-Right: Online Teaching Classroom Screen */}
      <g transform="translate(510, 26)">
        <rect x="0" y="0" width="122" height="82" rx="10" fill="url(#edGlass)" stroke="#FFC107" strokeWidth="1.6" />
        <circle cx="42" cy="30" r="9" fill="#FFC107" />
        <path d="M26 52 C26 42 58 42 58 52" fill="#FF8C00" />
        {[20, 30, 40].map((h, i) => (
          <rect key={i} x={68 + i * 14} y={56 - h} width="10" height={h} rx="2" fill="url(#edGold)" />
        ))}
        {[30, 52, 74, 96].map((cx) => (
          <circle key={cx} cx={cx} cy="68" r="5" fill="#FFF3C4" />
        ))}
      </g>

      {/* Mid-Left: Stack of Books + Open Glowing Book */}
      <g transform="translate(86, 134)">
        <rect x="0" y="28" width="76" height="14" rx="3" fill="#FF6B00" />
        <rect x="4" y="14" width="72" height="14" rx="3" fill="#FFB300" />
        <rect x="2" y="0" width="74" height="14" rx="3" fill="#3B1D0C" stroke="#FFC107" />
      </g>
      <g transform="translate(112, 218)">
        <rect x="0" y="0" width="96" height="72" rx="9" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
        <polygon points="14,16 48,22 48,58 14,52" fill="#FFF7EB" />
        <polygon points="48,22 82,16 82,52 48,58" fill="#FFE6C2" />
      </g>

      {/* Mid-Right: Analytics Statistics Tablet */}
      <g transform="translate(526, 178)">
        <rect x="0" y="0" width="108" height="76" rx="10" fill="url(#edGlass)" stroke="#FF8C00" strokeWidth="1.6" />
        {[16, 26, 38, 48].map((h, i) => (
          <rect key={i} x={14 + i * 16} y={62 - h} width="10" height={h} rx="2" fill="url(#edGold)" />
        ))}
        <circle cx="84" cy="30" r="10" fill="#FFC107" />
      </g>

      {/* Bottom-Right: Cloud + @ Email */}
      <g transform="translate(498, 286)">
        <path d="M-32 16 C-42 16 -48 8 -48 -2 C-48 -12 -40 -20 -30 -22 C-26 -34 -12 -42 2 -42 C18 -42 32 -30 34 -14 C46 -12 54 -2 54 6 C54 14 44 20 34 20 H-32 Z" fill="#FFF3E0" stroke="#FFC107" />
        <rect x="-26" y="-2" width="52" height="34" rx="5" fill="url(#edGold)" />
        <circle cx="0" cy="15" r="9" fill="#24130D" />
        <text x="0" y="19" textAnchor="middle" fill="#FFC107" fontSize="13" fontWeight="900" fontFamily="system-ui, sans-serif">
          @
        </text>
      </g>
    </svg>
  );
}

/* CARD 1: Institutional websites */
export function EdWebIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 210 130" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(18, 18)">
        <rect x="10" y="0" width="140" height="82" rx="8" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="18" y="8" width="124" height="66" rx="4" fill="#170E08" />
        {/* Campus Building graphic inside laptop */}
        <rect x="64" y="28" width="66" height="40" rx="3" fill="#FFF3E0" />
        <polygon points="58,28 136,28 97,14" fill="#FF8C00" />
        <rect x="26" y="22" width="30" height="8" rx="3" fill="#FFC107" />
        <rect x="26" y="36" width="24" height="6" rx="3" fill="#FFF3C4" fillOpacity="0.6" />
        <polygon points="0,82 160,82 176,98 -16,98" fill="#D9D9D9" />
      </g>
    </svg>
  );
}

/* CARD 2: Digital presence and branding */
export function EdBrandingIllus({ logoSrc, className = '' }) {
  return (
    <div className={`flt-ed-card-illus-box ${className}`}>
      <svg viewBox="0 0 210 130" className="flt-ed-card-svg" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g transform="translate(52, 16)">
          <rect x="0" y="0" width="110" height="72" rx="8" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
        </g>
        <g transform="translate(16, 74)">
          <rect x="0" y="0" width="84" height="32" rx="6" fill="#2A150A" stroke="#FFC107" />
          <rect x="8" y="7" width="16" height="18" rx="3" fill="#FF6B00" />
          <rect x="28" y="7" width="16" height="18" rx="3" fill="#FF8C00" />
          <rect x="48" y="7" width="16" height="18" rx="3" fill="#FFC107" />
          <rect x="68" y="7" width="10" height="18" rx="2" fill="#FFF3C4" />
        </g>
        <text x="176" y="102" textAnchor="middle" fill="#FFC107" fontSize="34" fontWeight="800" fontFamily="Georgia, serif">
          Aa
        </text>
      </svg>
      {logoSrc && <img src={logoSrc} alt="" aria-hidden="true" className="flt-ed-c2-logo" />}
    </div>
  );
}

/* CARD 3: AI awareness and digital skills training */
export function EdAiCapIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 210 130" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="ed3Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <g transform="translate(110, 74)">
        {[-18, 0, 18].map((p) => (
          <g key={p}>
            <rect x={p - 2.5} y="-40" width="5" height="10" rx="2" fill="url(#ed3Gold)" />
            <rect x={p - 2.5} y="30" width="5" height="10" rx="2" fill="url(#ed3Gold)" />
            <rect x="-40" y={p - 2.5} width="10" height="5" rx="2" fill="url(#ed3Gold)" />
            <rect x="30" y={p - 2.5} width="10" height="5" rx="2" fill="url(#ed3Gold)" />
          </g>
        ))}
        <rect x="-30" y="-30" width="60" height="60" rx="10" fill="url(#ed3Gold)" />
        <rect x="-25" y="-25" width="50" height="50" rx="7" fill="#231209" />
        <text x="0" y="9" textAnchor="middle" fill="url(#ed3Gold)" fontSize="22" fontWeight="900" fontFamily="system-ui, sans-serif">
          AI
        </text>
      </g>
      {/* Graduation Cap tilted above Chip */}
      <g transform="translate(110, 22) rotate(12)">
        <polygon points="0,-14 34,-2 0,10 -34,-2" fill="#24130D" stroke="#FFC107" strokeWidth="1.6" />
      </g>
    </svg>
  );
}

/* CARD 4: Technology workshops */
export function EdWorkshopsIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="26" y="16" width="128" height="64" rx="7" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
      <rect x="92" y="26" width="50" height="34" rx="4" fill="#3B1D0C" stroke="#FFC107" />
      <text x="117" y="49" textAnchor="middle" fill="#FFC107" fontSize="16" fontWeight="800" fontFamily="monospace">
        &lt;/&gt;
      </text>
      <circle cx="58" cy="40" r="8" fill="#FFC107" />
      <path d="M44 62 C44 50 72 50 72 62" fill="#FF8C00" />
      {/* Learners Foreground */}
      {[52, 90, 128].map((cx) => (
        <g key={cx} transform={`translate(${cx}, 94)`}>
          <circle cx="0" cy="-8" r="7" fill="#FFC107" />
          <path d="M-11 14 C-11 2 11 2 11 14 Z" fill="#FF8C00" />
        </g>
      ))}
    </svg>
  );
}

/* CARD 5: Digital learning solutions */
export function EdDigitalLearningIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(46, 20)">
        <rect x="6" y="0" width="98" height="62" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="12" y="6" width="86" height="50" rx="3" fill="#170E08" />
        <circle cx="55" cy="31" r="14" fill="#FF8C00" />
        <polygon points="50,24 64,31 50,38" fill="#FFF3C4" />
        <polygon points="0,62 110,62 122,74 -12,74" fill="#D9D9D9" />
      </g>
      <g transform="translate(14, 58)">
        <rect x="0" y="24" width="54" height="12" rx="3" fill="#FF6B00" />
        <rect x="4" y="12" width="50" height="12" rx="3" fill="#FFB300" />
        <rect x="2" y="0" width="52" height="12" rx="3" fill="#3B1D0C" stroke="#FFC107" />
      </g>
    </svg>
  );
}

/* CARD 6: Automation & administrative workflow consulting */
export function EdAutomationIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="ed6Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <path d="M90 50 V68 M36 68 H144 M36 68 V82 M90 68 V82 M144 68 V82" stroke="#FFC107" strokeWidth="2" />
      <g transform="translate(90, 36)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <rect key={deg} x="-4" y="-22" width="8" height="44" rx="2" fill="url(#ed6Gold)" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="15" fill="url(#ed6Gold)" />
        <circle cx="0" cy="0" r="6" fill="#231209" />
      </g>
      {[20, 74, 128].map((x, i) => (
        <g key={i} transform={`translate(${x}, 82)`}>
          <rect x="0" y="0" width="32" height="24" rx="5" fill="#3B1D0C" stroke="#FFC107" />
          <path d="M9 12 L14 17 L23 7" stroke="#FFC107" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}

/* CARD 7: Professional development programmes */
export function EdProfDevIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="ed7Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <g transform="translate(22, 54)">
        <rect x="0" y="28" width="82" height="14" rx="3" fill="#FF6B00" />
        <rect x="6" y="14" width="76" height="14" rx="3" fill="#FFB300" />
        <rect x="3" y="0" width="78" height="14" rx="3" fill="#3B1D0C" stroke="#FFC107" />
        <polygon points="41,-22 72,-11 41,0 10,-11" fill="#24130D" stroke="#FFC107" />
      </g>
      <g transform="translate(134, 62)">
        <path d="M-18 -6 C-18 -20 -10 -28 0 -28 C10 -28 18 -20 18 -6 C18 4 10 10 9 20 H-9 C-10 10 -18 4 -18 -6 Z" fill="url(#ed7Gold)" />
        <rect x="-7" y="22" width="14" height="9" rx="3" fill="#D9D9D9" />
      </g>
    </svg>
  );
}

/* SECTION 3: Connected Educational Ecosystem */
export function EdConnectedEcosystemIllus({ logoSrc, className = '' }) {
  return (
    <div className={`flt-ed-eco-illus-wrap ${className}`}>
      <svg viewBox="0 0 1080 300" className="flt-ed-eco-svg" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="edEcoAura" cx="50%" cy="56%" r="48%">
            <stop offset="0%" stopColor="#FFC107" stopOpacity="0.46" />
            <stop offset="56%" stopColor="#FF6B00" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#151515" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="edEcoGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF3C4" />
            <stop offset="48%" stopColor="#FFC107" />
            <stop offset="100%" stopColor="#FF6B00" />
          </linearGradient>
        </defs>

        <ellipse cx="540" cy="164" rx="390" ry="125" fill="url(#edEcoAura)" />

        {/* Energy Rays connecting 6 surrounding elements to Central Campus */}
        <path d="M540 188 L158 144 M540 176 L342 84 M540 198 L244 238 M540 176 L736 84 M540 198 L836 238 M540 188 L922 144" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />

        {/* Central Circular Platform & Campus Building */}
        <ellipse cx="540" cy="242" rx="188" ry="34" fill="#1E1008" stroke="#FF8C00" strokeWidth="2" />
        <ellipse cx="540" cy="234" rx="150" ry="25" fill="#32180A" stroke="url(#edEcoGold)" strokeWidth="2.4" />

        <g transform="translate(432, 74)">
          <rect x="6" y="72" width="204" height="84" rx="5" fill="#2A150A" stroke="#FFC107" strokeWidth="1.6" />
          <rect x="58" y="48" width="100" height="108" fill="#FFF3E0" stroke="#FFC107" />
          <polygon points="48,50 168,50 108,18" fill="#FF8C00" />
          <circle cx="108" cy="36" r="8" fill="#FFF7EB" stroke="#24130D" />
          <polygon points="108,-6 154,8 108,22 62,8" fill="#24130D" stroke="#FFC107" strokeWidth="1.8" />
          <circle cx="12" cy="140" r="18" fill="#65A30D" />
          <circle cx="204" cy="140" r="18" fill="#65A30D" />
        </g>

        {/* 1: Far-Left Institutional Website Laptop */}
        <g transform="translate(154, 134)">
          <ellipse cx="0" cy="36" rx="58" ry="12" fill="#231208" stroke="#FF8C00" strokeWidth="1.5" />
          <rect x="-32" y="-14" width="64" height="40" rx="5" fill="#23130A" stroke="#FFC107" />
          <polygon points="-38,26 38,26 46,34 -46,34" fill="#D9D9D9" />
        </g>

        {/* 2: Upper-Left Institutional Brand Card */}
        <g transform="translate(342, 76)">
          <ellipse cx="0" cy="32" rx="54" ry="12" fill="#231208" stroke="#FF8C00" strokeWidth="1.5" />
          <rect x="-28" y="-14" width="56" height="38" rx="6" fill="#2A150A" stroke="#FFC107" />
        </g>

        {/* 3: Lower-Left AI Chip */}
        <g transform="translate(244, 232)">
          <ellipse cx="0" cy="34" rx="56" ry="13" fill="#231208" stroke="#FF8C00" strokeWidth="1.5" />
          <rect x="-22" y="-16" width="44" height="44" rx="8" fill="url(#edEcoGold)" />
          <rect x="-17" y="-11" width="34" height="34" rx="6" fill="#231209" />
          <text x="0" y="12" textAnchor="middle" fill="url(#edEcoGold)" fontSize="17" fontWeight="900" fontFamily="system-ui, sans-serif">
            AI
          </text>
        </g>

        {/* 4: Upper-Right Digital Classroom */}
        <g transform="translate(736, 76)">
          <ellipse cx="0" cy="32" rx="54" ry="12" fill="#231208" stroke="#FF8C00" strokeWidth="1.5" />
          <rect x="-30" y="-14" width="60" height="38" rx="6" fill="#23130A" stroke="#FFC107" />
          <text x="0" y="10" textAnchor="middle" fill="#FFC107" fontSize="14" fontWeight="800" fontFamily="monospace">
            &lt;/&gt;
          </text>
        </g>

        {/* 5: Lower-Right Administrative Automation */}
        <g transform="translate(836, 232)">
          <ellipse cx="0" cy="34" rx="56" ry="13" fill="#231208" stroke="#FF8C00" strokeWidth="1.5" />
          <circle cx="0" cy="-6" r="15" fill="url(#edEcoGold)" />
          <circle cx="0" cy="-6" r="5" fill="#231209" />
          <rect x="-26" y="12" width="22" height="12" rx="3" fill="#FF8C00" />
          <rect x="4" y="12" width="22" height="12" rx="3" fill="#FFC107" />
        </g>

        {/* 6: Far-Right Video Learning Laptop */}
        <g transform="translate(922, 134)">
          <ellipse cx="0" cy="36" rx="58" ry="12" fill="#231208" stroke="#FF8C00" strokeWidth="1.5" />
          <rect x="-32" y="-14" width="64" height="40" rx="5" fill="#23130A" stroke="#FFC107" />
          <circle cx="0" cy="6" r="10" fill="#FF8C00" />
          <polygon points="-3,1 6,6 -3,11" fill="#FFF3C4" />
          <polygon points="-38,26 38,26 46,34 -46,34" fill="#D9D9D9" />
        </g>
      </svg>

      {logoSrc && <img src={logoSrc} alt="" aria-hidden="true" className="flt-ed-eco-brand-logo" />}
    </div>
  );
}

/* SECTION 4: Final Modern University Campus CTA Illustration */
export function EdFinalCampusIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 620 265" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="edFinAura" cx="54%" cy="56%" r="48%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0.48" />
          <stop offset="48%" stopColor="#FF6B00" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="edFinGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="48%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>

      <ellipse cx="328" cy="148" rx="268" ry="118" fill="url(#edFinAura)" />

      {/* Circular Glowing Base Platform */}
      <ellipse cx="332" cy="222" rx="242" ry="30" fill="#1E1008" stroke="#FF8C00" strokeWidth="2" />
      <ellipse cx="332" cy="214" rx="198" ry="22" fill="#32180A" stroke="url(#edFinGold)" strokeWidth="2.4" />

      {/* Large Illuminated Modern Campus Architecture */}
      <g transform="translate(152, 42)">
        <rect x="0" y="54" width="356" height="114" rx="6" fill="#2A150A" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="116" y="24" width="124" height="144" rx="5" fill="#FFF3E0" stroke="#FFC107" strokeWidth="2" />
        <rect x="128" y="38" width="100" height="44" rx="4" fill="#FFC107" fillOpacity="0.88" />
        {[24, 58, 258, 294].map((x) =>
          [72, 108].map((y) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="22" height="26" rx="3" fill="#FFC107" fillOpacity="0.85" />
          )),
        )}
        <path d="M156 168 V116 C156 102 200 102 200 116 V168 Z" fill="#FF6B00" />
        {/* Landscaped Campus Trees */}
        <circle cx="-18" cy="144" r="26" fill="#65A30D" />
        <circle cx="88" cy="148" r="20" fill="#84CC16" />
        <circle cx="268" cy="148" r="20" fill="#84CC16" />
        <circle cx="372" cy="144" r="26" fill="#65A30D" />
      </g>
    </svg>
  );
}
