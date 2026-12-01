/* ---------------------------------------------------------------------------
   Bespoke artwork for each service line.

   Drawn as plain SVG geometry — no <defs>, no gradient ids — so the same scene
   can be rendered many times on a page without id collisions, and so it stays
   crisp at any size. Colours come from the brand palette.

   Deliberately NOT stock photography: licensed photos of other people's guards
   are the thing that makes competitor sites look generic.
   --------------------------------------------------------------------------- */

const CYAN = '#38CFFF';
const BLUE = '#1273E6';
const CHROME = '#C9D6E6';

/* shared backdrop: grid + horizon glow */
function Backdrop() {
  const cols = [];
  for (let x = 40; x < 400; x += 40) {
    cols.push(<line key={`v${x}`} x1={x} y1="0" x2={x} y2="250" stroke={CHROME} strokeWidth="0.5" opacity="0.07" />);
  }
  for (let y = 40; y < 250; y += 40) {
    cols.push(<line key={`h${y}`} x1="0" y1={y} x2="400" y2={y} stroke={CHROME} strokeWidth="0.5" opacity="0.07" />);
  }
  return (
    <g>
      <rect width="400" height="250" fill="#070E26" />
      <ellipse cx="200" cy="250" rx="220" ry="120" fill={BLUE} opacity="0.16" />
      <ellipse cx="310" cy="40" rx="130" ry="90" fill={CYAN} opacity="0.07" />
      {cols}
    </g>
  );
}

/* a person, used at a few sizes */
function Figure({ x, y, s = 1, o = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <circle cx="0" cy="-26" r="7.5" fill={CHROME} />
      <path d="M-9 -16h18l4 24h-7l-2 20h-8l-2-20h-7Z" fill={CHROME} />
    </g>
  );
}

