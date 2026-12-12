export const MAIN_NAV_ITEMS = [
  {
    label: 'Home',
    path: '/',
    end: true,
  },
  {
    label: 'About Us',
    path: '/about-us',
    matchPaths: ['/about-us', '/resources', '/faqs'],
    dropdown: [
      {
        label: 'Resources',
        path: '/resources',
        matchPaths: ['/resources', '/faqs'],
        submenu: [
          {
            label: 'Technology Insights',
            path: '/resources/technology-insights',
          },
          {
            label: 'AI & Innovation',
            path: '/resources/ai-innovation',
          },
          {
            label: 'Business Growth',
            path: '/resources/business-growth',
          },
          {
            label: 'Guides & Downloads',
            path: '/resources/guides-downloads',
          },
          {
            label: 'FAQs',
            path: '/faqs',
          },
        ],
      },
    ],
  },
  {
    label: 'Services',
    path: '/services',
    matchPaths: ['/services', '/training-consulting'],
    dropdown: [
      {
        label: 'Website & Application Development',
        path: '/services/website-application-development',
      },
      {
        label: 'AI Business Solutions',
        path: '/services/ai-business-solutions',
      },
      {
        label: 'Digital Marketing & SEO',
        path: '/services/digital-marketing-seo',
      },
      {
        label: 'Branding & Creative Design',
        path: '/services/branding-creative-design',
      },
      {
        label: 'Business Automation',
        path: '/services/business-automation',
      },
      {
        label: 'Cloud, Email & Security Solutions',
        path: '/services/cloud-email-security',
      },
      {
        label: 'Training & Consulting',
        path: '/training-consulting',
      },
    ],
  },
  {
    label: 'Industries',
    path: '/industries',
    matchPaths: ['/industries'],
    dropdown: [
      {
        label: 'Startups & Entrepreneurs',
        path: '/industries/startups',
      },
      {
        label: 'Small & Medium Businesses',
        path: '/industries/small-medium-businesses',
      },
      {
        label: 'Professionals & Consultants',
        path: '/industries/professionals-consultants',
      },
      {
        label: 'Educational Institutions',
        path: '/industries/educational-institutions',
      },
      {
        label: 'Organisations & Enterprises',
        path: '/industries/organisations-enterprises',
      },
    ],
  },
  {
    label: 'Our Work',
    path: '/our-work',
    matchPaths: ['/our-work'],
  },
  {
    label: 'Contact',
    path: '/contact',
    matchPaths: ['/contact'],
  },
]

export const FOOTER_QUICK_LINKS = [
  { label: 'Home', path: '/', end: true },
  { label: 'About Us', path: '/about-us' },
  { label: 'Our Work', path: '/our-work' },
  { label: 'Contact', path: '/contact' },
]

export const FOOTER_SERVICE_LINKS = [
  {
    label: 'Website & Application Development',
    path: '/services/website-application-development',
  },
  {
    label: 'AI Business Solutions',
    path: '/services/ai-business-solutions',
  },
  {
    label: 'Digital Marketing & SEO',
    path: '/services/digital-marketing-seo',
  },
  {
    label: 'Branding & Creative Design',
    path: '/services/branding-creative-design',
  },
  {
    label: 'Business Automation',
    path: '/services/business-automation',
  },
  {
    label: 'Cloud, Email & Security Solutions',
    path: '/services/cloud-email-security',
  },
]

export const FOOTER_LEGAL_LINKS = [
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Terms & Conditions', path: '/terms-and-conditions' },
  { label: 'Cookie Policy', path: '/cookie-policy' },
  { label: 'Disclaimer', path: '/disclaimer' },
]

export const FOOTER_EXPLORE_LINKS = [
  { label: 'Industries', path: '/industries', matchPaths: ['/industries'] },
  { label: 'Resources', path: '/resources', matchPaths: ['/resources', '/faqs'] },
  { label: 'Training & Consulting', path: '/training-consulting' },
  { label: 'Request a Consultation', path: '/request-consultation' },
]

