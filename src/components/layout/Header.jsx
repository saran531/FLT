import { useState, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, MessageCircle, ArrowRight } from 'lucide-react'
import Navigation from './Navigation'
import MobileMenu from './MobileMenu'
import { WHATSAPP_URL, isExactPath } from '../../data/navigation'
import logoImg from '../../assets/logo/download.webp'
import '../../styles/header.css'

function Header() {
  const { pathname } = useLocation()
  const [menuState, setMenuState] = useState({ open: false, path: pathname })

  const mobileMenuOpen = menuState.open && menuState.path === pathname

  const handleOpenMobileMenu = () => {
    setMenuState({ open: true, path: pathname })
  }

  const handleCloseMobileMenu = useCallback(() => {
    setMenuState((prev) => ({ ...prev, open: false }))
  }, [])

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <div className="header-left">
            <Link to="/" className="brand-logo" aria-label="Faithandlifetech Home">
              <img
                src={logoImg}
                alt="Faithandlifetech"
                className="header-logo-img"
                width={512}
                height={512}
              />
            </Link>
          </div>

          <Navigation />

          <div className="header-actions">
            <Link
              to="/request-consultation"
              className={`btn-primary-orange header-cta-consult${
                isExactPath(pathname, '/request-consultation') ? ' header-cta-consult--active' : ''
              }`}
              aria-current={isExactPath(pathname, '/request-consultation') ? 'page' : undefined}
            >
              <span>Request a Consultation</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-yellow header-cta-whatsapp"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>

            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={handleOpenMobileMenu}
            >
              <Menu size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileMenuOpen} onClose={handleCloseMobileMenu} />
    </>
  )
}

export default Header
