export function TcHeroIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 660 440" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="tcHeroAura" cx="54%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0.48" />
          <stop offset="48%" stopColor="#FF6B00" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tcGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="46%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
        <linearGradient id="tcGlass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5C2D12" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#1B0F09" stopOpacity="0.94" />
        </linearGradient>
      </defs>

      <ellipse cx="350" cy="236" rx="285" ry="188" fill="url(#tcHeroAura)" />

      {/* Circular Glowing Platform beneath Open Book & Laptop */}
      <ellipse cx="344" cy="364" rx="194" ry="40" fill="#1D1008" stroke="#FF8C00" strokeOpacity="0.6" strokeWidth="2" />
      <ellipse cx="344" cy="354" rx="166" ry="32" fill="#2A160A" stroke="url(#tcGold)" strokeWidth="2.4" />
      <ellipse cx="344" cy="347" rx="128" ry="22" fill="#3B1D0B" stroke="#FFC107" strokeOpacity="0.88" strokeWidth="1.6" />
      <ellipse cx="344" cy="344" rx="88" ry="12" fill="#FFC107" fillOpacity="0.25" />

      {/* Energy Connectors */}
      <path d="M180 112 Q256 146 286 184" stroke="#FFC107" strokeOpacity="0.7" strokeWidth="2" />
      <path d="M350 76 V130" stroke="#FFC107" strokeOpacity="0.68" strokeWidth="2" />
      <path d="M518 110 Q462 148 416 186" stroke="#FF8C00" strokeOpacity="0.72" strokeWidth="2" />
      <path d="M558 242 Q498 250 444 252" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />

      {/* Central Learning Laptop with Graduation Cap & Video Interface */}
      <g transform="translate(216, 108) rotate(-3)">
        <rect x="14" y="0" width="212" height="138" rx="11" fill="#23130A" stroke="#FFC107" strokeWidth="2.4" />
        <rect x="24" y="10" width="192" height="118" rx="6" fill="#190E08" />
        {/* Graduation Cap inside Screen */}
        <g transform="translate(96, 62)">
          <polygon points="0,-24 44,-6 0,12 -44,-6" fill="url(#tcGold)" />
          <rect x="-20" y="4" width="40" height="16" rx="4" fill="#FF8C00" />
          <line x1="36" y1="-2" x2="36" y2="20" stroke="#FFF3C4" strokeWidth="2.5" />
          <circle cx="36" cy="22" r="3.5" fill="#FFC107" />
        </g>
        {/* Play Video Mini Card right of Cap */}
        <rect x="150" y="46" width="52" height="40" rx="6" fill="#3B1D0C" stroke="#FFC107" strokeWidth="1.5" />
        <polygon points="170,58 186,66 170,74" fill="#FFC107" />
        {/* Base */}
        <polygon points="2,138 238,138 262,162 -22,162" fill="#D9D9D9" />
        <polygon points="22,142 218,142 232,152 8,152" fill="#2A160B" />
      </g>

      {/* Open Glowing Book foreground */}
      <g transform="translate(214, 290)">
        <polygon points="0,34 126,18 126,56 0,58" fill="#FFF7EB" stroke="#FFC107" strokeWidth="1.8" />
        <polygon points="126,18 252,34 252,58 126,56" fill="#FFE6C2" stroke="#FFC107" strokeWidth="1.8" />
        <ellipse cx="126" cy="18" rx="54" ry="12" fill="#FFC107" fillOpacity="0.45" />
      </g>

      {/* Stack of Books Left */}
      <g transform="translate(88, 226)">
        <rect x="0" y="48" width="96" height="18" rx="4" fill="#FF6B00" stroke="#FFF3C4" strokeOpacity="0.5" />
        <rect x="8" y="30" width="88" height="18" rx="4" fill="#FFB300" stroke="#FFF3C4" strokeOpacity="0.5" />
        <rect x="4" y="12" width="92" height="18" rx="4" fill="#3B1D0C" stroke="#FFC107" />
      </g>

      {/* Top-Left Growth Bar Panel */}
      <g transform="translate(152, 26)">
        <rect x="0" y="0" width="114" height="78" rx="11" fill="url(#tcGlass)" stroke="#FFC107" strokeWidth="1.6" />
        {[14, 24, 34, 46].map((h, i) => (
          <rect key={i} x={16 + i * 21} y={64 - h} width="13" height={h} rx="2.5" fill="url(#tcGold)" />
        ))}
        <path d="M16 44 L44 30 L72 20 L98 10" stroke="#FFF3C4" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Top-Center Classroom Panel */}
      <g transform="translate(316, 16)">
        <rect x="0" y="0" width="128" height="82" rx="11" fill="url(#tcGlass)" stroke="#FF9800" strokeWidth="1.6" />
        <circle cx="44" cy="30" r="8" fill="#FFC107" />
        <path d="M30 48 C30 40 58 40 58 48" fill="#FF8C00" />
        <rect x="64" y="22" width="48" height="24" rx="4" fill="#2A160B" stroke="#FFC107" strokeOpacity="0.7" />
        {[34, 58, 82, 102].map((cx) => (
          <circle key={cx} cx={cx} cy="66" r="5" fill="#FFF3C4" />
        ))}
      </g>

      {/* Right Target Icon Card */}
      <g transform="translate(494, 60)">
        <rect x="0" y="0" width="108" height="90" rx="12" fill="url(#tcGlass)" stroke="#FFC107" strokeWidth="1.6" />
        <circle cx="54" cy="45" r="24" fill="#FF6B00" stroke="#FFF3C4" strokeWidth="2" />
        <circle cx="54" cy="45" r="15" fill="#FFF3C4" />
        <circle cx="54" cy="45" r="7" fill="#FF6B00" />
      </g>

      {/* Secondary Presentation Laptop Right */}
      <g transform="translate(422, 198)">
        <rect x="8" y="0" width="108" height="68" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
        <rect x="14" y="6" width="96" height="56" rx="4" fill="#180D07" />
        {[12, 20, 28, 36].map((h, i) => (
          <rect key={i} x={24 + i * 18} y={54 - h} width="11" height={h} rx="2" fill="url(#tcGold)" />
        ))}
        <polygon points="0,68 124,68 138,80 -14,80" fill="#D9D9D9" />
      </g>

      {/* Glowing Light Bulb Bottom-Right */}
      <g transform="translate(566, 268)">
        <ellipse cx="0" cy="42" rx="34" ry="9" fill="#2A160B" stroke="#FFC107" />
        <path d="M-20 -6 C-20 -22 -12 -32 0 -32 C12 -32 20 -22 20 -6 C20 6 11 12 10 22 H-10 C-11 12 -20 6 -20 -6 Z" fill="url(#tcGold)" />
        <rect x="-8" y="24" width="16" height="10" rx="3" fill="#D9D9D9" />
      </g>
    </svg>
  );
}

