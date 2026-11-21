import { Routes, Route } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'

// A. Main Pages
import Home from '../pages/Home'
import AboutUs from '../pages/AboutUs/AboutUs'
import Services from '../pages/Services/Services'
import Industries from '../pages/Industries/Industries'
import OurWork from '../pages/OurWork/OurWork'
import Resources from '../pages/AboutUs/Resources/Resources'
import TrainingConsulting from '../pages/Services/TrainingConsulting'
import Contact from '../pages/Contact/Contact'

// C. Individual Service Pages
import WebsiteApplicationDevelopment from '../pages/Services/WebsiteApplicationDevelopment'
import AiBusinessSolutions from '../pages/Services/AiBusinessSolutions'
import DigitalMarketingSeo from '../pages/Services/DigitalMarketingSeo'
import BrandingCreativeDesign from '../pages/Services/BrandingCreativeDesign'
import BusinessAutomation from '../pages/Services/BusinessAutomation'
import CloudEmailSecurity from '../pages/Services/CloudEmailSecurity'

// D. Industries Pages
import Startups from '../pages/Industries/Startups'
import SmallMediumBusinesses from '../pages/Industries/SmallMediumBusinesses'
import ProfessionalsConsultants from '../pages/Industries/ProfessionalsConsultants'
import EducationalInstitutions from '../pages/Industries/EducationalInstitutions'
import OrganisationsEnterprises from '../pages/Industries/OrganisationsEnterprises'

// E. Our Work Pages
import Portfolio from '../pages/OurWork/Portfolio'
import CaseStudies from '../pages/OurWork/CaseStudies'
import ClientSuccessStories from '../pages/OurWork/ClientSuccessStories'
import Testimonials from '../pages/OurWork/Testimonials'

// F. Resources Pages
import TechnologyInsights from '../pages/AboutUs/Resources/TechnologyInsights'
import AiInnovation from '../pages/AboutUs/Resources/AiInnovation'
import BusinessGrowth from '../pages/AboutUs/Resources/BusinessGrowth'
import GuidesDownloads from '../pages/AboutUs/Resources/GuidesDownloads'
import Faqs from '../pages/AboutUs/Resources/Faqs'

// H. Additional Pages
import Pricing from '../pages/Additional/Pricing'
import Careers from '../pages/Additional/Careers'
import PartnerWithUs from '../pages/Additional/PartnerWithUs'
import RequestConsultation from '../pages/Additional/RequestConsultation'

// I. Legal & Fallback Pages
import PrivacyPolicy from '../pages/Legal/PrivacyPolicy'
import TermsAndConditions from '../pages/Legal/TermsAndConditions'
import CookiePolicy from '../pages/Legal/CookiePolicy'
import Disclaimer from '../pages/Legal/Disclaimer'
import Sitemap from '../pages/Legal/Sitemap'
import NotFound from '../pages/NotFound'

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* A. Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/services" element={<Services />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/our-work" element={<OurWork />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/training-consulting" element={<TrainingConsulting />} />
        <Route path="/contact" element={<Contact />} />

        {/* C. Six Individual Service Pages */}
        <Route
          path="/services/website-application-development"
          element={<WebsiteApplicationDevelopment />}
        />
        <Route path="/services/ai-business-solutions" element={<AiBusinessSolutions />} />
        <Route path="/services/digital-marketing-seo" element={<DigitalMarketingSeo />} />
        <Route
          path="/services/branding-creative-design"
          element={<BrandingCreativeDesign />}
        />
        <Route path="/services/business-automation" element={<BusinessAutomation />} />
        <Route path="/services/cloud-email-security" element={<CloudEmailSecurity />} />

        {/* D. Industries Pages */}
        <Route path="/industries/startups" element={<Startups />} />
        <Route
          path="/industries/small-medium-businesses"
          element={<SmallMediumBusinesses />}
        />
        <Route
          path="/industries/professionals-consultants"
          element={<ProfessionalsConsultants />}
        />
        <Route
          path="/industries/educational-institutions"
          element={<EducationalInstitutions />}
        />
        <Route
          path="/industries/organisations-enterprises"
          element={<OrganisationsEnterprises />}
        />

        {/* E. Our Work Pages */}
        <Route path="/our-work/portfolio" element={<Portfolio />} />
        <Route path="/our-work/case-studies" element={<CaseStudies />} />
        <Route
          path="/our-work/client-success-stories"
          element={<ClientSuccessStories />}
        />
        <Route path="/our-work/testimonials" element={<Testimonials />} />

        {/* F. Resources Pages */}
        <Route path="/resources/technology-insights" element={<TechnologyInsights />} />
        <Route path="/resources/ai-innovation" element={<AiInnovation />} />
        <Route path="/resources/business-growth" element={<BusinessGrowth />} />
        <Route path="/resources/guides-downloads" element={<GuidesDownloads />} />
        <Route path="/faqs" element={<Faqs />} />

        {/* H. Additional Pages */}
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/partner-with-us" element={<PartnerWithUs />} />
        <Route path="/request-consultation" element={<RequestConsultation />} />

        {/* I. Legal Pages */}
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="/cookie-policy" element={<CookiePolicy />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
        <Route path="/sitemap" element={<Sitemap />} />

        {/* 404 Catch-all */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes

