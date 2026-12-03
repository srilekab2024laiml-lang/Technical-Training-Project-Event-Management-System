import { useState } from 'react'
import { ArrowRight, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  function submit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const message = { name: form.get('name'), email: form.get('email'), subject: form.get('subject'), message: form.get('message'), sentAt: new Date().toISOString() }
    try {
      const messages = JSON.parse(localStorage.getItem('seec-contact-messages') || '[]')
      localStorage.setItem('seec-contact-messages', JSON.stringify([...messages, message]))
      setSubmitted(true)
      setError('')
      event.currentTarget.reset()
    } catch {
      setError('We couldn’t save your message in this browser. Please email us directly.')
    }
  }
  return <div className="page-shell"><section className="page-hero contact-hero"><span className="eyebrow">WE’RE EASY TO FIND</span><h1>Have something<br /><em>on your mind?</em></h1><p>Questions, ideas, event suggestions? We’d love to hear what you’re thinking.</p><div className="page-hero-count"><strong>HELLO</strong><span>REAL PEOPLE.<br />REAL REPLIES.</span></div></section>
    <section className="contact-content section"><div className="contact-info"><span className="eyebrow">COME SAY HI</span><h2>Let’s make<br /><em>something happen.</em></h2><p>Our campus team is here to help with event questions, suggestions and everything in between.</p><div className="contact-detail"><span><MapPin size={18} /></span><div><small>VISIT THE CAMPUS</small><strong>Telungupalayam–Perur Road<br />Coimbatore, Tamil Nadu 641109</strong></div></div><div className="contact-detail"><span><Mail size={18} /></span><div><small>DROP US A NOTE</small><a href="mailto:events@sece.ac.in">events@sece.ac.in</a></div></div><div className="contact-detail"><span><Phone size={18} /></span><div><small>GIVE US A CALL</small><a href="tel:+914222932900">+91 422 293 2900</a></div></div><div className="contact-social"><a href="https://www.instagram.com/" aria-label="Instagram"><Instagram size={18} /></a><a href="https://www.linkedin.com/" aria-label="LinkedIn"><Linkedin size={18} /></a><span>FOLLOW ALONG <span>↗</span></span></div></div>
      <form className="contact-form" onSubmit={submit}><span className="eyebrow">SEND A MESSAGE</span><h3>What’s on your mind?</h3><div className="form-row"><label>Your name<input name="name" placeholder="How should we call you?" required minLength="2" /></label><label>Email address<input name="email" type="email" placeholder="you@college.edu" required /></label></div><label>Subject<input name="subject" placeholder="What’s this about?" required /></label><label>Your message<textarea name="message" rows="5" placeholder="Tell us a little more..." required minLength="10" /></label>{error && <div className="form-error" role="alert">{error}</div>}{submitted && <div className="form-success" role="status">Thanks for reaching out! Your message has been saved. We’ll be in touch.</div>}<button className="button button-dark" type="submit">Send message <ArrowRight size={17} /></button><small className="contact-form-note">Your message is stored in this browser for this demo.</small></form>
    </section>
  </div>
}
