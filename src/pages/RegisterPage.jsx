import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const departments = ['Computer Science and Engineering', 'Artificial Intelligence and Data Science', 'Information Technology', 'Electronics and Communication Engineering', 'Electrical and Electronics Engineering', 'Mechanical Engineering', 'Civil Engineering', 'Other']

export default function RegisterPage({ onLogin }) {
  const [form, setForm] = useState({ name: '', email: '', registerNumber: '', department: '', password: '', confirmPassword: '' })
  const [error, setError] = useState('')
  function submit(event) {
    event.preventDefault()
    setError('')
    if (form.password.length < 6) { setError('Use at least 6 characters for your password.'); return }
    if (form.password !== form.confirmPassword) { setError('Those passwords don’t match yet.'); return }
    let users = []
    try { users = JSON.parse(localStorage.getItem('seec-students') || '[]') } catch { users = [] }
    if (users.some((user) => user.email.toLowerCase() === form.email.trim().toLowerCase())) { setError('An account already exists for this email. Please log in.'); return }
    if (users.some((user) => user.registerNumber.toLowerCase() === form.registerNumber.trim().toLowerCase())) { setError('That register number already has an account.'); return }
    const account = { ...form, name: form.name.trim(), email: form.email.trim().toLowerCase(), registerNumber: form.registerNumber.trim() }
    delete account.confirmPassword
    localStorage.setItem('seec-students', JSON.stringify([...users, account]))
    const { password, ...safeAccount } = account
    onLogin({ ...safeAccount, role: 'student' })
  }
  const update = (key) => (event) => setForm({ ...form, [key]: event.target.value })
  return (
    <div className="auth-page register-page">
      <div className="auth-art"><div className="auth-art-inner"><span className="eyebrow">GOOD THINGS START WITH A YES</span><h1>Find your<br /><em>people.</em></h1><p>Join the campus community that’s always up for something.</p><div className="auth-art-bottom"><span>MAKE SOMETHING</span><span>MEET SOMEONE</span><span>BE SOMEWHERE</span></div><span className="auth-orbit">YOUR<br />MOVE</span></div></div>
      <div className="auth-form-wrap"><div className="auth-form register-form"><span className="eyebrow">GET IN ON IT</span><h2>Let’s get you in.</h2><p>A few details and you’re part of the story.</p><form onSubmit={submit}><label>Full name<input value={form.name} onChange={update('name')} placeholder="Your name" autoComplete="name" required minLength={2} /></label><div className="form-row"><label>Email address<input type="email" value={form.email} onChange={update('email')} placeholder="you@college.edu" autoComplete="email" required /></label><label>Register number<input value={form.registerNumber} onChange={update('registerNumber')} placeholder="e.g. 727623BCS001" required /></label></div><label>Department<select value={form.department} onChange={update('department')} required><option value="" disabled>Select your department</option>{departments.map((department) => <option key={department}>{department}</option>)}</select></label><div className="form-row"><label>Password<input type="password" value={form.password} onChange={update('password')} placeholder="At least 6 characters" autoComplete="new-password" required minLength={6} /></label><label>Confirm password<input type="password" value={form.confirmPassword} onChange={update('confirmPassword')} placeholder="Type it again" autoComplete="new-password" required /></label></div>{error && <div className="form-error" role="alert">{error}</div>}<button className="button button-dark button-full" type="submit">Create my account <ArrowRight size={17} /></button></form><div className="auth-switch">Already with us? <Link to="/login">Log in <span>→</span></Link></div><Link to="/" className="auth-back">← Back to home</Link></div></div>
    </div>
  )
}
