import React from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { blogs } from '../data/blogs.js'
import BlogDetail from './BlogDetail.jsx'

function renderBlog(id, width = 1200) {
  window.innerWidth = width
  return render(
    <MemoryRouter initialEntries={[`/blog/${id}`]}>
      <Routes>
        <Route path="/blog/:id" element={<BlogDetail />} />
      </Routes>
    </MemoryRouter>
  )
}

describe('blog detail routes', () => {
  it('renders article content, author, and a table of contents for a valid slug', () => {
    const blog = blogs.find((entry) => entry.content.includes('<h2>'))
    renderBlog(blog.id)

    expect(screen.getByRole('heading', { level: 1, name: blog.title })).toBeInTheDocument()
    expect(screen.getAllByText(/By Shubham Kumar/).length).toBeGreaterThan(0)
    expect(screen.getByText('Table of Contents')).toBeInTheDocument()
    expect(document.querySelector('.blog-content h2')).not.toBeNull()
  })

  it('shows a not-found page for an unknown slug', () => {
    renderBlog('not-a-real-post')

    expect(screen.getByText('Blog post not found.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Back to Blog/ })).toHaveAttribute('href', '/blog')
  })

  it('opens and closes the mobile contents panel', async () => {
    const blog = blogs.find((entry) => entry.content.match(/<h2>(.*?)<\/h2>/))
    renderBlog(blog.id, 390)

    expect(screen.queryByText('Contents')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Open table of contents' }))
    expect(await screen.findByText('Contents')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Close table of contents' }))
    await waitFor(() => expect(screen.queryByText('Contents')).not.toBeInTheDocument())
  })
})
