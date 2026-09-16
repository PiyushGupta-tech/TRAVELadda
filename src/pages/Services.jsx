import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import SearchPanel from '../SearchPanel'
import TravelSky from '../TravelSky'
import { HOLIDAYS, VISAS, CRUISES, FOREX, OFFERS, CAB_TYPES } from '../data'
import { EXTRA_DESKS } from '../ExtraBar'
import { useApp } from '../store'
import { generateBuses, money, minutesToHm, prettyDate } from '../utils'

export function VisaPage() {
  const { setSearch, startCheckout, currency } = useApp()
  const nav = useNavigate()
  const [params] = useSearchParams()
  const selected = params.get('country')
  useEffect(() => setSearch({ product: 'visa' }), [])
  return (
    <>
      <section className="hero"><div className="container-wide"><SearchPanel /></div></section>
      <section className="section">
        <div className="container grid-3">
          {VISAS.map((v) => (
            <article key={v.id} className={`visa-card ${selected === v.id ? 'card' : ''}`} style={{ outline: selected === v.id ? '2px solid #034e8d' : undefined }}>
              <h3>{v.country}</h3>
              <p>Stay {v.days}</p>
              <p className="meta">Processing {v.time}</p>
              <p>Documents: {v.docs.join(', ')}</p>
              <div className="amt" style={{ fontSize: 22, fontWeight: 800, margin: '8px 0' }}>{money(v.price, currency)}</div>
              <button className="btn-primary" type="button" style={{ padding: '10px 14px', fontSize: 14 }} onClick={() => {
                startCheckout({ type: 'visa', title: `${v.country} visa`, subtitle: v.days, base: v.price, pax: { adults: 1, children: 0, infants: 0 } })
                nav('/book/review')
              }}>Apply</button>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

export function HolidaysPage() {
  const { currency, setSearch } = useApp()
  useEffect(() => setSearch({ product: 'holidays' }), [])
  return (
    <section className="section">
      <div className="container">
        <h2>Holiday <b>packages</b></h2>
        <div className="pack-row">
          {HOLIDAYS.map((h) => (
            <Link key={h.id} to={`/holidays/${h.id}`} className="pack">
              <img src={h.img} alt={h.title} />
              <div className="body">
                <span className="tag">{h.tag}</span>
                <h3>{h.title}</h3>
                <p>{h.place} · {h.nights}N/{h.days}D</p>
                <div className="price">{money(h.price, currency)}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HolidayDetails() {
  const { id } = useParams()
  const { currency, startCheckout } = useApp()
  const nav = useNavigate()
  const h = HOLIDAYS.find((x) => x.id === id)
  if (!h) return <div className="empty">Package not found</div>
  return (
    <div className="container" style={{ padding: '24px 0' }}>
      <img src={h.img} alt="" style={{ width: '100%', height: 340, objectFit: 'cover', borderRadius: 16 }} />
      <h2 style={{ textAlign: 'left', marginTop: 16 }}>{h.title}</h2>
      <p>{h.place} · {h.nights} nights · {h.rating}★</p>
      <div className="grid-2" style={{ marginTop: 16 }}>
        <div className="card">
          <h3>Inclusions</h3>
          <ul>{h.includes.map((i) => <li key={i}>✓ {i}</li>)}</ul>
        </div>
        <div className="card">
          <h3>Itinerary</h3>
          <ol>{h.itinerary.map((i, n) => <li key={n}>Day {n + 1}: {i}</li>)}</ol>
        </div>
      </div>
      <div className="card">
        <div className="amt">{money(h.price, currency)} <small>/ person</small></div>
        <button className="btn-primary" type="button" style={{ marginTop: 12 }} onClick={() => {
          startCheckout({ type: 'holiday', title: h.title, subtitle: `${h.place} · ${h.nights}N`, base: h.price, pax: { adults: 2, children: 0, infants: 0 } })
          nav('/book/review')
        }}>Book package</button>
      </div>
    </div>
  )
}

export function BusPage() {
  const { setSearch } = useApp()
  useEffect(() => setSearch({ product: 'bus' }), [])
  return (
    <section className="hero"><div className="container-wide"><SearchPanel /></div></section>
  )
}

export function BusResults() {
  const [params] = useSearchParams()
  const { currency, startCheckout } = useApp()
  const nav = useNavigate()
  const from = params.get('from') || 'Mumbai'
  const to = params.get('to') || 'Goa'
  const date = params.get('date')
  const buses = useMemo(() => generateBuses({ from, to, date }), [from, to, date])
  return (
    <div className="container" style={{ padding: '24px 0' }}>
      <h2 style={{ textAlign: 'left' }}>{from} → {to} · {prettyDate(date)}</h2>
      {buses.map((b) => (
        <article key={b.id} className="bus-card">
          <div>
            <h3>{b.operator}</h3>
            <p className="meta">{b.type} · {b.rating}★ · {b.seats} seats</p>
            <div className="times">
              <div className="t">{b.depTime}</div>
              <div className="path">{minutesToHm(b.duration)}<i /></div>
              <div className="t">{b.arrTime}</div>
            </div>
          </div>
          <div className="fare">
            <div className="amt">{money(b.price, currency)}</div>
            <button className="btn-primary" type="button" style={{ marginTop: 8, padding: '10px 14px', fontSize: 14 }} onClick={() => {
              startCheckout({ type: 'bus', title: `${b.operator} ${from}–${to}`, subtitle: `${prettyDate(date)} · ${b.depTime}`, base: b.price, pax: { adults: 1, children: 0, infants: 0 } })
              nav('/book/review')
            }}>Book seat</button>
          </div>
        </article>
      ))}
    </div>
  )
}

export function CruisePage() {
  const { currency, startCheckout, setSearch } = useApp()
  const nav = useNavigate()
  useEffect(() => setSearch({ product: 'cruise' }), [])
  return (
    <section className="section">
      <div className="container grid-2">
        {CRUISES.map((c) => (
          <article key={c.id} className="cruise-card">
            <img src={c.img} alt="" style={{ height: 180, width: '100%', objectFit: 'cover', borderRadius: 10 }} />
            <h3 style={{ marginTop: 10 }}>{c.title}</h3>
            <p>{c.line} · {c.nights} nights</p>
            <div className="amt">{money(c.price, currency)}</div>
            <button className="btn-primary" type="button" style={{ marginTop: 10, padding: '10px 14px', fontSize: 14 }} onClick={() => {
              startCheckout({ type: 'cruise', title: c.title, subtitle: `${c.line} · ${c.nights}N`, base: c.price, pax: { adults: 2, children: 0, infants: 0 } })
              nav('/book/review')
            }}>Hold cabin</button>
          </article>
        ))}
      </div>
    </section>
  )
}

export function CabsPage() {
  const { currency, startCheckout, search, setSearch } = useApp()
  const nav = useNavigate()
  useEffect(() => setSearch({ product: 'cabs' }), [])
  return (
    <>
      <section className="hero"><div className="container-wide"><SearchPanel /></div></section>
      <section className="section">
        <div className="container grid-3">
          {CAB_TYPES.map((c) => (
            <article key={c.id} className="card">
              <h3>{c.name}</h3>
              <p>Up to {c.seats} seats · ₹{c.fare}/km demo rate</p>
              <p className="meta">{search.cabPickup} → {search.cabDrop}</p>
              <div className="amt">{money(c.fare * 18 * 12, currency)}</div>
              <button className="btn-primary" type="button" style={{ marginTop: 10, padding: '10px 14px', fontSize: 14 }} onClick={() => {
                startCheckout({ type: 'cab', title: `${c.name} airport transfer`, subtitle: `${search.cabPickup} → ${search.cabDrop} · ${search.cabDate}`, base: c.fare * 18 * 12, pax: { adults: 1, children: 0, infants: 0 } })
                nav('/book/review')
              }}>Book cab</button>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

export function ForexPage() {
  const { setSearch } = useApp()
  useEffect(() => setSearch({ product: 'forex' }), [])
  const [amt, setAmt] = useState(100)
  const [code, setCode] = useState('USD')
  const row = FOREX.find((r) => r.code === code)
  return (
    <section className="section">
      <div className="container">
        <h2>Prepaid <b>forex</b> card & notes</h2>
        <div className="grid-2">
          <div className="card">
            <div className="form-grid">
              <label>Currency
                <select value={code} onChange={(e) => setCode(e.target.value)}>
                  {FOREX.map((r) => <option key={r.code}>{r.code}</option>)}
                </select>
              </label>
              <label>Amount
                <input type="number" min="1" value={amt} onChange={(e) => setAmt(Number(e.target.value) || 0)} />
              </label>
            </div>
            <p style={{ marginTop: 12 }}>You pay approximately <b>₹{Math.round(amt * (row?.sell || 0)).toLocaleString('en-IN')}</b> inclusive of demo service charge.</p>
          </div>
          <table className="table card">
            <thead><tr><th>Currency</th><th>We buy</th><th>We sell</th></tr></thead>
            <tbody>
              {FOREX.map((r) => (
                <tr key={r.code}><td>{r.code} · {r.name}</td><td>{r.buy}</td><td>{r.sell}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export function OffersPage() {
  const { applyCoupon } = useApp()
  return (
    <section className="section offers-stage offers-stage--page">
      <TravelSky />
      <div className="container offers-stage__content">
        <h2>Handpicked <b>offers</b></h2>
        <p className="lead">Tap a code to apply it at checkout.</p>
        <div className="offer-row">
          {OFFERS.map((o) => (
            <article key={o.id} className="offer-card" style={{ background: o.color }}>
              <div>
                <h3>{o.title}</h3>
                <p>{o.subtitle}</p>
              </div>
              <button type="button" className="code-chip" onClick={() => applyCoupon(o.code)}>{o.code}</button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ExtraDeskPage() {
  const { slug } = useParams()
  const desk = EXTRA_DESKS[slug]
  if (!desk) return <Navigate to="/" replace />
  return (
    <div className="info-page">
      <header className="info-hero">
        <TravelSky />
        <div className="container info-hero__inner">
          <nav className="info-crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span><i>/</i> {desk.title}</span>
          </nav>
          <p className="info-kicker">{desk.kicker}</p>
          <h1>{desk.title}</h1>
          <p className="lead">{desk.lead}</p>
        </div>
      </header>
      <section className="section">
        <div className="container" style={{ maxWidth: 760 }}>
          <ul className="desk-points">
            {desk.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <p style={{ marginTop: 22 }}>
            <Link className="btn-primary" to="/contact">Talk to this desk</Link>
          </p>
        </div>
      </section>
    </div>
  )
}
