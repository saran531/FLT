import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { INDUSTRIES_DATA } from '../../data/industriesData';
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground';
import TiltCard from '../../components/effects/TiltCard';
import ScrollReveal from '../../components/effects/ScrollReveal';
import Breadcrumb from '../../components/common/Breadcrumb';
import {
  SmHeroIllustration,
  SmCorpWebIllus,
  SmSeoIllus,
  SmAiChipIllus,
  SmAutomationIllus,
  SmM365CloudIllus,
  SmEmailCloudIllus,
  SmSopDocIllus,
  SmBrandingIllus,
  SmConnectedEcosystemIllus,
  SmFinalStorefrontIllus,
} from '../../components/services/SmallMediumBusinessesIllustrations';
import '../../styles/smeIndustry.css';

const SOLUTION_CONFIG = [
  {
    route: '/services/website-application-development',
    Illus: SmCorpWebIllus,
    gridClass: 'flt-sm-grid-item--r1-wide',
    wide: true,
  },
  {
    route: '/services/digital-marketing-seo',
    Illus: SmSeoIllus,
    gridClass: 'flt-sm-grid-item--r1-compact',
    wide: false,
  },
  {
    route: '/services/ai-business-solutions',
    Illus: SmAiChipIllus,
    gridClass: 'flt-sm-grid-item--r1-compact',
    wide: false,
  },
  {
    route: '/services/business-automation',
    Illus: SmAutomationIllus,
    gridClass: 'flt-sm-grid-item--r2-wide',
    wide: true,
  },
  {
    route: '/services/cloud-email-security',
    Illus: SmM365CloudIllus,
    gridClass: 'flt-sm-grid-item--r2-wide',
    wide: true,
  },
  {
    route: '/services/cloud-email-security',
    Illus: SmEmailCloudIllus,
    gridClass: 'flt-sm-grid-item--r3-compact',
    wide: false,
  },
  {
    route: '/services/business-automation',
    Illus: SmSopDocIllus,
    gridClass: 'flt-sm-grid-item--r3-compact',
    wide: false,
  },
  {
    route: '/services/branding-creative-design',
    Illus: SmBrandingIllus,
    gridClass: 'flt-sm-grid-item--r3-compact',
    wide: false,
  },
];

