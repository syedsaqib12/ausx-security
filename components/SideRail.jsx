'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { site } from '@/site.config';
import Icon from './Icon';

/**
 * The fixed rail down the right-hand edge, plus the "Chat with us" button in
 * the corner.
 *
 * Only channels that actually go somewhere are rendered. `site.social` still
 * holds '#' for LinkedIn, Facebook and Instagram, and an icon that leads
 * nowhere is worse than no icon, so those are filtered out until real URLs
 * are supplied.
 *
 * The chat button opens the real contact channels. WhatsApp leads, since that
 * is an actual conversation on the number AusX answers; call, email and the
 * enquiry form follow. No chat-widget provider is connected, and nothing here
 * pretends an agent is sitting in a window waiting.
 */

const SOCIAL = [
  { key: 'linkedin', label: 'LinkedIn', glyph: 'in' },
  { key: 'facebook', label: 'Facebook', glyph: 'f' },
  { key: 'instagram', label: 'Instagram', glyph: 'ig' },
];

export default function SideRail() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onClick = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onClick);
    };
  }, [open]);

  const socials = SOCIAL.filter(
    (s) => site.social[s.key] && site.social[s.key] !== '#'
  );

  return (
    <>
      <aside className="rail-fix" aria-label="Contact AusX Security">
        <a className="rail-fix__item" href={site.phoneHref} aria-label={`Call ${site.phone}`}>
          <Icon name="phone" size={17} />
          <span className="rail-fix__tip">{site.phone}</span>
        </a>

        <a className="rail-fix__item" href={site.mobileHref} aria-label={`Call ${site.mobile}`}>
          <Icon name="concierge" size={17} />
          <span className="rail-fix__tip">{site.mobile}</span>
        </a>

        <a
          className="rail-fix__item rail-fix__item--wa"
          href={site.whatsapp}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`WhatsApp ${site.mobile}`}
        >
          <Icon name="whatsapp" size={18} />
          <span className="rail-fix__tip">WhatsApp {site.mobile}</span>
        </a>

        <a
          className="rail-fix__item"
          href={`mailto:${site.email}`}
          aria-label={`Email ${site.email}`}
        >
          <Icon name="mail" size={17} />
          <span className="rail-fix__tip">{site.email}</span>
        </a>

        {socials.map((s) => (
          <a
            key={s.key}
            className="rail-fix__item rail-fix__item--social"
            href={site.social[s.key]}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={s.label}
          >
            <span aria-hidden="true">{s.glyph}</span>
            <span className="rail-fix__tip">{s.label}</span>
          </a>
        ))}

        <Link className="rail-fix__book" href="/contact/#enquiry">
          <Icon name="event" size={16} />
          <span>Book a site inspection</span>
        </Link>
      </aside>

      <div className="chatdock" ref={panelRef}>
        {open && (
          <div className="chatpop" role="dialog" aria-label="Contact AusX Security">
            <div className="chatpop__head">
              <strong>Talk to us</strong>
              <button
                className="chatpop__close"
                onClick={() => setOpen(false)}
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <p className="chatpop__intro">{site.hours}.</p>

            <a
              className="chatpop__row chatpop__row--wa"
              href={site.whatsapp}
              target="_blank"
              rel="noreferrer noopener"
            >
              <span className="chatpop__ico"><Icon name="whatsapp" size={17} /></span>
              <span>
                <strong>WhatsApp us</strong>
                <small>{site.mobile}</small>
              </span>
            </a>

            <a className="chatpop__row" href={site.phoneHref}>
              <span className="chatpop__ico"><Icon name="phone" size={16} /></span>
              <span>
                <strong>Call us</strong>
                <small>{site.phone} or {site.mobile}</small>
              </span>
            </a>

            <a className="chatpop__row" href={`mailto:${site.email}`}>
              <span className="chatpop__ico"><Icon name="mail" size={16} /></span>
              <span>
                <strong>Email us</strong>
                <small>{site.email}</small>
              </span>
            </a>

            <Link
              className="chatpop__row"
              href="/contact/#enquiry"
              onClick={() => setOpen(false)}
            >
              <span className="chatpop__ico"><Icon name="check" size={16} /></span>
              <span>
                <strong>Send an enquiry</strong>
                <small>Tell us about the site</small>
              </span>
            </Link>
          </div>
        )}

        <button
          className={`chatbtn${open ? ' is-open' : ''}`}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          <Icon name={open ? 'plus' : 'mail'} size={17} />
          <span>{open ? 'Close' : 'Chat with us'}</span>
        </button>
      </div>
    </>
  );
}
