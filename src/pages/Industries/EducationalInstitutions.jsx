import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { INDUSTRIES_DATA } from '../../data/industriesData';
import logoImg from '../../assets/logo/download.webp';
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground';
import TiltCard from '../../components/effects/TiltCard';
import ScrollReveal from '../../components/effects/ScrollReveal';
import Breadcrumb from '../../components/common/Breadcrumb';
import {
  EdHeroIllustration,
  EdWebIllus,
  EdBrandingIllus,
  EdAiCapIllus,
  EdWorkshopsIllus,
  EdDigitalLearningIllus,
  EdAutomationIllus,
  EdProfDevIllus,
  EdConnectedEcosystemIllus,
  EdFinalCampusIllus,
} from '../../components/services/EducationalInstitutionsIllustrations';
import '../../styles/educationIndustry.css';

const SOLUTION_CONFIG = [
  { route: '/services/website-application-development', Illus: EdWebIllus, needsLogo: false, row1: true },
  { route: '/services/branding-creative-design', Illus: EdBrandingIllus, needsLogo: true, row1: true },
  { route: '/services/ai-business-solutions', Illus: EdAiCapIllus, needsLogo: false, row1: true },
  { route: '/training-consulting', Illus: EdWorkshopsIllus, needsLogo: false, row1: false },
  { route: '/training-consulting', Illus: EdDigitalLearningIllus, needsLogo: false, row1: false },
  { route: '/services/business-automation', Illus: EdAutomationIllus, needsLogo: false, row1: false },
  { route: '/training-consulting', Illus: EdProfDevIllus, needsLogo: false, row1: false },
];

