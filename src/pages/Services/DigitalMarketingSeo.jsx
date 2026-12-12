import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../../data/servicesData';
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground';
import TiltCard from '../../components/effects/TiltCard';
import ScrollReveal from '../../components/effects/ScrollReveal';
import Breadcrumb from '../../components/common/Breadcrumb';
import {
  DmHeroIllustration,
  DmSeoLaptopIllus,
  DmLocalMapIllus,
  DmGbpStoreIllus,
  DmSocialCalendarIllus,
  DmMegaphoneNetworkIllus,
  DmAdCampaignIllus,
  DmContentEditorIllus,
  DmVisibilityHubIllus,
  DmCreativesSuiteIllus,
  DmEcosystemDiagram,
  DmOutcomeIcon,
  DmFinalCinematicIllus,
} from '../../components/services/DigitalMarketingIllustrations';
import '../../styles/digitalMarketing.css';

const SERVICE_ILLUSTRATIONS = [
  DmSeoLaptopIllus,
  DmLocalMapIllus,
  DmGbpStoreIllus,
  DmSocialCalendarIllus,
  DmMegaphoneNetworkIllus,
  DmAdCampaignIllus,
  DmContentEditorIllus,
  DmVisibilityHubIllus,
  DmCreativesSuiteIllus,
];

const OUTCOME_ITEMS = [
  { label: 'Better online discoverability', icon: 'discoverability' },
  { label: 'Stronger brand visibility', icon: 'brand' },
  { label: 'Audience engagement', icon: 'audience' },
  { label: 'Opportunities for business enquiries', icon: 'enquiries' },
];

