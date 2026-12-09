export function OwHeroWorkspaceIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 670 390" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="owHeroAura" cx="56%" cy="54%" r="50%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0.48" />
          <stop offset="48%" stopColor="#FF6B00" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="owGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="46%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
        <linearGradient id="owPanel" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#432210" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#140D0A" stopOpacity="0.96" />
        </linearGradient>
      </defs>

      <ellipse cx="384" cy="212" rx="280" ry="170" fill="url(#owHeroAura)" />
      {/* Glowing Hero Ring behind Central Laptop */}
      <circle cx="384" cy="186" r="134" stroke="#FFC107" strokeOpacity="0.45" strokeWidth="2.5" />

      {/* Rear-Left Tablet Dashboard */}
      <g transform="translate(154, 48)">
        <rect x="0" y="0" width="166" height="106" rx="10" fill="#172030" stroke="#FFC107" strokeWidth="1.6" />
        {[18, 28, 38, 48].map((h, i) => (
          <rect key={i} x={18 + i * 20} y={88 - h} width="12" height={h} rx="2" fill="#3B82F6" />
        ))}
        <circle cx="126" cy="48" r="22" fill="#1E293B" stroke="#FFC107" strokeWidth="3" />
      </g>

      {/* Top-Right Dark Analytics Dashboard */}
      <g transform="translate(414, 18) rotate(-4)">
        <rect x="0" y="0" width="144" height="92" rx="10" fill="url(#owPanel)" stroke="#FFC107" strokeWidth="1.6" />
        {[16, 26, 36, 48, 60].map((h, i) => (
          <rect key={i} x={18 + i * 22} y={78 - h} width="14" height={h} rx="2.5" fill="url(#owGold)" />
        ))}
      </g>

      {/* Top-Right Upload/Download Cloud */}
      <g transform="translate(592, 68)">
        <path d="M-36 16 C-48 16 -54 8 -54 -2 C-54 -14 -44 -22 -34 -24 C-28 -38 -12 -48 2 -48 C20 -48 36 -34 38 -16 C50 -12 58 -2 58 8 C58 18 48 24 36 24 H-36 Z" fill="#FFF3E0" stroke="#FFC107" strokeWidth="1.6" />
        <path d="M-10 -2 V-22 M-18 -14 L-10 -24 L-2 -14" stroke="#FF6B00" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M12 -24 V-4 M4 -12 L12 -2 L20 -12" stroke="#FFC107" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Central Large Modern Laptop */}
      <g transform="translate(230, 88) rotate(-4)">
        <rect x="16" y="0" width="234" height="148" rx="11" fill="#1B130E" stroke="#FFC107" strokeWidth="2.4" />
        <rect x="26" y="10" width="214" height="128" rx="6" fill="#FFF7EB" />
        <rect x="36" y="20" width="194" height="62" rx="5" fill="#FF8C00" />
        <polygon points="44,78 94,32 136,68 174,38 220,78" fill="#FFC107" />
        <rect x="36" y="90" width="58" height="36" rx="4" fill="#FFE0B2" />
        <rect x="104" y="90" width="58" height="36" rx="4" fill="#FFCC80" />
        <rect x="172" y="90" width="58" height="36" rx="4" fill="#FF8C00" fillOpacity="0.45" />
        <polygon points="2,148 264,148 292,174 -24,174" fill="#D9D9D9" />
      </g>

      {/* Foreground Smartphone Left */}
      <g transform="translate(182, 168)">
        <rect x="0" y="0" width="58" height="106" rx="10" fill="#18120F" stroke="#FFC107" strokeWidth="2" />
        <rect x="5" y="10" width="48" height="86" rx="6" fill="#FF8C00" />
        <polygon points="9,66 28,36 48,66" fill="#FFC107" />
      </g>

      {/* Creative Palette & Pen Cup Far Left */}
      <g transform="translate(96, 152)">
        <rect x="0" y="0" width="66" height="44" rx="5" fill="#FFF7EB" stroke="#FFC107" />
        <rect x="8" y="8" width="14" height="12" rx="2" fill="#FF6B00" />
        <rect x="26" y="8" width="14" height="12" rx="2" fill="#FFC107" />
        <rect x="44" y="8" width="14" height="12" rx="2" fill="#3B82F6" />
        <rect x="8" y="24" width="14" height="12" rx="2" fill="#A855F7" />
        <rect x="26" y="24" width="14" height="12" rx="2" fill="#10B981" />
      </g>

      {/* Floating AI Processor Chip */}
      <g transform="translate(500, 206)">
        <rect x="-28" y="-28" width="56" height="56" rx="9" fill="url(#owGold)" />
        <rect x="-22" y="-22" width="44" height="44" rx="7" fill="#231209" />
        <text x="0" y="9" textAnchor="middle" fill="url(#owGold)" fontSize="22" fontWeight="900" fontFamily="system-ui, sans-serif">
          AI
        </text>
      </g>

      {/* Cybersecurity Shield Lock */}
      <g transform="translate(572, 154)">
        <path d="M0 -30 L28 -18 V4 C28 22 14 34 0 42 C-14 34 -28 22 -28 4 V-18 Z" fill="url(#owGold)" stroke="#FFF3C4" strokeWidth="1.6" />
        <rect x="-9" y="-2" width="18" height="14" rx="3" fill="#24130D" />
      </g>

      {/* Bottom-Right Digital Video Learning Laptop & Books */}
      <g transform="translate(534, 212)">
        <rect x="6" y="0" width="102" height="64" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="14" y="8" width="86" height="48" rx="3" fill="#FF6B00" />
        <polygon points="48,22 68,32 48,42" fill="#FFF3C4" />
        <polygon points="0,64 114,64 126,76 -12,76" fill="#D9D9D9" />
      </g>
    </svg>
  );
}

