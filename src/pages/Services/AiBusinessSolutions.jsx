import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../../data/servicesData';
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground';
import TiltCard from '../../components/effects/TiltCard';
import ScrollReveal from '../../components/effects/ScrollReveal';
import Breadcrumb from '../../components/common/Breadcrumb';
import {
  AiBizHeroIllustration,
  AiAdoptionIllus,
  AiWorkflowsIllus,
  AiAssistantsIllus,
  AiIntegrationIllus,
  AiContentLaptopIllus,
  AiProcessEnhanceIllus,
  AiTrainingIllus,
  AiToolsGuidanceIllus,
  AiOutcomesCentralChipIllus,
  AiOutcomeIcon,
  AiFinalCinematicIllus,
} from '../../components/services/AiBizIllustrations';
import '../../styles/aiBusiness.css';

const SOLUTION_ILLUSTRATIONS = [
  AiAdoptionIllus,
  AiWorkflowsIllus,
  AiAssistantsIllus,
  AiIntegrationIllus,
  AiContentLaptopIllus,
  AiProcessEnhanceIllus,
  AiTrainingIllus,
  AiToolsGuidanceIllus,
];

const LEFT_OUTCOMES = [
  { key: 'productivity', label: 'Improved productivity' },
  { key: 'information', label: 'Better information access' },
];

const RIGHT_OUTCOMES = [
  { key: 'repetitive', label: 'Reduced repetitive work' },
  { key: 'smarter', label: 'Smarter business processes' },
];

