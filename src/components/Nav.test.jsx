import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import Nav from './Nav.jsx'

describe('navigation drawer', () => {
  it('locks background scroll while open and restores it on Escape', async () => {
    window.innerWidth = 390
    document.body.style.overflow = 'clip'
    const user = userEvent.setup()
    render(<MemoryRouter><Nav /></MemoryRouter>)

    const toggle = screen.getByRole('button', { name: 'Toggle menu' })
    await user.click(toggle)

    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(document.body.style.overflow).toBe('hidden')
    fireEvent.keyDown(window, { key: 'Escape' })

    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(document.body.style.overflow).toBe('clip')
  })

  it('closes the drawer and restores scrolling when a route link is selected', async () => {
    window.innerWidth = 390
    document.body.style.overflow = ''
    const user = userEvent.setup()
    render(<MemoryRouter><Nav /></MemoryRouter>)

    await user.click(screen.getByRole('button', { name: 'Toggle menu' }))
    await user.click(screen.getByRole('link', { name: 'Blog' }))

    expect(screen.getByRole('button', { name: 'Toggle menu' })).toHaveAttribute('aria-expanded', 'false')
    expect(document.body.style.overflow).toBe('')
  })
})
