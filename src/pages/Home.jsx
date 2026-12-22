import { lazy, Suspense, useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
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
  Users,
  BookOpen,
  Search,
  Settings,
  BarChart3,
} from 'lucide-react'
import { SERVICES_DATA } from '../data/servicesData'
import { INDUSTRIES_DATA } from '../data/industriesData'
import { HOME_FAQS } from '../data/faqsData'
import DigitalUniverseBackground from '../components/effects/DigitalUniverseBackground'
import TiltCard from '../components/effects/TiltCard'
import CardDetailModal from '../components/effects/CardDetailModal'
import { useIntro } from '../context/IntroContext'
import Breadcrumb from '../components/common/Breadcrumb'
import {
  ServiceCodeIcon,
  ServiceAiIcon,
  ServiceMarketingIcon,
  ServiceBrandingIcon,
  ServiceAutomationIcon,
  ServiceCloudSecurityIcon,
  EmpowerRocketIcon,
  EmpowerStorefrontIcon,
  EmpowerBriefcaseIcon,
  EmpowerEducationIcon,
  EmpowerEnterpriseIcon,
} from '../components/home/HomeIllustrations'
import heroIllustrationImg from '../assets/home/hero-illustration.webp'
import introLaptopImg from '../assets/home/intro-laptop.webp'
import whyCore3dImg from '../assets/home/why-core-3d.webp'
import ourWorkMockupsImg from '../assets/home/our-work-mockups.webp'
import trainingBooksImg from '../assets/home/training-books.webp'
import resourcesBookImg from '../assets/home/resources-book.webp'
import ctaGrowthChartImg from '../assets/home/cta-growth-chart.webp'
import '../styles/home.css'
import '../styles/homeSeo.css'

const SERVICE_CARDS = [
  {
    dataIndex: 0,
    modalIcon: Code2,
    Illustration: ServiceCodeIcon,
    title: 'Website & Application Development',
    description:
      'Build your digital foundation with professional websites and applications that communicate your value, connect with customers and support business growth.',
    ctaLabel: 'Explore Development Solutions',
    route: '/services/website-application-development',
  },
  {
    dataIndex: 1,
    modalIcon: Bot,
    Illustration: ServiceAiIcon,
    title: 'AI Business Solutions',
    description:
      'Discover how artificial intelligence can transform the way you work. We help businesses explore, adopt and implement practical AI solutions to improve productivity and decision-making.',
    ctaLabel: 'Explore AI Solutions',
    route: '/services/ai-business-solutions',
  },
  {
    dataIndex: 2,
    modalIcon: TrendingUp,
    Illustration: ServiceMarketingIcon,
    title: 'Digital Marketing & SEO',
    description:
      'Get discovered by the people who matter. Strengthen your online visibility, reach relevant audiences and create meaningful digital engagement through strategic marketing and SEO.',
    ctaLabel: 'Explore Digital Marketing',
    route: '/services/digital-marketing-seo',
  },
  {
    dataIndex: 3,
    modalIcon: Palette,
    Illustration: ServiceBrandingIcon,
    title: 'Branding & Creative Design',
    description:
      'Make your brand memorable. We create professional brand identities and creative communication materials that express your business personality and build recognition.',
    ctaLabel: 'Explore Branding Solutions',
    route: '/services/branding-creative-design',
  },
  {
    dataIndex: 4,
    modalIcon: Cpu,
    Illustration: ServiceAutomationIcon,
    title: 'Business Automation',
    description:
      'Work smarter, not harder. Simplify repetitive tasks, streamline workflows and establish efficient business processes through automation and structured systems.',
    ctaLabel: 'Explore Automation',
    route: '/services/business-automation',
  },
  {
    dataIndex: 5,
    modalIcon: ShieldCheck,
    Illustration: ServiceCloudSecurityIcon,
    title: 'Cloud, Email & Security Solutions',
    description:
      'Build a connected and secure digital workplace with professional business email, cloud collaboration and technology security solutions.',
    ctaLabel: 'Explore Cloud & Security',
    route: '/services/cloud-email-security',
  },
]

