import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Globe,
  Bot,
  TrendingUp,
  FileDown,
  HelpCircle,
  ArrowRight,
  Sparkles,
  Send,
  CheckCircle2,
} from 'lucide-react'
import { RESOURCE_CATEGORIES } from '../../../data/resourcesData'
import DigitalUniverseBackground from '../../../components/effects/DigitalUniverseBackground'
import DigitalBlueprintGrid from '../../../components/effects/DigitalBlueprintGrid'
import TiltCard from '../../../components/effects/TiltCard'
import ScrollReveal from '../../../components/effects/ScrollReveal'
import CinematicDivider from '../../../components/effects/CinematicDivider'
import '../../../styles/resources.css'

function Resources() {
  const [subscribedEmail, setSubscribedEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (subscribedEmail.trim()) {
      setIsSubmitted(true)
    }
  }

  const categoryIcons = {
    'technology-insights': Globe,
    'ai-innovation': Bot,
    'business-growth': TrendingUp,
    'guides-downloads': FileDown,
    faqs: HelpCircle,
  }

  return (
    <div className="flt-resources-page">
      {/* =====================================================================
          SECTION 01 – RESOURCES HERO (Digital Universe Experience)
          ===================================================================== */}
      <section className="flt-resources-hero" aria-label="Resources Hero" style={{ position: 'relative', overflow: 'hidden' }}>
        <DigitalUniverseBackground variant="hero" nodeCount={36} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="flt-resources-hero-grid">
            <ScrollReveal animation="fade-up" className="flt-resources-hero-content">
              <div className="flt-res-badge">
                <span className="flt-res-badge-dot"></span>
                <span>Knowledge &amp; Learning Hub</span>
              </div>

              <h1 className="flt-resources-hero-headline">
                Knowledge <span className="flt-text-orange">Today.</span>{' '}
                Opportunities <span className="flt-text-gradient">Tomorrow.</span>
              </h1>

              <p className="flt-resources-hero-lead">
                Technology is changing the way we live, work and do business.
              </p>

              <p className="flt-resources-hero-body">
                We believe knowledge should be shared and opportunities should be accessible.
                Explore practical insights, emerging technology updates, business growth ideas
                and learning resources designed to help you stay informed and move forward.
              </p>

              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '8px' }}>
                <a href="#resource-categories" className="flt-res-btn-primary">
                  <span>Explore Resource Categories</span>
                  <ArrowRight size={18} />
                </a>
                <a href="#knowledge-subscription" className="flt-res-btn-secondary">
                  <span>Subscribe to Updates</span>
                </a>
              </div>
            </ScrollReveal>

            {/* Knowledge Hub Technology Visual */}
            <ScrollReveal animation="scale-up" delay={150} className="flt-resources-hero-visual-wrapper">
              <div className="flt-resources-hero-visual-box">
                <div className="flt-resources-hero-glow"></div>

                <div style={{ position: 'relative', width: '100%', height: '100%' }} role="region" aria-label="Knowledge Hub Resources Orbit">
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
                      {/* Radial Connectors */}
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

                    {/* Outer Resource Category Nodes */}
                    <div className="flt-orbit-node-holder flt-orbit-node-holder--5-1">
                      <div className="flt-res-canvas-node" tabIndex={0} role="button" aria-label="Tech Insights" title="Tech Insights">
                        <Globe size={16} color="#FF6B00" />
                        <span>Tech Insights</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--5-2">
                      <div className="flt-res-canvas-node" tabIndex={0} role="button" aria-label="AI & Innovation" title="AI & Innovation">
                        <Bot size={16} color="#FF6B00" />
                        <span>AI &amp; Innovation</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--5-3">
                      <div className="flt-res-canvas-node" tabIndex={0} role="button" aria-label="Business Growth" title="Business Growth">
                        <TrendingUp size={16} color="#FF6B00" />
                        <span>Business Growth</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--5-4">
                      <div className="flt-res-canvas-node" tabIndex={0} role="button" aria-label="Guides & Downloads" title="Guides & Downloads">
                        <FileDown size={16} color="#FF6B00" />
                        <span>Guides &amp; Downloads</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--5-5">
                      <div className="flt-res-canvas-node" tabIndex={0} role="button" aria-label="FAQs" title="FAQs">
                        <HelpCircle size={16} color="#FF6B00" />
                        <span>FAQs</span>
                      </div>
                    </div>
                  </div>

                  {/* Central Hub (Fixed stationary) */}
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
                    aria-label="Knowledge Central Hub"
                  >
                    <Sparkles size={26} />
                    <span style={{ fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.08em', marginTop: '4px' }}>
                      KNOWLEDGE
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="beam" tag="KNOWLEDGE EXPLORATION ARCHITECTURE" />

      {/* =====================================================================
          SECTION 02 – RESOURCE CATEGORIES
          ===================================================================== */}
      <section id="resource-categories" className="flt-res-section" aria-label="Resource Categories" style={{ position: 'relative' }}>
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // KNOWLEDGE.CAT" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up">
            <div className="flt-res-header">
              <div className="flt-res-badge">
                <span className="flt-res-badge-dot"></span>
                <span>Explore by Subject</span>
              </div>
              <h2 className="flt-res-title">
                Resource <span className="flt-text-gradient">Categories.</span>
              </h2>
              <p className="flt-res-intro-text">
                Practical analysis, tool guides, strategic playbooks and reference answers
                curated for professionals, entrepreneurs and organisations.
              </p>
            </div>
          </ScrollReveal>

          <div className="flt-res-cat-wrap">
            {RESOURCE_CATEGORIES.map((cat, rIdx) => {
              const IconComp = categoryIcons[cat.id] || Globe
              const previewItems = cat.topics || cat.resources || cat.faqCategories || []

              return (
                <div key={cat.id} className="flt-res-cat-card-item">
                  <TiltCard delay={rIdx * 50}>
                    <div className="flt-res-cat-card" style={{ height: '100%' }}>
                      <div className="flt-res-cat-top">
                        <div className="flt-res-cat-icon">
                          <IconComp size={26} />
                        </div>
                        <span className="flt-res-cat-num">{cat.number}</span>
                      </div>

                      <h3 className="flt-res-cat-title">{cat.title}</h3>
                      <div className="flt-res-cat-heading">{cat.heading}</div>

                      <p className="flt-res-cat-desc">{cat.content}</p>

                      <div className="flt-res-cat-preview">
                        <span className="flt-res-preview-label">Suggested Topics:</span>
                        <div className="flt-res-tags">
                          {previewItems.slice(0, 3).map((item, iIdx) => (
                            <span key={iIdx} className="flt-res-tag">
                              {item.replace('.', '')}
                            </span>
                          ))}
                          {previewItems.length > 3 && (
                            <span className="flt-res-tag" style={{ color: 'var(--color-primary-orange)', fontWeight: 700 }}>
                              +{previewItems.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>

                      <Link to={cat.route} className="flt-res-cat-cta">
                        <span>Explore Resources</span>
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
      <CinematicDivider type="gradient" tag="COMMUNICATION &amp; CURATED INSIGHTS" />

      {/* =====================================================================
          SECTION 03 – KNOWLEDGE SUBSCRIPTION
          ===================================================================== */}
      <section id="knowledge-subscription" className="flt-subscription-section" aria-label="Knowledge Subscription" style={{ position: 'relative', overflow: 'hidden' }}>
        <DigitalUniverseBackground variant="hero" nodeCount={28} />
        <div className="flt-subscription-mesh"></div>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="scale-up" className="flt-subscription-box">
            <div className="flt-res-badge flt-res-badge--dark">
              <span className="flt-res-badge-dot"></span>
              <span>Curated Communication</span>
            </div>

            <h2 className="flt-subscription-title">
              Stay Curious.{' '}
              <span className="flt-text-gradient">Stay Informed.</span>
            </h2>

            <p className="flt-subscription-desc">
              Get useful insights, technology updates and business knowledge delivered through
              our approved communication channels.
            </p>

            {isSubmitted ? (
              <div
                style={{
                  padding: '16px 28px',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(255, 107, 0, 0.15)',
                  border: '1px solid rgba(255, 193, 7, 0.4)',
                  color: 'var(--color-golden-yellow)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                }}
              >
                <CheckCircle2 size={20} color="var(--color-golden-yellow)" />
                <span>Thank you for your interest! Updates will be shared through official channels.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flt-subscription-form">
                <input
                  type="email"
                  required
                  placeholder="Enter your business email address..."
                  value={subscribedEmail}
                  onChange={(e) => setSubscribedEmail(e.target.value)}
                  className="flt-subscription-input"
                  aria-label="Email address for knowledge subscription"
                />
                <button type="submit" className="flt-res-btn-primary">
                  <span>Subscribe to Updates</span>
                  <Send size={16} />
                </button>
              </form>
            )}

            <p className="flt-subscription-note">
              No spam. Delivered exclusively through approved communication channels.
            </p>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}

export default Resources
