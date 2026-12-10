import { useSyncExternalStore } from 'react'

function subscribeToWidth(callback) {
  let frame = 0
  const handler = () => {
    if (frame) return
    frame = window.requestAnimationFrame(() => {
      frame = 0
      callback()
    })
  }
  window.addEventListener('resize', handler)
  return () => {
    window.removeEventListener('resize', handler)
    if (frame) window.cancelAnimationFrame(frame)
  }
}

function getWidth() {
  return window.innerWidth
}

function getServerWidth() {
  return 1200
}

export function useResponsive() {
  const width = useSyncExternalStore(subscribeToWidth, getWidth, getServerWidth)

  return {
    isMobile: width < 768,
    isTablet: width >= 768 && width < 1100,
    isDesktop: width >= 1100,
    width,
  }
}
