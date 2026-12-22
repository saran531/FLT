import edHeroCampus from '../../assets/services/ed-hero-campus.webp';
import edFinalCampus from '../../assets/services/ed-final-campus.webp';
import edCardWebsite from '../../assets/services/ed-card-website.webp';
import edEcoAi from '../../assets/services/ed-eco-ai.webp';
import { getImageDimensions } from '../../utils/imageDimensions'

import edCardBrand from '../../assets/services/br-card-guidelines.webp';
import edCardAi from '../../assets/services/sme-ai.webp';
import edCardWorkshops from '../../assets/services/tc-classroom-experiences.webp';
import edCardLearning from '../../assets/services/tc-final-cta-learning.webp';
import edCardAutomation from '../../assets/services/ba-card-workflow.webp';
import edCardProfDev from '../../assets/resources/faqs-category-training-consulting.webp';

import edTileAi from '../../assets/services/services-card-ai.webp';
import edTileTraining from '../../assets/services/ai-card-training.webp';
import edTileAnalytics from '../../assets/services/dm-card-seo.webp';
import edTilePlatform from '../../assets/services/wd-card-webapp.webp';
import edTileCloud from '../../assets/services/services-card-cloud.webp';
import edTileBrand from '../../assets/services/br-card-logo.webp';
import edTileLibrary from '../../assets/resources/guides-bottom-library.webp';
import edTileClassroom from '../../assets/services/tc-classroom-experiences.webp';

import edEcoWebsite from '../../assets/services/services-card-web.webp';
import edEcoBrand from '../../assets/services/br-card-logo.webp';
import edEcoWorkshops from '../../assets/services/tc-hero-learning.webp';
import edEcoLearning from '../../assets/resources/faqs-bottom-knowledge-book.webp';
import edEcoAutomation from '../../assets/services/services-card-automation.webp';
import edEcoProfDev from '../../assets/resources/guides-bottom-library.webp';

/* --------------------------------------------------------------------------
   Shared 3D stage: central campus hub + floating image tiles + energy lines
   -------------------------------------------------------------------------- */
