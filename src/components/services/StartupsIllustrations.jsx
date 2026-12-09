export function SuHeroIllustration({ logoSrc, className = '' }) {
  return (
    <div className={`flt-su-hero-illus-wrap ${className}`}>
      <svg viewBox="0 0 660 430" className="flt-su-hero-svg-canvas" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="suHeroAura" cx="50%" cy="54%" r="48%">
            <stop offset="0%" stopColor="#FFC107" stopOpacity="0.48" />
            <stop offset="48%" stopColor="#FF6B00" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#151515" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="suGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF3C4" />
            <stop offset="46%" stopColor="#FFC107" />
            <stop offset="100%" stopColor="#FF6B00" />
          </linearGradient>
          <linearGradient id="suGlass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5C2D12" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#1B0F09" stopOpacity="0.94" />
          </linearGradient>
        </defs>

        <ellipse cx="340" cy="224" rx="290" ry="185" fill="url(#suHeroAura)" />

        {/* Energy Connections to Central Rocket */}
        <path d="M138 92 Q226 142 292 192" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
        <path d="M276 80 L312 164" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
        <path d="M518 90 Q432 140 380 188" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
        <path d="M126 210 H272" stroke="#FF8C00" strokeOpacity="0.72" strokeWidth="2" />
        <path d="M538 202 H406" stroke="#FF8C00" strokeOpacity="0.72" strokeWidth="2" />
        <path d="M168 332 L286 286" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
        <path d="M500 332 L396 286" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />

        {/* Central Glowing Circular Platform */}
        <ellipse cx="342" cy="310" rx="134" ry="28" fill="#1E1008" stroke="#FF8C00" strokeWidth="2" />
        <ellipse cx="342" cy="301" rx="106" ry="21" fill="#32180A" stroke="url(#suGold)" strokeWidth="2.4" />
        <ellipse cx="342" cy="296" rx="74" ry="13" fill="#FFC107" fillOpacity="0.3" />

        {/* Rocket Smoke & Launch Glow */}
        <ellipse cx="342" cy="274" rx="54" ry="16" fill="#FFF3C4" fillOpacity="0.72" />
        <ellipse cx="322" cy="278" rx="22" ry="12" fill="#FFE0B2" />
        <ellipse cx="362" cy="278" rx="22" ry="12" fill="#FFE0B2" />

        {/* Central Launching Golden Rocket */}
        <g transform="translate(342, 166) rotate(12)">
          <ellipse cx="0" cy="0" rx="28" ry="68" fill="#FFF7EB" stroke="#FF6B00" strokeWidth="3" />
          <path d="M0 -68 L22 -28 H-22 Z" fill="url(#suGold)" />
          <polygon points="-24,30 -44,60 -18,52" fill="#FF6B00" />
          <polygon points="24,30 44,60 18,52" fill="#FF6B00" />
          <circle cx="0" cy="-10" r="12" fill="#FF8C00" stroke="#FFF3C4" strokeWidth="3" />
          <path d="M-12 66 L0 98 L12 66 Z" fill="#FFC107" />
        </g>

        {/* Top-Left: Startup Website Laptop */}
        <g transform="translate(56, 36)">
          <rect x="8" y="0" width="98" height="62" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
          <rect x="14" y="6" width="86" height="50" rx="3" fill="#170E08" />
          <rect x="20" y="12" width="74" height="22" rx="3" fill="#FF8C00" />
          <rect x="20" y="38" width="34" height="12" rx="2" fill="#FFC107" />
          <polygon points="0,62 114,62 126,74 -12,74" fill="#D9D9D9" />
        </g>

        {/* Top-Center: Brand Card */}
        <g transform="translate(206, 20)">
          <rect x="0" y="0" width="90" height="72" rx="10" fill="url(#suGlass)" stroke="#FFC107" strokeWidth="1.6" />
          <text x="45" y="48" textAnchor="middle" fill="#FFF3C4" fontSize="11" fontWeight="800" fontFamily="system-ui, sans-serif">
            BRAND
          </text>
          <rect x="14" y="56" width="14" height="7" rx="2" fill="#FF6B00" />
          <rect x="31" y="56" width="14" height="7" rx="2" fill="#FF8C00" />
          <rect x="48" y="56" width="14" height="7" rx="2" fill="#FFC107" />
          <rect x="65" y="56" width="12" height="7" rx="2" fill="#FFF3C4" />
        </g>

        {/* Top-Right: Email Laptop */}
        <g transform="translate(492, 34)">
          <rect x="8" y="0" width="98" height="62" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
          <rect x="30" y="14" width="54" height="34" rx="4" fill="url(#suGold)" />
          <path d="M32 16 L57 32 L82 16" stroke="#24130D" strokeWidth="2.2" fill="none" />
          <polygon points="0,62 114,62 126,74 -12,74" fill="#D9D9D9" />
        </g>

        {/* Mid-Left: SEO Analytics Panel */}
        <g transform="translate(36, 152)">
          <rect x="0" y="0" width="106" height="74" rx="10" fill="url(#suGlass)" stroke="#FF9800" strokeWidth="1.6" />
          <text x="14" y="24" fill="#FFF3C4" fontSize="14" fontWeight="800" fontFamily="system-ui, sans-serif">
            SEO
          </text>
          {[14, 22, 30, 40].map((h, i) => (
            <rect key={i} x={16 + i * 20} y={64 - h} width="12" height={h} rx="2" fill="url(#suGold)" />
          ))}
        </g>

        {/* Mid-Right: AI Processor Chip */}
        <g transform="translate(556, 184)">
          <rect x="-32" y="-32" width="64" height="64" rx="10" fill="url(#suGold)" />
          <rect x="-26" y="-26" width="52" height="52" rx="8" fill="#231209" />
          <text x="0" y="10" textAnchor="middle" fill="url(#suGold)" fontSize="24" fontWeight="900" fontFamily="system-ui, sans-serif">
            AI
          </text>
        </g>

        {/* Bottom-Left: Automation Gear Laptop */}
        <g transform="translate(78, 286)">
          <rect x="6" y="0" width="98" height="58" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
          <circle cx="55" cy="29" r="14" fill="url(#suGold)" />
          <polygon points="0,58 110,58 122,68 -12,68" fill="#D9D9D9" />
        </g>

        {/* Bottom-Right: Setup Checklist + Bars */}
        <g transform="translate(476, 288)">
          <rect x="0" y="0" width="114" height="66" rx="10" fill="url(#suGlass)" stroke="#FFC107" strokeWidth="1.6" />
          <rect x="12" y="12" width="38" height="42" rx="4" fill="#FFF7EB" />
          <rect x="18" y="20" width="24" height="5" rx="2" fill="#FF6B00" />
          <rect x="18" y="30" width="20" height="5" rx="2" fill="#D4B499" />
          {[16, 26, 36].map((h, i) => (
            <rect key={i} x={60 + i * 16} y={54 - h} width="10" height={h} rx="2" fill="url(#suGold)" />
          ))}
        </g>
      </svg>

      {logoSrc && (
        <div className="flt-su-hero-pedestal-emblem">
          <img src={logoSrc} alt="Faithandlifetech" className="flt-su-hero-pedestal-logo" />
        </div>
      )}
    </div>
  );
}

