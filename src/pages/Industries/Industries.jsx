import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Rocket,
  Building2,
  UserCheck,
  GraduationCap,
  Building,
  ArrowRight,
  Sparkles,
} from 'lucide-react'
import { INDUSTRIES_DATA } from '../../data/industriesData'
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground'
import DigitalBlueprintGrid from '../../components/effects/DigitalBlueprintGrid'
import TiltCard from '../../components/effects/TiltCard'
import ScrollReveal from '../../components/effects/ScrollReveal'
import CinematicDivider from '../../components/effects/CinematicDivider'
import CardDetailModal from '../../components/effects/CardDetailModal'
import '../../styles/industries.css'

function Industries() {
  const [modalCard, setModalCard] = useState(null)

  const industryIcons = {
    startups: Rocket,
    'small-medium-businesses': Building2,
    'professionals-consultants': UserCheck,
    'educational-institutions': GraduationCap,
    'organisations-enterprises': Building,
  }

  return (
    <div className="flt-industries-page">
      {/* =====================================================================
          SECTION 01 – INDUSTRIES HERO (Digital Universe Experience)
          ===================================================================== */}
      <section className="flt-industries-hero" aria-label="Industries Hero" style={{ position: 'relative', overflow: 'hidden' }}>
        <DigitalUniverseBackground variant="hero" nodeCount={36} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="flt-industries-hero-grid">
            <ScrollReveal animation="fade-up" className="flt-industries-hero-content">
              <div className="flt-industries-badge">
                <span className="flt-industries-badge-dot"></span>
                <span>Tailored Industry Solutions</span>
              </div>

              <h1 className="flt-industries-hero-headline">
                Every Business Has a Journey.{' '}
                <span className="flt-text-orange">Every Journey</span>{' '}
                <span className="flt-text-gradient">Deserves the Right Support.</span>
              </h1>

              <p className="flt-industries-hero-lead">
                A startup building its first digital presence, a growing business improving
                operations, a professional building credibility or an institution embracing
                digital learning — each has different needs.
              </p>

              <p className="flt-industries-hero-body">
                At Faithandlifetech, we bring together technology, creativity and knowledge
                to support different stages of business and organisational growth.
              </p>

              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '8px' }}>
                <a href="#industries-grid" className="flt-industries-btn-primary">
                  <span>Explore Industries We Serve</span>
                  <ArrowRight size={18} />
                </a>
                <Link to="/request-consultation" className="flt-industries-btn-secondary">
                  <span>Discuss Your Requirements</span>
                </Link>
              </div>
            </ScrollReveal>

            {/* Connected Visual: 5 Industry Spheres */}
            <ScrollReveal animation="scale-up" delay={150} className="flt-industries-hero-visual-wrapper">
              <div className="flt-industries-hero-visual-box">
                <div className="flt-industries-hero-glow"></div>

                <div style={{ position: 'relative', width: '100%', height: '100%' }} role="region" aria-label="Industries Alignment Ecosystem Orbit">
                  {/* Static Ambient Orbit Rings */}
                  <svg
                    viewBox="0 0 440 440"
                    fill="none"
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'visible', pointerEvents: 'none', zIndex: 1 }}
                    aria-hidden="true"
                  >
                    <circle
                      cx="220"
                      cy="220"
                      r="146"
                      stroke="#FFC107"
                      strokeWidth="1.5"
                      strokeDasharray="4 6"
                      opacity="0.4"
                    />
                    <circle
                      cx="220"
                      cy="220"
                      r="98"
                      stroke="#FF6B00"
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                      opacity="0.3"
                    />
                  </svg>

                  {/* Rotating Orbital Track: Circuit Lines + 5 Orbit Nodes */}
                  <div className="flt-orbit-track">
                    <svg
                      viewBox="0 0 440 440"
                      fill="none"
                      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'visible', pointerEvents: 'none' }}
                      aria-hidden="true"
                    >
                      {/* Radial Connectors to 5 Nodes */}
                      <line x1="220" y1="220" x2="220" y2="74" stroke="#FF8C00" strokeWidth="2" strokeOpacity="0.4" />
                      <line x1="220" y1="220" x2="358.85" y2="174.88" stroke="#FF8C00" strokeWidth="2" strokeOpacity="0.4" />
                      <line x1="220" y1="220" x2="305.82" y2="338.12" stroke="#FFC107" strokeWidth="2" strokeOpacity="0.4" />
                      <line x1="220" y1="220" x2="134.18" y2="338.12" stroke="#FFC107" strokeWidth="2" strokeOpacity="0.4" />
                      <line x1="220" y1="220" x2="81.15" y2="174.88" stroke="#FF8C00" strokeWidth="2" strokeOpacity="0.4" />

                      {/* Regular Pentagon Perimeter */}
                      <line x1="220" y1="74" x2="358.85" y2="174.88" stroke="#FF6B00" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                      <line x1="358.85" y1="174.88" x2="305.82" y2="338.12" stroke="#FFC107" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                      <line x1="305.82" y1="338.12" x2="134.18" y2="338.12" stroke="#FF6B00" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                      <line x1="134.18" y1="338.12" x2="81.15" y2="174.88" stroke="#FFC107" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                      <line x1="81.15" y1="174.88" x2="220" y2="74" stroke="#FF6B00" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                    </svg>

                    {/* 5 Outer Industry Nodes */}
                    <div className="flt-orbit-node-holder flt-orbit-node-holder--5-1">
                      <div className="flt-ind-canvas-node" tabIndex={0} role="button" aria-label="Startups" title="Startups">
                        <Rocket size={16} color="#FF6B00" />
                        <span>Startups</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--5-2">
                      <div className="flt-ind-canvas-node" tabIndex={0} role="button" aria-label="SMEs" title="SMEs">
                        <Building2 size={16} color="#FF6B00" />
                        <span>SMEs</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--5-3">
                      <div className="flt-ind-canvas-node" tabIndex={0} role="button" aria-label="Professionals" title="Professionals">
                        <UserCheck size={16} color="#FF6B00" />
                        <span>Professionals</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--5-4">
                      <div className="flt-ind-canvas-node" tabIndex={0} role="button" aria-label="Institutions" title="Institutions">
                        <GraduationCap size={16} color="#FF6B00" />
                        <span>Institutions</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--5-5">
                      <div className="flt-ind-canvas-node" tabIndex={0} role="button" aria-label="Enterprises" title="Enterprises">
                        <Building size={16} color="#FF6B00" />
                        <span>Enterprises</span>
                      </div>
                    </div>
                  </div>

                  {/* Central Node (Fixed stationary) */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '120px',
                      height: '120px',
                      borderRadius: '50%',
                      background: 'var(--gradient-brand)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      boxShadow: '0 0 32px rgba(255, 107, 0, 0.45)',
                      zIndex: 5,
                      textAlign: 'center',
                      userSelect: 'none',
                    }}
                    aria-label="Alignment Central Core"
                  >
                    <Sparkles size={26} />
                    <span style={{ fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.08em', marginTop: '4px' }}>
                      ALIGNMENT
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="beam" tag="INDUSTRY ECOSYSTEM MATRIX" />

      {/* =====================================================================
          SECTION 02 – INDUSTRIES WE SERVE
          ===================================================================== */}
      <section id="industries-grid" className="flt-industries-section" aria-label="Industries We Serve" style={{ position: 'relative' }}>
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // SECTORS.05" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up">
            <div className="flt-industries-header">
              <div className="flt-industries-badge">
                <span className="flt-industries-badge-dot"></span>
                <span>Our Focus Areas</span>
              </div>
              <h2 className="flt-industries-title">
                Industries <span className="flt-text-gradient">We Serve.</span>
              </h2>
              <p className="flt-industries-intro-text">
                Whether embarking on an initial launch, expanding a growing enterprise, or transforming
                an established organisation, our solutions adapt to your unique scale.
              </p>
            </div>
          </ScrollReveal>

          <div className="flt-main-industries-wrap">
            {INDUSTRIES_DATA.map((ind, indIdx) => {
              const IconComponent = industryIcons[ind.id] || Building2
              return (
                <div key={ind.id} className="flt-industry-card-item">
                  <TiltCard delay={indIdx * 50}>
                    <div
                      className="flt-industry-card"
                      style={{ height: '100%', cursor: 'pointer' }}
                      onClick={() => setModalCard({ ...ind, icon: IconComponent })}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setModalCard({ ...ind, icon: IconComponent })
                        }
                      }}
                    >
                      <div className="flt-industry-card-top">
                        <div className="flt-industry-card-icon">
                          <IconComponent size={26} />
                        </div>
                        <span className="flt-industry-card-num">{ind.number}</span>
                      </div>

                      <h3 className="flt-industry-card-title">{ind.title}</h3>
                      <div className="flt-industry-card-headline">{ind.headline}</div>

                      <p className="flt-industry-card-desc">
                        {ind.description.split('\n\n')[0]}
                      </p>

                      <div className="flt-industry-card-solutions-preview">
                        <span className="flt-solutions-preview-title">Relevant Solutions:</span>
                        <div className="flt-solutions-tags">
                          {ind.solutions.slice(0, 4).map((sol, sIdx) => (
                            <span key={sIdx} className="flt-solution-tag">
                              {sol.replace('.', '')}
                            </span>
                          ))}
                          {ind.solutions.length > 4 && (
                            <span className="flt-solution-tag" style={{ color: 'var(--color-primary-orange)', fontWeight: 700 }}>
                              +{ind.solutions.length - 4} more
                            </span>
                          )}
                        </div>
                      </div>

                      <Link
                        to={ind.route}
                        className="flt-industry-card-cta"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>{ind.cta}</span>
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </TiltCard>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="gradient" tag="TRANSFORMATION FOR EVERY SECTOR" />

      {/* =====================================================================
          SECTION 03 – CLOSING CTA
          ===================================================================== */}
      <section className="flt-industries-closing-section" aria-label="Closing Call to Action" style={{ position: 'relative', overflow: 'hidden' }}>
        <DigitalUniverseBackground variant="hero" nodeCount={28} />
        <div className="flt-industries-closing-mesh"></div>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="scale-up" className="flt-industries-closing-box">
            <div className="flt-industries-badge flt-industries-badge--dark">
              <span className="flt-industries-badge-dot"></span>
              <span>Universal Progress</span>
            </div>

            <h2 className="flt-industries-closing-title">
              Your Industry May Be Different.{' '}
              <span className="flt-text-gradient">Your Need for Progress Is Universal.</span>
            </h2>

            <p className="flt-industries-closing-desc">
              Let's understand your business and identify the opportunities where technology
              and innovation can make a difference.
            </p>

            <div style={{ marginTop: '12px' }}>
              <Link to="/request-consultation" className="flt-industries-btn-primary">
                <span>Let's Talk About Your Business</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Interactive Detail Modal Popup */}
      <CardDetailModal
        isOpen={Boolean(modalCard)}
        onClose={() => setModalCard(null)}
        data={modalCard}
      />
    </div>
  )
}

export default Industries