/* 6 CATEGORY CARD ILLUSTRATIONS */
export function OwCatWebIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 108" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(18, 12)">
        <rect x="6" y="0" width="102" height="64" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
        <rect x="12" y="6" width="90" height="52" rx="3" fill="#FF8C00" />
        <polygon points="18,52 46,24 68,44 82,32 98,52" fill="#FFC107" />
        <polygon points="0,64 114,64 126,74 -12,74" fill="#D9D9D9" />
      </g>
      <rect x="132" y="34" width="32" height="54" rx="5" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
      <rect x="136" y="42" width="24" height="36" rx="3" fill="#FF6B00" />
    </svg>
  );
}

export function OwCatAiIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 108" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="owc2Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <g transform="translate(90, 54)">
        {[-16, 0, 16].map((p) => (
          <g key={p}>
            <rect x={p - 2.5} y="-40" width="5" height="9" rx="2" fill="url(#owc2Gold)" />
            <rect x={p - 2.5} y="31" width="5" height="9" rx="2" fill="url(#owc2Gold)" />
            <rect x="-40" y={p - 2.5} width="9" height="5" rx="2" fill="url(#owc2Gold)" />
            <rect x="31" y={p - 2.5} width="9" height="5" rx="2" fill="url(#owc2Gold)" />
          </g>
        ))}
        <rect x="-30" y="-30" width="60" height="60" rx="10" fill="url(#owc2Gold)" />
        <rect x="-24" y="-24" width="48" height="48" rx="7" fill="#231209" />
        <text x="0" y="9" textAnchor="middle" fill="url(#owc2Gold)" fontSize="22" fontWeight="900" fontFamily="system-ui, sans-serif">
          AI
        </text>
      </g>
    </svg>
  );
}

export function OwCatSeoIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 108" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(18, 12)">
        <rect x="6" y="0" width="112" height="66" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
        {[12, 20, 28, 38].map((h, i) => (
          <rect key={i} x={18 + i * 16} y={56 - h} width="10" height={h} rx="2" fill="#FFC107" />
        ))}
        <circle cx="96" cy="40" r="14" fill="#231209" stroke="#FFC107" strokeWidth="3.5" />
        <text x="96" y="44" textAnchor="middle" fill="#FFF3C4" fontSize="9" fontWeight="800" fontFamily="system-ui, sans-serif">
          SEO
        </text>
        <line x1="106" y1="50" x2="116" y2="60" stroke="#FFC107" strokeWidth="4" strokeLinecap="round" />
        <polygon points="0,66 124,66 136,76 -12,76" fill="#D9D9D9" />
      </g>
    </svg>
  );
}

