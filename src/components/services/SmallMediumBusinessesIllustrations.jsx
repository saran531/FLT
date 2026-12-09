export function SmHeroIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 660 440" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="smHeroAura" cx="54%" cy="52%" r="48%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0.48" />
          <stop offset="48%" stopColor="#FF6B00" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="smGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="46%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
        <linearGradient id="smGlass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5C2D12" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#1B0F09" stopOpacity="0.94" />
        </linearGradient>
      </defs>

      <ellipse cx="364" cy="222" rx="284" ry="188" fill="url(#smHeroAura)" />

      {/* Energy Lines Connecting 8 Panels to Central Storefront */}
      <path d="M210 74 Q266 112 310 144" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
      <path d="M358 70 V120" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
      <path d="M518 82 Q456 118 416 146" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
      <path d="M132 166 Q204 176 266 184" stroke="#FF8C00" strokeOpacity="0.72" strokeWidth="2" />
      <path d="M560 198 H460" stroke="#FF8C00" strokeOpacity="0.72" strokeWidth="2" />
      <path d="M168 308 Q228 282 280 256" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
      <path d="M358 326 V278" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
      <path d="M514 318 Q458 286 420 260" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />

      {/* Circular Glowing Platform under Central Storefront */}
      <ellipse cx="358" cy="272" rx="166" ry="34" fill="#1E1008" stroke="#FF8C00" strokeWidth="2" />
      <ellipse cx="358" cy="264" rx="134" ry="26" fill="#32180A" stroke="url(#smGold)" strokeWidth="2.4" />
      <ellipse cx="358" cy="259" rx="94" ry="15" fill="#FFC107" fillOpacity="0.28" />

      {/* Central Modern Small Business Storefront */}
      <g transform="translate(262, 118)">
        {/* Building body */}
        <rect x="14" y="42" width="164" height="96" rx="8" fill="#2A150A" stroke="#FFC107" strokeWidth="2" />
        {/* Warm illuminated glass entrance & showcase windows */}
        <rect x="28" y="64" width="52" height="72" rx="4" fill="#FFC107" fillOpacity="0.88" />
        <rect x="92" y="64" width="72" height="48" rx="4" fill="#FFF3C4" fillOpacity="0.86" />
        {/* Orange & White Striped Awning */}
        <polygon points="0,46 192,46 172,12 20,12" fill="#FF6B00" stroke="#FFF3C4" strokeWidth="1.5" />
        {[18, 48, 78, 108, 138, 166].map((x) => (
          <rect key={x} x={x} y="16" width="14" height="30" rx="2" fill="#FFF7EB" />
        ))}
        {/* Decorative Shrubs on both sides */}
        <circle cx="-2" cy="126" r="14" fill="#65A30D" />
        <circle cx="192" cy="126" r="14" fill="#65A30D" />
      </g>

      {/* Top-Left: Business Website Laptop */}
      <g transform="translate(118, 18)">
        <rect x="8" y="0" width="98" height="60" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
        <rect x="14" y="6" width="86" height="48" rx="3" fill="#170E08" />
        <rect x="22" y="14" width="70" height="24" rx="3" fill="#FF8C00" />
        <polygon points="0,60 114,60 126,72 -12,72" fill="#D9D9D9" />
      </g>

      {/* Top-Center: Analytics Chart + Magnifying Glass */}
      <g transform="translate(302, 12)">
        <rect x="0" y="0" width="108" height="68" rx="10" fill="url(#smGlass)" stroke="#FFC107" strokeWidth="1.6" />
        {[14, 22, 30, 40].map((h, i) => (
          <rect key={i} x={14 + i * 16} y={54 - h} width="10" height={h} rx="2" fill="url(#smGold)" />
        ))}
        <circle cx="84" cy="30" r="12" stroke="#FFC107" strokeWidth="3" />
        <line x1="92" y1="38" x2="100" y2="46" stroke="#FFC107" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Top-Right: Glowing AI Processor Chip */}
      <g transform="translate(534, 62)">
        <rect x="-32" y="-32" width="64" height="64" rx="10" fill="url(#smGold)" />
        <rect x="-26" y="-26" width="52" height="52" rx="8" fill="#231209" />
        <text x="0" y="10" textAnchor="middle" fill="url(#smGold)" fontSize="24" fontWeight="900" fontFamily="system-ui, sans-serif">
          AI
        </text>
      </g>

      {/* Mid-Left: Microsoft 365 Cloud Card */}
      <g transform="translate(36, 126)">
        <rect x="0" y="0" width="96" height="72" rx="10" fill="url(#smGlass)" stroke="#FFC107" strokeWidth="1.6" />
        <path d="M22 46 C14 46 10 38 12 31 C14 24 22 20 29 22 C33 13 44 10 53 15 C61 13 70 19 72 28 C79 30 82 38 78 44 C76 47 72 48 67 48 H22 Z" fill="#FFF7EB" />
        <rect x="36" y="24" width="9" height="9" fill="#F25022" />
        <rect x="47" y="24" width="9" height="9" fill="#7FBA00" />
        <rect x="36" y="35" width="9" height="9" fill="#00A4EF" />
        <rect x="47" y="35" width="9" height="9" fill="#FFB900" />
      </g>

      {/* Mid-Right: Business Workflow Automation Gear Panel */}
      <g transform="translate(522, 162)">
        <rect x="0" y="0" width="106" height="76" rx="10" fill="url(#smGlass)" stroke="#FF8C00" strokeWidth="1.6" />
        <circle cx="53" cy="24" r="12" fill="url(#smGold)" />
        <path d="M53 36 V48 M28 48 H78" stroke="#FFC107" strokeWidth="2" />
        <rect x="18" y="48" width="22" height="14" rx="3" fill="#FF8C00" />
        <rect x="43" y="48" width="20" height="14" rx="3" fill="#FFC107" />
        <rect x="66" y="48" width="22" height="14" rx="3" fill="#FF6B00" />
      </g>

      {/* Lower-Left: Professional Email @ Envelope */}
      <g transform="translate(68, 266)">
        <rect x="0" y="0" width="96" height="64" rx="10" fill="url(#smGlass)" stroke="#FFC107" strokeWidth="1.6" />
        <rect x="16" y="14" width="64" height="38" rx="5" fill="url(#smGold)" />
        <circle cx="48" cy="33" r="10" fill="#24130D" />
        <text x="48" y="38" textAnchor="middle" fill="#FFC107" fontSize="14" fontWeight="900" fontFamily="system-ui, sans-serif">
          @
        </text>
      </g>

      {/* Bottom-Center: SOP Clipboard */}
      <g transform="translate(310, 316)">
        <rect x="0" y="6" width="76" height="86" rx="8" fill="#FFF7EB" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="24" y="0" width="28" height="12" rx="4" fill="url(#smGold)" />
        <text x="38" y="34" textAnchor="middle" fill="#24130D" fontSize="16" fontWeight="900" fontFamily="system-ui, sans-serif">
          SOP
        </text>
        <rect x="14" y="46" width="48" height="6" rx="3" fill="#FF8C00" />
        <rect x="14" y="58" width="40" height="6" rx="3" fill="#D4B499" />
        <rect x="14" y="70" width="46" height="6" rx="3" fill="#D4B499" />
      </g>

      {/* Lower-Right: Branding Typography & Palette */}
      <g transform="translate(476, 294)">
        <rect x="0" y="0" width="112" height="78" rx="10" fill="url(#smGlass)" stroke="#FFC107" strokeWidth="1.6" />
        <text x="36" y="42" textAnchor="middle" fill="#FFC107" fontSize="28" fontWeight="800" fontFamily="Georgia, serif">
          Aa
        </text>
        <rect x="14" y="54" width="16" height="12" rx="3" fill="#FF6B00" />
        <rect x="34" y="54" width="16" height="12" rx="3" fill="#FF8C00" />
        <rect x="54" y="54" width="16" height="12" rx="3" fill="#FFC107" />
        <rect x="74" y="54" width="16" height="12" rx="3" fill="#FFF3C4" />
      </g>
    </svg>
  );
}

