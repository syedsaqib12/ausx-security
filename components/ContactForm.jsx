'use client';

import { useState } from 'react';
import { site, services, forms } from '@/site.config';
import Icon from './Icon';
import useSlowSend from './useSlowSend';
import { sendForm } from './sendForm';
import {
  LIMITS, EMAIL_PATTERN, PhoneField, PostcodeField, SentClose,
  filtered, keepNameChars,
} from './FormFields';

/**
 * Posts the enquiry as JSON to forms.endpoint (public/send.php, which sends it
 * through Zoho ZeptoMail) and says truthfully whether it was delivered. The
 * visitor never leaves the page: a spinner on the button, then the
 * confirmation panel in place of the form. There is no mailto: fallback; if
 * the send fails the visitor is told and given the phone number and address.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const slow = useSlowSend(busy);
  const endpoint = forms?.endpoint || '/send.php';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');

    const result = await sendForm(endpoint, 'enquiry', e.currentTarget, { timeoutMs: 40000 });

    setBusy(false);
    if (result.ok) {
      setSent(true);
    } else {
      setError(
        `We could not send that just now. Please email ${site.email} or call ${site.phone}.`
      );
    }
  };

  if (sent) {
    return (
      <div className="form sent" role="status">
        <SentClose onClose={() => setSent(false)} />
        <span className="sent__mark" aria-hidden="true">
          <Icon name="check" size={30} />
        </span>
        <h3 className="sent__title">Thank you</h3>
        <p className="sent__body">
          Your inquiry has been sent. Someone will be in touch shortly.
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
    <form className="form" id="enquiry" onSubmit={handleSubmit}>
      {/* A bot fills every field it can find; a person never sees this one. */}
      <input type="text" name="_honey" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
      <div className="form__row">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input
            id="name" name="name" type="text" required placeholder="Jane Citizen" autoComplete="name"
            minLength={2} maxLength={LIMITS.name} title="Letters only"
            onChange={filtered(keepNameChars)}
          />
        </div>
        <div className="field">
          <label htmlFor="company">Company</label>
          <input
            id="company" name="company" type="text" placeholder="Company Pty Ltd" autoComplete="organization"
            maxLength={LIMITS.company}
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email" name="email" type="email" required placeholder="jane@company.com.au" autoComplete="email"
          maxLength={LIMITS.email} pattern={EMAIL_PATTERN} title="A valid email, like name@company.com.au"
        />
      </div>
      <PhoneField id="phone" label="Phone" />

      <div className="form__row">
        <div className="field">
          <label htmlFor="location">Site suburb</label>
          <input
            id="location" name="location" type="text" placeholder="e.g. Dandenong"
            maxLength={LIMITS.suburb} title="Letters only" onChange={filtered(keepNameChars)}
          />
        </div>
        <PostcodeField id="postcode" label="Site postcode" />
      </div>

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
        <label htmlFor="message">Tell us about the site</label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={LIMITS.message}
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
