import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Send, CheckCircle2 } from 'lucide-react'
import { RESOURCE_CATEGORIES } from '../../../data/resourcesData'
import DigitalUniverseBackground from '../../../components/effects/DigitalUniverseBackground'
import TiltCard from '../../../components/effects/TiltCard'
import ScrollReveal from '../../../components/effects/ScrollReveal'
import Breadcrumb from '../../../components/common/Breadcrumb'
import resourcesHeroImg from '../../../assets/resources/resources-hero.webp'
import techInsightsImg from '../../../assets/resources/technology-insights.webp'
import aiInnovationImg from '../../../assets/resources/ai-innovation.webp'
import businessGrowthImg from '../../../assets/resources/business-growth.webp'
import guidesDownloadsImg from '../../../assets/resources/guides-downloads.webp'
import resourcesFaqsImg from '../../../assets/resources/resources-faqs.webp'
import resourcesSubscribeCtaImg from '../../../assets/resources/resources-subscribe-cta.webp'
import { getImageDimensions } from '../../../utils/imageDimensions'
import '../../../styles/resourcesMain.css'

const CATEGORY_IMAGES = {
  'technology-insights': {
    src: techInsightsImg,
    alt: 'Laptop displaying golden ascending analytics bars and a translucent glowing cloud icon',
  },
  'ai-innovation': {
    src: aiInnovationImg,
    alt: 'Metallic gold 3D AI processor chip with glowing circuit pathways',
  },
  'business-growth': {
    src: businessGrowthImg,
    alt: 'Glowing golden ascending bar chart and upward growth arrow on a lit pedestal',
  },
  'guides-downloads': {
    src: guidesDownloadsImg,
    alt: 'Stacked books paired with a guide document and orange download badge',
  },
  faqs: {
    src: resourcesFaqsImg,
    alt: 'Golden orange 3D question mark speech bubble alongside a cream message bubble',
  },
}

