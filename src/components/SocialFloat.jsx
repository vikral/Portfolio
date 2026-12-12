import React, { useEffect, useId, useState } from 'react'
import { useResponsive } from '../hooks/useResponsive.js'

const COLLAPSE_SCROLL_DISTANCE = 96

const links = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/vikral/',
    background: '#0A66C2',
    icon: <path fill="currentColor" stroke="none" d="M6.4 9.5h3.1V19H6.4zM8 5a1.8 1.8 0 1 1 0 3.6A1.8 1.8 0 0 1 8 5Zm3.4 4.5h3v1.3c.6-1 1.5-1.5 2.8-1.5 2.6 0 3.2 1.7 3.2 4V19h-3.1v-5c0-1.2-.1-2.2-1.4-2.2-1.4 0-1.5 1-1.5 2.1V19h-3z" />,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/vikral/',
    background: '#593B93',
    icon: <path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65a3.86 3.86 0 0 1 1.03 2.68c0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />,
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/vikral_',
    background: 'linear-gradient(145deg, #7232BD, #C02670 55%, #D56524)',
    icon: <><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="12" cy="12" r="3.5"/><circle cx="16.8" cy="7.3" r="1" fill="currentColor" stroke="none"/></>,
  },
  {
    label: 'X',
    href: 'https://x.com/iamvikral',
    background: '#27272A',
    icon: <path d="M5 4h3.8L19 20h-3.8L5 4Zm13.5 0-5.6 6.3M5.5 20l5.7-6.5"/>,
  },
  {
    label: 'Email',
    href: 'mailto:vikralshubham1@gmail.com',
    background: '#B93620',
    icon: <><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4.5 7 7.5 6 7.5-6"/></>,
  },
]

export default function SocialFloat() {
  const { isMobile, isTablet } = useResponsive()
  const compact = isMobile || isTablet
  const [open, setExpanded] = useState(null)
  const expanded = open ?? !compact
  const linksId = useId()

  useEffect(() => {
    const updateFromScroll = () => {
      if (window.scrollY <= 0) setExpanded(true)
      else if (window.scrollY >= COLLAPSE_SCROLL_DISTANCE) setExpanded(false)
    }

    if (window.scrollY >= COLLAPSE_SCROLL_DISTANCE) updateFromScroll()
    window.addEventListener('scroll', updateFromScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateFromScroll)
  }, [])

  return (
    <nav aria-label="Social media and contact links" style={{
      position:'fixed', zIndex:900, right:compact?'12px':'24px', bottom:compact?'max(82px, calc(72px + env(safe-area-inset-bottom)))':'max(16px, env(safe-area-inset-bottom))',
      display:'flex', flexDirection:compact?'row':'column',
      padding:compact?'8px':'10px', background:'rgba(13,13,13,.9)', border:'1px solid #ffffff1c',
      borderRadius:'999px', backdropFilter:'blur(14px)', WebkitBackdropFilter:'blur(14px)',
      boxShadow:'0 8px 28px rgba(0,0,0,.3)',
    }}>
      <div id={linksId} className="social-float-panel" data-compact={compact} data-expanded={expanded} inert={expanded ? undefined : ''} aria-hidden={expanded ? undefined : true}>
        <div className="social-float-panel-viewport">
          <div className="social-float-links">
            {links.map(({ label, icon, href, background }) => (
              <a key={label} className="social-float-link" href={href} aria-label={label} title={label}
                target={href.startsWith('http')?'_blank':undefined}
                rel={href.startsWith('http')?'noopener noreferrer':undefined}
                style={{ width: compact ? 42 : 40, height: compact ? 42 : 40, background }}>
                <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
              </a>
            ))}
          </div>
        </div>
      </div>
      <button type="button" onClick={()=>setExpanded(!expanded)} aria-label={expanded?'Collapse social links':'Expand social links'} aria-expanded={expanded} aria-controls={linksId}
        style={{width:compact?'42px':'40px',height:compact?'42px':'40px',display:'grid',placeItems:'center',flexShrink:0,borderRadius:'50%',border:'1px solid #ffffff24',color:'var(--cream)',background:expanded?'#ffffff08':'var(--accent)',fontSize:'20px',lineHeight:1,padding:0,cursor:'pointer',transition:'transform .2s,background .2s'}}
        onMouseEnter={e=>{e.currentTarget.style.background='var(--accent)'}}
        onMouseLeave={e=>{e.currentTarget.style.background=expanded?'#ffffff08':'var(--accent)'}}>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" style={{display:'block',transform:expanded?(compact?'rotate(0deg)':'rotate(90deg)'):(compact?'rotate(180deg)':'rotate(-90deg)'),transition:'transform .2s'}}>
          <path d="M10 3.5 5.5 8l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </nav>
  )
}
