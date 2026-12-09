import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import Experience from './Experience.jsx'

vi.mock('../hooks/useFadeIn', () => ({ useFadeIn: () => null }))
vi.mock('../hooks/useResponsive', () => ({
  useResponsive: () => ({ isMobile: false, isTablet: false }),
}))

describe('experience accordion', () => {
  it('opens the selected role and closes it when selected again', () => {
    render(<Experience />)
    const role = screen.getByRole('button', { name: /RxLogix/ })
    const panel = document.getElementById(role.getAttribute('aria-controls'))

    expect(role).toHaveAttribute('aria-expanded', 'false')
    expect(panel).toHaveAttribute('aria-hidden', 'true')

    fireEvent.click(role)
    expect(role).toHaveAttribute('aria-expanded', 'true')
    expect(panel).toHaveAttribute('aria-hidden', 'false')

    fireEvent.click(role)
    expect(role).toHaveAttribute('aria-expanded', 'false')
    expect(panel).toHaveAttribute('aria-hidden', 'true')
  })

  it('keeps only one role open at a time', () => {
    render(<Experience />)
    const first = screen.getByRole('button', { name: /RxLogix/ })
    const second = screen.getByRole('button', { name: /Java R&D/ })

    fireEvent.click(first)
    fireEvent.click(second)

    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(second).toHaveAttribute('aria-expanded', 'true')
  })
})
