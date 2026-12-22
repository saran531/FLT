import smeStorefront from '../../assets/services/sme-storefront-cutout.webp';
import smeWebdev from '../../assets/services/sme-webdev.webp';
import smeM365 from '../../assets/services/sme-m365.webp';
import smeCardWebdev from '../../assets/services/sme-card-webdev.webp';
import smeCardSeo from '../../assets/services/sme-card-seo.webp';
import smeAi from '../../assets/services/sme-ai.webp';
import smeCardAutomation from '../../assets/services/sme-card-automation.webp';
import smeCardEmail from '../../assets/services/sme-card-email.webp';
import smeCardSop from '../../assets/services/sme-card-sop.webp';
import smeCardBrand from '../../assets/services/sme-card-brand.webp';
import { getImageDimensions } from '../../utils/imageDimensions'

function ArtImage({ src, alt, className = '', loading = 'lazy' }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      {...getImageDimensions(src)}
    />
  );
}

/* ---------------------------------------------------------------
   Composable 3D ecosystem stage
   Central storefront + eight floating solution tiles connected by
   glowing orange/gold energy lines. Shared by the hero, the large
   ecosystem section and the final CTA composition.
   --------------------------------------------------------------- */

const HERO_NODES = [
  {
    pos: 'tl',
    src: smeCardWebdev,
    alt: 'Laptop and mobile screen showing a modern corporate website',
  },
  {
    pos: 'tc',
    src: smeCardSeo,
    alt: 'SEO analytics dashboard with a magnifying glass and rising growth chart',
  },
  {
    pos: 'tr',
    src: smeAi,
    alt: 'Glowing golden AI microchip representing intelligent business technology',
  },
  {
    pos: 'ml',
    src: smeM365,
    alt: 'Laptop displaying a Microsoft-inspired productivity workspace with colourful application tiles',
  },
  {
    pos: 'mr',
    src: smeCardAutomation,
    alt: 'Golden automation gear connected to workflow nodes',
  },
  {
    pos: 'bl',
    src: smeCardEmail,
    alt: 'Professional business email envelope with a secure cloud',
  },
  {
    pos: 'bc',
    src: smeCardSop,
    alt: 'SOP checklist notebook and pen representing documented business processes',
  },
  {
    pos: 'br',
    src: smeCardBrand,
    alt: 'Brand identity workspace with typography, colour palette and creative tools',
  },
];

const FINAL_NODES = [
  {
    pos: 'fl',
    src: smeCardWebdev,
    alt: 'Laptop and mobile screen showing a modern business website',
  },
  {
    pos: 'tr',
    src: smeCardSeo,
    alt: 'Business growth dashboard with rising search visibility bars',
  },
  {
    pos: 'br',
    src: smeM365,
    alt: 'Cloud collaboration workspace with Microsoft-inspired application tiles',
  },
];

