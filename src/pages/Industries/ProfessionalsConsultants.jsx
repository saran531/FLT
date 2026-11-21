import { UserCheck, Globe, Award } from 'lucide-react'
import IndustryDetailLayout from '../../components/industries/IndustryDetailLayout'
import { INDUSTRIES_DATA } from '../../data/industriesData'

function ProfessionalsConsultants() {
  const industry = INDUSTRIES_DATA.find((item) => item.id === 'professionals-consultants')

  const visualContent = (
    <>
      <div className="flt-ind-visual-header">
        <span className="flt-ind-visual-title">
          <UserCheck size={20} color="#FF6B00" />
          <span>Professional Identity &amp; Brand</span>
        </span>
        <span className="flt-industries-badge">Authority</span>
      </div>

      {/* Consultant Brand Profile Mockup */}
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
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: 'var(--gradient-brand)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '0.85rem',
              }}
            >
              PRO
            </div>
            <div>
              <div style={{ fontSize: '0.88rem', fontWeight: 800 }}>Consultant Brand Profile</div>
              <div style={{ fontSize: '0.72rem', color: '#888' }}>Verified Digital Portfolio</div>
            </div>
          </div>
          <span style={{ fontSize: '0.72rem', color: 'var(--color-golden-yellow)', border: '1px solid rgba(255,193,7,0.3)', padding: '2px 8px', borderRadius: '999px' }}>
            Credibility
          </span>
        </div>

        <div
          style={{
            background: 'rgba(255, 255, 255, 0.04)',
            borderRadius: '8px',
            padding: '12px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          <div style={{ fontSize: '0.74rem', color: '#888' }}>Digital Touchpoints</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--color-golden-yellow)', fontWeight: 700 }}>
            Personal Website • Thought Leadership • Portfolio Showcase
          </div>
        </div>

        <div style={{ fontSize: '0.76rem', color: '#B5B5B5', lineHeight: 1.4, margin: 0 }}>
          Helping independent professionals communicate high-value expertise and win more opportunities.
        </div>
      </div>

      {/* Feature Badges */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginTop: '4px' }}>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Globe size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Personal Websites</span>
        </div>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Award size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Market Credibility</span>
        </div>
      </div>
    </>
  )

  return (
    <IndustryDetailLayout
      industry={industry}
      visualContent={visualContent}
      solutionIcon={UserCheck}
    />
  )
}

export default ProfessionalsConsultants
