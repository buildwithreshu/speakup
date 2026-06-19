import { useState, useEffect, useRef, useCallback } from 'react'

export function useTimer(initialDuration = 60) {
  const [duration, setDuration] = useState(initialDuration)
  const [timeLeft, setTimeLeft] = useState(initialDuration)
  const [running, setRunning] = useState(false)
  const [finished, setFinished] = useState(false)
  const intervalRef = useRef(null)

  const clear = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
  }

  const start = useCallback(() => {
    if (finished) return
    setRunning(true)
    intervalRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(intervalRef.current)
          setRunning(false)
          setFinished(true)
          return 0
        }
        return t - 1
      })
    }, 1000)
  }, [finished])

  const pause = useCallback(() => {
    clear()
    setRunning(false)
  }, [])

  const reset = useCallback((newDuration) => {
    clear()
    const d = newDuration ?? duration
    setDuration(d)
    setTimeLeft(d)
    setRunning(false)
    setFinished(false)
  }, [duration])

  const changeDuration = useCallback((d) => {
    clear()
    setDuration(d)
    setTimeLeft(d)
    setRunning(false)
    setFinished(false)
  }, [])

  useEffect(() => () => clear(), [])

  const fmt = (s) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m < 10 ? '0' : ''}${m}:${sec < 10 ? '0' : ''}${sec}`
  }

  const elapsedMins = Math.max(1, Math.round((duration - timeLeft) / 60))

  return { timeLeft, running, finished, duration, start, pause, reset, changeDuration, fmt, elapsedMins }
}