export function OwCatBrandingIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 108" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(26, 16)">
        <rect x="0" y="0" width="94" height="64" rx="7" fill="#2A150A" stroke="#FFC107" strokeWidth="1.6" />
        <text x="58" y="44" textAnchor="middle" fill="#FFC107" fontSize="30" fontWeight="800" fontFamily="Georgia, serif">
          Aa
        </text>
        <rect x="8" y="10" width="14" height="12" rx="2" fill="#FF6B00" />
        <rect x="8" y="26" width="14" height="12" rx="2" fill="#FFC107" />
        <rect x="8" y="42" width="14" height="12" rx="2" fill="#3B82F6" />
      </g>
      <g transform="translate(136, 36) rotate(28)">
        <rect x="0" y="0" width="9" height="48" rx="3" fill="#FFC107" />
        <polygon points="0,48 9,48 4.5,60" fill="#FFF3C4" />
      </g>
    </svg>
  );
}

export function OwCatCloudIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 108" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(88, 42)">
        <path d="M-34 14 C-46 14 -52 6 -52 -2 C-52 -12 -42 -20 -32 -22 C-26 -34 -10 -44 4 -44 C20 -44 34 -32 36 -14 C48 -12 54 -2 54 6 C54 16 46 22 34 22 H-34 Z" fill="#FFF3E0" stroke="#FFC107" />
        <path d="M0 10 V-16 M-9 -6 L0 -18 L9 -6" stroke="#FF6B00" strokeWidth="4" strokeLinecap="round" />
      </g>
      <rect x="54" y="66" width="72" height="28" rx="4" fill="#23130A" stroke="#FFC107" />
      <rect x="62" y="74" width="56" height="5" rx="2" fill="#FF8C00" />
      <rect x="62" y="83" width="44" height="5" rx="2" fill="#FFC107" />
    </svg>
  );
}

export function OwCatTrainingIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 108" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(22, 32)">
        <rect x="6" y="0" width="84" height="52" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
        <rect x="12" y="6" width="72" height="40" rx="3" fill="#FF6B00" />
        <polygon points="44,18 58,26 44,34" fill="#FFF3C4" />
        <polygon points="0,52 96,52 106,62 -10,62" fill="#D9D9D9" />
      </g>
      <polygon points="108,8 148,22 108,36 68,22" fill="#24130D" stroke="#FFC107" strokeWidth="1.6" />
      <rect x="112" y="64" width="44" height="10" rx="2" fill="#FF8C00" />
      <rect x="114" y="76" width="40" height="10" rx="2" fill="#FFC107" />
    </svg>
  );
}

