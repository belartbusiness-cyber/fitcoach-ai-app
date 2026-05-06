"use client"

const PROMPTS = [
  "Build me a 3-day workout plan",
  "What should I eat before training?",
  "Help me lose weight at home",
  "How do I improve my running endurance?",
]

interface StarterPromptsProps {
  onSelect: (prompt: string) => void
}

export function StarterPrompts({ onSelect }: StarterPromptsProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 px-6 py-12 text-center">
      <div className="space-y-1">
        <p className="text-2xl">💪</p>
        <h2 className="text-lg font-semibold text-slate-900">What would you like to work on today?</h2>
        <p className="text-sm text-slate-500">Ask anything about fitness, nutrition, or training.</p>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {PROMPTS.map((prompt) => (
          <button
            key={prompt}
            onClick={() => onSelect(prompt)}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  )
}
