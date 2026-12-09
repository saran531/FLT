/**
 * Custom 3D-styled vector illustrations for Home Page service & audience cards.
 * Uses brand palette (#FF6B00, #FF8C00, #FFC107, #FFF3C4, #1E2430) with rich
 * layered gradients and soft shading to match the Home redesign visual language.
 */

export function ServiceCodeIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" className="flt-illus-svg" aria-hidden="true">
      <defs>
        <linearGradient id="srv-code-frame" x1="10" y1="14" x2="70" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2A2D37" />
          <stop offset="100%" stopColor="#16181F" />
        </linearGradient>
        <linearGradient id="srv-code-bar" x1="10" y1="14" x2="70" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF8C00" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
        <linearGradient id="srv-code-glow" x1="24" y1="34" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFD54F" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <rect x="8" y="14" width="64" height="52" rx="10" fill="url(#srv-code-frame)" />
      <path d="M8 24C8 18.477 12.477 14 18 14H62C67.523 14 72 18.477 72 24V27H8V24Z" fill="url(#srv-code-bar)" />
      <circle cx="17" cy="20.5" r="2.2" fill="#FFF3C4" />
      <circle cx="24" cy="20.5" r="2.2" fill="#FFE082" />
      <circle cx="31" cy="20.5" r="2.2" fill="#FFD54F" />
      <path
        d="M30 39L21 46.5L30 54M50 39L59 46.5L50 54M43 36L37 57"
        stroke="url(#srv-code-glow)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="16" y="32" width="12" height="2.5" rx="1.25" fill="rgba(255,255,255,0.22)" />
      <rect x="52" y="58" width="12" height="2.5" rx="1.25" fill="rgba(255,193,7,0.45)" />
    </svg>
  )
}

export function ServiceAiIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" className="flt-illus-svg" aria-hidden="true">
      <defs>
        <linearGradient id="srv-ai-chip" x1="18" y1="18" x2="62" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFC107" />
          <stop offset="55%" stopColor="#FF8C00" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
        <linearGradient id="srv-ai-core" x1="26" y1="26" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF8E1" />
          <stop offset="100%" stopColor="#FFE082" />
        </linearGradient>
      </defs>
      {/* Pins */}
      <g stroke="#FF8C00" strokeWidth="3.2" strokeLinecap="round">
        <line x1="28" y1="10" x2="28" y2="18" />
        <line x1="40" y1="10" x2="40" y2="18" />
        <line x1="52" y1="10" x2="52" y2="18" />
        <line x1="28" y1="62" x2="28" y2="70" />
        <line x1="40" y1="62" x2="40" y2="70" />
        <line x1="52" y1="62" x2="52" y2="70" />
        <line x1="10" y1="28" x2="18" y2="28" />
        <line x1="10" y1="40" x2="18" y2="40" />
        <line x1="10" y1="52" x2="18" y2="52" />
        <line x1="62" y1="28" x2="70" y2="28" />
        <line x1="62" y1="40" x2="70" y2="40" />
        <line x1="62" y1="52" x2="70" y2="52" />
      </g>
      <rect x="18" y="18" width="44" height="44" rx="11" fill="url(#srv-ai-chip)" />
      <rect x="24" y="24" width="32" height="32" rx="7" fill="url(#srv-ai-core)" />
      <text
        x="40"
        y="46"
        textAnchor="middle"
        fill="#D94E00"
        fontSize="17"
        fontWeight="800"
        fontFamily="Inter, Segoe UI, sans-serif"
      >
        AI
      </text>
    </svg>
  )
}