/* SECTION 2: 6 TRAINING TOPIC ILLUSTRATIONS */
export function TcAiChipIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="tcAiG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <g transform="translate(90, 60)">
        {[-22, 0, 22].map((p) => (
          <g key={p}>
            <rect x={p - 3} y="-48" width="6" height="12" rx="2" fill="url(#tcAiG)" />
            <rect x={p - 3} y="36" width="6" height="12" rx="2" fill="url(#tcAiG)" />
            <rect x="-48" y={p - 3} width="12" height="6" rx="2" fill="url(#tcAiG)" />
            <rect x="36" y={p - 3} width="12" height="6" rx="2" fill="url(#tcAiG)" />
          </g>
        ))}
        <rect x="-36" y="-36" width="72" height="72" rx="12" fill="url(#tcAiG)" />
        <rect x="-30" y="-30" width="60" height="60" rx="9" fill="#231209" />
        <text x="0" y="11" textAnchor="middle" fill="url(#tcAiG)" fontSize="28" fontWeight="900" fontFamily="system-ui, sans-serif">
          AI
        </text>
      </g>
    </svg>
  );
}

export function TcProductivityLaptopIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 190 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(22, 16)">
        <rect x="10" y="0" width="126" height="76" rx="7" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="18" y="8" width="110" height="60" rx="4" fill="#FFF7EB" />
        <rect x="26" y="16" width="42" height="22" rx="4" fill="#FF8C00" />
        <rect x="74" y="16" width="44" height="22" rx="4" fill="#FFC107" />
        <rect x="26" y="44" width="92" height="16" rx="4" fill="#FFE0B2" />
        <polygon points="0,76 146,76 160,90 -14,90" fill="#D9D9D9" />
      </g>
    </svg>
  );
}

