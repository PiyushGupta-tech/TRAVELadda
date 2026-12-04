import { useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../store'
import { money, minutesToHm, isEmail, isPhone, isUpi, cardOk, makePnr, prettyDate } from '../utils'
import { COMPANY } from '../data'

const STEPS = ['Review', 'Travellers', 'Seats', 'Pay', 'Ticket']

function FareBox({ checkout, extras, coupon, currency }) {
  const pax = (checkout.pax.adults || 1) + (checkout.pax.children || 0)
  const disc = coupon ? coupon.save : 0
  const total = Math.max(499, checkout.base + extras - disc)
  return (
    <aside className="card summary">
      <h3>Fare summary</h3>
      <div className="row"><span>Base fare × {pax}</span><b>{money(checkout.base, currency)}</b></div>
      <div className="row"><span>Add-ons</span><b>{money(extras, currency)}</b></div>
      <div className="row"><span>Coupon</span><b>- {money(disc, currency)}</b></div>
      <div className="row total"><span>You pay</span><b>{money(total, currency)}</b></div>
      {coupon && <p className="meta">Code {coupon.code} applied</p>}
    </aside>
  )
}

function FlightBits({ flights }) {
  return flights.map((f) => (
    <div key={f.id} className="card">
      <h3>{f.fromCity} → {f.toCity}</h3>
      <p>{f.airlineName} {f.number} · {prettyDate(f.date)} · {f.depTime} – {f.arrTime} · {minutesToHm(f.duration)}</p>
      <p className="meta">{f.cabin} · {f.fareType} · {f.baggage} check-in · {f.cabinBag} cabin</p>
    </div>
  ))
}

export default function Checkout() {
  const { step } = useParams()
  const allowed = ['review', 'travellers', 'seats', 'pay']
  const { checkout, coupon, applyCoupon, clearCoupon, currency, user, saveBooking, notify } = useApp()
  const nav = useNavigate()
  const [code, setCode] = useState(coupon?.code || '')
  const [insurance, setInsurance] = useState(false)
  const [meals, setMeals] = useState(false)
  const paxCount = checkout ? (checkout.pax.adults || 1) + (checkout.pax.children || 0) + (checkout.pax.infants || 0) : 1
  const [people, setPeople] = useState(() =>
    Array.from({ length: paxCount }, (_, i) => ({
      title: 'Mr',
      first: i === 0 && user ? user.name.split(' ')[0] : '',
      last: i === 0 && user ? user.name.split(' ').slice(1).join(' ') : '',
      dob: '',
      gender: 'male',
    })),
  )
  const [contact, setContact] = useState({ email: user?.email || '', phone: user?.phone || '' })
  const [seats, setSeats] = useState([])
  const [pay, setPay] = useState('upi')
  const [upi, setUpi] = useState('')
  const [card, setCard] = useState({ number: '', name: '', exp: '', cvv: '' })
  const [errors, setErrors] = useState({})

  const extras = (insurance ? 349 * Math.max(1, checkout?.pax.adults || 1) : 0) + (meals ? 450 * Math.max(1, checkout?.pax.adults || 1) : 0) + seats.length * 250
  const total = checkout ? Math.max(499, checkout.base + extras - (coupon?.save || 0)) : 0

  const occupied = useMemo(() => new Set(['1A', '2C', '5D', '8F', '12B', '15E']), [])

  if (!allowed.includes(step)) return <Navigate to="/" replace />
  if (!checkout) return <Navigate to="/" replace />

  const nextPeople = () => {
    const e = {}
    people.forEach((p, i) => {
      if (!p.first.trim() || !p.last.trim()) e[`p${i}`] = 'Enter first and last name'
    })
    if (!isEmail(contact.email)) e.email = 'Valid email required'
    if (!isPhone(contact.phone)) e.phone = 'Enter a 10-digit Indian mobile'
    setErrors(e)
    if (Object.keys(e).length) return
    nav(checkout.type === 'flight' ? '/book/seats' : '/book/pay')
  }

  const payNow = () => {
    const e = {}
    if (pay === 'upi' && !isUpi(upi)) e.pay = 'Enter a valid UPI ID (name@bank)'
    if (pay === 'card') {
      if (!cardOk(card.number)) e.pay = 'Enter a 16-digit card number'
      else if (!/^\d{2}\/\d{2}$/.test(card.exp)) e.pay = 'Expiry must be MM/YY'
      else if (!/^\d{3}$/.test(card.cvv)) e.pay = 'CVV must be 3 digits'
      else if (!card.name.trim()) e.pay = 'Name on card is required'
    }
    setErrors(e)
    if (Object.keys(e).length) return
    const booking = saveBooking({
      id: makePnr(),
      createdAt: new Date().toISOString(),
      status: 'confirmed',
      type: checkout.type,
      checkout,
      people,
      contact,
      seats,
      insurance,
      meals,
      total,
      coupon: coupon?.code || null,
      payment: pay,
    })
    notify('Payment successful. Ticket issued.')
    nav(`/book/confirmation/${booking.id}`)
  }

  if (step === 'review') {
    return (
      <div className="container" style={{ paddingTop: 24 }}>
        <div className="steps">{STEPS.map((s, i) => <span key={s} className={i === 0 ? 'on' : ''}>{s}</span>)}</div>
        <div className="checkout">
          <div>
            {checkout.type === 'flight' && <FlightBits flights={checkout.flights} />}
            {checkout.type !== 'flight' && (
              <div className="card">
                <h3>{checkout.title}</h3>
                <p>{checkout.subtitle}</p>
              </div>
            )}
            <div className="card">
              <label className="radio"><input type="checkbox" checked={insurance} onChange={(e) => setInsurance(e.target.checked)} /> Travel insurance @ ₹349 / adult</label>
              <label className="radio"><input type="checkbox" checked={meals} onChange={(e) => setMeals(e.target.checked)} /> Add meal + beverage @ ₹450 / adult</label>
              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <input className="search-box" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Coupon code" />
                <button type="button" className="btn-outline" onClick={() => applyCoupon(code)}>Apply</button>
                {coupon && <button type="button" className="btn-outline" onClick={clearCoupon}>Remove</button>}
              </div>
            </div>
            <button className="btn-primary" type="button" onClick={() => nav('/book/travellers')}>Continue to travellers</button>
          </div>
          <FareBox checkout={checkout} extras={extras} coupon={coupon} currency={currency} />
        </div>
      </div>
    )
  }

  if (step === 'travellers') {
    return (
      <div className="container" style={{ paddingTop: 24 }}>
        <div className="steps">{STEPS.map((s, i) => <span key={s} className={i <= 1 ? 'on' : ''}>{s}</span>)}</div>
        <div className="checkout">
          <div>
            {people.map((p, i) => (
              <div className="card" key={i}>
                <h3>Traveller {i + 1} {i < checkout.pax.adults ? '(Adult)' : i < checkout.pax.adults + checkout.pax.children ? '(Child)' : '(Infant)'}</h3>
                <div className="form-grid">
                  <label>Title
                    <select value={p.title} onChange={(e) => setPeople((arr) => arr.map((x, idx) => (idx === i ? { ...x, title: e.target.value } : x)))}>
                      <option>Mr</option><option>Ms</option><option>Mrs</option><option>Mstr</option>
                    </select>
                  </label>
                  <label>Gender
                    <select value={p.gender} onChange={(e) => setPeople((arr) => arr.map((x, idx) => (idx === i ? { ...x, gender: e.target.value } : x)))}>
                      <option value="male">Male</option><option value="female">Female</option><option value="other">Other</option>
                    </select>
                  </label>
                  <label>First name
                    <input className={errors[`p${i}`] ? 'error' : ''} value={p.first} onChange={(e) => setPeople((arr) => arr.map((x, idx) => (idx === i ? { ...x, first: e.target.value } : x)))} />
                  </label>
                  <label>Last name
                    <input className={errors[`p${i}`] ? 'error' : ''} value={p.last} onChange={(e) => setPeople((arr) => arr.map((x, idx) => (idx === i ? { ...x, last: e.target.value } : x)))} />
                  </label>
                </div>
                {errors[`p${i}`] && <p className="err">{errors[`p${i}`]}</p>}
              </div>
            ))}
            <div className="card">
              <h3>Contact details</h3>
              <div className="form-grid">
                <label>Email
                  <input className={errors.email ? 'error' : ''} value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} />
                </label>
                <label>Mobile
                  <input className={errors.phone ? 'error' : ''} value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} />
                </label>
              </div>
              {(errors.email || errors.phone) && <p className="err">{errors.email || errors.phone}</p>}
            </div>
            <button className="btn-primary" type="button" onClick={nextPeople}>{checkout.type === 'flight' ? 'Continue to seats' : 'Continue to payment'}</button>
          </div>
          <FareBox checkout={checkout} extras={extras} coupon={coupon} currency={currency} />
        </div>
      </div>
    )
  }

  if (step === 'seats') {
    const rows = Array.from({ length: 18 }, (_, i) => i + 1)
    const cols = ['A', 'B', 'C', 'D', 'E', 'F']
    const toggle = (id) => {
      setSeats((s) => {
        if (s.includes(id)) return s.filter((x) => x !== id)
        if (s.length >= Math.max(1, checkout.pax.adults + checkout.pax.children)) return s
        return [...s, id]
      })
    }
    return (
      <div className="container" style={{ paddingTop: 24 }}>
        <div className="steps">{STEPS.map((s, i) => <span key={s} className={i <= 2 ? 'on' : ''}>{s}</span>)}</div>
        <div className="checkout">
          <div className="card">
            <h3>Pick seats (optional)</h3>
            <p className="meta">₹250 per seat. Skip if you prefer free assigned seating.</p>
            <div className="seat-map" style={{ marginTop: 16 }}>
              {rows.map((r) => (
                <div className="seat-row" key={r}>
                  <span>{r}</span>
                  {cols.slice(0, 3).map((c) => {
                    const id = `${r}${c}`
                    const taken = occupied.has(id)
                    return <button key={id} type="button" disabled={taken} className={`seat ${taken ? 'taken' : ''} ${seats.includes(id) ? 'sel' : ''}`} onClick={() => toggle(id)}>{c}</button>
                  })}
                  <span />
                  {cols.slice(3).map((c) => {
                    const id = `${r}${c}`
                    const taken = occupied.has(id)
                    return <button key={id} type="button" disabled={taken} className={`seat ${taken ? 'taken' : ''} ${seats.includes(id) ? 'sel' : ''}`} onClick={() => toggle(id)}>{c}</button>
                  })}
                </div>
              ))}
            </div>
            <p className="meta" style={{ marginTop: 10 }}>Selected: {seats.join(', ') || 'None'}</p>
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <button className="btn-outline" type="button" onClick={() => nav('/book/pay')}>Skip</button>
              <button className="btn-primary" type="button" onClick={() => nav('/book/pay')}>Continue</button>
            </div>
          </div>
          <FareBox checkout={checkout} extras={extras} coupon={coupon} currency={currency} />
        </div>
      </div>
    )
  }

  if (step === 'pay') {
    return (
      <div className="container" style={{ paddingTop: 24 }}>
        <div className="steps">{STEPS.map((s, i) => <span key={s} className={i <= 3 ? 'on' : ''}>{s}</span>)}</div>
        <div className="checkout">
          <div className="card">
            <h3>Payment</h3>
            <p className="meta">Charged by {COMPANY.brand}. Simulated checkout — no real money is collected.</p>
            <div className="pay-methods">
              {[['upi', 'UPI'], ['card', 'Credit / Debit'], ['net', 'Net banking'], ['wallet', 'Wallet']].map(([id, l]) => (
                <button key={id} type="button" className={pay === id ? 'on' : ''} onClick={() => setPay(id)}>{l}</button>
              ))}
            </div>
            {pay === 'upi' && (
              <div className="form-grid one">
                <label>UPI ID<input value={upi} onChange={(e) => setUpi(e.target.value)} placeholder="name@oksbi" /></label>
              </div>
            )}
            {pay === 'card' && (
              <div className="form-grid">
                <label>Card number<input value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value.replace(/\D/g, '').slice(0, 16) })} /></label>
                <label>Name on card<input value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} /></label>
                <label>Expiry MM/YY<input value={card.exp} onChange={(e) => setCard({ ...card, exp: e.target.value })} /></label>
                <label>CVV<input value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, '').slice(0, 3) })} /></label>
              </div>
            )}
            {pay === 'net' && (
              <label>Bank
                <select><option>HDFC Bank</option><option>ICICI Bank</option><option>SBI</option><option>Axis Bank</option></select>
              </label>
            )}
            {pay === 'wallet' && <p>Pay with Travel adda Wallet balance (demo credit auto-applied).</p>}
            {errors.pay && <p className="err">{errors.pay}</p>}
            <button className="btn-primary" type="button" style={{ marginTop: 16 }} onClick={payNow}>Pay {money(total, currency)}</button>
          </div>
          <FareBox checkout={checkout} extras={extras} coupon={coupon} currency={currency} />
        </div>
      </div>
    )
  }

  return null
}

