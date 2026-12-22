import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { X, ChevronDown, MessageCircle, ArrowRight } from 'lucide-react'
import { MAIN_NAV_ITEMS, WHATSAPP_URL, isNavPathActive, isExactPath } from '../../data/navigation'
import logoImg from '../../assets/logo/download.webp'

function MobileMenu({ isOpen, onClose }) {
  const { pathname } = useLocation()

  const activeParent = MAIN_NAV_ITEMS.find((item) => item.dropdown?.length && isNavPathActive(pathname, item))
  const activeSubParent = activeParent?.dropdown?.find(
    (sub) => sub.submenu?.length && isNavPathActive(pathname, sub),
  )

  const [expandedState, setExpandedState] = useState({
    group: null,
    subGroup: null,
    path: '',
  })

  const isSamePath = expandedState.path === pathname
  const expandedGroup = isSamePath ? expandedState.group : activeParent?.label || null
  const expandedSubGroup = isSamePath ? expandedState.subGroup : activeSubParent?.label || null

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  const isItemActive = (item) => isNavPathActive(pathname, item)
  const isSubItemActive = (subItem) => isNavPathActive(pathname, subItem)

  const toggleGroup = (label) => {
    setExpandedState(() => ({
      path: pathname,
      group: expandedGroup === label ? null : label,
      subGroup: null,
    }))
  }

  const toggleSubGroup = (label) => {
    setExpandedState(() => ({
      path: pathname,
      group: expandedGroup,
      subGroup: expandedSubGroup === label ? null : label,
    }))
  }

  return (
    <>
      <div
        className={`mobile-menu-backdrop${isOpen ? ' is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        id="mobile-navigation-drawer"
        className={`mobile-menu-drawer${isOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
        inert={isOpen ? undefined : true}
      >
        <div className="mobile-menu-header">
          <Link to="/" className="brand-logo" onClick={onClose} aria-label="Faithandlifetech Home">
            <img
              src={logoImg}
              alt="Faithandlifetech"
              className="header-logo-img"
              width={512}
              height={512}
            />
          </Link>

          <button
            type="button"
            className="mobile-close-btn"
            aria-label="Close navigation menu"
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav className="mobile-menu-body" aria-label="Mobile primary menu">
          {MAIN_NAV_ITEMS.map((item) => {
            const hasDropdown = Boolean(item.dropdown?.length)
            const active = isItemActive(item)
            const isExpanded = expandedGroup === item.label

            return (
              <div key={item.path} className="mobile-nav-group">
                <div className="mobile-nav-row">
                  <Link
                    to={item.path}
                    className={`mobile-nav-link${active ? ' active' : ''}`}
                    aria-current={isExactPath(pathname, item.path) ? 'page' : undefined}
                    onClick={onClose}
                  >
                    {item.label}
                  </Link>

                  {hasDropdown && (
                    <button
                      type="button"
                      className="mobile-expand-btn"
                      aria-label={`Expand ${item.label} submenu`}
                      aria-expanded={isExpanded}
                      onClick={() => toggleGroup(item.label)}
                    >
                      <ChevronDown size={18} className="chevron-icon" aria-hidden="true" />
                    </button>
                  )}
                </div>

                {hasDropdown && isExpanded && (
                  <div className="mobile-submenu">
                    {item.dropdown.map((subItem) => {
                      const hasSubmenu = Boolean(subItem.submenu?.length)
                      const subActive = isSubItemActive(subItem)
                      const isSubExpanded = expandedSubGroup === subItem.label

                      if (hasSubmenu) {
                        return (
                          <div key={subItem.path} className="mobile-sub-group">
                            <div className="mobile-sub-row">
                              <Link
                                to={subItem.path}
                                className={`mobile-submenu-link${subActive ? ' active' : ''}`}
                                aria-current={isExactPath(pathname, subItem.path) ? 'page' : undefined}
                                onClick={onClose}
                              >
                                {subItem.label}
                              </Link>
                              <button
                                type="button"
                                className="mobile-sub-expand-btn"
                                aria-label={`Expand ${subItem.label} nested menu`}
                                aria-expanded={isSubExpanded}
                                onClick={() => toggleSubGroup(subItem.label)}
                              >
                                <ChevronDown
                                  size={15}
                                  className={`chevron-icon${isSubExpanded ? ' is-rotated' : ''}`}
                                  aria-hidden="true"
                                />
                              </button>
                            </div>

                            {isSubExpanded && (
                              <div className="mobile-nested-submenu">
                                {subItem.submenu.map((nestedItem) => {
                                  const nestedActive = isExactPath(pathname, nestedItem.path)
                                  return (
                                    <Link
                                      key={nestedItem.path}
                                      to={nestedItem.path}
                                      className={`mobile-nested-link${nestedActive ? ' active' : ''}`}
                                      aria-current={nestedActive ? 'page' : undefined}
                                      onClick={onClose}
                                    >
                                      {nestedItem.label}
                                    </Link>
                                  )
                                })}
                              </div>
                            )}
                          </div>
                        )
                      }

                      return (
                        <Link
                          key={subItem.path}
                          to={subItem.path}
                          className={`mobile-submenu-link${subActive ? ' active' : ''}`}
                          aria-current={isExactPath(pathname, subItem.path) ? 'page' : undefined}
                          onClick={onClose}
                        >
                          {subItem.label}
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        <div className="mobile-menu-footer">
          <Link
            to="/request-consultation"
            className={`btn-primary-orange${
              isExactPath(pathname, '/request-consultation') ? ' header-cta-consult--active' : ''
            }`}
            aria-current={isExactPath(pathname, '/request-consultation') ? 'page' : undefined}
            onClick={onClose}
          >
            <span>Request a Consultation</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary-yellow"
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </aside>
    </>
  )
}

export default MobileMenu
