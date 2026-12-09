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
  TopicCloudTechIllustration,
  TopicSecurityIllustration,
  TopicTransformationIllustration,
} from '../../../components/resources/TechInsightsIllustrations'
import heroTechInsightsImg from '../../../assets/resources/technology-insights-hero.webp'
import businessTrendsImg from '../../../assets/resources/business-technology-trends.webp'
import workspaceCloudImg from '../../../assets/resources/microsoft-google-workspace.webp'
import webPlatformsImg from '../../../assets/resources/website-digital-platforms.webp'
import '../../../styles/technologyInsights.css'

const TOPIC_CARD_META = [
  {
    imgSrc: businessTrendsImg,
    imgAlt: 'Laptop displaying golden ascending bar analytics alongside 3D chart bars',
    route: '/request-consultation',
  },
  {
    imgSrc: workspaceCloudImg,
    imgAlt: 'Glowing golden cloud over connected collaboration screens and laptop',
    route: '/services/cloud-email-security',
  },
  {
    imgSrc: webPlatformsImg,
    imgAlt: 'Desktop browser wireframe paired beside a smartphone displaying layout blocks',
    route: '/services/website-application-development',
  },
  {
    Illustration: TopicCloudTechIllustration,
    route: '/services/cloud-email-security',
  },
  {
    Illustration: TopicSecurityIllustration,
    route: '/services/cloud-email-security',
  },
  {
    Illustration: TopicTransformationIllustration,
    route: '/services',
  },
]

