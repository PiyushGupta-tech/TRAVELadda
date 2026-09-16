export const AIRPORTS = [
  { code: 'DEL', city: 'New Delhi', name: 'Indira Gandhi Intl', country: 'India', lat: 28.5562, lng: 77.1000 },
  { code: 'BOM', city: 'Mumbai', name: 'Chhatrapati Shivaji Maharaj Intl', country: 'India', lat: 19.0896, lng: 72.8656 },
  { code: 'BLR', city: 'Bengaluru', name: 'Kempegowda Intl', country: 'India', lat: 13.1986, lng: 77.7066 },
  { code: 'MAA', city: 'Chennai', name: 'Chennai Intl', country: 'India', lat: 12.9941, lng: 80.1709 },
  { code: 'HYD', city: 'Hyderabad', name: 'Rajiv Gandhi Intl', country: 'India', lat: 17.2403, lng: 78.4294 },
  { code: 'CCU', city: 'Kolkata', name: 'Netaji Subhas Chandra Bose Intl', country: 'India', lat: 22.6547, lng: 88.4467 },
  { code: 'COK', city: 'Kochi', name: 'Cochin Intl', country: 'India', lat: 10.1520, lng: 76.4019 },
  { code: 'GOI', city: 'Goa', name: 'Manohar Intl', country: 'India', lat: 15.3800, lng: 73.8310 },
  { code: 'AMD', city: 'Ahmedabad', name: 'Sardar Vallabhbhai Patel Intl', country: 'India', lat: 23.0772, lng: 72.6347 },
  { code: 'PNQ', city: 'Pune', name: 'Pune Intl', country: 'India', lat: 18.5822, lng: 73.9197 },
  { code: 'JAI', city: 'Jaipur', name: 'Jaipur Intl', country: 'India', lat: 26.8242, lng: 75.8122 },
  { code: 'LKO', city: 'Lucknow', name: 'Chaudhary Charan Singh Intl', country: 'India', lat: 26.7606, lng: 80.8893 },
  { code: 'IXC', city: 'Chandigarh', name: 'Chandigarh Intl', country: 'India', lat: 30.6735, lng: 76.7885 },
  { code: 'TRV', city: 'Thiruvananthapuram', name: 'Trivandrum Intl', country: 'India', lat: 8.4821, lng: 76.9200 },
  { code: 'GAU', city: 'Guwahati', name: 'Lokpriya Gopinath Bordoloi Intl', country: 'India', lat: 26.1061, lng: 91.5859 },
  { code: 'PAT', city: 'Patna', name: 'Jay Prakash Narayan Intl', country: 'India', lat: 25.5913, lng: 85.0880 },
  { code: 'NAG', city: 'Nagpur', name: 'Dr. Babasaheb Ambedkar Intl', country: 'India', lat: 21.0922, lng: 79.0472 },
  { code: 'IXB', city: 'Bagdogra', name: 'Bagdogra Airport', country: 'India', lat: 26.6812, lng: 88.3286 },
  { code: 'IXE', city: 'Mangaluru', name: 'Mangalore Intl', country: 'India', lat: 12.9613, lng: 74.8901 },
  { code: 'ATQ', city: 'Amritsar', name: 'Sri Guru Ram Dass Jee Intl', country: 'India', lat: 31.7096, lng: 74.7973 },
  { code: 'VNS', city: 'Varanasi', name: 'Lal Bahadur Shastri Intl', country: 'India', lat: 25.4524, lng: 82.8593 },
  { code: 'UDR', city: 'Udaipur', name: 'Maharana Pratap Airport', country: 'India', lat: 24.6177, lng: 73.8961 },
  { code: 'SXR', city: 'Srinagar', name: 'Sheikh ul-Alam Intl', country: 'India', lat: 33.9871, lng: 74.7743 },
  { code: 'IXZ', city: 'Port Blair', name: 'Veer Savarkar Intl', country: 'India', lat: 11.6412, lng: 92.7297 },
  { code: 'BBI', city: 'Bhubaneswar', name: 'Biju Patnaik Intl', country: 'India', lat: 20.2444, lng: 85.8178 },
  { code: 'RPR', city: 'Raipur', name: 'Swami Vivekananda Airport', country: 'India', lat: 21.1804, lng: 81.7388 },
  { code: 'IXM', city: 'Madurai', name: 'Madurai Airport', country: 'India', lat: 9.8345, lng: 78.0934 },
  { code: 'IMF', city: 'Imphal', name: 'Bir Tikendrajit Intl', country: 'India', lat: 24.7600, lng: 93.8967 },
  { code: 'IXR', city: 'Ranchi', name: 'Birsa Munda Airport', country: 'India', lat: 23.3143, lng: 85.3217 },
  { code: 'CJB', city: 'Coimbatore', name: 'Coimbatore Intl', country: 'India', lat: 11.0300, lng: 77.0434 },
  { code: 'DXB', city: 'Dubai', name: 'Dubai Intl', country: 'UAE', lat: 25.2532, lng: 55.3657 },
  { code: 'AUH', city: 'Abu Dhabi', name: 'Abu Dhabi Intl', country: 'UAE', lat: 24.4330, lng: 54.6511 },
  { code: 'SHJ', city: 'Sharjah', name: 'Sharjah Intl', country: 'UAE', lat: 25.3286, lng: 55.5172 },
  { code: 'DOH', city: 'Doha', name: 'Hamad Intl', country: 'Qatar', lat: 25.2731, lng: 51.6081 },
  { code: 'MCT', city: 'Muscat', name: 'Muscat Intl', country: 'Oman', lat: 23.5933, lng: 58.2844 },
  { code: 'KWI', city: 'Kuwait City', name: 'Kuwait Intl', country: 'Kuwait', lat: 29.2266, lng: 47.9689 },
  { code: 'BAH', city: 'Bahrain', name: 'Bahrain Intl', country: 'Bahrain', lat: 26.2708, lng: 50.6336 },
  { code: 'RUH', city: 'Riyadh', name: 'King Khalid Intl', country: 'Saudi Arabia', lat: 24.9578, lng: 46.6989 },
  { code: 'JED', city: 'Jeddah', name: 'King Abdulaziz Intl', country: 'Saudi Arabia', lat: 21.6796, lng: 39.1565 },
  { code: 'LHR', city: 'London', name: 'Heathrow', country: 'United Kingdom', lat: 51.4700, lng: -0.4543 },
  { code: 'CDG', city: 'Paris', name: 'Charles de Gaulle', country: 'France', lat: 49.0097, lng: 2.5479 },
  { code: 'FRA', city: 'Frankfurt', name: 'Frankfurt Airport', country: 'Germany', lat: 50.0379, lng: 8.5622 },
  { code: 'AMS', city: 'Amsterdam', name: 'Schiphol', country: 'Netherlands', lat: 52.3105, lng: 4.7683 },
  { code: 'SIN', city: 'Singapore', name: 'Changi', country: 'Singapore', lat: 1.3644, lng: 103.9915 },
  { code: 'BKK', city: 'Bangkok', name: 'Suvarnabhumi', country: 'Thailand', lat: 13.6900, lng: 100.7501 },
  { code: 'KUL', city: 'Kuala Lumpur', name: 'Kuala Lumpur Intl', country: 'Malaysia', lat: 2.7456, lng: 101.7099 },
  { code: 'CMB', city: 'Colombo', name: 'Bandaranaike Intl', country: 'Sri Lanka', lat: 7.1808, lng: 79.8841 },
  { code: 'KTM', city: 'Kathmandu', name: 'Tribhuvan Intl', country: 'Nepal', lat: 27.6980, lng: 85.3591 },
  { code: 'DAC', city: 'Dhaka', name: 'Hazrat Shahjalal Intl', country: 'Bangladesh', lat: 23.8433, lng: 90.3978 },
  { code: 'MLE', city: 'Male', name: 'Velana Intl', country: 'Maldives', lat: 4.1918, lng: 73.5291 },
  { code: 'IST', city: 'Istanbul', name: 'Istanbul Airport', country: 'Turkey', lat: 41.2753, lng: 28.7519 },
  { code: 'JFK', city: 'New York', name: 'John F. Kennedy Intl', country: 'USA', lat: 40.6413, lng: -73.7781 },
  { code: 'SFO', city: 'San Francisco', name: 'San Francisco Intl', country: 'USA', lat: 37.6213, lng: -122.3790 },
  { code: 'LAX', city: 'Los Angeles', name: 'Los Angeles Intl', country: 'USA', lat: 33.9416, lng: -118.4085 },
  { code: 'YYZ', city: 'Toronto', name: 'Toronto Pearson Intl', country: 'Canada', lat: 43.6777, lng: -79.6248 },
  { code: 'SYD', city: 'Sydney', name: 'Sydney Kingsford Smith', country: 'Australia', lat: -33.9399, lng: 151.1753 },
  { code: 'MEL', city: 'Melbourne', name: 'Melbourne Airport', country: 'Australia', lat: -37.6690, lng: 144.8410 },
  { code: 'HKG', city: 'Hong Kong', name: 'Hong Kong Intl', country: 'Hong Kong', lat: 22.3080, lng: 113.9185 },
  { code: 'NRT', city: 'Tokyo', name: 'Narita Intl', country: 'Japan', lat: 35.7720, lng: 140.3929 },
  { code: 'ICN', city: 'Seoul', name: 'Incheon Intl', country: 'South Korea', lat: 37.4602, lng: 126.4407 },
  { code: 'ZRH', city: 'Zurich', name: 'Zurich Airport', country: 'Switzerland', lat: 47.4582, lng: 8.5555 },
  { code: 'FCO', city: 'Rome', name: 'Leonardo da Vinci', country: 'Italy', lat: 41.8003, lng: 12.2389 },
  { code: 'BCN', city: 'Barcelona', name: 'Barcelona-El Prat', country: 'Spain', lat: 41.2974, lng: 2.0833 },
]

