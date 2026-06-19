import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { useTimer } from '../components/useTimer'
import TimerBlock from '../components/TimerBlock'
import StarRating from '../components/StarRating'
import { TOPICS } from '../data/constants'
import styles from './Practice.module.css'

export default function Practice() {
  const { addSession } = useApp()
  const timer = useTimer(60)

  const [topic, setTopic] = useState('')
  const [noteTopic, setNoteTopic] = useState('')
  const [notePoints, setNotePoints] = useState('')
  const [noteConc, setNoteConc] = useState('')
  const [rating, setRating] = useState(0)
  const [saved, setSaved] = useState(false)

  const generateTopic = () => {
    const t = TOPICS[Math.floor(Math.random() * TOPICS.length)]
    setTopic(t)
    setNoteTopic(t)
    setSaved(false)
  }

  const handleSave = () => {
    if (!topic) return alert('Please generate a topic first!')
    if (!rating) return alert('Please rate your confidence!')
    addSession({
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
      topic,
      conf: rating,
      mins: timer.elapsedMins,
      type: 'practice',
    })
    setSaved(true)
    setTopic('')
    setNoteTopic('')
    setNotePoints('')
    setNoteConc('')
    setRating(0)
    timer.reset()
  }

  return (
    <div className={styles.page}>
      <div className="section-title">
        Practice Session
        <div className="section-sub">Pick a topic, set your timer, speak your mind</div>
      </div>

      {/* Topic */}
      <div className={`card ${styles.topicCard}`}>
        <div className={styles.topicLabel}>Today's Topic</div>
        <div className={styles.topicText}>
          {topic || 'Click "Generate Topic" to begin'}
        </div>
      </div>
      <div className={styles.center}>
        <button className="btn-primary" onClick={generateTopic}>
          <i className="ti ti-refresh" aria-hidden="true" /> Generate Topic
        </button>
      </div>

      {/* Timer */}
      <div className={`card ${styles.timerCard}`}>
        <TimerBlock timer={timer} durations={[
          { label: '1 Minute', value: 60 },
          { label: '2 Minutes', value: 120 },
          { label: '5 Minutes', value: 300 },
        ]} startLabel="Start Speaking" />
      </div>

      {/* Notes */}
      <div className={`card ${styles.notesCard}`}>
        <h3 className={styles.cardHeading}>
          <i className="ti ti-notes" aria-hidden="true" /> Speech Notes
        </h3>
        <div className={styles.notesGrid}>
          <div className={styles.field}>
            <label>Topic</label>
            <input
              type="text"
              value={noteTopic}
              onChange={(e) => setNoteTopic(e.target.value)}
              placeholder="e.g. Leadership skills"
            />
          </div>
          <div className={styles.field}>
            <label>Key Points</label>
            <input
              type="text"
              value={notePoints}
              onChange={(e) => setNotePoints(e.target.value)}
              placeholder="3 main ideas"
            />
          </div>
          <div className={styles.field}>
            <label>Conclusion</label>
            <input
              type="text"
              value={noteConc}
              onChange={(e) => setNoteConc(e.target.value)}
              placeholder="Closing thought"
            />
          </div>
        </div>
      </div>

      {/* Rating */}
      <div className={`card ${styles.ratingCard}`}>
        <StarRating value={rating} onChange={setRating} label="How confident did you feel?" />
      </div>

      {/* Save */}
      <div className={styles.center}>
        {saved ? (
          <div className={styles.savedMsg}>
            <i className="ti ti-check" aria-hidden="true" /> Session saved! Keep going 🚀
          </div>
        ) : (
          <button className="btn-primary" onClick={handleSave}>
            <i className="ti ti-check" aria-hidden="true" /> Save to History
          </button>
        )}
      </div>
    </div>
  )
}
