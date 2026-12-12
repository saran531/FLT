import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../../data/servicesData';
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground';
import TiltCard from '../../components/effects/TiltCard';
import ScrollReveal from '../../components/effects/ScrollReveal';
import Breadcrumb from '../../components/common/Breadcrumb';
import {
  WebAppDevHeroIllustration,
  WdCorporateMonitorIllus,
  WdWordpressLaptopIllus,
  WdEcommerceStoreIllus,
  WdWebAppLaptopIllus,
  WdMobileAppsIllus,
  WdRedesignIllus,
  WdLandingPageIllus,
  WdIntegrationGearIllus,
  OutcomesCentralLaptopIllus,
  WdOutcomeIcon,
} from '../../components/services/WebAppDevIllustrations';
import '../../styles/webAppDev.css';

const OFFERING_ILLUSTRATIONS = [
  WdCorporateMonitorIllus,
  WdWordpressLaptopIllus,
  WdEcommerceStoreIllus,
  WdWebAppLaptopIllus,
  WdMobileAppsIllus,
  WdRedesignIllus,
  WdLandingPageIllus,
  WdIntegrationGearIllus,
];

const LEFT_OUTCOMES = [
  { key: 'presence', label: 'Professional online presence' },
  { key: 'engagement', label: 'Stronger customer engagement' },
];

const RIGHT_OUTCOMES = [
  { key: 'accessibility', label: 'Improved accessibility' },
  { key: 'opportunities', label: 'Digital business opportunities' },
];

