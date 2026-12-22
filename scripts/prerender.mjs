#!/usr/bin/env node
/**
 * Post-build static prerender for Faithandlifetech.
 *
 * The site is a client-rendered React SPA, so a plain Vite build only emits a
 * single empty index.html. Crawlers requesting deep links then receive a 404
 * (or an empty page) even though the app can render the route in a browser.
 *
 * This script runs after `vite build` and writes one static HTML file per
 * route (dist/<route>/index.html) with:
 *   - route-specific <title>, description, robots, canonical and social tags
 *   - route-specific JSON-LD structured data
 *   - semantic fallback content inside #root so search engines, AI crawlers
 *     and no-JS visitors get real, useful content before React mounts
 *
 * React uses createRoot(), which replaces the fallback content on mount, so
 * the interactive experience is unchanged.
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import {
  PAGE_SEO,
  SITE_URL,
  SITEMAP_ROUTES,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_WIDTH,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_ALT,
  getPageSeo,
  getPageGraph,
  serializeJsonLd,
} from '../src/data/seoData.js'
import { ROUTE_BREADCRUMBS } from '../src/data/navigation.js'
import { SERVICES_DATA } from '../src/data/servicesData.js'
import { INDUSTRIES_DATA } from '../src/data/industriesData.js'
import { RESOURCE_CATEGORIES } from '../src/data/resourcesData.js'
import { FAQ_CATEGORIES, HOME_FAQS } from '../src/data/faqsData.js'
import { APPROACH_STEPS } from '../src/data/approachData.js'
import { COMPANY_OFFICES, COMPANY_CONTACT } from '../src/data/companyInfo.js'
import { getRouteInsights } from '../src/data/routeInsightsData.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT = path.resolve(__dirname, '..')
const DIST = path.join(ROOT, 'dist')
const BASE_INDEX = path.join(DIST, 'index.html')

if (!fs.existsSync(BASE_INDEX)) {
  console.error('[prerender] dist/index.html not found. Run `vite build` first.')
  process.exit(1)
}

const template = fs.readFileSync(BASE_INDEX, 'utf8')

/* --------------------------------------------------------------------------
 * Helpers
 * ------------------------------------------------------------------------ */
function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function collapse(text) {
  return String(text ?? '')
    .replace(/\s*\n+\s*/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .trim()
}

function replaceMeta(html, attr, key, content) {
  const pattern = new RegExp(`<meta\\s+[^>]*\\b${attr}="${escapeRegExp(key)}"[^>]*>`, 'i')
  const tag = `<meta ${attr}="${key}" content="${escapeHtml(content)}" />`
  if (pattern.test(html)) return html.replace(pattern, () => tag)
  return html.replace('</head>', () => `    ${tag}\n  </head>`)
}

function replaceLink(html, rel, href) {
  const pattern = new RegExp(`<link\\s+[^>]*\\brel="${escapeRegExp(rel)}"[^>]*>`, 'i')
  const tag = `<link rel="${rel}" href="${escapeHtml(href)}" />`
  if (pattern.test(html)) return html.replace(pattern, () => tag)
  return html.replace('</head>', () => `    ${tag}\n  </head>`)
}

function replaceJsonLd(html, id, data) {
  const pattern = new RegExp(
    `<script type="application/ld\\+json" id="${escapeRegExp(id)}">[\\s\\S]*?<\\/script>`,
    'i',
  )
  const tag = `<script type="application/ld+json" id="${id}">${serializeJsonLd(data)}</script>`
  if (pattern.test(html)) return html.replace(pattern, () => tag)
  return html.replace('</head>', () => `    ${tag}\n  </head>`)
}

function injectRoot(html, fallbackHtml) {
  const pattern = /<div id="root">\s*<\/div>/
  if (!pattern.test(html)) {
    throw new Error('Could not find an empty <div id="root"></div> in dist/index.html')
  }
  return html.replace(pattern, () => `<div id="root">${fallbackHtml}</div>`)
}

function applyHead(html, meta, graph) {
  let out = html
  out = out.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeHtml(meta.title)}</title>`)
  out = replaceMeta(out, 'name', 'description', meta.description)
  out = replaceMeta(out, 'name', 'robots', meta.robots)
  out = replaceLink(out, 'canonical', meta.canonical)

  out = replaceMeta(out, 'property', 'og:locale', 'en_US')
  out = replaceMeta(out, 'property', 'og:type', 'website')
  out = replaceMeta(out, 'property', 'og:site_name', 'Faithandlifetech')
  out = replaceMeta(out, 'property', 'og:title', meta.title)
  out = replaceMeta(out, 'property', 'og:description', meta.description)
  out = replaceMeta(out, 'property', 'og:url', meta.canonical)
  out = replaceMeta(out, 'property', 'og:image', meta.image)
  out = replaceMeta(out, 'property', 'og:image:width', String(meta.imageWidth))
  out = replaceMeta(out, 'property', 'og:image:height', String(meta.imageHeight))
  out = replaceMeta(out, 'property', 'og:image:alt', meta.imageAlt)

  out = replaceMeta(out, 'name', 'twitter:card', 'summary_large_image')
  out = replaceMeta(out, 'name', 'twitter:title', meta.title)
  out = replaceMeta(out, 'name', 'twitter:description', meta.description)
  out = replaceMeta(out, 'name', 'twitter:image', meta.image)
  out = replaceMeta(out, 'name', 'twitter:image:alt', meta.imageAlt)

  out = replaceJsonLd(out, 'page-jsonld', graph)
  return out
}

/* --------------------------------------------------------------------------
 * Inline-styled fallback layout (self-contained, no external CSS required)
 * ------------------------------------------------------------------------ */
const S = {
  wrap: 'font-family:Inter,Segoe UI,system-ui,-apple-system,BlinkMacSystemFont,Roboto,sans-serif;color:#222;background:#FFFDF8;min-height:100vh;display:flex;flex-direction:column;line-height:1.6;',
  headerBar: 'background:#151515;color:#fff;border-bottom:3px solid #FF6B00;',
  headerInner:
    'max-width:1160px;margin:0 auto;padding:16px 24px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 24px;',
  brand: 'color:#fff;font-weight:800;font-size:1.15rem;text-decoration:none;letter-spacing:-0.01em;',
  nav: 'display:flex;flex-wrap:wrap;gap:8px 18px;font-size:0.9rem;',
  navLink: 'color:#FFE082;text-decoration:none;font-weight:600;',
  main: 'flex:1;width:100%;max-width:1160px;margin:0 auto;padding:28px 24px 44px;',
  breadcrumb: 'font-size:0.82rem;color:#666;margin-bottom:16px;',
  crumbLink: 'color:#C2410C;text-decoration:none;font-weight:600;',
  h1: 'font-size:clamp(1.85rem,4vw,2.6rem);line-height:1.15;letter-spacing:-0.02em;margin:0 0 14px;color:#151515;',
  lead: 'font-size:1.05rem;line-height:1.7;color:#3F3A34;max-width:860px;margin:0 0 18px;',
  h2: 'font-size:clamp(1.3rem,2.4vw,1.65rem);line-height:1.25;margin:30px 0 10px;color:#151515;',
  h3: 'font-size:1.03rem;line-height:1.4;margin:0 0 6px;color:#1F1A15;',
  p: 'font-size:0.97rem;line-height:1.7;color:#444;margin:0 0 12px;max-width:860px;',
  ul: 'margin:0 0 16px;padding-left:1.25rem;list-style:disc;color:#333;line-height:1.7;',
  ol: 'margin:0 0 16px;padding-left:1.35rem;list-style:decimal;color:#333;line-height:1.7;',
  li: 'margin-bottom:6px;',
  link: 'color:#B44700;font-weight:600;',
  card: 'border:1px solid #EFE5D5;background:#fff;border-radius:12px;padding:16px 18px;margin:0 0 12px;',
  ctaWrap: 'display:flex;flex-wrap:wrap;gap:12px;margin:24px 0 0;',
  cta: 'display:inline-block;background:#FF6B00;color:#fff;font-weight:700;padding:11px 20px;border-radius:999px;text-decoration:none;',
  ctaAlt:
    'display:inline-block;border:2px solid #151515;color:#151515;font-weight:700;padding:9px 18px;border-radius:999px;text-decoration:none;',
  stat: 'font-size:1.6rem;font-weight:800;color:#C2410C;margin:0 0 4px;',
  quote: 'border-left:4px solid #FFC107;background:#151515;color:#FFF3D6;border-radius:10px;padding:18px 20px;margin:18px 0 0;',
  footer: 'background:#151515;color:#D6D0C7;border-top:3px solid #FFC107;font-size:0.86rem;',
  footerInner:
    'max-width:1160px;margin:0 auto;padding:22px 24px;display:flex;flex-wrap:wrap;gap:12px 28px;justify-content:space-between;align-items:center;',
  footerNav: 'display:flex;flex-wrap:wrap;gap:8px 16px;',
  footerLink: 'color:#FFE082;text-decoration:none;',
}

const NAV_LINKS = [
  ['About Us', '/about-us'],
  ['Services', '/services'],
  ['Industries', '/industries'],
  ['Our Work', '/our-work'],
  ['Resources', '/resources'],
  ['Training & Consulting', '/training-consulting'],
  ['Contact', '/contact'],
]

const FOOTER_LINKS = [
  ['About Us', '/about-us'],
  ['Services', '/services'],
  ['Industries', '/industries'],
  ['Our Work', '/our-work'],
  ['Resources', '/resources'],
  ['FAQs', '/faqs'],
  ['Contact', '/contact'],
  ['Privacy Policy', '/privacy-policy'],
  ['Terms & Conditions', '/terms-and-conditions'],
  ['Cookie Policy', '/cookie-policy'],
  ['Disclaimer', '/disclaimer'],
]

function anchor(href, label, style = S.link) {
  return `<a href="${escapeHtml(href)}" style="${style}">${escapeHtml(label)}</a>`
}

function para(text, style = S.p) {
  return `<p style="${style}">${text}</p>`
}

function bulletList(items, ordered = false) {
  const tag = ordered ? 'ol' : 'ul'
  const style = ordered ? S.ol : S.ul
  return `<${tag} style="${style}">${items
    .map((item) => `<li style="${S.li}">${item}</li>`)
    .join('')}</${tag}>`
}

function ctaButtons(buttons) {
  const items = buttons
    .map(
      ([label, href], index) =>
        `<a href="${escapeHtml(href)}" style="${index === 0 ? S.cta : S.ctaAlt}">${escapeHtml(label)}</a>`,
    )
    .join('')
  return `<div style="${S.ctaWrap}">${items}</div>`
}

function breadcrumbs(route) {
  const trail = ROUTE_BREADCRUMBS[route]
  if (!trail || !trail.length) return ''
  const parts = trail.map((crumb, index) => {
    if (index === trail.length - 1) return `<span>${escapeHtml(crumb.label)}</span>`
    return `${anchor(crumb.path, crumb.label, S.crumbLink)} <span aria-hidden="true">&rsaquo;</span>`
  })
  return `<nav aria-label="Breadcrumb" style="${S.breadcrumb}">${parts.join(' ')}</nav>`
}

function renderDocument(route, mainHtml) {
  const header = `<header style="${S.headerBar}">
  <div style="${S.headerInner}">
    <a href="/" style="${S.brand}">Faithandlifetech</a>
    <nav aria-label="Primary" style="${S.nav}">
      ${NAV_LINKS.map(([label, href]) => anchor(href, label, S.navLink)).join('\n      ')}
    </nav>
  </div>
</header>`

  const footer = `<footer style="${S.footer}">
  <div style="${S.footerInner}">
    <p style="margin:0;">&copy; 2026 Faithandlifetech &middot; Empowering Businesses. Enriching Lives. &middot; ${anchor(
      `mailto:${COMPANY_CONTACT.email}`,
      COMPANY_CONTACT.email,
      S.footerLink,
    )} &middot; ${anchor(`tel:${COMPANY_CONTACT.phoneTel}`, COMPANY_CONTACT.phoneDisplay, S.footerLink)}</p>
    <nav aria-label="Footer" style="${S.footerNav}">
      ${FOOTER_LINKS.map(([label, href]) => anchor(href, label, S.footerLink)).join('\n      ')}
    </nav>
  </div>
</footer>`

  return `<div style="${S.wrap}">
${header}
<main style="${S.main}">
${breadcrumbs(route)}
${mainHtml}
</main>
${footer}
</div>`
}

/* --------------------------------------------------------------------------
 * Reusable content blocks
 * ------------------------------------------------------------------------ */
function contactDetailsList() {
  return bulletList([
    `Email: ${anchor(`mailto:${COMPANY_CONTACT.email}`, COMPANY_CONTACT.email)}`,
    `Phone / WhatsApp: ${anchor(`tel:${COMPANY_CONTACT.phoneTel}`, COMPANY_CONTACT.phoneDisplay)}`,
    `Malaysia Headquarters: ${escapeHtml(COMPANY_OFFICES.malaysia.fullAddress)}`,
    `India Office: ${escapeHtml(COMPANY_OFFICES.india.fullAddress)}`,
  ])
}

function serviceCards() {
  return SERVICES_DATA.map(
    (service) => `<article style="${S.card}">
  <h3 style="${S.h3}">${anchor(service.route, service.title)}</h3>
  <p style="${S.p}"><strong>${escapeHtml(service.headline)}</strong> ${escapeHtml(collapse(service.description))}</p>
  <p style="${S.p}"><strong>Business outcomes:</strong> ${escapeHtml(service.businessOutcomes)}</p>
</article>`,
  ).join('\n')
}

function industryCards() {
  return INDUSTRIES_DATA.map(
    (industry) => `<article style="${S.card}">
  <h3 style="${S.h3}">${anchor(industry.route, industry.title)}</h3>
  <p style="${S.p}"><strong>${escapeHtml(industry.headline)}</strong> ${escapeHtml(collapse(industry.description))}</p>
</article>`,
  ).join('\n')
}

function resourceCards() {
  return RESOURCE_CATEGORIES.map(
    (category) => `<article style="${S.card}">
  <h3 style="${S.h3}">${anchor(category.route, category.title)}</h3>
  <p style="${S.p}"><strong>${escapeHtml(category.heading)}</strong> ${escapeHtml(category.content)}</p>
</article>`,
  ).join('\n')
}

function serviceDetailBody(service) {
  const related = (service.relatedIds || [])
    .map((id) => SERVICES_DATA.find((item) => item.id === id))
    .filter(Boolean)

  return `
<h1 style="${S.h1}">${escapeHtml(service.title)}</h1>
<p style="${S.lead}"><strong>${escapeHtml(service.headline)}</strong></p>
${service.description
  .split(/\n{2,}/)
  .map((part) => para(escapeHtml(collapse(part))))
  .join('\n')}
<h2 style="${S.h2}">What&rsquo;s Included</h2>
${bulletList(service.offerings.map((offering) => escapeHtml(offering)))}
<h2 style="${S.h2}">Business Outcomes</h2>
<p style="${S.p}">${escapeHtml(service.businessOutcomes)}</p>
${
  related.length
    ? `<h2 style="${S.h2}">Related Services</h2>
${bulletList(related.map((item) => anchor(item.route, item.title)))}`
    : ''
}
${ctaButtons([
  ['Request a Consultation', '/request-consultation'],
  ['Contact Our Team', '/contact'],
])}`
}

function industryDetailBody(industry) {
  return `
<h1 style="${S.h1}">${escapeHtml(industry.title)}</h1>
<p style="${S.lead}"><strong>${escapeHtml(industry.headline)}</strong></p>
${industry.description
  .split(/\n{2,}/)
  .map((part) => para(escapeHtml(collapse(part))))
  .join('\n')}
<h2 style="${S.h2}">Tailored Solutions</h2>
${bulletList(industry.solutions.map((solution) => escapeHtml(solution)))}
${ctaButtons([
  ['Request a Consultation', '/request-consultation'],
  ['Explore Our Services', '/services'],
])}`
}

function resourceDetailBody(category) {
  const items = category.topics || category.resources || []
  const others = RESOURCE_CATEGORIES.filter((item) => item.id !== category.id)
  const listTitle = category.resources ? 'Guides & Downloads' : 'Topics Covered'

  return `
<h1 style="${S.h1}">${escapeHtml(category.title)}</h1>
<p style="${S.lead}"><strong>${escapeHtml(category.heading)}</strong></p>
<p style="${S.p}">${escapeHtml(category.content)}</p>
<h2 style="${S.h2}">${listTitle}</h2>
${bulletList(items.map((item) => escapeHtml(item)))}
<h2 style="${S.h2}">Explore More Resources</h2>
${bulletList(others.map((item) => anchor(item.route, item.title)))}
${ctaButtons([
  ['Contact Our Team', '/contact'],
  ['Request a Consultation', '/request-consultation'],
])}`
}

function faqsBody() {
  const blocks = FAQ_CATEGORIES.map(
    (category) => `
<h2 style="${S.h2}">${escapeHtml(category.title)}</h2>
${category.faqs
  .map(
    (faq) => `<article style="${S.card}">
  <h3 style="${S.h3}">${escapeHtml(faq.q)}</h3>
  <p style="${S.p}">${escapeHtml(faq.a)}</p>
</article>`,
  )
  .join('\n')}`,
  ).join('\n')

  return `
<h1 style="${S.h1}">Frequently Asked Questions</h1>
<p style="${S.lead}">Find clear answers to common questions about Faithandlifetech services, websites and applications, AI, SEO, branding, automation, cloud email, training and working with our team.</p>
${blocks}
${ctaButtons([
  ['Contact Our Team', '/contact'],
  ['Request a Consultation', '/request-consultation'],
])}`
}

function whyChooseSection(includeIntro = true) {
  const whyList = bulletList([
    '<strong>Business-First Thinking:</strong> we focus on real business outcomes that create value and drive growth.',
    '<strong>Practical Innovation:</strong> we bring in technology that is useful, relevant and easy to adopt.',
    '<strong>Integrated Expertise:</strong> we combine technology, creativity and business understanding.',
    '<strong>Personalised Approach:</strong> we design solutions around your goals, needs and journey.',
    '<strong>Continuous Learning:</strong> we stay current with emerging technologies and best practices.',
  ])

  return `
<h2 style="${S.h2}">Why Businesses Choose Faithandlifetech</h2>
${
  includeIntro
    ? `<p style="${S.p}">Faithandlifetech is a practical digital transformation partner that combines business-first thinking, integrated technology and creative expertise with a personalised, transparent approach. We start by understanding your goals, then design, build and support reliable digital foundations, simpler operations and measurable long-term growth.</p>`
    : ''
}
${whyList}`
}

function approachSection() {
  const approachList = bulletList(
    APPROACH_STEPS.map(
      (step) => `<strong>${escapeHtml(step.title)}:</strong> ${escapeHtml(step.description)}`,
    ),
    true,
  )

  return `
<h2 style="${S.h2}">Our Approach</h2>
${approachList}`
}

function insightsSection() {
  return `
<h2 style="${S.h2}">Why Digital Transformation Matters Now</h2>
<article style="${S.card}">
  <p style="${S.stat}">75%</p>
  <h3 style="${S.h3}">of knowledge workers use AI at work</h3>
  <p style="${S.p}">Microsoft&rsquo;s 2024 Work Trend Index found that three in four knowledge workers already use artificial intelligence in their daily work. <a href="https://www.microsoft.com/en-us/worklab/work-trend-index/ai-at-work-is-here-now-comes-the-hard-part" style="${S.link}" target="_blank" rel="noopener noreferrer">Source: Microsoft Work Trend Index 2024</a></p>
</article>
<article style="${S.card}">
  <p style="${S.stat}">53%</p>
  <h3 style="${S.h3}">of mobile visits are abandoned if pages take over 3 seconds</h3>
  <p style="${S.p}">Google&rsquo;s mobile page speed research found that more than half of visitors leave sites that take longer than three seconds to load. <a href="https://www.thinkwithgoogle.com/marketing-strategies/app-and-mobile/mobile-page-speed-new-industry-benchmarks/" style="${S.link}" target="_blank" rel="noopener noreferrer">Source: Google, Think with Google</a></p>
</article>
<article style="${S.card}">
  <p style="${S.stat}">91%</p>
  <h3 style="${S.h3}">of U.S. adults own a smartphone</h3>
  <p style="${S.p}">Pew Research Center&rsquo;s mobile fact sheet shows mobile access is mainstream, making responsive, fast-loading websites essential for reach. <a href="https://www.pewresearch.org/internet/fact-sheet/mobile/" style="${S.link}" target="_blank" rel="noopener noreferrer">Source: Pew Research Center, Mobile Fact Sheet</a></p>
</article>
<blockquote style="${S.quote}">
  <p style="margin:0 0 8px;font-size:1.05rem;font-weight:600;line-height:1.55;">&ldquo;To empower businesses and individuals through accessible technology, knowledge and innovation, creating opportunities for sustainable growth and a better future.&rdquo;</p>
  <footer style="font-size:0.86rem;color:#FFC107;font-weight:700;">Faithandlifetech &mdash; Our Vision</footer>
</blockquote>`
}

function commonTrustSections(route) {
  const routeInsights = route ? routeInsightsSection(route) : ''
  return `
${whyChooseSection()}
${approachSection()}
${routeInsights || insightsSection()}`
}

function routeInsightsSection(route) {
  const insights = getRouteInsights(route)
  if (!insights) return ''

  const paragraphs = insights.paragraphs
    .map(
      (paragraph) =>
        `<p class="flt-route-insights-paragraph" style="${S.p}">${escapeHtml(paragraph)}</p>`,
    )
    .join('\n')

  const checklist = insights.checklist.length
    ? `<h3 class="flt-route-insights-subheading" style="${S.h3}">${escapeHtml(insights.checklistTitle)}</h3>
${bulletList(insights.checklist.map((item) => escapeHtml(item)))}`
    : ''

  const stats = insights.stats
    .map(
      (stat) => `<article class="flt-route-insights-stat" style="${S.card}">
  <p class="flt-route-insights-figure" style="${S.stat}">${escapeHtml(stat.value)}</p>
  <p class="flt-route-insights-stat-title" style="margin:0 0 6px;font-weight:700;color:#1F1A15;">${escapeHtml(stat.title)}</p>
  <p class="flt-route-insights-stat-note" style="${S.p}">${escapeHtml(stat.note)}</p>
  <a class="flt-route-insights-source" href="${escapeHtml(stat.sourceUrl)}" style="${S.link}" target="_blank" rel="noopener noreferrer">Source: ${escapeHtml(stat.sourceLabel)}</a>
</article>`,
    )
    .join('\n')

  const questions = insights.questions
    .map(
      (item) => `<article class="flt-route-insights-question" style="${S.card}">
  <h3 style="${S.h3}">${escapeHtml(item.q)}</h3>
  <p class="flt-route-insights-answer" style="${S.p}">${escapeHtml(item.a)}</p>
</article>`,
    )
    .join('\n')

  return `
<section class="flt-route-insights" aria-labelledby="route-insights-heading">
<p class="flt-route-insights-eyebrow" style="margin:0 0 6px;font-size:0.78rem;font-weight:750;letter-spacing:0.08em;text-transform:uppercase;color:#B44700;">${escapeHtml(insights.eyebrow)}</p>
<h2 id="route-insights-heading" class="flt-route-insights-heading" style="${S.h2}">${escapeHtml(insights.heading)}</h2>
<p class="flt-route-insights-intro" style="${S.lead}">${escapeHtml(insights.intro)}</p>
${paragraphs}
${checklist}
<div class="flt-route-insights-stats" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:14px 0;">
${stats}
</div>
<blockquote class="flt-route-insights-quote" style="${S.quote}">
  <p style="margin:0 0 8px;font-size:1.02rem;font-weight:600;line-height:1.55;">&ldquo;${escapeHtml(insights.quote.text)}&rdquo;</p>
  <footer style="font-size:0.85rem;color:#FFC107;font-weight:700;"><cite style="font-style:normal;">${escapeHtml(insights.quote.attribution)}</cite></footer>
</blockquote>
<h3 class="flt-route-insights-subheading" style="margin:22px 0 10px;font-size:1.15rem;color:#151515;">${escapeHtml(insights.faqHeading)}</h3>
${questions}
</section>`
}

function homeBody() {
  const serviceList = bulletList(
    SERVICES_DATA.map(
      (service) => `<strong>${anchor(service.route, service.title)}</strong> &mdash; ${escapeHtml(service.headline)}`,
    ),
  )
  const industryList = bulletList(
    INDUSTRIES_DATA.map(
      (industry) => `<strong>${anchor(industry.route, industry.title)}</strong> &mdash; ${escapeHtml(industry.headline)}`,
    ),
  )
  const faqBlocks = HOME_FAQS.map(
    (faq) => `<article style="${S.card}">
  <h3 style="${S.h3}">${escapeHtml(faq.q)}</h3>
  <p style="${S.p}">${escapeHtml(faq.a)}</p>
</article>`,
  ).join('\n')

  return `
<h1 style="${S.h1}">Transform Your Ideas Into Digital Growth.</h1>
<p style="${S.lead}" class="flt-hero-lead">Faithandlifetech is a business enablement and digital transformation partner helping startups, small and medium businesses, professionals, educational institutions and organisations grow through websites and applications, AI solutions, digital marketing and SEO, branding, business automation, cloud and email setup, and practical training.</p>
${
  homeHeroPreload
    ? `<img src="${homeHeroPreload}" alt="Digital transformation specialist holding a laptop surrounded by AI, analytics, cloud, and coding modules" width="1024" height="1024" fetchpriority="high" decoding="sync" style="display:block;width:100%;max-width:420px;height:auto;border-radius:24px;margin:4px 0 22px;" />`
    : ''
}
<p style="${S.p}">Headquartered in Kuala Lumpur, Malaysia, with an operations and delivery office in Madurai, India, Faithandlifetech was founded by JFM R. Gokulnath and works with clients worldwide.</p>
${ctaButtons([
  ["Let's Discuss Your Business", '/contact'],
  ['Explore Our Services', '/services'],
])}
<h2 style="${S.h2}">Our Services</h2>
${serviceList}
<h2 style="${S.h2}">Who We Empower</h2>
<p style="${S.p}">Faithandlifetech empowers five groups: startups and entrepreneurs, small and medium businesses, professionals and consultants, educational institutions, and organisations and enterprises. Each group receives practical, right-sized digital solutions, from websites and AI tools to automation and training, tailored to its stage of growth and business goals.</p>
${industryList}
<h2 style="${S.h2}">Why Faithandlifetech?</h2>
<p style="${S.p}">Faithandlifetech is a practical digital transformation partner that combines business-first thinking, integrated technology and creative expertise with a personalised, transparent approach. We start by understanding your goals, then design, build and support reliable digital foundations, simpler operations and measurable long-term growth.</p>
${whyChooseSection(false)}
${approachSection()}
${insightsSection()}
<h2 style="${S.h2}">Frequently Asked Questions</h2>
${faqBlocks}
<h2 style="${S.h2}">Contact Faithandlifetech</h2>
${contactDetailsList()}
${ctaButtons([
  ['Request a Consultation', '/request-consultation'],
  ['Read Our FAQs', '/faqs'],
])}`
}

function legalBody(heading, summary, points) {
  return `
<h1 style="${S.h1}">${escapeHtml(heading)}</h1>
<p style="${S.lead}">${escapeHtml(summary)}</p>
${bulletList(points.map((point) => escapeHtml(point)))}
<p style="${S.p}">For questions about this policy, contact Faithandlifetech at ${anchor(`mailto:${COMPANY_CONTACT.email}`, COMPANY_CONTACT.email)} or ${anchor(`tel:${COMPANY_CONTACT.phoneTel}`, COMPANY_CONTACT.phoneDisplay)}.</p>
${ctaButtons([['Contact Us', '/contact']])}`
}

/* --------------------------------------------------------------------------
 * Route content
 * ------------------------------------------------------------------------ */
const WORK_PAGES = {
  '/our-work/portfolio': {
    heading: 'Portfolio',
    lead: 'Explore examples of Faithandlifetech projects across website development, AI and automation, digital marketing, branding, cloud and training.',
    body: 'Our portfolio covers corporate and business websites, e-commerce stores, web and mobile applications, AI-enabled workflows, SEO and local visibility projects, brand identity systems, cloud collaboration setups and practical training programmes.',
  },
  '/our-work/case-studies': {
    heading: 'Case Studies',
    lead: 'Read Faithandlifetech case studies describing client challenges, the solutions delivered and the outcomes achieved.',
    body: 'Each case study follows a clear structure: the business context and challenge, the technology and process approach selected, the implementation steps and the results the client gained. They show how integrated services are applied to real business needs.',
  },
  '/our-work/client-success-stories': {
    heading: 'Client Success Stories',
    lead: 'Discover how Faithandlifetech clients used websites, AI, automation, marketing and cloud solutions to improve operations and grow.',
    body: 'Client success stories highlight the practical difference technology makes when it is matched to business goals. From stronger digital presence and faster customer response to streamlined workflows and better team collaboration, these stories show the journey from challenge to progress.',
  },
  '/our-work/testimonials': {
    heading: 'Client Testimonials',
    lead: 'Read feedback from clients who have worked with Faithandlifetech on digital transformation projects.',
    body: 'Testimonials reflect the experience of partnering with Faithandlifetech: clear communication, practical guidance, dependable delivery and solutions designed around each client\u2019s goals. They cover websites, AI adoption, digital marketing, branding, automation and cloud services.',
  },
}

const LEGAL_PAGES = {
  '/privacy-policy': {
    heading: 'Privacy Policy',
    summary:
      'This privacy policy explains how Faithandlifetech collects, uses, stores and protects personal information shared through our website, enquiry forms and professional services.',
    points: [
      'Information you provide voluntarily, such as your name, email address, phone number, company name and project details submitted through contact or consultation forms.',
      'How the information is used to respond to enquiries, prepare proposals, deliver services and meet legal or accounting obligations.',
      'Reasonable technical and organisational safeguards used to protect personal data, and options to request access, correction or deletion of your information.',
    ],
  },
  '/terms-and-conditions': {
    heading: 'Terms & Conditions',
    summary:
      'These terms and conditions govern use of the Faithandlifetech website, downloadable resources, enquiry forms and professional services.',
    points: [
      'Website content is provided for general information about our services, approach and expertise.',
      'Project engagements, deliverables, timelines and commercial terms are confirmed in a written proposal or agreement before work begins.',
      'Content, branding and materials on this website remain the property of Faithandlifetech unless otherwise stated.',
    ],
  },
  '/cookie-policy': {
    heading: 'Cookie Policy',
    summary:
      'This cookie policy explains how cookies and similar technologies are used on the Faithandlifetech website and how you can control them.',
    points: [
      'Essential cookies and local storage may be used to remember interface preferences and keep core website features working reliably.',
      'Aggregate analytics may be used to understand page performance and improve the website experience.',
      'You can block or delete cookies through your browser settings, although some features may not work as expected.',
    ],
  },
  '/disclaimer': {
    heading: 'Disclaimer',
    summary:
      'This website disclaimer outlines the scope, purpose and limits of the information published by Faithandlifetech.',
    points: [
      'Content on this website describes our services, approach and general technology topics and is not a substitute for tailored professional advice.',
      'Technology capabilities, third-party tools and regulations change over time; information is reviewed periodically but may not always reflect the latest developments.',
      'Results depend on each organisation\u2019s circumstances, adoption and implementation, so no specific business outcome is guaranteed.',
    ],
  },
}

const PLACEHOLDER_PAGES = {
  '/pricing': {
    heading: 'Pricing & Engagement Models',
    lead: 'Faithandlifetech scopes each engagement around your business goals, current technology, timeline and support needs.',
    body: 'Pricing depends on project scope, integrations, content, design requirements and ongoing support. We confirm deliverables, milestones and costs in a clear written proposal before work begins.',
    points: [
      'Project-based delivery for websites, applications, branding, AI solutions and automation.',
      'Retainer or support arrangements for maintenance, SEO, cloud administration and continuous improvement.',
      'Training and consulting engagements delivered online or on-site for teams and leaders.',
    ],
  },
  '/careers': {
    heading: 'Careers at Faithandlifetech',
    lead: 'We are interested in connecting with people who combine practical skills, curiosity and a commitment to helping businesses grow.',
    body: 'As Faithandlifetech grows, we welcome conversations with professionals across technology, design, marketing, operations and training. Share your experience and areas of interest, and our team will get in touch when there is a suitable opportunity.',
    points: [
      'Web, application and AI solution development.',
      'Branding, creative design and digital marketing.',
      'Business process, training and consulting roles.',
    ],
  },
  '/partner-with-us': {
    heading: 'Partner With Us',
    lead: 'Faithandlifetech collaborates with technology providers, agencies, trainers and consultants to deliver stronger client outcomes.',
    body: 'Partnerships bring complementary capabilities together so clients receive joined-up solutions for digital transformation. If your organisation shares our focus on practical, reliable and business-first delivery, we would like to hear from you.',
    points: [
      'Technology platforms, cloud services and software integrations.',
      'Design, marketing and content partnerships.',
      'Training, consulting and regional delivery collaborations.',
    ],
  },
}

const TRAINING_AREAS = [
  'Artificial Intelligence awareness and application.',
  'Digital productivity tools.',
  'Business technology awareness.',
  'Digital marketing fundamentals.',
  'Business process automation.',
  'Emerging technology awareness.',
]

const CONSULTING_AREAS = [
  'Business process analysis and digital transformation guidance.',
  'Workflow automation and process digitisation.',
  'Standard Operating Procedure (SOP) development.',
  'Technology adoption, implementation planning and productivity improvement.',
  'Digital visibility, marketing and engagement strategy.',
]

function buildMainContent(route) {
  if (route === '/') return homeBody()

  if (route === '/about-us') {
    return `
<h1 style="${S.h1}">About Faithandlifetech</h1>
<p style="${S.lead}">Faithandlifetech is a business enablement and digital transformation company that helps businesses and individuals embrace technology with confidence.</p>
<p style="${S.p}">We support startups, small and medium businesses, professionals and consultants, educational institutions, and organisations and enterprises with practical digital solutions that simplify operations, strengthen digital presence and create opportunities for growth.</p>
<h2 style="${S.h2}">Our Vision</h2>
<p style="${S.p}">To empower businesses and individuals through accessible technology, knowledge and innovation, creating opportunities for sustainable growth and a better future.</p>
<h2 style="${S.h2}">Our Mission</h2>
<p style="${S.p}">To deliver practical, reliable and innovative technology and business solutions that help our customers strengthen their digital presence, improve efficiency, develop capabilities and achieve meaningful progress.</p>
<h2 style="${S.h2}">Founder</h2>
<p style="${S.p}">Faithandlifetech was founded by JFM R. Gokulnath, an entrepreneur, business process automation consultant and technology enabler with experience across banking, business operations, entrepreneurship and training.</p>
<h2 style="${S.h2}">Where We Work</h2>
${bulletList([
  `Malaysia Headquarters: ${escapeHtml(COMPANY_OFFICES.malaysia.fullAddress)}`,
  `India Office: ${escapeHtml(COMPANY_OFFICES.india.fullAddress)}`,
])}
${ctaButtons([
  ['Explore Our Services', '/services'],
  ['Contact Our Team', '/contact'],
])}`
  }

  if (route === '/services') {
    return `
<h1 style="${S.h1}">Services That Move Your Business Forward</h1>
<p style="${S.lead}">Faithandlifetech brings together technology, creativity and business expertise to help organisations build, improve and grow their digital capabilities.</p>
${serviceCards()}
<h2 style="${S.h2}">Not Sure Where to Start?</h2>
<p style="${S.p}">Tell us about your goals and challenges. We will recommend a practical scope, timeline and next step.</p>
${ctaButtons([
  ['Request a Consultation', '/request-consultation'],
  ['Contact Our Team', '/contact'],
])}`
  }

  const service = SERVICES_DATA.find((item) => item.route === route)
  if (service) return serviceDetailBody(service)

  if (route === '/industries') {
    return `
<h1 style="${S.h1}">Industries We Serve</h1>
<p style="${S.lead}">Faithandlifetech applies the same practical, business-first approach to five client groups, tailoring every engagement to the stage and goals of the organisation.</p>
${industryCards()}
${ctaButtons([
  ['Request a Consultation', '/request-consultation'],
  ['Explore Our Services', '/services'],
])}`
  }

  const industry = INDUSTRIES_DATA.find((item) => item.route === route)
  if (industry) return industryDetailBody(industry)

  if (route === '/our-work') {
    return `
<h1 style="${S.h1}">Our Work</h1>
<p style="${S.lead}">Explore selected projects and stories that show how the right technology, design and strategy create meaningful results.</p>
<p style="${S.p}">Our work spans websites and applications, AI and automation, SEO and digital marketing, brand identity, cloud collaboration and practical training. Use the sections below to explore examples, case studies, client outcomes and feedback.</p>
<h2 style="${S.h2}">Explore Our Work</h2>
${bulletList(
  Object.entries(WORK_PAGES).map(
    ([href, page]) => `<strong>${anchor(href, page.heading)}</strong> &mdash; ${escapeHtml(page.lead)}`,
  ),
)}
${ctaButtons([
  ['Discuss Your Project', '/contact'],
  ['Explore Our Services', '/services'],
])}`
  }

  if (WORK_PAGES[route]) {
    const page = WORK_PAGES[route]
    return `
<h1 style="${S.h1}">${escapeHtml(page.heading)}</h1>
<p style="${S.lead}">${escapeHtml(page.lead)}</p>
<p style="${S.p}">${escapeHtml(page.body)}</p>
<h2 style="${S.h2}">More About Our Work</h2>
${bulletList(
  Object.entries(WORK_PAGES)
    .filter(([href]) => href !== route)
    .map(([href, item]) => anchor(href, item.heading)),
)}
${ctaButtons([
  ['Discuss Your Project', '/contact'],
  ['Explore Our Services', '/services'],
])}`
  }

  if (route === '/training-consulting') {
    return `
<h1 style="${S.h1}">Training &amp; Consulting</h1>
<p style="${S.lead}">Build practical digital capabilities and make confident technology decisions with training and consulting designed around real business needs.</p>
<p style="${S.p}">Faithandlifetech delivers interactive workshops and advisory support for teams, leaders, institutions and organisations. Sessions can be delivered online or on-site and are tailored to your industry, current tools and goals.</p>
<h2 style="${S.h2}">Training Areas</h2>
${bulletList(TRAINING_AREAS.map((item) => escapeHtml(item)))}
<h2 style="${S.h2}">Consulting Practice Areas</h2>
${bulletList(CONSULTING_AREAS.map((item) => escapeHtml(item)))}
${ctaButtons([
  ['Discuss Training or Consulting', '/contact'],
  ['Request a Consultation', '/request-consultation'],
])}`
  }

  if (route === '/resources') {
    return `
<h1 style="${S.h1}">Resources</h1>
<p style="${S.lead}">Access useful articles, guides and practical resources on technology, business and digital growth.</p>
${resourceCards()}
${ctaButtons([['Explore Our Services', '/services']])}`
  }

  const resource = RESOURCE_CATEGORIES.find((item) => item.route === route)
  if (resource && resource.id !== 'faqs') return resourceDetailBody(resource)

  if (route === '/faqs') return faqsBody()

  if (route === '/contact') {
    return `
<h1 style="${S.h1}">Contact Faithandlifetech</h1>
<p style="${S.lead}">Tell us about your goals, questions or project ideas. Our team will get back to you with a clear next step.</p>
<p style="${S.p}">Reach us by email, phone or WhatsApp, or send an enquiry through our contact form. We work with clients in Malaysia, India and internationally.</p>
<h2 style="${S.h2}">Contact Details</h2>
${contactDetailsList()}
<h2 style="${S.h2}">Want to Start a Project?</h2>
<p style="${S.p}">Use the consultation request form to share your requirements, timeline and objectives so we can prepare a focused response.</p>
${ctaButtons([
  ['Request a Consultation', '/request-consultation'],
  ['Explore Our Services', '/services'],
])}`
  }

  if (route === '/request-consultation') {
    return `
<h1 style="${S.h1}">Request a Consultation</h1>
<p style="${S.lead}">Share your business goals, challenges and timeline so Faithandlifetech can recommend the right technology solution.</p>
<p style="${S.p}">A consultation starts with understanding your current situation and what success looks like. We then outline practical options, scope and next steps with no obligation.</p>
<h2 style="${S.h2}">What Happens Next</h2>
${bulletList([
  'We review your enquiry and contact you to clarify your goals and requirements.',
  'We discuss possible approaches, timelines and the scope of a suitable engagement.',
  'We provide a clear proposal with recommended deliverables and next steps.',
])}
<h2 style="${S.h2}">Contact Details</h2>
${contactDetailsList()}
${ctaButtons([['Contact Our Team', '/contact']])}`
  }

  if (LEGAL_PAGES[route]) {
    const page = LEGAL_PAGES[route]
    return legalBody(page.heading, page.summary, page.points)
  }

  if (PLACEHOLDER_PAGES[route]) {
    const page = PLACEHOLDER_PAGES[route]
    return `
<h1 style="${S.h1}">${escapeHtml(page.heading)}</h1>
<p style="${S.lead}">${escapeHtml(page.lead)}</p>
<p style="${S.p}">${escapeHtml(page.body)}</p>
${bulletList(page.points.map((point) => escapeHtml(point)))}
${ctaButtons([
  ['Contact Our Team', '/contact'],
  ['Request a Consultation', '/request-consultation'],
])}`
  }

  throw new Error(`No fallback content defined for route: ${route}`)
}

/* --------------------------------------------------------------------------
 * 404 page
 * ------------------------------------------------------------------------ */
function notFoundBody() {
  return `
<h1 style="${S.h1}">Page Not Found</h1>
<p style="${S.lead}">Sorry, we could not find the page you requested. It may have moved or no longer exist.</p>
<p style="${S.p}">You can continue from one of these popular pages:</p>
${bulletList([
  anchor('/', 'Home'),
  anchor('/services', 'Services'),
  anchor('/industries', 'Industries'),
  anchor('/our-work', 'Our Work'),
  anchor('/resources', 'Resources'),
  anchor('/faqs', 'FAQs'),
  anchor('/contact', 'Contact'),
])}
${ctaButtons([
  ['Return to Home', '/'],
  ['Contact Our Team', '/contact'],
])}`
}

/* --------------------------------------------------------------------------
 * Build all pages
 * ------------------------------------------------------------------------ */
const generated = []
const seen = new Set()

function findHashedAsset(prefix, extension) {
  const assetsDir = path.join(DIST, 'assets')
  if (!fs.existsSync(assetsDir)) return null
  const file = fs.readdirSync(assetsDir).find((name) => name.startsWith(prefix) && name.endsWith(extension))
  return file ? `/assets/${file}` : null
}

// Start downloading the Home LCP illustration before React hydrates and swaps
// the static fallback markup for the interactive Home page.
const homeHeroPreload = findHashedAsset('hero-illustration-', '.webp')

for (const route of Object.keys(PAGE_SEO)) {
  const pageMeta = getPageSeo(route)
  const routeHtml = buildMainContent(route)
  const mainHtml = route === '/' ? routeHtml : `${routeHtml}\n${commonTrustSections(route)}`
  const fallback = renderDocument(route, mainHtml)
  const graph = getPageGraph(route)
  let html = injectRoot(applyHead(template, pageMeta, graph), fallback)
  if (route === '/' && homeHeroPreload) {
    html = html.replace(
      '</head>',
      () =>
        `    <link rel="preload" as="image" href="${homeHeroPreload}" type="image/webp" fetchpriority="high" />\n  </head>`,
    )
  }

  const outPath =
    route === '/'
      ? path.join(DIST, 'index.html')
      : path.join(DIST, route.replace(/^\//, ''), 'index.html')

  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  fs.writeFileSync(outPath, html, 'utf8')
  generated.push({ route, outPath, bytes: Buffer.byteLength(html) })
  seen.add(route)
}

// Verify every sitemap route produced a file
const missingFromBuild = SITEMAP_ROUTES.filter((route) => !seen.has(route))
if (missingFromBuild.length) {
  console.error('[prerender] Missing sitemap routes:', missingFromBuild)
  process.exit(1)
}

// 404 page (Vercel serves 404.html automatically for unknown paths)
const notFoundMeta = {
  title: 'Page Not Found | Faithandlifetech',
  description:
    'The page you requested could not be found. Explore Faithandlifetech services, resources and contact options to find what you need.',
  robots: 'noindex, follow',
  canonical: `${SITE_URL}/404.html`,
  image: DEFAULT_OG_IMAGE,
  imageWidth: DEFAULT_OG_IMAGE_WIDTH,
  imageHeight: DEFAULT_OG_IMAGE_HEIGHT,
  imageAlt: DEFAULT_OG_IMAGE_ALT,
}
const notFoundGraph = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Page Not Found',
  description: notFoundMeta.description,
  isPartOf: { '@id': `${SITE_URL}/#website` },
}
const notFoundHtml = injectRoot(
  applyHead(template, notFoundMeta, notFoundGraph),
  renderDocument('', notFoundBody()),
)
fs.writeFileSync(path.join(DIST, '404.html'), notFoundHtml, 'utf8')
generated.push({ route: '/404.html', outPath: path.join(DIST, '404.html'), bytes: Buffer.byteLength(notFoundHtml) })

// Sanity check: sitemap consistency
const sitemapPath = path.join(ROOT, 'public', 'sitemap.xml')
if (fs.existsSync(sitemapPath)) {
  const xml = fs.readFileSync(sitemapPath, 'utf8')
  const sitemapRoutes = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) =>
    match[1].replace(SITE_URL, '').replace(/^$/, '/'),
  )
  const notInSitemap = SITEMAP_ROUTES.filter((route) => !sitemapRoutes.includes(route))
  const extraInSitemap = sitemapRoutes.filter((route) => !SITEMAP_ROUTES.includes(route))
  if (notInSitemap.length || extraInSitemap.length) {
    console.warn(
      '[prerender] public/sitemap.xml differs from SITEMAP_ROUTES.',
      { missing: notInSitemap, extra: extraInSitemap },
    )
  }
}

console.log(`[prerender] Generated ${generated.length} static HTML files in dist/`)
for (const item of generated) {
  const rel = path.relative(ROOT, item.outPath).replace(/\\/g, '/')
  console.log(`  ${item.route.padEnd(48)} -> ${rel} (${(item.bytes / 1024).toFixed(1)} KB)`)
}
