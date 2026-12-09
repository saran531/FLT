import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Globe,
  Palette,
  Mail,
  Megaphone,
  Cpu,
  Settings,
  ClipboardCheck,
} from 'lucide-react';
import { INDUSTRIES_DATA } from '../../data/industriesData';
import logoImg from '../../assets/logo/download.png';
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground';
import TiltCard from '../../components/effects/TiltCard';
import ScrollReveal from '../../components/effects/ScrollReveal';
import {
  SuHeroIllustration,
  SuWebDevIllus,
  SuBrandIllus,
  SuEmailIllus,
  SuSeoIllus,
  SuAiChipIllus,
  SuAutomationIllus,
  SuConsultingIllus,
  SuFinalGlobeRocketIllus,
} from '../../components/services/StartupsIllustrations';
import '../../styles/startups.css';

const SOLUTION_META = [
  {
    route: '/services/website-application-development',
    Illus: SuWebDevIllus,
    needsLogo: false,
    Icon: Globe,
    ecoPos: 'eco-pos-1',
  },
  {
    route: '/services/branding-creative-design',
    Illus: SuBrandIllus,
    needsLogo: true,
    Icon: Palette,
    ecoPos: 'eco-pos-2',
  },
  {
    route: '/services/cloud-email-security',
    Illus: SuEmailIllus,
    needsLogo: false,
    Icon: Mail,
    ecoPos: 'eco-pos-3',
  },
  {
    route: '/services/digital-marketing-seo',
    Illus: SuSeoIllus,
    needsLogo: false,
    Icon: Megaphone,
    ecoPos: 'eco-pos-4',
  },
  {
    route: '/services/ai-business-solutions',
    Illus: SuAiChipIllus,
    needsLogo: false,
    Icon: Cpu,
    ecoPos: 'eco-pos-5',
  },
  {
    route: '/services/business-automation',
    Illus: SuAutomationIllus,
    needsLogo: false,
    Icon: Settings,
    ecoPos: 'eco-pos-6',
  },
  {
    route: '/training-consulting',
    Illus: SuConsultingIllus,
    needsLogo: false,
    Icon: ClipboardCheck,
    ecoPos: 'eco-pos-7',
  },
];