export default function EducationalInstitutions() {
  const industry = INDUSTRIES_DATA.find((item) => item.id === 'educational-institutions');
  if (!industry) return null;

  const descriptionParagraphs = industry.description.split('\n\n');
  const relatedIndustries = INDUSTRIES_DATA.filter((item) =>
    industry.relatedIds.includes(item.id),
  );

  return (
    <div className="flt-ed-page">
      <DigitalUniverseBackground variant="hero" nodeCount={44} className="flt-ed-universe-bg" />

      {/* Continuous Ambient Lighting Layers */}
      <div className="flt-ed-glow flt-ed-glow--top" aria-hidden="true" />
      <div className="flt-ed-glow flt-ed-glow--mid" aria-hidden="true" />
      <div className="flt-ed-glow flt-ed-glow--bottom" aria-hidden="true" />

      {/* =================================================================
          SECTION 1: EDUCATIONAL INSTITUTIONS HERO
          ================================================================= */}
      <section className="flt-ed-hero">
        <div className="flt-ed-container flt-ed-hero-grid">
          <ScrollReveal animation="fade-up" className="flt-ed-hero-copy">
            <Breadcrumb />

            <div className="flt-ed-eyebrow">
              <span className="flt-ed-eyebrow-bar" aria-hidden="true" />
              <span>EDUCATIONAL INSTITUTIONS</span>
            </div>

            <h1 className="flt-ed-hero-title">
              Empower Learning
              <br />
              {' '}Through Technology
              <br />
              {' '}and <span className="flt-ed-gold-text">Knowledge.</span>
            </h1>

            <div className="flt-ed-hero-desc">
              {descriptionParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal animation="scale-up" delay={0.12} className="flt-ed-hero-visual">
            <EdHeroIllustration className="flt-ed-hero-svg" />
          </ScrollReveal>
        </div>

        {/* Golden Dotted Wave Divider */}
        <div className="flt-ed-wave-divider" aria-hidden="true">
          <svg viewBox="0 0 1440 86" preserveAspectRatio="none">
            <defs>
              <linearGradient id="edWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.16" />
                <stop offset="28%" stopColor="#FFC107" stopOpacity="0.72" />
                <stop offset="52%" stopColor="#FF8C00" stopOpacity="0.5" />
                <stop offset="78%" stopColor="#FFC107" stopOpacity="0.76" />
                <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.16" />
              </linearGradient>
              <pattern id="edWaveDots" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="1.2" fill="#FFC107" fillOpacity="0.38" />
                <circle cx="9" cy="8" r="0.9" fill="#FF8C00" fillOpacity="0.28" />
              </pattern>
            </defs>
            <path d="M0 48 C260 12, 500 76, 780 38 C1060 2, 1270 60, 1440 28 L1440 86 L0 86 Z" fill="url(#edWaveDots)" />
            <path d="M0 48 C260 12, 500 76, 780 38 C1060 2, 1270 60, 1440 28" fill="none" stroke="url(#edWaveStroke)" strokeWidth="2.2" />
            <path d="M0 64 C290 28, 540 80, 830 46 C1120 12, 1290 68, 1440 44" fill="none" stroke="#FF8C00" strokeOpacity="0.34" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: EDUCATIONAL SOLUTION CARDS (EXACT 3 + 4 GRID)
          ================================================================= */}
      <section className="flt-ed-solutions-section" aria-label="Educational Solutions">
        <div className="flt-ed-container">
          <div className="flt-ed-solutions-grid">
            {industry.solutions.map((solTitle, idx) => {
              const cfg = SOLUTION_CONFIG[idx] || SOLUTION_CONFIG[0];
              const Illustration = cfg.Illus;

              return (
                <ScrollReveal
                  key={solTitle}
                  animation="fade-up"
                  delay={idx * 0.045}
                  className={`flt-ed-grid-item ${cfg.row1 ? 'flt-ed-grid-item--r1' : 'flt-ed-grid-item--r2'}`}
                >
                  <TiltCard maxTilt={4.5} scale={1.015} className="flt-ed-tilt-wrap">
                    <Link
                      to={cfg.route}
                      className={`flt-ed-solution-card ${cfg.row1 ? 'flt-ed-solution-card--r1' : 'flt-ed-solution-card--r2'}`}
                    >
                      <div className="flt-ed-card-left">
                        <h2>{solTitle}</h2>
                        <span className="flt-ed-card-bar" aria-hidden="true" />
                        <span className="flt-ed-card-arrow" aria-hidden="true">
                          <ArrowRight size={15} strokeWidth={2.5} />
                        </span>
                      </div>

                      <div className="flt-ed-card-illus">
                        {cfg.needsLogo ? (
                          <Illustration logoSrc={logoImg} className="flt-ed-card-svg-wrap" />
                        ) : (
                          <Illustration className="flt-ed-card-svg" />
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
          SECTION 3: CONNECTED EDUCATIONAL ECOSYSTEM
          ================================================================= */}
      <section className="flt-ed-ecosystem-section" aria-label="Connected Educational Ecosystem">
        <div className="flt-ed-container">
          <ScrollReveal animation="scale-up" delay={0.08}>
            <EdConnectedEcosystemIllus logoSrc={logoImg} />
          </ScrollReveal>
        </div>

        {/* Lower Golden Dotted Wave */}
        <div className="flt-ed-wave-divider flt-ed-wave-divider--subtle" aria-hidden="true">
          <svg viewBox="0 0 1440 72" preserveAspectRatio="none">
            <path d="M0 40 C280 8, 520 66, 810 32 C1100 2, 1290 52, 1440 24" fill="none" stroke="url(#edWaveStroke)" strokeWidth="2" />
            <path d="M0 54 C310 24, 560 70, 860 38 C1140 12, 1310 60, 1440 36" fill="none" stroke="#FF8C00" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: FINAL EDUCATIONAL CTA + PRESERVED INDUSTRIES NAV
          ================================================================= */}
      <section className="flt-ed-final-section">
        <div className="flt-ed-container">
          <div className="flt-ed-final-grid">
            <ScrollReveal animation="fade-up" className="flt-ed-final-copy">
              <Link to="/request-consultation" className="flt-ed-primary-cta">
                <span>{industry.cta}</span>
                <ArrowRight size={20} strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </ScrollReveal>

            <ScrollReveal animation="scale-up" delay={0.1} className="flt-ed-final-visual">
              <EdFinalCampusIllus className="flt-ed-final-svg" />
            </ScrollReveal>
          </div>

          <div className="flt-ed-bottom-nav">
            <Link to="/industries" className="flt-ed-back-link">
              <ArrowLeft size={15} />
              <span>Back to All Industries</span>
            </Link>

            <div className="flt-ed-related-pills" aria-label="Related Industries">
              <span className="flt-ed-related-label">Explore Related Industries:</span>
              {relatedIndustries.map((rel) => (
                <Link key={rel.id} to={rel.route} className="flt-ed-related-pill">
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
