'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState, useRef, useEffect } from 'react'
import { Sparkles, History, Settings, Menu, X, Sun, Moon } from 'lucide-react'
import { useThemeStore } from '@/stores/theme'

const navItems = [
  { to: '/app', label: 'Donna', icon: Sparkles },
  { to: '/app/history', label: 'History', icon: History },
  { to: '/app/settings', label: 'Settings', icon: Settings },
]

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { theme, toggle, hydrate } = useThemeStore()
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [prevPathname, setPrevPathname] = useState(pathname)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    hydrate()
  }, [hydrate])

  // Close the mobile menu on navigation (adjust state during render).
  if (pathname !== prevPathname) {
    setPrevPathname(pathname)
    setMenuOpen(false)
  }

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    if (menuOpen) document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [menuOpen])

  const isActive = (path: string) =>
    path === '/app' ? pathname === '/app' : pathname.startsWith(path)

  return (
    <div className="min-h-screen bg-base-100 relative">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-base-100/90 backdrop-blur-xl border-b border-base-300">
        <div className="flex items-center justify-between px-4 h-14 max-w-6xl mx-auto">
          {/* Logo */}
          <Link href="/app" className="flex items-center gap-2">
            <Image
              src="/donna_horizontal.png"
              alt="Donna"
              width={120}
              height={32}
              className="h-8 w-auto"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.slice(1).map((item) => (
              <Link
                key={item.to}
                href={item.to}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors
                  ${
                    isActive(item.to)
                      ? 'bg-primary/10 text-primary'
                      : 'text-base-content/50 hover:text-base-content hover:bg-base-300'
                  }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            ))}
            <button
              onClick={toggle}
              className="flex items-center gap-2 ml-2 px-3 py-1.5 rounded-lg text-sm font-medium text-base-content/50 hover:text-base-content hover:bg-base-300 transition-colors"
            >
              {theme === 'donnadark' ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </nav>

          {/* Mobile hamburger + theme */}
          <div className="flex items-center gap-1 md:hidden">
            <button
              onClick={toggle}
              className="p-2 rounded-lg text-base-content/50 hover:bg-base-300"
            >
              {theme === 'donnadark' ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-lg text-base-content/50 hover:bg-base-300"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {menuOpen && (
          <div
            ref={menuRef}
            className="md:hidden border-t border-base-300 bg-base-100 px-2 py-2"
          >
            {navItems.map((item) => (
              <Link
                key={item.to}
                href={item.to}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors
                  ${
                    isActive(item.to)
                      ? 'bg-primary/10 text-primary'
                      : 'text-base-content/60 hover:text-base-content hover:bg-base-300'
                  }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto">{children}</main>
    </div>
  )
}
