import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  HelpCircle,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Clock,
  Search,
  CheckCircle2,
  Code2,
  Bot,
  TrendingUp,
  Palette,
  Cpu,
  ShieldCheck,
  GraduationCap,
  MessageSquare,
} from 'lucide-react'
import { RESOURCE_CATEGORIES } from '../../../data/resourcesData'
import '../../../styles/resources.css'

function Faqs() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')

  const categoryData = RESOURCE_CATEGORIES.find((c) => c.id === 'faqs')

  const faqCategoryIcons = [
    Code2,
    Bot,
    TrendingUp,
    Palette,
    Cpu,
    ShieldCheck,
    GraduationCap,
    MessageSquare,
  ]

  const filteredCategories = categoryData.faqCategories.filter((cat) =>
    cat.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const relatedCategories = RESOURCE_CATEGORIES.filter(
    (c) => c.id !== 'faqs'
  ).slice(0, 3)

  return (
    <div className="flt-resources-page">
      {/* =====================================================================
          HERO SECTION
          ===================================================================== */}
      <section className="flt-res-hero" aria-label="FAQs Hero">
        <div className="container">
          <nav className="flt-res-breadcrumbs" aria-label="Breadcrumbs">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/resources">Resources</Link>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--color-primary-text)' }}>FAQs</span>
          </nav>

          <div className="flt-res-hero-grid">
            <div className="flt-res-hero-content">
              <div className="flt-res-badge">
                <span className="flt-res-badge-dot"></span>
                <span>Category 05</span>
              </div>

              <h1 className="flt-res-hero-title">
                Frequently Asked Questions
              </h1>

              <div className="flt-res-hero-heading">
                {categoryData.heading}
              </div>

              <p className="flt-res-hero-desc">
                {categoryData.content}
              </p>

              <div className="flt-res-hero-actions">
                <Link to="/resources" className="flt-res-btn-secondary">
                  <ArrowLeft size={16} />
                  <span>Back to Resources</span>
                </Link>
                <Link to="/contact" className="flt-res-btn-primary">
                  <span>Speak with Our Team</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>

            {/* Visual Box */}
            <div className="flt-res-visual-box">
              <div className="flt-res-visual-header">
                <span className="flt-res-visual-title">
                  <HelpCircle size={20} color="#FF6B00" />
                  <span>Inquiry &amp; Support Matrix</span>
                </span>
                <span className="flt-res-badge">8 Categories</span>
              </div>

              <div style={{ background: 'var(--color-dark-bg)', borderRadius: '14px', padding: '16px', color: 'white', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 800 }}>Transparency &amp; Clarity</span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--color-golden-yellow)' }}>Verified Answers</span>
                </div>
                <p style={{ fontSize: '0.78rem', color: '#B5B5B5', margin: 0, lineHeight: 1.5 }}>
                  We are organizing verified answers across eight service domains to address onboarding, technical integration, and delivery expectations.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MessageSquare size={18} color="#FF6B00" />
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Engagement FAQ</span>
                </div>
                <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={18} color="#FF6B00" />
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Reliable Information</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FAQ CATEGORIES & ACCORDION STRUCTURE
          ===================================================================== */}
      <section className="flt-res-section" aria-label="FAQ Categories">
        <div className="container">
          <div className="flt-res-header">
            <div className="flt-res-badge">
              <span className="flt-res-badge-dot"></span>
              <span>Organised Domains</span>
            </div>
            <h2 className="flt-res-title">
              Explore FAQs by <span className="flt-text-gradient">Category.</span>
            </h2>
            <p className="flt-res-intro-text">
              Browse questions and answers organized across our eight service disciplines.
            </p>
          </div>

          {/* Search Bar */}
          <div style={{ maxWidth: '640px', margin: '0 auto 36px', position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#888' }} />
            <input
              type="text"
              placeholder="Filter FAQ categories by topic (e.g. AI, Website, Cloud)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 18px 12px 46px',
                borderRadius: 'var(--radius-pill)',
                border: '1.5px solid var(--color-border)',
                background: 'var(--color-white)',
                fontSize: '0.92rem',
                outline: 'none',
                boxShadow: 'var(--shadow-sm)',
              }}
            />
          </div>

          {/* Category Tabs for Fast Navigation */}
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '36px' }}>
            {categoryData.faqCategories.map((cat, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveCategoryIndex(idx)}
                style={{
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-pill)',
                  border: activeCategoryIndex === idx ? '1.5px solid var(--color-primary-orange)' : '1px solid var(--color-border)',
                  background: activeCategoryIndex === idx ? 'var(--color-primary-orange)' : 'var(--color-white)',
                  color: activeCategoryIndex === idx ? 'white' : 'var(--color-primary-text)',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.18s ease',
                  boxShadow: activeCategoryIndex === idx ? 'var(--shadow-cta)' : 'var(--shadow-sm)',
                }}
              >
                {cat.replace('.', '')}
              </button>
            ))}
          </div>

          {/* FAQ Category Blocks */}
          <div className="flt-faqs-container">
            {filteredCategories.map((cat, idx) => {
              const IconComp = faqCategoryIcons[idx % faqCategoryIcons.length]
              return (
                <div key={idx} className="flt-faqs-cat-block">
                  <div className="flt-faqs-cat-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div className="flt-res-topic-icon" style={{ width: '38px', height: '38px' }}>
                        <IconComp size={20} />
                      </div>
                      <h3 className="flt-faqs-cat-title">
                        {idx + 1}. {cat}
                      </h3>
                    </div>
                    <span className="flt-res-badge" style={{ fontSize: '0.72rem' }}>
                      Category 0{idx + 1}
                    </span>
                  </div>

                  <div className="flt-faqs-cat-state">
                    <Clock size={18} color="#FF6B00" style={{ flexShrink: 0 }} />
                    <span>
                      Questions and answers will be added soon. Verified responses for <strong>{cat.replace('.', '')}</strong> are currently being prepared to ensure complete policy and technical accuracy.
                    </span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Direct Help Callout Bar */}
          <div
            style={{
              maxWidth: '920px',
              margin: '40px auto 0',
              padding: '24px 28px',
              background: 'var(--color-surface-subtle)',
              border: '1.5px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px',
            }}
          >
            <div>
              <div style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--color-primary-text)' }}>
                Have a specific question right now?
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--color-secondary-text)' }}>
                Our team is happy to discuss your business requirements and provide direct answers.
              </div>
            </div>
            <Link to="/contact" className="flt-res-btn-primary">
              <span>Contact Our Team</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          RELATED RESOURCE CATEGORIES
          ===================================================================== */}
      <section className="flt-res-section flt-res-section--subtle" aria-label="Related Resources">
        <div className="container">
          <div className="flt-res-header">
            <div className="flt-res-badge">
              <span className="flt-res-badge-dot"></span>
              <span>More Knowledge</span>
            </div>
            <h2 className="flt-res-title">
              Related <span className="flt-text-gradient">Categories.</span>
            </h2>
          </div>

          <div className="flt-res-related-grid">
            {relatedCategories.map((rel) => (
              <div key={rel.id} className="flt-res-related-card">
                <span className="flt-res-cat-num">{rel.number}</span>
                <h3 className="flt-res-related-title">{rel.title}</h3>
                <div className="flt-res-related-heading">{rel.heading}</div>
                <p style={{ fontSize: '0.88rem', color: 'var(--color-secondary-text)' }}>
                  {rel.content}
                </p>
                <Link to={rel.route} className="flt-res-related-link">
                  <span>Explore Category</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Faqs
