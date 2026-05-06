"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { getLevelFromCount, type Level } from "./levels"

const STORAGE_COUNT_KEY = "fc_message_count"
const STORAGE_SESSION_KEY = "fc_session_id"

function generateSessionId(): string {
  return crypto.randomUUID()
}

function getStoredCount(): number {
  try {
    const stored = localStorage.getItem(STORAGE_COUNT_KEY)
    return stored ? parseInt(stored, 10) : 0
  } catch {
    return 0
  }
}

function getOrCreateSessionId(): string {
  try {
    const stored = localStorage.getItem(STORAGE_SESSION_KEY)
    if (stored) return stored
    const newId = generateSessionId()
    localStorage.setItem(STORAGE_SESSION_KEY, newId)
    return newId
  } catch {
    return generateSessionId()
  }
}

export interface GameState {
  messageCount: number
  level: Level
  sessionId: string
  leveledUp: boolean
  incrementCount: () => void
  clearLevelUp: () => void
}

export function useGameState(): GameState {
  const [messageCount, setMessageCount] = useState(0)
  const [sessionId, setSessionId] = useState("")
  const [leveledUp, setLeveledUp] = useState(false)
  const prevLevelRef = useRef(1)

  useEffect(() => {
    const count = getStoredCount()
    const sid = getOrCreateSessionId()
    setMessageCount(count)
    setSessionId(sid)
    prevLevelRef.current = getLevelFromCount(count).level
  }, [])

  const incrementCount = useCallback(() => {
    setMessageCount((prev) => {
      const next = prev + 1
      try {
        localStorage.setItem(STORAGE_COUNT_KEY, String(next))
      } catch {
        // localStorage unavailable
      }
      const prevLevel = prevLevelRef.current
      const nextLevel = getLevelFromCount(next).level
      if (nextLevel > prevLevel) {
        prevLevelRef.current = nextLevel
        setLeveledUp(true)
      }
      return next
    })
  }, [])

  const clearLevelUp = useCallback(() => {
    setLeveledUp(false)
  }, [])

  return {
    messageCount,
    level: getLevelFromCount(messageCount),
    sessionId,
    leveledUp,
    incrementCount,
    clearLevelUp,
  }
}
