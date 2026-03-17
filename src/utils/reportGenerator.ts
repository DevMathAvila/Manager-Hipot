import type { TimerState } from '../types'

export const TOTAL_TIMER_ID = 'total-preventiva'

export const createInitialTimers = (): TimerState[] => [
  ...Array.from({ length: 10 }, (_, index) => ({
    id: `hipot-${index + 1}`,
    label: `Hipot ${index + 1}`,
    kind: 'individual' as const,
    accumulatedMs: 0,
    isRunning: false,
    startedAt: null,
  })),
  {
    id: 'hipot-celula',
    label: 'Hipot Celula Hibrida',
    kind: 'individual' as const,
    accumulatedMs: 0,
    isRunning: false,
    startedAt: null,
  },
  {
    id: TOTAL_TIMER_ID,
    label: 'Temporizador Total',
    kind: 'total' as const,
    accumulatedMs: 0,
    isRunning: false,
    startedAt: null,
  },
]

export const formatDuration = (milliseconds: number) => {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000))
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0')
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0')
  const seconds = String(totalSeconds % 60).padStart(2, '0')
  return `${hours}:${minutes}:${seconds}`
}

export const getTimerElapsedMs = (timer: TimerState, referenceTime = Date.now()) =>
  timer.accumulatedMs + (timer.isRunning && timer.startedAt ? referenceTime - timer.startedAt : 0)

export const todayKey = (date = new Date()) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}
