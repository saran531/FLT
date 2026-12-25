/* eslint-disable react-refresh/only-export-components */
import heroBrand from '../../assets/services/br-hero-brand.webp';
import cardLogo from '../../assets/services/br-card-logo.webp';
import cardGuidelines from '../../assets/services/br-card-guidelines.webp';
import cardCorporate from '../../assets/services/br-card-corporate.webp';
import cardPersonal from '../../assets/services/br-card-personal.webp';
import cardSocial from '../../assets/services/br-card-social.webp';
import cardMarketing from '../../assets/services/br-card-marketing.webp';
import cardPresentations from '../../assets/services/br-card-presentations.webp';
import cardBrochure from '../../assets/services/br-card-brochure.webp';
import cardVisual from '../../assets/services/br-card-visual.webp';
import outcomesCenter from '../../assets/services/br-outcomes-center.webp';
import outcomeConsistent from '../../assets/services/br-outcome-consistent.webp';
import outcomePresentation from '../../assets/services/br-outcome-presentation.webp';
import outcomeRecognition from '../../assets/services/br-outcome-recognition.webp';
import outcomeAudience from '../../assets/services/br-outcome-audience.webp';
import { getImageDimensions } from '../../utils/imageDimensions'

function ArtImage({ src, alt = '', className = '', eager = false }) {
  return (
    <img
      src={src}
      alt={alt}
      className={`flt-br-art ${className}`.trim()}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...getImageDimensions(src)}
    />
  );
}

export function BrandingHeroIllustration({ className = '' }) {
  return (
    <div className={`flt-br-hero-illus-wrap ${className}`.trim()}>
      <ArtImage
        src={heroBrand}
        className="flt-br-hero-img"
        eager
        alt="Brand identity workspace with a logo design, colour palette, brand guidelines book, mug and stationery on a glowing platform"
      />
    </div>
  );
}

export function BrLogoSheetIllus() {
  return (
    <ArtImage
      src={cardLogo}
      className="flt-br-card-img"
      alt="Logo sketch and digital logo design workspace"
    />
  );
}

export function BrGuidelinesBookIllus() {
  return (
    <ArtImage
      src={cardGuidelines}
      className="flt-br-card-img"
      alt="Open brand guidelines book showing typography and colour palette"
    />
  );
}

export function BrCorporateKitIllus() {
  return (
    <ArtImage
      src={cardCorporate}
      className="flt-br-card-img"
      alt="Corporate branding kit with shopping bag, mug, box and business card"
    />
  );
}

export function BrPersonalCardIllus() {
  return (
    <ArtImage
      src={cardPersonal}
      className="flt-br-card-img"
      alt="Personal branding profile card with portrait, signature and crown"
    />
  );
}

export function BrSocialScreensIllus() {
  return (
    <ArtImage
      src={cardSocial}
      className="flt-br-card-img"
      alt="Social media creatives with image and video post previews"
    />
  );
}

export function BrPromoMegaphoneIllus() {
  return (
    <ArtImage
      src={cardMarketing}
      className="flt-br-card-img"
      alt="Golden megaphone and promotional marketing poster"
    />
  );
}

export function BrPresentationsLaptopIllus() {
  return (
    <ArtImage
      src={cardPresentations}
      className="flt-br-card-img"
      alt="Laptop displaying a business presentation with charts"
    />
  );
}

export function BrBrochureOpenIllus() {
  return (
    <ArtImage
      src={cardBrochure}
      className="flt-br-card-img"
      alt="Open corporate profile and brochure with photography and editorial layout"
    />
  );
}

export function BrStandeesIllus() {
  return (
    <ArtImage
      src={cardVisual}
      className="flt-br-card-img"
      alt="Branded promotional standees with consistent visual identity"
    />
  );
}

export function BrOutcomesCenterArt({ className = '' }) {
  return (
    <ArtImage
      src={outcomesCenter}
      className={`flt-br-brand-art ${className}`.trim()}
      alt="Faith and Life Tech brand identity symbol on a glowing golden platform"
    />
  );
}

export const BR_OUTCOME_ICONS = {
  consistent: outcomeConsistent,
  presentation: outcomePresentation,
  recognition: outcomeRecognition,
  audience: outcomeAudience,
};
