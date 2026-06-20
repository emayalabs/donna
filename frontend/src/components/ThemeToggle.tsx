'use client'

import { useEffect, useRef, useState } from 'react'
import { Sun, Moon, Monitor, Check, ChevronDown } from 'lucide-react'
import { useThemeStore, type DonnaTheme } from '@/stores/theme'

const themes: { value: DonnaTheme; icon: typeof Sun; label: string }[] = [
  { value: 'donnalight', icon: Sun, label: 'Light' },
  { value: 'donnadark', icon: Moon, label: 'Dark' },
  { value: 'system', icon: Monitor, label: 'System' },
]

export default function ThemeToggle() {
  const { theme, setTheme, hydrate } = useThemeStore()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    hydrate()
  }, [hydrate])

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    if (open) {
      document.addEventListener('mousedown', onClick)
      document.addEventListener('keydown', onKey)
    }
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const current = themes.find((t) => t.value === theme) ?? themes[1]
  const CurrentIcon = current.icon

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="btn btn-ghost h-10 min-h-10 gap-1.5 rounded-full px-3"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Change theme"
      >
        <CurrentIcon className="h-[18px] w-[18px]" />
        <ChevronDown
          className={`h-3.5 w-3.5 opacity-60 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="animate-fade-in-up absolute right-0 z-50 mt-2 w-40 overflow-hidden rounded-2xl border border-base-content/10 bg-base-100 p-1.5 shadow-xl shadow-black/10"
        >
          {themes.map(({ value, icon: Icon, label }) => (
            <button
              key={value}
              role="menuitemradio"
              aria-checked={theme === value}
              onClick={() => {
                setTheme(value)
                setOpen(false)
              }}
              className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-body-sm transition-colors ${
                theme === value
                  ? 'bg-primary/10 text-primary'
                  : 'text-base-content hover:bg-base-200'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="flex-1">{label}</span>
              {theme === value && <Check className="h-4 w-4" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