export function TcBusinessDashboardsIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 190 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="tcDashG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <rect x="16" y="20" width="106" height="72" rx="8" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
      {[18, 28, 38].map((h, i) => (
        <rect key={i} x={30 + i * 24} y={78 - h} width="14" height={h} rx="3" fill="url(#tcDashG)" />
      ))}
      <g transform="translate(144, 62)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <rect key={deg} x="-4" y="-22" width="8" height="44" rx="2" fill="url(#tcDashG)" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="15" fill="url(#tcDashG)" />
        <circle cx="0" cy="0" r="6" fill="#231209" />
      </g>
    </svg>
  );
}

export function TcMarketingMegaphoneIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 190 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="tcMegG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <g transform="translate(14, 34) rotate(-14)">
        <polygon points="10,18 58,0 58,46 10,28" fill="url(#tcMegG)" />
        <rect x="0" y="18" width="12" height="10" rx="3" fill="#FF6B00" />
      </g>
      <g transform="translate(76, 22)">
        <rect x="6" y="0" width="86" height="62" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
        {[14, 24, 34, 42].map((h, i) => (
          <rect key={i} x={18 + i * 16} y={54 - h} width="10" height={h} rx="2" fill="url(#tcMegG)" />
        ))}
        <polygon points="0,62 98,62 110,74 -12,74" fill="#D9D9D9" />
      </g>
    </svg>
  );
}

export function TcAutomationGearIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 190 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="tcAutoG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <path d="M96 46 V68 M40 68 H152 M40 68 V82 M96 68 V82 M152 68 V82" stroke="#FFC107" strokeWidth="2" />
      <g transform="translate(96, 36)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <rect key={deg} x="-4" y="-22" width="8" height="44" rx="2" fill="url(#tcAutoG)" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="15" fill="url(#tcAutoG)" />
        <polygon points="-4,-6 7,0 -4,6" fill="#231209" />
      </g>
      {[20, 76, 132].map((x, i) => (
        <rect key={i} x={x} y="82" width="40" height="22" rx="5" fill="#3B1D0C" stroke="#FFC107" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

export function TcTechGlobeIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 190 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="95" cy="102" rx="68" ry="11" fill="#2A150A" stroke="#FF8C00" />
      <circle cx="95" cy="54" r="38" fill="#2D1609" stroke="#FFC107" strokeWidth="2" />
      <ellipse cx="95" cy="54" rx="18" ry="38" stroke="#FF8C00" strokeWidth="1.6" />
      <line x1="57" y1="54" x2="133" y2="54" stroke="#FFC107" strokeWidth="1.6" />
      <path d="M62 36 Q95 44 128 36 M62 72 Q95 64 128 72" stroke="#FF8C00" strokeWidth="1.4" fill="none" />
      <circle cx="78" cy="40" r="3" fill="#FFF3C4" />
      <circle cx="114" cy="64" r="3" fill="#FFF3C4" />
    </svg>
  );
}

/* SECTION 3: 7 COMPACT CONSULTING ICONS */
export function TcConsultIcon({ index = 0, className = '' }) {
  const gold = '#FFC107';
  const orange = '#FF8C00';
  return (
    <svg viewBox="0 0 120 82" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {index === 0 && (
        <g>
          <rect x="44" y="10" width="32" height="14" rx="3" fill={gold} />
          <path d="M60 24 V38 M28 38 H92 M28 38 V48 M60 38 V48 M92 38 V48" stroke={gold} strokeWidth="2" />
          <rect x="16" y="48" width="24" height="16" rx="3" fill={orange} />
          <rect x="48" y="48" width="24" height="16" rx="3" fill={gold} />
          <rect x="80" y="48" width="24" height="16" rx="3" fill="#FF6B00" />
        </g>
      )}
      {index === 1 && (
        <g transform="translate(22, 12)">
          <rect x="6" y="0" width="64" height="44" rx="5" fill="#23130A" stroke={gold} strokeWidth="1.8" />
          <path d="M16 32 L32 20 L44 24 L60 12" stroke={gold} strokeWidth="3" strokeLinecap="round" />
          <polygon points="0,44 76,44 84,54 -8,54" fill="#D9D9D9" />
        </g>
      )}
      {index === 2 && (
        <g transform="translate(60, 41)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <rect key={deg} x="-4" y="-26" width="8" height="52" rx="2" fill={gold} transform={`rotate(${deg})`} />
          ))}
          <circle cx="0" cy="0" r="18" fill={gold} />
          <circle cx="0" cy="0" r="11" fill="#231209" />
          <polygon points="-3,-5 6,0 -3,5" fill={gold} />
        </g>
      )}
      {index === 3 && (
        <g transform="translate(34, 8)">
          <rect x="0" y="6" width="52" height="60" rx="6" fill="#FFF7EB" stroke={gold} strokeWidth="1.8" />
          <rect x="14" y="0" width="24" height="10" rx="3" fill="#FF6B00" />
          <text x="26" y="28" textAnchor="middle" fill="#24130D" fontSize="13" fontWeight="900" fontFamily="system-ui, sans-serif">
            SOP
          </text>
          <rect x="10" y="38" width="32" height="5" rx="2.5" fill={orange} />
          <rect x="10" y="48" width="26" height="5" rx="2.5" fill="#D4B499" />
        </g>
      )}
      {index === 4 && (
        <g transform="translate(20, 14)">
          <rect x="6" y="0" width="60" height="42" rx="5" fill="#23130A" stroke={gold} strokeWidth="1.8" />
          <polygon points="0,42 72,42 80,52 -8,52" fill="#D9D9D9" />
          <circle cx="72" cy="36" r="14" fill={gold} />
          <circle cx="72" cy="36" r="6" fill="#231209" />
        </g>
      )}
      {index === 5 && (
        <g transform="translate(20, 12)">
          <rect x="6" y="0" width="62" height="42" rx="5" fill="#23130A" stroke={gold} strokeWidth="1.8" />
          {[10, 18, 26].map((h, i) => (
            <rect key={i} x={18 + i * 14} y={34 - h} width="8" height={h} rx="2" fill={gold} />
          ))}
          <circle cx="70" cy="36" r="13" fill="#231209" stroke={gold} strokeWidth="3.5" />
          <line x1="79" y1="45" x2="88" y2="54" stroke={gold} strokeWidth="4" strokeLinecap="round" />
        </g>
      )}
      {index === 6 && (
        <g transform="translate(24, 14)">
          {[14, 24, 34, 46].map((h, i) => (
            <rect key={i} x={i * 18} y={54 - h} width="12" height={h} rx="2.5" fill={gold} />
          ))}
          <path d="M4 34 L32 20 L66 6" stroke="#FFF3C4" strokeWidth="3" strokeLinecap="round" />
          <polygon points="60,4 70,3 68,14" fill={gold} />
        </g>
      )}
    </svg>
  );
}