/* CARD 1: Startup website development */
export function SuWebDevIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 240 135" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(18, 18)">
        <rect x="10" y="0" width="136" height="82" rx="8" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="18" y="8" width="120" height="66" rx="4" fill="#170E08" />
        <text x="30" y="22" fill="#FFF3C4" fontSize="9" fontWeight="800" fontFamily="system-ui, sans-serif">
          STARTUP
        </text>
        <rect x="26" y="28" width="60" height="34" rx="4" fill="#FF8C00" />
        <polygon points="30,58 46,38 58,50 68,42 82,58" fill="#FFC107" />
        <rect x="92" y="28" width="38" height="12" rx="3" fill="#FFC107" />
        <rect x="92" y="46" width="38" height="14" rx="3" fill="#3B1D0C" stroke="#FFC107" />
        <polygon points="0,82 156,82 172,98 -16,98" fill="#D9D9D9" />
      </g>
      <rect x="174" y="48" width="44" height="62" rx="7" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
      <rect x="180" y="56" width="32" height="22" rx="3" fill="#FF6B00" />
      <rect x="180" y="84" width="32" height="6" rx="3" fill="#FFC107" />
    </svg>
  );
}

/* CARD 2: Brand identity and logo design */
export function SuBrandIllus({ logoSrc, className = '' }) {
  return (
    <div className={`flt-su-card-illus-box ${className}`}>
      <svg viewBox="0 0 240 135" className="flt-su-card-svg" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g transform="translate(38, 16)">
          <rect x="0" y="0" width="126" height="82" rx="9" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
          <path d="M18 30 H108 M18 52 H108 M63 14 V68" stroke="#FF8C00" strokeOpacity="0.24" />
        </g>
        {/* Palette Swatches */}
        <g transform="translate(22, 82)">
          <rect x="0" y="0" width="76" height="32" rx="6" fill="#2A150A" stroke="#FFC107" />
          <rect x="8" y="7" width="14" height="18" rx="3" fill="#FF6B00" />
          <rect x="25" y="7" width="14" height="18" rx="3" fill="#FF8C00" />
          <rect x="42" y="7" width="14" height="18" rx="3" fill="#FFC107" />
          <rect x="59" y="7" width="10" height="18" rx="2" fill="#FFF3C4" />
        </g>
        <text x="192" y="108" textAnchor="middle" fill="#FFC107" fontSize="34" fontWeight="800" fontFamily="Georgia, serif">
          Aa
        </text>
      </svg>
      {logoSrc && <img src={logoSrc} alt="" aria-hidden="true" className="flt-su-brand-card-logo" />}
    </div>
  );
}

