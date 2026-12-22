import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../../data/servicesData';
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground';
import TiltCard from '../../components/effects/TiltCard';
import ScrollReveal from '../../components/effects/ScrollReveal';
import Breadcrumb from '../../components/common/Breadcrumb';
import {
  BaHeroIllustration,
  BaProcessAnalysisIllus,
  BaWorkflowAutoIllus,
  BaDigitisationIllus,
  BaSopNotebookIllus,
  BaSystemIntegrationIllus,
  BaProductivityLaptopIllus,
  BaReportingBellIllus,
  BaProcessImproveIllus,
  BaProcessFlowDiagram,
  BaFinalCinematicIllus,
  BA_OUTCOME_ICONS,
} from '../../components/services/BusinessAutomationIllustrations';
import { getImageDimensions } from '../../utils/imageDimensions'
import '../../styles/businessAutomation.css';

const SERVICE_ILLUSTRATIONS = [
  BaProcessAnalysisIllus,
  BaWorkflowAutoIllus,
  BaDigitisationIllus,
  BaSopNotebookIllus,
  BaSystemIntegrationIllus,
  BaProductivityLaptopIllus,
  BaReportingBellIllus,
  BaProcessImproveIllus,
];

const OUTCOME_ITEMS = [
  { label: 'Better process consistency.', icon: BA_OUTCOME_ICONS.consistency },
  { label: 'Reduced manual effort.', icon: BA_OUTCOME_ICONS.effort },
  { label: 'Improved operational visibility.', icon: BA_OUTCOME_ICONS.visibility },
  { label: 'Increased productivity.', icon: BA_OUTCOME_ICONS.productivity },
];

