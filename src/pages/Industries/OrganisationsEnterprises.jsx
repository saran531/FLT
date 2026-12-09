import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { INDUSTRIES_DATA } from '../../data/industriesData';
import logoImg from '../../assets/logo/download.png';
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground';
import TiltCard from '../../components/effects/TiltCard';
import ScrollReveal from '../../components/effects/ScrollReveal';
import {
  OeHeroIllustration,
  OeCorpPlatformsIllus,
  OeAiChipIllus,
  OeWorkflowAutoIllus,
  OeProcessConsultIllus,
  OeCloudCollabIllus,
  OeBrandingCommIllus,
  OeTrainingIllus,
  OeSopDocIllus,
  OeConnectedEcosystemIllus,
  OeFinalHqIllus,
} from '../../components/services/OrganisationsIllustrations';
import '../../styles/organisations.css';

const SOLUTION_CONFIG = [
  { route: '/services/website-application-development', Illus: OeCorpPlatformsIllus, row1: true },
  { route: '/services/ai-business-solutions', Illus: OeAiChipIllus, row1: true },
  { route: '/services/business-automation', Illus: OeWorkflowAutoIllus, row1: true },
  { route: '/training-consulting', Illus: OeProcessConsultIllus, row1: false },
  { route: '/services/cloud-email-security', Illus: OeCloudCollabIllus, row1: false },
  { route: '/services/branding-creative-design', Illus: OeBrandingCommIllus, row1: false },
  { route: '/training-consulting', Illus: OeTrainingIllus, row1: false },
  { route: '/services/business-automation', Illus: OeSopDocIllus, row1: false },
];

