export function validateContactForm(form) {
  const errors = {}
  const phoneDigits = form.phone.replace(/\D/g, '').length

  if (!form.name.trim()) errors.name = 'Name is required.'

  if (!form.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (!form.phone.trim()) {
    errors.phone = 'Phone number is required.'
  } else if (!/^\+?[\d\s\-().]{7,20}$/.test(form.phone) || phoneDigits < 7) {
    errors.phone = 'Enter a valid phone number.'
  }

  if (!form.message.trim()) {
    errors.message = 'Message is required.'
  } else if (form.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.'
  }

  return errors
}
