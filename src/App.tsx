import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Landing from './pages/Landing'
import EventsList from './pages/EventsList'
import EventPage from './pages/EventPage'
import PersonPage from './pages/PersonPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
  window.scrollTo(0, 0)
}, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/events" element={<EventsList />} />
        <Route path="/events/:eventId" element={<EventPage />} />
        <Route path="/events/:eventId/people/:personId" element={<PersonPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
