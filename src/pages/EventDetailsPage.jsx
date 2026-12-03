import { useEffect, useState } from 'react'
import { ArrowLeft, CalendarDays, Check, Clock3, MapPin, Users, X } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { formatDate, getEvents, getRegistrations, saveRegistrations } from '../data/events'

export default function EventDetailsPage({ user, onRequireStudent }) {
  const { eventId } = useParams()
  const navigate = useNavigate()
  const [events, setEvents] = useState(getEvents)
  const [registrations, setRegistrations] = useState(getRegistrations)
  const [registrationOpen, setRegistrationOpen] = useState(false)
  const [registrationError, setRegistrationError] = useState('')
  const event = events.find((item) => item.id === eventId)
  useEffect(() => {
    const sync = () => { setEvents(getEvents()); setRegistrations(getRegistrations()) }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])
  if (!event) return <div className="empty-state detail-missing"><h2>Event not found</h2><Link className="button button-dark" to="/events">Back to events</Link></div>

  const alreadyRegistered = registrations.some((registration) => registration.eventId === event.id && registration.email === user?.email)
  const attendeeCount = registrations.filter((registration) => registration.eventId === event.id).length
  const available = Math.max(0, event.capacity - attendeeCount)
  function register() {
    onRequireStudent(() => {
      const current = getRegistrations()
      if (current.some((registration) => registration.eventId === event.id && registration.email === user.email)) return
      if (current.filter((registration) => registration.eventId === event.id).length >= event.capacity) return
      setRegistrationError('')
      setRegistrationOpen(true)
    })
  }

  function submitRegistration(formEvent) {
    formEvent.preventDefault()
    const form = new FormData(formEvent.currentTarget)
    const current = getRegistrations()
    if (current.some((registration) => registration.eventId === event.id && registration.email === user.email)) {
      setRegistrations(current)
      setRegistrationOpen(false)
      return
    }
    if (current.filter((registration) => registration.eventId === event.id).length >= event.capacity) {
      setRegistrationError('Sorry, this event has just filled up.')
      return
    }
    const next = [...current, {
      id: `${Date.now()}-${event.id}`,
      eventId: event.id,
      email: user.email,
      name: form.get('name').trim(),
      registerNumber: form.get('registerNumber').trim(),
      phone: form.get('phone').trim(),
      department: form.get('department').trim(),
      additionalDetails: form.get('additionalDetails').trim(),
      registeredAt: new Date().toISOString(),
      status: 'Confirmed',
    }]
      saveRegistrations(next)
      setRegistrations(next)
    setRegistrationOpen(false)
  }

  return (
    <div className="detail-page">
      <div className="detail-back"><Link to="/events"><ArrowLeft size={16} /> ALL EVENTS</Link><span>SEEC · CAMPUS CALENDAR</span></div>
      <div className="detail-banner"><img src={event.image} alt="" /><div className="detail-banner-overlay" /><div className="detail-banner-copy"><span className={`category-pill category-${event.category.toLowerCase().replace(/[^a-z]/g, '')}`}>{event.category}</span><h1>{event.name}</h1><p>GOOD IDEAS. GREAT COMPANY. YOUR CAMPUS.</p></div></div>
      <div className="detail-body">
        <div className="detail-main"><span className="eyebrow">COME BE PART OF IT</span><h2>Make this one <em>yours.</em></h2><p className="detail-description">{event.description}</p><div className="detail-rules"><h3>A few things to know</h3><ul>{event.rules.map((rule) => <li key={rule}><Check size={16} />{rule}</li>)}</ul></div></div>
        <aside className="event-info-card"><span className="eyebrow">THE DETAILS</span><div className="info-row"><CalendarDays size={18} /><div><small>DATE</small><strong>{formatDate(event.date)}</strong></div></div><div className="info-row"><Clock3 size={18} /><div><small>TIME</small><strong>{event.time}</strong></div></div><div className="info-row"><MapPin size={18} /><div><small>WHERE</small><strong>{event.venue}</strong></div></div><div className="info-row"><Users size={18} /><div><small>SPOTS LEFT</small><strong>{available} of {event.capacity}</strong></div></div>{alreadyRegistered ? <button className="button button-confirmed" disabled><Check size={17} /> You’re on the list</button> : <button className="button button-lime button-full" disabled={!available} onClick={register}>{available ? 'Register for this event' : 'Fully booked'} <span>→</span></button>}<small className="info-footnote">{user ? (alreadyRegistered ? 'Your place is confirmed.' : 'Free to join · Limited spaces') : 'Log in to reserve your place.'}</small>{user?.role === 'admin' && <button className="text-link admin-view-link" onClick={() => navigate('/admin')}>Manage event →</button>}</aside>
      </div>
      {registrationOpen && <div className="modal-backdrop" onMouseDown={(mouseEvent) => { if (mouseEvent.target === mouseEvent.currentTarget) setRegistrationOpen(false) }}>
        <section className="event-modal registration-modal" role="dialog" aria-modal="true" aria-labelledby="registration-title">
          <div className="modal-heading"><div><span className="eyebrow">SAVE YOUR SPOT</span><h2 id="registration-title">Event registration</h2></div><button type="button" aria-label="Close registration form" onClick={() => setRegistrationOpen(false)}><X size={20} /></button></div>
          <form onSubmit={submitRegistration}>
            <label>Event<input value={`${event.name} · ${formatDate(event.date)} at ${event.time}`} readOnly /></label>
            <div className="form-row"><label>Full name<input name="name" defaultValue={user.name || ''} autoComplete="name" required minLength="2" /></label><label>Register number<input name="registerNumber" defaultValue={user.registerNumber || ''} required /></label></div>
            <div className="form-row"><label>Email address<input type="email" value={user.email} readOnly /></label><label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="Your contact number" required pattern="[0-9+() -]{7,20}" title="Enter a valid phone number" /></label></div>
            <label>Department<input name="department" defaultValue={user.department || ''} placeholder="Your department" required /></label>
            <label>Anything else we should know? <span className="optional-label">OPTIONAL</span><textarea name="additionalDetails" rows="3" maxLength="500" placeholder="Accessibility needs, team members, or other event-related details..." /></label>
            {registrationError && <div className="form-error" role="alert">{registrationError}</div>}
            <div className="modal-actions"><button type="button" className="button button-outline" onClick={() => setRegistrationOpen(false)}>Not now</button><button type="submit" className="button button-dark">Confirm registration <Check size={16} /></button></div>
          </form>
        </section>
      </div>}
    </div>
  )
}
