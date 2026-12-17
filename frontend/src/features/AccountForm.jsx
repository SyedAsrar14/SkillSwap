import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Button, Card, Input } from '../components/Foundation.jsx'
import { passwordPolicy, validateAccount } from '../utils/accountValidation.js'
import { useAccountSubmission } from './useAccountSubmission.js'

export default function AccountForm({ registering = false }) {
  const [values, setValues] = useState({
    email: '', password: '', ...(registering && { fullName: '', confirmPassword: '' }),
  })
  const [touched, setTouched] = useState({})
  const [attempted, setAttempted] = useState(false)
  const [invalidField, setInvalidField] = useState(null)
  const { status, message, submit, reset } = useAccountSubmission()
  const errors = validateAccount(values, registering)
  const busy = status === 'pending' || status === 'success'

  useEffect(() => {
    if (invalidField) {
      invalidField.focus()
      setInvalidField(null)
    }
  }, [invalidField])

  function field(name) {
    return {
      name, required: true, value: values[name], readOnly: busy,
      error: (attempted || touched[name]) && errors[name],
      onBlur: () => setTouched(previous => ({ ...previous, [name]: true })),
      onChange: event => {
        setValues({ ...values, [name]: event.target.value })
        reset()
      },
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (busy) return
    setAttempted(true)
    const first = Object.keys(errors)[0]
    if (first) {
      // Focus after React has attached the error description to the input.
      setInvalidField(event.currentTarget.elements.namedItem(first))
      return
    }
    submit()
  }

  const action = registering ? 'Create an account' : 'Log in'
  return <Card className="account-card">
    <div>
      <h1>{action}</h1>
      <p>{registering
        ? 'Start as a learner. Teaching skills and evidence can be added later in your profile.'
        : 'Welcome back to SkillSwap.'}</p>
    </div>
    <p className="account-notice" id="account-notice">
      {import.meta.env.DEV
        ? 'Development demo only. Use sample details. Valid entries open the dashboard without signing in or creating an account.'
        : 'Authentication is unavailable until the account service is connected. Please do not enter real credentials.'}
    </p>
    <form method="post" noValidate aria-describedby="account-notice" onSubmit={handleSubmit}>
      {registering && <Input label="Full name" autoComplete="name" {...field('fullName')} />}
      <Input label="Email address" type="email" autoComplete="email" autoCapitalize="none" {...field('email')} />
      <Input label="Password" type="password" autoComplete={registering ? 'new-password' : 'current-password'}
        hint={registering ? `Use at least ${passwordPolicy.minLength} characters. A longer, unique passphrase is stronger.` : undefined}
        success={registering && values.password.length >= passwordPolicy.minLength && 'Minimum length met.'}
        {...field('password')} />
      {registering && <Input label="Confirm password" type="password" autoComplete="new-password"
        success={values.confirmPassword && values.confirmPassword === values.password && 'Passwords match.'}
        {...field('confirmPassword')} />}
      <Button type="submit" loading={status === 'pending'} disabled={busy}>
        {status === 'pending' ? 'Checking form…' : action}
      </Button>
      <div role="status" className={status === 'error' || (attempted && Object.keys(errors).length) ? 'ss-error' : 'ss-success'}>
        {message || (attempted && Object.keys(errors).length > 0 && 'Check the highlighted fields.')}
      </div>
    </form>
    <p>{registering ? 'Already have an account?' : 'New to SkillSwap?'}{' '}
      <Link to={registering ? '/login' : '/register'}>{registering ? 'Log in' : 'Create an account'}</Link>
    </p>
    <Link to="/" className="back-home">Back to home</Link>
  </Card>
}
