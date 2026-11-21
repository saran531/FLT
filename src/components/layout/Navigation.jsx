import { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { MAIN_NAV_ITEMS } from '../../data/navigation'

function Navigation() {
  const { pathname } = useLocation()
  const [navState, setNavState] = useState({ dropdown: null, submenu: null, path: pathname })
  const navRef = useRef(null)

  const openDropdown = navState.path === pathname ? navState.dropdown : null
  const openSubmenu = navState.path === pathname ? navState.submenu : null

  const closeAllMenus = () => {
    setNavState({ dropdown: null, submenu: null, path: pathname })
  }

  const setOpenDropdown = (dropdown) => {
    setNavState((prev) => ({
      path: pathname,
      dropdown: typeof dropdown === 'function' ? dropdown(prev.path === pathname ? prev.dropdown : null) : dropdown,
      submenu: null,
    }))
  }

  const setOpenSubmenu = (submenu) => {
    setNavState((prev) => ({
      ...prev,
      path: pathname,
      submenu: typeof submenu === 'function' ? submenu(prev.path === pathname ? prev.submenu : null) : submenu,
    }))
  }

  // Close menus on click outside or Escape
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setNavState({ dropdown: null, submenu: null, path: '' })
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setNavState({ dropdown: null, submenu: null, path: '' })
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  // Active check for top-level item
  const isTopItemActive = (item) => {
    if (item.end) {
      return pathname === item.path
    }
    if (item.matchPaths) {
      return item.matchPaths.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
      )
    }
    return pathname === item.path || (item.path !== '/' && pathname.startsWith(`${item.path}/`))
  }

  // Active check for level-1 dropdown item
  const isSubItemActive = (subItem) => {
    if (subItem.matchPaths) {
      return subItem.matchPaths.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
      )
    }
    return (
      pathname === subItem.path || (subItem.path !== '/' && pathname.startsWith(`${subItem.path}/`))
    )
  }

  // Active check for level-2 nested item
  const isNestedActive = (nestedItem) => {
    return pathname === nestedItem.path
  }

  const handleDropdownEnter = (label) => {
    setOpenDropdown(label)
  }

  const handleDropdownLeave = () => {
    closeAllMenus()
  }

  const handleSubmenuEnter = (label) => {
    setOpenSubmenu(label)
  }

  const handleSubmenuLeave = () => {
    setOpenSubmenu(null)
  }

  return (
    <nav className="desktop-nav" aria-label="Main navigation" ref={navRef}>
      <ul className="nav-list">
        {MAIN_NAV_ITEMS.map((item) => {
          const hasDropdown = Boolean(item.dropdown?.length)
          const active = isTopItemActive(item)
          const isDropdownOpen = openDropdown === item.label

          return (
            <li
              key={item.path}
              className={`nav-item${hasDropdown ? ' has-dropdown' : ''}${
                active ? ' is-active' : ''
              }${isDropdownOpen ? ' dropdown-open' : ''}`}
              onMouseEnter={() => hasDropdown && handleDropdownEnter(item.label)}
              onMouseLeave={() => hasDropdown && handleDropdownLeave()}
            >
              <div className="nav-link-wrap">
                <Link
                  to={item.path}
                  className={`nav-link${active ? ' active' : ''}`}
                  aria-current={pathname === item.path ? 'page' : undefined}
                  onClick={closeAllMenus}
                >
                  {item.label}
                </Link>

                {hasDropdown && (
                  <button
                    type="button"
                    className="dropdown-trigger-btn"
                    aria-label={`Toggle ${item.label} menu`}
                    aria-expanded={isDropdownOpen}
                    aria-haspopup="true"
                    onClick={() =>
                      setOpenDropdown(isDropdownOpen ? null : item.label)
                    }
                  >
                    <ChevronDown size={15} className="chevron-icon" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Level 1 Dropdown Menu */}
              {hasDropdown && (
                <div
                  className="dropdown-menu"
                  role="menu"
                  aria-label={`${item.label} submenu`}
                >
                  {item.dropdown.map((subItem) => {
                    const hasSubmenu = Boolean(subItem.submenu?.length)
                    const subActive = isSubItemActive(subItem)
                    const isSubmenuOpen = openSubmenu === subItem.label

                    return (
                      <div
                        key={subItem.path}
                        className={`dropdown-item-wrap${
                          hasSubmenu ? ' has-submenu' : ''
                        }${isSubmenuOpen ? ' submenu-open' : ''}`}
                        onMouseEnter={() =>
                          hasSubmenu && handleSubmenuEnter(subItem.label)
                        }
                        onMouseLeave={() =>
                          hasSubmenu && handleSubmenuLeave()
                        }
                      >
                        <div className="dropdown-link-row">
                          <Link
                            to={subItem.path}
                            role="menuitem"
                            className={`dropdown-link${
                              subActive ? ' active' : ''
                            }`}
                            aria-current={
                              pathname === subItem.path ? 'page' : undefined
                            }
                            onClick={closeAllMenus}
                          >
                            <span>{subItem.label}</span>
                          </Link>

                          {hasSubmenu && (
                            <button
                              type="button"
                              className="submenu-trigger-btn"
                              aria-label={`Toggle ${subItem.label} nested menu`}
                              aria-expanded={isSubmenuOpen}
                              aria-haspopup="true"
                              onClick={(e) => {
                                e.stopPropagation()
                                setOpenSubmenu(
                                  isSubmenuOpen ? null : subItem.label,
                                )
                              }}
                            >
                              <ChevronRight
                                size={14}
                                className="submenu-chevron-icon"
                                aria-hidden="true"
                              />
                            </button>
                          )}
                        </div>

                        {/* Level 2 Nested Flyout Submenu */}
                        {hasSubmenu && (
                          <div
                            className="nested-submenu"
                            role="menu"
                            aria-label={`${subItem.label} nested options`}
                          >
                            {subItem.submenu.map((nestedItem) => {
                              const nestedActive = isNestedActive(nestedItem)
                              return (
                                <Link
                                  key={nestedItem.path}
                                  to={nestedItem.path}
                                  role="menuitem"
                                  className={`nested-submenu-link${
                                    nestedActive ? ' active' : ''
                                  }`}
                                  aria-current={
                                    nestedActive ? 'page' : undefined
                                  }
                                  onClick={closeAllMenus}
                                >
                                  <span>{nestedItem.label}</span>
                                </Link>
                              )
                            })}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default Navigation
