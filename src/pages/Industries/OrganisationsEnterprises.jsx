import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MessageSquare } from 'lucide-react';
import { INDUSTRIES_DATA } from '../../data/industriesData';
import logoImg from '../../assets/logo/download.webp';
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground';
import TiltCard from '../../components/effects/TiltCard';
import ScrollReveal from '../../components/effects/ScrollReveal';
import Breadcrumb from '../../components/common/Breadcrumb';
import { getImageDimensions } from '../../utils/imageDimensions'

// Hero & Meeting Room Architecture (newly generated matching reference)
import oeHeroHqImg from '../../assets/services/oe-hero-headquarters.webp';
import oeFinalMeetingImg from '../../assets/services/oe-final-meeting-room.webp';

// 8 Corporate Solutions Visuals (6 reused crisp assets + 2 newly generated)
import solPlatformsImg from '../../assets/resources/business-technology-trends.webp';
import solAiImg from '../../assets/services/services-card-ai.webp';
import solWorkflowImg from '../../assets/services/services-card-automation.webp';
import solConsultingImg from '../../assets/services/oe-process-consulting.webp';
import solCloudImg from '../../assets/resources/microsoft-google-workspace.webp';
import solBrandingImg from '../../assets/services/su-card-brand.webp';
import solTrainingImg from '../../assets/services/oe-corporate-training.webp';
import solSopImg from '../../assets/resources/growth-systems-sops.webp';

import '../../styles/organisations.css';

const SOLUTION_CONFIG = [
  {
    route: '/services/website-application-development',
    image: solPlatformsImg,
    imageAlt: 'Corporate laptop displaying business analytics dashboard and growth bars',
  },
  {
    route: '/services/ai-business-solutions',
    image: solAiImg,
    imageAlt: 'Glowing 3D AI microchip processor with golden circuit pathways',
  },
  {
    route: '/services/business-automation',
    image: solWorkflowImg,
    imageAlt: 'Connected automation gear with golden workflow nodes and checkmarks',
  },
  {
    route: '/training-consulting',
    image: solConsultingImg,
    imageAlt: 'Ascending 3D golden growth bars with target bullseye and arrow',
  },
  {
    route: '/services/cloud-email-security',
    image: solCloudImg,
    imageAlt: 'Cloud infrastructure connected to team collaboration screens and devices',
  },
  {
    route: '/services/branding-creative-design',
    image: solBrandingImg,
    imageAlt: 'Branding studio screen featuring typography Aa and color swatch palette',
  },
  {
    route: '/training-consulting',
    image: solTrainingImg,
    imageAlt: 'Golden graduation cap over training video laptop and stacked books',
  },
  {
    route: '/services/business-automation',
    image: solSopImg,
    imageAlt: 'Standard Operating Procedure checklist document, folders, and process diagram',
  },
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
          SECTION 1: ORGANISATIONS & ENTERPRISES HERO – CORPORATE HEADQUARTERS
          ================================================================= */}
      <section className="flt-oe-hero">
        <div className="flt-oe-container flt-oe-hero-grid">
          <ScrollReveal animation="fade-up" className="flt-oe-hero-copy">
            <Breadcrumb />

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
            <div className="flt-oe-hero-illus-wrap">
              <img
                src={oeHeroHqImg}
                alt="Modern glass corporate headquarters campus connected to digital globe, analytics, AI, cloud, and automation interfaces"
                className="flt-oe-hero-img"
                loading="eager"
                width={1280}
                height={720}
              />
              <span className="flt-oe-hero-facade-badge" aria-hidden="true">
                <img src={logoImg} alt="" className="flt-oe-hero-facade-logo" width={512} height={512} />
              </span>
            </div>
          </ScrollReveal>
        </div>

        {/* Curved Golden Wave Divider */}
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
          SECTION 2: OUR SOLUTIONS TITLE RIBBON + 8 CORPORATE CARDS (4 x 2)
          ================================================================= */}
      <section className="flt-oe-solutions-section" aria-label="Our Solutions for Organisations & Enterprises">
        <div className="flt-oe-container">
          <ScrollReveal animation="fade-up" className="flt-oe-solutions-heading-wrap">
            <div className="flt-oe-title-ribbon">
              <h2>Our Solutions for Organisations &amp; Enterprises</h2>
            </div>
          </ScrollReveal>

          <div className="flt-oe-solutions-grid">
            {industry.solutions.map((solTitle, idx) => {
              const cfg = SOLUTION_CONFIG[idx] || SOLUTION_CONFIG[0];

              return (
                <ScrollReveal
                  key={solTitle}
                  animation="fade-up"
                  delay={idx * 0.045}
                  className="flt-oe-grid-item"
                >
                  <TiltCard maxTilt={4.5} scale={1.015} className="flt-oe-tilt-wrap">
                    <Link to={cfg.route} className="flt-oe-solution-card">
                      <div className="flt-oe-card-illus">
                        <img
                          src={cfg.image}
                          alt={cfg.imageAlt}
                          className="flt-oe-card-img"
                          loading="lazy"
                          {...getImageDimensions(cfg.image)}
                        />
                      </div>

                      <div className="flt-oe-card-right">
                        <h3>{solTitle}</h3>
                        <span className="flt-oe-card-arrow" aria-hidden="true">
                          <ArrowRight size={15} strokeWidth={2.5} />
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
          SECTION 3: FINAL BUSINESS CTA (MEETING ROOM) + RELATED INDUSTRIES NAV
          ================================================================= */}
      <section className="flt-oe-final-section">
        <div className="flt-oe-container">
          <div className="flt-oe-final-grid">
            <ScrollReveal animation="fade-up" className="flt-oe-final-copy">
              <Link to="/request-consultation" className="flt-oe-primary-cta">
                <MessageSquare size={22} strokeWidth={2.3} aria-hidden="true" />
                <span>{industry.cta}</span>
                <ArrowRight size={20} strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </ScrollReveal>

            <ScrollReveal animation="scale-up" delay={0.1} className="flt-oe-final-visual">
              <div className="flt-oe-final-illus-wrap">
                <img
                  src={oeFinalMeetingImg}
                  alt="Modern corporate boardroom overlooking sunset skyline with executive conference table and analytics display"
                  className="flt-oe-final-img"
                  loading="lazy"
                  width={1200}
                  height={675}
                />
              </div>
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
