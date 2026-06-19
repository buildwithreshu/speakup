import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { useTimer } from '../components/useTimer'
import TimerBlock from '../components/TimerBlock'
import StarRating from '../components/StarRating'
import { INTERVIEW_QUESTIONS, CAT_LABELS } from '../data/constants'
import styles from './Interview.module.css'

const CATS = ['hr', 'tech', 'intro', 'behav']

export default function Interview() {
  const { addSession } = useApp()
  const timer = useTimer(60)

  const [cat, setCat] = useState('hr')
  const [qIdx, setQIdx] = useState(0)
  const [rating, setRating] = useState(0)
  const [saved, setSaved] = useState(false)

  const questions = INTERVIEW_QUESTIONS[cat]
  const question = questions[qIdx]

  const switchCat = (c) => {
    setCat(c)
    setQIdx(0)
    setRating(0)
    timer.reset()
    setSaved(false)
  }

  const go = (dir) => {
    setQIdx((i) => (i + dir + questions.length) % questions.length)
    setRating(0)
    timer.reset()
    setSaved(false)
  }

  const handleSave = () => {
    if (!rating) return alert('Please rate your answer first!')
    addSession({
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
      topic: question,
      conf: rating,
      mins: timer.elapsedMins,
      type: 'interview',
    })
    setSaved(true)
    setRating(0)
    timer.reset()
  }

  return (
    <div className={styles.page}>
      <div className="section-title">
        Interview Practice
        <div className="section-sub">Simulate real interview scenarios</div>
      </div>

      {/* Category tabs */}
      <div className={styles.catTabs}>
        {CATS.map((c) => (
          <button
            key={c}
            className={`${styles.catTab} ${cat === c ? styles.active : ''}`}
            onClick={() => switchCat(c)}
          >
            {CAT_LABELS[c]}
          </button>
        ))}
      </div>

      {/* Question card */}
      <div className={`card ${styles.qCard}`}>
        <div className={styles.qBadge}>{CAT_LABELS[cat]}</div>
        <div className={styles.qText}>{question}</div>
        <div className={styles.qCounter}>
          {qIdx + 1} / {questions.length}
        </div>
      </div>

      {/* Navigation */}
      <div className={styles.qNav}>
        <button className="btn-outline" onClick={() => go(-1)}>
          <i className="ti ti-arrow-left" aria-hidden="true" /> Prev
        </button>
        <button className="btn-primary" onClick={() => go(1)}>
          Next <i className="ti ti-arrow-right" aria-hidden="true" />
        </button>
      </div>

      {/* Timer */}
      <div className={`card ${styles.timerCard}`}>
        <TimerBlock
          timer={timer}
          durations={[
            { label: '1 Min', value: 60 },
            { label: '2 Min', value: 120 },
            { label: '3 Min', value: 180 },
          ]}
          startLabel="Start Answering"
        />
      </div>

      {/* Rating */}
      <div className={`card ${styles.ratingCard}`}>
        <StarRating value={rating} onChange={(n) => { setRating(n); setSaved(false) }} label="Rate this answer" />
      </div>

      <div className={styles.center}>
        {saved ? (
          <div className={styles.savedMsg}>
            <i className="ti ti-check" aria-hidden="true" /> Saved! Next question ➜
          </div>
        ) : (
          <button className="btn-primary" onClick={handleSave}>
            <i className="ti ti-check" aria-hidden="true" /> Save Session
          </button>
        )}
      </div>
    </div>
  )
}
