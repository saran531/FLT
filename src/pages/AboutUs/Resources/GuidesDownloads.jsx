import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Home as HomeIcon,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  Lock,
  FileText,
} from 'lucide-react'
import { RESOURCE_CATEGORIES } from '../../../data/resourcesData'
import DigitalUniverseBackground from '../../../components/effects/DigitalUniverseBackground'
import TiltCard from '../../../components/effects/TiltCard'
import ScrollReveal from '../../../components/effects/ScrollReveal'
import CardDetailModal from '../../../components/effects/CardDetailModal'
import {
  GuideEmailSetupIllustration,
  GuideAiChecklistIllustration,
  GuideMarketingTemplateIllustration,
  GuideSopTemplateIllustration,
  GuideAutomationChecklistIllustration,
} from '../../../components/resources/GuidesIllustrations'
import guidesHeroImg from '../../../assets/resources/guides-downloads-hero.webp'
import websiteChecklistImg from '../../../assets/resources/guide-website-checklist.webp'
import startupChecklistImg from '../../../assets/resources/guide-startup-checklist.webp'
import guidesBottomImg from '../../../assets/resources/guides-bottom-library.webp'
import '../../../styles/guidesDownloads.css'

const GUIDE_CARD_META = [
  {
    image: websiteChecklistImg,
    imageAlt: '3D web browser layout preview beside an upright green-checkmark clipboard',
    rowClass: 'flt-gd-slot--wide-top-left',
    isRestricted: false,
  },
  {
    image: startupChecklistImg,
    imageAlt: 'Realistic 3D rocket launching beside a digital readiness checklist card',
    rowClass: 'flt-gd-slot--wide-top-right',
    isRestricted: false,
  },
  {
    Illustration: GuideEmailSetupIllustration,
    rowClass: 'flt-gd-slot--mid',
    isRestricted: false,
  },
  {
    Illustration: GuideAiChecklistIllustration,
    rowClass: 'flt-gd-slot--mid',
    isRestricted: true,
  },
  {
    Illustration: GuideMarketingTemplateIllustration,
    rowClass: 'flt-gd-slot--mid',
    isRestricted: false,
  },
  {
    Illustration: GuideSopTemplateIllustration,
    rowClass: 'flt-gd-slot--wide-bot-left',
    isRestricted: true,
  },
  {
    Illustration: GuideAutomationChecklistIllustration,
    rowClass: 'flt-gd-slot--wide-bot-right',
    isRestricted: false,
  },
]

