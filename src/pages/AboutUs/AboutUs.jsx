import { lazy, Suspense, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ShieldCheck,
  Lightbulb,
  HeartHandshake,
  BookOpen,
  Award,
  Zap,
  CheckCircle2,
  Check,
  Code2,
  Cpu,
  Palette,
  Megaphone,
  GraduationCap,
  User,
  Sparkles,
} from 'lucide-react'
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground'
import Breadcrumb from '../../components/common/Breadcrumb'
import TiltCard from '../../components/effects/TiltCard'
import CrackHeading from '../../components/aboutIntro/CrackHeading'
import SequentialSection, {
  SectionCrackHeading,
  SectionSupport,
} from '../../components/aboutIntro/SequentialSection'
import { useAboutAnimations } from '../../hooks/useAboutAnimations'

const InteractiveAboutGlobe = lazy(() => import('../../components/effects/InteractiveAboutGlobe'))
import aboutHero3dImg from '../../assets/about/about-hero-3d.webp'
import aboutGlobe3dImg from '../../assets/about/about-globe-3d.webp'
import whyCore3dImg from '../../assets/home/why-core-3d.webp'
import aboutOurStoryImg from '../../assets/about/about-our-story.webp'
import aboutOurVisionImg from '../../assets/about/about-our-vision.webp'
import aboutOurMissionImg from '../../assets/about/about-our-mission.webp'
import aboutOurPhilosophyImg from '../../assets/about/about-our-philosophy.webp'
import aboutOurCommitmentImg from '../../assets/about/about-our-commitment.webp'
import aboutFinalCtaImg from '../../assets/about/about-final-cta.webp'
import '../../styles/about.css'

const HERO_HEADING_SEGMENTS = [
  { text: 'Empowering', tone: 'base' },
  { text: 'People.', tone: 'base' },
  { text: 'Enabling', tone: 'base' },
  { text: 'Businesses.', tone: 'base' },
  { text: 'Enriching', tone: 'gradient' },
  { text: 'Lives.', tone: 'gradient' },
]

const WHO_HEADING_SEGMENTS = [
  { text: 'A Partner in Your Digital and', tone: 'base' },
  { text: 'Business Growth Journey.', tone: 'base' },
]

const STORY_HEADING_SEGMENTS = [
  { text: 'Built on Knowledge.', tone: 'base' },
  { text: 'Driven by Innovation.', tone: 'base' },
  { text: 'Inspired by Possibilities.', tone: 'gradient' },
]

const VALUES_HEADING_SEGMENTS = [
  { text: 'The Principles', tone: 'base' },
  { text: 'That Guide Us.', tone: 'base' },
]

const PHILO_HEADING_SEGMENTS = [
  { text: 'Technology Is a Tool.', tone: 'base' },
  { text: 'Empowerment Is the Purpose.', tone: 'gradient' },
]

const FOUNDER_HEADING_SEGMENTS = [
  { text: 'Leadership Driven by Business Understanding', tone: 'base' },
  { text: 'and Innovation.', tone: 'base' },
]

const COMMIT_HEADING_SEGMENTS = [
  { text: 'Your Growth Is the Purpose', tone: 'base' },
  { text: 'Behind Our Work.', tone: 'base' },
]

const CTA_HEADING_SEGMENTS = [
  { text: "Let's Build Something", tone: 'base' },
  { text: 'Meaningful Together.', tone: 'gradient' },
]

const CORE_VALUES_LEFT = [
  {
    icon: ShieldCheck,
    title: 'Integrity',
    description: 'We believe in honesty, transparency and responsible business practices.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer Commitment',
    description:
      'We place customer objectives and real business needs at the centre of our approach.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'We strive for quality, consistency and continuous improvement.',
  },
]

const CORE_VALUES_RIGHT = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We continuously explore new ideas and technologies to create better solutions.',
  },
  {
    icon: BookOpen,
    title: 'Knowledge & Learning',
    description:
      'We believe continuous learning is essential for individual and organisational growth.',
  },
  {
    icon: Zap,
    title: 'Empowerment',
    description: 'We aim to make technology and knowledge useful, accessible and impactful.',
  },
]

