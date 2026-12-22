import { Link, useLocation } from 'react-router-dom'
import { Mail, Phone, MessageCircle, MapPin, Shield } from 'lucide-react'
import {
  WHATSAPP_URL,
  FOOTER_COMPANY_LINKS,
  FOOTER_SERVICE_LINKS,
  FOOTER_EXPLORE_LINKS,
  FOOTER_LEGAL_LINKS,
  isNavPathActive,
  isExactPath,
} from '../../data/navigation'
import { COMPANY_OFFICES } from '../../data/companyInfo'
import logoImg from '../../assets/logo/download.webp'
import '../../styles/footer.css'

function Footer() {
  const { pathname } = useLocation()

  const isServicesSectionActive = isNavPathActive(pathname, {
    path: '/services',
    matchPaths: ['/services', '/training-consulting'],
  })
  const isExploreSectionActive =
    FOOTER_EXPLORE_LINKS.some((item) => isNavPathActive(pathname, item))

  return (
    <footer className="site-footer" aria-label="Site Footer">
      <div className="footer-top-accent" aria-hidden="true" />

      <div className="container footer-main">
        <div className="footer-grid">
          {/* =====================================================================
              FOOTER COLUMN 1 – COMPANY
              ===================================================================== */}
          <div className="footer-company-col">
            <Link to="/" className="footer-brand" aria-label="Faithandlifetech Home">
              <img
                src={logoImg}
                alt="Faithandlifetech"
                className="footer-logo-img"
                width={512}
                height={512}
              />
            </Link>

            <p className="footer-tagline">Empowering Businesses. Enriching Lives.</p>

            <p className="footer-description">
              Faithandlifetech is a business enablement and digital transformation partner helping
              startups, businesses, professionals and organisations grow through technology,
              innovation, creativity and knowledge.
            </p>

            <nav className="footer-company-links" aria-label="Company Overview Links">
              {FOOTER_COMPANY_LINKS.map((item) => {
                const isExact = isExactPath(pathname, item.path)
                const isBranch = !isExact && isNavPathActive(pathname, item)
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`footer-company-link${isExact ? ' active' : ''}${
                      isBranch ? ' is-parent-active' : ''
                    }`}
                    aria-current={isExact ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* =====================================================================
              FOOTER COLUMN 2 – SERVICES
              ===================================================================== */}
          <div>
            <h2 className={`footer-col-title${isServicesSectionActive ? ' is-section-active' : ''}`}>
              <Link
                to="/services"
                className="footer-col-title-link"
                aria-current={isExactPath(pathname, '/services') ? 'page' : undefined}
              >
                Services
              </Link>
            </h2>
            <ul className="footer-link-list">
              {FOOTER_SERVICE_LINKS.map((item) => {
                const isActive = isExactPath(pathname, item.path)
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className={`footer-link${isActive ? ' active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* =====================================================================
              FOOTER COLUMN 3 – EXPLORE
              ===================================================================== */}
          <div>
            <h2 className={`footer-col-title${isExploreSectionActive ? ' is-section-active' : ''}`}>
              Explore
            </h2>
            <ul className="footer-link-list">
              {FOOTER_EXPLORE_LINKS.map((item) => {
                const isExact = isExactPath(pathname, item.path)
                const isBranch = !isExact && isNavPathActive(pathname, item)
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className={`footer-link${isExact ? ' active' : ''}${
                        isBranch ? ' is-parent-active' : ''
                      }`}
                      aria-current={isExact ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* =====================================================================
              FOOTER COLUMN 4 – CONNECT
              ===================================================================== */}
          <div>
            <h2 className="footer-col-title">Connect</h2>
            <ul className="footer-contact-list">
              <li className="footer-contact-item">
                <Mail size={17} className="footer-contact-icon" aria-hidden="true" />
                <a
                  href="mailto:reachus@faithandlifetech.com"
                  className="footer-contact-link"
                  aria-label="Send email to reachus@faithandlifetech.com"
                >
                  reachus@faithandlifetech.com
                </a>
              </li>

              <li className="footer-contact-item">
                <Phone size={17} className="footer-contact-icon" aria-hidden="true" />
                <a
                  href="tel:+917530064066"
                  className="footer-contact-link"
                  aria-label="Call +91 75300 64066"
                >
                  +91 75300 64066
                </a>
              </li>

              <li className="footer-contact-item">
                <MessageCircle size={17} className="footer-contact-icon" aria-hidden="true" />
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-contact-link"
                  aria-label="Chat on WhatsApp +91 75300 64066 (opens in new tab)"
                >
                  WhatsApp: +91 75300 64066
                </a>
              </li>

              <li className="footer-contact-item">
                <MapPin size={17} className="footer-contact-icon" aria-hidden="true" />
                <span>{COMPANY_OFFICES.india.label}</span>
              </li>
            </ul>

            <div className="footer-verified-badge" aria-label="Verified corporate communications">
              <Shield size={13} color="#FF6B00" aria-hidden="true" />
              <span>Official Communication Channels</span>
            </div>
          </div>
        </div>

        {/* =====================================================================
            FOOTER OFFICIAL OFFICE LOCATION (India Office)
            ===================================================================== */}
        <div className="footer-offices-section" aria-label="Official Office Location">
          <div className="footer-offices-header">
            <span className="footer-offices-badge">Global Presence</span>
            <h3 className="footer-offices-title">Official Office Location</h3>
          </div>

          <div className="footer-offices-grid">
            {/* India Office */}
            <div className="footer-office-card">
              <div className="footer-office-card-header">
                <div className="footer-office-icon-wrap" aria-hidden="true">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="footer-office-kicker">Operations &amp; Delivery</span>
                  <h4 className="footer-office-name">{COMPANY_OFFICES.india.label}</h4>
                </div>
              </div>
              <div className="footer-office-structured">
                <div className="footer-structured-line">
                  <span className="footer-structured-label">Building No:</span>
                  <span className="footer-structured-val">{COMPANY_OFFICES.india.structured.buildingNo}</span>
                </div>
                <div className="footer-structured-line">
                  <span className="footer-structured-label">Locality:</span>
                  <span className="footer-structured-val">{COMPANY_OFFICES.india.structured.locality}</span>
                </div>
                <div className="footer-structured-line">
                  <span className="footer-structured-label">City / District:</span>
                  <span className="footer-structured-val">{COMPANY_OFFICES.india.structured.city}, {COMPANY_OFFICES.india.structured.district}</span>
                </div>
                <div className="footer-structured-line">
                  <span className="footer-structured-label">State &amp; PIN:</span>
                  <span className="footer-structured-val">{COMPANY_OFFICES.india.structured.state} – {COMPANY_OFFICES.india.structured.pinCode}</span>
                </div>
                <div className="footer-structured-line">
                  <span className="footer-structured-label">Country:</span>
                  <span className="footer-structured-val">{COMPANY_OFFICES.india.structured.country}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          FOOTER LEGAL LINKS ROW (Separate Row)
          ===================================================================== */}
      <div className="footer-legal-bar">
        <div className="container">
          <nav className="footer-legal-inner" aria-label="Legal and Compliance Links">
            {FOOTER_LEGAL_LINKS.map((item) => {
              const isActive = isExactPath(pathname, item.path)
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`footer-legal-link${isActive ? ' active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </div>
      </div>

      {/* =====================================================================
          COPYRIGHT STATEMENT ROW (Separate Row)
          ===================================================================== */}
      <div className="footer-copyright-bar">
        <div className="container footer-copyright-inner">
          <p className="footer-copyright-text">
            © 2026 <strong>Faithandlifetech</strong>. All Rights Reserved.
          </p>

          <p className="footer-copyright-tagline">
            Empowering Businesses. Enriching Lives.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
