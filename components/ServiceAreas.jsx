'use client';

import { useState } from 'react';
import { serviceAreas, site } from '@/site.config';
import Icon from './Icon';

/**
 * The service-area section: the copy and the area cards on one side, a Google
 * map on the other.
 *
 * The map is Google's own embed (the keyless `output=embed` form), so it needs
 * no API key and no script of ours. Picking an area card re-points the map at
 * that town; the default view holds the whole state.
 *
 * Google loads the frame, which means the frame can see the visitor the way
 * any Google Maps page would. That is the trade for a real, pannable map.
 */

/* Each area resolves to a plain place query. Google is good at these, and a
   query beats coordinates here because the label on the map then reads as the
   town's name rather than a dropped pin. */
function mapQuery(area) {
  if (!area) return { q: 'Victoria, Australia', z: 6 };
  if (area.key === 'regional') return { q: 'Victoria, Australia', z: 6 };
  if (area.key === 'melbourne') return { q: 'Melbourne, Victoria, Australia', z: 10 };
  return { q: `${area.title}, Victoria, Australia`, z: 12 };
}

export default function ServiceAreas() {
  const [active, setActive] = useState(null);
  const area = serviceAreas.areas.find((a) => a.key === active) || null;
  const { q, z } = mapQuery(area);
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=${z}&hl=en&output=embed`;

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
                  onClick={() => setActive(active === a.key ? null : a.key)}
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
          <div className="gmap">
            <iframe
              className="gmap__frame"
              title={`Map of ${q}`}
              src={src}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <p className="gmap__foot">
              <Icon name="pin" size={14} />
              {area ? `Showing ${area.title}` : `Head office: ${site.address}`}
              {area && (
                <button type="button" className="gmap__reset" onClick={() => setActive(null)}>
                  Show all of Victoria
                </button>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
