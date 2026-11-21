import { GraduationCap, BookOpen, Bot } from 'lucide-react'
import IndustryDetailLayout from '../../components/industries/IndustryDetailLayout'
import { INDUSTRIES_DATA } from '../../data/industriesData'

function EducationalInstitutions() {
  const industry = INDUSTRIES_DATA.find((item) => item.id === 'educational-institutions')

  const visualContent = (
    <>
      <div className="flt-ind-visual-header">
        <span className="flt-ind-visual-title">
          <GraduationCap size={20} color="#FF6B00" />
          <span>Digital Learning &amp; Campus Portal</span>
        </span>
        <span className="flt-industries-badge">Education 4.0</span>
      </div>

      {/* Campus Portal Mockup */}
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
          <span style={{ fontSize: '0.82rem', fontWeight: 800 }}>Institutional Capability</span>
          <span style={{ fontSize: '0.72rem', color: '#27C93F' }}>Active Learning</span>
        </div>

        {/* Modules List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 12px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.78rem', color: '#B5B5B5' }}>AI &amp; Digital Skills Workshops</span>
            <span style={{ fontSize: '0.74rem', color: 'var(--color-golden-yellow)', fontWeight: 700 }}>Curriculum Ready</span>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 12px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.78rem', color: '#B5B5B5' }}>Institutional Web &amp; Brand Presence</span>
            <span style={{ fontSize: '0.74rem', color: 'var(--color-golden-yellow)', fontWeight: 700 }}>Engaging</span>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 12px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.78rem', color: '#B5B5B5' }}>Administrative Workflow Automation</span>
            <span style={{ fontSize: '0.74rem', color: '#27C93F', fontWeight: 700 }}>Streamlined</span>
          </div>
        </div>

        <div style={{ fontSize: '0.76rem', color: '#888', lineHeight: 1.4, margin: 0 }}>
          Equipping faculty, learners, and administrators with modern technological capabilities.
        </div>
      </div>

      {/* Feature Badges */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginTop: '4px' }}>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BookOpen size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>Digital Classrooms</span>
        </div>
        <div style={{ padding: '10px', background: 'var(--color-surface-subtle)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Bot size={18} color="#FF6B00" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-primary-text)' }}>AI Literacy Training</span>
        </div>
      </div>
    </>
  )

  return (
    <IndustryDetailLayout
      industry={industry}
      visualContent={visualContent}
      solutionIcon={GraduationCap}
    />
  )
}

export default EducationalInstitutions
