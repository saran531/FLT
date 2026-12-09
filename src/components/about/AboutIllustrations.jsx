/**
 * High-definition layered 3D-shaded vector illustrations faithfully reproducing
 * Screenshot 2's exact About Us compositions with infinite resolution sharpness.
 */

export function StoryJourneyIllustration() {
  return (
    <svg viewBox="0 0 540 310" fill="none" className="flt-about-svg-illus" aria-hidden="true">
      <defs>
        <radialGradient id="st-sky-glow" cx="72%" cy="32%" r="58%">
          <stop offset="0%" stopColor="#FFF3C4" stopOpacity="0.92" />
          <stop offset="22%" stopColor="#FFC107" stopOpacity="0.58" />
          <stop offset="52%" stopColor="#FF6B00" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="st-bulb-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF9C4" stopOpacity="0.9" />
          <stop offset="40%" stopColor="#FFC107" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#FF6B00" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="st-road-grad" x1="150" y1="285" x2="435" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF6B00" />
          <stop offset="50%" stopColor="#FFB300" />
          <stop offset="100%" stopColor="#FFF8DC" />
        </linearGradient>
        <linearGradient id="st-mtn-dark" x1="250" y1="120" x2="440" y2="290" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5C361A" />
          <stop offset="65%" stopColor="#26170E" />
          <stop offset="100%" stopColor="#15100C" />
        </linearGradient>
        <linearGradient id="st-mtn-lit" x1="365" y1="95" x2="510" y2="285" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D67C2B" />
          <stop offset="45%" stopColor="#6D3A17" />
          <stop offset="100%" stopColor="#19110D" />
        </linearGradient>
        <linearGradient id="st-book-top" x1="40" y1="210" x2="180" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFB300" />
          <stop offset="100%" stopColor="#E65100" />
        </linearGradient>
        <linearGradient id="st-book-mid" x1="36" y1="238" x2="186" y2="238" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF7A00" />
          <stop offset="100%" stopColor="#A63800" />
        </linearGradient>
        <linearGradient id="st-book-bot" x1="32" y1="266" x2="192" y2="266" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B291E" />
          <stop offset="100%" stopColor="#1C1410" />
        </linearGradient>
        <linearGradient id="st-vignette" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#151515" stopOpacity="0.85" />
          <stop offset="12%" stopColor="#151515" stopOpacity="0" />
          <stop offset="88%" stopColor="#151515" stopOpacity="0" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0.85" />
        </linearGradient>
        <filter id="st-blur" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      {/* Atmospheric dawn sky wash */}
      <rect width="540" height="310" rx="18" fill="url(#st-sky-glow)" />

      {/* Volumetric Sunrise Beams behind Peak */}
      <g opacity="0.28">
        <polygon points="434,102 315,0 385,0" fill="#FFF3C4" />
        <polygon points="434,102 415,0 472,0" fill="#FFC107" />
        <polygon points="434,102 515,0 540,42" fill="#FF8C00" />
      </g>
      <circle cx="434" cy="102" r="46" fill="#FFC107" fillOpacity="0.32" filter="url(#st-blur)" />
      <circle cx="434" cy="102" r="24" fill="#FFF8DC" fillOpacity="0.65" />

      {/* Layered Mountain Range with Illuminated Ridges */}
      <path d="M210 290 L330 148 L442 290 Z" fill="url(#st-mtn-dark)" />
      <path d="M298 290 L434 102 L530 290 Z" fill="url(#st-mtn-lit)" />
      {/* Sunlit facet & crag highlight */}
      <path d="M434 102 L470 162 L442 150 L438 186 L418 158 L398 164 Z" fill="#FFE082" fillOpacity="0.48" />
      <path d="M330 148 L352 178 L330 170 L314 182 Z" fill="#FFB300" fillOpacity="0.3" />

      {/* Summit Flag */}
      <line x1="434" y1="102" x2="434" y2="58" stroke="#FFF3C4" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M434 58 L468 68 L434 79 Z" fill="#FF5722" />
      <path d="M434 58 L468 68 L434 66 Z" fill="#FF9800" fillOpacity="0.6" />

      {/* Illuminated Perspective Winding Golden Path */}
      <path
        d="M175 288 C236 276, 232 238, 294 224 C356 210, 344 172, 398 152 C420 144, 428 124, 434 108"
        stroke="#FF8C00"
        strokeWidth="22"
        strokeLinecap="round"
        opacity="0.34"
        filter="url(#st-blur)"
      />
      <path
        d="M168 288 C232 276, 228 238, 294 224 C356 210, 344 172, 398 152 C420 144, 428 124, 434 108
           L436 108 C432 126, 424 148, 404 157 C354 179, 368 218, 304 234 C244 248, 250 282, 198 292 Z"
        fill="url(#st-road-grad)"
      />
      <path
        d="M182 288 C240 276, 236 239, 298 225 C358 212, 348 174, 400 154 C420 146, 428 125, 434 108"
        stroke="#FFFDF8"
        strokeWidth="2"
        strokeDasharray="6 6"
        strokeOpacity="0.88"
        strokeLinecap="round"
      />

      {/* Base Desk Horizon Shadow */}
      <ellipse cx="116" cy="288" rx="102" ry="12" fill="#0B0705" fillOpacity="0.7" />

      {/* Three Layered 3D Beveled Books */}
      {/* Bottom charcoal hardcover book */}
      <rect x="34" y="256" width="154" height="28" rx="6" fill="url(#st-book-bot)" stroke="#6D4C41" strokeWidth="1" />
      <rect x="48" y="262" width="124" height="15" rx="3" fill="#EFEBE9" fillOpacity="0.82" />
      {/* Middle burnt-orange hardcover book */}
      <rect x="40" y="226" width="144" height="28" rx="6" fill="url(#st-book-mid)" stroke="#FFAB40" strokeOpacity="0.5" strokeWidth="1" />
      <rect x="54" y="232" width="116" height="15" rx="3" fill="#FFF3C4" fillOpacity="0.92" />
      {/* Top golden-amber hardcover book */}
      <rect x="48" y="196" width="128" height="28" rx="6" fill="url(#st-book-top)" stroke="#FFE082" strokeOpacity="0.65" strokeWidth="1" />
      <rect x="62" y="202" width="102" height="15" rx="3" fill="#FFFDF8" fillOpacity="0.96" />

      {/* Sleek 3D Laptop Resting on Top Book */}
      <path d="M68 134 C68 129 72 126 77 126 H147 C152 126 156 129 156 134 V184 H68 V134 Z" fill="#20232C" stroke="#FFC107" strokeWidth="1.8" />
      <rect x="74" y="133" width="76" height="45" rx="3" fill="#12141B" />
      {/* Bar Chart & Upward Glow on Laptop Screen */}
      <rect x="84" y="156" width="10" height="16" rx="2" fill="#FF6B00" />
      <rect x="98" y="149" width="10" height="23" rx="2" fill="#FF8C00" />
      <rect x="112" y="142" width="10" height="30" rx="2" fill="#FFB300" />
      <rect x="126" y="137" width="10" height="35" rx="2" fill="#FFF3C4" />
      <path d="M84 152 L106 144 L132 135" stroke="#FFF8E1" strokeWidth="1.8" strokeLinecap="round" />
      {/* Metallic laptop deck */}
      <path d="M52 185 H172 L182 196 H42 L52 185 Z" fill="#CFD8DC" stroke="#FFFFFF" strokeWidth="0.8" />
      <rect x="92" y="188" width="40" height="3" rx="1.5" fill="#90A4AE" />

      {/* Radiant Volumetric Filament Lightbulb */}
      <circle cx="222" cy="118" r="56" fill="url(#st-bulb-aura)" />
      <circle cx="222" cy="116" r="30" fill="#FFE082" fillOpacity="0.32" filter="url(#st-blur)" />
      <path
        d="M222 86 C206 86, 194 98, 194 113 C194 123, 200 130, 206 138 C209 142, 210 146, 210 150 H234 C234 146, 235 142, 238 138 C244 130, 250 123, 250 113 C250 98, 238 86, 222 86 Z"
        fill="#FFD54F"
        stroke="#FFF8E1"
        strokeWidth="1.5"
      />
      {/* Glass specularity + bright glowing filament */}
      <path d="M204 109 C205 100, 211 94, 218 93" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
      <path d="M214 124 L214 114 C214 109, 230 109, 230 114 L230 124" stroke="#FFFDE7" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M213 116 L222 120 L231 116" stroke="#FF6B00" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="212" y="151" width="20" height="5" rx="2" fill="#B0BEC5" />
      <rect x="214" y="157" width="16" height="4.5" rx="2" fill="#90A4AE" />
      <path d="M217 162 H227 L225 166 H219 Z" fill="#607D8B" />

      {/* Floating Golden Embers */}
      <g fill="#FFE082">
        <circle cx="176" cy="84" r="2.2" />
        <circle cx="272" cy="78" r="2.6" />
        <circle cx="322" cy="144" r="2" />
        <circle cx="268" cy="148" r="1.6" />
        <circle cx="378" cy="96" r="1.8" />
      </g>

      {/* Seamless dark outer blend */}
      <rect width="540" height="310" fill="url(#st-vignette)" />
    </svg>
  )
}

