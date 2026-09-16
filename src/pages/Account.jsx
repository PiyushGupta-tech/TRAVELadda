import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useApp } from '../store'
import { money, prettyDate, isEmail, isPhone } from '../utils'

export function LoginPage() {
  const { login, register, user } = useApp()
  const nav = useNavigate()
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' })
  const [err, setErr] = useState('')
  if (user) return <Navigate to="/account" replace />
  const submit = (e) => {
    e.preventDefault()
    if (!isEmail(form.email)) return setErr('Enter a valid email')
    if (form.password.length < 6) return setErr('Password must be 6+ characters')
    if (mode === 'register') {
      if (!form.name.trim()) return setErr('Name is required')
      if (!isPhone(form.phone)) return setErr('Enter a 10-digit mobile number')
      if (register(form)) nav('/')
    } else if (login(form)) nav('/')
  }
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <h2>{mode === 'login' ? 'Welcome back' : 'Create account'}</h2>
        <p>Book faster, manage tickets and unlock member fares.</p>
        <div className="form-grid one">
          {mode === 'register' && <label>Full name<input value={form.name} onChange={set('name')} /></label>}
          <label>Email<input value={form.email} onChange={set('email')} /></label>
          {mode === 'register' && <label>Mobile<input value={form.phone} onChange={set('phone')} /></label>}
          <label>Password<input type="password" value={form.password} onChange={set('password')} /></label>
        </div>
        {err && <p className="err">{err}</p>}
        <button className="btn-primary" type="submit" style={{ width: '100%' }}>{mode === 'login' ? 'Login' : 'Register'}</button>
        <p style={{ marginTop: 14 }}>
          {mode === 'login' ? (
            <button type="button" onClick={() => { setMode('register'); setErr('') }}>New here? Register</button>
          ) : (
            <button type="button" onClick={() => { setMode('login'); setErr('') }}>Already have an account? Login</button>
          )}
        </p>
      </form>
    </div>
  )
}

export function AccountPage() {
  const { user, logout, bookings } = useApp()
  if (!user) return <Navigate to="/login" replace />
  return (
    <div className="container" style={{ padding: '24px 0' }}>
      <div className="card">
        <h2 style={{ textAlign: 'left' }}>{user.name}</h2>
        <p>{user.email} · {user.phone}</p>
        <p className="meta">{bookings.length} booking{bookings.length === 1 ? '' : 's'} on this device</p>
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <Link className="btn-primary" to="/bookings">My bookings</Link>
          <button className="btn-outline" type="button" onClick={logout}>Logout</button>
        </div>
      </div>
    </div>
  )
}

export function BookingsPage() {
  const { bookings, cancelBooking, currency } = useApp()
  if (!bookings.length) return <div className="container empty">No bookings yet. <Link to="/">Search a flight</Link></div>
  return (
    <div className="container" style={{ padding: '24px 0' }}>
      <h2>My <b>bookings</b></h2>
      {bookings.map((b) => (
        <article key={b.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <span className={`badge ${b.status === 'cancelled' ? 'bad' : ''}`}>{b.status}</span>
            <h3>PNR {b.id}</h3>
            <p>{b.checkout.title || b.checkout.flights?.[0]?.fromCity + ' → ' + b.checkout.flights?.[0]?.toCity}</p>
            <p className="meta">{prettyDate(b.createdAt.slice(0, 10))} · {money(b.total, currency)}</p>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <Link className="btn-outline" to={`/book/confirmation/${b.id}`}>Ticket</Link>
            {b.status === 'confirmed' && <button className="btn-outline" type="button" onClick={() => cancelBooking(b.id)}>Cancel</button>}
          </div>
        </article>
      ))}
    </div>
  )
}

export function SupportPage() {
  return (
    <section className="section">
      <div className="container">
        <h2>Travel <b>advisory</b></h2>
        <div className="card">
          <p>Carry a valid ID for domestic flights and a passport with 6 months validity for international trips. Recheck visa rules before you pay on a live site. This demo does not file real visas or issue live tickets.</p>
        </div>
      </div>
    </section>
  )
}
