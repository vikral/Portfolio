import React from 'react'
import { act, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useFadeIn } from './useFadeIn.js'

function FadeTarget() {
  const ref = useFadeIn(25)
  return <div ref={ref}>Target</div>
}

describe('useFadeIn behavior', () => {
  it('reveals an observed element and disconnects after intersection', () => {
    let callback
    const disconnect = vi.fn()
    const observe = vi.fn()
    Object.defineProperty(window, 'IntersectionObserver', {
      configurable: true,
      writable: true,
      value: vi.fn(function (observerCallback) {
        callback = observerCallback
        this.observe = observe
        this.disconnect = disconnect
      }),
    })
    render(<FadeTarget />)

    const target = screen.getByText('Target')
    expect(observe).toHaveBeenCalledWith(target)
    expect(target.style.opacity).toBe('0')

    act(() => callback([{ isIntersecting: true }]))
    expect(target.style.opacity).toBe('1')
    expect(target.style.transform).toBe('none')
    expect(disconnect).toHaveBeenCalledOnce()
  })

  it('does not hide content when IntersectionObserver is unavailable', () => {
    Object.defineProperty(window, 'IntersectionObserver', { configurable: true, writable: true, value: undefined })
    render(<FadeTarget />)

    const target = screen.getByText('Target')
    expect(target.style.opacity).toBe('')
    expect(target.style.transform).toBe('')
  })

  it('skips animation when reduced motion is requested', () => {
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: vi.fn().mockReturnValue({ matches: true }),
    })
    const observe = vi.fn()
    Object.defineProperty(window, 'IntersectionObserver', {
      configurable: true,
      writable: true,
      value: vi.fn(function () {
        this.observe = observe
        this.disconnect = vi.fn()
      }),
    })
    render(<FadeTarget />)

    const target = screen.getByText('Target')
    expect(observe).not.toHaveBeenCalled()
    expect(target.style.opacity).toBe('')
  })
})