/* CARD 1: Corporate website development */
export function SmCorpWebIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 240 135" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(18, 18)">
        <rect x="10" y="0" width="136" height="82" rx="8" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="18" y="8" width="120" height="66" rx="4" fill="#170E08" />
        <rect x="26" y="16" width="62" height="38" rx="4" fill="#FF8C00" />
        <polygon points="30,50 48,28 60,42 70,34 84,50" fill="#FFC107" />
        <rect x="94" y="18" width="38" height="10" rx="3" fill="#FFC107" />
        <rect x="94" y="34" width="32" height="6" rx="3" fill="#FFF3C4" fillOpacity="0.65" />
        <polygon points="0,82 156,82 172,98 -16,98" fill="#D9D9D9" />
      </g>
      <rect x="174" y="48" width="44" height="62" rx="7" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
      <rect x="180" y="56" width="32" height="22" rx="3" fill="#FF6B00" />
      <rect x="180" y="84" width="32" height="6" rx="3" fill="#FFC107" />
    </svg>
  );
}

/* CARD 2: SEO and digital marketing */
export function SmSeoIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="sm2Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <ellipse cx="90" cy="106" rx="68" ry="9" fill="#FF8C00" fillOpacity="0.2" />
      {[20, 32, 44, 58].map((h, i) => (
        <rect key={i} x={34 + i * 26} y={98 - h} width="18" height={h} rx="3" fill="url(#sm2Gold)" />
      ))}
      <path d="M36 66 L76 42 L116 20" stroke="#FFF3C4" strokeWidth="3" strokeLinecap="round" />
      <circle cx="116" cy="36" r="18" fill="#231209" stroke="url(#sm2Gold)" strokeWidth="4.5" />
      <line x1="128" y1="48" x2="144" y2="64" stroke="#FFC107" strokeWidth="5.5" strokeLinecap="round" />
    </svg>
  );
}

