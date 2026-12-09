import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import KnowMe from './KnowMe.jsx'

describe('Know Me interactions', () => {
  it('reveals the lie, prevents repeated choices, and resets the challenge', async () => {
    window.innerWidth = 390
    const user = userEvent.setup()
    render(<MemoryRouter><KnowMe /></MemoryRouter>)

    const lie = screen.getByRole('button', { name: /prefer coffee over chai/ })
    await user.click(lie)

    expect(await screen.findByText(/Correct! You caught the lie/)).toBeInTheDocument()
    expect(lie).toHaveAttribute('aria-pressed', 'true')

    await user.click(screen.getByRole('button', { name: /I once spent 48 hours/ }))
    expect(screen.getByText(/Correct! You caught the lie/)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Play Again' }))
    expect(screen.queryByText(/Correct! You caught the lie/)).not.toBeInTheDocument()
    expect(lie).toHaveAttribute('aria-pressed', 'false')
  })

  it('supports selecting a truth and reports the incorrect choice', async () => {
    window.innerWidth = 1200
    const user = userEvent.setup()
    render(<MemoryRouter><KnowMe /></MemoryRouter>)

    await user.click(screen.getByRole('button', { name: /bike from Noida to the hills/ }))
    expect(await screen.findByText(/Nope! The lie was the coffee one/)).toBeInTheDocument()
  })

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
