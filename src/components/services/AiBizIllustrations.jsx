/**
 * Image artwork for the AI Business Solutions page.
 * Premium realistic golden 3D scenes matching the approved reference.
 * All assets are optimized WebP files.
 */

import heroImg from '../../assets/services/ai-hero-ecosystem.webp'
import adoptionImg from '../../assets/services/ai-card-adoption.webp'
import workflowsImg from '../../assets/services/ai-card-workflows.webp'
import assistantsImg from '../../assets/services/ai-card-assistants.webp'
import integrationImg from '../../assets/services/ai-card-integration.webp'
import contentImg from '../../assets/services/ai-card-content.webp'
import processImg from '../../assets/services/ai-card-process.webp'
import trainingImg from '../../assets/services/ai-card-training.webp'
import toolsImg from '../../assets/services/ai-card-tools.webp'
import outcomesChipImg from '../../assets/services/ai-outcomes-chip.webp'
import outcomeProductivityImg from '../../assets/services/ai-outcome-productivity.webp'
import outcomeInformationImg from '../../assets/services/ai-outcome-information.webp'
import outcomeRepetitiveImg from '../../assets/services/ai-outcome-repetitive.webp'
import outcomeSmarterImg from '../../assets/services/ai-outcome-smarter.webp'
import finalImg from '../../assets/services/ai-final-ecosystem.webp'
import { getImageDimensions } from '../../utils/imageDimensions'

const OUTCOME_ICONS = {
  productivity: outcomeProductivityImg,
  information: outcomeInformationImg,
  repetitive: outcomeRepetitiveImg,
  smarter: outcomeSmarterImg,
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

export function AiBizHeroIllustration({ className = '' }) {
  return (
    <ArtImage src={heroImg} baseClass="flt-aibiz-hero-img" className={className} eager />
  )
}

export function AiAdoptionIllus({ className = '' }) {
  return <ArtImage src={adoptionImg} baseClass="flt-aibiz-card-img" className={className} />
}

export function AiWorkflowsIllus({ className = '' }) {
  return <ArtImage src={workflowsImg} baseClass="flt-aibiz-card-img" className={className} />
}

export function AiAssistantsIllus({ className = '' }) {
  return <ArtImage src={assistantsImg} baseClass="flt-aibiz-card-img" className={className} />
}

export function AiIntegrationIllus({ className = '' }) {
  return <ArtImage src={integrationImg} baseClass="flt-aibiz-card-img" className={className} />
}

export function AiContentLaptopIllus({ className = '' }) {
  return <ArtImage src={contentImg} baseClass="flt-aibiz-card-img" className={className} />
}

export function AiProcessEnhanceIllus({ className = '' }) {
  return <ArtImage src={processImg} baseClass="flt-aibiz-card-img" className={className} />
}

export function AiTrainingIllus({ className = '' }) {
  return <ArtImage src={trainingImg} baseClass="flt-aibiz-card-img" className={className} />
}

export function AiToolsGuidanceIllus({ className = '' }) {
  return <ArtImage src={toolsImg} baseClass="flt-aibiz-card-img" className={className} />
}

export function AiOutcomesCentralChipIllus({ className = '' }) {
  return (
    <ArtImage
      src={outcomesChipImg}
      baseClass="flt-aibiz-outcomes-chip-img"
      className={className}
    />
  )
}

export function AiOutcomeIcon({ outcome }) {
  const src = OUTCOME_ICONS[outcome] || OUTCOME_ICONS.productivity

  return (
    <img
      src={src}
      alt=""
      className="flt-aibiz-outcome-icon-img"
      loading="lazy"
      decoding="async"
      {...getImageDimensions(src)}
    />
  )
}

export function AiFinalCinematicIllus({ className = '' }) {
  return <ArtImage src={finalImg} baseClass="flt-aibiz-final-img" className={className} />
}
