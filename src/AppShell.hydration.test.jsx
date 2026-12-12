import React, { act } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { MemoryRouter, StaticRouter } from 'react-router-dom'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import AppShell from './AppShell.jsx'
import Home from './App.jsx'
import BlogList from './pages/BlogList.jsx'
import BlogDetail from './pages/BlogDetail.jsx'
import KnowMe from './pages/KnowMe.jsx'
import CaseStudy from './pages/CaseStudy.jsx'
import { blueRoseCaseStudy } from './data/caseStudy.js'
import { bucketListRaffleCaseStudy } from './data/bucketListRaffle.js'
import { frontFieldCaseStudy } from './data/frontField.js'

const pages = { Home, BlogList, BlogDetail, KnowMe, CaseStudy }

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

    expect(markup).toContain('<main class="portfolio-home">')
    const home = document.createElement('div')
    home.innerHTML = markup
    const caseStudyLink = home.querySelector(`a[href="${blueRoseCaseStudy.path}"]`)
    expect(caseStudyLink).toHaveTextContent('View case study')
    expect(caseStudyLink.closest('article').querySelector('h3')).toHaveTextContent('BlueRoseOne')
    const raffleLink = home.querySelector(`a[href="${bucketListRaffleCaseStudy.path}"]`)
    expect(raffleLink.closest('article').querySelector('h3')).toHaveTextContent('BucketListRaffle')
    const frontFieldLink = home.querySelector(`#work a[href="${frontFieldCaseStudy.path}"]`)
    expect(frontFieldLink.closest('article').querySelector('h3')).toHaveTextContent('frontfield')
    expect(home.querySelector('#more-projects')).toHaveTextContent('Langly Plugin')
    expect(home.querySelector('#more-projects')).not.toHaveTextContent('Rashmi Trivedi')
    expect(articleLinkNames).toHaveLength(3)
    expect(new Set(articleLinkNames).size).toBe(3)
  })

  it('renders a jump link for every case study section and starts the first journey step expanded', () => {
    const markup = renderToString(
      <StaticRouter location={blueRoseCaseStudy.path}>
        <AppShell pages={pages} />
      </StaticRouter>
    )
    const page = document.createElement('div')
    page.innerHTML = markup
    const contents = page.querySelector('nav[aria-label="On this page"]')

    for (const { id } of blueRoseCaseStudy.sections) {
      expect(contents.querySelector(`a[href="#${id}"]`)).not.toBeNull()
      expect(page.querySelector(`section[id="${id}"]`)).not.toBeNull()
    }
    expect(page.querySelector('#journey details').open).toBe(true)
  })

  it.each([
    ['Hire Me', 'contact'],
    [/Selected work/, 'work'],
  ])('scrolls to the homepage section from the case study link %s', async (name, id) => {
    render(
      <MemoryRouter initialEntries={[blueRoseCaseStudy.path]}>
        <AppShell pages={pages} />
      </MemoryRouter>
    )

    fireEvent.click(screen.getByRole('link', { name }))
    const target = document.getElementById(id)
    expect(target).not.toBeNull()
    target.scrollIntoView = vi.fn()
    await waitFor(() => expect(target.scrollIntoView).toHaveBeenCalledOnce())
  })

  it.each([
    ['/blog/ai-generated-websites-are-not-always-effective', 'AI-Generated Websites: A Business Readiness Checklist Before Launch'],
    [blueRoseCaseStudy.path, 'Author dashboard and royalty calculator'],
    [bucketListRaffleCaseStudy.path, 'Configure raffles and record winning outcomes'],
    [frontFieldCaseStudy.path, 'From the admin bar to the right field'],
  ])('hydrates %s without replacing server content', async (path, expectedText) => {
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

    expect(container.innerHTML).toContain(expectedText)
    expect(container.querySelector('h1')).toBe(serverArticleHeading)
    expect(errors).toEqual([])
  })
})
