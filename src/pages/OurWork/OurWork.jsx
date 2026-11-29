import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Code2,
  Bot,
  TrendingUp,
  Palette,
  ShieldCheck,
  GraduationCap,
  ArrowRight,
  Sparkles,
  Clock,
  CheckCircle2,
  Layers,
  FileText,
  Lightbulb,
  Compass,
  Rocket,
  Target,
} from 'lucide-react'
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground'
import DigitalBlueprintGrid from '../../components/effects/DigitalBlueprintGrid'
import TiltCard from '../../components/effects/TiltCard'
import ScrollReveal from '../../components/effects/ScrollReveal'
import CinematicDivider from '../../components/effects/CinematicDivider'
import CardDetailModal from '../../components/effects/CardDetailModal'
import '../../styles/ourWork.css'

function OurWork() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0)
  const [modalCard, setModalCard] = useState(null)

  const categories = [
    {
      num: '01',
      title: 'Website & Application Projects',
      icon: Code2,
      scope: 'Corporate websites, web applications, e-commerce platforms, and responsive digital interfaces.',
      frameworkExample: {
        categoryLabel: 'Website & Application Development',
        techList: 'React, Node.js, Cloud Hosting, Modern CMS, Responsive Frameworks',
      },
    },
    {
      num: '02',
      title: 'AI & Automation Projects',
      icon: Bot,
      scope: 'AI-assisted workflows, intelligent business assistants, process digitisation, and workflow automation.',
      frameworkExample: {
        categoryLabel: 'AI Business Solutions & Automation',
        techList: 'Applied AI Models, Workflow Engines, Python, Cloud APIs',
      },
    },
    {
      num: '03',
      title: 'Digital Marketing & SEO Projects',
      icon: TrendingUp,
      scope: 'Search engine optimisation, local business profiles, digital campaigns, and visibility strategies.',
      frameworkExample: {
        categoryLabel: 'Digital Marketing & SEO',
        techList: 'Search Console, Analytics Dashboards, Local SEO Tools',
      },
    },
    {
      num: '04',
      title: 'Branding & Creative Projects',
      icon: Palette,
      scope: 'Brand identity systems, logo guidelines, marketing collateral, and visual communication assets.',
      frameworkExample: {
        categoryLabel: 'Branding & Creative Design',
        techList: 'Vector Systems, Brand Identity Guidelines, Digital Design Tools',
      },
    },
    {
      num: '05',
      title: 'Cloud, Email & Security Projects',
      icon: ShieldCheck,
      scope: 'Microsoft 365, Google Workspace, cloud collaboration setups, and endpoint security protocols.',
      frameworkExample: {
        categoryLabel: 'Cloud, Email & Security Solutions',
        techList: 'Microsoft 365, Google Workspace, Email Security, Endpoint Protection',
      },
    },
    {
      num: '06',
      title: 'Training & Consulting Initiatives',
      icon: GraduationCap,
      scope: 'Corporate technology workshops, AI awareness training, executive advisory, and capability development.',
      frameworkExample: {
        categoryLabel: 'Training & Business Consulting',
        techList: 'Interactive Workshops, Practical Playbooks, SOP Frameworks',
      },
    },
  ]

  const activeCategory = categories[activeCategoryIndex]

  return (
    <div className="flt-ourwork-page">
      {/* =====================================================================
          SECTION 01 – OUR WORK HERO (Digital Universe Experience)
          ===================================================================== */}
      <section className="flt-ourwork-hero" aria-label="Our Work Hero" style={{ position: 'relative', overflow: 'hidden' }}>
        <DigitalUniverseBackground variant="hero" nodeCount={36} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="flt-ourwork-hero-grid">
            <ScrollReveal animation="fade-up" className="flt-ourwork-hero-content">
              <div className="flt-ourwork-badge">
                <span className="flt-ourwork-badge-dot"></span>
                <span>Portfolio &amp; Solutions</span>
              </div>

              <h1 className="flt-ourwork-hero-headline">
                Ideas Into Action.{' '}
                <span className="flt-text-orange">Innovation</span>{' '}
                <span className="flt-text-gradient">Into Impact.</span>
              </h1>

              <p className="flt-ourwork-hero-lead">
                Behind every successful project is a challenge waiting to be solved and an
                opportunity waiting to be discovered.
              </p>

              <p className="flt-ourwork-hero-body">
                Explore selected work from Faithandlifetech, showcasing our approach to
                technology, creativity, digital transformation and business enablement.
              </p>

              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '8px' }}>
                <a href="#project-categories" className="flt-ourwork-btn-primary">
                  <span>Explore Project Categories</span>
                  <ArrowRight size={18} />
                </a>
                <a href="#case-study-template" className="flt-ourwork-btn-secondary">
                  <span>View Case Study Framework</span>
                </a>
              </div>
            </ScrollReveal>

            {/* Portfolio Delivery Visual Mesh */}
            <ScrollReveal animation="scale-up" delay={150} className="flt-ourwork-hero-visual-wrapper">
              <div className="flt-ourwork-hero-visual-box">
                <div className="flt-ourwork-hero-glow"></div>

                <div style={{ position: 'relative', width: '100%', height: '100%' }} role="region" aria-label="Our Work Portfolio Delivery Orbit">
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
                      opacity="0.4"
                    />
                    <circle
                      cx="220"
                      cy="220"
                      r="98"
                      stroke="#FF6B00"
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                      opacity="0.3"
                    />
                  </svg>

                  {/* Rotating Orbital Track: Circuit Lines + 6 Orbit Nodes */}
                  <div className="flt-orbit-track">
                    <svg
                      viewBox="0 0 440 440"
                      fill="none"
                      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'visible', pointerEvents: 'none' }}
                      aria-hidden="true"
                    >
                      {/* Radial Connectors */}
                      <line x1="220" y1="220" x2="220" y2="74" stroke="#FF8C00" strokeWidth="2" strokeOpacity="0.4" />
                      <line x1="220" y1="220" x2="346.44" y2="147" stroke="#FF8C00" strokeWidth="2" strokeOpacity="0.4" />
                      <line x1="220" y1="220" x2="346.44" y2="293" stroke="#FFC107" strokeWidth="2" strokeOpacity="0.4" />
                      <line x1="220" y1="220" x2="220" y2="366" stroke="#FF6B00" strokeWidth="2" strokeOpacity="0.4" />
                      <line x1="220" y1="220" x2="93.56" y2="293" stroke="#FFC107" strokeWidth="2" strokeOpacity="0.4" />
                      <line x1="220" y1="220" x2="93.56" y2="147" stroke="#FF8C00" strokeWidth="2" strokeOpacity="0.4" />

                      {/* Regular Hexagon Perimeter */}
                      <line x1="220" y1="74" x2="346.44" y2="147" stroke="#FF6B00" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                      <line x1="346.44" y1="147" x2="346.44" y2="293" stroke="#FFC107" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                      <line x1="346.44" y1="293" x2="220" y2="366" stroke="#FF6B00" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                      <line x1="220" y1="366" x2="93.56" y2="293" stroke="#FFC107" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                      <line x1="93.56" y1="293" x2="93.56" y2="147" stroke="#FF6B00" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                      <line x1="93.56" y1="147" x2="220" y2="74" stroke="#FFC107" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                    </svg>

                    {/* Outer Nodes */}
                    <div className="flt-orbit-node-holder flt-orbit-node-holder--6-1">
                      <div className="flt-ourwork-canvas-node" tabIndex={0} role="button" aria-label="Web & Apps" title="Web & Apps">
                        <Code2 size={16} color="#FF6B00" />
                        <span>Web &amp; Apps</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--6-2">
                      <div className="flt-ourwork-canvas-node" tabIndex={0} role="button" aria-label="AI & Automation" title="AI & Automation">
                        <Bot size={16} color="#FF6B00" />
                        <span>AI &amp; Automation</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--6-3">
                      <div className="flt-ourwork-canvas-node" tabIndex={0} role="button" aria-label="Digital Marketing" title="Digital Marketing">
                        <TrendingUp size={16} color="#FF6B00" />
                        <span>Digital Marketing</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--6-4">
                      <div className="flt-ourwork-canvas-node" tabIndex={0} role="button" aria-label="Branding" title="Branding">
                        <Palette size={16} color="#FF6B00" />
                        <span>Branding</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--6-5">
                      <div className="flt-ourwork-canvas-node" tabIndex={0} role="button" aria-label="Cloud & Security" title="Cloud & Security">
                        <ShieldCheck size={16} color="#FF6B00" />
                        <span>Cloud &amp; Security</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--6-6">
                      <div className="flt-ourwork-canvas-node" tabIndex={0} role="button" aria-label="Consulting" title="Consulting">
                        <GraduationCap size={16} color="#FF6B00" />
                        <span>Consulting</span>
                      </div>
                    </div>
                  </div>

                  {/* Central Node (Fixed stationary) */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '120px',
                      height: '120px',
                      borderRadius: '50%',
                      background: 'var(--gradient-brand)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      boxShadow: '0 0 32px rgba(255, 107, 0, 0.45)',
                      zIndex: 5,
                      textAlign: 'center',
                      userSelect: 'none',
                    }}
                    aria-label="Delivery Central Core"
                  >
                    <Sparkles size={26} />
                    <span style={{ fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.08em', marginTop: '4px' }}>
                      DELIVERY
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="beam" tag="PORTFOLIO &amp; EXECUTION DOMAINS" />

      {/* =====================================================================
          SECTION 02 – PROJECT CATEGORIES
          ===================================================================== */}
      <section id="project-categories" className="flt-ourwork-section" aria-label="Project Categories" style={{ position: 'relative' }}>
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // CATEGORIES.06" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up">
            <div className="flt-ourwork-header">
              <div className="flt-ourwork-badge">
                <span className="flt-ourwork-badge-dot"></span>
                <span>Areas of Execution</span>
              </div>
              <h2 className="flt-ourwork-title">
                Our Project <span className="flt-text-gradient">Categories.</span>
              </h2>
              <p className="flt-ourwork-intro-text">
                Organised by capability domains, showcasing the integrated scope of solutions
                we deliver for businesses and organisations.
              </p>
            </div>
          </ScrollReveal>

          <div className="flt-work-cat-grid">
            {categories.map((cat, idx) => {
              const IconComp = cat.icon
              return (
                <TiltCard key={idx} delay={idx * 40}>
                  <div
                    className="flt-work-cat-card"
                    style={{ height: '100%', cursor: 'pointer' }}
                    onClick={() =>
                      setModalCard({
                        title: cat.title,
                        number: `CATEGORY ${cat.num}`,
                        icon: IconComp,
                        headline: cat.frameworkExample.categoryLabel,
                        description: `${cat.scope}\n\nOur team executes solutions within this domain adhering to strict architectural best practices, comprehensive code quality audits, and clear production readiness benchmarks.`,
                        itemsLabel: 'Technologies & Architectural Scope',
                        items: cat.frameworkExample.techList.split(',').map((s) => s.trim()),
                        businessOutcomes:
                          'Enterprise performance, responsive scalability, and verified production excellence.',
                        cta: 'Discuss a Similar Project',
                        route: '/request-consultation',
                      })
                    }
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setModalCard({
                          title: cat.title,
                          number: `CATEGORY ${cat.num}`,
                          icon: IconComp,
                          headline: cat.frameworkExample.categoryLabel,
                          description: `${cat.scope}\n\nOur team executes solutions within this domain adhering to strict architectural best practices, comprehensive code quality audits, and clear production readiness benchmarks.`,
                          itemsLabel: 'Technologies & Architectural Scope',
                          items: cat.frameworkExample.techList.split(',').map((s) => s.trim()),
                          businessOutcomes:
                            'Enterprise performance, responsive scalability, and verified production excellence.',
                          cta: 'Discuss a Similar Project',
                          route: '/request-consultation',
                        })
                      }
                    }}
                  >
                    <div className="flt-work-cat-top">
                      <div className="flt-work-cat-icon">
                        <IconComp size={26} />
                      </div>
                      <span className="flt-work-cat-num">{cat.num}</span>
                    </div>

                    <h3 className="flt-work-cat-title">{cat.title}</h3>
                    <p className="flt-work-cat-scope">{cat.scope}</p>

                    <div className="flt-work-cat-badge-wrap">
                      <span className="flt-work-cat-status">
                        <Clock size={13} />
                        <span>Portfolio details under preparation</span>
                      </span>
                    </div>
                  </div>
                </TiltCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="gradient" tag="CASE STUDY ARCHITECTURE &amp; VERIFICATION" />

      {/* =====================================================================
          SECTION 03 – PROJECT CASE STUDY TEMPLATE
          ===================================================================== */}
      <section id="case-study-template" className="flt-ourwork-section flt-ourwork-section--subtle" aria-label="Project Case Study Presentation Area" style={{ position: 'relative' }}>
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // CASESTUDY.FRAMEWORK" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up">
            <div className="flt-ourwork-header">
              <div className="flt-ourwork-badge">
                <span className="flt-ourwork-badge-dot"></span>
                <span>Case Study Presentation Area</span>
              </div>
              <h2 className="flt-ourwork-title">
                Project Case Study <span className="flt-text-gradient">Framework.</span>
              </h2>
              <p className="flt-ourwork-intro-text">
                Every project represents an opportunity to solve a problem, simplify a process or
                create something meaningful. Our case studies are documented according to a structured,
                verified presentation standard.
              </p>
            </div>
          </ScrollReveal>

          {/* Interactive Category Filter Pills */}
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '28px' }}>
            {categories.map((cat, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveCategoryIndex(idx)}
                style={{
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-pill)',
                  border: activeCategoryIndex === idx ? '1.5px solid var(--color-primary-orange)' : '1px solid var(--color-border)',
                  background: activeCategoryIndex === idx ? 'var(--color-primary-orange)' : 'var(--color-white)',
                  color: activeCategoryIndex === idx ? 'white' : 'var(--color-primary-text)',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.18s ease',
                  boxShadow: activeCategoryIndex === idx ? 'var(--shadow-cta)' : 'var(--shadow-sm)',
                }}
              >
                {cat.num}. {cat.title.replace(' Projects', '').replace(' Initiatives', '')}
              </button>
            ))}
          </div>

          {/* Case Study Card Container */}
          <ScrollReveal animation="fade-up" className="flt-casestudy-container">
            <div className="flt-casestudy-banner">
              <div className="flt-casestudy-title-area">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span className="flt-work-cat-num">{activeCategory.num}</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--color-primary-orange)' }}>
                    {activeCategory.frameworkExample.categoryLabel}
                  </span>
                </div>
                <h3 className="flt-casestudy-heading">
                  Project Name: [Approved project name]
                </h3>
                <div className="flt-casestudy-meta">
                  <span><strong>Client / Industry:</strong> [Client name or industry, with permission]</span>
                </div>
              </div>

              <div className="flt-verified-badge">
                <CheckCircle2 size={16} />
                <span>Verified Case Study Structure</span>
              </div>
            </div>

            <div className="flt-casestudy-grid">
              {/* Left Column: Structured Field Breakdown */}
              <div className="flt-casestudy-fields">
                <div className="flt-case-field-card">
                  <span className="flt-case-field-label">
                    <Target size={15} />
                    <span>The Challenge</span>
                  </span>
                  <p className="flt-case-field-val">
                    What problem or requirement did the client have?
                  </p>
                </div>

                <div className="flt-case-field-card">
                  <span className="flt-case-field-label">
                    <Lightbulb size={15} />
                    <span>Our Understanding</span>
                  </span>
                  <p className="flt-case-field-val">
                    What did we identify during the initial assessment?
                  </p>
                </div>

                <div className="flt-case-field-card">
                  <span className="flt-case-field-label">
                    <Layers size={15} />
                    <span>The Solution</span>
                  </span>
                  <p className="flt-case-field-val">
                    What services and technologies were implemented?
                  </p>
                </div>

                <div className="flt-case-field-card">
                  <span className="flt-case-field-label">
                    <Compass size={15} />
                    <span>Our Approach</span>
                  </span>
                  <p className="flt-case-field-val">
                    How did we plan, develop and deliver the solution?
                  </p>
                </div>

                <div className="flt-case-field-card">
                  <span className="flt-case-field-label">
                    <Rocket size={15} />
                    <span>The Outcome</span>
                  </span>
                  <p className="flt-case-field-val">
                    What changed as a result of the work? Include measurable results only when verified.
                  </p>
                </div>

                <div className="flt-case-field-card">
                  <span className="flt-case-field-label">
                    <FileText size={15} />
                    <span>Technology Used</span>
                  </span>
                  <p className="flt-case-field-val">
                    [Relevant tools and platforms: {activeCategory.frameworkExample.techList}]
                  </p>
                </div>
              </div>

              {/* Right Column: Visual Mockup & Project Gallery Placeholder */}
              <div className="flt-casestudy-preview-col">
                <TiltCard perspective={1200}>
                  <div className="flt-casestudy-mockup-frame">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div className="flt-browser-dots">
                        <div className="flt-browser-dot" style={{ background: '#FF5F56' }}></div>
                        <div className="flt-browser-dot" style={{ background: '#FFBD2E' }}></div>
                        <div className="flt-browser-dot" style={{ background: '#27C93F' }}></div>
                      </div>
                      <span style={{ fontSize: '0.72rem', color: '#888', fontFamily: 'monospace' }}>
                        project-deliverable.preview
                      </span>
                    </div>

                    <div className="flt-gallery-placeholder-box">
                      <Sparkles size={36} color="var(--color-golden-yellow)" />
                      <div className="flt-gallery-placeholder-title">
                        Project Gallery
                      </div>
                      <p className="flt-gallery-placeholder-desc">
                        Screenshots, photographs and approved project visuals.
                      </p>
                      <div
                        style={{
                          padding: '6px 14px',
                          borderRadius: 'var(--radius-pill)',
                          background: 'rgba(255, 107, 0, 0.15)',
                          border: '1px solid rgba(255, 107, 0, 0.3)',
                          color: 'var(--color-golden-yellow)',
                          fontSize: '0.76rem',
                          fontWeight: 700,
                        }}
                      >
                        Approved project details will be added soon.
                      </div>
                    </div>
                  </div>
                </TiltCard>

                <div
                  style={{
                    background: 'var(--color-white)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '12px',
                    padding: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginTop: '16px',
                  }}
                >
                  <CheckCircle2 size={20} color="#FF6B00" />
                  <span style={{ fontSize: '0.84rem', color: 'var(--color-secondary-text)', lineHeight: 1.4 }}>
                    Verified deliverables only. Client privacy and approved data compliance strictly maintained.
                  </span>
                </div>
              </div>
            </div>

            {/* Case Study CTA Bar */}
            <div className="flt-casestudy-cta-bar">
              <span className="flt-casestudy-cta-text">
                Have a Similar Requirement? Let's Discuss.
              </span>
              <Link to="/request-consultation" className="flt-ourwork-btn-primary">
                <span>Discuss Your Project</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="glow-line" tag="OPERATIONAL PHILOSOPHY" />

      {/* =====================================================================
          SECTION 04 – OUR PHILOSOPHY IN ACTION
          ===================================================================== */}
      <section className="flt-ourwork-section flt-ourwork-section--dark flt-work-philo-section" aria-label="Our Philosophy in Action" style={{ position: 'relative' }}>
        <DigitalBlueprintGrid variant="dark" codeStamp="SYS.FLT // PHILO.ACTION" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up" className="flt-work-philo-box">
            <div className="flt-ourwork-badge flt-ourwork-badge--dark">
              <span className="flt-ourwork-badge-dot"></span>
              <span>Our Philosophy in Action</span>
            </div>

            <h2 className="flt-work-philo-title">
              Every Project Is an{' '}
              <span className="flt-text-gradient">Opportunity to Create Value.</span>
            </h2>

            <p className="flt-work-philo-p">
              We measure the value of our work not simply by what we deliver, but by how
              effectively it addresses a need and supports progress.
            </p>

            <div className="flt-work-philo-equation">
              <div className="flt-philo-node">
                <Target size={16} color="var(--color-golden-yellow)" />
                <span>Challenge Identified</span>
              </div>
              <span style={{ color: 'var(--color-golden-yellow)', fontWeight: 800 }}>→</span>
              <div className="flt-philo-node">
                <Lightbulb size={16} color="var(--color-golden-yellow)" />
                <span>Practical Innovation</span>
              </div>
              <span style={{ color: 'var(--color-golden-yellow)', fontWeight: 800 }}>→</span>
              <div className="flt-philo-node">
                <Compass size={16} color="var(--color-golden-yellow)" />
                <span>Structured Delivery</span>
              </div>
              <span style={{ color: 'var(--color-primary-orange)', fontWeight: 800 }}>→</span>
              <div className="flt-philo-node flt-philo-node-active">
                <Sparkles size={16} />
                <span>Meaningful Impact</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="beam" tag="START A PROJECT" />

      {/* =====================================================================
          SECTION 05 – FINAL CTA
          ===================================================================== */}
      <section className="flt-ourwork-section flt-ourwork-section--dark flt-work-final-cta-section" aria-label="Final Call to Action" style={{ position: 'relative', overflow: 'hidden' }}>
        <DigitalUniverseBackground variant="hero" nodeCount={28} />
        <div className="flt-work-final-cta-mesh"></div>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="scale-up" className="flt-work-final-cta-box">
            <div className="flt-ourwork-badge flt-ourwork-badge--dark">
              <span className="flt-ourwork-badge-dot"></span>
              <span>Collaborate With Us</span>
            </div>

            <h2 className="flt-work-final-cta-title">
              Have a Challenge We Can Help Solve?
            </h2>

            <div style={{ marginTop: '12px' }}>
              <Link to="/request-consultation" className="flt-ourwork-btn-primary">
                <span>Start Your Project With Us</span>
                <ArrowRight size={18} />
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

export default OurWork
