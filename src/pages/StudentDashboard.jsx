import { useEffect, useState } from 'react'
import { ArrowRight, CalendarDays, CircleCheck, MapPin, Ticket, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate, getEvents, getRegistrations, saveRegistrations } from '../data/events'

export default function StudentDashboard({ user, onRequireLogin }) {
  const [events, setEvents] = useState(getEvents)
  const [registrations, setRegistrations] = useState(getRegistrations)
  useEffect(() => { if (!user) onRequireLogin() }, [user, onRequireLogin])
  useEffect(() => { const sync = () => { setEvents(getEvents()); setRegistrations(getRegistrations()) }; window.addEventListener('storage', sync); return () => window.removeEventListener('storage', sync) }, [])
  if (!user) return null
  if (user.role === 'admin') return <div className="empty-state dashboard-redirect"><h2>You’re signed in as an admin.</h2><Link className="button button-dark" to="/admin">Go to admin dashboard →</Link></div>
  const mine = registrations.filter((registration) => registration.email === user.email)
  const myEvents = mine.map((registration) => ({ ...registration, event: events.find((event) => event.id === registration.eventId) })).filter((item) => item.event)
  function cancel(id) {
    if (!window.confirm('Cancel your registration for this event?')) return
    const next = registrations.filter((registration) => registration.id !== id)
    saveRegistrations(next)
    setRegistrations(next)
  }
  return (
    <div className="dashboard-page"><div className="dashboard-top"><div><span className="eyebrow">YOUR CAMPUS, YOUR CALLING</span><h1>Hey, {user.name.split(' ')[0]}<em>.</em></h1><p>Here’s what’s happening in your corner of campus.</p></div><Link className="button button-dark" to="/events">Find an event <ArrowRight size={16} /></Link></div>
      <div className="dashboard-stats"><div className="dashboard-stat stat-highlight"><span className="stat-icon"><Ticket size={19} /></span><small>YOUR RSVPS</small><strong>{mine.length.toString().padStart(2, '0')}</strong><span>events you’re part of</span></div><div className="dashboard-stat"><span className="stat-icon"><CalendarDays size={19} /></span><small>UP NEXT</small><strong>{myEvents.length ? formatDate(myEvents[0].event.date) : '—'}</strong><span>{myEvents.length ? myEvents[0].event.name : 'Pick something to look forward to'}</span></div><div className="dashboard-stat"><span className="stat-icon"><CircleCheck size={19} /></span><small>MEMBER SINCE</small><strong>{new Date().getFullYear()}</strong><span>{user.department || 'Sri Eshwar student'}</span></div></div>
      <section className="registrations-section"><div className="dashboard-section-heading"><div><span className="eyebrow">YOUR PLANS</span><h2>My registrations</h2></div><Link className="text-link" to="/events">Browse events <ArrowRight size={15} /></Link></div>
        {myEvents.length ? <div className="registration-list">{myEvents.map(({ id, event, status }) => <article className="registration-row" key={id}><img src={event.image} alt="" /><div className="registration-copy"><span className={`category-pill category-${event.category.toLowerCase().replace(/[^a-z]/g, '')}`}>{event.category}</span><h3>{event.name}</h3><span><CalendarDays size={14} />{formatDate(event.date)} · {event.time}</span><span><MapPin size={14} />{event.venue}</span></div><div className="registration-status"><span><CircleCheck size={15} />{status || 'Confirmed'}</span><button onClick={() => cancel(id)}><Trash2 size={15} /> Cancel</button></div><Link className="registration-arrow" to={`/events/${event.id}`} aria-label={`View ${event.name}`}>↗</Link></article>)}</div> : <div className="empty-state registrations-empty"><span className="empty-ticket"><Ticket size={24} /></span><h3>Your calendar’s looking wide open.</h3><p>Pick an event that sounds like you and we’ll save your spot.</p><Link className="button button-dark" to="/events">Explore events <ArrowRight size={16} /></Link></div>}
      </section>
    </div>
  )
}