export const CITIES = [
  ...AIRPORTS.map((a) => ({ id: a.code, name: a.city, extra: a.country, kind: 'air' })),
  { id: 'AGR', name: 'Agra', extra: 'Uttar Pradesh', kind: 'city' },
  { id: 'MANALI', name: 'Manali', extra: 'Himachal Pradesh', kind: 'city' },
  { id: 'SHIMLA', name: 'Shimla', extra: 'Himachal Pradesh', kind: 'city' },
  { id: 'OOTY', name: 'Ooty', extra: 'Tamil Nadu', kind: 'city' },
  { id: 'MUNNAR', name: 'Munnar', extra: 'Kerala', kind: 'city' },
  { id: 'PURI', name: 'Puri', extra: 'Odisha', kind: 'city' },
  { id: 'RISHIKESH', name: 'Rishikesh', extra: 'Uttarakhand', kind: 'city' },
  { id: 'ANDAMAN', name: 'Havelock', extra: 'Andaman', kind: 'city' },
]

export const AIRLINES = {
  '6E': { name: 'IndiGo', color: '#FF6A13' },
  AI: { name: 'Air India', color: '#DA0E29' },
  UK: { name: 'Vistara', color: '#4B0B6E' },
  QP: { name: 'Akasa Air', color: '#F37021' },
  SG: { name: 'SpiceJet', color: '#E31837' },
  EK: { name: 'Emirates', color: '#D71921' },
  QR: { name: 'Qatar Airways', color: '#5C0632' },
  EY: { name: 'Etihad', color: '#BD8B13' },
  FZ: { name: 'flydubai', color: '#EF3E33' },
  SV: { name: 'Saudia', color: '#006C35' },
  WY: { name: 'Oman Air', color: '#9F1C32' },
  SQ: { name: 'Singapore Airlines', color: '#F2C230' },
  LH: { name: 'Lufthansa', color: '#05164D' },
  BA: { name: 'British Airways', color: '#075AAA' },
  AF: { name: 'Air France', color: '#002157' },
  TK: { name: 'Turkish Airlines', color: '#C70A11' },
  UL: { name: 'SriLankan', color: '#0B1F8C' },
  TG: { name: 'Thai Airways', color: '#4B0B6E' },
  MH: { name: 'Malaysia Airlines', color: '#0033A0' },
  QF: { name: 'Qantas', color: '#E0001B' },
  UA: { name: 'United', color: '#002244' },
  AA: { name: 'American Airlines', color: '#C8102E' },
  KL: { name: 'KLM', color: '#00A1DE' },
}

