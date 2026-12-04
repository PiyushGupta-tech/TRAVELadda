import { useEffect, useRef, useState } from 'react'
import { COMPANY } from './data'
import { isPhone } from './utils'

const AGENTS = [
  { name: 'Priya', role: 'Flights & refunds', tone: '#fa3a3a' },
  { name: 'Arjun', role: 'Hotels & holidays', tone: '#30aae6' },
  { name: 'Sana', role: 'Visa desk', tone: '#f5a201' },
]

const TOPICS = ['Flight', 'Hotel', 'Visa', 'Holiday', 'Refund', 'Other']

const Ico = {
  call: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5" />
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  ),
}

const CHANNELS = [
  { id: 'call', label: 'Call now', sub: COMPANY.phone, href: COMPANY.phoneHref },
  { id: 'whatsapp', label: 'WhatsApp', sub: 'Chat from your phone', href: COMPANY.whatsappHref, external: true },
  { id: 'email', label: 'Email', sub: COMPANY.email, href: COMPANY.emailHref },
]

const EMPTY = { name: '', phone: '', topic: 'Flight', pnr: '' }

function agentFor(topic) {
  const t = topic.toLowerCase()
  return AGENTS.find((a) => a.role.toLowerCase().includes(t)) || AGENTS[0]
}

export default function HumanDesk({ onBack }) {
  const [stage, setStage] = useState('pick')
  const [form, setForm] = useState(EMPTY)
  const [err, setErr] = useState('')
  const [ticket, setTicket] = useState(null)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const patch = (p) => {
    setForm((f) => ({ ...f, ...p }))
    setErr('')
  }

  const submit = (e) => {
    e.preventDefault()
    const phone = form.phone.replace(/\D/g, '').slice(-10)
    if (!form.name.trim()) return setErr('Tell us your name')
    if (!isPhone(phone)) return setErr('Enter a 10-digit Indian mobile number')
    setStage('connecting')
    timer.current = setTimeout(() => {
      setTicket({
        id: `M247-${Date.now().toString(36).slice(-6).toUpperCase()}`,
        agent: agentFor(form.topic),
        phone,
      })
      setStage('done')
    }, 1800)
  }

  const restart = () => {
    setForm(EMPTY)
    setTicket(null)
    setStage('pick')
  }

  const firstName = form.name.trim().split(/\s+/)[0]

  return (
    <div className="human">
      <div className="human-hero">
        <button type="button" className="human-back" onClick={onBack} aria-label="Back to Travel adda chat">←</button>
        <div className="human-avatars">
          {AGENTS.map((a) => (
            <span key={a.name} style={{ '--tone': a.tone }} title={`${a.name} · ${a.role}`}>{a.name[0]}</span>
          ))}
        </div>
        <h3>Talk to a real person</h3>
        <p><i className="human-live" /> {AGENTS.length} travel experts online · 24×7</p>
      </div>

      <div className="human-body">
        {stage === 'pick' && (
          <>
            <div className="human-channels">
              {CHANNELS.map((c, i) => (
                <a
                  key={c.id}
                  className={`human-channel ${c.id}`}
                  href={c.href}
                  style={{ '--i': i }}
                  {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <span className="ico">{Ico[c.id]}</span>
                  <span>
                    <b>{c.label}</b>
                    <small>{c.sub}</small>
                  </span>
                  <em aria-hidden="true">→</em>
                </a>
              ))}
            </div>
            <button type="button" className="human-cta" onClick={() => setStage('form')}>
              Request a callback
              <small>Leave your number, we ring you back</small>
            </button>
          </>
        )}

        {stage === 'form' && (
          <form className="human-form" onSubmit={submit} noValidate>
            <label>
              Your name
              <input autoFocus value={form.name} onChange={(e) => patch({ name: e.target.value })} maxLength={60} />
            </label>
            <label>
              Mobile number
              <span className="human-phone">
                <span>+91</span>
                <input inputMode="numeric" value={form.phone} onChange={(e) => patch({ phone: e.target.value })} maxLength={14} placeholder="98765 43210" />
              </span>
            </label>
            <div>
              <p className="human-label">What do you need help with?</p>
              <div className="human-topics" role="radiogroup" aria-label="Topic">
                {TOPICS.map((t) => (
                  <button key={t} type="button" role="radio" aria-checked={form.topic === t} className={form.topic === t ? 'on' : ''} onClick={() => patch({ topic: t })}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <label>
              <span>PNR / booking ID <i>(optional)</i></span>
              <input value={form.pnr} onChange={(e) => patch({ pnr: e.target.value.toUpperCase() })} maxLength={12} />
            </label>
            {err && <p className="err">{err}</p>}
            <div className="human-actions">
              <button type="button" className="human-ghost" onClick={() => { setErr(''); setStage('pick') }}>Back</button>
              <button type="submit" className="human-submit">Call me back</button>
            </div>
          </form>
        )}

        {stage === 'connecting' && (
          <div className="human-connecting" role="status">
            <div className="human-radar">
              <span />
              <span />
              <span />
              <b>{firstName[0]?.toUpperCase()}</b>
            </div>
            <p>Finding the best {form.topic.toLowerCase()} expert…</p>
          </div>
        )}

        {stage === 'done' && ticket && (
          <div className="human-done" role="status">
            <div className="human-check" aria-hidden="true">✓</div>
            <h4>You’re in the queue, {firstName}</h4>
            <p>
              <b>{ticket.agent.name}</b> from our {ticket.agent.role.toLowerCase()} team is assigned to <b>+91 {ticket.phone}</b>.
            </p>
            <div className="human-ticket">
              <span>Ticket</span>
              <b>{ticket.id}</b>
              <span>Topic</span>
              <b>{form.topic}{form.pnr.trim() ? ` · ${form.pnr.trim()}` : ''}</b>
            </div>
            <p className="human-note">
              Demo request, so no call is placed automatically. Need help now? Call <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>.
            </p>
            <div className="human-actions">
              <button type="button" className="human-ghost" onClick={restart}>New request</button>
              <button type="button" className="human-submit" onClick={onBack}>Back to chat</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
