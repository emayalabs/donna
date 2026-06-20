'use client'

import { Suspense, useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import posthog from 'posthog-js'
import { PostHogProvider as PHProvider, usePostHog } from 'posthog-js/react'

// Initialize at module load (client only) so PostHog is ready before any
// child effect runs — this guarantees the first $pageview isn't dropped.
// No key configured (e.g. local dev without analytics) -> stays uninitialized,
// so captures become harmless no-ops and nothing breaks.
if (typeof window !== 'undefined') {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY
  if (key && !posthog.__loaded) {
    posthog.init(key, {
      // In production we send to a same-origin path (/ingest) that Caddy
      // reverse-proxies to PostHog, so ad blockers / Brave Shields can't block
      // requests to *.posthog.com. In dev there's no proxy in front, so we hit
      // PostHog directly.
      api_host:
        process.env.NODE_ENV === 'production'
          ? '/ingest'
          : 'https://us.i.posthog.com',
      // The real PostHog app host, used for toolbar/links (not for ingestion).
      ui_host: 'https://us.posthog.com',
      // We capture $pageview explicitly (see PostHogPageView) because Next.js
      // App Router soft-navigations don't reliably trigger auto-capture.
      capture_pageview: false,
      capture_pageleave: true,
      // Only create person profiles for identified users (privacy-friendly).
      person_profiles: 'identified_only',
      capture_exceptions: true,
      loaded: (ph) => {
        if (process.env.NODE_ENV === 'development') ph.debug()
      },
    })
  }
}

export default function PostHogProvider({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <PHProvider client={posthog}>
      <Suspense fallback={null}>
        <PostHogPageView />
      </Suspense>
      {children}
    </PHProvider>
  )
}

// Fires a $pageview on initial load and on every App Router route change.
function PostHogPageView() {
  const posthog = usePostHog()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (!pathname || !posthog?.__loaded) return

    let url = window.origin + pathname
    const search = searchParams?.toString()
    if (search) url += `?${search}`

    posthog.capture('$pageview', { $current_url: url })
  }, [pathname, searchParams, posthog])

  return null
}