export default function WebsiteApplicationDevelopment() {
  const service = SERVICES_DATA.find((s) => s.id === 'website-application-development');
  if (!service) return null;

  const descriptionParagraphs = service.description.split('\n\n');
  const relatedServices = SERVICES_DATA.filter((s) => service.relatedIds.includes(s.id));

  return (
    <div className="flt-wd-page">
      <DigitalUniverseBackground variant="hero" nodeCount={42} className="flt-wd-universe-bg" />

      {/* Ambient radial glows & subtle golden dots */}
      <div className="flt-wd-ambient-glow flt-wd-ambient-glow--top" aria-hidden="true" />
      <div className="flt-wd-ambient-glow flt-wd-ambient-glow--mid" aria-hidden="true" />
      <div className="flt-wd-ambient-glow flt-wd-ambient-glow--bottom" aria-hidden="true" />

      {/* =================================================================
          SECTION 1: HERO
          ================================================================= */}
      <section className="flt-wd-hero">
        <div className="flt-wd-container flt-wd-hero-grid">
          <ScrollReveal animation="fade-up" className="flt-wd-hero-copy">
            <Breadcrumb />

            <div className="flt-wd-eyebrow">
              <span className="flt-wd-eyebrow-bar" aria-hidden="true" />
              <span>{service.title}</span>
            </div>

            <h1 className="flt-wd-hero-title">
              Build Your
              <br />
              <span className="flt-wd-gold-text">Digital</span>
              <br />
              Foundation.
            </h1>

            <div className="flt-wd-hero-desc">
              {descriptionParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal animation="scale-up" delay={0.12} className="flt-wd-hero-visual">
            <WebAppDevHeroIllustration className="flt-wd-hero-svg" />
          </ScrollReveal>
        </div>

        {/* Golden Dotted Particle Wave Divider */}
        <div className="flt-wd-wave-divider" aria-hidden="true">
          <svg viewBox="0 0 1440 96" preserveAspectRatio="none">
            <defs>
              <linearGradient id="wdWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.15" />
                <stop offset="25%" stopColor="#FFC107" stopOpacity="0.7" />
                <stop offset="50%" stopColor="#FF8C00" stopOpacity="0.45" />
                <stop offset="78%" stopColor="#FFC107" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.15" />
              </linearGradient>
              <pattern id="wdWaveDots" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="1.2" fill="#FFC107" fillOpacity="0.4" />
                <circle cx="9" cy="8" r="0.9" fill="#FF8C00" fillOpacity="0.28" />
              </pattern>
            </defs>
            <path d="M0 58 C240 16, 480 86, 760 44 C1040 4, 1260 66, 1440 34 L1440 96 L0 96 Z" fill="url(#wdWaveDots)" />
            <path d="M0 58 C240 16, 480 86, 760 44 C1040 4, 1260 66, 1440 34" fill="none" stroke="url(#wdWaveGrad)" strokeWidth="2.2" />
            <path d="M0 72 C290 36, 540 90, 820 52 C1100 18, 1290 78, 1440 50" fill="none" stroke="#FF8C00" strokeOpacity="0.32" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: OUR WEBSITE & APPLICATION DEVELOPMENT SERVICES (2+2+4)
          ================================================================= */}
      <section className="flt-wd-services-section">
        <div className="flt-wd-container">
          <ScrollReveal animation="fade-up" className="flt-wd-section-heading">
            <span className="flt-wd-heading-line" aria-hidden="true" />
            <h2>
              Our Website &amp; Application Development{' '}
              <span className="flt-wd-gold-text">Services</span>
            </h2>
            <span className="flt-wd-heading-line" aria-hidden="true" />
          </ScrollReveal>

          <div className="flt-wd-offerings-grid">
            {service.offerings.map((offering, index) => {
              const Illustration = OFFERING_ILLUSTRATIONS[index] || WdCorporateMonitorIllus;
              const isWide = index < 4;

              return (
                <ScrollReveal
                  key={offering}
                  animation="fade-up"
                  delay={index * 0.05}
                  className={isWide ? 'flt-wd-grid-item flt-wd-grid-item--wide' : 'flt-wd-grid-item'}
                >
                  <TiltCard maxTilt={5} scale={1.015} className="flt-wd-tilt-wrap">
                    <Link
                      to="/request-consultation"
                      state={{ subject: `${service.title} — ${offering}` }}
                      className={`flt-wd-service-card ${isWide ? 'flt-wd-service-card--wide' : 'flt-wd-service-card--compact'}`}
                    >
                      <div className="flt-wd-card-illus">
                        <Illustration className="flt-wd-card-svg" />
                      </div>

                      <div className="flt-wd-card-footer">
                        <h3 className="flt-wd-card-title">{offering}</h3>
                        <span className="flt-wd-card-arrow" aria-hidden="true">
                          <ArrowRight size={17} strokeWidth={2.4} />
                        </span>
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
          SECTION 3: BUSINESS OUTCOMES
          ================================================================= */}
      <section className="flt-wd-outcomes-section">
        <div className="flt-wd-container">
          <ScrollReveal animation="fade-up" className="flt-wd-section-heading flt-wd-section-heading--outcomes">
            <span className="flt-wd-heading-line" aria-hidden="true" />
            <h2>
              Business <span className="flt-wd-gold-text">Outcomes</span>
            </h2>
            <span className="flt-wd-heading-line" aria-hidden="true" />
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={0.08}>
            <p className="flt-wd-outcomes-subtitle">{service.businessOutcomes}</p>
          </ScrollReveal>

          <div className="flt-wd-outcomes-hub">
            {/* Desktop Glowing SVG Connector Lines linking 4 outcomes to Central Laptop */}
            <svg className="flt-wd-hub-connectors" viewBox="0 0 1120 340" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="wdConnLeft" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FF8C00" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#FFC107" stopOpacity="0.65" />
                </linearGradient>
                <linearGradient id="wdConnRight" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFC107" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#FF8C00" stopOpacity="0.9" />
                </linearGradient>
              </defs>
              {/* Top-left to center */}
              <path d="M 330 84 C 390 84, 415 152, 468 158" fill="none" stroke="url(#wdConnLeft)" strokeWidth="2.2" />
              <circle cx="330" cy="84" r="4" fill="#FFC107" />
              {/* Bottom-left to center */}
              <path d="M 330 250 C 390 250, 415 196, 468 188" fill="none" stroke="url(#wdConnLeft)" strokeWidth="2.2" />
              <circle cx="330" cy="250" r="4" fill="#FFC107" />
              {/* Top-right to center */}
              <path d="M 790 84 C 730 84, 705 152, 652 158" fill="none" stroke="url(#wdConnRight)" strokeWidth="2.2" />
              <circle cx="790" cy="84" r="4" fill="#FFC107" />
              {/* Bottom-right to center */}
              <path d="M 790 250 C 730 250, 705 196, 652 188" fill="none" stroke="url(#wdConnRight)" strokeWidth="2.2" />
              <circle cx="790" cy="250" r="4" fill="#FFC107" />
            </svg>

            <div className="flt-wd-outcomes-col flt-wd-outcomes-col--left">
              {LEFT_OUTCOMES.map((item, idx) => {
                return (
                  <ScrollReveal key={item.label} animation="fade-up" delay={0.1 + idx * 0.08}>
                    <div className="flt-wd-outcome-card">
                      <span className="flt-wd-outcome-icon" aria-hidden="true">
                        <WdOutcomeIcon outcome={item.key} />
                      </span>
                      <span className="flt-wd-outcome-label">{item.label}</span>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            <ScrollReveal animation="scale-up" delay={0.12} className="flt-wd-outcomes-center">
              <OutcomesCentralLaptopIllus className="flt-wd-outcomes-laptop-svg" />
            </ScrollReveal>

            <div className="flt-wd-outcomes-col flt-wd-outcomes-col--right">
              {RIGHT_OUTCOMES.map((item, idx) => {
                return (
                  <ScrollReveal key={item.label} animation="fade-up" delay={0.14 + idx * 0.08}>
                    <div className="flt-wd-outcome-card">
                      <span className="flt-wd-outcome-icon" aria-hidden="true">
                        <WdOutcomeIcon outcome={item.key} />
                      </span>
                      <span className="flt-wd-outcome-label">{item.label}</span>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: FINAL CTA + PRESERVED SERVICES NAVIGATION
          ================================================================= */}
      <section className="flt-wd-cta-section">
        <div className="flt-wd-container flt-wd-cta-inner">
          <ScrollReveal animation="scale-up">
            <Link to="/request-consultation" className="flt-wd-primary-cta">
              <span>{service.cta}</span>
              <ArrowRight size={20} strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </ScrollReveal>

          <div className="flt-wd-bottom-nav">
            <Link to="/services" className="flt-wd-back-link">
              <ArrowLeft size={15} />
              <span>Back to All Services</span>
            </Link>

            <div className="flt-wd-related-pills" aria-label="Related Services">
              <span className="flt-wd-related-label">Explore Related Services:</span>
              {relatedServices.map((rel) => (
                <Link key={rel.id} to={rel.route} className="flt-wd-related-pill">
                  <span>{rel.title}</span>
                  <ArrowRight size={13} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom glowing wave & grid floor */}
        <div className="flt-wd-bottom-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 130" preserveAspectRatio="none">
            <defs>
              <linearGradient id="wdBottomWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.2" />
                <stop offset="30%" stopColor="#FFC107" stopOpacity="0.8" />
                <stop offset="70%" stopColor="#FF8C00" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="wdBottomFillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FF8C00" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#151515" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 78 C220 18, 460 112, 740 58 C1020 4, 1250 96, 1440 42 L1440 130 L0 130 Z" fill="url(#wdBottomFillGrad)" />
            <path d="M0 78 C220 18, 460 112, 740 58 C1020 4, 1250 96, 1440 42" fill="none" stroke="url(#wdBottomWaveGrad)" strokeWidth="2.5" />
            <path d="M0 98 C280 42, 540 124, 830 74 C1120 26, 1290 102, 1440 64" fill="none" stroke="#FFC107" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="3 5" />
          </svg>
        </div>
      </section>
    </div>
  );
}