export const FOOTER_COMPANY_LINKS = [
  { label: 'Home', path: '/', end: true },
  { label: 'About Us', path: '/about-us', matchPaths: ['/about-us', '/resources', '/faqs'] },
  { label: 'Our Work', path: '/our-work', matchPaths: ['/our-work'] },
  { label: 'Contact', path: '/contact', matchPaths: ['/contact'] },
]

export const WHATSAPP_URL = 'https://wa.me/917530064066'

export function normalizeRoutePath(pathname = '/') {
  if (!pathname || pathname === '/') return '/'
  return pathname.replace(/\/+$/, '') || '/'
}

export function isNavPathActive(pathname, item) {
  const current = normalizeRoutePath(pathname)
  if (!item) return false

  if (item.end) {
    return current === normalizeRoutePath(item.path)
  }

  if (item.matchPaths?.length) {
    return item.matchPaths.some((prefix) => {
      const normalizedPrefix = normalizeRoutePath(prefix)
      return current === normalizedPrefix || current.startsWith(`${normalizedPrefix}/`)
    })
  }

  const target = normalizeRoutePath(item.path)
  return current === target || (target !== '/' && current.startsWith(`${target}/`))
}

export function isExactPath(pathname, targetPath) {
  return normalizeRoutePath(pathname) === normalizeRoutePath(targetPath)
}

const HOME_CRUMB = { label: 'Home', path: '/' }

