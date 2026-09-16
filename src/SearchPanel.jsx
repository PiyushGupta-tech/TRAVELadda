import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from './store'
import { AIRPORTS } from './data'
import { airportByCode, addDays, parseISODate, prettyDate, routeMeta, paxHeadline, cabinLabel, nightsBetween } from './utils'
import { Field, CityPicker, Calendar, TravellerPicker, TextCityPicker } from './Widgets'

const PRODUCTS = [
  { id: 'flights', label: 'Flights' },
  { id: 'hotels', label: 'Hotels' },
  { id: 'visa', label: 'Visa' },
  { id: 'holidays', label: 'Holidays' },
  { id: 'bus', label: 'Bus' },
  { id: 'cruise', label: 'Cruise' },
  { id: 'cabs', label: 'Cabs' },
]

const FARE_NOTES = {
  regular: 'Standard published fares. Change and cancel rules depend on the airline.',
  student: 'Student concession — carry a valid college ID at the airport.',
  senior: 'Senior citizen fare — government ID required for travellers 60+.',
  armed: 'Armed forces fare — serving or retired personnel with valid ID.',
}

const CITIES = [...new Set(AIRPORTS.map((a) => a.city))]
const CAB_SPOTS = [
  ...AIRPORTS.map((a) => `${a.city} Airport (${a.code})`),
  'Bandra West', 'Andheri East', 'Juhu', 'Colaba', 'Powai', 'Navi Mumbai', 'Worli',
  'Connaught Place', 'Aerocity', 'Gurgaon Cyber City', 'Noida Sector 18', 'Dwarka',
  'Koramangala', 'Whitefield', 'Indiranagar', 'MG Road Bengaluru', 'Electronic City',
  'T Nagar', 'OMR Chennai', 'Banjara Hills', 'Hitech City', 'Park Street Kolkata',
  'Calangute', 'Panaji', 'Fort Kochi', 'Jaipur Pink City', 'Pune Koregaon Park',
]

