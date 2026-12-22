import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../../data/servicesData';
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground';
import TiltCard from '../../components/effects/TiltCard';
import ScrollReveal from '../../components/effects/ScrollReveal';
import Breadcrumb from '../../components/common/Breadcrumb';
import {
  BrandingHeroIllustration,
  BrLogoSheetIllus,
  BrGuidelinesBookIllus,
  BrCorporateKitIllus,
  BrPersonalCardIllus,
  BrSocialScreensIllus,
  BrPromoMegaphoneIllus,
  BrPresentationsLaptopIllus,
  BrBrochureOpenIllus,
  BrStandeesIllus,
  BrOutcomesCenterArt,
  BR_OUTCOME_ICONS,
} from '../../components/services/BrandingIllustrations';
import { getImageDimensions } from '../../utils/imageDimensions'
import '../../styles/brandingDesign.css';

const OFFERING_ILLUSTRATIONS = [
  { Component: BrLogoSheetIllus },
  { Component: BrGuidelinesBookIllus },
  { Component: BrCorporateKitIllus },
  { Component: BrPersonalCardIllus },
  { Component: BrSocialScreensIllus },
  { Component: BrPromoMegaphoneIllus },
  { Component: BrPresentationsLaptopIllus },
  { Component: BrBrochureOpenIllus },
  { Component: BrStandeesIllus },
];

const LEFT_OUTCOMES = [
  { label: 'Consistent brand identity', icon: BR_OUTCOME_ICONS.consistent },
  { label: 'Professional presentation', icon: BR_OUTCOME_ICONS.presentation },
];

const RIGHT_OUTCOMES = [
  { label: 'Stronger recognition', icon: BR_OUTCOME_ICONS.recognition },
  { label: 'Meaningful audience connection', icon: BR_OUTCOME_ICONS.audience },
];