export default function OrganisationsEnterprises() {
  const industry = INDUSTRIES_DATA.find((item) => item.id === 'organisations-enterprises');
  if (!industry) return null;

  const descriptionParagraphs = industry.description.split('\n\n');
  const relatedIndustries = INDUSTRIES_DATA.filter((item) =>
    industry.relatedIds.includes(item.id),
  );

  return (
    <div className="flt-oe-page">
      <DigitalUniverseBackground variant="hero" nodeCount={44} className="flt-oe-universe-bg" />

      {/* Continuous Ambient Lighting Layers */}
      <div className="flt-oe-glow flt-oe-glow--top" aria-hidden="true" />
      <div className="flt-oe-glow flt-oe-glow--mid" aria-hidden="true" />
      <div className="flt-oe-glow flt-oe-glow--bottom" aria-hidden="true" />

      {/* =================================================================
          SECTION 1: ORGANISATIONS & ENTERPRISES HERO
          ================================================================= */}
      <section className="flt-oe-hero">
        <div className="flt-oe-container flt-oe-hero-grid">
          <ScrollReveal animation="fade-up" className="flt-oe-hero-copy">
            <div className="flt-oe-eyebrow">
              <span className="flt-oe-eyebrow-bar" aria-hidden="true" />
              <span>ORGANISATIONS &amp; ENTERPRISES</span>
            </div>

            <h1 className="flt-oe-hero-title">
              Enabling Organisations
              <br />
              to Embrace <span className="flt-oe-gold-text">the Future.</span>
            </h1>

            <div className="flt-oe-hero-desc">
              {descriptionParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal animation="scale-up" delay={0.12} className="flt-oe-hero-visual">
            <OeHeroIllustration logoSrc={logoImg} />
          </ScrollReveal>
        </div>

        {/* Golden Dotted Wave Divider */}
        <div className="flt-oe-wave-divider" aria-hidden="true">
          <svg viewBox="0 0 1440 86" preserveAspectRatio="none">
            <defs>
              <linearGradient id="oeWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.16" />
                <stop offset="28%" stopColor="#FFC107" stopOpacity="0.72" />
                <stop offset="52%" stopColor="#FF8C00" stopOpacity="0.5" />
                <stop offset="78%" stopColor="#FFC107" stopOpacity="0.76" />
                <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.16" />
              </linearGradient>
              <pattern id="oeWaveDots" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="1.2" fill="#FFC107" fillOpacity="0.38" />
                <circle cx="9" cy="8" r="0.9" fill="#FF8C00" fillOpacity="0.28" />
              </pattern>
            </defs>
            <path d="M0 48 C260 12, 500 76, 780 38 C1060 2, 1270 60, 1440 28 L1440 86 L0 86 Z" fill="url(#oeWaveDots)" />
            <path d="M0 48 C260 12, 500 76, 780 38 C1060 2, 1270 60, 1440 28" fill="none" stroke="url(#oeWaveStroke)" strokeWidth="2.2" />
            <path d="M0 64 C290 28, 540 80, 830 46 C1120 12, 1290 68, 1440 44" fill="none" stroke="#FF8C00" strokeOpacity="0.34" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: ORGANISATIONAL SOLUTION CARDS (3 + 5 EXACT GRID)
          ================================================================= */}
      <section className="flt-oe-solutions-section" aria-label="Organisational Solutions">
        <div className="flt-oe-container">
          <div className="flt-oe-solutions-grid">
            {industry.solutions.map((solTitle, idx) => {
              const cfg = SOLUTION_CONFIG[idx] || SOLUTION_CONFIG[0];
              const Illustration = cfg.Illus;

              return (
                <ScrollReveal
                  key={solTitle}
                  animation="fade-up"
                  delay={idx * 0.045}
                  className={`flt-oe-grid-item ${cfg.row1 ? 'flt-oe-grid-item--r1' : 'flt-oe-grid-item--r2'}`}
                >
                  <TiltCard maxTilt={4.5} scale={1.015} className="flt-oe-tilt-wrap">
                    <Link
                      to={cfg.route}
                      className={`flt-oe-solution-card ${cfg.row1 ? 'flt-oe-solution-card--r1' : 'flt-oe-solution-card--r2'}`}
                    >
                      <div className="flt-oe-card-left">
                        <h2>{solTitle}</h2>
                        <span className="flt-oe-card-bar" aria-hidden="true" />
                        <span className="flt-oe-card-arrow" aria-hidden="true">
                          <ArrowRight size={14} strokeWidth={2.5} />
                        </span>
                      </div>

                      <div className="flt-oe-card-illus">
                        <Illustration className="flt-oe-card-svg" />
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
          SECTION 3: CONNECTED ORGANISATIONAL ECOSYSTEM
          ================================================================= */}
      <section className="flt-oe-ecosystem-section" aria-label="Connected Organisational Ecosystem">
        <div className="flt-oe-container">
          <ScrollReveal animation="scale-up" delay={0.08}>
            <OeConnectedEcosystemIllus logoSrc={logoImg} />
          </ScrollReveal>
        </div>

        {/* Lower Golden Dotted Wave */}
        <div className="flt-oe-wave-divider flt-oe-wave-divider--subtle" aria-hidden="true">
          <svg viewBox="0 0 1440 72" preserveAspectRatio="none">
            <path d="M0 40 C280 8, 520 66, 810 32 C1100 2, 1290 52, 1440 24" fill="none" stroke="url(#oeWaveStroke)" strokeWidth="2" />
            <path d="M0 54 C310 24, 560 70, 860 38 C1140 12, 1310 60, 1440 36" fill="none" stroke="#FF8C00" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: FINAL BUSINESS CTA + PRESERVED INDUSTRIES NAV
          ================================================================= */}
      <section className="flt-oe-final-section">
        <div className="flt-oe-container">
          <div className="flt-oe-final-grid">
            <ScrollReveal animation="fade-up" className="flt-oe-final-copy">
              <Link to="/request-consultation" className="flt-oe-primary-cta">
                <span>{industry.cta}</span>
                <ArrowRight size={20} strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </ScrollReveal>

            <ScrollReveal animation="scale-up" delay={0.1} className="flt-oe-final-visual">
              <OeFinalHqIllus logoSrc={logoImg} />
            </ScrollReveal>
          </div>

          <div className="flt-oe-bottom-nav">
            <Link to="/industries" className="flt-oe-back-link">
              <ArrowLeft size={15} />
              <span>Back to All Industries</span>
            </Link>

            <div className="flt-oe-related-pills" aria-label="Related Industries">
              <span className="flt-oe-related-label">Explore Related Industries:</span>
              {relatedIndustries.map((rel) => (
                <Link key={rel.id} to={rel.route} className="flt-oe-related-pill">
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
