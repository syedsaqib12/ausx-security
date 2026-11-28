import Link from 'next/link';
import Icon from '@/components/Icon';
import { StarField, TrustStrip, StatsBand, CtaBand, UniformShowcase, ServiceCard } from '@/components/Sections';
import { site, about, services, sectors, process, faqs } from '@/site.config';

const WHY_ICONS = ['crowd', 'pin', 'shield', 'check'];

export default function HomePage() {
  return (
    <>
      {/* ============================================================ HERO */}
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <div className="hero__gradient" />
          <div className="grid-overlay" />
          <span className="hero__sweep" />
          <div className="hero__arc" />
          <div className="hero__arc hero__arc--2" />
        </div>
        <StarField />

        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="eyebrow" data-reveal>Security services across {site.state}</p>

            <h1 className="hero__title" data-reveal style={{ '--reveal-delay': '90ms' }}>
              <span>Your protection,</span>
              <span className="line-2">our command.</span>
            </h1>

            <p className="lead hero__lead" data-reveal style={{ '--reveal-delay': '170ms' }}>
              {site.name} provides security solutions for businesses, properties,
              construction sites, retail spaces, shopping centres, buildings and events
              across {site.state} — security that is professional, practical and suited to
              the environment we are protecting.
            </p>

            <div className="hero__actions" data-reveal style={{ '--reveal-delay': '250ms' }}>
              <Link href="/contact/" className="btn btn--primary">
                Talk to us about your site
                <span className="btn-arrow" aria-hidden="true">→</span>
              </Link>
              <Link href="/services/" className="btn btn--ghost">Explore services</Link>
            </div>

            <div className="hero__micro" data-reveal style={{ '--reveal-delay': '330ms' }}>
              <span><Icon name="check" size={15} /> Static officers and mobile patrols</span>
              <span><Icon name="check" size={15} /> Day, night and after hours</span>
              <span><Icon name="check" size={15} /> Arranged around your site</span>
            </div>
          </div>

          <div className="hero__visual" data-reveal="right" style={{ '--reveal-delay': '200ms' }}>
            <div className="hero__frame">
              <span className="hero__scan" aria-hidden="true" />
              <img
                src="/brand/uniform-jacket.jpg"
                alt="AusX Security uniform jacket, front and back, showing reflective striping and branding"
              />
              <div className="hero__badge">
                <Icon name="shield" size={24} />
                <div>
                  <strong>A visible presence, where it matters</strong>
                  <small>From an officer at the front entrance to a patrol checking a site after hours</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero__fade" aria-hidden="true" />
      </section>

      <TrustStrip />
      <StatsBand />

      {/* ======================================================== SERVICES */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow" data-reveal>What we do</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
              Every site has <span className="grad-text">something different to protect</span>
            </h2>
            <p className="lead" data-reveal style={{ '--reveal-delay': '140ms' }}>
              A workplace, a building, a retail store, a construction project, a shopping
              centre or a busy event. We look at the way a site operates, understand what
              support is required and provide security around that need.
            </p>
          </div>

          <div className="grid grid-3">
            {services.slice(0, 6).map((s, i) => (
              <ServiceCard
                key={s.slug}
                service={s}
                href={`/services/#${s.slug}`}
                delay={(i % 3) * 90}
              />
            ))}
          </div>

          <div className="text-center mt-32" data-reveal>
            <Link href="/services/" className="btn btn--ghost">
              All {services.length} services <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================= WHY US */}
      <section
        className="section"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(27,42,102,.16), transparent)' }}
      >
        <div className="container">
          <div className="section-head">
            <p className="eyebrow" data-reveal>Why AusX</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
              Security starts with <span className="grad-text">the people providing it</span>
            </h2>
          </div>

          <div className="grid grid-2">
            {about.sections.map((s, i) => (
              <div className="diff" key={s.title} data-reveal style={{ '--reveal-delay': `${(i % 2) * 90}ms` }}>
                <span className="diff__mark"><Icon name={WHY_ICONS[i]} size={18} /></span>
                <div>
                  <h3 className="diff__title">{s.title}</h3>
                  <p className="diff__body">{s.body[0]}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-32" data-reveal>
            <Link href="/about/" className="btn btn--ghost">
              More about us <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <UniformShowcase />

      {/* ======================================================== PROCESS */}
      <section className="section process">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow" data-reveal>How we work</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>Four steps, no guesswork</h2>
          </div>

          <div className="process__list" data-reveal="scale">
            {process.map((p) => (
              <div className="pstep" key={p.step}>
                <div className="pstep__num">{p.step}</div>
                <h3 className="pstep__title">{p.title}</h3>
                <p className="pstep__body">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= SECTORS */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow" data-reveal>Sectors we protect</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
              Different sites. <span className="grad-text">Different requirements.</span>
            </h2>
            <p className="lead" data-reveal style={{ '--reveal-delay': '140ms' }}>
              A construction site may need protection from unauthorised access and
              after-hours activity. A shopping centre may need a strong visible presence.
              A commercial building may require access control, monitoring and patrols.
            </p>
          </div>

          <div className="grid grid-3">
            {sectors.slice(0, 6).map((s, i) => (
              <div className="sector" key={s.title} data-reveal style={{ '--reveal-delay': `${(i % 3) * 80}ms` }}>
                <h3 className="sector__title"><span className="sector__dot" />{s.title}</h3>
                <p className="sector__body">{s.body}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-32" data-reveal>
            <Link href="/sectors/" className="btn btn--ghost">
              See all sectors <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================= FAQ */}
      <section
        className="section"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(27,42,102,.16), transparent)' }}
      >
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow" data-reveal>Questions</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>Answered plainly</h2>
          </div>

          <div className="faq" data-reveal style={{ maxWidth: 860, marginInline: 'auto' }}>
            {faqs.map((f) => (
              <details className="faq__item" key={f.q}>
                <summary className="faq__q">
                  {f.q}
                  <span className="faq__icon"><Icon name="plus" size={16} /></span>
                </summary>
                <div className="faq__a">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
