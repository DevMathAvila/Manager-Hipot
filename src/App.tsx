import ReportModal from './components/ReportModal'
import TimerCard from './components/TimerCard'
import TotalTimer from './components/TotalTimer'
import { useTimers } from './hooks/useTimers'

function App() {
  const {
    activeIndividualId,
    apiError,
    closeReportModal,
    dailyStatus,
    generateReportNow,
    isGeneratingReport,
    individualTimers,
    lastGeneratedReport,
    pauseTimer,
    startTimer,
    totalTimer,
  } = useTimers()

  const currentActiveLabel =
    individualTimers.find((timer) => timer.id === activeIndividualId)?.label ?? 'Nenhum'

  return (
    <main className="min-h-screen px-6 py-8 text-slate-100 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <section className="glass-panel relative overflow-hidden rounded-[2rem] border border-white/10 px-8 py-8 shadow-2xl shadow-cyan-950/30">
          <div className="absolute inset-y-0 right-0 w-80 bg-gradient-to-l from-cyan-400/10 to-transparent blur-2xl" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-['Space_Grotesk'] text-sm uppercase tracking-[0.4em] text-cyan-300">
                Lenovo Hipot Manager
              </p>
              <h1 className="mt-3 text-4xl font-extrabold leading-tight text-white lg:text-6xl">
                Controle cada minuto gasto nos Hipots e feche o dia com relatorio pronto.
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-slate-300">
                Um unico Hipot individual roda por vez, o temporizador total segue em paralelo e o sistema gera os
                relatorios diarios automaticamente as 16:40.
              </p>
            </div>

            <div className="glass-panel flex min-w-[280px] flex-col gap-4 rounded-3xl border border-cyan-300/20 p-5">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Status diario</p>
                <p className="mt-2 text-xl font-bold text-white">{dailyStatus}</p>
              </div>
              {apiError ? (
                <p className="rounded-2xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                  {apiError}
                </p>
              ) : (
                <p className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100">
                  Relatorios em arquivos sao salvos na pasta <strong>reports/</strong>.
                </p>
              )}

              <button
                className="rounded-2xl bg-gradient-to-r from-cyan-400 to-teal-300 px-5 py-3 font-bold text-slate-950 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
                onClick={() => void generateReportNow()}
                disabled={isGeneratingReport}
              >
                {isGeneratingReport ? 'Gerando relatorio...' : 'Gerar Relatorio Agora'}
              </button>
            </div>
          </div>
        </section>

        <TotalTimer timer={totalTimer} onPause={pauseTimer} onStart={startTimer} />

        <section>
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <p className="font-['Space_Grotesk'] text-sm uppercase tracking-[0.35em] text-orange-300">
                Cronometros Individuais
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white">Hipot 1 ao Hipot 10 e Celula Hibrida</h2>
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
              Ativo agora: {currentActiveLabel}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {individualTimers.map((timer) => (
              <TimerCard
                key={timer.id}
                timer={timer}
                isActive={timer.id === activeIndividualId}
                onPause={pauseTimer}
                onStart={startTimer}
              />
            ))}
          </div>
        </section>
      </div>

      <ReportModal report={lastGeneratedReport} onClose={closeReportModal} />
    </main>
  )
}

export default App