function GuidesDownloads() {
  const [selectedResource, setSelectedResource] = useState(null)

  const categoryData = RESOURCE_CATEGORIES.find(
    (c) => c.id === 'guides-downloads'
  )

  const relatedCategories = RESOURCE_CATEGORIES.filter(
    (c) => c.id !== 'guides-downloads'
  ).slice(0, 3)

  const handleResourceClick = (item, idx, isRestricted) => {
    setSelectedResource({
      number: `0${idx + 1}`,
      tag: isRestricted ? 'Access Restricted • In Preparation' : 'In Preparation',
      icon: isRestricted ? Lock : FileText,
      title: item,
      headline: 'Official PDF / Doc',
      description: isRestricted
        ? 'This structured framework is restricted and currently in preparation under our Document Release Standard. Download links are activated only after final quality and compliance approval.\n\nNo unverified mock files are published. You may request tailored guidance or a custom framework consultation through our team.'
        : 'This resource is currently in preparation under our Document Release Standard. Download links will be activated as corresponding materials receive final quality and compliance approval.\n\nNo unverified mock files are published. If you need immediate guidance on this checklist or guide, you can request a custom framework consultation.',
      businessOutcomes:
        'Downloadable templates and checklists are published only when fully tested, formatted, and approved by our practice leads.',
      cta: 'Request Custom Framework',
      route: '/request-consultation',
    })
  }

  return (
    <div className="flt-gd-page">
      <DigitalUniverseBackground variant="dark" nodeCount={36} />

      {/* =====================================================================
          SECTION 1 – GUIDES & DOWNLOADS HERO
          ===================================================================== */}
      <section className="flt-gd-hero" aria-label="Guides & Downloads Hero">
        <div className="container flt-gd-inner">
          <nav className="flt-gd-breadcrumbs" aria-label="Breadcrumbs">
            <Link to="/" className="flt-gd-crumb-home" aria-label="Home">
              <HomeIcon size={15} aria-hidden="true" />
            </Link>
            <ChevronRight size={14} className="flt-gd-crumb-sep" aria-hidden="true" />
            <Link to="/resources" className="flt-gd-crumb-link">
              Resources
            </Link>
            <ChevronRight size={14} className="flt-gd-crumb-sep" aria-hidden="true" />
            <span className="flt-gd-crumb-active" aria-current="page">
              Guides &amp; Downloads
            </span>
          </nav>

          <div className="flt-gd-hero-grid">
            <ScrollReveal animation="fade-up" className="flt-gd-hero-content">
              <div className="flt-gd-eyebrow">
                <span className="flt-gd-eyebrow-line" aria-hidden="true" />
                <span>GUIDES &amp; DOWNLOADS</span>
              </div>

              <h1 className="flt-gd-hero-title">
                Practical Resources,
                <br />
                <span className="flt-gd-gold-accent">Real-World Application.</span>
              </h1>

              <p className="flt-gd-hero-desc">{categoryData.content}</p>
            </ScrollReveal>

            <ScrollReveal animation="scale-up" delay={100} className="flt-gd-hero-visual">
              <img
                src={guidesHeroImg}
                alt="3D download workspace with laptop, stacked books, PDF badge, checklist, and cloud icon"
                className="flt-gd-hero-img"
                loading="eager"
              />
            </ScrollReveal>
          </div>
        </div>

        {/* Glowing Golden Wave Between Hero and Resource Library */}
        <div className="flt-gd-hero-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 110" fill="none" preserveAspectRatio="none">
            <path
              d="M0 32 C340 105, 640 10, 980 78 C1180 115, 1340 42, 1440 28"
              stroke="url(#gdWaveGrad)"
              strokeWidth="2.2"
              opacity="0.72"
            />
            <path
              d="M0 58 C380 120, 700 32, 1060 94 C1240 122, 1370 68, 1440 50"
              stroke="url(#gdWaveGrad)"
              strokeWidth="1.2"
              strokeDasharray="3 5"
              opacity="0.52"
            />
            <defs>
              <linearGradient id="gdWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.22" />
                <stop offset="50%" stopColor="#FFC107" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FF8C00" stopOpacity="0.25" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 – RESOURCE LIBRARY (2 + 3 + 2 Card Arrangement)
          ===================================================================== */}
      <section className="flt-gd-library-section" aria-label="Resource Library">
        <div className="container flt-gd-inner">
          <ScrollReveal animation="fade-up">
            <div className="flt-gd-section-heading-wrap">
              <span className="flt-gd-heading-rule" aria-hidden="true" />
              <h2 className="flt-gd-section-heading">
                Resource <span className="flt-gd-gold-accent">Library</span>
              </h2>
              <span className="flt-gd-heading-rule" aria-hidden="true" />
            </div>
          </ScrollReveal>

          <div className="flt-gd-cards-grid">
            {categoryData.resources.map((item, idx) => {
              const meta = GUIDE_CARD_META[idx] || GUIDE_CARD_META[0]
              const { Illustration, image, imageAlt, rowClass, isRestricted } = meta

              return (
                <ScrollReveal
                  key={item}
                  animation="fade-up"
                  delay={idx * 45}
                  className={`flt-gd-slot ${rowClass}`}
                >
                  <TiltCard maxTilt={4} scale={1.015} className="flt-gd-card-tilt">
                    <button
                      type="button"
                      className="flt-gd-resource-card"
                      onClick={() => handleResourceClick(item, idx, isRestricted)}
                      aria-label={
                        isRestricted
                          ? `${item} (Restricted access, view status)`
                          : `${item} (View resource details and preparation status)`
                      }
                    >
                      <div className="flt-gd-card-illus">
                        {image ? (
                          <img
                            src={image}
                            alt={imageAlt}
                            className="flt-gd-card-img"
                            loading="lazy"
                          />
                        ) : (
                          <Illustration />
                        )}
                      </div>
                      <div className="flt-gd-card-right">
                        <h3 className="flt-gd-card-title">{item}</h3>
                        <span
                          className={`flt-gd-action-badge ${
                            isRestricted
                              ? 'flt-gd-action-badge--locked'
                              : 'flt-gd-action-badge--download'
                          }`}
                          aria-hidden="true"
                        >
                          {isRestricted ? <Lock size={15} /> : <Download size={16} />}
                        </span>
                      </div>
                    </button>
                  </TiltCard>
                </ScrollReveal>
              )
            })}
          </div>

          {/* Preserved Publication Policy, Navigation & Related Categories */}
          <div className="flt-gd-preserved-footer">
            <div className="flt-gd-policy-notice">
              <CheckCircle2 size={18} className="flt-gd-notice-icon" aria-hidden="true" />
              <span>
                Publication Policy: Download links will be activated as corresponding
                materials receive final quality and compliance approval. No unverified mock
                files are published.
              </span>
            </div>

            <div className="flt-gd-action-row">
              <Link to="/resources" className="flt-gd-btn-outline">
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Back to Resources</span>
              </Link>
              <Link to="/request-consultation" className="flt-gd-btn-primary">
                <span>Request Custom Framework</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="flt-gd-related-strip" aria-label="Related Resource Categories">
              <span className="flt-gd-related-label">Discover Further:</span>
              <div className="flt-gd-related-links">
                {relatedCategories.map((rel) => (
                  <Link key={rel.id} to={rel.route} className="flt-gd-related-pill">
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
          SECTION 3 – RESOURCE LIBRARY BOTTOM VISUAL
          ===================================================================== */}
      <section
        className="flt-gd-bottom-visual-section"
        aria-label="Digital Resource Library Visual"
      >
        <div className="container flt-gd-inner">
          <ScrollReveal animation="scale-up">
            <div className="flt-gd-bottom-visual-wrap">
              <img
                src={guidesBottomImg}
                alt="Illuminated open book surrounded by digital bookshelves and floating PDF, checklist, download, folder, and book cards"
                className="flt-gd-bottom-img"
                loading="lazy"
              />
            </div>
          </ScrollReveal>
        </div>

        {/* Golden Dotted Wave Pattern Along Bottom */}
        <div className="flt-gd-bottom-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none">
            <path
              d="M0 68 C260 18, 520 96, 800 52 C1080 8, 1280 88, 1440 40"
              stroke="url(#gdBotWave)"
              strokeWidth="2"
              opacity="0.7"
            />
            <path
              d="M0 84 C310 36, 560 102, 880 62 C1160 24, 1320 90, 1440 62"
              stroke="url(#gdBotWave)"
              strokeWidth="1.3"
              strokeDasharray="3 5"
              opacity="0.55"
            />
            <defs>
              <linearGradient id="gdBotWave" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.25" />
                <stop offset="50%" stopColor="#FFC107" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.25" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>

      {/* Resource Status & Access Details Modal */}
      <CardDetailModal
        isOpen={Boolean(selectedResource)}
        onClose={() => setSelectedResource(null)}
        data={selectedResource}
      />
    </div>
  )
}

export default GuidesDownloads
