import React from 'react'
import { act, render, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import ScrollProgress from './ScrollProgress.jsx'

describe('scroll progress indicator', () => {
  it('tracks document scroll and clamps progress to the page boundaries', async () => {
    const root = document.documentElement
    Object.defineProperties(root, {
      scrollHeight: { configurable: true, value: 2000 },
      clientHeight: { configurable: true, value: 1000 },
      scrollTop: { configurable: true, writable: true, value: 500 },
    })
    const { container } = render(<ScrollProgress />)
    const bar = container.querySelector('div > div > div')

    await waitFor(() => expect(bar.style.width).toBe('50%'))
    act(() => {
      root.scrollTop = 1500
      window.dispatchEvent(new Event('scroll'))
    })
    await waitFor(() => expect(bar.style.width).toBe('100%'))

    act(() => {
      root.scrollTop = -10
      window.dispatchEvent(new Event('scroll'))
    })
    await waitFor(() => expect(bar.style.width).toBe('0%'))
  })

  it('coalesces repeated scroll events into one animation frame', async () => {
    const root = document.documentElement
    Object.defineProperties(root, {
      scrollHeight: { configurable: true, value: 2000 },
      clientHeight: { configurable: true, value: 1000 },
      scrollTop: { configurable: true, writable: true, value: 0 },
    })
    render(<ScrollProgress />)
    await new Promise((resolve) => window.setTimeout(resolve, 5))
    const requestFrame = vi.spyOn(window, 'requestAnimationFrame')

    act(() => {
      window.dispatchEvent(new Event('scroll'))
      window.dispatchEvent(new Event('scroll'))
      window.dispatchEvent(new Event('scroll'))
    })

    expect(requestFrame).toHaveBeenCalledOnce()
  })
})