export function VisionMountainIllustration() {
  return (
    <svg viewBox="0 0 280 210" fill="none" className="flt-about-vm-svg" aria-hidden="true">
      <defs>
        <radialGradient id="vis-sky-halo" cx="62%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#FFF3C4" stopOpacity="1" />
          <stop offset="30%" stopColor="#FFC107" stopOpacity="0.72" />
          <stop offset="65%" stopColor="#FF8C00" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#FFF9F0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="vis-mtn-left" x1="35" y1="88" x2="180" y2="195" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8D5B34" />
          <stop offset="100%" stopColor="#3B2414" />
        </linearGradient>
        <linearGradient id="vis-mtn-right" x1="125" y1="68" x2="255" y2="195" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E68A3E" />
          <stop offset="48%" stopColor="#8D4C20" />
          <stop offset="100%" stopColor="#352014" />
        </linearGradient>
        <linearGradient id="vis-edge-fade" x1="0%" y1="100%" x2="0%" y2="75%">
          <stop offset="0%" stopColor="#FFF9F0" stopOpacity="1" />
          <stop offset="100%" stopColor="#FFF9F0" stopOpacity="0" />
        </linearGradient>
        <filter id="vis-bloom" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* Radiant Dawn Halo matching Screenshot 2 */}
      <circle cx="174" cy="78" r="102" fill="url(#vis-sky-halo)" />

      {/* Distant Mist Ridges */}
      <path d="M12 190 L88 112 L162 190 Z" fill="url(#vis-mtn-left)" opacity="0.88" />
      <path d="M88 112 L106 136 L88 130 L72 140 Z" fill="#FFE0B2" opacity="0.45" />

      {/* Main Summit Mountain Peak */}
      <path d="M68 192 L174 78 L266 192 Z" fill="url(#vis-mtn-right)" />
      {/* Sunlit mountain facet */}
      <path d="M174 78 L224 142 L192 126 L186 156 L160 132 L144 138 Z" fill="#FFE082" opacity="0.62" />
      {/* Shadowed left ridge plane */}
      <path d="M68 192 L174 78 L160 132 L122 192 Z" fill="#3D2414" opacity="0.65" />

      {/* Floating Glowing Target Bullseye */}
      <circle cx="174" cy="60" r="34" fill="#FFC107" fillOpacity="0.45" filter="url(#vis-bloom)" />
      <circle cx="174" cy="60" r="27" fill="#FFFFFF" stroke="#FF6B00" strokeWidth="5" />
      <circle cx="174" cy="60" r="17" fill="#FFFFFF" stroke="#FF8C00" strokeWidth="4.2" />
      <circle cx="174" cy="60" r="7.5" fill="#FF6B00" />
      {/* Arrow embedded in bullseye */}
      <line x1="212" y1="24" x2="177" y2="57" stroke="#26170E" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M206 20 L218 18 L213 30 L202 31 Z" fill="#FFC107" stroke="#FF6B00" strokeWidth="1" />

      {/* Soft cream fade at base */}
      <rect width="280" height="210" fill="url(#vis-edge-fade)" />
    </svg>
  )
}

