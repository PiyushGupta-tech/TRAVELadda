import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { COUNTRIES } from './data'
import { useApp } from './store'

const Icon = {
  flights: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M2 16l8-3 9-8 1.5 1.5-7 9 4 5-2 .5-4.5-4.5-5 1.2z" />
    </svg>
  ),
  hotels: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 20V8l9-5 9 5v12H3zM8 20v-6h8v6" />
    </svg>
  ),
  visa: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="9" cy="12" r="2" />
      <path d="M14 11h5M14 15h4" />
    </svg>
  ),
  holidays: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 20c2-6 5-10 8-12 3 2 6 6 8 12H4z" />
      <path d="M12 8V4" />
    </svg>
  ),
  bus: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="4" y="4" width="16" height="12" rx="2" />
      <path d="M6 16v2M18 16v2M4 12h16" />
    </svg>
  ),
  cruise: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 16l9 4 9-4-2-6H5l-2 6zM12 6V4M8 10h8" />
    </svg>
  ),
  cabs: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 13l2-5h12l2 5v5H4v-5zM7 18v2M17 18v2" />
    </svg>
  ),
}

const PRODUCTS = [
  { id: 'flights', label: 'Flights', to: '/' },
  { id: 'hotels', label: 'Hotel', to: '/hotels' },
  { id: 'visa', label: 'Visa', to: '/visa' },
  { id: 'holidays', label: 'Holidays', to: '/holidays' },
  { id: 'bus', label: 'Bus', to: '/bus' },
  { id: 'cruise', label: 'Cruise', to: '/cruise' },
  { id: 'cabs', label: 'Cabs', to: '/cabs' },
]

export function Logo({ onClick }) {
  const { setSearch } = useApp()
  return (
    <NavLink
      to="/"
      className="logo"
      aria-label="Travel adda home"
      onClick={() => {
        setSearch({ product: 'flights' })
        window.scrollTo({ top: 0, behavior: 'smooth' })
        onClick?.()
      }}
    >
      <img src={`${import.meta.env.BASE_URL}travel-adda-logo.svg`} alt="Travel adda" />
    </NavLink>
  )
}

export default function Header() {
  const { user, country, setCountry, currency, setCurrency, search, setSearch, logout } = useApp()
  const loc = useLocation()
  const nav = useNavigate()
  const [open, setOpen] = useState(false)
  const onHome = loc.pathname === '/'

  const goProduct = (p) => {
    setSearch({ product: p.id })
    nav(p.to)
    setOpen(false)
    if (p.id === 'flights' && loc.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <>
      <header className={`site-header ${onHome ? 'on-hero' : 'solid'}`}>
        <div className="container-wide inner">
          <Logo />
          <nav className="product-nav" aria-label="Products">
            {PRODUCTS.map((p) => (
              <button
                key={p.id}
                className={search.product === p.id || (p.to !== '/' && loc.pathname.startsWith(p.to)) ? 'active' : ''}
                onClick={() => goProduct(p)}
                type="button"
              >
                {Icon[p.id]}
                {p.label}
              </button>
            ))}
          </nav>
          <div className="header-right">
            <button className="ghost-btn" type="button" onClick={() => nav('/compare')}>
              Compare
            </button>
            <button className="ghost-btn" type="button" onClick={() => nav('/guides')}>
              Guides
            </button>
            <button className="ghost-btn" type="button" onClick={() => nav('/offers')}>
              Offers
            </button>
            <select
              className="pill-select"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              aria-label="Currency"
            >
              <option value="INR">₹ INR</option>
              <option value="AED">AED</option>
              <option value="USD">USD</option>
              <option value="GBP">GBP</option>
            </select>
            <select
              className="pill-select"
              value={country.id}
              onChange={(e) => setCountry(COUNTRIES.find((c) => c.id === e.target.value))}
              aria-label="Country"
            >
              {COUNTRIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.flag} {c.name}
                </option>
              ))}
            </select>
            {user ? (
              <>
                <button className="ghost-btn" type="button" onClick={() => nav('/bookings')}>
                  My Bookings
                </button>
                <button className="menu-btn" type="button" onClick={() => nav('/account')}>
                  {user.name.split(' ')[0]}
                </button>
                <button className="ghost-btn" type="button" onClick={logout}>
                  Logout
                </button>
              </>
            ) : (
              <button className="menu-btn" type="button" onClick={() => nav('/login')}>
                Login / Register
              </button>
            )}
            <button className="icon-btn" type="button" aria-label="Menu" onClick={() => setOpen(true)}>
              ☰
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div className="mobile-drawer" onClick={() => setOpen(false)}>
          <aside onClick={(e) => e.stopPropagation()}>
            <Logo onClick={() => setOpen(false)} />
            {PRODUCTS.map((p) => (
              <a
                key={p.id}
                href={p.to}
                onClick={(e) => {
                  e.preventDefault()
                  goProduct(p)
                }}
              >
                {p.label}
              </a>
            ))}
            <a href="/compare" onClick={(e) => { e.preventDefault(); nav('/compare'); setOpen(false) }}>Compare &amp; Budget</a>
            <a href="/guides" onClick={(e) => { e.preventDefault(); nav('/guides'); setOpen(false) }}>Travel Guides</a>
            <a href="/offers" onClick={(e) => { e.preventDefault(); nav('/offers'); setOpen(false) }}>Offers</a>
            <a href="/login" onClick={(e) => { e.preventDefault(); nav(user ? '/account' : '/login'); setOpen(false) }}>
              {user ? 'Account' : 'Login / Register'}
            </a>
          </aside>
        </div>
      )}
    </>
  )
}

export { PRODUCTS, Icon }
