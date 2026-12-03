import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import EventCard from '../components/EventCard'
import SectionHeading from '../components/SectionHeading'

const filters = ['All events', 'Technical', 'Non-Technical', 'Workshop', 'Cultural']

export default function EventsPage({ events }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCategory = searchParams.get('category') || 'All events'
  const [category, setCategory] = useState(filters.includes(initialCategory) ? initialCategory : 'All events')
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => events.filter((event) => {
    const matchesCategory = category === 'All events' || event.category === category
    const matchesQuery = `${event.name} ${event.category} ${event.venue}`.toLowerCase().includes(query.toLowerCase())
    return matchesCategory && matchesQuery
  }), [events, category, query])
  function selectCategory(value) {
    setCategory(value)
    setSearchParams(value === 'All events' ? {} : { category: value })
  }
  return (
    <div className="page-shell">
      <section className="page-hero events-page-hero"><span className="eyebrow">THE CAMPUS CALENDAR</span><h1>Find your <em>next thing.</em></h1><p>Big ideas, good people, and a reason to get out of your usual routine.</p><div className="page-hero-count"><strong>{events.length.toString().padStart(2, '0')}</strong><span>EVENTS TO<br />GET EXCITED ABOUT</span></div></section>
      <section className="section event-list-section">
        <div className="events-toolbar"><div className="filter-label"><SlidersHorizontal size={16} /> PICK YOUR VIBE</div><div className="category-filters">{filters.map((item) => <button key={item} className={`filter-chip ${category === item ? 'filter-active' : ''}`} onClick={() => selectCategory(item)}>{item}</button>)}</div><label className="search-field"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search events..." />{query && <button aria-label="Clear search" onClick={() => setQuery('')}><X size={15} /></button>}</label></div>
        <div className="results-caption"><span>SHOWING <strong>{filtered.length.toString().padStart(2, '0')}</strong> EVENTS</span><span>GOOD THINGS AHEAD <span className="caption-spark">✳</span></span></div>
        {filtered.length ? <div className="event-grid">{filtered.map((event) => <EventCard key={event.id} event={event} />)}</div> : <div className="empty-state"><Search size={28} /><h3>No events found</h3><p>Try a different search or category to find your next campus moment.</p><button className="button button-dark" onClick={() => { setQuery(''); selectCategory('All events') }}>Clear filters</button></div>}
      </section>
    </div>
  )
}