const EMPOWER_CARDS = [
  {
    dataIndex: 0,
    modalIcon: Rocket,
    Illustration: EmpowerRocketIcon,
    title: 'Startups & Entrepreneurs',
    description:
      'Turn your ideas into a professional business presence. Establish your digital foundation and build systems that support your entrepreneurial journey.',
    ctaLabel: 'Explore Startup Digital Solutions',
    route: '/industries/startups',
  },
  {
    dataIndex: 1,
    modalIcon: Building2,
    Illustration: EmpowerStorefrontIcon,
    title: 'Small & Medium Businesses',
    description:
      'Strengthen your operations, improve visibility and adopt technology that supports sustainable business growth.',
    ctaLabel: 'Explore SME Growth Solutions',
    route: '/industries/small-medium-businesses',
  },
  {
    dataIndex: 2,
    modalIcon: UserCheck,
    Illustration: EmpowerBriefcaseIcon,
    title: 'Professionals & Consultants',
    description:
      'Build your professional identity, establish credibility and connect with more opportunities through digital solutions.',
    ctaLabel: 'Explore Consulting Brand Solutions',
    route: '/industries/professionals-consultants',
  },
  {
    dataIndex: 3,
    modalIcon: GraduationCap,
    Illustration: EmpowerEducationIcon,
    title: 'Educational Institutions',
    description:
      'Embrace digital learning, technology-enabled administration and professional development opportunities.',
    ctaLabel: 'Explore Education Tech Solutions',
    route: '/industries/educational-institutions',
  },
  {
    dataIndex: 4,
    modalIcon: Building,
    Illustration: EmpowerEnterpriseIcon,
    title: 'Organisations & Enterprises',
    description:
      'Enable digital transformation, improve operational efficiency and create long-term value through integrated technology solutions.',
    ctaLabel: 'Explore Enterprise Transformation',
    route: '/industries/organisations-enterprises',
  },
]

const WHY_FEATURES = [
  {
    id: 'business-first',
    positionClass: 'flt-why-node--top-left',
    icon: Target,
    title: 'Business-First Thinking',
    description: 'We focus on real business outcomes that create value and drive growth.',
  },
  {
    id: 'practical-innovation',
    positionClass: 'flt-why-node--top-right',
    icon: Lightbulb,
    title: 'Practical Innovation',
    description:
      'We bring in the right technology solutions that are useful, relevant and easy to adopt.',
  },
  {
    id: 'integrated-expertise',
    positionClass: 'flt-why-node--mid-left',
    icon: Layers,
    title: 'Integrated Expertise',
    description:
      'We combine technology, creativity and business understanding to deliver complete solutions.',
  },
  {
    id: 'personalised-approach',
    positionClass: 'flt-why-node--mid-right',
    icon: Users,
    title: 'Personalised Approach',
    description:
      'We understand that every business is different, so we design solutions that fit your goals, needs and journey.',
  },
  {
    id: 'continuous-learning',
    positionClass: 'flt-why-node--bottom',
    icon: BookOpen,
    title: 'Continuous Learning',
    description:
      'We stay updated with emerging technologies and industry best practices to bring you the right opportunities.',
  },
]

const APPROACH_STEPS = [
  {
    icon: Search,
    title: 'Discover',
    description: 'Understand your goals, challenges and opportunities.',
  },
  {
    icon: Target,
    title: 'Strategise',
    description: 'Develop the right plan and technology approach for your business.',
  },
  {
    icon: Layers,
    title: 'Create',
    description: 'Design and build solutions that meet your needs.',
  },
  {
    icon: Settings,
    title: 'Implement',
    description: 'Bring the solutions to life and integrate them into your operations.',
  },
  {
    icon: BarChart3,
    title: 'Support & Improve',
    description: 'Ensure everything works smoothly and keep evolving it for long-term growth.',
  },
]

const HomeMotion = lazy(() => import('../components/home/HomeMotion'))

