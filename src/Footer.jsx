import { useState } from 'react'
import { Link } from 'react-router-dom'

const TABS = [
  {
    id: 'why',
    label: 'Why AeroVista?',
    body: 'AeroVista Travels is a complete travel hub for flights, hotels, holiday packages, visas, buses, cruises, cabs and forex. Compare fares across airlines, lock in seasonal offers, and manage every trip from one account. Real-time availability, secure checkout and 24×7 support keep planning simple — whether it is a family holiday, a last-minute business hop or a long-haul getaway.',
  },
  {
    id: 'company',
    label: 'Company Information',
    body: 'AeroVista Online Booking Private Limited operates a pan-India network with IATA accreditation and a digital-first booking desk. We partner with global airlines, hotel aggregators and visa facilitators so travellers can book with transparent pricing and instant confirmation.',
  },
  {
    id: 'app',
    label: 'AeroVista on Mobile',
    body: 'Download the AeroVista app for instant booking, live trip updates, exclusive app-only fares and booking management on the go. Available for iOS and Android.',
  },
]

export default function Footer() {
  const [tab, setTab] = useState('why')
  const current = TABS.find((t) => t.id === tab)
  return (
    <footer>
      <div className="footer-tabs">
        <div className="container row">
          {TABS.map((t) => (
            <button key={t.id} className={tab === t.id ? 'on' : ''} type="button" onClick={() => setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div className="footer-panel">
        <div className="container">
          <p>{current.body}</p>
        </div>
      </div>
      <div className="footer-mid">
        <div className="container cols">
          <div>
            <h4>More links</h4>
            <p>
              <Link to="/">International flights</Link> / <Link to="/">Domestic flights</Link> / <Link to="/hotels">Hotels</Link> /{' '}
              <Link to="/visa">Visa</Link> / <Link to="/holidays">Tour packages</Link> / <Link to="/cruise">Cruise lines</Link>
            </p>
            <h4>We accept</h4>
            <div className="pay-row">
              {['Visa', 'Mastercard', 'RuPay', 'UPI', 'NetBanking', 'Amex'].map((p) => (
                <span key={p}>{p}</span>
              ))}
            </div>
          </div>
          <div>
            <h4>Company</h4>
            <p><Link to="/about">About us</Link></p>
            <p><Link to="/contact">Branches / Contact</Link></p>
            <p><Link to="/faq">FAQs</Link></p>
            <p><Link to="/legal">Legal</Link></p>
          </div>
          <div>
            <h4>Support</h4>
            <p><Link to="/support">Travel advisory</Link></p>
            <p><Link to="/bookings">Manage booking</Link></p>
            <p><Link to="/offers">Offers</Link></p>
            <p><Link to="/forex">Forex rates</Link></p>
          </div>
          <div>
            <h4>Follow us</h4>
            <p>Instagram · Facebook · YouTube · X</p>
            <p>24×7 helpline: 1800-120-2480</p>
            <p>care@aerovista.example</p>
          </div>
        </div>
      </div>
      <div className="legal">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <span>Copyright © {new Date().getFullYear()} AeroVista Travels. All rights reserved. Demo storefront inspired by leading Indian OTAs — original brand, original copy.</span>
          <span>IATA · GSTN demo · PCI-ready checkout (simulated)</span>
        </div>
      </div>
    </footer>
  )
}
