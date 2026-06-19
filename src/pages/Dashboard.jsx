import { useApp } from '../context/AppContext'
import styles from './Dashboard.module.css'

export default function Dashboard() {
  const { history, streak, totalMins, avgConf } = useApp()

  const recent = history.slice(0, 10).reverse()
  const maxConf = 5

  const streakDots = Array.from({ length: 14 }, (_, i) => {
    if (i === 13) return 'today'
    return i < streak - 1 ? 'done' : 'empty'
  })

  return (
    <div className={styles.page}>
      <div className="section-title">
        Progress Dashboard
        <div className="section-sub">Your speaking journey at a glance</div>
      </div>

      <div className={styles.topGrid}>
        <div className="card">
          <div className={styles.metaLabel}>Total Speeches</div>
          <div className={`${styles.bigNum} font-display`}>{history.length}</div>
        </div>
        <div className="card">
          <div className={styles.metaLabel}>Practice Time</div>
          <div className={`${styles.bigNum} font-display`} style={{ color: 'var(--indigo2)' }}>
            {totalMins} min
          </div>
        </div>
      </div>

      <div className={styles.midGrid}>
        {/* Confidence ring */}
        <div className="card">
          <div className={styles.metaLabel}>Avg Confidence</div>
          <div className={styles.ringRow}>
            <ConfRing value={avgConf} />
            <div>
              <div className={`${styles.bigNum} font-display`} style={{ color: 'var(--mint)' }}>
                {avgConf ? avgConf.toFixed(1) + '★' : '—'}
              </div>
              <div style={{ fontSize: 13, color: 'var(--muted)' }}>out of 5</div>
            </div>
          </div>
        </div>

        {/* Streak */}
        <div className="card">
          <div className={styles.metaLabel}>Current Streak</div>
          <div className={`${styles.bigNum} font-display`} style={{ color: 'var(--mint)' }}>
            {streak} days
          </div>
          <div className={styles.streakDots}>
            {streakDots.map((type, i) => (
              <div key={i} className={`${styles.dot} ${styles[type]}`} title={type} />
            ))}
          </div>
        </div>
      </div>

      {/* Bar chart */}
      <div className="card">
        <div className={styles.metaLabel} style={{ marginBottom: '1rem' }}>
          Confidence — last {recent.length} sessions
        </div>
        {recent.length === 0 ? (
          <div className={styles.emptyChart}>No sessions yet</div>
        ) : (
          <>
            <div className={styles.barChart}>
              {recent.map((item, i) => (
                <div key={i} className={styles.barWrap} title={item.topic}>
                  <div
                    className={styles.bar}
                    style={{ height: `${(item.conf / maxConf) * 100}%` }}
                  />
                </div>
              ))}
            </div>
            <div className={styles.barLabels}>
              {recent.map((item, i) => (
                <div key={i} className={styles.barLabel}>{item.conf}★</div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function ConfRing({ value }) {
  const pct = value / 5
  const r = 35
  const circ = 2 * Math.PI * r
  const offset = circ * (1 - pct)

  return (
    <div style={{ position: 'relative', width: 80, height: 80, flexShrink: 0 }}>
      <svg viewBox="0 0 80 80" width="80" height="80">
        <circle cx="40" cy="40" r={r} fill="none" stroke="var(--faint)" strokeWidth="6" />
        <circle
          cx="40" cy="40" r={r}
          fill="none"
          stroke="var(--mint)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          transform="rotate(-90 40 40)"
          style={{ transition: 'stroke-dashoffset 0.6s' }}
        />
      </svg>
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)',
        fontFamily: "'Space Grotesk',sans-serif",
        fontWeight: 700, fontSize: 14, color: 'var(--warm)'
      }}>
        {value ? value.toFixed(1) : '—'}
      </div>
    </div>
  )
}
