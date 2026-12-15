import { Link } from 'react-router-dom'
import { Shield, FileText, Mail, Phone } from 'lucide-react'
import Breadcrumb from '../../components/common/Breadcrumb'

function PrivacyPolicy() {
  const tableOfContents = [
    { id: 'section-01', title: '01. Introduction & Provider Identity' },
    { id: 'section-02', title: '02. Information We Collect' },
    { id: 'section-03', title: '03. How Personal Information Is Used' },
    { id: 'section-04', title: '04. Enquiry Processing & Communication' },
    { id: 'section-05', title: '05. Cookies & Analytics Technologies' },
    { id: 'section-06', title: '06. Third-Party Services & Integrations' },
    { id: 'section-07', title: '07. Data Retention & Information Security' },
    { id: 'section-08', title: '08. Individual Privacy Rights' },
    { id: 'section-09', title: '09. Official Contact Details' },
    { id: 'section-10', title: '10. Policy Updates & Revision History' },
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
          display: flex;
          align-items: center;
          gap: 10px;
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
            <span>Corporate Governance &amp; Data Transparency</span>
          </div>

          <h1 className="flt-legal-title">
            Privacy <span className="flt-legal-title-gradient">Policy</span>
          </h1>

          <p className="flt-legal-intro">
            Faithandlifetech respects the privacy of individuals and organisations that interact with
            our digital presence. This policy outlines how information is collected, utilised, and
            protected across our website and communication channels.
          </p>

          <div className="flt-legal-meta-bar">
            <span className="flt-legal-meta-item">
              <strong>Status:</strong> Draft for Corporate Review &amp; Approval
            </span>
            <span className="flt-legal-meta-item">
              <strong>Entity:</strong> Faithandlifetech{' '}
              <span className="flt-legal-placeholder-tag">
                [Legal Entity &amp; Corporate Registration – To Be Confirmed]
              </span>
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
            <h2 className="flt-legal-heading">01. Introduction &amp; Provider Identity</h2>
            <p className="flt-legal-text">
              This Privacy Policy applies to the official website of Faithandlifetech, accessible at{' '}
              <a
                href="https://www.faithandlifetech.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flt-legal-contact-link"
              >
                www.faithandlifetech.com
              </a>
              , as well as associated enquiry forms, consultation booking workflows, and direct
              business communication channels.
            </p>
            <p className="flt-legal-text">
              Faithandlifetech acts as the technology and business enablement provider. The exact
              registered corporate identity, including formal registration jurisdiction and tax
              identifiers, is designated under{' '}
              <span className="flt-legal-placeholder-tag">
                [Legal Entity Name &amp; Registration Number – To Be Confirmed]
              </span>{' '}
              and will be updated upon final corporate filing.
            </p>
            <p className="flt-legal-text">
              By accessing our website, submitting an enquiry, or requesting a business consultation,
              you acknowledge the handling practices described in this document. If you do not agree
              with any part of this policy, we recommend connecting with us directly via our published
              contact channels before submitting proprietary information.
            </p>
          </section>

          {/* SECTION 02 */}
          <section id="section-02" className="flt-legal-section">
            <h2 className="flt-legal-heading">02. Information We Collect</h2>
            <p className="flt-legal-text">
              Faithandlifetech collects information voluntarily provided by visitors when submitting
              inquiries or scoping business requirements. Specifically, we may collect:
            </p>
            <ul className="flt-legal-list">
              <li>
                <strong>Full Name:</strong> To address you professionally during communication.
              </li>
              <li>
                <strong>Business or Organisation Name:</strong> To understand your organisational
                context and corporate profile.
              </li>
              <li>
                <strong>Business Email Address:</strong> Used as the primary channel to send
                clarifications, proposals, and advisory follow-ups.
              </li>
              <li>
                <strong>Contact Number:</strong> Used for telephone or WhatsApp correspondence where
                explicitly requested or consented to.
              </li>
              <li>
                <strong>Designation / Role (Optional):</strong> To understand project authority and
                scoping context.
              </li>
              <li>
                <strong>Business Requirements &amp; Challenges:</strong> Voluntary narratives regarding
                technical needs, timelines, and business goals.
              </li>
            </ul>
            <div className="flt-legal-callout">
              <strong>Technical Usage &amp; Passive Data:</strong> Our website does not covertly
              harvest personal files or track browsing activities across third-party websites. Standard
              server interaction logs (such as request timestamps and browser user-agent strings) are
              processed strictly for baseline network security and server health.
            </div>
          </section>

          {/* SECTION 03 */}
          <section id="section-03" className="flt-legal-section">
            <h2 className="flt-legal-heading">03. How Personal Information Is Used</h2>
            <p className="flt-legal-text">
              Information collected through our website is utilised exclusively for legitimate business
              and communication purposes, including:
            </p>
            <ul className="flt-legal-list">
              <li>Responding to specific business enquiries and service questions.</li>
              <li>Evaluating and understanding your technology and consulting requirements.</li>
              <li>Preparing tailored proposals, project scoping documents, and service outlines.</li>
              <li>Facilitating scheduled consultation discussions subject to team availability.</li>
              <li>
                Providing relevant service information, operational updates, and technical guidance.
              </li>
              <li>Maintaining website stability, preventing abuse, and ensuring system security.</li>
            </ul>
            <p className="flt-legal-text">
              We do not sell, rent, or trade your personal information to third-party data brokers or
              unaffiliated marketing lists.
            </p>
          </section>

          {/* SECTION 04 */}
          <section id="section-04" className="flt-legal-section">
            <h2 className="flt-legal-heading">04. Enquiry Processing &amp; Communication</h2>
            <p className="flt-legal-text">
              When you submit a contact or consultation form, our advisory team evaluates the brief to
              determine suitable technical approaches. Communication is conducted via your preferred
              method (Email, Phone, or WhatsApp).
            </p>
            <p className="flt-legal-text">
              While our team strives to review enquiries thoroughly, submission of an enquiry or
              consultation request does not constitute a binding commercial agreement or a guaranteed
              response window. Response timing depends on operational workload, calendar availability,
              and project suitability.
            </p>
          </section>

          {/* SECTION 05 */}
          <section id="section-05" className="flt-legal-section">
            <h2 className="flt-legal-heading">05. Cookies &amp; Analytics Technologies</h2>
            <p className="flt-legal-text">
              Cookies are small text files placed on your browser to support navigation and session
              consistency.
            </p>
            <ul className="flt-legal-list">
              <li>
                <strong>Essential Cookies:</strong> Minimal browser state tokens necessary for basic
                navigation and responsiveness.
              </li>
              <li>
                <strong>Analytics Cookies:</strong> We do not deploy intrusive third-party analytics
                trackers (such as Google Analytics or Meta Pixel) unless formally verified in the
                production configuration. If analytics tools are integrated in future updates, visitors
                will be informed with explicit opt-out controls.
              </li>
              <li>
                <strong>Marketing Cookies:</strong> This website does not currently use cross-site
                behavioural advertising cookies or retargeting pixels.
              </li>
            </ul>
            <p className="flt-legal-text">
              Visitors can manage or disable cookie permissions at any time via their web browser
              preferences. For detailed instructions, please refer to our dedicated{' '}
              <Link to="/cookie-policy" className="flt-legal-contact-link">
                Cookie Policy
              </Link>
              .
            </p>
          </section>

          {/* SECTION 06 */}
          <section id="section-06" className="flt-legal-section">
            <h2 className="flt-legal-heading">06. Third-Party Services &amp; Integrations</h2>
            <p className="flt-legal-text">
              To deliver a secure and accessible digital experience, Faithandlifetech engages standard
              cloud infrastructure, DNS, and hosting facilities. Any service providers handling data
              transmissions operate under contractual obligations respecting confidentiality and data
              protection.
            </p>
            <p className="flt-legal-text">
              Specific infrastructure partners and cloud hosting vendors are subject to operational
              configuration under{' '}
              <span className="flt-legal-placeholder-tag">
                [Infrastructure &amp; Hosting Vendors – Subject to Operational Configuration]
              </span>
              . External hyperlinks (such as outbound resources or third-party platforms) are governed
              by their respective privacy policies.
            </p>
          </section>

          {/* SECTION 07 */}
          <section id="section-07" className="flt-legal-section">
            <h2 className="flt-legal-heading">07. Data Retention &amp; Information Security</h2>
            <p className="flt-legal-text">
              We retain submitted business enquiry information only for as long as necessary to
              evaluate requirements, maintain business correspondence, and fulfill administrative
              purposes, defined under{' '}
              <span className="flt-legal-placeholder-tag">
                [Data Retention Period – To Be Confirmed upon Formal Publication]
              </span>
              .
            </p>
            <p className="flt-legal-text">
              We employ standard technical measures to safeguard information, including encrypted
              HTTPS/TLS data transmission, role-based access restrictions, and secure workstation
              protocols. While we implement reasonable safeguards, no internet transmission is 100%
              immune from risk; visitors are advised to exercise prudence regarding sensitive
              confidential credentials.
            </p>
          </section>

          {/* SECTION 08 */}
          <section id="section-08" className="flt-legal-section">
            <h2 className="flt-legal-heading">08. Individual Privacy Rights</h2>
            <p className="flt-legal-text">
              Depending on applicable data protection laws in your jurisdiction, you may have specific
              rights regarding your personal information, including:
            </p>
            <ul className="flt-legal-list">
              <li>The right to request confirmation of information held about you.</li>
              <li>The right to request correction of inaccurate or incomplete contact records.</li>
              <li>The right to request deletion of voluntarily submitted contact information.</li>
              <li>The right to withdraw consent for future communications at any time.</li>
              <li>The right to raise questions or privacy-related concerns directly with our team.</li>
            </ul>
            <p className="flt-legal-text">
              To exercise any of these rights, please submit your request to{' '}
              <a href="mailto:reachus@faithandlifetech.com" className="flt-legal-contact-link">
                reachus@faithandlifetech.com
              </a>{' '}
              with the subject line &quot;Data Privacy Request&quot;.
            </p>
          </section>

          {/* SECTION 09 */}
          <section id="section-09" className="flt-legal-section">
            <h2 className="flt-legal-heading">09. Official Contact Details</h2>
            <p className="flt-legal-text">
              For any questions, clarification, or feedback concerning this Privacy Policy and our data
              handling principles, please contact our team:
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
                  <div className="flt-legal-contact-label">Email Us</div>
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
                  <div className="flt-legal-contact-label">Telephone</div>
                  <div className="flt-legal-contact-val">
                    <a href="tel:+917530064066" className="flt-legal-contact-link">
                      +91 75300 64066
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 10 */}
          <section id="section-10" className="flt-legal-section">
            <h2 className="flt-legal-heading">10. Policy Updates &amp; Revision History</h2>
            <p className="flt-legal-text">
              Faithandlifetech may revise this Privacy Policy periodically to reflect technological
              advancements, operational changes, or evolving regulatory standards. Updated versions will
              be posted directly on this page with an amended version stamp.
            </p>
            <p className="flt-legal-text">
              We recommend reviewing this policy intermittently when interacting with our digital
              platforms.
            </p>
            <div className="flt-legal-callout" style={{ marginTop: '14px' }}>
              <strong>Notice:</strong> This draft policy is prepared for organisational governance and
              compliance alignment. Formal legal review and final company verification are pending
              prior to production launch.
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default PrivacyPolicy
