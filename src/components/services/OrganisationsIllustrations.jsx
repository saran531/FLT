import { getImageDimensions } from '../../utils/imageDimensions'

export function OeHeroIllustration({ logoSrc, className = '' }) {
  return (
    <div className={`flt-oe-hero-illus-wrap ${className}`}>
      <svg viewBox="0 0 660 410" className="flt-oe-hero-svg-canvas" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="oeHeroAura" cx="56%" cy="52%" r="48%">
            <stop offset="0%" stopColor="#FFC107" stopOpacity="0.48" />
            <stop offset="48%" stopColor="#FF6B00" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#151515" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="oeGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF3C4" />
            <stop offset="46%" stopColor="#FFC107" />
            <stop offset="100%" stopColor="#FF6B00" />
          </linearGradient>
          <linearGradient id="oeGlass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5C2D12" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#1B0F09" stopOpacity="0.94" />
          </linearGradient>
        </defs>

        <ellipse cx="386" cy="215" rx="268" ry="180" fill="url(#oeHeroAura)" />

        {/* Energy Connectors */}
        <path d="M214 68 L284 114" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
        <path d="M312 68 L338 106" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
        <path d="M518 68 L452 106" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
        <path d="M180 156 L262 184" stroke="#FF8C00" strokeOpacity="0.72" strokeWidth="2" />
        <path d="M566 158 L488 184" stroke="#FF8C00" strokeOpacity="0.72" strokeWidth="2" />
        <path d="M196 274 L276 254" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
        <path d="M548 274 L486 254" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />

        {/* Glowing Circular Platform under Central Corporate Building */}
        <ellipse cx="384" cy="284" rx="184" ry="34" fill="#1E1008" stroke="#FF8C00" strokeWidth="2" />
        <ellipse cx="384" cy="276" rx="150" ry="26" fill="#32180A" stroke="url(#oeGold)" strokeWidth="2.4" />
        <ellipse cx="384" cy="271" rx="108" ry="15" fill="#FFC107" fillOpacity="0.28" />

        {/* Central Illuminated Modern Corporate HQ */}
        <g transform="translate(262, 66)">
          {/* Left Wing */}
          <rect x="0" y="96" width="84" height="102" rx="4" fill="#231814" stroke="#FFC107" strokeWidth="1.5" />
          {[108, 128, 148, 168].map((y) => (
            <rect key={y} x="8" y={y} width="68" height="11" rx="2" fill="#FFC107" fillOpacity={y > 140 ? 0.85 : 0.45} />
          ))}
          {/* Center Glass Tower */}
          <polygon points="84,32 162,4 162,198 84,198" fill="#2A1C16" stroke="#FFC107" strokeWidth="1.8" />
          {[76, 98, 120, 142].map((y) => (
            <rect key={y} x="92" y={y} width="62" height="12" rx="2" fill="#FF9800" fillOpacity="0.78" />
          ))}
          <rect x="94" y="164" width="58" height="34" rx="3" fill="#FFC107" />
          {/* Right Wing */}
          <polygon points="162,4 226,56 226,198 162,198" fill="#1E1410" stroke="#FF8C00" strokeWidth="1.5" />
          {[80, 102, 124, 146, 168].map((y) => (
            <rect key={y} x="170" y={y} width="46" height="11" rx="2" fill="#FFB300" fillOpacity="0.52" />
          ))}
          {/* Greenery */}
          <circle cx="-2" cy="184" r="14" fill="#65A30D" />
          <circle cx="230" cy="184" r="14" fill="#65A30D" />
        </g>

        {/* Surrounding Connected Panels */}
        {/* Top-Left: Digital Platform Laptop */}
        <g transform="translate(132, 18)">
          <rect x="8" y="0" width="90" height="56" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
          <rect x="14" y="6" width="78" height="44" rx="3" fill="#170E08" />
          <rect x="20" y="12" width="66" height="24" rx="3" fill="#FF8C00" />
          <polygon points="0,56 106,56 116,66 -10,66" fill="#D9D9D9" />
        </g>

        {/* Top-Center: AI Chip */}
        <g transform="translate(292, 48)">
          <rect x="-26" y="-26" width="52" height="52" rx="9" fill="url(#oeGold)" />
          <rect x="-21" y="-21" width="42" height="42" rx="7" fill="#231209" />
          <text x="0" y="8" textAnchor="middle" fill="url(#oeGold)" fontSize="20" fontWeight="900" fontFamily="system-ui, sans-serif">
            AI
          </text>
        </g>

        {/* Top-Right: Workflow Automation Panel */}
        <g transform="translate(476, 18)">
          <rect x="0" y="0" width="98" height="68" rx="9" fill="url(#oeGlass)" stroke="#FFC107" strokeWidth="1.6" />
          <circle cx="49" cy="22" r="10" fill="url(#oeGold)" />
          <path d="M49 32 V42 M26 42 H72" stroke="#FFC107" strokeWidth="1.8" />
          <rect x="16" y="42" width="20" height="14" rx="3" fill="#FF8C00" />
          <rect x="39" y="42" width="20" height="14" rx="3" fill="#FFC107" />
          <rect x="62" y="42" width="20" height="14" rx="3" fill="#FF6B00" />
        </g>

        {/* Mid-Left: Cloud Collaboration */}
        <g transform="translate(86, 114)">
          <path d="M22 38 C14 38 10 30 12 24 C14 18 20 14 27 16 C31 8 41 5 49 10 C56 8 64 13 66 21 C72 23 74 30 70 36 C68 38 64 39 60 39 H22 Z" fill="#FFF3E0" stroke="#FFC107" />
          <circle cx="28" cy="48" r="6" fill="#FF8C00" />
          <circle cx="56" cy="48" r="6" fill="#FF8C00" />
          <circle cx="42" cy="44" r="8" fill="#FFC107" />
          <path d="M22 66 C22 56 62 56 62 66" fill="#FF8C00" />
        </g>

        {/* Lower-Mid-Left: Aa Branding & Megaphone */}
        <g transform="translate(76, 206)">
          <rect x="0" y="0" width="84" height="62" rx="8" fill="url(#oeGlass)" stroke="#FFC107" strokeWidth="1.6" />
          <text x="28" y="34" textAnchor="middle" fill="#FFC107" fontSize="22" fontWeight="800" fontFamily="Georgia, serif">
            Aa
          </text>
          <polygon points="48,28 74,14 74,40 48,32" fill="url(#oeGold)" />
        </g>

        {/* Bottom-Center-Left: Video Training Tablet */}
        <g transform="translate(174, 236)">
          <rect x="0" y="0" width="90" height="58" rx="7" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
          <circle cx="45" cy="24" r="10" fill="#FF6B00" />
          <polygon points="42,19 52,24 42,29" fill="#FFF3C4" />
        </g>

        {/* Mid-Right: Business Analytics Laptop */}
        <g transform="translate(534, 126)">
          <rect x="6" y="0" width="90" height="58" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
          <rect x="12" y="6" width="78" height="46" rx="3" fill="#170E08" />
          {[14, 22, 30, 38].map((h, i) => (
            <rect key={i} x={22 + i * 15} y={48 - h} width="10" height={h} rx="2" fill="url(#oeGold)" />
          ))}
          <polygon points="0,58 102,58 112,68 -10,68" fill="#D9D9D9" />
        </g>

        {/* Bottom-Right: SOP Clipboard */}
        <g transform="translate(524, 214)">
          <rect x="0" y="6" width="76" height="82" rx="7" fill="#FFF7EB" stroke="#FFC107" strokeWidth="1.8" />
          <rect x="22" y="0" width="32" height="12" rx="4" fill="url(#oeGold)" />
          <text x="38" y="32" textAnchor="middle" fill="#24130D" fontSize="15" fontWeight="900" fontFamily="system-ui, sans-serif">
            SOP
          </text>
          <rect x="14" y="44" width="48" height="5" rx="2.5" fill="#FF6B00" />
          <rect x="14" y="56" width="40" height="5" rx="2.5" fill="#D4B499" />
          <rect x="14" y="68" width="44" height="5" rx="2.5" fill="#D4B499" />
        </g>
      </svg>

      {logoSrc && (
        <div className="flt-oe-hero-facade-badge">
          <img src={logoSrc} alt="" aria-hidden="true" className="flt-oe-hero-facade-logo" {...getImageDimensions(logoSrc)} />
        </div>
      )}
    </div>
  );
}

