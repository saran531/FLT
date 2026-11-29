import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Sparkles,
  ArrowRight,
  BookOpen,
  Cpu,
  Laptop,
  Briefcase,
  Megaphone,
  Zap,
  Lightbulb,
  CheckCircle2,
  Users,
  UserCheck,
  Store,
  School,
  Globe,
  Compass,
  Target,
  Layers,
  Presentation,
  Rocket,
  Building2,
  TrendingUp,
  Check,
} from 'lucide-react'
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground'
import DigitalBlueprintGrid from '../../components/effects/DigitalBlueprintGrid'
import TiltCard from '../../components/effects/TiltCard'
import ScrollReveal from '../../components/effects/ScrollReveal'
import CinematicDivider from '../../components/effects/CinematicDivider'
import CardDetailModal from '../../components/effects/CardDetailModal'
import '../../styles/training.css'

// Section 2: Professional & Technology Training Areas
const trainingAreas = [
  {
    num: '01',
    title: 'Artificial Intelligence Awareness & Application',
    desc: 'Artificial Intelligence awareness and application.',
    icon: Cpu,
    tag: 'Emerging Tech'
  },
  {
    num: '02',
    title: 'Digital Productivity Tools',
    desc: 'Digital productivity tools.',
    icon: Laptop,
    tag: 'Productivity'
  },
  {
    num: '03',
    title: 'Business Technology Awareness',
    desc: 'Business technology awareness.',
    icon: Briefcase,
    tag: 'Strategy'
  },
  {
    num: '04',
    title: 'Digital Marketing Fundamentals',
    desc: 'Digital marketing fundamentals.',
    icon: Megaphone,
    tag: 'Marketing'
  },
  {
    num: '05',
    title: 'Business Process Automation',
    desc: 'Business process automation.',
    icon: Zap,
    tag: 'Automation'
  },
  {
    num: '06',
    title: 'Emerging Technology Awareness',
    desc: 'Emerging technology awareness.',
    icon: Lightbulb,
    tag: 'Innovation'
  }
]

// Section 3: Business Consulting Areas
const consultingAreas = [
  'Business process analysis.',
  'Digital transformation guidance.',
  'Business automation consulting.',
  'SOP development.',
  'Technology adoption consulting.',
  'Digital business visibility.',
  'Productivity improvement.'
]

// Section 4: Workshops & Institutional Programmes - Audiences
const audienceGroups = [
  {
    title: 'Students & Emerging Entrepreneurs',
    desc: 'Students and emerging entrepreneurs.',
    icon: Users
  },
  {
    title: 'Working Professionals',
    desc: 'Working professionals.',
    icon: UserCheck
  },
  {
    title: 'Business Owners',
    desc: 'Business owners.',
    icon: Store
  },
  {
    title: 'Educational Institutions',
    desc: 'Educational institutions.',
    icon: School
  },
  {
    title: 'Corporate Teams',
    desc: 'Corporate teams.',
    icon: Users
  },
  {
    title: 'Community & Professional Organisations',
    desc: 'Community and professional organisations.',
    icon: Globe
  }
]

// Section 5: Our Learning Approach - 5 Stages
const learningStages = [
  {
    step: '01',
    title: 'Understand the Audience',
    desc: 'Understand the audience and learning needs.',
    icon: Compass
  },
  {
    step: '02',
    title: 'Define Learning Objectives',
    desc: 'Define the learning objectives.',
    icon: Target
  },
  {
    step: '03',
    title: 'Design Relevant Content',
    desc: 'Design relevant content and activities.',
    icon: Layers
  },
  {
    step: '04',
    title: 'Deliver Interactive Learning',
    desc: 'Deliver interactive learning experiences.',
    icon: Presentation
  },
  {
    step: '05',
    title: 'Encourage Practical Application',
    desc: 'Encourage practical application and feedback.',
    icon: Rocket
  }
]

