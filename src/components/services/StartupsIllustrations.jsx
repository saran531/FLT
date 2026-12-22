import suHeroLaunchpad from '../../assets/services/su-hero-launchpad.webp';
import suCardWebdev from '../../assets/services/su-card-webdev.webp';
import suCardBrand from '../../assets/services/su-card-brand.webp';
import suCardEmail from '../../assets/services/su-card-email.webp';
import suCardSeo from '../../assets/services/su-card-seo.webp';
import suCardAi from '../../assets/services/su-card-ai.webp';
import suCardAutomation from '../../assets/services/su-card-automation.webp';
import suCardConsulting from '../../assets/services/su-card-consulting.webp';
import suEcoCenter from '../../assets/services/su-eco-center.webp';
import suFinalFoundation from '../../assets/services/su-final-foundation.webp';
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

export function SuHeroIllustration({ className = '' }) {
  return (
    <ArtImage
      src={suHeroLaunchpad}
      alt="Golden startup launchpad with a rocket lifting off from a glowing brand platform, surrounded by website, brand identity, email, SEO, AI, automation and consulting panels"
      className={className || 'flt-su-hero-art'}
      loading="eager"
    />
  );
}

export function SuWebDevIllus({ className = '' }) {
  return (
    <ArtImage
      src={suCardWebdev}
      alt="Laptop showing a modern startup website with a responsive mobile screen alongside it"
      className={className || 'flt-su-card-art'}
    />
  );
}

export function SuBrandIllus({ className = '' }) {
  return (
    <ArtImage
      src={suCardBrand}
      alt="Brand identity workspace with a logo mark, colour palette swatches, typography sample and growth arrow"
      className={className || 'flt-su-card-art'}
    />
  );
}

export function SuEmailIllus({ className = '' }) {
  return (
    <ArtImage
      src={suCardEmail}
      alt="Large professional email envelope with an at symbol and a cloud representing business email"
      className={className || 'flt-su-card-art'}
    />
  );
}

export function SuSeoIllus({ className = '' }) {
  return (
    <ArtImage
      src={suCardSeo}
      alt="SEO analytics dashboard on a laptop with a magnifying glass, rising chart and marketing megaphone"
      className={className || 'flt-su-card-art'}
    />
  );
}

export function SuAiChipIllus({ className = '' }) {
  return (
    <ArtImage
      src={suCardAi}
      alt="Glowing golden AI microchip representing intelligent productivity tools"
      className={className || 'flt-su-card-art'}
    />
  );
}

export function SuAutomationIllus({ className = '' }) {
  return (
    <ArtImage
      src={suCardAutomation}
      alt="Golden automation gear connected to workflow nodes representing automated business processes"
      className={className || 'flt-su-card-art'}
    />
  );
}

export function SuConsultingIllus({ className = '' }) {
  return (
    <ArtImage
      src={suCardConsulting}
      alt="Digital business setup checklist with a strategy chess pawn representing consulting and planning"
      className={className || 'flt-su-card-art'}
    />
  );
}

export function SuEcoCenterArt({ className = '' }) {
  return (
    <ArtImage
      src={suEcoCenter}
      alt="3D startup rocket launching from a glowing circular platform with the Faithandlifetech emblem"
      className={className || 'flt-su-eco-center-art'}
    />
  );
}

export function SuFinalGlobeRocketIllus({ className = '' }) {
  return (
    <ArtImage
      src={suFinalFoundation}
      alt="Glowing digital globe with a startup rocket, laptop, business email, brand card, AI chip and automation gear on a golden platform"
      className={className || 'flt-su-final-art'}
    />
  );
}
