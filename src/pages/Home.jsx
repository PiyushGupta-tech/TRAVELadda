import { Link, useNavigate } from 'react-router-dom'
import ExtraBar from '../ExtraBar'
import SearchPanel from '../SearchPanel'
import TravelSky from '../TravelSky'
import { HOLIDAYS, OFFERS, TRAVEL_GUIDES } from '../data'
import { money } from '../utils'
import { useApp } from '../store'

const DEST = [
  { title: 'Dubai', price: 'from ₹12,499', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80', to: 'DXB' },
  { title: 'Goa', price: 'from ₹3,199', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80', to: 'GOI' },
  { title: 'Singapore', price: 'from ₹18,999', img: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=900&q=80', to: 'SIN' },
  { title: 'Kerala', price: 'from ₹4,499', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80', to: 'COK' },
  { title: 'Paris', price: 'from ₹42,999', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80', to: 'CDG' },
]

export default function Home() {
  const { currency, setSearch, applyCoupon, search } = useApp()
  const nav = useNavigate()
  const fly = (code) => {
    setSearch({ product: 'flights', to: code, trip: 'oneway' })
    nav(`/flights?from=DEL&to=${code}&depart=${search.depart}&trip=oneway&adults=1&cabin=economy`)
  }
  return (
    <>
      <section className="hero hero--home">
        <div className="container-wide">
          <SearchPanel />
          <div className="hero-gap">
            <div className="hero-gap__head">
              <p className="hero-gap__kicker">Trending from Delhi</p>
              <span className="hero-gap__live">Live fares today</span>
            </div>
            <div className="hero-gap__routes">
              {DEST.slice(0, 4).map((d) => (
                <button key={d.title} type="button" className="hero-route" onClick={() => fly(d.to)}>
                  <img src={d.img} alt="" />
                  <div>
                    <small>DEL → {d.to}</small>
                    <b>{d.title}</b>
                    <span>{d.price}</span>
                  </div>
                </button>
              ))}
            </div>
            <div className="hero-gap__trust">
              <span>400+ airlines</span>
              <span>24×7 Travel adda desk</span>
              <span>IATA-style e-tickets</span>
              <span>★ 4.6 traveller rating</span>
            </div>
          </div>
          <ExtraBar />
        </div>
      </section>

      <section className="section offers-stage">
        <TravelSky />
        <div className="container offers-stage__content">
          <h2>Handpicked <b>offers</b></h2>
          <p className="lead">Daily flight deals, hotel markdowns and holiday bundles. Tap a code to apply it at checkout.</p>
          <div className="offer-row">
            {OFFERS.slice(0, 6).map((o) => (
              <article key={o.id} className="offer-card" style={{ background: o.color }}>
                <div>
                  <h3>{o.title}</h3>
                  <p>{o.subtitle}</p>
                </div>
                <button type="button" className="code-chip" onClick={() => applyCoupon(o.code)}>
                  {o.code} · tap to apply
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#f6f8fc' }}>
        <div className="container">
          <h2>Popular <b>destinations</b></h2>
          <p className="lead">One tap to search fares from Delhi. Change origin anytime in the widget.</p>
          <div className="dest-grid">
            {DEST.map((d, i) => (
              <figure key={d.title} className={`dest ${i === 0 ? 'big' : ''}`}>
                <img src={d.img} alt={d.title} />
                <figcaption>
                  <h3>{d.title}</h3>
                  <span>{d.price}</span>
                  <div>
                    <button type="button" className="btn-primary" style={{ marginTop: 8, padding: '8px 12px', fontSize: 13 }} onClick={() => fly(d.to)}>
                      Search flights
                    </button>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <h2>Holiday <b>packages</b></h2>
            <Link className="view-all" to="/holidays">View all</Link>
          </div>
          <p className="lead">Flights, stays and experiences bundled — leave the logistics to us.</p>
          <div className="pack-row">
            {HOLIDAYS.slice(0, 4).map((h) => (
              <Link key={h.id} to={`/holidays/${h.id}`} className="pack">
                <img src={h.img} alt={h.title} />
                <div className="body">
                  <span className="tag">{h.tag}</span>
                  <h3>{h.title}</h3>
                  <p>{h.place} · {h.nights}N/{h.days}D</p>
                  <div className="price">{money(h.price, currency)} <small style={{ fontWeight: 500, color: '#777' }}>/ person</small></div>
                </div>
              </Link>
            ))}
          </div>

          <div className="planner-banner">
            <div>
              <span className="planner-banner__pill">Smart Trip Tools</span>
              <h3>Can’t decide? Compare stays or estimate your exact trip budget</h3>
              <p>Put 2–3 hotels or holiday packages side-by-side, or slide travellers &amp; nights to see a live cost breakdown.</p>
            </div>
            <div className="planner-banner__actions">
              <Link className="btn-primary" to="/compare?tab=compare">⚖️ Compare 2–3 options</Link>
              <Link className="planner-banner__ghost" to="/compare?tab=budget">🧮 Budget calculator</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#f6f8fc' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' }}>
            <h2>Destination <b>travel guides</b></h2>
            <Link className="view-all" to="/guides">View all guides</Link>
          </div>
          <p className="lead">Short insider playbooks — best time to visit, top 5 things to do, and interactive visa checklists.</p>
          <div className="guide-grid">
            {TRAVEL_GUIDES.slice(0, 3).map((g) => (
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
                    {g.top5.slice(0, 2).map((item) => (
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
        </div>
      </section>

      <section className="section why-stage">
        <TravelSky />
        <div className="container why-stage__content">
          <h2>Why book with <b>Travel adda</b></h2>
          <p className="lead">Faster search, clearer fares and a booking desk that stays with you after the PNR is issued.</p>
          <div className="why">
            {[
              ['⚡', 'Instant booking', 'Live inventory across 400+ airlines and 2,000+ cities with e-tickets in seconds.'],
              ['🎫', 'Manage trips', 'View PNRs, download tickets, add meals or cancel from My Bookings.'],
              ['📡', 'Real-time updates', 'Fare alerts, gate-ready itineraries and 24×7 Travel adda chat support.'],
              ['💎', 'Exclusive deals', 'Weekly coupon calendar plus student, senior and armed-forces fares.'],
            ].map(([icon, t, p]) => (
              <article key={t}>
                <span className="why-ico">{icon}</span>
                <h3>{t}</h3>
                <p>{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
