import { Building2, Workflow, Cloud } from 'lucide-react'
import IndustryDetailLayout from '../../components/industries/IndustryDetailLayout'
import { INDUSTRIES_DATA } from '../../data/industriesData'

function SmallMediumBusinesses() {
  const industry = INDUSTRIES_DATA.find((item) => item.id === 'small-medium-businesses')

  const visualContent = (
    <>
      <div className="flt-ind-visual-header">
        <span className="flt-ind-visual-title">
          <Building2 size={20} color="#FF6B00" />
          <span>SME Growth Operations Hub</span>
        </span>
        <span className="flt-industries-badge">Scale &amp; Automate</span>
      </div>

      {/* SME Operations Dashboard */}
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
          <span style={{ fontSize: '0.82rem', fontWeight: 800 }}>Operational Performance</span>
          <span style={{ fontSize: '0.72rem', color: 'var(--color-golden-yellow)' }}>Integrated Systems</span>
        </div>

        {/* 3 Metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px 8px', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.68rem', color: '#888' }}>Process Speed</div>
            <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-golden-yellow)' }}>+60%</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px 8px', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.68rem', color: '#888' }}>SEO Visibility</div>
            <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-primary-orange)' }}>Growth</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px 8px', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.68rem', color: '#888' }}>Collaboration</div>
            <div style={{ fontSize: '1rem', fontWeight: 800, color: '#27C93F' }}>Active</div>
          </div>
        </div>

        <div style={{ fontSize: '0.76rem', color: '#B5B5B5', lineHeight: 1.4, margin: 0 }}>
          Strengthening operational consistency, automating routine workflows, and enhancing online market visibility.
        </div>
      </div>

      {/* Feature Badges */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginTop: '4px' }}>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Workflow size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Workflow SOPs</span>
        </div>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Cloud size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Cloud Collaboration</span>
        </div>
      </div>
    </>
  )

  return (
    <IndustryDetailLayout
      industry={industry}
      visualContent={visualContent}
      solutionIcon={Building2}
    />
  )
}

export default SmallMediumBusinesses
