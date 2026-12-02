import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Sparkles,
  ArrowRight,
  ChevronRight,
  Eye,
  Target,
  ShieldCheck,
  Lightbulb,
  HeartHandshake,
  BookOpen,
  Award,
  Zap,
  Users,
  TrendingUp,
  Bot,
  Cpu,
  Layers,
  CheckCircle2,
  Check,
} from 'lucide-react'
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground'
import DigitalBlueprintGrid from '../../components/effects/DigitalBlueprintGrid'
import TiltCard from '../../components/effects/TiltCard'
import CinematicDivider from '../../components/effects/CinematicDivider'
import AboutWallIntro from '../../components/aboutIntro/AboutWallIntro'
import CrackHeading from '../../components/aboutIntro/CrackHeading'
import SequentialSection, {
  SectionCrackHeading,
  SectionSupport,
} from '../../components/aboutIntro/SequentialSection'
import { useIntro } from '../../context/IntroContext'
import '../../styles/about.css'

const HERO_HEADING_SEGMENTS = [
  { text: 'Empowering', tone: 'base' },
  { text: 'People.', tone: 'orange' },
  { text: 'Enabling', tone: 'base' },
  { text: 'Businesses.', tone: 'yellow' },
  { text: 'Enriching', tone: 'base' },
  { text: 'Lives.', tone: 'gradient' },
]

const EXPLORE_HEADING_SEGMENTS = [
  { text: 'Discover Our Story, Pillars &', tone: 'base' },
  { text: 'Leadership.', tone: 'gradient' },
]

const WHO_HEADING_SEGMENTS = [
  { text: 'A Partner in Your Digital and', tone: 'base' },
  { text: 'Business Growth Journey.', tone: 'gradient' },
]

const STORY_HEADING_SEGMENTS = [
  { text: 'Built on Knowledge. Driven by Innovation.', tone: 'base' },
  { text: 'Inspired by Possibilities.', tone: 'gradient' },
]

const VALUES_HEADING_SEGMENTS = [
  { text: 'The Principles That', tone: 'base' },
  { text: 'Guide Us.', tone: 'gradient' },
]

const PHILO_HEADING_SEGMENTS = [
  { text: 'Technology Is a Tool.', tone: 'base' },
  { text: 'Empowerment Is the Purpose.', tone: 'gradient' },
]

const FOUNDER_HEADING_SEGMENTS = [
  { text: 'Leadership Driven by Business Understanding', tone: 'base' },
  { text: 'and Innovation.', tone: 'gradient' },
]

const COMMIT_HEADING_SEGMENTS = [
  { text: 'Your Growth Is the Purpose', tone: 'base' },
  { text: 'Behind Our Work.', tone: 'gradient' },
]

const CTA_HEADING_SEGMENTS = [
  { text: "Let's Build Something", tone: 'base' },
  { text: 'Meaningful Together.', tone: 'gradient' },
]

