import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ArrowUpRight, Instagram, Linkedin, Menu, X } from 'lucide-react'

export function SiteLayout({ user, onLogout, children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const links = [
    ['Home', '/'],
    ['Events', '/events'],
    ['About', '/about'],
    ['Contact', '/contact'],
  ]

  function logout() {
    onLogout()
    setMenuOpen(false)
    navigate('/')
  }

  return (
    <>
      <header className="site-header">
        <div className="nav-wrap">
          <Link className="brand" to="/" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark">SE</span>
            <span className="brand-copy"><strong>SRI ESHWAR</strong><small>COLLEGE OF ENGINEERING</small></span>
          </Link>
          <button className="mobile-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`}>
            {links.map(([label, path]) => (
              <NavLink key={label} to={path} end={path === '/'} onClick={() => setMenuOpen(false)}>{label}</NavLink>
            ))}
            {user ? (
              <>
                <NavLink to={user.role === 'admin' ? '/admin' : '/dashboard'} onClick={() => setMenuOpen(false)}>
                  {user.role === 'admin' ? 'Admin' : 'My dashboard'}
                </NavLink>
                <button className="nav-login" onClick={logout}>Log out</button>
              </>
            ) : <Link className="nav-login" to="/login" onClick={() => setMenuOpen(false)}>Log in <ArrowUpRight size={15} /></Link>}
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <Link className="brand brand-light" to="/">
              <span className="brand-mark">SE</span>
              <span className="brand-copy"><strong>SRI ESHWAR</strong><small>COLLEGE OF ENGINEERING</small></span>
            </Link>
            <p>Make the most of every moment on campus. Find your people, try something new and make it count.</p>
            <div className="social-links">
              <a href="https://www.instagram.com/" aria-label="Instagram"><Instagram size={18} /></a>
              <a href="https://www.linkedin.com/" aria-label="LinkedIn"><Linkedin size={18} /></a>
            </div>
          </div>
          <div><h4>Explore</h4><Link to="/events">All events</Link><Link to="/about">About the portal</Link><Link to="/contact">Get in touch</Link></div>
          <div><h4>Find us</h4><p>Telungupalayam–Perur Road<br />Coimbatore, Tamil Nadu 641109</p><a href="mailto:events@sece.ac.in">events@sece.ac.in</a><a href="tel:+914222932900">+91 422 293 2900</a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Sri Eshwar College of Engineering</span><span>Made for campus life <span className="footer-heart">♥</span></span></div>
      </footer>
    </>
  )
}
