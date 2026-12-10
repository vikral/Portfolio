import { SITE, absoluteUrl } from './siteConfig.js'

export function resolvePageMeta({
  title,
  description,
  path = '/',
  image,
  imageAlt,
  type = 'website',
  noindex = false,
} = {}) {
  const resolvedTitle = !title
    ? SITE.title
    : title === SITE.title || title.includes('—') || title.includes('|')
      ? title
      : SITE.titleTemplate(title)

  return {
    title: resolvedTitle,
    description: description || SITE.description,
    url: absoluteUrl(path),
    image: image || SITE.ogImage,
    imageAlt: imageAlt || SITE.ogImageAlt,
    type,
    robots: noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  }
}

export function createBlogDetailMeta(blog, id) {
  if (!blog) {
    return {
      title: 'Post Not Found',
      description: 'The requested blog post could not be found.',
      path: `/blog/${id || ''}`,
      noindex: true,
      jsonLd: null,
    }
  }

  const url = absoluteUrl(`/blog/${blog.id}`)
  const publishedDate = new Date(blog.date).toISOString().slice(0, 10)

  return {
    title: blog.title,
    description: blog.excerpt,
    path: `/blog/${blog.id}`,
    type: 'article',
    image: blog.cover || undefined,
    imageAlt: blog.cover ? blog.title : undefined,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: blog.title,
      description: blog.excerpt,
      datePublished: publishedDate,
      dateModified: publishedDate,
      author: {
        '@type': 'Person',
        name: SITE.author,
        url: absoluteUrl('/'),
      },
      publisher: {
        '@type': 'Person',
        name: SITE.author,
        url: absoluteUrl('/'),
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': url,
      },
      image: blog.cover || SITE.ogImage,
      articleSection: blog.category,
      keywords: [blog.category, 'web development', SITE.author].join(', '),
      inLanguage: 'en',
      url,
    },
  }
}

export function createBlogListMeta(blogs) {
  return {
    title: 'Blog — Web Development, WordPress & Engineering Notes',
    description:
      'Articles on WordPress, Angular, PHP, WooCommerce, performance, accessibility, and modern web development by Software Engineer Shubham Kumar.',
    path: '/blog',
    type: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      '@id': absoluteUrl('/blog'),
      name: 'Vikral Blog',
      description:
        'Web development articles on WordPress, Angular, PHP, performance, and engineering best practices.',
      url: absoluteUrl('/blog'),
      inLanguage: 'en',
      author: {
        '@type': 'Person',
        name: SITE.author,
        url: absoluteUrl('/'),
      },
      blogPost: blogs.map((blog) => ({
        '@type': 'BlogPosting',
        headline: blog.title,
        description: blog.excerpt,
        datePublished: new Date(blog.date).toISOString().slice(0, 10),
        url: absoluteUrl(`/blog/${blog.id}`),
        author: { '@type': 'Person', name: SITE.author },
      })),
    },
  }
}

export function createKnowMeMeta() {
  return {
    title: 'Know Me — Beyond the Resume',
    description:
      'Get to know Shubham Kumar beyond the portfolio — hobbies, books, films, values, and the person behind the code.',
    path: '/know-me',
    type: 'profile',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      name: 'Know Me — Shubham Kumar',
      description:
        'Personal side of Software Engineer Shubham Kumar — interests, books, films, and values.',
      url: absoluteUrl('/'),
      mainEntity: {
        '@type': 'Person',
        name: SITE.author,
        alternateName: 'Shubham Vikral',
        url: absoluteUrl('/'),
        jobTitle: 'Software Engineer & WordPress Developer',
      },
    },
  }
}
