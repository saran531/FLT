/**
 * Faithandlifetech - Central SEO / AEO / GEO data.
 *
 * Single source of truth for page titles, meta descriptions, social sharing
 * tags, breadcrumbs and JSON-LD structured data. Used at runtime by the
 * <Seo /> component and at build time by the static prerender script.
 */

import { ROUTE_BREADCRUMBS, getBreadcrumbTrail } from './navigation.js'
import { SERVICES_DATA } from './servicesData.js'
import { INDUSTRIES_DATA } from './industriesData.js'
import { RESOURCE_CATEGORIES } from './resourcesData.js'
import { ALL_FAQS, HOME_FAQS } from './faqsData.js'
import { APPROACH_STEPS } from './approachData.js'
import { COMPANY_OFFICES, COMPANY_CONTACT } from './companyInfo.js'
import { getRouteInsights } from './routeInsightsData.js'

export const SITE_URL = 'https://www.faithandlifetech.com'
export const SITE_NAME = 'Faithandlifetech'
export const SITE_TAGLINE = 'Empowering Businesses. Enriching Lives.'
export const DEFAULT_OG_IMAGE_PATH = '/og-image.jpg'
export const DEFAULT_OG_IMAGE = `${SITE_URL}${DEFAULT_OG_IMAGE_PATH}`
export const DEFAULT_OG_IMAGE_WIDTH = 1200
export const DEFAULT_OG_IMAGE_HEIGHT = 630
export const DEFAULT_OG_IMAGE_ALT = 'Faithandlifetech - Empowering Businesses. Enriching Lives.'

export const ORGANIZATION_DESCRIPTION =
  'Faithandlifetech is a business enablement and digital transformation company helping startups, businesses, professionals, educational institutions and organisations grow through websites and applications, AI solutions, digital marketing, branding, business automation, cloud and email setup, and practical training.'

export const SOCIAL_PROFILES = [
  'https://www.linkedin.com/company/faithandlifetech',
  'https://www.instagram.com/faithandlifetech',
  'https://www.youtube.com/@faithandlifetech',
  'https://www.pinterest.com/faithandlifetech/',
  'https://x.com/faithandlifetech',
]

export const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
export const NOINDEX_ROBOTS = 'noindex, follow'

/**
 * Per-page metadata. Descriptions are written to sit between roughly 120 and
 * 160 characters so search engines display the full summary.
 */
