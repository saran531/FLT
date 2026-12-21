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
  Rocket,
  Building2,
} from 'lucide-react'
import { SERVICES_DATA } from '../../data/servicesData'
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground'
import TiltCard from '../../components/effects/TiltCard'
import ScrollReveal from '../../components/effects/ScrollReveal'
import Breadcrumb from '../../components/common/Breadcrumb'
import CardDetailModal from '../../components/effects/CardDetailModal'
import {
  ServicesHeroEcosystem,
  SrvWebDevCardIllus,
  SrvAiCardIllus,
  SrvMarketingCardIllus,
  SrvBrandingCardIllus,
  SrvAutomationCardIllus,
  SrvCloudSecurityCardIllus,
  ConnectedVisionEcosystemIllustration,
  ProcessStageIllustration,
  ConsultationEcosystemIllustration,
} from '../../components/services/ServicesIllustrations'
import '../../styles/servicesMain.css'

const SERVICE_ICONS = {
  'website-application-development': Code2,
  'ai-business-solutions': Bot,
  'digital-marketing-seo': TrendingUp,
  'branding-creative-design': Palette,
  'business-automation': Cpu,
  'cloud-email-security': ShieldCheck,
}

const SERVICE_ILLUSTRATIONS = {
  'website-application-development': SrvWebDevCardIllus,
  'ai-business-solutions': SrvAiCardIllus,
  'digital-marketing-seo': SrvMarketingCardIllus,
  'branding-creative-design': SrvBrandingCardIllus,
  'business-automation': SrvAutomationCardIllus,
  'cloud-email-security': SrvCloudSecurityCardIllus,
}

const PROCESS_STAGES = [
  { key: 'discover', label: 'Discover' },
  { key: 'plan', label: 'Plan' },
  { key: 'design', label: 'Design' },
  { key: 'implement', label: 'Implement' },
  { key: 'improve', label: 'Improve' },
]

