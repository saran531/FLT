/**
 * Lightweight layered 3D-shaded SVG miniature construction worker fallback
 * used on low-performance devices or if WebGL cannot be initialized.
 */
function ConstructionWorkerFallback({ stage }) {
  return (
    <div className={`flt-worker-svg-wrap flt-worker-svg--${stage}`} aria-hidden="true">
      <div className="flt-worker-svg-shadow" />
      <svg
        viewBox="0 0 180 260"
        className="flt-worker-svg-figure"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="fltHelmetGrad" x1="54" y1="20" x2="122" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFE066" />
            <stop offset="55%" stopColor="#FFC107" />
            <stop offset="100%" stopColor="#D69E00" />
          </linearGradient>
          <linearGradient id="fltVestGrad" x1="60" y1="90" x2="120" y2="155" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF8C00" />
            <stop offset="55%" stopColor="#FF6B00" />
            <stop offset="100%" stopColor="#D85600" />
          </linearGradient>
          <linearGradient id="fltSkinGrad" x1="72" y1="50" x2="108" y2="92" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EAC09E" />
            <stop offset="100%" stopColor="#CE9872" />
          </linearGradient>
          <linearGradient id="fltSteelGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E6ECF2" />
            <stop offset="100%" stopColor="#8E99A5" />
          </linearGradient>
        </defs>

        {/* Left Leg (back) */}
        <g className="flt-svg-leg-back">
          <rect x="70" y="150" width="17" height="72" rx="7" fill="#181D25" />
          <rect x="68" y="178" width="21" height="14" rx="4" fill="#101318" />
          <path d="M67 216 H94 C98 216 101 221 101 228 H67 Z" fill="#1A1D22" />
          <rect x="66" y="226" width="36" height="6" rx="3" fill="#0B0D10" />
        </g>

        {/* Right Leg (front) */}
        <g className="flt-svg-leg-front">
          <rect x="92" y="150" width="18" height="74" rx="7" fill="#232934" />
          <rect x="90" y="178" width="22" height="14" rx="4" fill="#151920" />
          <path d="M90 218 H120 C125 218 128 223 128 230 H90 Z" fill="#22262D" />
          <rect x="89" y="228" width="40" height="6" rx="3" fill="#101318" />
          <rect x="118" y="221" width="9" height="5" rx="2" fill="#FF6B00" />
        </g>

        {/* Back Arm */}
        <g className="flt-svg-arm-back">
          <rect x="54" y="96" width="14" height="36" rx="7" fill="#26303D" />
          <rect x="54" y="126" width="12" height="24" rx="6" fill="url(#fltSkinGrad)" />
          <rect x="52" y="145" width="15" height="16" rx="6" fill="#3B4149" />
        </g>

        {/* Torso + Orange Safety Vest */}
        <g className="flt-svg-torso">
          <rect x="65" y="90" width="50" height="64" rx="14" fill="#2D3748" />
          <rect x="64" y="94" width="52" height="56" rx="12" fill="url(#fltVestGrad)" />
          {/* Reflective stripes */}
          <rect x="65" y="114" width="50" height="6" fill="#FFF3C4" opacity="0.92" />
          <rect x="65" y="132" width="50" height="6" fill="#FFF3C4" opacity="0.92" />
          <rect x="74" y="94" width="7" height="38" fill="#FFF3C4" opacity="0.88" />
          <rect x="99" y="94" width="7" height="38" fill="#FFF3C4" opacity="0.88" />
          {/* Belt */}
          <rect x="65" y="146" width="50" height="7" rx="2" fill="#111317" />
          <rect x="87" y="146" width="10" height="7" rx="1.5" fill="#C2C9D1" />
        </g>

        {/* Head & Golden Helmet */}
        <g className="flt-svg-head">
          <rect x="82" y="78" width="16" height="14" rx="5" fill="url(#fltSkinGrad)" />
          <ellipse cx="91" cy="64" rx="18" ry="20" fill="url(#fltSkinGrad)" />
          {/* Ear & hair */}
          <path d="M73 56 C73 48 80 44 86 45 L77 66 C74 64 73 60 73 56 Z" fill="#26211E" />
          <ellipse cx="74" cy="66" rx="3.5" ry="5" fill="#D59D77" />
          {/* Eye, brow & warm smile */}
          <rect x="94" y="57" width="8" height="2.2" rx="1" fill="#26211E" />
          <circle cx="98" cy="63" r="2.2" fill="#1E2229" />
          <circle cx="98.7" cy="62.2" r="0.7" fill="#FFFFFF" />
          <path d="M93 73 Q99 77 104 73" stroke="#5A3928" strokeWidth="2" strokeLinecap="round" />
          {/* Golden-yellow helmet */}
          <path d="M69 55 C69 36 80 28 93 28 C106 28 113 38 113 55 Z" fill="url(#fltHelmetGrad)" />
          <rect x="87" y="26" width="10" height="18" rx="4" fill="#FFD54F" opacity="0.7" />
          <path d="M68 54 H123 C125 54 126 57 123 58 H68 Z" fill="#E0A800" />
          <rect x="69" y="52" width="44" height="3.5" rx="1.5" fill="#2A2E35" />
        </g>

        {/* Front Arm + Dark Grey Glove + Construction Hammer */}
        <g className="flt-svg-arm-front">
          <rect x="103" y="96" width="15" height="34" rx="7" fill="#2D3748" />
          <g className="flt-svg-forearm">
            <rect x="104" y="124" width="13" height="24" rx="6" fill="url(#fltSkinGrad)" />
            <rect x="102" y="142" width="16" height="6" rx="2" fill="#1A1D22" />
            <rect x="102" y="146" width="17" height="16" rx="7" fill="#3B4149" />
            {/* Hammer */}
            <g className="flt-svg-hammer">
              <rect x="114" y="144" width="38" height="6" rx="3" fill="#2C3038" />
              <rect x="112" y="143.5" width="15" height="7" rx="3" fill="#FF6B00" />
              <rect x="148" y="132" width="11" height="26" rx="2.5" fill="url(#fltSteelGrad)" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  )
}

export default ConstructionWorkerFallback
