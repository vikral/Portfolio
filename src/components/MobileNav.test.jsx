import React from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import MobileNav from './MobileNav.jsx'

function CurrentPath() {
  const location = useLocation()
  return <output aria-label="Current path">{location.pathname}</output>
}

describe('mobile quick navigation', () => {
  it('marks the active route and navigates to the blog', () => {
    window.innerWidth = 390
    render(
      <MemoryRouter initialEntries={['/']}>
        <MobileNav />
        <CurrentPath />
      </MemoryRouter>
    )

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
    fireEvent.click(screen.getByRole('link', { name: 'Blog' }))
    expect(screen.getByLabelText('Current path')).toHaveTextContent('/blog')
  })

  it('navigates home before scrolling to contact from another route', async () => {
    window.innerWidth = 390
    const scrollIntoView = vi.fn()
    const contact = document.createElement('div')
    contact.id = 'contact'
    contact.scrollIntoView = scrollIntoView
    document.body.appendChild(contact)

    render(
      <MemoryRouter initialEntries={['/blog']}>
        <MobileNav />
        <CurrentPath />
      </MemoryRouter>
    )

    fireEvent.click(screen.getByRole('link', { name: 'Contact' }))
    await waitFor(() => expect(screen.getByLabelText('Current path')).toHaveTextContent('/'))
    await waitFor(() => expect(scrollIntoView).toHaveBeenCalledOnce())
    contact.remove()
  })
})
