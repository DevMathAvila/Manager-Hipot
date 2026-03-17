import type { TimerState } from '../types'
import { formatDuration } from '../utils/reportGenerator'

interface TotalTimerProps {
  timer: TimerState & { displayValue: number }
  onPause: (timerId: string) => void
  onStart: (timerId: string) => void
}

function TotalTimer({ timer, onPause, onStart }: TotalTimerProps) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-orange-300/40 bg-gradient-to-br from-orange-400/20 via-slate-900/80 to-amber-100/10 p-6 shadow-2xl shadow-orange-950/20">
      <div className="absolute -right-12 top-0 h-48 w-48 rounded-full bg-orange-300/20 blur-3xl" />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-['Space_Grotesk'] text-sm uppercase tracking-[0.4em] text-orange-200">Temporizador Total</p>
          <h2 className="mt-2 text-3xl font-extrabold text-white lg:text-4xl">{timer.label}</h2>
          <p className="mt-3 max-w-2xl text-slate-200">
            Cronometro independente para a manutencao preventiva diaria. Ele pode rodar junto com qualquer Hipot.
          </p>
        </div>

        <div className="glass-panel min-w-[280px] rounded-[1.75rem] border border-orange-200/20 p-5">
          <p className="text-sm uppercase tracking-[0.3em] text-orange-100/70">Tempo acumulado</p>
          <p className="mt-2 font-['Space_Grotesk'] text-5xl font-bold text-white">{formatDuration(timer.displayValue)}</p>
          <div className="mt-5 flex gap-3">
            <button
              className="flex-1 rounded-2xl bg-white px-4 py-3 font-bold text-orange-700 transition hover:scale-[1.01]"
              onClick={() => onStart(timer.id)}
            >
              {timer.accumulatedMs > 0 || timer.isRunning ? 'Iniciar / Retomar' : 'Iniciar'}
            </button>
            <button
              className="flex-1 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 font-bold text-white transition hover:bg-white/15"
              onClick={() => onPause(timer.id)}
            >
              Pausar
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TotalTimer
