import { Link, useLocation } from 'react-router-dom'
import { getBreadcrumbTrail } from '../../data/navigation'

/**
 * Dynamic sitemap-driven Breadcrumb rendered at the top of page Hero sections.
 * Clickable parent links use brand orange (#FF6B00), grey chevron (›) separators,
 * and plain dark text (#222222) for the current page.
 */
function Breadcrumb({
  theme = 'dark',
  className = '',
  fallbackLabel,
  items,
}) {
  const { pathname } = useLocation()
  const trail = items?.length ? items : getBreadcrumbTrail(pathname, fallbackLabel)

  return (
    <nav
      className={`flt-breadcrumb flt-breadcrumb--${theme}${className ? ` ${className}` : ''}`}
      aria-label="Breadcrumb"
    >
      <ol className="flt-breadcrumb-list">
        {trail.map((crumb, index) => {
          const isLast = index === trail.length - 1
          return (
            <li key={`${crumb.path}-${crumb.label}`} className="flt-breadcrumb-item">
              {index > 0 && (
                <span className="flt-breadcrumb-sep" aria-hidden="true">
                  ›
                </span>
              )}
              {isLast ? (
                <span className="flt-breadcrumb-current" aria-current="page">
                  {crumb.label}
                </span>
              ) : (
                <Link to={crumb.path} className="flt-breadcrumb-link">
                  {crumb.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumb
