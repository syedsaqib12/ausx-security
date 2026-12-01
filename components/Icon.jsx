const PATHS = {
  shield: (
    <>
      <path d="M12 2.5 4.5 5.8v5.6c0 4.7 3.2 8.2 7.5 10.1 4.3-1.9 7.5-5.4 7.5-10.1V5.8Z" />
      <path d="m9 12 2.2 2.2L15.4 10" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="6" r="2.4" />
      <circle cx="18" cy="18" r="2.4" />
      <path d="M8.4 6h5.1a3.6 3.6 0 0 1 0 7.2h-3a3.6 3.6 0 0 0 0 7.2h5.1" />
    </>
  ),
  bell: (
    <>
      <path d="M18 9a6 6 0 1 0-12 0c0 5-2 6.5-2 6.5h16S18 14 18 9Z" />
      <path d="M13.7 20a2 2 0 0 1-3.4 0" />
    </>
  ),
  crowd: (
    <>
      <circle cx="9" cy="8" r="2.8" />
      <path d="M3.5 20a5.5 5.5 0 0 1 11 0" />
      <circle cx="17" cy="9.5" r="2.2" />
      <path d="M16 15.2a4.6 4.6 0 0 1 4.6 4.8" />
    </>
  ),
  cctv: (
    <>
      <path d="M3.6 8.4 17 4.8l1.6 5.8L5.2 14.2Z" />
      <path d="M7 14.8V18a3 3 0 0 0 3 3h1" />
      <path d="M18.8 10.8 21.5 10" />
    </>
  ),
  concierge: (
    <>
      <circle cx="12" cy="6.2" r="2.6" />
      <path d="M4 20a8 8 0 0 1 16 0Z" />
      <path d="M2.5 20h19" />
    </>
  ),
  phone: (
    <>
      <path d="M6.2 3.5h3.1l1.6 4-2 1.3a12 12 0 0 0 6.3 6.3l1.3-2 4 1.6v3.1a1.8 1.8 0 0 1-2 1.8C11.2 19.9 4.1 12.8 3.4 5.5a1.8 1.8 0 0 1 1.8-2Z" />
    </>
  ),
  mail: (
    <>
      <rect x="2.8" y="5" width="18.4" height="14" rx="2.2" />
      <path d="m3.4 6.6 8.6 6 8.6-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21.5s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z" />
      <circle cx="12" cy="10.4" r="2.6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.3l3.4 2" />
    </>
  ),
  hardhat: (
    <>
      <path d="M3.2 17.2h17.6" />
      <path d="M5.4 17.2v-3.4a6.6 6.6 0 0 1 13.2 0v3.4" />
      <path d="M9.8 7.8V4.6h4.4v3.2" />
    </>
  ),
  cart: (
    <>
      <path d="M2.6 3.6h2.6l2.3 10.6h9.6l2.3-7.8H6.2" />
      <circle cx="9.4" cy="19" r="1.5" />
      <circle cx="16.8" cy="19" r="1.5" />
    </>
  ),
  store: (
    <>
      <path d="M3.6 9.4V20h16.8V9.4" />
      <path d="M2.6 9.4 4.4 4.2h15.2l1.8 5.2a3 3 0 0 1-5.6 1.4 3 3 0 0 1-5.6 0 3 3 0 0 1-5.6-1.4Z" />
      <path d="M9.8 20v-5.2h4.4V20" />
    </>
  ),
  building: (
    <>
      <path d="M4.6 20.4V4.8a1.2 1.2 0 0 1 1.2-1.2h8.4a1.2 1.2 0 0 1 1.2 1.2v15.6" />
      <path d="M15.4 10.2h2.8a1.2 1.2 0 0 1 1.2 1.2v9" />
      <path d="M3 20.4h18" />
      <path d="M8 7.6h4M8 11.4h4M8 15.2h4" />
    </>
  ),
  event: (
    <>
      <rect x="3" y="5.2" width="18" height="15.2" rx="2.2" />
      <path d="M3 10h18" />
      <path d="M8 3.2v4M16 3.2v4" />
      <path d="M8.6 14.2h3.4" />
    </>
  ),
  check: <path d="m4.5 12.6 4.8 4.8L19.5 7.2" />,
  arrow: <path d="M4 12h15m-6-6.5L19.5 12 13 18.5" />,
  star: (
    <path d="m12 3.2 2.5 5.6 6.1.6-4.6 4.1 1.3 6-5.3-3.1-5.3 3.1 1.3-6L3.4 9.4l6.1-.6Z" />
  ),
  /* ---- added for the twelve industries ---- */
  home: (
    <>
      <path d="M3.5 10.4 12 3.6l8.5 6.8" />
      <path d="M5.6 12.2v8.2h12.8v-8.2" />
      <path d="M2.5 20.4h19" />
      <path d="M10 20.4v-4.4h4v4.4" />
    </>
  ),
  warehouse: (
    <>
      <path d="M2.8 10.2 12 5.4l9.2 4.8v10.2H2.8Z" />
      <path d="M8 20.4v-6.6h8v6.6" />
      <path d="M8 16.8h8" />
    </>
  ),
  lock: (
    <>
      <rect x="4.6" y="10.4" width="14.8" height="10" rx="2.2" />
      <path d="M8.2 10.4V7.8a3.8 3.8 0 0 1 7.6 0v2.6" />
      <path d="M12 14.2v2.6" />
    </>
  ),
  graduation: (
    <>
      <path d="M2.6 9.2 12 4.8l9.4 4.4L12 13.6Z" />
      <path d="M6.6 11.4v4.2c0 1.8 2.4 3.2 5.4 3.2s5.4-1.4 5.4-3.2v-4.2" />
      <path d="M21.4 9.2v5.2" />
    </>
  ),
  medical: (
    <>
      <rect x="3.4" y="6.4" width="17.2" height="13.4" rx="2.6" />
      <path d="M12 10.2v6M9 13.2h6" />
      <path d="M8.4 6.4V4.6h7.2v1.8" />
    </>
  ),
  bed: (
    <>
      <path d="M2.8 19.8v-9.4" />
      <path d="M2.8 14.4h15.6a2.8 2.8 0 0 1 2.8 2.8v2.6" />
      <path d="M2.8 17.6h18.4" />
      <circle cx="7" cy="10.8" r="1.9" />
      <path d="M10.4 12.6v-1.2a1.6 1.6 0 0 1 1.6-1.6h5.2a1.6 1.6 0 0 1 1.6 1.6v1.2" />
    </>
  ),
  solar: (
    <>
      <circle cx="17.2" cy="6.6" r="2.9" />
      <path d="M17.2 1.8v1.1M17.2 10.3v1.1M22 6.6h-1.1M13.5 6.6h-1.1M20.6 3.2l-.8.8M14.6 9.2l-.8.8M20.6 10l-.8-.8M14.6 4l-.8-.8" />
      <path d="M4.4 19.4 7 11.6h8.2l2.6 7.8Z" />
      <path d="M5.9 15h10.3M10.2 11.6l-.9 7.8" />
      <path d="M11.1 19.4v2.8M8.4 22.2h5.4" />
    </>
  ),
  /* A handset in a speech bubble: the universal shorthand for chat-by-phone.
     Deliberately not a copy of the WhatsApp brand mark — a rough imitation of
     a trademark is worse than an honest generic glyph, and it is labelled. */
  whatsapp: (
    <>
      <path d="M20.6 11.6a8.6 8.6 0 0 1-12.6 7.6L3.6 20.4l1.3-4.3A8.6 8.6 0 1 1 20.6 11.6Z" />
      <path d="M9.4 8.4c.5-.1.9.1 1.1.5l.6 1.3c.1.3.1.6-.1.8l-.5.6a5.6 5.6 0 0 0 2.6 2.6l.6-.5c.2-.2.5-.2.8-.1l1.3.6c.4.2.6.6.5 1.1-.2.9-1 1.4-1.9 1.3A7.4 7.4 0 0 1 8.1 10c-.1-.9.4-1.5 1.3-1.6Z" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
};

export default function Icon({ name, size = 22, stroke = 1.6, className = '' }) {
  const d = PATHS[name];
  if (!d) return null;
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {d}
    </svg>
  );
}
