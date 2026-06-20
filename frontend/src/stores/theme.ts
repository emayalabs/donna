import { create } from 'zustand'

export type DonnaTheme = 'donnadark' | 'donnalight' | 'system'

const STORAGE_KEY = 'donna-theme'
export const DEFAULT_THEME: DonnaTheme = 'system'

interface ThemeState {
  theme: DonnaTheme
  toggle: () => void
  setTheme: (theme: DonnaTheme) => void
  hydrate: () => void
}

function getSystemTheme(): 'donnadark' | 'donnalight' {
  if (typeof window === 'undefined') return 'donnadark'
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'donnadark'
    : 'donnalight'
}

function resolveTheme(theme: DonnaTheme): 'donnadark' | 'donnalight' {
  return theme === 'system' ? getSystemTheme() : theme
}

function applyTheme(theme: DonnaTheme) {
  const resolved = resolveTheme(theme)
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', resolved)
  }
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, theme)
  }
}

function readStoredTheme(): DonnaTheme {
  if (typeof window === 'undefined') return DEFAULT_THEME
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === 'donnadark' || stored === 'donnalight' || stored === 'system')
    return stored
  return DEFAULT_THEME
}

function setupSystemThemeListener() {
  if (typeof window === 'undefined') return
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  mediaQuery.addEventListener('change', () => {
    const currentTheme = localStorage.getItem(STORAGE_KEY) as DonnaTheme | null
    if (currentTheme === 'system' || currentTheme === null) {
      const resolved = getSystemTheme()
      document.documentElement.setAttribute('data-theme', resolved)
    }
  })
}

export const useThemeStore = create<ThemeState>((set) => ({
  theme: DEFAULT_THEME,
  toggle: () =>
    set((state) => {
      const resolved = resolveTheme(state.theme)
      const next = resolved === 'donnadark' ? 'donnalight' : 'donnadark'
      applyTheme(next)
      return { theme: next }
    }),
  setTheme: (theme) =>
    set(() => {
      applyTheme(theme)
      return { theme }
    }),
  hydrate: () =>
    set(() => {
      const theme = readStoredTheme()
      applyTheme(theme)
      setupSystemThemeListener()
      return { theme }
    }),
}))