function TechnologyInsights() {
  const categoryData = RESOURCE_CATEGORIES.find(
    (c) => c.id === 'technology-insights'
  )

  const relatedCategories = RESOURCE_CATEGORIES.filter(
    (c) => c.id !== 'technology-insights'
  ).slice(0, 3)

  return (
    <div className="flt-ti-page">
      <DigitalUniverseBackground variant="dark" nodeCount={34} />

      {/* =====================================================================
          SECTION 1 – TECHNOLOGY INSIGHTS HERO
          ===================================================================== */}
      <section className="flt-ti-hero" aria-label="Technology Insights Hero">
        <div className="container flt-ti-inner">
          <nav className="flt-ti-breadcrumbs" aria-label="Breadcrumbs">
            <Link to="/" className="flt-ti-crumb-home" aria-label="Home">
              <HomeIcon size={15} aria-hidden="true" />
            </Link>
            <ChevronRight size={14} className="flt-ti-crumb-sep" aria-hidden="true" />
            <Link to="/resources" className="flt-ti-crumb-link">
              Resources
            </Link>
            <ChevronRight size={14} className="flt-ti-crumb-sep" aria-hidden="true" />
            <span className="flt-ti-crumb-active" aria-current="page">
              Technology Insights
            </span>
          </nav>

          <div className="flt-ti-hero-grid">
            <ScrollReveal animation="fade-up" className="flt-ti-hero-content">
              <div className="flt-ti-eyebrow">
                <span className="flt-ti-eyebrow-line" aria-hidden="true" />
                <span>TECHNOLOGY INSIGHTS</span>
              </div>

              <h1 className="flt-ti-hero-title">
                Understand
                <br />
                Technology.
                <br />
                <span className="flt-ti-gold-accent">
                  Make Better
                  <br />
                  Decisions.
                </span>
              </h1>

              <p className="flt-ti-hero-desc">{categoryData.content}</p>
            </ScrollReveal>

            <ScrollReveal animation="scale-up" delay={100} className="flt-ti-hero-visual">
              <img
                src={heroTechInsightsImg}
                alt="Laptop displaying golden analytics charts on a circular dais orbited by AI chip, cloud upload, code window, security shield, and gear cards"
                className="flt-ti-hero-img"
              />
            </ScrollReveal>
          </div>
        </div>

        {/* Glowing Golden Wave Transition Between Hero & Topics */}
        <div className="flt-ti-hero-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none">
            <path
              d="M0 30 C320 110, 620 10, 960 80 C1180 120, 1340 45, 1440 25"
              stroke="url(#tiWaveGrad)"
              strokeWidth="2.2"
              opacity="0.7"
            />
            <path
              d="M0 58 C360 125, 680 30, 1040 96 C1220 126, 1360 72, 1440 50"
              stroke="url(#tiWaveGrad)"
              strokeWidth="1.2"
              strokeDasharray="3 5"
              opacity="0.5"
            />
            <defs>
              <linearGradient id="tiWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#FFC107" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FF8C00" stopOpacity="0.25" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 – EXPLORE TECHNOLOGY TOPICS (6 Cards in 3x2 Grid)
          ===================================================================== */}
      <section className="flt-ti-topics-section" aria-label="Explore Technology Topics">
        <div className="container flt-ti-inner">
          <ScrollReveal animation="fade-up">
            <div className="flt-ti-section-heading-wrap">
              <span className="flt-ti-heading-rule" aria-hidden="true" />
              <h2 className="flt-ti-section-heading">
                Explore <span className="flt-ti-gold-accent">Technology</span> Topics
              </h2>
              <span className="flt-ti-heading-rule" aria-hidden="true" />
            </div>
          </ScrollReveal>

          <div className="flt-ti-topics-grid">
            {categoryData.topics.map((topic, idx) => {
              const meta = TOPIC_CARD_META[idx] || TOPIC_CARD_META[0]
              const { Illustration, imgSrc, imgAlt, route } = meta

              return (
                <ScrollReveal key={topic} animation="fade-up" delay={idx * 55}>
                  <TiltCard maxTilt={4} scale={1.015} className="flt-ti-card-tilt">
                    <Link to={route} className="flt-ti-topic-card">
                      <div className="flt-ti-card-media">
                        {imgSrc ? (
                          <img src={imgSrc} alt={imgAlt} className="flt-ti-card-img" loading="lazy" />
                        ) : (
                          <Illustration />
                        )}
                      </div>
                      <div className="flt-ti-card-footer">
                        <h3 className="flt-ti-card-title">{topic}</h3>
                        <span className="flt-ti-card-arrow-btn" aria-hidden="true">
                          <ArrowRight size={17} />
                        </span>
                      </div>
                    </Link>
                  </TiltCard>
                </ScrollReveal>
              )
            })}
          </div>

          {/* Preserved Editorial Notice, Navigation & Related Categories */}
          <div className="flt-ti-preserved-footer">
            <div className="flt-ti-editorial-notice">
              <CheckCircle2 size={18} className="flt-ti-notice-icon" aria-hidden="true" />
              <span>
                Editorial Notice: Only verified and approved articles are published. Detailed
                publications for the above topics are currently under editorial review.
              </span>
            </div>

            <div className="flt-ti-action-row">
              <Link to="/resources" className="flt-ti-btn-outline">
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Back to Resources</span>
              </Link>
              <Link to="/request-consultation" className="flt-ti-btn-primary">
                <span>Consult with Tech Advisors</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="flt-ti-related-strip" aria-label="Related Resource Categories">
              <span className="flt-ti-related-label">Explore More:</span>
              <div className="flt-ti-related-links">
                {relatedCategories.map((rel) => (
                  <Link key={rel.id} to={rel.route} className="flt-ti-related-pill">
                    <span>{rel.title}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Golden Dotted Wave Pattern Along Bottom */}
        <div className="flt-ti-bottom-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none">
            <path
              d="M0 78 C240 20, 480 118, 760 64 C1040 10, 1260 105, 1440 48"
              stroke="url(#tiBottomWave)"
              strokeWidth="2"
              opacity="0.7"
            />
            <path
              d="M0 98 C290 42, 540 128, 860 76 C1140 30, 1300 106, 1440 74"
              stroke="url(#tiBottomWave)"
              strokeWidth="1.4"
              strokeDasharray="3 5"
              opacity="0.55"
            />
            <defs>
              <linearGradient id="tiBottomWave" x1="0%" y1="0%" x2="100%" y2="0%">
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

export default TechnologyInsights
