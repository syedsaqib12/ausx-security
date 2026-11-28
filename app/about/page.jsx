import Icon from '@/components/Icon';
import { PageHero, StatsBand, CtaBand, UniformShowcase } from '@/components/Sections';
import { site, about, licences, process } from '@/site.config';

export const metadata = {
  title: 'About',
  description:
    'AusX Security provides security solutions for businesses, properties, construction sites, retail spaces, shopping centres, buildings and events across Victoria.',
};

export default function AboutPage() {
  const [first, second, third, fourth] = about.sections;

  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Security that is professional, practical and suited to the site."
        lead={about.intro}
      />

      <StatsBand />

      {/* ------------------------------------------- the right people ---- */}
      <section className="section section--tight">
        <div className="container">
          <div className="split">
            <div data-reveal="left">
              <p className="eyebrow">Our people</p>
              <h2>{first.title}</h2>
              {first.body.map((p) => (
                <p className="lead mt-32" key={p.slice(0, 24)} style={{ marginTop: 20 }}>{p}</p>
              ))}
            </div>

            <div className="split__media" data-reveal="right">
              <img
                src="/brand/uniform-polo.jpg"
                alt="AusX Security polo shirts, front and back, showing chest and sleeve branding"
              />
            </div>
          </div>
        </div>
      </section>

      <UniformShowcase
        eyebrow="On site"
        title="Professional, presentable, alert and respectful"
        lead="Our officers are often the first point of contact for visitors, customers, employees and contractors. The way they present and the way they handle a situation both matter."
      />

      {/* ------------------------------------- fits the site / visible ---- */}
      <section
        className="section"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(27,42,102,.16), transparent)' }}
      >
        <div className="container">
          <div className="grid grid-2" style={{ gap: 30 }}>
            {[second, third].map((s, i) => (
              <article
                className="panel abouthalf"
                key={s.title}
                data-reveal
                style={{ '--reveal-delay': `${i * 100}ms` }}
              >
                <span className="abouthalf__mark" aria-hidden="true">
                  <Icon name={i === 0 ? 'pin' : 'shield'} size={20} />
                </span>
                <h2 className="abouthalf__title">{s.title}</h2>
                {s.body.map((p) => (
                  <p className="abouthalf__body" key={p.slice(0, 24)}>{p}</p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------- how we work --- */}
      <section className="section process">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow" data-reveal>How we work</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
              Arranged around your site, <span className="grad-text">not around a template</span>
            </h2>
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

      {/* ------------------------------------------- one team, one standard */}
      <section className="section section--tight">
        <div className="container">
          <div className="standard" data-reveal="scale">
            <p className="eyebrow">Our standard</p>
            <h2>{fourth.title}</h2>
            {fourth.body.map((p) => (
              <p className="standard__body" key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ licences --- */}
      <section className="section section--tight">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow" data-reveal>Compliance</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
              Our licence number is <span className="grad-text">on this page</span>
            </h2>
            <p className="lead" data-reveal style={{ '--reveal-delay': '140ms' }}>
              Verify it with the regulator before you engage any security provider — us
              included. The number below is a placeholder until the live detail is supplied.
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
        eyebrow="Ready when you are"
        title={about.closing.title}
        body={about.closing.body}
      />
    </>
  );
}
