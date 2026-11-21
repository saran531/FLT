import { Building, Layers, Cpu } from 'lucide-react'
import IndustryDetailLayout from '../../components/industries/IndustryDetailLayout'
import { INDUSTRIES_DATA } from '../../data/industriesData'

function OrganisationsEnterprises() {
  const industry = INDUSTRIES_DATA.find((item) => item.id === 'organisations-enterprises')

  const visualContent = (
    <>
      <div className="flt-ind-visual-header">
        <span className="flt-ind-visual-title">
          <Building size={20} color="#FF6B00" />
          <span>Enterprise Transformation Architecture</span>
        </span>
        <span className="flt-industries-badge">Integrated Scale</span>
      </div>

      {/* Enterprise Architecture Dashboard */}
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
          <span style={{ fontSize: '0.82rem', fontWeight: 800 }}>Transformation Matrix</span>
          <span style={{ fontSize: '0.72rem', color: 'var(--color-golden-yellow)' }}>Enterprise Scale</span>
        </div>

        {/* 4 Pillars Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '0.7rem', color: '#888' }}>Digital Platforms</span>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-golden-yellow)' }}>Unified Portals</span>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '0.7rem', color: '#888' }}>Process Automation</span>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-primary-orange)' }}>SOPs &amp; Workflows</span>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '0.7rem', color: '#888' }}>Cloud Collaboration</span>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#27C93F' }}>Secure M365/Google</span>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '0.7rem', color: '#888' }}>Capability Building</span>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#FFFFFF' }}>Corporate Training</span>
          </div>
        </div>

        <div style={{ fontSize: '0.76rem', color: '#B5B5B5', lineHeight: 1.4, margin: 0 }}>
          Integrated technology solutions, structured process refinement, and continuous organizational enablement.
        </div>
      </div>

      {/* Feature Badges */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginTop: '4px' }}>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Cpu size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Enterprise AI</span>
        </div>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Layers size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Process Consulting</span>
        </div>
      </div>
    </>
  )

  return (
    <IndustryDetailLayout
      industry={industry}
      visualContent={visualContent}
      solutionIcon={Building}
    />
  )
}

export default OrganisationsEnterprises