export default function AiBusinessSolutions() {
  const service = SERVICES_DATA.find((s) => s.id === 'ai-business-solutions');
  if (!service) return null;

  const descriptionParagraphs = service.description.split('\n\n');
  const relatedServices = SERVICES_DATA.filter((s) => service.relatedIds.includes(s.id));

  return (
    <div className="flt-ai-page">
      <DigitalUniverseBackground variant="hero" nodeCount={44} className="flt-ai-universe-bg" />

      {/* Continuous Ambient Lighting Layers */}
      <div className="flt-ai-glow flt-ai-glow--top" aria-hidden="true" />
      <div className="flt-ai-glow flt-ai-glow--mid" aria-hidden="true" />
      <div className="flt-ai-glow flt-ai-glow--bottom" aria-hidden="true" />

      {/* =================================================================
          SECTION 1: HERO
          ================================================================= */}
      <section className="flt-ai-hero">
        <div className="flt-ai-container flt-ai-hero-grid">
          <ScrollReveal animation="fade-up" className="flt-ai-hero-copy">
            <Breadcrumb />

            <div className="flt-ai-eyebrow">
              <span className="flt-ai-eyebrow-bar" aria-hidden="true" />
              <span>AI BUSINESS SOLUTIONS</span>
            </div>

            <h1 className="flt-ai-hero-title">
              Make Artificial
              <br />
              Intelligence
              <br />
              Work for <span className="flt-ai-gold-text">Your</span>
              <br />
              <span className="flt-ai-gold-text">Business.</span>
            </h1>

            <div className="flt-ai-hero-desc">
              {descriptionParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal animation="scale-up" delay={0.12} className="flt-ai-hero-visual">
            <AiBizHeroIllustration className="flt-ai-hero-svg" />
          </ScrollReveal>
        </div>

        {/* Dotted Golden Wave Divider */}
        <div className="flt-ai-wave-divider" aria-hidden="true">
          <svg viewBox="0 0 1440 94" preserveAspectRatio="none">
            <defs>
              <linearGradient id="aiWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.16" />
                <stop offset="28%" stopColor="#FFC107" stopOpacity="0.72" />
                <stop offset="52%" stopColor="#FF8C00" stopOpacity="0.5" />
                <stop offset="78%" stopColor="#FFC107" stopOpacity="0.76" />
                <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.16" />
              </linearGradient>
              <pattern id="aiWaveDots" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="1.2" fill="#FFC107" fillOpacity="0.4" />
                <circle cx="9" cy="8" r="0.9" fill="#FF8C00" fillOpacity="0.28" />
              </pattern>
            </defs>
            <path d="M0 54 C250 14, 490 84, 770 42 C1050 2, 1260 66, 1440 32 L1440 94 L0 94 Z" fill="url(#aiWaveDots)" />
            <path d="M0 54 C250 14, 490 84, 770 42 C1050 2, 1260 66, 1440 32" fill="none" stroke="url(#aiWaveStroke)" strokeWidth="2.2" />
            <path d="M0 70 C290 32, 540 88, 830 50 C1120 14, 1290 76, 1440 48" fill="none" stroke="#FF8C00" strokeOpacity="0.34" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: OUR AI BUSINESS SOLUTIONS (8 CARDS IN 4 ROWS)
          ================================================================= */}
      <section className="flt-ai-solutions-section">
        <div className="flt-ai-container">
          <ScrollReveal animation="fade-up" className="flt-ai-section-heading">
            <span className="flt-ai-heading-line" aria-hidden="true" />
            <h2>
              Our AI Business <span className="flt-ai-gold-text">Solutions</span>
            </h2>
            <span className="flt-ai-heading-line" aria-hidden="true" />
          </ScrollReveal>

          <div className="flt-ai-solutions-grid">
            {service.offerings.map((offering, index) => {
              const Illustration = SOLUTION_ILLUSTRATIONS[index] || AiAdoptionIllus;
              const isRow3Left = index === 4;
              const isRow3Right = index === 5;
              const spanClass = isRow3Left
                ? 'flt-ai-grid-item flt-ai-grid-item--narrow'
                : isRow3Right
                  ? 'flt-ai-grid-item flt-ai-grid-item--wider'
                  : 'flt-ai-grid-item';

              return (
                <ScrollReveal key={offering} animation="fade-up" delay={index * 0.045} className={spanClass}>
                  <TiltCard maxTilt={4.5} scale={1.014} className="flt-ai-tilt-wrap">
                    <Link
                      to="/request-consultation"
                      state={{ subject: `${service.title} — ${offering}` }}
                      className={`flt-ai-solution-card ${isRow3Right ? 'flt-ai-solution-card--wider' : ''}`}
                    >
                      <div className="flt-ai-card-text">
                        <h3>{offering}</h3>
                      </div>

                      <div className="flt-ai-card-illus">
                        <Illustration className="flt-ai-card-svg" />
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
          SECTION 3: BUSINESS OUTCOMES HUB
          ================================================================= */}
      <section className="flt-ai-outcomes-section">
        <div className="flt-ai-container">
          <ScrollReveal animation="fade-up" className="flt-ai-section-heading flt-ai-section-heading--outcomes">
            <span className="flt-ai-heading-line" aria-hidden="true" />
            <h2>
              Business <span className="flt-ai-gold-text">Outcomes</span>
            </h2>
            <span className="flt-ai-heading-line" aria-hidden="true" />
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={0.08}>
            <p className="flt-ai-outcomes-subtitle">{service.businessOutcomes}</p>
          </ScrollReveal>

          <div className="flt-ai-outcomes-hub">
            {/* Desktop Circuit-Style Golden Energy Connectors */}
            <svg className="flt-ai-hub-connectors" viewBox="0 0 1120 310" preserveAspectRatio="none" aria-hidden="true">
              {/* Upper-Left Circuit Line */}
              <path d="M 332 76 H 408 L 444 134 H 474" fill="none" stroke="#FFC107" strokeOpacity="0.82" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="332" cy="76" r="4.5" fill="#FFC107" />

              {/* Lower-Left Circuit Line */}
              <path d="M 332 230 H 408 L 444 176 H 474" fill="none" stroke="#FF8C00" strokeOpacity="0.82" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="332" cy="230" r="4.5" fill="#FFC107" />

              {/* Upper-Right Circuit Line */}
              <path d="M 788 76 H 712 L 676 134 H 646" fill="none" stroke="#FFC107" strokeOpacity="0.82" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="788" cy="76" r="4.5" fill="#FFC107" />

              {/* Lower-Right Circuit Line */}
              <path d="M 788 230 H 712 L 676 176 H 646" fill="none" stroke="#FF8C00" strokeOpacity="0.82" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="788" cy="230" r="4.5" fill="#FFC107" />
            </svg>

            <div className="flt-ai-outcomes-col">
              {LEFT_OUTCOMES.map((item, idx) => {
                return (
                  <ScrollReveal key={item.label} animation="fade-up" delay={0.1 + idx * 0.08}>
                    <div className="flt-ai-outcome-pill">
                      <span className="flt-ai-outcome-icon" aria-hidden="true">
                        <AiOutcomeIcon outcome={item.key} />
                      </span>
                      <span className="flt-ai-outcome-label">{item.label}</span>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            <ScrollReveal animation="scale-up" delay={0.12} className="flt-ai-outcomes-center">
              <AiOutcomesCentralChipIllus className="flt-ai-outcomes-chip-svg" />
            </ScrollReveal>

            <div className="flt-ai-outcomes-col">
              {RIGHT_OUTCOMES.map((item, idx) => {
                return (
                  <ScrollReveal key={item.label} animation="fade-up" delay={0.14 + idx * 0.08}>
                    <div className="flt-ai-outcome-pill">
                      <span className="flt-ai-outcome-icon" aria-hidden="true">
                        <AiOutcomeIcon outcome={item.key} />
                      </span>
                      <span className="flt-ai-outcome-label">{item.label}</span>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: FINAL AI ECOSYSTEM VISUAL + CTA
          ================================================================= */}
      <section className="flt-ai-final-section">
        <div className="flt-ai-container flt-ai-final-inner">
          <ScrollReveal animation="scale-up" className="flt-ai-final-scene-wrap">
            <AiFinalCinematicIllus className="flt-ai-final-svg" />

            <div className="flt-ai-cta-overlay">
              <Link to="/request-consultation" className="flt-ai-primary-cta">
                <span>{service.cta}</span>
                <ArrowRight size={20} strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="flt-ai-bottom-nav">
            <Link to="/services" className="flt-ai-back-link">
              <ArrowLeft size={15} />
              <span>Back to All Services</span>
            </Link>

            <div className="flt-ai-related-pills" aria-label="Related Services">
              <span className="flt-ai-related-label">Explore Related Services:</span>
              {relatedServices.map((rel) => (
                <Link key={rel.id} to={rel.route} className="flt-ai-related-pill">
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
