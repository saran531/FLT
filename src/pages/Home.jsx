import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Code2,
  Bot,
  TrendingUp,
  Palette,
  Cpu,
  ShieldCheck,
  Rocket,
  Building2,
  UserCheck,
  GraduationCap,
  Building,
  Target,
  Lightbulb,
  Layers,
  Compass,
  BookOpen,
  CheckCircle2,
  Globe,
  Users,
  Briefcase,
  Layers3,
  Presentation,
  MessageSquare,
} from 'lucide-react'
import { SERVICES_DATA } from '../data/servicesData'
import { INDUSTRIES_DATA } from '../data/industriesData'
import DigitalUniverseBackground from '../components/effects/DigitalUniverseBackground'
import DigitalBlueprintGrid from '../components/effects/DigitalBlueprintGrid'
import TiltCard from '../components/effects/TiltCard'
import ScrollReveal from '../components/effects/ScrollReveal'
import CinematicDivider from '../components/effects/CinematicDivider'
import CardDetailModal from '../components/effects/CardDetailModal'
import '../styles/home.css'

function Home() {
  const [modalCard, setModalCard] = useState(null)
  return (
    <div className="flt-home">
      {/* =====================================================================
          SECTION 1 – HERO BANNER (Digital Universe Experience)
          ===================================================================== */}
      <section className="flt-hero-section" aria-label="Hero Banner">
        <DigitalUniverseBackground variant="hero" nodeCount={44} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="flt-hero-grid">
            {/* Left Column: Headline, Supporting Content & CTAs */}
            <ScrollReveal animation="fade-up" className="flt-hero-content">
              <div className="flt-badge">
                <span className="flt-badge-dot"></span>
                <span>Business Enablement & Digital Transformation</span>
              </div>

              <h1 className="flt-hero-headline">
                Transform Your Ideas Into{' '}
                <span className="flt-text-gradient">Digital Growth.</span>
              </h1>

              <p className="flt-hero-lead">
                Your business has the potential to achieve more. The right technology,
                creative thinking and business strategies can turn that potential into
                progress.
              </p>

              <p className="flt-hero-body">
                At FaithAndLifeTech, we empower startups, businesses, professionals and
                organisations with innovative technology solutions that simplify operations,
                strengthen digital presence and create opportunities for growth.
              </p>

              <div className="flt-hero-actions">
                <Link to="/contact" className="flt-btn-primary">
                  <span>Let's Discuss Your Business</span>
                  <ArrowRight size={18} />
                </Link>
                <Link to="/services" className="flt-btn-secondary">
                  <span>Explore Our Services</span>
                  <ArrowUpRight size={18} />
                </Link>
              </div>

              <div className="flt-hero-trust-bar">
                <div className="flt-trust-item">
                  <CheckCircle2 size={16} className="flt-trust-icon" />
                  <span>Purpose-Driven Tech</span>
                </div>
                <div className="flt-trust-item">
                  <CheckCircle2 size={16} className="flt-trust-icon" />
                  <span>Practical AI Adoption</span>
                </div>
                <div className="flt-trust-item">
                  <CheckCircle2 size={16} className="flt-trust-icon" />
                  <span>Scalable Growth Architecture</span>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Column: Creative Technology Visual */}
            <ScrollReveal animation="scale-up" delay={150} className="flt-hero-visual-wrapper">
              <div className="flt-hero-visual-container">
                <div className="flt-hero-glow-orb"></div>

                <div className="flt-tech-mesh">
                  {/* Connection Circuits SVG */}
                  <svg className="flt-mesh-svg" viewBox="0 0 460 460" fill="none">
                    <circle
                      cx="230"
                      cy="230"
                      r="165"
                      stroke="#FFC107"
                      strokeWidth="1.5"
                      strokeDasharray="4 6"
                      opacity="0.45"
                    />
                    <circle
                      cx="230"
                      cy="230"
                      r="110"
                      stroke="#FF6B00"
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                      opacity="0.35"
                    />

                    {/* Circuit lines from Center to Outer Nodes */}
                    <line x1="230" y1="230" x2="230" y2="60" stroke="#FF8C00" strokeWidth="2" strokeOpacity="0.4" />
                    <line x1="230" y1="230" x2="390" y2="165" stroke="#FF8C00" strokeWidth="2" strokeOpacity="0.4" />
                    <line x1="230" y1="230" x2="350" y2="380" stroke="#FFC107" strokeWidth="2" strokeOpacity="0.4" />
                    <line x1="230" y1="230" x2="110" y2="380" stroke="#FFC107" strokeWidth="2" strokeOpacity="0.4" />
                    <line x1="230" y1="230" x2="70" y2="165" stroke="#FF8C00" strokeWidth="2" strokeOpacity="0.4" />

                    {/* Inter-node perimeter lines */}
                    <line x1="230" y1="60" x2="390" y2="165" stroke="#FF6B00" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                    <line x1="390" y1="165" x2="350" y2="380" stroke="#FFC107" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                    <line x1="350" y1="380" x2="110" y2="380" stroke="#FF6B00" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                    <line x1="110" y1="380" x2="70" y2="165" stroke="#FFC107" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                    <line x1="70" y1="165" x2="230" y2="60" stroke="#FF6B00" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
                  </svg>

                  {/* Center Core Node */}
                  <div className="flt-core-node">
                    <Sparkles size={28} />
                    <span>FAITH &amp; LIFE</span>
                  </div>

                  {/* Node 1: People */}
                  <div className="flt-orbit-node flt-orbit-node--1" title="People & Talent">
                    <span className="flt-orbit-icon"><Users size={16} /></span>
                    <span>People</span>
                  </div>

                  {/* Node 2: Business */}
                  <div className="flt-orbit-node flt-orbit-node--2" title="Business Strategy">
                    <span className="flt-orbit-icon"><Briefcase size={16} /></span>
                    <span>Business</span>
                  </div>

                  {/* Node 3: AI Solutions */}
                  <div className="flt-orbit-node flt-orbit-node--3" title="AI & Automation">
                    <span className="flt-orbit-icon"><Bot size={16} /></span>
                    <span>AI Solutions</span>
                  </div>

                  {/* Node 4: Digital Platforms */}
                  <div className="flt-orbit-node flt-orbit-node--4" title="Digital Platforms">
                    <span className="flt-orbit-icon"><Globe size={16} /></span>
                    <span>Digital Platforms</span>
                  </div>

                  {/* Node 5: Innovation */}
                  <div className="flt-orbit-node flt-orbit-node--5" title="Continuous Innovation">
                    <span className="flt-orbit-icon"><Lightbulb size={16} /></span>
                    <span>Innovation</span>
                  </div>
                </div>

                {/* Floating Glass Accent Badge */}
                <div className="flt-hero-floating-badge">
                  <span className="sparkle-icon"><Sparkles size={16} /></span>
                  <span>Connecting Tech With Purpose</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="glow-line" tag="DIGITAL TRANSFORMATION MATRIX" />

      {/* =====================================================================
          SECTION 2 – INTRODUCTION TO FAITHANDLIFETECH (Digital Blueprint Grid)
          ===================================================================== */}
      <section className="flt-section flt-section--subtle" aria-label="Introduction to FaithAndLifeTech">
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // CORE.IDENTITY" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="flt-intro-grid">
            <ScrollReveal animation="fade-up" className="flt-intro-content">
              <div className="flt-badge">
                <span className="flt-badge-dot"></span>
                <span>About FaithAndLifeTech</span>
              </div>

              <h2 className="flt-section-title">
                Technology That Understands Business.{' '}
                <span className="flt-text-gradient">Solutions That Empower People.</span>
              </h2>

              <p className="flt-intro-p">
                Technology should do more than make things digital. It should{' '}
                <strong>make businesses better, processes simpler and opportunities more accessible.</strong>
              </p>

              <p className="flt-intro-p">
                FaithAndLifeTech is a business enablement and digital transformation partner
                helping businesses and professionals embrace technology with confidence.
              </p>

              <p className="flt-intro-p">
                From building a powerful digital presence to implementing AI-driven
                solutions, automating business processes and strengthening digital capabilities,
                we bring together the right expertise to help you move forward.
              </p>

              <div className="flt-intro-highlight-quote">
                &ldquo;We believe meaningful growth begins when technology meets purpose.&rdquo;
              </div>

              <div style={{ marginTop: '8px' }}>
                <Link to="/about-us" className="flt-btn-primary">
                  <span>Discover Who We Are</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </ScrollReveal>

            {/* Right Column: Visual Pillars of Enablement */}
            <ScrollReveal animation="scale-up" delay={150}>
              <div className="flt-intro-visual-card">
                <div className="flt-intro-visual-header">
                  <span className="flt-intro-visual-title">Our Transformation Focus</span>
                  <span className="flt-badge flt-badge--dark">Core Pillars</span>
                </div>

                <div className="flt-intro-pillars-list">
                  <div className="flt-intro-pillar-item">
                    <div className="flt-pillar-icon-box">
                      <Globe size={20} />
                    </div>
                    <div className="flt-pillar-info">
                      <span className="flt-pillar-title">Powerful Digital Presence</span>
                      <span className="flt-pillar-desc">
                        Modern platforms engineered to engage audiences and communicate real value.
                      </span>
                    </div>
                  </div>

                  <div className="flt-intro-pillar-item">
                    <div className="flt-pillar-icon-box">
                      <Bot size={20} />
                    </div>
                    <div className="flt-pillar-info">
                      <span className="flt-pillar-title">Applied AI &amp; Automation</span>
                      <span className="flt-pillar-desc">
                        Practical artificial intelligence workflows that save time and optimize operations.
                      </span>
                    </div>
                  </div>

                  <div className="flt-intro-pillar-item">
                    <div className="flt-pillar-icon-box">
                      <TrendingUp size={20} />
                    </div>
                    <div className="flt-pillar-info">
                      <span className="flt-pillar-title">Sustainable Business Growth</span>
                      <span className="flt-pillar-desc">
                        Strategic digital marketing and visibility that generates consistent opportunities.
                      </span>
                    </div>
                  </div>

                  <div className="flt-intro-pillar-item">
                    <div className="flt-pillar-icon-box">
                      <CheckCircle2 size={20} />
                    </div>
                    <div className="flt-pillar-info">
                      <span className="flt-pillar-title">Capability Enablement</span>
                      <span className="flt-pillar-desc">
                        Training and consulting that equips teams with future-ready digital competencies.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="circuit-seam" tag="INTEGRATED SOLUTIONS" />

      {/* =====================================================================
          SECTION 3 – OUR SERVICES (3D Floating Interface Cards)
          ===================================================================== */}
      <section className="flt-section" aria-label="Our Services">
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // SERVICE-GRID.06" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up" className="flt-section-header">
            <div className="flt-badge">
              <span className="flt-badge-dot"></span>
              <span>Our Service Portfolio</span>
            </div>
            <h2 className="flt-section-title">
              Everything You Need to Move Your{' '}
              <span className="flt-text-gradient">Business Forward.</span>
            </h2>
            <p className="flt-section-intro">
              Every business has different goals and challenges. Our integrated service
              portfolio brings together technology, creativity and business expertise to
              help you achieve them.
            </p>
          </ScrollReveal>

          <div className="flt-services-grid">
            {/* SERVICE 01 */}
            <ScrollReveal animation="fade-up" delay={50}>
              <TiltCard
                className="flt-service-card"
                style={{ cursor: 'pointer' }}
                onClick={() => setModalCard({ ...SERVICES_DATA[0], icon: Code2 })}
              >
                <div className="flt-service-card-top">
                  <div className="flt-service-icon-box">
                    <Code2 size={26} />
                  </div>
                  <span className="flt-service-num">SERVICE 01</span>
                </div>
                <h3 className="flt-service-title">Website &amp; Application Development</h3>
                <p className="flt-service-desc">
                  Build your digital foundation with professional websites and applications
                  that communicate your value, connect with customers and support business growth.
                </p>
                <Link
                  to="/services/website-application-development"
                  className="flt-card-cta-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>Explore Development Solutions</span>
                  <ArrowRight size={16} />
                </Link>
              </TiltCard>
            </ScrollReveal>

            {/* SERVICE 02 */}
            <ScrollReveal animation="fade-up" delay={120}>
              <TiltCard
                className="flt-service-card"
                style={{ cursor: 'pointer' }}
                onClick={() => setModalCard({ ...SERVICES_DATA[1], icon: Bot })}
              >
                <div className="flt-service-card-top">
                  <div className="flt-service-icon-box">
                    <Bot size={26} />
                  </div>
                  <span className="flt-service-num">SERVICE 02</span>
                </div>
                <h3 className="flt-service-title">AI Business Solutions</h3>
                <p className="flt-service-desc">
                  Discover how artificial intelligence can transform the way you work. We help
                  businesses explore, adopt and implement practical AI solutions to improve
                  productivity and decision-making.
                </p>
                <Link
                  to="/services/ai-business-solutions"
                  className="flt-card-cta-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>Explore AI Solutions</span>
                  <ArrowRight size={16} />
                </Link>
              </TiltCard>
            </ScrollReveal>

            {/* SERVICE 03 */}
            <ScrollReveal animation="fade-up" delay={190}>
              <TiltCard
                className="flt-service-card"
                style={{ cursor: 'pointer' }}
                onClick={() => setModalCard({ ...SERVICES_DATA[2], icon: TrendingUp })}
              >
                <div className="flt-service-card-top">
                  <div className="flt-service-icon-box">
                    <TrendingUp size={26} />
                  </div>
                  <span className="flt-service-num">SERVICE 03</span>
                </div>
                <h3 className="flt-service-title">Digital Marketing &amp; SEO</h3>
                <p className="flt-service-desc">
                  Get discovered by the people who matter. Strengthen your online visibility,
                  reach relevant audiences and create meaningful digital engagement through
                  strategic marketing and SEO.
                </p>
                <Link
                  to="/services/digital-marketing-seo"
                  className="flt-card-cta-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>Explore Digital Marketing</span>
                  <ArrowRight size={16} />
                </Link>
              </TiltCard>
            </ScrollReveal>

            {/* SERVICE 04 */}
            <ScrollReveal animation="fade-up" delay={260}>
              <TiltCard
                className="flt-service-card"
                style={{ cursor: 'pointer' }}
                onClick={() => setModalCard({ ...SERVICES_DATA[3], icon: Palette })}
              >
                <div className="flt-service-card-top">
                  <div className="flt-service-icon-box">
                    <Palette size={26} />
                  </div>
                  <span className="flt-service-num">SERVICE 04</span>
                </div>
                <h3 className="flt-service-title">Branding &amp; Creative Design</h3>
                <p className="flt-service-desc">
                  Make your brand memorable. We create professional brand identities and
                  creative communication materials that express your business personality and
                  build recognition.
                </p>
                <Link
                  to="/services/branding-creative-design"
                  className="flt-card-cta-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>Explore Branding Solutions</span>
                  <ArrowRight size={16} />
                </Link>
              </TiltCard>
            </ScrollReveal>

            {/* SERVICE 05 */}
            <ScrollReveal animation="fade-up" delay={330}>
              <TiltCard
                className="flt-service-card"
                style={{ cursor: 'pointer' }}
                onClick={() => setModalCard({ ...SERVICES_DATA[4], icon: Cpu })}
              >
                <div className="flt-service-card-top">
                  <div className="flt-service-icon-box">
                    <Cpu size={26} />
                  </div>
                  <span className="flt-service-num">SERVICE 05</span>
                </div>
                <h3 className="flt-service-title">Business Automation</h3>
                <p className="flt-service-desc">
                  Work smarter, not harder. Simplify repetitive tasks, streamline workflows
                  and establish efficient business processes through automation and structured
                  systems.
                </p>
                <Link
                  to="/services/business-automation"
                  className="flt-card-cta-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>Explore Automation</span>
                  <ArrowRight size={16} />
                </Link>
              </TiltCard>
            </ScrollReveal>

            {/* SERVICE 06 */}
            <ScrollReveal animation="fade-up" delay={400}>
              <TiltCard
                className="flt-service-card"
                style={{ cursor: 'pointer' }}
                onClick={() => setModalCard({ ...SERVICES_DATA[5], icon: ShieldCheck })}
              >
                <div className="flt-service-card-top">
                  <div className="flt-service-icon-box">
                    <ShieldCheck size={26} />
                  </div>
                  <span className="flt-service-num">SERVICE 06</span>
                </div>
                <h3 className="flt-service-title">Cloud, Email &amp; Security Solutions</h3>
                <p className="flt-service-desc">
                  Build a connected and secure digital workplace with professional business
                  email, cloud collaboration and technology security solutions.
                </p>
                <Link
                  to="/services/cloud-email-security"
                  className="flt-card-cta-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>Explore Cloud &amp; Security</span>
                  <ArrowRight size={16} />
                </Link>
              </TiltCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="glow-line" tag="AUDIENCE & INDUSTRY ARCHITECTURE" />

      {/* =====================================================================
          SECTION 4 – WHO WE EMPOWER (3D Floating Industry Cards)
          ===================================================================== */}
      <section className="flt-section flt-section--subtle" aria-label="Who We Empower">
        <div className="container">
          <ScrollReveal animation="fade-up" className="flt-section-header">
            <div className="flt-badge">
              <span className="flt-badge-dot"></span>
              <span>Audience &amp; Industry Alignment</span>
            </div>
            <h2 className="flt-section-title">
              Solutions Designed Around{' '}
              <span className="flt-text-gradient">Your Ambitions.</span>
            </h2>
            <p className="flt-section-intro">
              Whether you are starting with an idea, growing a business or managing an
              established organisation, we understand that your technology needs evolve
              with your journey.
            </p>
          </ScrollReveal>

          <div className="flt-empower-grid-wrap">
            {/* Card 1: Startups & Entrepreneurs */}
            <TiltCard
              className="flt-empower-card flt-empower-item-5"
              style={{ cursor: 'pointer' }}
              onClick={() => setModalCard({ ...INDUSTRIES_DATA[0], icon: Rocket })}
            >
              <div className="flt-empower-header-row">
                <div className="flt-empower-icon">
                  <Rocket size={24} />
                </div>
                <h3 className="flt-empower-title">Startups &amp; Entrepreneurs</h3>
              </div>
              <p className="flt-empower-desc">
                Turn your ideas into a professional business presence. Establish your
                digital foundation and build systems that support your entrepreneurial
                journey.
              </p>
              <Link
                to="/industries/startups"
                className="flt-card-cta-link"
                onClick={(e) => e.stopPropagation()}
              >
                <span>Learn More</span>
                <ArrowRight size={16} />
              </Link>
            </TiltCard>

            {/* Card 2: Small & Medium Businesses */}
            <TiltCard
              className="flt-empower-card flt-empower-item-5"
              style={{ cursor: 'pointer' }}
              onClick={() => setModalCard({ ...INDUSTRIES_DATA[1], icon: Building2 })}
            >
              <div className="flt-empower-header-row">
                <div className="flt-empower-icon">
                  <Building2 size={24} />
                </div>
                <h3 className="flt-empower-title">Small &amp; Medium Businesses</h3>
              </div>
              <p className="flt-empower-desc">
                Strengthen your operations, improve visibility and adopt technology that
                supports sustainable business growth.
              </p>
              <Link
                to="/industries/small-medium-businesses"
                className="flt-card-cta-link"
                onClick={(e) => e.stopPropagation()}
              >
                <span>Learn More</span>
                <ArrowRight size={16} />
              </Link>
            </TiltCard>

            {/* Card 3: Professionals & Consultants */}
            <TiltCard
              className="flt-empower-card flt-empower-item-5"
              style={{ cursor: 'pointer' }}
              onClick={() => setModalCard({ ...INDUSTRIES_DATA[2], icon: UserCheck })}
            >
              <div className="flt-empower-header-row">
                <div className="flt-empower-icon">
                  <UserCheck size={24} />
                </div>
                <h3 className="flt-empower-title">Professionals &amp; Consultants</h3>
              </div>
              <p className="flt-empower-desc">
                Build your professional identity, establish credibility and connect with
                more opportunities through digital solutions.
              </p>
              <Link
                to="/industries/professionals-consultants"
                className="flt-card-cta-link"
                onClick={(e) => e.stopPropagation()}
              >
                <span>Learn More</span>
                <ArrowRight size={16} />
              </Link>
            </TiltCard>

            {/* Card 4: Educational Institutions */}
            <TiltCard
              className="flt-empower-card flt-empower-item-5"
              style={{ cursor: 'pointer' }}
              onClick={() => setModalCard({ ...INDUSTRIES_DATA[3], icon: GraduationCap })}
            >
              <div className="flt-empower-header-row">
                <div className="flt-empower-icon">
                  <GraduationCap size={24} />
                </div>
                <h3 className="flt-empower-title">Educational Institutions</h3>
              </div>
              <p className="flt-empower-desc">
                Embrace digital learning, technology-enabled administration and
                professional development opportunities.
              </p>
              <Link
                to="/industries/educational-institutions"
                className="flt-card-cta-link"
                onClick={(e) => e.stopPropagation()}
              >
                <span>Learn More</span>
                <ArrowRight size={16} />
              </Link>
            </TiltCard>

            {/* Card 5: Organisations & Enterprises */}
            <TiltCard
              className="flt-empower-card flt-empower-item-5"
              style={{ cursor: 'pointer' }}
              onClick={() => setModalCard({ ...INDUSTRIES_DATA[4], icon: Building })}
            >
              <div className="flt-empower-header-row">
                <div className="flt-empower-icon">
                  <Building size={24} />
                </div>
                <h3 className="flt-empower-title">Organisations &amp; Enterprises</h3>
              </div>
              <p className="flt-empower-desc">
                Explore integrated digital solutions, process optimisation and technology
                adoption to support organisational objectives.
              </p>
              <Link
                to="/industries/organisations-enterprises"
                className="flt-card-cta-link"
                onClick={(e) => e.stopPropagation()}
              >
                <span>Learn More</span>
                <ArrowRight size={16} />
              </Link>
            </TiltCard>
          </div>

          <div className="flt-empower-cta-row">
            <Link to="/industries" className="flt-btn-primary">
              <span>Explore Solutions by Industry</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="light-to-dark" tag="STRATEGIC PRINCIPLES" />

      {/* =====================================================================
          SECTION 5 – WHY FAITHANDLIFETECH? (Digital Universe Dark Mode)
          ===================================================================== */}
      <section className="flt-section flt-section--dark flt-why-section" aria-label="Why FaithAndLifeTech">
        <DigitalUniverseBackground variant="dark" nodeCount={32} />
        <DigitalBlueprintGrid variant="dark" codeStamp="SYS.FLT // STRATEGY.WHY" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up" className="flt-section-header">
            <div className="flt-badge flt-badge--dark">
              <span className="flt-badge-dot"></span>
              <span>Our Foundational Principles</span>
            </div>
            <h2 className="flt-section-title">
              Your Vision. Our Technology.{' '}
              <span className="flt-text-gradient">Shared Progress.</span>
            </h2>
            <p className="flt-section-intro">
              Choosing the right technology partner is about more than selecting a
              service. It is about finding someone who understands your goals and works
              alongside you to achieve them.
            </p>
          </ScrollReveal>

          <div className="flt-why-grid">
            {/* WHY 1 */}
            <ScrollReveal animation="fade-up" delay={60}>
              <TiltCard className="flt-why-card">
                <div className="flt-why-icon-box">
                  <Target size={28} />
                </div>
                <h3 className="flt-why-card-title">Technology Centred on Real Needs</h3>
                <p className="flt-why-card-desc">
                  We don't implement technology for the sake of complexity. We focus on
                  solutions that solve real problems, simplify workflows and create genuine
                  value for your business.
                </p>
              </TiltCard>
            </ScrollReveal>

            {/* WHY 2 */}
            <ScrollReveal animation="fade-up" delay={140}>
              <TiltCard className="flt-why-card">
                <div className="flt-why-icon-box">
                  <Layers size={28} />
                </div>
                <h3 className="flt-why-card-title">Integrated Solutions Under One Roof</h3>
                <p className="flt-why-card-desc">
                  From web development and branding to AI, automation and digital marketing,
                  our services connect seamlessly to provide a complete and cohesive
                  technology experience.
                </p>
              </TiltCard>
            </ScrollReveal>

            {/* WHY 3 */}
            <ScrollReveal animation="fade-up" delay={220}>
              <TiltCard className="flt-why-card">
                <div className="flt-why-icon-box">
                  <Compass size={28} />
                </div>
                <h3 className="flt-why-card-title">Clear Communication &amp; Honest Guidance</h3>
                <p className="flt-why-card-desc">
                  Technology should be easy to understand. We explain options clearly, offer
                  honest recommendations and work transparently at every stage of the
                  journey.
                </p>
              </TiltCard>
            </ScrollReveal>

            {/* WHY 4 */}
            <ScrollReveal animation="fade-up" delay={300}>
              <TiltCard className="flt-why-card">
                <div className="flt-why-icon-box">
                  <BookOpen size={28} />
                </div>
                <h3 className="flt-why-card-title">Long-Term Enablement &amp; Knowledge</h3>
                <p className="flt-why-card-desc">
                  Our goal is not just to deliver solutions, but to help you understand and
                  manage them with confidence. We empower you with the knowledge to make
                  informed decisions.
                </p>
              </TiltCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="dark-to-light" tag="METHODOLOGY & APPROACH" />

      {/* =====================================================================
          SECTION 6 – OUR APPROACH
          ===================================================================== */}
      <section className="flt-section" aria-label="Our Approach">
        <div className="container">
          <ScrollReveal animation="fade-up" className="flt-section-header">
            <div className="flt-badge">
              <span className="flt-badge-dot"></span>
              <span>Our Structured Engagement Model</span>
            </div>
            <h2 className="flt-section-title">
              A Thoughtful, Structured Way to{' '}
              <span className="flt-text-gradient">Bring Ideas to Life.</span>
            </h2>
            <p className="flt-section-intro">
              Successful technology solutions begin with understanding and end with
              meaningful results. Here is how we work with you:
            </p>
          </ScrollReveal>

          <div className="flt-home-process-container">
            {/* Subtle connecting progress line behind cards */}
            <div className="flt-home-process-connector" aria-hidden="true" />

            <div className="flt-home-process-grid">
              {/* Step 1: Understand */}
              <ScrollReveal animation="fade-up" delay={50}>
                <div className="flt-home-process-card">
                  <div className="flt-home-process-top">
                    <div className="flt-home-process-icon" aria-hidden="true">
                      <Compass size={26} />
                    </div>
                    <span className="flt-home-process-num">01</span>
                  </div>
                  <h3 className="flt-home-process-title">Understand</h3>
                  <p className="flt-home-process-desc">
                    We begin by listening. We understand your business, your audience, your
                    challenges and your objectives.
                  </p>
                </div>
              </ScrollReveal>

              {/* Step 2: Plan & Design */}
              <ScrollReveal animation="fade-up" delay={120}>
                <div className="flt-home-process-card">
                  <div className="flt-home-process-top">
                    <div className="flt-home-process-icon" aria-hidden="true">
                      <Target size={26} />
                    </div>
                    <span className="flt-home-process-num">02</span>
                  </div>
                  <h3 className="flt-home-process-title">Plan &amp; Design</h3>
                  <p className="flt-home-process-desc">
                    We design practical solutions, outline clear milestones and define a roadmap
                    aligned with your priorities.
                  </p>
                </div>
              </ScrollReveal>

              {/* Step 3: Build & Implement */}
              <ScrollReveal animation="fade-up" delay={190}>
                <div className="flt-home-process-card">
                  <div className="flt-home-process-top">
                    <div className="flt-home-process-icon" aria-hidden="true">
                      <Code2 size={26} />
                    </div>
                    <span className="flt-home-process-num">03</span>
                  </div>
                  <h3 className="flt-home-process-title">Build &amp; Implement</h3>
                  <p className="flt-home-process-desc">
                    Using modern tools and proven methods, we develop, test and deploy your
                    solutions with care and attention to quality.
                  </p>
                </div>
              </ScrollReveal>

              {/* Step 4: Enable & Support */}
              <ScrollReveal animation="fade-up" delay={260}>
                <div className="flt-home-process-card">
                  <div className="flt-home-process-top">
                    <div className="flt-home-process-icon" aria-hidden="true">
                      <ShieldCheck size={26} />
                    </div>
                    <span className="flt-home-process-num">04</span>
                  </div>
                  <h3 className="flt-home-process-title">Enable &amp; Support</h3>
                  <p className="flt-home-process-desc">
                    We ensure you are equipped to use, manage and benefit from your new digital
                    capabilities, with ongoing guidance when needed.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>

          <div className="flt-approach-cta-wrap">
            <Link to="/request-consultation" className="flt-btn-primary">
              <span>Start With a Consultation</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="glow-line" tag="VERIFIED PROJECT SHOWCASE" />

      {/* =====================================================================
          SECTION 7 – OUR WORK (3D Floating Project Cards)
          ===================================================================== */}
      <section className="flt-section flt-section--subtle" aria-label="Our Work">
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // SHOWCASE.PORTFOLIO" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up" className="flt-section-header">
            <div className="flt-badge">
              <span className="flt-badge-dot"></span>
              <span>Portfolio &amp; Solutions</span>
            </div>
            <h2 className="flt-section-title">
              Ideas Into Action.{' '}
              <span className="flt-text-gradient">Solutions Into Impact.</span>
            </h2>
            <p className="flt-section-intro">
              Every project represents an opportunity to solve a problem, simplify a
              process or create something meaningful.
            </p>
            <p className="flt-section-intro">
              Explore selected projects, digital solutions, creative work and business
              transformation initiatives delivered through FaithAndLifeTech.
            </p>
          </ScrollReveal>

          <div className="flt-work-grid">
            {/* Project Showcase 1 */}
            <ScrollReveal animation="fade-up" delay={60}>
              <TiltCard className="flt-work-card">
                <div className="flt-work-preview-placeholder">
                  <div className="flt-work-preview-pattern"></div>
                  <div className="flt-work-placeholder-graphic">
                    <Code2 size={40} />
                    <span className="flt-work-placeholder-badge">Digital Platforms</span>
                  </div>
                </div>
                <div className="flt-work-card-body">
                  <span className="flt-work-card-category">Web &amp; Application Development</span>
                  <h3 className="flt-work-card-title">Scalable Enterprise Web Architecture</h3>
                  <p className="flt-work-card-desc">
                    Responsive digital web platforms built with modern technology stacks,
                    streamlined user journeys, and robust cloud performance.
                  </p>
                  <Link to="/our-work/portfolio" className="flt-card-cta-link">
                    <span>View Project Details</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </TiltCard>
            </ScrollReveal>

            {/* Project Showcase 2 */}
            <ScrollReveal animation="fade-up" delay={140}>
              <TiltCard className="flt-work-card">
                <div className="flt-work-preview-placeholder">
                  <div className="flt-work-preview-pattern"></div>
                  <div className="flt-work-placeholder-graphic">
                    <Bot size={40} />
                    <span className="flt-work-placeholder-badge">Intelligent Systems</span>
                  </div>
                </div>
                <div className="flt-work-card-body">
                  <span className="flt-work-card-category">AI Business Solutions &amp; Automation</span>
                  <h3 className="flt-work-card-title">AI Workflow &amp; Process Integration</h3>
                  <p className="flt-work-card-desc">
                    Intelligent automation implementations designed to eliminate repetitive
                    manual operations and boost decision-making efficiency.
                  </p>
                  <Link to="/our-work/case-studies" className="flt-card-cta-link">
                    <span>Read Case Study</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </TiltCard>
            </ScrollReveal>

            {/* Project Showcase 3 */}
            <ScrollReveal animation="fade-up" delay={220}>
              <TiltCard className="flt-work-card">
                <div className="flt-work-preview-placeholder">
                  <div className="flt-work-preview-pattern"></div>
                  <div className="flt-work-placeholder-graphic">
                    <Palette size={40} />
                    <span className="flt-work-placeholder-badge">Brand Identity</span>
                  </div>
                </div>
                <div className="flt-work-card-body">
                  <span className="flt-work-card-category">Branding &amp; Creative Strategy</span>
                  <h3 className="flt-work-card-title">Comprehensive Brand Ecosystem</h3>
                  <p className="flt-work-card-desc">
                    Memorable brand identities, digital design systems, and cohesive visual
                    communication assets built to establish market authority.
                  </p>
                  <Link to="/our-work/portfolio" className="flt-card-cta-link">
                    <span>View Portfolio Preview</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </TiltCard>
            </ScrollReveal>
          </div>

          <div className="flt-work-actions-row">
            <Link to="/our-work" className="flt-btn-primary">
              <span>Explore Our Work</span>
              <ArrowRight size={18} />
            </Link>
            <Link to="/our-work/case-studies" className="flt-btn-secondary">
              <span>Explore Case Studies</span>
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="circuit-seam" tag="KNOWLEDGE & CONSULTING" />

      {/* =====================================================================
          SECTION 8 – TRAINING & CONSULTING HIGHLIGHT
          ===================================================================== */}
      <section className="flt-section" aria-label="Training & Consulting Highlight">
        <div className="container">
          <div className="flt-training-container">
            <ScrollReveal animation="fade-up" className="flt-training-content">
              <div className="flt-badge">
                <span className="flt-badge-dot"></span>
                <span>Upskilling &amp; Strategic Advisory</span>
              </div>

              <h2 className="flt-section-title">
                Knowledge Creates Possibilities.{' '}
                <span className="flt-text-gradient">Learning Creates Growth.</span>
              </h2>

              <p className="flt-intro-p">
                We believe knowledge is a powerful foundation for personal and business
                development.
              </p>

              <p className="flt-intro-p">
                Through training, workshops and business consulting, we help individuals
                and organisations understand emerging technologies, improve capabilities
                and prepare for a changing business environment.
              </p>

              <div style={{ marginTop: '12px' }}>
                <Link to="/training-consulting" className="flt-btn-primary">
                  <span>Explore Training &amp; Consulting</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="scale-up" delay={120} className="flt-training-cards-stack">
              <div className="flt-training-item">
                <div className="flt-training-icon-wrap">
                  <Presentation size={24} />
                </div>
                <div>
                  <div className="flt-training-item-title">Corporate Training &amp; Workshops</div>
                  <div className="flt-training-item-desc">
                    Hands-on practical training designed to upskill teams on modern digital tools.
                  </div>
                </div>
              </div>

              <div className="flt-training-item">
                <div className="flt-training-icon-wrap">
                  <Bot size={24} />
                </div>
                <div>
                  <div className="flt-training-item-title">AI &amp; Emerging Tech Literacy</div>
                  <div className="flt-training-item-desc">
                    Demystifying artificial intelligence for managers, teams, and professionals.
                  </div>
                </div>
              </div>

              <div className="flt-training-item">
                <div className="flt-training-icon-wrap">
                  <Briefcase size={24} />
                </div>
                <div>
                  <div className="flt-training-item-title">Business &amp; Tech Consulting</div>
                  <div className="flt-training-item-desc">
                    Strategic roadmaps and digital enablement advisory to support sustained growth.
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="glow-line" tag="EDITORIAL & INSIGHTS HUB" />

      {/* =====================================================================
          SECTION 9 – RESOURCES HIGHLIGHT (3D Floating Resource Cards)
          ===================================================================== */}
      <section className="flt-section flt-section--subtle" aria-label="Resources Highlight">
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // KNOWLEDGE.CENTER" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up" className="flt-section-header">
            <div className="flt-badge">
              <span className="flt-badge-dot"></span>
              <span>Knowledge Center</span>
            </div>
            <h2 className="flt-section-title">
              Learn. Explore.{' '}
              <span className="flt-text-gradient">Innovate. Grow.</span>
            </h2>
            <p className="flt-section-intro">
              Technology and business are constantly evolving. Stay informed with practical
              insights, technology updates, AI developments, business growth ideas and
              learning resources.
            </p>
          </ScrollReveal>

          <div className="flt-resources-grid">
            {/* Resource Card 1 */}
            <ScrollReveal animation="fade-up" delay={60}>
              <TiltCard
                className="flt-resource-card"
                style={{ cursor: 'pointer' }}
                onClick={() =>
                  setModalCard({
                    title: 'Technology Insights',
                    tag: 'Insights',
                    icon: Globe,
                    headline: 'Practical Analysis & Emerging Tech Landscapes',
                    description:
                      'Practical analysis, architectural trends, and technology updates shaping modern enterprise solutions.\n\nExplore in-depth articles, engineering viewpoints, and digital transformation benchmarks curated to keep your technical strategy aligned with modern developments.',
                    topics: [
                      'Enterprise Cloud Architecture',
                      'Modern Web Application Frameworks',
                      'Data Security & Zero-Trust Best Practices',
                      'DevOps & Continuous Delivery Strategies',
                      'Legacy Modernisation Roadmaps',
                    ],
                    businessOutcomes:
                      'Informed technology investment decisions and strategic digital alignment.',
                    cta: 'Read Technology Insights',
                    route: '/resources/technology-insights',
                  })
                }
              >
                <div className="flt-resource-top">
                  <div className="flt-resource-icon">
                    <Globe size={22} />
                  </div>
                  <span className="flt-resource-tag">Insights</span>
                </div>
                <h3 className="flt-resource-title">Technology Insights</h3>
                <p className="flt-resource-desc">
                  Practical analysis, architectural trends, and technology updates shaping
                  modern enterprise solutions.
                </p>
                <Link
                  to="/resources/technology-insights"
                  className="flt-card-cta-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>View Insights</span>
                  <ArrowRight size={16} />
                </Link>
              </TiltCard>
            </ScrollReveal>

            {/* Resource Card 2 */}
            <ScrollReveal animation="fade-up" delay={120}>
              <TiltCard
                className="flt-resource-card"
                style={{ cursor: 'pointer' }}
                onClick={() =>
                  setModalCard({
                    title: 'AI & Innovation',
                    tag: 'AI & Tech',
                    icon: Bot,
                    headline: 'Applied Artificial Intelligence for Real-World Workflows',
                    description:
                      'Explorations of machine intelligence, practical use-cases, and innovative workflows for modern businesses.\n\nDemystifying generative AI, process automation, and intelligent assistants so your team can capitalize on efficiency without unnecessary complexity.',
                    topics: [
                      'Generative AI for Business Operations',
                      'Prompt Engineering & Agentic Workflows',
                      'Intelligent Document Processing',
                      'Customer Service AI Automation',
                      'Ethical AI & Data Governance',
                    ],
                    businessOutcomes:
                      'Productivity acceleration, reduced operational overhead, and automated insight extraction.',
                    cta: 'Explore AI Topics',
                    route: '/resources/ai-innovation',
                  })
                }
              >
                <div className="flt-resource-top">
                  <div className="flt-resource-icon">
                    <Bot size={22} />
                  </div>
                  <span className="flt-resource-tag">AI &amp; Tech</span>
                </div>
                <h3 className="flt-resource-title">AI &amp; Innovation</h3>
                <p className="flt-resource-desc">
                  Explorations of machine intelligence, practical use-cases, and innovative
                  workflows for modern businesses.
                </p>
                <Link
                  to="/resources/ai-innovation"
                  className="flt-card-cta-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>Explore AI Topics</span>
                  <ArrowRight size={16} />
                </Link>
              </TiltCard>
            </ScrollReveal>

            {/* Resource Card 3 */}
            <ScrollReveal animation="fade-up" delay={180}>
              <TiltCard
                className="flt-resource-card"
                style={{ cursor: 'pointer' }}
                onClick={() =>
                  setModalCard({
                    title: 'Business Growth',
                    tag: 'Strategy',
                    icon: TrendingUp,
                    headline: 'Sustainable Scaling & Digital Strategy',
                    description:
                      'Strategic perspectives on operational streamlining, customer acquisition, and digital capability expansion.\n\nPractical guidance for founders, executives, and business leaders seeking steady, compounding digital advantage.',
                    topics: [
                      'Customer Acquisition Channel Optimisation',
                      'Operational Bottleneck Elimination',
                      'Unit Economics & Digital ROI',
                      'Standard Operating Procedures (SOPs)',
                      'Sustainable Scaling Frameworks',
                    ],
                    businessOutcomes:
                      'Clear strategic clarity, operational predictability, and measurable business growth.',
                    cta: 'Read Perspectives',
                    route: '/resources/business-growth',
                  })
                }
              >
                <div className="flt-resource-top">
                  <div className="flt-resource-icon">
                    <TrendingUp size={22} />
                  </div>
                  <span className="flt-resource-tag">Strategy</span>
                </div>
                <h3 className="flt-resource-title">Business Growth</h3>
                <p className="flt-resource-desc">
                  Strategic perspectives on operational streamlining, customer acquisition,
                  and digital capability expansion.
                </p>
                <Link
                  to="/resources/business-growth"
                  className="flt-card-cta-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>Read Perspectives</span>
                  <ArrowRight size={16} />
                </Link>
              </TiltCard>
            </ScrollReveal>

            {/* Resource Card 4 */}
            <ScrollReveal animation="fade-up" delay={240}>
              <TiltCard
                className="flt-resource-card"
                style={{ cursor: 'pointer' }}
                onClick={() =>
                  setModalCard({
                    title: 'Guides & Downloads',
                    tag: 'Downloads',
                    icon: Layers3,
                    headline: 'Actionable Frameworks & Implementation Checklists',
                    description:
                      'Curated frameworks, checklists, and reference guides to support your digital transformation roadmap.\n\nDownload practical toolkits designed to help teams execute projects with consistency and speed.',
                    topics: [
                      'Digital Readiness Assessment Matrix',
                      'Website Launch Checklist & SEO Audit Guide',
                      'AI Adoption Roadmap Template',
                      'Standard Operating Procedure Starter Kit',
                      'Cloud Security Hardening Checklist',
                    ],
                    businessOutcomes:
                      'Accelerated execution, standardised quality, and reduced implementation friction.',
                    cta: 'Access Guides',
                    route: '/resources/guides-downloads',
                  })
                }
              >
                <div className="flt-resource-top">
                  <div className="flt-resource-icon">
                    <Layers3 size={22} />
                  </div>
                  <span className="flt-resource-tag">Downloads</span>
                </div>
                <h3 className="flt-resource-title">Guides &amp; Downloads</h3>
                <p className="flt-resource-desc">
                  Curated frameworks, checklists, and reference guides to support your digital
                  transformation roadmap.
                </p>
                <Link
                  to="/resources/guides-downloads"
                  className="flt-card-cta-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>Access Guides</span>
                  <ArrowRight size={16} />
                </Link>
              </TiltCard>
            </ScrollReveal>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Link to="/resources" className="flt-btn-primary">
              <span>Explore Our Resources</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="light-to-dark" tag="ACTION MATRIX" />

      {/* =====================================================================
          SECTION 10 – FINAL CALL TO ACTION (Digital Universe Dark Finale)
          ===================================================================== */}
      <section className="flt-final-cta-section" aria-label="Final Call to Action">
        <DigitalUniverseBackground variant="dark" nodeCount={36} />
        <DigitalBlueprintGrid variant="dark" codeStamp="SYS.FLT // ACTION.LAUNCH" />
        <div className="flt-final-cta-mesh"></div>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="scale-up" className="flt-final-cta-box">
            <div className="flt-badge flt-badge--dark">
              <span className="flt-badge-dot"></span>
              <span>Start Your Transformation</span>
            </div>

            <h2 className="flt-final-cta-title">
              Your Next Chapter of{' '}
              <span className="flt-text-gradient">Growth Starts Here.</span>
            </h2>

            <p className="flt-final-cta-desc">
              Whether you are building something new, improving what already exists or
              exploring the possibilities of technology, we would love to understand your
              vision.
            </p>

            <p className="flt-final-cta-desc" style={{ marginTop: '-8px' }}>
              Let's turn your business challenges into opportunities and your ideas into
              meaningful progress.
            </p>

            <div className="flt-final-cta-buttons">
              <Link to="/request-consultation" className="flt-btn-primary">
                <span>Request a Consultation</span>
                <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="flt-btn-secondary flt-btn-secondary--dark">
                <span>Contact Our Team</span>
                <MessageSquare size={18} />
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

export default Home
