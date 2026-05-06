export interface Level {
  level: number
  emoji: string
  name: string
  threshold: number
}

export const LEVELS: Level[] = [
  { level: 1, emoji: "🛋️", name: "Couch Potato", threshold: 0 },
  { level: 2, emoji: "🚶", name: "Weekend Warrior", threshold: 5 },
  { level: 3, emoji: "💪", name: "Gym Enthusiast", threshold: 10 },
  { level: 4, emoji: "🏋️", name: "Athlete", threshold: 15 },
  { level: 5, emoji: "🏆", name: "Elite", threshold: 20 },
]

export function getLevelFromCount(count: number): Level {
  let current = LEVELS[0]
  for (const lvl of LEVELS) {
    if (count >= lvl.threshold) current = lvl
  }
  return current
}

export function getProgress(count: number): number {
  const level = getLevelFromCount(count)
  if (level.level === LEVELS.length) return 1
  const nextLevel = LEVELS[level.level]
  const progress = (count - level.threshold) / (nextLevel.threshold - level.threshold)
  return Math.min(progress, 1)
}

export function getMessagesToNextLevel(count: number): number {
  const level = getLevelFromCount(count)
  if (level.level === LEVELS.length) return 0
  const nextLevel = LEVELS[level.level]
  return nextLevel.threshold - count
}
