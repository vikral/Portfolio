import { describe, expect, it } from 'vitest'
import { validateContactForm } from './contactForm.js'

const validForm = {
  name: 'Shubham Kumar',
  email: 'shubham@example.com',
  phone: '+91 98765 43210',
  message: 'I would like to discuss a website project.',
}

describe('contact form validation', () => {
  it('requires every field and reports all missing values together', () => {
    expect(validateContactForm({ name: ' ', email: '', phone: '', message: '' })).toEqual({
      name: 'Name is required.',
      email: 'Email is required.',
      phone: 'Phone number is required.',
      message: 'Message is required.',
    })
  })

  it('rejects malformed email, phone without enough digits, and short messages', () => {
    expect(validateContactForm({
      ...validForm,
      email: 'not-an-email',
      phone: '--------',
      message: 'short',
    })).toEqual({
      email: 'Enter a valid email address.',
      phone: 'Enter a valid phone number.',
      message: 'Message must be at least 10 characters.',
    })
  })

  it('accepts a valid contact request with whitespace around the name and message', () => {
    expect(validateContactForm({
      ...validForm,
      name: '  Shubham  ',
      message: '  This message has enough characters.  ',
    })).toEqual({})
  })
})