export const PAGE_SEO = {
  '/': {
    title: 'Faithandlifetech | Empowering Businesses. Enriching Lives.',
    description:
      'Faithandlifetech helps businesses grow with web development, AI solutions, SEO, branding, business automation, cloud email and practical training.',
  },
  '/about-us': {
    title: 'About Us | Faithandlifetech | Mission, Vision & Founder',
    description:
      'Learn about Faithandlifetech, founded by JFM R. Gokulnath, and our mission, vision, values and approach to business enablement and digital transformation.',
  },
  '/services': {
    title: 'Services | Faithandlifetech | Web, AI, SEO & Automation',
    description:
      'Explore Faithandlifetech services: website and application development, AI, digital marketing and SEO, branding, business automation, cloud and email security.',
  },
  '/industries': {
    title: 'Industries We Serve | Faithandlifetech | Digital Solutions',
    description:
      'See how Faithandlifetech supports startups, small and medium businesses, professionals, educational institutions and organisations with digital solutions.',
  },
  '/our-work': {
    title: 'Our Work | Portfolio, Case Studies & Results | Faithandlifetech',
    description:
      'Explore Faithandlifetech projects, portfolio, case studies, client success stories and testimonials across websites, AI, marketing, branding and automation.',
  },
  '/resources': {
    title: 'Resources | Guides, Insights & FAQs | Faithandlifetech',
    description:
      'Access Faithandlifetech articles, guides and downloads on technology, AI, business growth, digital marketing and practical business resources.',
  },
  '/training-consulting': {
    title: 'Training & Consulting | Faithandlifetech | Digital Skills',
    description:
      'Practical training and consulting from Faithandlifetech to build digital skills, adopt AI, automate processes and lead technology change with confidence.',
  },
  '/contact': {
    title: 'Contact Us | Faithandlifetech | Kuala Lumpur & Madurai',
    description:
      'Contact Faithandlifetech by email, phone or WhatsApp. Reach our Kuala Lumpur headquarters or Madurai office, or send an enquiry about your project.',
  },
  '/request-consultation': {
    title: 'Request a Consultation | Faithandlifetech',
    description:
      'Request a consultation with Faithandlifetech. Tell us about your business, goals and challenges so we can recommend the right technology solution.',
  },

  // Individual service pages
  '/services/website-application-development': {
    title: 'Website & Application Development | Faithandlifetech',
    description:
      'Professional website and application development from Faithandlifetech: corporate websites, WordPress, e-commerce, web apps, landing pages and maintenance.',
  },
  '/services/ai-business-solutions': {
    title: 'AI Business Solutions & Consulting | Faithandlifetech',
    description:
      'AI solutions from Faithandlifetech: adoption consulting, intelligent assistants, workflow automation, AI integration and practical AI awareness training.',
  },
  '/services/digital-marketing-seo': {
    title: 'Digital Marketing & SEO Services | Faithandlifetech',
    description:
      'Digital marketing and SEO from Faithandlifetech: search engine optimisation, local SEO, Google Business Profile optimisation, social media and campaigns.',
  },
  '/services/branding-creative-design': {
    title: 'Branding & Creative Design Services | Faithandlifetech',
    description:
      'Branding and creative design from Faithandlifetech: logo design, brand identity, brand guidelines, social media creatives, corporate profiles and presentations.',
  },
  '/services/business-automation': {
    title: 'Business Automation Services | Faithandlifetech',
    description:
      'Business automation from Faithandlifetech: process analysis, workflow automation, system integration, SOP development, reporting and productivity solutions.',
  },
  '/services/cloud-email-security': {
    title: 'Cloud, Email & Security Solutions | Faithandlifetech',
    description:
      'Cloud, email and security from Faithandlifetech: business email setup, Microsoft 365, Google Workspace, migration, collaboration and endpoint security.',
  },

  // Industry pages
  '/industries/startups': {
    title: 'Digital Solutions for Startups & Entrepreneurs | Faithandlifetech',
    description:
      'Digital solutions for startups from Faithandlifetech: websites, logo and brand identity, business email, SEO, AI productivity tools and automation support.',
  },
  '/industries/small-medium-businesses': {
    title: 'Small & Medium Business Solutions | Faithandlifetech',
    description:
      'For small and medium businesses, Faithandlifetech offers websites, SEO, AI, workflow automation, Microsoft 365, professional email, SOP and branding support.',
  },
  '/industries/professionals-consultants': {
    title: 'Solutions for Professionals & Consultants | Faithandlifetech',
    description:
      'Helping professionals and consultants build credibility with personal branding, professional websites, portfolios, digital marketing, email and AI tools.',
  },
  '/industries/educational-institutions': {
    title: 'Educational Institution Digital Solutions | Faithandlifetech',
    description:
      'Digital solutions for educational institutions: institutional websites, branding, AI awareness and digital skills training, workshops and automation consulting.',
  },
  '/industries/organisations-enterprises': {
    title: 'Organisations & Enterprises Solutions | Faithandlifetech',
    description:
      'Enterprise digital transformation from Faithandlifetech: corporate platforms, AI adoption, workflow automation, process consulting and cloud collaboration.',
  },

  // Our work pages
  '/our-work/portfolio': {
    title: 'Our Portfolio | Digital Projects by Faithandlifetech',
    description:
      'View Faithandlifetech portfolio examples across website development, AI and automation, digital marketing, branding and cloud and security projects.',
  },
  '/our-work/case-studies': {
    title: 'Case Studies | Faithandlifetech',
    description:
      'Read Faithandlifetech case studies describing client challenges, the solutions delivered and the measurable results achieved across industries.',
  },
  '/our-work/client-success-stories': {
    title: 'Client Success Stories | Faithandlifetech',
    description:
      'Discover how Faithandlifetech clients used websites, AI, automation, marketing and cloud solutions to improve operations and grow their businesses.',
  },
  '/our-work/testimonials': {
    title: 'Client Testimonials | Faithandlifetech',
    description:
      'Read client feedback and testimonials about working with Faithandlifetech on websites, AI solutions, digital marketing, branding and business automation.',
  },

  // Resource pages
  '/resources/technology-insights': {
    title: 'Technology Insights | Faithandlifetech',
    description:
      'Technology insights from Faithandlifetech on digital tools, Microsoft 365, Google Workspace, websites, cloud, cybersecurity and digital transformation.',
  },
  '/resources/ai-innovation': {
    title: 'AI & Innovation Insights | Faithandlifetech',
    description:
      'AI and innovation insights from Faithandlifetech: generative AI, practical AI tools for startups and SMEs, AI productivity, automation and responsible adoption.',
  },
  '/resources/business-growth': {
    title: 'Business Growth Insights | Faithandlifetech',
    description:
      'Business growth articles from Faithandlifetech on entrepreneurship, business strategy, branding, marketing, customer engagement, SOPs and process improvement.',
  },
  '/resources/guides-downloads': {
    title: 'Guides & Downloads | Faithandlifetech',
    description:
      'Download practical guides, checklists and templates from Faithandlifetech for website planning, startup digital readiness, email setup, AI adoption and SOPs.',
  },
  '/faqs': {
    title: 'FAQs | Answers About Our Services | Faithandlifetech',
    description:
      'Find answers to common questions about Faithandlifetech services, websites, AI, SEO, branding, automation, cloud email, training, timelines and support.',
  },

  // Placeholder pages (kept accessible but excluded from search)
  '/pricing': {
    title: 'Pricing & Engagement Models | Faithandlifetech',
    description:
      'Pricing and engagement models for Faithandlifetech services. Contact us for a tailored proposal based on your business goals and project scope.',
    noindex: true,
  },
  '/careers': {
    title: 'Careers | Faithandlifetech',
    description:
      'Explore career opportunities with Faithandlifetech. Contact our team to share your experience and interest in business, technology and digital transformation.',
    noindex: true,
  },
  '/partner-with-us': {
    title: 'Partner With Us | Faithandlifetech',
    description:
      'Partner with Faithandlifetech to deliver technology, AI, marketing and automation solutions to businesses. Contact us to discuss collaboration opportunities.',
    noindex: true,
  },

  // Legal pages
  '/privacy-policy': {
    title: 'Privacy Policy | Faithandlifetech',
    description:
      'Read the Faithandlifetech privacy policy to understand how personal information is collected, used, stored and protected across our website and services.',
  },
  '/terms-and-conditions': {
    title: 'Terms & Conditions | Faithandlifetech',
    description:
      'Read the Faithandlifetech terms and conditions governing use of our website, digital resources, enquiry forms and professional services.',
  },
  '/cookie-policy': {
    title: 'Cookie Policy | Faithandlifetech',
    description:
      'Read the Faithandlifetech cookie policy to learn how cookies and local storage are used and how you can manage your browser preferences.',
  },
  '/disclaimer': {
    title: 'Disclaimer | Faithandlifetech',
    description:
      'Read the Faithandlifetech website disclaimer on the scope, purpose and limits of information, technology capabilities and advisory content on this site.',
  },
}