export default function SearchPanel({ compact = false }) {
  const { search, setSearch, notify } = useApp()
  const nav = useNavigate()
  const [open, setOpen] = useState(null)
  const [error, setError] = useState('')
  const from = airportByCode(search.from)
  const to = airportByCode(search.to)
  const route = routeMeta(search.from, search.to)
  const stayNights = search.trip === 'round' ? nightsBetween(search.depart, search.returnDate) : 0
  const bagLine = search.cabin === 'economy' ? '7 kg cabin · 15 kg check-in' : '7 kg cabin · 30 kg check-in'

  const close = () => setOpen(null)
  const patch = (p) => {
    setSearch(p)
    setError('')
  }

  const swap = (e) => {
    e.stopPropagation()
    patch({ from: search.to, to: search.from })
  }

  const run = () => {
    if (search.product === 'flights') {
      if (search.from === search.to) {
        setError('From and To cannot be the same city.')
        return
      }
      if (search.trip === 'round' && search.returnDate < search.depart) {
        setError('Return date must be after departure.')
        return
      }
      nav(`/flights?from=${search.from}&to=${search.to}&depart=${search.depart}&trip=${search.trip}&return=${search.returnDate}&adults=${search.adults}&children=${search.children}&infants=${search.infants}&cabin=${search.cabin}&special=${search.special}&nonstop=${search.nonstop ? '1' : '0'}`)
      return
    }
    if (search.product === 'hotels') {
      nav(`/hotels/results?city=${encodeURIComponent(search.hotelCity)}&in=${search.checkIn}&out=${search.checkOut}&rooms=${search.rooms}&guests=${search.guests}`)
      return
    }
    if (search.product === 'visa') {
      nav(`/visa?country=${search.visaCountry}`)
      return
    }
    if (search.product === 'holidays') nav('/holidays')
    if (search.product === 'bus') {
      if (search.busFrom === search.busTo) {
        setError('Boarding and dropping cities must differ.')
        return
      }
      nav(`/bus/results?from=${encodeURIComponent(search.busFrom)}&to=${encodeURIComponent(search.busTo)}&date=${search.busDate}`)
    }
    if (search.product === 'cruise') nav('/cruise')
    if (search.product === 'cabs') {
      if (!search.cabPickup || !search.cabDrop) {
        setError('Choose a pickup and drop location.')
        return
      }
      if (search.cabPickup.trim().toLowerCase() === search.cabDrop.trim().toLowerCase()) {
        setError('Pickup and drop must be different.')
        return
      }
      nav('/cabs')
      return
    }
  }

  return (
    <div className="search-card">
      {!compact && (
        <div className="search-tabs">
          {PRODUCTS.map((p) => (
            <button key={p.id} type="button" className={search.product === p.id ? 'on' : ''} onClick={() => patch({ product: p.id })}>
              {p.label}
            </button>
          ))}
        </div>
      )}

      {search.product === 'flights' && (
        <>
          <div className="trip-row">
            {[
              ['oneway', 'One way'],
              ['round', 'Round trip'],
              ['multi', 'Multi city'],
            ].map(([id, label]) => (
              <label className="radio" key={id}>
                <input type="radio" name="trip" checked={search.trip === id} onChange={() => patch({ trip: id, ...(id === 'round' && search.returnDate < search.depart ? { returnDate: addDays(search.depart, 7) } : {}) })} />
                {label}
              </label>
            ))}
            <label className="radio trip-extra">
              <input type="checkbox" checked={!!search.nonstop} onChange={() => patch({ nonstop: !search.nonstop })} />
              Non-stop only
            </label>
          </div>

          {search.trip !== 'multi' ? (
            <div className="ow-row">
              <div className="from-to">
                <Field
                  label="From"
                  value={from?.city || 'Select city'}
                  sub={`${from?.code || '—'}  ·  ${from?.name || 'Choose airport'}`}
                  hint={from ? `${from.country} · All terminals` : 'Search city or airport code'}
                  open={open === 'from'}
                  onClick={(v) => setOpen(v ? 'from' : null)}
                >
                  <CityPicker
                    value={search.from}
                    onChange={(code) => {
                      patch({ from: code })
                      close()
                    }}
                  />
                </Field>
                <button className="swap" type="button" aria-label="Swap cities" onClick={swap}>
                  ⇄
                </button>
                <Field
                  label="To"
                  value={to?.city || 'Select city'}
                  sub={`${to?.code || '—'}  ·  ${to?.name || 'Choose airport'}`}
                  hint={to ? `${to.country}${route ? ` · ~${route.duration}` : ''}` : 'Search city or airport code'}
                  open={open === 'to'}
                  onClick={(v) => setOpen(v ? 'to' : null)}
                >
                  <CityPicker
                    value={search.to}
                    onChange={(code) => {
                      patch({ to: code })
                      close()
                    }}
                  />
                </Field>
              </div>
              <Field
                label="Depart"
                value={parseISODate(search.depart).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                sub={prettyDate(search.depart)}
                hint={parseISODate(search.depart).toLocaleDateString('en-IN', { weekday: 'long' })}
                open={open === 'depart'}
                onClick={(v) => setOpen(v ? 'depart' : null)}
              >
                <Calendar
                  value={search.depart}
                  onChange={(iso) => {
                    patch({ depart: iso, returnDate: search.returnDate < iso ? addDays(iso, 3) : search.returnDate })
                    close()
                  }}
                />
              </Field>
              <Field
                label="Return"
                value={search.trip === 'round' ? parseISODate(search.returnDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : 'Add return'}
                sub={search.trip === 'round' ? prettyDate(search.returnDate) : 'Round trip is often cheaper'}
                hint={search.trip === 'round' ? `${stayNights} night${stayNights === 1 ? '' : 's'} stay` : 'Tap to add return date'}
                open={open === 'return'}
                onClick={(v) => {
                  if (v && search.trip !== 'round') patch({ trip: 'round' })
                  setOpen(v ? 'return' : null)
                }}
              >
                <Calendar
                  value={search.returnDate}
                  range
                  min={search.depart}
                  end={search.returnDate}
                  onChange={(iso) => {
                    patch({ returnDate: iso, trip: 'round' })
                    close()
                  }}
                />
              </Field>
              <Field
                label="Travellers & class"
                value={paxHeadline(search)}
                sub={cabinLabel(search.cabin)}
                hint={bagLine}
                open={open === 'pax'}
                onClick={(v) => setOpen(v ? 'pax' : null)}
              >
                <TravellerPicker
                  adults={search.adults}
                  children={search.children}
                  infants={search.infants}
                  cabin={search.cabin}
                  onChange={(p) => patch(p)}
                />
              </Field>
              <div className="field search-cta">
                <button className="btn-primary" type="button" onClick={run}>
                  Search
                </button>
                <span className="cta-note">400+ airlines</span>
              </div>
            </div>
          ) : (
            <div>
              {search.legs.map((leg, i) => (
                <div className="ow-row" key={i} style={{ marginBottom: 8 }}>
                  <Field label={`Flight ${i + 1} from`} value={airportByCode(leg.from)?.city} sub={leg.from} open={open === `l${i}f`} onClick={(v) => setOpen(v ? `l${i}f` : null)}>
                    <CityPicker value={leg.from} onChange={(code) => {
                      const legs = search.legs.map((l, idx) => (idx === i ? { ...l, from: code } : l))
                      patch({ legs })
                      close()
                    }} />
                  </Field>
                  <Field label="To" value={airportByCode(leg.to)?.city} sub={leg.to} open={open === `l${i}t`} onClick={(v) => setOpen(v ? `l${i}t` : null)}>
                    <CityPicker value={leg.to} onChange={(code) => {
                      const legs = search.legs.map((l, idx) => (idx === i ? { ...l, to: code } : l))
                      patch({ legs })
                      close()
                    }} />
                  </Field>
                  <Field label="Depart" value={leg.depart} open={open === `l${i}d`} onClick={(v) => setOpen(v ? `l${i}d` : null)}>
                    <Calendar value={leg.depart} onChange={(iso) => {
                      const legs = search.legs.map((l, idx) => (idx === i ? { ...l, depart: iso } : l))
                      patch({ legs })
                      close()
                    }} />
                  </Field>
                </div>
              ))}
              <div style={{ display: 'flex', gap: 8, margin: '8px 0' }}>
                {search.legs.length < 4 && (
                  <button type="button" className="btn-outline" onClick={() => patch({ legs: [...search.legs, { from: search.legs.at(-1).to, to: 'GOI', depart: addDays(search.legs.at(-1).depart, 3) }] })}>
                    + Add city
                  </button>
                )}
                {search.legs.length > 2 && (
                  <button type="button" className="btn-outline" onClick={() => patch({ legs: search.legs.slice(0, -1) })}>
                    Remove last
                  </button>
                )}
                <button className="btn-primary" type="button" onClick={() => {
                  const first = search.legs[0]
                  patch({ from: first.from, to: first.to, depart: first.depart })
                  nav(`/flights?from=${first.from}&to=${first.to}&depart=${first.depart}&trip=multi&adults=${search.adults}&cabin=${search.cabin}`)
                }}>
                  Search
                </button>
              </div>
            </div>
          )}
          <div className="search-extra">
            <div className="checks">
              {[
                ['regular', 'Regular fare'],
                ['student', 'Student'],
                ['senior', 'Senior citizen'],
                ['armed', 'Armed forces'],
              ].map(([id, label]) => (
                <label key={id}>
                  <input type="radio" name="special" checked={search.special === id} onChange={() => patch({ special: id })} />
                  {label}
                </label>
              ))}
            </div>
          </div>
          <p className="fare-note">{FARE_NOTES[search.special] || FARE_NOTES.regular}</p>
          {route && search.trip !== 'multi' && (
            <div className="search-summary">
              <b>{from?.code} → {to?.code}</b>
              <span>{route.domestic ? 'Domestic' : 'International'}</span>
              <span>{route.km.toLocaleString('en-IN')} km</span>
              <span>~{route.duration} flight time</span>
              <span>{from?.country} to {to?.country}</span>
              {search.nonstop && <span>Non-stop only</span>}
            </div>
          )}
        </>
      )}

      {search.product === 'hotels' && (
        <div className="ow-row">
          <Field label="Destination" value={search.hotelCity} sub="City or hotel area" open={open === 'hcity'} onClick={(v) => setOpen(v ? 'hcity' : null)}>
            <TextCityPicker value={search.hotelCity} options={CITIES} onChange={(v) => { patch({ hotelCity: v }); close() }} />
          </Field>
          <Field label="Check-in" value={parseISODate(search.checkIn).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} open={open === 'hin'} onClick={(v) => setOpen(v ? 'hin' : null)}>
            <Calendar value={search.checkIn} onChange={(iso) => { patch({ checkIn: iso, checkOut: search.checkOut <= iso ? addDays(iso, 1) : search.checkOut }); close() }} />
          </Field>
          <Field label="Check-out" value={parseISODate(search.checkOut).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} open={open === 'hout'} onClick={(v) => setOpen(v ? 'hout' : null)}>
            <Calendar value={search.checkOut} min={search.checkIn} onChange={(iso) => { patch({ checkOut: iso }); close() }} />
          </Field>
          <Field label="Rooms & guests" value={`${search.rooms} room`} sub={`${search.guests} guests`} open={open === 'hg'} onClick={(v) => setOpen(v ? 'hg' : null)}>
            <div className="popover trav">
              <div className="trav-row">
                <b>Rooms</b>
                <div className="stepper">
                  <button type="button" onClick={() => patch({ rooms: Math.max(1, search.rooms - 1) })}>−</button>
                  {search.rooms}
                  <button type="button" onClick={() => patch({ rooms: search.rooms + 1 })}>+</button>
                </div>
              </div>
              <div className="trav-row">
                <b>Guests</b>
                <div className="stepper">
                  <button type="button" onClick={() => patch({ guests: Math.max(1, search.guests - 1) })}>−</button>
                  {search.guests}
                  <button type="button" onClick={() => patch({ guests: search.guests + 1 })}>+</button>
                </div>
              </div>
            </div>
          </Field>
          <div className="field search-cta"><button className="btn-primary" type="button" onClick={run}>Search</button></div>
        </div>
      )}

      {search.product === 'visa' && (
        <div className="ow-row">
          <Field label="Nationality" value="Indian" sub="Passport country" />
          <Field label="Travelling to" value={{ dubai: 'UAE (Dubai)', uk: 'United Kingdom', schengen: 'Schengen', usa: 'United States', singapore: 'Singapore', thailand: 'Thailand', malaysia: 'Malaysia', australia: 'Australia' }[search.visaCountry] || search.visaCountry} open={open === 'visa'} onClick={(v) => setOpen(v ? 'visa' : null)}>
            <div className="popover">
              {[
                ['dubai', 'UAE (Dubai)'],
                ['uk', 'United Kingdom'],
                ['schengen', 'Schengen'],
                ['usa', 'United States'],
                ['singapore', 'Singapore'],
                ['thailand', 'Thailand'],
                ['malaysia', 'Malaysia'],
                ['australia', 'Australia'],
              ].map(([id, label]) => (
                <button key={id} type="button" className={`opt ${search.visaCountry === id ? 'on' : ''}`} onClick={() => { patch({ visaCountry: id }); close() }}><span><b>{label}</b></span></button>
              ))}
            </div>
          </Field>
          <div className="field search-cta"><button className="btn-primary" type="button" onClick={run}>Check visa</button></div>
        </div>
      )}

      {search.product === 'holidays' && (
        <div className="ow-row">
          <Field label="Going to" value={search.holidayCity || 'Worldwide'} sub="Pick a destination" open={open === 'hday'} onClick={(v) => setOpen(v ? 'hday' : null)}>
            <TextCityPicker
              value={search.holidayCity}
              options={['Dubai', 'Kerala', 'Goa', 'Bali', 'Europe', 'Maldives', 'Singapore', 'Rajasthan', ...CITIES]}
              onChange={(v) => { patch({ holidayCity: v }); close() }}
            />
          </Field>
          <div className="field search-cta"><button className="btn-primary" type="button" onClick={run}>Explore</button></div>
        </div>
      )}

      {search.product === 'bus' && (
        <div className="ow-row">
          <Field label="From" value={search.busFrom} open={open === 'bf'} onClick={(v) => setOpen(v ? 'bf' : null)}>
            <TextCityPicker value={search.busFrom} options={CITIES} onChange={(v) => { patch({ busFrom: v }); close() }} />
          </Field>
          <Field label="To" value={search.busTo} open={open === 'bt'} onClick={(v) => setOpen(v ? 'bt' : null)}>
            <TextCityPicker value={search.busTo} options={CITIES} onChange={(v) => { patch({ busTo: v }); close() }} />
          </Field>
          <Field label="Date" value={parseISODate(search.busDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} open={open === 'bd'} onClick={(v) => setOpen(v ? 'bd' : null)}>
            <Calendar value={search.busDate} onChange={(iso) => { patch({ busDate: iso }); close() }} />
          </Field>
          <div className="field search-cta"><button className="btn-primary" type="button" onClick={run}>Search buses</button></div>
        </div>
      )}

      {search.product === 'cruise' && (
        <div className="ow-row">
          <Field label="Sailing from" value={search.cruiseFrom || 'Mumbai'} open={open === 'crf'} onClick={(v) => setOpen(v ? 'crf' : null)}>
            <TextCityPicker value={search.cruiseFrom} options={['Mumbai', 'Goa', 'Kochi', 'Dubai', 'Singapore', 'Barcelona', 'Rome']} onChange={(v) => { patch({ cruiseFrom: v }); close() }} />
          </Field>
          <Field label="Cruise style" value={search.cruiseStyle || 'Ocean & coastal'} open={open === 'crs'} onClick={(v) => setOpen(v ? 'crs' : null)}>
            <TextCityPicker allowCustom={false} value={search.cruiseStyle} options={['Ocean & coastal', 'Gulf Explorer', 'Mediterranean', 'Alaska Glacier', 'Weekend Goa']} onChange={(v) => { patch({ cruiseStyle: v }); close() }} />
          </Field>
          <div className="field search-cta"><button className="btn-primary" type="button" onClick={run}>View sailings</button></div>
        </div>
      )}

      {search.product === 'cabs' && (
        <div className="ow-row">
          <div className="from-to">
            <Field
              label="Pickup"
              value={search.cabPickup}
              sub="City, airport or area"
              open={open === 'cp'}
              onClick={(v) => setOpen(v ? 'cp' : null)}
            >
              <TextCityPicker
                value={search.cabPickup}
                options={CAB_SPOTS}
                placeholder="Search pickup"
                onChange={(v) => { patch({ cabPickup: v }); close() }}
              />
            </Field>
            <button
              className="swap"
              type="button"
              aria-label="Swap pickup and drop"
              onClick={(e) => {
                e.stopPropagation()
                patch({ cabPickup: search.cabDrop, cabDrop: search.cabPickup })
              }}
            >
              ⇄
            </button>
            <Field
              label="Drop"
              value={search.cabDrop}
              sub="City, airport or area"
              open={open === 'cdrop'}
              onClick={(v) => setOpen(v ? 'cdrop' : null)}
            >
              <TextCityPicker
                value={search.cabDrop}
                options={CAB_SPOTS}
                placeholder="Search drop"
                onChange={(v) => { patch({ cabDrop: v }); close() }}
              />
            </Field>
          </div>
          <Field label="Date" value={parseISODate(search.cabDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} open={open === 'cd'} onClick={(v) => setOpen(v ? 'cd' : null)}>
            <Calendar value={search.cabDate} onChange={(iso) => { patch({ cabDate: iso }); close() }} />
          </Field>
          <div className="field search-cta"><button className="btn-primary" type="button" onClick={() => { notify('Showing cab options'); run() }}>Search cabs</button></div>
        </div>
      )}
      {error && <p className="err">{error}</p>}
    </div>
  )
}
