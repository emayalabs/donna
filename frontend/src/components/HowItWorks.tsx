'use client'

import { useEffect, useRef, useState } from 'react'
import { Link2, MessageSquare, CheckCircle2, type LucideIcon } from 'lucide-react'

const steps: {
  icon: LucideIcon
  title: string
  body: string
  highlight?: boolean
}[] = [
  {
    icon: Link2,
    title: 'Connect your tools',
    body: 'Link your calendar, email, and the apps you rely on in a couple of taps. Donna meets you where you already work.',
  },
  {
    icon: MessageSquare,
    title: 'Tell her what you need',
    body: 'Speak or type, anytime — “Move my 3pm to Friday” or “Find a dentist near me and book it.” No special syntax required.',
  },
  {
    icon: CheckCircle2,
    title: 'She takes it from there',
    body: 'Donna doesn\u2019t hand it back to you. She plans, books, drafts, and follows up on your behalf — then reports what she did.',
    highlight: true,
  },
]

export default function HowItWorks() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section
      id="how"
      ref={ref}
      className="relative scroll-mt-24 border-y border-base-content/10 bg-base-200/40"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 md:py-24">
        <div
          className={`mx-auto max-w-2xl text-center ${
            visible ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          <p className="text-label text-primary mb-3">How it works</p>
          <h2 className="text-h2 balance">Up and running in minutes</h2>
          <p className="text-body-lg pretty mt-4 text-neutral-content">
            No setup marathon. Connect, talk, and let Donna take it from there.
          </p>
        </div>

        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, body, highlight }, i) => (
            <li
              key={title}
              className={`relative rounded-2xl border p-6 md:p-7 ${
                highlight
                  ? 'border-secondary/30 bg-secondary/5'
                  : 'border-base-content/10 bg-base-100'
              } ${visible ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: `${120 + i * 90}ms` }}
            >
              <div className="mb-4 flex items-center justify-between">
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${
                    highlight
                      ? 'bg-secondary text-secondary-content'
                      : 'bg-primary/10 text-primary'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-h3 font-bold text-base-content/10">
                  0{i + 1}
                </span>
              </div>
              <h3 className="text-h4 mb-2">{title}</h3>
              <p className="text-body text-neutral-content">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
