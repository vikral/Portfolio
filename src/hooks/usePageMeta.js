import { useEffect } from 'react'
import { SITE } from '../seo/siteConfig'
import { resolvePageMeta } from '../seo/pageMetadata.js'

const JSON_LD_ID = 'page-jsonld'

function upsertMeta(attr, key, content) {
  if (content == null || content === '') return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href) {
  if (!href) return
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

function setJsonLd(data) {
  let el = document.getElementById(JSON_LD_ID)
  if (!data) {
    if (el) el.remove()
    return
  }
  if (!el) {
    el = document.createElement('script')
    el.id = JSON_LD_ID
    el.type = 'application/ld+json'
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

/**
 * Update document title, description, canonical, Open Graph, Twitter, robots,
 * and optional JSON-LD for the current route (SPA-friendly).
 *
 * @param {object} opts
 * @param {string}  [opts.title]       Page title (auto-suffixed unless it already looks full)
 * @param {string}  [opts.description] Meta description
 * @param {string}  [opts.path]        Pathname starting with / (default "/")
 * @param {string}  [opts.image]       Absolute OG/Twitter image URL
 * @param {string}  [opts.imageAlt]    OG image alt text
 * @param {string}  [opts.type]        og:type (website | article | profile)
 * @param {boolean} [opts.noindex]     Disallow indexing (404s, drafts)
 * @param {object|object[]|null} [opts.jsonLd] Structured data object(s)
 */
export function usePageMeta({
  title,
  description,
  path = '/',
  image,
  imageAlt,
  type = 'website',
  noindex = false,
  jsonLd = null,
} = {}) {
  const jsonLdKey = jsonLd ? JSON.stringify(jsonLd) : ''

  useEffect(() => {
    const meta = resolvePageMeta({ title, description, path, image, imageAlt, type, noindex })

    document.title = meta.title

    upsertMeta('name', 'description', meta.description)
    upsertMeta('name', 'robots', meta.robots)
    upsertMeta('name', 'author', SITE.author)
    upsertLink('canonical', meta.url)

    // Open Graph
    upsertMeta('property', 'og:title', meta.title)
    upsertMeta('property', 'og:description', meta.description)
    upsertMeta('property', 'og:url', meta.url)
    upsertMeta('property', 'og:type', meta.type)
    upsertMeta('property', 'og:image', meta.image)
    upsertMeta('property', 'og:image:alt', meta.imageAlt)
    upsertMeta('property', 'og:site_name', SITE.name)
    upsertMeta('property', 'og:locale', SITE.locale)

    // Twitter
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', meta.title)
    upsertMeta('name', 'twitter:description', meta.description)
    upsertMeta('name', 'twitter:image', meta.image)
    upsertMeta('name', 'twitter:image:alt', meta.imageAlt)

    setJsonLd(jsonLd)

    return () => {
      // Leave tags in place; the next route overwrites them.
    }
  }, [title, description, path, image, imageAlt, type, noindex, jsonLdKey])
}
