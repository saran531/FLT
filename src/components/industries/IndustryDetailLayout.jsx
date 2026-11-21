import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  Building2,
} from 'lucide-react'
import { INDUSTRIES_DATA } from '../../data/industriesData'
import '../../styles/industries.css'

function IndustryDetailLayout({ industry, visualContent, solutionIcon: SolutionIcon }) {
  const relatedIndustries = INDUSTRIES_DATA.filter((ind) =>
    industry.relatedIds.includes(ind.id)
  )

  return (
    <div className="flt-industries-page">
      {/* =====================================================================
          1. DEDICATED INDUSTRY HERO
          ===================================================================== */}
      <section className="flt-ind-hero" aria-label={`${industry.title} Hero`}>
        <div className="container">
          {/* Breadcrumbs */}
          <nav className="flt-ind-breadcrumbs" aria-label="Breadcrumbs">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/industries">Industries</Link>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--color-primary-text)' }}>{industry.title}</span>
          </nav>

          <div className="flt-ind-hero-grid">
            <div className="flt-ind-hero-content">
              <div className="flt-industries-badge">
                <span className="flt-industries-badge-dot"></span>
                <span>{industry.number}</span>
              </div>

              <h1 className="flt-ind-hero-title">
                {industry.title}
              </h1>

              <div className="flt-ind-hero-headline">
                {industry.headline}
              </div>

              {industry.description.split('\n\n').map((paragraph, index) => (
                <p key={index} className="flt-ind-hero-desc">
                  {paragraph}
                </p>
              ))}

              <div className="flt-ind-hero-actions">
                <Link to="/request-consultation" className="flt-industries-btn-primary">
                  <span>{industry.cta}</span>
                  <ArrowRight size={18} />
                </Link>
                <Link to="/industries" className="flt-industries-btn-secondary">
                  <ArrowLeft size={16} />
                  <span>Back to All Industries</span>
                </Link>
              </div>
            </div>

            {/* Custom Industry Visual Mockup Box */}
            <div className="flt-ind-visual-box">
              {visualContent}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. RELEVANT SOLUTIONS SECTION
          ===================================================================== */}
      <section className="flt-industries-section" aria-label="Relevant Solutions">
        <div className="container">
          <div className="flt-industries-header">
            <div className="flt-industries-badge">
              <span className="flt-industries-badge-dot"></span>
              <span>Tailored Enablement</span>
            </div>
            <h2 className="flt-industries-title">
              Relevant Solutions for{' '}
              <span className="flt-text-gradient">{industry.title}.</span>
            </h2>
            <p className="flt-industries-intro-text">
              Practical digital tools, structured frameworks, and strategic guidance
              aligned with your operational requirements.
            </p>
          </div>

          <div className="flt-ind-solutions-grid">
            {industry.solutions.map((solution, idx) => (
              <div key={idx} className="flt-ind-solution-card">
                <div className="flt-ind-solution-icon">
                  {SolutionIcon ? <SolutionIcon size={20} /> : <CheckCircle2 size={20} />}
                </div>
                <div className="flt-ind-solution-text">{solution}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. BUSINESS RELEVANCE & STRATEGIC VALUE
          ===================================================================== */}
      <section className="flt-industries-section flt-industries-section--subtle" aria-label="Strategic Value">
        <div className="container">
          <div className="flt-ind-value-banner">
            <div className="flt-ind-value-content">
              <div className="flt-industries-badge">
                <span className="flt-industries-badge-dot"></span>
                <span>Strategic Alignment</span>
              </div>
              <h2 className="flt-ind-value-heading">
                Solutions Designed Around Your Ambitions.
              </h2>
              <p className="flt-industries-intro-text">
                Every sector operates with unique objectives, compliance demands, and growth
                trajectories. We align technology to serve your real-world purpose.
              </p>
            </div>

            <div className="flt-ind-value-highlight-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', color: 'var(--color-primary-orange)' }}>
                <Sparkles size={20} />
                <span style={{ fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Core Proposition
                </span>
              </div>
              <p>{industry.description.split('\n\n')[1] || industry.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. RELATED INDUSTRIES NAVIGATION
          ===================================================================== */}
      <section className="flt-industries-section" aria-label="Related Industries">
        <div className="container">
          <div className="flt-industries-header">
            <div className="flt-industries-badge">
              <span className="flt-industries-badge-dot"></span>
              <span>Broader Sectors</span>
            </div>
            <h2 className="flt-industries-title">
              Explore Related <span className="flt-text-gradient">Industries.</span>
            </h2>
            <p className="flt-industries-intro-text">
              Discover how our cross-industry technology capabilities support organisations at every scale.
            </p>
          </div>

          <div className="flt-ind-related-grid">
            {relatedIndustries.map((related) => (
              <div key={related.id} className="flt-ind-related-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="flt-industry-card-num">{related.number}</span>
                  <Building2 size={18} color="#FF6B00" />
                </div>
                <h3 className="flt-ind-related-title">{related.title}</h3>
                <div className="flt-ind-related-headline">{related.headline}</div>
                <p className="flt-industry-card-desc" style={{ fontSize: '0.88rem' }}>
                  {related.description.split('\n\n')[0]}
                </p>
                <Link to={related.route} className="flt-ind-related-link">
                  <span>Explore Industry</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. FINAL INDUSTRY-SPECIFIC CTA
          ===================================================================== */}
      <section className="flt-industries-closing-section" aria-label="Industry Consultation CTA">
        <div className="flt-industries-closing-mesh"></div>
        <div className="container">
          <div className="flt-industries-closing-box">
            <div className="flt-industries-badge flt-industries-badge--dark">
              <span className="flt-industries-badge-dot"></span>
              <span>Let's Discuss Your Journey</span>
            </div>

            <h2 className="flt-industries-closing-title">
              Ready to Advance Your {industry.title}?
            </h2>

            <p className="flt-industries-closing-desc">
              Let's turn your challenges into opportunities and build systems that support
              sustainable progress.
            </p>

            <div style={{ marginTop: '12px' }}>
              <Link to="/request-consultation" className="flt-industries-btn-primary">
                <span>{industry.cta}</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default IndustryDetailLayout

