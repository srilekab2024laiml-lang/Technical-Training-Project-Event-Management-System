import { useState } from 'react'
import { ArrowRight, Eye, EyeOff, LockKeyhole } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function LoginPage({ onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  function submit(event) {
    event.preventDefault()
    const email = form.email.trim().toLowerCase()
    if (email === 'admin@sece.ac.in' && form.password === 'admin123') {
      onLogin({ name: 'SEEC Admin', email, role: 'admin' })
      return
    }
    let users = []
    try { users = JSON.parse(localStorage.getItem('seec-students') || '[]') } catch { users = [] }
    const account = users.find((user) => user.email.toLowerCase() === email && user.password === form.password)
    if (!account) { setError('That email and password don’t match. Please try again.'); return }
    const { password, ...safeAccount } = account
    onLogin({ ...safeAccount, role: 'student' })
  }
  return (
    <div className="auth-page">
      <div className="auth-art"><div className="auth-art-inner"><span className="eyebrow">YOUR CAMPUS, YOUR CALLING</span><h1>There’s a place<br />for you <em>here.</em></h1><p>Log in and get back to the good stuff happening around you.</p><div className="auth-art-bottom"><span>01 / SHOW UP</span><span>02 / GET INVOLVED</span><span>03 / MAKE IT YOURS</span></div><span className="auth-orbit">SEEC<br />EVENTS</span></div></div>
      <div className="auth-form-wrap"><div className="auth-form"><span className="eyebrow">WELCOME BACK</span><h2>Good to see you.</h2><p>Sign in to find your next campus moment.</p><form onSubmit={submit}><label>Email address<input type="email" autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@college.edu" required /></label><label>Password<span className="password-wrap"><input type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="Enter your password" required minLength={6} /><button type="button" aria-label="Toggle password visibility" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span></label>{error && <div className="form-error" role="alert">{error}</div>}<button className="button button-dark button-full" type="submit">Log in <ArrowRight size={17} /></button></form><div className="auth-switch">New around here? <Link to="/register">Create your account <span>→</span></Link></div><div className="demo-hint"><LockKeyhole size={15} /><span>Demo admin: <strong>admin@sece.ac.in</strong> / <strong>admin123</strong></span></div><Link to="/" className="auth-back">← Back to home</Link></div></div>
    </div>
  )
}
