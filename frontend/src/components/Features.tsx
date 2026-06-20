'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Sparkles,
  MessageSquare,
  CheckCircle2,
  CalendarClock,
  Search,
  BellRing,
  Ticket,
  PenLine,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'

const features: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: CalendarClock,
    title: 'Schedules & reschedules',
    body: 'Across Google, Outlook, and Apple Calendar — she books the meeting, moves the call, and resolves conflicts without the back-and-forth.',
  },
  {
    icon: Search,
    title: 'Researches & briefs',
    body: 'Ask anything you\u2019d normally search for. She digs through the web, summarizes, and hands back the answer — not a wall of links.',
  },
  {
    icon: BellRing,
    title: 'Tracks & follows up',
    body: 'Deadlines, birthdays, and loose ends. She remembers, nudges at the right moment, and chases the replies you\u2019re waiting on.',
  },
  {
    icon: Ticket,
    title: 'Books & reserves',
    body: 'Restaurants, appointments, flights, hotels. She finds availability, completes the booking, and puts it on your calendar.',
  },
  {
    icon: PenLine,
    title: 'Drafts & sends',
    body: 'Emails, messages, and notes written in your voice — and, when you say so, sent on your behalf so nothing sits in drafts.',
  },
  {
    icon: ShieldCheck,
    title: 'Private by default',
    body: 'Your conversations stay with Donna. No training on your data, no selling it on. She works for you, and only you.',
  },
]

export default function Features() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="features"
      ref={sectionRef}
      className="mx-auto max-w-5xl scroll-mt-24 px-4 py-16 md:py-24"
    >
      <div
        className={`mx-auto max-w-2xl text-center ${
          isVisible ? 'animate-fade-in-up' : 'opacity-0'
        }`}
      >
        <p className="text-label text-primary mb-3">What she handles</p>
        <h2 className="text-h2 balance">Everything she takes off your plate</h2>
        <p className="text-body-lg pretty mt-4 text-neutral-content">
          These aren&apos;t answers you act on later — they&apos;re tasks Donna
          carries through to done, across the tools you already use.
        </p>
      </div>

      {/* Conversation proof — the product in action */}
      <div
        className={`glass-strong mt-12 overflow-hidden rounded-2xl shadow-xl shadow-black/5 ${
          isVisible ? 'animate-fade-in-up' : 'opacity-0'
        }`}
        style={{ animationDelay: '100ms' }}
      >
        <div className="grid md:grid-cols-3">
          <div className="relative overflow-hidden border-b border-base-content/10 p-6 md:border-b-0 md:border-r md:p-8">
            <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-primary/15 blur-2xl" />
            <div className="relative">
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-content">
                  <MessageSquare className="h-[18px] w-[18px]" />
                </span>
                <h3 className="text-h4">Just talk to her</h3>
              </div>
              <p className="text-body text-neutral-content">
                No commands or syntax. Tell her what you need the same way you&apos;d
                tell a friend.
              </p>
            </div>
          </div>

          <div className="p-6 md:col-span-2 md:p-8">
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[10px] font-semibold text-primary">
                  YOU
                </div>
                <div className="rounded-2xl rounded-tl-sm bg-primary/10 px-4 py-3">
                  <p className="text-body-sm">
                    Book a dinner for me and Sarah next Thursday around 7pm,
                    somewhere with outdoor seating in SoHo.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-content">
                  <Sparkles className="h-3.5 w-3.5" />
                </div>
                <div className="rounded-2xl rounded-tl-sm bg-base-content/5 px-4 py-3">
                  <div className="text-body-sm space-y-2">
                    <p>
                      Done. Reserved The Dutch at 7:15 — their garden patio is
                      open — and texted Sarah the details.
                    </p>
                    <p className="flex items-center gap-1.5 text-secondary">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span className="text-xs">Added to your calendar</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:mt-10">
        {features.map(({ icon: Icon, title, body }, i) => (
          <div
            key={title}
            className={`group rounded-2xl border border-base-content/10 bg-base-200/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 ${
              isVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: `${150 + i * 80}ms` }}
          >
            <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-content">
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