export default function SmallMediumBusinesses() {
  const industry = INDUSTRIES_DATA.find((item) => item.id === 'small-medium-businesses');
  if (!industry) return null;

  const descriptionParagraphs = industry.description.split('\n\n');
  const relatedIndustries = INDUSTRIES_DATA.filter((item) =>
    industry.relatedIds.includes(item.id),
  );

  return (
    <div className="flt-sm-page">
      <DigitalUniverseBackground variant="hero" nodeCount={44} className="flt-sm-universe-bg" />

      {/* Continuous Ambient Lighting Layers */}
      <div className="flt-sm-glow flt-sm-glow--top" aria-hidden="true" />
      <div className="flt-sm-glow flt-sm-glow--mid" aria-hidden="true" />
      <div className="flt-sm-glow flt-sm-glow--bottom" aria-hidden="true" />

      {/* =================================================================
          SECTION 1: SMALL & MEDIUM BUSINESSES HERO
          ================================================================= */}
      <section className="flt-sm-hero">
        <div className="flt-sm-container flt-sm-hero-grid">
          <ScrollReveal animation="fade-up" className="flt-sm-hero-copy">
            <Breadcrumb />

            <div className="flt-sm-eyebrow">
              <span className="flt-sm-eyebrow-bar" aria-hidden="true" />
              <span>SMALL &amp; MEDIUM BUSINESSES</span>
            </div>

            <h1 className="flt-sm-hero-title">
              Helping Growing
              <br />
              Businesses Work
              <br />
              Smarter and
              <br />
              <span className="flt-sm-gold-text">Grow Stronger.</span>
            </h1>

            <div className="flt-sm-hero-desc">
              {descriptionParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal animation="scale-up" delay={0.12} className="flt-sm-hero-visual">
            <SmHeroIllustration className="flt-sm-hero-svg" />
          </ScrollReveal>
        </div>

        {/* Golden Dotted Wave Divider */}
        <div className="flt-sm-wave-divider" aria-hidden="true">
          <svg viewBox="0 0 1440 86" preserveAspectRatio="none">
            <defs>
              <linearGradient id="smWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.16" />
                <stop offset="28%" stopColor="#FFC107" stopOpacity="0.72" />
                <stop offset="52%" stopColor="#FF8C00" stopOpacity="0.5" />
                <stop offset="78%" stopColor="#FFC107" stopOpacity="0.76" />
                <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.16" />
              </linearGradient>
              <pattern id="smWaveDots" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="1.2" fill="#FFC107" fillOpacity="0.38" />
                <circle cx="9" cy="8" r="0.9" fill="#FF8C00" fillOpacity="0.28" />
              </pattern>
            </defs>
            <path d="M0 48 C260 12, 500 76, 780 38 C1060 2, 1270 60, 1440 28 L1440 86 L0 86 Z" fill="url(#smWaveDots)" />
            <path d="M0 48 C260 12, 500 76, 780 38 C1060 2, 1270 60, 1440 28" fill="none" stroke="url(#smWaveStroke)" strokeWidth="2.2" />
            <path d="M0 64 C290 28, 540 80, 830 46 C1120 12, 1290 68, 1440 44" fill="none" stroke="#FF8C00" strokeOpacity="0.34" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: SME SOLUTION CARDS (EXACT 3 + 2 + 3 GRID)
          ================================================================= */}
      <section className="flt-sm-solutions-section" aria-label="SME Solutions">
        <div className="flt-sm-container">
          <div className="flt-sm-solutions-grid">
            {industry.solutions.map((solTitle, idx) => {
              const cfg = SOLUTION_CONFIG[idx] || SOLUTION_CONFIG[0];
              const Illustration = cfg.Illus;

              return (
                <ScrollReveal
                  key={solTitle}
                  animation="fade-up"
                  delay={idx * 0.045}
                  className={`flt-sm-grid-item ${cfg.gridClass}`}
                >
                  <TiltCard maxTilt={4.5} scale={1.015} className="flt-sm-tilt-wrap">
                    <Link
                      to={cfg.route}
                      className={`flt-sm-solution-card ${cfg.wide ? 'flt-sm-solution-card--wide' : 'flt-sm-solution-card--compact'}`}
                    >
                      <div className="flt-sm-card-left">
                        <h2>{solTitle}</h2>
                        <span className="flt-sm-card-bar" aria-hidden="true" />
                        <span className="flt-sm-card-arrow" aria-hidden="true">
                          <ArrowRight size={15} strokeWidth={2.5} />
                        </span>
                      </div>

                      <div className="flt-sm-card-illus">
                        <Illustration className="flt-sm-card-svg" />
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
          SECTION 3: CONNECTED SMALL BUSINESS ECOSYSTEM
          ================================================================= */}
      <section className="flt-sm-ecosystem-section" aria-label="Connected Small Business Ecosystem">
        <div className="flt-sm-container">
          <ScrollReveal animation="scale-up" delay={0.08}>
            <SmConnectedEcosystemIllus className="flt-sm-eco-svg" />
          </ScrollReveal>
        </div>

        {/* Lower Dotted Wave Divider */}
        <div className="flt-sm-wave-divider flt-sm-wave-divider--subtle" aria-hidden="true">
          <svg viewBox="0 0 1440 72" preserveAspectRatio="none">
            <path d="M0 40 C280 8, 520 66, 810 32 C1100 2, 1290 52, 1440 24" fill="none" stroke="url(#smWaveStroke)" strokeWidth="2" />
            <path d="M0 54 C310 24, 560 70, 860 38 C1140 12, 1310 60, 1440 36" fill="none" stroke="#FF8C00" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: FINAL BUSINESS CTA + PRESERVED INDUSTRIES NAV
          ================================================================= */}
      <section className="flt-sm-final-section">
        <div className="flt-sm-container">
          <div className="flt-sm-final-grid">
            <ScrollReveal animation="fade-up" className="flt-sm-final-copy">
              <Link to="/request-consultation" className="flt-sm-primary-cta">
                <span>{industry.cta}</span>
                <ArrowRight size={20} strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </ScrollReveal>

            <ScrollReveal animation="scale-up" delay={0.1} className="flt-sm-final-visual">
              <SmFinalStorefrontIllus className="flt-sm-final-svg" />
            </ScrollReveal>
          </div>

          <div className="flt-sm-bottom-nav">
            <Link to="/industries" className="flt-sm-back-link">
              <ArrowLeft size={15} />
              <span>Back to All Industries</span>
            </Link>

            <div className="flt-sm-related-pills" aria-label="Related Industries">
              <span className="flt-sm-related-label">Explore Related Industries:</span>
              {relatedIndustries.map((rel) => (
                <Link key={rel.id} to={rel.route} className="flt-sm-related-pill">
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
