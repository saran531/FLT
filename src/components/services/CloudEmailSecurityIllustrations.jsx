/* eslint-disable react-refresh/only-export-components */
import ceHeroCloud from '../../assets/services/ce-hero-cloud.webp';
import ceCardEmail from '../../assets/services/ce-card-email.webp';
import ceCardM365 from '../../assets/services/ce-card-m365.webp';
import ceCardMigration from '../../assets/services/ce-card-migration.webp';
import ceCardWorkspace from '../../assets/services/ce-card-workspace.webp';
import ceCardCollab from '../../assets/services/ce-card-collab.webp';
import ceCardSecurity from '../../assets/services/ce-card-security.webp';
import ceCardEndpoint from '../../assets/services/ce-card-endpoint.webp';
import ceCardSupport from '../../assets/services/ce-card-support.webp';
import ceEcoCloud from '../../assets/services/ce-eco-cloud.webp';
import ceFinalCloudShield from '../../assets/services/ce-final-cloud-shield.webp';
import ceOutcomeCommunication from '../../assets/services/ce-outcome-communication.webp';
import ceOutcomeCollaboration from '../../assets/services/ce-outcome-collaboration.webp';
import ceOutcomeWorkspaces from '../../assets/services/ce-outcome-workspaces.webp';
import ceOutcomeSecurity from '../../assets/services/ce-outcome-security.webp';
import { getImageDimensions } from '../../utils/imageDimensions'

export const CE_OUTCOME_ICONS = [
  { src: ceOutcomeCommunication, alt: 'Golden email envelope representing professional communication' },
  { src: ceOutcomeCollaboration, alt: 'Golden team icon representing improved collaboration' },
  { src: ceOutcomeWorkspaces, alt: 'Golden layered workspace icon representing organised digital workspaces' },
  { src: ceOutcomeSecurity, alt: 'Golden shield with lock representing better-managed technology security' },
];

function ArtImage({ src, alt, className, loading = 'lazy' }) {
  return <img src={src} alt={alt} className={className} loading={loading} decoding="async" {...getImageDimensions(src)} />;
}

export function CeHeroIllustration({ className = '' }) {
  return (
    <ArtImage
      src={ceHeroCloud}
      alt="Secure cloud platform with business email, Microsoft 365 dashboard, servers, calendar and golden security shield"
      className={className}
      loading="eager"
    />
  );
}

export function CeEmailSetupIllus({ className = '' }) {
  return (
    <ArtImage
      src={ceCardEmail}
      alt="Laptop showing a professional business email inbox with envelope and email address symbols"
      className={className}
    />
  );
}

export function CeM365LaptopIllus({ className = '' }) {
  return (
    <ArtImage
      src={ceCardM365}
      alt="Laptop showing a Microsoft 365 style productivity dashboard with configuration gear"
      className={className}
    />
  );
}

export function CeEmailMigrationIllus({ className = '' }) {
  return (
    <ArtImage
      src={ceCardMigration}
      alt="Two email clouds connected by migration arrows"
      className={className}
    />
  );
}

export function CeWorkspaceLaptopIllus({ className = '' }) {
  return (
    <ArtImage
      src={ceCardWorkspace}
      alt="Laptop showing a team collaboration dashboard with digital documents"
      className={className}
    />
  );
}

export function CeCloudCollabDevicesIllus({ className = '' }) {
  return (
    <ArtImage
      src={ceCardCollab}
      alt="Cloud infrastructure connected to laptop, desktop and mobile devices"
      className={className}
    />
  );
}

export function CeEmailSecurityIllus({ className = '' }) {
  return (
    <ArtImage
      src={ceCardSecurity}
      alt="Golden email envelope protected by a shield with a lock"
      className={className}
    />
  );
}

export function CeEndpointSecurityIllus({ className = '' }) {
  return (
    <ArtImage
      src={ceCardEndpoint}
      alt="Multiple endpoint devices protected by a central golden shield with checkmark"
      className={className}
    />
  );
}

export function CeTechSupportIllus({ className = '' }) {
  return (
    <ArtImage
      src={ceCardSupport}
      alt="Laptop with technical support tools and a professional headset"
      className={className}
    />
  );
}

export function CeCloudEcosystemDiagram({ className = '' }) {
  return (
    <ArtImage
      src={ceEcoCloud}
      alt="Connected cloud ecosystem with email, folders, team collaboration, servers and security shield"
      className={className}
    />
  );
}

export function CeFinalCinematicIllus({ className = '' }) {
  return (
    <ArtImage
      src={ceFinalCloudShield}
      alt="Cloud infrastructure with golden security shield, email laptop, servers and collaboration monitor"
      className={className}
    />
  );
}
