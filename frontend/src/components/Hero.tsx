import { Sparkles } from 'lucide-react'
import WaitlistForm from './WaitlistForm'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden px-4 pb-16 pt-28 sm:pb-20 md:pb-28 md:pt-36"
    >
      {/* Refined ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(60%_70%_at_50%_-15%,color-mix(in_oklab,var(--color-primary)_20%,transparent),transparent_75%)]" />
        <div className="animate-float-slow absolute -right-24 top-40 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--color-base-content)_4%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--color-base-content)_4%,transparent)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(60%_55%_at_50%_25%,black,transparent)]" />
      </div>

      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          <span className="text-label text-primary">
            Personal Agentic assistant
          </span>
        </div>

        <h1
          className="text-display balance mt-6 animate-fade-in-up"
          style={{ animationDelay: '80ms' }}
        >
          Tell Donna.{' '}
          <span className="text-gradient">Consider it done.</span>
        </h1>

        <p
          className="text-body-lg measure pretty mt-5 animate-fade-in-up text-neutral-content sm:mt-6"
          style={{ animationDelay: '160ms' }}
        >
          Donna doesn&apos;t just answer questions — she takes action on your
          behalf. Tell her what you need and she plans it, does it across your
          apps, and reports back when it&apos;s handled.
        </p>

        <div
          id="waitlist"
          className="mt-9 w-full max-w-md scroll-mt-28 animate-fade-in-up sm:mt-10"
          style={{ animationDelay: '240ms' }}
        >
          <WaitlistForm />
        </div>
      </div>
    </section>
  )
}
