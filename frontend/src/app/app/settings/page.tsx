'use client'

import { Sun, Moon, Mic, Info } from 'lucide-react'
import { useThemeStore } from '@/stores/theme'

export default function SettingsPage() {
  const { theme, toggle } = useThemeStore()

  return (
    <div className="flex flex-col px-5 py-8 min-h-[calc(100vh-3.5rem)] max-w-2xl mx-auto w-full space-y-4">
      <h2 className="text-lg font-semibold">Settings</h2>

      <div className="card bg-base-200 border border-base-300 shadow-none">
        <div className="card-body p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {theme === 'donnadark' ? (
                <Sun className="w-5 h-5 text-primary" />
              ) : (
                <Moon className="w-5 h-5 text-primary" />
              )}
              <div>
                <h3 className="font-medium text-sm">Appearance</h3>
                <p className="text-xs text-base-content/40 mt-0.5">
                  {theme === 'donnadark' ? 'Dark' : 'Light'} mode
                </p>
              </div>
            </div>
            <button className="btn btn-primary btn-sm" onClick={toggle}>
              {theme === 'donnadark' ? 'Light' : 'Dark'}
            </button>
          </div>
        </div>
      </div>

      <div className="card bg-base-200 border border-base-300 shadow-none">
        <div className="card-body p-4">
          <div className="flex items-center gap-3">
            <Mic className="w-5 h-5 text-base-content/30" />
            <div>
              <h3 className="font-medium text-sm">Voice</h3>
              <p className="text-xs text-base-content/40 mt-0.5">
                Voice input and output settings coming soon
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-base-200 border border-base-300 shadow-none">
        <div className="card-body p-4">
          <div className="flex items-center gap-3">
            <Info className="w-5 h-5 text-base-content/30" />
            <div>
              <h3 className="font-medium text-sm">About</h3>
              <p className="text-xs text-base-content/40 mt-0.5">
                Donna v0.1.0 · Personal Agentic Assistant
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
