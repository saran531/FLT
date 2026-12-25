/* eslint-disable react-refresh/only-export-components */
import heroImg from '../../assets/services/ba-hero-automation.webp';
import cardAnalysis from '../../assets/services/ba-card-analysis.webp';
import cardWorkflow from '../../assets/services/ba-card-workflow.webp';
import cardDigitisation from '../../assets/services/ba-card-digitisation.webp';
import cardSop from '../../assets/services/ba-card-sop.webp';
import cardIntegration from '../../assets/services/ba-card-integration.webp';
import cardProductivity from '../../assets/services/ba-card-productivity.webp';
import cardReporting from '../../assets/services/ba-card-reporting.webp';
import cardImprovement from '../../assets/services/ba-card-improvement.webp';
import flowImg from '../../assets/services/ba-flow-stages.webp';
import finalImg from '../../assets/services/ba-final-scene.webp';
import outcomeConsistency from '../../assets/services/ba-outcome-consistency.webp';
import outcomeEffort from '../../assets/services/ba-outcome-effort.webp';
import outcomeVisibility from '../../assets/services/ba-outcome-visibility.webp';
import outcomeProductivity from '../../assets/services/ba-outcome-productivity.webp';
import { getImageDimensions } from '../../utils/imageDimensions'

const ART = {
  hero: {
    src: heroImg,
    alt: 'Golden automation gear with a play button surrounded by workflow, analytics, checklist and document dashboards on a glowing platform',
  },
  analysis: {
    src: cardAnalysis,
    alt: 'Laptop showing a business process flowchart with a magnifying glass for process analysis',
  },
  workflow: {
    src: cardWorkflow,
    alt: 'Connected workflow nodes around a central automation gear',
  },
  digitisation: {
    src: cardDigitisation,
    alt: 'Digital documents moving from paper into a paperless digitisation interface',
  },
  sop: {
    src: cardSop,
    alt: 'Standard operating procedure booklet with a checklist and golden pen',
  },
  integration: {
    src: cardIntegration,
    alt: 'Connected business system blocks integrating through a central platform',
  },
  productivity: {
    src: cardProductivity,
    alt: 'Productivity dashboard with a task checklist and stopwatch on a laptop',
  },
  reporting: {
    src: cardReporting,
    alt: 'Automated reporting laptop with rising performance charts and a notification bell',
  },
  improvement: {
    src: cardImprovement,
    alt: 'Business performance dashboard with analytics and a circular refresh symbol',
  },
  flow: {
    src: flowImg,
    alt: 'Three-stage automation workflow: process documentation, automation engine and automated workflow',
  },
  final: {
    src: finalImg,
    alt: 'Automation gear with checklist, analytics, workflow and document panels on a glowing platform',
  },
};

function ArtImage({ art, className, loading = 'lazy' }) {
  return <img src={art.src} alt={art.alt} className={className} loading={loading} decoding="async" {...getImageDimensions(art.src)} />;
}

export function BaHeroIllustration({ className = '' }) {
  return <ArtImage art={ART.hero} className={className} loading="eager" />;
}

export function BaProcessAnalysisIllus({ className = '' }) {
  return <ArtImage art={ART.analysis} className={className} />;
}

export function BaWorkflowAutoIllus({ className = '' }) {
  return <ArtImage art={ART.workflow} className={className} />;
}

export function BaDigitisationIllus({ className = '' }) {
  return <ArtImage art={ART.digitisation} className={className} />;
}

export function BaSopNotebookIllus({ className = '' }) {
  return <ArtImage art={ART.sop} className={className} />;
}

export function BaSystemIntegrationIllus({ className = '' }) {
  return <ArtImage art={ART.integration} className={className} />;
}

export function BaProductivityLaptopIllus({ className = '' }) {
  return <ArtImage art={ART.productivity} className={className} />;
}

export function BaReportingBellIllus({ className = '' }) {
  return <ArtImage art={ART.reporting} className={className} />;
}

export function BaProcessImproveIllus({ className = '' }) {
  return <ArtImage art={ART.improvement} className={className} />;
}

export function BaProcessFlowDiagram({ className = '' }) {
  return <ArtImage art={ART.flow} className={className} />;
}

export function BaFinalCinematicIllus({ className = '' }) {
  return <ArtImage art={ART.final} className={className} />;
}

export const BA_OUTCOME_ICONS = {
  consistency: {
    src: outcomeConsistency,
    alt: 'Layered process blocks representing better process consistency',
  },
  effort: {
    src: outcomeEffort,
    alt: 'Golden automation gear representing reduced manual effort',
  },
  visibility: {
    src: outcomeVisibility,
    alt: 'Analytics dashboard representing improved operational visibility',
  },
  productivity: {
    src: outcomeProductivity,
    alt: 'Rising productivity graph representing increased productivity',
  },
};
