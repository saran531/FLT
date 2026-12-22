import prHeroLaptop from '../../assets/services/in-card-professionals.webp';
import prCardBrand from '../../assets/services/pr-card-brand.webp';
import prCardWeb from '../../assets/services/wd-card-webapp.webp';
import prCardProfile from '../../assets/services/pr-card-profile.webp';
import prCardMarketing from '../../assets/services/services-card-branding.webp';
import prCardEmail from '../../assets/services/pr-card-email.webp';
import prCardAi from '../../assets/services/services-card-ai.webp';
import prCardConsulting from '../../assets/services/su-card-consulting.webp';
import { getImageDimensions } from '../../utils/imageDimensions'

import prTileBrand from '../../assets/services/br-card-logo.webp';
import prTileAnalytics from '../../assets/services/dm-card-seo.webp';
import prTileEmail from '../../assets/services/pr-card-email.webp';
import prTileAi from '../../assets/services/ai-card-tools.webp';
import prTileCollab from '../../assets/services/ai-card-assistants.webp';
import prTileBooks from '../../assets/services/br-card-guidelines.webp';
import prTileSop from '../../assets/services/ba-card-sop.webp';
import prTileMobile from '../../assets/services/pr-tile-mobile.webp';

import prTileWebsite from '../../assets/services/pr-tile-website.webp';
import prFinalConsultant from '../../assets/services/pr-final-consultant.webp';

/* --------------------------------------------------------------------------
   Shared 3D stage: central image hub + floating image tiles + energy lines
   -------------------------------------------------------------------------- */
function StageEnergy({ variant }) {
  if (variant === 'hero') {
    return (
      <svg
        className="flt-pr-stage-energy flt-pr-stage-energy--hero"
        viewBox="0 0 720 560"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <radialGradient id="prHeroAura" cx="50%" cy="55%" r="52%">
            <stop offset="0%" stopColor="#FFB300" stopOpacity="0.34" />
            <stop offset="46%" stopColor="#FF6B00" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FF6B00" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="prHeroLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.12" />
            <stop offset="50%" stopColor="#FFC107" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        <ellipse cx="360" cy="304" rx="330" ry="228" fill="url(#prHeroAura)" />

        {/* Glowing platform under the central laptop */}
        <ellipse cx="360" cy="382" rx="170" ry="27" fill="none" stroke="#FF8C00" strokeOpacity="0.55" strokeWidth="1.6" />
        <ellipse cx="360" cy="382" rx="122" ry="16" fill="#FF8C00" fillOpacity="0.09" />
        <ellipse cx="360" cy="382" rx="170" ry="27" fill="none" stroke="#FFC107" strokeOpacity="0.22" strokeWidth="4" />

        {/* Energy connections */}
        <path d="M100 84 C158 152 224 202 292 242" stroke="url(#prHeroLine)" strokeWidth="1.9" fill="none" />
        <path d="M360 50 C360 124 360 176 360 220" stroke="url(#prHeroLine)" strokeWidth="1.9" fill="none" />
        <path d="M620 84 C562 152 496 202 428 242" stroke="url(#prHeroLine)" strokeWidth="1.9" fill="none" />
        <path d="M50 269 C152 278 236 288 292 294" stroke="url(#prHeroLine)" strokeWidth="1.9" fill="none" />
        <path d="M670 280 C566 286 484 290 428 294" stroke="url(#prHeroLine)" strokeWidth="1.9" fill="none" />
        <path d="M100 454 C162 414 228 374 300 342" stroke="url(#prHeroLine)" strokeWidth="1.9" fill="none" />
        <path d="M360 504 C360 452 360 414 360 366" stroke="url(#prHeroLine)" strokeWidth="1.9" fill="none" />
        <path d="M620 454 C558 414 492 374 420 342" stroke="url(#prHeroLine)" strokeWidth="1.9" fill="none" />

        {[
          [100, 84],
          [360, 50],
          [620, 84],
          [50, 269],
          [670, 280],
          [100, 454],
          [360, 504],
          [620, 454],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.4" fill="#FFC107" opacity="0.9" />
        ))}
      </svg>
    );
  }

  if (variant === 'eco') {
    const nodes = [
      [76, 306],
      [216, 103],
      [432, 47],
      [648, 47],
      [864, 103],
      [1004, 232],
      [864, 353],
    ];
    return (
      <svg
        className="flt-pr-stage-energy flt-pr-stage-energy--eco"
        viewBox="0 0 1080 430"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <radialGradient id="prEcoAura" cx="50%" cy="54%" r="52%">
            <stop offset="0%" stopColor="#FFB300" stopOpacity="0.32" />
            <stop offset="48%" stopColor="#FF6B00" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#FF6B00" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="prEcoLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.14" />
            <stop offset="50%" stopColor="#FFC107" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.14" />
          </linearGradient>
        </defs>

        <ellipse cx="540" cy="236" rx="480" ry="196" fill="url(#prEcoAura)" />

        <ellipse cx="540" cy="318" rx="176" ry="26" fill="none" stroke="#FF8C00" strokeOpacity="0.5" strokeWidth="1.6" />
        <ellipse cx="540" cy="318" rx="128" ry="15" fill="#FF8C00" fillOpacity="0.08" />
        <ellipse cx="540" cy="318" rx="176" ry="26" fill="none" stroke="#FFC107" strokeOpacity="0.2" strokeWidth="4" />

        <path d="M76 306 C150 296 250 284 372 262" stroke="url(#prEcoLine)" strokeWidth="1.9" fill="none" />
        <path d="M216 103 C286 140 350 176 412 206" stroke="url(#prEcoLine)" strokeWidth="1.9" fill="none" />
        <path d="M432 47 C460 92 490 136 516 176" stroke="url(#prEcoLine)" strokeWidth="1.9" fill="none" />
        <path d="M648 47 C620 92 590 136 564 176" stroke="url(#prEcoLine)" strokeWidth="1.9" fill="none" />
        <path d="M864 103 C794 140 730 176 668 206" stroke="url(#prEcoLine)" strokeWidth="1.9" fill="none" />
        <path d="M1004 232 C920 238 812 244 690 250" stroke="url(#prEcoLine)" strokeWidth="1.9" fill="none" />
        <path d="M864 353 C794 322 728 292 668 266" stroke="url(#prEcoLine)" strokeWidth="1.9" fill="none" />

        {nodes.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.4" fill="#FFC107" opacity="0.9" />
        ))}
      </svg>
    );
  }

  return null;
}

