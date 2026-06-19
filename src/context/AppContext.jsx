import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem('su_history') || '[]') }
    catch { return [] }
  })

  useEffect(() => {
    localStorage.setItem('su_history', JSON.stringify(history))
  }, [history])

  const addSession = useCallback((session) => {
    setHistory((prev) => [session, ...prev])
  }, [])

  const clearHistory = useCallback(() => {
    setHistory([])
  }, [])

  const streak = (() => {
    if (!history.length) return 0
    const dates = [...new Set(history.map((i) => i.date))]
    return Math.min(dates.length, 30)
  })()

  const totalMins = history.reduce((a, i) => a + (i.mins || 0), 0)
  const avgConf = history.length
    ? (history.reduce((a, i) => a + i.conf, 0) / history.length)
    : 0

  return (
    <AppContext.Provider value={{ history, addSession, clearHistory, streak, totalMins, avgConf }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
