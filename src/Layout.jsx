import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import { useApp } from './store'
import HumanDesk from './HumanDesk'

const HUMAN_RE = /\b(human|agent|person|executive|representative|callback|call me|talk to)\b/i

const FAQ = [
  ['cheap flights', 'Use SWADES on Tuesdays or PARDES on Thursdays. Filter nonstop on the results page for the best time-to-price mix.'],
  ['cancel', 'Open My Bookings, pick the ticket and tap Cancel. Flexi fares refund faster; Saver fares may keep a airline fee.'],
  ['visa', 'Start on the Visa tab, choose the country, upload passport + photo and pay. UAE tourist visas typically clear in 3–4 working days.'],
  ['baggage', 'Economy includes 7 kg cabin and 15 kg check-in on most domestic fares. International bags depend on the airline — it is printed on your e-ticket.'],
  ['hello', 'Hi, I am Travel adda, your travel desk. Ask me about flights, hotels, visas, offers or a booking.'],
]

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [human, setHuman] = useState(false)
  const [text, setText] = useState('')
  const [log, setLog] = useState([{ who: 'bot', text: 'Hi, I am Travel adda. Search flights, hotels, visas and more — how can I help?' }])
  const send = (e) => {
    e.preventDefault()
    const q = text.trim()
    if (!q) return
    setText('')
    if (HUMAN_RE.test(q)) {
      setLog((l) => [...l, { who: 'me', text: q }, { who: 'bot', text: 'Connecting you to a travel expert…' }])
      setHuman(true)
      return
    }
    const hit = FAQ.find(([k]) => q.toLowerCase().includes(k))
    const reply = hit ? hit[1] : 'I can help with bookings, offers (SWADES, PARDES, STAY75), visas and cancellations. Try asking about cheap flights or baggage, or tap Talk to a human.'
    setLog((l) => [...l, { who: 'me', text: q }, { who: 'bot', text: reply }])
  }
  return (
    <div className="chat">
      {open && (
        <div className={`chat-box ${human ? 'is-human' : ''}`} role="dialog" aria-label="Travel adda chat">
          {human ? (
            <HumanDesk onBack={() => setHuman(false)} />
          ) : (
            <>
              <header>
                <span>Travel adda · 24×7 assistant</span>
                <button type="button" className="chat-human-btn" onClick={() => setHuman(true)}>
                  <i /> Talk to a human
                </button>
              </header>
              <div className="chat-log">
                {log.map((m, i) => (
                  <div key={i} className={`bubble ${m.who}`}>{m.text}</div>
                ))}
              </div>
              <form className="chat-input" onSubmit={send}>
                <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a question" />
                <button type="submit">Send</button>
              </form>
            </>
          )}
        </div>
      )}
      <button className="chat-toggle" type="button" onClick={() => setOpen((v) => !v)}>
        {open ? 'Close' : 'Chat'}
      </button>
    </div>
  )
}

export default function Layout() {
  const { toast } = useApp()
  const loc = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [loc.pathname])
  return (
    <div className="app-shell">
      <div className="banner">
        <p>Tuesday domestic deal SWADES · Thursday international PARDES · Wednesday zero convenience fee ZEROFEE · Hotel code STAY75 — demo inventory, no live airline ticketing.</p>
      </div>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ChatWidget />
      <a className="side-tab" href="/contact">Feedback</a>
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  )
}
