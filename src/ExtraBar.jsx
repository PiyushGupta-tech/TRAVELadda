import { Link } from 'react-router-dom'

const Ico = {
  academy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 10 12 5l9 5-9 5-9-5z" />
      <path d="M7 12.2v4.3c0 .7 2.2 2.5 5 2.5s5-1.8 5-2.5v-4.3" />
      <path d="M21 10v6" />
    </svg>
  ),
  study: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <path d="M4 12h16M12 4c2.4 2.6 3.6 5.4 3.6 8S14.4 17.4 12 20c-2.4-2.6-3.6-5.4-3.6-8S9.6 6.6 12 4z" />
    </svg>
  ),
  umrah: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 5.2A7.2 7.2 0 1 0 19 16.5 6.2 6.2 0 0 1 16 5.2z" />
    </svg>
  ),
  passport: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="6" y="3.5" width="12" height="17" rx="1.6" />
      <circle cx="12" cy="10" r="2.2" />
      <path d="M9 16h6" />
    </svg>
  ),
  charters: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 17l7.5-2.6L21 6.2l1.2 1.3-8.4 7.2 2.8 5.2-2 .4-3.6-4.4-5.2 1.1z" />
    </svg>
  ),
  cargo: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 8.5 12 4l8 4.5v9L12 22 4 17.5v-9z" />
      <path d="M12 22V13M4 8.5 12 13l8-4.5" />
    </svg>
  ),
  irctc: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="5" width="16" height="11" rx="2" />
      <path d="M8 16v2.5M16 16v2.5M4 11h16M7 20h10" />
      <circle cx="8" cy="14" r=".7" fill="currentColor" />
      <circle cx="16" cy="14" r=".7" fill="currentColor" />
    </svg>
  ),
  mice: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <path d="M4.8 9.5h14.4M4.8 14.5h14.4M12 4c2.2 2.8 3.3 5.4 3.3 8s-1.1 5.2-3.3 8c-2.2-2.8-3.3-5.4-3.3-8s1.1-5.2 3.3-8z" />
    </svg>
  ),
  corporate: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="8" width="16" height="11" rx="1.5" />
      <path d="M9 8V6.5A2.5 2.5 0 0 1 11.5 4h1A2.5 2.5 0 0 1 15 6.5V8M4 13h16" />
    </svg>
  ),
  forex: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="7" width="14" height="10" rx="1.4" />
      <path d="M6.5 17V19h14V9" />
      <path d="M10.5 12h.01M7.5 12h6" />
    </svg>
  ),
}

export const EXTRA_SERVICES = [
  { id: 'academy', label: 'Academy', to: '/desk/academy', icon: Ico.academy },
  { id: 'study-abroad', label: 'Study Abroad', to: '/desk/study-abroad', icon: Ico.study },
  { id: 'umrah', label: 'Umrah', to: '/desk/umrah', icon: Ico.umrah },
  { id: 'passport', label: 'Passport', to: '/desk/passport', icon: Ico.passport },
  { id: 'charters', label: 'Charters', to: '/desk/charters', icon: Ico.charters },
  { id: 'cargo', label: 'Cargo', to: '/desk/cargo', icon: Ico.cargo },
  { id: 'irctc', label: 'IRCTC Agent', to: '/desk/irctc', icon: Ico.irctc },
  { id: 'mice', label: 'MICE', to: '/desk/mice', icon: Ico.mice },
  { id: 'corporate', label: 'Corporate', to: '/desk/corporate', icon: Ico.corporate },
  { id: 'forex', label: 'Forex', to: '/forex', icon: Ico.forex },
]

export const EXTRA_DESKS = {
  academy: {
    kicker: 'Learning',
    title: 'Travel Academy',
    lead: 'IATA-style courses for new consultants, ticketing desks and in-house corporate bookers.',
    points: ['Foundation and advanced fare construction', 'GDS-style search practice on this demo', 'Certificate of completion for your team file'],
  },
  'study-abroad': {
    kicker: 'Education',
    title: 'Study abroad desk',
    lead: 'University-city flights, student fares, visas and first-week hotel holds in one itinerary.',
    points: ['Student fare on the flight search (carry ID at the airport)', 'Visa packs for UK, Schengen, USA, Australia', 'Airport pickup and first-week stay options'],
  },
  umrah: {
    kicker: 'Pilgrimage',
    title: 'Umrah packages',
    lead: 'Jeddah and Madinah arrivals with hotel nights close to the Haram — group and family movements.',
    points: ['Seasonal Jeddah / Madinah flight inventory', 'Visa assistance notes at checkout', 'Hotel nights bundled with the holiday desk'],
  },
  passport: {
    kicker: 'Documents',
    title: 'Passport assistance',
    lead: 'Fresh issue, re-issue and Tatkaal-style document checklists before you book international tickets.',
    points: ['Photo and document checklist', 'Name-as-on-passport matching at checkout', 'Walk-in help at AeroVista branches'],
  },
  charters: {
    kicker: 'Groups',
    title: 'Aircraft charters',
    lead: 'Ad-hoc charters for pilgrim groups, sports teams and corporate offsites when scheduled metal is full.',
    points: ['Seat blocks from 20 to a full aircraft', 'Empty-leg and one-way positioning quotes', 'A dedicated movements manager'],
  },
  cargo: {
    kicker: 'Freight',
    title: 'Air cargo',
    lead: 'Airport-to-airport cargo on the same routes we ticket — samples, excess baggage and commercial freight.',
    points: ['General cargo and perishable notes', 'Airport drop at DEL, BOM, BLR, DXB', 'Quote from the Mumbai HQ cargo cell'],
  },
  irctc: {
    kicker: 'Rail',
    title: 'IRCTC agent desk',
    lead: 'Train PNR support alongside flights and hotels so the surface sector is booked with the same trip.',
    points: ['Authorised-agent style rail booking desk', 'Connect trains to airport hotels', 'Group coach requests via the branch'],
  },
  mice: {
    kicker: 'Events',
    title: 'MICE movements',
    lead: 'Meetings, incentives, conferences and exhibitions — flights, rooms and coaches under one coordinator.',
    points: ['Rooming lists and flight manifests', 'On-site desk at the venue city', 'Incentive trips with holiday packaging'],
  },
  corporate: {
    kicker: 'Business',
    title: 'Corporate travel',
    lead: 'Policy-aware booking for SMEs and enterprises: fare caps, GST invoices and a single billing desk.',
    points: ['Company profile and traveller roster', 'Monthly GST-ready statements', 'After-hours Aero chat for duty travellers'],
  },
}

export default function ExtraBar() {
  return (
    <nav className="extra-bar" aria-label="More travel services">
      {EXTRA_SERVICES.map((item, i) => (
        <span key={item.id} className="extra-bar__pair">
          {i > 0 && <span className="extra-bar__div" aria-hidden="true" />}
          <Link to={item.to} className="extra-bar__item">
            {item.icon}
            <span>{item.label}</span>
          </Link>
        </span>
      ))}
    </nav>
  )
}
