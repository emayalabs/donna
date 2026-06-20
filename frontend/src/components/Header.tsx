import Image from 'next/image'
import ThemeToggle from './ThemeToggle'
import { GithubIcon, XIcon } from './icons'
import { site } from '@/lib/site'

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 md:top-4 md:px-4">
      <div className="glass mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full py-2 pl-3 pr-2 shadow-lg shadow-black/5 md:pl-4">
        <a href="#top" className="flex items-center" aria-label={`${site.name} home`}>
          <Image
            src="/donna_horizontal.png"
            alt={site.name}
            width={100}
            height={28}
            className="site-logo h-6 w-auto md:h-7"
            priority
          />
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          <a href="#features" className="btn btn-ghost btn-sm rounded-full font-medium text-base-content/70 hover:text-base-content">
            Features
          </a>
          <a href="#how" className="btn btn-ghost btn-sm rounded-full font-medium text-base-content/70 hover:text-base-content">
            How it works
          </a>
          <a href="#faq" className="btn btn-ghost btn-sm rounded-full font-medium text-base-content/70 hover:text-base-content">
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-0.5">
          <a
            href={site.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-circle hidden h-10 min-h-10 w-10 sm:inline-flex"
            aria-label="GitHub"
            title="GitHub"
          >
            <GithubIcon className="h-[18px] w-[18px]" />
          </a>
          <a
            href={site.social.x}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-circle hidden h-10 min-h-10 w-10 sm:inline-flex"
            aria-label="X (Twitter)"
            title="X"
          >
            <XIcon className="h-[16px] w-[16px]" />
          </a>
          <div className="mx-1 hidden h-6 w-px bg-base-content/10 sm:block" aria-hidden="true" />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
