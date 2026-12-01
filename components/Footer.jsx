import Link from 'next/link';
import { site, nav, services, licences, acknowledgement } from '@/site.config';
import Icon from './Icon';
import { AustralianFlag, AboriginalFlag, TorresStraitFlag } from './Flags';

const SOCIAL = [
  { key: 'linkedin', label: 'LinkedIn', glyph: 'in' },
  { key: 'facebook', label: 'Facebook', glyph: 'f' },
  { key: 'instagram', label: 'Instagram', glyph: 'ig' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__glow" aria-hidden="true" />

      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <img src="/brand/ausx-logo.png" alt={site.name} className="footer__logo" width="600" height="336" />
            <p className="footer__slogan">{site.tagline}</p>
            {/* Not the hero's sentence again: this one says who runs the
                company and where, which the hero does not. */}
            <p className="footer__blurb">
              Australian owned and {site.state}n led. Directly employed officers,
              licensed and insured, across metropolitan Melbourne and regional{' '}
              {site.state}.
            </p>
            {/* An icon that goes nowhere is worse than no icon. These
                appear the moment real URLs replace the '#' in site.config. */}
            {SOCIAL.some((x) => site.social[x.key] !== '#') && (
              <div className="footer__social">
                {SOCIAL.filter((x) => site.social[x.key] && site.social[x.key] !== '#').map((x) => (
                  <a
                    key={x.key}
                    href={site.social[x.key]}
                    aria-label={x.label}
                    className="footer__soc"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {x.glyph}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="footer__col">
            <h3 className="footer__h">Company</h3>
            <ul className="footer__list">
              {nav.map((n) => (
                <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__h">Services</h3>
            <ul className="footer__list">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/#${s.slug}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__h">Contact</h3>
            <ul className="footer__list footer__list--contact">
              <li><a href={site.phoneHref}><Icon name="phone" size={15} /> {site.phone}</a></li>
              <li><a href={site.mobileHref}><Icon name="concierge" size={15} /> {site.mobile}</a></li>
              <li>
                <a href={site.whatsapp} target="_blank" rel="noreferrer noopener">
                  <Icon name="whatsapp" size={15} /> WhatsApp
                </a>
              </li>
              <li><a href={`mailto:${site.email}`}><Icon name="mail" size={15} /> {site.email}</a></li>
              <li><span><Icon name="pin" size={15} /> {site.address}</span></li>
              <li><span><Icon name="clock" size={15} /> {site.hours}</span></li>
            </ul>
          </div>
        </div>

        {/* The proof layer every competitor site was missing. Each number is
            labelled, so a visitor can check either one with the regulator or
            with the ABR without guessing what they are looking at. */}
        <div className="footer__licences">
          <div className="footer__cred">
            <span className="footer__licences-label">Security Business Licence</span>
            <ul className="footer__licences-list">
              {licences.map((l) => (
                <li key={l.state}>
                  <strong>{l.state}</strong> {l.number}
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__cred">
            <span className="footer__licences-label">ABN</span>
            <ul className="footer__licences-list">
              <li><strong>{site.abn.replace(/^ABN\s*/, '')}</strong></li>
            </ul>
          </div>
        </div>

        <section className="ack" aria-labelledby="ack-heading">
          <div className="ack__body">
            <h2 className="ack__h" id="ack-heading">Acknowledgement of Country</h2>
            <p className="ack__text">
              {site.name} acknowledges the Traditional Custodians of the land we live and
              work on
              {acknowledgement.nations ? `, ${acknowledgement.nations},` : ','} and
              recognises their continuing connection to the land and waterways. We pay our
              respects to their Elders past, present and emerging, and extend that respect
              to all Aboriginal and Torres Strait Islander People.
            </p>
          </div>

          <ul className="ack__flags">
            <li><AustralianFlag className="ack__flag" /></li>
            <li><AboriginalFlag className="ack__flag" /></li>
            <li><TorresStraitFlag className="ack__flag" /></li>
          </ul>
        </section>

        <div className="footer__bottom">
          <p>© {year} {site.name}. All rights reserved.</p>
          <ul className="footer__legal">
            <li><Link href="/contact/">Privacy policy</Link></li>
            <li><Link href="/contact/">Terms &amp; conditions</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