/* CARD 3: Professional business email */
export function SuEmailIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 240 135" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="su3Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <ellipse cx="110" cy="116" rx="82" ry="12" fill="#2A150A" stroke="#FF8C00" strokeOpacity="0.65" />
      <g transform="translate(152, 66)">
        <path d="M-42 22 C-56 22 -64 10 -64 -2 C-64 -16 -54 -28 -40 -30 C-34 -48 -18 -60 2 -60 C24 -60 44 -44 46 -24 C62 -20 72 -8 72 6 C72 20 62 30 46 30 H-42 Z" fill="#FFF3E0" stroke="#FFC107" strokeWidth="1.8" />
      </g>
      <g transform="translate(46, 36)">
        <rect x="0" y="0" width="114" height="72" rx="8" fill="url(#su3Gold)" stroke="#FFF3C4" strokeWidth="1.6" />
        <path d="M4 4 L57 42 L110 4" stroke="#24130D" strokeWidth="3.5" fill="none" />
        <circle cx="57" cy="40" r="16" fill="#24130D" />
        <text x="57" y="47" textAnchor="middle" fill="#FFC107" fontSize="20" fontWeight="900" fontFamily="system-ui, sans-serif">
          @
        </text>
      </g>
    </svg>
  );
}

/* CARD 4: Digital marketing and SEO */
export function SuSeoIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 240 135" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="su4Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <g transform="translate(18, 56) rotate(-14)">
        <polygon points="10,18 58,0 58,44 10,28" fill="url(#su4Gold)" />
        <rect x="0" y="18" width="12" height="10" rx="3" fill="#FF6B00" />
      </g>
      <g transform="translate(64, 18)">
        <rect x="8" y="0" width="136" height="82" rx="8" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="16" y="8" width="120" height="66" rx="4" fill="#170E08" />
        {[16, 26, 36, 48].map((h, i) => (
          <rect key={i} x={72 + i * 15} y={66 - h} width="10" height={h} rx="2" fill="url(#su4Gold)" />
        ))}
        <circle cx="48" cy="36" r="18" fill="#2A150A" stroke="#FFC107" strokeWidth="3.5" />
        <text x="48" y="40" textAnchor="middle" fill="#FFF3C4" fontSize="11" fontWeight="800" fontFamily="system-ui, sans-serif">
          SEO
        </text>
        <line x1="60" y1="48" x2="72" y2="60" stroke="#FFC107" strokeWidth="4.5" strokeLinecap="round" />
        <polygon points="0,82 152,82 168,98 -16,98" fill="#D9D9D9" />
      </g>
    </svg>
  );
}