export function ServiceMarketingIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" className="flt-illus-svg" aria-hidden="true">
      <defs>
        <linearGradient id="srv-mkt-horn" x1="14" y1="22" x2="58" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFC107" />
          <stop offset="55%" stopColor="#FF8C00" />
          <stop offset="100%" stopColor="#FF5500" />
        </linearGradient>
        <linearGradient id="srv-mkt-handle" x1="26" y1="44" x2="36" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#323643" />
          <stop offset="100%" stopColor="#181A20" />
        </linearGradient>
      </defs>
      {/* Rising chart bars behind */}
      <rect x="48" y="48" width="6" height="16" rx="2" fill="#FFE082" />
      <rect x="57" y="41" width="6" height="23" rx="2" fill="#FFC107" />
      <rect x="66" y="33" width="6" height="31" rx="2" fill="#FF8C00" />
      {/* Handle */}
      <path d="M25 46L31 64C31.7 66 34.4 66.2 35.4 64.3L38 56L25 46Z" fill="url(#srv-mkt-handle)" />
      {/* Megaphone Cone */}
      <path
        d="M15 36C15 33.239 17.239 31 20 31H29L52 19C54.6 17.6 57.5 19.5 57.5 22.4V51.6C57.5 54.5 54.6 56.4 52 55L29 43H20C17.239 43 15 40.761 15 38V36Z"
        fill="url(#srv-mkt-horn)"
      />
      <ellipse cx="57.5" cy="37" rx="4.5" ry="16" fill="#FFE082" opacity="0.85" />
      <path d="M64 25C67 27.5 68.5 30 69 32M65 38H71" stroke="#FF6B00" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  )
}

export function ServiceBrandingIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" className="flt-illus-svg" aria-hidden="true">
      <defs>
        <linearGradient id="srv-brd-board" x1="14" y1="16" x2="64" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FFEAC2" />
        </linearGradient>
        <linearGradient id="srv-brd-pen" x1="42" y1="18" x2="68" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <rect x="12" y="18" width="52" height="44" rx="9" fill="url(#srv-brd-board)" stroke="#F5C678" strokeWidth="2" />
      <rect x="18" y="25" width="40" height="22" rx="5" fill="url(#srv-brd-pen)" opacity="0.2" />
      <circle cx="29" cy="36" r="7.5" fill="#FF6B00" />
      <rect x="41" y="31" width="13" height="4" rx="2" fill="#FF8C00" />
      <rect x="41" y="38" width="9" height="4" rx="2" fill="#FFC107" />
      <rect x="18" y="52" width="24" height="4" rx="2" fill="#E6A145" />
      {/* Stylus / Pen */}
      <g transform="rotate(28 58 42)">
        <rect x="53" y="16" width="10" height="38" rx="4" fill="url(#srv-brd-pen)" />
        <path d="M53 50L58 60L63 50H53Z" fill="#232630" />
        <rect x="53" y="22" width="10" height="4" fill="#FFF3C4" />
      </g>
    </svg>
  )
}

