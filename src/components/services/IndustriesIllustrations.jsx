export function IndHeroEcosystemIllustration({ logoSrc, className = '' }) {
  return (
    <div className={`flt-in-hero-illus-wrap ${className}`}>
      <svg viewBox="0 0 660 410" className="flt-in-hero-svg-canvas" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="inHeroAura" cx="50%" cy="54%" r="48%">
            <stop offset="0%" stopColor="#FFC107" stopOpacity="0.46" />
            <stop offset="48%" stopColor="#FF6B00" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#151515" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="inGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF3C4" />
            <stop offset="46%" stopColor="#FFC107" />
            <stop offset="100%" stopColor="#FF6B00" />
          </linearGradient>
        </defs>

        <ellipse cx="330" cy="215" rx="300" ry="185" fill="url(#inHeroAura)" />

        {/* Network Lines linking 5 categories to Central FaithAndLifeTech Symbol */}
        <path d="M126 112 Q220 156 276 196" stroke="#FFC107" strokeOpacity="0.78" strokeWidth="2.2" />
        <path d="M332 106 V152" stroke="#FFC107" strokeOpacity="0.78" strokeWidth="2.2" />
        <path d="M536 116 Q442 158 386 196" stroke="#FFC107" strokeOpacity="0.78" strokeWidth="2.2" />
        <path d="M148 310 Q228 272 280 242" stroke="#FF8C00" strokeOpacity="0.78" strokeWidth="2.2" />
        <path d="M526 310 Q440 272 382 242" stroke="#FF8C00" strokeOpacity="0.78" strokeWidth="2.2" />

        {/* Central Glowing Circular Pedestal */}
        <ellipse cx="330" cy="264" rx="108" ry="24" fill="#1E1008" stroke="#FF8C00" strokeWidth="2" />
        <ellipse cx="330" cy="256" rx="86" ry="17" fill="#32180A" stroke="url(#inGold)" strokeWidth="2.2" />
        <ellipse cx="330" cy="252" rx="58" ry="10" fill="#FFC107" fillOpacity="0.28" />

        {/* 1. Top-Left Pedestal: Startup Rocket + Laptop */}
        <g transform="translate(114, 96)">
          <ellipse cx="0" cy="36" rx="78" ry="16" fill="#231208" stroke="#FF8C00" strokeWidth="1.6" />
          <rect x="-44" y="-18" width="54" height="36" rx="4" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
          <polygon points="-50,18 16,18 24,26 -58,26" fill="#D9D9D9" />
          <g transform="translate(26, -10) rotate(22)">
            <ellipse cx="0" cy="0" rx="13" ry="28" fill="#FFF7EB" stroke="#FF6B00" strokeWidth="2" />
            <path d="M0 -28 L10 -10 H-10 Z" fill="#FF6B00" />
            <circle cx="0" cy="-2" r="5" fill="#FFC107" />
          </g>
        </g>

        {/* 2. Top-Center Pedestal: Small Business Storefront + Chart */}
        <g transform="translate(332, 68)">
          <ellipse cx="0" cy="40" rx="84" ry="16" fill="#231208" stroke="#FF8C00" strokeWidth="1.6" />
          <rect x="-46" y="-8" width="52" height="36" rx="4" fill="#2B150A" stroke="#FFC107" />
          <polygon points="-50,-6 10,-6 4,-20 -44,-20" fill="#FF6B00" />
          {[0, 14, 28, 42].map((x) => (
            <rect key={x} x={-45 + x} y="-18" width="8" height="12" rx="2" fill="#FFF3C4" />
          ))}
          <rect x="16" y="-8" width="38" height="34" rx="4" fill="#1D0F08" stroke="#FFC107" />
          {[10, 16, 22].map((h, i) => (
            <rect key={i} x={22 + i * 10} y={22 - h} width="6" height={h} rx="1.5" fill="url(#inGold)" />
          ))}
        </g>

        {/* 3. Top-Right Pedestal: Professional Laptop Profile + Briefcase */}
        <g transform="translate(540, 96)">
          <ellipse cx="0" cy="36" rx="82" ry="16" fill="#231208" stroke="#FF8C00" strokeWidth="1.6" />
          <rect x="-48" y="-20" width="60" height="40" rx="5" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
          <circle cx="-26" cy="-4" r="6" fill="#FFC107" />
          <rect x="-14" y="-8" width="18" height="4" rx="2" fill="#FFF3C4" />
          <polygon points="-54,20 18,20 26,28 -62,28" fill="#D9D9D9" />
          <rect x="20" y="-2" width="34" height="26" rx="4" fill="url(#inGold)" />
          <path d="M30 -2 V-8 H44 V-2" stroke="#FFF3C4" strokeWidth="2.5" fill="none" />
        </g>

        {/* 4. Bottom-Left Pedestal: Educational Institution + Cap + Video */}
        <g transform="translate(124, 294)">
          <ellipse cx="0" cy="40" rx="92" ry="18" fill="#231208" stroke="#FF8C00" strokeWidth="1.6" />
          {/* Classical Building */}
          <rect x="-48" y="-6" width="64" height="36" fill="#FFF3E0" stroke="#FFC107" />
          <polygon points="-54,-6 22,-6 -16,-24" fill="#FF8C00" />
          {[-38, -22, -6, 6].map((x) => (
            <rect key={x} x={x} y="0" width="6" height="28" fill="#E6C39C" />
          ))}
          {/* Graduation Cap on Top */}
          <polygon points="-16,-38 10,-28 -16,-18 -42,-28" fill="#24130D" stroke="#FFC107" />
          {/* Video Screen */}
          <rect x="24" y="0" width="38" height="28" rx="4" fill="#FF6B00" stroke="#FFF3C4" />
          <polygon points="39,8 51,14 39,20" fill="#FFF3C4" />
        </g>

        {/* 5. Bottom-Right Pedestal: Enterprise Commercial Buildings + Cloud */}
        <g transform="translate(534, 294)">
          <ellipse cx="0" cy="40" rx="92" ry="18" fill="#231208" stroke="#FF8C00" strokeWidth="1.6" />
          <rect x="-46" y="-26" width="24" height="58" rx="3" fill="#3B2313" stroke="#FFC107" />
          <rect x="-18" y="-38" width="28" height="70" rx="3" fill="#4D2D18" stroke="#FFC107" />
          <rect x="14" y="-18" width="22" height="50" rx="3" fill="#3B2313" stroke="#FF8C00" />
          {/* Mini Cloud Card */}
          <rect x="26" y="4" width="42" height="28" rx="5" fill="#24130D" stroke="#FFC107" />
          <path d="M36 22 C33 22 31 19 32 16 C33 13 37 12 40 13 C42 10 47 10 49 13 C52 13 54 16 53 19 C53 21 51 22 49 22 Z" fill="url(#inGold)" />
        </g>
      </svg>

      {/* Genuine FaithAndLifeTech Brand Symbol at Center */}
      {logoSrc && (
        <div className="flt-in-hero-center-emblem">
          <img src={logoSrc} alt="Faithandlifetech" className="flt-in-hero-center-logo" />
        </div>
      )}
    </div>
  );
}