function StageEnergy({ variant }) {
  if (variant === 'hero') {
    return (
      <svg
        className="flt-ed-stage-energy flt-ed-stage-energy--hero"
        viewBox="0 0 760 600"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <radialGradient id="edHeroAura" cx="50%" cy="55%" r="52%">
            <stop offset="0%" stopColor="#FFB300" stopOpacity="0.34" />
            <stop offset="46%" stopColor="#FF6B00" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FF6B00" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="edHeroLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.12" />
            <stop offset="50%" stopColor="#FFC107" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        <ellipse cx="380" cy="326" rx="348" ry="238" fill="url(#edHeroAura)" />

        {/* Glowing platform under the central campus */}
        <ellipse cx="380" cy="412" rx="190" ry="30" fill="none" stroke="#FF8C00" strokeOpacity="0.55" strokeWidth="1.6" />
        <ellipse cx="380" cy="412" rx="136" ry="18" fill="#FF8C00" fillOpacity="0.09" />
        <ellipse cx="380" cy="412" rx="190" ry="30" fill="none" stroke="#FFC107" strokeOpacity="0.22" strokeWidth="4" />

        {/* Energy connections */}
        <path d="M100 88 C164 158 236 208 308 248" stroke="url(#edHeroLine)" strokeWidth="1.9" fill="none" />
        <path d="M380 52 C380 128 380 182 380 228" stroke="url(#edHeroLine)" strokeWidth="1.9" fill="none" />
        <path d="M660 88 C596 158 524 208 452 248" stroke="url(#edHeroLine)" strokeWidth="1.9" fill="none" />
        <path d="M50 290 C158 298 250 306 308 312" stroke="url(#edHeroLine)" strokeWidth="1.9" fill="none" />
        <path d="M710 300 C602 306 510 310 452 312" stroke="url(#edHeroLine)" strokeWidth="1.9" fill="none" />
        <path d="M100 492 C168 450 240 406 314 370" stroke="url(#edHeroLine)" strokeWidth="1.9" fill="none" />
        <path d="M380 546 C380 492 380 452 380 400" stroke="url(#edHeroLine)" strokeWidth="1.9" fill="none" />
        <path d="M660 492 C592 450 520 406 446 370" stroke="url(#edHeroLine)" strokeWidth="1.9" fill="none" />

        {[
          [100, 88],
          [380, 52],
          [660, 88],
          [50, 290],
          [710, 300],
          [100, 492],
          [380, 546],
          [660, 492],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.4" fill="#FFC107" opacity="0.9" />
        ))}
      </svg>
    );
  }

  if (variant === 'eco') {
    const nodes = [
      [78, 300],
      [213, 110],
      [358, 348],
      [638, 42],
      [851, 112],
      [1018, 232],
      [874, 352],
    ];
    return (
      <svg
        className="flt-ed-stage-energy flt-ed-stage-energy--eco"
        viewBox="0 0 1120 470"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <radialGradient id="edEcoAura" cx="50%" cy="54%" r="52%">
            <stop offset="0%" stopColor="#FFB300" stopOpacity="0.32" />
            <stop offset="48%" stopColor="#FF6B00" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#FF6B00" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="edEcoLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.14" />
            <stop offset="50%" stopColor="#FFC107" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.14" />
          </linearGradient>
        </defs>

        <ellipse cx="560" cy="254" rx="500" ry="206" fill="url(#edEcoAura)" />

        <ellipse cx="560" cy="340" rx="188" ry="28" fill="none" stroke="#FF8C00" strokeOpacity="0.5" strokeWidth="1.6" />
        <ellipse cx="560" cy="340" rx="136" ry="16" fill="#FF8C00" fillOpacity="0.08" />
        <ellipse cx="560" cy="340" rx="188" ry="28" fill="none" stroke="#FFC107" strokeOpacity="0.2" strokeWidth="4" />

        <path d="M78 300 C176 292 286 280 392 258" stroke="url(#edEcoLine)" strokeWidth="1.9" fill="none" />
        <path d="M213 110 C286 148 352 184 416 216" stroke="url(#edEcoLine)" strokeWidth="1.9" fill="none" />
        <path d="M358 348 C396 300 430 258 458 224" stroke="url(#edEcoLine)" strokeWidth="1.9" fill="none" />
        <path d="M638 42 C610 92 586 140 566 184" stroke="url(#edEcoLine)" strokeWidth="1.9" fill="none" />
        <path d="M851 112 C782 152 718 186 660 216" stroke="url(#edEcoLine)" strokeWidth="1.9" fill="none" />
        <path d="M1018 232 C932 238 824 244 700 252" stroke="url(#edEcoLine)" strokeWidth="1.9" fill="none" />
        <path d="M874 352 C808 322 742 292 682 264" stroke="url(#edEcoLine)" strokeWidth="1.9" fill="none" />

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
    <div className="flt-ed-hub">
      <img
        className="flt-ed-hub-art"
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
    <div className={`flt-ed-node flt-ed-node--${pos}`}>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" {...getImageDimensions(src)} />
    </div>
  );
}

/* --------------------------------------------------------------------------
   SECTION 1: Hero — educational campus surrounded by its digital ecosystem
   -------------------------------------------------------------------------- */
const HERO_NODES = [
  { pos: 'tl', src: edTileAi, alt: 'Glowing AI microchip for learning tools' },
  { pos: 'tc', src: edTileTraining, alt: 'Graduation cap, books and digital learning tablet' },
  { pos: 'tr', src: edTileAnalytics, alt: 'Student learning analytics dashboard' },
  { pos: 'ml', src: edTilePlatform, alt: 'Online institutional platform on a laptop' },
  { pos: 'mr', src: edTileCloud, alt: 'Cloud-based education technology' },
  { pos: 'bl', src: edTileBrand, alt: 'Institutional brand identity mark' },
  { pos: 'bc', src: edTileLibrary, alt: 'Digital library and educational resources' },
  { pos: 'br', src: edTileClassroom, alt: 'Smart classroom with instructor and students' },
];

