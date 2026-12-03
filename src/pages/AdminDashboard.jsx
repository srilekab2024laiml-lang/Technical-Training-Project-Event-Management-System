import { useEffect, useState } from 'react'
import { ArrowRight, CalendarDays, Pencil, Plus, Trash2, Users, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate, getEvents, getRegistrations, saveEvents } from '../data/events'

const blankEvent = { name: '', category: 'Technical', date: '', time: '', venue: '', description: '', rules: ['Please arrive 15 minutes before the event.'], capacity: 100, image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85', featured: false }
const categories = ['Technical', 'Non-Technical', 'Workshop', 'Cultural']

export default function AdminDashboard({ user, onRequireLogin }) {
  const [events, setEvents] = useState(getEvents)
  const [registrations, setRegistrations] = useState(getRegistrations)
  const [editing, setEditing] = useState(null)
  const [activeTab, setActiveTab] = useState('events')
  const [error, setError] = useState('')
  useEffect(() => { if (!user) onRequireLogin() }, [user, onRequireLogin])
  useEffect(() => { const sync = () => { setEvents(getEvents()); setRegistrations(getRegistrations()) }; window.addEventListener('storage', sync); return () => window.removeEventListener('storage', sync) }, [])
  if (!user) return null
  if (user.role !== 'admin') return <div className="empty-state dashboard-redirect"><h2>This area is for event organizers.</h2><Link className="button button-dark" to="/dashboard">Go to my dashboard →</Link></div>
  function saveEvent(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const value = { ...blankEvent, ...Object.fromEntries(form.entries()), id: editing?.id || `event-${Date.now()}`, capacity: Math.max(1, Number(form.get('capacity'))), featured: form.get('featured') === 'on', rules: editing?.rules || blankEvent.rules }
    if (!value.name || !value.date || !value.time || !value.venue || !value.description) { setError('Please complete each required field.'); return }
    const next = editing?.id ? events.map((item) => item.id === editing.id ? value : item) : [...events, value]
    saveEvents(next)
    setEvents(next)
    setEditing(null)
    setError('')
  }
  function removeEvent(id) {
    if (!window.confirm('Delete this event? Existing registrations will also be removed.')) return
    saveEvents(events.filter((event) => event.id !== id))
    localStorage.setItem('seec-registrations', JSON.stringify(registrations.filter((registration) => registration.eventId !== id)))
    setEvents(events.filter((event) => event.id !== id))
    setRegistrations(registrations.filter((registration) => registration.eventId !== id))
  }
  const uniqueStudents = new Set(registrations.map((registration) => registration.email)).size
  return (
    <div className="dashboard-page admin-page"><div className="dashboard-top"><div><span className="eyebrow">EVENT OPERATIONS</span><h1>Admin <em>desk.</em></h1><p>Keep the good things happening around campus.</p></div><button className="button button-lime" onClick={() => { setEditing({ ...blankEvent }); setError('') }}><Plus size={17} /> Add an event</button></div>
      <div className="dashboard-stats"><div className="dashboard-stat stat-highlight"><span className="stat-icon"><CalendarDays size={19} /></span><small>LIVE EVENTS</small><strong>{events.length.toString().padStart(2, '0')}</strong><span>on the campus calendar</span></div><div className="dashboard-stat"><span className="stat-icon"><Users size={19} /></span><small>REGISTRATIONS</small><strong>{registrations.length.toString().padStart(2, '0')}</strong><span>student event sign-ups</span></div><div className="dashboard-stat"><span className="stat-icon"><Users size={19} /></span><small>STUDENTS</small><strong>{uniqueStudents.toString().padStart(2, '0')}</strong><span>students joining in</span></div></div>
      <section className="admin-content"><div className="admin-tabs"><button className={activeTab === 'events' ? 'admin-tab-active' : ''} onClick={() => setActiveTab('events')}>Events <span>{events.length}</span></button><button className={activeTab === 'registrations' ? 'admin-tab-active' : ''} onClick={() => setActiveTab('registrations')}>Registrations <span>{registrations.length}</span></button></div>
        {activeTab === 'events' ? <div className="admin-event-list">{events.map((event) => <article className="admin-event-row" key={event.id}><img src={event.image} alt="" /><div className="admin-event-copy"><span>{event.category} · {formatDate(event.date)}</span><h3>{event.name}</h3><small>{event.venue}</small></div><span className="admin-attendee-count"><Users size={14} />{registrations.filter((item) => item.eventId === event.id).length} / {event.capacity}</span><Link to={`/events/${event.id}`} className="admin-row-action" aria-label={`View ${event.name}`}>↗</Link><button className="admin-row-action" aria-label={`Edit ${event.name}`} onClick={() => { setEditing(event); setError('') }}><Pencil size={15} /></button><button className="admin-row-action danger-action" aria-label={`Delete ${event.name}`} onClick={() => removeEvent(event.id)}><Trash2 size={15} /></button></article>)}</div> : <div className="table-scroll"><table className="registrations-table"><thead><tr><th>STUDENT</th><th>REGISTER NUMBER</th><th>PHONE</th><th>EVENT</th><th>ADDITIONAL DETAILS</th><th>REGISTERED</th><th>STATUS</th></tr></thead><tbody>{registrations.map((registration) => {const student = getStudents().find((item) => item.email === registration.email); const event = events.find((item) => item.id === registration.eventId); return <tr key={registration.id}><td><strong>{registration.name}</strong><small>{registration.email}</small></td><td>{registration.registerNumber || student?.registerNumber || '—'}</td><td>{registration.phone || '—'}</td><td>{event?.name || 'Event removed'}</td><td>{registration.additionalDetails || '—'}</td><td>{new Date(registration.registeredAt).toLocaleDateString('en-IN')}</td><td><span className="table-status">{registration.status || 'Confirmed'}</span></td></tr>})}{!registrations.length && <tr><td colSpan="7" className="table-empty">No student registrations yet.</td></tr>}</tbody></table></div>}
      </section>
      {editing && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditing(null) }}><div className="event-modal"><div className="modal-heading"><div><span className="eyebrow">{editing.id ? 'MAKE A CHANGE' : 'ADD TO THE CALENDAR'}</span><h2>{editing.id ? 'Edit event' : 'Create an event'}</h2></div><button aria-label="Close dialog" onClick={() => setEditing(null)}><X size={20} /></button></div><form onSubmit={saveEvent}><label>Event name<input name="name" defaultValue={editing.name} placeholder="e.g. Creative coding workshop" required /></label><div className="form-row"><label>Category<select name="category" defaultValue={editing.category || categories[0]}>{categories.map((category) => <option key={category}>{category}</option>)}</select></label><label>Available seats<input name="capacity" type="number" min="1" defaultValue={editing.capacity || 100} required /></label></div><div className="form-row"><label>Date<input name="date" type="date" defaultValue={editing.date} required /></label><label>Start time<input name="time" type="time" defaultValue={editing.time} required /></label></div><label>Venue<input name="venue" defaultValue={editing.venue} placeholder="Building · Room" required /></label><label>Short description<textarea name="description" rows="3" defaultValue={editing.description} placeholder="What should students know?" required /></label><label>Image URL<input name="image" type="url" defaultValue={editing.image || blankEvent.image} /></label><label className="checkbox-label"><input type="checkbox" name="featured" defaultChecked={editing.featured} /> Feature this event on the homepage</label>{error && <div className="form-error" role="alert">{error}</div>}<div className="modal-actions"><button type="button" className="button button-outline" onClick={() => setEditing(null)}>Cancel</button><button type="submit" className="button button-dark">{editing.id ? 'Save changes' : 'Create event'} <ArrowRight size={16} /></button></div></form></div></div>}
    </div>
  )
}

function getStudents() {
  try { return JSON.parse(localStorage.getItem('seec-students') || '[]') } catch { return [] }
}
