import { Sparkles } from 'lucide-react'
import WaitlistForm from './WaitlistForm'

export default function FinalCTA() {
  return (
    <section className="px-4 py-16 md:py-24">
      <div className="relative isolate mx-auto max-w-4xl overflow-hidden rounded-3xl border border-primary/20 px-6 py-12 text-center md:px-12 md:py-16">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-base-200/40 to-secondary/10" />
          <div className="animate-float-slow absolute -left-16 -top-16 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
        </div>

        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-primary/20 bg-base-100/50 px-3.5 py-1.5">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          <span className="text-label text-primary">Private beta</span>
        </div>

        <h2 className="text-h2 balance mx-auto mt-5 max-w-2xl">
          Let Donna handle it from here
        </h2>
        <p className="text-body-lg pretty mx-auto mt-4 max-w-xl text-neutral-content">
          Join the waitlist and be among the first to put the busywork on
          autopilot. No spam — just an invite when your spot opens.
        </p>

        <div className="mx-auto mt-8 max-w-md text-left">
          <WaitlistForm />
        </div>
      </div>
    </section>
  )
}
