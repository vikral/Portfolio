import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import BlogList from './BlogList.jsx'

vi.mock('../hooks/useFadeIn.js', () => ({ useFadeIn: () => null }))

describe('blog list discovery', () => {
  it('shows all posts in reverse chronological order', () => {
    window.innerWidth = 1200
    render(<MemoryRouter><BlogList /></MemoryRouter>)

    const cards = screen.getAllByRole('link', { name: /Read Article/ })
    expect(cards).toHaveLength(3)
    expect(cards[0]).toHaveAttribute('href', '/blog/ai-web-performance')
    expect(screen.getByText('3 articles on WordPress, Angular, PHP, and everything in between.')).toBeInTheDocument()
  })

  it('filters by category and combines category with search', () => {
    render(<MemoryRouter><BlogList /></MemoryRouter>)

    fireEvent.click(screen.getByRole('button', { name: 'AI' }))
    expect(screen.getAllByRole('link', { name: /Read Article/ })).toHaveLength(2)
    expect(screen.queryByText('WordPress Accessibility Checklist')).not.toBeInTheDocument()

    fireEvent.change(screen.getByPlaceholderText('Search articles…'), { target: { value: 'useful' } })
    expect(screen.getAllByRole('link', { name: /Read Article/ })).toHaveLength(1)
    expect(screen.getByText('Designing Useful AI Content')).toBeInTheDocument()
  })

  it('searches excerpts and presents the empty state when nothing matches', () => {
    render(<MemoryRouter><BlogList /></MemoryRouter>)
    fireEvent.change(screen.getByPlaceholderText('Search articles…'), { target: { value: 'faster websites' } })

    expect(screen.getAllByRole('link', { name: /Read Article/ })).toHaveLength(1)
    fireEvent.change(screen.getByPlaceholderText('Search articles…'), { target: { value: 'no matching post' } })
    expect(screen.getByText('No articles match your search.')).toBeInTheDocument()
  })
})
