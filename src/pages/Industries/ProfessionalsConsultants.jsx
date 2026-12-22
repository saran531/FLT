import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { INDUSTRIES_DATA } from '../../data/industriesData';
import logoImg from '../../assets/logo/download.webp';
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground';
import TiltCard from '../../components/effects/TiltCard';
import ScrollReveal from '../../components/effects/ScrollReveal';
import Breadcrumb from '../../components/common/Breadcrumb';
import {
  PrHeroIllustration,
  PrBrandingCardIllus,
  PrWebsiteLaptopIllus,
  PrPortfolioCardsIllus,
  PrMarketingMegaphoneIllus,
  PrEmailCloudIllus,
  PrAiChipIllus,
  PrConsultingChessIllus,
  PrConnectedEcosystemIllus,
  PrFinalGlobeIdentityIllus,
} from '../../components/services/ProfessionalsIllustrations';
import '../../styles/professionals.css';

const SOLUTION_CONFIG = [
  { route: '/services/branding-creative-design', Illus: PrBrandingCardIllus, needsLogo: true, row1: true },
  { route: '/services/website-application-development', Illus: PrWebsiteLaptopIllus, needsLogo: false, row1: true },
  { route: '/services/branding-creative-design', Illus: PrPortfolioCardsIllus, needsLogo: false, row1: true },
  { route: '/services/digital-marketing-seo', Illus: PrMarketingMegaphoneIllus, needsLogo: false, row1: false },
  { route: '/services/cloud-email-security', Illus: PrEmailCloudIllus, needsLogo: false, row1: false },
  { route: '/services/ai-business-solutions', Illus: PrAiChipIllus, needsLogo: false, row1: false },
  { route: '/training-consulting', Illus: PrConsultingChessIllus, needsLogo: false, row1: false },
];

