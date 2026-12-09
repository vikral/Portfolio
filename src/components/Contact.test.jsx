import React from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Contact from './Contact.jsx'

vi.mock('../hooks/useFadeIn', () => ({ useFadeIn: () => null }))
vi.mock('../hooks/useResponsive', () => ({
  useResponsive: () => ({ isMobile: true, isTablet: false }),
}))

afterEach(() => {
  vi.unstubAllGlobals()
})

async function fillValidForm(user) {
  await user.type(screen.getByLabelText('Your Name *'), 'Shubham Kumar')
  await user.type(screen.getByLabelText('Your Email *'), 'shubham@example.com')
  await user.type(screen.getByLabelText('Phone Number *'), '+91 98765 43210')
  await user.type(screen.getByLabelText('Your Message *'), 'I would like to discuss a website project.')
}

describe('contact form behavior', () => {
  it('associates labels with inputs and validates all required fields before sending', async () => {
    const user = userEvent.setup()
    const fetch = vi.fn()
    vi.stubGlobal('fetch', fetch)
    render(<Contact />)

    await user.click(screen.getByRole('button', { name: 'Send Message →' }))

    expect(screen.getAllByRole('alert')).toHaveLength(4)
    expect(screen.getByLabelText('Your Name *')).toHaveAttribute('aria-invalid', 'true')
    expect(fetch).not.toHaveBeenCalled()
  })

  it('submits a valid request, resets fields, and reports success', async () => {
    const user = userEvent.setup()
    const fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: 'true' }),
    })
    vi.stubGlobal('fetch', fetch)
    render(<Contact />)

    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: 'Send Message →' }))

    expect(await screen.findByRole('button', { name: '✓ Message Sent!' })).toBeDisabled()
    expect(fetch).toHaveBeenCalledOnce()
    expect(JSON.parse(fetch.mock.calls[0][1].body)).toMatchObject({
      name: 'Shubham Kumar',
      email: 'shubham@example.com',
      phone: '+91 98765 43210',
      message: 'I would like to discuss a website project.',
    })
    expect(screen.getByLabelText('Your Name *')).toHaveValue('')
  })

  it('reports a server rejection and preserves entered values', async () => {
    const user = userEvent.setup()
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ success: false }),
    }))
    render(<Contact />)

    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: 'Send Message →' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong.')
    expect(screen.getByLabelText('Your Name *')).toHaveValue('Shubham Kumar')
  })

  it('reports network errors without clearing the form', async () => {
    const user = userEvent.setup()
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')))
    render(<Contact />)

    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: 'Send Message →' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Network error.')
    expect(screen.getByLabelText('Your Message *')).toHaveValue('I would like to discuss a website project.')
  })

  it('submits with Enter from a single-line field', async () => {
    const user = userEvent.setup()
    const fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    })
    vi.stubGlobal('fetch', fetch)
    render(<Contact />)

    await fillValidForm(user)
    fireEvent.submit(screen.getByLabelText('Your Name *').closest('form'))

    await waitFor(() => expect(fetch).toHaveBeenCalledOnce())
  })
})