export const SITEMAP_ROUTES = Object.keys(PAGE_SEO).filter((route) => !PAGE_SEO[route].noindex)

export function normalizeSeoPath(pathname = '/') {
  if (!pathname || pathname === '/') return '/'
  const clean = pathname.split('?')[0].split('#')[0]
  const withSlash = clean.startsWith('/') ? clean : `/${clean}`
  return withSlash.replace(/\/+$/, '') || '/'
}

export function absoluteUrl(pathname = '/') {
  const path = normalizeSeoPath(pathname)
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
}

export function getPageSeo(pathname = '/') {
  const route = normalizeSeoPath(pathname)
  const entry = PAGE_SEO[route]
  if (entry) {
    return {
      route,
      ...entry,
      canonical: absoluteUrl(route),
      image: DEFAULT_OG_IMAGE,
      imageWidth: DEFAULT_OG_IMAGE_WIDTH,
      imageHeight: DEFAULT_OG_IMAGE_HEIGHT,
      imageAlt: DEFAULT_OG_IMAGE_ALT,
      robots: entry.noindex ? NOINDEX_ROBOTS : DEFAULT_ROBOTS,
    }
  }

  return {
    route,
    title: 'Page Not Found | Faithandlifetech',
    description:
      'The page you requested could not be found. Explore Faithandlifetech services, resources and contact options to find what you need.',
    canonical: absoluteUrl(route),
    image: DEFAULT_OG_IMAGE,
    imageWidth: DEFAULT_OG_IMAGE_WIDTH,
    imageHeight: DEFAULT_OG_IMAGE_HEIGHT,
    imageAlt: DEFAULT_OG_IMAGE_ALT,
    robots: 'noindex, follow',
    noindex: true,
  }
}