export default function BrandingCreativeDesign() {
  const service = SERVICES_DATA.find((s) => s.id === 'branding-creative-design');
  if (!service) return null;

  const descriptionParagraphs = service.description.split('\n\n');
  const relatedServices = SERVICES_DATA.filter((s) => service.relatedIds.includes(s.id));

  return (
    <div className="flt-br-page">
      <DigitalUniverseBackground variant="hero" nodeCount={44} className="flt-br-universe-bg" />

      {/* Continuous Ambient Lighting Layers */}
      <div className="flt-br-glow flt-br-glow--top" aria-hidden="true" />
      <div className="flt-br-glow flt-br-glow--mid" aria-hidden="true" />
      <div className="flt-br-glow flt-br-glow--bottom" aria-hidden="true" />

      {/* =================================================================
          SECTION 1: HERO
          ================================================================= */}
      <section className="flt-br-hero">
        <div className="flt-br-container flt-br-hero-grid">
          <ScrollReveal animation="fade-up" className="flt-br-hero-copy">
            <Breadcrumb />

            <div className="flt-br-eyebrow">
              <span className="flt-br-eyebrow-bar" aria-hidden="true" />
              <span>BRANDING &amp; CREATIVE DESIGN</span>
            </div>

            <h1 className="flt-br-hero-title">
              Build a Brand
              <br />
              People <span className="flt-br-gold-text">Remember.</span>
            </h1>

            <div className="flt-br-hero-desc">
              {descriptionParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal animation="scale-up" delay={0.12} className="flt-br-hero-visual">
            <BrandingHeroIllustration className="flt-br-hero-svg" />
          </ScrollReveal>
        </div>

        {/* Golden Dotted Wave Divider */}
        <div className="flt-br-wave-divider" aria-hidden="true">
          <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
            <defs>
              <linearGradient id="brWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.16" />
                <stop offset="28%" stopColor="#FFC107" stopOpacity="0.72" />
                <stop offset="52%" stopColor="#FF8C00" stopOpacity="0.5" />
                <stop offset="78%" stopColor="#FFC107" stopOpacity="0.76" />
                <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.16" />
              </linearGradient>
              <pattern id="brWaveDots" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="1.2" fill="#FFC107" fillOpacity="0.38" />
                <circle cx="9" cy="8" r="0.9" fill="#FF8C00" fillOpacity="0.28" />
              </pattern>
            </defs>
            <path d="M0 52 C260 12, 500 80, 780 40 C1060 2, 1270 64, 1440 30 L1440 90 L0 90 Z" fill="url(#brWaveDots)" />
            <path d="M0 52 C260 12, 500 80, 780 40 C1060 2, 1270 64, 1440 30" fill="none" stroke="url(#brWaveStroke)" strokeWidth="2.2" />
            <path d="M0 68 C290 30, 540 84, 830 48 C1120 12, 1290 72, 1440 46" fill="none" stroke="#FF8C00" strokeOpacity="0.34" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: OUR BRANDING & CREATIVE DESIGN SERVICES (3x3 GRID)
          ================================================================= */}
      <section className="flt-br-services-section">
        <div className="flt-br-container">
          <ScrollReveal animation="fade-up" className="flt-br-section-heading">
            <span className="flt-br-heading-line" aria-hidden="true" />
            <h2>
              Our Branding &amp; Creative Design <span className="flt-br-gold-text">Services</span>
            </h2>
            <span className="flt-br-heading-line" aria-hidden="true" />
          </ScrollReveal>

          <div className="flt-br-services-grid">
            {service.offerings.map((offering, index) => {
              const { Component: Illustration } = OFFERING_ILLUSTRATIONS[index] || OFFERING_ILLUSTRATIONS[0];

              return (
                <ScrollReveal key={offering} animation="fade-up" delay={index * 0.04} className="flt-br-grid-item">
                  <TiltCard maxTilt={4.5} scale={1.015} className="flt-br-tilt-wrap">
                    <Link
                      to="/request-consultation"
                      state={{ subject: `${service.title} — ${offering}` }}
                      className="flt-br-service-card"
                    >
                      <div className="flt-br-card-text">
                        <h3>{offering}</h3>
                      </div>

                      <div className="flt-br-card-illus">
                        <Illustration />
                      </div>

                      <span className="flt-br-card-arrow" aria-hidden="true">
                        <ArrowRight size={15} strokeWidth={2.5} />
                      </span>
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
      <section className="flt-br-outcomes-section">
        <div className="flt-br-container">
          <ScrollReveal animation="fade-up" className="flt-br-section-heading flt-br-section-heading--outcomes">
            <span className="flt-br-heading-line" aria-hidden="true" />
            <h2>
              Business <span className="flt-br-gold-text">Outcomes</span>
            </h2>
            <span className="flt-br-heading-line" aria-hidden="true" />
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={0.08}>
            <p className="flt-br-outcomes-subtitle">{service.businessOutcomes}</p>
          </ScrollReveal>

          <div className="flt-br-outcomes-hub">
            {/* Desktop Glowing Golden Energy Connector Lines */}
            <svg className="flt-br-hub-connectors" viewBox="0 0 1120 300" preserveAspectRatio="none" aria-hidden="true">
              <path d="M 332 76 C 392 76, 422 132, 472 138" fill="none" stroke="#FFC107" strokeOpacity="0.78" strokeWidth="2.2" />
              <circle cx="332" cy="76" r="4" fill="#FFC107" />
              <path d="M 332 222 C 392 222, 422 174, 472 168" fill="none" stroke="#FF8C00" strokeOpacity="0.78" strokeWidth="2.2" />
              <circle cx="332" cy="222" r="4" fill="#FFC107" />
              <path d="M 788 76 C 728 76, 698 132, 648 138" fill="none" stroke="#FFC107" strokeOpacity="0.78" strokeWidth="2.2" />
              <circle cx="788" cy="76" r="4" fill="#FFC107" />
              <path d="M 788 222 C 728 222, 698 174, 648 168" fill="none" stroke="#FF8C00" strokeOpacity="0.78" strokeWidth="2.2" />
              <circle cx="788" cy="222" r="4" fill="#FFC107" />
            </svg>

            <div className="flt-br-outcomes-col">
              {LEFT_OUTCOMES.map((item, idx) => {
                return (
                  <ScrollReveal key={item.label} animation="fade-up" delay={0.1 + idx * 0.08}>
                    <div className="flt-br-outcome-pill">
                      <span className="flt-br-outcome-icon" aria-hidden="true">
                        <img src={item.icon} alt="" className="flt-br-outcome-img" loading="lazy" decoding="async" {...getImageDimensions(item.icon)} />
                      </span>
                      <span className="flt-br-outcome-label">{item.label}</span>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            {/* Center illuminated brand identity pedestal */}
            <ScrollReveal animation="scale-up" delay={0.12} className="flt-br-outcomes-center">
              <div className="flt-br-brand-pedestal">
                <BrOutcomesCenterArt />
              </div>
            </ScrollReveal>

            <div className="flt-br-outcomes-col">
              {RIGHT_OUTCOMES.map((item, idx) => {
                return (
                  <ScrollReveal key={item.label} animation="fade-up" delay={0.14 + idx * 0.08}>
                    <div className="flt-br-outcome-pill">
                      <span className="flt-br-outcome-icon" aria-hidden="true">
                        <img src={item.icon} alt="" className="flt-br-outcome-img" loading="lazy" decoding="async" {...getImageDimensions(item.icon)} />
                      </span>
                      <span className="flt-br-outcome-label">{item.label}</span>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: FINAL CTA + PRESERVED SERVICES NAV
          ================================================================= */}
      <section className="flt-br-cta-section">
        <div className="flt-br-container flt-br-cta-inner">
          <ScrollReveal animation="scale-up">
            <Link to="/request-consultation" className="flt-br-primary-cta">
              <span>{service.cta}</span>
              <ArrowRight size={20} strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </ScrollReveal>

          <div className="flt-br-bottom-nav">
            <Link to="/services" className="flt-br-back-link">
              <ArrowLeft size={15} />
              <span>Back to All Services</span>
            </Link>

            <div className="flt-br-related-pills" aria-label="Related Services">
              <span className="flt-br-related-label">Explore Related Services:</span>
              {relatedServices.map((rel) => (
                <Link key={rel.id} to={rel.route} className="flt-br-related-pill">
                  <span>{rel.title}</span>
                  <ArrowRight size={13} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom glowing wave floor */}
        <div className="flt-br-bottom-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 116" preserveAspectRatio="none">
            <defs>
              <linearGradient id="brBottomWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.2" />
                <stop offset="30%" stopColor="#FFC107" stopOpacity="0.82" />
                <stop offset="70%" stopColor="#FF8C00" stopOpacity="0.82" />
                <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="brBottomFillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FF8C00" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#151515" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 68 C220 14, 460 102, 740 50 C1020 2, 1250 88, 1440 36 L1440 116 L0 116 Z" fill="url(#brBottomFillGrad)" />
            <path d="M0 68 C220 14, 460 102, 740 50 C1020 2, 1250 88, 1440 36" fill="none" stroke="url(#brBottomWaveGrad)" strokeWidth="2.5" />
            <path d="M0 86 C280 34, 540 112, 830 66 C1120 20, 1290 92, 1440 56" fill="none" stroke="#FFC107" strokeOpacity="0.46" strokeWidth="1.4" strokeDasharray="3 5" />
          </svg>
        </div>
      </section>
    </div>
  );
}
