/**
 * DigitalBlueprintGrid
 * Architectural technical grid with crosshairs, coordinate stamps, and fine vector traces.
 * Decorative and supportive background layer.
 */
function DigitalBlueprintGrid({
  variant = 'light', // 'light' | 'dark'
  codeStamp = 'SYS.FLT // ARCH.01',
  className = '',
}) {
  const isDark = variant === 'dark'

  return (
    <div
      className={`flt-blueprint-layer ${isDark ? 'flt-blueprint--dark' : 'flt-blueprint--light'} ${className}`}
      aria-hidden="true"
    >
      {/* Blueprint Grid Lines Pattern */}
      <div className="flt-blueprint-pattern" />

      {/* Decorative Technical Corner Accents */}
      <div className="flt-blueprint-corners">
        <span className="flt-corner-cross flt-corner-cross--tl">+</span>
        <span className="flt-corner-cross flt-corner-cross--tr">+</span>
        <span className="flt-corner-cross flt-corner-cross--bl">+</span>
        <span className="flt-corner-cross flt-corner-cross--br">+</span>
      </div>

      {/* Subtle Coordinate Stamp */}
      {codeStamp && (
        <div className="flt-blueprint-tag">
          <span className="flt-blueprint-indicator" />
          <span>{codeStamp}</span>
        </div>
      )}

      {/* Animated Subtle Data Stream Line */}
      <div className="flt-blueprint-scanline" />
    </div>
  )
}

export default DigitalBlueprintGrid
