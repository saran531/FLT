import { ShieldCheck, Cloud, Mail, Lock } from 'lucide-react'
import ServiceDetailLayout from '../../components/services/ServiceDetailLayout'
import { SERVICES_DATA } from '../../data/servicesData'

function CloudEmailSecurity() {
  const service = SERVICES_DATA.find((s) => s.id === 'cloud-email-security')

  const visualContent = (
    <>
      <div className="flt-detail-visual-header">
        <span className="flt-detail-visual-title">
          <ShieldCheck size={20} color="#FF6B00" />
          <span>Secure Digital Workplace</span>
        </span>
        <span className="flt-services-badge">Cloud &amp; Security</span>
      </div>

      {/* Cloud & Security Architecture Mockup */}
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
          <span style={{ fontSize: '0.82rem', fontWeight: 800 }}>Workplace Ecosystem</span>
          <span style={{ fontSize: '0.72rem', background: 'rgba(255, 193, 7, 0.2)', color: 'var(--color-golden-yellow)', padding: '2px 8px', borderRadius: '4px' }}>
            Encrypted • Protected
          </span>
        </div>

        {/* Integration Items */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Mail size={16} color="#FF6B00" />
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700 }}>Business Email</div>
              <div style={{ fontSize: '0.68rem', color: '#888' }}>M365 &amp; Google Workspace</div>
            </div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Lock size={16} color="#FFC107" />
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700 }}>Endpoint Security</div>
              <div style={{ fontSize: '0.68rem', color: '#888' }}>Partner Integrations</div>
            </div>
          </div>
        </div>

        <div style={{ fontSize: '0.76rem', color: '#B5B5B5', lineHeight: 1.4, margin: 0 }}>
          Organised digital workspaces with professional communication channels and responsible security protocols.
        </div>
      </div>

      {/* Feature Badges */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginTop: '4px' }}>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Cloud size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Cloud Collaboration</span>
        </div>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShieldCheck size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Security Protocols</span>
        </div>
      </div>
    </>
  )

  return (
    <ServiceDetailLayout
      service={service}
      visualContent={visualContent}
      offeringIcon={ShieldCheck}
    />
  )
}

export default CloudEmailSecurity
