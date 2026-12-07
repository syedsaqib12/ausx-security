import Link from 'next/link';
import { site, highlights, capabilities, approach, commitments, credentials } from '@/site.config';
import Icon from './Icon';
import ServiceArt from './ServiceArt';

/* ------------------------------------------------------------ service card --- */
/* One card, shared by the home page and the services page. */
export function ServiceCard({ service, href, delay = 0, showPoints = true, as = 'article' }) {
  const Tag = as;
  const inner = (
    <>
      <div className="svc__art">
        <span className="svc__artclip">
          <ServiceArt slug={service.slug} className="svc__artsvg" />
          <span className="svc__artfade" aria-hidden="true" />
        </span>
        <span className="svc__icon"><Icon name={service.icon} size={22} /></span>
      </div>

      <div className="svc__body">
        <h3 className="svc__title">{service.title}</h3>
        <p className="svc__short">{service.short}</p>
        {showPoints && (
          <ul className="svc__points">
            {service.points.map((p) => (
              <li key={p}><Icon name="check" size={14} /> {p}</li>
            ))}
          </ul>
        )}
        <div className="svc__foot">
          <span className="tlink">
            Read more <span className="btn-arrow" aria-hidden="true">→</span>
          </span>
        </div>
      </div>
    </>
  );

  const style = { '--reveal-delay': `${delay}ms` };

  if (Tag === 'a') {
    return (
      <a className="svc" href={href} data-reveal style={style}>{inner}</a>
    );
  }

  return (
    <Link className="svc" href={href} data-reveal style={style}>{inner}</Link>
  );
}

/* -------------------------------------------------- Southern Cross field --- */
/* Five stars, taken from the constellation in the logo. */
const CROSS = [
  { x: 72, y: 14, s: 7 },
  { x: 84, y: 30, s: 5 },
  { x: 66, y: 42, s: 8 },
  { x: 78, y: 58, s: 4 },
  { x: 88, y: 48, s: 3 },
];

export function StarField({ className = '' }) {
  return (
    <div className={`starfield ${className}`} aria-hidden="true">
      {CROSS.map((s, i) => (
        <span
          key={i}
          className="starfield__star"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.s,
            height: s.s,
            animationDelay: `${i * 0.45}s`,
          }}
        />
      ))}
    </div>
  );
}

/* -------------------------------------------------------------- page hero --- */
export function PageHero({ eyebrow, title, lead, children }) {
  return (
    <section className="pagehero">
      <div className="pagehero__bg" aria-hidden="true">
        <div className="glow-orb" style={{ width: 520, height: 520, background: 'var(--orb-blue)', top: '-180px', left: '-120px' }} />
        <div className="glow-orb" style={{ width: 460, height: 460, background: 'var(--orb-cyan)', top: '-120px', right: '-100px' }} />
        <div className="grid-overlay" />
      </div>
      <StarField className="starfield--hero" />

      <div className="container pagehero__inner">
        <p className="eyebrow" data-reveal>{eyebrow}</p>
        <h1 data-reveal style={{ '--reveal-delay': '80ms' }}>
          <span className="grad-text">{title}</span>
        </h1>
        {lead && (
          <p className="lead pagehero__lead" data-reveal style={{ '--reveal-delay': '160ms' }}>
            {lead}
          </p>
        )}
        {children && (
          <div className="pagehero__extra" data-reveal style={{ '--reveal-delay': '240ms' }}>
            {children}
          </div>
        )}
      </div>
      <div className="pagehero__fade" aria-hidden="true" />
    </section>
  );
}

/* ------------------------------------------------------- credential bar --- */
/* The licence number and the insurance cover, directly under the hero. This
   is the proof layer: a visitor can check the number with the regulator
   before they ring. */
