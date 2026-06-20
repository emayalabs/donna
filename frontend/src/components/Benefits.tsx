'use client'

import { useEffect, useRef, useState } from 'react'
import { Zap, Layers, Clock, type LucideIcon } from 'lucide-react'

const benefits: {
  icon: LucideIcon
  title: string
  body: string
  highlight?: boolean
}[] = [
  {
    icon: Zap,
    title: 'She acts on your behalf',
    body: 'Donna goes beyond chat. She books the table, sends the email, moves the meeting, and closes the loop — taking real actions end to end, not just suggestions.',
    highlight: true,
  },
  {
    icon: Layers,
    title: 'One assistant, every tool',
    body: 'She works across the calendar, email, and apps you already use. No new dashboard to learn — she fits into the way you already work.',
  },
  {
    icon: Clock,
    title: 'Hours back, every week',
    body: 'Hand off the scheduling, admin, and follow-ups that quietly eat your day, and get that time back for the work that actually matters.',
  },
]

export default function Benefits() {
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
    <section ref={ref} className="mx-auto max-w-5xl px-4 py-16 md:py-24">
      <div
        className={`mx-auto max-w-2xl text-center ${
          visible ? 'animate-fade-in-up' : 'opacity-0'
        }`}
      >
        <p className="text-label text-primary mb-3">Why Donna</p>
        <h2 className="text-h2 balance">
          Not another chatbot. An assistant that does the work.
        </h2>
        <p className="text-body-lg pretty mt-4 text-neutral-content">
          Most AI tools stop at advice. Donna is agentic — she carries the task
          through to done, so you are not left with a to-do list.
        </p>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {benefits.map(({ icon: Icon, title, body, highlight }, i) => (
          <div
            key={title}
            className={`rounded-2xl border p-6 md:p-7 ${
              highlight
                ? 'border-secondary/30 bg-secondary/5'
                : 'border-base-content/10 bg-base-200/50'
            } ${visible ? 'animate-fade-in-up' : 'opacity-0'}`}
            style={{ animationDelay: `${120 + i * 90}ms` }}
          >
            <span
              className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl ${
                highlight
                  ? 'bg-secondary/15 text-secondary'
                  : 'bg-primary/10 text-primary'
              }`}
            >
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="text-h4 mb-2">{title}</h3>
            <p className="text-body text-neutral-content">{body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
