import Link from 'next/link';
import Icon from '@/components/Icon';
import ServiceArt from '@/components/ServiceArt';
import { PageHero, TrustStrip, CtaBand } from '@/components/Sections';
import { services, servicesIntro, servicesOutro, servicesClosing } from '@/site.config';

export const metadata = {
  title: 'Services',
  description:
    'Static security, mobile patrol, CCTV installation, solar-powered CCTV, construction site security, concierge, shopping centre, retail, crowd control, building and event security, and alarm and security response.',
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Security services" title="Every site has something different to protect." lead={servicesIntro}>
        <div className="hero__actions">
          <Link href="/contact/" className="btn btn--primary">
            Schedule a free on-site consultation{' '}
            <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
          <Link href="/sectors/" className="btn btn--ghost">Sectors we cover</Link>
        </div>
      </PageHero>

      <TrustStrip />

      {/* Jump links, not cards. Every one of these twelve is written out in
          full further down the page; a card grid up here put each title and
          a blurb on the page twice before the reader reached the real thing. */}
      <section className="section section--tight">
        <div className="container">
          <ul className="chips" data-reveal>
            {services.map((s) => (
              <li key={s.slug}>
                <a href={`#${s.slug}`} className="chip">
                  <Icon name={s.icon} size={16} />
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <hr className="hairline" />

      {/* detailed rows */}
      <section className="section">
        <div className="container">
          {services.map((s, i) => (
            <article className="svcrow" id={s.slug} key={s.slug}>
              <div data-reveal="left">
                <div className="svcrow__num">Service {String(i + 1).padStart(2, '0')}</div>
                <h2>{s.title}</h2>
                <p className="svcrow__body mt-32">{s.body}</p>
                <ul className="svc__points">
                  {s.points.map((p) => (
                    <li key={p} style={{ fontSize: '0.94rem' }}>
                      <Icon name="check" size={15} /> {p}
                    </li>
                  ))}
                </ul>
                {/* Only one service carries a closing line of its own; it is
                    set as a plate rather than another paragraph. */}
                {s.tag && <p className="svcrow__claim">{s.tag}.</p>}
                <Link href="/contact/" className="tlink">
                  Enquire about {s.title.toLowerCase()}
                  <span className="btn-arrow" aria-hidden="true">→</span>
                </Link>
              </div>

              <div className="svcrow__media" data-reveal="right">
                <ServiceArt slug={s.slug} className="svcrow__art" />
                <span className="svcrow__scan" aria-hidden="true" />
                <span className="svcrow__tag">
                  <Icon name={s.icon} size={15} /> {s.title}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* closing statement */}
      <section className="section section--tight">
        <div className="container">
          <div className="standard" data-reveal="scale">
            <p className="eyebrow">In short</p>
            <h2>{servicesOutro.title}</h2>
            <p className="standard__body">{servicesOutro.body}</p>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={servicesClosing.eyebrow}
        title={servicesClosing.title}
        body={servicesClosing.body}
      />
    </>
  );
}
