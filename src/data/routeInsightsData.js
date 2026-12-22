/**
 * Single access point for route-level GEO/AEO insights.
 * Used by the runtime RouteInsights section, the FAQ/speakable JSON-LD graph
 * and the static HTML prerender so all three stay in sync.
 */

import { SERVICES_DATA } from './servicesData.js'
import { INDUSTRIES_DATA } from './industriesData.js'
import { RESOURCE_CATEGORIES } from './resourcesData.js'
import { FAQ_CATEGORIES } from './faqsData.js'
import {
  INSIGHT_STATS,
  GROUP_STAT_NOTES,
  INSIGHT_QUOTES,
} from './routeInsightsConfig.js'
import { CORE_ROUTE_INSIGHTS } from './routeInsightsCore.js'
import { DETAIL_ROUTE_INSIGHTS } from './routeInsightsDetail.js'
import { LEGAL_ROUTE_INSIGHTS } from './routeInsightsLegal.js'

export const ROUTE_INSIGHTS = {
  ...CORE_ROUTE_INSIGHTS,
  ...DETAIL_ROUTE_INSIGHTS,
  ...LEGAL_ROUTE_INSIGHTS,
}

const GROUP_QUOTE_INDEX = {
  company: 0,
  services: 1,
  industries: 2,
  resources: 4,
  work: 3,
  contact: 2,
  additional: 1,
  legal: 1,
}

function normalizeInsightPath(pathname = '/') {
  if (!pathname || pathname === '/') return '/'
  const clean = pathname.split('?')[0].split('#')[0]
  const withSlash = clean.startsWith('/') ? clean : `/${clean}`
  return withSlash.replace(/\/+$/, '') || '/'
}

function fallbackChecklist(route) {
  if (route === '/services') return SERVICES_DATA.map((service) => service.title)
  if (route === '/industries') return INDUSTRIES_DATA.map((industry) => industry.title)
  if (route === '/resources') return RESOURCE_CATEGORIES.map((category) => category.title)
  if (route === '/our-work') {
    return [
      'Portfolio examples across digital and business services.',
      'Structured case studies explaining challenges and outcomes.',
      'Client success stories focused on practical progress.',
      'Testimonials about communication, delivery and support.',
    ]
  }
  if (route === '/faqs') return FAQ_CATEGORIES.map((category) => category.title)

  if (route.startsWith('/services/')) {
    const service = SERVICES_DATA.find((item) => item.route === route)
    if (service?.offerings?.length) return service.offerings
  }
  if (route.startsWith('/industries/')) {
    const industry = INDUSTRIES_DATA.find((item) => item.route === route)
    if (industry?.solutions?.length) return industry.solutions
  }
  if (route.startsWith('/resources/')) {
    const category = RESOURCE_CATEGORIES.find((item) => item.route === route)
    const items = category?.topics || category?.resources
    if (items?.length) return items
  }
  return []
}

/**
 * Returns the fully resolved insights for a route, or null for Home and
 * unknown paths (including the 404 page).
 */
export function getRouteInsights(pathname = '/') {
  const route = normalizeInsightPath(pathname)
  const entry = ROUTE_INSIGHTS[route]
  if (!entry) return null

  const checklist = entry.checklist?.length ? entry.checklist : fallbackChecklist(route)
  const notes = GROUP_STAT_NOTES[entry.group] || GROUP_STAT_NOTES.additional
  const stats = INSIGHT_STATS.map((stat, index) => ({
    ...stat,
    note: notes[index] || notes[notes.length - 1],
  }))
  const quote =
    INSIGHT_QUOTES[GROUP_QUOTE_INDEX[entry.group] ?? 0] || INSIGHT_QUOTES[0]

  return {
    route,
    ...entry,
    checklist,
    stats,
    quote,
  }
}

export function getQuestionAnswerPairs(pathname = '/') {
  const insights = getRouteInsights(pathname)
  if (!insights) return []
  return insights.questions.map((item) => ({
    q: item.q,
    a: item.a,
  }))
}
