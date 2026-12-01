import Icon from '@/components/Icon';
import CareersForm from '@/components/CareersForm';
import { PageHero, CtaBand } from '@/components/Sections';
import { careers, site } from '@/site.config';

export const metadata = {
  title: 'Careers',
  description:
    'Security officer roles across metropolitan Melbourne and regional Victoria. AusX Security employs its officers directly — static security, mobile patrol, construction, concierge, retail, crowd control and events.',
};

export default function CareersPage() {
  return (
    <>
      <PageHero eyebrow={careers.eyebrow} title={careers.title} lead={careers.lead}>
        <div className="hero__actions">
          <a href="#apply" className="btn btn--primary">
            Apply now <span className="btn-arrow" aria-hidden="true">→</span>
          </a>
          <a href="#requirements" className="btn btn--ghost">What you will need</a>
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

      {/* ------------------------------------------------- what we offer -- */}
      <section
        className="section"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(40, 61, 126,.18), transparent)' }}
      >
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow" data-reveal>{careers.why.eyebrow}</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
              What you can expect{' '}
              <span className="grad-text">from us.</span>
            </h2>
            <p className="lead" data-reveal style={{ '--reveal-delay': '140ms' }}>
              {careers.why.lead}
            </p>
          </div>

          <div className="grid grid-3">
            {careers.why.items.map((it, i) => (
              <article
                className="sector"
                key={it.title}
                data-reveal
                style={{ '--reveal-delay': `${(i % 3) * 80}ms` }}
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

      {/* ------------------------------------------------ roles + look for */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow" data-reveal>Roles we recruit for</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
              Eight kinds of shift.{' '}
              <span className="grad-text">One standard.</span>
            </h2>
          </div>

          <ul className="chips" data-reveal style={{ marginBottom: 56 }}>
            {careers.roles.map((r) => (
              <li key={r}>
                <span className="chip">
                  <Icon name="shield" size={16} />
                  {r}
                </span>
              </li>
            ))}
          </ul>

          <div className="standard" data-reveal="scale">
            <p className="eyebrow">{careers.looking.eyebrow}</p>
            <h2>{careers.looking.title}</h2>
            <p className="standard__body">{careers.looking.lead}</p>
            <ul className="svc__points" style={{ marginTop: 26, textAlign: 'left' }}>
              {careers.looking.items.map((it) => (
                <li key={it}>
                  <Icon name="check" size={15} /> {it}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------- requirements */}
      <section
        className="section"
        id="requirements"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(40, 61, 126,.18), transparent)' }}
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

          {/* Not .grid-2: that is auto-fit at 320px, which lands these four
              cards as a row of three and a lonely fourth. A 420px floor gives
              a 2x2 block on a desktop and one column on a phone. */}
          <div
            className="grid"
            style={{ gap: 24, gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))' }}
          >
            {careers.need.items.map((it, i) => (
              <article
                className="practice"
                key={it.title}
                data-reveal
                style={{ '--reveal-delay': `${(i % 2) * 90}ms` }}
              >
                <span className="practice__mark" aria-hidden="true">
                  <Icon name={it.icon} size={18} />
                </span>
                <h3 className="practice__title">{it.title}</h3>
                <p className="practice__body">{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- process */}
      <section className="section section--tight">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow" data-reveal>How it goes</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
              From application{' '}
              <span className="grad-text">to first shift.</span>
            </h2>
          </div>

          <ol className="rail">
            {careers.process.map((s, i) => (
              <li className="rstage" key={s.step} data-reveal style={{ '--reveal-delay': `${(i % 3) * 80}ms` }}>
                <div className="rstage__rail" aria-hidden="true">
                  <span className="rstage__dot">{s.step}</span>
                  <span className="rstage__line" />
                </div>
                <div className="rstage__body">
                  <h3 className="rstage__title">{s.title}</h3>
                  <p className="rstage__text">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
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