function Services() {
  const [modalCard, setModalCard] = useState(null)

  return (
    <div className="flt-srv-page">
      <DigitalUniverseBackground variant="dark" nodeCount={38} />

      {/* =====================================================================
          SECTION 1 – SERVICES HERO
          ===================================================================== */}
      <section className="flt-srv-hero" aria-label="Services Hero" data-universe-beat="0">
        <div className="container flt-srv-inner">
          <div className="flt-srv-hero-grid">
            <ScrollReveal animation="fade-up" className="flt-srv-hero-content">
              <Breadcrumb />

              <div className="flt-srv-eyebrow">
                <span className="flt-srv-eyebrow-line" aria-hidden="true" />
                <span>SERVICES</span>
              </div>

              <h1 className="flt-srv-hero-title">
                Integrated Solutions
                <br />
                for a Smarter,
                <br />
                Stronger and More
                <br />
                <span className="flt-srv-gold-accent">Connected Business.</span>
              </h1>

              <p className="flt-srv-hero-lead">
                Your business deserves solutions that work together.
              </p>

              <p className="flt-srv-hero-desc">
                From establishing your digital presence to adopting AI, improving
                visibility, strengthening your brand and automating operations,
                Faithandlifetech brings together the expertise and technology to support
                your journey.
              </p>
            </ScrollReveal>

            <ScrollReveal animation="scale-up" delay={100} className="flt-srv-hero-visual">
              <ServicesHeroEcosystem />
            </ScrollReveal>
          </div>
        </div>

        {/* Glowing Golden Wave Transition */}
        <div className="flt-srv-wave-divider" aria-hidden="true">
          <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none">
            <path
              d="M0 30 C340 96, 640 10, 980 74 C1180 108, 1340 40, 1440 26"
              stroke="url(#srvWave1)"
              strokeWidth="2.2"
              opacity="0.72"
            />
            <path
              d="M0 54 C380 112, 700 28, 1060 88 C1240 116, 1370 64, 1440 48"
              stroke="url(#srvWave1)"
              strokeWidth="1.2"
              strokeDasharray="3 5"
              opacity="0.52"
            />
            <defs>
              <linearGradient id="srvWave1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.22" />
                <stop offset="50%" stopColor="#FFC107" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FF8C00" stopOpacity="0.25" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 – OUR SIX CORE SERVICES
          ===================================================================== */}
      <section
        id="core-services"
        className="flt-srv-core-section"
        aria-label="Our Six Core Services"
        data-universe-beat="1"
      >
        <div className="container flt-srv-inner">
          <ScrollReveal animation="fade-up">
            <div className="flt-srv-section-heading-wrap">
              <span className="flt-srv-heading-rule" aria-hidden="true" />
              <h2 className="flt-srv-section-heading">
                Our Six Core <span className="flt-srv-gold-accent">Services</span>
              </h2>
              <span className="flt-srv-heading-rule" aria-hidden="true" />
            </div>
          </ScrollReveal>

          <div className="flt-srv-cards-grid">
            {SERVICES_DATA.map((service, idx) => {
              const IconComp = SERVICE_ICONS[service.id] || Code2
              const Illustration = SERVICE_ILLUSTRATIONS[service.id] || SrvWebDevCardIllus

              return (
                <ScrollReveal key={service.id} animation="fade-up" delay={idx * 45}>
                  <TiltCard maxTilt={4} scale={1.015} className="flt-srv-card-tilt">
                    <div
                      className="flt-srv-card"
                      onClick={() => setModalCard({ ...service, icon: IconComp })}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setModalCard({ ...service, icon: IconComp })
                        }
                      }}
                    >
                      <h3 className="flt-srv-card-title">{service.title}</h3>

                      <div className="flt-srv-card-mid">
                        <div className="flt-srv-card-left">
                          <p className="flt-srv-card-tagline">{service.headline}</p>
                        </div>
                        <div className="flt-srv-card-illus">
                          <Illustration />
                        </div>
                      </div>

                      <div className="flt-srv-card-footer">
                        <Link
                          to={service.route}
                          className="flt-srv-card-cta"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>{service.cta}</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </TiltCard>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3 – DIFFERENT SERVICES. ONE CONNECTED BUSINESS VISION.
          ===================================================================== */}
      <section
        className="flt-srv-vision-section"
        aria-label="Different Services. One Connected Business Vision."
        data-universe-beat="2"
      >
        <div className="container flt-srv-inner">
          <div className="flt-srv-vision-grid">
            <ScrollReveal animation="fade-up" className="flt-srv-vision-left">
              <h2 className="flt-srv-vision-heading">
                Different Services.
                <br />
                One Connected
                <br />
                <span className="flt-srv-gold-accent">Business Vision.</span>
              </h2>

              <Link to="/request-consultation" className="flt-srv-btn-orange">
                <span>Discuss an Integrated Solution</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={70} className="flt-srv-vision-center">
              <p className="flt-srv-vision-p flt-srv-vision-p--lead">
                Your business may need more than one solution to achieve its goals.
              </p>
              <p className="flt-srv-vision-p">
                A new startup may need a website, brand identity and professional email. A
                growing business may need SEO, AI integration and automation. An
                established organisation may need digital platforms, process improvements
                and training.
              </p>
              <p className="flt-srv-vision-p">
                We help identify how different solutions can work together to support your
                business objectives.
              </p>
            </ScrollReveal>

            <ScrollReveal animation="scale-up" delay={120} className="flt-srv-vision-right">
              <ConnectedVisionEcosystemIllustration />
            </ScrollReveal>
          </div>

          {/* Preserved Integrated Scenarios Breakdown */}
          <div className="flt-srv-scenarios-strip">
            <div className="flt-srv-scenario-pill">
              <Rocket size={17} className="flt-srv-scenario-icon" aria-hidden="true" />
              <div>
                <strong>New Startups &amp; Launching Businesses:</strong> Website
                development + Brand identity + Professional business email setup to build
                instant market credibility.
              </div>
            </div>
            <div className="flt-srv-scenario-pill">
              <TrendingUp size={17} className="flt-srv-scenario-icon" aria-hidden="true" />
              <div>
                <strong>Growing SMEs &amp; Expanding Companies:</strong> Targeted SEO &amp;
                digital marketing + Workflow automation + Practical AI adoption to scale
                customer acquisition.
              </div>
            </div>
            <div className="flt-srv-scenario-pill">
              <Building2 size={17} className="flt-srv-scenario-icon" aria-hidden="true" />
              <div>
                <strong>Established Organisations &amp; Enterprises:</strong>{' '}
                High-performance web applications + Structured process optimisation + Cloud
                security and team upskilling.
              </div>
            </div>
          </div>
        </div>

        {/* Glowing Golden Wave Transition */}
        <div className="flt-srv-wave-divider" aria-hidden="true">
          <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none">
            <path
              d="M0 44 C320 96, 680 12, 1020 76 C1220 110, 1350 48, 1440 30"
              stroke="url(#srvWave2)"
              strokeWidth="2"
              opacity="0.65"
            />
            <defs>
              <linearGradient id="srvWave2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#FFC107" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#FF8C00" stopOpacity="0.2" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4 – OUR APPROACH / IMPLEMENTATION PROCESS
          ===================================================================== */}
      <section
        className="flt-srv-process-section"
        aria-label="Our Service Delivery Process"
        data-universe-beat="3"
      >
        <div className="container flt-srv-inner">
          <ScrollReveal animation="fade-up">
            <h2 className="flt-srv-process-heading">
              <span>Discover</span>
              <span className="flt-srv-heading-arrow" aria-hidden="true">→</span>
              <span>Plan</span>
              <span className="flt-srv-heading-arrow" aria-hidden="true">→</span>
              <span>Design</span>
              <span className="flt-srv-heading-arrow" aria-hidden="true">→</span>
              <span>Implement</span>
              <span className="flt-srv-heading-arrow" aria-hidden="true">→</span>
              <span>Improve.</span>
            </h2>
          </ScrollReveal>

          <div className="flt-srv-process-row">
            {PROCESS_STAGES.map((stage, idx) => {
              const isLast = idx === PROCESS_STAGES.length - 1
              return (
                <div key={stage.key} className="flt-srv-proc-item">
                  <ScrollReveal animation="fade-up" delay={idx * 55} className="flt-srv-proc-stage">
                    <div className="flt-srv-proc-art">
                      <ProcessStageIllustration stage={stage.key} />
                    </div>
                    <div className="flt-srv-proc-label">{stage.label}</div>
                  </ScrollReveal>
                  {!isLast && (
                    <div className="flt-srv-proc-connector" aria-hidden="true">
                      <span className="flt-srv-proc-line" />
                      <ArrowRight size={16} />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5 – FINAL CONSULTATION CTA
          ===================================================================== */}
      <section
        className="flt-srv-cta-section"
        aria-label="Not Sure Which Solution Your Business Needs"
        data-universe-beat="4"
      >
        <div className="container flt-srv-inner">
          <div className="flt-srv-cta-grid">
            <ScrollReveal animation="fade-up" className="flt-srv-cta-left">
              <h2 className="flt-srv-cta-title">
                Not Sure Which Solution
                <br />
                <span className="flt-srv-gold-accent">Your Business Needs?</span>
              </h2>

              <p className="flt-srv-cta-desc">
                Tell us about your business and the challenges you are facing. We will
                help you explore suitable solutions.
              </p>

              <div>
                <Link to="/request-consultation" className="flt-srv-btn-gold">
                  <span>Request a Consultation</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="scale-up" delay={100} className="flt-srv-cta-right">
              <ConsultationEcosystemIllustration />
            </ScrollReveal>
          </div>
        </div>

        {/* Golden Dotted Wave Pattern Along Bottom */}
        <div className="flt-srv-bottom-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none">
            <path
              d="M0 72 C260 20, 520 98, 800 54 C1080 10, 1280 90, 1440 42"
              stroke="url(#srvBotWave)"
              strokeWidth="2"
              opacity="0.7"
            />
            <path
              d="M0 86 C310 38, 560 104, 880 64 C1160 26, 1320 92, 1440 64"
              stroke="url(#srvBotWave)"
              strokeWidth="1.3"
              strokeDasharray="3 5"
              opacity="0.55"
            />
            <defs>
              <linearGradient id="srvBotWave" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.25" />
                <stop offset="50%" stopColor="#FFC107" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.25" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>

      {/* Interactive Service Detail Modal Popup */}
      <CardDetailModal
        isOpen={Boolean(modalCard)}
        onClose={() => setModalCard(null)}
        data={modalCard}
      />
    </div>
  )
}

export default Services