export function MissionGearIllustration() {
  return (
    <svg viewBox="0 0 280 210" fill="none" className="flt-about-vm-svg" aria-hidden="true">
      <defs>
        <radialGradient id="mis-aura" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#FFF3C4" stopOpacity="0.95" />
          <stop offset="40%" stopColor="#FFC107" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFF9F0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mis-gear-face" x1="88" y1="26" x2="192" y2="132" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="35%" stopColor="#FFC107" />
          <stop offset="75%" stopColor="#FF8C00" />
          <stop offset="100%" stopColor="#E65100" />
        </linearGradient>
        <linearGradient id="mis-dais" x1="55" y1="150" x2="225" y2="195" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6D3B14" />
          <stop offset="50%" stopColor="#2A170C" />
          <stop offset="100%" stopColor="#5C3110" />
        </linearGradient>
        <filter id="mis-bloom" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <circle cx="140" cy="96" r="88" fill="url(#mis-aura)" />

      {/* Holographic Circular Pedestal Discs */}
      <ellipse cx="140" cy="176" rx="88" ry="20" fill="url(#mis-dais)" />
      <ellipse cx="140" cy="170" rx="80" ry="17" fill="none" stroke="#FFC107" strokeWidth="2.8" />
      <ellipse cx="140" cy="166" rx="60" ry="12.5" fill="none" stroke="#FFE082" strokeWidth="2" />
      <ellipse cx="140" cy="163" rx="44" ry="9" fill="#FFC107" fillOpacity="0.52" filter="url(#mis-bloom)" />

      {/* 3D Gear Extruded Depth Shadow + Main Gleaming Gear */}
      <g transform="translate(140, 90)">
        {/* Back depth rim */}
        <path
          transform="translate(4, 5)"
          d="M-9,-48 L9,-48 L12,-35 C16,-34 20,-32 24,-29.5 L35,-36.5 L46,-23.5 L36,-14.5 C38,-10.5 39,-6.5 39.5,-2.5 L52,2 L48,18.5 L35.5,19.5 C33.8,23.5 31.5,27.2 28.5,30.5 L34,42.5 L20,50.5 L12,39.5 C8,40.8 4,41.5 0,41.5 C-4,41.5 -8,40.8 -12,39.5 L-20,50.5 L-34,42.5 L-28.5,30.5 C-31.5,27.2 -33.8,23.5 -35.5,19.5 L-48,18.5 L-52,2 L-39.5,-2.5 C-39,-6.5 -38,-10.5 -36,-14.5 L-46,-23.5 L-35,-36.5 L-24,-29.5 C-20,-32 -16,-34 -12,-35 Z"
          fill="#B34700"
        />
        {/* Front sunlit golden face */}
        <path
          d="M-9,-48 L9,-48 L12,-35 C16,-34 20,-32 24,-29.5 L35,-36.5 L46,-23.5 L36,-14.5 C38,-10.5 39,-6.5 39.5,-2.5 L52,2 L48,18.5 L35.5,19.5 C33.8,23.5 31.5,27.2 28.5,30.5 L34,42.5 L20,50.5 L12,39.5 C8,40.8 4,41.5 0,41.5 C-4,41.5 -8,40.8 -12,39.5 L-20,50.5 L-34,42.5 L-28.5,30.5 C-31.5,27.2 -33.8,23.5 -35.5,19.5 L-48,18.5 L-52,2 L-39.5,-2.5 C-39,-6.5 -38,-10.5 -36,-14.5 L-46,-23.5 L-35,-36.5 L-24,-29.5 C-20,-32 -16,-34 -12,-35 Z"
          fill="url(#mis-gear-face)"
          stroke="#FFF8DC"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        <circle cx="0" cy="0" r="22" fill="#FFF8E1" stroke="#FF8C00" strokeWidth="3.5" />
        <circle cx="0" cy="0" r="10" fill="#FF6B00" />
      </g>

      {/* Orbital Glowing Sparks */}
      <ellipse cx="140" cy="94" rx="84" ry="26" transform="rotate(-14 140 94)" stroke="#FFB300" strokeWidth="1.8" strokeDasharray="5 5" opacity="0.72" />
      <circle cx="68" cy="70" r="3.2" fill="#FF8C00" />
      <circle cx="212" cy="112" r="3.8" fill="#FFC107" />
    </svg>
  )
}

