export function PrHeroIllustration({ logoSrc, className = '' }) {
  return (
    <div className={`flt-pr-hero-illus-wrap ${className}`}>
      <svg viewBox="0 0 660 410" className="flt-pr-hero-svg-canvas" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="prHeroAura" cx="56%" cy="54%" r="48%">
            <stop offset="0%" stopColor="#FFC107" stopOpacity="0.48" />
            <stop offset="48%" stopColor="#FF6B00" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#151515" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="prGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF3C4" />
            <stop offset="46%" stopColor="#FFC107" />
            <stop offset="100%" stopColor="#FF6B00" />
          </linearGradient>
          <linearGradient id="prGlass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5C2D12" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#1B0F09" stopOpacity="0.94" />
          </linearGradient>
        </defs>

        <ellipse cx="382" cy="224" rx="268" ry="180" fill="url(#prHeroAura)" />

        {/* Glowing Energy Lines */}
        <path d="M236 68 Q286 102 324 134" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
        <path d="M388 64 V116" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
        <path d="M518 76 Q466 112 428 138" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
        <path d="M188 152 Q238 176 286 196" stroke="#FF8C00" strokeOpacity="0.72" strokeWidth="2" />
        <path d="M558 192 Q502 204 468 210" stroke="#FF8C00" strokeOpacity="0.72" strokeWidth="2" />

        {/* Glowing Circular Platform beneath Central Profile Laptop */}
        <ellipse cx="378" cy="340" rx="184" ry="34" fill="#1E1008" stroke="#FF8C00" strokeWidth="2" />
        <ellipse cx="378" cy="332" rx="150" ry="26" fill="#32180A" stroke="url(#prGold)" strokeWidth="2.4" />
        <ellipse cx="378" cy="327" rx="108" ry="15" fill="#FFC107" fillOpacity="0.28" />

        {/* Central Laptop displaying Personal Profile Website */}
        <g transform="translate(262, 118)">
          <rect x="14" y="0" width="204" height="132" rx="10" fill="#23130A" stroke="#FFC107" strokeWidth="2.4" />
          <rect x="24" y="10" width="184" height="112" rx="6" fill="#170E08" />
          {/* Avatar Circle */}
          <circle cx="72" cy="52" r="24" fill="#3B1D0C" stroke="#FFC107" strokeWidth="1.8" />
          <circle cx="72" cy="45" r="9" fill="url(#prGold)" />
          <path d="M54 68 C54 57 90 57 90 68" fill="#FF8C00" />
          {/* Bio Bars */}
          <rect x="108" y="34" width="84" height="10" rx="4" fill="#FFC107" />
          <rect x="108" y="50" width="68" height="7" rx="3.5" fill="#FFF3C4" fillOpacity="0.65" />
          <rect x="108" y="62" width="54" height="7" rx="3.5" fill="#FF8C00" fillOpacity="0.7" />
          {/* Portfolio Grid below Bio */}
          <rect x="38" y="84" width="52" height="28" rx="4" fill="#FF8C00" />
          <rect x="98" y="84" width="52" height="28" rx="4" fill="#FFC107" />
          <rect x="158" y="84" width="36" height="28" rx="4" fill="#3B1D0C" stroke="#FFC107" />
          {/* Base */}
          <polygon points="2,132 230,132 256,158 -24,158" fill="#D9D9D9" />
          <polygon points="22,136 210,136 226,148 6,148" fill="#2A160B" />
        </g>

        {/* Books Stack + Small Plant Left */}
        <g transform="translate(104, 246)">
          <rect x="0" y="36" width="90" height="16" rx="4" fill="#FF6B00" stroke="#FFF3C4" strokeOpacity="0.45" />
          <rect x="6" y="19" width="84" height="16" rx="4" fill="#FFB300" stroke="#FFF3C4" strokeOpacity="0.45" />
          <rect x="3" y="2" width="86" height="16" rx="4" fill="#3B1D0C" stroke="#FFC107" />
        </g>
        <g transform="translate(206, 174)">
          <polygon points="6,36 32,36 28,60 10,60" fill="#E5E5E5" />
          <path d="M19 36 C10 20 2 18 4 8 C14 12 18 24 19 36 Z" fill="#65A30D" />
          <path d="M19 36 C24 18 34 12 38 4 C40 18 28 28 19 36 Z" fill="#84CC16" />
        </g>

        {/* Top-Left Branding Window */}
        <g transform="translate(194, 14)">
          <rect x="0" y="0" width="90" height="62" rx="9" fill="url(#prGlass)" stroke="#FFC107" strokeWidth="1.6" />
          <rect x="12" y="12" width="66" height="36" rx="5" fill="#FF8C00" fillOpacity="0.22" />
        </g>

        {/* Mid-Left AI Chip */}
        <g transform="translate(152, 134)">
          <rect x="-32" y="-32" width="64" height="64" rx="10" fill="url(#prGold)" />
          <rect x="-26" y="-26" width="52" height="52" rx="8" fill="#231209" />
          <text x="0" y="10" textAnchor="middle" fill="url(#prGold)" fontSize="24" fontWeight="900" fontFamily="system-ui, sans-serif">
            AI
          </text>
        </g>

        {/* Top-Center Analytics Growth Bar Card */}
        <g transform="translate(334, 12)">
          <rect x="0" y="0" width="96" height="64" rx="10" fill="url(#prGlass)" stroke="#FFC107" strokeWidth="1.6" />
          {[14, 22, 32, 42].map((h, i) => (
            <rect key={i} x={16 + i * 18} y={52 - h} width="12" height={h} rx="2" fill="url(#prGold)" />
          ))}
        </g>

        {/* Top-Right Email Envelope */}
        <g transform="translate(494, 22)">
          <rect x="0" y="0" width="96" height="68" rx="10" fill="url(#prGlass)" stroke="#FFC107" strokeWidth="1.6" />
          <rect x="16" y="16" width="64" height="38" rx="5" fill="url(#prGold)" />
          <circle cx="48" cy="35" r="10" fill="#24130D" />
          <text x="48" y="40" textAnchor="middle" fill="#FFC107" fontSize="14" fontWeight="900" fontFamily="system-ui, sans-serif">
            @
          </text>
        </g>

        {/* Mid-Right Consulting Discussion Panel */}
        <g transform="translate(534, 140)">
          <rect x="0" y="0" width="110" height="78" rx="10" fill="url(#prGlass)" stroke="#FF8C00" strokeWidth="1.6" />
          <circle cx="34" cy="36" r="8" fill="#FFC107" />
          <path d="M22 60 C22 48 46 48 46 60" fill="#FF8C00" />
          <circle cx="76" cy="36" r="8" fill="#FFC107" />
          <path d="M64 60 C64 48 88 48 88 60" fill="#FF8C00" />
          <rect x="44" y="14" width="22" height="14" rx="4" fill="#FFF3C4" />
        </g>

        {/* Bottom-Right SOP Checklist */}
        <g transform="translate(466, 226)">
          <rect x="0" y="6" width="66" height="74" rx="7" fill="#FFF7EB" stroke="#FFC107" strokeWidth="1.6" />
          <rect x="20" y="0" width="26" height="10" rx="3" fill="url(#prGold)" />
          {[22, 38, 54].map((y, idx) => (
            <g key={idx}>
              <rect x="10" y={y} width="10" height="10" rx="2.5" fill="#FF6B00" />
              <rect x="26" y={y + 2} width="28" height="5" rx="2.5" fill="#D4B499" />
            </g>
          ))}
        </g>
      </svg>

      {logoSrc && <img src={logoSrc} alt="" aria-hidden="true" className="flt-pr-hero-brand-logo" />}
    </div>
  );
}