/* CARD 1: Corporate digital platforms */
export function OeCorpPlatformsIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 210 130" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(18, 18)">
        <rect x="8" y="0" width="128" height="78" rx="8" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="16" y="8" width="112" height="62" rx="4" fill="#170E08" />
        <rect x="58" y="26" width="60" height="36" rx="3" fill="#FFF3E0" />
        <polygon points="52,26 124,26 88,12" fill="#FF8C00" />
        <rect x="24" y="20" width="26" height="8" rx="3" fill="#FFC107" />
        <polygon points="0,78 144,78 158,92 -14,92" fill="#D9D9D9" />
      </g>
      <rect x="156" y="46" width="38" height="56" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
      <rect x="162" y="54" width="26" height="20" rx="3" fill="#FF6B00" />
    </svg>
  );
}

/* CARD 2: AI business adoption */
export function OeAiChipIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 210 130" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="oe2Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <ellipse cx="105" cy="108" rx="76" ry="12" fill="#2A150A" stroke="#FF8C00" />
      <g transform="translate(105, 58)">
        {[-20, 0, 20].map((p) => (
          <g key={p}>
            <rect x={p - 3} y="-44" width="6" height="10" rx="2" fill="url(#oe2Gold)" />
            <rect x={p - 3} y="34" width="6" height="10" rx="2" fill="url(#oe2Gold)" />
            <rect x="-44" y={p - 3} width="10" height="6" rx="2" fill="url(#oe2Gold)" />
            <rect x="34" y={p - 3} width="10" height="6" rx="2" fill="url(#oe2Gold)" />
          </g>
        ))}
        <rect x="-32" y="-32" width="64" height="64" rx="11" fill="url(#oe2Gold)" />
        <rect x="-26" y="-26" width="52" height="52" rx="8" fill="#231209" />
        <text x="0" y="9" textAnchor="middle" fill="url(#oe2Gold)" fontSize="24" fontWeight="900" fontFamily="system-ui, sans-serif">
          AI
        </text>
      </g>
    </svg>
  );
}