function StageHub({ src, alt, eager = false }) {
  return (
    <div className="flt-pr-hub">
      <img
        className="flt-pr-hub-art"
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        {...getImageDimensions(src)}
      />
    </div>
  );
}

function StageNode({ src, alt, pos, eager = false }) {
  return (
    <div className={`flt-pr-node flt-pr-node--${pos}`}>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" {...getImageDimensions(src)} />
    </div>
  );
}

/* --------------------------------------------------------------------------
   SECTION 1: Hero — central professional laptop surrounded by the toolkit
   -------------------------------------------------------------------------- */
const HERO_NODES = [
  { pos: 'tl', src: prTileBrand, alt: 'Personal brand identity mark' },
  { pos: 'tc', src: prTileAnalytics, alt: 'Marketing analytics dashboard' },
  { pos: 'tr', src: prTileEmail, alt: 'Professional email and cloud inbox' },
  { pos: 'ml', src: prTileAi, alt: 'AI productivity workspace' },
  { pos: 'mr', src: prTileCollab, alt: 'Client communication and assistant chat panels' },
  { pos: 'bl', src: prTileBooks, alt: 'Brand guidelines and typography book' },
  { pos: 'bc', src: prTileSop, alt: 'Standard operating procedures checklist' },
  { pos: 'br', src: prTileMobile, alt: 'Professional portfolio on mobile devices' },
];