/* SECTION 4: Centre Classroom & Instructor Illustration */
export function TcClassroomIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 380 280" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="tcClassAura" cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#FF6B00" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tcClassGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="48%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>

      <ellipse cx="190" cy="145" rx="168" ry="122" fill="url(#tcClassAura)" />

      {/* Glowing Circular Platform */}
      <ellipse cx="194" cy="236" rx="154" ry="30" fill="#1E1008" stroke="#FF8C00" strokeWidth="2" />
      <ellipse cx="194" cy="227" rx="124" ry="22" fill="#32180A" stroke="url(#tcClassGold)" strokeWidth="2.2" />
      <ellipse cx="194" cy="223" rx="88" ry="14" fill="#FFC107" fillOpacity="0.26" />

      {/* Instructor Laptop */}
      <g transform="translate(86, 46)">
        <rect x="14" y="0" width="194" height="126" rx="10" fill="#23130A" stroke="#FFC107" strokeWidth="2.2" />
        <rect x="22" y="8" width="178" height="110" rx="5" fill="#170E08" />
        {/* Instructor Figure */}
        <circle cx="88" cy="44" r="14" fill="url(#tcClassGold)" />
        <path d="M64 82 C64 62 112 62 112 82" fill="#FF8C00" />
        {/* Presentation Board beside Instructor */}
        <rect x="122" y="28" width="60" height="44" rx="5" fill="#3B1D0C" stroke="#FFC107" />
        <line x1="132" y1="42" x2="170" y2="42" stroke="#FFF3C4" strokeWidth="3" strokeLinecap="round" />
        <line x1="132" y1="54" x2="160" y2="54" stroke="#FFC107" strokeWidth="3" strokeLinecap="round" />
        {/* Base */}
        <polygon points="2,126 220,126 244,148 -22,148" fill="#D9D9D9" />
      </g>

      {/* Books Stack Left */}
      <g transform="translate(30, 152)">
        <rect x="0" y="34" width="76" height="16" rx="4" fill="#FF6B00" stroke="#FFF3C4" strokeOpacity="0.45" />
        <rect x="6" y="17" width="70" height="16" rx="4" fill="#FFB300" stroke="#FFF3C4" strokeOpacity="0.45" />
        <rect x="3" y="0" width="72" height="16" rx="4" fill="#3B1D0C" stroke="#FFC107" />
      </g>

      {/* Foreground 3 Student/Participant Figures */}
      {[156, 200, 244].map((cx, i) => (
        <g key={cx} transform={`translate(${cx}, ${i === 1 ? 190 : 196})`}>
          <circle cx="0" cy="-18" r={i === 1 ? 13 : 11} fill="url(#tcClassGold)" />
          <path d={`M${i === 1 ? -19 : -16} 18 C${i === 1 ? -19 : -16} -2 ${i === 1 ? 19 : 16} -2 ${i === 1 ? 19 : 16} 18 Z`} fill="#FF8C00" />
        </g>
      ))}
    </svg>
  );
}

