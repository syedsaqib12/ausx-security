'use client';

import { useRef, useState } from 'react';
import { site, careers } from '@/site.config';
import Icon from './Icon';

/**
 * The application form.
 *
 * Fields are the client's supplied list, plus a cover letter.
 *
 * ATTACHMENTS. This matters, so it is worth being plain about: the site is a
 * static export with no server, and a `mailto:` link cannot carry a file.
 * Nothing in a browser can attach one to an email the user has not opened.
 * So the form works two ways:
 *
 *   - With `careers.form.endpoint` set (Formspree, Web3Forms, Netlify Forms,
 *     or an AusX endpoint), it POSTs the whole form as multipart/form-data.
 *     The résumé and cover letter go with it. Nothing else changes.
 *
 *   - With no endpoint, it opens the applicant's mail client with every typed
 *     field filled in and NAMES the files they chose, so they can attach them
 *     themselves. The file picker still earns its place: it tells them what to
 *     attach and checks the file type before they send.
 *
 * The form never pretends a file was uploaded when it was not.
 */

const MAX_MB = 8;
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
  const formRef = useRef(null);

  const endpoint = careers.form?.endpoint || '';
  const positions = careers.form?.positions || careers.roles;

  const onFile = (key) => (e) => {
    const file = e.target.files?.[0] || null;
    if (file && file.size > MAX_MB * 1024 * 1024) {
      setError(`${file.name} is larger than ${MAX_MB}MB. Please attach a smaller file.`);
      e.target.value = '';
      setAttached((a) => ({ ...a, [key]: null }));
      return;
    }
    setError('');
    setAttached((a) => ({ ...a, [key]: file }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const form = e.currentTarget;
    const f = new FormData(form);

    const availability = AVAILABILITY.filter((d) => f.getAll('availability').includes(d));

    // ----------------------------------------------- a real endpoint ------
    if (endpoint) {
      setBusy(true);
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          body: f,
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error(String(res.status));
        setSent(true);
      } catch {
        setError(
          `We could not send that. Please email your application to ${site.email} instead.`
        );
      } finally {
        setBusy(false);
      }
      return;
    }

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
    return (
      <div className="form" role="status">
        <div className="svc__icon"><Icon name="check" size={26} /></div>
        {endpoint ? (
          <>
            <h3 style={{ marginBottom: 10 }}>Application received</h3>
            <p style={{ color: 'var(--text-dim)' }}>
              Thank you. Your application and any files you attached have been sent to{' '}
              {site.email}.
            </p>
          </>
        ) : (
          <>
            <h3 style={{ marginBottom: 10 }}>One more step — press send</h3>
            <p style={{ color: 'var(--text-dim)' }}>
              Your mail app should have opened with this application already
              written out, addressed to{' '}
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
              <strong>Nothing opened?</strong> That happens when the device has
              no mail app set up. Copy your application below and send it to{' '}
              {site.email} yourself, or call{' '}
              <a href={site.phoneHref} style={{ color: 'var(--cyan)' }}>{site.phone}</a>.
            </p>

            <pre className="draftbox">{draft}</pre>

            <button type="button" className="btn btn--primary" onClick={copyDraft}>
              {copied ? 'Copied' : 'Copy my application'}
              <span className="btn-arrow" aria-hidden="true">→</span>
            </button>
          </>
        )}
        <button className="btn btn--ghost mt-32" onClick={() => setSent(false)}>
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form className="form" id="apply" onSubmit={handleSubmit} ref={formRef}>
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

      {!endpoint && (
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

      <button type="submit" className="btn btn--primary" disabled={busy}>
        {busy ? 'Sending…' : 'Submit application'}
        <span className="btn-arrow" aria-hidden="true">→</span>
      </button>

      <p className="form__note">
        Fields marked required must be completed before the form will send.
      </p>
    </form>
  );
}
