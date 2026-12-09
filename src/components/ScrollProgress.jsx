import React, { useEffect, useRef } from 'react'

export default function ScrollProgress() {
  const progressRef = useRef(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        const el = document.documentElement
        const maxScroll = el.scrollHeight - el.clientHeight
        const top = el.scrollTop || document.body.scrollTop
        const progress = maxScroll > 0 ? Math.min(100, Math.max(0, (top / maxScroll) * 100)) : 0
        if (progressRef.current) progressRef.current.style.width = `${progress}%`
      })
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0,
      height: '3px', zIndex: 9999,
      background: 'var(--light)',
    }}>
      <div ref={progressRef} style={{
        height: '100%',
        width: '0%',
        background: 'linear-gradient(90deg, var(--accent), var(--warm))',
        transition: 'width 0.05s linear',
        boxShadow: '0 0 8px var(--accent)',
      }} />
    </div>
  )
}
