/**
 * Image artwork for the Faithandlifetech Services main page.
 * Premium realistic 3D orange/gold ecosystem imagery, matching the
 * "Integrated Solutions" reference. Assets are optimized WebP files.
 */

import heroEcosystem from '../../assets/services/services-hero-ecosystem.webp'
import cardWeb from '../../assets/services/services-card-web.webp'
import cardAi from '../../assets/services/services-card-ai.webp'
import cardMarketing from '../../assets/services/services-card-marketing.webp'
import cardBranding from '../../assets/services/services-card-branding.webp'
import cardAutomation from '../../assets/services/services-card-automation.webp'
import cardCloud from '../../assets/services/services-card-cloud.webp'
import visionEcosystem from '../../assets/services/services-vision-ecosystem.webp'
import consultationEcosystem from '../../assets/services/services-consultation-ecosystem.webp'
import processDiscover from '../../assets/services/services-process-discover.webp'
import processPlan from '../../assets/services/services-process-plan.webp'
import processDesign from '../../assets/services/services-process-design.webp'
import processImplement from '../../assets/services/services-process-implement.webp'
import processImprove from '../../assets/services/services-process-improve.webp'
import { getImageDimensions } from '../../utils/imageDimensions'

const PROCESS_IMAGES = {
  discover: processDiscover,
  plan: processPlan,
  design: processDesign,
  implement: processImplement,
  improve: processImprove,
}

export function ServicesHeroEcosystem() {
  return (
    <img
      src={heroEcosystem}
      alt=""
      className="flt-srv-hero-img"
      loading="eager"
      decoding="async"
      width={843}
      height={479}
    />
  )
}

export function SrvWebDevCardIllus() {
  return (
    <img
      src={cardWeb}
      alt=""
      className="flt-srv-card-img"
      loading="lazy"
      decoding="async"
      width={480}
      height={360}
    />
  )
}

export function SrvAiCardIllus() {
  return (
    <img
      src={cardAi}
      alt=""
      className="flt-srv-card-img"
      loading="lazy"
      decoding="async"
      width={480}
      height={360}
    />
  )
}

export function SrvMarketingCardIllus() {
  return (
    <img
      src={cardMarketing}
      alt=""
      className="flt-srv-card-img"
      loading="lazy"
      decoding="async"
      width={480}
      height={360}
    />
  )
}

export function SrvBrandingCardIllus() {
  return (
    <img
      src={cardBranding}
      alt=""
      className="flt-srv-card-img"
      loading="lazy"
      decoding="async"
      width={480}
      height={360}
    />
  )
}

export function SrvAutomationCardIllus() {
  return (
    <img
      src={cardAutomation}
      alt=""
      className="flt-srv-card-img"
      loading="lazy"
      decoding="async"
      width={480}
      height={360}
    />
  )
}

export function SrvCloudSecurityCardIllus() {
  return (
    <img
      src={cardCloud}
      alt=""
      className="flt-srv-card-img"
      loading="lazy"
      decoding="async"
      width={480}
      height={360}
    />
  )
}

export function ConnectedVisionEcosystemIllustration() {
  return (
    <img
      src={visionEcosystem}
      alt=""
      className="flt-srv-vision-img"
      loading="lazy"
      decoding="async"
      width={890}
      height={450}
    />
  )
}

export function ProcessStageIllustration({ stage }) {
  const src = PROCESS_IMAGES[stage] || PROCESS_IMAGES.discover

  return (
    <img
      src={src}
      alt=""
      className="flt-srv-proc-img"
      loading="lazy"
      decoding="async"
      {...getImageDimensions(src)}
    />
  )
}

export function ConsultationEcosystemIllustration() {
  return (
    <img
      src={consultationEcosystem}
      alt=""
      className="flt-srv-cta-img"
      loading="lazy"
      decoding="async"
      width={855}
      height={464}
    />
  )
}
