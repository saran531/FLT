import { Code2, Globe, Laptop, Zap } from 'lucide-react'
import ServiceDetailLayout from '../../components/services/ServiceDetailLayout'
import { SERVICES_DATA } from '../../data/servicesData'

function WebsiteApplicationDevelopment() {
  const service = SERVICES_DATA.find(
    (s) => s.id === 'website-application-development'
  )

  const visualContent = (
    <>
      <div className="flt-detail-visual-header">
        <span className="flt-detail-visual-title">
          <Code2 size={20} color="#FF6B00" />
          <span>Web &amp; Application Architecture</span>
        </span>
        <span className="flt-services-badge">Full-Stack</span>
      </div>

      {/* Browser Mockup Frame */}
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#FF5F56' }}></div>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#FFBD2E' }}></div>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#27C93F' }}></div>
          <span style={{ fontSize: '0.75rem', color: '#888', marginLeft: '10px', fontFamily: 'monospace' }}>
            https://yourbusiness.com
          </span>
        </div>

        <div
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '8px',
            padding: '14px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--color-golden-yellow)' }}>
              Modern Responsive UI
            </span>
            <span style={{ fontSize: '0.72rem', background: 'rgba(255, 107, 0, 0.3)', color: '#FFA066', padding: '2px 8px', borderRadius: '999px' }}>
              Performance 99+
            </span>
          </div>
          <p style={{ fontSize: '0.78rem', color: '#B5B5B5', margin: 0, lineHeight: 1.4 }}>
            Tailored digital platforms built for seamless interaction, fast page loads, and intuitive user experiences.
          </p>
        </div>
      </div>

      {/* Highlights Bar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginTop: '4px' }}>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Laptop size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Desktop &amp; Mobile</span>
        </div>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Zap size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Optimised Speed</span>
        </div>
      </div>
    </>
  )

  return (
    <ServiceDetailLayout
      service={service}
      visualContent={visualContent}
      offeringIcon={Globe}
    />
  )
}

export default WebsiteApplicationDevelopment