function postalAddress(office) {
  const s = office.structured
  return {
    '@type': 'PostalAddress',
    streetAddress: `${s.buildingNo}, ${s.locality}`,
    addressLocality: s.city,
    addressRegion: s.state,
    postalCode: s.pinCode,
    addressCountry: s.country === 'Malaysia' ? 'MY' : 'IN',
  }
}

function placeNode(office, idSuffix) {
  return {
    '@type': 'Place',
    '@id': `${SITE_URL}/#${idSuffix}`,
    name: `${office.label} - ${office.city}, ${office.country}`,
    address: postalAddress(office),
    geo: {
      '@type': 'GeoCoordinates',
      latitude: office.coordinates.lat,
      longitude: office.coordinates.lng,
    },
  }
}

export function getOrganizationNode() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: 'Faith and Life Tech',
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      '@id': `${SITE_URL}/#logo`,
      url: `${SITE_URL}/logo.webp`,
      contentUrl: `${SITE_URL}/logo.webp`,
      width: 512,
      height: 512,
      caption: SITE_NAME,
    },
    image: { '@id': `${SITE_URL}/#logo` },
    description: ORGANIZATION_DESCRIPTION,
    slogan: SITE_TAGLINE,
    email: COMPANY_CONTACT.email,
    telephone: '+91-75300-64066',
    founder: {
      '@type': 'Person',
      '@id': `${SITE_URL}/about-us#founder`,
      name: 'JFM R. Gokulnath',
      jobTitle: 'Founder',
      url: `${SITE_URL}/about-us`,
    },
    sameAs: SOCIAL_PROFILES,
    address: postalAddress(COMPANY_OFFICES.malaysia),
    location: [
      placeNode(COMPANY_OFFICES.malaysia, 'office-malaysia'),
      placeNode(COMPANY_OFFICES.india, 'office-india'),
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        email: COMPANY_CONTACT.email,
        telephone: '+91-75300-64066',
        url: `${SITE_URL}/contact`,
        areaServed: 'Worldwide',
        availableLanguage: ['English'],
      },
    ],
    knowsAbout: [
      'Website and application development',
      'Artificial intelligence for business',
      'Digital marketing and search engine optimisation',
      'Branding and creative design',
      'Business process automation',
      'Cloud, email and security solutions',
      'Corporate training and business consulting',
    ],
  }
}

export function getWebSiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description: ORGANIZATION_DESCRIPTION,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
    copyrightYear: 2026,
    copyrightHolder: { '@id': `${SITE_URL}/#organization` },
  }
}

export function getSiteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [getOrganizationNode(), getWebSiteNode()],
  }
}

function getBreadcrumbNode(route) {
  const trail = ROUTE_BREADCRUMBS[route] || getBreadcrumbTrail(route)
  if (!trail.length) return null
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(route)}#breadcrumb`,
    itemListElement: trail.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      item: absoluteUrl(crumb.path),
    })),
  }
}

function getFaqNode(faqs, id, url) {
  return {
    '@type': 'FAQPage',
    '@id': id,
    url,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  }
}

function getHowToNode() {
  return {
    '@type': 'HowTo',
    '@id': `${SITE_URL}/#approach`,
    name: 'How Faithandlifetech approaches a digital transformation project',
    description:
      'Faithandlifetech follows a five-stage approach to plan, build and improve technology solutions for businesses.',
    step: APPROACH_STEPS.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title,
      text: step.description,
      url: `${SITE_URL}/#approach`,
    })),
  }
}

