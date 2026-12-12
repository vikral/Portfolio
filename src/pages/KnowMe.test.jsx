import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import KnowMe from './KnowMe.jsx'

describe('Know Me interactions', () => {

  it('lets flip cards be operated with the keyboard', () => {
    render(<MemoryRouter><KnowMe /></MemoryRouter>)
    const card = screen.getByRole('button', { name: /Atomic Habits/ })

    expect(card).toHaveAttribute('aria-pressed', 'false')
    fireEvent.keyDown(card, { key: 'Enter' })
    expect(card).toHaveAttribute('aria-pressed', 'true')
    fireEvent.keyDown(card, { key: ' ' })
    expect(card).toHaveAttribute('aria-pressed', 'false')
  })

  it('exposes only the visible hobby description to assistive technology', () => {
    render(<MemoryRouter><KnowMe /></MemoryRouter>)
    const description = screen.getByText(/Long drives toward the mountains are where I reset/)

    expect(description).toHaveTextContent(/fresh perspective\.$/)
    expect(description).not.toHaveTextContent(/There's a specific freedom/)
  })
})