/* CARD 3: AI-enabled business solutions */
export function SmAiChipIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="sm3Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <g transform="translate(90, 60)">
        {[-22, 0, 22].map((p) => (
          <g key={p}>
            <rect x={p - 3} y="-48" width="6" height="12" rx="2" fill="url(#sm3Gold)" />
            <rect x={p - 3} y="36" width="6" height="12" rx="2" fill="url(#sm3Gold)" />
            <rect x="-48" y={p - 3} width="12" height="6" rx="2" fill="url(#sm3Gold)" />
            <rect x="36" y={p - 3} width="12" height="6" rx="2" fill="url(#sm3Gold)" />
          </g>
        ))}
        <rect x="-36" y="-36" width="72" height="72" rx="12" fill="url(#sm3Gold)" />
        <rect x="-30" y="-30" width="60" height="60" rx="9" fill="#231209" />
        <text x="0" y="11" textAnchor="middle" fill="url(#sm3Gold)" fontSize="28" fontWeight="900" fontFamily="system-ui, sans-serif">
          AI
        </text>
      </g>
    </svg>
  );
}

/* CARD 4: Business workflow automation */
export function SmAutomationIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 240 135" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="sm4Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <path d="M88 38 V60 M36 60 H140 M36 60 V78 M88 60 V78 M140 60 V78" stroke="#FFC107" strokeWidth="2.2" />
      <rect x="64" y="20" width="48" height="22" rx="5" fill="#FF8C00" stroke="#FFF3C4" />
      <rect x="18" y="78" width="38" height="24" rx="5" fill="#3B1D0C" stroke="#FFC107" />
      <rect x="70" y="78" width="38" height="24" rx="5" fill="#3B1D0C" stroke="#FFC107" />
      <g transform="translate(176, 74)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <rect key={deg} x="-5" y="-32" width="10" height="64" rx="3" fill="url(#sm4Gold)" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="22" fill="url(#sm4Gold)" />
        <circle cx="0" cy="0" r="10" fill="#231209" />
      </g>
    </svg>
  );
}

