import React, { act } from 'react'
import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Preloader from './Preloader.jsx'

afterEach(() => {
  vi.useRealTimers()
})

describe('portfolio preloader lifecycle', () => {
  it('unlocks scrolling when the exit animation starts and then removes itself', async () => {
    vi.useFakeTimers()
    render(<Preloader />)

    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(document.body.style.overflow).toBe('hidden')

    await act(async () => {
      await Promise.resolve()
    })
    await act(async () => {
      vi.advanceTimersByTime(500)
    })

    expect(screen.getByRole('status', { hidden: true })).toHaveClass('is-exiting')
    expect(document.body.style.overflow).toBe('')

    await act(async () => {
      vi.advanceTimersByTime(950)
    })
    expect(screen.queryByRole('status', { hidden: true })).not.toBeInTheDocument()
  })

  it('uses the shorter exit timing when reduced motion is requested', async () => {
    vi.useFakeTimers()
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true })
    render(<Preloader />)

    await act(async () => {
      await Promise.resolve()
    })
    await act(async () => {
      vi.advanceTimersByTime(200)
    })
    expect(screen.getByRole('status', { hidden: true })).toHaveClass('is-exiting')

    await act(async () => {
      vi.advanceTimersByTime(120)
    })
    expect(screen.queryByRole('status', { hidden: true })).not.toBeInTheDocument()
  })
})
