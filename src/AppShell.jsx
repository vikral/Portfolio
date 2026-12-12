import React, { Suspense, lazy } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Preloader from './components/Preloader.jsx'
import SocialFloat from './components/SocialFloat.jsx'
import MobileNav from './components/MobileNav.jsx'
import { usePageMeta } from './hooks/usePageMeta.js'
import { caseStudies } from './data/caseStudy.js'

const clientPages = {
  Home: lazy(() => import('./App.jsx')),
  BlogList: lazy(() => import('./pages/BlogList.jsx')),
  BlogDetail: lazy(() => import('./pages/BlogDetail.jsx')),
  KnowMe: lazy(() => import('./pages/KnowMe.jsx')),
  CaseStudy: lazy(() => import('./pages/CaseStudy.jsx')),
}

export default function AppShell({
  pages = clientPages,
  Preloader: PreloaderComponent = Preloader,
  SocialFloat: SocialFloatComponent = SocialFloat,
  MobileNav: MobileNavComponent = MobileNav,
}) {
  const CaseStudyPage = pages.CaseStudy ?? clientPages.CaseStudy
  return (
    <>
      <PreloaderComponent />
      <Suspense fallback={<main aria-label="Loading page" style={{ minHeight: '100vh', background: 'var(--cream)' }} />}>
        <Routes>
          <Route path="/" element={<pages.Home />} />
          <Route path="/blog" element={<pages.BlogList />} />
          <Route path="/blog/:id" element={<pages.BlogDetail />} />
          <Route path="/know-me" element={<pages.KnowMe />} />
          {caseStudies.map((study) => (
            <Route key={study.path} path={study.path} element={<CaseStudyPage study={study} />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <SocialFloatComponent />
      <MobileNavComponent />
    </>
  )
}

function NotFound() {
  const location = useLocation()
  usePageMeta({ title: 'Page Not Found', description: 'The requested page could not be found.', path: location.pathname, noindex: true })
  return <main style={{ minHeight: '100vh', display: 'grid', placeContent: 'center', textAlign: 'center', gap: '12px', background: 'var(--cream)', color: 'var(--ink)' }}>
    <h1>Page not found</h1>
    <a href="/" style={{ color: 'var(--accent-strong)' }}>Return to the homepage</a>
  </main>
}