/* CARD 1: Startups & Entrepreneurs */
export function IndStartupsRocketIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 240 135" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="in1Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <ellipse cx="122" cy="118" rx="90" ry="12" fill="#FF8C00" fillOpacity="0.2" />
      <g transform="translate(24, 34)">
        <rect x="10" y="0" width="112" height="68" rx="7" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="18" y="8" width="96" height="52" rx="4" fill="#170E08" />
        <circle cx="66" cy="30" r="14" stroke="#FFC107" strokeWidth="2.5" />
        <polygon points="0,68 132,68 146,82 -14,82" fill="#D9D9D9" />
      </g>
      {/* Golden Launching Rocket */}
      <g transform="translate(164, 58) rotate(24)">
        <ellipse cx="0" cy="0" rx="18" ry="42" fill="#FFF7EB" stroke="#FF6B00" strokeWidth="2.5" />
        <path d="M0 -42 L14 -16 H-14 Z" fill="url(#in1Gold)" />
        <polygon points="-16,18 -28,36 -12,32" fill="#FF6B00" />
        <polygon points="16,18 28,36 12,32" fill="#FF6B00" />
        <circle cx="0" cy="-4" r="7" fill="#FF8C00" stroke="#FFF3C4" strokeWidth="2" />
      </g>
    </svg>
  );
}

