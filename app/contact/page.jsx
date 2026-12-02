import Icon from '@/components/Icon';
import ContactForm from '@/components/ContactForm';
import { PageHero } from '@/components/Sections';
import { site, licences, enquiryFaqs } from '@/site.config';

export const metadata = {
  title: 'Contact',
  description:
    'Tell us about the site. AusX Security keeps communication clear, expectations clear and our approach straightforward.',
};

const DETAILS = [
  { icon: 'phone', label: 'Phone', value: site.phone, href: site.phoneHref },
  // WhatsApp opens on the number AusX answers; the page does not print it.
  { icon: 'whatsapp', label: 'WhatsApp', value: 'Message us on WhatsApp', href: site.whatsapp, external: true },
  { icon: 'mail', label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { icon: 'pin', label: 'Office', value: site.address },
  // Not the hours line again — the strip at the top of every page and the
  // footer both carry that. What a contact page needs here is the area.
  { icon: 'route', label: 'Coverage', value: 'Metropolitan Melbourne and regional Victoria' },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us about the site."
        lead={`${site.name} is built for businesses and organisations that want a security company they can work with confidently. We keep communication clear, expectations clear and our approach straightforward.`}
      />

      <section className="section section--tight">
        <div className="container">
          <div className="formwrap">
            <div data-reveal="left">
              <ContactForm />
            </div>

            <div data-reveal="right">
              <p className="eyebrow">Direct lines</p>
              <h2 style={{ marginBottom: 28 }}>Or reach us the quick way</h2>

              <div className="grid" style={{ gap: 14 }}>
                {DETAILS.map((d) => (
                  <div className="cdetail" key={d.label}>
                    <span className="cdetail__icon"><Icon name={d.icon} size={19} /></span>
                    <div>
                      <div className="cdetail__label">{d.label}</div>
                      {d.href ? (
                        <a
                          className="cdetail__value"
                          href={d.href}
                          {...(d.external
                            ? { target: '_blank', rel: 'noreferrer noopener' }
                            : {})}
                        >
                          {d.value}
                        </a>
                      ) : (
                        <div className="cdetail__value">{d.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="panel mt-48" style={{ padding: '26px 24px' }}>
                <p className="eyebrow" style={{ marginBottom: 14 }}>Verify us first</p>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-dim)', marginBottom: 18 }}>
                  Check our licence with the regulator before engaging any security provider.
                  The number below is a placeholder until the live detail is supplied.
                </p>
                <div className="licgrid">
                  {licences.map((l) => (
                    <div className="licplate" key={l.state}>
                      <div className="licplate__state">{l.state}</div>
                      <div className="licplate__num">{l.number}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="hairline" />

      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow" data-reveal>Before you call</p>
            <h2 data-reveal style={{ '--reveal-delay': '70ms' }}>
              Before you send it
            </h2>
          </div>
          <div className="faq" data-reveal style={{ maxWidth: 860, marginInline: 'auto' }}>
            {enquiryFaqs.map((f) => (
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