/* CARD 1: Personal branding */
export function PrBrandingCardIllus({ logoSrc, className = '' }) {
  return (
    <div className={`flt-pr-card-illus-box ${className}`}>
      <svg viewBox="0 0 210 130" className="flt-pr-card-svg" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="pr1Gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF3C4" />
            <stop offset="50%" stopColor="#FFC107" />
            <stop offset="100%" stopColor="#FF6B00" />
          </linearGradient>
        </defs>
        <g transform="translate(56, 20)">
          <rect x="0" y="0" width="110" height="72" rx="8" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
          <text x="55" y="60" textAnchor="middle" fill="#FFF3C4" fontSize="13" fontWeight="800" fontFamily="system-ui, sans-serif">
            BRAND
          </text>
        </g>
        {/* Color Swatches */}
        <g transform="translate(18, 72) rotate(-14)">
          <rect x="0" y="0" width="20" height="32" rx="4" fill="#FF6B00" />
          <rect x="14" y="4" width="20" height="32" rx="4" fill="#FF8C00" />
          <rect x="28" y="8" width="20" height="32" rx="4" fill="#FFC107" />
        </g>
        {/* Light Bulb */}
        <g transform="translate(174, 52)">
          <path d="M-14 -4 C-14 -16 -8 -22 0 -22 C8 -22 14 -16 14 -4 C14 4 8 8 7 16 H-7 C-8 8 -14 4 -14 -4 Z" fill="url(#pr1Gold)" />
          <rect x="-5" y="17" width="10" height="7" rx="2" fill="#D9D9D9" />
        </g>
      </svg>
      {logoSrc && <img src={logoSrc} alt="" aria-hidden="true" className="flt-pr-c1-logo" />}
    </div>
  );
}

