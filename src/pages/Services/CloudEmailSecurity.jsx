import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../../data/servicesData';
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground';
import TiltCard from '../../components/effects/TiltCard';
import ScrollReveal from '../../components/effects/ScrollReveal';
import Breadcrumb from '../../components/common/Breadcrumb';
import {
  CeHeroIllustration,
  CeEmailSetupIllus,
  CeM365LaptopIllus,
  CeEmailMigrationIllus,
  CeWorkspaceLaptopIllus,
  CeCloudCollabDevicesIllus,
  CeEmailSecurityIllus,
  CeEndpointSecurityIllus,
  CeTechSupportIllus,
  CeCloudEcosystemDiagram,
  CeFinalCinematicIllus,
  CE_OUTCOME_ICONS,
} from '../../components/services/CloudEmailSecurityIllustrations';
import { getImageDimensions } from '../../utils/imageDimensions'
import '../../styles/cloudEmailSecurity.css';

const SERVICE_ILLUSTRATIONS = [
  CeEmailSetupIllus,
  CeM365LaptopIllus,
  CeEmailMigrationIllus,
  CeWorkspaceLaptopIllus,
  CeCloudCollabDevicesIllus,
  CeEmailSecurityIllus,
  CeEndpointSecurityIllus,
  CeTechSupportIllus,
];

const OUTCOME_ITEMS = [
  { label: 'Professional communication', Icon: CE_OUTCOME_ICONS[0] },
  { label: 'Improved collaboration', Icon: CE_OUTCOME_ICONS[1] },
  { label: 'Organised digital workspaces', Icon: CE_OUTCOME_ICONS[2] },
  { label: 'Better-managed technology security', Icon: CE_OUTCOME_ICONS[3] },
];

