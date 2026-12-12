import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './pages/CaseStudy.css'
import AppShell from './AppShell.jsx'
import { caseStudies } from './data/caseStudy.js'

const rootElement = document.getElementById('root')
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  </React.StrictMode>
)

function normalizePath(path) {
  return path.length > 1 ? path.replace(/\/+$/, '') : path
}

function getRouteModule(path) {
  if (path === '/') return () => import('./App.jsx')
  if (path === '/blog') return () => import('./pages/BlogList.jsx')
  if (path === '/know-me') return () => import('./pages/KnowMe.jsx')
  if (caseStudies.some((study) => study.path === path)) return () => import('./pages/CaseStudy.jsx')
  if (/^\/blog\/[^/]+$/.test(path)) return () => import('./pages/BlogDetail.jsx')
  return null
}

const currentPath = normalizePath(window.location.pathname)
const prerenderedPath = rootElement.dataset.prerenderedRoute

if (rootElement.hasChildNodes() && prerenderedPath === currentPath) {
  const loadRoute = getRouteModule(currentPath)
  if (loadRoute) {
    loadRoute().then(
      () => hydrateRoot(rootElement, app),
      (error) => console.error(`Unable to load prerendered route "${currentPath}".`, error)
    )
  } else {
    createRoot(rootElement).render(app)
  }
} else {
  createRoot(rootElement).render(app)
}
