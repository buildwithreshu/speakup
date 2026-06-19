import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Practice from './pages/Practice'
import Interview from './pages/Interview'
import Dashboard from './pages/Dashboard'
import History from './pages/History'
import Profile from './pages/Profile'

export default function App() {
  return (
    <AppProvider>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/"          element={<Home />} />
            <Route path="/practice"  element={<Practice />} />
            <Route path="/interview" element={<Interview />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/history"   element={<History />} />
            <Route path="/profile"   element={<Profile />} />
          </Routes>
        </main>
      </div>
    </AppProvider>
  )
}
