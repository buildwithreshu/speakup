import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import styles from './Home.module.css'

export default function Home() {
  const { history, streak, totalMins, avgConf } = useApp()
  const navigate = useNavigate()

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.micRing} aria-hidden="true">
          <i className="ti ti-microphone" />
        </div>
        <h1 className={styles.h1}>
          Speak with <span className={styles.accent}>confidence</span>
          <br />every single day
        </h1>
        <p className={styles.sub}>
          Practice public speaking, ace interviews, and track your growth — all in one focused app.
        </p>
        <div className={styles.ctaRow}>
          <button className="btn-primary" onClick={() => navigate('/practice')}>
            <i className="ti ti-microphone" aria-hidden="true" /> Start Practicing
          </button>
          <button className="btn-outline" onClick={() => navigate('/interview')}>
            <i className="ti ti-briefcase" aria-hidden="true" /> Interview Mode
          </button>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <StatCard value={streak} label="Day Streak" color="var(--mint)" />
        <StatCard value={history.length} label="Total Speeches" color="var(--warm)" />
        <StatCard value={totalMins} label="Minutes Practiced" color="var(--indigo2)" />
        <StatCard
          value={avgConf ? avgConf.toFixed(1) + '★' : '—'}
          label="Avg Confidence"
          color="var(--warm)"
        />
      </div>

      {history.length === 0 && (
        <div className={styles.empty}>
          <i className="ti ti-player-play" style={{ fontSize: 32, color: 'var(--indigo2)' }} />
          <p>No sessions yet — hit <strong>Start Practicing</strong> to begin your journey!</p>
        </div>
      )}
    </div>
  )
}

function StatCard({ value, label, color }) {
  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <div
        className="font-display"
        style={{ fontSize: 32, fontWeight: 700, color }}
      >
        {value}
      </div>
      <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>{label}</div>
    </div>
  )
}