export default function Startups() {
  const industry = INDUSTRIES_DATA.find((item) => item.id === 'startups');
  if (!industry) return null;

  const descriptionParagraphs = industry.description.split('\n\n');
  const relatedIndustries = INDUSTRIES_DATA.filter((item) =>
    industry.relatedIds.includes(item.id),
  );

  return (
    <div className="flt-su-page">
      <DigitalUniverseBackground variant="hero" nodeCount={44} className="flt-su-universe-bg" />

      {/* Continuous Ambient Lighting Layers */}
      <div className="flt-su-glow flt-su-glow--top" aria-hidden="true" />
      <div className="flt-su-glow flt-su-glow--mid" aria-hidden="true" />
      <div className="flt-su-glow flt-su-glow--bottom" aria-hidden="true" />

      {/* =================================================================
          SECTION 1: STARTUPS & ENTREPRENEURS HERO
          ================================================================= */}
      <section className="flt-su-hero">
        <div className="flt-su-container flt-su-hero-grid">
          <ScrollReveal animation="fade-up" className="flt-su-hero-copy">
            <div className="flt-su-eyebrow">
              <span className="flt-su-eyebrow-bar" aria-hidden="true" />
              <span>STARTUPS &amp; ENTREPRENEURS</span>
            </div>

            <h1 className="flt-su-hero-title">
              From an Idea to a
              <br />
              Business with
              <br />
              <span className="flt-su-gold-text">Digital Possibilities.</span>
            </h1>

            <div className="flt-su-hero-desc">
              {descriptionParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal animation="scale-up" delay={0.12} className="flt-su-hero-visual">
            <SuHeroIllustration logoSrc={logoImg} />
          </ScrollReveal>
        </div>

        {/* Golden Dotted Wave Divider */}
        <div className="flt-su-wave-divider" aria-hidden="true">
          <svg viewBox="0 0 1440 86" preserveAspectRatio="none">
            <defs>
              <linearGradient id="suWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.16" />
                <stop offset="28%" stopColor="#FFC107" stopOpacity="0.72" />
                <stop offset="52%" stopColor="#FF8C00" stopOpacity="0.5" />
                <stop offset="78%" stopColor="#FFC107" stopOpacity="0.76" />
                <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.16" />
              </linearGradient>
              <pattern id="suWaveDots" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="1.2" fill="#FFC107" fillOpacity="0.38" />
                <circle cx="9" cy="8" r="0.9" fill="#FF8C00" fillOpacity="0.28" />
              </pattern>
            </defs>
            <path d="M0 48 C260 12, 500 76, 780 38 C1060 2, 1270 60, 1440 28 L1440 86 L0 86 Z" fill="url(#suWaveDots)" />
            <path d="M0 48 C260 12, 500 76, 780 38 C1060 2, 1270 60, 1440 28" fill="none" stroke="url(#suWaveStroke)" strokeWidth="2.2" />
            <path d="M0 64 C290 28, 540 80, 830 46 C1120 12, 1290 68, 1440 44" fill="none" stroke="#FF8C00" strokeOpacity="0.34" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: STARTUP DIGITAL SOLUTIONS (2 + 2 + 3 GRID)
          ================================================================= */}
      <section className="flt-su-solutions-section">
        <div className="flt-su-container">
          <ScrollReveal animation="fade-up" className="flt-su-section-heading">
            <span className="flt-su-heading-line" aria-hidden="true" />
            <h2>Startup Digital Solutions</h2>
            <span className="flt-su-heading-line" aria-hidden="true" />
          </ScrollReveal>

          <div className="flt-su-solutions-grid">
            {industry.solutions.map((solTitle, idx) => {
              const meta = SOLUTION_META[idx] || SOLUTION_META[0];
              const Illustration = meta.Illus;
              const isWide = idx < 4;

              return (
                <ScrollReveal
                  key={solTitle}
                  animation="fade-up"
                  delay={idx * 0.045}
                  className={`flt-su-grid-item ${isWide ? 'flt-su-grid-item--wide' : 'flt-su-grid-item--compact'}`}
                >
                  <TiltCard maxTilt={4.5} scale={1.015} className="flt-su-tilt-wrap">
                    <Link
                      to={meta.route}
                      className={`flt-su-solution-card ${isWide ? 'flt-su-solution-card--wide' : 'flt-su-solution-card--compact'}`}
                    >
                      <div className="flt-su-card-left">
                        <h3>{solTitle}</h3>
                        <span className="flt-su-card-bar" aria-hidden="true" />
                        <span className="flt-su-card-arrow" aria-hidden="true">
                          <ArrowRight size={15} strokeWidth={2.5} />
                        </span>
                      </div>

                      <div className="flt-su-card-illus">
                        {meta.needsLogo ? (
                          <Illustration logoSrc={logoImg} className="flt-su-card-svg-wrap" />
                        ) : (
                          <Illustration className="flt-su-card-svg" />
                        )}
                      </div>
                    </Link>
                  </TiltCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 3: STARTUP DIGITAL ECOSYSTEM (CONNECTED RADIAL HUB)
          ================================================================= */}
      <section className="flt-su-ecosystem-section" aria-label="Startup Digital Ecosystem">
        <div className="flt-su-container">
          <ScrollReveal animation="scale-up" delay={0.08} className="flt-su-eco-stage">
            {/* Background SVG Rings, Energy Lines & Central Rocket Platform */}
            <svg className="flt-su-eco-backdrop" viewBox="0 0 1120 390" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
              <defs>
                <radialGradient id="suEcoCenterAura" cx="50%" cy="56%" r="44%">
                  <stop offset="0%" stopColor="#FFC107" stopOpacity="0.44" />
                  <stop offset="56%" stopColor="#FF6B00" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#151515" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="suEcoGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF3C4" />
                  <stop offset="48%" stopColor="#FFC107" />
                  <stop offset="100%" stopColor="#FF6B00" />
                </linearGradient>
              </defs>

              <ellipse cx="560" cy="216" rx="440" ry="150" fill="url(#suEcoCenterAura)" />
              <ellipse cx="560" cy="235" rx="460" ry="118" fill="none" stroke="#FF8C00" strokeOpacity="0.28" strokeWidth="1.5" />

              {/* Energy lines radiating from central rocket platform to all 7 cards */}
              <path d="M560 226 Q380 120 265 92" fill="none" stroke="#FFC107" strokeOpacity="0.7" strokeWidth="2" />
              <path d="M560 226 V68" fill="none" stroke="#FFC107" strokeOpacity="0.7" strokeWidth="2" />
              <path d="M560 226 Q740 120 855 92" fill="none" stroke="#FFC107" strokeOpacity="0.7" strokeWidth="2" />
              <path d="M560 232 Q360 198 186 196" fill="none" stroke="#FF8C00" strokeOpacity="0.7" strokeWidth="2" />
              <path d="M560 232 Q760 198 934 196" fill="none" stroke="#FF8C00" strokeOpacity="0.7" strokeWidth="2" />
              <path d="M560 248 Q400 295 276 318" fill="none" stroke="#FFC107" strokeOpacity="0.7" strokeWidth="2" />
              <path d="M560 248 Q720 295 844 318" fill="none" stroke="#FFC107" strokeOpacity="0.7" strokeWidth="2" />

              {/* Central Multi-Ring Platform */}
              <ellipse cx="560" cy="292" rx="142" ry="30" fill="#1E1008" stroke="#FF8C00" strokeWidth="2" />
              <ellipse cx="560" cy="283" rx="112" ry="22" fill="#32180A" stroke="url(#suEcoGold)" strokeWidth="2.4" />
              <ellipse cx="560" cy="278" rx="76" ry="13" fill="#FFC107" fillOpacity="0.28" />

              {/* Launch Exhaust Cloud */}
              <ellipse cx="560" cy="260" rx="50" ry="14" fill="#FFF3C4" fillOpacity="0.7" />

              {/* Central Rocket */}
              <g transform="translate(560, 178) rotate(12)">
                <ellipse cx="0" cy="0" rx="22" ry="54" fill="#FFF7EB" stroke="#FF6B00" strokeWidth="2.6" />
                <path d="M0 -54 L18 -22 H-18 Z" fill="url(#suEcoGold)" />
                <polygon points="-20,24 -36,48 -14,42" fill="#FF6B00" />
                <polygon points="20,24 36,48 14,42" fill="#FF6B00" />
                <circle cx="0" cy="-8" r="9" fill="#FF8C00" stroke="#FFF3C4" strokeWidth="2.2" />
                <path d="M-9 52 L0 78 L9 52 Z" fill="#FFC107" />
              </g>
            </svg>

            {/* Genuine FaithAndLifeTech Emblem Integrated on Central Platform */}
            <div className="flt-su-eco-center-emblem">
              <img src={logoImg} alt="Faithandlifetech" className="flt-su-eco-center-logo" />
            </div>

            {/* 7 Connected Orbit Solution Nodes */}
            <div className="flt-su-eco-nodes">
              {industry.solutions.map((solTitle, idx) => {
                const meta = SOLUTION_META[idx] || SOLUTION_META[0];
                const IconComp = meta.Icon;
                return (
                  <Link
                    key={solTitle}
                    to={meta.route}
                    className={`flt-su-eco-node ${meta.ecoPos}`}
                  >
                    <span className="flt-su-eco-node-icon" aria-hidden="true">
                      <IconComp size={20} strokeWidth={2.1} />
                    </span>
                    <span className="flt-su-eco-node-label">{solTitle}</span>
                  </Link>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        {/* Lower Golden Wave Divider */}
        <div className="flt-su-wave-divider flt-su-wave-divider--subtle" aria-hidden="true">
          <svg viewBox="0 0 1440 72" preserveAspectRatio="none">
            <path d="M0 40 C280 8, 520 66, 810 32 C1100 2, 1290 52, 1440 24" fill="none" stroke="url(#suWaveStroke)" strokeWidth="2" />
            <path d="M0 54 C310 24, 560 70, 860 38 C1140 12, 1310 60, 1440 36" fill="none" stroke="#FF8C00" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: FINAL STARTUP CTA + PRESERVED INDUSTRIES NAV
          ================================================================= */}
      <section className="flt-su-final-section">
        <div className="flt-su-container">
          <div className="flt-su-final-grid">
            <ScrollReveal animation="fade-up" className="flt-su-final-copy">
              <Link to="/request-consultation" className="flt-su-primary-cta">
                <span>{industry.cta}</span>
                <ArrowRight size={20} strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </ScrollReveal>

            <ScrollReveal animation="scale-up" delay={0.1} className="flt-su-final-visual">
              <SuFinalGlobeRocketIllus logoSrc={logoImg} />
            </ScrollReveal>
          </div>

          <div className="flt-su-bottom-nav">
            <Link to="/industries" className="flt-su-back-link">
              <ArrowLeft size={15} />
              <span>Back to All Industries</span>
            </Link>

            <div className="flt-su-related-pills" aria-label="Related Industries">
              <span className="flt-su-related-label">Explore Related Industries:</span>
              {relatedIndustries.map((rel) => (
                <Link key={rel.id} to={rel.route} className="flt-su-related-pill">
                  <span>{rel.title}</span>
                  <ArrowRight size={13} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
