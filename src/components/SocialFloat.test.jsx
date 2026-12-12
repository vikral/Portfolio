import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import SocialFloat from './SocialFloat.jsx'

const initialWidth = window.innerWidth
const initialScrollY = window.scrollY

afterEach(() => {
  window.innerWidth = initialWidth
  window.scrollY = initialScrollY
})

it.each([390, 900, 1200])('stays open for a short scroll and reopens at the top at %ipx', (width) => {
  window.innerWidth = width
  render(<SocialFloat />)

  if (width < 1100) fireEvent.click(screen.getByRole('button', { name: 'Expand social links' }))

  expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeVisible()
  window.scrollY = 48
  fireEvent.scroll(window)
  expect(screen.getByRole('button', { name: 'Collapse social links' })).toHaveAttribute('aria-expanded', 'true')

  window.scrollY = 120
  fireEvent.scroll(window)
  expect(screen.queryByRole('link', { name: 'LinkedIn' })).not.toBeInTheDocument()

  const toggle = screen.getByRole('button', { name: 'Expand social links' })
  expect(toggle).toHaveAttribute('aria-expanded', 'false')
  fireEvent.click(toggle)
  expect(toggle).toHaveAttribute('aria-expanded', 'true')
  fireEvent.scroll(window)
  expect(toggle).toHaveAttribute('aria-expanded', 'false')

  window.scrollY = 0
  fireEvent.scroll(window)
  expect(toggle).toHaveAttribute('aria-expanded', 'true')
})