/* CARD 5: Microsoft 365 and cloud collaboration */
export function SmM365CloudIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 240 135" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Microsoft 365 style Cloud behind Laptop */}
      <g transform="translate(148, 46)">
        <path d="M-46 22 C-60 22 -68 10 -68 -2 C-68 -16 -58 -28 -44 -30 C-38 -48 -20 -60 0 -60 C24 -60 44 -44 48 -22 C64 -18 74 -6 74 8 C74 22 62 32 46 32 H-46 Z" fill="#FFF7EB" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="-18" y="-30" width="16" height="16" fill="#F25022" />
        <rect x="2" y="-30" width="16" height="16" fill="#7FBA00" />
        <rect x="-18" y="-10" width="16" height="16" fill="#00A4EF" />
        <rect x="2" y="-10" width="16" height="16" fill="#FFB900" />
      </g>
      <g transform="translate(26, 48)">
        <rect x="8" y="0" width="114" height="64" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="14" y="6" width="102" height="52" rx="4" fill="#170E08" />
        <circle cx="48" cy="28" r="6" fill="#FF8C00" />
        <circle cx="82" cy="28" r="6" fill="#FF8C00" />
        <circle cx="65" cy="23" r="8" fill="#FFC107" />
        <path d="M44 48 C44 38 86 38 86 48" fill="#FFC107" />
        <polygon points="0,64 130,64 144,76 -14,76" fill="#D9D9D9" />
      </g>
    </svg>
  );
}

/* CARD 6: Professional email management */
export function SmEmailCloudIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="sm6Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <g transform="translate(114, 56)">
        <path d="M-32 16 C-42 16 -48 8 -48 -2 C-48 -12 -40 -20 -30 -22 C-26 -36 -12 -44 2 -44 C18 -44 32 -32 34 -16 C46 -14 54 -4 54 6 C54 16 44 22 34 22 H-32 Z" fill="#FFF3E0" stroke="#FFC107" />
      </g>
      <g transform="translate(28, 34)">
        <rect x="0" y="0" width="96" height="62" rx="7" fill="url(#sm6Gold)" stroke="#FFF3C4" strokeWidth="1.5" />
        <path d="M3 3 L48 36 L93 3" stroke="#24130D" strokeWidth="3" fill="none" />
        <circle cx="48" cy="34" r="14" fill="#24130D" />
        <text x="48" y="40" textAnchor="middle" fill="#FFC107" fontSize="18" fontWeight="900" fontFamily="system-ui, sans-serif">
          @
        </text>
      </g>
    </svg>
  );
}

