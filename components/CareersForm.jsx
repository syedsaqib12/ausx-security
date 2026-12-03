'use client';

import { useRef, useState } from 'react';
import { site, careers, forms } from '@/site.config';
import Icon from './Icon';
import useSlowSend from './useSlowSend';

/**
 * The application form.
 *
 * Fields are the client's supplied list, plus a cover letter.
 *
 * It posts to `forms.endpoint`, which relays the whole thing to AusX by email,
 * and the visitor never leaves the page: a spinner on the button, then the
 * thank-you panel in place of the form.
 *
 * The post is a real form submission aimed at a hidden iframe, not a fetch.
 * That is deliberate. A résumé and a cover letter have to travel with it, a
 * plain multipart POST is what carries files, and the relay does not document
 * file support on its background endpoint. Aiming the form at an iframe keeps
 * the multipart POST and keeps the page still.
 *
 * `_captcha` is off: a captcha page cannot be answered inside a hidden frame,
 * so leaving it on would stop every application. The honeypot does the spam
 * work instead.
 *
 * With `forms.endpoint` empty it falls back to opening the applicant's mail
 * client with every typed field written out, and shows the text with a copy
 * button — because a `mailto:` sends nothing by itself and cannot carry a file
 * at all. The form never pretends a file was uploaded when it was not.
 */

/* The relay accepts 10MB per submission, counting every file together — not
   per file. A résumé and a cover letter have to fit inside that between them,
   so the check is on the total, with a little headroom. */
const MAX_TOTAL_MB = 9;
const ACCEPT = '.pdf,.doc,.docx';
const ACTIVITIES = [
  'Guarding only',
  'Crowd control only',
  'Guarding and crowd control',
  'Other / not sure',
];
const EXPERIENCE = [
  'Less than 1 year',
  '1–2 years',
  '3–5 years',
  '5–10 years',
  'More than 10 years',
];
const AVAILABILITY = ['Days', 'Nights', 'Weekends'];

function fileLabel(file) {
  if (!file) return null;
  return `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`;
}

