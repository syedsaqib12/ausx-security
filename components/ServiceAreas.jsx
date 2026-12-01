'use client';

import { useState } from 'react';
import { serviceAreas } from '@/site.config';
import { VIC_PATH, VIC_VIEWBOX } from './victoria-outline';
import Icon from './Icon';

/**
 * The service-area section: the copy and the area cards on one side, a map of
 * Victoria on the other.
 *
 * The map is a drawn outline, not an embedded map service. That keeps the
 * section themeable, costs no third-party script or tile requests, and sends
 * no visitor's address to a tile server — the reference site loads Leaflet and
 * OpenStreetMap tiles to show the same four pins.
 *
 * Hovering or focusing a card lifts its pin, and hovering a pin lifts its
 * card. Most of the towns sit within about 40km of each other on the Hume
 * corridor, so at state scale their pins nearly touch; the link is what makes
 * them readable.
 */
export default function ServiceAreas() {
  const [active, setActive] = useState(null);
  const pins = serviceAreas.areas.filter((a) => a.pin !== false);

  return (
    <section className="section areas">
      <div className="areas__bg" aria-hidden="true">
        <div className="glow-orb" style={{ width: 520, height: 520, background: 'rgba(18,115,230,.16)', top: '-10%', right: '-180px' }} />
      </div>

      <div className="container areas__grid">
        <div className="areas__copy">
          <p className="eyebrow" data-reveal>{serviceAreas.eyebrow}</p>
          <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
            Local expertise.{' '}
            <span className="grad-text">Security across Victoria.</span>
          </h2>
          <p className="lead" data-reveal style={{ '--reveal-delay': '140ms' }}>
            {serviceAreas.lead}
          </p>

          <ul className="areagrid">
            {serviceAreas.areas.map((a, i) => (
              <li key={a.key}>
                <button
                  type="button"
                  className={`areacard${active === a.key ? ' is-active' : ''}`}
                  onMouseEnter={() => setActive(a.key)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(a.key)}
                  onBlur={() => setActive(null)}
                  aria-pressed={active === a.key}
                  data-reveal
                  style={{ '--reveal-delay': `${(i % 2) * 70}ms` }}
                >
                  <span className="areacard__head">
                    <Icon name="pin" size={16} />
                    {a.title}
                  </span>
                  <span className="areacard__body">{a.body}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="areas__map" data-reveal="right" style={{ '--reveal-delay': '120ms' }}>
          <div className="vicmap">
            <svg
              viewBox={VIC_VIEWBOX}
              className="vicmap__svg"
              role="img"
              aria-label="Map of Victoria showing the areas AusX Security covers"
            >
              <path className="vicmap__shape" d={VIC_PATH} />
              <path className="vicmap__edge" d={VIC_PATH} />

              {pins.map((a) => {
                const on = active === a.key;
                return (
                  <g
                    key={a.key}
                    className={`vicpin${on ? ' is-on' : ''}`}
                    onMouseEnter={() => setActive(a.key)}
                    onMouseLeave={() => setActive(null)}
                  >
                    <circle className="vicpin__halo" cx={a.x} cy={a.y} r="26" />
                    <circle className="vicpin__hit" cx={a.x} cy={a.y} r="20" />
                    <circle className="vicpin__dot" cx={a.x} cy={a.y} r="8" />
                  </g>
                );
              })}

              {pins.map((a) => {
                if (active !== a.key) return null;
                const flip = a.x > 620;
                return (
                  <g key={`${a.key}-label`} className="viclabel" aria-hidden="true">
                    <rect
                      x={flip ? a.x - 24 - a.title.length * 17 : a.x + 24}
                      y={a.y - 21}
                      width={a.title.length * 17 + 26}
                      height="42"
                      rx="10"
                    />
                    <text
                      x={flip ? a.x - 11 - a.title.length * 17 : a.x + 37}
                      y={a.y + 7}
                    >
                      {a.title}
                    </text>
                  </g>
                );
              })}
            </svg>

            <p className="vicmap__foot">
              <Icon name="pin" size={14} />
              Hover an area to find it on the map
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
