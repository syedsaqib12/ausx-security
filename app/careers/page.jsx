import Icon from '@/components/Icon';
import CareersForm from '@/components/CareersForm';
import { PageHero, CtaBand } from '@/components/Sections';
import { careers, site } from '@/site.config';

export const metadata = {
  title: 'Careers',
  description:
    'Expressions of interest for security officer roles across metropolitan Melbourne and regional Victoria: static guarding, mobile patrols, construction sites, retail, concierge, crowd control, events and security response.',
};

export default function CareersPage() {
  return (
    <>
      <PageHero eyebrow={careers.eyebrow} title={careers.title} lead={careers.lead}>
        <div className="hero__actions">
          <a href="#apply" className="btn btn--primary">
            Apply now <span className="btn-arrow" aria-hidden="true">→</span>
          </a>
          <a href="#requirements" className="btn btn--ghost">Minimum requirements</a>
        </div>
      </PageHero>

      {/* ------------------------------------------------------------ intro */}
      <section className="section section--tight">
        <div className="container narrow">
          {careers.intro.map((p, i) => (
            <p
              className="lead"
              key={p.slice(0, 28)}
              data-reveal
              style={{ '--reveal-delay': `${i * 70}ms`, marginBottom: 22 }}
            >
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------- why join -- */}
      <section
        className="section"
        style={{ background: 'linear-gradient(180deg, transparent, var(--section-wash), transparent)' }}
      >
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow" data-reveal>Working at AusX</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
              Why join{' '}
              <span className="grad-text">AusX Security?</span>
            </h2>
          </div>

          <div className="grid grid-2" style={{ gap: 24 }}>
            {careers.why.items.map((it, i) => (
              <article
                className="sector"
                key={it.title}
                data-reveal
                style={{ '--reveal-delay': `${(i % 2) * 90}ms` }}
              >
                <h3 className="sector__title">
                  <span className="sector__icon"><Icon name={it.icon} size={17} /></span>
                  {it.title}
                </h3>
                <p className="sector__body">{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ positions of interest */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow" data-reveal>Positions of interest</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
              We welcome expressions of interest for{' '}
              <span className="grad-text">these roles.</span>
            </h2>
          </div>

          <ul className="chips" data-reveal>
            {careers.roles.map((r) => (
              <li key={r}>
                <span className="chip">
                  <Icon name="shield" size={16} />
                  {r}
                </span>
              </li>
            ))}
          </ul>

          {/* The client's own qualifier, and an important one: these are
              expressions of interest, not advertised vacancies. */}
          <p
            className="text-center mt-32"
            data-reveal
            style={{ color: 'var(--text-faint)', fontSize: '.92rem' }}
          >
            {careers.rolesNote}
          </p>
        </div>
      </section>

      {/* ----------------------------------------------------- requirements */}
      <section
        className="section"
        id="requirements"
        style={{ background: 'linear-gradient(180deg, transparent, var(--section-wash), transparent)' }}
      >
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow" data-reveal>{careers.need.eyebrow}</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
              What you{' '}
              <span className="grad-text">will need.</span>
            </h2>
            <p className="lead" data-reveal style={{ '--reveal-delay': '140ms' }}>
              {careers.need.lead}
            </p>
          </div>

          <ul
            className="svc__points"
            data-reveal
            style={{ maxWidth: 760, marginInline: 'auto', textAlign: 'left' }}
          >
            {careers.need.items.map((it) => (
              <li key={it.slice(0, 24)}>
                <Icon name="check" size={15} /> {it}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ----------------------------------------------------------- apply */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow" data-reveal>{careers.closing.eyebrow}</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
              {careers.closing.title}
            </h2>
            <p className="lead" data-reveal style={{ '--reveal-delay': '140ms' }}>
              {careers.closing.body[0]}
            </p>
          </div>

          <div data-reveal style={{ maxWidth: 820, marginInline: 'auto' }}>
            <CareersForm />
          </div>

          <p
            className="text-center mt-32"
            data-reveal
            style={{ color: 'var(--text-faint)', fontSize: '.92rem' }}
          >
            Prefer email? Send your licence details and experience to{' '}
            <a href={`mailto:${site.email}`} style={{ color: 'var(--cyan)' }}>{site.email}</a>.
          </p>

          <p className="bigclaim" data-reveal style={{ marginTop: 48 }}>
            {careers.closing.claim}
          </p>
        </div>
      </section>

      <CtaBand
        eyebrow="Hiring a security provider instead?"
        title="We are taking on new sites as well as new officers."
        body={[
          'If you came here looking for security rather than a job, the quote and the site inspection work the same way: free, and with no obligation.',
        ]}
      />
    </>
  );
}
