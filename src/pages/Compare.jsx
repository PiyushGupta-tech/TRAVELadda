import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { BUDGET_PRESETS, HOLIDAYS } from '../data'
import { useApp } from '../store'
import { addDays, generateHotels, money, todayISO } from '../utils'

const HOTEL_CITIES = ['Dubai', 'Goa', 'Jaipur', 'Mumbai', 'Singapore', 'Kochi', 'Paris', 'London']

const STYLES = [
  { id: 'backpacker', label: 'Backpacker', mult: 0.72, desc: 'Hostels, street food & smart transit' },
  { id: 'smart', label: 'Smart Value', mult: 1.0, desc: '3★–4★ stays, balanced dining & tours' },
  { id: 'comfort', label: 'Comfort', mult: 1.45, desc: '4★ resorts, curated tours & cabs' },
  { id: 'luxury', label: 'Luxury', mult: 2.25, desc: '5★ suites, fine dining & private transfers' },
]

export default function ComparePage() {
  const [params, setParams] = useSearchParams()
  const { currency, startCheckout, notify, search } = useApp()
  const nav = useNavigate()

  const initialTab = params.get('tab') === 'budget' ? 'budget' : 'compare'
  const initialMode = params.get('mode') === 'hotels' ? 'hotels' : 'holidays'
  const initialCity = params.get('city') || 'Dubai'
  const initialDest = params.get('dest') || 'dubai'

  const [tab, setTab] = useState(initialTab)
  const [mode, setMode] = useState(initialMode)

  useEffect(() => {
    const t = params.get('tab')
    if (t === 'budget' || t === 'compare') setTab(t)
    const m = params.get('mode')
    if (m === 'hotels' || m === 'holidays') setMode(m)
    const c = params.get('city')
    if (c && HOTEL_CITIES.includes(c)) setHotelCity(c)
    const d = params.get('dest')
    if (d && BUDGET_PRESETS.some((b) => b.id === d)) setDestId(d)
  }, [params])

  // Holiday comparison selection (up to 3)
  const [selectedHolidayIds, setSelectedHolidayIds] = useState(['dubai-5n', 'bali-6n', 'singapore-4n'])

  // Hotel comparison state
  const [hotelCity, setHotelCity] = useState(HOTEL_CITIES.includes(initialCity) ? initialCity : 'Dubai')
  const [hotelNights, setHotelNights] = useState(3)
  const checkIn = search.checkIn || addDays(todayISO(), 10)
  const checkOut = addDays(checkIn, hotelNights)

  const cityHotels = useMemo(
    () => generateHotels({ city: hotelCity, checkIn, nights: hotelNights }),
    [hotelCity, checkIn, hotelNights],
  )
  const [selectedHotelIdx, setSelectedHotelIdx] = useState([0, 2, 4])

  // Budget calculator state
  const [destId, setDestId] = useState(
    BUDGET_PRESETS.some((b) => b.id === initialDest) ? initialDest : 'dubai',
  )
  const [travellers, setTravellers] = useState(2)
  const [nights, setNights] = useState(5)
  const [styleId, setStyleId] = useState('smart')
  const [includeFlights, setIncludeFlights] = useState(true)
  const [includeHotel, setIncludeHotel] = useState(true)
  const [includeFood, setIncludeFood] = useState(true)
  const [includeActivities, setIncludeActivities] = useState(true)
  const [includeVisa, setIncludeVisa] = useState(true)

  const switchTab = (next) => {
    setTab(next)
    setParams((prev) => {
      const copy = new URLSearchParams(prev)
      copy.set('tab', next)
      return copy
    })
  }

  const toggleHoliday = (id) => {
    setSelectedHolidayIds((list) => {
      if (list.includes(id)) {
        if (list.length <= 2) {
          notify('Keep at least 2 packages to compare')
          return list
        }
        return list.filter((x) => x !== id)
      }
      if (list.length >= 3) {
        notify('You can compare up to 3 packages at once')
        return [...list.slice(1), id]
      }
      return [...list, id]
    })
  }

  const toggleHotel = (idx) => {
    setSelectedHotelIdx((list) => {
      if (list.includes(idx)) {
        if (list.length <= 2) {
          notify('Keep at least 2 hotels to compare')
          return list
        }
        return list.filter((x) => x !== idx)
      }
      if (list.length >= 3) {
        notify('You can compare up to 3 hotels at once')
        return [...list.slice(1), idx]
      }
      return [...list, idx]
    })
  }

  const comparedHolidays = selectedHolidayIds
    .map((id) => HOLIDAYS.find((h) => h.id === id))
    .filter(Boolean)

  const comparedHotels = selectedHotelIdx
    .map((idx) => cityHotels[idx])
    .filter(Boolean)

  // Compute smart winner badges
  const holidayStats = useMemo(() => {
    if (!comparedHolidays.length) return {}
    const bestValue = [...comparedHolidays].sort((a, b) => a.price / a.nights - b.price / b.nights)[0]?.id
    const topRated = [...comparedHolidays].sort((a, b) => b.rating - a.rating)[0]?.id
    const mostPacked = [...comparedHolidays].sort((a, b) => b.includes.length - a.includes.length)[0]?.id
    return { bestValue, topRated, mostPacked }
  }, [comparedHolidays])

  const hotelStats = useMemo(() => {
    if (!comparedHotels.length) return {}
    const bestValue = [...comparedHotels].sort((a, b) => a.price - b.price)[0]?.id
    const topRated = [...comparedHotels].sort((a, b) => b.rating - a.rating)[0]?.id
    const mostAmenities = [...comparedHotels].sort((a, b) => b.amenities.length - a.amenities.length)[0]?.id
    return { bestValue, topRated, mostAmenities }
  }, [comparedHotels])

  const allHotelAmenities = useMemo(() => {
    const set = new Set()
    comparedHotels.forEach((h) => h.amenities.forEach((a) => set.add(a)))
    return [...set]
  }, [comparedHotels])

  // Budget calculation
  const preset = BUDGET_PRESETS.find((b) => b.id === destId) || BUDGET_PRESETS[0]
  const style = STYLES.find((s) => s.id === styleId) || STYLES[1]

  const budget = useMemo(() => {
    const rooms = Math.ceil(travellers / 2)
    const flightsCost = includeFlights ? Math.round(preset.flight * travellers * (style.id === 'luxury' ? 1.55 : style.id === 'comfort' ? 1.15 : 1)) : 0
    const stayCost = includeHotel ? Math.round(preset.hotelNight * nights * rooms * style.mult) : 0
    const foodCost = includeFood ? Math.round(preset.foodDay * (nights + 1) * travellers * style.mult) : 0
    const actCost = includeActivities ? Math.round(preset.activityDay * nights * travellers * style.mult) : 0
    const visaLocalCost = includeVisa
      ? Math.round((preset.visa * travellers) + (preset.localDay * (nights + 1) * rooms * Math.min(1.5, style.mult)))
      : 0

    const total = flightsCost + stayCost + foodCost + actCost + visaLocalCost
    const perPerson = Math.round(total / Math.max(1, travellers))
    const perDay = Math.round(total / Math.max(1, nights))

    const segments = [
      { key: 'flights', label: 'Flights', value: flightsCost, color: '#034e8d' },
      { key: 'stay', label: 'Hotels & Stay', value: stayCost, color: '#30aae6' },
      { key: 'food', label: 'Food & Dining', value: foodCost, color: '#f59e0b' },
      { key: 'activities', label: 'Sightseeing', value: actCost, color: '#10b981' },
      { key: 'extras', label: 'Visa & Transfers', value: visaLocalCost, color: '#fa3a3a' },
    ].filter((s) => s.value > 0)

    return { total, perPerson, perDay, rooms, segments }
  }, [preset, style, travellers, nights, includeFlights, includeHotel, includeFood, includeActivities, includeVisa])

  const matchingPackages = useMemo(() => {
    const sorted = [...HOLIDAYS].sort((a, b) => {
      const aMatch = a.id === preset.holidayId ? -1 : 0
      const bMatch = b.id === preset.holidayId ? -1 : 0
      if (aMatch !== bMatch) return aMatch - bMatch
      return Math.abs(a.price - budget.perPerson) - Math.abs(b.price - budget.perPerson)
    })
    return sorted.slice(0, 3)
  }, [preset.holidayId, budget.perPerson])

  const bookHoliday = (h) => {
    startCheckout({
      type: 'holiday',
      title: h.title,
      subtitle: `${h.place} · ${h.nights}N/${h.days}D`,
      base: h.price * 2,
      pax: { adults: 2, children: 0, infants: 0 },
    })
    nav('/book/review')
  }

  const bookHotel = (h) => {
    startCheckout({
      type: 'hotel',
      title: h.name,
      subtitle: `${hotelCity} · ${checkIn} → ${checkOut}`,
      base: h.price,
      hotel: h,
      pax: { adults: 2, children: 0, infants: 0 },
    })
    nav('/book/review')
  }

  return (
    <div className="tool-page">
      <section className="tool-hero">
        <div className="container">
          <span className="tool-hero__eyebrow">Travel adda Smart Planner</span>
          <h1>Compare stays &amp; calculate your <b>trip budget</b></h1>
          <p>
            Put 2–3 hotels or holiday packages side-by-side to spot the best value, or dial in your real trip cost in seconds.
          </p>
          <div className="tool-switch" role="tablist" aria-label="Planner mode">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'compare'}
              className={tab === 'compare' ? 'on' : ''}
              onClick={() => switchTab('compare')}
            >
              ⚖️ Side-by-Side Compare
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'budget'}
              className={tab === 'budget' ? 'on' : ''}
              onClick={() => switchTab('budget')}
            >
              🧮 Travel Budget Calculator
            </button>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 30 }}>
        <div className="container">
          {tab === 'compare' ? (
            <>
              <div className="compare-toolbar">
                <div className="seg-pills">
                  <button
                    type="button"
                    className={mode === 'holidays' ? 'on' : ''}
                    onClick={() => setMode('holidays')}
                  >
                    🏝️ Holiday Packages ({selectedHolidayIds.length}/3)
                  </button>
                  <button
                    type="button"
                    className={mode === 'hotels' ? 'on' : ''}
                    onClick={() => setMode('hotels')}
                  >
                    🏨 Hotels ({selectedHotelIdx.length}/3)
                  </button>
                </div>

                {mode === 'hotels' && (
                  <div className="compare-city-pick">
                    <label>
                      <span>City</span>
                      <select
                        value={hotelCity}
                        onChange={(e) => {
                          setHotelCity(e.target.value)
                          setSelectedHotelIdx([0, 2, 4])
                        }}
                      >
                        {HOTEL_CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </label>
                    <label>
                      <span>Nights</span>
                      <select value={hotelNights} onChange={(e) => setHotelNights(Number(e.target.value))}>
                        {[2, 3, 4, 5, 7].map((n) => <option key={n} value={n}>{n} nights</option>)}
                      </select>
                    </label>
                  </div>
                )}
              </div>

              {/* Picker strip */}
              <div className="picker-strip">
                <p className="picker-strip__label">
                  Pick 2 or 3 {mode === 'holidays' ? 'holiday packages' : `${hotelCity} hotels`} to compare:
                </p>
                <div className="picker-chips">
                  {mode === 'holidays'
                    ? HOLIDAYS.map((h) => {
                        const on = selectedHolidayIds.includes(h.id)
                        return (
                          <button
                            key={h.id}
                            type="button"
                            className={`picker-chip ${on ? 'on' : ''}`}
                            onClick={() => toggleHoliday(h.id)}
                          >
                            <span>{on ? '✓' : '+'}</span> {h.title}
                            <small>{money(h.price, currency)}</small>
                          </button>
                        )
                      })
                    : cityHotels.slice(0, 8).map((h, idx) => {
                        const on = selectedHotelIdx.includes(idx)
                        return (
                          <button
                            key={h.id}
                            type="button"
                            className={`picker-chip ${on ? 'on' : ''}`}
                            onClick={() => toggleHotel(idx)}
                          >
                            <span>{on ? '✓' : '+'}</span> {h.name}
                            <small>{money(h.price, currency)}</small>
                          </button>
                        )
                      })}
                </div>
              </div>

              {/* Side-by-side matrix */}
              {mode === 'holidays' ? (
                <div className={`compare-grid cols-${comparedHolidays.length}`}>
                  {comparedHolidays.map((h) => {
                    const perNight = Math.round(h.price / h.nights)
                    const badges = []
                    if (holidayStats.bestValue === h.id) badges.push({ text: 'Best Value', cls: 'green' })
                    if (holidayStats.topRated === h.id) badges.push({ text: 'Top Rated', cls: 'gold' })
                    if (holidayStats.mostPacked === h.id && badges.length < 2) badges.push({ text: 'Most Inclusions', cls: 'blue' })
                    return (
                      <article key={h.id} className="compare-card">
                        <div className="compare-card__media">
                          <img src={h.img} alt={h.title} />
                          <div className="compare-card__badges">
                            {badges.map((b) => <span key={b.text} className={`cbadge cbadge--${b.cls}`}>{b.text}</span>)}
                          </div>
                          <span className="compare-card__tag">{h.tag}</span>
                        </div>
                        <div className="compare-card__body">
                          <h3>{h.title}</h3>
                          <p className="meta">{h.place}</p>

                          <div className="compare-price-box">
                            <div>
                              <strong>{money(h.price, currency)}</strong>
                              <span>per person</span>
                            </div>
                            <div className="compare-price-box__sub">
                              <b>{money(perNight, currency)}</b>
                              <span>/ night</span>
                            </div>
                          </div>

                          <dl className="compare-rows">
                            <div>
                              <dt>Duration</dt>
                              <dd>{h.nights} Nights / {h.days} Days</dd>
                            </div>
                            <div>
                              <dt>Traveller rating</dt>
                              <dd>★ {h.rating} / 5</dd>
                            </div>
                            <div>
                              <dt>Couple total (2 pax)</dt>
                              <dd>{money(h.price * 2, currency)}</dd>
                            </div>
                            <div>
                              <dt>Stops / Itinerary</dt>
                              <dd>{h.itinerary.length} curated days</dd>
                            </div>
                          </dl>

                          <div className="compare-inclusions">
                            <h4>What’s included</h4>
                            <ul>
                              {h.includes.map((inc) => (
                                <li key={inc}><span className="ok">✓</span> {inc}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="compare-card__actions">
                            <button type="button" className="btn-primary" onClick={() => bookHoliday(h)}>
                              Book package
                            </button>
                            <Link className="btn-outline" to={`/holidays/${h.id}`}>
                              Full itinerary
                            </Link>
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>
              ) : (
                <div className={`compare-grid cols-${comparedHotels.length}`}>
                  {comparedHotels.map((h) => {
                    const badges = []
                    if (hotelStats.bestValue === h.id) badges.push({ text: 'Lowest Fare', cls: 'green' })
                    if (hotelStats.topRated === h.id) badges.push({ text: 'Top Rated', cls: 'gold' })
                    if (hotelStats.mostAmenities === h.id && badges.length < 2) badges.push({ text: 'Most Amenities', cls: 'blue' })
                    return (
                      <article key={h.id} className="compare-card">
                        <div className="compare-card__media">
                          <img src={h.img} alt={h.name} />
                          <div className="compare-card__badges">
                            {badges.map((b) => <span key={b.text} className={`cbadge cbadge--${b.cls}`}>{b.text}</span>)}
                          </div>
                          <span className="compare-card__tag">{'★'.repeat(h.stars)}</span>
                        </div>
                        <div className="compare-card__body">
                          <h3>{h.name}</h3>
                          <p className="meta">{h.area} · {hotelCity}</p>

                          <div className="compare-price-box">
                            <div>
                              <strong>{money(h.price, currency)}</strong>
                              <span>{hotelNights} nights total</span>
                            </div>
                            <div className="compare-price-box__sub">
                              <b>{money(h.perNight, currency)}</b>
                              <span>/ night</span>
                            </div>
                          </div>

                          <dl className="compare-rows">
                            <div>
                              <dt>Guest rating</dt>
                              <dd>★ {h.rating} / 5 ({h.reviews})</dd>
                            </div>
                            <div>
                              <dt>Star category</dt>
                              <dd>{h.stars}-Star Property</dd>
                            </div>
                            <div>
                              <dt>Cancellation</dt>
                              <dd>{h.freeCancel ? 'Free cancellation' : 'Standard policy'}</dd>
                            </div>
                          </dl>

                          <div className="compare-inclusions">
                            <h4>Amenities check</h4>
                            <ul>
                              {allHotelAmenities.map((am) => {
                                const has = h.amenities.includes(am)
                                return (
                                  <li key={am} className={has ? '' : 'muted-row'}>
                                    <span className={has ? 'ok' : 'no'}>{has ? '✓' : '—'}</span> {am}
                                  </li>
                                )
                              })}
                            </ul>
                          </div>

                          <div className="compare-card__actions">
                            <button type="button" className="btn-primary" onClick={() => bookHotel(h)}>
                              Book stay
                            </button>
                            <Link
                              className="btn-outline"
                              to={`/hotels/${h.id}?city=${encodeURIComponent(hotelCity)}&in=${checkIn}&out=${checkOut}`}
                            >
                              View rooms
                            </Link>
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}
            </>
          ) : (
            /* BUDGET CALCULATOR TAB */
            <div className="budget-layout">
              <div className="card budget-controls">
                <h3>Customize your trip</h3>

                <div className="budget-field">
                  <label>Destination</label>
                  <div className="dest-pill-grid">
                    {BUDGET_PRESETS.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        className={`dest-pill ${destId === b.id ? 'on' : ''}`}
                        onClick={() => setDestId(b.id)}
                      >
                        <b>{b.name}</b>
                        <span>{b.region}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="budget-sliders">
                  <div className="budget-field">
                    <div className="budget-field__top">
                      <label htmlFor="rng-travellers">Travellers</label>
                      <strong>{travellers} {travellers === 1 ? 'person' : 'people'} ({budget.rooms} {budget.rooms === 1 ? 'room' : 'rooms'})</strong>
                    </div>
                    <input
                      id="rng-travellers"
                      type="range"
                      min="1"
                      max="10"
                      value={travellers}
                      onChange={(e) => setTravellers(Number(e.target.value))}
                    />
                  </div>

                  <div className="budget-field">
                    <div className="budget-field__top">
                      <label htmlFor="rng-nights">Trip duration</label>
                      <strong>{nights} nights / {nights + 1} days</strong>
                    </div>
                    <input
                      id="rng-nights"
                      type="range"
                      min="2"
                      max="14"
                      value={nights}
                      onChange={(e) => setNights(Number(e.target.value))}
                    />
                  </div>
                </div>

                <div className="budget-field">
                  <label>Travel style</label>
                  <div className="style-grid">
                    {STYLES.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        className={`style-card ${styleId === s.id ? 'on' : ''}`}
                        onClick={() => setStyleId(s.id)}
                      >
                        <b>{s.label}</b>
                        <span>{s.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="budget-field">
                  <label>Include in estimate</label>
                  <div className="toggle-chips">
                    {[
                      ['Flights', includeFlights, setIncludeFlights],
                      ['Hotels & Stay', includeHotel, setIncludeHotel],
                      ['Food & Dining', includeFood, setIncludeFood],
                      ['Sightseeing', includeActivities, setIncludeActivities],
                      [preset.visa > 0 ? 'Visa & Transfers' : 'Local Transfers', includeVisa, setIncludeVisa],
                    ].map(([lbl, val, fn]) => (
                      <button
                        key={lbl}
                        type="button"
                        className={`toggle-chip ${val ? 'on' : ''}`}
                        onClick={() => fn((v) => !v)}
                      >
                        {val ? '✓' : '+'} {lbl}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <aside className="budget-summary">
                <div className="budget-total-card">
                  <span className="budget-total-card__eyebrow">
                    Estimated {preset.name} Trip · {style.label}
                  </span>
                  <div className="budget-total-card__amt">{money(budget.total, currency)}</div>
                  <div className="budget-total-card__split">
                    <div>
                      <small>Per person</small>
                      <b>{money(budget.perPerson, currency)}</b>
                    </div>
                    <div>
                      <small>Per night</small>
                      <b>{money(budget.perDay, currency)}</b>
                    </div>
                    <div>
                      <small>Duration</small>
                      <b>{nights}N / {nights + 1}D</b>
                    </div>
                  </div>

                  {/* Stacked bar */}
                  <div className="budget-bar" aria-label="Cost breakdown">
                    {budget.segments.map((seg) => (
                      <div
                        key={seg.key}
                        style={{
                          width: `${Math.max(4, Math.round((seg.value / Math.max(1, budget.total)) * 100))}%`,
                          background: seg.color,
                        }}
                        title={`${seg.label}: ${money(seg.value, currency)}`}
                      />
                    ))}
                  </div>

                  <ul className="budget-legend">
                    {budget.segments.map((seg) => {
                      const pct = Math.round((seg.value / Math.max(1, budget.total)) * 100)
                      return (
                        <li key={seg.key}>
                          <span><i style={{ background: seg.color }} /> {seg.label}</span>
                          <b>{money(seg.value, currency)} <small>({pct}%)</small></b>
                        </li>
                      )
                    })}
                  </ul>

                  <div className="budget-cta-row">
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => nav(`/flights?from=DEL&to=${preset.airport}&depart=${search.depart}&trip=round&adults=${travellers}&cabin=economy`)}
                    >
                      Search {preset.name} flights
                    </button>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => {
                        setSelectedHolidayIds(matchingPackages.map((m) => m.id))
                        setMode('holidays')
                        switchTab('compare')
                      }}
                    >
                      Compare matching packages
                    </button>
                  </div>
                </div>

                <div className="card" style={{ marginTop: 14 }}>
                  <h4 style={{ marginBottom: 10 }}>Packages close to your budget</h4>
                  <div className="mini-pack-list">
                    {matchingPackages.map((p) => (
                      <Link key={p.id} to={`/holidays/${p.id}`} className="mini-pack">
                        <img src={p.img} alt={p.title} />
                        <div>
                          <b>{p.title}</b>
                          <small>{p.nights}N/{p.days}D · ★ {p.rating}</small>
                        </div>
                        <strong>{money(p.price, currency)}</strong>
                      </Link>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
