import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { BADGES } from '../data/constants'
import styles from './Profile.module.css'

export default function Profile() {
  const { history, streak, clearHistory } = useApp()
  const [settings, setSettings] = useState({ reminder: true, sound: false, showStreak: true })

  const toggle = (key) => setSettings((s) => ({ ...s, [key]: !s[key] }))

  const handleClear = () => {
    if (window.confirm('Clear all session data? This cannot be undone.')) {
      clearHistory()
    }
  }

  const earnedIds = new Set(
    BADGES.filter((b) => b.check(history, streak)).map((b) => b.id)
  )

  return (
    <div className={styles.page}>
      <div className="section-title">Profile</div>

      {/* Avatar card */}
      <div className={`card ${styles.profileCard}`}>
        <div className={styles.avatar}>R</div>
        <div className={styles.name}>Reshu</div>
        <div className={styles.sub}>Public Speaking Practitioner</div>
        <div className={styles.miniStats}>
          <span>{history.length} sessions</span>
          <span>·</span>
          <span>{streak} day streak</span>
        </div>
      </div>

      {/* Badges */}
      <div className="card">
        <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: '1rem' }}>
          Achievements ({earnedIds.size}/{BADGES.length} unlocked)
        </div>
        <div className={styles.badgeGrid}>
          {BADGES.map((b) => {
            const earned = earnedIds.has(b.id)
            return (
              <div key={b.id} className={`${styles.badge} ${earned ? styles.earned : ''}`}>
                <div className={styles.badgeIcon} style={{ opacity: earned ? 1 : 0.25 }}>
                  {b.icon}
                </div>
                <div className={styles.badgeLabel}>{b.label}</div>
                {earned && <div className={styles.earnedTag}>Unlocked</div>}
              </div>
            )
          })}
        </div>
      </div>

      {/* Settings */}
      <div className="card">
        <div style={{ fontSize: 15, fontWeight: 500, marginBottom: '1rem' }}>Settings</div>
        <SettingRow label="Daily reminder" on={settings.reminder} onToggle={() => toggle('reminder')} />
        <SettingRow label="Sound effects" on={settings.sound} onToggle={() => toggle('sound')} />
        <SettingRow label="Show streak on home" on={settings.showStreak} onToggle={() => toggle('showStreak')} />
        <div className={styles.settingRow} style={{ borderBottom: 'none' }}>
          <span
            className={styles.danger}
            onClick={handleClear}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleClear()}
          >
            Clear all data
          </span>
        </div>
      </div>
    </div>
  )
}

function SettingRow({ label, on, onToggle }) {
  return (
    <div className={styles.settingRow}>
      <span className={styles.settingLabel}>{label}</span>
      <div
        className={`${styles.toggle} ${on ? styles.toggleOn : ''}`}
        onClick={onToggle}
        role="switch"
        aria-checked={on}
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onToggle()}
      />
    </div>
  )
}
