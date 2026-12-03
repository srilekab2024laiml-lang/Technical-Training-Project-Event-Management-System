import { ArrowUpRight, CalendarDays, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate } from '../data/events'

export default function EventCard({ event, compact = false }) {
  return (
    <article className={`event-card ${compact ? 'event-card-compact' : ''}`}>
      <Link to={`/events/${event.id}`} className="event-image-link" aria-label={`View ${event.name}`}>
        <img className="event-image" src={event.image} alt="" />
        <span className={`category-pill category-${event.category.toLowerCase().replace(/[^a-z]/g, '')}`}>{event.category}</span>
      </Link>
      <div className="event-card-content">
        <div className="event-meta"><span><CalendarDays size={14} />{formatDate(event.date)}</span><span className="meta-divider">·</span><span>{event.time}</span></div>
        <Link className="event-title" to={`/events/${event.id}`}><h3>{event.name}</h3><ArrowUpRight size={17} /></Link>
        {!compact && <p>{event.description}</p>}
        <div className="event-card-bottom"><span><MapPin size={14} />{event.venue.split(' · ')[0]}</span><Link to={`/events/${event.id}`}>Details <span aria-hidden="true">→</span></Link></div>
      </div>
    </article>
  )
}
