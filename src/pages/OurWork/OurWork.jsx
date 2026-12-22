import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Code2,
  Bot,
  TrendingUp,
  Palette,
  ShieldCheck,
  GraduationCap,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Users,
  Target,
  Search,
  Lightbulb,
  Settings,
  BarChart3,
  Image as ImageIcon,
  MessageSquare,
} from 'lucide-react';
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground';
import TiltCard from '../../components/effects/TiltCard';
import ScrollReveal from '../../components/effects/ScrollReveal';
import Breadcrumb from '../../components/common/Breadcrumb';
import CardDetailModal from '../../components/effects/CardDetailModal';
import { OwMountainSunsetIllus } from '../../components/services/OurWorkIllustrations';
import { getImageDimensions } from '../../utils/imageDimensions'

/* Premium 3D assets — hero, category cards, showcase slides & value illustration */
import heroWorkspaceImg from '../../assets/services/our_work_hero.webp';
import targetValueImg from '../../assets/services/oe-process-consulting.webp';

import catWebImg from '../../assets/services/wd-hero-digital-foundation.webp';
import catAiImg from '../../assets/services/ai-hero-ecosystem.webp';
import catSeoImg from '../../assets/services/dm-hero-ecosystem.webp';
import catBrandingImg from '../../assets/services/br-hero-brand.webp';
import catCloudImg from '../../assets/services/ce-hero-cloud.webp';
import catTrainingImg from '../../assets/services/tc-hero-learning.webp';

import slideWebImg from '../../assets/resources/website-digital-platforms.webp';
import slideAiImg from '../../assets/services/ba-card-workflow.webp';
import slideSeoImg from '../../assets/resources/growth-branding-marketing.webp';
import slideBrandingImg from '../../assets/services/br-card-guidelines.webp';
import slideCloudImg from '../../assets/services/ce-card-security.webp';
import slideTrainingImg from '../../assets/services/oe-corporate-training.webp';

import '../../styles/ourWorkRedesign.css';

const WORK_CATEGORIES = [
  {
    num: '01',
    title: 'Website & Application Projects.',
    modalTitle: 'Website & Application Projects',
    icon: Code2,
    img: catWebImg,
    showcaseImg: slideWebImg,
    showcaseAlt: 'Corporate website and mobile application displayed across digital devices',
    scope: 'Corporate websites, web applications, e-commerce platforms, and responsive digital interfaces.',
    frameworkExample: {
      categoryLabel: 'Website & Application Development',
      techList: 'React, Node.js, Cloud Hosting, Modern CMS, Responsive Frameworks',
    },
  },
  {
    num: '02',
    title: 'AI & Automation Projects.',
    modalTitle: 'AI & Automation Projects',
    icon: Bot,
    img: catAiImg,
    showcaseImg: slideAiImg,
    showcaseAlt: 'Intelligent automation workflow connected through glowing processor nodes',
    scope: 'AI-assisted workflows, intelligent business assistants, process digitisation, and workflow automation.',
    frameworkExample: {
      categoryLabel: 'AI Business Solutions & Automation',
      techList: 'Applied AI Models, Workflow Engines, Python, Cloud APIs',
    },
  },
  {
    num: '03',
    title: 'Digital Marketing & SEO Projects.',
    modalTitle: 'Digital Marketing & SEO Projects',
    icon: TrendingUp,
    img: catSeoImg,
    showcaseImg: slideSeoImg,
    showcaseAlt: 'Digital marketing campaign creatives with analytics and search visibility',
    scope: 'Search engine optimisation, local business profiles, digital campaigns, and visibility strategies.',
    frameworkExample: {
      categoryLabel: 'Digital Marketing & SEO',
      techList: 'Search Console, Analytics Dashboards, Local SEO Tools',
    },
  },
  {
    num: '04',
    title: 'Branding & Creative Projects.',
    modalTitle: 'Branding & Creative Projects',
    icon: Palette,
    img: catBrandingImg,
    showcaseImg: slideBrandingImg,
    showcaseAlt: 'Brand guidelines book with colour palette and typography samples',
    scope: 'Brand identity systems, logo guidelines, marketing collateral, and visual communication assets.',
    frameworkExample: {
      categoryLabel: 'Branding & Creative Design',
      techList: 'Vector Systems, Brand Identity Guidelines, Digital Design Tools',
    },
  },
  {
    num: '05',
    title: 'Cloud, Email & Security Projects.',
    modalTitle: 'Cloud, Email & Security Projects',
    icon: ShieldCheck,
    img: catCloudImg,
    showcaseImg: slideCloudImg,
    showcaseAlt: 'Secure cloud email protected by a glowing cybersecurity shield',
    scope: 'Microsoft 365, Google Workspace, cloud collaboration setups, and endpoint security protocols.',
    frameworkExample: {
      categoryLabel: 'Cloud, Email & Security Solutions',
      techList: 'Microsoft 365, Google Workspace, Email Security, Endpoint Protection',
    },
  },
  {
    num: '06',
    title: 'Training & Consulting Initiatives.',
    modalTitle: 'Training & Consulting Initiatives',
    icon: GraduationCap,
    img: catTrainingImg,
    showcaseImg: slideTrainingImg,
    showcaseAlt: 'Digital training session with laptop, graduation cap and learning materials',
    scope: 'Corporate technology workshops, AI awareness training, executive advisory, and capability development.',
    frameworkExample: {
      categoryLabel: 'Training & Business Consulting',
      techList: 'Interactive Workshops, Practical Playbooks, SOP Frameworks',
    },
  },
];

