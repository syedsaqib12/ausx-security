import Link from 'next/link';
import Icon from '@/components/Icon';
import { StarField, TrustStrip, StatsBand, CtaBand, ServiceCard, ApproachSection, CommitmentsSection, CredentialBar } from '@/components/Sections';
import ServiceAreas from '@/components/ServiceAreas';
import { site, services, sectors, sectorsIntro, faqs } from '@/site.config';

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
            <p className="eyebrow" data-reveal>Australian owned. Victorian led.</p>

            <h1 className="hero__title" data-reveal style={{ '--reveal-delay': '90ms' }}>
              {/* The trailing space matters: the two spans are separate
                  lines on screen, but a screen reader and a copy-paste read
                  them as one string. */}
              <span>Victoria’s trusted </span>
              <span className="line-2">security partner.</span>
            </h1>

            <p className="lead hero__lead" data-reveal style={{ '--reveal-delay': '170ms' }}>
              {site.name} provides security solutions for businesses, properties,
              construction sites, retail spaces, shopping centres, buildings and events
              across {site.state} — security that is professional, practical and suited to
              the environment we are protecting.
            </p>

            <div className="hero__actions" data-reveal style={{ '--reveal-delay': '250ms' }}>
              <Link href="/contact/" className="btn btn--primary">
                Schedule a free on-site consultation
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
                src="/brand/officers-melbourne.webp"
                alt="Two AusX Security officers in branded jackets looking across the Yarra to the Melbourne skyline at dusk"
                width="1600"
                height="901"
                fetchPriority="high"
                decoding="async"
              />
              <div className="hero__badge">
                <Icon name="shield" size={24} />
                <div>
                  <strong>On the ground across Victoria</strong>
                  <small>Metropolitan Melbourne and regional Victoria, day, night and after hours</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero__fade" aria-hidden="true" />
      </section>

      <CredentialBar />
      <TrustStrip />
      <StatsBand />

      {/* ======================================================== SERVICES */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow" data-reveal>What we do</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
              Security that understands{' '}
              <span className="grad-text">your environment.</span>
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

      {/* ==================================================== COMMITMENTS */}
      <CommitmentsSection>
        <Link href="/about/" className="btn btn--ghost">
          More about us <span className="btn-arrow" aria-hidden="true">→</span>
        </Link>
      </CommitmentsSection>

      {/* ======================================================= APPROACH */}
      <ApproachSection />

      {/* ========================================================= SECTORS */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow" data-reveal>Industries we protect</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
              Different environments. Different risks.{' '}
              <span className="grad-text">Tailored protection.</span>
            </h2>
            <p className="lead" data-reveal style={{ '--reveal-delay': '140ms' }}>
              {sectorsIntro.teaser}
            </p>
          </div>

          <div className="grid grid-3">
            {sectors.slice(0, 6).map((s, i) => (
              <div className="sector" key={s.title} data-reveal style={{ '--reveal-delay': `${(i % 3) * 80}ms` }}>
                <h3 className="sector__title">
                  <span className="sector__icon"><Icon name={s.icon} size={17} /></span>
                  {s.title}
                </h3>
                <p className="sector__body">{s.body}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-32" data-reveal>
            <Link href="/sectors/" className="btn btn--ghost">
              All {sectors.length} industries <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <ServiceAreas />

      <CtaBand />

      {/* ============================================================= FAQ */}
      <section
        className="section"
        style={{ background: 'linear-gradient(180deg, var(--section-wash-soft), transparent)' }}
      >
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow" data-reveal>Questions</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>FAQs</h2>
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
    </>
  );
}
