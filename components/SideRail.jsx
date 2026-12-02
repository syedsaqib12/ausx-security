'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { site } from '@/site.config';
import Icon from './Icon';

/**
 * The two fixed things in the corner: the "Get a free quote" tab and the
 * "Chat with us" button.
 *
 * The tab used to read "Book a site inspection"; that offer is still the
 * second button in the closing band on every page.
 *
 * The chat button opens the real contact channels. WhatsApp leads, because
 * that is an actual conversation on the number AusX answers. No chat-widget
 * provider is connected and nothing here pretends an agent is sitting in a
 * window waiting — every row goes somewhere real.
 *
 * The direct mobile is deliberately not printed in the panel. WhatsApp opens
 * on it; the page does not publish it.
 *
 * On a wide screen the tab is a vertical strip on the right edge and the chat
 * button sits in the corner, clear of each other. Below 1180px the tab becomes
 * a pill, so it stacks above the chat button rather than landing on it.
 */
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

  return (
    <>
      {/* The open panel reaches the right edge, where the tab lives. Rather
          than letting one sit on top of the other, the tab steps out of the
          way while the panel is open and comes back when it closes. */}
      <Link
        className={`booktab${open ? ' is-hidden' : ''}`}
        href="/contact/#enquiry"
        aria-hidden={open}
        tabIndex={open ? -1 : undefined}
      >
        {/* A calendar belonged to "book an inspection"; a quote is something
            you send for, so the glyph follows the words. */}
        <Icon name="mail" size={16} />
        <span>Get a free quote</span>
      </Link>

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
                <small>Opens a chat with our team</small>
              </span>
            </a>

            <a className="chatpop__row" href={site.phoneHref}>
              <span className="chatpop__ico"><Icon name="phone" size={16} /></span>
              <span>
                <strong>Call us</strong>
                <small>{site.phone}</small>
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
          <Icon name={open ? 'plus' : 'concierge'} size={17} />
          <span>{open ? 'Close' : 'Chat with us'}</span>
        </button>
      </div>
    </>
  );
}
