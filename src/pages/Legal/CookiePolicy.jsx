import { Shield, Mail, Phone, FileText } from 'lucide-react'
import Breadcrumb from '../../components/common/Breadcrumb'

function CookiePolicy() {
  const tableOfContents = [
    { id: 'section-01', title: '01. What Are Cookies?' },
    { id: 'section-02', title: '02. Essential & Necessary Cookies' },
    { id: 'section-03', title: '03. Analytics & Performance Cookies' },
    { id: 'section-04', title: '04. Marketing & Advertising Cookies' },
    { id: 'section-05', title: '05. Third-Party Cookies & Embedded Assets' },
    { id: 'section-06', title: '06. User Consent & Preferences Framework' },
    { id: 'section-07', title: '07. How You Can Manage Browser Cookies' },
    { id: 'section-08', title: '08. Policy Updates & Contact Details' },
  ]

  return (
    <div className="flt-legal-page">
      <style>{`
        /* Scoped Legal Document Styles */
        .flt-legal-page {
          background-color: var(--color-light-bg, #FFFDF8);
          color: var(--color-primary-text, #222222);
          padding-block: clamp(32px, 4.5vw, 56px);
          font-family: var(--font-sans, inherit);
        }

        .flt-legal-container {
          width: 100%;
          max-width: 1050px;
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

        .flt-legal-meta-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 12px 24px;
          margin-top: 20px;
          font-size: 0.86rem;
          color: #777777;
        }

        .flt-legal-meta-item {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .flt-legal-meta-item strong {
          color: #333333;
        }

        .flt-legal-doc-card {
          background: #FFFFFF;
          border: 1px solid #EFE5D5;
          border-radius: 18px;
          box-shadow: 0 8px 30px rgba(21, 21, 21, 0.04);
          padding: clamp(28px, 4vw, 52px);
        }

        .flt-legal-toc {
          background: #FFFDF8;
          border: 1px solid #EFE5D5;
          border-left: 4px solid #FF6B00;
          border-radius: 10px;
          padding: 22px 24px;
          margin-bottom: 40px;
        }

        .flt-legal-toc-title {
          font-size: 0.95rem;
          font-weight: 750;
          color: #222222;
          margin-bottom: 14px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .flt-legal-toc-list {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px 20px;
          list-style: none;
          padding: 0;
          margin: 0;
        }

        @media (max-width: 700px) {
          .flt-legal-toc-list {
            grid-template-columns: 1fr;
          }
        }

        .flt-legal-toc-link {
          font-size: 0.88rem;
          color: #8C4700;
          text-decoration: none;
          font-weight: 600;
          transition: color 0.18s ease;
        }

        .flt-legal-toc-link:hover {
          color: #FF6B00;
          text-decoration: underline;
        }

        .flt-legal-section {
          margin-bottom: 38px;
          padding-bottom: 32px;
          border-bottom: 1px solid #F0E8DC;
        }

        .flt-legal-section:last-of-type {
          border-bottom: none;
          margin-bottom: 0;
          padding-bottom: 0;
        }

        .flt-legal-heading {
          font-size: 1.32rem;
          font-weight: 800;
          color: #222222;
          letter-spacing: -0.015em;
          margin-bottom: 16px;
        }

        .flt-legal-text {
          font-size: 0.96rem;
          color: #444444;
          line-height: 1.78;
          margin-bottom: 14px;
        }

        .flt-legal-list {
          margin-block: 12px 18px;
          padding-left: 20px;
          list-style-type: disc;
        }

        .flt-legal-list li {
          font-size: 0.95rem;
          color: #444444;
          line-height: 1.72;
          margin-bottom: 8px;
        }

        .flt-legal-list li strong {
          color: #222222;
        }

        .flt-legal-placeholder-tag {
          display: inline-block;
          font-family: var(--font-mono, monospace);
          font-size: 0.83rem;
          color: #B25E00;
          background: #FFF3C4;
          padding: 2px 8px;
          border-radius: 4px;
          border: 1px solid #FFD54F;
          font-weight: 600;
        }

        .flt-legal-callout {
          background-color: #FFF9EC;
          border-left: 4px solid #FF8C00;
          border-radius: 8px;
          padding: 16px 20px;
          margin-block: 16px;
          font-size: 0.92rem;
          color: #664D03;
          line-height: 1.65;
        }

        .flt-legal-contact-box {
          background: linear-gradient(135deg, #FFF9EC 0%, #FFFFFF 100%);
          border: 1.5px solid #EFE5D5;
          border-radius: 12px;
          padding: 24px;
          margin-top: 18px;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 20px;
        }

        .flt-legal-contact-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }

        .flt-legal-contact-icon {
          color: #FF6B00;
          margin-top: 2px;
        }

        .flt-legal-contact-label {
          font-size: 0.8rem;
          text-transform: uppercase;
          font-weight: 700;
          color: #8C4700;
          margin-bottom: 4px;
        }

        .flt-legal-contact-val {
          font-size: 0.96rem;
          font-weight: 700;
          color: #222222;
        }

        .flt-legal-contact-link {
          color: #FF6B00;
          text-decoration: underline;
        }

        .flt-legal-contact-link:hover {
          color: #FF8C00;
        }
      `}</style>

      <div className="flt-legal-container">
        {/* Document Header */}
        <header className="flt-legal-header">
          <Breadcrumb theme="light" />

          <div className="flt-legal-badge">
            <span className="flt-legal-badge-dot"></span>
            <span>Cookie Transparency &amp; Device Storage</span>
          </div>

          <h1 className="flt-legal-title">
            Cookie <span className="flt-legal-title-gradient">Policy</span>
          </h1>

          <p className="flt-legal-intro">
            This Cookie Policy explains what cookies and local storage tokens are, how Faithandlifetech
            approaches web browser storage, and how visitors can manage their cookie preferences.
          </p>

          <div className="flt-legal-meta-bar">
            <span className="flt-legal-meta-item">
              <strong>Status:</strong> Draft for Corporate Review
            </span>
            <span className="flt-legal-meta-item">
              <strong>Implementation:</strong> Zero Third-Party Advertising Trackers
            </span>
            <span className="flt-legal-meta-item">
              <strong>Effective Date:</strong>{' '}
              <span className="flt-legal-placeholder-tag">[To Be Confirmed upon Publication]</span>
            </span>
          </div>
        </header>

        {/* Main Document Body Card */}
        <main className="flt-legal-doc-card">
          {/* Table of Contents */}
          <nav className="flt-legal-toc" aria-label="Table of Contents">
            <div className="flt-legal-toc-title">
              <FileText size={18} color="#FF6B00" />
              <span>Table of Contents</span>
            </div>
            <ul className="flt-legal-toc-list">
              {tableOfContents.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="flt-legal-toc-link">
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* SECTION 01 */}
          <section id="section-01" className="flt-legal-section">
            <h2 className="flt-legal-heading">01. What Are Cookies?</h2>
            <p className="flt-legal-text">
              Cookies are small alphanumeric text files stored on your computer, tablet, or smartphone
              by your web browser when you visit websites. They allow web applications to maintain
              session state, remember basic user preferences, and facilitate smooth navigation between
              pages.
            </p>
            <p className="flt-legal-text">
              Similar technologies include session storage and local browser storage (such as HTML5
              LocalStorage), which serve comparable functions in maintaining client-side state.
            </p>
          </section>

          {/* SECTION 02 */}
          <section id="section-02" className="flt-legal-section">
            <h2 className="flt-legal-heading">02. Essential &amp; Necessary Cookies</h2>
            <p className="flt-legal-text">
              Essential cookies are strictly necessary for the core functionality and security of the
              website. Without these basic technical tokens, certain interactive elements cannot
              function properly.
            </p>
            <p className="flt-legal-text">
              On the Faithandlifetech website, essential cookies or runtime memory states may be used to:
            </p>
            <ul className="flt-legal-list">
              <li>Maintain client-side route navigation within our Single Page Application (SPA).</li>
              <li>Preserve temporary form validation states during active sessions on your device.</li>
              <li>Ensure secure data transmission over HTTPS connections.</li>
            </ul>
            <p className="flt-legal-text">
              Because essential cookies are required to deliver the requested digital interface, they do
              not store personally identifiable advertising profiles.
            </p>
          </section>

          {/* SECTION 03 */}
          <section id="section-03" className="flt-legal-section">
            <h2 className="flt-legal-heading">03. Analytics &amp; Performance Cookies</h2>
            <p className="flt-legal-text">
              Analytics cookies collect aggregated data about how visitors navigate and interact with a
              website—such as popular pages, bounce rates, and navigation paths—to help website
              operators optimize performance and content structure.
            </p>
            <div className="flt-legal-callout">
              <strong>Current Deployment Status:</strong> Faithandlifetech does not currently deploy
              third-party analytics tracking cookies (such as Google Analytics, Hotjar, or similar
              tracking engines). If analytics tooling is integrated in future updates to monitor system
              performance, this policy will be revised with transparent disclosure.
            </div>
          </section>

          {/* SECTION 04 */}
          <section id="section-04" className="flt-legal-section">
            <h2 className="flt-legal-heading">04. Marketing &amp; Advertising Cookies</h2>
            <p className="flt-legal-text">
              Marketing and retargeting cookies track visitors across websites to display targeted
              advertisements and measure campaign effectiveness.
            </p>
            <p className="flt-legal-text">
              <strong>Faithandlifetech does not employ marketing or retargeting cookies.</strong> We do
              not utilize Meta Pixels, LinkedIn Insight Tags, Google Ads conversion beacons, or any
              cross-site behavioral advertising identifiers on this corporate website.
            </p>
          </section>

          {/* SECTION 05 */}
          <section id="section-05" className="flt-legal-section">
            <h2 className="flt-legal-heading">05. Third-Party Cookies &amp; Embedded Assets</h2>
            <p className="flt-legal-text">
              Certain third-party assets (such as web font providers, external CDN endpoints, or
              embedded media) may be utilized to deliver optimized graphics and typography.
            </p>
            <p className="flt-legal-text">
              When you interact with external services or click outbound links to external domains, those
              third parties may set their own cookies according to their independent privacy and cookie
              notices. Faithandlifetech does not exercise control over third-party cookie mechanisms.
            </p>
          </section>

          {/* SECTION 06 */}
          <section id="section-06" className="flt-legal-section">
            <h2 className="flt-legal-heading">06. User Consent &amp; Preferences Framework</h2>
            <p className="flt-legal-text">
              We believe in respectful and transparent user consent. Because our website currently
              operates solely on essential operational state without invasive tracking or advertising
              profiling, non-essential tracking is not triggered in the background.
            </p>
            <p className="flt-legal-text">
              Should non-essential tracking cookies be introduced in future platform enhancements, a
              formal cookie consent management banner will be provided to allow granular opt-in
              controls prior to activation.
            </p>
          </section>

          {/* SECTION 07 */}
          <section id="section-07" className="flt-legal-section">
            <h2 className="flt-legal-heading">07. How You Can Manage Browser Cookies</h2>
            <p className="flt-legal-text">
              You have the right and technical ability to manage, restrict, or delete cookies directly
              through your web browser settings. Most modern browsers allow you to:
            </p>
            <ul className="flt-legal-list">
              <li>View cookies currently stored on your computer or device.</li>
              <li>Block all cookies or block third-party cookies specifically.</li>
              <li>Clear all existing cookies upon closing your browser window.</li>
              <li>Configure notifications whenever a website attempts to place a cookie.</li>
            </ul>
            <p className="flt-legal-text">
              For instructions on managing cookies in popular browsers, visit your browser&apos;s
              official support documentation:
            </p>
            <ul className="flt-legal-list">
              <li>
                <strong>Google Chrome:</strong> Settings &gt; Privacy and Security &gt; Cookies and other
                site data.
              </li>
              <li>
                <strong>Mozilla Firefox:</strong> Settings &gt; Privacy &amp; Security &gt; Cookies and
                Site Data.
              </li>
              <li>
                <strong>Apple Safari:</strong> Preferences &gt; Privacy &gt; Manage Website Data.
              </li>
              <li>
                <strong>Microsoft Edge:</strong> Settings &gt; Cookies and site permissions.
              </li>
            </ul>
            <p className="flt-legal-text">
              Please note that disabling strictly necessary browser functions may affect page load
              speeds or session persistence.
            </p>
          </section>

          {/* SECTION 08 */}
          <section id="section-08" className="flt-legal-section">
            <h2 className="flt-legal-heading">08. Policy Updates &amp; Contact Details</h2>
            <p className="flt-legal-text">
              We may update this Cookie Policy from time to time to maintain compliance with legal
              requirements and technological standards. All revisions will be posted on this page with an
              updated notice.
            </p>
            <p className="flt-legal-text">
              For any inquiries regarding our cookie practices, please contact us:
            </p>
            <div className="flt-legal-contact-box">
              <div className="flt-legal-contact-item">
                <Shield size={20} className="flt-legal-contact-icon" />
                <div>
                  <div className="flt-legal-contact-label">Official Office Locations</div>
                  <div className="flt-legal-contact-val" style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.88rem' }}>
                    <div>
                      <strong style={{ color: '#FF6B00' }}>Malaysia Headquarters:</strong> Level 5 Unit 01 Mont Kiara Bayu Condominium, Mont Kiara, 50480 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur, Malaysia
                    </div>
                    <div>
                      <strong style={{ color: '#FF6B00' }}>India Office:</strong> 4691, Thendal Nagar, TNHB Colony, Madurai, Tamil Nadu 625011, India
                    </div>
                  </div>
                </div>
              </div>

              <div className="flt-legal-contact-item">
                <Mail size={20} className="flt-legal-contact-icon" />
                <div>
                  <div className="flt-legal-contact-label">Email</div>
                  <div className="flt-legal-contact-val">
                    <a
                      href="mailto:reachus@faithandlifetech.com"
                      className="flt-legal-contact-link"
                    >
                      reachus@faithandlifetech.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="flt-legal-contact-item">
                <Phone size={20} className="flt-legal-contact-icon" />
                <div>
                  <div className="flt-legal-contact-label">Phone</div>
                  <div className="flt-legal-contact-val">
                    <a href="tel:+917530064066" className="flt-legal-contact-link">
                      +91 75300 64066
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default CookiePolicy