function AboutUs() {
  const { showIntro: globalEarthIntroActive } = useIntro()
  const breachOriginRef = useRef(null)

  const [reducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  const [introStage, setIntroStage] = useState(() => (reducedMotion ? 'complete' : 'wall'))
  const [unlockedOrder, setUnlockedOrder] = useState(() => (reducedMotion ? 99 : 0))
  const [forceAll, setForceAll] = useState(() => reducedMotion)

  const handleWallBroken = useCallback(() => {
    setIntroStage((prev) => (prev === 'wall' ? 'heroHeading' : prev))
  }, [])

  const handleHeroHeadingAssembled = useCallback(() => {
    setIntroStage((prev) => (prev === 'complete' ? 'complete' : 'heroContent'))
  }, [])

  // Dissolve wall & finish Hero entrance before unlocking sequential sections
  useEffect(() => {
    if (introStage !== 'heroContent') return undefined

    const completeTimer = window.setTimeout(() => {
      setIntroStage('complete')
      setUnlockedOrder((prev) => Math.max(prev, 1))
    }, 850)

    return () => {
      window.clearTimeout(completeTimer)
    }
  }, [introStage])

  const handleSkipIntro = useCallback(() => {
    setForceAll(true)
    setUnlockedOrder(99)
    setIntroStage('complete')
  }, [])

  const handleSectionVisible = useCallback((order) => {
    setUnlockedOrder((prev) => (order > prev ? order : prev))
  }, [])

  const handleSectionComplete = useCallback((order) => {
    setUnlockedOrder((prev) => Math.max(prev, order + 1))
  }, [])

  const heroSupportRevealed = introStage === 'heroContent' || introStage === 'complete' || forceAll
  const belowVisible = introStage === 'heroContent' || introStage === 'complete' || forceAll

  return (
    <div className="flt-about" style={{ position: 'relative' }}>
      {/* =====================================================================
          SECTION 01 – ABOUT HERO (Wall-Breaking & Letter Emergence Stage)
          ===================================================================== */}
      <section
        className={`flt-about-hero${introStage !== 'complete' ? ' flt-about-hero--wall-active' : ''}`}
        aria-label="About Us Hero"
        style={{ position: 'relative', overflow: 'hidden' }}
      >
        {introStage !== 'complete' && (
          <AboutWallIntro
            active={!globalEarthIntroActive}
            isEmerging={introStage === 'heroHeading'}
            isDissolving={introStage === 'heroContent'}
            breachOriginRef={breachOriginRef}
            onWallBroken={handleWallBroken}
            onSkip={handleSkipIntro}
          />
        )}

        <DigitalUniverseBackground variant="subtle" nodeCount={36} />
        <div
          className="container"
          style={{ position: 'relative', zIndex: introStage !== 'complete' ? 'auto' : 2 }}
        >
          <div
            className="flt-about-hero-grid"
            style={{ pointerEvents: heroSupportRevealed ? 'auto' : 'none' }}
          >
            {/* Content Column */}
            <div className="flt-about-hero-content">
              <div
                className={`flt-about-badge ${heroSupportRevealed ? 'flt-about-hero-support-revealed' : 'flt-about-hero-support-hidden'}`}
              >
                <span className="flt-about-badge-dot"></span>
                <span>About Faithandlifetech</span>
              </div>

              <CrackHeading
                as="h1"
                className="flt-about-hero-headline"
                segments={HERO_HEADING_SEGMENTS}
                trigger={introStage === 'heroHeading'}
                forceReveal={forceAll || introStage === 'complete'}
                reducedMotion={reducedMotion}
                originRef={breachOriginRef}
                isHero
                onAssembled={handleHeroHeadingAssembled}
              />

              <p
                className={`flt-about-hero-lead ${heroSupportRevealed ? 'flt-about-hero-support-revealed' : 'flt-about-hero-support-hidden'}`}
              >
                We believe technology has the power to transform businesses, strengthen
                communities and create opportunities.
              </p>

              <p
                className={`flt-about-hero-body ${heroSupportRevealed ? 'flt-about-hero-support-revealed' : 'flt-about-hero-support-hidden'}`}
              >
                Faithandlifetech was established with a purpose: to make technology,
                innovation and business knowledge accessible and meaningful for those who
                aspire to grow.
              </p>

              <div
                className={`flt-about-hero-pills ${heroSupportRevealed ? 'flt-about-hero-support-revealed' : 'flt-about-hero-support-hidden'}`}
              >
                <div className="flt-about-pill-item">
                  <CheckCircle2 size={16} className="flt-about-pill-icon" />
                  <span>We understand your business</span>
                </div>
                <div className="flt-about-pill-item">
                  <CheckCircle2 size={16} className="flt-about-pill-icon" />
                  <span>Technology that works for you</span>
                </div>
                <div className="flt-about-pill-item">
                  <CheckCircle2 size={16} className="flt-about-pill-icon" />
                  <span>Practical solutions for meaningful progress</span>
                </div>
              </div>
            </div>

            {/* Visual Column */}
            <div
              className={`flt-about-hero-visual-wrapper ${heroSupportRevealed ? 'flt-about-hero-visual-revealed' : 'flt-about-hero-visual-hidden'}`}
            >
              <div className="flt-about-hero-visual-box">
                <div className="flt-about-hero-glow"></div>

                <div className="flt-about-hero-orbit-canvas" role="region" aria-label="About Us Capabilities Ecosystem Orbit">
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

                    {/* Orbiting Capability Nodes */}
                    <div className="flt-orbit-node-holder flt-orbit-node-holder--5-1">
                      <div className="flt-about-orbit-card" tabIndex={0} role="button" aria-label="Connected People" title="Connected People">
                        <Users size={16} color="#FF6B00" />
                        <span>Connected People</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--5-2">
                      <div className="flt-about-orbit-card" tabIndex={0} role="button" aria-label="Business Growth" title="Business Growth">
                        <TrendingUp size={16} color="#FF6B00" />
                        <span>Business Growth</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--5-3">
                      <div className="flt-about-orbit-card" tabIndex={0} role="button" aria-label="AI & Innovation" title="AI & Innovation">
                        <Bot size={16} color="#FF6B00" />
                        <span>AI &amp; Innovation</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--5-4">
                      <div className="flt-about-orbit-card" tabIndex={0} role="button" aria-label="Digital Systems" title="Digital Systems">
                        <Cpu size={16} color="#FF6B00" />
                        <span>Digital Systems</span>
                      </div>
                    </div>

                    <div className="flt-orbit-node-holder flt-orbit-node-holder--5-5">
                      <div className="flt-about-orbit-card" tabIndex={0} role="button" aria-label="Knowledge Hub" title="Knowledge Hub">
                        <BookOpen size={16} color="#FF6B00" />
                        <span>Knowledge Hub</span>
                      </div>
                    </div>
                  </div>

                  {/* Center Node (Fixed stationary) */}
                  <div className="flt-about-center-badge" style={{ zIndex: 5 }} aria-label="Faith & Life Core">
                    <Sparkles size={28} />
                    <span>FAITH &amp; LIFE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className={belowVisible ? 'flt-about-below-visible' : 'flt-about-below-hidden'}>
      {/* Cinematic Transition */}
      <CinematicDivider type="beam" tag="CORPORATE PILLARS &amp; ARCHITECTURE" />

      {/* =====================================================================
          ABOUT US SUBPAGE EXPLORATION CARDS
          ===================================================================== */}
      <SequentialSection
        order={1}
        unlockedOrder={unlockedOrder}
        belowVisible={belowVisible}
        forceAll={forceAll}
        reducedMotion={reducedMotion}
        onVisible={handleSectionVisible}
        onComplete={handleSectionComplete}
      >
        <section className="flt-about-subnav-section" aria-label="About Us Sections">
          <div className="container">
            <div className="flt-about-header" style={{ marginBottom: '32px' }}>
              <SectionSupport className="flt-about-badge">
                <span className="flt-about-badge-dot"></span>
                <span>Explore About Us</span>
              </SectionSupport>
              <SectionCrackHeading
                as="h2"
                className="flt-about-title"
                style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)' }}
                segments={EXPLORE_HEADING_SEGMENTS}
              />
            </div>

            <SectionSupport className="flt-about-subnav-grid">
            <TiltCard>
              <a href="#who-we-are" className="flt-about-subnav-card" style={{ height: '100%' }}>
                <div>
                  <div className="flt-about-subnav-card-top">
                    <div className="flt-about-subnav-icon">
                      <Layers size={22} />
                    </div>
                    <ChevronRight size={16} color="var(--color-primary-orange)" />
                  </div>
                  <h3 className="flt-about-subnav-title" style={{ marginTop: '16px' }}>
                    Company Overview
                  </h3>
                  <p className="flt-about-subnav-desc">
                    Learn about our origins, foundational pillars, and commitment to accessible technology.
                  </p>
                </div>
                <span className="flt-about-subnav-link">
                  <span>View Overview</span>
                  <ArrowRight size={14} />
                </span>
              </a>
            </TiltCard>

            <TiltCard delay={50}>
              <a href="#vision-mission" className="flt-about-subnav-card" style={{ height: '100%' }}>
                <div>
                  <div className="flt-about-subnav-card-top">
                    <div className="flt-about-subnav-icon">
                      <Eye size={22} />
                    </div>
                    <ChevronRight size={16} color="var(--color-primary-orange)" />
                  </div>
                  <h3 className="flt-about-subnav-title" style={{ marginTop: '16px' }}>
                    Vision, Mission &amp; Values
                  </h3>
                  <p className="flt-about-subnav-desc">
                    Explore our future aspiration, driving purpose, and the six core principles that guide us.
                  </p>
                </div>
                <span className="flt-about-subnav-link">
                  <span>View Principles</span>
                  <ArrowRight size={14} />
                </span>
              </a>
            </TiltCard>

            <TiltCard delay={100}>
              <a href="#founder-leadership" className="flt-about-subnav-card" style={{ height: '100%' }}>
                <div>
                  <div className="flt-about-subnav-card-top">
                    <div className="flt-about-subnav-icon">
                      <Award size={22} />
                    </div>
                    <ChevronRight size={16} color="var(--color-primary-orange)" />
                  </div>
                  <h3 className="flt-about-subnav-title" style={{ marginTop: '16px' }}>
                    Leadership
                  </h3>
                  <p className="flt-about-subnav-desc">
                    Meet our leadership, professional background spanning banking, automation and training.
                  </p>
                </div>
                <span className="flt-about-subnav-link">
                  <span>View Leadership</span>
                  <ArrowRight size={14} />
                </span>
              </a>
            </TiltCard>

            <TiltCard delay={150}>
              <a href="#our-commitment" className="flt-about-subnav-card" style={{ height: '100%' }}>
                <div>
                  <div className="flt-about-subnav-card-top">
                    <div className="flt-about-subnav-icon">
                      <ShieldCheck size={22} />
                    </div>
                    <ChevronRight size={16} color="var(--color-primary-orange)" />
                  </div>
                  <h3 className="flt-about-subnav-title" style={{ marginTop: '16px' }}>
                    Why Us
                  </h3>
                  <p className="flt-about-subnav-desc">
                    Discover our commitment to your growth, integrated capabilities and practical approach.
                  </p>
                </div>
                <span className="flt-about-subnav-link">
                  <span>Why Choose Us</span>
                  <ArrowRight size={14} />
                </span>
              </a>
            </TiltCard>
              </SectionSupport>
            </div>
          </section>
      </SequentialSection>

      {/* Cinematic Transition */}
      <CinematicDivider type="glow-line" tag="SYS.FLT // WHO WE ARE" />

      {/* =====================================================================
          SECTION 02 – WHO WE ARE (Digital Blueprint Grid)
          ===================================================================== */}
      <SequentialSection
        order={2}
        unlockedOrder={unlockedOrder}
        belowVisible={belowVisible}
        forceAll={forceAll}
        reducedMotion={reducedMotion}
        onVisible={handleSectionVisible}
        onComplete={handleSectionComplete}
      >
        <section id="who-we-are" className="flt-about-section flt-about-section--subtle" aria-label="Who We Are" style={{ position: 'relative' }}>
          <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // IDENTITY.01" />
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <div className="flt-who-grid">
              <div className="flt-who-content">
                <SectionSupport className="flt-about-badge">
                  <span className="flt-about-badge-dot"></span>
                  <span>Who We Are</span>
                </SectionSupport>

                <SectionCrackHeading
                  as="h2"
                  className="flt-about-title"
                  segments={WHO_HEADING_SEGMENTS}
                />

                <SectionSupport as="p" className="flt-who-p">
                  Faithandlifetech is a business enablement and digital transformation company
                  focused on helping startups, SMEs, professionals, educational institutions and
                  organisations embrace technology and achieve their business objectives.
                </SectionSupport>

                <SectionSupport as="p" className="flt-who-p" delay={1}>
                  We bring together technology solutions, digital marketing, creative services,
                  AI adoption, business automation and professional development.
                </SectionSupport>

                <SectionSupport as="p" className="flt-who-p" delay={1}>
                  Our approach goes beyond delivering individual services. We seek to
                  understand the bigger picture of every business and identify opportunities where
                  technology and knowledge can create meaningful improvements.
                </SectionSupport>

                <SectionSupport className="flt-who-quote" delay={2}>
                  We aim to make digital transformation practical, approachable and valuable.
                </SectionSupport>
              </div>

              {/* Visual Composition */}
              <SectionSupport delay={1}>
                <div className="flt-who-visual-card">
                  <div className="flt-who-visual-header">
                    <span className="flt-who-visual-title">Integrated Capabilities</span>
                    <span className="flt-about-badge">Core Domains</span>
                  </div>

                  <div className="flt-who-caps-list">
                    <div className="flt-who-cap-item">
                      <div className="flt-who-cap-icon">
                        <Cpu size={22} />
                      </div>
                      <span className="flt-who-cap-text">Technology Solutions</span>
                    </div>

                    <div className="flt-who-cap-item">
                      <div className="flt-who-cap-icon">
                        <TrendingUp size={22} />
                      </div>
                      <span className="flt-who-cap-text">Digital Marketing &amp; Creative Services</span>
                    </div>

                    <div className="flt-who-cap-item">
                      <div className="flt-who-cap-icon">
                        <Bot size={22} />
                      </div>
                      <span className="flt-who-cap-text">AI Adoption &amp; Automation</span>
                    </div>

                    <div className="flt-who-cap-item">
                      <div className="flt-who-cap-icon">
                        <Layers size={22} />
                      </div>
                      <span className="flt-who-cap-text">Business Automation &amp; Systems</span>
                    </div>

                    <div className="flt-who-cap-item">
                      <div className="flt-who-cap-icon">
                        <BookOpen size={22} />
                      </div>
                      <span className="flt-who-cap-text">Professional Development &amp; Training</span>
                    </div>
                  </div>
                </div>
              </SectionSupport>
            </div>
          </div>
        </section>
      </SequentialSection>

      {/* Cinematic Transition */}
      <CinematicDivider type="glow-line" tag="FOUNDATIONAL PILLARS" />

      {/* =====================================================================
          SECTION 03 – OUR STORY
          ===================================================================== */}
      <SequentialSection
        order={3}
        unlockedOrder={unlockedOrder}
        belowVisible={belowVisible}
        forceAll={forceAll}
        reducedMotion={reducedMotion}
        onVisible={handleSectionVisible}
        onComplete={handleSectionComplete}
      >
        <section className="flt-about-section" aria-label="Our Story" style={{ position: 'relative' }}>
          <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // PILLARS.03" />
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <div className="flt-about-header">
              <SectionSupport className="flt-about-badge">
                <span className="flt-about-badge-dot"></span>
                <span>Our Story</span>
              </SectionSupport>
              <SectionCrackHeading
                as="h2"
                className="flt-about-title"
                segments={STORY_HEADING_SEGMENTS}
              />
            </div>

            <div className="flt-story-grid">
              <SectionSupport className="flt-story-text-block">
                <p className="flt-story-p">
                  Every business journey begins with a belief that something can be better.
                </p>

                <p className="flt-story-p">
                  Faithandlifetech is built around the belief that technology should not be
                  limited to large organisations or those with extensive resources. Businesses
                  of different sizes, professionals and emerging entrepreneurs should also have
                  the opportunity to benefit from digital innovation.
                </p>

                <p className="flt-story-p">
                  We bring together business understanding, technology and a passion for
                  knowledge to help people and organisations navigate their growth journey.
                </p>

                <p className="flt-story-p" style={{ fontWeight: 600, color: 'var(--color-primary-text)' }}>
                  Our journey is driven by a simple idea: when people gain access to the right
                  knowledge, tools and support, possibilities become opportunities.
                </p>
              </SectionSupport>

              {/* Three Foundational Pillars */}
              <SectionSupport className="flt-story-pillars-row" delay={1}>
              <TiltCard>
                <div className="flt-story-pillar-card" style={{ height: '100%' }}>
                  <div className="flt-story-pillar-icon">
                    <BookOpen size={26} />
                  </div>
                  <h3 className="flt-story-pillar-title">Knowledge</h3>
                  <p className="flt-story-pillar-tagline">
                    Built on a deep understanding of business operations and continuous learning.
                  </p>
                </div>
              </TiltCard>

              <TiltCard delay={60}>
                <div className="flt-story-pillar-card" style={{ height: '100%' }}>
                  <div className="flt-story-pillar-icon">
                    <Lightbulb size={26} />
                  </div>
                  <h3 className="flt-story-pillar-title">Innovation</h3>
                  <p className="flt-story-pillar-tagline">
                    Driven by practical technologies that solve real challenges and simplify processes.
                  </p>
                </div>
              </TiltCard>

              <TiltCard delay={120}>
                <div className="flt-story-pillar-card" style={{ height: '100%' }}>
                  <div className="flt-story-pillar-icon">
                    <Sparkles size={26} />
                  </div>
                  <h3 className="flt-story-pillar-title">Possibilities</h3>
                  <p className="flt-story-pillar-tagline">
                    Inspired by the belief that with the right tools, potential turns into measurable growth.
                  </p>
                </div>
              </TiltCard>
              </SectionSupport>
            </div>
          </div>
        </section>
      </SequentialSection>

      {/* Cinematic Transition */}
      <CinematicDivider type="beam" tag="PURPOSE &amp; ASPIRATION" />

      {/* =====================================================================
          SECTIONS 04 & 05 – OUR VISION & OUR MISSION
          ===================================================================== */}
      <SequentialSection
        order={4}
        unlockedOrder={unlockedOrder}
        belowVisible={belowVisible}
        forceAll={forceAll}
        reducedMotion={reducedMotion}
        hasHeading={false}
        onVisible={handleSectionVisible}
        onComplete={handleSectionComplete}
      >
        <section id="vision-mission" className="flt-about-section flt-about-section--subtle" aria-label="Vision and Mission">
          <div className="container">
            <SectionSupport className="flt-vm-grid">
              {/* SECTION 04 – OUR VISION */}
              <TiltCard>
                <div className="flt-vm-card flt-vm-card--vision" style={{ height: '100%' }}>
                  <div className="flt-vm-card-top">
                    <div className="flt-vm-icon-box">
                      <Eye size={28} />
                    </div>
                    <div>
                      <div className="flt-about-badge" style={{ marginBottom: '6px' }}>
                        <span className="flt-about-badge-dot"></span>
                        <span>Future Aspiration</span>
                      </div>
                      <h3 className="flt-vm-card-title">Our Vision</h3>
                    </div>
                  </div>
                  <p className="flt-vm-card-text">
                    To empower businesses and individuals through accessible technology, knowledge
                    and innovation, creating opportunities for sustainable growth and a better
                    future.
                  </p>
                </div>
              </TiltCard>

              {/* SECTION 05 – OUR MISSION */}
              <TiltCard delay={80}>
                <div className="flt-vm-card flt-vm-card--mission" style={{ height: '100%' }}>
                  <div className="flt-vm-card-top">
                    <div className="flt-vm-icon-box">
                      <Target size={28} />
                    </div>
                    <div>
                      <div className="flt-about-badge" style={{ marginBottom: '6px' }}>
                        <span className="flt-about-badge-dot"></span>
                        <span>Purpose in Action</span>
                      </div>
                      <h3 className="flt-vm-card-title">Our Mission</h3>
                    </div>
                  </div>
                  <p className="flt-vm-card-text">
                    To deliver practical, reliable and innovative technology and business solutions
                    that help our customers strengthen their digital presence, improve efficiency,
                    develop capabilities and achieve meaningful progress.
                  </p>
                </div>
              </TiltCard>
            </SectionSupport>
          </div>
        </section>
      </SequentialSection>

      {/* Cinematic Transition */}
      <CinematicDivider type="gradient" tag="GUIDING PRINCIPLES" />

      {/* =====================================================================
          SECTION 06 – OUR CORE VALUES
          ===================================================================== */}
      <SequentialSection
        order={5}
        unlockedOrder={unlockedOrder}
        belowVisible={belowVisible}
        forceAll={forceAll}
        reducedMotion={reducedMotion}
        onVisible={handleSectionVisible}
        onComplete={handleSectionComplete}
      >
        <section className="flt-about-section" aria-label="Our Core Values" style={{ position: 'relative' }}>
          <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // ETHICS.06" />
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <div className="flt-about-header">
              <SectionSupport className="flt-about-badge">
                <span className="flt-about-badge-dot"></span>
                <span>Core Values</span>
              </SectionSupport>
              <SectionCrackHeading
                as="h2"
                className="flt-about-title"
                segments={VALUES_HEADING_SEGMENTS}
              />
            </div>

            <SectionSupport className="flt-values-grid">
            {/* Value 1: Integrity */}
            <TiltCard>
              <div className="flt-value-card" style={{ height: '100%' }}>
                <div className="flt-value-card-top">
                  <div className="flt-value-icon">
                    <ShieldCheck size={24} />
                  </div>
                  <span className="flt-value-num">01</span>
                </div>
                <h3 className="flt-value-title">1. Integrity</h3>
                <p className="flt-value-desc">
                  We believe in honesty, transparency and responsible business practices.
                </p>
              </div>
            </TiltCard>

            {/* Value 2: Innovation */}
            <TiltCard delay={40}>
              <div className="flt-value-card" style={{ height: '100%' }}>
                <div className="flt-value-card-top">
                  <div className="flt-value-icon">
                    <Lightbulb size={24} />
                  </div>
                  <span className="flt-value-num">02</span>
                </div>
                <h3 className="flt-value-title">2. Innovation</h3>
                <p className="flt-value-desc">
                  We continuously explore new ideas and technologies to create better solutions.
                </p>
              </div>
            </TiltCard>

            {/* Value 3: Customer Commitment */}
            <TiltCard delay={80}>
              <div className="flt-value-card" style={{ height: '100%' }}>
                <div className="flt-value-card-top">
                  <div className="flt-value-icon">
                    <HeartHandshake size={24} />
                  </div>
                  <span className="flt-value-num">03</span>
                </div>
                <h3 className="flt-value-title">3. Customer Commitment</h3>
                <p className="flt-value-desc">
                  We place customer objectives and real business needs at the centre of our approach.
                </p>
              </div>
            </TiltCard>

            {/* Value 4: Knowledge & Learning */}
            <TiltCard delay={120}>
              <div className="flt-value-card" style={{ height: '100%' }}>
                <div className="flt-value-card-top">
                  <div className="flt-value-icon">
                    <BookOpen size={24} />
                  </div>
                  <span className="flt-value-num">04</span>
                </div>
                <h3 className="flt-value-title">4. Knowledge &amp; Learning</h3>
                <p className="flt-value-desc">
                  We believe continuous learning is essential for individual and organisational growth.
                </p>
              </div>
            </TiltCard>

            {/* Value 5: Excellence */}
            <TiltCard delay={160}>
              <div className="flt-value-card" style={{ height: '100%' }}>
                <div className="flt-value-card-top">
                  <div className="flt-value-icon">
                    <Award size={24} />
                  </div>
                  <span className="flt-value-num">05</span>
                </div>
                <h3 className="flt-value-title">5. Excellence</h3>
                <p className="flt-value-desc">
                  We strive for quality, consistency and continuous improvement.
                </p>
              </div>
            </TiltCard>

            {/* Value 6: Empowerment */}
            <TiltCard delay={200}>
              <div className="flt-value-card" style={{ height: '100%' }}>
                <div className="flt-value-card-top">
                  <div className="flt-value-icon">
                    <Zap size={24} />
                  </div>
                  <span className="flt-value-num">06</span>
                </div>
                <h3 className="flt-value-title">6. Empowerment</h3>
                <p className="flt-value-desc">
                  We aim to make technology and knowledge useful, accessible and impactful.
                </p>
              </div>
            </TiltCard>
            </SectionSupport>
          </div>
        </section>
      </SequentialSection>

      {/* Cinematic Transition */}
      <CinematicDivider type="beam" tag="TRANSFORMATION PHILOSOPHY" />

      {/* =====================================================================
          SECTION 07 – OUR PHILOSOPHY
          ===================================================================== */}
      <SequentialSection
        order={6}
        unlockedOrder={unlockedOrder}
        belowVisible={belowVisible}
        forceAll={forceAll}
        reducedMotion={reducedMotion}
        onVisible={handleSectionVisible}
        onComplete={handleSectionComplete}
      >
        <section className="flt-about-section flt-about-section--dark flt-philo-section" aria-label="Our Philosophy" style={{ position: 'relative' }}>
          <DigitalBlueprintGrid variant="dark" codeStamp="SYS.FLT // PHILO.01" />
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <div className="flt-philo-grid">
              <div className="flt-philo-content">
                <SectionSupport className="flt-about-badge flt-about-badge--dark">
                  <span className="flt-about-badge-dot"></span>
                  <span>Our Philosophy</span>
                </SectionSupport>

                <SectionCrackHeading
                  as="h2"
                  className="flt-about-title"
                  segments={PHILO_HEADING_SEGMENTS}
                />

                <SectionSupport as="p" className="flt-philo-lead">
                  We do not see technology as an end in itself.
                </SectionSupport>

                <SectionSupport as="p" className="flt-philo-p" delay={1}>
                  We see it as a way to simplify work, unlock opportunities, improve productivity
                  and help people achieve more.
                </SectionSupport>

                <SectionSupport as="p" className="flt-philo-p" delay={1}>
                  Our philosophy is to combine technological possibilities with human
                  understanding and business knowledge.
                </SectionSupport>

                <SectionSupport className="flt-philo-quote-box" delay={2}>
                  Because true progress is not measured only by the technology we implement, but
                  by the positive difference it creates.
                </SectionSupport>
              </div>

              {/* Right Visual Breakdown */}
              <SectionSupport delay={1}>
                <div className="flt-philo-visual-card">
                  <div className="flt-philo-equation-item">
                    <div className="flt-philo-eq-icon">
                      <Cpu size={22} />
                    </div>
                    <div>
                      <div className="flt-philo-eq-title">Technological Possibilities</div>
                      <div className="flt-philo-eq-desc">Modern tools, platforms &amp; AI architectures</div>
                    </div>
                  </div>

                  <div style={{ textAlign: 'center', color: 'var(--color-golden-yellow)', fontWeight: 800, fontSize: '1.2rem' }}>
                    +
                  </div>

                  <div className="flt-philo-equation-item">
                    <div className="flt-philo-eq-icon">
                      <Users size={22} />
                    </div>
                    <div>
                      <div className="flt-philo-eq-title">Human Understanding</div>
                      <div className="flt-philo-eq-desc">Empathy, people needs &amp; practical workflows</div>
                    </div>
                  </div>

                  <div style={{ textAlign: 'center', color: 'var(--color-golden-yellow)', fontWeight: 800, fontSize: '1.2rem' }}>
                    +
                  </div>

                  <div className="flt-philo-equation-item">
                    <div className="flt-philo-eq-icon">
                      <TrendingUp size={22} />
                    </div>
                    <div>
                      <div className="flt-philo-eq-title">Business Knowledge</div>
                      <div className="flt-philo-eq-desc">Operational reality &amp; sustainable strategy</div>
                    </div>
                  </div>

                  <div style={{ textAlign: 'center', color: 'var(--color-primary-orange)', fontWeight: 800, fontSize: '1.2rem' }}>
                    =
                  </div>

                  <div className="flt-philo-equation-item" style={{ borderColor: 'rgba(255, 193, 7, 0.4)', background: 'rgba(255, 107, 0, 0.1)' }}>
                    <div className="flt-philo-eq-icon" style={{ background: 'var(--gradient-brand)', color: 'white' }}>
                      <Sparkles size={22} />
                    </div>
                    <div>
                      <div className="flt-philo-eq-title" style={{ color: 'var(--color-golden-yellow)' }}>Meaningful Progress</div>
                      <div className="flt-philo-eq-desc" style={{ color: '#E0E0E0' }}>Empowerment &amp; real-world business outcomes</div>
                    </div>
                  </div>
                </div>
              </SectionSupport>
            </div>
          </div>
        </section>
      </SequentialSection>

      {/* Cinematic Transition */}
      <CinematicDivider type="glow-line" tag="FOUNDER LEADERSHIP" />

      {/* =====================================================================
          SECTION 08 – FOUNDER PROFILE
          ===================================================================== */}
      <SequentialSection
        order={7}
        unlockedOrder={unlockedOrder}
        belowVisible={belowVisible}
        forceAll={forceAll}
        reducedMotion={reducedMotion}
        onVisible={handleSectionVisible}
        onComplete={handleSectionComplete}
      >
        <section id="founder-leadership" className="flt-about-section" aria-label="Founder Profile" style={{ position: 'relative' }}>
          <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // LEADERSHIP.01" />
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <div className="flt-about-header">
              <SectionSupport className="flt-about-badge">
                <span className="flt-about-badge-dot"></span>
                <span>Founder Leadership</span>
              </SectionSupport>
              <SectionCrackHeading
                as="h2"
                className="flt-about-title"
                segments={FOUNDER_HEADING_SEGMENTS}
              />
            </div>

            <SectionSupport className="flt-founder-grid">
              {/* Left Side: Profile Card */}
              <TiltCard>
                <div className="flt-founder-card-side" style={{ height: '100%' }}>
                  <div className="flt-founder-avatar-placeholder">
                    <span className="flt-founder-initials">JRG</span>
                  </div>
                  <h3 className="flt-founder-name">JFM R. Gokulnath</h3>
                  <div className="flt-founder-designation">Founder – Faithandlifetech</div>
                </div>
              </TiltCard>

              {/* Right Side: Biography and Highlights */}
              <div className="flt-founder-bio-side">
              <p className="flt-founder-p">
                JFM R. Gokulnath is an entrepreneur, business process automation consultant and
                technology enabler with a professional background spanning banking, business
                operations, entrepreneurship and training.
              </p>

              <p className="flt-founder-p">
                With over seven years of banking experience and involvement in supporting more
                than 25 companies across India and Malaysia, he brings practical business
                understanding to technology adoption and operational improvement.
              </p>

              <p className="flt-founder-p">
                His professional journey also includes entrepreneurship, training, community
                development and business enablement initiatives.
              </p>

              <p className="flt-founder-p">
                As the Founder of Faithandlifetech, he is committed to helping businesses and
                individuals leverage technology, knowledge and innovation to create meaningful
                opportunities.
              </p>

              {/* Additional Profile Highlights */}
              <div className="flt-founder-highlights-box">
                <div className="flt-founder-highlights-title">
                  <Sparkles size={18} color="#FF6B00" />
                  <span>Profile Highlights</span>
                </div>

                <div className="flt-founder-highlight-item">
                  <Check size={18} className="flt-founder-check-icon" />
                  <span>Founder of Faithandlifetech and MyIncome.Care.</span>
                </div>

                <div className="flt-founder-highlight-item">
                  <Check size={18} className="flt-founder-check-icon" />
                  <span>Business Process Automation Consultant and Enabler.</span>
                </div>

                <div className="flt-founder-highlight-item">
                  <Check size={18} className="flt-founder-check-icon" />
                  <span>Training Partner of EDII-TN.</span>
                </div>

                <div className="flt-founder-highlight-item">
                  <Check size={18} className="flt-founder-check-icon" />
                  <span>Provisional Zone Trainer associated with JCI Madurai Central.</span>
                </div>

                <div className="flt-founder-highlight-item">
                  <Check size={18} className="flt-founder-check-icon" />
                  <span>Founding Trustee of Income Care Trust.</span>
                </div>

                <div className="flt-founder-highlight-item">
                  <Check size={18} className="flt-founder-check-icon" />
                  <span>Former banking professional with over seven years of experience.</span>
                </div>
              </div>
              </div>
            </SectionSupport>
          </div>
        </section>
      </SequentialSection>

      {/* Cinematic Transition */}
      <CinematicDivider type="gradient" tag="OUR SHARED JOURNEY" />

      {/* =====================================================================
          SECTION 09 – OUR COMMITMENT
          ===================================================================== */}
      <SequentialSection
        order={8}
        unlockedOrder={unlockedOrder}
        belowVisible={belowVisible}
        forceAll={forceAll}
        reducedMotion={reducedMotion}
        onVisible={handleSectionVisible}
        onComplete={handleSectionComplete}
      >
        <section id="our-commitment" className="flt-about-section flt-about-section--subtle" aria-label="Our Commitment" style={{ position: 'relative' }}>
          <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // COMMITMENT.01" />
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <div className="flt-commit-box">
              <div className="flt-commit-content">
                <SectionSupport className="flt-about-badge">
                  <span className="flt-about-badge-dot"></span>
                  <span>Our Commitment</span>
                </SectionSupport>

                <SectionCrackHeading
                  as="h2"
                  className="flt-about-title"
                  segments={COMMIT_HEADING_SEGMENTS}
                />

                <SectionSupport as="p" className="flt-commit-p">
                  We understand that every business has a story, every entrepreneur has a dream
                  and every organisation has a vision.
                </SectionSupport>

                <SectionSupport as="p" className="flt-commit-p" delay={1}>
                  We are committed to understanding those aspirations and exploring how
                  technology, creativity and knowledge can help turn them into reality.
                </SectionSupport>

                <SectionSupport className="flt-commit-quote-accent" delay={2}>
                  We want to grow alongside the businesses and people we empower.
                </SectionSupport>
              </div>

              {/* Visual Callout */}
              <SectionSupport delay={1}>
                <div className="flt-commit-visual-card">
                  <div className="flt-commit-visual-stat">
                    <div className="flt-commit-stat-icon">
                      <Users size={22} />
                    </div>
                    <span className="flt-commit-stat-text">Every business has a story</span>
                  </div>

                  <div className="flt-commit-visual-stat">
                    <div className="flt-commit-stat-icon">
                      <Lightbulb size={22} />
                    </div>
                    <span className="flt-commit-stat-text">Every entrepreneur has a dream</span>
                  </div>

                  <div className="flt-commit-visual-stat">
                    <div className="flt-commit-stat-icon">
                      <Target size={22} />
                    </div>
                    <span className="flt-commit-stat-text">Every organisation has a vision</span>
                  </div>

                  <div className="flt-commit-visual-stat" style={{ background: 'var(--color-surface-subtle)', borderColor: 'var(--color-primary-orange)' }}>
                    <div className="flt-commit-stat-icon" style={{ background: 'var(--gradient-brand)', color: 'white' }}>
                      <TrendingUp size={22} />
                    </div>
                    <span className="flt-commit-stat-text" style={{ color: 'var(--color-primary-orange)' }}>Growing together towards meaningful success</span>
                  </div>
                </div>
              </SectionSupport>
            </div>
          </div>
        </section>
      </SequentialSection>

      {/* Cinematic Transition */}
      <CinematicDivider type="beam" tag="CONNECT WITH FAITHANDLIFETECH" />

      {/* =====================================================================
          SECTION 10 – FINAL CTA
          ===================================================================== */}
      <SequentialSection
        order={9}
        unlockedOrder={unlockedOrder}
        belowVisible={belowVisible}
        forceAll={forceAll}
        reducedMotion={reducedMotion}
        onVisible={handleSectionVisible}
        onComplete={handleSectionComplete}
      >
        <section className="flt-about-final-cta-section" aria-label="Final Call to Action" style={{ position: 'relative', overflow: 'hidden' }}>
          <DigitalUniverseBackground variant="hero" nodeCount={32} />
          <div className="flt-about-final-cta-mesh"></div>
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <div className="flt-about-final-cta-box">
              <SectionSupport className="flt-about-badge flt-about-badge--dark">
                <span className="flt-about-badge-dot"></span>
                <span>Let's Explore the Possibilities</span>
              </SectionSupport>

              <SectionCrackHeading
                as="h2"
                className="flt-about-final-cta-title"
                segments={CTA_HEADING_SEGMENTS}
              />

              <SectionSupport delay={1} style={{ marginTop: '12px' }}>
                <Link to="/contact" className="flt-about-btn-primary">
                  <span>Connect With Us</span>
                  <ArrowRight size={18} />
                </Link>
              </SectionSupport>
            </div>
          </div>
        </section>
      </SequentialSection>
      </div>
    </div>
  )
}

export default AboutUs