export function PhilosophyGlobeIllustration() {
  return (
    <svg viewBox="0 0 440 310" fill="none" className="flt-about-svg-illus" aria-hidden="true">
      <defs>
        <radialGradient id="ph-aura" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#FFF8DC" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#FFC107" stopOpacity="0.45" />
          <stop offset="68%" stopColor="#FF8C00" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFF9F0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ph-globe-fill" cx="38%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFF8DC" />
          <stop offset="35%" stopColor="#FFC107" />
          <stop offset="75%" stopColor="#FF7A00" />
          <stop offset="100%" stopColor="#C74B00" />
        </radialGradient>
        <filter id="ph-bloom" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      <circle cx="220" cy="140" r="145" fill="url(#ph-aura)" />

      {/* Central Illuminated World Globe with Rim Halo */}
      <circle cx="220" cy="134" r="80" fill="#FF9800" fillOpacity="0.32" filter="url(#ph-bloom)" />
      <circle cx="220" cy="134" r="72" fill="url(#ph-globe-fill)" opacity="0.94" stroke="#FFF8E1" strokeWidth="1.5" />
      {/* Subtle stylized continent shapes */}
      <path d="M185 95 C195 88, 212 92, 218 106 C225 118, 205 128, 198 142 C192 152, 180 144, 178 128 C176 112, 178 102, 185 95 Z" fill="#FFF8E1" fillOpacity="0.35" />
      <path d="M236 102 C252 98, 266 112, 264 132 C262 150, 248 164, 234 156 C226 150, 224 128, 230 112 Z" fill="#FFF8E1" fillOpacity="0.32" />
      {/* Wireframe grid */}
      <ellipse cx="220" cy="134" rx="34" ry="72" stroke="#FFFDF8" strokeWidth="1.4" opacity="0.62" />
      <ellipse cx="220" cy="134" rx="72" ry="26" stroke="#FFFDF8" strokeWidth="1.4" opacity="0.62" />
      <line x1="148" y1="134" x2="292" y2="134" stroke="#FFFDF8" strokeWidth="1.4" opacity="0.58" />
      <line x1="220" y1="62" x2="220" y2="206" stroke="#FFFDF8" strokeWidth="1.4" opacity="0.58" />

      {/* Connecting Light Arcs */}
      <path d="M98 136 Q130 132 148 134" stroke="#FF8C00" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.7" />
      <path d="M292 118 Q318 108 338 102" stroke="#FF8C00" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.7" />
      <path d="M290 156 Q315 166 336 172" stroke="#FF8C00" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.7" />

      {/* Left Translucent Glass UI Panel: People Empowerment */}
      <g transform="translate(36, 98)">
        <rect width="74" height="58" rx="12" fill="#FFF8EC" fillOpacity="0.95" stroke="#FF9800" strokeWidth="1.8" />
        <circle cx="26" cy="22" r="5.5" fill="#FF6B00" />
        <circle cx="48" cy="22" r="5.5" fill="#FF8C00" />
        <circle cx="37" cy="19" r="6.5" fill="#FFC107" />
        <path d="M16 44 C16 34 36 34 36 44" fill="#FF6B00" />
        <path d="M38 44 C38 34 58 34 58 44" fill="#FF8C00" />
        <path d="M24 44 C24 31 50 31 50 44" fill="#FFB300" />
      </g>

      {/* Top Right Glass UI Panel: Analytics */}
      <g transform="translate(332, 68)">
        <rect width="74" height="58" rx="12" fill="#FFF8EC" fillOpacity="0.95" stroke="#FF9800" strokeWidth="1.8" />
        <rect x="14" y="34" width="9" height="14" rx="2" fill="#FF6B00" />
        <rect x="27" y="26" width="9" height="22" rx="2" fill="#FF8C00" />
        <rect x="40" y="18" width="9" height="30" rx="2" fill="#FFC107" />
        <rect x="53" y="12" width="9" height="36" rx="2" fill="#FFB300" />
      </g>

      {/* Bottom Right Glass UI Panel: Computing Workspace */}
      <g transform="translate(332, 146)">
        <rect width="74" height="56" rx="12" fill="#FFF8EC" fillOpacity="0.95" stroke="#FF9800" strokeWidth="1.8" />
        <rect x="14" y="11" width="46" height="26" rx="4" fill="#2A1C14" stroke="#FF8C00" strokeWidth="1.2" />
        <path d="M10 42 H64 L68 47 H6 Z" fill="#FF8C00" />
      </g>

      {/* Illuminated Concentric Circular Floor Stage */}
      <ellipse cx="220" cy="276" rx="128" ry="20" fill="#FFE0B2" opacity="0.65" />
      <ellipse cx="220" cy="273" rx="98" ry="14" fill="none" stroke="#FF8C00" strokeWidth="2.2" opacity="0.72" />
      <ellipse cx="220" cy="272" rx="62" ry="9" fill="#FFC107" fillOpacity="0.35" />

      {/* Realistic Proportioned Executive Silhouette Facing Globe */}
      <circle cx="220" cy="184" r="11" fill="#2B221D" />
      <path d="M201 205 C201 196 239 196 239 205 L234 240 H206 Z" fill="#322823" />
      <rect x="209" y="238" width="9" height="35" rx="3.5" fill="#1F1814" />
      <rect x="222" y="238" width="9" height="35" rx="3.5" fill="#1F1814" />
    </svg>
  )
}

