const DURATIONS = [
  { label: '1 Min', value: 60 },
  { label: '2 Min', value: 120 },
  { label: '5 Min', value: 300 },
]

export default function TimerBlock({ timer, durations = DURATIONS, startLabel = 'Start' }) {
  const { timeLeft, running, finished, duration, start, pause, changeDuration, fmt } = timer

  const displayClass = `timer-display${running ? ' running' : ''}${finished ? ' done' : ''}`
  const display = finished ? 'Done!' : fmt(timeLeft)

  return (
    <>
      <div className="timer-opts">
        {durations.map((d) => (
          <button
            key={d.value}
            className={`timer-opt ${duration === d.value ? 'active' : ''}`}
            onClick={() => changeDuration(d.value)}
          >
            {d.label}
          </button>
        ))}
      </div>

      <div className={displayClass}>{display}</div>

      <div className="timer-controls">
        <button
          className="btn-primary"
          onClick={running ? pause : start}
          disabled={finished}
        >
          <i className={`ti ${running ? 'ti-player-pause' : 'ti-player-play'}`} aria-hidden="true" />
          {running ? 'Pause' : finished ? 'Done' : startLabel}
        </button>
        <button className="btn-outline" onClick={() => timer.reset()}>
          <i className="ti ti-refresh" aria-hidden="true" /> Reset
        </button>
      </div>
    </>
  )
}
