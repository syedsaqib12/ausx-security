# AusX Security — website

Static marketing site for AusX Security. Next.js 15 (App Router) with
`output: 'export'`, so `npm run build` produces a plain folder of HTML/CSS/JS
you can drop on any host — no Node server needed at runtime.

> **Status: real content, one placeholder left.** All body copy is the client's
> own, and the phone, email, address, ABN and domain are the real ones. The
> **security licence number is still a placeholder**, so the site is kept out of
> search results with `robots: { index: false, follow: false }` in
> `app/layout.jsx`. Remove that block once the licence number is in — see
> *Before launch* below.

---

## Run it

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # static export into ./out
```

Deploy by uploading the contents of `out/` to any static host (Netlify, Vercel,
Cloudflare Pages, S3, cPanel). `trailingSlash` is on, so `/about/` maps to
`out/about/index.html`.

`npm run dev` writes its cache to `.next-dev` and `npm run build` writes to
`.next` (see `distDir` in `next.config.mjs`), so the two can run at the same
time. If the dev server ever throws `Cannot find module './NNN.js'`, its cache
is stale — stop it, delete `.next-dev`, and start it again.

---

## Where things live

| Path | What it is |
|---|---|
| `site.config.js` | **Edit this first.** Brand, contact details, licences, services, sectors, stats, testimonials, FAQs. Nearly all copy lives here. |
| `app/globals.css` | Design tokens (colours, type, motion) and base styles. |
| `app/components.css` | Every component's styles. |
| `app/page.jsx` | Home |
| `app/about/page.jsx` | About |
| `app/services/page.jsx` | Services (anchor per service, e.g. `/services/#mobile-patrols`) |
| `app/sectors/page.jsx` | Sectors |
| `app/contact/page.jsx` | Contact |
| `components/Header.jsx` | Sticky header, desktop nav, mobile drawer |
| `components/Footer.jsx` | Footer, including the licence-number row |
| `components/Sections.jsx` | Shared blocks: page hero, trust marquee, stats band, CTA band |
| `components/ScrollFX.jsx` | All scroll behaviour in one place (reveals, counters, progress bar, sticky header, parallax hooks) |
| `components/ContactForm.jsx` | Enquiry form |
| `components/Icon.jsx` | Inline SVG icon set |
| `public/brand/` | Logo and uniform photography |

## Palette

Sampled from the supplied logo and uniform artwork. Defined as CSS custom
properties at the top of `app/globals.css`.

| Token | Hex | Use |
|---|---|---|
| `--ink` | `#050A1C` | page background |
| `--navy` | `#0B1640` | surfaces |
| `--uniform` | `#1B2A66` | cards, matches the jacket navy |
| `--blue` | `#1273E6` | primary action |
| `--cyan` | `#38CFFF` | accents and glow |
| `--chrome` | `#C9D6E6` | silver text, matches the logo's chrome |

## Motion

- Scroll reveals via `data-reveal` (`left` / `right` / `scale` variants, stagger
  with `--reveal-delay`).
- Count-up figures via `data-count`.
- Reading-progress bar, header condense on scroll, hero sweep and scanline,
  trust-strip marquee, Southern Cross twinkle.
- Everything respects `prefers-reduced-motion: reduce`.

---

## Deploying

The site deploys to Vercel from this repo's `main` branch — every push to
`main` triggers a new production deployment.

Two things that will block a Vercel deployment, both hit during setup:

- **A vulnerable Next.js version.** Vercel refuses to deploy a Next.js release
  with a known CVE. Keep `next` current; the 15.5 line takes security fixes
  through its backport releases.
- **A commit author email Vercel cannot match to the GitHub account.** This
  repo sets its own git identity locally so commits are attributed correctly:

  ```
  git config user.email "49809570+syedsaqib12@users.noreply.github.com"
  ```

  That is set per-repo, so it does not affect your other projects. If you clone
  this repo somewhere else, set it again there.

## Before launch

Body copy on About and Services is the client's own supplied text. What is still
outstanding:

1. **Security licence number** — `licences` holds a placeholder VIC number
   (`000-000-00S`). The footer publishes it on every page and the About page
   invites visitors to verify it, so a wrong number there would do real damage.
   This is the last thing blocking launch. Once it is in, delete the `robots`
   block in `app/layout.jsx` so the site can be indexed.
2. **Contact details are done.** `phone`, `phoneHref`, `email`, `address`,
   `abn` and `domain` in `site.config.js` are the real ones. Social links are
   still `#` — fill in `site.social` or the three footer icons go nowhere.
3. **Accreditations.** The scrolling strip now lists plain capability
   statements, not memberships. If AusX holds ASIAL/ISO memberships, insurances
   or a labour-hire licence, add them to `capabilities` once confirmed.
4. **No statistics or testimonials are published.** Both were removed rather
   than invented. Supply real figures (officers, sites, response times) and real
   client references and they can be added back — the components still exist.
5. **Name the Traditional Custodians** in `acknowledgement.nations`. It is
   `null`, so the footer uses generic wording. Look up the correct Peoples for
   where AusX actually operates.
6. **Logo.** `public/brand/ausx-logo.png` is a transparent PNG generated from
   the supplied JPEG by `tools-logo-to-png.py` (luminance-to-alpha, so the
   artwork's own glow becomes soft alpha instead of a dark rectangle). It looks
   right on dark backgrounds; on a light background the glow reads as a faint
   blue haze. If you have the original vector or a transparent export from the
   designer, drop it in and it will be sharper still. The source JPEG is kept
   alongside it and is no longer referenced by the site.
7. **Connect the contact form.** It currently opens the visitor's mail client
   with the fields pre-filled, because static hosting has no server. Swap
   `handleSubmit` in `components/ContactForm.jsx` for a POST to Formspree,
   Netlify Forms, or your own endpoint.
8. **Service artwork is custom SVG**, not stock photography — see
   `components/ServiceArt.jsx`, one scene per service slug. Nothing was taken
   from an image search: photographs found that way are copyrighted and using
   them on a commercial site is a real legal risk. If you want photography
   instead, commission a shoot of your own officers (strongest option, and it
   is what the competitor sites lack) or buy licensed stock, then swap the
   `<ServiceArt>` calls for `<img>`.
9. **Add real photography** of officers and sites. The uniform mockups carry the
   hero, About and the uniform showcase today.
10. **Flag artwork.** The three flags in the Acknowledgement of Country are hand
   drawn as inline SVG in `components/Flags.jsx` — close, but not the official
   artwork. Drop official files into `public/brand/` and swap for `<img>` if you
   want exact reproductions.
11. Add `robots.txt`, a sitemap, and analytics if wanted.
