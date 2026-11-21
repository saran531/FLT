import { Palette, Sparkles, Layers } from 'lucide-react'
import ServiceDetailLayout from '../../components/services/ServiceDetailLayout'
import { SERVICES_DATA } from '../../data/servicesData'

function BrandingCreativeDesign() {
  const service = SERVICES_DATA.find((s) => s.id === 'branding-creative-design')

  const visualContent = (
    <>
      <div className="flt-detail-visual-header">
        <span className="flt-detail-visual-title">
          <Palette size={20} color="#FF6B00" />
          <span>Brand Identity System</span>
        </span>
        <span className="flt-services-badge">Visual Design</span>
      </div>

      {/* Brand Identity Mockup Board */}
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
          <span style={{ fontSize: '0.82rem', fontWeight: 800 }}>Cohesive Brand Kit</span>
          <span style={{ fontSize: '0.72rem', color: 'var(--color-golden-yellow)' }}>Style Guidelines</span>
        </div>

        {/* Color Palette Tokens Swatches */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <div style={{ flex: 1, height: '36px', borderRadius: '6px', background: '#FF6B00', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 800 }}>
            #FF6B00
          </div>
          <div style={{ flex: 1, height: '36px', borderRadius: '6px', background: '#FF8C00', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 800 }}>
            #FF8C00
          </div>
          <div style={{ flex: 1, height: '36px', borderRadius: '6px', background: '#FFC107', color: '#151515', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 800 }}>
            #FFC107
          </div>
          <div style={{ flex: 1, height: '36px', borderRadius: '6px', background: '#222222', border: '1px solid #444', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 800 }}>
            #222222
          </div>
        </div>

        <div style={{ background: 'rgba(255, 255, 255, 0.05)', padding: '10px 12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ fontSize: '0.74rem', color: '#888', marginBottom: '2px' }}>Visual Asset Cohesion</div>
          <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-golden-yellow)' }}>
            Logos • Brochures • Presentations • Social Creatives
          </div>
        </div>
      </div>

      {/* Feature Badges */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginTop: '4px' }}>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Memorable Impact</span>
        </div>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Layers size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Corporate &amp; Personal</span>
        </div>
      </div>
    </>
  )

  return (
    <ServiceDetailLayout
      service={service}
      visualContent={visualContent}
      offeringIcon={Palette}
    />
  )
}

export default BrandingCreativeDesign