export function ServiceAutomationIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" className="flt-illus-svg" aria-hidden="true">
      <defs>
        <linearGradient id="srv-auto-g1" x1="12" y1="18" x2="54" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFD54F" />
          <stop offset="55%" stopColor="#FF8C00" />
          <stop offset="100%" stopColor="#E65100" />
        </linearGradient>
        <linearGradient id="srv-auto-g2" x1="42" y1="36" x2="68" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE082" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      {/* Big Gear */}
      <g transform="translate(32, 37)">
        <path
          d="M-4,-21 L4,-21 L6,-15.5 C7.8,-15 9.5,-14.3 11,-13.3 L16,-16.2 L20.5,-10.5 L16.2,-6.5 C16.9,-4.8 17.4,-3 17.6,-1.1 L23,1 L21.5,8 L15.8,8.5 C15,10.2 14,11.8 12.7,13.2 L15,18.5 L8.8,22 L5.3,17.3 C3.6,17.8 1.8,18 0,18 C-1.8,18 -3.6,17.8 -5.3,17.3 L-8.8,22 L-15,18.5 L-12.7,13.2 C-14,11.8 -15,10.2 -15.8,8.5 L-21.5,8 L-23,1 L-17.6,-1.1 C-17.4,-3 -16.9,-4.8 -16.2,-6.5 L-20.5,-10.5 L-16,-16.2 L-11,-13.3 C-9.5,-14.3 -7.8,-15 -6,-15.5 Z"
          fill="url(#srv-auto-g1)"
        />
        <circle cx="0" cy="0" r="8" fill="#FFF8E8" />
        <circle cx="0" cy="0" r="4.2" fill="#FF6B00" />
      </g>
      {/* Small Secondary Gear */}
      <g transform="translate(57, 53) scale(0.62)">
        <path
          d="M-4,-21 L4,-21 L6,-15.5 C7.8,-15 9.5,-14.3 11,-13.3 L16,-16.2 L20.5,-10.5 L16.2,-6.5 C16.9,-4.8 17.4,-3 17.6,-1.1 L23,1 L21.5,8 L15.8,8.5 C15,10.2 14,11.8 12.7,13.2 L15,18.5 L8.8,22 L5.3,17.3 C3.6,17.8 1.8,18 0,18 C-1.8,18 -3.6,17.8 -5.3,17.3 L-8.8,22 L-15,18.5 L-12.7,13.2 C-14,11.8 -15,10.2 -15.8,8.5 L-21.5,8 L-23,1 L-17.6,-1.1 C-17.4,-3 -16.9,-4.8 -16.2,-6.5 L-20.5,-10.5 L-16,-16.2 L-11,-13.3 C-9.5,-14.3 -7.8,-15 -6,-15.5 Z"
          fill="url(#srv-auto-g2)"
        />
        <circle cx="0" cy="0" r="7.5" fill="#FFF8E8" />
      </g>
    </svg>
  )
}

export function ServiceCloudSecurityIcon() {
  return (
    <svg viewBox="0 0 80 80" fill="none" className="flt-illus-svg" aria-hidden="true">
      <defs>
        <linearGradient id="srv-cld-bg" x1="14" y1="18" x2="66" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFC107" />
          <stop offset="65%" stopColor="#FF8C00" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
        <linearGradient id="srv-cld-lock" x1="32" y1="36" x2="54" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE082" />
          <stop offset="100%" stopColor="#FFB300" />
        </linearGradient>
      </defs>
      <path
        d="M23 54H57C63.627 54 69 48.627 69 42C69 36.115 64.764 31.221 59.174 30.195C57.147 22.036 49.776 16 41 16C30.507 16 22 24.507 22 35C22 35.37 22.011 35.738 22.032 36.103C16.342 36.935 12 41.832 12 47.75C12 51.202 14.798 54 18.25 54H23Z"
        fill="url(#srv-cld-bg)"
      />
      {/* Padlock */}
      <path
        d="M34 42V37C34 33.134 37.134 30 41 30C44.866 30 48 33.134 48 37V42"
        stroke="#FFF8E1"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <rect x="29" y="42" width="24" height="21" rx="6" fill="url(#srv-cld-lock)" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="41" cy="51.5" r="2.6" fill="#D94E00" />
      <rect x="39.8" y="53" width="2.4" height="4.5" rx="1.2" fill="#D94E00" />
    </svg>
  )
}

/* ============================================================================
   WHO WE EMPOWER (5 Illustrations)
   ============================================================================ */