export default function CareersForm() {
  const [sent, setSent] = useState(false);
  const [attached, setAttached] = useState({ resume: null, cover: null });
  const [draft, setDraft] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const slow = useSlowSend(busy);
  const timer = useRef(null);
  const formRef = useRef(null);

  const endpoint = forms?.endpoint || '';
  const positions = careers.form?.positions || careers.roles;
  const inFlight = useRef(false);


  /* The frame fires load once when it mounts, empty, and again when the relay
     has answered the POST. Only the second one means anything. */
  const onFrameLoad = () => {
    if (!inFlight.current) return;
    inFlight.current = false;
    clearTimeout(timer.current);
    setBusy(false);
    setSent(true);
  };

  const onFile = (key) => (e) => {
    const file = e.target.files?.[0] || null;
    const other = key === 'resume' ? attached.cover : attached.resume;
    const total = (file?.size || 0) + (other?.size || 0);

    if (total > MAX_TOTAL_MB * 1024 * 1024) {
      const mb = (total / 1024 / 1024).toFixed(1);
      setError(
        `Those files come to ${mb}MB together, and the limit is ${MAX_TOTAL_MB}MB. ` +
          'Please attach smaller files, or send the larger one by email afterwards.'
      );
      e.target.value = '';
      setAttached((a) => ({ ...a, [key]: null }));
      return;
    }

    setError('');
    setAttached((a) => ({ ...a, [key]: file }));
  };

  const handleSubmit = async (e) => {
    /* With an endpoint the browser does the submitting, into the hidden frame:
       a native multipart POST is what carries the files. Nothing to intercept
       here beyond noting that one is on its way. */
    if (endpoint) {
      inFlight.current = true;
      setBusy(true);
      setError('');

      /* A résumé upload is slower than an enquiry, so this waits longer, but
         it does not wait forever. The frame cannot report a failure, so a
         silence of 90 seconds is treated as one, and the applicant is told
         plainly that it may not have arrived. */
      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        if (!inFlight.current) return;
        inFlight.current = false;
        setBusy(false);
        setError(
          `We could not confirm that your application arrived. Please email it to ${site.email} or call ${site.phone} so it is not lost.`
        );
      }, 90000);
      return;
    }

    e.preventDefault();
    setError('');
    const form = e.currentTarget;
    const f = new FormData(form);

    const availability = AVAILABILITY.filter((d) => f.getAll('availability').includes(d));

    // ------------------------------------------- no endpoint: mail client --
    const body = [
      `Full name: ${f.get('name')}`,
      `Email: ${f.get('email')}`,
      `Phone: ${f.get('phone')}`,
      `Suburb / location: ${f.get('suburb')}`,
      '',
      `Security licence number: ${f.get('licence')}`,
      `Licence expiry: ${f.get('expiry')}`,
      `Licence activities: ${f.get('activities')}`,
      '',
      `Preferred position: ${f.get('position')}`,
      `Years of security experience: ${f.get('experience')}`,
      `Availability: ${availability.join(', ') || '—'}`,
      '',
      'ATTACHMENTS — please attach these to this email before sending:',
      `  Resume: ${fileLabel(attached.resume) || 'not selected'}`,
      `  Cover letter: ${fileLabel(attached.cover) || 'not selected'}`,
      '',
      `Consent: ${f.get('consent') ? 'Given' : 'Not given'}`,
    ].join('\n');

    /* A mailto does not send anything. It asks the device to open a mail app
       with a draft, and the applicant still has to press send. If no mail app
       is set as the handler — common on a phone, and on any desktop that uses
       webmail only — the browser does nothing at all and the application is
       lost in silence. There is no API that reports whether that happened.

       So the draft is attempted, and then the text is put on screen with a
       copy button. Whatever the device did, the applicant still has their
       application and somewhere to send it. */
    setDraft(body);
    window.location.href =
      `mailto:${site.email}` +
      `?subject=${encodeURIComponent(`Security officer application — ${f.get('name')}`)}` +
      `&body=${encodeURIComponent(body)}`;

    setSent(true);
  };

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* Clipboard access can be refused outright; the text is on screen to
         select by hand either way. */
      setCopied(false);
    }
  };

  if (sent) {
    const names = [attached.resume, attached.cover].filter(Boolean).map((x) => x.name);

    /* With the endpoint live the application has actually gone, so this is a
       thank-you. Without one it is only a draft in the applicant's mail app,
       and the panel has to say so and hand them the text. */
    if (endpoint) {
      return (
        <div className="form sent" role="status">
          <span className="sent__mark" aria-hidden="true">
            <Icon name="check" size={30} />
          </span>
          <h3 className="sent__title">Thank you — your application has been sent</h3>
          <p className="sent__body">
            One of our recruiters will be with you shortly. They will review your
            details and get in touch about suitable roles.
          </p>
          <p className="sent__sub">
            Something to add? Email{' '}
            <a href={`mailto:${site.email}`}>{site.email}</a> or call{' '}
            <a href={site.phoneHref}>{site.phone}</a>.
          </p>
          <div className="sent__actions">
            <a className="btn btn--primary" href="/">
              Back to the site
              <span className="btn-arrow" aria-hidden="true">→</span>
            </a>
            <a className="btn btn--ghost" href="/careers/">Careers at AusX</a>
          </div>
        </div>
      );
    }

    return (
      <div className="form" role="status">
        <div className="svc__icon"><Icon name="check" size={26} /></div>
        <h3 style={{ marginBottom: 10 }}>One more step — press send</h3>
        <p style={{ color: 'var(--text-dim)' }}>
          Your mail app should have opened with this application already written out,
          addressed to{' '}
          <a href={`mailto:${site.email}`} style={{ color: 'var(--cyan)' }}>
            {site.email}
          </a>
          . It is not sent until you press send there.
          {names.length ? (
            <>
              {' '}
              <strong style={{ color: 'var(--cyan)' }}>
                Attach {names.join(' and ')} before you do
              </strong>{' '}
              — a web page cannot put a file into your email for you.
            </>
          ) : null}
        </p>

        <p style={{ color: 'var(--text-dim)', marginTop: 14 }}>
          <strong>Nothing opened?</strong> That happens when the device has no mail app
          set up. Copy your application below and send it to {site.email} yourself, or
          call <a href={site.phoneHref} style={{ color: 'var(--cyan)' }}>{site.phone}</a>.
        </p>

        <pre className="draftbox">{draft}</pre>

        <button type="button" className="btn btn--primary" onClick={copyDraft}>
          {copied ? 'Copied' : 'Copy my application'}
          <span className="btn-arrow" aria-hidden="true">→</span>
        </button>
        <button className="btn btn--ghost mt-32" onClick={() => setSent(false)}>
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form
      className="form"
      id="apply"
      onSubmit={handleSubmit}
      ref={formRef}
      {...(endpoint
        ? {
            action: endpoint,
            method: 'POST',
            encType: 'multipart/form-data',
            target: 'ausx-apply',
          }
        : {})}
    >
      {endpoint && (
        <>
          <input type="hidden" name="_subject" value="Security officer application — AusX website" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="false" />
          {/* A bot fills every field it can find. This one is invisible to a
              person, so anything in it marks the submission as junk. */}
          <input type="text" name="_honey" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
        </>
      )}
      <div className="form__row">
        <div className="field">
          <label htmlFor="c-name">Full name</label>
          <input id="c-name" name="name" type="text" required placeholder="Jane Citizen" autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="c-email">Email address</label>
          <input id="c-email" name="email" type="email" required placeholder="jane@email.com" autoComplete="email" />
        </div>
      </div>

      <div className="form__row">
        <div className="field">
          <label htmlFor="c-phone">Phone number</label>
          <input id="c-phone" name="phone" type="tel" required placeholder="04xx xxx xxx" autoComplete="tel" />
        </div>
        <div className="field">
          <label htmlFor="c-suburb">Suburb / location</label>
          <input id="c-suburb" name="suburb" type="text" required placeholder="Suburb or postcode" />
        </div>
      </div>

      <div className="form__row">
        <div className="field">
          <label htmlFor="c-licence">Security licence number</label>
          <input id="c-licence" name="licence" type="text" required placeholder="As shown on your licence" />
        </div>
        <div className="field">
          <label htmlFor="c-expiry">Security licence expiry date</label>
          <input id="c-expiry" name="expiry" type="date" required />
        </div>
      </div>

      <div className="form__row">
        <div className="field">
          <label htmlFor="c-activities">Security licence activities</label>
          <select id="c-activities" name="activities" defaultValue="" required>
            <option value="" disabled>Select</option>
            {ACTIVITIES.map((a) => <option key={a}>{a}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="c-position">Preferred position</label>
          <select id="c-position" name="position" defaultValue="" required>
            <option value="" disabled>Select a position</option>
            {positions.map((r) => <option key={r}>{r}</option>)}
            <option>Open to anything</option>
          </select>
        </div>
      </div>

      <div className="form__row">
        <div className="field">
          <label htmlFor="c-experience">Years of security experience</label>
          <select id="c-experience" name="experience" defaultValue="" required>
            <option value="" disabled>Select</option>
            {EXPERIENCE.map((x) => <option key={x}>{x}</option>)}
          </select>
        </div>
        <div className="field">
          <span className="field__legend" id="c-avail-label">Availability</span>
          <div className="checkrow" role="group" aria-labelledby="c-avail-label">
            {AVAILABILITY.map((d) => (
              <label className="checkpill" key={d}>
                <input type="checkbox" name="availability" value={d} />
                <span>{d}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------ attachments */}
      <div className="form__row">
        <div className="field">
          <label htmlFor="c-resume">Resume (PDF or DOCX)</label>
          <label className="filepick" htmlFor="c-resume">
            <Icon name="check" size={15} />
            <span>{attached.resume ? fileLabel(attached.resume) : 'Choose a file'}</span>
          </label>
          <input
            id="c-resume"
            name="resume"
            type="file"
            accept={ACCEPT}
            onChange={onFile('resume')}
            className="visually-hidden"
          />
        </div>
        <div className="field">
          <label htmlFor="c-cover">Cover letter (optional)</label>
          <label className="filepick" htmlFor="c-cover">
            <Icon name="check" size={15} />
            <span>{attached.cover ? fileLabel(attached.cover) : 'Choose a file'}</span>
          </label>
          <input
            id="c-cover"
            name="cover"
            type="file"
            accept={ACCEPT}
            onChange={onFile('cover')}
            className="visually-hidden"
          />
        </div>
      </div>

      {endpoint ? (
        <p className="form__hint">
          <Icon name="check" size={14} />
          PDF or DOCX, up to {MAX_TOTAL_MB}MB for both files together. They are sent
          with your application.
        </p>
      ) : (
        <p className="form__hint">
          <Icon name="bell" size={14} />
          No file is uploaded from this page yet. Your email will open with your details
          filled in, and we will tell you which files to attach to it.
        </p>
      )}

      {/* ---------------------------------------------- privacy and consent */}
      <div className="privbox">
        <p className="privbox__title">{careers.privacy.title}</p>
        {careers.privacy.body.map((p) => (
          <p className="privbox__p" key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>

      <label className="consent">
        <input type="checkbox" name="consent" value="yes" required />
        <span>{careers.privacy.consent}</span>
      </label>

      {error && <p className="form__error" role="alert">{error}</p>}

      {slow && (
        <p className="form__hint" role="status">
          <Icon name="clock" size={14} />
          Still sending. Uploading a résumé can take a little while, so please keep
          this page open.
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
            Submit application
            <span className="btn-arrow" aria-hidden="true">→</span>
          </>
        )}
      </button>

      <p className="form__note">
        Fields marked required must be completed before the form will send.
      </p>

      {/* Where the POST lands, so the page itself never navigates. */}
      {endpoint && (
        <iframe
          name="ausx-apply"
          title="Application upload"
          onLoad={onFrameLoad}
          style={{ position: 'absolute', width: 0, height: 0, border: 0, opacity: 0 }}
          tabIndex={-1}
          aria-hidden="true"
        />
      )}
    </form>
  );
}
