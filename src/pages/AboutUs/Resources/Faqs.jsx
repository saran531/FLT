import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Home as HomeIcon,
  ChevronRight,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  Search,
  Clock,
  HelpCircle,
} from 'lucide-react'
import { RESOURCE_CATEGORIES } from '../../../data/resourcesData'
import DigitalUniverseBackground from '../../../components/effects/DigitalUniverseBackground'
import TiltCard from '../../../components/effects/TiltCard'
import ScrollReveal from '../../../components/effects/ScrollReveal'
import CardDetailModal from '../../../components/effects/CardDetailModal'
import {
  FaqsHeroIllustration,
  FaqWebDevIllustration,
  FaqAiIllustration,
  FaqMarketingIllustration,
  FaqBrandingIllustration,
  FaqAutomationIllustration,
  FaqCloudSecurityIllustration,
  FaqTrainingIllustration,
  FaqGeneralEnquiriesIllustration,
  FaqsBottomBookIllustration,
} from '../../../components/resources/FaqsIllustrations'
import '../../../styles/faqs.css'

const FAQ_CARD_META = [
  {
    Illustration: FaqWebDevIllustration,
    route: '/services/website-application-development',
    cta: 'Explore Website & App Services',
  },
  {
    Illustration: FaqAiIllustration,
    route: '/services/ai-business-solutions',
    cta: 'Explore AI Business Solutions',
  },
  {
    Illustration: FaqMarketingIllustration,
    route: '/services/digital-marketing-seo',
    cta: 'Explore Digital Marketing & SEO',
  },
  {
    Illustration: FaqBrandingIllustration,
    route: '/services/branding-creative-design',
    cta: 'Explore Branding & Design',
  },
  {
    Illustration: FaqAutomationIllustration,
    route: '/services/business-automation',
    cta: 'Explore Business Automation',
  },
  {
    Illustration: FaqCloudSecurityIllustration,
    route: '/services/cloud-email-security',
    cta: 'Explore Cloud, Email & Security',
  },
  {
    Illustration: FaqTrainingIllustration,
    route: '/training-consulting',
    cta: 'Explore Training & Consulting',
  },
  {
    Illustration: FaqGeneralEnquiriesIllustration,
    route: '/contact',
    cta: 'Speak with Our Team',
  },
]

