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
import bgHeroImg from '../../../assets/resources/business-growth-hero.webp'
import growthEntrepreneurshipImg from '../../../assets/resources/growth-entrepreneurship.webp'
import growthStrategyImg from '../../../assets/resources/growth-strategy.webp'
import growthBrandingImg from '../../../assets/resources/growth-branding-marketing.webp'
import growthDigitalBizImg from '../../../assets/resources/growth-digital-business.webp'
import growthProcessImg from '../../../assets/resources/growth-productivity-process.webp'
import growthCustomerImg from '../../../assets/resources/growth-customer-engagement.webp'
import growthSopImg from '../../../assets/resources/growth-systems-sops.webp'
import bgBottomImg from '../../../assets/resources/business-growth-bottom.webp'
import '../../../styles/businessGrowth.css'

const GROWTH_TOPIC_META = [
  {
    image: growthEntrepreneurshipImg,
    imageAlt: '3D golden rocket launching beside ascending growth chart bars',
    route: '/industries/startups',
    rowClass: 'flt-bg-slot--wide-top-left',
  },
  {
    image: growthStrategyImg,
    imageAlt: '3D golden chess king with growth charts and strategy tactic board',
    route: '/request-consultation',
    rowClass: 'flt-bg-slot--wide-top-right',
  },
  {
    image: growthBrandingImg,
    imageAlt: '3D golden megaphone with laptop media screen and brand target visual',
    route: '/services/branding-creative-design',
    rowClass: 'flt-bg-slot--mid',
  },
  {
    image: growthDigitalBizImg,
    imageAlt: 'Open laptop showing digital globe connected to mobile device and dashboards',
    route: '/services/website-application-development',
    rowClass: 'flt-bg-slot--mid',
  },
  {
    image: growthProcessImg,
    imageAlt: 'Golden automation gear with checkmark linked to workflow process tiles',
    route: '/services/business-automation',
    rowClass: 'flt-bg-slot--mid',
  },
  {
    image: growthCustomerImg,
    imageAlt: 'Glowing customer support agent with headset, chat bubble, and client avatars',
    route: '/services/digital-marketing-seo',
    rowClass: 'flt-bg-slot--wide-bot-left',
  },
  {
    image: growthSopImg,
    imageAlt: 'SOP checklist document, golden folders, and hierarchy workflow diagram',
    route: '/services/business-automation',
    rowClass: 'flt-bg-slot--wide-bot-right',
  },
]