export const ROUTE_BREADCRUMBS = {
  '/': [HOME_CRUMB],
  '/about-us': [HOME_CRUMB, { label: 'About Us', path: '/about-us' }],
  '/resources': [
    HOME_CRUMB,
    { label: 'About Us', path: '/about-us' },
    { label: 'Resources', path: '/resources' },
  ],
  '/resources/technology-insights': [
    HOME_CRUMB,
    { label: 'About Us', path: '/about-us' },
    { label: 'Resources', path: '/resources' },
    { label: 'Technology Insights', path: '/resources/technology-insights' },
  ],
  '/resources/ai-innovation': [
    HOME_CRUMB,
    { label: 'About Us', path: '/about-us' },
    { label: 'Resources', path: '/resources' },
    { label: 'AI & Innovation', path: '/resources/ai-innovation' },
  ],
  '/resources/business-growth': [
    HOME_CRUMB,
    { label: 'About Us', path: '/about-us' },
    { label: 'Resources', path: '/resources' },
    { label: 'Business Growth', path: '/resources/business-growth' },
  ],
  '/resources/guides-downloads': [
    HOME_CRUMB,
    { label: 'About Us', path: '/about-us' },
    { label: 'Resources', path: '/resources' },
    { label: 'Guides & Downloads', path: '/resources/guides-downloads' },
  ],
  '/faqs': [
    HOME_CRUMB,
    { label: 'About Us', path: '/about-us' },
    { label: 'Resources', path: '/resources' },
    { label: 'FAQs', path: '/faqs' },
  ],
  '/services': [HOME_CRUMB, { label: 'Services', path: '/services' }],
  '/services/website-application-development': [
    HOME_CRUMB,
    { label: 'Services', path: '/services' },
    { label: 'Website & Application Development', path: '/services/website-application-development' },
  ],
  '/services/ai-business-solutions': [
    HOME_CRUMB,
    { label: 'Services', path: '/services' },
    { label: 'AI Business Solutions', path: '/services/ai-business-solutions' },
  ],
  '/services/digital-marketing-seo': [
    HOME_CRUMB,
    { label: 'Services', path: '/services' },
    { label: 'Digital Marketing & SEO', path: '/services/digital-marketing-seo' },
  ],
  '/services/branding-creative-design': [
    HOME_CRUMB,
    { label: 'Services', path: '/services' },
    { label: 'Branding & Creative Design', path: '/services/branding-creative-design' },
  ],
  '/services/business-automation': [
    HOME_CRUMB,
    { label: 'Services', path: '/services' },
    { label: 'Business Automation', path: '/services/business-automation' },
  ],
  '/services/cloud-email-security': [
    HOME_CRUMB,
    { label: 'Services', path: '/services' },
    { label: 'Cloud, Email & Security Solutions', path: '/services/cloud-email-security' },
  ],
  '/training-consulting': [
    HOME_CRUMB,
    { label: 'Services', path: '/services' },
    { label: 'Training & Consulting', path: '/training-consulting' },
  ],
  '/industries': [HOME_CRUMB, { label: 'Industries', path: '/industries' }],
  '/industries/startups': [
    HOME_CRUMB,
    { label: 'Industries', path: '/industries' },
    { label: 'Startups & Entrepreneurs', path: '/industries/startups' },
  ],
  '/industries/small-medium-businesses': [
    HOME_CRUMB,
    { label: 'Industries', path: '/industries' },
    { label: 'Small & Medium Businesses', path: '/industries/small-medium-businesses' },
  ],
  '/industries/professionals-consultants': [
    HOME_CRUMB,
    { label: 'Industries', path: '/industries' },
    { label: 'Professionals & Consultants', path: '/industries/professionals-consultants' },
  ],
  '/industries/educational-institutions': [
    HOME_CRUMB,
    { label: 'Industries', path: '/industries' },
    { label: 'Educational Institutions', path: '/industries/educational-institutions' },
  ],
  '/industries/organisations-enterprises': [
    HOME_CRUMB,
    { label: 'Industries', path: '/industries' },
    { label: 'Organisations & Enterprises', path: '/industries/organisations-enterprises' },
  ],
  '/our-work': [HOME_CRUMB, { label: 'Our Work', path: '/our-work' }],
  '/our-work/portfolio': [
    HOME_CRUMB,
    { label: 'Our Work', path: '/our-work' },
    { label: 'Portfolio', path: '/our-work/portfolio' },
  ],
  '/our-work/case-studies': [
    HOME_CRUMB,
    { label: 'Our Work', path: '/our-work' },
    { label: 'Case Studies', path: '/our-work/case-studies' },
  ],
  '/our-work/client-success-stories': [
    HOME_CRUMB,
    { label: 'Our Work', path: '/our-work' },
    { label: 'Client Success Stories', path: '/our-work/client-success-stories' },
  ],
  '/our-work/testimonials': [
    HOME_CRUMB,
    { label: 'Our Work', path: '/our-work' },
    { label: 'Testimonials', path: '/our-work/testimonials' },
  ],
  '/contact': [HOME_CRUMB, { label: 'Contact', path: '/contact' }],
  '/request-consultation': [
    HOME_CRUMB,
    { label: 'Request Consultation', path: '/request-consultation' },
  ],
  '/pricing': [HOME_CRUMB, { label: 'Pricing', path: '/pricing' }],
  '/careers': [HOME_CRUMB, { label: 'Careers', path: '/careers' }],
  '/partner-with-us': [HOME_CRUMB, { label: 'Partner With Us', path: '/partner-with-us' }],
  '/privacy-policy': [HOME_CRUMB, { label: 'Privacy Policy', path: '/privacy-policy' }],
  '/terms-and-conditions': [
    HOME_CRUMB,
    { label: 'Terms & Conditions', path: '/terms-and-conditions' },
  ],
  '/cookie-policy': [HOME_CRUMB, { label: 'Cookie Policy', path: '/cookie-policy' }],
  '/disclaimer': [HOME_CRUMB, { label: 'Disclaimer', path: '/disclaimer' }],
}

export function getBreadcrumbTrail(pathname, fallbackLabel) {
  const current = normalizeRoutePath(pathname)
  if (ROUTE_BREADCRUMBS[current]) {
    return ROUTE_BREADCRUMBS[current]
  }

  // Fallback for unknown / 404 routes
  if (fallbackLabel) {
    return [HOME_CRUMB, { label: fallbackLabel, path: current }]
  }

  return [HOME_CRUMB, { label: 'Page Not Found', path: current }]
}
