'use client';

import { useEffect, useState } from 'react';

/**
 * The light/dark switch in the top strip.
 *
 * The theme lives in one place — a `data-theme` attribute on <html> — and the
 * stylesheet does the rest through its tokens. Nothing here knows a colour.
 *
 * Dark is the default, because that is what the brand was drawn for. The
 * choice is remembered per browser in localStorage, and the inline script in
 * app/layout.jsx applies it before the first paint, so a visitor who chose
 * light never sees the dark page flash past first.
 *
 * localStorage can throw outright in a private window or with site data
 * blocked, so every read and write is wrapped: a failure costs the visitor
 * their preference on the next page, not a broken page now.
 */
export default function ThemeToggle() {
  // Starts as null so the first render matches the server's HTML. Reading
  // localStorage during render would make the two disagree and React would
  // throw away the markup it was given.
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    let stored = null;
    try {
      stored = localStorage.getItem('ausx-theme');
    } catch {
      /* storage unavailable — fall through to the attribute or the default */
    }
    setTheme(stored || document.documentElement.dataset.theme || 'dark');
  }, []);

  const set = (next) => {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    // The browser paints its own chrome with this on a phone. Left alone, a
    // light page would sit under a near-black address bar.
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'light' ? '#EEF3FA' : '#050A1C');
    try {
      localStorage.setItem('ausx-theme', next);
    } catch {
      /* the page still changes; only the memory of it is lost */
    }
  };

  const isLight = theme === 'light';

  return (
    <button
      type="button"
      className={`themer${isLight ? ' is-light' : ''}`}
      onClick={() => set(isLight ? 'dark' : 'light')}
      role="switch"
      aria-checked={isLight}
      aria-label="Light mode"
      title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
    >
      <span className="themer__track" aria-hidden="true">
        <span className="themer__ico themer__ico--moon">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" />
          </svg>
        </span>
        <span className="themer__ico themer__ico--sun">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4.2" />
            <path d="M12 2.6v2.2M12 19.2v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.6 12h2.2M19.2 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6" />
          </svg>
        </span>
        <span className="themer__knob" />
      </span>
      <span className="themer__label">{isLight ? 'Light' : 'Dark'}</span>
    </button>
  );
}