export function EdHeroIllustration({ className = '' }) {
  return (
    <div className={`flt-ed-hero-illus-wrap ${className}`.trim()}>
      <div className="flt-ed-stage flt-ed-stage--hero">
        <StageEnergy variant="hero" />
        <StageHub
          src={edHeroCampus}
          alt="Educational institution building with a graduation cap, campus tree and a laptop showing online learning"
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
function CardIllus({ src, alt, className = '', focus = 'center' }) {
  return (
    <div className={`flt-ed-card-illus-box ${className}`.trim()}>
      <img
        className="flt-ed-card-img"
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: focus }}
        {...getImageDimensions(src)}
      />
    </div>
  );
}

/* CARD 1: Institutional websites */
export function EdWebIllus({ className = '' }) {
  return (
    <CardIllus
      className={className}
      src={edCardWebsite}
      alt="Laptop showing a modern institutional website homepage"
      focus="50% center"
    />
  );
}

/* CARD 2: Digital presence and branding */
export function EdBrandingIllus({ className = '' }) {
  return (
    <CardIllus
      className={className}
      src={edCardBrand}
      alt="Open institutional brand guidelines book with colour palette and typography"
    />
  );
}

/* CARD 3: AI awareness and digital skills training */
export function EdAiCapIllus({ className = '' }) {
  return (
    <CardIllus
      className={className}
      src={edCardAi}
      alt="Glowing gold AI processor on an illuminated platform"
    />
  );
}

/* CARD 4: Technology workshops */
export function EdWorkshopsIllus({ className = '' }) {
  return (
    <CardIllus
      className={className}
      src={edCardWorkshops}
      alt="Instructor leading a technology workshop with learners and a laptop"
    />
  );
}

/* CARD 5: Digital learning solutions */
export function EdDigitalLearningIllus({ className = '' }) {
  return (
    <CardIllus
      className={className}
      src={edCardLearning}
      alt="Laptop with a video learning interface, books and an ideas lightbulb"
      focus="42% center"
    />
  );
}

/* CARD 6: Automation and administrative workflow consulting */
export function EdAutomationIllus({ className = '' }) {
  return (
    <CardIllus
      className={className}
      src={edCardAutomation}
      alt="Automation gear connecting administrative workflow panels"
    />
  );
}

/* CARD 7: Professional development programmes */
export function EdProfDevIllus({ className = '' }) {
  return (
    <CardIllus
      className={className}
      src={edCardProfDev}
      alt="Professional development books with a graduation cap and laptop"
      focus="42% center"
    />
  );
}

/* --------------------------------------------------------------------------
   SECTION 3: Connected educational ecosystem
   -------------------------------------------------------------------------- */
const ECO_NODES = [
  { pos: 'e1', src: edEcoWebsite, alt: 'Institutional website on laptop and mobile' },
  { pos: 'e2', src: edEcoBrand, alt: 'Educational brand identity mark' },
  { pos: 'e3', src: edEcoAi, alt: 'AI skills and learning technology' },
  { pos: 'e4', src: edEcoWorkshops, alt: 'Digital workshop and technology training hub' },
  { pos: 'e5', src: edEcoLearning, alt: 'Digital books and online learning resources' },
  { pos: 'e6', src: edEcoAutomation, alt: 'Automated administrative workflow' },
  { pos: 'e7', src: edEcoProfDev, alt: 'Professional development library' },
];

export function EdConnectedEcosystemIllus({ className = '' }) {
  return (
    <div className={`flt-ed-eco-illus-wrap ${className}`.trim()}>
      <div className="flt-ed-stage flt-ed-stage--eco">
        <StageEnergy variant="eco" />
        <StageHub
          src={edHeroCampus}
          alt="Central educational institution building on a glowing platform"
        />
        {ECO_NODES.map((node) => (
          <StageNode key={node.pos} {...node} />
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   SECTION 4: Final CTA — illuminated campus
   -------------------------------------------------------------------------- */
export function EdFinalCampusIllus({ className = '' }) {
  return (
    <div className={`flt-ed-final-art ${className}`.trim()}>
      <img
        className="flt-ed-final-img"
        src={edFinalCampus}
        alt="Illuminated educational campus building with trees on a glowing platform"
        loading="lazy"
        decoding="async"
        width={1050}
        height={883}
      />
    </div>
  );
}