const SCENES = {
  /* officer at a controlled entrance */
  'static-security': (
    <>
      <Backdrop />
      <rect x="40" y="70" width="150" height="150" fill={BLUE} opacity="0.14" />
      <rect x="40" y="70" width="150" height="150" fill="none" stroke={CYAN} strokeWidth="1.4" opacity="0.5" />
      <rect x="86" y="118" width="58" height="102" fill="#070E26" stroke={CYAN} strokeWidth="1.2" opacity="0.8" />
      <circle cx="134" cy="170" r="2.6" fill={CYAN} />
      <Figure x={248} y={196} s={1.5} />
      <path d="M248 118l26 11v18c0 16-11 27-26 33-15-6-26-17-26-33v-18Z" fill={CYAN} opacity="0.14" />
      <path d="M248 118l26 11v18c0 16-11 27-26 33-15-6-26-17-26-33v-18Z" fill="none" stroke={CYAN} strokeWidth="1.6" />
      <path d="m238 148 7 7 14-14" fill="none" stroke={CYAN} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="200" y1="220" x2="380" y2="220" stroke={CYAN} strokeWidth="1" opacity="0.4" />
    </>
  ),

  /* patrol route across waypoints */
  'mobile-patrol': (
    <>
      <Backdrop />
      <path
        d="M44 196C92 196 92 120 140 120s48 64 96 64 48-92 96-92"
        fill="none"
        stroke={CYAN}
        strokeWidth="2"
        strokeDasharray="9 7"
        opacity="0.75"
      />
      {[[44, 196], [140, 120], [236, 184], [332, 92]].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="12" fill={CYAN} opacity="0.12" />
          <circle cx={cx} cy={cy} r="5" fill="#070E26" stroke={CYAN} strokeWidth="1.8" />
        </g>
      ))}
      {/* patrol vehicle */}
      <g transform="translate(176 150)">
        <path d="M-32 8h64l-6-16-8-10H-20l-8 10Z" fill={BLUE} opacity="0.35" />
        <path d="M-32 8h64l-6-16-8-10H-20l-8 10Z" fill="none" stroke={CYAN} strokeWidth="1.6" />
        <rect x="-16" y="-16" width="32" height="4" rx="2" fill={CYAN} opacity="0.9" />
        <circle cx="-18" cy="10" r="6" fill="#070E26" stroke={CHROME} strokeWidth="1.6" />
        <circle cx="18" cy="10" r="6" fill="#070E26" stroke={CHROME} strokeWidth="1.6" />
      </g>
    </>
  ),

  /* camera, view cone, monitor wall */
  'cctv-installation': (
    <>
      <Backdrop />
      <path d="M104 92 330 44l-24 86-220 40Z" fill={CYAN} opacity="0.1" />
      <g transform="translate(74 72)">
        <rect x="-4" y="0" width="8" height="34" fill={CHROME} opacity="0.7" />
        <path d="M0 0 58 -14l7 25-58 14Z" fill={BLUE} opacity="0.5" />
        <path d="M0 0 58 -14l7 25-58 14Z" fill="none" stroke={CYAN} strokeWidth="1.6" />
        <circle cx="60" cy="0" r="5" fill={CYAN} />
      </g>
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={230 + (i % 2) * 70}
          y={150 + Math.floor(i / 2) * 48}
          width="58"
          height="38"
          rx="3"
          fill="#070E26"
          stroke={CYAN}
          strokeWidth="1.3"
          opacity={0.45 + i * 0.14}
        />
      ))}
      <line x1="230" y1="236" x2="358" y2="236" stroke={CYAN} strokeWidth="1" opacity="0.4" />
    </>
  ),

  /* crane, fence, hardhat */
  'construction-site-security': (
    <>
      <Backdrop />
      <path d="M96 210V62h8v148Z" fill={CHROME} opacity="0.55" />
      <path d="M60 62h210v8H60Z" fill={CHROME} opacity="0.55" />
      <path d="M100 70v26" stroke={CYAN} strokeWidth="1.4" opacity="0.7" />
      <path d="M240 70v44" stroke={CYAN} strokeWidth="1.4" opacity="0.7" />
      <rect x="226" y="114" width="28" height="22" fill={BLUE} opacity="0.5" stroke={CYAN} strokeWidth="1.3" />
      {/* fence */}
      {[...Array(9)].map((_, i) => (
        <line key={i} x1={40 + i * 40} y1="176" x2={40 + i * 40} y2="222" stroke={CYAN} strokeWidth="1.5" opacity="0.5" />
      ))}
      <line x1="40" y1="184" x2="360" y2="184" stroke={CYAN} strokeWidth="1.5" opacity="0.5" />
      <line x1="40" y1="214" x2="360" y2="214" stroke={CYAN} strokeWidth="1.5" opacity="0.5" />
      {/* hardhat */}
      <g transform="translate(316 150)">
        <path d="M-22 10h44" stroke={CYAN} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M-16 10V2a16 16 0 0 1 32 0v8" fill={CYAN} opacity="0.18" />
        <path d="M-16 10V2a16 16 0 0 1 32 0v8" fill="none" stroke={CYAN} strokeWidth="2.2" />
        <path d="M-5 -13v-5h10v5" fill="none" stroke={CYAN} strokeWidth="2" />
      </g>
    </>
  ),

  /* reception desk, visitor, door */
  'concierge-security': (
    <>
      <Backdrop />
      <rect x="258" y="52" width="92" height="168" fill={BLUE} opacity="0.16" stroke={CYAN} strokeWidth="1.3" />
      <line x1="304" y1="52" x2="304" y2="220" stroke={CYAN} strokeWidth="1" opacity="0.5" />
      <circle cx="296" cy="140" r="3" fill={CYAN} />
      <Figure x={212} y={198} s={1.25} o={0.75} />
      <path d="M52 158h130v62H52Z" fill={BLUE} opacity="0.3" />
      <path d="M52 158h130v62H52Z" fill="none" stroke={CYAN} strokeWidth="1.6" />
      <path d="M44 150h146v10H44Z" fill={CYAN} opacity="0.5" />
      <Figure x={118} y={150} s={1.15} />
      <rect x="140" y="128" width="30" height="20" rx="2" fill="#070E26" stroke={CYAN} strokeWidth="1.2" />
    </>
  ),

  /* mall block with storefronts and people */
  'shopping-centre-security': (
    <>
      <Backdrop />
      <path d="M48 96h304v124H48Z" fill={BLUE} opacity="0.16" />
      <path d="M48 96h304v124H48Z" fill="none" stroke={CYAN} strokeWidth="1.4" />
      <path d="M40 96 200 50l160 46Z" fill={CYAN} opacity="0.18" />
      <path d="M40 96 200 50l160 46" fill="none" stroke={CYAN} strokeWidth="1.6" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={72 + i * 72} y="130" width="48" height="56" rx="2" fill="#070E26" stroke={CYAN} strokeWidth="1.2" opacity="0.7" />
      ))}
      <line x1="48" y1="206" x2="352" y2="206" stroke={CYAN} strokeWidth="1" opacity="0.4" />
      {[96, 152, 236, 296].map((x, i) => (
        <Figure key={x} x={x} y={222} s={0.72} o={0.55 + i * 0.1} />
      ))}
    </>
  ),

  /* shop front and tag */
  'retail-security': (
    <>
      <Backdrop />
      <path d="M70 108h200v112H70Z" fill={BLUE} opacity="0.18" />
      <path d="M70 108h200v112H70Z" fill="none" stroke={CYAN} strokeWidth="1.5" />
      <path d="M60 108 84 66h172l24 42Z" fill={CYAN} opacity="0.16" />
      <path d="M60 108 84 66h172l24 42" fill="none" stroke={CYAN} strokeWidth="1.5" />
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={60 + i * 44} y1="108" x2={84 + i * 34.4} y2="66" stroke={CYAN} strokeWidth="0.9" opacity="0.35" />
      ))}
      <rect x="104" y="146" width="56" height="74" fill="#070E26" stroke={CYAN} strokeWidth="1.2" opacity="0.8" />
      <rect x="186" y="146" width="56" height="48" fill="#070E26" stroke={CYAN} strokeWidth="1.2" opacity="0.6" />
      {/* tag */}
      <g transform="translate(316 128) rotate(-18)">
        <path d="M-26 -26h26l30 30-26 26-30-30Z" fill={CYAN} opacity="0.16" />
        <path d="M-26 -26h26l30 30-26 26-30-30Z" fill="none" stroke={CYAN} strokeWidth="1.8" />
        <circle cx="-14" cy="-14" r="4.5" fill="none" stroke={CYAN} strokeWidth="1.8" />
      </g>
    </>
  ),

  /* barriers and directed crowd flow */
  'crowd-control': (
    <>
      <Backdrop />
      {[0, 1].map((r) => (
        <g key={r}>
          <line x1="60" y1={96 + r * 74} x2="250" y2={96 + r * 74} stroke={CYAN} strokeWidth="2.4" opacity="0.7" />
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={74 + i * 60} y1={96 + r * 74} x2={74 + i * 60} y2={120 + r * 74} stroke={CHROME} strokeWidth="1.8" opacity="0.5" />
          ))}
        </g>
      ))}
      <path d="M268 100h84M268 134h64M268 168h84" stroke={CYAN} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <path d="m344 92 12 8-12 8M324 126l12 8-12 8M344 160l12 8-12 8" fill="none" stroke={CYAN} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {[82, 122, 162, 202].map((x, i) => (
        <Figure key={x} x={x} y={222} s={0.78} o={0.5 + i * 0.12} />
      ))}
    </>
  ),

  /* tower with lit floors and an access point */
  'building-security': (
    <>
      <Backdrop />
      <path d="M120 44h132v176H120Z" fill={BLUE} opacity="0.18" />
      <path d="M120 44h132v176H120Z" fill="none" stroke={CYAN} strokeWidth="1.5" />
      {[...Array(5)].map((_, r) =>
        [...Array(4)].map((__, c) => (
          <rect
            key={`${r}-${c}`}
            x={134 + c * 30}
            y={60 + r * 30}
            width="18"
            height="18"
            fill={CYAN}
            opacity={[0.5, 0.14, 0.34, 0.1, 0.42, 0.18, 0.5, 0.12][(r * 4 + c) % 8]}
          />
        ))
      )}
      <rect x="166" y="190" width="40" height="30" fill="#070E26" stroke={CYAN} strokeWidth="1.4" />
      {/* access reader */}
      <g transform="translate(296 150)">
        <rect x="-16" y="-26" width="32" height="52" rx="5" fill="#070E26" stroke={CYAN} strokeWidth="1.6" />
        <rect x="-9" y="-18" width="18" height="12" rx="2" fill={CYAN} opacity="0.75" />
        <circle cx="0" cy="10" r="4.5" fill="none" stroke={CYAN} strokeWidth="1.6" />
        <path d="M24 -8a16 16 0 0 1 0 22M32 -16a26 26 0 0 1 0 38" fill="none" stroke={CYAN} strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />
      </g>
      <line x1="100" y1="220" x2="340" y2="220" stroke={CYAN} strokeWidth="1" opacity="0.4" />
    </>
  ),

  /* stage, lights, crowd */
  'event-security': (
    <>
      <Backdrop />
      <path d="M96 60h208v16H96Z" fill={CHROME} opacity="0.4" />
      {[128, 200, 272].map((x) => (
        <g key={x}>
          <path d={`M${x} 76 ${x - 34} 170h68Z`} fill={CYAN} opacity="0.12" />
          <circle cx={x} cy="80" r="6" fill={CYAN} opacity="0.9" />
        </g>
      ))}
      <path d="M118 150h164v34H118Z" fill={BLUE} opacity="0.4" />
      <path d="M118 150h164v34H118Z" fill="none" stroke={CYAN} strokeWidth="1.5" />
      {[70, 110, 150, 250, 290, 330].map((x, i) => (
        <Figure key={x} x={x} y={226} s={0.76} o={0.45 + (i % 3) * 0.16} />
      ))}
      <line x1="40" y1="224" x2="360" y2="224" stroke={CYAN} strokeWidth="1" opacity="0.35" />
    </>
  ),

  /* alarm beacon radiating, vehicle responding */
  'security-response': (
    <>
      <Backdrop />
      <g transform="translate(130 112)">
        {[26, 46, 66, 86].map((r, i) => (
          <circle key={r} cx="0" cy="0" r={r} fill="none" stroke={CYAN} strokeWidth="1.4" opacity={0.42 - i * 0.09} />
        ))}
        <path d="M-15 10a15 15 0 0 1 30 0Z" fill={CYAN} opacity="0.85" />
        <rect x="-18" y="10" width="36" height="7" rx="3" fill={CHROME} opacity="0.75" />
        <rect x="-3" y="-24" width="6" height="12" rx="3" fill={CYAN} />
      </g>
      <g transform="translate(300 182)">
        <path d="M-36 8h72l-7-18-9-11H-22l-9 11Z" fill={BLUE} opacity="0.4" />
        <path d="M-36 8h72l-7-18-9-11H-22l-9 11Z" fill="none" stroke={CYAN} strokeWidth="1.6" />
        <rect x="-18" y="-21" width="36" height="5" rx="2.5" fill={CYAN} />
        <circle cx="-20" cy="10" r="7" fill="#070E26" stroke={CHROME} strokeWidth="1.6" />
        <circle cx="20" cy="10" r="7" fill="#070E26" stroke={CHROME} strokeWidth="1.6" />
      </g>
      <path d="M196 150h58" stroke={CYAN} strokeWidth="2" strokeDasharray="7 6" opacity="0.6" />
      <path d="m246 143 10 7-10 7" fill="none" stroke={CYAN} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  'solar-powered-cctv': (
    <>
      <Backdrop />

      {/* sun, low and warm-free — the palette stays cyan */}
      <circle cx="320" cy="56" r="20" fill={CYAN} opacity="0.22" />
      <circle cx="320" cy="56" r="11" fill={CYAN} opacity="0.55" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
        const r = (a * Math.PI) / 180;
        return (
          <line
            key={a}
            x1={320 + Math.cos(r) * 26}
            y1={56 + Math.sin(r) * 26}
            x2={320 + Math.cos(r) * 34}
            y2={56 + Math.sin(r) * 34}
            stroke={CYAN}
            strokeWidth="1.6"
            opacity="0.5"
          />
        );
      })}

      {/* mast */}
      <rect x="130" y="92" width="7" height="126" fill={CHROME} opacity="0.65" />
      <path d="M118 218h31l6 14h-43Z" fill={CHROME} opacity="0.3" />

      {/* tilted panel, with its cells */}
      <g transform="translate(133 96)">
        <path d="M-6 0 86-24l10 30L4 30Z" fill={BLUE} opacity="0.55" />
        <path d="M-6 0 86-24l10 30L4 30Z" fill="none" stroke={CYAN} strokeWidth="1.8" />
        {[0, 1, 2].map((i) => (
          <line
            key={i}
            x1={18 + i * 25}
            y1={-6 - i * 6.5}
            x2={22 + i * 25}
            y2={24 - i * 6.5}
            stroke={CYAN}
            strokeWidth="1"
            opacity="0.55"
          />
        ))}
        <line x1="-1" y1="15" x2="91" y2="-9" stroke={CYAN} strokeWidth="1" opacity="0.4" />
      </g>

      {/* battery box on the mast */}
      <rect x="120" y="150" width="28" height="36" rx="3" fill="#070E26" stroke={CYAN} strokeWidth="1.4" opacity="0.85" />
      <rect x="126" y="174" width="16" height="6" fill={CYAN} opacity="0.8" />
      <rect x="126" y="165" width="16" height="6" fill={CYAN} opacity="0.5" />
      <rect x="126" y="156" width="16" height="6" fill={CYAN} opacity="0.25" />

      {/* camera on an arm, looking right */}
      <line x1="137" y1="112" x2="176" y2="112" stroke={CHROME} strokeWidth="4" opacity="0.65" />
      <g transform="translate(176 106)">
        <rect x="0" y="0" width="34" height="15" rx="3" fill={BLUE} opacity="0.6" />
        <rect x="0" y="0" width="34" height="15" rx="3" fill="none" stroke={CYAN} strokeWidth="1.5" />
        <circle cx="36" cy="7.5" r="4.5" fill={CYAN} />
      </g>

      {/* field of view */}
      <path d="M214 114 352 150l-8 44-130-72Z" fill={CYAN} opacity="0.09" />

      {/* what it is watching: a fenced, unpowered site */}
      <line x1="236" y1="214" x2="372" y2="214" stroke={CYAN} strokeWidth="1" opacity="0.35" />
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={248 + i * 30} y1="190" x2={248 + i * 30} y2="214" stroke={CHROME} strokeWidth="1.4" opacity="0.4" />
      ))}
      <line x1="244" y1="196" x2="376" y2="196" stroke={CHROME} strokeWidth="1.2" opacity="0.3" />
      <Figure x={286} y={176} s={0.72} o={0.5} />
    </>
  ),
};

export default function ServiceArt({ slug, className = '' }) {
  const scene = SCENES[slug];
  if (!scene) return null;
  return (
    <svg
      className={className}
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {scene}
    </svg>
  );
}
