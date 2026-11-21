import { Bot, Sparkles, Cpu, Zap, Workflow } from 'lucide-react'
import ServiceDetailLayout from '../../components/services/ServiceDetailLayout'
import { SERVICES_DATA } from '../../data/servicesData'

function AiBusinessSolutions() {
  const service = SERVICES_DATA.find((s) => s.id === 'ai-business-solutions')

  const visualContent = (
    <>
      <div className="flt-detail-visual-header">
        <span className="flt-detail-visual-title">
          <Bot size={20} color="#FF6B00" />
          <span>Intelligent AI Workflows</span>
        </span>
        <span className="flt-services-badge">Applied AI</span>
      </div>

      {/* AI Assistant Console Simulation */}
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={16} color="var(--color-golden-yellow)" />
            <span style={{ fontSize: '0.82rem', fontWeight: 800 }}>Business AI Agent</span>
          </div>
          <span style={{ fontSize: '0.7rem', color: '#888', background: 'rgba(255,255,255,0.08)', padding: '2px 8px', borderRadius: '4px' }}>
            Active • Low Latency
          </span>
        </div>

        {/* Prompt / Workflow Box */}
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.04)',
            borderRadius: '8px',
            padding: '12px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ fontSize: '0.78rem', color: '#B5B5B5' }}>
            Query: &ldquo;Analyze monthly recurring tasks and synthesize automated report summaries.&rdquo;
          </div>
          <div
            style={{
              padding: '8px 12px',
              borderRadius: '6px',
              background: 'rgba(255, 107, 0, 0.15)',
              border: '1px solid rgba(255, 107, 0, 0.3)',
              fontSize: '0.78rem',
              color: 'var(--color-golden-yellow)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Zap size={14} />
            <span>Workflow automated: 4.5 hours saved per operational cycle</span>
          </div>
        </div>
      </div>

      {/* Feature Badges */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginTop: '4px' }}>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Cpu size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Practical Adoption</span>
        </div>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Workflow size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Smart Assistants</span>
        </div>
      </div>
    </>
  )

  return (
    <ServiceDetailLayout
      service={service}
      visualContent={visualContent}
      offeringIcon={Bot}
    />
  )
}

export default AiBusinessSolutions
