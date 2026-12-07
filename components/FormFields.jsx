'use client';

import { useState } from 'react';

/**
 * Shared inputs with typing rules, used by the contact and careers forms.
 *
 * The browser checks (required, pattern, maxLength) stop a bad submit and show
 * the message; the onChange filters stop the wrong characters going in at all.
 * send.php repeats the important checks, because anything in a browser can be
 * bypassed.
 */

export const LIMITS = {
  name: 80,
  company: 100,
  email: 100,
  phone: 12, // national number digits, without the country code
  suburb: 60,
  postcode: 4,
  licence: 20,
  message: 2000,
};

/* Letters, spaces and the punctuation real names use: O'Brien, Smith-Jones, St. Kilda. */
export const keepNameChars = (v) => v.replace(/[^\p{L} .'-]/gu, '');
export const keepDigits = (v) => v.replace(/\D/g, '');
export const keepAlnum = (v) => v.replace(/[^A-Za-z0-9]/g, '').toUpperCase();

/* Filters the value as the visitor types, so the field never holds a character it should not. */
export const filtered = (fn) => (e) => {
  const clean = fn(e.target.value);
  if (clean !== e.target.value) e.target.value = clean;
};

// Australia first: this is an Australian business. Then the most likely others.
const COUNTRIES = [
  ['AU', '+61'],
  ['NZ', '+64'],
  ['GB', '+44'],
  ['US', '+1'],
  ['CA', '+1'],
  ['IN', '+91'],
  ['PK', '+92'],
  ['BD', '+880'],
  ['LK', '+94'],
  ['NP', '+977'],
  ['PH', '+63'],
  ['CN', '+86'],
  ['ZA', '+27'],
  ['AE', '+971'],
];

/**
 * Country code picker plus a digits-only number. The two visible inputs are
 * named with a leading underscore, which sendForm skips; the combined value
 * ("+61 412345678") goes out in the hidden `phone` field.
 */
export function PhoneField({ id, label = 'Phone', required = false }) {
  const [code, setCode] = useState('+61');
  const [num, setNum] = useState('');

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="phonefield">
        <select
          aria-label="Country code"
          name="_phone_cc"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        >
          {COUNTRIES.map(([c, dial]) => (
            <option key={c} value={dial}>{`${c} ${dial}`}</option>
          ))}
        </select>
        <input
          id={id}
          name="_phone_num"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="412 345 678"
          required={required}
          minLength={6}
          maxLength={LIMITS.phone}
          pattern="[0-9]{6,12}"
          title="Numbers only, 6 to 12 digits"
          value={num}
          onChange={(e) => setNum(keepDigits(e.target.value).slice(0, LIMITS.phone))}
        />
      </div>
      {/* Local trunk 0 is dropped after a country code: 0412... becomes +61 412... */}
      <input type="hidden" name="phone" value={num ? `${code} ${num.replace(/^0+/, '')}` : ''} />
    </div>
  );
}

/** Australian postcode: exactly four digits. */
export function PostcodeField({ id, label = 'Postcode', required = false }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name="postcode"
        type="text"
        inputMode="numeric"
        autoComplete="postal-code"
        placeholder="3000"
        required={required}
        minLength={4}
        maxLength={LIMITS.postcode}
        pattern="[0-9]{4}"
        title="4-digit postcode, numbers only"
        onChange={filtered((v) => keepDigits(v).slice(0, LIMITS.postcode))}
      />
    </div>
  );
}

/* Needs a dot after the @ (name@domain.tld), which type="email" alone does not require. */
export const EMAIL_PATTERN = '[^\\s@]+@[^\\s@]+\\.[A-Za-z]{2,}';

/** Close (×) for the thank-you panel: takes the visitor back to an empty form. */
export function SentClose({ onClose }) {
  return (
    <button type="button" className="sent__close" aria-label="Close" onClick={onClose}>
      <span aria-hidden="true">×</span>
    </button>
  );
}
