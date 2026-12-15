import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'

// Keep landing Home page eager for zero-Suspense initial LCP
import Home from '../pages/Home'

// Lazy-load secondary & deep routes into on-demand chunks
const AboutUs = lazy(() => import('../pages/AboutUs/AboutUs'))
const Services = lazy(() => import('../pages/Services/Services'))
const Industries = lazy(() => import('../pages/Industries/Industries'))
const OurWork = lazy(() => import('../pages/OurWork/OurWork'))
const Resources = lazy(() => import('../pages/AboutUs/Resources/Resources'))
const TrainingConsulting = lazy(() => import('../pages/Services/TrainingConsulting'))
const Contact = lazy(() => import('../pages/Contact/Contact'))

const WebsiteApplicationDevelopment = lazy(
  () => import('../pages/Services/WebsiteApplicationDevelopment'),
)
const AiBusinessSolutions = lazy(() => import('../pages/Services/AiBusinessSolutions'))
const DigitalMarketingSeo = lazy(() => import('../pages/Services/DigitalMarketingSeo'))
const BrandingCreativeDesign = lazy(() => import('../pages/Services/BrandingCreativeDesign'))
const BusinessAutomation = lazy(() => import('../pages/Services/BusinessAutomation'))
const CloudEmailSecurity = lazy(() => import('../pages/Services/CloudEmailSecurity'))

const Startups = lazy(() => import('../pages/Industries/Startups'))
const SmallMediumBusinesses = lazy(() => import('../pages/Industries/SmallMediumBusinesses'))
const ProfessionalsConsultants = lazy(
  () => import('../pages/Industries/ProfessionalsConsultants'),
)
const EducationalInstitutions = lazy(
  () => import('../pages/Industries/EducationalInstitutions'),
)
const OrganisationsEnterprises = lazy(
  () => import('../pages/Industries/OrganisationsEnterprises'),
)

const Portfolio = lazy(() => import('../pages/OurWork/Portfolio'))
const CaseStudies = lazy(() => import('../pages/OurWork/CaseStudies'))
const ClientSuccessStories = lazy(() => import('../pages/OurWork/ClientSuccessStories'))
const Testimonials = lazy(() => import('../pages/OurWork/Testimonials'))

const TechnologyInsights = lazy(() => import('../pages/AboutUs/Resources/TechnologyInsights'))
const AiInnovation = lazy(() => import('../pages/AboutUs/Resources/AiInnovation'))
const BusinessGrowth = lazy(() => import('../pages/AboutUs/Resources/BusinessGrowth'))
const GuidesDownloads = lazy(() => import('../pages/AboutUs/Resources/GuidesDownloads'))
const Faqs = lazy(() => import('../pages/AboutUs/Resources/Faqs'))

const Pricing = lazy(() => import('../pages/Additional/Pricing'))
const Careers = lazy(() => import('../pages/Additional/Careers'))
const PartnerWithUs = lazy(() => import('../pages/Additional/PartnerWithUs'))
const RequestConsultation = lazy(() => import('../pages/Additional/RequestConsultation'))

const PrivacyPolicy = lazy(() => import('../pages/Legal/PrivacyPolicy'))
const TermsAndConditions = lazy(() => import('../pages/Legal/TermsAndConditions'))
const CookiePolicy = lazy(() => import('../pages/Legal/CookiePolicy'))
const Disclaimer = lazy(() => import('../pages/Legal/Disclaimer'))
const NotFound = lazy(() => import('../pages/NotFound'))

function RouteFallback() {
  return <div style={{ minHeight: '72vh', backgroundColor: '#151515' }} aria-hidden="true" />
}

function withSuspense(node) {
  return <Suspense fallback={<RouteFallback />}>{node}</Suspense>
}

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* A. Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={withSuspense(<AboutUs />)} />
        <Route path="/services" element={withSuspense(<Services />)} />
        <Route path="/industries" element={withSuspense(<Industries />)} />
        <Route path="/our-work" element={withSuspense(<OurWork />)} />
        <Route path="/resources" element={withSuspense(<Resources />)} />
        <Route path="/training-consulting" element={withSuspense(<TrainingConsulting />)} />
        <Route path="/contact" element={withSuspense(<Contact />)} />

        {/* C. Six Individual Service Pages */}
        <Route
          path="/services/website-application-development"
          element={withSuspense(<WebsiteApplicationDevelopment />)}
        />
        <Route
          path="/services/ai-business-solutions"
          element={withSuspense(<AiBusinessSolutions />)}
        />
        <Route
          path="/services/digital-marketing-seo"
          element={withSuspense(<DigitalMarketingSeo />)}
        />
        <Route
          path="/services/branding-creative-design"
          element={withSuspense(<BrandingCreativeDesign />)}
        />
        <Route
          path="/services/business-automation"
          element={withSuspense(<BusinessAutomation />)}
        />
        <Route
          path="/services/cloud-email-security"
          element={withSuspense(<CloudEmailSecurity />)}
        />

        {/* D. Industries Pages */}
        <Route path="/industries/startups" element={withSuspense(<Startups />)} />
        <Route
          path="/industries/small-medium-businesses"
          element={withSuspense(<SmallMediumBusinesses />)}
        />
        <Route
          path="/industries/professionals-consultants"
          element={withSuspense(<ProfessionalsConsultants />)}
        />
        <Route
          path="/industries/educational-institutions"
          element={withSuspense(<EducationalInstitutions />)}
        />
        <Route
          path="/industries/organisations-enterprises"
          element={withSuspense(<OrganisationsEnterprises />)}
        />

        {/* E. Our Work Pages */}
        <Route path="/our-work/portfolio" element={withSuspense(<Portfolio />)} />
        <Route path="/our-work/case-studies" element={withSuspense(<CaseStudies />)} />
        <Route
          path="/our-work/client-success-stories"
          element={withSuspense(<ClientSuccessStories />)}
        />
        <Route path="/our-work/testimonials" element={withSuspense(<Testimonials />)} />

        {/* F. Resources Pages */}
        <Route
          path="/resources/technology-insights"
          element={withSuspense(<TechnologyInsights />)}
        />
        <Route path="/resources/ai-innovation" element={withSuspense(<AiInnovation />)} />
        <Route path="/resources/business-growth" element={withSuspense(<BusinessGrowth />)} />
        <Route
          path="/resources/guides-downloads"
          element={withSuspense(<GuidesDownloads />)}
        />
        <Route path="/faqs" element={withSuspense(<Faqs />)} />

        {/* H. Additional Pages */}
        <Route path="/pricing" element={withSuspense(<Pricing />)} />
        <Route path="/careers" element={withSuspense(<Careers />)} />
        <Route path="/partner-with-us" element={withSuspense(<PartnerWithUs />)} />
        <Route path="/request-consultation" element={withSuspense(<RequestConsultation />)} />

        {/* I. Legal Pages */}
        <Route path="/privacy-policy" element={withSuspense(<PrivacyPolicy />)} />
        <Route path="/terms-and-conditions" element={withSuspense(<TermsAndConditions />)} />
        <Route path="/cookie-policy" element={withSuspense(<CookiePolicy />)} />
        <Route path="/disclaimer" element={withSuspense(<Disclaimer />)} />

        {/* 404 Catch-all */}
        <Route path="*" element={withSuspense(<NotFound />)} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