export function Confirmation() {
  const { id } = useParams()
  const { bookings, currency } = useApp()
  const booking = bookings.find((b) => b.id === id)
  if (!booking) return <div className="container empty">Ticket not found. <Link to="/bookings">My bookings</Link></div>
  const f = booking.checkout.flights?.[0]
  return (
    <div className="container" style={{ padding: '24px 0 48px' }}>
      <div className="ticket">
        <div className="ticket-top">
          <div>
            <div className="meta">E-TICKET · CONFIRMED</div>
            <h2 style={{ color: '#fff', textAlign: 'left' }}>PNR {booking.id}</h2>
          </div>
          <div>{money(booking.total, currency)}</div>
        </div>
        <div style={{ padding: 18 }}>
          {booking.checkout.type === 'flight' && booking.checkout.flights.map((fl) => (
            <div key={fl.id} style={{ marginBottom: 16 }}>
              <h3>{fl.fromCity} ({fl.from}) → {fl.toCity} ({fl.to})</h3>
              <p>{fl.airlineName} {fl.number} · {prettyDate(fl.date)} · {fl.depTime}–{fl.arrTime}</p>
            </div>
          ))}
          {booking.checkout.type !== 'flight' && (
            <div>
              <h3>{booking.checkout.title}</h3>
              <p>{booking.checkout.subtitle}</p>
            </div>
          )}
          <h4>Passengers</h4>
          <ul>
            {booking.people.map((p, i) => (
              <li key={i}>{p.title} {p.first} {p.last} {booking.seats[i] ? `· Seat ${booking.seats[i]}` : ''}</li>
            ))}
          </ul>
          <p className="meta">Ticket sent to {booking.contact.email} · {booking.contact.phone}</p>
          <div className="barcode" />
          <p className="meta">Issued by {COMPANY.brand}, {COMPANY.address}. Helpline {COMPANY.phone}. {f ? `Cabin bag ${f.cabinBag}, check-in ${f.baggage}.` : ''}</p>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button className="btn-primary" type="button" onClick={() => window.print()}>Print / Save PDF</button>
            <Link className="btn-outline" to="/bookings" style={{ display: 'inline-flex', alignItems: 'center' }}>My bookings</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
