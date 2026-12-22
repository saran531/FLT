import inHeroEcosystem from '../../assets/services/in-hero-ecosystem.webp';
import inCardStartups from '../../assets/services/in-card-startups.webp';
import inCardSme from '../../assets/services/in-card-sme.webp';
import inCardProfessionals from '../../assets/services/in-card-professionals.webp';
import inCardEducation from '../../assets/services/in-card-education.webp';
import inCardEnterprises from '../../assets/services/in-card-enterprises.webp';
import inJourneyStrip from '../../assets/services/in-journey-strip.webp';
import inFinalGlobe from '../../assets/services/in-final-globe.webp';
import { getImageDimensions } from '../../utils/imageDimensions'

function ArtImage({ src, alt, className, loading = 'lazy' }) {
  return <img src={src} alt={alt} className={className} loading={loading} decoding="async" {...getImageDimensions(src)} />;
}

export function IndHeroEcosystemIllustration({ logoSrc: _logoSrc, className = '' }) {
  return (
    <div className={`flt-in-hero-illus-wrap ${className}`}>
      <ArtImage
        src={inHeroEcosystem}
        alt="Faithandlifetech emblem at the centre of a golden platform, surrounded by a startup rocket, retail storefront, consultant laptop and briefcase, education campus and corporate buildings"
        className="flt-in-hero-svg-canvas"
        loading="eager"
      />
    </div>
  );
}

export function IndStartupsRocketIllus({ className = '' }) {
  return (
    <ArtImage
      src={inCardStartups}
      alt="Laptop with an innovation lightbulb and a rocket launching from the screen"
      className={className}
    />
  );
}

export function IndSmeStorefrontIllus({ className = '' }) {
  return (
    <ArtImage
      src={inCardSme}
      alt="Retail storefront with trees and a rising analytics dashboard"
      className={className}
    />
  );
}

export function IndProfessionalsLaptopIllus({ className = '' }) {
  return (
    <ArtImage
      src={inCardProfessionals}
      alt="Laptop showing a professional profile with a business briefcase"
      className={className}
    />
  );
}

export function IndEducationCampusIllus({ className = '' }) {
  return (
    <ArtImage
      src={inCardEducation}
      alt="Educational institution building with a graduation cap and digital learning screen"
      className={className}
    />
  );
}

export function IndEnterpriseTowersIllus({ className = '' }) {
  return (
    <ArtImage
      src={inCardEnterprises}
      alt="Modern corporate towers with a cloud infrastructure dashboard"
      className={className}
    />
  );
}

export function IndConnectedEcosystemStrip({ logoSrc: _logoSrc, className = '' }) {
  return (
    <div className={`flt-in-eco-strip-wrap ${className}`}>
      <ArtImage
        src={inJourneyStrip}
        alt="Industry journey from startup and small business through the Faithandlifetech emblem to professional services, education and enterprise"
        className="flt-in-eco-strip-svg"
      />
    </div>
  );
}

export function IndFinalGlobeIllus({ className = '' }) {
  return (
    <ArtImage
      src={inFinalGlobe}
      alt="Glowing digital globe connecting a startup rocket, storefront, business briefcase and graduation cap"
      className={className}
    />
  );
}
