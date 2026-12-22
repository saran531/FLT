/**
 * Image artwork for the Digital Marketing & SEO page.
 * Premium realistic golden 3D scenes matching the approved reference.
 * All assets are optimized WebP files.
 */

import heroImg from '../../assets/services/dm-hero-ecosystem.webp'
import seoImg from '../../assets/services/dm-card-seo.webp'
import localSeoImg from '../../assets/services/dm-card-local-seo.webp'
import gbpImg from '../../assets/services/dm-card-gbp.webp'
import socialManagementImg from '../../assets/services/dm-card-social-management.webp'
import socialMarketingImg from '../../assets/services/dm-card-social-marketing.webp'
import advertisingImg from '../../assets/services/dm-card-advertising.webp'
import contentImg from '../../assets/services/dm-card-content.webp'
import visibilityImg from '../../assets/services/dm-card-visibility.webp'
import creativesImg from '../../assets/services/dm-card-creatives.webp'
import ecosystemImg from '../../assets/services/dm-ecosystem-connected.webp'
import finalImg from '../../assets/services/dm-final-ecosystem.webp'
import outcomeDiscoverabilityImg from '../../assets/services/dm-outcome-discoverability.webp'
import outcomeBrandImg from '../../assets/services/dm-outcome-brand.webp'
import outcomeAudienceImg from '../../assets/services/dm-outcome-audience.webp'
import outcomeEnquiriesImg from '../../assets/services/dm-outcome-enquiries.webp'
import { getImageDimensions } from '../../utils/imageDimensions'

const OUTCOME_ICONS = {
  discoverability: outcomeDiscoverabilityImg,
  brand: outcomeBrandImg,
  audience: outcomeAudienceImg,
  enquiries: outcomeEnquiriesImg,
}

function ArtImage({ src, baseClass, className = '', eager = false }) {
  return (
    <img
      src={src}
      alt=""
      className={`${baseClass} ${className}`.trim()}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...getImageDimensions(src)}
    />
  )
}

export function DmHeroIllustration({ className = '' }) {
  return <ArtImage src={heroImg} baseClass="flt-dm-hero-img" className={className} eager />
}

export function DmSeoLaptopIllus({ className = '' }) {
  return <ArtImage src={seoImg} baseClass="flt-dm-card-img" className={className} />
}

export function DmLocalMapIllus({ className = '' }) {
  return <ArtImage src={localSeoImg} baseClass="flt-dm-card-img" className={className} />
}

export function DmGbpStoreIllus({ className = '' }) {
  return <ArtImage src={gbpImg} baseClass="flt-dm-card-img" className={className} />
}

export function DmSocialCalendarIllus({ className = '' }) {
  return <ArtImage src={socialManagementImg} baseClass="flt-dm-card-img" className={className} />
}

export function DmMegaphoneNetworkIllus({ className = '' }) {
  return <ArtImage src={socialMarketingImg} baseClass="flt-dm-card-img" className={className} />
}

export function DmAdCampaignIllus({ className = '' }) {
  return <ArtImage src={advertisingImg} baseClass="flt-dm-card-img" className={className} />
}

export function DmContentEditorIllus({ className = '' }) {
  return <ArtImage src={contentImg} baseClass="flt-dm-card-img" className={className} />
}

export function DmVisibilityHubIllus({ className = '' }) {
  return <ArtImage src={visibilityImg} baseClass="flt-dm-card-img" className={className} />
}

export function DmCreativesSuiteIllus({ className = '' }) {
  return <ArtImage src={creativesImg} baseClass="flt-dm-card-img" className={className} />
}

export function DmEcosystemDiagram({ className = '' }) {
  return <ArtImage src={ecosystemImg} baseClass="flt-dm-ecosystem-img" className={className} />
}

export function DmOutcomeIcon({ outcome }) {
  const src = OUTCOME_ICONS[outcome] || OUTCOME_ICONS.discoverability

  return (
    <img
      src={src}
      alt=""
      className="flt-dm-outcome-icon-img"
      loading="lazy"
      decoding="async"
      {...getImageDimensions(src)}
    />
  )
}

export function DmFinalCinematicIllus({ className = '' }) {
  return <ArtImage src={finalImg} baseClass="flt-dm-final-img" className={className} />
}