/* CARD 3: Workflow automation */
export function OeWorkflowAutoIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 210 130" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="oe3Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <path d="M105 48 V68 M46 68 H164 M46 68 V84 M105 68 V84 M164 68 V84" stroke="#FFC107" strokeWidth="2.2" />
      <g transform="translate(105, 36)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <rect key={deg} x="-4" y="-24" width="8" height="48" rx="2" fill="url(#oe3Gold)" transform={`rotate(${deg})`} />
        ))}
        <circle cx="0" cy="0" r="16" fill="url(#oe3Gold)" />
        <circle cx="0" cy="0" r="7" fill="#231209" />
      </g>
      {[28, 87, 146].map((x, i) => (
        <g key={i} transform={`translate(${x}, 84)`}>
          <rect x="0" y="0" width="36" height="26" rx="5" fill="#FF8C00" stroke="#FFF3C4" />
          <path d="M10 13 L15 18 L26 7" stroke="#24130D" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}

/* CARD 4: Business process consulting */
export function OeProcessConsultIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="oe4Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <g transform="translate(14, 22)">
        <rect x="6" y="0" width="114" height="68" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
        {[14, 22, 30, 38].map((h, i) => (
          <rect key={i} x={18 + i * 16} y={58 - h} width="10" height={h} rx="2" fill="url(#oe4Gold)" />
        ))}
        <circle cx="96" cy="36" r="14" fill="#24130D" stroke="#FFC107" strokeWidth="3.5" />
        <line x1="106" y1="46" x2="116" y2="56" stroke="#FFC107" strokeWidth="4" strokeLinecap="round" />
        <polygon points="0,68 126,68 136,78 -10,78" fill="#D9D9D9" />
      </g>
    </svg>
  );
}