// Section 9: Consulting Practice Service Areas
const consultingPracticeAreas = [
  {
    num: '01',
    title: 'Business Process Analysis',
    desc: 'Comprehensive analysis of existing operational workflows to uncover inefficiencies, reduce process friction, and identify high-impact improvement opportunities.',
    icon: Compass,
  },
  {
    num: '02',
    title: 'Digital Transformation Guidance',
    desc: 'Strategic direction and modern digital roadmaps to help businesses navigate technology modernization with minimal operational disruption.',
    icon: Rocket,
  },
  {
    num: '03',
    title: 'Business Automation Consulting',
    desc: 'Targeted assessment of repetitive tasks to design and deploy automated digital processes that enhance organizational throughput.',
    icon: Zap,
  },
  {
    num: '04',
    title: 'SOP Development',
    desc: 'Developing structured, repeatable standard operating procedures that ensure operational consistency, smooth delegation, and team alignment.',
    icon: Layers,
  },
  {
    num: '05',
    title: 'Technology Adoption Consulting',
    desc: 'Hands-on guidance for introducing, testing, and adopting new software platforms, ensuring smooth team transition and full technology utilization.',
    icon: Cpu,
  },
  {
    num: '06',
    title: 'Digital Business Visibility',
    desc: 'Strategic consulting on establishing, improving, and sustaining a clear and credible digital presence across key customer channels.',
    icon: Globe,
  },
  {
    num: '07',
    title: 'Productivity Improvement',
    desc: 'Practical operational frameworks, tool recommendations, and feedback mechanisms designed to elevate everyday team and enterprise productivity.',
    icon: TrendingUp,
  },
]

