'use client'

import { useEffect, useState } from 'react'
import { Check, X } from 'lucide-react'

interface ToastProps {
  message: string
  isVisible: boolean
  onClose: () => void
  duration?: number
}

export default function Toast({
  message,
  isVisible,
  onClose,
  duration = 3000,
}: ToastProps) {
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setIsExiting(true)
        setTimeout(onClose, 300)
      }, duration)

      return () => clearTimeout(timer)
    }
  }, [isVisible, duration, onClose])

  if (!isVisible) return null

  return (
    <div className="fixed right-4 top-4 z-50">
      <div
        className={`flex items-center gap-3 rounded-lg bg-base-200 px-4 py-3 shadow-lg ${
          isExiting ? 'animate-slide-out-right' : 'animate-slide-in-right'
        }`}
        role="alert"
        aria-live="polite"
      >
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-success/20">
          <Check className="h-4 w-4 text-success" />
        </div>
        <span className="text-sm font-medium text-base-content">{message}</span>
        <button
          onClick={() => {
            setIsExiting(true)
            setTimeout(onClose, 300)
          }}
          className="ml-2 flex h-11 w-11 items-center justify-center rounded-lg text-neutral-content hover:bg-base-300 hover:text-base-content"
          aria-label="Dismiss"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}