/* CARD 7: SOP development */
export function SmSopDocIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="sm7Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <ellipse cx="90" cy="104" rx="58" ry="10" fill="#2A150A" stroke="#FF8C00" />
      <g transform="translate(46, 12) rotate(-5)">
        <rect x="0" y="6" width="84" height="86" rx="8" fill="#FFF7EB" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="24" y="0" width="36" height="12" rx="4" fill="url(#sm7Gold)" />
        <text x="42" y="34" textAnchor="middle" fill="#24130D" fontSize="18" fontWeight="900" fontFamily="system-ui, sans-serif">
          SOP
        </text>
        {[46, 62, 76].map((y, i) => (
          <g key={i}>
            <rect x="14" y={y} width="10" height="10" rx="2.5" fill="#FF6B00" />
            <rect x="30" y={y + 2} width="38" height="5" rx="2.5" fill="#D4B499" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/* CARD 8: Branding and creative services */
export function SmBrandingIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="sm8Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <g transform="translate(22, 16)">
        <rect x="0" y="0" width="108" height="72" rx="8" fill="#2A150A" stroke="#FFC107" strokeWidth="1.8" />
        <text x="54" y="48" textAnchor="middle" fill="#FFC107" fontSize="34" fontWeight="800" fontFamily="Georgia, serif">
          Aa
        </text>
      </g>
      <g transform="translate(36, 78)">
        <rect x="0" y="0" width="76" height="26" rx="5" fill="#24130D" stroke="#FFC107" />
        <rect x="6" y="5" width="14" height="16" rx="2" fill="#FF6B00" />
        <rect x="23" y="5" width="14" height="16" rx="2" fill="#FF8C00" />
        <rect x="40" y="5" width="14" height="16" rx="2" fill="#FFC107" />
        <rect x="57" y="5" width="12" height="16" rx="2" fill="#FFF3C4" />
      </g>
      <g transform="translate(148, 44) rotate(28)">
        <rect x="0" y="0" width="10" height="52" rx="4" fill="url(#sm8Gold)" />
        <polygon points="0,52 10,52 5,64" fill="#FFF3C4" />
      </g>
    </svg>
  );
}

/* SECTION 3: Connected Small Business Ecosystem Illustration (7 connected elements around Central Storefront) */
export function SmConnectedEcosystemIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 1080 340" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="smEcoAura" cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0.46" />
          <stop offset="56%" stopColor="#FF6B00" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="smEcoGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="48%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>

      <ellipse cx="540" cy="180" rx="410" ry="150" fill="url(#smEcoAura)" />

      {/* Energy Rays radiating from Central Storefront Platform */}
      <path d="M540 180 Q380 112 224 88" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
      <path d="M540 180 L402 68" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
      <path d="M540 180 L674 68" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
      <path d="M540 180 Q700 112 856 96" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
      <path d="M540 192 H178" stroke="#FF8C00" strokeOpacity="0.72" strokeWidth="2" />
      <path d="M540 192 H902" stroke="#FF8C00" strokeOpacity="0.72" strokeWidth="2" />
      <path d="M540 210 L292 272" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
      <path d="M540 210 L788 272" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />

      {/* Central Illuminated Storefront on Circular Pedestal */}
      <ellipse cx="540" cy="252" rx="184" ry="34" fill="#1E1008" stroke="#FF8C00" strokeWidth="2" />
      <ellipse cx="540" cy="244" rx="148" ry="26" fill="#32180A" stroke="url(#smEcoGold)" strokeWidth="2.4" />
      <g transform="translate(442, 102)">
        <rect x="14" y="42" width="168" height="94" rx="8" fill="#2A150A" stroke="#FFC107" strokeWidth="2" />
        <rect x="30" y="64" width="54" height="70" rx="4" fill="#FFC107" fillOpacity="0.88" />
        <rect x="96" y="64" width="70" height="46" rx="4" fill="#FFF3C4" fillOpacity="0.86" />
        <polygon points="0,46 196,46 174,10 22,10" fill="#FF6B00" stroke="#FFF3C4" strokeWidth="1.5" />
        {[18, 48, 78, 108, 138, 168].map((x) => (
          <rect key={x} x={x} y="14" width="14" height="32" rx="2" fill="#FFF7EB" />
        ))}
        <circle cx="0" cy="126" r="14" fill="#65A30D" />
        <circle cx="196" cy="126" r="14" fill="#65A30D" />
      </g>

      {/* 1: Upper-Left Branding */}
      <g transform="translate(216, 76)">
        <ellipse cx="0" cy="36" rx="64" ry="14" fill="#231208" stroke="#FF8C00" strokeWidth="1.5" />
        <rect x="-34" y="-14" width="68" height="44" rx="6" fill="#2A150A" stroke="#FFC107" />
        <text x="0" y="14" textAnchor="middle" fill="#FFC107" fontSize="22" fontWeight="800" fontFamily="Georgia, serif">
          Aa
        </text>
      </g>

      {/* 2: Top-Center-Left Corporate Website Laptop */}
      <g transform="translate(396, 52)">
        <ellipse cx="0" cy="34" rx="62" ry="13" fill="#231208" stroke="#FF8C00" strokeWidth="1.5" />
        <rect x="-34" y="-16" width="68" height="42" rx="5" fill="#23130A" stroke="#FFC107" />
        <rect x="-26" y="-8" width="52" height="24" rx="3" fill="#FF8C00" />
        <polygon points="-40,26 40,26 48,34 -48,34" fill="#D9D9D9" />
      </g>

      {/* 3: Top-Center-Right SEO Dashboard */}
      <g transform="translate(674, 52)">
        <ellipse cx="0" cy="34" rx="62" ry="13" fill="#231208" stroke="#FF8C00" strokeWidth="1.5" />
        <rect x="-34" y="-16" width="68" height="44" rx="6" fill="#23130A" stroke="#FFC107" />
        {[12, 18, 24, 30].map((h, i) => (
          <rect key={i} x={-22 + i * 12} y={20 - h} width="8" height={h} rx="1.5" fill="url(#smEcoGold)" />
        ))}
      </g>

      {/* 4: Upper-Right AI Chip */}
      <g transform="translate(866, 84)">
        <ellipse cx="0" cy="36" rx="62" ry="14" fill="#231208" stroke="#FF8C00" strokeWidth="1.5" />
        <rect x="-24" y="-18" width="48" height="48" rx="8" fill="url(#smEcoGold)" />
        <rect x="-19" y="-13" width="38" height="38" rx="6" fill="#231209" />
        <text x="0" y="12" textAnchor="middle" fill="url(#smEcoGold)" fontSize="18" fontWeight="900" fontFamily="system-ui, sans-serif">
          AI
        </text>
      </g>

      {/* 5: Mid-Left M365 Cloud Collaboration */}
      <g transform="translate(174, 184)">
        <ellipse cx="0" cy="34" rx="66" ry="14" fill="#231208" stroke="#FF8C00" strokeWidth="1.5" />
        <path d="M-28 16 C-38 16 -44 8 -44 0 C-44 -10 -36 -18 -26 -20 C-22 -32 -10 -40 4 -40 C20 -40 34 -28 36 -14 C46 -12 54 -2 54 6 C54 14 44 20 34 20 H-28 Z" fill="#FFF7EB" stroke="#FFC107" />
        <rect x="-10" y="-14" width="9" height="9" fill="#F25022" />
        <rect x="1" y="-14" width="9" height="9" fill="#7FBA00" />
        <rect x="-10" y="-3" width="9" height="9" fill="#00A4EF" />
        <rect x="1" y="-3" width="9" height="9" fill="#FFB900" />
      </g>

      {/* 6: Mid-Right Workflow Automation Gear */}
      <g transform="translate(904, 186)">
        <ellipse cx="0" cy="34" rx="66" ry="14" fill="#231208" stroke="#FF8C00" strokeWidth="1.5" />
        <circle cx="0" cy="-6" r="16" fill="url(#smEcoGold)" />
        <circle cx="0" cy="-6" r="6" fill="#231209" />
        <rect x="-30" y="12" width="24" height="14" rx="3" fill="#FF8C00" />
        <rect x="6" y="12" width="24" height="14" rx="3" fill="#FFC107" />
      </g>

      {/* 7a: Bottom-Left Email Management */}
      <g transform="translate(292, 266)">
        <ellipse cx="0" cy="32" rx="60" ry="13" fill="#231208" stroke="#FF8C00" strokeWidth="1.5" />
        <rect x="-28" y="-10" width="56" height="36" rx="5" fill="url(#smEcoGold)" />
        <circle cx="0" cy="8" r="9" fill="#24130D" />
        <text x="0" y="12" textAnchor="middle" fill="#FFC107" fontSize="13" fontWeight="900" fontFamily="system-ui, sans-serif">
          @
        </text>
      </g>

      {/* 7b: Bottom-Right SOP Document */}
      <g transform="translate(788, 266)">
        <ellipse cx="0" cy="32" rx="60" ry="13" fill="#231208" stroke="#FF8C00" strokeWidth="1.5" />
        <rect x="-24" y="-18" width="48" height="46" rx="5" fill="#FFF7EB" stroke="#FFC107" />
        <text x="0" y="2" textAnchor="middle" fill="#24130D" fontSize="12" fontWeight="900" fontFamily="system-ui, sans-serif">
          SOP
        </text>
        <rect x="-14" y="10" width="28" height="4" rx="2" fill="#FF8C00" />
        <rect x="-14" y="18" width="22" height="4" rx="2" fill="#D4B499" />
      </g>
    </svg>
  );
}