/* SECTION 3: Featured Project Showcase Multi-Device Mockup Slide */
export function OwShowcaseSlideIllus({ activeCategoryIndex = 0, className = '' }) {
  const accentColors = ['#FF8C00', '#FFC107', '#FF6B00', '#F59E0B', '#38BDF8', '#FB923C'];
  const accent = accentColors[activeCategoryIndex % accentColors.length];

  return (
    <svg viewBox="0 0 540 240" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="owSlideAura" cx="52%" cy="54%" r="48%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.34" />
          <stop offset="100%" stopColor="#140D0A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="owScreenWave" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1A0F0A" />
          <stop offset="55%" stopColor={accent} />
          <stop offset="100%" stopColor="#FFC107" />
        </linearGradient>
      </defs>

      <ellipse cx="270" cy="130" rx="240" ry="108" fill="url(#owSlideAura)" />
      <ellipse cx="270" cy="212" rx="200" ry="18" fill="#1E1008" stroke={accent} strokeOpacity="0.45" />

      {/* Left Landscape Tablet */}
      <g transform="translate(68, 74)">
        <rect x="0" y="0" width="144" height="106" rx="10" fill="#1A110C" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="8" y="8" width="128" height="90" rx="5" fill="url(#owScreenWave)" />
        <path d="M12 72 Q68 38 134 62 L134 94 L12 94 Z" fill="#FFF3C4" fillOpacity="0.24" />
      </g>

      {/* Main Laptop Right */}
      <g transform="translate(222, 34)">
        <rect x="14" y="0" width="214" height="142" rx="10" fill="#1A110C" stroke="#FFC107" strokeWidth="2" />
        <rect x="24" y="10" width="194" height="122" rx="5" fill="url(#owScreenWave)" />
        <path d="M24 96 Q106 42 218 82 L218 132 L24 132 Z" fill="#FFF3C4" fillOpacity="0.28" />
        <polygon points="0,142 242,142 266,164 -24,164" fill="#D9D9D9" />
      </g>

      {/* Center Foreground Smartphone */}
      <g transform="translate(184, 108)">
        <rect x="0" y="0" width="54" height="96" rx="9" fill="#140D0A" stroke="#FFC107" strokeWidth="2" />
        <rect x="5" y="8" width="44" height="80" rx="5" fill="url(#owScreenWave)" />
        <path d="M5 62 Q27 42 49 56 L49 88 L5 88 Z" fill="#FFF3C4" fillOpacity="0.28" />
      </g>
    </svg>
  );
}

/* SECTION 4: Target & Stacked Golden Blocks Illustration */
export function OwTargetBlocksIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="owTargGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <ellipse cx="90" cy="156" rx="72" ry="14" fill="#FF8C00" fillOpacity="0.2" />
      {/* Stacked Stepped Golden Blocks */}
      <rect x="24" y="122" width="44" height="28" rx="4" fill="#FF8C00" stroke="#FFF3C4" strokeOpacity="0.5" />
      <rect x="68" y="106" width="46" height="44" rx="4" fill="#FFC107" stroke="#FFF3C4" strokeOpacity="0.5" />
      <rect x="114" y="128" width="42" height="22" rx="4" fill="#FF6B00" stroke="#FFF3C4" strokeOpacity="0.5" />
      {/* Giant Target with Dart */}
      <g transform="translate(90, 58)">
        <circle cx="0" cy="0" r="40" fill="#FF6B00" stroke="#FFF3C4" strokeWidth="2.5" />
        <circle cx="0" cy="0" r="28" fill="#FFF3C4" />
        <circle cx="0" cy="0" r="16" fill="#FF6B00" />
        <circle cx="0" cy="0" r="6" fill="#FFC107" />
        <path d="M40 -36 L4 -2" stroke="#24130D" strokeWidth="4" strokeLinecap="round" />
        <polygon points="34,-40 46,-42 42,-30" fill="#FFC107" />
      </g>
    </svg>
  );
}

/* SECTION 4: Right Mountain Sunset Silhouette Backdrop */
export function OwMountainSunsetIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 600 220" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="owMtnSky" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1D120C" />
          <stop offset="55%" stopColor="#7C2D12" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <radialGradient id="owSunGlow" cx="76%" cy="32%" r="42%">
          <stop offset="0%" stopColor="#FFF3C4" stopOpacity="0.95" />
          <stop offset="40%" stopColor="#FFC107" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FF6B00" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="600" height="220" fill="url(#owMtnSky)" />
      <circle cx="465" cy="64" r="110" fill="url(#owSunGlow)" />

      {/* Distant Mountain Silhouettes */}
      <polygon points="0,220 90,130 190,178 295,104 396,158 510,88 600,148 600,220" fill="#2A150A" fillOpacity="0.72" />
      <polygon points="340,220 436,120 486,96 544,132 600,176 600,220" fill="#1A0E08" />

      {/* Human Figure Silhouette on Mountain Peak */}
      <g transform="translate(486, 78)">
        <circle cx="0" cy="-14" r="5" fill="#140D0A" />
        <path d="M-6 14 L-4 -6 H4 L6 14 H2 V26 H-2 V14 Z" fill="#140D0A" />
      </g>
    </svg>
  );
}
