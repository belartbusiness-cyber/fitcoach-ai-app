"use client"

import { useEffect } from "react"
import { type Level } from "@/lib/levels"

interface LevelUpToastProps {
  level: Level
  visible: boolean
  onDismiss: () => void
}

export function LevelUpToast({ level, visible, onDismiss }: LevelUpToastProps) {
  useEffect(() => {
    if (!visible) return
    const timer = setTimeout(onDismiss, 3000)
    return () => clearTimeout(timer)
  }, [visible, onDismiss])

  if (!visible) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-4 fade-in duration-300">
      <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg">
        <span className="text-xl">{level.emoji}</span>
        <div>
          <p className="text-sm font-semibold text-slate-900">Level up!</p>
          <p className="text-xs text-slate-500">You&apos;re now a {level.name}</p>
        </div>
        <button
          onClick={onDismiss}
          className="ml-2 text-slate-400 hover:text-slate-600 focus-visible:outline-none"
          aria-label="Dismiss"
        >
          ×
        </button>
      </div>
    </div>
  )
}
