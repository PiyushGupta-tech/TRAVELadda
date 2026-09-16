import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useApp } from '../store'
import { generateFlights, money, minutesToHm, airportByCode, prettyDate } from '../utils'
import { AIRLINES } from '../data'
import SearchPanel from '../SearchPanel'

export default function FlightResults() {
  const [params] = useSearchParams()
  const { search, setSearch, currency, startCheckout } = useApp()
  const nav = useNavigate()
  const from = params.get('from') || search.from
  const to = params.get('to') || search.to
  const depart = params.get('depart') || search.depart
  const trip = params.get('trip') || search.trip
  const ret = params.get('return') || search.returnDate
  const adults = Number(params.get('adults') || search.adults)
  const children = Number(params.get('children') || search.children)
  const infants = Number(params.get('infants') || search.infants)
  const cabin = params.get('cabin') || search.cabin
  const special = params.get('special') || search.special
  const nonstop = params.get('nonstop') === '1' || search.nonstop
  const pax = Math.max(1, adults + children)

  const [loading, setLoading] = useState(true)
  const [sort, setSort] = useState('price')
  const [stops, setStops] = useState(nonstop ? '0' : 'any')
  const [airlines, setAirlines] = useState([])
  const [outbound, setOutbound] = useState(null)

  useEffect(() => {
    setSearch({ from, to, depart, trip, returnDate: ret, adults, children, infants, cabin, special, product: 'flights', nonstop })
    setLoading(true)
    setOutbound(null)
    setStops(nonstop ? '0' : 'any')
    const t = setTimeout(() => setLoading(false), 700)
    return () => clearTimeout(t)
  }, [from, to, depart, trip, ret, adults, children, infants, cabin, special, nonstop])

  const list = useMemo(
    () => generateFlights({ from, to, date: depart, cabin, special }),
    [from, to, depart, cabin, special],
  )
  const returns = useMemo(
    () => (trip === 'round' ? generateFlights({ from: to, to: from, date: ret, cabin, special }) : []),
    [trip, from, to, ret, cabin, special],
  )

  const used = outbound ? returns : list
  const codes = [...new Set(used.map((f) => f.airline))]
  const shown = used
    .filter((f) => (stops === 'any' ? true : stops === '0' ? f.stops === 0 : f.stops >= 1))
    .filter((f) => (airlines.length ? airlines.includes(f.airline) : true))
    .sort((a, b) => (sort === 'price' ? a.price - b.price : sort === 'dur' ? a.duration - b.duration : a.depTime.localeCompare(b.depTime)))

  const pick = (f) => {
    if (trip === 'round' && !outbound) {
      setOutbound(f)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const flights = trip === 'round' ? [outbound, f] : [f]
    const base = flights.reduce((s, x) => s + x.price, 0) * pax
    startCheckout({
      type: 'flight',
      flights,
      pax: { adults, children, infants, cabin },
      special,
      base,
    })
    nav('/book/review')
  }

  const origin = airportByCode(outbound ? to : from)
  const dest = airportByCode(outbound ? from : to)

  return (
    <div style={{ background: '#f5f7fb', minHeight: '70vh' }}>
      <div className="page-head">
        <div className="container">
          <SearchPanel compact />
        </div>
      </div>
      <div className="container results-layout">
        <aside className="filters">
          <h3>Filters</h3>
          <h4>Stops</h4>
          <div className="filter-list">
            {[['any', 'Any'], ['0', 'Nonstop'], ['1', '1+ stops']].map(([id, l]) => (
              <label key={id}><input type="radio" name="st" checked={stops === id} onChange={() => setStops(id)} />{l}</label>
            ))}
          </div>
          <h4>Airlines</h4>
          <div className="filter-list">
            {codes.map((c) => (
              <label key={c}>
                <input
                  type="checkbox"
                  checked={airlines.includes(c)}
                  onChange={() => setAirlines((s) => (s.includes(c) ? s.filter((x) => x !== c) : [...s, c]))}
                />
                {AIRLINES[c]?.name || c}
              </label>
            ))}
          </div>
        </aside>
        <section>
          <h2 style={{ fontSize: 22, marginBottom: 8 }}>
            {outbound ? 'Select return' : 'Select flight'} · {origin?.city} → {dest?.city}
          </h2>
          <p className="lead" style={{ textAlign: 'left' }}>
            {prettyDate(outbound ? ret : depart)} · {pax} traveller{pax > 1 ? 's' : ''} · {cabin} {outbound ? `· outbound ${outbound.number} locked` : ''}
          </p>
          <div className="sortbar">
            {[['price', 'Cheapest'], ['time', 'Departure'], ['dur', 'Fastest']].map(([id, l]) => (
              <button key={id} type="button" className={sort === id ? 'on' : ''} onClick={() => setSort(id)}>{l}</button>
            ))}
            {outbound && <button type="button" className="btn-outline" onClick={() => setOutbound(null)}>Change outbound</button>}
          </div>
          {loading && [1, 2, 3, 4].map((i) => <div key={i} className="skeleton" />)}
          {!loading && shown.map((f) => (
            <article key={f.id} className="flight-card">
              <div>
                <div className="airline">
                  <span className="dot" style={{ background: f.color }} />
                  {f.airlineName} · {f.number}
                </div>
                <div className="times">
                  <div>
                    <div className="t">{f.depTime}</div>
                    <div className="meta">{f.from} · {f.fromCity}</div>
                  </div>
                  <div className="path">
                    {minutesToHm(f.duration)}
                    <i />
                    {f.stops === 0 ? 'Nonstop' : `${f.stops} stop${f.stops > 1 ? 's' : ''}${f.via?.length ? ` via ${[].concat(f.via).join(', ')}` : ''}`}
                  </div>
                  <div>
                    <div className="t">{f.arrTime}</div>
                    <div className="meta">{f.to} · {f.toCity}{f.arrDate !== f.date ? ' +1' : ''}</div>
                  </div>
                </div>
                <div className="meta">
                  <span className="pill">{f.fareType}</span>
                  <span>{f.aircraft}</span>
                  <span>{f.baggage} check-in</span>
                  <span>{f.refundable ? 'Refundable' : 'Non-refundable'}</span>
                  <span>{f.seats} seats left</span>
                </div>
              </div>
              <div className="fare">
                <div className="amt">{money(f.price, currency)}</div>
                <div className="meta">per adult</div>
                <button className="btn-primary" type="button" style={{ marginTop: 10, padding: '10px 16px', fontSize: 14 }} onClick={() => pick(f)}>
                  {trip === 'round' && !outbound ? 'Select' : 'Book'}
                </button>
              </div>
            </article>
          ))}
          {!loading && !shown.length && <div className="empty card">No flights match those filters. Relax stops or airlines.</div>}
        </section>
      </div>
    </div>
  )
}
