import { useState } from 'react'
import { Link } from 'react-router-dom'
import { COMPANY } from './data'
import SocialLinks from './SocialLinks'
import { Logo } from './Header'

const TABS = [
  {
    id: 'why',
    label: 'Why Travel adda?',
    body: 'Travel adda is your always-on travel desk for flights, hotels, holiday packages, visas, buses, cruises and cabs. Compare fares, lock seasonal offers, and manage every trip from one calm checkout — family holidays, last-minute hops or long-haul getaways.',
  },
  {
    id: 'company',
    label: 'Company Information',
    body: `Travel adda runs from ${COMPANY.address}. Call ${COMPANY.phone} or write to ${COMPANY.email}. We connect you with airlines, hotel partners and visa desks so pricing stays clear and confirmations land fast.`,
  },
  {
    id: 'app',
    label: 'Travel adda on Mobile',
    body: 'Take Travel adda with you — search fares, hold PNRs, track trips and unlock app-style offers wherever you are. Built for the browser today; the same journey on iOS and Android when you are ready.',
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
            <Logo />
            <h4 style={{ marginTop: 12 }}>More links</h4>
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
            <p><Link to="/compare">Compare &amp; Budget tool</Link></p>
            <p><Link to="/guides">Travel guides</Link></p>
            <p><Link to="/support">Travel advisory</Link></p>
            <p><Link to="/bookings">Manage booking</Link></p>
            <p><Link to="/offers">Offers</Link></p>
            <p><Link to="/holidays">Holiday packages</Link></p>
          </div>
          <div>
            <h4>Follow us</h4>
            <SocialLinks />
            <p>Helpline: <a href={COMPANY.phoneHref}>{COMPANY.phone}</a></p>
            <p><a href={COMPANY.emailHref}>{COMPANY.email}</a></p>
          </div>
        </div>
      </div>
      <div className="legal">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <span>Copyright © {new Date().getFullYear()} {COMPANY.brand}. All rights reserved.</span>
          <span>{COMPANY.phone}</span>
        </div>
      </div>
    </footer>
  )
}
