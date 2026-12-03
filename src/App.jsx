import { useEffect, useState } from 'react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { getEvents } from './data/events'
import { SiteLayout } from './components/SiteLayout'
import HomePage from './pages/HomePage'
import EventsPage from './pages/EventsPage'
import EventDetailsPage from './pages/EventDetailsPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import StudentDashboard from './pages/StudentDashboard'
import AdminDashboard from './pages/AdminDashboard'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'

function readSession() {
  try {
    return JSON.parse(localStorage.getItem('seec-current-user') || 'null')
  } catch {
    return null
  }
}

export default function App() {
  const [user, setUser] = useState(readSession)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  function login(account) {
    localStorage.setItem('seec-current-user', JSON.stringify(account))
    setUser(account)
    const intendedPath = location.state?.from
    navigate(intendedPath || (account.role === 'admin' ? '/admin' : '/dashboard'), { replace: true })
  }

  function logout() {
    localStorage.removeItem('seec-current-user')
    setUser(null)
  }

  function requireStudent(action) {
    if (!user) {
      navigate('/login', { state: { from: location.pathname } })
      return
    }
    if (user.role !== 'student') {
      navigate('/admin')
      return
    }
    action()
  }

  return (
    <SiteLayout user={user} onLogout={logout}>
      <Routes>
        <Route path="/" element={<HomePage events={getEvents()} />} />
        <Route path="/events" element={<EventsPage events={getEvents()} />} />
        <Route path="/events/:eventId" element={<EventDetailsPage user={user} onRequireStudent={requireStudent} />} />
        <Route path="/login" element={<LoginPage onLogin={login} />} />
        <Route path="/register" element={<RegisterPage onLogin={login} />} />
        <Route path="/dashboard" element={<StudentDashboard user={user} onRequireLogin={() => navigate('/login')} />} />
        <Route path="/admin" element={<AdminDashboard user={user} onRequireLogin={() => navigate('/login')} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<HomePage events={getEvents()} />} />
      </Routes>
    </SiteLayout>
  )
}
