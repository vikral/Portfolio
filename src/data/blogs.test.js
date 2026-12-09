import { describe, expect, it } from 'vitest'
import { blogs } from './blogs.js'

describe('blog catalogue specifications', () => {
  it('contains unique routes and complete metadata for every post', () => {
    const ids = blogs.map((blog) => blog.id)
    expect(new Set(ids).size).toBe(ids.length)

    for (const blog of blogs) {
      expect(blog.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      expect(blog.title.trim()).not.toBe('')
      expect(blog.excerpt.trim()).not.toBe('')
      expect(blog.category.trim()).not.toBe('')
      expect(blog.readTime).toMatch(/^\d+ min read$/)
      expect(Number.isNaN(new Date(blog.date).getTime())).toBe(false)
      expect(blog.content.trim()).not.toBe('')
    }
  })

  it('keeps every article body parseable as HTML', () => {
    const parser = new DOMParser()

    for (const blog of blogs) {
      const document = parser.parseFromString(`<main>${blog.content}</main>`, 'text/html')
      expect(document.querySelector('parsererror'), blog.id).toBeNull()
      expect(document.querySelector('main')?.textContent.trim(), blog.id).not.toBe('')
    }
  })

  it('provides unique table-of-contents anchors within every article', () => {
    for (const blog of blogs) {
      const headings = [...blog.content.matchAll(/<h2>(.*?)<\/h2>/g)]
        .map(([, text]) => text.toLowerCase().replace(/\s+/g, '-'))
      expect(new Set(headings).size, blog.id).toBe(headings.length)
    }
  })
})
