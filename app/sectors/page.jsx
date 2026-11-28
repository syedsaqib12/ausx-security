import Link from 'next/link';
import Icon from '@/components/Icon';
import { PageHero, StatsBand, CtaBand } from '@/components/Sections';
import { site, sectors, services } from '@/site.config';

export const metadata = {
  title: 'Sectors',
  description:
    'Construction sites, retail, shopping centres, commercial and residential buildings, warehouses, vacant properties, events and workplaces across Victoria.',
};

export default function SectorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Sectors"
        title="Every property has different requirements."
        lead="A construction site may need protection from unauthorised access and after-hours activity. A shopping centre may need a strong visible presence and support with customer safety. A commercial building may require access control, monitoring and regular patrols."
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
                <h3 className="sector__title"><span className="sector__dot" />{s.title}</h3>
                <p className="sector__body">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsBand />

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

          <div className="grid grid-4">
            {services.map((s, i) => (
              <Link
                href={`/services/#${s.slug}`}
                className="sector sector--link"
                key={s.slug}
                data-reveal
                style={{ '--reveal-delay': `${(i % 4) * 70}ms` }}
              >
                <h3 className="sector__title">
                  <span className="sector__icon"><Icon name={s.icon} size={17} /></span>
                  {s.title}
                </h3>
                <p className="sector__body">{s.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Your site"
        title="Not listed above? Tell us about it anyway."
        body={`${site.name} works with clients to put the right people in the right place, with clear responsibilities and a straightforward approach.`}
      />
    </>
  );
}
