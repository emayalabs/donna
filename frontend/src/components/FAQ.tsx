import { site } from '@/lib/site'

const faqs: { q: string; a: string }[] = [
  {
    q: 'How is Donna different from ChatGPT or other AI assistants?',
    a: 'Most AI assistants answer questions and leave the doing to you. Donna is agentic — she takes action on your behalf. She actually books the table, sends the email, and moves the meeting across your connected apps, then reports back when it is done.',
  },
  {
    q: 'What can Donna actually do?',
    a: 'Donna handles the everyday logistics that eat your time: scheduling and rescheduling meetings, research and summaries, reminders and follow-ups, reservations and bookings, and drafting or sending emails and messages — all through natural conversation.',
  },
  {
    q: 'How does Donna connect to my apps?',
    a: 'You securely link the tools you already use — like Google, Outlook, and Apple Calendar — in a couple of taps. Donna works inside those tools instead of asking you to learn a new one.',
  },
  {
    q: 'Is my data private?',
    a: 'Yes. Your conversations stay between you and Donna. We do not train models on your personal data or sell it to third parties. Privacy is built into how she works.',
  },
  {
    q: 'Do I need to learn special commands?',
    a: 'No. There are no menus, syntax, or prompt tricks. Talk or type the way you would to a trusted colleague, and Donna figures out the intent and the steps.',
  },
  {
    q: 'When will I get access?',
    a: 'Donna is in private beta and we are onboarding new users in batches. Join the waitlist and we will email you as soon as your spot opens up.',
  },
]

export default function FAQ() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }

  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-label text-primary mb-3">FAQ</p>
        <h2 className="text-h2 balance">Questions, answered</h2>
        <p className="text-body-lg pretty mt-4 text-neutral-content">
          Still curious? Email us at{' '}
          <a
            href={`mailto:${site.email}`}
            className="text-primary underline-offset-4 hover:underline"
          >
            {site.email}
          </a>
          .
        </p>
      </div>

      <div className="mt-10 space-y-3">
        {faqs.map(({ q, a }, i) => (
          <details
            key={q}
            className="group rounded-2xl border border-base-content/10 bg-base-200/50 px-5 py-1 [&_summary::-webkit-details-marker]:hidden"
            {...(i === 0 ? { open: true } : {})}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left">
              <span className="text-h4 text-base-content">{q}</span>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-base-content/15 text-neutral-content transition-transform group-open:rotate-45">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                </svg>
              </span>
            </summary>
            <p className="text-body pretty pb-5 pr-10 text-neutral-content">{a}</p>
          </details>
        ))}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  )
}
