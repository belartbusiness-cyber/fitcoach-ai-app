"use client"

import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { LEVELS, getProgress, getMessagesToNextLevel } from "@/lib/levels"
import { type GameState } from "@/lib/useGameState"

interface GamificationPanelProps {
  gameState: GameState
}

export function GamificationPanel({ gameState }: GamificationPanelProps) {
  const { messageCount, level } = gameState
  const progressPct = Math.round(getProgress(messageCount) * 100)
  const toNext = getMessagesToNextLevel(messageCount)
  const isMaxLevel = level.level === LEVELS.length
  const msgsInCurrentLevel = messageCount - level.threshold

  return (
    <aside className="flex h-full flex-col border-l border-slate-200 bg-white">
      <div className="flex flex-col gap-5 overflow-y-auto p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Your Progress</p>
        </div>

        {/* Level badge */}
        <div className="flex flex-col items-center gap-1 rounded-xl border border-slate-100 bg-slate-50 py-5">
          <span className="text-4xl">{level.emoji}</span>
          <span className="mt-1 text-xs font-medium text-slate-400">Level {level.level}</span>
          <span className="text-lg font-semibold text-slate-900">{level.name}</span>
        </div>

        {/* Progress bar */}
        {!isMaxLevel ? (
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-500">
              <span>{msgsInCurrentLevel} / 5 messages</span>
              <span>{toNext} to next level</span>
            </div>
            <Progress
              value={progressPct}
              className="h-1.5 bg-slate-100"
            />
          </div>
        ) : (
          <div className="rounded-lg bg-amber-50 px-3 py-2 text-center">
            <p className="text-xs font-semibold text-amber-600">🏆 Maximum Level Reached</p>
          </div>
        )}

        <Separator className="bg-slate-100" />

        <p className="text-xs text-slate-500">
          <span className="font-semibold text-slate-700">{messageCount}</span> total messages sent
        </p>

        <Separator className="bg-slate-100" />

        {/* Level ladder */}
        <div className="space-y-1">
          <p className="mb-2 text-xs font-medium text-slate-400">All levels</p>
          {LEVELS.map((lvl) => {
            const isCurrent = lvl.level === level.level
            const isPast = lvl.level < level.level
            const isFuture = lvl.level > level.level

            return (
              <div
                key={lvl.level}
                className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 transition-colors ${
                  isCurrent
                    ? "border-l-2 border-slate-900 bg-slate-50"
                    : ""
                }`}
              >
                <span className={`text-base ${isFuture ? "opacity-30" : ""}`}>
                  {lvl.emoji}
                </span>
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm font-medium leading-tight truncate ${
                      isCurrent
                        ? "text-slate-900"
                        : isPast
                        ? "text-slate-500"
                        : "text-slate-300"
                    }`}
                  >
                    {lvl.name}
                  </p>
                  <p
                    className={`text-xs ${
                      isCurrent || isPast ? "text-slate-400" : "text-slate-200"
                    }`}
                  >
                    {lvl.threshold === 0 ? "Start here" : `${lvl.threshold} messages`}
                  </p>
                </div>
                {isPast && (
                  <span className="text-xs text-slate-400">✓</span>
                )}
                {isCurrent && (
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-900" />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </aside>
  )
}