function Home() {
  const { showIntro } = useIntro()
  const [modalCard, setModalCard] = useState(null)
  const homeRootRef = useRef(null)
  const [motionEnabled, setMotionEnabled] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return !window.matchMedia('(max-width: 767px), (pointer: coarse)').matches
  })

  // Mobile / touch devices only download the decorative GSAP layer after the
  // visitor starts interacting, keeping the initial load and hydration light.
  useEffect(() => {
    if (motionEnabled || typeof window === 'undefined') return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const enableMotion = () => setMotionEnabled(true)
    const events = ['pointerdown', 'touchstart', 'scroll', 'keydown', 'wheel']
    events.forEach((event) =>
      window.addEventListener(event, enableMotion, { passive: true, once: true }),
    )
    return () => {
      events.forEach((event) => window.removeEventListener(event, enableMotion))
    }
  }, [motionEnabled])

  return (
    <div
      ref={homeRootRef}
      className={`flt-home ${!showIntro ? 'flt-home--ready' : 'flt-home--waiting'}`}
      aria-hidden={showIntro ? 'true' : undefined}
    >
      {/* =====================================================================
          SECTION 1 – HERO
          ===================================================================== */}
      <section className="flt-hero-section" aria-label="Hero Banner" data-spotlight-surface data-universe-beat="0">
        <DigitalUniverseBackground variant="dark" nodeCount={34} />
        <div className="flt-hero-ambient-glow" data-parallax-bg aria-hidden="true" />
        <div className="flt-home-spotlight-layer" aria-hidden="true" />
        <div className="container flt-section-inner">
          <div className="flt-hero-grid">
            <div className="flt-hero-content">
              <div data-hero-stagger>
                <Breadcrumb />
              </div>

              <h1 className="flt-hero-headline" data-hero-stagger>
                Transform Your Ideas
                <br />
                Into{' '}
                <span className="flt-text-gradient-gold" data-decode-hero>
                  Digital Growth.
                </span>
              </h1>

              <p className="flt-hero-lead" data-hero-stagger>
                Your business has the potential to achieve more. The right technology,
                creative thinking and business strategies can turn that potential into
                progress.
              </p>

              <p className="flt-hero-body" data-hero-stagger>
                At Faithandlifetech, we empower startups, businesses, professionals and
                organisations with innovative technology solutions that simplify operations,
                strengthen digital presence and create opportunities for growth.
              </p>

              <div className="flt-hero-actions" data-hero-stagger>
                <Link to="/contact" className="flt-btn-primary" data-magnetic-btn>
                  <span>Let&apos;s Discuss Your Business</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link to="/services" className="flt-btn-dark-outline" data-magnetic-btn>
                  <span>Explore Our Services</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="flt-hero-visual" data-parallax-img>
              <div className="flt-hero-visual-glow" aria-hidden="true" />
              <div
                className="flt-home-float-wrap flt-home-tilt-media"
                data-tilt-target
                data-tilt-max="6"
                data-tilt-scale="1.02"
              >
                <img
                  src={heroIllustrationImg}
                  alt="Digital transformation specialist holding a laptop surrounded by AI, analytics, cloud, and coding modules"
                  className="flt-hero-illustration-img"
                  width={1024}
                  height={1024}
                  fetchPriority="high"
                  decoding="sync"
                  data-hero-reveal-img
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 – INTRODUCTION
          ===================================================================== */}
      <section className="flt-intro-section" aria-label="Introduction to Faithandlifetech" data-universe-beat="1">
        <div className="flt-light-wave-bg" data-parallax-bg aria-hidden="true" />
        <div className="container flt-section-inner">
          <div className="flt-intro-grid">
            <div className="flt-intro-media" data-parallax-img>
              <div
                className="flt-home-tilt-media"
                data-tilt-target
                data-tilt-max="5"
                data-tilt-scale="1.02"
              >
                <img
                  src={introLaptopImg}
                  alt="Laptop displaying growth analytics dashboard connected to cloud, team, and goal icons"
                  className="flt-blend-multiply-img flt-intro-laptop-img"
                  width={1200}
                  height={896}
                  data-reveal-diagonal
                  loading="lazy"
                />
              </div>
            </div>

            <div className="flt-intro-content" data-scroll-stagger-group>
              <h2 className="flt-section-heading" data-stagger-item>
                Technology That Understands Business.
                <br />
                Solutions That{' '}
                <span className="flt-text-gradient" data-decode-scroll>
                  Empower People.
                </span>
              </h2>

              <p className="flt-section-text" data-stagger-item>
                Technology should do more than make things digital. It should make
                businesses better, processes simpler and opportunities more accessible.
              </p>

              <p className="flt-section-text" data-stagger-item>
                Faithandlifetech is a business enablement and digital transformation
                partner helping businesses and professionals embrace technology with
                confidence.
              </p>

              <ul className="flt-home-capabilities-list" data-stagger-item>
                <li>Corporate, WordPress and e-commerce website development</li>
                <li>Web and mobile application development</li>
                <li>AI business solutions and workflow automation</li>
                <li>SEO, local SEO and Google Business Profile optimisation</li>
                <li>Branding, creative design and marketing content</li>
                <li>Business email, Microsoft 365, Google Workspace and cloud security</li>
              </ul>

              <div className="flt-cta-row-left" data-stagger-item>
                <Link to="/about-us" className="flt-btn-primary" data-magnetic-btn>
                  <span>Discover Who We Are</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3 – OUR SERVICES
          ===================================================================== */}
      <section className="flt-services-section" aria-label="Our Services" data-universe-beat="2">
        <div className="flt-light-wave-bg flt-light-wave-bg--alt" data-parallax-bg aria-hidden="true" />
        <div className="container flt-section-inner">
          <div className="flt-asymmetric-layout">
            <div className="flt-asymmetric-sidebar" data-scroll-stagger-group>
              <h2 className="flt-section-heading" data-stagger-item>Our Services</h2>
              <p className="flt-sidebar-subtitle" data-stagger-item>
                Everything You Need to Move Your Business Forward.
              </p>
              <p className="flt-sidebar-desc" data-stagger-item>
                Every business has different goals and challenges. Our integrated service
                portfolio brings together technology, creativity and business expertise to
                help you achieve them.
              </p>
            </div>

            <div className="flt-services-grid" data-card-grid>
              {SERVICE_CARDS.map((service) => {
                const { Illustration, modalIcon } = service
                return (
                  <div key={service.route} className="flt-home-card-slot" data-card-item>
                    <TiltCard
                      className="flt-service-card"
                      data-spotlight-surface
                      maxTilt={5.5}
                      scale={1.015}
                      onClick={() =>
                        setModalCard({ ...SERVICES_DATA[service.dataIndex], icon: modalIcon })
                      }
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setModalCard({ ...SERVICES_DATA[service.dataIndex], icon: modalIcon })
                        }
                      }}
                    >
                      <div className="flt-service-thumb">
                        <Illustration />
                      </div>
                      <div className="flt-service-body">
                        <h3 className="flt-service-title">{service.title}</h3>
                        <p className="flt-service-desc">{service.description}</p>
                        <Link
                          to={service.route}
                          className="flt-card-cta-link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>{service.ctaLabel}</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                      </div>
                    </TiltCard>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4 – WHO WE EMPOWER
          ===================================================================== */}
      <section className="flt-empower-section" aria-label="Who We Empower" data-universe-beat="3">
        <div className="container flt-section-inner">
          <div className="flt-asymmetric-layout flt-asymmetric-layout--empower">
            <div className="flt-asymmetric-sidebar" data-scroll-stagger-group>
              <h2 className="flt-section-heading" data-stagger-item>Who We Empower</h2>
              <p className="flt-direct-answer" data-stagger-item>
                Faithandlifetech empowers five groups: startups and entrepreneurs, small
                and medium businesses, professionals and consultants, educational
                institutions, and organisations and enterprises. Each group receives
                practical, right-sized digital solutions, from websites and AI tools to
                automation and training, tailored to its stage of growth and business
                goals.
              </p>
              <p className="flt-sidebar-subtitle flt-sidebar-subtitle--dark" data-stagger-item>
                Solutions Designed Around Your Ambitions.
              </p>
              <p className="flt-sidebar-desc" data-stagger-item>
                Whether you are starting with an idea, growing a business or managing an
                established organisation, we understand that your technology needs evolve
                with your journey.
              </p>
            </div>

            <div className="flt-empower-grid" data-card-grid>
              {EMPOWER_CARDS.map((item) => {
                const { Illustration, modalIcon } = item
                return (
                  <div key={item.route} className="flt-home-card-slot" data-card-item>
                    <TiltCard
                      className="flt-empower-card"
                      data-spotlight-surface
                      maxTilt={5}
                      scale={1.018}
                      onClick={() =>
                        setModalCard({ ...INDUSTRIES_DATA[item.dataIndex], icon: modalIcon })
                      }
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setModalCard({ ...INDUSTRIES_DATA[item.dataIndex], icon: modalIcon })
                        }
                      }}
                    >
                      <div className="flt-empower-illus-box">
                        <Illustration />
                      </div>
                      <div className="flt-empower-card-body">
                        <h3 className="flt-empower-title">{item.title}</h3>
                        <p className="flt-empower-desc">{item.description}</p>
                        <Link
                          to={item.route}
                          className="flt-card-cta-link flt-card-cta-link--centered"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>{item.ctaLabel}</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      </div>
                    </TiltCard>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5 – WHY FAITHANDLIFETECH?
          ===================================================================== */}
      <section className="flt-why-section" aria-label="Why Faithandlifetech" data-spotlight-surface data-universe-beat="4">
        <DigitalUniverseBackground variant="dark" nodeCount={28} />
        <div className="flt-why-ambient-glow" data-parallax-bg aria-hidden="true" />
        <div className="flt-home-spotlight-layer" aria-hidden="true" />
        <div className="container flt-section-inner">
          <div className="flt-why-layout">
            <div className="flt-why-intro" data-scroll-stagger-group>
              <h2 className="flt-why-heading" data-stagger-item>
                Why
                <br />
                Faithandlifetech?
              </h2>
              <p className="flt-why-answer" data-stagger-item>
                Faithandlifetech is a practical digital transformation partner that
                combines business-first thinking, integrated technology and creative
                expertise with a personalised, transparent approach. We start by
                understanding your goals, then design, build and support reliable digital
                foundations, simpler operations and measurable long-term growth.
              </p>
              <p className="flt-why-subtitle" data-stagger-item>
                A Partner for Meaningful and Lasting Growth.
              </p>
            </div>

            <div className="flt-why-hub" data-card-grid>
              {/* Subtle connector lines between core and surrounding cards */}
              <svg
                className="flt-why-connectors"
                viewBox="0 0 900 500"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M450 230 C360 155, 290 120, 225 105"
                  stroke="url(#whyLineGrad)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <path
                  d="M450 230 C540 155, 610 120, 675 105"
                  stroke="url(#whyLineGrad)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <path
                  d="M450 235 C340 245, 270 250, 200 255"
                  stroke="url(#whyLineGrad)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <path
                  d="M450 235 C560 245, 630 250, 700 255"
                  stroke="url(#whyLineGrad)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <line
                  x1="450"
                  y1="285"
                  x2="450"
                  y2="375"
                  stroke="url(#whyLineGrad)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <defs>
                  <linearGradient id="whyLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#FFC107" stopOpacity="0.65" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="flt-why-core" data-parallax-img>
                <div className="flt-why-core-glow" aria-hidden="true" />
                <div
                  className="flt-home-float-wrap flt-home-float-wrap--slow flt-home-tilt-media"
                  data-tilt-target
                  data-tilt-max="6"
                  data-tilt-scale="1.03"
                >
                  <img
                    src={whyCore3dImg}
                    alt="Faithandlifetech glowing isometric digital transformation core"
                    className="flt-why-core-img"
                    width={1024}
                    height={1024}
                    data-reveal-circle
                    loading="lazy"
                  />
                </div>
              </div>

              {WHY_FEATURES.map((feature) => {
                const IconComp = feature.icon
                return (
                  <div
                    key={feature.id}
                    className={`flt-why-node ${feature.positionClass}`}
                    data-card-item
                  >
                    <div
                      className="flt-why-card"
                      data-spotlight-surface
                      data-tilt-target
                      data-tilt-max="4"
                      data-tilt-scale="1.015"
                    >
                      <div className="flt-why-icon-circle" aria-hidden="true">
                        <IconComp size={20} />
                      </div>
                      <div className="flt-why-card-content">
                        <h3 className="flt-why-card-title">{feature.title}</h3>
                        <p className="flt-why-card-desc">{feature.description}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6 – OUR APPROACH
          ===================================================================== */}
      <section className="flt-approach-section" aria-label="Our Approach" data-universe-beat="5">
        <div className="container flt-section-inner">
          <div className="flt-asymmetric-layout flt-asymmetric-layout--approach">
            <div className="flt-asymmetric-sidebar" data-scroll-stagger-group>
              <h2 className="flt-section-heading" data-stagger-item>Our Approach</h2>
              <p className="flt-sidebar-subtitle flt-sidebar-subtitle--dark" data-stagger-item>
                A Clear and Collaborative Transformation Journey.
              </p>
            </div>

            <div className="flt-approach-steps" data-approach-grid>
              {APPROACH_STEPS.map((step, index) => {
                const IconComp = step.icon
                const isLast = index === APPROACH_STEPS.length - 1
                return (
                  <div key={step.title} className="flt-approach-step-wrap" data-approach-step>
                    <div className="flt-approach-step">
                      <div className="flt-approach-circle-wrap">
                        <div className="flt-approach-circle" aria-hidden="true">
                          <IconComp size={24} />
                        </div>
                        {!isLast && (
                          <div className="flt-approach-arrow" aria-hidden="true">
                            <span className="flt-approach-arrow-line" />
                            <ArrowRight size={16} />
                          </div>
                        )}
                      </div>
                      <div className="flt-approach-text">
                        <h3 className="flt-approach-title">{step.title}</h3>
                        <p className="flt-approach-desc">{step.description}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7 – OUR WORK
          ===================================================================== */}
      <section className="flt-work-section" aria-label="Our Work" data-universe-beat="6">
        <div className="container flt-section-inner">
          <div className="flt-split-section">
            <div className="flt-split-content" data-scroll-stagger-group>
              <h2 className="flt-section-heading" data-stagger-item>Our Work</h2>
              <p className="flt-split-subtitle" data-stagger-item>
                Solutions That Create Real Impact.
              </p>
              <p className="flt-section-text" data-stagger-item>
                Explore selected projects and client success stories that show how the
                right technology, design and strategy can create meaningful results.
              </p>
              <div className="flt-cta-row-left" data-stagger-item>
                <Link to="/our-work" className="flt-btn-primary" data-magnetic-btn>
                  <span>View Our Work</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="flt-split-media" data-parallax-img>
              <div
                className="flt-home-tilt-media"
                data-tilt-target
                data-tilt-max="5"
                data-tilt-scale="1.02"
              >
                <img
                  src={ourWorkMockupsImg}
                  alt="Laptop and tablet mockups displaying Faithandlifetech web platforms and analytics dashboards"
                  className="flt-blend-multiply-img flt-work-mockups-img"
                  width={1200}
                  height={805}
                  data-reveal-diagonal
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8 – TRAINING & CONSULTING
          ===================================================================== */}
      <section className="flt-training-section" aria-label="Training & Consulting" data-universe-beat="7">
        <div className="container flt-section-inner">
          <div className="flt-split-section">
            <div className="flt-split-content" data-scroll-stagger-group>
              <h2 className="flt-section-heading" data-stagger-item>Training &amp; Consulting</h2>
              <p className="flt-split-subtitle" data-stagger-item>
                Build Skills. Gain Clarity. Move Forward.
              </p>
              <p className="flt-section-text" data-stagger-item>
                Enhance your team&apos;s capabilities with practical training and expert
                consulting. From technology adoption to digital strategy, we help you and
                your organisation stay ready for what&apos;s next.
              </p>
              <div className="flt-cta-row-left" data-stagger-item>
                <Link to="/training-consulting" className="flt-btn-primary" data-magnetic-btn>
                  <span>Explore Training &amp; Consulting</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="flt-split-media" data-parallax-img>
              <div
                className="flt-home-tilt-media"
                data-tilt-target
                data-tilt-max="5"
                data-tilt-scale="1.02"
              >
                <img
                  src={trainingBooksImg}
                  alt="Graduation cap resting on stacked books with subtle technology elements"
                  className="flt-blend-multiply-img flt-training-img"
                  width={1024}
                  height={1024}
                  data-reveal-diagonal
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9 – RESOURCES
          ===================================================================== */}
      <section className="flt-resources-section" aria-label="Resources" data-universe-beat="8">
        <div className="flt-light-wave-bg" data-parallax-bg aria-hidden="true" />
        <div className="container flt-section-inner">
          <div className="flt-resources-layout">
            <div className="flt-resources-content" data-scroll-stagger-group>
              <h2 className="flt-section-heading" data-stagger-item>Resources</h2>
              <p className="flt-split-subtitle" data-stagger-item>
                Insights and Knowledge for Your Digital Journey.
              </p>
              <p className="flt-section-text" data-stagger-item>
                Access useful articles, guides and practical resources on technology,
                business and digital growth.
              </p>
            </div>

            <div className="flt-resources-media" data-parallax-img>
              <div
                className="flt-home-tilt-media"
                data-tilt-target
                data-tilt-max="5"
                data-tilt-scale="1.02"
              >
                <img
                  src={resourcesBookImg}
                  alt="Open book with glowing golden lightbulb and floating knowledge cards"
                  className="flt-blend-multiply-img flt-resources-book-img"
                  width={1024}
                  height={1024}
                  data-reveal-diagonal
                  loading="lazy"
                />
              </div>
            </div>

            <div className="flt-resources-cta" data-scroll-stagger-group>
              <div data-stagger-item>
                <Link to="/resources" className="flt-btn-primary" data-magnetic-btn>
                  <span>Explore Resources</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9B – RESEARCH INSIGHTS & VISION QUOTE
          ===================================================================== */}
      <section className="flt-insights-section" aria-labelledby="flt-insights-heading">
        <div className="flt-light-wave-bg flt-light-wave-bg--alt" data-parallax-bg aria-hidden="true" />
        <div className="container flt-section-inner">
          <div className="flt-insights-header">
            <h2 id="flt-insights-heading" className="flt-section-heading">
              Why Digital Transformation Matters Now
            </h2>
            <p className="flt-section-text">
              Independent research shows why businesses are investing in AI capability,
              fast mobile experiences and continuous skills development.
            </p>
          </div>

          <div className="flt-insights-grid">
            <article className="flt-insight-card">
              <p className="flt-insight-figure">75%</p>
              <h3 className="flt-insight-title">of knowledge workers use AI at work</h3>
              <p className="flt-insight-desc">
                Microsoft&apos;s 2024 Work Trend Index found that three in four knowledge
                workers already use artificial intelligence in their daily work.
              </p>
              <a
                className="flt-insight-source"
                href="https://www.microsoft.com/en-us/worklab/work-trend-index/ai-at-work-is-here-now-comes-the-hard-part"
                target="_blank"
                rel="noopener noreferrer"
              >
                Source: Microsoft Work Trend Index 2024
              </a>
            </article>

            <article className="flt-insight-card">
              <p className="flt-insight-figure">53%</p>
              <h3 className="flt-insight-title">
                of mobile visits are abandoned if pages take over 3 seconds
              </h3>
              <p className="flt-insight-desc">
                Google&apos;s mobile page speed research found that more than half of
                visitors leave sites that take longer than three seconds to load.
              </p>
              <a
                className="flt-insight-source"
                href="https://www.thinkwithgoogle.com/marketing-strategies/app-and-mobile/mobile-page-speed-new-industry-benchmarks/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Source: Google, Think with Google
              </a>
            </article>

            <article className="flt-insight-card">
              <p className="flt-insight-figure">91%</p>
              <h3 className="flt-insight-title">of U.S. adults own a smartphone</h3>
              <p className="flt-insight-desc">
                Pew Research Center&apos;s mobile fact sheet shows mobile access is
                mainstream, making responsive, fast-loading websites essential for reach.
              </p>
              <a
                className="flt-insight-source"
                href="https://www.pewresearch.org/internet/fact-sheet/mobile/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Source: Pew Research Center, Mobile Fact Sheet
              </a>
            </article>
          </div>

          <blockquote className="flt-home-quote">
            <p className="flt-home-quote-text">
              &ldquo;To empower businesses and individuals through accessible technology,
              knowledge and innovation, creating opportunities for sustainable growth and
              a better future.&rdquo;
            </p>
            <footer className="flt-home-quote-footer">
              <cite className="flt-home-quote-cite">Faithandlifetech — Our Vision</cite>
              <Link to="/about-us" className="flt-home-quote-link">
                <span>Read our mission and values</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9C – FREQUENTLY ASKED QUESTIONS
          ===================================================================== */}
      <section className="flt-home-faq-section" aria-labelledby="flt-home-faq-heading">
        <div className="container flt-section-inner">
          <div className="flt-home-faq-layout">
            <div className="flt-home-faq-intro">
              <h2 id="flt-home-faq-heading" className="flt-section-heading">
                Frequently Asked Questions
              </h2>
              <p className="flt-section-text">
                Short, direct answers about working with Faithandlifetech and using
                technology to grow your business.
              </p>
              <Link to="/faqs" className="flt-btn-primary" data-magnetic-btn>
                <span>Browse All FAQs by Topic</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>

            <div className="flt-home-faq-list">
              {HOME_FAQS.map((faq) => (
                <article key={faq.q} className="flt-home-faq-item">
                  <h3 className="flt-home-faq-question">{faq.q}</h3>
                  <p className="flt-home-faq-answer flt-faq-answer">{faq.a}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10 – FINAL CTA
          ===================================================================== */}
      <section className="flt-final-cta-section" aria-label="Final Call to Action" data-spotlight-surface data-universe-beat="9">
        <DigitalUniverseBackground variant="dark" nodeCount={32} />
        <div className="flt-final-cta-mesh" data-parallax-bg aria-hidden="true" />
        <div className="flt-home-spotlight-layer" aria-hidden="true" />
        <div className="container flt-section-inner">
          <div className="flt-final-cta-grid">
            <div className="flt-final-cta-content" data-scroll-stagger-group>
              <h2 className="flt-final-cta-title" data-stagger-item>
                Let&apos;s Build What&apos;s Next{' '}
                <span className="flt-text-gradient-gold" data-decode-scroll>
                  Together.
                </span>
              </h2>

              <p className="flt-final-cta-desc" data-stagger-item>
                Have a project in mind or want to explore how technology can support your
                goals? Let&apos;s talk and find the right way forward for your business,
                professional journey or organisation.
              </p>

              <div className="flt-final-cta-buttons" data-stagger-item>
                <Link to="/contact" className="flt-btn-primary" data-magnetic-btn>
                  <span>Let&apos;s Discuss Your Business</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link to="/services" className="flt-btn-dark-outline" data-magnetic-btn>
                  <span>Explore Our Services</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="flt-final-cta-visual" data-parallax-img>
              <div
                className="flt-home-float-wrap flt-home-tilt-media"
                data-tilt-target
                data-tilt-max="6"
                data-tilt-scale="1.02"
              >
                <img
                  src={ctaGrowthChartImg}
                  alt="Glowing golden ascending growth bar chart with upward arrow"
                  className="flt-final-cta-chart-img"
                  width={1024}
                  height={1024}
                  data-reveal-circle
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Detail Modal Popup */}
      <CardDetailModal
        isOpen={Boolean(modalCard)}
        onClose={() => setModalCard(null)}
        data={modalCard}
      />

      {motionEnabled && (
        <Suspense fallback={null}>
          <HomeMotion rootRef={homeRootRef} showIntro={showIntro} />
        </Suspense>
      )}
    </div>
  )
}

export default Home