export default function CloudEmailSecurity() {
  const service = SERVICES_DATA.find((s) => s.id === 'cloud-email-security');
  if (!service) return null;

  const descriptionParagraphs = service.description.split('\n\n');
  const relatedServices = SERVICES_DATA.filter((s) => service.relatedIds.includes(s.id));

  return (
    <div className="flt-ce-page">
      <DigitalUniverseBackground variant="hero" nodeCount={44} className="flt-ce-universe-bg" />

      {/* Continuous Ambient Lighting Layers */}
      <div className="flt-ce-glow flt-ce-glow--top" aria-hidden="true" />
      <div className="flt-ce-glow flt-ce-glow--mid" aria-hidden="true" />
      <div className="flt-ce-glow flt-ce-glow--bottom" aria-hidden="true" />

      {/* =================================================================
          SECTION 1: HERO
          ================================================================= */}
      <section className="flt-ce-hero">
        <div className="flt-ce-container flt-ce-hero-grid">
          <ScrollReveal animation="fade-up" className="flt-ce-hero-copy">
            <Breadcrumb />

            <div className="flt-ce-eyebrow">
              <span className="flt-ce-eyebrow-bar" aria-hidden="true" />
              <span>CLOUD, EMAIL &amp; SECURITY SOLUTIONS</span>
            </div>

            <h1 className="flt-ce-hero-title">
              Connect Your
              <br />
              Business. Protect
              <br />
              Your <span className="flt-ce-gold-text">Digital</span>
              <br />
              <span className="flt-ce-gold-text">Workplace.</span>
            </h1>

            <div className="flt-ce-hero-desc">
              {descriptionParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal animation="scale-up" delay={0.12} className="flt-ce-hero-visual">
            <CeHeroIllustration className="flt-ce-hero-svg" />
          </ScrollReveal>
        </div>

        {/* Golden Dotted Wave Divider */}
        <div className="flt-ce-wave-divider" aria-hidden="true">
          <svg viewBox="0 0 1440 88" preserveAspectRatio="none">
            <defs>
              <linearGradient id="ceWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.16" />
                <stop offset="28%" stopColor="#FFC107" stopOpacity="0.72" />
                <stop offset="52%" stopColor="#FF8C00" stopOpacity="0.5" />
                <stop offset="78%" stopColor="#FFC107" stopOpacity="0.76" />
                <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.16" />
              </linearGradient>
              <pattern id="ceWaveDots" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="1.2" fill="#FFC107" fillOpacity="0.38" />
                <circle cx="9" cy="8" r="0.9" fill="#FF8C00" fillOpacity="0.28" />
              </pattern>
            </defs>
            <path d="M0 50 C260 12, 500 78, 780 38 C1060 2, 1270 62, 1440 28 L1440 88 L0 88 Z" fill="url(#ceWaveDots)" />
            <path d="M0 50 C260 12, 500 78, 780 38 C1060 2, 1270 62, 1440 28" fill="none" stroke="url(#ceWaveStroke)" strokeWidth="2.2" />
            <path d="M0 66 C290 28, 540 82, 830 46 C1120 12, 1290 70, 1440 44" fill="none" stroke="#FF8C00" strokeOpacity="0.34" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: OUR CLOUD, EMAIL & SECURITY SERVICES (2x4 GRID)
          ================================================================= */}
      <section className="flt-ce-services-section">
        <div className="flt-ce-container">
          <ScrollReveal animation="fade-up" className="flt-ce-section-heading">
            <span className="flt-ce-heading-line" aria-hidden="true" />
            <h2>
              Our Cloud, Email &amp; Security <span className="flt-ce-gold-text">Services</span>
            </h2>
            <span className="flt-ce-heading-line" aria-hidden="true" />
          </ScrollReveal>

          <div className="flt-ce-services-grid">
            {service.offerings.map((offering, index) => {
              const Illustration = SERVICE_ILLUSTRATIONS[index] || CeEmailSetupIllus;

              return (
                <ScrollReveal key={offering} animation="fade-up" delay={index * 0.04} className="flt-ce-grid-item">
                  <TiltCard maxTilt={4.5} scale={1.015} className="flt-ce-tilt-wrap">
                    <Link
                      to="/request-consultation"
                      state={{ subject: `${service.title} — ${offering}` }}
                      className="flt-ce-service-card"
                    >
                      <div className="flt-ce-card-text">
                        <h3>{offering}</h3>
                      </div>

                      <div className="flt-ce-card-illus">
                        <Illustration className="flt-ce-card-svg" />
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
          SECTION 3: CONNECTED CLOUD AND DIGITAL WORKPLACE ECOSYSTEM
          ================================================================= */}
      <section className="flt-ce-eco-section" aria-label="Connected Cloud and Digital Workplace Ecosystem">
        <div className="flt-ce-container">
          <ScrollReveal animation="scale-up" delay={0.08} className="flt-ce-eco-wrap">
            <CeCloudEcosystemDiagram className="flt-ce-eco-svg" />
          </ScrollReveal>
        </div>

        {/* Lower Golden Wave Divider */}
        <div className="flt-ce-wave-divider flt-ce-wave-divider--subtle" aria-hidden="true">
          <svg viewBox="0 0 1440 72" preserveAspectRatio="none">
            <path d="M0 40 C280 8, 520 66, 810 32 C1100 2, 1290 52, 1440 24" fill="none" stroke="url(#ceWaveStroke)" strokeWidth="2" />
            <path d="M0 54 C310 24, 560 70, 860 38 C1140 12, 1310 60, 1440 36" fill="none" stroke="#FF8C00" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: BUSINESS OUTCOMES (4 CONNECTED CARDS IN 1 ROW)
          ================================================================= */}
      <section className="flt-ce-outcomes-section">
        <div className="flt-ce-container">
          <ScrollReveal animation="fade-up" className="flt-ce-section-heading flt-ce-section-heading--outcomes">
            <span className="flt-ce-heading-line" aria-hidden="true" />
            <h2>
              Business <span className="flt-ce-gold-text">Outcomes</span>
            </h2>
            <span className="flt-ce-heading-line" aria-hidden="true" />
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={0.08}>
            <p className="flt-ce-outcomes-subtitle">{service.businessOutcomes}</p>
          </ScrollReveal>

          <div className="flt-ce-outcomes-row">
            {OUTCOME_ITEMS.map((item, idx) => {
              return (
                <ScrollReveal key={item.label} animation="fade-up" delay={0.08 + idx * 0.06} className="flt-ce-outcome-item">
                  <div className="flt-ce-outcome-card">
                    <span className="flt-ce-outcome-icon" aria-hidden="true">
                      <img src={item.Icon.src} alt="" className="flt-ce-outcome-img" loading="lazy" decoding="async" {...getImageDimensions(item.Icon.src)} />
                    </span>
                    <span className="flt-ce-outcome-label">{item.label}</span>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 5: FINAL CLOUD SECURITY VISUAL + CTA + RELATED NAV
          ================================================================= */}
      <section className="flt-ce-final-section">
        <div className="flt-ce-container flt-ce-final-inner">
          <ScrollReveal animation="scale-up" className="flt-ce-final-scene-wrap">
            <CeFinalCinematicIllus className="flt-ce-final-svg" />

            <div className="flt-ce-cta-overlay">
              <Link to="/request-consultation" className="flt-ce-primary-cta">
                <span>{service.cta}</span>
                <ArrowRight size={20} strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="flt-ce-bottom-nav">
            <Link to="/services" className="flt-ce-back-link">
              <ArrowLeft size={15} />
              <span>Back to All Services</span>
            </Link>

            <div className="flt-ce-related-pills" aria-label="Related Services">
              <span className="flt-ce-related-label">Explore Related Services:</span>
              {relatedServices.map((rel) => (
                <Link key={rel.id} to={rel.route} className="flt-ce-related-pill">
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
