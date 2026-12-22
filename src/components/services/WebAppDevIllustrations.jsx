/**
 * Image artwork for the Website & Application Development page.
 * Realistic premium 3D orange/gold scenes matching the Digital Foundation
 * reference. Assets are optimized WebP files.
 */

import heroImg from '../../assets/services/wd-hero-digital-foundation.webp'
import corporateImg from '../../assets/services/wd-card-corporate.webp'
import wordpressImg from '../../assets/services/wd-card-wordpress.webp'
import ecommerceImg from '../../assets/services/wd-card-ecommerce.webp'
import webappImg from '../../assets/services/wd-card-webapp.webp'
import mobileImg from '../../assets/services/wd-card-mobile.webp'
import redesignImg from '../../assets/services/wd-card-redesign.webp'
import landingImg from '../../assets/services/wd-card-landing.webp'
import integrationImg from '../../assets/services/wd-card-integration.webp'
import outcomesLaptopImg from '../../assets/services/wd-outcomes-laptop.webp'
import outcomePresenceImg from '../../assets/services/wd-outcome-presence.webp'
import outcomeAccessibilityImg from '../../assets/services/wd-outcome-accessibility.webp'
import outcomeEngagementImg from '../../assets/services/wd-outcome-engagement.webp'
import outcomeOpportunitiesImg from '../../assets/services/wd-outcome-opportunities.webp'
import { getImageDimensions } from '../../utils/imageDimensions'

const OUTCOME_ICONS = {
  presence: outcomePresenceImg,
  accessibility: outcomeAccessibilityImg,
  engagement: outcomeEngagementImg,
  opportunities: outcomeOpportunitiesImg,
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

export function WebAppDevHeroIllustration({ className = '' }) {
  return (
    <ArtImage src={heroImg} baseClass="flt-wd-hero-img" className={className} eager />
  )
}

export function WdCorporateMonitorIllus({ className = '' }) {
  return <ArtImage src={corporateImg} baseClass="flt-wd-card-img" className={className} />
}

export function WdWordpressLaptopIllus({ className = '' }) {
  return <ArtImage src={wordpressImg} baseClass="flt-wd-card-img" className={className} />
}

export function WdEcommerceStoreIllus({ className = '' }) {
  return <ArtImage src={ecommerceImg} baseClass="flt-wd-card-img" className={className} />
}

export function WdWebAppLaptopIllus({ className = '' }) {
  return <ArtImage src={webappImg} baseClass="flt-wd-card-img" className={className} />
}

export function WdMobileAppsIllus({ className = '' }) {
  return <ArtImage src={mobileImg} baseClass="flt-wd-card-img" className={className} />
}

export function WdRedesignIllus({ className = '' }) {
  return <ArtImage src={redesignImg} baseClass="flt-wd-card-img" className={className} />
}

export function WdLandingPageIllus({ className = '' }) {
  return <ArtImage src={landingImg} baseClass="flt-wd-card-img" className={className} />
}

export function WdIntegrationGearIllus({ className = '' }) {
  return <ArtImage src={integrationImg} baseClass="flt-wd-card-img" className={className} />
}

export function OutcomesCentralLaptopIllus({ className = '' }) {
  return (
    <ArtImage
      src={outcomesLaptopImg}
      baseClass="flt-wd-outcomes-laptop-img"
      className={className}
    />
  )
}

export function WdOutcomeIcon({ outcome }) {
  const src = OUTCOME_ICONS[outcome] || OUTCOME_ICONS.presence

  return (
    <img
      src={src}
      alt=""
      className="flt-wd-outcome-icon-img"
      loading="lazy"
      decoding="async"
      {...getImageDimensions(src)}
    />
  )
}
