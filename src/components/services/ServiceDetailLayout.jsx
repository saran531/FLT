import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  Layers,
} from 'lucide-react'
import { SERVICES_DATA } from '../../data/servicesData'
import '../../styles/services.css'

function ServiceDetailLayout({ service, visualContent, offeringIcon: OfferingIcon }) {
  const relatedServices = SERVICES_DATA.filter((s) =>
    service.relatedIds.includes(s.id)
  )

  return (
    <div className="flt-services-page">
      {/* =====================================================================
          1. DEDICATED SERVICE HERO
          ===================================================================== */}
      <section className="flt-detail-hero" aria-label={`${service.title} Hero`}>
        <div className="container">
          {/* Breadcrumbs */}
          <nav className="flt-detail-breadcrumbs" aria-label="Breadcrumbs">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/services">Services</Link>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--color-primary-text)' }}>{service.title}</span>
          </nav>

          <div className="flt-detail-hero-grid">
            <div className="flt-detail-hero-content">
              <div className="flt-services-badge">
                <span className="flt-services-badge-dot"></span>
                <span>{service.number}</span>
              </div>

              <h1 className="flt-detail-hero-title">
                {service.title}
              </h1>

              <div className="flt-detail-hero-headline">
                {service.headline}
              </div>

              {service.description.split('\n\n').map((paragraph, index) => (
                <p key={index} className="flt-detail-hero-desc">
                  {paragraph}
                </p>
              ))}

              <div className="flt-detail-hero-actions">
                <Link to="/request-consultation" className="flt-services-btn-primary">
                  <span>{service.cta}</span>
                  <ArrowRight size={18} />
                </Link>
                <Link to="/services" className="flt-services-btn-secondary">
                  <ArrowLeft size={16} />
                  <span>Back to All Services</span>
                </Link>
              </div>
            </div>

            {/* Custom Visual Mockup Box */}
            <div className="flt-detail-visual-box">
              {visualContent}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. SERVICE OFFERINGS SECTION
          ===================================================================== */}
      <section className="flt-services-section" aria-label="Service Offerings">
        <div className="container">
          <div className="flt-services-header">
            <div className="flt-services-badge">
              <span className="flt-services-badge-dot"></span>
              <span>Comprehensive Capabilities</span>
            </div>
            <h2 className="flt-services-title">
              Our Service <span className="flt-text-gradient">Offerings.</span>
            </h2>
            <p className="flt-services-intro-text">
              Practical, integrated solutions designed to meet your specific operational
              and strategic objectives.
            </p>
          </div>

          <div className="flt-offerings-grid">
            {service.offerings.map((offering, idx) => (
              <div key={idx} className="flt-offering-card">
                <div className="flt-offering-icon">
                  {OfferingIcon ? <OfferingIcon size={20} /> : <CheckCircle2 size={20} />}
                </div>
                <div className="flt-offering-text">{offering}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. BUSINESS OUTCOMES SECTION
          ===================================================================== */}
      <section className="flt-services-section flt-services-section--subtle" aria-label="Business Outcomes">
        <div className="container">
          <div className="flt-outcomes-banner">
            <div className="flt-outcomes-content">
              <div className="flt-services-badge">
                <span className="flt-services-badge-dot"></span>
                <span>Value &amp; Impact</span>
              </div>
              <h2 className="flt-outcomes-heading">
                Business Outcomes That Matter.
              </h2>
              <p className="flt-services-intro-text">
                Technology is only as valuable as the real-world results it delivers.
                Here is what you can expect when partnering with Faithandlifetech.
              </p>
            </div>

            <div className="flt-outcomes-highlight-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', color: 'var(--color-primary-orange)' }}>
                <Sparkles size={20} />
                <span style={{ fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Target Impact
                </span>
              </div>
              <p>{service.businessOutcomes}</p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. RELATED SERVICES SECTION
          ===================================================================== */}
      <section className="flt-services-section" aria-label="Related Services">
        <div className="container">
          <div className="flt-services-header">
            <div className="flt-services-badge">
              <span className="flt-services-badge-dot"></span>
              <span>Connected Ecosystem</span>
            </div>
            <h2 className="flt-services-title">
              Explore Related <span className="flt-text-gradient">Services.</span>
            </h2>
            <p className="flt-services-intro-text">
              Different solutions designed to connect seamlessly and support your overarching business goals.
            </p>
          </div>

          <div className="flt-related-grid">
            {relatedServices.map((related) => (
              <div key={related.id} className="flt-related-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="flt-core-service-num">{related.number}</span>
                  <Layers size={18} color="#FF6B00" />
                </div>
                <h3 className="flt-related-title">{related.title}</h3>
                <div className="flt-related-headline">{related.headline}</div>
                <p className="flt-core-service-desc" style={{ fontSize: '0.88rem' }}>
                  {related.description.split('\n\n')[0]}
                </p>
                <Link to={related.route} className="flt-related-link">
                  <span>Explore Service</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. FINAL SERVICE-SPECIFIC CTA
          ===================================================================== */}
      <section className="flt-services-enquiry-section" aria-label="Service Consultation CTA">
        <div className="flt-services-enquiry-mesh"></div>
        <div className="container">
          <div className="flt-services-enquiry-box">
            <div className="flt-services-badge flt-services-badge--dark">
              <span className="flt-services-badge-dot"></span>
              <span>Let's Discuss Your Goals</span>
            </div>

            <h2 className="flt-services-enquiry-title">
              Ready to Move Your Business Forward?
            </h2>

            <p className="flt-services-enquiry-desc">
              Let's explore how our {service.title.toLowerCase()} can strengthen your operations
              and support your growth.
            </p>

            <div style={{ marginTop: '12px' }}>
              <Link to="/request-consultation" className="flt-services-btn-primary">
                <span>{service.cta}</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServiceDetailLayout

