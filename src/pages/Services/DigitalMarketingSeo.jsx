import { TrendingUp, Search, Target, ArrowUpRight } from 'lucide-react'
import ServiceDetailLayout from '../../components/services/ServiceDetailLayout'
import { SERVICES_DATA } from '../../data/servicesData'

function DigitalMarketingSeo() {
  const service = SERVICES_DATA.find((s) => s.id === 'digital-marketing-seo')

  const visualContent = (
    <>
      <div className="flt-detail-visual-header">
        <span className="flt-detail-visual-title">
          <TrendingUp size={20} color="#FF6B00" />
          <span>SEO &amp; Growth Analytics</span>
        </span>
        <span className="flt-services-badge">Discoverability</span>
      </div>

      {/* Analytics Dashboard Mockup */}
      <div
        style={{
          background: 'var(--color-dark-bg)',
          borderRadius: '14px',
          padding: '16px',
          color: 'white',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.82rem', fontWeight: 800 }}>Search Visibility Index</span>
          <span style={{ fontSize: '0.75rem', color: '#27C93F', display: 'flex', alignItems: 'center', gap: '2px', fontWeight: 700 }}>
            +184% <ArrowUpRight size={14} />
          </span>
        </div>

        {/* Metrics Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px 8px', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.7rem', color: '#888' }}>Organic Reach</div>
            <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--color-golden-yellow)' }}>High</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px 8px', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.7rem', color: '#888' }}>Keyword Rank</div>
            <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--color-primary-orange)' }}>Top 3</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px 8px', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.7rem', color: '#888' }}>Enquiries</div>
            <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#27C93F' }}>Active</div>
          </div>
        </div>

        <div style={{ fontSize: '0.76rem', color: '#A5A5A5', lineHeight: 1.4, margin: 0 }}>
          Strategic SEO, local profile optimisation, and targeted campaign support driving sustained enquiry volume.
        </div>
      </div>

      {/* Feature Badges */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginTop: '4px' }}>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Search size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Local &amp; Global SEO</span>
        </div>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Target size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Target Audiences</span>
        </div>
      </div>
    </>
  )

  return (
    <ServiceDetailLayout
      service={service}
      visualContent={visualContent}
      offeringIcon={TrendingUp}
    />
  )
}

export default DigitalMarketingSeo
