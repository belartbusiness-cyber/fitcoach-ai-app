"use client"

import { useCallback } from "react"
import { useChat } from "@/lib/useChat"
import { useGameState } from "@/lib/useGameState"
import { ChatPanel } from "@/components/ChatPanel"
import { GamificationPanel } from "@/components/GamificationPanel"
import { LevelUpToast } from "@/components/LevelUpToast"

export default function Home() {
  const gameState = useGameState()
  const { messages, isLoading, error, sendMessage } = useChat()

  const handleSend = useCallback(
    async (text: string) => {
      if (!gameState.sessionId) return
      await sendMessage(text, gameState.sessionId, () => {
        gameState.incrementCount()
      })
    },
    [gameState, sendMessage]
  )

  return (
    <>
      {/* Header */}
      <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-5 py-3.5 shrink-0">
        <span className="text-lg">🏋️</span>
        <span className="font-semibold text-slate-900 tracking-tight">Fitness Coach</span>
      </header>

      {/* Main content area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Chat — left / full on mobile */}
        <main className="flex flex-1 flex-col overflow-hidden">
          <ChatPanel
            messages={messages}
            isLoading={isLoading}
            error={error}
            onSend={handleSend}
          />
        </main>

        {/* Gamification sidebar — right on desktop, hidden on mobile */}
        <div className="hidden w-72 shrink-0 overflow-hidden lg:block xl:w-80">
          <GamificationPanel gameState={gameState} />
        </div>
      </div>

      {/* Mobile gamification strip — visible on small screens */}
      <div className="shrink-0 border-t border-slate-200 bg-white px-4 py-2.5 lg:hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base">{gameState.level.emoji}</span>
            <div>
              <p className="text-xs font-semibold text-slate-900">{gameState.level.name}</p>
              <p className="text-xs text-slate-400">Level {gameState.level.level}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs text-slate-500">{gameState.messageCount} messages</p>
            </div>
          </div>
        </div>
      </div>

      <LevelUpToast
        level={gameState.level}
        visible={gameState.leveledUp}
        onDismiss={gameState.clearLevelUp}
      />
    </>
  )
}