/* SECTION 4: Final Small Business Storefront Scene */
export function SmFinalStorefrontIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 600 285" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="smFinAura" cx="50%" cy="56%" r="48%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0.5" />
          <stop offset="48%" stopColor="#FF6B00" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="smFinGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="48%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>

      <ellipse cx="310" cy="156" rx="260" ry="125" fill="url(#smFinAura)" />

      {/* Glowing Circular Platform */}
      <ellipse cx="312" cy="236" rx="236" ry="34" fill="#1E1008" stroke="#FF8C00" strokeWidth="2" />
      <ellipse cx="312" cy="228" rx="194" ry="25" fill="#32180A" stroke="url(#smFinGold)" strokeWidth="2.4" />
      <ellipse cx="312" cy="223" rx="140" ry="15" fill="#FFC107" fillOpacity="0.28" />

      {/* Website Laptop Left */}
      <g transform="translate(88, 128)">
        <rect x="6" y="0" width="98" height="62" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
        <rect x="12" y="6" width="86" height="50" rx="4" fill="#170E08" />
        <rect x="18" y="12" width="74" height="28" rx="3" fill="#FF8C00" />
        <polygon points="0,62 110,62 122,74 -12,74" fill="#D9D9D9" />
      </g>

      {/* Central Small-Business Storefront */}
      <g transform="translate(212, 74)">
        <rect x="14" y="44" width="174" height="104" rx="8" fill="#2A150A" stroke="#FFC107" strokeWidth="2" />
        <rect x="30" y="68" width="58" height="78" rx="4" fill="#FFC107" fillOpacity="0.88" />
        <rect x="100" y="68" width="74" height="50" rx="4" fill="#FFF3C4" fillOpacity="0.86" />
        <polygon points="0,48 202,48 180,10 22,10" fill="#FF6B00" stroke="#FFF3C4" strokeWidth="1.6" />
        {[18, 48, 78, 108, 138, 168].map((x) => (
          <rect key={x} x={x} y="14" width="14" height="34" rx="2" fill="#FFF7EB" />
        ))}
        <circle cx="-6" cy="138" r="16" fill="#65A30D" />
        <circle cx="206" cy="138" r="16" fill="#65A30D" />
      </g>

      {/* Analytics Dashboard Upper Right */}
      <g transform="translate(428, 92)">
        <rect x="0" y="0" width="96" height="66" rx="8" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
        {[14, 22, 30, 40].map((h, i) => (
          <rect key={i} x={14 + i * 18} y={54 - h} width="12" height={h} rx="2" fill="url(#smFinGold)" />
        ))}
      </g>

      {/* M365 Cloud Collaboration Lower Right */}
      <g transform="translate(458, 178)">
        <path d="M-32 16 C-42 16 -48 8 -48 -2 C-48 -12 -40 -20 -30 -22 C-26 -34 -12 -42 2 -42 C18 -42 32 -30 34 -14 C46 -12 52 -2 52 6 C52 14 44 20 34 20 H-32 Z" fill="#FFF7EB" stroke="#FFC107" />
        <rect x="-12" y="-14" width="10" height="10" fill="#F25022" />
        <rect x="0" y="-14" width="10" height="10" fill="#7FBA00" />
        <rect x="-12" y="-2" width="10" height="10" fill="#00A4EF" />
        <rect x="0" y="-2" width="10" height="10" fill="#FFB900" />
      </g>
    </svg>
  );
}
