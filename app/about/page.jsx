import Icon from '@/components/Icon';
import { PageHero, CtaBand } from '@/components/Sections';
import { about, licences } from '@/site.config';

export const metadata = {
  title: 'About',
  description:
    'AusX Security delivers tailored security solutions for commercial properties, construction sites, retail environments and industrial facilities across metropolitan Melbourne and regional Victoria.',
};

export default function AboutPage() {
  const [vision, mission] = about.pillars;

  return (
    <>
      <PageHero eyebrow={about.eyebrow} title={about.title} lead={about.intro[0]} />

      {/* ------------------------------------------------------ who we are */}
      <section className="section section--tight">
        <div className="container narrow">
          {about.intro.slice(1).map((p, i) => (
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

      {/* ------------------------------------------------- the difference -- */}
      <section
        className="section"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(40, 61, 126,.18), transparent)' }}
      >
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow" data-reveal>{about.difference.eyebrow}</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
              We don’t just provide security.{' '}
              <span className="grad-text">We take responsibility for it.</span>
            </h2>
          </div>

          <div className="narrow">
            {about.difference.body.map((p, i) => (
              <p
                className="lead"
                key={p.slice(0, 28)}
                data-reveal
                style={{ '--reveal-delay': `${i * 60}ms`, marginBottom: 22 }}
              >
                {p}
              </p>
            ))}
            <p className="bigclaim" data-reveal>{about.difference.claim}</p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ vision + mission - */}
      <section className="section section--tight">
        <div className="container">
          <div className="grid grid-2" style={{ gap: 30 }}>
            {[vision, mission].map((pillar, i) => (
              <article
                className="pillar"
                key={pillar.eyebrow}
                data-reveal
                style={{ '--reveal-delay': `${i * 100}ms` }}
              >
                <span className="pillar__mark" aria-hidden="true">
                  <Icon name={pillar.icon} size={20} />
                </span>
                <p className="eyebrow">{pillar.eyebrow}</p>
                <h2 className="pillar__title">{pillar.title}</h2>
                {pillar.body.map((p) => (
                  <p className="pillar__body" key={p.slice(0, 28)}>{p}</p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ people & culture - */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow" data-reveal>{about.people.eyebrow}</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
              Stronger teams. Higher standards.{' '}
              <span className="grad-text">Better security.</span>
            </h2>
            <p className="lead" data-reveal style={{ '--reveal-delay': '140ms' }}>
              {about.people.body[0]}
            </p>
          </div>

          <div className="narrow">
            {about.people.body.slice(1).map((p, i) => (
              <p
                className="lead"
                key={p.slice(0, 28)}
                data-reveal
                style={{ '--reveal-delay': `${i * 60}ms`, marginBottom: 22 }}
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------ commitments in practice */}
      <section
        className="section"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(40, 61, 126,.18), transparent)' }}
      >
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow" data-reveal>{about.practice.eyebrow}</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
              Our standards are reflected in{' '}
              <span className="grad-text">how we operate.</span>
            </h2>
            <p className="lead" data-reveal style={{ '--reveal-delay': '140ms' }}>
              {about.practice.lead}
            </p>
          </div>

          <div className="grid grid-3">
            {about.practice.items.map((it, i) => (
              <article
                className="practice"
                key={it.n}
                data-reveal
                style={{ '--reveal-delay': `${(i % 3) * 80}ms` }}
              >
                <span className="practice__n" aria-hidden="true">{it.n}</span>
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

      {/* ------------------------------------------ commitment to every client */}
      <section className="section section--tight">
        <div className="container">
          <div className="standard" data-reveal="scale">
            <p className="eyebrow">{about.everyClient.eyebrow}</p>
            <h2>{about.everyClient.title}</h2>
            {about.everyClient.body.map((p) => (
              <p className="standard__body" key={p.slice(0, 28)}>{p}</p>
            ))}
            <p className="bigclaim bigclaim--tight">{about.everyClient.claim}</p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- compliance */}
      <section className="section section--tight">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow" data-reveal>Compliance</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
              Our licence number is{' '}
              <span className="grad-text">on this page</span>
            </h2>
            <p className="lead" data-reveal style={{ '--reveal-delay': '140ms' }}>
              Check it with the regulator before you engage any security provider — us
              included. A provider who will not give you the number is telling you
              something.
            </p>
          </div>

          <div className="licgrid" data-reveal style={{ maxWidth: 420, marginInline: 'auto' }}>
            {licences.map((l) => (
              <div className="licplate" key={l.state}>
                <div className="licplate__state">{l.state}</div>
                <div className="licplate__num">{l.number}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={about.closing.eyebrow}
        title={about.closing.title}
        body={about.closing.body}
      />
    </>
  );
}
