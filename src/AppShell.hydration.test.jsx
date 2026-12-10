import React, { act } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { MemoryRouter, StaticRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import AppShell from './AppShell.jsx'
import Home from './App.jsx'
import BlogList from './pages/BlogList.jsx'
import BlogDetail from './pages/BlogDetail.jsx'
import KnowMe from './pages/KnowMe.jsx'

const pages = { Home, BlogList, BlogDetail, KnowMe }

describe('server-rendered app hydration', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('renders the homepage main landmark and gives article links unique accessible names', () => {
    const markup = renderToString(
      <StaticRouter location="/">
        <AppShell pages={pages} />
      </StaticRouter>
    )
    const articleLinkNames = [...markup.matchAll(/aria-label="Read article: ([^"]+)"/g)]
      .map((match) => match[1])

    expect(markup).toContain('<main>')
    expect(articleLinkNames).toHaveLength(3)
    expect(new Set(articleLinkNames).size).toBe(3)
  })

  it('hydrates a prerendered article without replacing server content', async () => {
    const path = '/blog/ai-generated-websites-are-not-always-effective'
    const container = document.createElement('div')
    container.innerHTML = renderToString(
      <StaticRouter location={path}>
        <AppShell pages={pages} />
      </StaticRouter>
    )
    document.body.appendChild(container)
    const serverArticleHeading = container.querySelector('h1')
    const errors = []
    vi.spyOn(console, 'error').mockImplementation((...args) => errors.push(args.join(' ')))

    await act(async () => {
      hydrateRoot(
        container,
        <MemoryRouter initialEntries={[path]}>
          <AppShell />
        </MemoryRouter>
      )
      await new Promise((resolve) => setTimeout(resolve, 20))
    })

    expect(container.innerHTML).toContain('AI-Generated Websites: A Business Readiness Checklist Before Launch')
    expect(container.querySelector('h1')).toBe(serverArticleHeading)
    expect(errors).toEqual([])
  })
})
