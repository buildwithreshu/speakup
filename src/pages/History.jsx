import { useApp } from '../context/AppContext'
import styles from './History.module.css'

export default function History() {
  const { history } = useApp()

  if (history.length === 0) {
    return (
      <div className={styles.page}>
        <div className="section-title">
          Speech History
          <div className="section-sub">Review all your past sessions</div>
        </div>
        <div className={styles.empty}>
          <i className="ti ti-microphone" style={{ fontSize: 40, color: 'var(--indigo2)' }} />
          <p>No sessions yet — start practicing to build your history!</p>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className="section-title">
        Speech History
        <div className="section-sub">{history.length} sessions logged</div>
      </div>
      <div className={styles.list}>
        {history.map((item, i) => (
          <div key={i} className={`card ${styles.item}`}>
            <div className={styles.left}>
              <div className={styles.date}>
                {item.date} · {item.type === 'interview' ? '💼 Interview' : '🎙️ Practice'}
              </div>
              <div className={styles.topic}>{item.topic}</div>
              <div className={styles.meta}>{item.mins || 1} min practiced</div>
            </div>
            <div className={styles.stars}>
              {'⭐'.repeat(item.conf)}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