export function EmpowerRocketIcon() {
  return (
    <svg viewBox="0 0 110 88" fill="none" className="flt-empower-illus-svg" aria-hidden="true">
      <defs>
        <linearGradient id="emp-r-body" x1="32" y1="16" x2="78" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FFE4C2" />
        </linearGradient>
        <linearGradient id="emp-r-tip" x1="56" y1="10" x2="78" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      {/* Flame */}
      <path d="M35 58C26 61 22 68 20 74C27 72 34 68 38 61L35 58Z" fill="#FFC107" />
      <path d="M36 59C30 62 27 66 26 70C30 69 34 66 37 61L36 59Z" fill="#FF6B00" />
      {/* Fins */}
      <path d="M40 36L27 42L35 52L46 44Z" fill="#FF8C00" />
      <path d="M54 50L48 64L59 56L56 46Z" fill="#FF6B00" />
      {/* Body */}
      <path
        d="M78 14C66 15 52 22 41 33L33 48L44 59L59 51C70 40 77 26 78 14Z"
        fill="url(#emp-r-body)"
        stroke="#F3B878"
        strokeWidth="1.5"
      />
      {/* Nose Cone */}
      <path d="M78 14C71 14.6 64 17 58 20.5L71.5 34C75 28 77.4 21 78 14Z" fill="url(#emp-r-tip)" />
      {/* Window */}
      <circle cx="56" cy="36" r="7" fill="#FF6B00" />
      <circle cx="56" cy="36" r="4.5" fill="#FFF8E1" />
      <circle cx="84" cy="24" r="2.2" fill="#FFC107" />
      <circle cx="24" cy="28" r="1.8" fill="#FF8C00" />
    </svg>
  )
}

export function EmpowerStorefrontIcon() {
  return (
    <svg viewBox="0 0 110 88" fill="none" className="flt-empower-illus-svg" aria-hidden="true">
      <defs>
        <linearGradient id="emp-s-roof" x1="20" y1="18" x2="90" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      {/* Building Body */}
      <rect x="24" y="34" width="62" height="38" rx="4" fill="#FFF7EB" stroke="#EBC08A" strokeWidth="2" />
      {/* Window & Door */}
      <rect x="31" y="44" width="22" height="17" rx="3" fill="#FFD54F" opacity="0.55" stroke="#FF8C00" strokeWidth="1.8" />
      <rect x="61" y="44" width="16" height="28" rx="3" fill="#FF8C00" />
      <circle cx="65" cy="58" r="1.8" fill="#FFF3C4" />
      {/* Awning */}
      <path d="M18 32L24 18H86L92 32H18Z" fill="url(#emp-s-roof)" />
      <g>
        <path d="M18 32C18 36 23 39 27 39C31 39 34 36 34 32H18Z" fill="#FF6B00" />
        <path d="M34 32C34 36 39 39 43 39C47 39 50 36 50 32H34Z" fill="#FFF3C4" />
        <path d="M50 32C50 36 55 39 59 39C63 39 66 36 66 32H50Z" fill="#FF6B00" />
        <path d="M66 32C66 36 71 39 75 39C79 39 82 36 82 32H66Z" fill="#FFF3C4" />
        <path d="M82 32C82 36 86 39 88.5 39C90.5 39 92 36 92 32H82Z" fill="#FF6B00" />
      </g>
      <rect x="19" y="72" width="72" height="4" rx="2" fill="#E8C28E" />
    </svg>
  )
}

export function EmpowerBriefcaseIcon() {
  return (
    <svg viewBox="0 0 110 88" fill="none" className="flt-empower-illus-svg" aria-hidden="true">
      <defs>
        <linearGradient id="emp-b-case" x1="22" y1="26" x2="88" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF9E2C" />
          <stop offset="100%" stopColor="#E65100" />
        </linearGradient>
        <linearGradient id="emp-b-flap" x1="22" y1="26" x2="88" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF7700" />
        </linearGradient>
      </defs>
      {/* Handle */}
      <path d="M43 27V21C43 18.8 44.8 17 47 17H63C65.2 17 67 18.8 67 21V27" stroke="#A64B00" strokeWidth="5" strokeLinecap="round" />
      {/* Main Body */}
      <rect x="22" y="27" width="66" height="45" rx="9" fill="url(#emp-b-case)" />
      {/* Top Flap */}
      <path d="M22 36C22 31.029 26.029 27 31 27H79C83.971 27 88 31.029 88 36V44C88 47.314 85.314 50 82 50H28C24.686 50 22 47.314 22 44V36Z" fill="url(#emp-b-flap)" />
      {/* Clasp */}
      <rect x="49" y="44" width="12" height="10" rx="3" fill="#FFF8E1" stroke="#D95E00" strokeWidth="1.5" />
      <circle cx="55" cy="49" r="1.8" fill="#D95E00" />
    </svg>
  )
}