const DOMESTIC = ['6E', 'AI', 'UK', 'QP', 'SG']
const GULF = ['EK', 'QR', 'EY', 'FZ', 'SV', 'WY', 'AI', '6E']
const LONGHAUL = ['AI', 'EK', 'QR', 'LH', 'BA', 'AF', 'TK', 'SQ', 'UA', 'AA', 'KL', 'QF']
const ASIA = ['AI', 'SQ', 'TG', 'MH', 'UL', '6E', 'UK']

export const COUNTRIES = [
  { id: 'IN', name: 'India', currency: 'INR', flag: '🇮🇳' },
  { id: 'AE', name: 'UAE', currency: 'AED', flag: '🇦🇪' },
  { id: 'US', name: 'USA', currency: 'USD', flag: '🇺🇸' },
  { id: 'GB', name: 'UK', currency: 'GBP', flag: '🇬🇧' },
  { id: 'SA', name: 'KSA', currency: 'SAR', flag: '🇸🇦' },
  { id: 'QA', name: 'Qatar', currency: 'QAR', flag: '🇶🇦' },
]

export const RATES = { INR: 1, AED: 0.044, USD: 0.012, GBP: 0.0094, SAR: 0.045, QAR: 0.044 }

export const OFFERS = [
  { id: 'SWADES', title: 'Domestic Tuesday', subtitle: 'Up to ₹5,000 off domestic flights every Tuesday', code: 'SWADES', save: 1500, type: 'flight', color: '#0b5cab' },
  { id: 'PARDES', title: 'International Thursday', subtitle: 'Up to ₹20,000 off international fares', code: 'PARDES', save: 4500, type: 'flight', color: '#7a1fa2' },
  { id: 'ZEROFEE', title: 'Zero convenience', subtitle: 'Zero convenience fee on Wednesday bookings', code: 'ZEROFEE', save: 599, type: 'flight', color: '#c62828' },
  { id: 'STAY75', title: 'Hotels up to 75% off', subtitle: 'Handpicked stays in 2,000+ cities', code: 'STAY75', save: 2200, type: 'hotel', color: '#00695c' },
  { id: 'HOLIDAY', title: 'Holiday bundles', subtitle: 'Flight + hotel packages from ₹12,999', code: 'BUNDLE12', save: 3000, type: 'holiday', color: '#ef6c00' },
  { id: 'VISAFAST', title: 'Visa in 48 hours', subtitle: 'Priority processing on selected countries', code: 'VISA48', save: 999, type: 'visa', color: '#1565c0' },
]