/* CARD 2: Professional website development */
export function PrWebsiteLaptopIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 210 130" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(18, 22)">
        <rect x="8" y="0" width="122" height="74" rx="7" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="16" y="8" width="106" height="58" rx="4" fill="#170E08" />
        <rect x="22" y="16" width="54" height="34" rx="4" fill="#FF8C00" />
        <polygon points="26,46 42,26 54,38 64,30 72,46" fill="#FFC107" />
        <rect x="82" y="18" width="32" height="10" rx="3" fill="#FFC107" />
        <rect x="82" y="34" width="26" height="6" rx="3" fill="#FFF3C4" fillOpacity="0.65" />
        <polygon points="0,74 138,74 152,88 -14,88" fill="#D9D9D9" />
      </g>
      <rect x="158" y="46" width="38" height="56" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
      <rect x="163" y="53" width="28" height="20" rx="3" fill="#FF6B00" />
    </svg>
  );
}

/* CARD 3: Portfolio and profile creation */
export function PrPortfolioCardsIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 210 130" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="96" y="16" width="84" height="58" rx="7" fill="#3B1D0C" stroke="#FF8C00" strokeWidth="1.6" />
      <rect x="116" y="54" width="76" height="54" rx="7" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
      {/* Front Profile Card */}
      <g transform="translate(22, 32)">
        <rect x="0" y="0" width="104" height="68" rx="8" fill="#2D170B" stroke="#FFC107" strokeWidth="1.8" />
        <circle cx="30" cy="28" r="11" fill="#FFC107" />
        <path d="M16 48 C16 38 44 38 44 48" fill="#FF8C00" />
        <rect x="52" y="20" width="40" height="7" rx="3.5" fill="#FFF3C4" />
        <rect x="52" y="32" width="32" height="5" rx="2.5" fill="#FF8C00" />
        <rect x="16" y="54" width="72" height="5" rx="2.5" fill="#FFF3C4" fillOpacity="0.45" />
      </g>
    </svg>
  );
}

/* CARD 4: Digital marketing */
export function PrMarketingMegaphoneIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="pr4Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <g transform="translate(18, 38) rotate(-14)">
        <polygon points="10,18 58,0 58,44 10,28" fill="url(#pr4Gold)" />
        <rect x="0" y="18" width="12" height="10" rx="3" fill="#FF6B00" />
      </g>
      {[16, 26, 36, 48].map((h, i) => (
        <rect key={i} x={88 + i * 18} y={96 - h} width="12" height={h} rx="2.5" fill="url(#pr4Gold)" />
      ))}
      <path d="M88 68 L118 48 L152 28" stroke="#FFF3C4" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

