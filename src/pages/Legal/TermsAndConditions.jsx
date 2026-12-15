import { FileText, Shield, Mail, Phone } from 'lucide-react'
import Breadcrumb from '../../components/common/Breadcrumb'

function TermsAndConditions() {
  const tableOfContents = [
    { id: 'section-01', title: '01. Introduction & Acceptance of Terms' },
    { id: 'section-02', title: '02. Permitted & Lawful Website Usage' },
    { id: 'section-03', title: '03. Intellectual Property Rights' },
    { id: 'section-04', title: '04. Information Accuracy & Disclaimers' },
    { id: 'section-05', title: '05. Service Descriptions & Scoping Proposals' },
    { id: 'section-06', title: '06. Commercial Engagement & Payment Terms' },
    { id: 'section-07', title: '07. Third-Party Platforms & External Links' },
    { id: 'section-08', title: '08. Limitation of Liability' },
    { id: 'section-09', title: '09. Changes to Website & Offerings' },
    { id: 'section-10', title: '10. Applicable Law & Dispute Resolution' },
    { id: 'section-11', title: '11. Official Contact Information' },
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
            <span>Terms of Service &amp; Website Usage</span>
          </div>

          <h1 className="flt-legal-title">
            Terms &amp; <span className="flt-legal-title-gradient">Conditions</span>
          </h1>

          <p className="flt-legal-intro">
            These Terms &amp; Conditions set forth the operational principles and terms governing your
            access to and use of the Faithandlifetech corporate website, digital resources, and online
            enquiry interfaces.
          </p>

          <div className="flt-legal-meta-bar">
            <span className="flt-legal-meta-item">
              <strong>Status:</strong> Draft for Corporate Review &amp; Formal Enactment
            </span>
            <span className="flt-legal-meta-item">
              <strong>Jurisdiction:</strong>{' '}
              <span className="flt-legal-placeholder-tag">[Applicable Jurisdiction – To Be Confirmed]</span>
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
            <h2 className="flt-legal-heading">01. Introduction &amp; Acceptance of Terms</h2>
            <p className="flt-legal-text">
              Welcome to the official website of Faithandlifetech (&quot;Company&quot;, &quot;we&quot;,
              &quot;us&quot;, or &quot;our&quot;). By browsing, viewing, or interacting with our web
              pages, enquiry forms, and published resources, you acknowledge that you have read and agree
              to abide by these Terms &amp; Conditions.
            </p>
            <p className="flt-legal-text">
              These terms apply generally to your informational use of this website. Specific commercial
              deliverables, technical developments, or advisory engagements are governed by separate,
              mutually executed proposals or Master Services Agreements (MSAs).
            </p>
          </section>

          {/* SECTION 02 */}
          <section id="section-02" className="flt-legal-section">
            <h2 className="flt-legal-heading">02. Permitted &amp; Lawful Website Usage</h2>
            <p className="flt-legal-text">
              Visitors may explore our website for lawful, informative, and business consultation
              purposes. When using our digital presence, you agree not to:
            </p>
            <ul className="flt-legal-list">
              <li>
                Attempt unauthorized access to our server environments, restricted directory
                structures, or backend systems.
              </li>
              <li>
                Engage in automated data harvesting, web scraping, denial-of-service simulations, or
                actions that degrade site responsiveness.
              </li>
              <li>
                Transmit fraudulent, deceptive, or unsolicited promotional messages through contact or
                consultation enquiry forms.
              </li>
              <li>
                Impersonate any person, business entity, or Faithandlifetech team member.
              </li>
              <li>
                Use website assets or contact information for unlawful activities, harassment, or
                malicious communications.
              </li>
            </ul>
          </section>

          {/* SECTION 03 */}
          <section id="section-03" className="flt-legal-section">
            <h2 className="flt-legal-heading">03. Intellectual Property Rights</h2>
            <p className="flt-legal-text">
              All proprietary content featured on this website—including but not limited to brand
              trademarks, visual emblems, text, original graphics, framework designs, and software
              code—is the property of Faithandlifetech or utilized under appropriate rights.
            </p>
            <p className="flt-legal-text">
              Visitors may view, download, or bookmark publicly accessible pages for internal review or
              evaluative purposes. Reproduction, modification, distribution, or public republishing of
              site content for commercial gain without explicit written consent is strictly prohibited.
              All third-party trademarks and brand logos referenced remain the property of their
              respective owners.
            </p>
          </section>

          {/* SECTION 04 */}
          <section id="section-04" className="flt-legal-section">
            <h2 className="flt-legal-heading">04. Information Accuracy &amp; Disclaimers</h2>
            <p className="flt-legal-text">
              Faithandlifetech takes diligent care to ensure that all information, service descriptions,
              and educational insights published on this website are accurate and current. However,
              digital landscapes, AI toolsets, and technology specifications evolve rapidly.
            </p>
            <p className="flt-legal-text">
              Website content is provided on an &quot;as is&quot; informational basis without warranties
              of fitness for a specific commercial deployment. Visitors should confirm precise
              technical criteria directly with our advisory specialists prior to making mission-critical
              procurement or operational commitments.
            </p>
          </section>

          {/* SECTION 05 */}
          <section id="section-05" className="flt-legal-section">
            <h2 className="flt-legal-heading">05. Service Descriptions &amp; Scoping Proposals</h2>
            <p className="flt-legal-text">
              The service descriptions presented across our Website Development, AI Solutions, Digital
              Marketing, Branding, Automation, Cloud Security, and Training pages illustrate capability
              scope and potential business outcomes.
            </p>
            <p className="flt-legal-text">
              They do not constitute fixed binding offers or unconditional promises of results. Each
              client engagement requires formal project scoping, contextual feasibility evaluation,
              and a custom proposal outlining bespoke requirements, technical milestones, and
              resource commitments.
            </p>
          </section>

          {/* SECTION 06 */}
          <section id="section-06" className="flt-legal-section">
            <h2 className="flt-legal-heading">06. Commercial Engagement &amp; Payment Terms</h2>
            <p className="flt-legal-text">
              When an organization contracts Faithandlifetech for service delivery, commercial terms—such
              as project fees, payment schedules, milestones, acceptance criteria, and warranties—are
              explicitly set out in the relevant written contract or statement of work (SOW).
            </p>
            <p className="flt-legal-text">
              No financial transaction, billing, or commercial obligation is created merely by submitting
              an enquiry through our website forms or engaging in preliminary scoping discussions.
            </p>
          </section>

          {/* SECTION 07 */}
          <section id="section-07" className="flt-legal-section">
            <h2 className="flt-legal-heading">07. Third-Party Platforms &amp; External Links</h2>
            <p className="flt-legal-text">
              Our website and technology solutions may integrate or link to third-party tools, platforms,
              or external software ecosystems (e.g., cloud hosting, email platforms, AI frameworks, or
              code repositories).
            </p>
            <p className="flt-legal-text">
              Faithandlifetech does not control third-party infrastructure and is not responsible for the
              content, uptime, policies, or security practices of external service providers. Use of
              third-party platforms is subject to their respective terms and licensing agreements.
            </p>
          </section>

          {/* SECTION 08 */}
          <section id="section-08" className="flt-legal-section">
            <h2 className="flt-legal-heading">08. Limitation of Liability</h2>
            <p className="flt-legal-text">
              To the maximum extent permitted by applicable law, Faithandlifetech, its directors, team
              members, and partners shall not be liable for any direct, indirect, incidental,
              consequential, or special damages arising out of your access to, use of, or inability to
              use this website or its informational resources.
            </p>
            <p className="flt-legal-text">
              This includes, but is not limited to, damages resulting from interruptions in transmission,
              temporary service outages, software compatibility issues, or reliance upon general
              editorial commentary.
            </p>
          </section>

          {/* SECTION 09 */}
          <section id="section-09" className="flt-legal-section">
            <h2 className="flt-legal-heading">09. Changes to Website &amp; Offerings</h2>
            <p className="flt-legal-text">
              We reserve the right to modify, refine, or temporarily suspend any portion of the website,
              service capabilities, or educational content without prior announcement.
            </p>
            <p className="flt-legal-text">
              We may also amend these Terms &amp; Conditions periodically. Continued use of the website
              following published updates indicates your acknowledgment of the amended terms.
            </p>
          </section>

          {/* SECTION 10 */}
          <section id="section-10" className="flt-legal-section">
            <h2 className="flt-legal-heading">10. Applicable Law &amp; Dispute Resolution</h2>
            <p className="flt-legal-text">
              These Terms &amp; Conditions and any non-contractual obligations arising out of or in
              connection with them shall be governed by and construed in accordance with the laws of{' '}
              <span className="flt-legal-placeholder-tag">
                [Applicable Jurisdiction &amp; Legal Forum – To Be Confirmed]
              </span>
              .
            </p>
            <p className="flt-legal-text">
              In the event of any query, dispute, or difference arising from website usage, the parties
              shall endeavor to resolve the matter amicably through good-faith direct consultation before
              initiating formal dispute proceedings.
            </p>
          </section>

          {/* SECTION 11 */}
          <section id="section-11" className="flt-legal-section">
            <h2 className="flt-legal-heading">11. Official Contact Information</h2>
            <p className="flt-legal-text">
              For questions concerning these Terms &amp; Conditions, website usage guidelines, or legal
              inquiries, please reach out to Faithandlifetech:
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
                  <div className="flt-legal-contact-label">Email Inquiries</div>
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
                  <div className="flt-legal-contact-label">Direct Phone</div>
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

export default TermsAndConditions