export const HOLIDAYS = [
  { id: 'dubai-5n', title: 'Dubai Highlights', place: 'Dubai', nights: 5, days: 6, price: 42999, rating: 4.7, tag: 'Bestseller', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80', includes: ['Return flights', '4★ hotel', 'Desert safari', 'Marina cruise', 'Airport transfers'], itinerary: ['Arrive & Marina walk', 'Burj Khalifa + Dubai Mall', 'Desert safari & BBQ', 'Abu Dhabi day trip', 'Global Village / JBR', 'Depart'] },
  { id: 'kerala-6n', title: 'Kerala Backwaters', place: 'Kochi · Munnar · Alleppey', nights: 6, days: 7, price: 28999, rating: 4.8, tag: 'Nature', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80', includes: ['Hotels + houseboat', 'Breakfast', 'Tea estate visit', 'Kathakali show', 'Private cab'], itinerary: ['Kochi heritage', 'Drive to Munnar', 'Tea gardens', 'Thekkady wildlife', 'Alleppey houseboat', 'Fort Kochi', 'Depart'] },
  { id: 'goa-4n', title: 'Goa Beach Escape', place: 'North & South Goa', nights: 4, days: 5, price: 18999, rating: 4.6, tag: 'Beach', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80', includes: ['4★ beach resort', 'Breakfast', 'Water sports', 'Sunset cruise'], itinerary: ['Calangute & Baga', 'Old Goa churches', 'South Goa beaches', 'Spice plantation', 'Depart'] },
  { id: 'bali-6n', title: 'Bali Soul Trip', place: 'Kuta · Ubud', nights: 6, days: 7, price: 54999, rating: 4.9, tag: 'Honeymoon', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80', includes: ['Flights', 'Boutique stays', 'Ubud temples', 'Nusa Penida', 'Spa credit'], itinerary: ['Kuta beach', 'Tanah Lot', 'Ubud & rice terraces', 'Nusa Penida', 'Uluwatu sunset', 'Leisure', 'Depart'] },
  { id: 'europe-9n', title: 'Paris · Swiss · Rome', place: 'Europe', nights: 9, days: 10, price: 149999, rating: 4.8, tag: 'Premium', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80', includes: ['Flights', '3★/4★ hotels', 'Eurail hops', 'City tours', 'Visa assistance'], itinerary: ['Paris landmarks', 'Louvre day', 'Geneva / Interlaken', 'Jungfrau region', 'Lucerne', 'Milan transfer', 'Rome classics', 'Vatican', 'Leisure', 'Depart'] },
  { id: 'maldives-4n', title: 'Maldives Overwater', place: 'North Male Atoll', nights: 4, days: 5, price: 89999, rating: 4.9, tag: 'Luxury', img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80', includes: ['Flights', 'Water villa', 'All meals', 'Snorkelling', 'Speedboat'], itinerary: ['Arrive villa', 'House reef', 'Sandbank picnic', 'Spa & sunset', 'Depart'] },
  { id: 'singapore-4n', title: 'Singapore Family', place: 'Singapore', nights: 4, days: 5, price: 46999, rating: 4.7, tag: 'Family', img: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80', includes: ['Flights', 'Hotel', 'Universal Studios', 'Gardens by the Bay', 'Sentosa'], itinerary: ['Marina Bay', 'Universal', 'Sentosa', 'Zoo / Bird Paradise', 'Depart'] },
  { id: 'rajasthan-7n', title: 'Royal Rajasthan', place: 'Jaipur · Jodhpur · Udaipur', nights: 7, days: 8, price: 32999, rating: 4.6, tag: 'Heritage', img: 'https://www.rajtourtravels.com/blog/wp-content/uploads/2025/12/Royal-Palaces-of-Rajasthan-You-Can-Still-Stay-In.jpg', includes: ['Heritage hotels', 'Breakfast', 'Fort tickets', 'Private cab'], itinerary: ['Jaipur palaces', 'Amber Fort', 'Pushkar', 'Jodhpur Mehrangarh', 'Jaisalmer dunes', 'Udaipur lake', 'City Palace', 'Depart'] },
]

export const VISAS = [
  { id: 'dubai', country: 'UAE (Dubai)', days: '14 / 30 / 60', price: 5499, time: '3–4 working days', docs: ['Passport', 'Photo', 'Ticket copy', 'Hotel voucher'] },
  { id: 'uk', country: 'United Kingdom', days: '6 months', price: 14999, time: '15 working days', docs: ['Passport', 'Bank statements', 'Itinerary', 'Cover letter'] },
  { id: 'schengen', country: 'Schengen', days: '15 / 30 / 90', price: 11999, time: '12–15 working days', docs: ['Passport', 'Travel insurance', 'Hotel', 'Funds proof'] },
  { id: 'usa', country: 'United States', days: 'B1/B2', price: 18500, time: 'Interview based', docs: ['DS-160', 'Passport', 'Photo', 'Appointment'] },
  { id: 'singapore', country: 'Singapore', days: '30 days', price: 3999, time: '3 working days', docs: ['Passport', 'Photo', 'Ticket', 'Hotel'] },
  { id: 'thailand', country: 'Thailand', days: '60 days', price: 2999, time: '4 working days', docs: ['Passport', 'Photo', 'Funds proof'] },
  { id: 'malaysia', country: 'Malaysia', days: '30 days', price: 2499, time: '3 working days', docs: ['Passport', 'Photo', 'Return ticket'] },
  { id: 'australia', country: 'Australia', days: 'Visitor', price: 12999, time: '10 working days', docs: ['Passport', 'Financials', 'Itinerary'] },
]

export const CRUISES = [
  { id: 'cordelia-goa', line: 'Cordelia', title: 'Mumbai–Goa Weekend', nights: 2, price: 18999, img: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1200&q=80' },
  { id: 'qatar-gulf', line: 'MSC', title: 'Gulf Explorer', nights: 5, price: 54999, img: 'https://images.unsplash.com/photo-1599640842225-85d111c60e6b?auto=format&fit=crop&w=1200&q=80' },
  { id: 'med-7', line: 'Costa', title: 'Western Mediterranean', nights: 7, price: 89999, img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80' },
  { id: 'alaska', line: 'Royal Pacific', title: 'Alaska Glacier', nights: 8, price: 129999, img: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80' },
]

export const FOREX = [
  { code: 'USD', name: 'US Dollar', buy: 86.10, sell: 87.45 },
  { code: 'EUR', name: 'Euro', buy: 93.20, sell: 95.10 },
  { code: 'GBP', name: 'British Pound', buy: 109.40, sell: 111.80 },
  { code: 'AED', name: 'UAE Dirham', buy: 23.35, sell: 23.95 },
  { code: 'SAR', name: 'Saudi Riyal', buy: 22.80, sell: 23.40 },
  { code: 'SGD', name: 'Singapore Dollar', buy: 64.10, sell: 65.70 },
  { code: 'THB', name: 'Thai Baht', buy: 2.42, sell: 2.58 },
  { code: 'AUD', name: 'Australian Dollar', buy: 56.20, sell: 57.90 },
]

export const HOTEL_NAMES = [
  'Grand Horizon', 'Palm Residency', 'Marina Bay Suites', 'Royal Orchid Inn', 'Lakeview Palace',
  'City Centre Hotel', 'The Sapphire', 'Amber Court', 'Skyline Heights', 'Coconut Grove Resort',
  'Heritage Haveli', 'Blue Wave', 'Summit Plaza', 'Lotus Boutique', 'Harbour Gate',
]

export const HOTEL_AMENITIES = ['Free Wi-Fi', 'Breakfast', 'Pool', 'Spa', 'Airport shuttle', 'Gym', 'Restaurant', 'Room service', 'Parking', 'AC']

export const BUS_OPERATORS = ['Vistara Travels', 'Orange Tours', 'SRS Travels', 'KPN', 'Neeta', 'Parveen', 'Kallada', 'VRL']
export const CAB_TYPES = [
  { id: 'hatch', name: 'Hatchback', seats: 4, fare: 12, img: 'car' },
  { id: 'sedan', name: 'Sedan', seats: 4, fare: 15, img: 'car' },
  { id: 'suv', name: 'SUV', seats: 6, fare: 19, img: 'car' },
  { id: 'innova', name: 'Innova Crysta', seats: 7, fare: 22, img: 'car' },
]
