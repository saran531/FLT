import { Cpu, Workflow, ArrowRight, RefreshCw } from 'lucide-react'
import ServiceDetailLayout from '../../components/services/ServiceDetailLayout'
import { SERVICES_DATA } from '../../data/servicesData'

function BusinessAutomation() {
  const service = SERVICES_DATA.find((s) => s.id === 'business-automation')

  const visualContent = (
    <>
      <div className="flt-detail-visual-header">
        <span className="flt-detail-visual-title">
          <Cpu size={20} color="#FF6B00" />
          <span>Workflow Automation Engine</span>
        </span>
        <span className="flt-services-badge">Operational Flow</span>
      </div>

      {/* Workflow Diagram Mockup */}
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
          <span style={{ fontSize: '0.82rem', fontWeight: 800 }}>Standard Operating Procedures</span>
          <span style={{ fontSize: '0.72rem', background: 'rgba(39, 201, 63, 0.2)', color: '#27C93F', padding: '2px 8px', borderRadius: '4px' }}>
            Digitised
          </span>
        </div>

        {/* 3 Step Visual Automation Chain */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
          <div style={{ flex: 1, background: 'rgba(255,255,255,0.06)', padding: '10px 8px', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.68rem', color: '#888' }}>Trigger</div>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-golden-yellow)' }}>Inquiry/Task</div>
          </div>
          <ArrowRight size={14} color="#FF6B00" />
          <div style={{ flex: 1, background: 'rgba(255,255,255,0.06)', padding: '10px 8px', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.68rem', color: '#888' }}>Process</div>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-primary-orange)' }}>Auto-Sync</div>
          </div>
          <ArrowRight size={14} color="#FF6B00" />
          <div style={{ flex: 1, background: 'rgba(255,255,255,0.06)', padding: '10px 8px', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.68rem', color: '#888' }}>Outcome</div>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#27C93F' }}>Completed</div>
          </div>
        </div>

        <div style={{ fontSize: '0.76rem', color: '#B5B5B5', lineHeight: 1.4, margin: 0 }}>
          Removing repetitive manual overhead, streamlining cross-system communication, and enhancing operational visibility.
        </div>
      </div>

      {/* Feature Badges */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginTop: '4px' }}>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Workflow size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Structured SOPs</span>
        </div>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <RefreshCw size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Reduced Manual Effort</span>
        </div>
      </div>
    </>
  )

  return (
    <ServiceDetailLayout
      service={service}
      visualContent={visualContent}
      offeringIcon={Cpu}
    />
  )
}

export default BusinessAutomation
