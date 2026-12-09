import { Link } from 'react-router-dom'
import {
  Home as HomeIcon,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'
import { RESOURCE_CATEGORIES } from '../../../data/resourcesData'
import DigitalUniverseBackground from '../../../components/effects/DigitalUniverseBackground'
import TiltCard from '../../../components/effects/TiltCard'
import ScrollReveal from '../../../components/effects/ScrollReveal'
import {
  AiToolsIllustration,
  GenerativeAiIllustration,
  AiStartupsIllustration,
  AiProductivityIllustration,
  AiAutomationIllustration,
  ResponsibleAiIllustration,
  AiNewsIllustration,
} from '../../../components/resources/AiIllustrations'
import aiHeroImg from '../../../assets/resources/ai-innovation-hero.webp'
import aiBottomImg from '../../../assets/resources/ai-innovation-bottom.webp'
import '../../../styles/aiInnovation.css'

const AI_TOPIC_META = [
  {
    Illustration: AiToolsIllustration,
    route: '/services/ai-business-solutions',
    rowClass: 'flt-ai-slot--wide-top-left',
  },
  {
    Illustration: GenerativeAiIllustration,
    route: '/services/ai-business-solutions',
    rowClass: 'flt-ai-slot--wide-top-right',
  },
  {
    Illustration: AiStartupsIllustration,
    route: '/industries/startups',
    rowClass: 'flt-ai-slot--mid',
  },
  {
    Illustration: AiProductivityIllustration,
    route: '/services/ai-business-solutions',
    rowClass: 'flt-ai-slot--mid',
  },
  {
    Illustration: AiAutomationIllustration,
    route: '/services/business-automation',
    rowClass: 'flt-ai-slot--mid',
  },
  {
    Illustration: ResponsibleAiIllustration,
    route: '/request-consultation',
    rowClass: 'flt-ai-slot--wide-bot-left',
  },
  {
    Illustration: AiNewsIllustration,
    route: '/resources/technology-insights',
    rowClass: 'flt-ai-slot--wide-bot-right',
  },
]

function AiInnovation() {
  const categoryData = RESOURCE_CATEGORIES.find(
    (c) => c.id === 'ai-innovation'
  )

  const relatedCategories = RESOURCE_CATEGORIES.filter(
    (c) => c.id !== 'ai-innovation'
  ).slice(0, 3)

  return (
    <div className="flt-ai-page">
      <DigitalUniverseBackground variant="dark" nodeCount={36} />

      {/* =====================================================================
          SECTION 1 – AI & INNOVATION HERO
          ===================================================================== */}
      <section className="flt-ai-hero" aria-label="AI & Innovation Hero">
        <div className="container flt-ai-inner">
          <nav className="flt-ai-breadcrumbs" aria-label="Breadcrumbs">
            <Link to="/" className="flt-ai-crumb-home" aria-label="Home">
              <HomeIcon size={15} aria-hidden="true" />
            </Link>
            <ChevronRight size={14} className="flt-ai-crumb-sep" aria-hidden="true" />
            <Link to="/resources" className="flt-ai-crumb-link">
              Resources
            </Link>
            <ChevronRight size={14} className="flt-ai-crumb-sep" aria-hidden="true" />
            <span className="flt-ai-crumb-active" aria-current="page">
              AI &amp; Innovation
            </span>
          </nav>

          <div className="flt-ai-hero-grid">
            <ScrollReveal animation="fade-up" className="flt-ai-hero-content">
              <div className="flt-ai-eyebrow">
                <span className="flt-ai-eyebrow-line" aria-hidden="true" />
                <span>AI &amp; INNOVATION</span>
              </div>

              <h1 className="flt-ai-hero-title">
                Explore the
                <br />
                Possibilities of
                <br />
                <span className="flt-ai-gold-accent">
                  Artificial
                  <br />
                  Intelligence.
                </span>
              </h1>

              <p className="flt-ai-hero-desc">{categoryData.content}</p>
            </ScrollReveal>

            <ScrollReveal animation="scale-up" delay={100} className="flt-ai-hero-visual">
              <img
                src={aiHeroImg}
                alt="Glowing 3D AI neural brain above an illuminated AI microchip processor"
                className="flt-ai-hero-img"
                loading="eager"
              />
            </ScrollReveal>
          </div>
        </div>

        {/* Glowing Golden Wave Between Hero and Topics */}
        <div className="flt-ai-hero-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 110" fill="none" preserveAspectRatio="none">
            <path
              d="M0 32 C340 105, 640 10, 980 78 C1180 115, 1340 42, 1440 28"
              stroke="url(#aiWaveGrad)"
              strokeWidth="2.2"
              opacity="0.72"
            />
            <path
              d="M0 58 C380 120, 700 32, 1060 94 C1240 122, 1370 68, 1440 50"
              stroke="url(#aiWaveGrad)"
              strokeWidth="1.2"
              strokeDasharray="3 5"
              opacity="0.52"
            />
            <defs>
              <linearGradient id="aiWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.22" />
                <stop offset="50%" stopColor="#FFC107" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FF8C00" stopOpacity="0.25" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 – EXPLORE AI & INNOVATION TOPICS (2 + 3 + 2 Card Layout)
          ===================================================================== */}
      <section className="flt-ai-topics-section" aria-label="Explore AI & Innovation Topics">
        <div className="container flt-ai-inner">
          <ScrollReveal animation="fade-up">
            <div className="flt-ai-section-heading-wrap">
              <span className="flt-ai-heading-rule" aria-hidden="true" />
              <h2 className="flt-ai-section-heading">
                Explore <span className="flt-ai-gold-accent">AI &amp; Innovation</span> Topics
              </h2>
              <span className="flt-ai-heading-rule" aria-hidden="true" />
            </div>
          </ScrollReveal>

          <div className="flt-ai-topics-grid">
            {categoryData.topics.map((topic, idx) => {
              const meta = AI_TOPIC_META[idx] || AI_TOPIC_META[0]
              const { Illustration, route, rowClass } = meta

              return (
                <ScrollReveal
                  key={topic}
                  animation="fade-up"
                  delay={idx * 45}
                  className={`flt-ai-slot ${rowClass}`}
                >
                  <TiltCard maxTilt={4} scale={1.015} className="flt-ai-card-tilt">
                    <Link to={route} className="flt-ai-topic-card">
                      <div className="flt-ai-card-illus">
                        <Illustration />
                      </div>
                      <div className="flt-ai-card-right">
                        <h3 className="flt-ai-card-title">{topic}</h3>
                        <span className="flt-ai-card-arrow-btn" aria-hidden="true">
                          <ArrowRight size={17} />
                        </span>
                      </div>
                    </Link>
                  </TiltCard>
                </ScrollReveal>
              )
            })}
          </div>

          {/* Preserved Commitment Notice, Navigation & Related Categories */}
          <div className="flt-ai-preserved-footer">
            <div className="flt-ai-commitment-notice">
              <CheckCircle2 size={18} className="flt-ai-notice-icon" aria-hidden="true" />
              <span>
                Responsible AI Commitment: We focus on practical, ethical, and verified AI
                use cases that elevate human productivity rather than theoretical
                projections.
              </span>
            </div>

            <div className="flt-ai-action-row">
              <Link to="/resources" className="flt-ai-btn-outline">
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Back to Resources</span>
              </Link>
              <Link to="/request-consultation" className="flt-ai-btn-primary">
                <span>Explore AI Consulting</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="flt-ai-related-strip" aria-label="Related Resource Categories">
              <span className="flt-ai-related-label">Explore More:</span>
              <div className="flt-ai-related-links">
                {relatedCategories.map((rel) => (
                  <Link key={rel.id} to={rel.route} className="flt-ai-related-pill">
                    <span>{rel.title}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3 – BOTTOM AI INNOVATION CINEMATIC VISUAL
          ===================================================================== */}
      <section className="flt-ai-bottom-visual-section" aria-label="AI Innovation Future Vision">
        <div className="container flt-ai-inner">
          <ScrollReveal animation="scale-up">
            <div className="flt-ai-bottom-visual-wrap">
              <img
                src={aiBottomImg}
                alt="Person viewing a glowing 3D AI neural brain inside a futuristic holographic skyline"
                className="flt-ai-bottom-img"
                loading="lazy"
              />
            </div>
          </ScrollReveal>
        </div>

        {/* Golden Dotted Wave Pattern Along Bottom */}
        <div className="flt-ai-bottom-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none">
            <path
              d="M0 68 C260 18, 520 96, 800 52 C1080 8, 1280 88, 1440 40"
              stroke="url(#aiBotWave)"
              strokeWidth="2"
              opacity="0.7"
            />
            <path
              d="M0 84 C310 36, 560 102, 880 62 C1160 24, 1320 90, 1440 62"
              stroke="url(#aiBotWave)"
              strokeWidth="1.3"
              strokeDasharray="3 5"
              opacity="0.55"
            />
            <defs>
              <linearGradient id="aiBotWave" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.25" />
                <stop offset="50%" stopColor="#FFC107" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.25" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>
    </div>
  )
}

export default AiInnovation
