import { useEffect } from 'react'
import Breadcrumb from '../common/Breadcrumb'

function PagePlaceholder({ title, section = 'Page', routePath, children }) {
  useEffect(() => {
    document.title =
      title === 'Home'
        ? 'Faithandlifetech | Empowering Businesses. Enriching Lives.'
        : `${title} | Faithandlifetech`
  }, [title])

  return (
    <section className="page-shell">
      <div className="container">
        <div className="page-header-block">
          <Breadcrumb theme="light" fallbackLabel={title} />
          <span className="page-category-badge">
            <span className="page-category-dot" aria-hidden="true" />
            <span>{section}</span>
          </span>
          <h1 className="page-title">{title}</h1>
          <p className="page-placeholder-note">
            Placeholder page for <strong>{title}</strong>.
          </p>
          {routePath && <span className="page-route-tag">Route: {routePath}</span>}
        </div>

        <div className="page-empty-container">
          <p className="page-empty-label">{title} — Content Container</p>
          <p className="page-empty-subtext">
            Page-specific sections and UI components will be developed in subsequent phases.
          </p>
          {children}
        </div>
      </div>
    </section>
  )
}

export default PagePlaceholder

