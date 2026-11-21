import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Globe,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Clock,
  Sparkles,
  Search,
  Cpu,
  Layers,
  ShieldCheck,
  Laptop,
  CheckCircle2,
} from 'lucide-react'
import { RESOURCE_CATEGORIES } from '../../../data/resourcesData'
import '../../../styles/resources.css'

function TechnologyInsights() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const categoryData = RESOURCE_CATEGORIES.find(
    (c) => c.id === 'technology-insights'
  )

  const topicIcons = [Cpu, Laptop, Globe, Layers, ShieldCheck, Sparkles]

  const filteredTopics = categoryData.topics.filter((topic) => {
    const matchesSearch = topic.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = activeFilter === 'All' || topic.toLowerCase().includes(activeFilter.toLowerCase())
    return matchesSearch && matchesFilter
  })

  const relatedCategories = RESOURCE_CATEGORIES.filter(
    (c) => c.id !== 'technology-insights'
  ).slice(0, 3)

  return (
    <div className="flt-resources-page">
      {/* =====================================================================
          HERO SECTION
          ===================================================================== */}
      <section className="flt-res-hero" aria-label="Technology Insights Hero">
        <div className="container">
          <nav className="flt-res-breadcrumbs" aria-label="Breadcrumbs">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/resources">Resources</Link>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--color-primary-text)' }}>Technology Insights</span>
          </nav>

          <div className="flt-res-hero-grid">
            <div className="flt-res-hero-content">
              <div className="flt-res-badge">
                <span className="flt-res-badge-dot"></span>
                <span>Category 01</span>
              </div>

              <h1 className="flt-res-hero-title">
                Technology Insights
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
                <Link to="/request-consultation" className="flt-res-btn-primary">
                  <span>Consult with Tech Advisors</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>

            {/* Visual Box */}
            <div className="flt-res-visual-box">
              <div className="flt-res-visual-header">
                <span className="flt-res-visual-title">
                  <Globe size={20} color="#FF6B00" />
                  <span>Tech Advisory Matrix</span>
                </span>
                <span className="flt-res-badge">Editorial Hub</span>
              </div>

              <div style={{ background: 'var(--color-dark-bg)', borderRadius: '14px', padding: '16px', color: 'white', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 800 }}>Decision Framework</span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--color-golden-yellow)' }}>Informed Adoption</span>
                </div>
                <p style={{ fontSize: '0.78rem', color: '#B5B5B5', margin: 0, lineHeight: 1.5 }}>
                  Practical evaluations of platforms, cloud infrastructure, and software paradigms to ensure technology aligns with business sustainability.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ShieldCheck size={18} color="#FF6B00" />
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Security Awareness</span>
                </div>
                <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Layers size={18} color="#FF6B00" />
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Cloud Strategy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          TOPICS & EDITORIAL SECTION
          ===================================================================== */}
      <section className="flt-res-section" aria-label="Suggested Topics">
        <div className="container">
          <div className="flt-res-header">
            <div className="flt-res-badge">
              <span className="flt-res-badge-dot"></span>
              <span>Curated Knowledge</span>
            </div>
            <h2 className="flt-res-title">
              Suggested <span className="flt-text-gradient">Topics.</span>
            </h2>
            <p className="flt-res-intro-text">
              Key domains explored by our analysts to provide practical technology guidance.
            </p>
          </div>

          {/* Search & Filter Toolbar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
            <div style={{ position: 'relative', minWidth: '280px', flex: 1, maxWidth: '420px' }}>
              <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#888' }} />
              <input
                type="text"
                placeholder="Search technology topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px 10px 40px',
                  borderRadius: 'var(--radius-pill)',
                  border: '1.5px solid var(--color-border)',
                  background: 'var(--color-white)',
                  fontSize: '0.9rem',
                  outline: 'none',
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {['All', 'Cloud', 'Digital', 'Security'].map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 'var(--radius-pill)',
                    border: activeFilter === filter ? '1.5px solid var(--color-primary-orange)' : '1px solid var(--color-border)',
                    background: activeFilter === filter ? 'var(--color-primary-orange)' : 'var(--color-white)',
                    color: activeFilter === filter ? 'white' : 'var(--color-primary-text)',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="flt-res-topics-grid">
            {filteredTopics.map((topic, idx) => {
              const IconComponent = topicIcons[idx % topicIcons.length]
              return (
                <div key={idx} className="flt-res-topic-card">
                  <div className="flt-res-topic-top">
                    <div className="flt-res-topic-icon">
                      <IconComponent size={22} />
                    </div>
                    <span className="flt-res-cat-num">0{idx + 1}</span>
                  </div>

                  <h3 className="flt-res-topic-name">{topic}</h3>

                  <div className="flt-res-topic-status">
                    <Clock size={13} />
                    <span>Insights Coming Soon</span>
                  </div>
                </div>
              )
            })}
          </div>

          <div
            style={{
              marginTop: '40px',
              padding: '24px',
              background: 'var(--color-surface-subtle)',
              border: '1.5px dashed var(--color-border-strong)',
              borderRadius: 'var(--radius-lg)',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            <CheckCircle2 size={24} color="#FF6B00" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '0.9rem', color: 'var(--color-secondary-text)', lineHeight: 1.5 }}>
              Editorial Notice: Only verified and approved articles are published. Detailed publications for the above topics are currently under editorial review.
            </span>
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
              <span>Explore More</span>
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

export default TechnologyInsights