/* CARD 5: Professional email setup */
export function PrEmailCloudIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="pr5Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <g transform="translate(96, 52)">
        <path d="M-40 18 C-52 18 -58 8 -58 -2 C-58 -14 -48 -24 -36 -26 C-30 -42 -14 -52 2 -52 C22 -52 38 -38 40 -18 C54 -14 62 -4 62 8 C62 18 52 26 38 26 H-40 Z" fill="#FFF3E0" stroke="#FFC107" />
      </g>
      <g transform="translate(36, 38)">
        <rect x="0" y="0" width="98" height="62" rx="7" fill="url(#pr5Gold)" stroke="#FFF3C4" strokeWidth="1.5" />
        <path d="M3 3 L49 36 L95 3" stroke="#24130D" strokeWidth="3" fill="none" />
        <circle cx="49" cy="34" r="14" fill="#24130D" />
        <text x="49" y="40" textAnchor="middle" fill="#FFC107" fontSize="18" fontWeight="900" fontFamily="system-ui, sans-serif">
          @
        </text>
      </g>
    </svg>
  );
}

/* CARD 6: AI productivity tools */
export function PrAiChipIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="pr6Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <rect x="16" y="46" width="44" height="52" rx="5" fill="#23130A" stroke="#FFC107" />
      <rect x="24" y="56" width="28" height="6" rx="2" fill="#FF8C00" />
      <rect x="24" y="68" width="24" height="6" rx="2" fill="#FFF3C4" fillOpacity="0.6" />
      <g transform="translate(112, 58)">
        {[-18, 0, 18].map((p) => (
          <g key={p}>
            <rect x={p - 2.5} y="-40" width="5" height="10" rx="2" fill="url(#pr6Gold)" />
            <rect x={p - 2.5} y="30" width="5" height="10" rx="2" fill="url(#pr6Gold)" />
            <rect x="-40" y={p - 2.5} width="10" height="5" rx="2" fill="url(#pr6Gold)" />
            <rect x="30" y={p - 2.5} width="10" height="5" rx="2" fill="url(#pr6Gold)" />
          </g>
        ))}
        <rect x="-30" y="-30" width="60" height="60" rx="10" fill="url(#pr6Gold)" />
        <rect x="-25" y="-25" width="50" height="50" rx="7" fill="#231209" />
        <text x="0" y="9" textAnchor="middle" fill="url(#pr6Gold)" fontSize="22" fontWeight="900" fontFamily="system-ui, sans-serif">
          AI
        </text>
      </g>
    </svg>
  );
}

/* CARD 7: Digital business consulting */
export function PrConsultingChessIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="pr7Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <g transform="translate(24, 14)">
        <rect x="0" y="6" width="84" height="84" rx="8" fill="#FFF7EB" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="26" y="0" width="32" height="12" rx="4" fill="url(#pr7Gold)" />
        {[14, 24, 34, 42].map((h, i) => (
          <rect key={i} x={14 + i * 16} y={78 - h} width="10" height={h} rx="2" fill="#FF6B00" />
        ))}
      </g>
      <g transform="translate(142, 66)">
        <circle cx="0" cy="-16" r="10" fill="url(#pr7Gold)" />
        <polygon points="-8,-4 8,-4 14,24 -14,24" fill="url(#pr7Gold)" />
        <rect x="-18" y="24" width="36" height="8" rx="4" fill="#FF8C00" />
      </g>
    </svg>
  );
}

