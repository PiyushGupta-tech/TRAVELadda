import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { HOLIDAYS, TRAVEL_GUIDES } from '../data'
import { useApp } from '../store'
import { money } from '../utils'

const CATEGORIES = ['All', 'International', 'Domestic', 'Beach', 'Nature', 'Family', 'Luxury']

export function GuidesPage() {
  const { currency } = useApp()
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase()
    return TRAVEL_GUIDES.filter((g) => {
      const catOk = cat === 'All' || g.category === cat || g.region === cat
      const qOk =
        !term ||
        g.title.toLowerCase().includes(term) ||
        g.destination.toLowerCase().includes(term) ||
        g.tagline.toLowerCase().includes(term)
      return catOk && qOk
    })
  }, [cat, q])

  return (
    <div className="tool-page">
      <section className="tool-hero tool-hero--guides">
        <div className="container">
          <span className="tool-hero__eyebrow">Travel adda Editorial</span>
          <h1>Destination <b>travel guides</b></h1>
          <p>
            Best time to visit, top 5 things to do, daily budgets, and interactive visa checklists — everything you need before you book.
          </p>
          <div className="guide-filter-bar">
            <div className="seg-pills">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={cat === c ? 'on' : ''}
                  onClick={() => setCat(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <input
              className="guide-search"
              type="search"
              placeholder="Search Dubai, Goa, Bali, visa..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search travel guides"
            />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 30 }}>
        <div className="container">
          {filtered.length === 0 ? (
            <div className="empty">No travel guides match “{q}”. Try clearing the filter.</div>
          ) : (
            <div className="guide-grid">
              {filtered.map((g) => (
                <article key={g.id} className="guide-card">
                  <Link to={`/guides/${g.id}`} className="guide-card__media">
                    <img src={g.img} alt={g.title} />
                    <span className="guide-card__cat">{g.category}</span>
                    <span className="guide-card__time">{g.readTime}</span>
                  </Link>
                  <div className="guide-card__body">
                    <div className="guide-card__meta">
                      <span>📅 Best: <b>{g.bestTime.months}</b></span>
                      <span className={`visa-pill ${g.visaChecklist.required ? 'req' : 'free'}`}>
                        {g.visaChecklist.required ? '🛂 Visa needed' : '✓ Visa-free'}
                      </span>
                    </div>
                    <h3><Link to={`/guides/${g.id}`}>{g.title}</Link></h3>
                    <p className="guide-card__tag">{g.tagline}</p>
                    <ul className="guide-card__preview">
                      {g.top5.slice(0, 3).map((item) => (
                        <li key={item.name}>• {item.name}</li>
                      ))}
                    </ul>
                    <div className="guide-card__foot">
                      <span>From <b>{money(g.dailyBudget.budget, currency)}</b>/day</span>
                      <Link className="guide-card__cta" to={`/guides/${g.id}`}>
                        Read guide →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export function GuideDetailsPage() {
  const { id } = useParams()
  const nav = useNavigate()
  const { currency, search, setSearch } = useApp()
  const guide = TRAVEL_GUIDES.find((g) => g.id === id) || TRAVEL_GUIDES[0]
  const relatedHoliday = HOLIDAYS.find((h) => h.id === guide.holidayId)

  const [checked, setChecked] = useState({})
  const toggleItem = (idx) => {
    const k = `${guide.id}-${idx}`
    setChecked((prev) => ({ ...prev, [k]: !prev[k] }))
  }
  const doneCount = guide.visaChecklist.items.filter((_, idx) => checked[`${guide.id}-${idx}`]).length
  const pct = Math.round((doneCount / guide.visaChecklist.items.length) * 100)

  const searchFlights = () => {
    setSearch({ product: 'flights', to: guide.airportCode, trip: 'round' })
    nav(`/flights?from=DEL&to=${guide.airportCode}&depart=${search.depart}&trip=round&adults=2&cabin=economy`)
  }

  return (
    <div className="tool-page">
      <section
        className="guide-detail-hero"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(4, 20, 44, 0.35) 0%, rgba(4, 20, 44, 0.84) 100%), url(${guide.img})`,
        }}
      >
        <div className="container">
          <Link className="guide-back" to="/guides">← All travel guides</Link>
          <div className="guide-detail-hero__pills">
            <span>{guide.region}</span>
            <span>{guide.category}</span>
            <span>{guide.readTime}</span>
          </div>
          <h1>{guide.title}</h1>
          <p>{guide.tagline}</p>

          <div className="guide-quick-stats">
            <div>
              <small>Best time to visit</small>
              <b>{guide.bestTime.months}</b>
            </div>
            <div>
              <small>Weather</small>
              <b>{guide.bestTime.weather}</b>
            </div>
            <div>
              <small>Daily budget (mid)</small>
              <b>{money(guide.dailyBudget.mid, currency)} / day</b>
            </div>
            <div>
              <small>Visa</small>
              <b>{guide.visaChecklist.type}</b>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 28 }}>
        <div className="container guide-detail-layout">
          <div className="guide-detail-main">
            {/* Best time to visit */}
            <article className="card guide-block">
              <h2>📅 Best time to <b>visit</b></h2>
              <p className="guide-highlight">
                <strong>{guide.bestTime.months}</strong> — {guide.bestTime.weather}
              </p>
              <p>{guide.bestTime.tip}</p>
              <div className="daily-tiers">
                <div>
                  <small>Backpacker</small>
                  <b>{money(guide.dailyBudget.budget, currency)}<span>/day</span></b>
                </div>
                <div>
                  <small>Smart Comfort</small>
                  <b>{money(guide.dailyBudget.mid, currency)}<span>/day</span></b>
                </div>
                <div>
                  <small>Luxury</small>
                  <b>{money(guide.dailyBudget.luxury, currency)}<span>/day</span></b>
                </div>
              </div>
            </article>

            {/* Top 5 things to do */}
            <article className="card guide-block">
              <h2>✨ Top 5 <b>things to do</b></h2>
              <ol className="top5-list">
                {guide.top5.map((item, idx) => (
                  <li key={item.name}>
                    <span className="top5-num">{idx + 1}</span>
                    <div>
                      <b>{item.name}</b>
                      <p>{item.note}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </article>

            {/* Interactive Visa Checklist */}
            <article className="card guide-block">
              <div className="checklist-head">
                <div>
                  <h2>🛂 Visa &amp; travel <b>checklist</b></h2>
                  <p className="meta">
                    {guide.visaChecklist.type} · Processing: {guide.visaChecklist.processing}
                  </p>
                </div>
                <span className="checklist-progress-badge">
                  {doneCount}/{guide.visaChecklist.items.length} ready
                </span>
              </div>

              <div className="checklist-bar">
                <div style={{ width: `${pct}%` }} />
              </div>

              <div className="checklist-items">
                {guide.visaChecklist.items.map((item, idx) => {
                  const isDone = Boolean(checked[`${guide.id}-${idx}`])
                  return (
                    <label key={item} className={`check-row ${isDone ? 'done' : ''}`}>
                      <input
                        type="checkbox"
                        checked={isDone}
                        onChange={() => toggleItem(idx)}
                      />
                      <span>{item}</span>
                    </label>
                  )
                })}
              </div>
            </article>

            {/* Insider tips */}
            <article className="card guide-block">
              <h2>💡 Travel adda <b>insider tips</b></h2>
              <ul className="tips-list">
                {guide.proTips.map((tip) => (
                  <li key={tip}>✓ {tip}</li>
                ))}
              </ul>
            </article>
          </div>

          {/* Sticky sidebar */}
          <aside className="guide-detail-side">
            <div className="card">
              <h3>Plan your {guide.destination.split(',')[0]} trip</h3>
              <p className="meta" style={{ marginBottom: 14 }}>
                Turn this guide into a live booking or estimate your exact trip cost.
              </p>
              <div className="guide-side-actions">
                <button type="button" className="btn-primary" onClick={searchFlights}>
                  ✈️ Search flights
                </button>
                <Link className="btn-outline" to={`/compare?tab=budget&dest=${guide.budgetId}`}>
                  🧮 Estimate trip budget
                </Link>
                {guide.visaId && (
                  <Link className="btn-outline" to="/visa">
                    🛂 Apply for visa
                  </Link>
                )}
              </div>
            </div>

            {relatedHoliday && (
              <div className="card" style={{ marginTop: 14 }}>
                <span className="tag" style={{ marginBottom: 8 }}>{relatedHoliday.tag} Package</span>
                <img
                  src={relatedHoliday.img}
                  alt={relatedHoliday.title}
                  style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 8, marginBottom: 10 }}
                />
                <h4>{relatedHoliday.title}</h4>
                <p className="meta">{relatedHoliday.nights}N/{relatedHoliday.days}D · ★ {relatedHoliday.rating}</p>
                <p style={{ fontSize: 20, fontWeight: 800, color: 'var(--navy)', margin: '8px 0 12px' }}>
                  {money(relatedHoliday.price, currency)} <small style={{ fontSize: 12, fontWeight: 500, color: '#666' }}>/ person</small>
                </p>
                <Link className="btn-primary" style={{ display: 'block', textAlign: 'center' }} to={`/holidays/${relatedHoliday.id}`}>
                  View package
                </Link>
              </div>
            )}
          </aside>
        </div>
      </section>
    </div>
  )
}
