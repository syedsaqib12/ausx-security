'use client';

import { useState } from 'react';
import { site, careers } from '@/site.config';
import Icon from './Icon';

/**
 * The application form.
 *
 * Like the enquiry form, static hosting gives us no server, so this opens the
 * applicant's own mail client with everything filled in. Nothing is stored or
 * sent anywhere by this page — see README before launch, where this needs the
 * same real endpoint the enquiry form needs, and a careers@ address if AusX
 * wants applications kept out of the general inbox.
 *
 * The form asks for a licence number because AusX verifies it before anything
 * else. It deliberately asks for nothing sensitive beyond that: no date of
 * birth, no address, no identity documents. Those belong in an onboarding
 * process behind a login, not in a mailto on a public page.
 */
export default function CareersForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `Name: ${f.get('name')}`,
      `Phone: ${f.get('phone')}`,
      `Email: ${f.get('email')}`,
      `Suburb: ${f.get('suburb')}`,
      '',
      `Licence number: ${f.get('licence')}`,
      `Licence activities: ${f.get('activities')}`,
      `Right to work: ${f.get('work')}`,
      '',
      `Role of interest: ${f.get('role')}`,
      `Availability: ${f.get('availability')}`,
      '',
      'Experience:',
      f.get('experience'),
    ].join('\n');

    window.location.href =
      `mailto:${site.email}` +
      `?subject=${encodeURIComponent(`Security officer application — ${f.get('name')}`)}` +
      `&body=${encodeURIComponent(body)}`;

    setSent(true);
  };

  if (sent) {
    return (
      <div className="form" role="status">
        <div className="svc__icon"><Icon name="check" size={26} /></div>
        <h3 style={{ marginBottom: 10 }}>Your email client is opening</h3>
        <p style={{ color: 'var(--text-dim)' }}>
          Your application has been pre-filled in a message to {site.email}. Press send,
          and attach your licence and a résumé if you have one. If nothing opened, email
          us directly or call{' '}
          <a href={site.mobileHref} style={{ color: 'var(--cyan)' }}>{site.mobile}</a>.
        </p>
        <button className="btn btn--ghost mt-32" onClick={() => setSent(false)}>
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form className="form" id="apply" onSubmit={handleSubmit}>
      <div className="form__row">
        <div className="field">
          <label htmlFor="c-name">Your name</label>
          <input id="c-name" name="name" type="text" required placeholder="Jane Citizen" autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="c-phone">Phone</label>
          <input id="c-phone" name="phone" type="tel" required placeholder="04xx xxx xxx" autoComplete="tel" />
        </div>
      </div>

      <div className="form__row">
        <div className="field">
          <label htmlFor="c-email">Email</label>
          <input id="c-email" name="email" type="email" required placeholder="jane@email.com" autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="c-suburb">Suburb you work from</label>
          <input id="c-suburb" name="suburb" type="text" required placeholder="Suburb or postcode" />
        </div>
      </div>

      <div className="form__row">
        <div className="field">
          <label htmlFor="c-licence">Security licence number</label>
          <input
            id="c-licence"
            name="licence"
            type="text"
            required
            placeholder="As shown on your licence"
          />
        </div>
        <div className="field">
          <label htmlFor="c-activities">Licence activities</label>
          <select id="c-activities" name="activities" defaultValue="">
            <option value="" disabled>Select</option>
            <option>Guarding only</option>
            <option>Crowd control only</option>
            <option>Guarding and crowd control</option>
            <option>Other / not sure</option>
          </select>
        </div>
      </div>

      <div className="form__row">
        <div className="field">
          <label htmlFor="c-role">Role of interest</label>
          <select id="c-role" name="role" defaultValue="">
            <option value="" disabled>Select a role</option>
            {careers.roles.map((r) => (
              <option key={r}>{r}</option>
            ))}
            <option>Open to anything</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="c-work">Right to work in Australia</label>
          <select id="c-work" name="work" defaultValue="">
            <option value="" disabled>Select</option>
            <option>Citizen or permanent resident</option>
            <option>Visa with full work rights</option>
            <option>Visa with limited hours</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="c-availability">Availability</label>
        <input
          id="c-availability"
          name="availability"
          type="text"
          placeholder="Nights, weekends, full-time, casual — whatever suits you"
        />
      </div>

      <div className="field">
        <label htmlFor="c-experience">Experience</label>
        <textarea
          id="c-experience"
          name="experience"
          required
          placeholder="Where you have worked, what sort of sites, how long, and anything you would rather not do."
        />
      </div>

      <button type="submit" className="btn btn--primary">
        Send application <span className="btn-arrow" aria-hidden="true">→</span>
      </button>

      {/* The client's supplied copy carries no equal-opportunity statement, so
          none is invented here. If AusX wants one, it goes in `careers`. */}
      <p className="form__note">
        Your details are used only to assess this application.
      </p>
    </form>
  );
}
