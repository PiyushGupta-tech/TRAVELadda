import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import SearchPanel from '../SearchPanel'
import { useApp } from '../store'
import { generateHotels, money, nightsBetween } from '../utils'

export function HotelsHome() {
  const { setSearch } = useApp()
  useEffect(() => { setSearch({ product: 'hotels' }) }, [])
  return (
    <>
      <section className="hero">
        <div className="container-wide"><SearchPanel /></div>
      </section>
      <section className="section">
        <div className="container">
          <h2>Stay anywhere, <b>pay less</b></h2>
          <p className="lead">Use code STAY75 at checkout. Search a city above to see live demo inventory.</p>
        </div>
      </section>
    </>
  )
}

export function HotelResults() {
  const [params] = useSearchParams()
  const { currency, startCheckout, search } = useApp()
  const nav = useNavigate()
  const city = params.get('city') || search.hotelCity
  const checkIn = params.get('in') || search.checkIn
  const checkOut = params.get('out') || search.checkOut
  const nights = nightsBetween(checkIn, checkOut)
  const [sort, setSort] = useState('price')
  const [stars, setStars] = useState(0)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    setLoading(true)
    const t = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(t)
  }, [city, checkIn])
  const hotels = useMemo(() => generateHotels({ city, checkIn, nights }), [city, checkIn, nights])
  const shown = hotels.filter((h) => (stars ? h.stars >= stars : true)).sort((a, b) => (sort === 'price' ? a.price - b.price : b.rating - a.rating))

  return (
    <div style={{ background: '#f5f7fb' }}>
      <div className="page-head"><div className="container"><SearchPanel compact /></div></div>
      <div className="container results-layout">
        <aside className="filters">
          <h3>Filter stays</h3>
          <h4>Star rating</h4>
          {[0, 3, 4, 5].map((n) => (
            <label key={n} className="radio"><input type="radio" checked={stars === n} onChange={() => setStars(n)} />{n === 0 ? 'Any' : `${n}★ & above`}</label>
          ))}
        </aside>
        <section>
          <h2 style={{ fontSize: 22 }}>{city} · {nights} night{nights > 1 ? 's' : ''}</h2>
          <div className="sortbar">
            <button type="button" className={sort === 'price' ? 'on' : ''} onClick={() => setSort('price')}>Price</button>
            <button type="button" className={sort === 'rating' ? 'on' : ''} onClick={() => setSort('rating')}>Guest rating</button>
            <Link className="btn-outline" style={{ marginLeft: 'auto', padding: '6px 12px', fontSize: 13 }} to={`/compare?tab=compare&mode=hotels&city=${encodeURIComponent(city)}`}>
              ⚖️ Compare {city} hotels
            </Link>
          </div>
          {loading && [1, 2, 3].map((i) => <div key={i} className="skeleton" />)}
          {!loading && shown.map((h) => (
            <article key={h.id} className="hotel-card" style={{ gridTemplateColumns: '200px 1fr auto' }}>
              <img src={h.img} alt="" style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 8 }} />
              <div>
                <h3>{h.name}</h3>
                <p className="meta">{'★'.repeat(h.stars)} · {h.area} · {h.rating}/5 ({h.reviews} reviews)</p>
                <p className="meta">{h.amenities.join(' · ')}</p>
                <Link to={`/hotels/${h.id}?city=${encodeURIComponent(city)}&in=${checkIn}&out=${checkOut}`}>View rooms</Link>
              </div>
              <div className="fare">
                <div className="amt">{money(h.price, currency)}</div>
                <div className="meta">total · {nights} night{nights > 1 ? 's' : ''}</div>
                <button className="btn-primary" type="button" style={{ marginTop: 10, padding: '10px 14px', fontSize: 14 }} onClick={() => {
                  startCheckout({ type: 'hotel', title: h.name, subtitle: `${city} · ${checkIn} → ${checkOut}`, base: h.price, hotel: h, pax: { adults: 2, children: 0, infants: 0 } })
                  nav('/book/review')
                }}>Book</button>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  )
}

export function HotelDetails() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const { currency, startCheckout } = useApp()
  const nav = useNavigate()
  const city = params.get('city') || 'Dubai'
  const checkIn = params.get('in')
  const checkOut = params.get('out')
  const nights = checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 1
  const hotel = generateHotels({ city, checkIn: checkIn || '2026-10-01', nights }).find((h) => h.id === id) || generateHotels({ city, checkIn: '2026-10-01', nights })[0]
  if (!hotel) return <div className="empty">Hotel not found</div>
  return (
    <div className="container" style={{ padding: '24px 0' }}>
      <img src={hotel.img} alt="" style={{ width: '100%', height: 320, objectFit: 'cover', borderRadius: 16 }} />
      <h2 style={{ textAlign: 'left', marginTop: 16 }}>{hotel.name}</h2>
      <p>{hotel.area} · {hotel.rating}/5 · {hotel.stars} star</p>
      <p className="meta">{hotel.amenities.join(' · ')}</p>
      <div className="card" style={{ marginTop: 16 }}>
        <h3>Deluxe room</h3>
        <p>Free cancellation till 24 hours before check-in. Breakfast optional.</p>
        <div className="amt">{money(hotel.price, currency)}</div>
        <button className="btn-primary" type="button" style={{ marginTop: 12 }} onClick={() => {
          startCheckout({ type: 'hotel', title: hotel.name, subtitle: `${city} · ${checkIn} → ${checkOut}`, base: hotel.price, hotel, pax: { adults: 2, children: 0, infants: 0 } })
          nav('/book/review')
        }}>Book this stay</button>
      </div>
    </div>
  )
}