export function CommitmentCityIllustration() {
  return (
    <svg viewBox="0 0 460 240" fill="none" className="flt-about-svg-illus" aria-hidden="true">
      <defs>
        <radialGradient id="com-sunrise" cx="50%" cy="38%" r="58%">
          <stop offset="0%" stopColor="#FFF8DC" stopOpacity="1" />
          <stop offset="35%" stopColor="#FFD54F" stopOpacity="0.62" />
          <stop offset="72%" stopColor="#FF9800" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#FFFDF8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="com-tower" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE0A3" />
          <stop offset="100%" stopColor="#E69A4A" />
        </linearGradient>
        <linearGradient id="com-arrow-grad" x1="88" y1="168" x2="352" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF6B00" />
          <stop offset="55%" stopColor="#FFB300" />
          <stop offset="100%" stopColor="#FFF3C4" />
        </linearGradient>
        <filter id="com-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      <rect width="460" height="240" rx="18" fill="url(#com-sunrise)" />

      {/* Glass Corporate City Skyline with Warm Lit Windows */}
      <g opacity="0.78">
        <rect x="38" y="118" width="38" height="106" rx="3" fill="url(#com-tower)" />
        <rect x="84" y="96" width="44" height="128" rx="3" fill="url(#com-tower)" />
        <rect x="136" y="70" width="48" height="154" rx="3" fill="url(#com-tower)" />
        <rect x="192" y="48" width="54" height="176" rx="4" fill="#F4A84E" />
        <rect x="254" y="74" width="46" height="150" rx="3" fill="url(#com-tower)" />
        <rect x="308" y="96" width="44" height="128" rx="3" fill="url(#com-tower)" />
        <rect x="360" y="114" width="38" height="110" rx="3" fill="url(#com-tower)" />
      </g>

      {/* Luminous Golden Upward Arrow */}
      <path d="M90 162 Q218 122 336 42" stroke="#FF8C00" strokeWidth="18" strokeLinecap="round" opacity="0.28" filter="url(#com-glow)" />
      <path d="M90 162 Q218 122 336 42" stroke="url(#com-arrow-grad)" strokeWidth="10" strokeLinecap="round" />
      <path d="M320 33 L354 32 L341 62 Z" fill="#FFC107" stroke="#FFF3C4" strokeWidth="1.2" />

      {/* Ground Fade Base */}
      <ellipse cx="230" cy="226" rx="170" ry="12" fill="#FFFDF8" />

      {/* Four Professionals Standing Side-by-Side Looking Ahead */}
      <g>
        {/* Person 1 */}
        <circle cx="122" cy="154" r="11" fill="#2A2420" />
        <path d="M101 177 C101 167 143 167 143 177 L147 224 H97 Z" fill="#2A2420" />
        {/* Person 2 */}
        <circle cx="186" cy="148" r="11.5" fill="#3B312B" />
        <path d="M163 172 C163 161 209 161 209 172 L213 224 H159 Z" fill="#3B312B" />
        {/* Person 3 */}
        <circle cx="252" cy="152" r="11" fill="#5E351A" />
        <path d="M232 175 C232 165 272 165 272 175 L276 224 H228 Z" fill="#8C4B1D" />
        {/* Person 4 */}
        <circle cx="316" cy="155" r="11" fill="#221D1A" />
        <path d="M295 177 C295 167 337 167 337 177 L341 224 H291 Z" fill="#221D1A" />
      </g>
    </svg>
  )
}

export function DigitalHandshakeIllustration() {
  return (
    <svg viewBox="0 0 540 250" fill="none" className="flt-about-svg-illus" aria-hidden="true">
      <defs>
        <radialGradient id="hs-burst" cx="50%" cy="52%" r="50%">
          <stop offset="0%" stopColor="#FFF8DC" stopOpacity="0.72" />
          <stop offset="28%" stopColor="#FFC107" stopOpacity="0.42" />
          <stop offset="62%" stopColor="#FF6B00" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hs-arm-left" x1="25" y1="85" x2="295" y2="165" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.08" />
          <stop offset="45%" stopColor="#FF8C00" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#FFE082" />
        </linearGradient>
        <linearGradient id="hs-arm-right" x1="515" y1="85" x2="245" y2="165" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.08" />
          <stop offset="45%" stopColor="#FFC107" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#FFF3C4" />
        </linearGradient>
        <filter id="hs-blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      {/* Golden Radial Burst */}
      <circle cx="270" cy="126" r="145" fill="url(#hs-burst)" />
      <circle cx="270" cy="128" r="34" fill="#FFE082" fillOpacity="0.4" filter="url(#hs-blur)" />

      {/* Sweeping Luminous Dotted Bottom Wave Ribbons matching Screenshot 2 */}
      <path d="M0 212 C110 172, 230 236, 360 190 C445 160, 500 185, 540 165" stroke="#FF8C00" strokeOpacity="0.45" strokeWidth="2" />
      <path d="M0 226 C140 186, 260 245, 390 202 C465 178, 510 198, 540 185" stroke="#FFC107" strokeOpacity="0.38" strokeWidth="1.5" strokeDasharray="3 5" />

      {/* Network Constellation Lines */}
      <g stroke="#FF9800" strokeWidth="1" opacity="0.36">
        <line x1="35" y1="186" x2="188" y2="142" />
        <line x1="65" y1="54" x2="205" y2="108" />
        <line x1="505" y1="184" x2="352" y2="140" />
        <line x1="475" y1="50" x2="335" y2="106" />
      </g>

      {/* Left Faceted Digital Hand & Forearm */}
      <path
        d="M14 96 L158 112 L212 96 L282 122 L262 152 L214 140 L158 158 L14 144 Z"
        fill="url(#hs-arm-left)"
        fillOpacity="0.28"
        stroke="url(#hs-arm-left)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Polygon wireframe facets inside left arm */}
      <g stroke="#FFB300" strokeOpacity="0.45" strokeWidth="1">
        <line x1="92" y1="104" x2="132" y2="152" />
        <line x1="158" y1="112" x2="158" y2="158" />
        <line x1="158" y1="112" x2="214" y2="140" />
        <line x1="212" y1="96" x2="214" y2="140" />
      </g>

      {/* Right Faceted Digital Hand & Forearm */}
      <path
        d="M526 96 L382 112 L328 96 L254 124 L272 158 L328 140 L382 158 L526 144 Z"
        fill="url(#hs-arm-right)"
        fillOpacity="0.28"
        stroke="url(#hs-arm-right)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <g stroke="#FFF3C4" strokeOpacity="0.45" strokeWidth="1">
        <line x1="448" y1="104" x2="408" y2="152" />
        <line x1="382" y1="112" x2="382" y2="158" />
        <line x1="382" y1="112" x2="328" y2="140" />
        <line x1="328" y1="96" x2="328" y2="140" />
      </g>

      {/* Detailed Clasped Fingers Center */}
      <g stroke="#FFE082" strokeWidth="2.8" strokeLinecap="round">
        <line x1="238" y1="134" x2="264" y2="156" />
        <line x1="250" y1="127" x2="276" y2="149" />
        <line x1="262" y1="120" x2="288" y2="142" />
        <line x1="274" y1="114" x2="298" y2="135" />
      </g>

      {/* Glowing Vertex Nodes */}
      <g fill="#FFF8DC">
        <circle cx="158" cy="112" r="3" />
        <circle cx="212" cy="96" r="3.5" />
        <circle cx="328" cy="96" r="3.5" />
        <circle cx="382" cy="112" r="3" />
        <circle cx="270" cy="128" r="4" fill="#FFC107" />
        <circle cx="250" cy="172" r="2.6" fill="#FF8C00" />
        <circle cx="298" cy="168" r="2.6" fill="#FFC107" />
      </g>
    </svg>
  )
}