/* SECTION 3: Connected Professional Identity Ecosystem */
export function PrConnectedEcosystemIllus({ logoSrc, className = '' }) {
  return (
    <div className={`flt-pr-eco-illus-wrap ${className}`}>
      <svg viewBox="0 0 1080 280" className="flt-pr-eco-svg" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="prEcoAura" cx="50%" cy="56%" r="48%">
            <stop offset="0%" stopColor="#FFC107" stopOpacity="0.46" />
            <stop offset="56%" stopColor="#FF6B00" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#151515" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="prEcoGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF3C4" />
            <stop offset="48%" stopColor="#FFC107" />
            <stop offset="100%" stopColor="#FF6B00" />
          </linearGradient>
        </defs>

        <ellipse cx="540" cy="158" rx="390" ry="118" fill="url(#prEcoAura)" />

        {/* Glowing Energy Lines linking 6 elements to Central Profile Laptop */}
        <path d="M540 176 L146 198 M540 164 L274 118 M540 158 L402 92 M540 158 L676 92 M540 164 L806 118 M540 176 L934 198" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />

        {/* Central Pedestal & Professional Profile Laptop */}
        <ellipse cx="540" cy="222" rx="176" ry="32" fill="#1E1008" stroke="#FF8C00" strokeWidth="2" />
        <ellipse cx="540" cy="214" rx="140" ry="24" fill="#32180A" stroke="url(#prEcoGold)" strokeWidth="2.4" />
        <g transform="translate(454, 96)">
          <rect x="12" y="0" width="148" height="94" rx="8" fill="#23130A" stroke="#FFC107" strokeWidth="2" />
          <rect x="20" y="8" width="132" height="78" rx="4" fill="#170E08" />
          <circle cx="58" cy="44" r="18" fill="#3B1D0C" stroke="#FFC107" />
          <circle cx="58" cy="39" r="7" fill="url(#prEcoGold)" />
          <path d="M44 56 C44 48 72 48 72 56" fill="#FF8C00" />
          <rect x="86" y="34" width="54" height="8" rx="3" fill="#FFC107" />
          <rect x="86" y="48" width="44" height="6" rx="3" fill="#FFF3C4" fillOpacity="0.65" />
          <polygon points="0,94 172,94 192,114 -20,114" fill="#D9D9D9" />
        </g>

        {/* 1: Outer-Left Branding */}
        <g transform="translate(142, 192)">
          <ellipse cx="0" cy="32" rx="64" ry="13" fill="#231208" stroke="#FF8C00" strokeWidth="1.5" />
          <rect x="-32" y="-14" width="64" height="42" rx="6" fill="#2A150A" stroke="#FFC107" />
          <text x="0" y="22" textAnchor="middle" fill="#FFF3C4" fontSize="9" fontWeight="800" fontFamily="system-ui, sans-serif">
            BRAND
          </text>
        </g>

        {/* 2: Mid-Left Website Screen */}
        <g transform="translate(274, 114)">
          <ellipse cx="0" cy="32" rx="56" ry="12" fill="#231208" stroke="#FF8C00" strokeWidth="1.5" />
          <rect x="-32" y="-14" width="64" height="40" rx="5" fill="#23130A" stroke="#FFC107" />
          <rect x="-24" y="-6" width="48" height="24" rx="3" fill="#FF8C00" />
        </g>

        {/* 3: Inner-Left Portfolio Screen */}
        <g transform="translate(402, 84)">
          <ellipse cx="0" cy="30" rx="52" ry="11" fill="#231208" stroke="#FF8C00" strokeWidth="1.5" />
          <rect x="-28" y="-12" width="56" height="36" rx="5" fill="#23130A" stroke="#FFC107" />
          <circle cx="-12" cy="4" r="6" fill="#FFC107" />
          <rect x="0" y="-2" width="20" height="5" rx="2" fill="#FFF3C4" />
        </g>

        {/* 4: Inner-Right Marketing Megaphone */}
        <g transform="translate(676, 84)">
          <ellipse cx="0" cy="30" rx="52" ry="11" fill="#231208" stroke="#FF8C00" strokeWidth="1.5" />
          <g transform="translate(-18, -12) rotate(-14)">
            <polygon points="8,12 40,0 40,30 8,18" fill="url(#prEcoGold)" />
          </g>
        </g>

        {/* 5: Mid-Right Email Envelope */}
        <g transform="translate(806, 114)">
          <ellipse cx="0" cy="32" rx="58" ry="12" fill="#231208" stroke="#FF8C00" strokeWidth="1.5" />
          <rect x="-30" y="-12" width="60" height="38" rx="5" fill="url(#prEcoGold)" />
          <circle cx="0" cy="7" r="9" fill="#24130D" />
          <text x="0" y="11" textAnchor="middle" fill="#FFC107" fontSize="13" fontWeight="900" fontFamily="system-ui, sans-serif">
            @
          </text>
        </g>

        {/* 6: Outer-Right Business Consulting Checklist */}
        <g transform="translate(936, 192)">
          <ellipse cx="0" cy="32" rx="64" ry="13" fill="#231208" stroke="#FF8C00" strokeWidth="1.5" />
          <rect x="-28" y="-20" width="56" height="48" rx="6" fill="#FFF7EB" stroke="#FFC107" />
          <rect x="-18" y="-8" width="36" height="5" rx="2" fill="#FF6B00" />
          <rect x="-18" y="4" width="28" height="5" rx="2" fill="#D4B499" />
          <rect x="-18" y="14" width="32" height="5" rx="2" fill="#D4B499" />
        </g>
      </svg>

      {logoSrc && <img src={logoSrc} alt="" aria-hidden="true" className="flt-pr-eco-brand-logo" />}
    </div>
  );
}