export default function BusinessAutomation() {
  const service = SERVICES_DATA.find((s) => s.id === 'business-automation');
  if (!service) return null;

  const descriptionParagraphs = service.description.split('\n\n');
  const relatedServices = SERVICES_DATA.filter((s) => service.relatedIds.includes(s.id));

  return (
    <div className="flt-ba-page">
      <DigitalUniverseBackground variant="hero" nodeCount={44} className="flt-ba-universe-bg" />

      {/* Continuous Ambient Lighting Layers */}
      <div className="flt-ba-glow flt-ba-glow--top" aria-hidden="true" />
      <div className="flt-ba-glow flt-ba-glow--mid" aria-hidden="true" />
      <div className="flt-ba-glow flt-ba-glow--bottom" aria-hidden="true" />

      {/* =================================================================
          SECTION 1: HERO
          ================================================================= */}
      <section className="flt-ba-hero">
        <div className="flt-ba-container flt-ba-hero-grid">
          <ScrollReveal animation="fade-up" className="flt-ba-hero-copy">
            <Breadcrumb />

            <div className="flt-ba-eyebrow">
              <span className="flt-ba-eyebrow-bar" aria-hidden="true" />
              <span>BUSINESS AUTOMATION</span>
            </div>

            <h1 className="flt-ba-hero-title">
              Simplify Processes.
              <br />
              Improve Productivity.
              <br />
              <span className="flt-ba-gold-text">Focus on Growth.</span>
            </h1>

            <div className="flt-ba-hero-desc">
              {descriptionParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal animation="scale-up" delay={0.12} className="flt-ba-hero-visual">
            <BaHeroIllustration className="flt-ba-hero-svg" />
          </ScrollReveal>
        </div>

        {/* Dotted Golden Wave Divider */}
        <div className="flt-ba-wave-divider" aria-hidden="true">
          <svg viewBox="0 0 1440 88" preserveAspectRatio="none">
            <defs>
              <linearGradient id="baWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.16" />
                <stop offset="28%" stopColor="#FFC107" stopOpacity="0.72" />
                <stop offset="52%" stopColor="#FF8C00" stopOpacity="0.5" />
                <stop offset="78%" stopColor="#FFC107" stopOpacity="0.76" />
                <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.16" />
              </linearGradient>
              <pattern id="baWaveDots" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="1.2" fill="#FFC107" fillOpacity="0.38" />
                <circle cx="9" cy="8" r="0.9" fill="#FF8C00" fillOpacity="0.28" />
              </pattern>
            </defs>
            <path d="M0 50 C260 12, 500 78, 780 38 C1060 2, 1270 62, 1440 28 L1440 88 L0 88 Z" fill="url(#baWaveDots)" />
            <path d="M0 50 C260 12, 500 78, 780 38 C1060 2, 1270 62, 1440 28" fill="none" stroke="url(#baWaveStroke)" strokeWidth="2.2" />
            <path d="M0 66 C290 28, 540 82, 830 46 C1120 12, 1290 70, 1440 44" fill="none" stroke="#FF8C00" strokeOpacity="0.34" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: OUR BUSINESS AUTOMATION SERVICES (2x4 GRID)
          ================================================================= */}
      <section className="flt-ba-services-section">
        <div className="flt-ba-container">
          <ScrollReveal animation="fade-up" className="flt-ba-section-heading">
            <span className="flt-ba-heading-line" aria-hidden="true" />
            <h2>
              Our Business Automation <span className="flt-ba-gold-text">Services</span>
            </h2>
            <span className="flt-ba-heading-line" aria-hidden="true" />
          </ScrollReveal>

          <div className="flt-ba-services-grid">
            {service.offerings.map((offering, index) => {
              const Illustration = SERVICE_ILLUSTRATIONS[index] || BaProcessAnalysisIllus;

              return (
                <ScrollReveal key={offering} animation="fade-up" delay={index * 0.04} className="flt-ba-grid-item">
                  <TiltCard maxTilt={4.5} scale={1.015} className="flt-ba-tilt-wrap">
                    <Link
                      to="/request-consultation"
                      state={{ subject: `${service.title} — ${offering}` }}
                      className="flt-ba-service-card"
                    >
                      <div className="flt-ba-card-text">
                        <h3>{offering}</h3>
                        <span className="flt-ba-card-bar" aria-hidden="true" />
                      </div>

                      <div className="flt-ba-card-illus">
                        <Illustration className="flt-ba-card-svg" />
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
          SECTION 3: BUSINESS AUTOMATION PROCESS FLOW
          ================================================================= */}
      <section className="flt-ba-flow-section" aria-label="Business Automation Process Flow">
        <div className="flt-ba-container">
          <ScrollReveal animation="scale-up" delay={0.08} className="flt-ba-flow-wrap">
            <BaProcessFlowDiagram className="flt-ba-flow-svg" />
            <div className="flt-ba-flow-labels">
              <span>Process Documentation</span>
              <span>Automation Engine</span>
              <span>Automated Workflow</span>
            </div>
          </ScrollReveal>
        </div>

        {/* Lower Dotted Wave Divider */}
        <div className="flt-ba-wave-divider flt-ba-wave-divider--subtle" aria-hidden="true">
          <svg viewBox="0 0 1440 72" preserveAspectRatio="none">
            <path d="M0 40 C280 8, 520 66, 810 32 C1100 2, 1290 52, 1440 24" fill="none" stroke="url(#baWaveStroke)" strokeWidth="2" />
            <path d="M0 54 C310 24, 560 70, 860 38 C1140 12, 1310 60, 1440 36" fill="none" stroke="#FF8C00" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: BUSINESS OUTCOMES (4 CARDS CONNECTED IN 1 ROW)
          ================================================================= */}
      <section className="flt-ba-outcomes-section">
        <div className="flt-ba-container">
          <ScrollReveal animation="fade-up" className="flt-ba-section-heading flt-ba-section-heading--outcomes">
            <span className="flt-ba-heading-line" aria-hidden="true" />
            <h2>
              Business <span className="flt-ba-gold-text">Outcomes</span>
            </h2>
            <span className="flt-ba-heading-line" aria-hidden="true" />
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={0.08}>
            <p className="flt-ba-outcomes-subtitle">{service.businessOutcomes}</p>
          </ScrollReveal>

          <div className="flt-ba-outcomes-row">
            {OUTCOME_ITEMS.map((item, idx) => {
              return (
                <ScrollReveal key={item.label} animation="fade-up" delay={0.08 + idx * 0.06} className="flt-ba-outcome-item">
                  <div className="flt-ba-outcome-card">
                    <span className="flt-ba-outcome-icon" aria-hidden="true">
                      <img src={item.icon.src} alt="" className="flt-ba-outcome-img" loading="lazy" decoding="async" {...getImageDimensions(item.icon.src)} />
                    </span>
                    <span className="flt-ba-outcome-label">{item.label}</span>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 5: FINAL AUTOMATION SCENE + CTA + RELATED NAV
          ================================================================= */}
      <section className="flt-ba-final-section">
        <div className="flt-ba-container flt-ba-final-inner">
          <ScrollReveal animation="scale-up" className="flt-ba-final-scene-wrap">
            <BaFinalCinematicIllus className="flt-ba-final-svg" />

            <div className="flt-ba-cta-overlay">
              <Link to="/request-consultation" className="flt-ba-primary-cta">
                <span>{service.cta}</span>
                <ArrowRight size={20} strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="flt-ba-bottom-nav">
            <Link to="/services" className="flt-ba-back-link">
              <ArrowLeft size={15} />
              <span>Back to All Services</span>
            </Link>

            <div className="flt-ba-related-pills" aria-label="Related Services">
              <span className="flt-ba-related-label">Explore Related Services:</span>
              {relatedServices.map((rel) => (
                <Link key={rel.id} to={rel.route} className="flt-ba-related-pill">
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
