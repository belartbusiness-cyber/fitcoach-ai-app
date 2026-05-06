"use client"

import { useState, useCallback } from "react"

export interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

export interface UseChatReturn {
  messages: Message[]
  isLoading: boolean
  error: string | null
  sendMessage: (text: string, sessionId: string, onSuccess?: () => void) => Promise<void>
  clearError: () => void
}

export function useChat(): UseChatReturn {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const sendMessage = useCallback(
    async (text: string, sessionId: string, onSuccess?: () => void) => {
      const userMessage: Message = {
        id: crypto.randomUUID(),
        role: "user",
        content: text,
      }

      setMessages((prev) => [...prev, userMessage])
      setIsLoading(true)
      setError(null)

      try {
        const res = await fetch("/api/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text, sessionId }),
        })

        if (!res.ok) {
          throw new Error(`Request failed: ${res.status}`)
        }

        const json = await res.json()

        if (!json.success) {
          throw new Error(json.error ?? "The coach couldn't respond. Please try again.")
        }

        const aiMessage: Message = {
          id: crypto.randomUUID(),
          role: "assistant",
          content: json.data.response,
        }

        setMessages((prev) => [...prev, aiMessage])
        onSuccess?.()
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.")
        setMessages((prev) => prev.filter((m) => m.id !== userMessage.id))
      } finally {
        setIsLoading(false)
      }
    },
    []
  )

  const clearError = useCallback(() => setError(null), [])

  return { messages, isLoading, error, sendMessage, clearError }
}