/* CARD 5: Cloud and collaboration solutions */
export function OeCloudCollabIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(90, 42)">
        <path d="M-36 16 C-48 16 -54 8 -54 -2 C-54 -14 -44 -22 -34 -24 C-28 -38 -12 -48 2 -48 C20 -48 36 -34 38 -16 C50 -12 58 -2 58 8 C58 18 48 24 36 24 H-36 Z" fill="#FFF3E0" stroke="#FFC107" />
      </g>
      <g transform="translate(90, 84)">
        <circle cx="-24" cy="-8" r="8" fill="#FF8C00" />
        <circle cx="24" cy="-8" r="8" fill="#FF8C00" />
        <circle cx="0" cy="-12" r="10" fill="#FFC107" />
        <path d="M-34 18 C-34 2 34 2 34 18 Z" fill="#FF8C00" />
      </g>
    </svg>
  );
}

/* CARD 6: Branding and digital communication */
export function OeBrandingCommIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="oe6Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <g transform="translate(22, 18)">
        <rect x="0" y="0" width="84" height="62" rx="7" fill="#2A150A" stroke="#FFC107" strokeWidth="1.6" />
        <text x="42" y="42" textAnchor="middle" fill="#FFC107" fontSize="28" fontWeight="800" fontFamily="Georgia, serif">
          Aa
        </text>
      </g>
      <g transform="translate(88, 56) rotate(-14)">
        <polygon points="8,14 48,0 48,36 8,22" fill="url(#oe6Gold)" />
        <rect x="0" y="14" width="10" height="8" rx="2.5" fill="#FF6B00" />
      </g>
      <g transform="translate(20, 84)">
        <rect x="0" y="0" width="76" height="22" rx="4" fill="#24130D" stroke="#FFC107" />
        <rect x="6" y="4" width="14" height="14" rx="2" fill="#FF6B00" />
        <rect x="23" y="4" width="14" height="14" rx="2" fill="#FF8C00" />
        <rect x="40" y="4" width="14" height="14" rx="2" fill="#FFC107" />
        <rect x="57" y="4" width="13" height="14" rx="2" fill="#FFF3C4" />
      </g>
    </svg>
  );
}

/* CARD 7: Corporate training */
export function OeTrainingIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(26, 36)">
        <rect x="6" y="0" width="98" height="58" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="12" y="6" width="86" height="46" rx="3" fill="#170E08" />
        <circle cx="55" cy="28" r="13" fill="#FF8C00" />
        <polygon points="50,22 63,28 50,34" fill="#FFF3C4" />
        <polygon points="0,58 110,58 122,70 -12,70" fill="#D9D9D9" />
      </g>
      <polygon points="108,8 152,22 108,36 64,22" fill="#FF8C00" stroke="#FFF3C4" strokeWidth="1.5" />
    </svg>
  );
}

