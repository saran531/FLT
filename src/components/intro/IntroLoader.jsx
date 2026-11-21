function IntroLoader({ isReady }) {
  return (
    <div
      className={`intro-loader-backdrop${isReady ? ' is-ready' : ''}`}
      aria-hidden={isReady}
      role="status"
      aria-label="Loading Faithandlifetech 3D Earth experience"
    >
      <div className="intro-loader-ring" />
      <p className="intro-loader-text">Initializing Earth View…</p>
    </div>
  )
}

export default IntroLoader