export function CredentialBar() {
  return (
    <section className="creds" aria-labelledby="creds-heading">
      <div className="container">
        <div className="creds__head">
          <p className="eyebrow" data-reveal>Our credentials</p>
          <h2 className="creds__title" id="creds-heading" data-reveal style={{ '--reveal-delay': '70ms' }}>
            Licensed, insured and{' '}
            <span className="grad-text">registered.</span>
          </h2>
        </div>

        <div className="creds__inner">
          {credentials.map((c, i) => (
            <div
              className="cred"
              key={c.label}
              data-reveal
              style={{ '--reveal-delay': `${i * 110}ms` }}
            >
              <span className="cred__mark" aria-hidden="true">
                <Icon name={c.icon} size={19} />
              </span>
              {/* Label above the number: each figure gets its own heading, so
                  a visitor knows what they are reading before they read it. */}
              <span className="cred__text">
                <span className="cred__label">{c.label}</span>
                <span className="cred__value">{c.value}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ trust strip --- */
export function TrustStrip() {
  const items = [...capabilities, ...capabilities];
  return (
    <div className="trust">
      <div className="trust__track">
        {items.map((a, i) => (
          <span className="trust__item" key={i}>
            <Icon name="check" size={15} />
            {a}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------- highlights band --- */
/* Non-numeric: every line here comes from the client's own copy. */
export function StatsBand() {
  return (
    <section className="section section--tight stats">
      <div className="container">
        <div className="grid grid-4 stats__grid">
          {highlights.map((h, i) => (
            <div className="stat" key={h.label} data-reveal style={{ '--reveal-delay': `${i * 90}ms` }}>
              <span className="stat__rule" aria-hidden="true" />
              <div className="stat__label">{h.label}</div>
              <p className="stat__sub">{h.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- uniform showcase --- */

const UNIFORMS = [
  {
    src: '/brand/uniform-vest-sm.webp',
    alt: 'AusX Security hi-vis vest, front and back, with reflective striping and the "Your protection, our command" back print',
    title: 'Hi-vis site vest',
    body: 'Reflective striping and an ID card window, for construction sites and anywhere visibility matters.',
  },
  {
    src: '/brand/uniform-jacket-sm.webp',
    alt: 'AusX Security softshell jacket, front and back, with reflective striping',
    title: 'All-weather jacket',
    body: 'Hooded and striped front, back and sleeves — for after-hours patrols and outdoor posts.',
  },
  {
    src: '/brand/uniform-polo-sm.webp',
    alt: 'AusX Security polo shirt, front and back, with chest and sleeve branding',
    title: 'Corporate polo',
    body: 'Branded chest and sleeve, for concierge and front-of-house posts where presentation matters.',
  },
];

export function UniformShowcase({
  eyebrow = 'On site',
  title = 'Identifiable from across the car park',
  lead = 'Our team is expected to be professional, presentable, alert and respectful while carrying out their duties. Officers are often the first point of contact for visitors, customers, employees and contractors.',
}) {
  return (
    <section className="section uniforms">
      <div className="container">
        <div className="section-head section-head--center">
          <p className="eyebrow" data-reveal>{eyebrow}</p>
          <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>{title}</h2>
          <p className="lead" data-reveal style={{ '--reveal-delay': '140ms' }}>{lead}</p>
        </div>

        <div className="grid grid-3 uniforms__grid">
          {UNIFORMS.map((u, i) => (
            <figure
              className="uniform"
              key={u.title}
              data-reveal
              style={{ '--reveal-delay': `${i * 100}ms` }}
            >
              <div className="uniform__media">
                <img src={u.src} alt={u.alt} width="900" height="600" loading="lazy" decoding="async" />
                <span className="uniform__scan" aria-hidden="true" />
              </div>
              <figcaption className="uniform__cap">
                <h3 className="uniform__title">{u.title}</h3>
                <p className="uniform__body">{u.body}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- approach ----- */
/* Five stages on a vertical rail. `compact` shows only the opening paragraph
   of each stage, for the home page; the About page runs the full text. */
export function ApproachSection({ compact = false, children }) {
  return (
    <section className="section approach">
      <div className="approach__bg" aria-hidden="true">
        <div className="glow-orb" style={{ width: 460, height: 460, background: 'var(--orb-blue-soft)', top: '10%', left: '-160px' }} />
      </div>

      <div className="container">
        <div className="section-head section-head--center">
          <p className="eyebrow" data-reveal>{approach.eyebrow}</p>
          <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
            A structured approach.{' '}
            <span className="grad-text">Protection built around you.</span>
          </h2>
          {approach.intro.map((p, i) => (
            <p
              className="lead approach__intro"
              key={p.slice(0, 24)}
              data-reveal
              style={{ '--reveal-delay': `${140 + i * 70}ms` }}
            >
              {p}
            </p>
          ))}
        </div>

        <ol className="rail">
          {approach.stages.map((s, i) => (
            <li className="rstage" key={s.step} data-reveal style={{ '--reveal-delay': `${(i % 3) * 80}ms` }}>
              <div className="rstage__rail" aria-hidden="true">
                <span className="rstage__dot">
                  <Icon name={s.icon} size={17} />
                </span>
                <span className="rstage__line" />
              </div>

              <div className="rstage__body">
                <span className="rstage__step">Stage {s.step}</span>
                <h3 className="rstage__title">{s.title}</h3>
                <p className="rstage__text">{s.body[0]}</p>
                {!compact && s.body.length > 1 && (
                  <details className="more">
                    <summary className="more__btn">
                      <span className="more__show">Read more</span>
                      <span className="more__hide">Show less</span>
                    </summary>
                    <div className="more__body">
                      {s.body.slice(1).map((p) => (
                        <p className="rstage__text" key={p.slice(0, 24)}>{p}</p>
                      ))}
                    </div>
                  </details>
                )}
              </div>
            </li>
          ))}
        </ol>

        {children && <div className="text-center mt-48" data-reveal>{children}</div>}
      </div>
    </section>
  );
}

/* -------------------------------------------------------- commitments ----- */
/* The five operating commitments. Each card ends on the client's own
   one-line standard, set as a small plate so it reads as a promise. */
export function CommitmentsSection({ children }) {
  return (
    <section className="section commits">
      <div className="commits__bg" aria-hidden="true">
        <div className="glow-orb" style={{ width: 520, height: 520, background: 'var(--orb-cyan-soft)', top: '6%', right: '-180px' }} />
        <div className="grid-overlay" />
      </div>

      <div className="container">
        <div className="section-head section-head--center">
          <p className="eyebrow" data-reveal>{commitments.eyebrow}</p>
          <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
            What we <span className="grad-text">commit to</span>
          </h2>
          <p className="lead" data-reveal style={{ '--reveal-delay': '140ms' }}>{commitments.lead}</p>
        </div>

        <div className="commits__grid">
          {commitments.items.map((c, i) => (
            <article
              className={`commit${i === commitments.items.length - 1 ? ' commit--wide' : ''}`}
              key={c.title}
              data-reveal
              style={{ '--reveal-delay': `${(i % 2) * 90}ms` }}
            >
              <header className="commit__head">
                <span className="commit__mark" aria-hidden="true">
                  <Icon name={c.icon} size={20} />
                </span>
                <h3 className="commit__title">{c.title}</h3>
              </header>

              {/* The client's copy runs three or four paragraphs per
                  commitment. The first one carries the point; the rest wait
                  behind a disclosure so the page can be read at a glance and
                  still read in full. <details> keeps that working with no
                  JavaScript, and leaves the text in the HTML for search. */}
              <div className="commit__body">
                <p>{c.body[0]}</p>
                {c.body.length > 1 && (
                  <details className="more">
                    <summary className="more__btn">
                      <span className="more__show">Read more</span>
                      <span className="more__hide">Show less</span>
                    </summary>
                    <div className="more__body">
                      {c.body.slice(1).map((p) => (
                        <p key={p.slice(0, 28)}>{p}</p>
                      ))}
                    </div>
                  </details>
                )}
              </div>

              <p className="commit__tag">{c.tagline}</p>
            </article>
          ))}
        </div>

        {children && <div className="text-center mt-48" data-reveal>{children}</div>}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- CTA band --- */
/* The closing block on every page. Two actions, both landing on the enquiry
   form — a quote and a site inspection — because the competitor sites all
   stop at a single phone number. */
const CTA_BODY = [
  `Every property, business and operation has unique security requirements. At ${site.name}, we take the time to understand your environment, identify potential risks, and recommend practical security solutions tailored to your needs.`,
  'Whether you require ongoing security coverage, mobile patrols, construction site protection or CCTV solutions, our team is ready to help you take the next step.',
];

/* `body` takes a string or an array of paragraphs, so a page can pass its own
   closing copy without inheriting the default second paragraph. */
export function CtaBand({
  eyebrow = "Let's discuss your security needs",
  title = 'Better protection starts with understanding your site.',
  body = CTA_BODY,
}) {
  const paras = Array.isArray(body) ? body : [body];
  return (
    <section className="section ctaband">
      <div className="ctaband__bg" aria-hidden="true">
        <span className="ctaband__sweep" />
        <div className="grid-overlay" />
      </div>
      <div className="container">
        <div className="ctaband__inner" data-reveal="scale">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          {paras.map((p) => (
            <p className="lead ctaband__lead" key={p.slice(0, 28)}>{p}</p>
          ))}

          {/* The kicker that sat here said what the two buttons below it
              already say, on all four pages that use this band. */}
          <div className="ctaband__actions">
            <Link href="/contact/#enquiry" className="btn btn--primary">
              Get a free quote <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
            <Link href="/contact/#enquiry" className="btn btn--ghost">
              Book a free site inspection
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