function Faqs() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0)
  const [expandedMap, setExpandedMap] = useState({ 0: true })
  const [searchQuery, setSearchQuery] = useState('')
  const [modalFaq, setModalFaq] = useState(null)

  const categoryData = RESOURCE_CATEGORIES.find((c) => c.id === 'faqs')

  const filteredCategories = categoryData.faqCategories
    .map((cat, idx) => ({ cat, idx }))
    .filter(({ cat }) => cat.toLowerCase().includes(searchQuery.toLowerCase()))

  const relatedCategories = RESOURCE_CATEGORIES.filter(
    (c) => c.id !== 'faqs'
  ).slice(0, 3)

  const handleCardSelect = (cat, idx) => {
    const meta = FAQ_CARD_META[idx] || FAQ_CARD_META[0]
    const cleanTitle = cat.replace('.', '')
    setActiveCategoryIndex(idx)
    setExpandedMap((prev) => ({ ...prev, [idx]: true }))
    setModalFaq({
      number: `Category 0${idx + 1}`,
      tag: 'Verified Answers • In Preparation',
      icon: HelpCircle,
      title: cleanTitle,
      headline: 'Transparency & Clarity',
      description: `Questions and answers will be added soon. Verified responses for ${cleanTitle} are currently being prepared to ensure complete policy and technical accuracy.\n\nWe are organizing verified answers across eight service domains to address onboarding, technical integration, and delivery expectations.`,
      businessOutcomes:
        'Our team is happy to discuss your business requirements and provide direct answers right away.',
      cta: meta.cta,
      route: meta.route,
    })
  }

  const toggleAccordion = (idx) => {
    setActiveCategoryIndex(idx)
    setExpandedMap((prev) => ({ ...prev, [idx]: !prev[idx] }))
  }

  return (
    <div className="flt-faq-page">
      <DigitalUniverseBackground variant="dark" nodeCount={36} />

      {/* =====================================================================
          SECTION 1 – FAQ HERO
          ===================================================================== */}
      <section className="flt-faq-hero" aria-label="FAQs Hero">
        <div className="container flt-faq-inner">
          <nav className="flt-faq-breadcrumbs" aria-label="Breadcrumbs">
            <Link to="/" className="flt-faq-crumb-home" aria-label="Home">
              <HomeIcon size={15} aria-hidden="true" />
            </Link>
            <ChevronRight size={14} className="flt-faq-crumb-sep" aria-hidden="true" />
            <Link to="/resources" className="flt-faq-crumb-link">
              Resources
            </Link>
            <ChevronRight size={14} className="flt-faq-crumb-sep" aria-hidden="true" />
            <span className="flt-faq-crumb-active" aria-current="page">
              FAQs
            </span>
          </nav>

          <div className="flt-faq-hero-grid">
            <ScrollReveal animation="fade-up" className="flt-faq-hero-content">
              <div className="flt-faq-eyebrow">
                <span className="flt-faq-eyebrow-line" aria-hidden="true" />
                <span>FAQs</span>
              </div>

              <h1 className="flt-faq-hero-title">
                Find Answers.
                <br />
                Move Forward
                <br />
                <span className="flt-faq-gold-accent">with Confidence.</span>
              </h1>

              <p className="flt-faq-hero-desc">{categoryData.content}</p>
            </ScrollReveal>

            <ScrollReveal animation="scale-up" delay={100} className="flt-faq-hero-visual">
              <FaqsHeroIllustration />
            </ScrollReveal>
          </div>
        </div>

        {/* Glowing Golden Wave Between Hero and FAQ Categories */}
        <div className="flt-faq-hero-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 110" fill="none" preserveAspectRatio="none">
            <path
              d="M0 32 C340 105, 640 10, 980 78 C1180 115, 1340 42, 1440 28"
              stroke="url(#faqWaveGrad)"
              strokeWidth="2.2"
              opacity="0.72"
            />
            <path
              d="M0 58 C380 120, 700 32, 1060 94 C1240 122, 1370 68, 1440 50"
              stroke="url(#faqWaveGrad)"
              strokeWidth="1.2"
              strokeDasharray="3 5"
              opacity="0.52"
            />
            <defs>
              <linearGradient id="faqWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.22" />
                <stop offset="50%" stopColor="#FFC107" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FF8C00" stopOpacity="0.25" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 – EXPLORE FAQ CATEGORIES (8 Cards in 4 x 2 Grid)
          ===================================================================== */}
      <section className="flt-faq-categories-section" aria-label="Explore FAQ Categories">
        <div className="container flt-faq-inner">
          <ScrollReveal animation="fade-up">
            <div className="flt-faq-section-heading-wrap">
              <span className="flt-faq-heading-rule" aria-hidden="true" />
              <h2 className="flt-faq-section-heading">
                Explore <span className="flt-faq-gold-accent">FAQ Categories</span>
              </h2>
              <span className="flt-faq-heading-rule" aria-hidden="true" />
            </div>
          </ScrollReveal>

          <div className="flt-faq-cards-grid">
            {categoryData.faqCategories.map((cat, idx) => {
              const meta = FAQ_CARD_META[idx] || FAQ_CARD_META[0]
              const { Illustration } = meta
              const isSelected = activeCategoryIndex === idx

              return (
                <ScrollReveal key={cat} animation="fade-up" delay={idx * 40}>
                  <TiltCard maxTilt={4} scale={1.015} className="flt-faq-card-tilt">
                    <button
                      type="button"
                      className={`flt-faq-category-card${isSelected ? ' is-selected' : ''}`}
                      onClick={() => handleCardSelect(cat, idx)}
                      aria-label={`View FAQ details for ${cat.replace('.', '')}`}
                    >
                      <div className="flt-faq-card-media">
                        <Illustration />
                      </div>
                      <div className="flt-faq-card-footer">
                        <h3 className="flt-faq-card-title">{cat}</h3>
                        <span className="flt-faq-card-arrow-btn" aria-hidden="true">
                          <ArrowRight size={17} />
                        </span>
                      </div>
                    </button>
                  </TiltCard>
                </ScrollReveal>
              )
            })}
          </div>

          {/* Preserved FAQ Search, Category Filter & Accordion Explorer */}
          <div className="flt-faq-explorer-panel">
            <div className="flt-faq-explorer-top">
              <div className="flt-faq-search-wrap">
                <Search size={16} className="flt-faq-search-icon" aria-hidden="true" />
                <input
                  type="text"
                  placeholder="Filter FAQ categories by topic (e.g. AI, Website, Cloud)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flt-faq-search-input"
                  aria-label="Filter FAQ categories by topic"
                />
              </div>

              <div className="flt-faq-action-row">
                <Link to="/resources" className="flt-faq-btn-outline">
                  <ArrowLeft size={15} aria-hidden="true" />
                  <span>Back to Resources</span>
                </Link>
                <Link to="/contact" className="flt-faq-btn-primary">
                  <span>Speak with Our Team</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="flt-faq-accordion-list">
              {(searchQuery.trim()
                ? filteredCategories
                : filteredCategories.filter(({ idx }) => idx === activeCategoryIndex)
              ).map(({ cat, idx }) => {
                const isOpen = Boolean(expandedMap[idx])
                const meta = FAQ_CARD_META[idx] || FAQ_CARD_META[0]
                return (
                  <div key={cat} className="flt-faq-accordion-item">
                    <button
                      type="button"
                      className="flt-faq-accordion-trigger"
                      onClick={() => toggleAccordion(idx)}
                      aria-expanded={isOpen}
                    >
                      <span className="flt-faq-accordion-title">
                        {idx + 1}. {cat}
                      </span>
                      <span className="flt-faq-accordion-meta">
                        <span className="flt-faq-cat-badge">Category 0{idx + 1}</span>
                        <ChevronDown
                          size={18}
                          className={`flt-faq-chevron${isOpen ? ' is-open' : ''}`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="flt-faq-accordion-body">
                        <div className="flt-faq-status-row">
                          <Clock size={16} className="flt-faq-status-icon" aria-hidden="true" />
                          <span>
                            Questions and answers will be added soon. Verified responses for{' '}
                            <strong>{cat.replace('.', '')}</strong> are currently being
                            prepared to ensure complete policy and technical accuracy.
                          </span>
                        </div>
                        <div className="flt-faq-accordion-links">
                          <Link to={meta.route} className="flt-faq-inline-link">
                            <span>{meta.cta}</span>
                            <ArrowRight size={14} aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}

              {filteredCategories.length === 0 && (
                <div className="flt-faq-empty-msg">
                  No FAQ categories match &ldquo;{searchQuery}&rdquo;. Try another keyword
                  or{' '}
                  <Link to="/contact" className="flt-faq-inline-link">
                    Contact Our Team
                  </Link>
                  .
                </div>
              )}
            </div>

            <div className="flt-faq-related-strip" aria-label="Related Resource Categories">
              <span className="flt-faq-related-label">More Knowledge:</span>
              <div className="flt-faq-related-links">
                {relatedCategories.map((rel) => (
                  <Link key={rel.id} to={rel.route} className="flt-faq-related-pill">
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
          SECTION 3 – BOTTOM KNOWLEDGE & FAQ ILLUSTRATION
          ===================================================================== */}
      <section
        className="flt-faq-bottom-visual-section"
        aria-label="Knowledge and FAQ Visual"
      >
        <div className="container flt-faq-inner">
          <ScrollReveal animation="scale-up">
            <div className="flt-faq-bottom-visual-wrap">
              <FaqsBottomBookIllustration />
            </div>
          </ScrollReveal>
        </div>

        {/* Golden Dotted Wave Pattern Along Bottom */}
        <div className="flt-faq-bottom-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none">
            <path
              d="M0 68 C260 18, 520 96, 800 52 C1080 8, 1280 88, 1440 40"
              stroke="url(#faqBotWave)"
              strokeWidth="2"
              opacity="0.7"
            />
            <path
              d="M0 84 C310 36, 560 102, 880 62 C1160 24, 1320 90, 1440 62"
              stroke="url(#faqBotWave)"
              strokeWidth="1.3"
              strokeDasharray="3 5"
              opacity="0.55"
            />
            <defs>
              <linearGradient id="faqBotWave" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.25" />
                <stop offset="50%" stopColor="#FFC107" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.25" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>

      <CardDetailModal
        isOpen={Boolean(modalFaq)}
        onClose={() => setModalFaq(null)}
        data={modalFaq}
      />
    </div>
  )
}

export default Faqs
