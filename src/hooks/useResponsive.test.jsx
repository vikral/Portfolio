import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useResponsive } from './useResponsive.js'

describe('useResponsive breakpoints', () => {
  it.each([
    [767, true, false, false],
    [768, false, true, false],
    [1099, false, true, false],
    [1100, false, false, true],
  ])('classifies width %i', (width, isMobile, isTablet, isDesktop) => {
    window.innerWidth = width
    const { result } = renderHook(() => useResponsive())

    expect(result.current).toMatchObject({ width, isMobile, isTablet, isDesktop })
  })

  it('updates the width after a resize event', async () => {
    window.innerWidth = 390
    const { result } = renderHook(() => useResponsive())

    await act(async () => {
      window.innerWidth = 1100
      window.dispatchEvent(new Event('resize'))
      await new Promise((resolve) => window.setTimeout(resolve, 5))
    })

    expect(result.current).toMatchObject({ width: 1100, isDesktop: true, isMobile: false })
  })
})
