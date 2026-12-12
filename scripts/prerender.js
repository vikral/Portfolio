import { createRequire } from 'node:module'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'
import { blogs } from '../src/data/blogs.js'
import { caseStudies } from '../src/data/caseStudy.js'
import { resolvePageMeta, createBlogDetailMeta, createBlogListMeta, createKnowMeMeta } from '../src/seo/pageMetadata.js'
import { SITE, homeJsonLd } from '../src/seo/siteConfig.js'

const root = process.cwd()
const dist = resolve(root, 'dist')
const require = createRequire(import.meta.url)

function packageModuleEntry(name, entry) {
  const packageFile = require.resolve(`${name}/package.json`)
  const packageRoot = dirname(packageFile)
  const packageJson = JSON.parse(readFileSync(packageFile, 'utf8'))
  return resolve(packageRoot, entry(packageJson))
}

const routerDomEntry = packageModuleEntry('react-router-dom', (pkg) => pkg.module)
const routerEntry = packageModuleEntry('react-router', (pkg) => pkg.module)
const routerDomExport = packageModuleEntry('react-router', (pkg) => pkg.exports['./dom'].node.module)

const vite = await createServer({
  appType: 'custom',
  logLevel: 'error',
  resolve: {
    alias: [
      { find: /^react-router-dom$/, replacement: routerDomEntry },
      { find: /^react-router\/dom$/, replacement: routerDomExport },
      { find: /^react-router$/, replacement: routerEntry },
    ],
  },
  server: { middlewareMode: true },
})

function escapeAttribute(value) {
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

function inlineBuildStylesheet(html) {
  let inlined = false
  const result = html.replace(/<link rel="stylesheet" crossorigin href="([^"]+\.css)">/g, (_, href) => {
    const stylesheetPath = resolve(dist, href.replace(/^\/+/, ''))
    const pathFromDist = relative(dist, stylesheetPath)
    if (!pathFromDist || pathFromDist.startsWith(`..${sep}`) || pathFromDist === '..') {
      throw new Error(`Build stylesheet is outside dist: ${href}`)
    }

    inlined = true
    const css = readFileSync(stylesheetPath, 'utf8').replace(/<\/style/gi, '<\\/style')
    return `<style>${css}</style>`
  })

  if (!inlined) throw new Error('Missing Vite build stylesheet to inline')
  return result
}

