import { Link, useLocation } from 'react-router-dom'
import { Mail, Phone, MessageCircle, MapPin, Shield } from 'lucide-react'
import { WHATSAPP_URL } from '../../data/navigation'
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
    { label: 'Sitemap', path: '/sitemap' },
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
            <Link to="/" className="footer-brand" aria-label="FaithAndLifeTech Home">
              <span className="footer-brand-mark" aria-hidden="true">
                FLT
              </span>
              <span className="footer-brand-name">
                FaithAndLife<span>Tech</span>
              </span>
            </Link>

            <p className="footer-tagline">Empowering Businesses. Enriching Lives.</p>

            <p className="footer-description">
              FaithAndLifeTech is a business enablement and digital transformation partner helping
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
                <span>Operating from India • Nationwide &amp; Global Services</span>
              </li>
            </ul>

            <div className="footer-verified-badge" aria-label="Verified corporate communications">
              <Shield size={13} color="#FF6B00" aria-hidden="true" />
              <span>Official Communication Channels</span>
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
            © 2026 <strong>FaithAndLifeTech</strong>. All Rights Reserved.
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
