'use client'

import { useId, useRef, useState } from 'react'
import { ArrowRight, Loader2 } from 'lucide-react'
import { usePostHog } from 'posthog-js/react'
import Toast from './Toast'
import { AnalyticsEvent } from '@/lib/analytics'

export default function WaitlistForm() {
  const posthog = usePostHog()
  const fieldId = useId()
  const inputId = `waitlist-email-${fieldId}`
  const errorId = `email-error-${fieldId}`
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [successMessage, setSuccessMessage] = useState(
    "You're on the list. We'll be in touch when Donna is ready."
  )
  const [showToast, setShowToast] = useState(false)
  // Only count "started filling" once per mounted form.
  const startedFilling = useRef(false)

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const handleStartFilling = () => {
    if (startedFilling.current) return
    startedFilling.current = true
    posthog?.capture(AnalyticsEvent.waitlistInputFocused)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
  
    posthog?.capture(AnalyticsEvent.waitlistJoinClicked)

    if (!validateEmail(email)) {
      setError('Enter a valid email address')
      return
    }

    setIsSubmitting(true)
    setError('')

    try {
      console.log(`${process.env.NEXT_PUBLIC_BACKEND_URL}/waitlist`)
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/waitlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await res.json().catch(() => ({}))

      if (!res.ok) {
        setError(data.message || 'Something went wrong. Try again.')
        posthog?.capture(AnalyticsEvent.waitlistSignupFailed, {
          reason: res.status === 429 ? 'rate_limited' : 'server_error',
          status: res.status,
        })
        return
      }

      if (data.message) setSuccessMessage(data.message)
      setIsSubmitted(true)
      setShowToast(true)
      posthog?.capture(AnalyticsEvent.waitlistSignupSucceeded)
    } catch {
      setError('Could not reach the server. Check your connection.')
      posthog?.capture(AnalyticsEvent.waitlistSignupFailed, {
        reason: 'network_error',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <>
        <div className="flex items-center gap-3 rounded-lg border border-success/30 bg-success/5 px-4 py-3">
          <p className="text-body-sm text-success">{successMessage}</p>
        </div>
      </>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex gap-3 flex-row">
        <div className="flex-1">
          <label htmlFor={inputId} className="hidden text-body-sm font-medium mb-1.5 block text-base-content">
            Email address
          </label>
          <input
            id={inputId}
            type="email"
            value={email}
            onFocus={handleStartFilling}
            onChange={(e) => {
              handleStartFilling()
              setEmail(e.target.value)
              if (error) setError('')
            }}
            placeholder="you@example.com"
            required
            className={`input !outline-1 !outline-offset-0 focus:border-none w-full ${error ? 'input-error' : ''}`}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
          />
        </div>
        <div className="flex items-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary border-none"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span className="sr-only">Submitting</span>
              </>
            ) : (
              <>
                Join waitlist
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </div>
      {error && (
        <p id={errorId} className="text-body-sm mt-2 text-error" role="alert">
          {error}
        </p>
      )}
      <p className="text-body-sm mt-2 text-neutral-content">
        No spam. Early access only.
      </p>
    </form>
  )
}
