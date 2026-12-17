import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'

// Only UI state crosses this boundary until the team agrees on an account service.
export function useAccountSubmission() {
  const [status, setStatus] = useState('idle')
  const navigate = useNavigate()

  useEffect(() => {
    if (import.meta.env.DEV) {
      if (status === 'pending') {
        const timer = setTimeout(() => setStatus('success'), 500)
        return () => clearTimeout(timer)
      }
      if (status === 'success') {
        const timer = setTimeout(() => navigate('/dashboard'), 900)
        return () => clearTimeout(timer)
      }
    }
  }, [status, navigate])

  let message = ''
  if (status === 'error') message = 'Authentication is unavailable. No details were submitted.'
  if (import.meta.env.DEV && status === 'success') message = 'Demo validation passed. Opening the dashboard…'

  return {
    status,
    message,
    submit: () => setStatus(import.meta.env.DEV ? 'pending' : 'error'),
    reset: () => setStatus('idle'),
  }
}