function BusinessGrowth() {
  const categoryData = RESOURCE_CATEGORIES.find(
    (c) => c.id === 'business-growth'
  )

  const relatedCategories = RESOURCE_CATEGORIES.filter(
    (c) => c.id !== 'business-growth'
  ).slice(0, 3)

  return (
    <div className="flt-bg-page">
      <DigitalUniverseBackground variant="dark" nodeCount={36} />

      {/* =====================================================================
          SECTION 1 – BUSINESS GROWTH HERO
          ===================================================================== */}
      <section className="flt-bg-hero" aria-label="Business Growth Hero">
        <div className="container flt-bg-inner">
          <nav className="flt-bg-breadcrumbs" aria-label="Breadcrumbs">
            <Link to="/" className="flt-bg-crumb-home" aria-label="Home">
              <HomeIcon size={15} aria-hidden="true" />
            </Link>
            <ChevronRight size={14} className="flt-bg-crumb-sep" aria-hidden="true" />
            <Link to="/resources" className="flt-bg-crumb-link">
              Resources
            </Link>
            <ChevronRight size={14} className="flt-bg-crumb-sep" aria-hidden="true" />
            <span className="flt-bg-crumb-active" aria-current="page">
              Business Growth
            </span>
          </nav>

          <div className="flt-bg-hero-grid">
            <ScrollReveal animation="fade-up" className="flt-bg-hero-content">
              <div className="flt-bg-eyebrow">
                <span className="flt-bg-eyebrow-line" aria-hidden="true" />
                <span>BUSINESS GROWTH</span>
              </div>

              <h1 className="flt-bg-hero-title">
                Ideas That Help
                <br />
                <span className="flt-bg-gold-accent">Businesses Grow.</span>
              </h1>

              <p className="flt-bg-hero-desc">{categoryData.content}</p>
            </ScrollReveal>

            <ScrollReveal animation="scale-up" delay={100} className="flt-bg-hero-visual">
              <img
                src={bgHeroImg}
                alt="Business professional analyzing a glowing holographic business growth dashboard"
                className="flt-bg-hero-img"
                loading="eager"
              />
            </ScrollReveal>
          </div>
        </div>

        {/* Glowing Golden Wave Between Hero and Topics */}
        <div className="flt-bg-hero-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 110" fill="none" preserveAspectRatio="none">
            <path
              d="M0 32 C340 105, 640 10, 980 78 C1180 115, 1340 42, 1440 28"
              stroke="url(#bgWaveGrad)"
              strokeWidth="2.2"
              opacity="0.72"
            />
            <path
              d="M0 58 C380 120, 700 32, 1060 94 C1240 122, 1370 68, 1440 50"
              stroke="url(#bgWaveGrad)"
              strokeWidth="1.2"
              strokeDasharray="3 5"
              opacity="0.52"
            />
            <defs>
              <linearGradient id="bgWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.22" />
                <stop offset="50%" stopColor="#FFC107" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FF8C00" stopOpacity="0.25" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 – EXPLORE BUSINESS GROWTH TOPICS (2 + 3 + 2 Layout)
          ===================================================================== */}
      <section className="flt-bg-topics-section" aria-label="Explore Business Growth Topics">
        <div className="container flt-bg-inner">
          <ScrollReveal animation="fade-up">
            <div className="flt-bg-section-heading-wrap">
              <span className="flt-bg-heading-rule" aria-hidden="true" />
              <h2 className="flt-bg-section-heading">
                Explore <span className="flt-bg-gold-accent">Business Growth</span> Topics
              </h2>
              <span className="flt-bg-heading-rule" aria-hidden="true" />
            </div>
          </ScrollReveal>

          <div className="flt-bg-topics-grid">
            {categoryData.topics.map((topic, idx) => {
              const meta = GROWTH_TOPIC_META[idx] || GROWTH_TOPIC_META[0]
              const { image, imageAlt, route, rowClass } = meta

              return (
                <ScrollReveal
                  key={topic}
                  animation="fade-up"
                  delay={idx * 45}
                  className={`flt-bg-slot ${rowClass}`}
                >
                  <TiltCard maxTilt={4} scale={1.015} className="flt-bg-card-tilt">
                    <Link to={route} className="flt-bg-topic-card">
                      <div className="flt-bg-card-illus">
                        <img
                          src={image}
                          alt={imageAlt}
                          className="flt-bg-card-img"
                          loading="lazy"
                        />
                      </div>
                      <div className="flt-bg-card-right">
                        <h3 className="flt-bg-card-title">{topic}</h3>
                        <span className="flt-bg-card-arrow-btn" aria-hidden="true">
                          <ArrowRight size={17} />
                        </span>
                      </div>
                    </Link>
                  </TiltCard>
                </ScrollReveal>
              )
            })}
          </div>

          {/* Preserved Editorial Standards Notice, Navigation & Related Categories */}
          <div className="flt-bg-preserved-footer">
            <div className="flt-bg-editorial-notice">
              <CheckCircle2 size={18} className="flt-bg-notice-icon" aria-hidden="true" />
              <span>
                Editorial Standards: Each business growth guide is developed in alignment
                with authentic operating methodologies and field-verified practices.
              </span>
            </div>

            <div className="flt-bg-action-row">
              <Link to="/resources" className="flt-bg-btn-outline">
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Back to Resources</span>
              </Link>
              <Link to="/request-consultation" className="flt-bg-btn-primary">
                <span>Discuss Business Strategy</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="flt-bg-related-strip" aria-label="Related Resource Categories">
              <span className="flt-bg-related-label">Explore More:</span>
              <div className="flt-bg-related-links">
                {relatedCategories.map((rel) => (
                  <Link key={rel.id} to={rel.route} className="flt-bg-related-pill">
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
          SECTION 3 – BUSINESS GROWTH JOURNEY VISUAL
          ===================================================================== */}
      <section
        className="flt-bg-bottom-visual-section"
        aria-label="Business Growth Journey Visual"
      >
        <div className="container flt-bg-inner">
          <ScrollReveal animation="scale-up">
            <div className="flt-bg-bottom-visual-wrap">
              <img
                src={bgBottomImg}
                alt="Businessman walking up illuminated stairs toward a golden target between city skyline and mountains"
                className="flt-bg-bottom-img"
                loading="lazy"
              />
            </div>
          </ScrollReveal>
        </div>

        {/* Golden Dotted Wave Pattern Along Bottom */}
        <div className="flt-bg-bottom-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none">
            <path
              d="M0 68 C260 18, 520 96, 800 52 C1080 8, 1280 88, 1440 40"
              stroke="url(#bgBotWave)"
              strokeWidth="2"
              opacity="0.7"
            />
            <path
              d="M0 84 C310 36, 560 102, 880 62 C1160 24, 1320 90, 1440 62"
              stroke="url(#bgBotWave)"
              strokeWidth="1.3"
              strokeDasharray="3 5"
              opacity="0.55"
            />
            <defs>
              <linearGradient id="bgBotWave" x1="0%" y1="0%" x2="100%" y2="0%">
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

export default BusinessGrowth