const FOUNDER_HIGHLIGHTS = [
  'Retail Branch Banking',
  'Team Management',
  'Project Management & Consultant in IT & ITES',
  'E-Commerce & Social Media Manager',
  'Google Workspace & Microsoft Admin Console Management',
  'Industrial & Financial Trainer',
]

const FOUNDER_AFFILIATIONS = [
  'Founder of Faithandlifetech and MyIncome.Care.',
  'Business Process Automation Consultant and Enabler.',
  'Training Partner of EDII-TN.',
  'Provisional Zone Trainer associated with JCI Madurai Central.',
  'Founding Trustee of Income Care Trust.',
  'Former banking professional with over seven years of experience.',
]

function AboutUs() {
  const aboutRootRef = useRef(null)

  useAboutAnimations(aboutRootRef)

  return (
    <div
      ref={aboutRootRef}
      className="flt-about"
      style={{ position: 'relative' }}
    >
      {/* =====================================================================
          SECTION 1 – ABOUT US HERO
          ===================================================================== */}
      <section
        className="flt-about-hero flt-about-hero--revealed"
        aria-label="About Us Hero"
        style={{ position: 'relative', overflow: 'hidden' }}
        data-universe-beat="0"
      >
        <DigitalUniverseBackground variant="dark" nodeCount={34} />
        <div className="flt-about-hero-ambient" aria-hidden="true" />
        <div
          className="container"
          style={{ position: 'relative', zIndex: 4 }}
        >
          <div className="flt-about-hero-grid">
            {/* Left Side: Breadcrumb, Label, Heading, Copy & Value Pills */}
            <div className="flt-about-hero-content">
              <div className="flt-about-hero-support-revealed">
                <Breadcrumb />
              </div>

              <div className="flt-about-eyebrow flt-about-hero-support-revealed">
                <span className="flt-about-eyebrow-line" aria-hidden="true" />
                <span>ABOUT US</span>
              </div>

              <CrackHeading
                as="h1"
                className="flt-about-hero-headline"
                segments={HERO_HEADING_SEGMENTS}
                forceReveal
                reducedMotion
                isHero
              />

              <p className="flt-about-hero-lead flt-about-hero-support-revealed">
                We believe technology has the power to transform businesses, strengthen
                communities and create opportunities.
              </p>

              <p className="flt-about-hero-body flt-about-hero-support-revealed">
                Faithandlifetech was established with a purpose: to make technology,
                innovation and business knowledge accessible and meaningful for those who
                aspire to grow.
              </p>

              <div className="flt-about-hero-pills flt-about-hero-support-revealed">
                <div className="flt-about-pill-item">
                  <CheckCircle2 size={15} className="flt-about-pill-icon" aria-hidden="true" />
                  <span>We understand your business</span>
                </div>
                <div className="flt-about-pill-item">
                  <CheckCircle2 size={15} className="flt-about-pill-icon" aria-hidden="true" />
                  <span>Technology that works for you</span>
                </div>
                <div className="flt-about-pill-item">
                  <CheckCircle2 size={15} className="flt-about-pill-icon" aria-hidden="true" />
                  <span>Practical solutions for meaningful progress</span>
                </div>
              </div>
            </div>

            {/* Right Side: Premium Human/Technology Illustration */}
            <div className="flt-about-hero-visual-wrapper flt-about-hero-visual-revealed">
              <div className="flt-about-hero-visual-glow" aria-hidden="true" />
              <img
                src={aboutHero3dImg}
                alt="Technology professional interacting with floating analytics, laptop, team, and globe UI modules beside a glowing digital globe"
                className="flt-about-hero-img"
                width={1200}
                height={670}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="flt-about-below-visible">
        {/* =====================================================================
            SECTION 2 – A PARTNER IN YOUR DIGITAL AND BUSINESS GROWTH JOURNEY
            ===================================================================== */}
        <SequentialSection
          order={1}
          unlockedOrder={99}
          belowVisible
          forceAll
          reducedMotion
        >
          <section
            id="who-we-are"
            className="flt-about-partner-section"
            aria-label="A Partner in Your Digital and Business Growth Journey"
            data-universe-beat="1"
          >
            <div className="flt-about-light-glow" aria-hidden="true" />
            <div className="container flt-about-inner">
              <div className="flt-about-partner-grid">
                {/* Left: Central Glowing Digital Globe + 5 Capability Cards */}
                <SectionSupport className="flt-about-globe-hub" delay={1}>
                  <div className="flt-about-globe-center">
                    <Suspense
                      fallback={
                        <img
                          src={aboutGlobe3dImg}
                          alt="Glowing golden digital globe on a holographic pedestal"
                          className="flt-about-globe-img"
                          loading="lazy"
                          width={1024}
                          height={1024}
                        />
                      }
                    >
                      <InteractiveAboutGlobe
                        fallbackImageSrc={aboutGlobe3dImg}
                        fallbackAlt="Glowing golden digital globe on a holographic pedestal"
                      />
                    </Suspense>
                  </div>

                  <div className="flt-about-cap-chip flt-about-cap-chip--top">
                    <span className="flt-about-cap-chip-icon">
                      <Cpu size={18} aria-hidden="true" />
                    </span>
                    <span className="flt-about-cap-chip-label">AI</span>
                  </div>

                  <div className="flt-about-cap-chip flt-about-cap-chip--upper-left">
                    <span className="flt-about-cap-chip-icon">
                      <Code2 size={18} aria-hidden="true" />
                    </span>
                    <span className="flt-about-cap-chip-label">Technology</span>
                  </div>

                  <div className="flt-about-cap-chip flt-about-cap-chip--upper-right">
                    <span className="flt-about-cap-chip-icon">
                      <Palette size={18} aria-hidden="true" />
                    </span>
                    <span className="flt-about-cap-chip-label">Creativity</span>
                  </div>

                  <div className="flt-about-cap-chip flt-about-cap-chip--lower-left">
                    <span className="flt-about-cap-chip-icon">
                      <Megaphone size={18} aria-hidden="true" />
                    </span>
                    <span className="flt-about-cap-chip-label">Digital Marketing</span>
                  </div>

                  <div className="flt-about-cap-chip flt-about-cap-chip--lower-right">
                    <span className="flt-about-cap-chip-icon">
                      <GraduationCap size={18} aria-hidden="true" />
                    </span>
                    <span className="flt-about-cap-chip-label">Professional Development</span>
                  </div>
                </SectionSupport>

                {/* Right: Heading + Existing Content */}
                <div className="flt-about-partner-content">
                  <SectionCrackHeading
                    as="h2"
                    className="flt-about-heading flt-about-heading--accent-bar"
                    segments={WHO_HEADING_SEGMENTS}
                  />

                  <SectionSupport as="p" className="flt-about-body-p">
                    Faithandlifetech is a business enablement and digital transformation
                    company focused on helping startups, SMEs, professionals, educational
                    institutions and organisations embrace technology and achieve their
                    business objectives.
                  </SectionSupport>

                  <SectionSupport as="p" className="flt-about-body-p" delay={1}>
                    We bring together technology solutions, digital marketing, creative
                    services, AI adoption, business automation and professional development.
                  </SectionSupport>

                  <SectionSupport as="p" className="flt-about-body-p" delay={1}>
                    Our approach goes beyond delivering individual services. We seek to
                    understand the bigger picture of every business and identify
                    opportunities where technology and knowledge can create meaningful
                    improvements.
                  </SectionSupport>

                  <SectionSupport as="p" className="flt-about-body-p flt-about-body-p--strong" delay={2}>
                    We aim to make digital transformation practical, approachable and
                    valuable.
                  </SectionSupport>
                </div>
              </div>
            </div>
          </section>
        </SequentialSection>

        {/* =====================================================================
            SECTION 3 – OUR STORY (Dark Horizontal Scroll Storytelling Sequence)
            ===================================================================== */}
        <SequentialSection
          order={2}
          unlockedOrder={99}
          belowVisible
          forceAll
          reducedMotion
        >
          <section
            className="flt-about-story-section"
            aria-label="Our Story"
            data-about-hscroll="story"
            data-universe-beat="2"
          >
            <DigitalUniverseBackground variant="dark" nodeCount={26} />
            <div className="flt-about-dark-glow" aria-hidden="true" />
            <div className="container flt-about-inner">
              <div className="flt-about-hscroll-viewport" data-about-hviewport="story">
                <div className="flt-about-hscroll-track flt-about-hscroll-track--story" data-about-htrack="story">
                  <div className="flt-about-hscroll-panel flt-about-hscroll-panel--story" data-about-hpanel="story-narrative">
                    <div className="flt-about-story-grid">
                      <div className="flt-about-story-left">
                        <SectionSupport className="flt-about-eyebrow">
                          <span className="flt-about-eyebrow-line" aria-hidden="true" />
                          <span>Our Story</span>
                        </SectionSupport>

                        <SectionCrackHeading
                          as="h2"
                          className="flt-about-heading flt-about-heading--white"
                          segments={STORY_HEADING_SEGMENTS}
                        />
                      </div>

                      <SectionSupport className="flt-about-story-copy">
                        <p className="flt-about-dark-p">
                          Every business journey begins with a belief that something can be
                          better.
                        </p>
                        <p className="flt-about-dark-p">
                          Faithandlifetech is built around the belief that technology should not
                          be limited to large organisations or those with extensive resources.
                          Businesses of different sizes, professionals and emerging entrepreneurs
                          should also have the opportunity to benefit from digital innovation.
                        </p>
                        <p className="flt-about-dark-p">
                          We bring together business understanding, technology and a passion for
                          knowledge to help people and organisations navigate their growth
                          journey.
                        </p>
                        <p className="flt-about-dark-p flt-about-dark-p--highlight">
                          Our journey is driven by a simple idea: when people gain access to the
                          right knowledge, tools and support, possibilities become opportunities.
                        </p>
                      </SectionSupport>

                      <SectionSupport className="flt-about-story-media" delay={1}>
                        <div className="flt-about-hparallax-wrap" data-about-hparallax="story-art">
                          <img
                            src={aboutOurStoryImg}
                            alt="Stacked books topped with an analytics laptop, glowing lightbulb, and an illuminated golden mountain pathway leading toward a flag at sunrise"
                            className="flt-about-recreated-img flt-about-recreated-img--story"
                            loading="lazy"
                            width={1280}
                            height={714}
                          />
                        </div>
                      </SectionSupport>
                    </div>
                  </div>

                  {/* Preserved Foundational Pillars Strip as Chapter 2 */}
                  <div className="flt-about-hscroll-panel flt-about-hscroll-panel--pillars" data-about-hpanel="story-pillars">
                    <SectionSupport className="flt-story-pillars-strip" delay={2}>
                      <div className="flt-story-pillar-pill">
                        <BookOpen size={18} className="flt-story-pillar-pill-icon" aria-hidden="true" />
                        <div>
                          <strong>Knowledge:</strong> Built on a deep understanding of business
                          operations and continuous learning.
                        </div>
                      </div>
                      <div className="flt-story-pillar-pill">
                        <Lightbulb size={18} className="flt-story-pillar-pill-icon" aria-hidden="true" />
                        <div>
                          <strong>Innovation:</strong> Driven by practical technologies that solve
                          real challenges and simplify processes.
                        </div>
                      </div>
                      <div className="flt-story-pillar-pill">
                        <Sparkles size={18} className="flt-story-pillar-pill-icon" aria-hidden="true" />
                        <div>
                          <strong>Possibilities:</strong> Inspired by the belief that with the
                          right tools, potential turns into measurable growth.
                        </div>
                      </div>
                    </SectionSupport>
                  </div>
                </div>
              </div>
              <div className="flt-about-hprogress-track" aria-hidden="true">
                <div className="flt-about-hprogress-fill" data-about-hprogress="story" />
              </div>
            </div>
          </section>
        </SequentialSection>

        {/* =====================================================================
            SECTION 4 – OUR VISION AND OUR MISSION (Horizontal Story Cards)
            ===================================================================== */}
        <SequentialSection
          order={3}
          unlockedOrder={99}
          belowVisible
          forceAll
          reducedMotion
          hasHeading={false}
        >
          <section
            id="vision-mission"
            className="flt-about-vm-section"
            aria-label="Our Vision and Our Mission"
            data-about-hscroll="vm"
            data-universe-beat="3"
          >
            <div className="container flt-about-inner">
              <div className="flt-about-hscroll-viewport flt-about-hscroll-viewport--vm" data-about-hviewport="vm">
                <SectionSupport>
                  <div className="flt-about-vm-grid flt-about-hscroll-track flt-about-hscroll-track--vm" data-about-htrack="vm">
                    <div className="flt-about-hscroll-panel flt-about-hscroll-panel--vm" data-about-hpanel="vision">
                      <TiltCard className="flt-about-vm-panel" maxTilt={4} scale={1.01}>
                        <div className="flt-about-vm-panel-content">
                          <h2 className="flt-about-vm-title">Our Vision</h2>
                          <p className="flt-about-body-p">
                            To empower businesses and individuals through accessible technology,
                            knowledge and innovation, creating opportunities for sustainable
                            growth and a better future.
                          </p>
                        </div>
                        <div className="flt-about-vm-panel-art" data-about-hparallax="vision-art">
                          <img
                            src={aboutOurVisionImg}
                            alt="Sunlit mountain peak with a glowing golden-orange concentric target and arrow at the summit"
                            className="flt-about-recreated-img flt-about-recreated-img--vm"
                            loading="lazy"
                            width={828}
                            height={896}
                          />
                        </div>
                      </TiltCard>
                    </div>

                    <div className="flt-about-hscroll-panel flt-about-hscroll-panel--vm" data-about-hpanel="mission">
                      <TiltCard className="flt-about-vm-panel" maxTilt={4} scale={1.01}>
                        <div className="flt-about-vm-panel-content">
                          <h2 className="flt-about-vm-title">Our Mission</h2>
                          <p className="flt-about-body-p">
                            To deliver practical, reliable and innovative technology and business
                            solutions that help our customers strengthen their digital presence,
                            improve efficiency, develop capabilities and achieve meaningful
                            progress.
                          </p>
                        </div>
                        <div className="flt-about-vm-panel-art" data-about-hparallax="mission-art">
                          <img
                            src={aboutOurMissionImg}
                            alt="Gleaming 3D golden mechanical gear hovering over an illuminated concentric circular platform"
                            className="flt-about-recreated-img flt-about-recreated-img--vm"
                            loading="lazy"
                            width={1200}
                            height={896}
                          />
                        </div>
                      </TiltCard>
                    </div>
                  </div>
                </SectionSupport>
              </div>
              <div className="flt-about-hprogress-track flt-about-hprogress-track--light" aria-hidden="true">
                <div className="flt-about-hprogress-fill" data-about-hprogress="vm" />
              </div>
            </div>
          </section>
        </SequentialSection>

        {/* =====================================================================
            SECTION 5 – OUR CORE VALUES (Dark Hub-and-Spoke Section)
            ===================================================================== */}
        <SequentialSection
          order={4}
          unlockedOrder={99}
          belowVisible
          forceAll
          reducedMotion
        >
          <section className="flt-about-values-section" aria-label="Our Core Values" data-universe-beat="4">
            <DigitalUniverseBackground variant="dark" nodeCount={26} />
            <div className="flt-about-dark-glow flt-about-dark-glow--center" aria-hidden="true" />
            <div className="container flt-about-inner">
              <div className="flt-about-values-layout">
                <div className="flt-about-values-intro">
                  <SectionSupport className="flt-about-eyebrow">
                    <span className="flt-about-eyebrow-line" aria-hidden="true" />
                    <span>Our Core Values</span>
                  </SectionSupport>

                  <SectionCrackHeading
                    as="h2"
                    className="flt-about-heading flt-about-heading--white"
                    segments={VALUES_HEADING_SEGMENTS}
                  />
                </div>

                <SectionSupport className="flt-about-values-hub">
                  {/* Connector Lines Behind Hub */}
                  <svg
                    className="flt-about-values-connectors"
                    viewBox="0 0 900 420"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="M450 210 L235 72" stroke="url(#valLineGrad)" strokeWidth="1.4" strokeDasharray="4 4" />
                    <path d="M450 210 L215 210" stroke="url(#valLineGrad)" strokeWidth="1.4" strokeDasharray="4 4" />
                    <path d="M450 210 L235 348" stroke="url(#valLineGrad)" strokeWidth="1.4" strokeDasharray="4 4" />
                    <path d="M450 210 L665 72" stroke="url(#valLineGrad)" strokeWidth="1.4" strokeDasharray="4 4" />
                    <path d="M450 210 L685 210" stroke="url(#valLineGrad)" strokeWidth="1.4" strokeDasharray="4 4" />
                    <path d="M450 210 L665 348" stroke="url(#valLineGrad)" strokeWidth="1.4" strokeDasharray="4 4" />
                    <defs>
                      <linearGradient id="valLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.65" />
                        <stop offset="100%" stopColor="#FFC107" stopOpacity="0.65" />
                      </linearGradient>
                    </defs>
                  </svg>

                  {/* Left 3 Value Cards */}
                  <div className="flt-about-values-col flt-about-values-col--left">
                    {CORE_VALUES_LEFT.map((val) => {
                      const IconComp = val.icon
                      return (
                        <div key={val.title} className="flt-about-value-pill">
                          <div className="flt-about-value-circle" aria-hidden="true">
                            <IconComp size={20} />
                          </div>
                          <div>
                            <h3 className="flt-about-value-title">{val.title}</h3>
                            <p className="flt-about-value-desc">{val.description}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {/* Center Glowing Golden Cube */}
                  <div className="flt-about-values-core">
                    <div className="flt-about-values-core-glow" aria-hidden="true" />
                    <img
                      src={whyCore3dImg}
                      alt="Glowing golden isometric technology cube core"
                      className="flt-about-values-core-img"
                      loading="lazy"
                      width={1024}
                      height={1024}
                    />
                  </div>

                  {/* Right 3 Value Cards */}
                  <div className="flt-about-values-col flt-about-values-col--right">
                    {CORE_VALUES_RIGHT.map((val) => {
                      const IconComp = val.icon
                      return (
                        <div key={val.title} className="flt-about-value-pill">
                          <div className="flt-about-value-circle" aria-hidden="true">
                            <IconComp size={20} />
                          </div>
                          <div>
                            <h3 className="flt-about-value-title">{val.title}</h3>
                            <p className="flt-about-value-desc">{val.description}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </SectionSupport>
              </div>
            </div>
          </section>
        </SequentialSection>

        {/* =====================================================================
            SECTION 6 – OUR PHILOSOPHY (3-Column Light Layout)
            ===================================================================== */}
        <SequentialSection
          order={5}
          unlockedOrder={99}
          belowVisible
          forceAll
          reducedMotion
        >
          <section className="flt-about-philo-section" aria-label="Our Philosophy" data-universe-beat="5">
            <div className="container flt-about-inner">
              <div className="flt-about-three-col">
                <div className="flt-about-three-col-left">
                  <SectionSupport className="flt-about-kicker">Our Philosophy</SectionSupport>
                  <SectionCrackHeading
                    as="h2"
                    className="flt-about-heading"
                    segments={PHILO_HEADING_SEGMENTS}
                  />
                </div>

                <SectionSupport className="flt-about-three-col-center" delay={1}>
                  <img
                    src={aboutOurPhilosophyImg}
                    alt="Business executive standing before a glowing golden holographic world globe flanked by floating technology UI panels"
                    className="flt-about-recreated-img flt-about-recreated-img--feature"
                    loading="lazy"
                    width={1200}
                    height={896}
                  />
                </SectionSupport>

                <SectionSupport className="flt-about-three-col-right" delay={1}>
                  <p className="flt-about-body-p">
                    We do not see technology as an end in itself.
                  </p>
                  <p className="flt-about-body-p">
                    We see it as a way to simplify work, unlock opportunities, improve
                    productivity and help people achieve more.
                  </p>
                  <p className="flt-about-body-p">
                    Our philosophy is to combine technological possibilities with human
                    understanding and business knowledge.
                  </p>
                  <p className="flt-about-body-p">
                    Because true progress is not measured only by the technology we
                    implement, but by the positive difference it creates.
                  </p>
                </SectionSupport>
              </div>
            </div>
          </section>
        </SequentialSection>

        {/* =====================================================================
            SECTION 7 – FOUNDER PROFILE
            ===================================================================== */}
        <SequentialSection
          order={6}
          unlockedOrder={99}
          belowVisible
          forceAll
          reducedMotion
        >
          <section
            id="founder-leadership"
            className="flt-about-founder-section"
            aria-label="Founder Profile"
            data-universe-beat="6"
          >
            <div className="container flt-about-inner">
              <div className="flt-about-founder-layout">
                {/* Col 1: Section Label & Heading */}
                <div className="flt-about-founder-intro">
                  <SectionSupport className="flt-about-eyebrow flt-about-eyebrow--light">
                    <span className="flt-about-eyebrow-line" aria-hidden="true" />
                    <span>Founder Profile</span>
                  </SectionSupport>

                  <SectionCrackHeading
                    as="h2"
                    className="flt-about-heading"
                    segments={FOUNDER_HEADING_SEGMENTS}
                  />
                </div>

                {/* Col 2: Dedicated Founder Photo Placeholder */}
                <SectionSupport className="flt-about-founder-photo-col" delay={1}>
                  <div
                    className="flt-founder-photo-frame"
                    role="img"
                    aria-label="Founder photograph placeholder for JFM R. Gokulnath"
                  >
                    <div className="flt-founder-photo-accent" aria-hidden="true" />
                    <div className="flt-founder-photo-card">
                      <div className="flt-founder-photo-icon-ring" aria-hidden="true">
                        <User size={44} strokeWidth={1.6} />
                      </div>
                      <span className="flt-founder-photo-label">Founder Photo</span>
                      <span className="flt-founder-photo-sub">(Add Your Photo)</span>
                    </div>
                  </div>
                </SectionSupport>

                {/* Col 3: Name, Designation & Existing Bio */}
                <SectionSupport className="flt-about-founder-bio" delay={1}>
                  <div className="flt-founder-identity">
                    <h3 className="flt-founder-name">JFM R. Gokulnath</h3>
                    <div className="flt-founder-designation">Founder – Faithandlifetech</div>
                  </div>

                  <p className="flt-about-body-p">
                    JFM R. Gokulnath is an entrepreneur, business process automation
                    consultant and technology enabler with a professional background
                    spanning banking, business operations, entrepreneurship and training.
                  </p>
                  <p className="flt-about-body-p">
                    With over seven years of banking experience and involvement in
                    supporting more than 25 companies across India and Malaysia, he brings
                    practical business understanding to technology adoption and operational
                    improvement.
                  </p>
                  <p className="flt-about-body-p">
                    His professional journey also includes entrepreneurship, training,
                    community development and business enablement initiatives.
                  </p>
                  <p className="flt-about-body-p">
                    As the Founder of Faithandlifetech, he is committed to helping
                    businesses and individuals leverage technology, knowledge and
                    innovation to create meaningful opportunities.
                  </p>
                </SectionSupport>

                {/* Col 4: Profile Highlights Card */}
                <SectionSupport className="flt-about-founder-highlights-col" delay={2}>
                  <div className="flt-founder-highlights-card">
                    <h4 className="flt-founder-highlights-heading">Profile Highlights</h4>
                    <ul className="flt-founder-highlights-list">
                      {FOUNDER_HIGHLIGHTS.map((item) => (
                        <li key={item} className="flt-founder-highlight-row">
                          <span className="flt-founder-check-badge" aria-hidden="true">
                            <Check size={12} strokeWidth={3} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SectionSupport>
              </div>

              {/* Preserved Existing Founder Credentials & Affiliations */}
              <SectionSupport className="flt-founder-affiliations-bar" delay={2}>
                {FOUNDER_AFFILIATIONS.map((item) => (
                  <div key={item} className="flt-founder-affiliation-pill">
                    <CheckCircle2
                      size={15}
                      className="flt-founder-affiliation-icon"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </SectionSupport>
            </div>
          </section>
        </SequentialSection>

        {/* =====================================================================
            SECTION 8 – OUR COMMITMENT (3-Part Light Layout)
            ===================================================================== */}
        <SequentialSection
          order={7}
          unlockedOrder={99}
          belowVisible
          forceAll
          reducedMotion
        >
          <section
            id="our-commitment"
            className="flt-about-commit-section"
            aria-label="Our Commitment"
            data-universe-beat="7"
          >
            <div className="container flt-about-inner">
              <div className="flt-about-three-col">
                <div className="flt-about-three-col-left">
                  <SectionSupport className="flt-about-kicker">Our Commitment</SectionSupport>
                  <SectionCrackHeading
                    as="h2"
                    className="flt-about-heading"
                    segments={COMMIT_HEADING_SEGMENTS}
                  />
                </div>

                <SectionSupport className="flt-about-three-col-center" delay={1}>
                  <img
                    src={aboutOurCommitmentImg}
                    alt="Four business professionals looking toward a sunlit city skyline beneath a rising golden upward growth arrow"
                    className="flt-about-recreated-img flt-about-recreated-img--commitment"
                    loading="lazy"
                    width={1280}
                    height={714}
                  />
                </SectionSupport>

                <SectionSupport className="flt-about-three-col-right" delay={1}>
                  <p className="flt-about-body-p">
                    We understand that every business has a story, every entrepreneur has a
                    dream and every organisation has a vision.
                  </p>
                  <p className="flt-about-body-p">
                    We are committed to understanding those aspirations and exploring how
                    technology, creativity and knowledge can help turn them into reality.
                  </p>
                  <p className="flt-about-body-p flt-about-body-p--strong">
                    We want to grow alongside the businesses and people we empower.
                  </p>
                </SectionSupport>
              </div>
            </div>
          </section>
        </SequentialSection>

        {/* =====================================================================
            SECTION 9 – FINAL CTA (Dark Section with Digital Handshake)
            ===================================================================== */}
        <SequentialSection
          order={8}
          unlockedOrder={99}
          belowVisible
          forceAll
          reducedMotion
        >
          <section className="flt-about-cta-section" aria-label="Final Call to Action" data-universe-beat="8">
            <DigitalUniverseBackground variant="dark" nodeCount={30} />
            <div className="flt-about-cta-glow" aria-hidden="true" />
            <div className="container flt-about-inner">
              <div className="flt-about-cta-grid">
                <div className="flt-about-cta-left">
                  <SectionCrackHeading
                    as="h2"
                    className="flt-about-cta-title"
                    segments={CTA_HEADING_SEGMENTS}
                  />

                  <SectionSupport delay={1} className="flt-about-cta-action">
                    <Link to="/contact" className="flt-about-btn-primary">
                      <span>Connect With Us</span>
                      <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                  </SectionSupport>
                </div>

                <SectionSupport className="flt-about-cta-right" delay={1}>
                  <img
                    src={aboutFinalCtaImg}
                    alt="Close-up of two business professionals shaking hands illuminated by glowing golden wireframe digital network lines"
                    className="flt-about-recreated-img flt-about-recreated-img--cta"
                    loading="lazy"
                    width={1280}
                    height={714}
                  />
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
