import Link from 'next/link';
import Icon from '@/components/Icon';
import { PageHero, CtaBand } from '@/components/Sections';
import { sectors, sectorsIntro, services } from '@/site.config';

export const metadata = {
  title: 'Sectors',
  description:
    'Security for construction sites, retail, shopping centres, commercial and residential buildings, warehouses, vacant properties, events, education, healthcare and hospitality across Victoria.',
};

export default function SectorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries we protect"
        title={sectorsIntro.title}
        lead={sectorsIntro.lead}
      >
        <div className="hero__actions">
          <Link href="/contact/" className="btn btn--primary">
            Discuss your site <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
          <Link href="/services/" className="btn btn--ghost">See services</Link>
        </div>
      </PageHero>

      <section className="section section--tight">
        <div className="container">
          <div className="grid grid-3">
            {sectors.map((s, i) => (
              <div className="sector" key={s.title} data-reveal style={{ '--reveal-delay': `${(i % 3) * 80}ms` }}>
                <h3 className="sector__title">
                  <span className="sector__icon"><Icon name={s.icon} size={17} /></span>
                  {s.title}
                </h3>
                <p className="sector__body">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* services available to every sector */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow" data-reveal>Whatever the sector</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
              The same services, <span className="grad-text">arranged differently</span>
            </h2>
            <p className="lead" data-reveal style={{ '--reveal-delay': '140ms' }}>
              We look at what is happening at the site, where the risks are and what type of
              security support is required. Services are then arranged around the needs of
              the client rather than forcing every site into the same model.
            </p>
          </div>

          {/* Names and links only. The same twelve services are described in
              full on the services page, and repeating that copy here was the
              site reading as though it had been padded. */}
          <ul className="chips" data-reveal>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/#${s.slug}`} className="chip">
                  <Icon name={s.icon} size={16} />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>

          <div className="text-center mt-32" data-reveal>
            <Link href="/services/" className="btn btn--ghost">
              What each one involves{' '}
              <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Your site"
        title={sectorsIntro.closing.title}
        body={sectorsIntro.closing.body}
      />
    </>
  );
}
