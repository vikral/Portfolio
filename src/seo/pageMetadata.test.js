import { describe, expect, it } from 'vitest'
import { blogs } from '../data/blogs.js'
import { createBlogDetailMeta, createBlogListMeta, resolvePageMeta } from './pageMetadata.js'

describe('shared page metadata', () => {
  it('creates canonical article metadata and structured data from a blog entry', () => {
    const blog = blogs.find((entry) => entry.id === 'ai-generated-websites-are-not-always-effective')
    const metadata = createBlogDetailMeta(blog, blog.id)
    const resolved = resolvePageMeta(metadata)

    expect(resolved).toMatchObject({
      title: `${blog.title} | Shubham Kumar`,
      description: blog.excerpt,
      url: `https://vikral.netlify.app/blog/${blog.id}`,
      type: 'article',
    })
    expect(metadata.jsonLd).toMatchObject({
      '@type': 'BlogPosting',
      headline: blog.title,
      mainEntityOfPage: { '@id': resolved.url },
      url: resolved.url,
    })
  })

  it('includes every blog in the blog index structured data', () => {
    const metadata = createBlogListMeta(blogs)

    expect(metadata.jsonLd.blogPost).toHaveLength(blogs.length)
    expect(metadata.jsonLd.blogPost.map((post) => post.url)).toContain(
      'https://vikral.netlify.app/blog/ai-generated-websites-are-not-always-effective'
    )
  })

  it('marks a missing article as noindex', () => {
    const resolved = resolvePageMeta(createBlogDetailMeta(null, 'missing-article'))

    expect(resolved).toMatchObject({
      title: 'Post Not Found | Shubham Kumar',
      url: 'https://vikral.netlify.app/blog/missing-article',
      robots: 'noindex, follow',
    })
  })
})
