import { Rocket, Sparkles, Zap } from 'lucide-react'
import IndustryDetailLayout from '../../components/industries/IndustryDetailLayout'
import { INDUSTRIES_DATA } from '../../data/industriesData'

function Startups() {
  const industry = INDUSTRIES_DATA.find((item) => item.id === 'startups')

  const visualContent = (
    <>
      <div className="flt-ind-visual-header">
        <span className="flt-ind-visual-title">
          <Rocket size={20} color="#FF6B00" />
          <span>Startup Launchpad</span>
        </span>
        <span className="flt-industries-badge">0 → 1 Launch</span>
      </div>

      {/* Startup MVP Launchpad Console */}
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
          <span style={{ fontSize: '0.82rem', fontWeight: 800 }}>Digital Launch Checklist</span>
          <span style={{ fontSize: '0.72rem', background: 'rgba(39, 201, 63, 0.2)', color: '#27C93F', padding: '2px 8px', borderRadius: '4px' }}>
            Ready for Market
          </span>
        </div>

        {/* Milestones */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 12px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.78rem', color: '#B5B5B5' }}>Brand Identity &amp; Logo</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-golden-yellow)', fontWeight: 700 }}>Established</span>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 12px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.78rem', color: '#B5B5B5' }}>Startup Website &amp; Domain</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-golden-yellow)', fontWeight: 700 }}>Live &amp; Secure</span>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 12px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.78rem', color: '#B5B5B5' }}>Professional Email &amp; Tools</span>
            <span style={{ fontSize: '0.75rem', color: '#27C93F', fontWeight: 700 }}>Configured</span>
          </div>
        </div>

        <div style={{ fontSize: '0.76rem', color: '#888', lineHeight: 1.4, margin: 0 }}>
          Practical digital solutions engineered for early-stage momentum and sustainable growth.
        </div>
      </div>

      {/* Feature Badges */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginTop: '4px' }}>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Fast Go-to-Market</span>
        </div>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Zap size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>AI-Powered Setup</span>
        </div>
      </div>
    </>
  )

  return (
    <IndustryDetailLayout
      industry={industry}
      visualContent={visualContent}
      solutionIcon={Rocket}
    />
  )
}

export default Startups