export default function DigitalMarketingSeo() {
  const service = SERVICES_DATA.find((s) => s.id === 'digital-marketing-seo');
  if (!service) return null;

  const descriptionParagraphs = service.description.split('\n\n');
  const relatedServices = SERVICES_DATA.filter((s) => service.relatedIds.includes(s.id));

  return (
    <div className="flt-dm-page">
      <DigitalUniverseBackground variant="hero" nodeCount={44} className="flt-dm-universe-bg" />

      {/* Continuous Ambient Lighting Layers */}
      <div className="flt-dm-glow flt-dm-glow--top" aria-hidden="true" />
      <div className="flt-dm-glow flt-dm-glow--mid" aria-hidden="true" />
      <div className="flt-dm-glow flt-dm-glow--bottom" aria-hidden="true" />

      {/* =================================================================
          SECTION 1: HERO
          ================================================================= */}
      <section className="flt-dm-hero">
        <div className="flt-dm-container flt-dm-hero-grid">
          <ScrollReveal animation="fade-up" className="flt-dm-hero-copy">
            <Breadcrumb />

            <h1 className="flt-dm-hero-title">
              Get Seen.
              <br />
              Get Discovered.
              <br />
              <span className="flt-dm-gold-text">Grow Digitally.</span>
            </h1>

            <div className="flt-dm-hero-desc">
              {descriptionParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal animation="scale-up" delay={0.12} className="flt-dm-hero-visual">
            <DmHeroIllustration className="flt-dm-hero-svg" />
          </ScrollReveal>
        </div>

        {/* Golden Dotted Wave Divider */}
        <div className="flt-dm-wave-divider" aria-hidden="true">
          <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
            <defs>
              <linearGradient id="dmWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.16" />
                <stop offset="28%" stopColor="#FFC107" stopOpacity="0.72" />
                <stop offset="52%" stopColor="#FF8C00" stopOpacity="0.5" />
                <stop offset="78%" stopColor="#FFC107" stopOpacity="0.76" />
                <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.16" />
              </linearGradient>
              <pattern id="dmWaveDots" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="1.2" fill="#FFC107" fillOpacity="0.38" />
                <circle cx="9" cy="8" r="0.9" fill="#FF8C00" fillOpacity="0.28" />
              </pattern>
            </defs>
            <path d="M0 52 C260 12, 500 80, 780 40 C1060 2, 1270 64, 1440 30 L1440 90 L0 90 Z" fill="url(#dmWaveDots)" />
            <path d="M0 52 C260 12, 500 80, 780 40 C1060 2, 1270 64, 1440 30" fill="none" stroke="url(#dmWaveStroke)" strokeWidth="2.2" />
            <path d="M0 68 C290 30, 540 84, 830 48 C1120 12, 1290 72, 1440 46" fill="none" stroke="#FF8C00" strokeOpacity="0.34" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: OUR DIGITAL MARKETING SERVICES (9 CARDS IN 3x3 GRID)
          ================================================================= */}
      <section className="flt-dm-services-section">
        <div className="flt-dm-container">
          <ScrollReveal animation="fade-up" className="flt-dm-section-heading">
            <span className="flt-dm-heading-line" aria-hidden="true" />
            <h2>
              Our Digital Marketing <span className="flt-dm-gold-text">Services</span>
            </h2>
            <span className="flt-dm-heading-line" aria-hidden="true" />
          </ScrollReveal>

          <div className="flt-dm-services-grid">
            {service.offerings.map((offering, index) => {
              const Illustration = SERVICE_ILLUSTRATIONS[index] || DmSeoLaptopIllus;

              return (
                <ScrollReveal key={offering} animation="fade-up" delay={index * 0.04} className="flt-dm-grid-item">
                  <TiltCard maxTilt={4.5} scale={1.015} className="flt-dm-tilt-wrap">
                    <Link
                      to="/request-consultation"
                      state={{ subject: `${service.title} — ${offering}` }}
                      className="flt-dm-service-card"
                    >
                      <div className="flt-dm-card-text">
                        <h3>{offering}</h3>
                        <span className="flt-dm-card-bar" aria-hidden="true" />
                      </div>

                      <div className="flt-dm-card-illus">
                        <Illustration className="flt-dm-card-svg" />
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
          SECTION 3: A CONNECTED DIGITAL MARKETING ECOSYSTEM
          ================================================================= */}
      <section className="flt-dm-ecosystem-section">
        <div className="flt-dm-container flt-dm-ecosystem-grid">
          <ScrollReveal animation="fade-up" className="flt-dm-ecosystem-copy">
            <h2>
              A{' '}
              <br />
              Connected{' '}
              <br />
              Digital{' '}
              <br />
              Marketing{' '}
              <br />
              <span className="flt-dm-gold-text">Ecosystem</span>
            </h2>
            <span className="flt-dm-eco-accent-bar" aria-hidden="true" />
          </ScrollReveal>

          <ScrollReveal animation="scale-up" delay={0.1} className="flt-dm-ecosystem-visual">
            <DmEcosystemDiagram className="flt-dm-ecosystem-svg" />
          </ScrollReveal>
        </div>

        {/* Lower Wave Divider */}
        <div className="flt-dm-wave-divider flt-dm-wave-divider--subtle" aria-hidden="true">
          <svg viewBox="0 0 1440 76" preserveAspectRatio="none">
            <path d="M0 44 C280 10, 520 68, 810 34 C1100 2, 1290 54, 1440 26" fill="none" stroke="url(#dmWaveStroke)" strokeWidth="2" />
            <path d="M0 58 C310 26, 560 72, 860 40 C1140 12, 1310 62, 1440 38" fill="none" stroke="#FF8C00" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: BUSINESS OUTCOMES (4 CARDS IN SINGLE HORIZONTAL ROW)
          ================================================================= */}
      <section className="flt-dm-outcomes-section">
        <div className="flt-dm-container">
          <ScrollReveal animation="fade-up" className="flt-dm-section-heading flt-dm-section-heading--outcomes">
            <span className="flt-dm-heading-line" aria-hidden="true" />
            <h2>
              Business <span className="flt-dm-gold-text">Outcomes</span>
            </h2>
            <span className="flt-dm-heading-line" aria-hidden="true" />
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={0.08}>
            <p className="flt-dm-outcomes-subtitle">{service.businessOutcomes}</p>
          </ScrollReveal>

          <div className="flt-dm-outcomes-row">
            {OUTCOME_ITEMS.map((item, idx) => (
              <ScrollReveal key={item.label} animation="fade-up" delay={0.08 + idx * 0.06} className="flt-dm-outcome-item">
                <div className="flt-dm-outcome-card">
                  <span className="flt-dm-outcome-icon" aria-hidden="true">
                    <DmOutcomeIcon outcome={item.icon} />
                  </span>
                  <span className="flt-dm-outcome-label">{item.label}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 5: FINAL DIGITAL MARKETING VISUAL & CTA
          ================================================================= */}
      <section className="flt-dm-final-section">
        <div className="flt-dm-container flt-dm-final-inner">
          <ScrollReveal animation="scale-up" className="flt-dm-final-scene-wrap">
            <DmFinalCinematicIllus className="flt-dm-final-svg" />

            <div className="flt-dm-cta-overlay">
              <Link to="/request-consultation" className="flt-dm-primary-cta">
                <span>{service.cta}</span>
                <ArrowRight size={20} strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="flt-dm-bottom-nav">
            <Link to="/services" className="flt-dm-back-link">
              <ArrowLeft size={15} />
              <span>Back to All Services</span>
            </Link>

            <div className="flt-dm-related-pills" aria-label="Related Services">
              <span className="flt-dm-related-label">Explore Related Services:</span>
              {relatedServices.map((rel) => (
                <Link key={rel.id} to={rel.route} className="flt-dm-related-pill">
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
