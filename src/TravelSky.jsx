export default function TravelSky() {
  return (
    <div className="travel-sky" aria-hidden="true">
      <div className="sky-blur-layer" />
      <div className="sky-gloss" />
      <div className="sky-gloss sky-gloss-2" />
      <div className="sky-orb sky-orb-a" />
      <div className="sky-orb sky-orb-b" />
      <div className="sky-orb sky-orb-c" />
      <div className="sky-orb sky-orb-d" />
      <div className="sky-orb sky-orb-e" />
      <div className="cloud c1" />
      <div className="cloud c2" />
      <div className="cloud c3" />
      <div className="cloud c4" />
      <span className="star s1" />
      <span className="star s2" />
      <span className="star s3" />
      <span className="star s4" />
      <span className="star s5" />
      <span className="star s6" />
      <span className="star s7" />
      <span className="star s8" />
      <svg className="sky-svg" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="routeGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#9ec8ff" stopOpacity="0" />
            <stop offset="50%" stopColor="#d7ecff" stopOpacity="1" />
            <stop offset="100%" stopColor="#7eb6ff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="mapWash" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="#5b82ff" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#102a8a" stopOpacity="0" />
          </radialGradient>
          <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <ellipse cx="720" cy="330" rx="520" ry="210" fill="url(#mapWash)" />
        <g className="world-hint" fill="none" stroke="rgba(186,214,255,0.18)" strokeWidth="1.2">
          <path d="M180 300 C 260 240, 340 250, 420 310 S 520 390, 640 350 S 780 250, 900 290 S 1040 380, 1180 320 S 1300 250, 1400 280" />
          <path d="M160 380 C 300 340, 420 420, 560 390 S 760 300, 920 360 S 1120 430, 1320 370" />
        </g>
        <path className="route-line r1" d="M-80 420 C 180 310, 340 470, 560 300 S 900 90, 1180 230 S 1420 360, 1540 160" />
        <path className="route-line r2" d="M1540 430 C 1200 360, 980 500, 720 340 S 380 140, 120 250 S -40 380, -80 220" />
        <path className="route-line r3" d="M80 520 C 280 480, 420 560, 640 470 S 980 300, 1240 410 S 1400 500, 1500 440" />
        <g className="dest-label" transform="translate(200 348)">
          <circle className="pin" r="6" />
          <text x="14" y="5">Dubai</text>
        </g>
        <g className="dest-label" transform="translate(704 198)">
          <circle className="pin" r="6" />
          <text x="14" y="5">Paris</text>
        </g>
        <g className="dest-label" transform="translate(1164 216)">
          <circle className="pin" r="6" />
          <text x="14" y="5">Singapore</text>
        </g>
        <g className="dest-label" transform="translate(520 470)">
          <circle className="pin" r="5" />
          <text x="12" y="4">Goa</text>
        </g>
        <g className="plane p1" filter="url(#softGlow)">
          <path d="M0 0 l26 -7 7 3.5 -9 9 14 10 -5 2.2 -14 -7 -9 5.5z" fill="#f4f9ff" />
        </g>
        <g className="plane p2" filter="url(#softGlow)">
          <path d="M0 0 l26 -7 7 3.5 -9 9 14 10 -5 2.2 -14 -7 -9 5.5z" fill="#c5ddff" />
        </g>
        <g className="plane p3" filter="url(#softGlow)">
          <path d="M0 0 l22 -6 6 3 -8 8 12 9 -4 2 -12 -6 -8 5z" fill="#fff" />
        </g>
      </svg>
    </div>
  )
}
