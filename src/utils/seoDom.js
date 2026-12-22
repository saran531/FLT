/**
 * Runtime head management for the single-page application.
 * Mirrors the SEO tags generated at build time so client-side navigation
 * always keeps titles, descriptions, canonical URLs and JSON-LD in sync.
 */

import {
  getPageSeo,
  getPageGraph,
  getSiteGraph,
  serializeJsonLd,
  SITE_NAME,
} from '../data/seoData'

function upsertMeta(attribute, key, content) {
  if (!content) return
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

function upsertJsonLd(id, data) {
  let script = document.getElementById(id)
  if (!script) {
    script = document.createElement('script')
    script.type = 'application/ld+json'
    script.id = id
    document.head.appendChild(script)
  }
  script.textContent = serializeJsonLd(data)
}

export function applyPageSeo(pathname = '/') {
  if (typeof document === 'undefined') return
  const meta = getPageSeo(pathname)

  document.title = meta.title

  upsertMeta('name', 'description', meta.description)
  upsertMeta('name', 'robots', meta.robots)
  upsertLink('canonical', meta.canonical)

  upsertMeta('property', 'og:locale', 'en_US')
  upsertMeta('property', 'og:type', 'website')
  upsertMeta('property', 'og:site_name', SITE_NAME)
  upsertMeta('property', 'og:title', meta.title)
  upsertMeta('property', 'og:description', meta.description)
  upsertMeta('property', 'og:url', meta.canonical)
  upsertMeta('property', 'og:image', meta.image)
  upsertMeta('property', 'og:image:width', String(meta.imageWidth))
  upsertMeta('property', 'og:image:height', String(meta.imageHeight))
  upsertMeta('property', 'og:image:alt', meta.imageAlt)

  upsertMeta('name', 'twitter:card', 'summary_large_image')
  upsertMeta('name', 'twitter:title', meta.title)
  upsertMeta('name', 'twitter:description', meta.description)
  upsertMeta('name', 'twitter:image', meta.image)
  upsertMeta('name', 'twitter:image:alt', meta.imageAlt)

  upsertJsonLd('site-jsonld', getSiteGraph())
  upsertJsonLd('page-jsonld', getPageGraph(meta.route))

  // Keep the application name consistent for consumers reading the DOM
  upsertMeta('name', 'application-name', SITE_NAME)
}