function updateMeta(html, attribute, key, value) {
  const attributePattern = new RegExp(`\\b${attribute}\\s*=\\s*(["'])${key}\\1`, 'i')
  const contentPattern = /\bcontent\s*=\s*(["'])(.*?)\1/is
  let updated = false

  const result = html.replace(/<meta\b[^>]*>/gi, (tag) => {
    if (updated || !attributePattern.test(tag)) return tag
    updated = true
    const content = `content="${escapeAttribute(value)}"`
    return contentPattern.test(tag)
      ? tag.replace(contentPattern, content)
      : tag.replace(/\/?>$/, ` ${content} />`)
  })

  if (!updated) throw new Error(`Missing meta tag: ${attribute}="${key}"`)
  return result
}

function updateCanonical(html, url) {
  let updated = false
  const result = html.replace(/<link\b[^>]*\brel="canonical"[^>]*>/i, (tag) => {
    updated = true
    return tag.replace(/\bhref\s*=\s*(["']).*?\1/i, `href="${escapeAttribute(url)}"`)
  })
  if (!updated) throw new Error('Missing canonical link')
  return result
}

function updateJsonLd(html, data) {
  const pattern = /<script\b(?=[^>]*\bid="page-jsonld")[^>]*>[\s\S]*?<\/script>/i
  const result = html.replace(pattern, `<script type="application/ld+json" id="page-jsonld">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`)
  if (result === html) throw new Error('Missing JSON-LD script')
  return result
}

function applyPageMeta(html, options) {
  const meta = resolvePageMeta(options)
  let result = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttribute(meta.title)}</title>`)
  result = updateMeta(result, 'name', 'description', meta.description)
  result = updateMeta(result, 'name', 'robots', meta.robots)
  result = updateMeta(result, 'property', 'og:title', meta.title)
  result = updateMeta(result, 'property', 'og:description', meta.description)
  result = updateMeta(result, 'property', 'og:url', meta.url)
  result = updateMeta(result, 'property', 'og:type', meta.type)
  result = updateMeta(result, 'property', 'og:image', meta.image)
  result = updateMeta(result, 'property', 'og:image:alt', meta.imageAlt)
  result = updateMeta(result, 'name', 'twitter:title', meta.title)
  result = updateMeta(result, 'name', 'twitter:description', meta.description)
  result = updateMeta(result, 'name', 'twitter:image', meta.image)
  result = updateMeta(result, 'name', 'twitter:image:alt', meta.imageAlt)
  result = updateCanonical(result, meta.url)
  if (options.jsonLd) result = updateJsonLd(result, options.jsonLd)
  return result
}

function getPageMeta(path) {
  if (path === '/') {
    return {
      title: SITE.title,
      description: SITE.description,
      path,
      type: 'website',
      jsonLd: homeJsonLd(),
    }
  }
  if (path === '/blog') return createBlogListMeta(blogs)
  if (path === '/know-me') return createKnowMeMeta()
  const study = caseStudies.find((entry) => entry.path === path)
  if (study) return study
  const blog = blogs.find((entry) => path === `/blog/${entry.id}`)
  if (!blog) throw new Error(`Cannot prerender unknown route: ${path}`)
  return createBlogDetailMeta(blog, blog.id)
}

function writeRoute(path, html) {
  const output = path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1), 'index.html')
  mkdirSync(dirname(output), { recursive: true })
  writeFileSync(output, html, 'utf8')
}

function buildLlmsText() {
  const articles = [...blogs]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .map((blog) => `- [${blog.title}](/blog/${blog.id}): ${blog.excerpt}`)

  return `# ${SITE.name}

> The official portfolio and web-development blog of ${SITE.author} (${SITE.nickname}).

Base URL: ${SITE.url}/

Use the canonical pages below as the source of truth. Article pages are available as server-rendered HTML with page-specific metadata and structured data.

## Main pages

- [Home](/): ${SITE.description}
- [About](/know-me): Personal profile, interests, and experience.
- [Blog](/blog): Searchable articles on web development and engineering.
${caseStudies.map(({ title, path, description }) => `- [${title}](${path}): ${description}`).join('\n')}

## Articles

${articles.join('\n')}
`
}

try {
  const [router, shellModule, homeModule, blogListModule, blogDetailModule, knowMeModule, caseStudyModule] = await Promise.all([
    vite.ssrLoadModule('react-router-dom'),
    vite.ssrLoadModule('/src/AppShell.jsx'),
    vite.ssrLoadModule('/src/App.jsx'),
    vite.ssrLoadModule('/src/pages/BlogList.jsx'),
    vite.ssrLoadModule('/src/pages/BlogDetail.jsx'),
    vite.ssrLoadModule('/src/pages/KnowMe.jsx'),
    vite.ssrLoadModule('/src/pages/CaseStudy.jsx'),
  ])
  const [preloaderModule, socialModule, mobileNavModule] = await Promise.all([
    vite.ssrLoadModule('/src/components/Preloader.jsx'),
    vite.ssrLoadModule('/src/components/SocialFloat.jsx'),
    vite.ssrLoadModule('/src/components/MobileNav.jsx'),
  ])
  const { StaticRouter } = router
  const AppShell = shellModule.default
  const pages = {
    Home: homeModule.default,
    BlogList: blogListModule.default,
    BlogDetail: blogDetailModule.default,
    KnowMe: knowMeModule.default,
    CaseStudy: caseStudyModule.default,
  }
  const shellMarkup = (path) => renderToString(
    React.createElement(
      StaticRouter,
      { location: path },
      React.createElement(AppShell, {
        pages,
        Preloader: preloaderModule.default,
        SocialFloat: socialModule.default,
        MobileNav: mobileNavModule.default,
      })
    )
  )

  const baseHtml = inlineBuildStylesheet(readFileSync(join(dist, 'index.html'), 'utf8'))
  const paths = ['/', '/blog', '/know-me', ...caseStudies.map(({ path }) => path), ...blogs.map((blog) => `/blog/${blog.id}`)]

  for (const path of paths) {
    const markup = shellMarkup(path)
    if (!markup) throw new Error(`Rendered empty page for ${path}`)
    const rootMarkup = `<div id="root" data-prerendered-route="${escapeAttribute(path)}">${markup}</div>`
    const pageHtml = applyPageMeta(baseHtml.replace('<div id="root"></div>', rootMarkup), getPageMeta(path))
    if (pageHtml === baseHtml) throw new Error(`Failed to inject prerendered markup for ${path}`)
    writeRoute(path, pageHtml)
  }

  writeFileSync(join(dist, 'llms.txt'), buildLlmsText(), 'utf8')
  console.log(`Prerendered ${paths.length} routes and generated llms.txt.`)
} finally {
  await vite.close()
}
