'use client';

import { useState } from 'react';
import { site, services, forms } from '@/site.config';
import Icon from './Icon';
import useSlowSend from './useSlowSend';

/**
 * Posts in the background to `forms.endpoint`, which relays it to AusX by
 * email. The visitor never leaves the page: a spinner on the button, then the
 * thank-you panel in place of the form.
 *
 * It used to submit the form the ordinary way, which handed the visitor to the
 * relay's own branded page before bouncing them back. Nobody should be shown
 * someone else's logo in the middle of sending an enquiry.
 *
 * `_captcha` is off because a captcha page cannot be shown from a background
 * request. The honeypot below does the spam work instead.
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
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const slow = useSlowSend(busy);
  const endpoint = forms?.endpoint || '';
  const ajax = endpoint.replace('formsubmit.co/', 'formsubmit.co/ajax/');


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (endpoint) {
      setBusy(true);
      setError('');

      /* Never wait forever. If the relay has not answered in 40 seconds the
         visitor is told, and has the email and the phone to fall back on. */
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 40000);
      try {
        const res = await fetch(ajax, {
          method: 'POST',
          body: new FormData(e.currentTarget),
          headers: { Accept: 'application/json' },
          signal: ctl.signal,
        });

        /* The relay answers HTTP 200 even when it has refused the submission:
           a form that has not been activated yet gets
           {"success":"false","message":"This form needs Activation..."}
           with a 200 status. Trusting the status alone showed visitors a thank
           you for enquiries that had gone nowhere. The body is what says
           whether it was delivered. */
        let data = null;
        try {
          data = await res.json();
        } catch {
          /* an unreadable body is a failure, not a success */
        }
        const delivered = res.ok && data && (data.success === true || data.success === 'true');
        if (!delivered) {
          console.warn('Form relay did not accept the submission:', data?.message || res.status);
          throw new Error(data?.message || String(res.status));
        }
        setSent(true);
      } catch {
        setError(
          `We could not send that just now. Please email ${site.email} or call ${site.phone}.`
        );
      } finally {
        clearTimeout(timer);
        setBusy(false);
      }
      return;
    }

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
    /* Two very different things to say. With the endpoint live the enquiry is
       actually gone, so this is a thank-you. Without one it is only a draft in
       the visitor's mail app, and the panel has to say so and hand them the
       text. */
    if (endpoint) {
      return (
        <div className="form sent" role="status">
          <span className="sent__mark" aria-hidden="true">
            <Icon name="check" size={30} />
          </span>
          <h3 className="sent__title">Thank you — your enquiry has been sent</h3>
          <p className="sent__body">
            Someone from our team will be in touch with you shortly to talk through
            your site and what it needs.
          </p>
          <p className="sent__sub">
            Need it sooner? Call <a href={site.phoneHref}>{site.phone}</a> — we answer
            around the clock.
          </p>
          <div className="sent__actions">
            <a className="btn btn--primary" href="/">
              Back to the site
              <span className="btn-arrow" aria-hidden="true">→</span>
            </a>
            <a className="btn btn--ghost" href="/services/">Explore services</a>
          </div>
        </div>
      );
    }

    return (
      <div className="form" role="status">
        <div className="svc__icon"><Icon name="check" size={26} /></div>
        <h3 style={{ marginBottom: 10 }}>One more step — press send</h3>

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
      </div>
    );
  }

  return (
    <form className="form" id="enquiry" onSubmit={handleSubmit}>
      {endpoint && (
        <>
          <input type="hidden" name="_subject" value="Security enquiry — AusX website" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="false" />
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

      {error && <p className="form__error" role="alert">{error}</p>}

      {slow && (
        <p className="form__hint" role="status">
          <Icon name="clock" size={14} />
          Still sending. This can take a few seconds, so please keep this page open.
        </p>
      )}

      <button type="submit" className="btn btn--primary" disabled={busy}>
        {busy ? (
          <>
            <span className="spinner" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            Send enquiry <span className="btn-arrow" aria-hidden="true">→</span>
          </>
        )}
      </button>

      <p className="form__note">
        Your details are used only to respond to this enquiry.
      </p>
    </form>
  );
}
