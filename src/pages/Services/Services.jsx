import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Code2,
  Bot,
  TrendingUp,
  Palette,
  Cpu,
  ShieldCheck,
  ArrowRight,
  Compass,
  Target,
  Rocket,
  Sparkles,
  Building2,
} from 'lucide-react'
import { SERVICES_DATA } from '../../data/servicesData'
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground'
import DigitalBlueprintGrid from '../../components/effects/DigitalBlueprintGrid'
import TiltCard from '../../components/effects/TiltCard'
import ScrollReveal from '../../components/effects/ScrollReveal'
import CinematicDivider from '../../components/effects/CinematicDivider'
import CardDetailModal from '../../components/effects/CardDetailModal'
import '../../styles/services.css'

function Services() {
  const [modalCard, setModalCard] = useState(null)

  const serviceIcons = {
    'website-application-development': Code2,
    'ai-business-solutions': Bot,
    'digital-marketing-seo': TrendingUp,
    'branding-creative-design': Palette,
    'business-automation': Cpu,
    'cloud-email-security': ShieldCheck,
  }

  return (
    <div className="flt-services-page">
      {/* =====================================================================
          SECTION 01 – SERVICES HERO (Digital Universe Experience)
          ===================================================================== */}
      <section className="flt-services-hero" aria-label="Services Hero" style={{ position: 'relative', overflow: 'hidden' }}>
        <DigitalUniverseBackground variant="hero" nodeCount={36} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="flt-services-hero-grid">
            <ScrollReveal animation="fade-up" className="flt-services-hero-content">
              <div className="flt-services-badge">
                <span className="flt-services-badge-dot"></span>
                <span>Our Service Portfolio</span>
              </div>

              <h1 className="flt-services-hero-headline">
                Integrated Solutions for a{' '}
                <span className="flt-text-orange">Smarter,</span>{' '}
                <span className="flt-text-yellow">Stronger</span> and{' '}
                <span className="flt-text-gradient">More Connected Business.</span>
              </h1>

              <p className="flt-services-hero-lead">
                Your business deserves solutions that work together.
              </p>

              <p className="flt-services-hero-body">
                From establishing your digital presence to adopting AI, improving visibility,
                strengthening your brand and automating operations, Faithandlifetech brings
                together the expertise and technology to support your journey.
              </p>

              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '8px' }}>
                <Link to="/request-consultation" className="flt-services-btn-primary">
                  <span>Discuss Your Project</span>
                  <ArrowRight size={18} />
                </Link>
                <a href="#core-services" className="flt-services-btn-secondary">
                  <span>Explore 6 Core Services</span>
                </a>
              </div>
            </ScrollReveal>

            {/* Technology Visual: Interconnected Services Node */}
            <ScrollReveal animation="scale-up" delay={150} className="flt-services-hero-visual-wrapper">
              <div className="flt-services-hero-visual-box">
                <div className="flt-services-hero-glow"></div>

                <div style={{ position: 'relative', width: '100%', height: '100%' }} role="region" aria-label="Services Ecosystem Orbit">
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

                  {/* Rotating Orbital Track: Circuit Lines + 6 Orbit Nodes */}
                  <div className="flt-orbit-track">
                    <svg
                      viewBox="0 0 440 440"
                      fill="none"
                      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'visible', pointerEvents: 'none' }}
                      aria-hidden="true"
                    >
                      {/* Interconnect rays */}
                      <line x1="220" y1="220" x2="220" y2="74" stroke="#FF8C00" strokeWidth="2" strokeOpacity="0.4" />
                      <line x1="220" y1="220" x2="346.44" y2="147" stroke="#FF8C00" strokeWidth="2" strokeOpacity="0.4" />
                      <line x1="220" y1="220" x2="346.44" y2="293" stroke="#FFC107" strokeWidth="2" strokeOpacity="0.4" />
                      <line x1="220" y1="220" x2="220" y2="366" stroke="#FF6B00" strokeWidth="2" strokeOpacity="0.4" />
                      <line x1="220" y1="220" x2="93.56" y2="293" stroke="#FFC107" strokeWidth="2" strokeOpacity="0.4" />
                      <line x1="220" y1="220" x2="93.56" y2="147" stroke="#FF8C00" strokeWidth="2" strokeOpacity="0.4" />

                      {/* Regular Hexagon Perimeter */}
                      <line x1="220" y1="74" x2="346.44" y2="147" stroke="#FF6B00" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                      <line x1="346.44" y1="147" x2="346.44" y2="293" stroke="#FFC107" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                      <line x1="346.44" y1="293" x2="220" y2="366" stroke="#FF6B00" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                      <line x1="220" y1="366" x2="93.56" y2="293" stroke="#FFC107" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                      <line x1="93.56" y1="293" x2="93.56" y2="147" stroke="#FF6B00" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                      <line x1="93.56" y1="147" x2="220" y2="74" stroke="#FFC107" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                    </svg>

                    {/* 6 Outer Service Nodes */}
                    <div className="flt-orbit-node-holder flt-orbit-node-holder--6-1">
                      <div className="flt-services-canvas-node" tabIndex={0} role="button" aria-label="Web & Apps" title="Web & Apps">
                        <Code2 size={16} color="#FF6B00" />
                        <span>Web &amp; Apps</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--6-2">
                      <div className="flt-services-canvas-node" tabIndex={0} role="button" aria-label="AI Solutions" title="AI Solutions">
                        <Bot size={16} color="#FF6B00" />
                        <span>AI Solutions</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--6-3">
                      <div className="flt-services-canvas-node" tabIndex={0} role="button" aria-label="Digital Marketing" title="Digital Marketing">
                        <TrendingUp size={16} color="#FF6B00" />
                        <span>Digital Marketing</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--6-4">
                      <div className="flt-services-canvas-node" tabIndex={0} role="button" aria-label="Automation" title="Automation">
                        <Cpu size={16} color="#FF6B00" />
                        <span>Automation</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--6-5">
                      <div className="flt-services-canvas-node" tabIndex={0} role="button" aria-label="Branding" title="Branding">
                        <Palette size={16} color="#FF6B00" />
                        <span>Branding</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--6-6">
                      <div className="flt-services-canvas-node" tabIndex={0} role="button" aria-label="Cloud & Security" title="Cloud & Security">
                        <ShieldCheck size={16} color="#FF6B00" />
                        <span>Cloud &amp; Security</span>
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
                    aria-label="Integrated Services Hub"
                  >
                    <Sparkles size={26} />
                    <span style={{ fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.08em', marginTop: '4px' }}>
                      INTEGRATED
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="beam" tag="CORE CAPABILITY MATRIX" />

      {/* =====================================================================
          SECTION 02 – OUR SIX CORE SERVICES
          ===================================================================== */}
      <section id="core-services" className="flt-services-section" aria-label="Our Six Core Services" style={{ position: 'relative' }}>
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // CAPABILITY.06" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up">
            <div className="flt-services-header">
              <div className="flt-services-badge">
                <span className="flt-services-badge-dot"></span>
                <span>Core Expertise</span>
              </div>
              <h2 className="flt-services-title">
                Our Six Core <span className="flt-text-gradient">Services.</span>
              </h2>
              <p className="flt-services-intro-text">
                Discover dedicated capabilities crafted to elevate your brand, streamline operations,
                and drive sustainable digital transformation.
              </p>
            </div>
          </ScrollReveal>

          <div className="flt-core-services-grid">
            {SERVICES_DATA.map((service, sIndex) => {
              const IconComponent = serviceIcons[service.id] || Code2
              return (
                <TiltCard key={service.id} delay={sIndex * 40}>
                  <div
                    className="flt-core-service-card"
                    style={{ height: '100%', cursor: 'pointer' }}
                    onClick={() => setModalCard({ ...service, icon: IconComponent })}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setModalCard({ ...service, icon: IconComponent })
                      }
                    }}
                  >
                    <div className="flt-core-service-top">
                      <div className="flt-core-service-icon">
                        <IconComponent size={26} />
                      </div>
                      <span className="flt-core-service-num">{service.number}</span>
                    </div>

                    <h3 className="flt-core-service-title">{service.title}</h3>
                    <div className="flt-core-service-headline">{service.headline}</div>

                    <p className="flt-core-service-desc">
                      {service.description.split('\n\n')[0]}
                    </p>

                    <div className="flt-core-service-outcomes-snippet">
                      <span className="flt-outcomes-label">Key Outcome:</span>
                      <span className="flt-outcomes-text">{service.businessOutcomes}</span>
                    </div>

                    <Link
                      to={service.route}
                      className="flt-core-service-cta"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>{service.cta}</span>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </TiltCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="gradient" tag="CONNECTED BUSINESS ARCHITECTURE" />

      {/* =====================================================================
          SECTION 03 – INTEGRATED BUSINESS SOLUTIONS
          ===================================================================== */}
      <section className="flt-services-section flt-services-section--subtle" aria-label="Integrated Business Solutions" style={{ position: 'relative' }}>
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // SOLUTIONS.03" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="flt-integrated-grid">
            <ScrollReveal animation="fade-up" className="flt-integrated-content">
              <div className="flt-services-badge">
                <span className="flt-services-badge-dot"></span>
                <span>Connected Vision</span>
              </div>

              <h2 className="flt-services-title">
                Different Services.{' '}
                <span className="flt-text-gradient">One Connected Business Vision.</span>
              </h2>

              <p className="flt-integrated-lead">
                Your business may need more than one solution to achieve its goals.
              </p>

              <p className="flt-integrated-p">
                A new startup may need a website, brand identity and professional email.
                A growing business may need SEO, AI integration and automation.
                An established organisation may need digital platforms, process improvements
                and training.
              </p>

              <p className="flt-integrated-p">
                We help identify how different solutions can work together to support your
                business objectives.
              </p>

              <div style={{ marginTop: '10px' }}>
                <Link to="/request-consultation" className="flt-services-btn-primary">
                  <span>Discuss an Integrated Solution</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </ScrollReveal>

            {/* Scenario Breakdown Card */}
            <ScrollReveal animation="scale-up" delay={150}>
              <div className="flt-integrated-visual-card">
                <div className="flt-scenario-item">
                  <div className="flt-scenario-header">
                    <Rocket size={20} className="flt-scenario-icon" />
                    <span className="flt-scenario-title">New Startups &amp; Launching Businesses</span>
                  </div>
                  <p className="flt-scenario-desc">
                    Website development + Brand identity + Professional business email setup to build
                    instant market credibility.
                  </p>
                </div>

                <div className="flt-scenario-item">
                  <div className="flt-scenario-header">
                    <TrendingUp size={20} className="flt-scenario-icon" />
                    <span className="flt-scenario-title">Growing SMEs &amp; Expanding Companies</span>
                  </div>
                  <p className="flt-scenario-desc">
                    Targeted SEO &amp; digital marketing + Workflow automation + Practical AI adoption
                    to scale customer acquisition.
                  </p>
                </div>

                <div className="flt-scenario-item">
                  <div className="flt-scenario-header">
                    <Building2 size={20} className="flt-scenario-icon" />
                    <span className="flt-scenario-title">Established Organisations &amp; Enterprises</span>
                  </div>
                  <p className="flt-scenario-desc">
                    High-performance web applications + Structured process optimisation + Cloud security
                    and team upskilling.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="glow-line" tag="SERVICE DELIVERY LIFECYCLE" />

      {/* =====================================================================
          SECTION 04 – OUR SERVICE DELIVERY PROCESS
          ===================================================================== */}
      <section className="flt-services-section" aria-label="Our Service Delivery Process" style={{ position: 'relative' }}>
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // LIFECYCLE.05" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up">
            <div className="flt-services-header">
              <div className="flt-services-badge">
                <span className="flt-services-badge-dot"></span>
                <span>Execution Framework</span>
              </div>
              <h2 className="flt-services-title">
                Our Service <span className="flt-text-gradient">Delivery Process.</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="flt-process-track">
            {/* Stage 1: Discover */}
            <div className="flt-process-step">
              <div className="flt-process-indicator" title="Discover">
                <Compass size={28} />
              </div>
              <div className="flt-process-title">Discover</div>
            </div>

            {/* Stage 2: Plan */}
            <div className="flt-process-step">
              <div className="flt-process-indicator" title="Plan">
                <Target size={28} />
              </div>
              <div className="flt-process-title">Plan</div>
            </div>

            {/* Stage 3: Design */}
            <div className="flt-process-step">
              <div className="flt-process-indicator" title="Design">
                <Palette size={28} />
              </div>
              <div className="flt-process-title">Design</div>
            </div>

            {/* Stage 4: Implement */}
            <div className="flt-process-step">
              <div className="flt-process-indicator" title="Implement">
                <Rocket size={28} />
              </div>
              <div className="flt-process-title">Implement</div>
            </div>

            {/* Stage 5: Improve */}
            <div className="flt-process-step">
              <div className="flt-process-indicator" title="Improve">
                <TrendingUp size={28} />
              </div>
              <div className="flt-process-title">Improve</div>
            </div>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="beam" tag="REQUEST A CONSULTATION" />

      {/* =====================================================================
          SECTION 05 – SERVICE ENQUIRY CTA
          ===================================================================== */}
      <section className="flt-services-enquiry-section" aria-label="Service Enquiry CTA" style={{ position: 'relative', overflow: 'hidden' }}>
        <DigitalUniverseBackground variant="hero" nodeCount={28} />
        <div className="flt-services-enquiry-mesh"></div>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="scale-up" className="flt-services-enquiry-box">
            <div className="flt-services-badge flt-services-badge--dark">
              <span className="flt-services-badge-dot"></span>
              <span>Find the Right Fit</span>
            </div>

            <h2 className="flt-services-enquiry-title">
              Not Sure Which Solution Your Business Needs?
            </h2>

            <p className="flt-services-enquiry-desc">
              Tell us about your business and the challenges you are facing. We will help you
              explore suitable solutions.
            </p>

            <div style={{ marginTop: '10px' }}>
              <Link to="/request-consultation" className="flt-services-btn-primary">
                <span>Request a Consultation</span>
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

export default Services