function StageAura({ variant }) {
  const isEco = variant === 'eco';
  const isFinal = variant === 'final';

  if (isFinal) {
    return (
      <svg
        className="flt-sm-stage-energy flt-sm-stage-energy--final"
        viewBox="0 0 720 420"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <radialGradient id="smEnergyAura-final" cx="58%" cy="54%" r="48%">
            <stop offset="0%" stopColor="#FFC107" stopOpacity="0.42" />
            <stop offset="52%" stopColor="#FF6B00" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#151515" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="smEnergyLine-final" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF8C00" stopOpacity="0.18" />
            <stop offset="50%" stopColor="#FFC107" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#FF8C00" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        <ellipse cx="420" cy="228" rx="330" ry="188" fill="url(#smEnergyAura-final)" />
        <ellipse cx="420" cy="306" rx="214" ry="46" fill="none" stroke="#FF8C00" strokeOpacity="0.32" strokeWidth="1.4" />
        <ellipse cx="420" cy="306" rx="266" ry="58" fill="none" stroke="#FFC107" strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="4 8" />

        <path d="M312 264 Q232 272 150 278" fill="none" stroke="url(#smEnergyLine-final)" strokeWidth="2.2" />
        <path d="M494 192 Q544 152 574 126" fill="none" stroke="url(#smEnergyLine-final)" strokeWidth="2.2" />
        <path d="M506 262 Q556 292 584 310" fill="none" stroke="url(#smEnergyLine-final)" strokeWidth="2.2" />

        <circle cx="150" cy="278" r="3.4" fill="#FFE08A" />
        <circle cx="576" cy="124" r="3.4" fill="#FFE08A" />
        <circle cx="586" cy="312" r="3.4" fill="#FFE08A" />
      </svg>
    );
  }

  const vbW = isEco ? 1120 : 720;
  const vbH = isEco ? 680 : 560;
  const hubX = isEco ? 560 : 360;
  const hubY = isEco ? 350 : 288;
  const ringY = isEco ? 392 : 322;
  const auraId = `smEnergyAura-${variant}`;
  const lineId = `smEnergyLine-${variant}`;

  const points = isEco
    ? {
        tl: [157, 88],
        tc: [560, 34],
        tr: [963, 95],
        ml: [112, 306],
        mr: [1008, 313],
        bl: [157, 544],
        bc: [560, 626],
        br: [963, 544],
      }
    : {
        tl: [101, 73],
        tc: [360, 39],
        tr: [619, 78],
        ml: [58, 258],
        mr: [662, 263],
        bl: [101, 437],
        bc: [360, 476],
        br: [619, 437],
      };

  const path = (key, fromDx = 0, curveDx = 0) => {
    const [x, y] = points[key];
    return (
      <path
        d={`M${hubX + fromDx} ${hubY - 38} Q${hubX + curveDx} ${(hubY + y) / 2} ${x} ${y}`}
        fill="none"
        stroke={`url(#${lineId})`}
        strokeWidth={isEco ? 2.6 : 2.4}
      />
    );
  };

  return (
    <svg
      className={`flt-sm-stage-energy flt-sm-stage-energy--${variant}`}
      viewBox={`0 0 ${vbW} ${vbH}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={auraId} cx="50%" cy="52%" r="50%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0.4" />
          <stop offset="50%" stopColor="#FF6B00" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#151515" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={lineId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF8C00" stopOpacity="0.16" />
          <stop offset="50%" stopColor="#FFC107" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#FF8C00" stopOpacity="0.16" />
        </linearGradient>
      </defs>

      <ellipse
        cx={hubX}
        cy={ringY - 30}
        rx={isEco ? 470 : 310}
        ry={isEco ? 245 : 172}
        fill={`url(#${auraId})`}
      />

      <ellipse cx={hubX} cy={ringY} rx={isEco ? 300 : 204} ry={isEco ? 76 : 52} fill="none" stroke="#FF8C00" strokeOpacity="0.34" strokeWidth="1.6" />
      <ellipse cx={hubX} cy={ringY} rx={isEco ? 226 : 152} ry={isEco ? 56 : 38} fill="none" stroke="#FFC107" strokeOpacity="0.24" strokeWidth="1.3" />
      <ellipse
        cx={hubX}
        cy={ringY}
        rx={isEco ? 388 : 258}
        ry={isEco ? 100 : 66}
        fill="none"
        stroke="#FFC107"
        strokeOpacity="0.16"
        strokeWidth="1.2"
        strokeDasharray="4 9"
      />

      {path('tl', -46, -150)}
      {path('tc', 0, 0)}
      {path('tr', 46, 150)}
      {path('ml', -62, -120)}
      {path('mr', 62, 120)}
      {path('bl', -46, -140)}
      {path('bc', 0, 0)}
      {path('br', 46, 140)}

      {Object.entries(points).map(([key, [x, y]]) => (
        <circle key={key} cx={x} cy={y} r={isEco ? 4 : 3.3} fill="#FFE08A" fillOpacity="0.92" />
      ))}
    </svg>
  );
}

function EcosystemStage({ variant, nodes, className = '', loading = 'lazy' }) {
  return (
    <div className={`flt-sm-stage flt-sm-stage--${variant} ${className}`.trim()}>
      <StageAura variant={variant} />

      <div className="flt-sm-hub">
        <img
          src={smeStorefront}
          alt="Modern small business storefront with an orange and white striped awning, warm glowing interior and a business analytics display"
          className="flt-sm-hub-art"
          loading={variant === 'hero' ? 'eager' : loading}
          decoding="async"
          width={675}
          height={300}
        />
      </div>

      {nodes.map((node) => (
        <span key={node.pos} className={`flt-sm-node flt-sm-node--${node.pos}`}>
          <img src={node.src} alt={node.alt} loading={variant === 'hero' ? 'eager' : loading} decoding="async" {...getImageDimensions(node.src)} />
        </span>
      ))}
    </div>
  );
}

export function SmHeroIllustration({ className = '' }) {
  return (
    <EcosystemStage
      variant="hero"
      nodes={HERO_NODES}
      className={className}
      loading="eager"
    />
  );
}

/* ---------------------------------------------------------------
   Eight distinct solution card illustrations
   --------------------------------------------------------------- */

export function SmCorpWebIllus({ className = '' }) {
  return (
    <ArtImage
      src={smeWebdev}
      alt="Desktop monitor showing a professional corporate website design with the Faithandlifetech brand, alongside a plant in a bright studio"
      className={className}
    />
  );
}

export function SmSeoIllus({ className = '' }) {
  return (
    <ArtImage
      src={smeCardSeo}
      alt="Laptop showing an SEO analytics dashboard with a magnifying glass, rising search visibility bars and a marketing megaphone"
      className={className}
    />
  );
}

export function SmAiChipIllus({ className = '' }) {
  return (
    <ArtImage
      src={smeAi}
      alt="Glowing golden AI microchip representing AI-enabled business solutions"
      className={className}
    />
  );
}

export function SmAutomationIllus({ className = '' }) {
  return (
    <ArtImage
      src={smeCardAutomation}
      alt="Golden automation gear connected to workflow nodes representing connected business processes"
      className={className}
    />
  );
}

export function SmM365CloudIllus({ className = '' }) {
  return (
    <ArtImage
      src={smeM365}
      alt="Laptop displaying a Microsoft 365-inspired workspace with colourful application tiles for cloud collaboration"
      className={className}
    />
  );
}

export function SmEmailCloudIllus({ className = '' }) {
  return (
    <ArtImage
      src={smeCardEmail}
      alt="Professional business email envelope with an at symbol and a secure cloud for email management"
      className={className}
    />
  );
}

export function SmSopDocIllus({ className = '' }) {
  return (
    <ArtImage
      src={smeCardSop}
      alt="SOP notebook with a process checklist and pen for standard operating procedure development"
      className={className}
    />
  );
}

export function SmBrandingIllus({ className = '' }) {
  return (
    <ArtImage
      src={smeCardBrand}
      alt="Branding workspace with typography, a brand colour palette and creative design tools"
      className={className}
    />
  );
}

/* ---------------------------------------------------------------
   Large connected ecosystem + final CTA composition
   --------------------------------------------------------------- */

export function SmConnectedEcosystemIllus({ className = '' }) {
  return (
    <EcosystemStage
      variant="eco"
      nodes={HERO_NODES}
      className={className}
      loading="lazy"
    />
  );
}

export function SmFinalStorefrontIllus({ className = '' }) {
  return (
    <EcosystemStage
      variant="final"
      nodes={FINAL_NODES}
      className={className}
      loading="lazy"
    />
  );
}
