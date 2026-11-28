/* ---------------------------------------------------------------------------
   The three flags shown with the Acknowledgement of Country.
   Drawn as inline SVG so nothing is hot-linked and they stay crisp at any size.
   --------------------------------------------------------------------------- */

/** Points of an n-pointed star, as an SVG path. */
function starPath(cx, cy, points, outer, inner) {
  const step = Math.PI / points;
  let d = '';
  for (let i = 0; i < points * 2; i += 1) {
    const r = i % 2 === 0 ? outer : inner;
    const a = i * step - Math.PI / 2;
    d += `${i === 0 ? 'M' : 'L'}${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  }
  return `${d}Z`;
}

const BLUE = '#00247D';
const RED = '#CF142B';

export function AustralianFlag({ className = '' }) {
  // Southern Cross positions, scaled from the official 1:2 construction.
  const cross = [
    { x: 43.5, y: 25.5, r: 2.2, p: 7 },  // Alpha Crucis
    { x: 37.5, y: 14.25, r: 2.2, p: 7 }, // Beta Crucis
    { x: 43.5, y: 7.5, r: 2.2, p: 7 },   // Gamma Crucis
    { x: 49.5, y: 14.25, r: 2.2, p: 7 }, // Delta Crucis
    { x: 46.1, y: 18, r: 1.3, p: 5 },    // Epsilon Crucis
  ];

  return (
    <svg
      className={className}
      viewBox="0 0 60 30"
      role="img"
      aria-label="Flag of Australia"
    >
      <defs>
        <clipPath id="auCanton"><rect width="30" height="15" /></clipPath>
      </defs>

      <rect width="60" height="30" fill={BLUE} />

      {/* Union Jack in the canton */}
      <g clipPath="url(#auCanton)">
        <rect width="30" height="15" fill={BLUE} />
        <path d="M0,0 L30,15 M30,0 L0,15" stroke="#fff" strokeWidth="3" />
        <path d="M0,0 L30,15 M30,0 L0,15" stroke={RED} strokeWidth="1" />
        <path d="M15,0 V15 M0,7.5 H30" stroke="#fff" strokeWidth="5" />
        <path d="M15,0 V15 M0,7.5 H30" stroke={RED} strokeWidth="3" />
      </g>

      {/* Commonwealth Star */}
      <path d={starPath(15, 22.5, 7, 3.2, 1.4)} fill="#fff" />

      {/* Southern Cross */}
      {cross.map((s, i) => (
        <path key={i} d={starPath(s.x, s.y, s.p, s.r, s.r * 0.45)} fill="#fff" />
      ))}
    </svg>
  );
}

export function AboriginalFlag({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 60 40"
      role="img"
      aria-label="Aboriginal flag"
    >
      <rect width="60" height="20" fill="#000000" />
      <rect y="20" width="60" height="20" fill="#CC0000" />
      <circle cx="30" cy="20" r="9" fill="#FFFF00" />
    </svg>
  );
}

/** The dhari's fan of points, drawn as tapered spikes around a base. */
function dhariSpikes(cx, cy, count, outer, baseR, spreadDeg = 8) {
  const spikes = [];
  for (let i = 0; i < count; i += 1) {
    const a = (180 + (i * 180) / (count - 1)) * (Math.PI / 180);
    const half = (spreadDeg / 2) * (Math.PI / 180);
    const tip = [cx + outer * Math.cos(a), cy + outer * Math.sin(a)];
    const l = [cx + baseR * Math.cos(a - half), cy + baseR * Math.sin(a - half)];
    const r = [cx + baseR * Math.cos(a + half), cy + baseR * Math.sin(a + half)];
    spikes.push(
      `M${tip[0].toFixed(2)},${tip[1].toFixed(2)}L${l[0].toFixed(2)},${l[1].toFixed(2)}L${r[0].toFixed(2)},${r[1].toFixed(2)}Z`
    );
  }
  return spikes.join('');
}

export function TorresStraitFlag({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 60 40"
      role="img"
      aria-label="Torres Strait Islander flag"
    >
      <rect width="60" height="40" fill="#1B5CB4" />
      <rect width="60" height="6" fill="#00843D" />
      <rect y="34" width="60" height="6" fill="#00843D" />
      <rect y="6" width="60" height="1.4" fill="#000000" />
      <rect y="32.6" width="60" height="1.4" fill="#000000" />

      {/* Dhari (dancer's headdress) above a five-pointed star */}
      <g fill="#FFFFFF">
        <path d={dhariSpikes(30, 23.8, 9, 9.4, 3.4, 13)} />
        <path d="M18.6 21.6h22.8a1.6 1.6 0 0 1 1.5 2.1c-1.9 1.6-7 2.6-12.9 2.6s-11-1-12.9-2.6a1.6 1.6 0 0 1 1.5-2.1Z" />
        <path d={starPath(30, 29.2, 5, 3.9, 1.6)} />
      </g>
    </svg>
  );
}
