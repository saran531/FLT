import { Link } from 'react-router-dom'
import {
  Compass,
  Home,
  Info,
  Briefcase,
  Building2,
  FolderGit2,
  Shield,
  MessageSquare,
  BookOpen,
} from 'lucide-react'

function Sitemap() {
  const sitemapGroups = [
    {
      id: 'main-navigation',
      number: '01',
      title: 'Main Navigation',
      icon: Home,
      description: 'Core navigational pages establishing the primary foundation of our digital presence.',
      links: [
        { label: 'Home', path: '/' },
        { label: 'About Us', path: '/about-us' },
        { label: 'Services', path: '/services' },
        { label: 'Industries', path: '/industries' },
        { label: 'Our Work', path: '/our-work' },
        { label: 'Contact', path: '/contact' },
        { label: 'Request a Consultation', path: '/request-consultation' },
      ],
    },
    {
      id: 'about-us',
      number: '02',
      title: 'About Us',
      icon: Info,
      description: 'Company background, purpose, leadership values, and integrated knowledge hub.',
      links: [
        { label: 'About Us Overview', path: '/about-us' },
      ],
      nested: {
        title: 'Resources',
        icon: BookOpen,
        description: 'Practical analysis, tool guides, and curated answers hosted under About Us.',
        links: [
          { label: 'Resources Hub', path: '/resources' },
          { label: 'Technology Insights', path: '/resources/technology-insights' },
          { label: 'AI & Innovation', path: '/resources/ai-innovation' },
          { label: 'Business Growth', path: '/resources/business-growth' },
          { label: 'Guides & Downloads', path: '/resources/guides-downloads' },
          { label: 'FAQs', path: '/faqs' },
        ],
      },
    },
    {
      id: 'services',
      number: '03',
      title: 'Services',
      icon: Briefcase,
      description: 'End-to-end digital enablement, development, automation, and executive consulting.',
      links: [
        { label: 'Services Overview', path: '/services' },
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
        {
          label: 'Training & Consulting',
          path: '/training-consulting',
        },
      ],
    },
    {
      id: 'industries',
      number: '04',
      title: 'Industries',
      icon: Building2,
      description: 'Tailored technology solutions designed for distinct business sectors.',
      links: [
        { label: 'Startups & Entrepreneurs', path: '/industries/startups' },
        { label: 'Small & Medium Businesses', path: '/industries/small-medium-businesses' },
        { label: 'Professionals & Consultants', path: '/industries/professionals-consultants' },
        { label: 'Educational Institutions', path: '/industries/educational-institutions' },
        { label: 'Organisations & Enterprises', path: '/industries/organisations-enterprises' },
      ],
    },
    {
      id: 'our-work',
      number: '05',
      title: 'Our Work',
      icon: FolderGit2,
      description: 'Portfolio showcases, verified case studies, and client success milestones.',
      links: [
        { label: 'Portfolio', path: '/our-work/portfolio' },
        { label: 'Case Studies', path: '/our-work/case-studies' },
        { label: 'Client Success Stories', path: '/our-work/client-success-stories' },
        { label: 'Testimonials', path: '/our-work/testimonials' },
      ],
    },
    {
      id: 'contact-consultation',
      number: '06',
      title: 'Contact & Consultation',
      icon: MessageSquare,
      description: 'Direct communication channels, inquiries, and dedicated consultation requests.',
      links: [
        { label: 'Contact', path: '/contact' },
        { label: 'Request a Consultation', path: '/request-consultation' },
      ],
    },
    {
      id: 'legal',
      number: '07',
      title: 'Legal & Compliance',
      icon: Shield,
      description: 'Corporate policies, usage terms, disclosures, and navigation sitemaps.',
      links: [
        { label: 'Privacy Policy', path: '/privacy-policy' },
        { label: 'Terms & Conditions', path: '/terms-and-conditions' },
        { label: 'Cookie Policy', path: '/cookie-policy' },
        { label: 'Disclaimer', path: '/disclaimer' },
        { label: 'Sitemap', path: '/sitemap' },
      ],
    },
  ]

  // Deduplicate unique published pages across all categories
  const uniquePages = new Set()
  sitemapGroups.forEach((group) => {
    group.links?.forEach((l) => uniquePages.add(l.path))
    group.nested?.links?.forEach((l) => uniquePages.add(l.path))
  })
  const uniquePageCount = uniquePages.size

  return (
    <div className="flt-legal-page">
      <style>{`
        /* Scoped Sitemap Styles */
        .flt-legal-page {
          background-color: var(--color-light-bg, #FFFDF8);
          color: var(--color-primary-text, #222222);
          padding-block: clamp(48px, 6vw, 84px);
          font-family: var(--font-sans, inherit);
        }

        .flt-legal-container {
          width: 100%;
          max-width: 1100px;
          margin-inline: auto;
          padding-inline: 44px;
        }

        @media (max-width: 992px) {
          .flt-legal-container {
            padding-inline: 30px;
          }
        }

        @media (max-width: 640px) {
          .flt-legal-container {
            padding-inline: 18px;
          }
        }

        .flt-legal-header {
          margin-bottom: clamp(32px, 4vw, 48px);
          padding-bottom: 24px;
          border-bottom: 1px solid #EFE5D5;
        }

        .flt-legal-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          border-radius: 9999px;
          background-color: #FFF3C4;
          border: 1px solid rgba(255, 193, 7, 0.6);
          color: #8C4700;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          margin-bottom: 16px;
        }

        .flt-legal-badge-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: linear-gradient(135deg, #FF6B00 0%, #FF8C00 60%, #FFC107 100%);
        }

        .flt-legal-title {
          font-size: clamp(2.2rem, 3.8vw, 3.2rem);
          font-weight: 850;
          letter-spacing: -0.03em;
          color: #222222;
          line-height: 1.18;
          margin-bottom: 14px;
        }

        .flt-legal-title-gradient {
          background: linear-gradient(135deg, #FF6B00 0%, #FF8C00 50%, #FFC107 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .flt-legal-intro {
          font-size: clamp(1.05rem, 1.25vw, 1.15rem);
          color: #555555;
          line-height: 1.7;
          max-width: 78ch;
        }

        .flt-sitemap-stats {
          display: flex;
          flex-wrap: wrap;
          gap: 12px 24px;
          margin-top: 18px;
          font-size: 0.88rem;
          color: #666666;
        }

        .flt-sitemap-stat-pill {
          background: #FFF9EC;
          border: 1px solid #FFD54F;
          padding: 4px 12px;
          border-radius: 6px;
          font-weight: 700;
          color: #8C4700;
        }

        /* Sitemap Groups Grid */
        .flt-sitemap-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 28px;
        }

        @media (max-width: 768px) {
          .flt-sitemap-grid {
            grid-template-columns: 1fr;
            gap: 22px;
          }
        }

        .flt-sitemap-card {
          background: #FFFFFF;
          border: 1px solid #EFE5D5;
          border-radius: 16px;
          padding: 28px 24px;
          box-shadow: 0 6px 22px rgba(21, 21, 21, 0.03);
          display: flex;
          flex-direction: column;
          transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
        }

        .flt-sitemap-card:hover {
          transform: translateY(-3px);
          border-color: #FF8C00;
          box-shadow: 0 12px 30px rgba(255, 107, 0, 0.08);
        }

        .flt-sitemap-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
        }

        .flt-sitemap-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: linear-gradient(135deg, rgba(255, 107, 0, 0.1) 0%, rgba(255, 193, 7, 0.2) 100%);
          border: 1px solid rgba(255, 107, 0, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FF6B00;
        }

        .flt-sitemap-num {
          font-family: var(--font-mono, monospace);
          font-size: 0.8rem;
          font-weight: 750;
          color: #8C4700;
          background-color: #FFF3C4;
          padding: 4px 10px;
          border-radius: 6px;
        }

        .flt-sitemap-title {
          font-size: 1.2rem;
          font-weight: 800;
          color: #222222;
          margin-bottom: 6px;
          letter-spacing: -0.015em;
        }

        .flt-sitemap-desc {
          font-size: 0.88rem;
          color: #666666;
          line-height: 1.55;
          margin-bottom: 18px;
          padding-bottom: 14px;
          border-bottom: 1px solid #F0E8DC;
        }

        .flt-sitemap-link-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .flt-sitemap-link-item a {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.92rem;
          font-weight: 600;
          color: #333333;
          text-decoration: none;
          transition: color 0.18s ease, transform 0.18s ease;
        }

        .flt-sitemap-link-item a::before {
          content: '';
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: #FF6B00;
          opacity: 0.8;
          flex-shrink: 0;
        }

        .flt-sitemap-link-item a:hover {
          color: #FF6B00;
          transform: translateX(4px);
        }

        /* Nested Sub-Section Styling (Resources in About Us) */
        .flt-sitemap-nested-box {
          margin-top: 16px;
          padding: 16px 18px;
          background-color: #FFFDF8;
          border: 1px solid #EFE5D5;
          border-left: 3px solid #FF8C00;
          border-radius: 10px;
        }

        .flt-sitemap-nested-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 6px;
        }

        .flt-sitemap-nested-badge {
          font-size: 0.72rem;
          font-weight: 750;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          padding: 2px 7px;
          background-color: #FFF3C4;
          color: #8C4700;
          border-radius: 4px;
        }

        .flt-sitemap-nested-title {
          font-size: 0.98rem;
          font-weight: 750;
          color: #222222;
        }

        .flt-sitemap-nested-desc {
          font-size: 0.82rem;
          color: #777777;
          margin-bottom: 12px;
          line-height: 1.45;
        }

        .flt-sitemap-nested-list {
          padding-left: 6px;
          gap: 8px;
        }

        .flt-sitemap-nested-item a {
          font-size: 0.88rem;
          color: #444444;
        }

        .flt-sitemap-nested-item a::before {
          background-color: #FF8C00;
          width: 5px;
          height: 5px;
        }

        .flt-sitemap-seo-note {
          margin-top: 36px;
          padding: 20px 24px;
          border-radius: 12px;
          background: #FFF9EC;
          border: 1px solid #FFD54F;
          display: flex;
          align-items: flex-start;
          gap: 14px;
          font-size: 0.9rem;
          color: #664D03;
          line-height: 1.6;
        }
      `}</style>

      <div className="flt-legal-container">
        {/* Document Header */}
        <header className="flt-legal-header">
          <div className="flt-legal-badge">
            <span className="flt-legal-badge-dot"></span>
            <span>Complete Website Directory</span>
          </div>

          <h1 className="flt-legal-title">
            Website <span className="flt-legal-title-gradient">Sitemap</span>
          </h1>

          <p className="flt-legal-intro">
            Welcome to the FaithAndLifeTech structured navigation index. Explore all published
            sections, core capability pages, industry verticals, resources, training modules, and
            compliance documents.
          </p>

          <div className="flt-sitemap-stats">
            <span className="flt-sitemap-stat-pill">7 Primary Categories</span>
            <span className="flt-sitemap-stat-pill">{uniquePageCount} Verified Unique Pages</span>
            <span className="flt-sitemap-stat-pill">Zero Broken Routes</span>
          </div>
        </header>

        {/* 7 Sitemap Groups Grid */}
        <main className="flt-sitemap-grid" aria-label="Sitemap Sections">
          {sitemapGroups.map((group) => {
            const IconComponent = group.icon
            return (
              <section key={group.id} className="flt-sitemap-card" aria-labelledby={`group-${group.id}`}>
                <div className="flt-sitemap-card-top">
                  <div className="flt-sitemap-icon-box" aria-hidden="true">
                    <IconComponent size={22} />
                  </div>
                  <span className="flt-sitemap-num">GROUP {group.number}</span>
                </div>

                <h2 id={`group-${group.id}`} className="flt-sitemap-title">
                  {group.title}
                </h2>
                <p className="flt-sitemap-desc">{group.description}</p>

                <ul className="flt-sitemap-link-list">
                  {group.links.map((linkItem) => (
                    <li key={linkItem.path} className="flt-sitemap-link-item">
                      <Link to={linkItem.path}>
                        <span>{linkItem.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>

                {/* Nested Sub-Section (e.g., Resources within About Us) */}
                {group.nested && (
                  <div className="flt-sitemap-nested-box">
                    <div className="flt-sitemap-nested-header">
                      <span className="flt-sitemap-nested-badge">Nested Directory</span>
                      <span className="flt-sitemap-nested-title">{group.nested.title}</span>
                    </div>
                    <p className="flt-sitemap-nested-desc">{group.nested.description}</p>
                    <ul className="flt-sitemap-link-list flt-sitemap-nested-list">
                      {group.nested.links.map((subItem) => (
                        <li key={subItem.path} className="flt-sitemap-link-item flt-sitemap-nested-item">
                          <Link to={subItem.path}>
                            <span>{subItem.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )
          })}
        </main>

        {/* XML Sitemap Technical SEO Note */}
        <div className="flt-sitemap-seo-note">
          <Compass size={22} color="#FF6B00" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong>Search Engine Discovery:</strong> This page serves human visitors seeking a
            clear directory of our website. For search engine crawlers and automated indexing agents,
            an XML sitemap is maintained at{' '}
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#FF6B00', fontWeight: 700, textDecoration: 'underline' }}
            >
              /sitemap.xml
            </a>
            , adhering to official Sitemaps.org standards.
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sitemap