/* CARD 2: Small & Medium Businesses */
export function IndSmeStorefrontIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 240 135" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="in2Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      {/* Storefront Building */}
      <g transform="translate(22, 22)">
        <rect x="6" y="28" width="102" height="68" rx="6" fill="#2A150A" stroke="#FFC107" strokeWidth="1.8" />
        <polygon points="-4,30 118,30 104,4 10,4" fill="#FF6B00" stroke="#FFF3C4" strokeOpacity="0.6" />
        {[12, 38, 64, 90].map((x) => (
          <rect key={x} x={x} y="8" width="12" height="22" rx="2" fill="#FFF3C4" fillOpacity="0.9" />
        ))}
        <rect x="22" y="48" width="32" height="48" rx="3" fill="#FFC107" fillOpacity="0.85" />
        <rect x="64" y="48" width="32" height="28" rx="3" fill="#FFF3C4" fillOpacity="0.85" />
      </g>
      {/* Analytics Growth Dashboard */}
      <g transform="translate(142, 46)">
        <rect x="0" y="0" width="76" height="58" rx="7" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
        {[14, 22, 30, 40].map((h, i) => (
          <rect key={i} x={12 + i * 14} y={48 - h} width="9" height={h} rx="2" fill="url(#in2Gold)" />
        ))}
        <path d="M12 32 L34 20 L58 10" stroke="#FFF3C4" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/* CARD 3: Professionals & Consultants */
export function IndProfessionalsLaptopIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 210 135" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="in3Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <g transform="translate(18, 22)">
        <rect x="8" y="0" width="114" height="74" rx="7" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="16" y="8" width="98" height="58" rx="4" fill="#180E08" />
        <circle cx="42" cy="30" r="10" fill="url(#in3Gold)" />
        <path d="M26 52 C26 42 58 42 58 52" fill="#FF8C00" />
        <rect x="66" y="24" width="38" height="6" rx="3" fill="#FFF3C4" fillOpacity="0.7" />
        <rect x="66" y="36" width="28" height="5" rx="2.5" fill="#FFC107" fillOpacity="0.65" />
        <polygon points="0,74 130,74 144,88 -14,88" fill="#D9D9D9" />
      </g>
      {/* Golden Briefcase */}
      <g transform="translate(132, 62)">
        <path d="M18 10 V0 H42 V10" stroke="#FFF3C4" strokeWidth="3.5" fill="none" />
        <rect x="0" y="10" width="60" height="44" rx="7" fill="url(#in3Gold)" stroke="#FFF3C4" strokeWidth="1.5" />
        <rect x="24" y="24" width="12" height="8" rx="2" fill="#24130D" />
      </g>
    </svg>
  );
}

/* CARD 4: Educational Institutions */
export function IndEducationCampusIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 210 135" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(20, 38)">
        <rect x="8" y="20" width="102" height="54" rx="4" fill="#FFF3E0" stroke="#FFC107" strokeWidth="1.6" />
        <polygon points="0,20 118,20 59,-6" fill="#FF8C00" />
        {[20, 42, 64, 86].map((x) => (
          <rect key={x} x={x} y="28" width="10" height="42" fill="#E6C39C" />
        ))}
        {/* Graduation Cap */}
        <polygon points="59,-26 94,-14 59,-2 24,-14" fill="#24130D" stroke="#FFC107" strokeWidth="1.6" />
      </g>
      {/* Digital Video Learning Screen */}
      <g transform="translate(134, 62)">
        <rect x="0" y="0" width="60" height="44" rx="6" fill="#FF6B00" stroke="#FFF3C4" strokeWidth="1.6" />
        <polygon points="24,13 42,22 24,31" fill="#FFF3C4" />
      </g>
    </svg>
  );
}

/* CARD 5: Organisations & Enterprises */
export function IndEnterpriseTowersIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 210 135" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="in5Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <g transform="translate(24, 20)">
        <rect x="6" y="24" width="32" height="68" rx="4" fill="#3B2313" stroke="#FFC107" strokeWidth="1.5" />
        <rect x="44" y="6" width="38" height="86" rx="4" fill="#4D2D18" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="88" y="32" width="30" height="60" rx="4" fill="#3B2313" stroke="#FF8C00" strokeWidth="1.5" />
        {[20, 36, 52, 68].map((y) => (
          <rect key={y} x="52" y={y} width="22" height="7" rx="2" fill="#FFC107" fillOpacity="0.65" />
        ))}
      </g>
      {/* Cloud Monitor */}
      <g transform="translate(136, 62)">
        <rect x="0" y="0" width="60" height="44" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
        <path d="M18 28 C14 28 11 24 12 20 C13 16 18 14 22 15 C25 11 32 11 35 15 C39 15 43 19 42 23 C42 26 39 28 36 28 Z" fill="url(#in5Gold)" />
      </g>
    </svg>
  );
}