function getServiceNode(service, route) {
  const url = absoluteUrl(route)
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.description.replace(/\s*\n+\s*/g, ' ').trim(),
    url,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: { '@type': 'Place', name: 'Worldwide' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.title} Deliverables`,
      itemListElement: service.offerings.map((offering, index) => ({
        '@type': 'Offer',
        position: index + 1,
        itemOffered: {
          '@type': 'Service',
          name: offering.replace(/\.$/, ''),
        },
      })),
    },
  }
}

function getItemListNode(name, items) {
  return {
    '@type': 'ItemList',
    name,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  }
}

/**
 * Build the JSON-LD graph for a single route.
 * Site-wide Organization + WebSite nodes live in the layout document, so this
 * graph focuses on the page, breadcrumbs and page-specific entities.
 */
export function getPageGraph(pathname = '/') {
  const meta = getPageSeo(pathname)
  const route = meta.route
  const url = meta.canonical
  const graph = []

  const pageType =
    route === '/about-us'
      ? 'AboutPage'
      : route === '/contact'
        ? 'ContactPage'
        : route === '/faqs'
          ? 'FAQPage'
          : route === '/our-work' || route === '/services' || route === '/industries' || route === '/resources'
            ? 'CollectionPage'
            : 'WebPage'

  const webPage = {
    '@type': pageType === 'FAQPage' ? 'WebPage' : pageType,
    '@id': `${url}#webpage`,
    url,
    name: meta.title,
    description: meta.description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: DEFAULT_OG_IMAGE,
      width: DEFAULT_OG_IMAGE_WIDTH,
      height: DEFAULT_OG_IMAGE_HEIGHT,
    },
  }

  if (route !== '/') {
    const breadcrumb = getBreadcrumbNode(route)
    if (breadcrumb) {
      graph.push(breadcrumb)
      webPage.breadcrumb = { '@id': breadcrumb['@id'] }
    }
  }

  if (route === '/') {
    webPage.speakable = {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.flt-hero-lead', '.flt-faq-answer'],
    }
    graph.push(webPage)
    graph.push(getHowToNode())
    graph.push(getFaqNode(HOME_FAQS, `${url}#faq`, url))
    webPage.hasPart = [
      { '@id': `${url}#approach` },
      { '@id': `${url}#faq` },
    ]
  } else if (route === '/faqs') {
    graph.push(webPage)
    const faqId = `${url}#faq`
    graph.push(getFaqNode(ALL_FAQS, faqId, url))
    webPage.hasPart = [{ '@id': faqId }]
  } else if (route === '/about-us') {
    webPage.mainEntity = { '@id': `${SITE_URL}/about-us#founder` }
    graph.push(webPage)
    graph.push({
      '@type': 'Person',
      '@id': `${SITE_URL}/about-us#founder`,
      name: 'JFM R. Gokulnath',
      jobTitle: 'Founder',
      url,
      worksFor: { '@id': `${SITE_URL}/#organization` },
      description:
        'JFM R. Gokulnath is an entrepreneur, business process automation consultant and technology enabler with experience in banking, business operations, entrepreneurship and training.',
      knowsAbout: ['Business process automation', 'Banking', 'Business operations', 'Technology adoption', 'Training'],
    })
  } else if (route.startsWith('/services/')) {
    const service = SERVICES_DATA.find((item) => item.route === route)
    if (service) {
      graph.push(webPage)
      const serviceNode = getServiceNode(service, route)
      graph.push(serviceNode)
      webPage.mainEntity = { '@id': serviceNode['@id'] }
    } else {
      graph.push(webPage)
    }
  } else if (route === '/services') {
    graph.push(webPage)
    graph.push(
      getItemListNode(
        'Faithandlifetech Services',
        SERVICES_DATA.map((service) => ({ name: service.title, url: absoluteUrl(service.route) })),
      ),
    )
  } else if (route === '/industries') {
    graph.push(webPage)
    graph.push(
      getItemListNode(
        'Industries Served by Faithandlifetech',
        INDUSTRIES_DATA.map((industry) => ({ name: industry.title, url: absoluteUrl(industry.route) })),
      ),
    )
  } else if (route === '/resources') {
    graph.push(webPage)
    graph.push(
      getItemListNode(
        'Faithandlifetech Resources',
        RESOURCE_CATEGORIES.map((category) => ({ name: category.title, url: absoluteUrl(category.route) })),
      ),
    )
  } else if (route === '/training-consulting') {
    graph.push(webPage)
    const trainingNode = {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: 'Training & Consulting',
      serviceType: 'Corporate Training and Business Consulting',
      description:
        'Practical technology training and business consulting covering AI awareness, digital productivity tools, business technology, digital marketing, process automation and emerging technology.',
      url,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: { '@type': 'Place', name: 'Worldwide' },
    }
    graph.push(trainingNode)
    webPage.mainEntity = { '@id': trainingNode['@id'] }
  } else {
    graph.push(webPage)
  }

  if (route !== '/') {
    const routeInsights = getRouteInsights(route)
    if (routeInsights) {
      webPage.speakable = {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.flt-route-insights-intro', '.flt-route-insights-answer'],
      }
      if (route !== '/faqs') {
        const routeFaqId = `${url}#route-faq`
        graph.push(getFaqNode(routeInsights.questions, routeFaqId, url))
        webPage.hasPart = [...(webPage.hasPart || []), { '@id': routeFaqId }]
      }
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}

export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
