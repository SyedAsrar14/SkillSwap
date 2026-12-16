export function Mark() {
  return <svg className="ss-mark" viewBox="0 0 40 40" aria-hidden="true">
    <path d="M5 19 13 11H32L26 5M35 21 27 29H8L14 35" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
}

const tiles = [
  [46, 60, -9, 'Code', 'M-5 -8l-8 8 8 8M5 -8l8 8-8 8M3 -12l-6 24'],
  [372, 36, 9, 'Design', 'M-12 -12 5 -7 11 4 4 11-7 5ZM-12 -12 0 0M-1 1a2 2 0 1 0 4 0 2 2 0 1 0-4 0ZM3 13l10-10'],
  [395, 244, -7, 'Music', 'M-6 7V-8l17-4V3M-6 7a4 3 0 1 1-8 0 4 3 0 1 1 8 0M11 3a4 3 0 1 1-8 0 4 3 0 1 1 8 0'],
  [73, 256, 8, 'Math', 'M-13 -6h12m-6-6V0M4 -6h10M-11 5l8 8m0-8-8 8M4 6h10M4 11h10'],
]

export function ExchangeArt() {
  return <svg className="ss-art" viewBox="-8 -10 468 350" aria-hidden="true">
    <defs>
      <linearGradient id="tile" x2="1" y2="1"><stop stopColor="var(--ss-violet)"/><stop offset=".75" stopColor="var(--ss-primary)"/></linearGradient>
      <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="currentColor" opacity=".22"/></pattern>
    </defs>
    <rect width="450" height="340" fill="url(#dots)"/>
    {[90, 132, 172].map(r => <circle key={r} cx="225" cy="160" r={r} fill="none" stroke="currentColor" opacity=".15"/>)}
    {tiles.map(([x,y,angle,label,d],i) => <g key={label}>
      <path className="ss-link" d={`M${x} ${y} Q225 ${y} 225 160`} stroke="currentColor" fill="none" strokeDasharray="5 6" strokeWidth="2" opacity=".55"/>
      <g transform={`translate(${x} ${y}) rotate(${angle})`}>
        <g className={'ss-tile tile-' + i}>
          <rect x="-35" y="-35" width="70" height="70" rx="18" fill="var(--ss-surface)" />
          <path d={d} stroke="currentColor" fill="none" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" transform="scale(1.22)"/>
        </g>
      </g>
    </g>)}
    <g className="ss-tile">
      <rect x="163" y="98" width="124" height="124" rx="36" fill="var(--ss-surface)" />
      <rect x="170" y="105" width="110" height="110" rx="30" fill="url(#tile)" />
      <g transform="translate(190 125) scale(1.75)" color="var(--ss-surface)"><svg width="40" height="40"><Mark /></svg></g>
    </g>
    {[[140,39],[312,270],[26,169],[408,128]].map(([x,y], i) => <path key={x} transform={`translate(${x} ${y}) scale(${i%2 ? .7 : 1})`} fill="currentColor" d="M0 -11Q1 0 11 0Q0 1 0 11Q-1 0 -11 0Q0 -1 0 -11"/>)}
  </svg>
}