/* SECTION 3: 6-Element Connected Industry Ecosystem Strip */
export function IndConnectedEcosystemStrip({ logoSrc, className = '' }) {
  return (
    <div className={`flt-in-eco-strip-wrap ${className}`}>
      <svg viewBox="0 0 1120 190" className="flt-in-eco-strip-svg" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="ecoCentAura" cx="50%" cy="56%" r="48%">
            <stop offset="0%" stopColor="#FFC107" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#FF6B00" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#151515" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ecoStripGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF3C4" />
            <stop offset="48%" stopColor="#FFC107" />
            <stop offset="100%" stopColor="#FF6B00" />
          </linearGradient>
        </defs>

        <ellipse cx="472" cy="116" rx="168" ry="74" fill="url(#ecoCentAura)" />

        {/* Continuous Golden Energy Arcs linking 6 elements */}
        <path d="M110 120 Q200 72 288 110 T472 116 T660 110 T830 114 T1000 116" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2.2" fill="none" />

        {/* 1. Startup Rocket */}
        <g transform="translate(110, 114)">
          <ellipse cx="0" cy="36" rx="54" ry="13" fill="#231208" stroke="#FF8C00" strokeWidth="1.6" />
          <g transform="rotate(20)">
            <ellipse cx="0" cy="-6" rx="12" ry="26" fill="#FFF7EB" stroke="#FF6B00" strokeWidth="2" />
            <path d="M0 -32 L9 -14 H-9 Z" fill="url(#ecoStripGold)" />
          </g>
        </g>

        {/* 2. Small Business Storefront */}
        <g transform="translate(278, 114)">
          <ellipse cx="0" cy="36" rx="56" ry="13" fill="#231208" stroke="#FF8C00" strokeWidth="1.6" />
          <rect x="-28" y="-12" width="56" height="36" rx="4" fill="#2A150A" stroke="#FFC107" />
          <polygon points="-32,-10 32,-10 26,-24 -26,-24" fill="#FF6B00" />
          <rect x="-10" y="2" width="20" height="22" rx="2" fill="#FFC107" />
        </g>

        {/* 3. Larger Central Glowing Platform for FaithAndLifeTech Symbol */}
        <g transform="translate(472, 122)">
          <ellipse cx="0" cy="40" rx="92" ry="20" fill="#1E1008" stroke="#FF8C00" strokeWidth="2" />
          <ellipse cx="0" cy="33" rx="70" ry="14" fill="#32180A" stroke="url(#ecoStripGold)" strokeWidth="2.2" />
        </g>

        {/* 4. Professional Briefcase */}
        <g transform="translate(664, 114)">
          <ellipse cx="0" cy="36" rx="54" ry="13" fill="#231208" stroke="#FF8C00" strokeWidth="1.6" />
          <path d="M-12 -14 V-24 H12 V-14" stroke="#FFF3C4" strokeWidth="3" fill="none" />
          <rect x="-26" y="-14" width="52" height="36" rx="6" fill="url(#ecoStripGold)" stroke="#FFF3C4" />
        </g>

        {/* 5. Educational Graduation Cap */}
        <g transform="translate(830, 114)">
          <ellipse cx="0" cy="36" rx="54" ry="13" fill="#231208" stroke="#FF8C00" strokeWidth="1.6" />
          <polygon points="0,-24 38,-10 0,4 -38,-10" fill="url(#ecoStripGold)" />
          <rect x="-16" y="0" width="32" height="14" rx="3" fill="#FF8C00" />
          <line x1="30" y1="-6" x2="30" y2="14" stroke="#FFF3C4" strokeWidth="2.2" />
        </g>

        {/* 6. Enterprise Commercial Buildings */}
        <g transform="translate(996, 114)">
          <ellipse cx="0" cy="36" rx="58" ry="13" fill="#231208" stroke="#FF8C00" strokeWidth="1.6" />
          <rect x="-28" y="-22" width="16" height="46" rx="2" fill="#3B2313" stroke="#FFC107" />
          <rect x="-8" y="-34" width="20" height="58" rx="2" fill="#4D2D18" stroke="#FFC107" />
          <rect x="16" y="-14" width="16" height="38" rx="2" fill="#3B2313" stroke="#FF8C00" />
        </g>
      </svg>

      {logoSrc && (
        <div className="flt-in-strip-center-emblem">
          <img src={logoSrc} alt="" aria-hidden="true" className="flt-in-strip-center-logo" />
        </div>
      )}
    </div>
  );
}

