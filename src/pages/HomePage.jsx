import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Sparkles, Users, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import EventCard from '../components/EventCard'
import SectionHeading from '../components/SectionHeading'

const categories = [
  { name: 'Technical', count: 'Build what’s next', icon: Zap, color: 'cat-blue' },
  { name: 'Non-Technical', count: 'Think outside the box', icon: Sparkles, color: 'cat-yellow' },
  { name: 'Workshop', count: 'Learn by doing', icon: Users, color: 'cat-green' },
  { name: 'Cultural', count: 'Make some noise', icon: CalendarDays, color: 'cat-pink' },
]

export default function HomePage({ events }) {
  const upcoming = events.filter((event) => new Date(`${event.date}T23:59:00`) >= new Date()).slice(0, 3)
  const featured = events.find((event) => event.featured) || events[0]
  return (
    <>
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="live-dot" /> CAMPUS LIFE, IN FULL COLOR</div>
            <h1>Discover.<br />Participate.<br /><span>Celebrate.</span></h1>
            <p className="hero-description">A campus full of moments waiting to happen. Find your next event, meet your people and make this year yours.</p>
            <div className="hero-actions"><Link className="button button-lime" to="/events">Explore events <ArrowRight size={17} /></Link><Link className="button button-ghost" to="/about">Get to know us <ArrowUpRight size={16} /></Link></div>
            <div className="hero-note"><span className="avatar-stack"><i>R</i><i>A</i><i>K</i></span><span><strong>Good things happen together.</strong><small>Find your next campus moment.</small></span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo-wrap"><img src={featured?.image} alt="Students connecting at a campus event" /></div>
            <div className="hero-image-label"><span>THE CAMPUS CALENDAR</span><span>01 — 07</span></div>
            <div className="hero-sticker"><span>YOUR</span><strong>STAGE</strong><ArrowDown size={18} /></div>
            <div className="hero-caption"><span className="caption-line" /><span>GOOD IDEAS. GREAT COMPANY.</span></div>
            <div className="hero-card"><div className="hero-card-icon"><CalendarDays size={17} /></div><div><small>UP NEXT</small><strong>{featured?.name}</strong></div><Link to={`/events/${featured?.id}`} aria-label="Explore featured event"><ArrowUpRight size={17} /></Link></div>
          </div>
        </div>
        <div className="hero-footer"><span>COIMBATORE, INDIA · SRI ESHWAR COLLEGE OF ENGINEERING</span><a href="#upcoming">SCROLL TO EXPLORE <ArrowDown size={14} /></a></div>
      </section>

      <section className="intro-strip">
        <p>THIS IS MORE THAN A CALENDAR.</p><span>It’s where ideas meet people, skills find a stage and ordinary days become stories.</span>
      </section>

      <section className="section events-section" id="upcoming">
        <div className="section-topline"><SectionHeading eyebrow="THE GOOD STUFF" title="Coming up on campus" description="Your next great idea, new friend or favorite memory is right around the corner." /><Link className="text-link" to="/events">See all events <ArrowRight size={16} /></Link></div>
        <div className="event-grid">{upcoming.map((event) => <EventCard key={event.id} event={event} />)}</div>
      </section>

      <section className="category-section">
        <div className="section"><SectionHeading eyebrow="FIND YOUR THING" title="A little something for everyone" description="Curiosity looks good on you. Pick a lane—or try them all." centered />
          <div className="category-grid">{categories.map(({ name, count, icon: Icon, color }) => <Link className={`category-card ${color}`} to={`/events?category=${encodeURIComponent(name)}`} key={name}><span className="category-icon"><Icon size={20} /></span><span className="category-card-copy"><strong>{name}</strong><small>{count}</small></span><ArrowUpRight size={18} className="category-arrow" /></Link>)}</div>
        </div>
      </section>

      <section className="feature-section">
        <div className="feature-photo"><img src={events.find((event) => event.category === 'Cultural')?.image || featured?.image} alt="A lively evening on campus" /><span className="photo-caption">CAMPUS, UNFILTERED — 2026</span></div>
        <div className="feature-copy"><span className="eyebrow">MORE THAN CLASSROOMS</span><h2>Make room<br />for <em>the unexpected.</em></h2><p>Some of the best things you’ll learn won’t be in a lecture. Join a workshop, pitch an idea, cheer from the front row—or get on stage yourself.</p><Link className="button button-dark" to="/events">Find your next thing <ArrowRight size={17} /></Link><div className="feature-stat"><strong>ONE CAMPUS.</strong><span>A thousand ways to show up.</span></div></div>
      </section>

      <section className="cta-section"><div><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>Show up curious.<br /><em>Leave with a story.</em></h2></div><Link className="button button-lime" to="/register">Join the community <ArrowUpRight size={17} /></Link></section>
    </>
  )
}