function Resources() {
  const [showSubscribeForm, setShowSubscribeForm] = useState(false)
  const [subscribedEmail, setSubscribedEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (subscribedEmail.trim()) {
      setIsSubmitted(true)
    }
  }

  return (
    <div className="flt-res-main-page">
      <DigitalUniverseBackground variant="dark" nodeCount={34} />

      {/* Subtle Warm Amber Wave Backdrop */}
      <div className="flt-res-ambient-waves" aria-hidden="true">
        <svg viewBox="0 0 1440 420" fill="none" preserveAspectRatio="none" className="flt-res-wave-svg">
          <path
            d="M0 160 C320 60, 560 280, 920 150 C1180 55, 1320 190, 1440 130"
            stroke="url(#resWaveGrad)"
            strokeWidth="2"
            opacity="0.45"
          />
          <path
            d="M0 240 C360 120, 680 340, 1020 200 C1240 110, 1360 240, 1440 190"
            stroke="url(#resWaveGrad)"
            strokeWidth="1.4"
            opacity="0.3"
          />
          <defs>
            <linearGradient id="resWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#FFC107" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FF8C00" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* =====================================================================
          SECTION 1 – RESOURCES HERO
          ===================================================================== */}
      <section className="flt-res-main-hero" aria-label="Resources Hero">
        <div className="container flt-res-main-inner">
          <div className="flt-res-main-hero-grid">
            <ScrollReveal animation="fade-up" className="flt-res-main-hero-content">
              <Breadcrumb />

              <div className="flt-res-eyebrow">
                <span className="flt-res-eyebrow-line" aria-hidden="true" />
                <span>RESOURCES</span>
              </div>

              <h1 className="flt-res-main-hero-title">
                Knowledge Today.
                <br />
                <span className="flt-res-gold-accent">
                  Opportunities
                  <br />
                  Tomorrow.
                </span>
              </h1>

              <p className="flt-res-main-hero-lead">
                Technology is changing the way we live, work and do business.
              </p>

              <p className="flt-res-main-hero-body">
                We believe knowledge should be shared and opportunities should be
                accessible. Explore practical insights, emerging technology updates,
                business growth ideas and learning resources designed to help you stay
                informed and move forward.
              </p>
            </ScrollReveal>

            <ScrollReveal animation="scale-up" delay={100} className="flt-res-main-hero-visual">
              <img
                src={resourcesHeroImg}
                alt="Glowing golden globe above an illuminated open book, lightbulb with brain filament, and orbiting digital resource panels"
                className="flt-res-hero-img"
                width={1200}
                height={896}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 – EXPLORE OUR RESOURCES (5 Cards: 3 Top + 2 Wider Bottom)
          ===================================================================== */}
      <section
        id="resource-categories"
        className="flt-res-explore-section"
        aria-label="Explore Our Resources"
      >
        <div className="container flt-res-main-inner">
          <ScrollReveal animation="fade-up">
            <div className="flt-res-explore-heading-wrap">
              <span className="flt-res-heading-rule" aria-hidden="true" />
              <h2 className="flt-res-explore-heading">
                Explore Our <span className="flt-res-gold-accent">Resources</span>
              </h2>
              <span className="flt-res-heading-rule" aria-hidden="true" />
            </div>
          </ScrollReveal>

          <div className="flt-res-cards-grid">
            {RESOURCE_CATEGORIES.map((cat, idx) => {
              const catImg = CATEGORY_IMAGES[cat.id] || CATEGORY_IMAGES['technology-insights']
              const isBottomRow = idx >= 3

              return (
                <ScrollReveal
                  key={cat.id}
                  animation="fade-up"
                  delay={idx * 55}
                  className={`flt-res-card-slot ${isBottomRow ? 'flt-res-card-slot--wide' : ''}`}
                >
                  <TiltCard maxTilt={4} scale={1.015} className="flt-res-card-tilt">
                    <Link
                      to={cat.route}
                      className="flt-res-category-card"
                      aria-label={`Explore ${cat.title}`}
                    >
                      <div className="flt-res-card-illus">
                        <img
                          src={catImg.src}
                          alt={catImg.alt}
                          className="flt-res-card-img"
                          loading="lazy"
                          {...getImageDimensions(catImg.src)}
                        />
                      </div>
                      <div className="flt-res-card-right">
                        <h3 className="flt-res-card-title">{cat.title}</h3>
                        <span className="flt-res-card-arrow-btn" aria-hidden="true">
                          <ArrowRight size={17} />
                        </span>
                      </div>
                    </Link>
                  </TiltCard>
                </ScrollReveal>
              )
            })}
          </div>
        </div>

        {/* Subtle Glowing Wave Pattern Near Bottom of Resource Cards */}
        <div className="flt-res-bottom-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 140" fill="none" preserveAspectRatio="none">
            <path
              d="M0 95 C260 20, 480 135, 760 72 C1040 10, 1240 120, 1440 52"
              stroke="url(#resBottomWave)"
              strokeWidth="2"
              opacity="0.55"
            />
            <path
              d="M0 118 C320 55, 580 145, 900 85 C1160 36, 1320 115, 1440 82"
              stroke="url(#resBottomWave)"
              strokeWidth="1.2"
              strokeDasharray="4 6"
              opacity="0.45"
            />
            <defs>
              <linearGradient id="resBottomWave" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#FFC107" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.3" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3 – STAY CURIOUS. STAY INFORMED.
          ===================================================================== */}
      <section
        id="knowledge-subscription"
        className="flt-res-banner-section"
        aria-label="Stay Curious. Stay Informed."
      >
        <div className="container flt-res-main-inner">
          <ScrollReveal animation="scale-up">
            <div className="flt-res-subscribe-banner">
              <div className="flt-res-subscribe-left">
                <h2 className="flt-res-subscribe-title">
                  Stay Curious.{' '}
                  <span className="flt-res-orange-accent">Stay Informed.</span>
                </h2>

                <p className="flt-res-subscribe-desc">
                  Get useful insights, technology updates and business knowledge delivered
                  through our approved communication channels.
                </p>

                {isSubmitted ? (
                  <div className="flt-res-subscribe-success" role="status">
                    <CheckCircle2 size={20} aria-hidden="true" />
                    <span>
                      Thank you for your interest! Updates will be shared through official
                      channels.
                    </span>
                  </div>
                ) : showSubscribeForm ? (
                  <form onSubmit={handleSubscribe} className="flt-res-subscribe-form">
                    <input
                      type="email"
                      required
                      placeholder="Enter your business email address..."
                      value={subscribedEmail}
                      onChange={(e) => setSubscribedEmail(e.target.value)}
                      className="flt-res-subscribe-input"
                      aria-label="Email address for knowledge subscription"
                      autoFocus
                    />
                    <button type="submit" className="flt-res-subscribe-cta">
                      <span>Subscribe to Updates</span>
                      <Send size={15} aria-hidden="true" />
                    </button>
                  </form>
                ) : (
                  <div>
                    <button
                      type="button"
                      className="flt-res-subscribe-cta"
                      onClick={() => setShowSubscribeForm(true)}
                    >
                      <span>Subscribe to Updates</span>
                      <ArrowRight size={17} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              <div className="flt-res-subscribe-right">
                <img
                  src={resourcesSubscribeCtaImg}
                  alt="Golden open envelope with emerging newsletter document, notification bell badge, and stacked books on an illuminated circular dais"
                  className="flt-res-sub-img"
                  loading="lazy"
                  width={1000}
                  height={746}
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}

export default Resources
