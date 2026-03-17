import { useCallback, useEffect, useMemo, useState } from 'react'

import type { AppState, ReportData } from '../types'
import { createInitialTimers, formatDuration, getTimerElapsedMs } from '../utils/reportGenerator'

const DISMISSED_REPORT_KEY = 'manager-hipot-dismissed-report-id'

const fetchJson = async <T,>(input: RequestInfo, init?: RequestInit): Promise<T> => {
  const response = await fetch(input, init)

  if (!response.ok) {
    const payload = (await response.json().catch(() => ({}))) as { error?: string }
    throw new Error(payload.error ?? 'Falha na comunicacao com o servidor.')
  }

  return (await response.json()) as T
}

const shouldShowReport = (report: ReportData | null) => {
  if (!report) return false
  return localStorage.getItem(DISMISSED_REPORT_KEY) !== report.id
}

export const useTimers = () => {
  const [now, setNow] = useState(Date.now())
  const [apiError, setApiError] = useState('')
  const [isGeneratingReport, setIsGeneratingReport] = useState(false)
  const [isSyncing, setIsSyncing] = useState(true)
  const [state, setState] = useState<AppState>({
    currentDate: '',
    lastAutoReportDate: null,
    lastGeneratedReport: null,
    timers: createInitialTimers(),
  })
  const [lastGeneratedReport, setLastGeneratedReport] = useState<ReportData | null>(null)

  const syncState = useCallback(async () => {
    setApiError('')

    try {
      const nextState = await fetchJson<AppState>('/api/state')
      setState(nextState)

      if (shouldShowReport(nextState.lastGeneratedReport)) {
        setLastGeneratedReport(nextState.lastGeneratedReport)
      }
    } catch (error) {
      setApiError(error instanceof Error ? error.message : 'Erro ao sincronizar estado.')
    } finally {
      setIsSyncing(false)
    }
  }, [])

  useEffect(() => {
    void syncState()
    const tick = window.setInterval(() => setNow(Date.now()), 1000)
    const poll = window.setInterval(() => {
      void syncState()
    }, 30000)

    return () => {
      window.clearInterval(tick)
      window.clearInterval(poll)
    }
  }, [syncState])

  const mutateTimer = useCallback(async (endpoint: string, timerId: string) => {
    setApiError('')

    try {
      const nextState = await fetchJson<AppState>(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ timerId }),
      })

      setState(nextState)
    } catch (error) {
      setApiError(error instanceof Error ? error.message : 'Nao foi possivel atualizar o cronometro.')
    }
  }, [])

  const startTimer = useCallback(async (timerId: string) => {
    await mutateTimer('/api/timers/start', timerId)
  }, [mutateTimer])

  const pauseTimer = useCallback(async (timerId: string) => {
    await mutateTimer('/api/timers/pause', timerId)
  }, [mutateTimer])

  const generateReportNow = useCallback(async () => {
    setIsGeneratingReport(true)
    setApiError('')

    try {
      const response = await fetchJson<{ report: ReportData; state: AppState }>('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reset: false }),
      })

      setState(response.state)
      setLastGeneratedReport(response.report)
      localStorage.removeItem(DISMISSED_REPORT_KEY)
    } catch (error) {
      setApiError(error instanceof Error ? error.message : 'Nao foi possivel gerar o relatorio.')
    } finally {
      setIsGeneratingReport(false)
    }
  }, [])

  const timersWithDisplay = useMemo(
    () =>
      state.timers.map((timer) => ({
        ...timer,
        displayValue: getTimerElapsedMs(timer, now),
      })),
    [state.timers, now],
  )

  const closeReportModal = useCallback(() => {
    if (lastGeneratedReport) {
      localStorage.setItem(DISMISSED_REPORT_KEY, lastGeneratedReport.id)
    }
    setLastGeneratedReport(null)
  }, [lastGeneratedReport])

  return {
    activeIndividualId: timersWithDisplay.find((timer) => timer.kind === 'individual' && timer.isRunning)?.id ?? null,
    apiError,
    closeReportModal,
    dailyStatus: isSyncing
      ? 'Conectando ao servico local...'
      : `Servico backend ativo. Relatorio automatico diario as 16:40. Data operacional: ${state.currentDate || '--'}.`,
    formatDuration,
    generateReportNow,
    individualTimers: timersWithDisplay.filter((timer) => timer.kind === 'individual'),
    isGeneratingReport,
    lastGeneratedReport,
    pauseTimer,
    startTimer,
    totalTimer: timersWithDisplay.find((timer) => timer.kind === 'total')!,
  }
}