/* SECTION 6: Final CTA Learning & Knowledge Illustration */
export function TcFinalCtaIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 560 300" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="tcFinAura" cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0.46" />
          <stop offset="52%" stopColor="#FF6B00" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tcFinGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="48%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>

      <ellipse cx="290" cy="170" rx="250" ry="125" fill="url(#tcFinAura)" />

      {/* Circular Glowing Platform */}
      <ellipse cx="292" cy="244" rx="224" ry="38" fill="#1E1008" stroke="#FF8C00" strokeWidth="2" />
      <ellipse cx="292" cy="234" rx="184" ry="28" fill="#32180A" stroke="url(#tcFinGold)" strokeWidth="2.4" />
      <ellipse cx="292" cy="228" rx="134" ry="18" fill="#FFC107" fillOpacity="0.28" />

      {/* Stack of Books Left */}
      <g transform="translate(86, 136)">
        <rect x="0" y="54" width="96" height="18" rx="4" fill="#FF6B00" stroke="#FFF3C4" strokeOpacity="0.45" />
        <rect x="6" y="36" width="88" height="18" rx="4" fill="#FFB300" stroke="#FFF3C4" strokeOpacity="0.45" />
        <rect x="3" y="18" width="92" height="18" rx="4" fill="#3B1D0C" stroke="#FFC107" />
        <rect x="8" y="0" width="84" height="18" rx="4" fill="#FF8C00" stroke="#FFF3C4" strokeOpacity="0.45" />
      </g>

      {/* Center Open Learning Laptop with Graduation Cap */}
      <g transform="translate(174, 72)">
        <rect x="14" y="0" width="184" height="118" rx="10" fill="#23130A" stroke="#FFC107" strokeWidth="2.2" />
        <rect x="22" y="8" width="168" height="102" rx="5" fill="#170E08" />
        <g transform="translate(106, 56)">
          <polygon points="0,-24 44,-6 0,12 -44,-6" fill="url(#tcFinGold)" />
          <rect x="-20" y="4" width="40" height="16" rx="4" fill="#FF8C00" />
          <line x1="36" y1="-2" x2="36" y2="20" stroke="#FFF3C4" strokeWidth="2.5" />
        </g>
        <polygon points="2,118 210,118 232,140 -20,140" fill="#D9D9D9" />
      </g>

      {/* Glowing Light Bulb beside Laptop */}
      <g transform="translate(402, 130)">
        <ellipse cx="0" cy="68" rx="44" ry="12" fill="#2A160B" stroke="#FFC107" />
        <path d="M-26 -8 C-26 -28 -14 -42 0 -42 C14 -42 26 -28 26 -8 C26 6 14 14 12 28 H-12 C-14 14 -26 6 -26 -8 Z" fill="url(#tcFinGold)" />
        <rect x="-10" y="30" width="20" height="14" rx="4" fill="#D9D9D9" />
      </g>

      {/* Growth Chart Panel Far Right */}
      <g transform="translate(450, 96)">
        <rect x="0" y="0" width="96" height="84" rx="10" fill="#2D1609" stroke="#FFC107" strokeWidth="1.6" />
        {[16, 26, 36, 50].map((h, i) => (
          <rect key={i} x={14 + i * 18} y={70 - h} width="12" height={h} rx="2.5" fill="url(#tcFinGold)" />
        ))}
      </g>
    </svg>
  );
}