export default function OurWork() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [modalCard, setModalCard] = useState(null);

  const activeCategory = WORK_CATEGORIES[activeCategoryIndex];
  const totalSlides = WORK_CATEGORIES.length;

  const handlePrevSlide = () => {
    setActiveCategoryIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNextSlide = () => {
    setActiveCategoryIndex((prev) => (prev + 1) % totalSlides);
  };

  const openCategoryModal = (cat) => {
    setModalCard({
      title: cat.modalTitle,
      number: `CATEGORY ${cat.num}`,
      icon: cat.icon,
      headline: cat.frameworkExample.categoryLabel,
      description: `${cat.scope}\n\nOur team executes solutions within this domain adhering to strict architectural best practices, comprehensive code quality audits, and clear production readiness benchmarks.`,
      itemsLabel: 'Technologies & Architectural Scope',
      items: cat.frameworkExample.techList.split(',').map((s) => s.trim()),
      businessOutcomes:
        'Enterprise performance, responsive scalability, and verified production excellence.',
      cta: 'Discuss a Similar Project',
      route: '/request-consultation',
    });
  };

  return (
    <div className="flt-ow-page">
      <DigitalUniverseBackground variant="hero" nodeCount={42} className="flt-ow-universe-bg" />

      {/* =================================================================
          SECTION 1: HERO (DARK COMPOSITION + PREMIUM 3D WORKSPACE)
          ================================================================= */}
      <section className="flt-ow-hero" aria-label="Our Work Hero" data-universe-beat="0">
        <svg className="flt-ow-hero-curves" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="owRibbonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.92" />
              <stop offset="38%" stopColor="#FF8C00" stopOpacity="0.72" />
              <stop offset="75%" stopColor="#FFC107" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#FFC107" stopOpacity="0.12" />
            </linearGradient>
            <linearGradient id="owRibbonSoft" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.78" />
              <stop offset="55%" stopColor="#FF8C00" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#FFC107" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          {/* Smooth lower-band orange & golden wave ribbon positioned safely below hero text and image */}
          <path d="M-10 34 C220 96, 480 112, 760 92 C480 124, 210 118, -10 78 Z" fill="url(#owRibbonGrad)" />
          <path d="M-10 46 C320 118, 820 116, 1450 48" fill="none" stroke="url(#owRibbonGrad)" strokeWidth="3.5" strokeLinecap="round" opacity="0.88" />
          <path d="M-10 92 C360 146, 860 144, 1450 86" fill="none" stroke="url(#owRibbonSoft)" strokeWidth="2.2" strokeLinecap="round" opacity="0.62" />
          <path d="M-10 124 C420 156, 980 154, 1450 118" fill="none" stroke="url(#owRibbonSoft)" strokeWidth="1.4" strokeLinecap="round" opacity="0.38" />
        </svg>

        <div className="flt-ow-container flt-ow-hero-grid">
          <ScrollReveal animation="fade-up" className="flt-ow-hero-copy">
            <Breadcrumb />

            <div className="flt-ow-eyebrow">
              <span className="flt-ow-eyebrow-bar" aria-hidden="true" />
              <span>OUR WORK</span>
            </div>

            <h1 className="flt-ow-hero-title">
              Ideas Into Action.
              <br />
              Innovation Into <span className="flt-ow-gold-text">Impact.</span>
            </h1>

            <div className="flt-ow-hero-desc">
              <p>
                Behind every successful project is a challenge waiting to be solved and an
                opportunity waiting to be discovered.
              </p>
              <p>
                Explore selected work from Faithandlifetech, showcasing our approach to
                technology, creativity, digital transformation and business enablement.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="scale-up" delay={0.12} className="flt-ow-hero-visual">
            <div className="flt-ow-hero-frame">
              <img
                className="flt-ow-hero-img"
                src={heroWorkspaceImg}
                alt="Premium 3D digital project workspace with a laptop, tablet, smartphone and floating technology panels"
                width={1200}
                height={600}
              />
              <span className="flt-ow-hero-frame-glow" aria-hidden="true" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: PROJECT CATEGORIES (WHITE BANNER + 6 HORIZONTAL CARDS)
          ================================================================= */}
      <section id="project-categories" className="flt-ow-categories-section" aria-label="Project Categories" data-universe-beat="1">
        <div className="flt-ow-container">
          <ScrollReveal animation="fade-up" className="flt-ow-banner-wrap">
            <div className="flt-ow-heading-banner">
              <span className="flt-ow-banner-wing flt-ow-banner-wing--left" aria-hidden="true" />
              <h2>Project Categories</h2>
              <span className="flt-ow-banner-wing flt-ow-banner-wing--right" aria-hidden="true" />
            </div>
          </ScrollReveal>

          <div className="flt-ow-categories-row">
            {WORK_CATEGORIES.map((cat, idx) => {
              const isActive = idx === activeCategoryIndex;

              return (
                <ScrollReveal key={cat.num} animation="fade-up" delay={idx * 0.04} className="flt-ow-cat-item">
                  <TiltCard maxTilt={4.5} scale={1.015} className="flt-ow-tilt-wrap">
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setActiveCategoryIndex(idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveCategoryIndex(idx);
                        }
                      }}
                      className={`flt-ow-cat-card ${isActive ? 'flt-ow-cat-card--active' : ''}`}
                      aria-pressed={isActive}
                    >
                      <div className="flt-ow-cat-illus">
                        <img src={cat.img} alt={`${cat.modalTitle} 3D illustration`} loading="lazy" {...getImageDimensions(cat.img)} />
                      </div>

                      <div className="flt-ow-cat-footer">
                        <h3>{cat.title}</h3>
                        <button
                          type="button"
                          className="flt-ow-cat-arrow"
                          aria-label={`View scope details for ${cat.modalTitle}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveCategoryIndex(idx);
                            openCategoryModal(cat);
                          }}
                        >
                          <ArrowRight size={16} strokeWidth={2.6} />
                        </button>
                      </div>
                    </div>
                  </TiltCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 3: FEATURED PROJECT SHOWCASE & PROJECT CASE STUDY
          ================================================================= */}
      <section id="case-study-template" className="flt-ow-showcase-section" aria-label="Featured Project Showcase and Case Study" data-universe-beat="2">
        <div className="flt-ow-container flt-ow-showcase-grid">
          {/* LEFT COLUMN: FEATURED PROJECT SHOWCASE */}
          <ScrollReveal animation="fade-up" className="flt-ow-showcase-col">
            <div className="flt-ow-col-heading">
              <span className="flt-ow-col-bar" aria-hidden="true" />
              <h2>Featured Project Showcase</h2>
            </div>

            <div className="flt-ow-showcase-frame">
              <div className="flt-ow-slide-badge">
                {activeCategory.num} — {activeCategory.frameworkExample.categoryLabel}
              </div>

              <div className="flt-ow-carousel-stage">
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  className="flt-ow-carousel-btn flt-ow-carousel-btn--prev"
                  aria-label="Previous project category"
                >
                  <ChevronLeft size={20} strokeWidth={2.6} />
                </button>

                <div className="flt-ow-showcase-media">
                  <img
                    key={activeCategoryIndex}
                    src={activeCategory.showcaseImg}
                    alt={activeCategory.showcaseAlt}
                    className="flt-ow-showcase-img"
                    {...getImageDimensions(activeCategory.showcaseImg)}
                  />
                </div>

                <button
                  type="button"
                  onClick={handleNextSlide}
                  className="flt-ow-carousel-btn flt-ow-carousel-btn--next"
                  aria-label="Next project category"
                >
                  <ChevronRight size={20} strokeWidth={2.6} />
                </button>
              </div>

              <div className="flt-ow-carousel-dots" role="tablist" aria-label="Showcase pagination">
                {WORK_CATEGORIES.map((cat, idx) => (
                  <button
                    key={cat.num}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeCategoryIndex}
                    aria-label={`Select ${cat.modalTitle}`}
                    onClick={() => setActiveCategoryIndex(idx)}
                    className={`flt-ow-dot ${idx === activeCategoryIndex ? 'flt-ow-dot--active' : ''}`}
                  />
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Vertical Divider */}
          <div className="flt-ow-vertical-divider" aria-hidden="true" />

          {/* RIGHT COLUMN: PROJECT CASE STUDY */}
          <ScrollReveal animation="fade-up" delay={0.08} className="flt-ow-casestudy-col">
            <div className="flt-ow-col-heading">
              <span className="flt-ow-col-bar" aria-hidden="true" />
              <h2>Project Case Study</h2>
            </div>

            <div className="flt-ow-casestudy-panel">
              <div className="flt-ow-case-row">
                <Layers size={17} className="flt-ow-case-icon" aria-hidden="true" />
                <div>
                  <strong>Project Name:</strong> [Approved project name]
                </div>
              </div>

              <div className="flt-ow-case-row">
                <Users size={17} className="flt-ow-case-icon" aria-hidden="true" />
                <div>
                  <strong>Client / Industry:</strong> [Client name or industry, with permission]
                </div>
              </div>

              <div className="flt-ow-case-row">
                <Target size={17} className="flt-ow-case-icon" aria-hidden="true" />
                <div>
                  <strong>The Challenge:</strong> What problem or requirement did the client have?
                </div>
              </div>

              <div className="flt-ow-case-row">
                <Search size={17} className="flt-ow-case-icon" aria-hidden="true" />
                <div>
                  <strong>Our Understanding:</strong> What did we identify during the initial assessment?
                </div>
              </div>

              <div className="flt-ow-case-row">
                <Lightbulb size={17} className="flt-ow-case-icon" aria-hidden="true" />
                <div>
                  <strong>The Solution:</strong> What services and technologies were implemented?
                </div>
              </div>

              <div className="flt-ow-case-row">
                <Settings size={17} className="flt-ow-case-icon" aria-hidden="true" />
                <div>
                  <strong>Our Approach:</strong> How did we plan, develop and deliver the solution?
                </div>
              </div>

              <div className="flt-ow-case-row">
                <BarChart3 size={17} className="flt-ow-case-icon" aria-hidden="true" />
                <div>
                  <strong>The Outcome:</strong> What changed as a result of the work? Include measurable results only when verified.
                </div>
              </div>

              <div className="flt-ow-case-row">
                <Code2 size={17} className="flt-ow-case-icon" aria-hidden="true" />
                <div>
                  <strong>Technology Used:</strong> [{activeCategory.frameworkExample.techList}]
                </div>
              </div>

              <div className="flt-ow-case-row">
                <ImageIcon size={17} className="flt-ow-case-icon" aria-hidden="true" />
                <div>
                  <strong>Project Gallery:</strong> Screenshots, photographs and approved project visuals.
                </div>
              </div>

              <div className="flt-ow-case-row flt-ow-case-row--cta">
                <MessageSquare size={17} className="flt-ow-case-icon" aria-hidden="true" />
                <div>
                  <strong>CTA:</strong>{' '}
                  <Link to="/request-consultation" className="flt-ow-case-link">
                    Have a Similar Requirement? Let&apos;s Discuss.
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: VALUE PROPOSITION & FINAL CTA
          ================================================================= */}
      <section className="flt-ow-bottom-section" aria-label="Value Proposition and Call to Action" data-universe-beat="3">
        <div className="flt-ow-container flt-ow-bottom-grid">
          {/* LEFT: Every Project Is an Opportunity to Create Value */}
          <ScrollReveal animation="fade-up" className="flt-ow-value-card">
            <div className="flt-ow-value-illus">
              <img src={targetValueImg} alt="Golden arrow striking a 3D target above stacked value blocks" width={800} height={600} />
            </div>

            <div className="flt-ow-value-divider" aria-hidden="true" />

            <div className="flt-ow-value-copy">
              <h2>
                Every Project Is an Opportunity
                <br />
                to <span className="flt-ow-gold-text">Create Value.</span>
              </h2>
              <p>
                We measure the value of our work not simply by what we deliver, but by how
                effectively it addresses a need and supports progress.
              </p>
            </div>
          </ScrollReveal>

          {/* RIGHT: Have a Challenge We Can Help Solve? + Sunset Peak */}
          <ScrollReveal animation="scale-up" delay={0.08} className="flt-ow-solve-card">
            <OwMountainSunsetIllus className="flt-ow-mountain-bg" />
            <div className="flt-ow-solve-overlay">
              <h2>
                Have a Challenge
                <br />
                We Can Help Solve?
              </h2>

              <Link to="/request-consultation" className="flt-ow-primary-cta">
                <span>Start Your Project With Us</span>
                <ArrowRight size={20} strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Interactive Category Detail Modal Popup */}
      <CardDetailModal
        isOpen={Boolean(modalCard)}
        onClose={() => setModalCard(null)}
        data={modalCard}
      />
    </div>
  );
}
