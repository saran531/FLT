import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES_DATA } from '../../data/industriesData';
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground';
import TiltCard from '../../components/effects/TiltCard';
import ScrollReveal from '../../components/effects/ScrollReveal';
import Breadcrumb from '../../components/common/Breadcrumb';
import {
  IndHeroEcosystemIllustration,
  IndStartupsRocketIllus,
  IndSmeStorefrontIllus,
  IndProfessionalsLaptopIllus,
  IndEducationCampusIllus,
  IndEnterpriseTowersIllus,
  IndConnectedEcosystemStrip,
  IndFinalGlobeIllus,
} from '../../components/services/IndustriesIllustrations';
import '../../styles/industriesMain.css';

const INDUSTRY_ILLUSTRATIONS = {
  startups: IndStartupsRocketIllus,
  'small-medium-businesses': IndSmeStorefrontIllus,
  'professionals-consultants': IndProfessionalsLaptopIllus,
  'educational-institutions': IndEducationCampusIllus,
  'organisations-enterprises': IndEnterpriseTowersIllus,
};

export default function Industries() {
  return (
    <div className="flt-in-page">
      <DigitalUniverseBackground variant="hero" nodeCount={44} className="flt-in-universe-bg" />

      {/* Continuous Ambient Lighting Layers */}
      <div className="flt-in-glow flt-in-glow--top" aria-hidden="true" />
      <div className="flt-in-glow flt-in-glow--mid" aria-hidden="true" />
      <div className="flt-in-glow flt-in-glow--bottom" aria-hidden="true" />

      {/* =================================================================
          SECTION 1: INDUSTRIES HERO
          ================================================================= */}
      <section className="flt-in-hero" aria-label="Industries Hero" data-universe-beat="0">
        <div className="flt-in-container flt-in-hero-grid">
          <ScrollReveal animation="fade-up" className="flt-in-hero-copy">
            <Breadcrumb />

            <h1 className="flt-in-hero-title">
              Every Business Has a
              <br />
              Journey. Every Journey
              <br />
              Deserves the <span className="flt-in-gold-text">Right Support.</span>
            </h1>

            <div className="flt-in-hero-desc">
              <p>
                A startup building its first digital presence, a growing business improving
                operations, a professional building credibility or an institution embracing
                digital learning — each has different needs.
              </p>
              <p>
                At Faithandlifetech, we bring together technology, creativity and knowledge
                to support different stages of business and organisational growth.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="scale-up" delay={0.12} className="flt-in-hero-visual">
            <IndHeroEcosystemIllustration />
          </ScrollReveal>
        </div>

        {/* Golden Dotted Wave Divider */}
        <div className="flt-in-wave-divider" aria-hidden="true">
          <svg viewBox="0 0 1440 86" preserveAspectRatio="none">
            <defs>
              <linearGradient id="inWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.16" />
                <stop offset="28%" stopColor="#FFC107" stopOpacity="0.72" />
                <stop offset="52%" stopColor="#FF8C00" stopOpacity="0.5" />
                <stop offset="78%" stopColor="#FFC107" stopOpacity="0.76" />
                <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.16" />
              </linearGradient>
              <pattern id="inWaveDots" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="1.2" fill="#FFC107" fillOpacity="0.38" />
                <circle cx="9" cy="8" r="0.9" fill="#FF8C00" fillOpacity="0.28" />
              </pattern>
            </defs>
            <path d="M0 48 C260 12, 500 76, 780 38 C1060 2, 1270 60, 1440 28 L1440 86 L0 86 Z" fill="url(#inWaveDots)" />
            <path d="M0 48 C260 12, 500 76, 780 38 C1060 2, 1270 60, 1440 28" fill="none" stroke="url(#inWaveStroke)" strokeWidth="2.2" />
            <path d="M0 64 C290 28, 540 80, 830 46 C1120 12, 1290 68, 1440 44" fill="none" stroke="#FF8C00" strokeOpacity="0.34" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: INDUSTRY CATEGORY CARDS (2 WIDE + 3 COMPACT)
          ================================================================= */}
      <section id="industries-grid" className="flt-in-cards-section" aria-label="Industries We Serve" data-universe-beat="1">
        <div className="flt-in-container">
          <div className="flt-in-cards-grid">
            {INDUSTRIES_DATA.map((ind, idx) => {
              const Illustration = INDUSTRY_ILLUSTRATIONS[ind.id] || IndStartupsRocketIllus;
              const isWideRow = idx < 2;

              return (
                <ScrollReveal
                  key={ind.id}
                  animation="fade-up"
                  delay={idx * 0.05}
                  className={`flt-in-grid-item ${isWideRow ? 'flt-in-grid-item--wide' : 'flt-in-grid-item--compact'}`}
                >
                  <TiltCard maxTilt={4.5} scale={1.015} className="flt-in-tilt-wrap">
                    <Link
                      to={ind.route}
                      className={`flt-in-industry-card ${isWideRow ? 'flt-in-industry-card--wide' : 'flt-in-industry-card--compact'}`}
                    >
                      <div className="flt-in-card-text">
                        <h2>{ind.title}</h2>
                        <span className="flt-in-card-bar" aria-hidden="true" />
                      </div>

                      <div className="flt-in-card-illus">
                        <Illustration className="flt-in-card-svg" />
                      </div>

                      <span className="flt-in-card-arrow" aria-hidden="true">
                        <ArrowRight size={16} strokeWidth={2.5} />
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
          SECTION 3: CONNECTED INDUSTRY ECOSYSTEM (6 HORIZONTAL ELEMENTS)
          ================================================================= */}
      <section className="flt-in-ecosystem-section" aria-label="Connected Industry Ecosystem" data-universe-beat="2">
        <div className="flt-in-container">
          <ScrollReveal animation="scale-up" delay={0.08}>
            <IndConnectedEcosystemStrip />
          </ScrollReveal>
        </div>

        {/* Golden Dotted Wave Divider */}
        <div className="flt-in-wave-divider flt-in-wave-divider--subtle" aria-hidden="true">
          <svg viewBox="0 0 1440 72" preserveAspectRatio="none">
            <path d="M0 40 C280 8, 520 66, 810 32 C1100 2, 1290 52, 1440 24" fill="none" stroke="url(#inWaveStroke)" strokeWidth="2" />
            <path d="M0 54 C310 24, 560 70, 860 38 C1140 12, 1310 60, 1440 36" fill="none" stroke="#FF8C00" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: FINAL BUSINESS CTA
          ================================================================= */}
      <section className="flt-in-final-section" aria-label="Closing Call to Action" data-universe-beat="3">
        <div className="flt-in-container flt-in-final-grid">
          <ScrollReveal animation="fade-up" className="flt-in-final-copy">
            <h2>
              Your Industry May Be Different.
              <br />
              Your Need for <span className="flt-in-gold-text">Progress Is Universal.</span>
            </h2>

            <p>
              Let&apos;s understand your business and identify the opportunities where technology
              and innovation can make a difference.
            </p>

            <Link to="/request-consultation" className="flt-in-primary-cta">
              <span>Let&apos;s Talk About Your Business</span>
              <ArrowRight size={20} strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </ScrollReveal>

          <ScrollReveal animation="scale-up" delay={0.1} className="flt-in-final-visual">
            <IndFinalGlobeIllus className="flt-in-final-svg" />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