export function PrHeroIllustration({ className = '' }) {
  return (
    <div className={`flt-pr-hero-illus-wrap ${className}`.trim()}>
      <div className="flt-pr-stage flt-pr-stage--hero">
        <StageEnergy variant="hero" />
        <StageHub
          src={prHeroLaptop}
          alt="Laptop showing a professional profile dashboard beside a business briefcase"
          eager
        />
        {HERO_NODES.map((node) => (
          <StageNode key={node.pos} {...node} eager />
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   SECTION 2: Solution cards — each with its own 3D scene
   -------------------------------------------------------------------------- */
function CardIllus({ src, alt, className = '', contain = false, focus = 'center' }) {
  return (
    <div className={`flt-pr-card-illus-box ${className}`.trim()}>
      <img
        className={`flt-pr-card-img${contain ? ' flt-pr-card-img--contain' : ''}`}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={contain ? undefined : { objectPosition: focus }}
        {...getImageDimensions(src)}
      />
    </div>
  );
}

/* CARD 1: Personal branding */
export function PrBrandingCardIllus({ className = '' }) {
  return (
    <CardIllus
      className={className}
      src={prCardBrand}
      alt="Personal branding setup with a brand logo laptop, colour palette and guidelines"
      focus="18% center"
    />
  );
}

/* CARD 2: Professional website development */
export function PrWebsiteLaptopIllus({ className = '' }) {
  return (
    <CardIllus
      className={className}
      src={prCardWeb}
      alt="Laptop showing a professional website dashboard with floating interface panels"
    />
  );
}

/* CARD 3: Portfolio and profile creation */
export function PrPortfolioCardsIllus({ className = '' }) {
  return (
    <CardIllus
      className={className}
      src={prCardProfile}
      alt="Professional profile card with portrait, signature and premium badge"
    />
  );
}

/* CARD 4: Digital marketing */
export function PrMarketingMegaphoneIllus({ className = '' }) {
  return (
    <CardIllus
      className={className}
      src={prCardMarketing}
      alt="Digital marketing megaphone, targeting screen and campaign laptop"
    />
  );
}

/* CARD 5: Professional email setup */
export function PrEmailCloudIllus({ className = '' }) {
  return (
    <CardIllus
      className={className}
      src={prCardEmail}
      alt="Laptop with a professional email inbox, envelope and cloud mail badge"
      focus="40% center"
    />
  );
}

/* CARD 6: AI productivity tools */
export function PrAiChipIllus({ className = '' }) {
  return (
    <CardIllus
      className={className}
      src={prCardAi}
      alt="Glowing gold AI processor with circuit connections"
    />
  );
}

/* CARD 7: Digital business consulting */
export function PrConsultingChessIllus({ className = '' }) {
  return (
    <CardIllus
      className={className}
      src={prCardConsulting}
      alt="Business consulting checklist clipboard with a golden strategy chess piece"
      contain
    />
  );
}

/* --------------------------------------------------------------------------
   SECTION 3: Connected professional identity ecosystem
   -------------------------------------------------------------------------- */
const ECO_NODES = [
  { pos: 'e1', src: prTileBrand, alt: 'Personal branding identity' },
  { pos: 'e2', src: prTileWebsite, alt: 'Professional website development' },
  { pos: 'e3', src: prCardProfile, alt: 'Portfolio and professional profile' },
  { pos: 'e4', src: prTileAi, alt: 'AI productivity tools' },
  { pos: 'e5', src: prCardMarketing, alt: 'Digital marketing and campaigns' },
  { pos: 'e6', src: prCardEmail, alt: 'Professional email and cloud inbox' },
  { pos: 'e7', src: prCardConsulting, alt: 'Digital business consulting' },
];

export function PrConnectedEcosystemIllus({ className = '' }) {
  return (
    <div className={`flt-pr-eco-illus-wrap ${className}`.trim()}>
      <div className="flt-pr-stage flt-pr-stage--eco">
        <StageEnergy variant="eco" />
        <StageHub
          src={prHeroLaptop}
          alt="Central laptop with a professional profile dashboard on a glowing platform"
        />
        {ECO_NODES.map((node) => (
          <StageNode key={node.pos} {...node} />
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   SECTION 4: Final CTA — consultant in front of a digital globe
   -------------------------------------------------------------------------- */
export function PrFinalGlobeIdentityIllus({ className = '' }) {
  return (
    <div className={`flt-pr-final-art ${className}`.trim()}>
      <img
        className="flt-pr-final-img"
        src={prFinalConsultant}
        alt="Professional consultant presenting beside a glowing digital globe and analytics panels"
        loading="lazy"
        decoding="async"
        width={1200}
        height={670}
      />
    </div>
  );
}
