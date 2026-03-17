import type { TimerState } from '../types'
import { formatDuration } from '../utils/reportGenerator'

interface TimerCardProps {
  timer: TimerState & { displayValue: number }
  isActive: boolean
  onPause: (timerId: string) => void
  onStart: (timerId: string) => void
}

function TimerCard({ timer, isActive, onPause, onStart }: TimerCardProps) {
  return (
    <article
      className={[
        'glass-panel rounded-[1.75rem] border p-5 transition duration-300',
        isActive
          ? 'animate-pulse-glow border-cyan-300/70 shadow-active'
          : 'border-white/10 shadow-xl shadow-slate-950/20',
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-['Space_Grotesk'] text-xs uppercase tracking-[0.35em] text-slate-400">Equipamento</p>
          <h3 className="mt-2 text-2xl font-bold text-white">{timer.label}</h3>
        </div>
        <span
          className={[
            'rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em]',
            isActive ? 'bg-cyan-300 text-slate-950' : 'bg-white/10 text-slate-300',
          ].join(' ')}
        >
          {isActive ? 'Ativo' : 'Pausado'}
        </span>
      </div>

      <div className="mt-8 rounded-3xl bg-slate-950/40 px-4 py-5">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Acumulado do dia</p>
        <p className="mt-2 font-['Space_Grotesk'] text-4xl font-bold text-white">{formatDuration(timer.displayValue)}</p>
      </div>

      <div className="mt-6 flex gap-3">
        <button
          className="flex-1 rounded-2xl bg-gradient-to-r from-cyan-400 to-teal-300 px-4 py-3 font-bold text-slate-950 transition hover:scale-[1.01]"
          onClick={() => onStart(timer.id)}
        >
          {timer.accumulatedMs > 0 || timer.isRunning ? 'Iniciar / Retomar' : 'Iniciar'}
        </button>
        <button
          className="flex-1 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 font-bold text-white transition hover:bg-white/10"
          onClick={() => onPause(timer.id)}
        >
          Pausar
        </button>
      </div>
    </article>
  )
}

export default TimerCard
