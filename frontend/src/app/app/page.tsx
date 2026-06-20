import Image from 'next/image'
import { Mic } from 'lucide-react'

export default function DonnaHome() {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-20 text-center min-h-[calc(100vh-3.5rem)]">
      {/* Animated glow ring */}
      <div className="mb-10 relative">
        <div className="absolute inset-0 rounded-full bg-primary blur-2xl opacity-20 animate-pulse" />
        <div className="relative h-28 w-28 rounded-full bg-base-300 flex items-center justify-center border-2 border-primary/40 overflow-hidden">
          <Image
            src="/donna_square.png"
            alt="Donna"
            width={112}
            height={112}
            className="h-full w-full object-cover"
            priority
          />
        </div>
      </div>

      <h1 className="text-4xl font-bold tracking-tight mb-3">Donna</h1>
      <p className="text-base-content/40 max-w-xs text-sm leading-relaxed">
        Your personal agentic assistant. Voice-first, near-human skills.
      </p>

      {/* Status pill */}
      <div className="mt-10 flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
        </span>
        <span className="text-xs text-primary font-semibold tracking-wider uppercase">
          Listening
        </span>
      </div>

      {/* Mic button */}
      <button className="mt-10 btn btn-primary rounded-full w-[72px] h-[72px] p-0 flex items-center justify-center shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-shadow">
        <Mic className="w-7 h-7" />
      </button>
      <p className="text-[11px] text-base-content/25 mt-3 font-medium">
        Tap to speak
      </p>
    </div>
  )
}
