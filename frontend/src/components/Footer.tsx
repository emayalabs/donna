import Image from 'next/image'
import { Mail } from 'lucide-react'
import { GithubIcon, XIcon } from './icons'
import { site } from '@/lib/site'

const linkGroups: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'How it works', href: '#how' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Get access', href: '#waitlist' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
      { label: 'Contact', href: `mailto:${site.email}` },
    ],
  },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative border-t border-base-content/10">
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="mx-auto max-w-5xl px-4 py-12 md:py-14">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-xs">
            <Image
              src="/donna_horizontal.png"
              alt={site.name}
              width={110}
              height={30}
              className="site-logo h-7 w-auto"
            />
            <p className="text-body-sm mt-4 text-neutral-content">
              {site.tagline} — voice-first, with near-human skills. A product by{' '}
              {site.company}.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="group mt-4 inline-flex items-center gap-2 text-body-sm text-neutral-content transition-colors hover:text-base-content"
            >
              <Mail className="h-4 w-4 text-base-content" />
              {site.email}
            </a>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={site.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-circle h-10 min-h-10 w-10"
                aria-label="GitHub"
              >
                <GithubIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href={site.social.x}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-circle h-10 min-h-10 w-10"
                aria-label="X (Twitter)"
              >
                <XIcon className="h-[16px] w-[16px]" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-16">
            {linkGroups.map((group) => (
              <div key={group.heading}>
                <p className="text-label mb-3 text-base-content/60">
                  {group.heading}
                </p>
                <ul className="space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-body-sm text-neutral-content transition-colors hover:text-base-content"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="glass mt-12 overflow-hidden rounded-2xl px-5 py-5 text-center shadow-lg shadow-black/5">
          <p className="text-h4 balance mx-auto font-medium text-base-content">
            Made with care <span className="align-middle">💜</span> for people who
            have better things to do.
          </p>
        </div>

        <p className="text-caption text-neutral-content text-center my-4">
          &copy; {currentYear} {site.company}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
