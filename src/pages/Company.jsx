import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import TravelSky from '../TravelSky'
import { useApp } from '../store'
import { isEmail } from '../utils'
import { COMPANY } from '../data'
import SocialLinks from '../SocialLinks'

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
  { city: 'Jaipur', tag: 'Home base', address: COMPANY.address, phone: COMPANY.phone, hours: 'Open 24×7', img: 'https://images.unsplash.com/photo-1477587458883-247da99b6c4c?auto=format&fit=crop&w=900&q=80' },
  { city: 'Mumbai', tag: 'West desk', address: 'Bandra Kurla Complex, Mumbai 400051', phone: '022 6124 2480', hours: 'Open 24×7', img: 'https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=900&q=80' },
  { city: 'New Delhi', tag: 'North desk', address: 'Connaught Place, Block A, New Delhi 110001', phone: '011 4155 2480', hours: '9:00 – 21:00', img: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=80' },
  { city: 'Bengaluru', tag: 'South desk', address: 'MG Road, Ashok Nagar, Bengaluru 560001', phone: '080 4092 2480', hours: '9:00 – 21:00', img: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=900&q=80' },
  { city: 'Kochi', tag: 'Kerala desk', address: 'Marine Drive, Ernakulam, Kochi 682031', phone: '0484 238 2480', hours: '9:30 – 20:30', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80' },
  { city: 'Dubai', tag: 'UAE desk', address: 'Sheikh Zayed Road, Trade Centre, Dubai', phone: '+971 4 320 2480', hours: '9:00 – 22:00', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80' },
]

export function AboutPage() {
  return (
    <div className="info-page">
      <PageHero
        kicker="Our story"
        title="About Travel adda"
        lead="One calm travel website for the way India books — search once, compare clearly, checkout in minutes, manage everything after."
        crumbs={['About us']}
      />
      <section className="section">
        <div className="container">
          <div className="stat-grid">
            {[
              ['400+', 'Airlines to compare'],
              ['2,000+', 'Cities & stays'],
              ['7', 'Travel products'],
              ['24×7', 'Travel adda chat'],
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
            <p className="info-kicker dark">Who we are</p>
            <h2 style={{ textAlign: 'left' }}>Travel that feels <b>sorted</b></h2>
            <p>
              Travel adda is built for real trip planning: pick a route, weigh nonstop vs one-stop,
              add a hotel or visa, then hold a PNR before the fare moves. Domestic weekends and
              international long-hauls share the same search-to-ticket rhythm.
            </p>
            <p>
              Flights, hotels, holidays, visas, buses, cruises and airport cabs live in one place —
              with weekly coupons, seat maps, UPI/card checkout and a My Bookings trail that stays
              with you in the browser.
            </p>
            <p className="meta" style={{ marginTop: 14 }}>
              {COMPANY.brand}<br />
              {COMPANY.address}<br />
              <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
              {' · '}
              <a href={COMPANY.emailHref}>{COMPANY.email}</a>
            </p>
            <div className="info-actions">
              <Link className="btn-primary" to="/">Search flights</Link>
              <Link className="btn-outline" to="/contact">Branches / Contact</Link>
            </div>
          </div>
          <div className="about-mosaic">
            <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=80" alt="Aircraft wing above clouds" />
            <img src="https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80" alt="City skyline at dusk" />
            <img src="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80" alt="Overwater stay" />
          </div>
        </div>
      </section>
      <section className="section" style={{ background: '#f6f8fc' }}>
        <div className="container">
          <h2>What you’ll <b>notice</b></h2>
          <p className="lead">Less clutter. Clearer fares. A desk that still answers when plans change.</p>
          <div className="why">
            {[
              ['Faster compare', 'Filters for stops, airlines and price so the right flight rises to the top.'],
              ['One itinerary', 'Flights, hotels, visas, buses and cabs share the same booking trail.'],
              ['Honest checkout', 'UPI, cards and net banking — demo payments never leave your device.'],
              ['Always reachable', 'Travel adda chat on every page plus city desks across India and the Gulf.'],
            ].map(([t, p]) => (
              <article key={t} className="value-card">
                <h3>{t}</h3>
                <p>{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ textAlign: 'center', maxWidth: 640 }}>
          <p className="info-kicker dark" style={{ justifyContent: 'center' }}>Next stop</p>
          <h2>Ready when <b>you</b> are</h2>
          <p className="lead">Start on the homepage search, or browse holiday packages and visa desks first.</p>
          <div className="info-actions" style={{ justifyContent: 'center' }}>
            <Link className="btn-primary" to="/offers">See offers</Link>
            <Link className="btn-outline" to="/faq">Read FAQs</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export function ContactPage() {
  const { notify } = useApp()
  const [form, setForm] = useState({ name: '', email: '', phone: '', city: 'Jaipur', msg: '' })
  const [err, setErr] = useState('')
  const send = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return setErr('Please enter your name')
    if (!isEmail(form.email)) return setErr('Enter a valid email')
    if (!form.msg.trim()) return setErr('Tell us how we can help')
    setErr('')
    notify('Message received. A Travel adda desk will reply on this demo.')
    setForm({ name: '', email: '', phone: '', city: 'Jaipur', msg: '' })
  }
  return (
    <div className="info-page">
      <PageHero
        kicker="Say hello"
        title="Branches / Contact"
        lead="Walk into a city desk, call the helpline, or drop a note — same team that helps with PNRs, visas and holiday plans."
        crumbs={['Branches / Contact']}
      />
      <section className="section">
        <div className="container contact-strip">
          <div>
            <b>Helpline</b>
            <p><a href={COMPANY.phoneHref}>{COMPANY.phone}</a></p>
          </div>
          <div>
            <b>Email</b>
            <p><a href={COMPANY.emailHref}>{COMPANY.email}</a></p>
          </div>
          <div>
            <b>Home base</b>
            <p className="office">{COMPANY.brand}<br />{COMPANY.address}</p>
          </div>
          <div>
            <b>Follow us</b>
            <SocialLinks />
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2>City <b>desks</b></h2>
          <p className="lead">Ticketing help, visa drop-off and holiday counselling — pick the desk closest to you.</p>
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
            <h2 style={{ textAlign: 'left' }}>We answer the same <b>day</b></h2>
            <p>Share a PNR, a visa question or a group movement. Choose the nearest city so the right desk picks it up.</p>
            <ul className="desk-points" style={{ marginTop: 16 }}>
              <li>Flight changes & seat requests</li>
              <li>Hotel or holiday package tweaks</li>
              <li>Visa document checklists</li>
              <li>Corporate & MICE enquiries</li>
            </ul>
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
  { cat: 'Booking', q: 'How do I book a flight on Travel adda?', a: 'On the home search, set From, To and dates, then Search. Filter by stops or airline, pick a fare, add travellers and seats, then pay. Your PNR shows on the e-ticket right away.' },
  { cat: 'Booking', q: 'Can I book round trip or multi-city?', a: 'Yes. Round trip locks outbound then return. Multi-city lets you add extra legs. Hotels, buses and cabs use the same checkout flow.' },
  { cat: 'Booking', q: 'What else can I book besides flights?', a: 'Hotels, holiday packages, visas, buses, cruises and airport cabs — all from the product tabs on the homepage.' },
  { cat: 'Payments', q: 'Which payments work here?', a: 'UPI, cards, net banking and wallet. This demo never charges a real account — card details stay on your device.' },
  { cat: 'Payments', q: 'How do coupons work?', a: 'On review, try codes like SWADES, PARDES, ZEROFEE, STAY75, BUNDLE12 or VISA48. Valid codes trim the fare summary; invalid ones show a toast.' },
  { cat: 'Tickets', q: 'Where is my PNR?', a: 'After payment you land on the e-ticket. My Bookings lists every PNR saved in this browser, with Print and Cancel.' },
  { cat: 'Tickets', q: 'Are tickets live with airlines?', a: 'Inventory here is simulated so you can practise the full flow. Do not use demo tickets for real travel or immigration.' },
  { cat: 'Cancellations', q: 'Can I cancel a booking?', a: 'Open My Bookings and cancel a confirmed ticket. Status updates on this device. Fare rules (Flexi vs Saver) appear on the fare card.' },
  { cat: 'Visas', q: 'How long does a visa take?', a: 'Each Visa country card lists stay length and processing time before you apply. Use it as a planning guide, then confirm with official sources for live travel.' },
  { cat: 'Account', q: 'Do I need an account?', a: 'You can browse as a guest. Register to keep bookings under My Bookings and speed up traveller details at checkout.' },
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
        title="FAQs"
        lead="Straight answers about booking, payments, tickets and visas — written the way Travel adda actually works."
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
            <h3>Still need a hand?</h3>
            <p>Travel adda chat sits on every page — or write to a city desk.</p>
            <Link className="btn-primary" to="/contact">Branches / Contact</Link>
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
      ['Using Travel adda', `Browse, compare and check out as a guest or registered traveller on ${COMPANY.site}. By using the site you agree to book responsibly and keep account details private on shared devices.`],
      ['Your account', 'You are responsible for the email and password you create. Logout from shared devices. Clearing browser storage removes demo bookings on that device.'],
      ['Bookings', 'A confirmed PNR here is a simulated ticket for demonstration. It cannot be used at an airport, hotel counter or embassy.'],
      ['Offers & coupons', 'Promo codes reduce the demo fare summary only when valid. Offers can change without notice on this showcase site.'],
    ],
  },
  {
    id: 'privacy',
    label: 'Privacy',
    blocks: [
      ['What stays local', 'Name, email, phone, preferences and bookings are stored in your browser localStorage. This build does not send booking data to a live airline or hotel API.'],
      ['Payments', 'Card numbers, UPI IDs and CVVs are validated on-page only. They are not uploaded or emailed.'],
      ['Contact forms', 'Messages you submit on Branches / Contact are handled as a demo acknowledgement in the browser.'],
      ['Cookies', 'Only essential UI state (country, currency, session). No advertising pixels in this build.'],
    ],
  },
  {
    id: 'disclaimer',
    label: 'Disclaimer',
    blocks: [
      ['Brand', `${COMPANY.brand} is an independent travel booking experience. It is not affiliated with any airline, GDS, hotel chain or third-party OTA.`],
      ['Travel advice', 'Visa rules, baggage allowances and schedules on live carriers always prevail. Recheck official sources before you travel.'],
      ['Liability', 'Because no live ticket is issued on this demo, Travel adda is not liable for missed flights, visa refusal or real-world fare changes.'],
      ['Support', `For help with this website, call ${COMPANY.phone} or email ${COMPANY.email}.`],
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
        lead="Terms, privacy and disclaimers in plain language — no maze of fine print."
        crumbs={['Legal']}
      />
      <section className="section">
        <div className="container legal-layout">
          <aside className="legal-nav">
            {LEGAL.map((t) => (
              <button key={t.id} type="button" className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>{t.label}</button>
            ))}
            <Link to="/faq">Read FAQs</Link>
            <Link to="/about">About us</Link>
          </aside>
          <div className="legal-doc">
            <h2 style={{ textAlign: 'left' }}>{current.label}</h2>
            {current.blocks.map(([h, p]) => (
              <article key={h} className="legal-block">
                <h3>{h}</h3>
                <p>{p}</p>
              </article>
            ))}
            <p className="meta">
              Last updated {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
              {' · '}{COMPANY.brand}
              {' · '}{COMPANY.phone}
              {' · '}{COMPANY.email}
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
