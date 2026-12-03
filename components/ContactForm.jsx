'use client';

import { useEffect, useState } from 'react';
import { site, services, forms } from '@/site.config';
import Icon from './Icon';

/**
 * Submits natively to `forms.endpoint`, which relays it to AusX by email, and
 * comes back to `?sent=1` — a static site has no server to thank anyone with,
 * so the thank-you is a state of this page.
 *
 * With no endpoint it falls back to opening the visitor's mail client and
 * showing the text with a copy button, because a `mailto:` sends nothing by
 * itself: it opens a draft the visitor still has to send, and on a device with
 * no mail app set up it does nothing at all.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [draft, setDraft] = useState('');
  const [copied, setCopied] = useState(false);
  const [next, setNext] = useState('');
  const endpoint = forms?.endpoint || '';

  /* Built at runtime so it follows whatever domain the site is on. */
  useEffect(() => {
    setNext(`${window.location.origin}${window.location.pathname}?sent=1`);
    if (new URLSearchParams(window.location.search).get('sent') === '1') {
      setSent(true);
    }
  }, []);

  const handleSubmit = (e) => {
    if (endpoint) return; // the browser posts it; nothing to intercept
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `Name: ${f.get('name')}`,
      `Company: ${f.get('company')}`,
      `Email: ${f.get('email')}`,
      `Phone: ${f.get('phone')}`,
      `Service: ${f.get('service')}`,
      `Site location: ${f.get('location')}`,
      '',
      'Details:',
      f.get('message'),
    ].join('\n');

    /* A mailto does not send anything — it asks the device to open a draft,
       and the visitor still has to press send. Where no mail app is set as
       the handler the browser does nothing at all, silently. The text goes on
       screen with a copy button so the enquiry is never simply lost. */
    setDraft(body);
    window.location.href =
      `mailto:${site.email}` +
      `?subject=${encodeURIComponent(`Security enquiry — ${f.get('company') || f.get('name')}`)}` +
      `&body=${encodeURIComponent(body)}`;

    setSent(true);
  };

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (sent) {
    return (
      <div className="form" role="status">
        <div className="svc__icon"><Icon name="check" size={26} /></div>
        <h3 style={{ marginBottom: 10 }}>
          {endpoint ? 'Enquiry sent' : 'One more step — press send'}
        </h3>
        {endpoint ? (
          <>
            <p style={{ color: 'var(--text-dim)' }}>
              Thank you — your enquiry is with us and we will be in touch. If it is
              urgent, call{' '}
              <a href={site.phoneHref} style={{ color: 'var(--cyan)' }}>{site.phone}</a>.
            </p>
            <a className="btn btn--ghost mt-32" href="/">
              Back to the site
            </a>
          </>
        ) : (
          <>
            <p style={{ color: 'var(--text-dim)' }}>
              Your mail app should have opened with this enquiry already written out,
              addressed to{' '}
              <a href={`mailto:${site.email}`} style={{ color: 'var(--cyan)' }}>{site.email}</a>.
              It is not sent until you press send there.
            </p>

            <p style={{ color: 'var(--text-dim)', marginTop: 14 }}>
              <strong>Nothing opened?</strong> That happens when the device has no mail app
              set up. Copy your enquiry below and send it to {site.email} yourself, or call{' '}
              <a href={site.phoneHref} style={{ color: 'var(--cyan)' }}>{site.phone}</a>.
            </p>

            <pre className="draftbox">{draft}</pre>

            <button type="button" className="btn btn--primary" onClick={copyDraft}>
              {copied ? 'Copied' : 'Copy my enquiry'}
              <span className="btn-arrow" aria-hidden="true">→</span>
            </button>
            <button className="btn btn--ghost mt-32" onClick={() => setSent(false)}>
              Back to the form
            </button>
          </>
        )}
      </div>
    );
  }

  return (
    <form
      className="form"
      id="enquiry"
      onSubmit={handleSubmit}
      {...(endpoint ? { action: endpoint, method: 'POST' } : {})}
    >
      {endpoint && (
        <>
          <input type="hidden" name="_subject" value="Security enquiry — AusX website" />
          <input type="hidden" name="_template" value="table" />
          {next && <input type="hidden" name="_next" value={next} />}
          <input type="text" name="_honey" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
        </>
      )}
      <div className="form__row">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" type="text" required placeholder="Jane Citizen" autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" type="text" placeholder="Company Pty Ltd" autoComplete="organization" />
        </div>
      </div>

      <div className="form__row">
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required placeholder="jane@company.com.au" autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="tel" placeholder="04xx xxx xxx" autoComplete="tel" />
        </div>
      </div>

      <div className="form__row">
        <div className="field">
          <label htmlFor="service">Service needed</label>
          <select id="service" name="service" defaultValue="">
            <option value="" disabled>Select a service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>{s.title}</option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="location">Site location</label>
          <input id="location" name="location" type="text" placeholder="Suburb or postcode" />
        </div>
      </div>

      <div className="field">
        <label htmlFor="message">Tell us about the site</label>
        <textarea
          id="message"
          name="message"
          required
          placeholder="Hours needed, current arrangement, what is going wrong, anything else that matters."
        />
      </div>

      <button type="submit" className="btn btn--primary">
        Send enquiry <span className="btn-arrow" aria-hidden="true">→</span>
      </button>

      <p className="form__note">
        Your details are used only to respond to this enquiry.
      </p>
    </form>
  );
}