/* CARD 5: AI productivity tools */
export function SuAiChipIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="su5Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <g transform="translate(90, 60)">
        {[-22, 0, 22].map((p) => (
          <g key={p}>
            <rect x={p - 3} y="-48" width="6" height="12" rx="2" fill="url(#su5Gold)" />
            <rect x={p - 3} y="36" width="6" height="12" rx="2" fill="url(#su5Gold)" />
            <rect x="-48" y={p - 3} width="12" height="6" rx="2" fill="url(#su5Gold)" />
            <rect x="36" y={p - 3} width="12" height="6" rx="2" fill="url(#su5Gold)" />
          </g>
        ))}
        <rect x="-36" y="-36" width="72" height="72" rx="12" fill="url(#su5Gold)" />
        <rect x="-30" y="-30" width="60" height="60" rx="9" fill="#231209" />
        <text x="0" y="11" textAnchor="middle" fill="url(#su5Gold)" fontSize="28" fontWeight="900" fontFamily="system-ui, sans-serif">
          AI
        </text>
      </g>
    </svg>
  );
}

/* CARD 6: Business process automation */
export function SuAutomationIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="su6Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <path d="M90 48 V68 M36 68 H144 M36 68 V82 M90 68 V82 M144 68 V82" stroke="#FFC107" strokeWidth="2" />
      <g transform="translate(90, 36)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <rect key={deg} x="-4" y="-22" width="8" height="44" rx="2" fill="url(#su6Gold)" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="15" fill="url(#su6Gold)" />
        <circle cx="0" cy="0" r="6" fill="#231209" />
      </g>
      {[18, 72, 126].map((x, i) => (
        <rect key={i} x={x} y="82" width="36" height="22" rx="5" fill="#3B1D0C" stroke="#FFC107" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

/* CARD 7: Digital business setup consulting */
export function SuConsultingIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="su7Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <g transform="translate(36, 14) rotate(-5)">
        <rect x="0" y="6" width="70" height="86" rx="8" fill="#FFF7EB" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="20" y="0" width="30" height="12" rx="4" fill="url(#su7Gold)" />
        {[24, 44, 64].map((y, idx) => (
          <g key={idx}>
            <rect x="12" y={y} width="12" height="12" rx="3" fill="#FF6B00" />
            <rect x="30" y={y + 3} width="28" height="6" rx="3" fill="#D4B499" />
          </g>
        ))}
      </g>
      {/* Strategy Chess Pawn */}
      <g transform="translate(138, 68)">
        <circle cx="0" cy="-16" r="10" fill="url(#su7Gold)" />
        <polygon points="-8,-4 8,-4 14,24 -14,24" fill="url(#su7Gold)" />
        <rect x="-18" y="24" width="36" height="8" rx="4" fill="#FF8C00" />
      </g>
    </svg>
  );
}

/* SECTION 4: Final Globe + Rocket Composition */
export function SuFinalGlobeRocketIllus({ logoSrc, className = '' }) {
  return (
    <div className={`flt-su-final-illus-wrap ${className}`}>
      <svg viewBox="0 0 600 300" className="flt-su-final-svg-canvas" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="suFinAura" cx="52%" cy="56%" r="48%">
            <stop offset="0%" stopColor="#FFC107" stopOpacity="0.52" />
            <stop offset="48%" stopColor="#FF6B00" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#151515" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="suFinGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF3C4" />
            <stop offset="48%" stopColor="#FFC107" />
            <stop offset="100%" stopColor="#FF6B00" />
          </linearGradient>
        </defs>

        <ellipse cx="312" cy="164" rx="260" ry="130" fill="url(#suFinAura)" />

        {/* Glowing Circular Base Platform */}
        <ellipse cx="312" cy="248" rx="224" ry="34" fill="#1E1008" stroke="#FF8C00" strokeWidth="2" />
        <ellipse cx="312" cy="240" rx="184" ry="26" fill="#32180A" stroke="url(#suFinGold)" strokeWidth="2.4" />
        <ellipse cx="312" cy="235" rx="134" ry="16" fill="#FFC107" fillOpacity="0.28" />

        {/* Glowing Digital Network Globe behind Rocket */}
        <g transform="translate(306, 122)">
          <circle cx="0" cy="0" r="88" fill="#2B150A" stroke="url(#suFinGold)" strokeWidth="2.6" />
          <ellipse cx="0" cy="0" rx="44" ry="88" stroke="#FFC107" strokeOpacity="0.55" strokeWidth="1.5" />
          <ellipse cx="0" cy="0" rx="88" ry="28" stroke="#FF8C00" strokeOpacity="0.55" strokeWidth="1.5" />
        </g>

        {/* Startup Laptop Left */}
        <g transform="translate(128, 126)">
          <rect x="8" y="0" width="124" height="78" rx="7" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
          <rect x="16" y="8" width="108" height="62" rx="4" fill="#170E08" />
          <rect x="24" y="16" width="92" height="34" rx="4" fill="#FF8C00" />
          <polygon points="0,78 140,78 156,92 -16,92" fill="#D9D9D9" />
        </g>

        {/* Golden Launching Rocket Center Foreground */}
        <g transform="translate(316, 148) rotate(24)">
          <ellipse cx="0" cy="0" rx="24" ry="62" fill="#FFF7EB" stroke="#FF6B00" strokeWidth="3" />
          <path d="M0 -62 L20 -26 H-20 Z" fill="url(#suFinGold)" />
          <polygon points="-22,28 -40,56 -16,48" fill="#FF6B00" />
          <polygon points="22,28 40,56 16,48" fill="#FF6B00" />
          <circle cx="0" cy="-10" r="10" fill="#FF8C00" stroke="#FFF3C4" strokeWidth="2.5" />
          <path d="M-10 60 L0 88 L10 60 Z" fill="#FFC107" />
        </g>

        {/* Brand Identity Card Top-Right */}
        <g transform="translate(396, 86)">
          <rect x="0" y="0" width="84" height="70" rx="9" fill="#2A150A" stroke="#FFC107" strokeWidth="1.8" />
          <text x="42" y="58" textAnchor="middle" fill="#FFF3C4" fontSize="11" fontWeight="800" fontFamily="system-ui, sans-serif">
            BRAND
          </text>
        </g>

        {/* Envelope Foreground Left */}
        <g transform="translate(106, 174)">
          <rect x="0" y="0" width="66" height="44" rx="6" fill="url(#suFinGold)" stroke="#FFF3C4" strokeWidth="1.4" />
          <path d="M2 2 L33 25 L64 2" stroke="#24130D" strokeWidth="2.6" fill="none" />
          <circle cx="33" cy="24" r="10" fill="#24130D" />
          <text x="33" y="29" textAnchor="middle" fill="#FFC107" fontSize="14" fontWeight="900" fontFamily="system-ui, sans-serif">
            @
          </text>
        </g>

        {/* AI Chip Right */}
        <g transform="translate(414, 198)">
          <rect x="-26" y="-26" width="52" height="52" rx="9" fill="url(#suFinGold)" />
          <rect x="-21" y="-21" width="42" height="42" rx="7" fill="#231209" />
          <text x="0" y="8" textAnchor="middle" fill="url(#suFinGold)" fontSize="20" fontWeight="900" fontFamily="system-ui, sans-serif">
            AI
          </text>
        </g>

        {/* Automation Gear Far Right */}
        <g transform="translate(486, 186)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <rect key={deg} x="-4" y="-22" width="8" height="44" rx="2" fill="url(#suFinGold)" transform={`rotate(${deg})`} />
          ))}
          <circle cx="0" cy="0" r="15" fill="url(#suFinGold)" />
          <circle cx="0" cy="0" r="6" fill="#231209" />
        </g>
      </svg>

      {logoSrc && <img src={logoSrc} alt="" aria-hidden="true" className="flt-su-fin-brand-logo" />}
    </div>
  );
}