function TrainingConsulting() {
  const [modalCard, setModalCard] = useState(null)
  return (
    <div className="flt-training-page">
      {/* ======================================================================
          SECTION 01: HERO BANNER (Digital Universe Experience)
          ====================================================================== */}
      <section className="flt-training-hero" aria-labelledby="training-hero-heading" style={{ position: 'relative', overflow: 'hidden' }}>
        <DigitalUniverseBackground variant="hero" nodeCount={36} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="flt-training-hero-grid">
            {/* Left: Content */}
            <ScrollReveal animation="fade-up" className="flt-training-hero-content">
              <div className="flt-train-badge">
                <Sparkles size={14} className="flt-train-badge-icon" aria-hidden="true" />
                <span>Knowledge &amp; Consulting</span>
              </div>

              <h1 id="training-hero-heading" className="flt-training-hero-headline">
                Knowledge Empowers People. <br />
                <span className="flt-train-gradient-text">Skills Transform Possibilities.</span>
              </h1>

              <p className="flt-training-hero-lead">
                The future belongs to those who continue to learn, adapt and innovate.
              </p>

              <p className="flt-training-hero-body">
                At Faithandlifetech, we believe that technology adoption begins with knowledge.
                Through training, workshops and business consulting, we help individuals and
                organisations strengthen their capabilities and prepare for emerging opportunities.
              </p>

              <div className="flt-training-hero-actions">
                <Link to="/request-consultation" className="flt-train-btn-primary">
                  <span>Enquire About Training</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <a href="#business-consulting" className="flt-train-btn-secondary">
                  <span>Explore Consulting</span>
                </a>
              </div>
            </ScrollReveal>

            {/* Right: Visual Composition */}
            <ScrollReveal animation="scale-up" delay={150} className="flt-training-hero-visual-wrapper" aria-hidden="true">
              <div className="flt-training-hero-visual-box">
                <div className="flt-training-hero-glow" />

                <div style={{ position: 'relative', width: '100%', height: '100%' }} role="region" aria-label="Training and Consulting Ecosystem Orbit">
                  {/* Static Ambient Orbit Rings */}
                  <svg
                    viewBox="0 0 440 440"
                    fill="none"
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'visible', pointerEvents: 'none', zIndex: 1 }}
                    aria-hidden="true"
                  >
                    <circle
                      cx="220"
                      cy="220"
                      r="146"
                      stroke="#FFC107"
                      strokeWidth="1.5"
                      strokeDasharray="4 6"
                      opacity="0.45"
                    />
                    <circle
                      cx="220"
                      cy="220"
                      r="98"
                      stroke="#FF6B00"
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                      opacity="0.35"
                    />
                  </svg>

                  {/* Rotating Orbital Track: Circuit Lines + 5 Orbit Nodes */}
                  <div className="flt-orbit-track">
                    <svg
                      viewBox="0 0 440 440"
                      fill="none"
                      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'visible', pointerEvents: 'none' }}
                      aria-hidden="true"
                    >
                      {/* Radial Connectors */}
                      <line x1="220" y1="220" x2="220" y2="74" stroke="#FF8C00" strokeWidth="2" strokeOpacity="0.4" />
                      <line x1="220" y1="220" x2="358.85" y2="174.88" stroke="#FF8C00" strokeWidth="2" strokeOpacity="0.4" />
                      <line x1="220" y1="220" x2="305.82" y2="338.12" stroke="#FFC107" strokeWidth="2" strokeOpacity="0.4" />
                      <line x1="220" y1="220" x2="134.18" y2="338.12" stroke="#FFC107" strokeWidth="2" strokeOpacity="0.4" />
                      <line x1="220" y1="220" x2="81.15" y2="174.88" stroke="#FF8C00" strokeWidth="2" strokeOpacity="0.4" />

                      {/* Inter-node perimeter lines */}
                      <line x1="220" y1="74" x2="358.85" y2="174.88" stroke="#FF6B00" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                      <line x1="358.85" y1="174.88" x2="305.82" y2="338.12" stroke="#FFC107" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                      <line x1="305.82" y1="338.12" x2="134.18" y2="338.12" stroke="#FF6B00" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                      <line x1="134.18" y1="338.12" x2="81.15" y2="174.88" stroke="#FFC107" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                      <line x1="81.15" y1="174.88" x2="220" y2="74" stroke="#FF6B00" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                    </svg>

                    {/* Surrounding Floating Pills */}
                    <div className="flt-orbit-node-holder flt-orbit-node-holder--5-1">
                      <div className="flt-train-canvas-node" tabIndex={0} role="button" aria-label="AI & Innovation" title="AI & Innovation">
                        <Cpu size={15} color="#FF6B00" />
                        <span>AI &amp; Innovation</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--5-2">
                      <div className="flt-train-canvas-node" tabIndex={0} role="button" aria-label="Digital Tools" title="Digital Tools">
                        <Laptop size={15} color="#FF8C00" />
                        <span>Digital Tools</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--5-3">
                      <div className="flt-train-canvas-node" tabIndex={0} role="button" aria-label="Process Automation" title="Process Automation">
                        <Zap size={15} color="#FFC107" />
                        <span>Process Automation</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--5-4">
                      <div className="flt-train-canvas-node" tabIndex={0} role="button" aria-label="Business Strategy" title="Business Strategy">
                        <Briefcase size={15} color="#FF6B00" />
                        <span>Business Strategy</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--5-5">
                      <div className="flt-train-canvas-node" tabIndex={0} role="button" aria-label="Practical Skills" title="Practical Skills">
                        <Target size={15} color="#FF8C00" />
                        <span>Practical Skills</span>
                      </div>
                    </div>
                  </div>

                  {/* Central Focus Card (Fixed stationary) */}
                  <div className="flt-train-center-hub" style={{ zIndex: 5 }} aria-label="Knowledge Platform Hub">
                    <div className="flt-train-hub-icon-wrapper">
                      <BookOpen size={36} />
                    </div>
                    <span className="flt-train-hub-title">Faithandlifetech</span>
                    <span className="flt-train-hub-sub">Knowledge Platform</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="beam" tag="CAPABILITY &amp; KNOWLEDGE ECOSYSTEM" />

      {/* ======================================================================
          SECTION 02: PROFESSIONAL & TECHNOLOGY TRAINING
          ====================================================================== */}
      <section className="flt-train-section" aria-labelledby="training-areas-heading" style={{ position: 'relative' }}>
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // KNOWLEDGE.06" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up">
            <div className="flt-train-header">
              <div className="flt-train-badge">
                <BookOpen size={14} className="flt-train-badge-icon" aria-hidden="true" />
                <span>Capability Development</span>
              </div>
              <h2 id="training-areas-heading" className="flt-train-title">
                Develop Skills for a <span className="flt-train-gradient-text">Changing Digital World.</span>
              </h2>
              <p className="flt-train-intro-text">
                We support individuals and organisations in understanding digital technologies and
                developing practical skills that can be applied in professional and business environments.
              </p>
            </div>
          </ScrollReveal>

          <div className="flt-training-areas-grid">
            {trainingAreas.map((area, tIdx) => {
              const IconComponent = area.icon
              return (
                <TiltCard key={area.num} delay={tIdx * 40}>
                  <article
                    className="flt-training-area-card"
                    style={{ height: '100%', cursor: 'pointer' }}
                    onClick={() =>
                      setModalCard({
                        title: area.title,
                        number: `AREA ${area.num}`,
                        tag: area.tag,
                        icon: IconComponent,
                        headline: 'Capability Enablement & Applied Learning',
                        description: `${area.desc}\n\nOur interactive training modules equip participants with hands-on exercises, industry-proven methodologies, and production-grade tools designed for immediate operational application.`,
                        itemsLabel: 'Core Curriculum & Modules',
                        items: [
                          'Foundational concepts and principles',
                          'Tool identification and setup',
                          'Hands-on practical walkthroughs',
                          'Workflow integration strategies',
                          'Post-training support & documentation',
                        ],
                        businessOutcomes:
                          'Elevated workforce competencies, reduced technical hesitancy, and immediate productivity gains.',
                        cta: 'Enquire About This Training',
                        route: '/request-consultation',
                      })
                    }
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setModalCard({
                          title: area.title,
                          number: `AREA ${area.num}`,
                          tag: area.tag,
                          icon: IconComponent,
                          headline: 'Capability Enablement & Applied Learning',
                          description: `${area.desc}\n\nOur interactive training modules equip participants with hands-on exercises, industry-proven methodologies, and production-grade tools designed for immediate operational application.`,
                          itemsLabel: 'Core Curriculum & Modules',
                          items: [
                            'Foundational concepts and principles',
                            'Tool identification and setup',
                            'Hands-on practical walkthroughs',
                            'Workflow integration strategies',
                            'Post-training support & documentation',
                          ],
                          businessOutcomes:
                            'Elevated workforce competencies, reduced technical hesitancy, and immediate productivity gains.',
                          cta: 'Enquire About This Training',
                          route: '/request-consultation',
                        })
                      }
                    }}
                  >
                    <div className="flt-train-area-top">
                      <div className="flt-train-area-icon">
                        <IconComponent size={24} aria-hidden="true" />
                      </div>
                      <span className="flt-train-area-num">{area.num}</span>
                    </div>

                    <h3 className="flt-train-area-title">{area.title}</h3>
                    <p className="flt-train-area-scope">{area.desc}</p>

                    <div className="flt-train-area-badge">
                      <CheckCircle2 size={13} aria-hidden="true" />
                      <span>{area.tag}</span>
                    </div>
                  </article>
                </TiltCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="gradient" tag="STRATEGIC BUSINESS CONSULTING" />

      {/* ======================================================================
          SECTION 03: BUSINESS CONSULTING (SPLIT LAYOUT)
          ====================================================================== */}
      <section
        id="business-consulting"
        className="flt-train-section flt-train-section--subtle"
        aria-labelledby="consulting-heading"
        style={{ position: 'relative' }}
      >
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // ADVISORY.07" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="flt-consulting-grid">
            {/* Left: Content & Narrative */}
            <ScrollReveal animation="fade-up" className="flt-consulting-content">
              <div className="flt-train-badge">
                <Briefcase size={14} className="flt-train-badge-icon" aria-hidden="true" />
                <span>Strategic Guidance</span>
              </div>

              <h2 id="consulting-heading" className="flt-train-title" style={{ textAlign: 'left' }}>
                Better Understanding. <br />
                Smarter Decisions. <br />
                <span className="flt-train-gradient-text">Stronger Businesses.</span>
              </h2>

              <p className="flt-training-hero-lead" style={{ margin: 0 }}>
                Every business has opportunities to improve.
              </p>

              <p className="flt-training-hero-body" style={{ margin: 0 }}>
                We help businesses understand their operational challenges, identify areas for
                improvement and explore suitable technology and process solutions.
              </p>

              <div style={{ marginTop: '8px' }}>
                <Link to="/request-consultation" className="flt-train-btn-primary">
                  <span>Schedule a Business Consultation</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </ScrollReveal>

            {/* Right: 7 Consulting Areas Structured Card */}
            <TiltCard delay={100}>
              <div className="flt-consulting-list-card" style={{ height: '100%' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--color-primary-text)', marginBottom: '4px' }}>
                  Consulting Areas
                </h3>
                {consultingAreas.map((item, index) => (
                  <div key={index} className="flt-consulting-item">
                    <span className="flt-consulting-item-num">0{index + 1}</span>
                    <span className="flt-consulting-item-text">{item}</span>
                  </div>
                ))}
              </div>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="glow-line" tag="WORKSHOPS &amp; INSTITUTIONAL AUDIENCES" />

      {/* ======================================================================
          SECTION 04: WORKSHOPS & INSTITUTIONAL PROGRAMMES
          ====================================================================== */}
      <section className="flt-train-section" aria-labelledby="workshops-heading" style={{ position: 'relative' }}>
        <div className="container">
          <ScrollReveal animation="fade-up">
            <div className="flt-train-header">
              <div className="flt-train-badge">
                <Presentation size={14} className="flt-train-badge-icon" aria-hidden="true" />
                <span>Tailored Programmes</span>
              </div>
              <h2 id="workshops-heading" className="flt-train-title">
                Creating Learning Experiences <span className="flt-train-gradient-text">That Inspire Action.</span>
              </h2>
              <p className="flt-train-intro-text">
                We believe training should go beyond information sharing. It should encourage
                participation, practical application and new ways of thinking.
              </p>
              <p className="flt-train-intro-text" style={{ marginTop: '-8px' }}>
                Our workshops and institutional programmes can be structured around the audience,
                learning objectives and organisational requirements.
              </p>
            </div>
          </ScrollReveal>

          <div className="flt-audiences-grid">
            {audienceGroups.map((group, index) => {
              const IconComponent = group.icon
              return (
                <TiltCard key={index} delay={index * 40}>
                  <article className="flt-audience-card" style={{ height: '100%' }}>
                    <div className="flt-audience-icon">
                      <IconComponent size={22} aria-hidden="true" />
                    </div>
                    <h3 className="flt-audience-title">{group.title}</h3>
                    <p className="flt-audience-subtext">{group.desc}</p>
                  </article>
                </TiltCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="beam" tag="5-STAGE LEARNING METHODOLOGY" />

      {/* ======================================================================
          SECTION 05: OUR LEARNING APPROACH (5 STAGES TIMELINE)
          ====================================================================== */}
      <section className="flt-train-section flt-train-section--subtle" aria-labelledby="approach-heading" style={{ position: 'relative' }}>
        <div className="container">
          <ScrollReveal animation="fade-up">
            <div className="flt-train-header">
              <div className="flt-train-badge">
                <Compass size={14} className="flt-train-badge-icon" aria-hidden="true" />
                <span>Structured Methodology</span>
              </div>
              <h2 id="approach-heading" className="flt-train-title">
                Our Learning <span className="flt-train-gradient-text">Approach</span>
              </h2>
              <p className="flt-train-intro-text">
                A structured, step-by-step engagement model designed to ensure training and
                consulting deliver practical, measurable value.
              </p>
            </div>
          </ScrollReveal>

          <div className="flt-learn-track">
            {learningStages.map((stage, lIdx) => {
              const IconComponent = stage.icon
              return (
                <TiltCard key={stage.step} delay={lIdx * 40}>
                  <div className="flt-learn-step" style={{ height: '100%' }}>
                    <div className="flt-learn-indicator">
                      <IconComponent size={24} aria-hidden="true" />
                      <span style={{ fontSize: '0.72rem', fontWeight: 800, marginTop: '2px' }}>
                        {stage.step}
                      </span>
                    </div>

                    <div className="flt-learn-step-body">
                      <h3 className="flt-learn-step-title">{stage.step}. {stage.title}</h3>
                      <p className="flt-learn-step-desc">{stage.desc}</p>
                    </div>
                  </div>
                </TiltCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="gradient" tag="CORPORATE WORKFORCE DEVELOPMENT" />

      {/* ======================================================================
          SECTION 06: CORPORATE TRAINING (MIGRATED CONTENT)
          ====================================================================== */}
      <section id="corporate-training" className="flt-train-section" aria-labelledby="corporate-training-heading" style={{ position: 'relative' }}>
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // CORP.TRAINING" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up">
            <div className="flt-train-header">
              <div className="flt-train-badge">
                <Building2 size={14} className="flt-train-badge-icon" aria-hidden="true" />
                <span>Workforce &amp; Executive Upskilling</span>
              </div>
              <h2 id="corporate-training-heading" className="flt-train-title">
                Corporate <span className="flt-train-gradient-text">Training</span>
              </h2>
              <p className="flt-train-intro-text">
                Customized training modules and workforce development programmes designed for corporate teams,
                business leaders, and organizations looking to strengthen their technology and operational capabilities.
              </p>
            </div>
          </ScrollReveal>

          <div className="flt-corporate-grid">
            <TiltCard>
              <article className="flt-corporate-card" style={{ height: '100%' }}>
                <div className="flt-corporate-card-header">
                  <div className="flt-corporate-card-icon">
                    <Building2 size={24} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="flt-corporate-card-title">Corporate Capability Building</h3>
                    <span className="flt-train-area-badge" style={{ marginTop: '4px' }}>
                      Team Development
                    </span>
                  </div>
                </div>

                <p className="flt-corporate-card-desc">
                  Equipping professional corporate teams with actionable technology and business skills
                  aligned directly with organizational goals, departmental efficiency, and market demands.
                </p>

                <div className="flt-corporate-list">
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Executive &amp; leadership technology awareness</span>
                  </div>
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Workforce productivity and modern digital workplace tools</span>
                  </div>
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Process automation fundamentals for corporate departments</span>
                  </div>
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Custom training formats structured around internal objectives</span>
                  </div>
                </div>

                <div style={{ marginTop: 'auto', paddingTop: '12px' }}>
                  <Link to="/request-consultation" className="flt-train-btn-primary" style={{ width: '100%' }}>
                    <span>Enquire About Corporate Training</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </TiltCard>

            <TiltCard delay={100}>
              <article className="flt-corporate-card" style={{ height: '100%' }}>
                <div className="flt-corporate-card-header">
                  <div className="flt-corporate-card-icon">
                    <Users size={24} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="flt-corporate-card-title">Interactive Corporate Workshops</h3>
                    <span className="flt-train-area-badge" style={{ marginTop: '4px' }}>
                      Hands-On Learning
                    </span>
                  </div>
                </div>

                <p className="flt-corporate-card-desc">
                  High-engagement workshops that move beyond theoretical instruction to active participation,
                  scenario-based exercises, practical application, and immediate workplace relevance.
                </p>

                <div className="flt-corporate-list">
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Scenario-based learning tailored to corporate operational realities</span>
                  </div>
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Practical application exercises and collaborative group dynamics</span>
                  </div>
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Clear action items and post-workshop implementation guides</span>
                  </div>
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Flexible formats for leadership groups, functional teams, and units</span>
                  </div>
                </div>

                <div style={{ marginTop: 'auto', paddingTop: '12px' }}>
                  <Link to="/contact" className="flt-train-btn-secondary" style={{ width: '100%', textAlign: 'center' }}>
                    <span>Schedule Team Workshop</span>
                  </Link>
                </div>
              </article>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="beam" tag="APPLIED AI &amp; EMERGING TECH" />

      {/* ======================================================================
          SECTION 07: AI & TECHNOLOGY TRAINING (MIGRATED CONTENT)
          ====================================================================== */}
      <section id="ai-technology-training" className="flt-train-section flt-train-section--subtle" aria-labelledby="ai-tech-heading" style={{ position: 'relative' }}>
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // AI.TECH.02" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up">
            <div className="flt-train-header">
              <div className="flt-train-badge">
                <Cpu size={14} className="flt-train-badge-icon" aria-hidden="true" />
                <span>Artificial Intelligence &amp; Innovation</span>
              </div>
              <h2 id="ai-tech-heading" className="flt-train-title">
                AI &amp; Technology <span className="flt-train-gradient-text">Training</span>
              </h2>
              <p className="flt-train-intro-text">
                Comprehensive guidance on understanding, evaluating, and applying artificial intelligence and emerging
                technologies to real business operations, workflow automation, and decision-making.
              </p>
            </div>
          </ScrollReveal>

          <div className="flt-ai-tech-grid">
            <TiltCard>
              <article className="flt-ai-tech-card" style={{ height: '100%' }}>
                <div className="flt-corporate-card-header">
                  <div className="flt-corporate-card-icon">
                    <Cpu size={24} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="flt-corporate-card-title">Artificial Intelligence Awareness &amp; Application</h3>
                    <span className="flt-train-area-badge" style={{ marginTop: '4px' }}>
                      AI Practical Use
                    </span>
                  </div>
                </div>

                <p className="flt-corporate-card-desc">
                  Demystifying AI technologies and generative tools, helping teams recognize where artificial
                  intelligence can enhance productivity, streamline daily tasks, and create operational advantages.
                </p>

                <div className="flt-corporate-list">
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Understanding core AI concepts and practical workplace use cases</span>
                  </div>
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Prompt engineering and generative AI tools for business workflows</span>
                  </div>
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>AI-assisted content generation, document processing, and research</span>
                  </div>
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Responsible, secure, and privacy-conscious AI utilization</span>
                  </div>
                </div>
              </article>
            </TiltCard>

            <TiltCard delay={100}>
              <article className="flt-ai-tech-card" style={{ height: '100%' }}>
                <div className="flt-corporate-card-header">
                  <div className="flt-corporate-card-icon">
                    <Lightbulb size={24} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="flt-corporate-card-title">Emerging Technology Awareness</h3>
                    <span className="flt-train-area-badge" style={{ marginTop: '4px' }}>
                      Future Readiness
                    </span>
                  </div>
                </div>

                <p className="flt-corporate-card-desc">
                  Navigating current technological shifts and upcoming innovations, giving professionals and
                  entrepreneurs the knowledge needed to evaluate, adopt, and leverage emerging software platforms.
                </p>

                <div className="flt-corporate-list">
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Evaluating new digital platforms and cloud-native solutions</span>
                  </div>
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Technology adoption strategies for small and medium businesses</span>
                  </div>
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Bridging the gap between technological innovation and practical utility</span>
                  </div>
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Building a culture of continuous learning and digital adaptability</span>
                  </div>
                </div>
              </article>
            </TiltCard>
          </div>

          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <Link to="/request-consultation" className="flt-train-btn-primary">
              <span>Explore AI Training Modules</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="glow-line" tag="BUSINESS ENABLEMENT &amp; AUTOMATION" />

      {/* ======================================================================
          SECTION 08: BUSINESS ENABLEMENT (MIGRATED CONTENT)
          ====================================================================== */}
      <section id="business-enablement" className="flt-train-section" aria-labelledby="business-enablement-heading" style={{ position: 'relative' }}>
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // ENABLEMENT.02" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up">
            <div className="flt-train-header">
              <div className="flt-train-badge">
                <Zap size={14} className="flt-train-badge-icon" aria-hidden="true" />
                <span>Operational Excellence &amp; Growth</span>
              </div>
              <h2 id="business-enablement-heading" className="flt-train-title">
                Business <span className="flt-train-gradient-text">Enablement</span>
              </h2>
              <p className="flt-train-intro-text">
                Practical enablement programmes designed to help entrepreneurs, SMEs, and teams master productivity tools,
                automate processes, and build sustainable operational capabilities.
              </p>
            </div>
          </ScrollReveal>

          <div className="flt-enablement-grid">
            <TiltCard>
              <article className="flt-enablement-card" style={{ height: '100%' }}>
                <div className="flt-corporate-card-header">
                  <div className="flt-corporate-card-icon">
                    <Laptop size={24} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="flt-corporate-card-title">Digital Productivity Tools &amp; Systems</h3>
                    <span className="flt-train-area-badge" style={{ marginTop: '4px' }}>
                      Efficiency &amp; Tools
                    </span>
                  </div>
                </div>

                <p className="flt-corporate-card-desc">
                  Enabling teams to utilize modern productivity platforms, collaborative cloud workspaces, and digital task
                  trackers to organize daily work, eliminate miscommunication, and improve operational output.
                </p>

                <div className="flt-corporate-list">
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Mastery of digital productivity suites and modern workspace apps</span>
                  </div>
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Centralized digital task delegation and collaborative documentation</span>
                  </div>
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Time-saving organizational hacks for professionals and teams</span>
                  </div>
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Streamlining team communication and cross-functional handoffs</span>
                  </div>
                </div>
              </article>
            </TiltCard>

            <TiltCard delay={100}>
              <article className="flt-enablement-card" style={{ height: '100%' }}>
                <div className="flt-corporate-card-header">
                  <div className="flt-corporate-card-icon">
                    <Zap size={24} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="flt-corporate-card-title">Business Process Automation</h3>
                    <span className="flt-train-area-badge" style={{ marginTop: '4px' }}>
                      Workflow Automation
                    </span>
                  </div>
                </div>

                <p className="flt-corporate-card-desc">
                  Empowering businesses to identify repetitive manual activities and implement reliable automation
                  solutions that save hours each week, minimize errors, and accelerate core business cycles.
                </p>

                <div className="flt-corporate-list">
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Mapping manual bottlenecks and identifying automation readiness</span>
                  </div>
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Connecting disparate digital tools into seamless automated flows</span>
                  </div>
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Automated notifications, lead handoffs, and customer communications</span>
                  </div>
                  <div className="flt-corporate-list-item">
                    <Check size={16} className="flt-corporate-list-icon" aria-hidden="true" />
                    <span>Standardizing operational execution for predictable business growth</span>
                  </div>
                </div>
              </article>
            </TiltCard>
          </div>

          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <Link to="/request-consultation" className="flt-train-btn-primary">
              <span>Discuss Business Enablement</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="gradient" tag="STRATEGIC CONSULTING PRACTICE" />

      {/* ======================================================================
          SECTION 09: CONSULTING SERVICES (MIGRATED CONTENT)
          ====================================================================== */}
      <section id="consulting-services" className="flt-train-section flt-train-section--subtle" aria-labelledby="consulting-services-heading" style={{ position: 'relative' }}>
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // CONSULTING.07" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up">
            <div className="flt-train-header">
              <div className="flt-train-badge">
                <Briefcase size={14} className="flt-train-badge-icon" aria-hidden="true" />
                <span>Strategic Advisory &amp; Transformation</span>
              </div>
              <h2 id="consulting-services-heading" className="flt-train-title">
                Consulting <span className="flt-train-gradient-text">Services</span>
              </h2>
              <p className="flt-train-intro-text">
                Specialized advisory and consulting services addressing operational bottlenecks, digital strategy,
                technology integration, and organizational efficiency for growing enterprises.
              </p>
            </div>
          </ScrollReveal>

          <div className="flt-consulting-cards-grid">
            {consultingPracticeAreas.map((item, cIdx) => {
              const IconComponent = item.icon
              return (
                <TiltCard key={item.num} delay={cIdx * 35}>
                  <article
                    className="flt-consulting-service-card"
                    style={{ height: '100%', cursor: 'pointer' }}
                    onClick={() =>
                      setModalCard({
                        title: item.title,
                        number: `CONSULTING ${item.num}`,
                        tag: 'Advisory Practice',
                        icon: IconComponent,
                        headline: 'Strategic Consulting & Operational Excellence',
                        description: `${item.desc}\n\nOur consulting engagement starts with a thorough diagnostic review of your present operations, followed by a prioritized roadmap and hands-on guidance to achieve sustainable execution.`,
                        itemsLabel: 'Key Engagement Deliverables',
                        items: [
                          'Current-state diagnostic assessment',
                          'Operational workflow mapping',
                          'Tool and vendor recommendation',
                          'SOP and documentation framework',
                          'Milestone reviews & implementation tracking',
                        ],
                        businessOutcomes:
                          'Operational clarity, eliminated bottlenecks, and scalable business foundations.',
                        cta: 'Schedule a Consulting Session',
                        route: '/request-consultation',
                      })
                    }
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setModalCard({
                          title: item.title,
                          number: `CONSULTING ${item.num}`,
                          tag: 'Advisory Practice',
                          icon: IconComponent,
                          headline: 'Strategic Consulting & Operational Excellence',
                          description: `${item.desc}\n\nOur consulting engagement starts with a thorough diagnostic review of your present operations, followed by a prioritized roadmap and hands-on guidance to achieve sustainable execution.`,
                          itemsLabel: 'Key Engagement Deliverables',
                          items: [
                            'Current-state diagnostic assessment',
                            'Operational workflow mapping',
                            'Tool and vendor recommendation',
                            'SOP and documentation framework',
                            'Milestone reviews & implementation tracking',
                          ],
                          businessOutcomes:
                            'Operational clarity, eliminated bottlenecks, and scalable business foundations.',
                          cta: 'Schedule a Consulting Session',
                          route: '/request-consultation',
                        })
                      }
                    }}
                  >
                    <div className="flt-train-area-top">
                      <div className="flt-train-area-icon">
                        <IconComponent size={24} aria-hidden="true" />
                      </div>
                      <span className="flt-train-area-num">{item.num}</span>
                    </div>

                    <h3 className="flt-train-area-title" style={{ fontSize: '1.15rem' }}>{item.title}</h3>
                    <p className="flt-train-area-scope">{item.desc}</p>
                  </article>
                </TiltCard>
              )
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <Link to="/request-consultation" className="flt-train-btn-primary">
              <span>Schedule a Consulting Session</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="beam" tag="INVEST IN KNOWLEDGE" />

      {/* ======================================================================
          SECTION 10: TRAINING ENQUIRY CTA
          ====================================================================== */}
      <section className="flt-train-cta-section" aria-labelledby="cta-heading" style={{ position: 'relative', overflow: 'hidden' }}>
        <DigitalUniverseBackground variant="hero" nodeCount={30} />
        <div className="flt-train-cta-mesh" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="scale-up" className="flt-train-cta-box">
            <div className="flt-train-badge flt-train-badge--dark">
              <Sparkles size={14} className="flt-train-badge-icon" aria-hidden="true" />
              <span>Invest in Growth</span>
            </div>

            <h2 id="cta-heading" className="flt-train-cta-title">
              Invest in Knowledge. <br />
              <span className="flt-train-gradient-text">Prepare for Possibilities.</span>
            </h2>

            <p style={{ color: 'rgba(255, 255, 255, 0.82)', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: '640px', margin: 0 }}>
              Whether you are looking to upskill your team, organise an institutional workshop,
              or consult on business process transformation, we are ready to partner with you.
            </p>

            <div style={{ marginTop: '12px' }}>
              <Link to="/request-consultation" className="flt-train-btn-primary">
                <span>Enquire About Training</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Interactive Detail Modal Popup */}
      <CardDetailModal
        isOpen={Boolean(modalCard)}
        onClose={() => setModalCard(null)}
        data={modalCard}
      />
    </div>
  )
}

export default TrainingConsulting
