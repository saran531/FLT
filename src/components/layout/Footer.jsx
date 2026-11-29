import { Link, useLocation } from 'react-router-dom'
import { Mail, Phone, MessageCircle, MapPin, Shield } from 'lucide-react'
import { WHATSAPP_URL } from '../../data/navigation'
import { COMPANY_OFFICES } from '../../data/companyInfo'
import logoImg from '../../assets/logo/download.png'
import '../../styles/footer.css'

function Footer() {
  const { pathname } = useLocation()

  // FOOTER COLUMN 1 - Company Links
  const companyLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about-us' },
    { label: 'Our Work', path: '/our-work' },
    { label: 'Contact', path: '/contact' },
  ]

  // FOOTER COLUMN 2 - Services (6 Core Services)
  const serviceLinks = [
    {
      label: 'Website & Application Development',
      path: '/services/website-application-development',
    },
    {
      label: 'AI Business Solutions',
      path: '/services/ai-business-solutions',
    },
    {
      label: 'Digital Marketing & SEO',
      path: '/services/digital-marketing-seo',
    },
    {
      label: 'Branding & Creative Design',
      path: '/services/branding-creative-design',
    },
    {
      label: 'Business Automation',
      path: '/services/business-automation',
    },
    {
      label: 'Cloud, Email & Security Solutions',
      path: '/services/cloud-email-security',
    },
  ]

  // FOOTER COLUMN 3 - Explore Links
  const exploreLinks = [
    { label: 'Industries', path: '/industries' },
    { label: 'Resources', path: '/resources' },
    { label: 'Training & Consulting', path: '/training-consulting' },
    { label: 'Request a Consultation', path: '/request-consultation' },
  ]

  // FOOTER LEGAL LINKS (Separate Row)
  const legalLinks = [
    { label: 'Privacy Policy', path: '/privacy-policy' },
    { label: 'Terms & Conditions', path: '/terms-and-conditions' },
    { label: 'Cookie Policy', path: '/cookie-policy' },
    { label: 'Disclaimer', path: '/disclaimer' },
  ]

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
              />
            </Link>

            <p className="footer-tagline">Empowering Businesses. Enriching Lives.</p>

            <p className="footer-description">
              Faithandlifetech is a business enablement and digital transformation partner helping
              startups, businesses, professionals and organisations grow through technology,
              innovation, creativity and knowledge.
            </p>

            <nav className="footer-company-links" aria-label="Company Overview Links">
              {companyLinks.map((item) => {
                const isActive =
                  item.path === '/' ? pathname === '/' : pathname.startsWith(item.path)
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`footer-company-link${isActive ? ' active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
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
            <h2 className="footer-col-title">Services</h2>
            <ul className="footer-link-list">
              {serviceLinks.map((item) => {
                const isActive = pathname === item.path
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
            <h2 className="footer-col-title">Explore</h2>
            <ul className="footer-link-list">
              {exploreLinks.map((item) => {
                const isActive = pathname === item.path || pathname.startsWith(`${item.path}/`)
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
                <span>Malaysia Headquarters &amp; India Office</span>
              </li>
            </ul>

            <div className="footer-verified-badge" aria-label="Verified corporate communications">
              <Shield size={13} color="#FF6B00" aria-hidden="true" />
              <span>Official Communication Channels</span>
            </div>
          </div>
        </div>

        {/* =====================================================================
            FOOTER OFFICIAL OFFICE LOCATIONS (Separate Cards - Malaysia & India)
            ===================================================================== */}
        <div className="footer-offices-section" aria-label="Official Office Locations">
          <div className="footer-offices-header">
            <span className="footer-offices-badge">Global Presence</span>
            <h3 className="footer-offices-title">Official Office Locations</h3>
          </div>

          <div className="footer-offices-grid">
            {/* Card 1: Malaysia Headquarters */}
            <div className="footer-office-card">
              <div className="footer-office-card-header">
                <div className="footer-office-icon-wrap" aria-hidden="true">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="footer-office-kicker">Headquarters</span>
                  <h4 className="footer-office-name">{COMPANY_OFFICES.malaysia.label}</h4>
                </div>
              </div>
              <div className="footer-office-structured">
                <div className="footer-structured-line">
                  <span className="footer-structured-label">Building No:</span>
                  <span className="footer-structured-val">{COMPANY_OFFICES.malaysia.structured.buildingNo}</span>
                </div>
                <div className="footer-structured-line">
                  <span className="footer-structured-label">Locality:</span>
                  <span className="footer-structured-val">{COMPANY_OFFICES.malaysia.structured.locality}</span>
                </div>
                <div className="footer-structured-line">
                  <span className="footer-structured-label">City / District:</span>
                  <span className="footer-structured-val">{COMPANY_OFFICES.malaysia.structured.city}, {COMPANY_OFFICES.malaysia.structured.district}</span>
                </div>
                <div className="footer-structured-line">
                  <span className="footer-structured-label">State &amp; PIN:</span>
                  <span className="footer-structured-val">{COMPANY_OFFICES.malaysia.structured.state} – {COMPANY_OFFICES.malaysia.structured.pinCode}</span>
                </div>
                <div className="footer-structured-line">
                  <span className="footer-structured-label">Country:</span>
                  <span className="footer-structured-val">{COMPANY_OFFICES.malaysia.structured.country}</span>
                </div>
              </div>
            </div>

            {/* Card 2: India Office */}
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
            {legalLinks.map((item) => {
              const isActive = pathname === item.path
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
