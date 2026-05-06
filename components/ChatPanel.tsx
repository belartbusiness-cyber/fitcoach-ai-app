"use client"

import { useEffect, useRef } from "react"
import { type Message } from "@/lib/useChat"
import { MessageBubble } from "./MessageBubble"
import { StarterPrompts } from "./StarterPrompts"
import { ChatInput } from "./ChatInput"

interface ChatPanelProps {
  messages: Message[]
  isLoading: boolean
  error: string | null
  onSend: (text: string) => void
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm">
        💪
      </div>
      <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-4 py-3 shadow-xs">
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:0ms]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:150ms]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:300ms]" />
      </div>
    </div>
  )
}

export function ChatPanel({ messages, isLoading, error, onSend }: ChatPanelProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isLoading])

  const isEmpty = messages.length === 0 && !isLoading

  return (
    <div className="flex h-full flex-col bg-slate-50">
      {/* Message list */}
      <div className="flex-1 overflow-y-auto">
        {isEmpty ? (
          <StarterPrompts onSelect={onSend} />
        ) : (
          <div className="flex flex-col gap-4 px-4 py-6">
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            {isLoading && <TypingIndicator />}
            {error && (
              <div className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      <ChatInput onSend={onSend} disabled={isLoading} />
    </div>
  )
}
