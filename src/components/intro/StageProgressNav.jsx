const STAGES = [
  { id: 'space', num: '01', label: 'SPACE' },
  { id: 'india', num: '02', label: 'INDIA' },
  { id: 'tamil-nadu', num: '03', label: 'TAMIL NADU' },
  { id: 'madurai', num: '04', label: 'MADURAI' },
  { id: 'faithandlifetech', num: '05', label: 'Faithandlifetech' },
]

function StageProgressNav({ stage }) {
  let activeId = 'space'
  if (stage === 'india') activeId = 'india'
  else if (stage === 'tamil-nadu') activeId = 'tamil-nadu'
  else if (stage === 'madurai') activeId = 'madurai'
  else if (stage === 'faithandlifetech' || stage === 'transition') activeId = 'faithandlifetech'

  const activeIndex = STAGES.findIndex((s) => s.id === activeId)

  return (
    <nav className="intro-stage-nav" aria-label="Animation stage progression">
      <div className="stage-nav-card">
        <div className="stage-nav-header">
          <span className="stage-nav-radar" aria-hidden="true" />
          <span className="stage-nav-heading">ORBITAL PROGRESS</span>
        </div>
        <div className="stage-nav-list">
          {STAGES.map((s, idx) => {
            const isActive = idx === activeIndex
            const isPast = idx < activeIndex

            return (
              <div
                key={s.id}
                className={`stage-nav-row${isActive ? ' is-active' : ''}${isPast ? ' is-past' : ''}`}
                aria-current={isActive ? 'step' : undefined}
              >
                <div className="stage-nav-bullet">
                  <span className="stage-nav-dot" aria-hidden="true" />
                </div>
                <div className="stage-nav-badge">
                  <span className="stage-nav-num">{s.num}</span>
                  <span className="stage-nav-label">{s.label}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

export default StageProgressNav
