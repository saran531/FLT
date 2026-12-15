import { FileText, Shield, Mail, Phone } from 'lucide-react'
import Breadcrumb from '../../components/common/Breadcrumb'

function Disclaimer() {
  const tableOfContents = [
    { id: 'section-01', title: '01. General Information Purpose' },
    { id: 'section-02', title: '02. Technology & Implementation Outcomes' },
    { id: 'section-03', title: '03. Third-Party Tools & Services' },
    { id: 'section-04', title: '04. AI-Generated Outputs & Machine Intelligence' },
    { id: 'section-05', title: '05. No Guarantee of Results or Commercial Success' },
    { id: 'section-06', title: '06. Service Scope & Contractual Commitments' },
    { id: 'section-07', title: '07. Official Contact Details' },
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

        .flt-legal-principle-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px;
          border-radius: 6px;
          background: #FFF9EC;
          border: 1px solid #FFC107;
          color: #8C4700;
          font-size: 0.92rem;
          font-weight: 800;
          margin-bottom: 12px;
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
            <span>Legal Notice &amp; Scope of Information</span>
          </div>

          <h1 className="flt-legal-title">
            Website <span className="flt-legal-title-gradient">Disclaimer</span>
          </h1>

          <p className="flt-legal-intro">
            This Disclaimer clarifies the scope, purpose, and reasonable limitations of information,
            technological capabilities, and advisory materials published on the Faithandlifetech
            corporate website.
          </p>

          <div className="flt-legal-meta-bar">
            <span className="flt-legal-meta-item">
              <strong>Document Class:</strong> Public Corporate Disclaimer
            </span>
            <span className="flt-legal-meta-item">
              <strong>Status:</strong> Active Draft for Compliance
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
            <h2 className="flt-legal-heading">01. General Information Purpose</h2>
            <div className="flt-legal-principle-badge">
              Principle: Website information is provided for general informational purposes.
            </div>
            <p className="flt-legal-text">
              All materials, case studies, technology descriptions, blog articles, and educational
              insights published across the Faithandlifetech website are made available solely for
              general informational and orientation purposes. They are intended to demonstrate our
              competencies and foster thoughtful discussions about technology adoption.
            </p>
            <p className="flt-legal-text">
              The information presented does not constitute professional engineering certification,
              binding technical advice, financial counsel, or definitive legal direction. Visitors
              should consult directly with our representatives to assess specific service requirements
              before making business or technical decisions.
            </p>
          </section>

          {/* SECTION 02 */}
          <section id="section-02" className="flt-legal-section">
            <h2 className="flt-legal-heading">02. Technology &amp; Implementation Outcomes</h2>
            <div className="flt-legal-principle-badge">
              Principle: Technology outcomes depend on implementation and business circumstances.
            </div>
            <p className="flt-legal-text">
              The real-world performance, adoption rate, and operational return of any software system,
              cloud deployment, or workflow automation depend on numerous contextual variables. These
              include organizational team readiness, existing legacy data structures, server
              capabilities, hosting environments, and post-deployment change management.
            </p>
            <p className="flt-legal-text">
              Consequently, results may vary according to requirements, available resources, platform
              capabilities, and implementation conditions. References to enhanced efficiency or digital
              modernization reflect typical capability potential rather than guaranteed universal
              benchmarks.
            </p>
          </section>

          {/* SECTION 03 */}
          <section id="section-03" className="flt-legal-section">
            <h2 className="flt-legal-heading">03. Third-Party Tools &amp; Services</h2>
            <div className="flt-legal-principle-badge">
              Principle: Third-party tools and services are subject to their respective providers&apos;
              terms.
            </div>
            <p className="flt-legal-text">
              Faithandlifetech integrates, configures, and references reputable third-party software,
              cloud platforms, APIs, AI foundational models, and developer libraries (such as Microsoft
              365, Google Workspace, cloud hosting providers, and open-source packages).
            </p>
            <p className="flt-legal-text">
              External platforms remain subject to their respective providers&apos; licensing terms,
              service level agreements (SLAs), uptime guarantees, usage limitations, and pricing
              structures. Faithandlifetech cannot guarantee the perpetual availability, API stability,
              or uninterrupted operation of third-party platforms beyond our reasonable operational
              control.
            </p>
          </section>

          {/* SECTION 04 */}
          <section id="section-04" className="flt-legal-section">
            <h2 className="flt-legal-heading">
              04. AI-Generated Outputs &amp; Machine Intelligence
            </h2>
            <div className="flt-legal-principle-badge">
              Principle: AI-generated outputs should be reviewed before business use.
            </div>
            <p className="flt-legal-text">
              Where Faithandlifetech assists clients with Artificial Intelligence workflows, natural
              language models, automated summarization, or computer vision assistants, clients
              acknowledge that machine learning systems operate on probabilistic algorithms.
            </p>
            <p className="flt-legal-text">
              AI-generated content, automated suggestions, algorithmic code drafts, or synthetic
              recommendations may contain inaccuracies or hallucinations. They must undergo human
              verification, contextual assessment, and professional domain review before being relied
              upon for critical operational, legal, financial, or safety-critical decisions.
            </p>
          </section>

          {/* SECTION 05 */}
          <section id="section-05" className="flt-legal-section">
            <h2 className="flt-legal-heading">
              05. No Guarantee of Results or Commercial Success
            </h2>
            <div className="flt-legal-principle-badge">
              Principle: No particular financial, commercial or operational result is guaranteed.
            </div>
            <p className="flt-legal-text">
              While Faithandlifetech applies proven technical architectures, creative craftsmanship, and
              diligent execution, business growth is governed by macroeconomic trends, competitive
              dynamics, client operational execution, and consumer preferences.
            </p>
            <p className="flt-legal-text">
              We do not guarantee specific revenue gains, search engine rank placements, customer
              acquisition volumes, or commercial outcomes. Strategic illustrations or case studies
              represent past outcomes in specific contexts and do not assure identical results for every
              organization.
            </p>
          </section>

          {/* SECTION 06 */}
          <section id="section-06" className="flt-legal-section">
            <h2 className="flt-legal-heading">06. Service Scope &amp; Contractual Commitments</h2>
            <div className="flt-legal-principle-badge">
              Principle: Service scope and commitments are governed by the applicable proposal or
              agreement.
            </div>
            <p className="flt-legal-text">
              Descriptions of services published on this website are designed to inform and educate.
              They do not constitute a formal contractual proposal, warranty, or commitment.
            </p>
            <p className="flt-legal-text">
              Actual project deliverables, delivery milestones, acceptance procedures, technical
              specifications, and commercial commitments are defined exclusively within the applicable
              written Master Services Agreement, Statement of Work (SOW), or formal proposal executed
              between Faithandlifetech and the client.
            </p>
          </section>

          {/* SECTION 07 */}
          <section id="section-07" className="flt-legal-section">
            <h2 className="flt-legal-heading">07. Official Contact Details</h2>
            <p className="flt-legal-text">
              If you require clarification on any statements made within this Disclaimer or wish to
              discuss specific technical parameters for your organisation, please reach out directly:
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
        </main>
      </div>
    </div>
  )
}

export default Disclaimer
