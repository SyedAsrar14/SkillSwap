// Provisional frontend guidance. Agree on the final policy with Developer 2.
export const passwordPolicy = { minLength: 8 }

export function validateAccount(values, registering) {
  const errors = {}
  if (registering && !values.fullName.trim()) errors.fullName = 'Enter your full name.'

  const email = values.email.trim()
  if (!email) errors.email = 'Enter your email address.'
  else if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) {
    errors.email = 'Enter a complete address, such as name@example.org.'
  }

  if (!values.password) errors.password = 'Enter your password.'
  else if (registering && values.password.length < passwordPolicy.minLength) {
    errors.password = `Use at least ${passwordPolicy.minLength} characters.`
  }

  if (registering) {
    if (!values.confirmPassword) errors.confirmPassword = 'Repeat your password.'
    else if (values.confirmPassword !== values.password) errors.confirmPassword = 'The passwords don’t match.'
  }
  return errors
}