export function EmpowerEducationIcon() {
  return (
    <svg viewBox="0 0 110 88" fill="none" className="flt-empower-illus-svg" aria-hidden="true">
      <defs>
        <linearGradient id="emp-e-cap" x1="24" y1="16" x2="86" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2F3340" />
          <stop offset="100%" stopColor="#161820" />
        </linearGradient>
      </defs>
      {/* Bottom Books */}
      <rect x="28" y="59" width="54" height="11" rx="3" fill="#FF6B00" />
      <rect x="31" y="61.5" width="46" height="6" rx="1.5" fill="#FFF3C4" />
      <rect x="32" y="48" width="48" height="11" rx="3" fill="#FFC107" />
      <rect x="35" y="50.5" width="40" height="6" rx="1.5" fill="#FFFDF8" />
      {/* Cap Base */}
      <path d="M38 33V43C38 46.5 45.6 49 55 49C64.4 49 72 46.5 72 43V33H38Z" fill="#232630" />
      {/* Cap Top Diamond */}
      <path d="M55 16L88 29L55 42L22 29L55 16Z" fill="url(#emp-e-cap)" />
      {/* Tassel */}
      <path d="M55 29L79 34V47" stroke="#FFC107" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="79" cy="49" r="3" fill="#FF8C00" />
    </svg>
  )
}

export function EmpowerEnterpriseIcon() {
  return (
    <svg viewBox="0 0 110 88" fill="none" className="flt-empower-illus-svg" aria-hidden="true">
      <defs>
        <linearGradient id="emp-o-b1" x1="30" y1="14" x2="66" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FFE1B8" />
        </linearGradient>
        <linearGradient id="emp-o-b2" x1="60" y1="30" x2="86" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      {/* Left Wing */}
      <rect x="20" y="38" width="20" height="36" rx="3" fill="#FFE0B2" stroke="#E8B06E" strokeWidth="1.5" />
      {/* Main Tower */}
      <rect x="36" y="15" width="32" height="59" rx="4" fill="url(#emp-o-b1)" stroke="#E5AA62" strokeWidth="1.8" />
      {/* Right Tower */}
      <rect x="64" y="29" width="24" height="45" rx="4" fill="url(#emp-o-b2)" />
      {/* Windows Main */}
      <g fill="#FF8C00" opacity="0.85">
        <rect x="42" y="23" width="6" height="6" rx="1.2" />
        <rect x="52" y="23" width="6" height="6" rx="1.2" />
        <rect x="42" y="34" width="6" height="6" rx="1.2" />
        <rect x="52" y="34" width="6" height="6" rx="1.2" />
        <rect x="42" y="45" width="6" height="6" rx="1.2" />
        <rect x="52" y="45" width="6" height="6" rx="1.2" />
      </g>
      <rect x="47" y="59" width="10" height="15" rx="2" fill="#FF6B00" />
      {/* Windows Right */}
      <g fill="#FFF8E1" opacity="0.9">
        <rect x="70" y="36" width="5" height="5" rx="1" />
        <rect x="78" y="36" width="5" height="5" rx="1" />
        <rect x="70" y="46" width="5" height="5" rx="1" />
        <rect x="78" y="46" width="5" height="5" rx="1" />
        <rect x="70" y="56" width="5" height="5" rx="1" />
        <rect x="78" y="56" width="5" height="5" rx="1" />
      </g>
      <rect x="14" y="73" width="82" height="4" rx="2" fill="#E3B378" />
    </svg>
  )
}