/* CARD 8: SOP and process development */
export function OeSopDocIllus({ className = '' }) {
  return (
    <svg viewBox="0 0 180 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="oe8Gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="50%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <g transform="translate(46, 12) rotate(-5)">
        <rect x="0" y="6" width="82" height="86" rx="7" fill="#FFF7EB" stroke="#FFC107" strokeWidth="1.8" />
        <rect x="24" y="0" width="34" height="11" rx="4" fill="url(#oe8Gold)" />
        <text x="41" y="34" textAnchor="middle" fill="#24130D" fontSize="17" fontWeight="900" fontFamily="system-ui, sans-serif">
          SOP
        </text>
        {[46, 60, 74].map((y, idx) => (
          <g key={idx}>
            <rect x="14" y={y} width="10" height="10" rx="2" fill="#FF6B00" />
            <rect x="30" y={y + 2} width="38" height="5" rx="2" fill="#D4B499" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/* SECTION 3: Connected Organisational Digital Ecosystem (Symmetrical 8-Node Network around Corporate HQ) */
export function OeConnectedEcosystemIllus({ logoSrc, className = '' }) {
  return (
    <div className={`flt-oe-eco-illus-wrap ${className}`}>
      <svg viewBox="0 0 1080 290" className="flt-oe-eco-svg" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="oeEcoAura" cx="50%" cy="56%" r="48%">
            <stop offset="0%" stopColor="#FFC107" stopOpacity="0.46" />
            <stop offset="56%" stopColor="#FF6B00" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#151515" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="oeEcoGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF3C4" />
            <stop offset="48%" stopColor="#FFC107" />
            <stop offset="100%" stopColor="#FF6B00" />
          </linearGradient>
        </defs>

        <ellipse cx="540" cy="160" rx="400" ry="125" fill="url(#oeEcoAura)" />

        {/* Glowing Energy Lines radiating from Central Corporate HQ */}
        <path d="M540 184 L182 88 M540 192 L126 176 M540 198 L286 226 M540 176 L338 112" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />
        <path d="M540 176 L744 102 M540 184 L898 88 M540 192 L954 176 M540 198 L774 226" stroke="#FFC107" strokeOpacity="0.72" strokeWidth="2" />

        {/* Central Circular Platform & Corporate HQ */}
        <ellipse cx="540" cy="238" rx="184" ry="34" fill="#1E1008" stroke="#FF8C00" strokeWidth="2" />
        <ellipse cx="540" cy="230" rx="146" ry="25" fill="#32180A" stroke="url(#oeEcoGold)" strokeWidth="2.4" />
        <g transform="translate(432, 62)">
          <rect x="0" y="76" width="76" height="84" rx="4" fill="#231814" stroke="#FFC107" />
          <polygon points="76,28 144,4 144,160 76,160" fill="#2A1C16" stroke="#FFC107" strokeWidth="1.6" />
          <polygon points="144,4 206,48 206,160 144,160" fill="#1E1410" stroke="#FF8C00" />
          <rect x="86" y="132" width="48" height="28" rx="3" fill="#FFC107" />
          <circle cx="0" cy="148" r="13" fill="#65A30D" />
          <circle cx="206" cy="148" r="13" fill="#65A30D" />
        </g>

        {/* Left Nodes */}
        <g transform="translate(182, 80)">
          <ellipse cx="0" cy="30" rx="52" ry="11" fill="#231208" stroke="#FF8C00" />
          <rect x="-28" y="-12" width="56" height="34" rx="4" fill="#23130A" stroke="#FFC107" />
        </g>
        <g transform="translate(338, 108)">
          <ellipse cx="0" cy="32" rx="48" ry="11" fill="#231208" stroke="#FF8C00" />
          <rect x="-18" y="-12" width="36" height="36" rx="6" fill="url(#oeEcoGold)" />
          <text x="0" y="12" textAnchor="middle" fill="#231209" fontSize="14" fontWeight="900" fontFamily="system-ui, sans-serif">
            AI
          </text>
        </g>
        <g transform="translate(126, 174)">
          <ellipse cx="0" cy="32" rx="54" ry="12" fill="#231208" stroke="#FF8C00" />
          <circle cx="0" cy="-2" r="16" fill="#FFF3E0" stroke="#FFC107" />
          <circle cx="0" cy="10" r="8" fill="#FF8C00" />
        </g>
        <g transform="translate(286, 224)">
          <ellipse cx="0" cy="30" rx="54" ry="12" fill="#231208" stroke="#FF8C00" />
          <rect x="-26" y="-12" width="52" height="34" rx="5" fill="#2A150A" stroke="#FFC107" />
          <text x="0" y="12" textAnchor="middle" fill="#FFC107" fontSize="16" fontWeight="800" fontFamily="Georgia, serif">
            Aa
          </text>
        </g>

        {/* Right Nodes */}
        <g transform="translate(744, 98)">
          <ellipse cx="0" cy="32" rx="52" ry="11" fill="#231208" stroke="#FF8C00" />
          <circle cx="0" cy="-2" r="14" fill="url(#oeEcoGold)" />
          <circle cx="0" cy="-2" r="5" fill="#231209" />
        </g>
        <g transform="translate(898, 80)">
          <ellipse cx="0" cy="30" rx="54" ry="11" fill="#231208" stroke="#FF8C00" />
          <rect x="-28" y="-12" width="56" height="34" rx="4" fill="#23130A" stroke="#FFC107" />
          {[10, 16, 22].map((h, i) => (
            <rect key={i} x={-16 + i * 12} y={16 - h} width="8" height={h} rx="1.5" fill="url(#oeEcoGold)" />
          ))}
        </g>
        <g transform="translate(774, 224)">
          <ellipse cx="0" cy="30" rx="54" ry="12" fill="#231208" stroke="#FF8C00" />
          <rect x="-26" y="-12" width="52" height="34" rx="4" fill="#23130A" stroke="#FFC107" />
          <circle cx="0" cy="4" r="8" fill="#FF6B00" />
        </g>
        <g transform="translate(954, 174)">
          <ellipse cx="0" cy="32" rx="52" ry="12" fill="#231208" stroke="#FF8C00" />
          <rect x="-22" y="-16" width="44" height="44" rx="5" fill="#FFF7EB" stroke="#FFC107" />
          <text x="0" y="6" textAnchor="middle" fill="#24130D" fontSize="11" fontWeight="900" fontFamily="system-ui, sans-serif">
            SOP
          </text>
        </g>
      </svg>

      {logoSrc && (
        <div className="flt-oe-eco-facade-badge">
          <img src={logoSrc} alt="" aria-hidden="true" className="flt-oe-hero-facade-logo" {...getImageDimensions(logoSrc)} />
        </div>
      )}
    </div>
  );
}

/* SECTION 4: Final Corporate HQ Ecosystem CTA Illustration */
export function OeFinalHqIllus({ logoSrc, className = '' }) {
  return (
    <div className={`flt-oe-final-illus-wrap ${className}`}>
      <svg viewBox="0 0 600 260" className="flt-oe-final-svg-canvas" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="oeFinAura" cx="52%" cy="56%" r="48%">
            <stop offset="0%" stopColor="#FFC107" stopOpacity="0.48" />
            <stop offset="48%" stopColor="#FF6B00" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#151515" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="oeFinGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF3C4" />
            <stop offset="48%" stopColor="#FFC107" />
            <stop offset="100%" stopColor="#FF6B00" />
          </linearGradient>
        </defs>

        <ellipse cx="310" cy="144" rx="260" ry="118" fill="url(#oeFinAura)" />

        {/* Circular Glowing Base Platform */}
        <ellipse cx="312" cy="216" rx="236" ry="30" fill="#1E1008" stroke="#FF8C00" strokeWidth="2" />
        <ellipse cx="312" cy="208" rx="194" ry="22" fill="#32180A" stroke="url(#oeFinGold)" strokeWidth="2.4" />

        {/* Central Corporate HQ */}
        <g transform="translate(204, 34)">
          <rect x="0" y="72" width="76" height="92" rx="4" fill="#231814" stroke="#FFC107" />
          <polygon points="76,24 144,0 144,164 76,164" fill="#2A1C16" stroke="#FFC107" strokeWidth="1.8" />
          <polygon points="144,0 206,46 206,164 144,164" fill="#1E1410" stroke="#FF8C00" />
          <rect x="86" y="134" width="48" height="30" rx="3" fill="#FFC107" />
          <circle cx="-8" cy="152" r="14" fill="#65A30D" />
          <circle cx="212" cy="152" r="14" fill="#65A30D" />
        </g>

        {/* Left Laptop & Cloud */}
        <g transform="translate(88, 134)">
          <rect x="6" y="0" width="90" height="58" rx="6" fill="#23130A" stroke="#FFC107" strokeWidth="1.6" />
          <polygon points="0,58 102,58 112,68 -10,68" fill="#D9D9D9" />
        </g>

        {/* Right AI Chip & Analytics Chart */}
        <g transform="translate(442, 166)">
          <rect x="-24" y="-24" width="48" height="48" rx="8" fill="url(#oeFinGold)" />
          <rect x="-19" y="-19" width="38" height="38" rx="6" fill="#231209" />
          <text x="0" y="8" textAnchor="middle" fill="url(#oeFinGold)" fontSize="18" fontWeight="900" fontFamily="system-ui, sans-serif">
            AI
          </text>
        </g>
        <g transform="translate(494, 132)">
          <rect x="0" y="0" width="84" height="62" rx="8" fill="#23130A" stroke="#FFC107" />
          {[14, 22, 30, 40].map((h, i) => (
            <rect key={i} x={14 + i * 16} y={52 - h} width="10" height={h} rx="2" fill="url(#oeFinGold)" />
          ))}
        </g>
      </svg>

      {logoSrc && (
        <div className="flt-oe-final-facade-badge">
          <img src={logoSrc} alt="" aria-hidden="true" className="flt-oe-hero-facade-logo" {...getImageDimensions(logoSrc)} />
        </div>
      )}
    </div>
  );
}