/* SECTION 4: Final Business Globe Ecosystem Illustration */
export function IndFinalGlobeIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 580 320" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="inGlobeAura" cx="50%" cy="50%" r="48%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0.52" />
          <stop offset="48%" stopColor="#FF6B00" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="inGlGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="48%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>

      <ellipse cx="290" cy="164" rx="260" ry="140" fill="url(#inGlobeAura)" />

      {/* Orbital Rings connecting categories around Globe */}
      <ellipse cx="290" cy="178" rx="215" ry="72" stroke="#FFC107" strokeOpacity="0.52" strokeWidth="1.8" strokeDasharray="5 5" />
      <ellipse cx="290" cy="264" rx="130" ry="26" fill="#231208" stroke="url(#inGlGold)" strokeWidth="2.2" />

      {/* Central Golden Digital Network Globe */}
      <g transform="translate(290, 152)">
        <circle cx="0" cy="0" r="88" fill="#2B150A" stroke="url(#inGlGold)" strokeWidth="3" />
        <ellipse cx="0" cy="0" rx="44" ry="88" stroke="#FFC107" strokeOpacity="0.65" strokeWidth="1.6" />
        <ellipse cx="0" cy="0" rx="88" ry="30" stroke="#FF8C00" strokeOpacity="0.65" strokeWidth="1.6" />
        <line x1="-88" y1="0" x2="88" y2="0" stroke="#FFC107" strokeWidth="1.8" />
        <line x1="0" y1="-88" x2="0" y2="88" stroke="#FFC107" strokeOpacity="0.5" strokeWidth="1.4" />
        {/* Bright network dots */}
        <circle cx="-36" cy="-28" r="4" fill="#FFF3C4" />
        <circle cx="44" cy="-18" r="4" fill="#FFC107" />
        <circle cx="18" cy="36" r="4.5" fill="#FFF3C4" />
        <circle cx="-48" cy="24" r="3.5" fill="#FF8C00" />
      </g>

      {/* Upper-Left: Rocket */}
      <g transform="translate(88, 126)">
        <ellipse cx="0" cy="26" rx="38" ry="10" fill="#231208" stroke="#FF8C00" />
        <g transform="rotate(20)">
          <ellipse cx="0" cy="-4" rx="10" ry="22" fill="#FFF7EB" stroke="#FF6B00" strokeWidth="1.8" />
          <path d="M0 -26 L8 -10 H-8 Z" fill="url(#inGlGold)" />
        </g>
      </g>

      {/* Lower-Left: Small Business Storefront */}
      <g transform="translate(114, 244)">
        <ellipse cx="0" cy="26" rx="44" ry="11" fill="#231208" stroke="#FF8C00" />
        <rect x="-24" y="-12" width="48" height="30" rx="4" fill="#2A150A" stroke="#FFC107" />
        <polygon points="-28,-10 28,-10 22,-22 -22,-22" fill="#FF6B00" />
      </g>

      {/* Upper-Right: Briefcase */}
      <g transform="translate(490, 122)">
        <ellipse cx="0" cy="26" rx="38" ry="10" fill="#231208" stroke="#FF8C00" />
        <path d="M-10 -12 V-20 H10 V-12" stroke="#FFF3C4" strokeWidth="2.5" fill="none" />
        <rect x="-20" y="-12" width="40" height="28" rx="5" fill="url(#inGlGold)" />
      </g>

      {/* Lower-Right: Graduation Cap + Enterprise */}
      <g transform="translate(466, 244)">
        <ellipse cx="0" cy="26" rx="48" ry="11" fill="#231208" stroke="#FF8C00" />
        <polygon points="-16,-14 14,-4 -16,6 -46,-4" fill="url(#inGlGold)" />
        <rect x="16" y="-22" width="16" height="38" rx="2" fill="#4D2D18" stroke="#FFC107" />
      </g>
    </svg>
  );
}
