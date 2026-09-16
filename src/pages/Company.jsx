import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import TravelSky from '../TravelSky'
import { useApp } from '../store'
import { isEmail } from '../utils'

function PageHero({ kicker, title, lead, crumbs }) {
  return (
    <header className="info-hero">
      <TravelSky />
      <div className="container info-hero__inner">
        <nav className="info-crumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs?.map((c) => (
            <span key={c}><i>/</i> {c}</span>
          ))}
        </nav>
        <p className="info-kicker">{kicker}</p>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
      </div>
    </header>
  )
}

const BRANCHES = [
  { city: 'Mumbai', tag: 'HQ', address: 'AeroVista Tower, Bandra Kurla Complex, Mumbai 400051', phone: '022 6124 2480', hours: 'Open 24×7', img: 'https://d2kihw5e8drjh5.cloudfront.net/eyJidWNrZXQiOiJ1dGEtaW1hZ2VzIiwia2V5IjoicGxhY2VfaW1nL0lhazBTYVRlUmZPWEV2Zjd6RjJxYXciLCJlZGl0cyI6eyJyZXNpemUiOnsid2lkdGgiOjY0MCwiaGVpZ2h0Ijo2NDAsImZpdCI6Imluc2lkZSJ9LCJyb3RhdGUiOm51bGwsInRvRm9ybWF0IjogIndlYnAifX0=' },
  { city: 'New Delhi', tag: 'North', address: 'Connaught Place, Block A, New Delhi 110001', phone: '011 4155 2480', hours: '9:00 – 21:00', img: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=80' },
  { city: 'Bengaluru', tag: 'South', address: 'MG Road, Ashok Nagar, Bengaluru 560001', phone: '080 4092 2480', hours: '9:00 – 21:00', img: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=900&q=80' },
  { city: 'Kochi', tag: 'Kerala', address: 'Marine Drive, Ernakulam, Kochi 682031', phone: '0484 238 2480', hours: '9:30 – 20:30', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80' },
  { city: 'Dubai', tag: 'UAE', address: 'Sheikh Zayed Road, Trade Centre, Dubai', phone: '+971 4 320 2480', hours: '9:00 – 22:00', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80' },
  { city: 'Doha', tag: 'Qatar', address: 'West Bay, Corniche Road, Doha', phone: '+974 4444 2480', hours: '9:00 – 21:00', img: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=900&q=80' },
]

export function AboutPage() {
  return (
    <div className="info-page">
      <PageHero
        kicker="Company"
        title="About AeroVista"
        lead="A complete travel desk for flights, stays, visas and holidays — designed to feel as smooth as a flagship Indian OTA."
        crumbs={['About us']}
      />
      <section className="section">
        <div className="container">
          <div className="stat-grid">
            {[
              ['400+', 'Airlines compared'],
              ['2,000+', 'Cities worldwide'],
              ['24×7', 'Aero chat support'],
              ['1.9M+', 'App downloads'],
            ].map(([n, l]) => (
              <article key={l} className="stat-card">
                <b>{n}</b>
                <span>{l}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section info-split">
        <div className="container grid-2">
          <div>
            <p className="info-kicker dark">Our story</p>
            <h2 style={{ textAlign: 'left' }}>Travel, under one <b>roof</b></h2>
            <p>AeroVista Travels is a digital booking hub built for how people actually plan trips: compare a fare, add a hotel, check a visa, and hold the PNR before the price moves. From a family week in Kerala to a Thursday international hop, the same search-to-ticket path stays familiar.</p>
            <p>We partner with airlines, hotel aggregators and visa desks so you can lock transparent prices, apply weekly coupons, and manage every booking from one account — on the web or on the go.</p>
            <div className="info-actions">
              <Link className="btn-primary" to="/">Search flights</Link>
              <Link className="btn-outline" to="/contact">Find a branch</Link>
            </div>
          </div>
          <div className="about-mosaic">
            <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=80" alt="Aircraft wing above clouds" />
            <img src="https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80" alt="Singapore skyline" />
            <img src="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80" alt="Maldives water villa" />
          </div>
        </div>
      </section>
      <section className="section" style={{ background: '#f6f8fc' }}>
        <div className="container">
          <h2>What we <b>stand for</b></h2>
          <p className="lead">The same principles you expect from a trusted travel website — speed, clarity and a human desk when plans change.</p>
          <div className="why">
            {[
              ['Fair fares', 'Daily deals, student and senior fares, and coupons that actually apply at checkout.'],
              ['One itinerary', 'Flights, hotels, visas, buses and cabs live on the same PNR-style booking trail.'],
              ['Secure checkout', 'UPI, cards, net banking and wallets — card data never leaves this browser in the demo.'],
              ['Always on', 'Aero chat, 1800 helpline and branch counters across India and the Gulf.'],
            ].map(([t, p]) => (
              <article key={t} className="value-card">
                <h3>{t}</h3>
                <p>{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export function ContactPage() {
  const { notify } = useApp()
  const [form, setForm] = useState({ name: '', email: '', phone: '', city: 'Mumbai', msg: '' })
  const [err, setErr] = useState('')
  const send = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return setErr('Please enter your name')
    if (!isEmail(form.email)) return setErr('Enter a valid email')
    if (!form.msg.trim()) return setErr('Tell us how we can help')
    setErr('')
    notify('Message received. A branch desk will reply on this demo.')
    setForm({ name: '', email: '', phone: '', city: 'Mumbai', msg: '' })
  }
  return (
    <div className="info-page">
      <PageHero
        kicker="Network"
        title="Branches / Contact"
        lead="Walk into a city desk or write to us — the same team that issues e-tickets is one message away."
        crumbs={['Branches / Contact']}
      />
      <section className="section">
        <div className="container contact-strip">
          <div>
            <b>24×7 helpline</b>
            <p>1800-120-2480</p>
          </div>
          <div>
            <b>Email</b>
            <p>care@aerovista.example</p>
          </div>
          <div>
            <b>App & web</b>
            <p>Manage PNR from My Bookings</p>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2>City <b>branches</b></h2>
          <p className="lead">IATA-style counters for walk-in ticketing, visa drop-off and holiday counselling.</p>
          <div className="branch-grid">
            {BRANCHES.map((b) => (
              <article key={b.city} className="branch-card">
                <img src={b.img} alt={b.city} />
                <div className="body">
                  <span className="tag">{b.tag}</span>
                  <h3>{b.city}</h3>
                  <p>{b.address}</p>
                  <p className="meta">{b.phone} · {b.hours}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section" style={{ background: '#f6f8fc' }}>
        <div className="container grid-2">
          <div>
            <p className="info-kicker dark">Write to us</p>
            <h2 style={{ textAlign: 'left' }}>We reply the same <b>day</b></h2>
            <p>Share a PNR, a visa query or a group movement. Choose the nearest city so the right desk picks it up.</p>
          </div>
          <form className="card glass-form" onSubmit={send}>
            <div className="form-grid">
              <label>Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
              <label>Email<input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
              <label>Mobile<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
              <label>Nearest branch
                <select value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })}>
                  {BRANCHES.map((b) => <option key={b.city}>{b.city}</option>)}
                </select>
              </label>
            </div>
            <label className="full">Message
              <textarea rows="4" value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} />
            </label>
            {err && <p className="err">{err}</p>}
            <button className="btn-primary" type="submit" style={{ marginTop: 12 }}>Send message</button>
          </form>
        </div>
      </section>
    </div>
  )
}

const FAQ = [
  { cat: 'Booking', q: 'How do I book a flight?', a: 'On the home search, pick From, To and dates, then Search. Filter by stops or airline, choose a fare, add travellers, seats and pay. A PNR appears on the e-ticket instantly.' },
  { cat: 'Booking', q: 'Can I book round trip or multi city?', a: 'Yes. Use Round trip to lock outbound then return, or Multi city to add extra legs. Hotels, buses and cabs follow the same checkout.' },
  { cat: 'Payments', q: 'Which payments do you accept?', a: 'UPI (name@bank), 16-digit cards, net banking and wallet. This demo never charges a real account — card numbers stay on your device.' },
  { cat: 'Payments', q: 'How do coupons work?', a: 'Apply SWADES, PARDES, ZEROFEE, STAY75, BUNDLE12 or VISA48 on the review step. Invalid codes show a toast; valid ones reduce the fare summary.' },
  { cat: 'Tickets', q: 'Are these live airline tickets?', a: 'No. Inventory is generated so you can rehearse the full flow. Do not use AeroVista for actual travel or immigration.' },
  { cat: 'Tickets', q: 'Where do I find my PNR?', a: 'After payment you land on the e-ticket. My Bookings lists every PNR saved in this browser, with Print and Cancel.' },
  { cat: 'Cancellations', q: 'Can I cancel a booking?', a: 'Open My Bookings and tap Cancel on a confirmed ticket. Status flips to cancelled on this device. Flexi vs Saver rules are shown on the fare card.' },
  { cat: 'Visas', q: 'How long does a visa take?', a: 'UAE tourist files typically show 3–4 working days on the Visa page. UK, Schengen and US timelines are listed on each country card before you apply.' },
]

export function FaqPage() {
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(0)
  const cats = ['All', ...new Set(FAQ.map((f) => f.cat))]
  const items = useMemo(() => FAQ.filter((f) => cat === 'All' || f.cat === cat), [cat])
  return (
    <div className="info-page">
      <PageHero
        kicker="Help centre"
        title="Frequently asked questions"
        lead="Booking, payments, visas and cancellations — short answers, the way the website actually works."
        crumbs={['FAQs']}
      />
      <section className="section">
        <div className="container faq-wrap">
          <div className="faq-cats">
            {cats.map((c) => (
              <button key={c} type="button" className={cat === c ? 'on' : ''} onClick={() => { setCat(c); setOpen(0) }}>{c}</button>
            ))}
          </div>
          <div className="faq-list">
            {items.map((f, i) => (
              <article key={f.q} className={`faq-item ${open === i ? 'open' : ''}`}>
                <button type="button" onClick={() => setOpen(open === i ? -1 : i)}>
                  <span>
                    <em>{f.cat}</em>
                    {f.q}
                  </span>
                  <b>{open === i ? '−' : '+'}</b>
                </button>
                {open === i && <p>{f.a}</p>}
              </article>
            ))}
          </div>
          <div className="faq-help">
            <h3>Still stuck?</h3>
            <p>Aero chat is on every page, or write to a city desk.</p>
            <Link className="btn-primary" to="/contact">Contact a branch</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

const LEGAL = [
  {
    id: 'terms',
    label: 'Terms of use',
    blocks: [
      ['Using AeroVista', 'Search, compare and check out as a guest or as a registered traveller. Fares you see are generated for this demo storefront and are not a live airline offer.'],
      ['Your account', 'You are responsible for the email and password you create. Logout from shared devices. We may reset demo data if localStorage is cleared.'],
      ['Bookings', 'A confirmed PNR in this website is a simulated ticket. It cannot be used at an airport, hotel or embassy.'],
    ],
  },
  {
    id: 'privacy',
    label: 'Privacy',
    blocks: [
      ['What we store', 'Name, email, phone, search preferences and bookings stay in your browser localStorage. We do not operate a booking server in this demo.'],
      ['Payments', 'Card numbers, UPI IDs and CVVs are validated on-page only. They are not uploaded, emailed or written to a remote API.'],
      ['Cookies', 'Only essential UI state (country, currency, session). No advertising pixels in this build.'],
    ],
  },
  {
    id: 'disclaimer',
    label: 'Disclaimer',
    blocks: [
      ['Brand', 'AeroVista Travels is an original demo brand. It is not affiliated with Akbar Travels, any airline, GDS or hotel chain.'],
      ['Advice', 'Visa rules, baggage and schedules on a live agency always prevail. Recheck official sources before you travel.'],
      ['Liability', 'Because no live ticket is issued, AeroVista is not liable for missed flights, visa refusal or fare changes in the real world.'],
    ],
  },
]

export function LegalPage() {
  const [tab, setTab] = useState('terms')
  const current = LEGAL.find((t) => t.id === tab)
  return (
    <div className="info-page">
      <PageHero
        kicker="Policies"
        title="Legal"
        lead="Clear terms, privacy and disclaimers — written like the rest of the site, without the fine-print maze."
        crumbs={['Legal']}
      />
      <section className="section">
        <div className="container legal-layout">
          <aside className="legal-nav">
            {LEGAL.map((t) => (
              <button key={t.id} type="button" className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>{t.label}</button>
            ))}
            <Link to="/faq">Read FAQs</Link>
          </aside>
          <div className="legal-doc">
            <h2 style={{ textAlign: 'left' }}>{current.label}</h2>
            {current.blocks.map(([h, p]) => (
              <article key={h} className="legal-block">
                <h3>{h}</h3>
                <p>{p}</p>
              </article>
            ))}
            <p className="meta">Last updated {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} · AeroVista Online Booking Private Limited (demo)</p>
          </div>
        </div>
      </section>
    </div>
  )
}