export default function ProfessionalsConsultants() {
  const industry = INDUSTRIES_DATA.find((item) => item.id === 'professionals-consultants');
  if (!industry) return null;

  const descriptionParagraphs = industry.description.split('\n\n');
  const relatedIndustries = INDUSTRIES_DATA.filter((item) =>
    industry.relatedIds.includes(item.id),
  );

  return (
    <div className="flt-pr-page">
      <DigitalUniverseBackground variant="hero" nodeCount={44} className="flt-pr-universe-bg" />

      {/* Continuous Ambient Lighting Layers */}
      <div className="flt-pr-glow flt-pr-glow--top" aria-hidden="true" />
      <div className="flt-pr-glow flt-pr-glow--mid" aria-hidden="true" />
      <div className="flt-pr-glow flt-pr-glow--bottom" aria-hidden="true" />

      {/* =================================================================
          SECTION 1: PROFESSIONALS & CONSULTANTS HERO
          ================================================================= */}
      <section className="flt-pr-hero">
        <div className="flt-pr-container flt-pr-hero-grid">
          <ScrollReveal animation="fade-up" className="flt-pr-hero-copy">
            <Breadcrumb />

            <div className="flt-pr-eyebrow">
              <span className="flt-pr-eyebrow-bar" aria-hidden="true" />
              <span>PROFESSIONALS &amp; CONSULTANTS</span>
            </div>

            <h1 className="flt-pr-hero-title">
              Turn Your Expertise Into a{' '}
              <br />
              {' '}Strong <span className="flt-pr-gold-text">Professional Identity.</span>
            </h1>

            <div className="flt-pr-hero-desc">
              {descriptionParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal animation="scale-up" delay={0.12} className="flt-pr-hero-visual">
            <PrHeroIllustration logoSrc={logoImg} />
          </ScrollReveal>
        </div>

        {/* Golden Dotted Wave Divider */}
        <div className="flt-pr-wave-divider" aria-hidden="true">
          <svg viewBox="0 0 1440 86" preserveAspectRatio="none">
            <defs>
              <linearGradient id="prWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.16" />
                <stop offset="28%" stopColor="#FFC107" stopOpacity="0.72" />
                <stop offset="52%" stopColor="#FF8C00" stopOpacity="0.5" />
                <stop offset="78%" stopColor="#FFC107" stopOpacity="0.76" />
                <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.16" />
              </linearGradient>
              <pattern id="prWaveDots" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="1.2" fill="#FFC107" fillOpacity="0.38" />
                <circle cx="9" cy="8" r="0.9" fill="#FF8C00" fillOpacity="0.28" />
              </pattern>
            </defs>
            <path d="M0 48 C260 12, 500 76, 780 38 C1060 2, 1270 60, 1440 28 L1440 86 L0 86 Z" fill="url(#prWaveDots)" />
            <path d="M0 48 C260 12, 500 76, 780 38 C1060 2, 1270 60, 1440 28" fill="none" stroke="url(#prWaveStroke)" strokeWidth="2.2" />
            <path d="M0 64 C290 28, 540 80, 830 46 C1120 12, 1290 68, 1440 44" fill="none" stroke="#FF8C00" strokeOpacity="0.34" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: PROFESSIONAL SOLUTION CARDS (EXACT 3 + 4 GRID)
          ================================================================= */}
      <section className="flt-pr-solutions-section" aria-label="Professional Solutions">
        <div className="flt-pr-container">
          <div className="flt-pr-solutions-grid">
            {industry.solutions.map((solTitle, idx) => {
              const cfg = SOLUTION_CONFIG[idx] || SOLUTION_CONFIG[0];
              const Illustration = cfg.Illus;

              return (
                <ScrollReveal
                  key={solTitle}
                  animation="fade-up"
                  delay={idx * 0.045}
                  className={`flt-pr-grid-item ${cfg.row1 ? 'flt-pr-grid-item--r1' : 'flt-pr-grid-item--r2'}`}
                >
                  <TiltCard maxTilt={4.5} scale={1.015} className="flt-pr-tilt-wrap">
                    <Link
                      to={cfg.route}
                      className={`flt-pr-solution-card ${cfg.row1 ? 'flt-pr-solution-card--r1' : 'flt-pr-solution-card--r2'}`}
                    >
                      <div className="flt-pr-card-left">
                        <h2>{solTitle}</h2>
                        <span className="flt-pr-card-bar" aria-hidden="true" />
                      </div>

                      <div className="flt-pr-card-illus">
                        {cfg.needsLogo ? (
                          <Illustration logoSrc={logoImg} className="flt-pr-card-svg-wrap" />
                        ) : (
                          <Illustration className="flt-pr-card-svg" />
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
          SECTION 3: CONNECTED PROFESSIONAL IDENTITY ECOSYSTEM
          ================================================================= */}
      <section className="flt-pr-ecosystem-section" aria-label="Connected Professional Identity Ecosystem">
        <div className="flt-pr-container">
          <ScrollReveal animation="scale-up" delay={0.08}>
            <PrConnectedEcosystemIllus logoSrc={logoImg} />
          </ScrollReveal>
        </div>

        {/* Lower Golden Dotted Wave */}
        <div className="flt-pr-wave-divider flt-pr-wave-divider--subtle" aria-hidden="true">
          <svg viewBox="0 0 1440 72" preserveAspectRatio="none">
            <path d="M0 40 C280 8, 520 66, 810 32 C1100 2, 1290 52, 1440 24" fill="none" stroke="url(#prWaveStroke)" strokeWidth="2" />
            <path d="M0 54 C310 24, 560 70, 860 38 C1140 12, 1310 60, 1440 36" fill="none" stroke="#FF8C00" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: FINAL PROFESSIONAL CTA + PRESERVED INDUSTRIES NAV
          ================================================================= */}
      <section className="flt-pr-final-section">
        <div className="flt-pr-container">
          <div className="flt-pr-final-grid">
            <ScrollReveal animation="fade-up" className="flt-pr-final-copy">
              <Link to="/request-consultation" className="flt-pr-primary-cta">
                <span>{industry.cta}</span>
                <ArrowRight size={20} strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </ScrollReveal>

            <ScrollReveal animation="scale-up" delay={0.1} className="flt-pr-final-visual">
              <PrFinalGlobeIdentityIllus className="flt-pr-final-svg" />
            </ScrollReveal>
          </div>

          <div className="flt-pr-bottom-nav">
            <Link to="/industries" className="flt-pr-back-link">
              <ArrowLeft size={15} />
              <span>Back to All Industries</span>
            </Link>

            <div className="flt-pr-related-pills" aria-label="Related Industries">
              <span className="flt-pr-related-label">Explore Related Industries:</span>
              {relatedIndustries.map((rel) => (
                <Link key={rel.id} to={rel.route} className="flt-pr-related-pill">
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