/* SECTION 4: Final Professional Globe + Figure + Briefcase Composition */
export function PrFinalGlobeIdentityIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 600 280" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="prFinAura" cx="54%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0.52" />
          <stop offset="48%" stopColor="#FF6B00" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="prFinGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="48%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>

      <ellipse cx="328" cy="154" rx="250" ry="125" fill="url(#prFinAura)" />

      {/* Circular Glowing Platform */}
      <ellipse cx="326" cy="236" rx="224" ry="34" fill="#1E1008" stroke="#FF8C00" strokeWidth="2" />
      <ellipse cx="326" cy="228" rx="184" ry="25" fill="#32180A" stroke="url(#prFinGold)" strokeWidth="2.4" />

      {/* Glowing Golden Digital Network Globe */}
      <g transform="translate(332, 126)">
        <circle cx="0" cy="0" r="88" fill="#2B150A" stroke="url(#prFinGold)" strokeWidth="2.8" />
        <ellipse cx="0" cy="0" rx="44" ry="88" stroke="#FFC107" strokeOpacity="0.6" strokeWidth="1.5" />
        <ellipse cx="0" cy="0" rx="88" ry="28" stroke="#FF8C00" strokeOpacity="0.6" strokeWidth="1.5" />
        <line x1="-88" y1="0" x2="88" y2="0" stroke="#FFC107" strokeWidth="1.6" />
      </g>

      {/* Confident Consultant Silhouette standing before Globe */}
      <g transform="translate(332, 162)">
        <circle cx="0" cy="-34" r="18" fill="#180D07" stroke="#FFC107" strokeWidth="2" />
        <path d="M-36 32 C-36 -6 36 -6 36 32 Z" fill="#180D07" stroke="#FFC107" strokeWidth="2" />
        <polygon points="-6,-10 6,-10 2,26 -2,26" fill="#FF6B00" />
      </g>

      {/* Stack of Books + Open Laptop Left */}
      <g transform="translate(104, 174)">
        <rect x="0" y="28" width="76" height="14" rx="3" fill="#FF6B00" />
        <rect x="4" y="14" width="72" height="14" rx="3" fill="#FFB300" />
        <rect x="2" y="0" width="74" height="14" rx="3" fill="#3B1D0C" stroke="#FFC107" />
      </g>
      <g transform="translate(158, 134)">
        <rect x="8" y="0" width="114" height="72" rx="7" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="14" y="6" width="102" height="60" rx="4" fill="#170E08" />
        <polygon points="0,72 130,72 144,84 -14,84" fill="#D9D9D9" />
      </g>

      {/* Business Briefcase Right */}
      <g transform="translate(422, 152)">
        <path d="M22 12 V0 H52 V12" stroke="#FFF3C4" strokeWidth="4" fill="none" />
        <rect x="0" y="12" width="74" height="54" rx="8" fill="url(#prFinGold)" stroke="#FFF3C4" strokeWidth="1.6" />
        <rect x="30" y="28" width="14" height="10" rx="2" fill="#24130D" />
      </g>
    </svg>
  );
}
