import { History as HistoryIcon } from 'lucide-react'

export default function HistoryPage() {
  return (
    <div className="flex flex-col px-5 py-8 min-h-[calc(100vh-3.5rem)] max-w-2xl mx-auto w-full">
      <h2 className="text-lg font-semibold mb-8">History</h2>

      <div className="flex flex-col items-center justify-center flex-1">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-base-300">
          <HistoryIcon className="w-6 h-6 text-base-content/25" />
        </div>
        <p className="text-sm text-base-content/30 font-medium">
          No conversations yet
        </p>
        <p className="text-xs text-base-content/20 mt-1.5">
          Your interactions with Donna will appear here
        </p>
      </div>
    </div>
  )
}
