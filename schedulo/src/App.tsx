import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/auth-context'
import Landing from './pages/landing-page'
import Login from './pages/login-page'
import Signup from './pages/signup-page'
import Dashboard from './pages/dashboard'
import EventEditor from './pages/event-editor'
import ShareForm from './pages/share-form'
import BroadcastEvent from './pages/broadcast-event' 
import { AnimatePresence } from 'framer-motion'
import { useLocation } from 'react-router-dom'

function App() {
  const { isAuthenticated } = useAuth()
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/dashboard"
          element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/event-editor/:mode/:id?"
          element={isAuthenticated ? <EventEditor /> : <Navigate to="/login" />}
        />
        <Route
          path="/share-form"
          element={isAuthenticated ? <ShareForm /> : <Navigate to="/login" />}
        />
        <Route
          path="/broadcast-event"
          element={isAuthenticated ? <BroadcastEvent /> : <Navigate to="/login" />}
        />
      </Routes>
    </AnimatePresence>
  )
}

export default App