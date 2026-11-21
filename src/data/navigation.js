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
  { label: 'Sitemap', path: '/sitemap' },
]

export const WHATSAPP_URL = 'https://wa.me/917530064066'
