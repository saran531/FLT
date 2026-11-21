/**
 * CinematicDivider
 * Seamless visual transition between page sections.
 * Features glowing orange sweeps, soft gradient blend, and tech markers.
 */
function CinematicDivider({
  type = 'glow-line', // 'glow-line' | 'dark-to-light' | 'light-to-dark' | 'circuit-seam'
  tag = '',
  className = '',
}) {
  return (
    <div className={`flt-cinematic-divider flt-divider--${type} ${className}`} aria-hidden="true">
      <div className="flt-divider-beam" />
      {tag && (
        <div className="flt-divider-badge">
          <span className="flt-divider-dot" />
          <span className="flt-divider-text">{tag}</span>
        </div>
      )}
    </div>
  )
}

export default CinematicDivider
