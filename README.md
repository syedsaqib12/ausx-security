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

## Themes

The site ships dark and offers a light theme from the switch in the top strip.

Every colour is a token in `:root` (app/globals.css). Alpha-mixed colours are
held as bare RGB triplets — `--rgb-panel`, `--rgb-cyan` and the rest — because
the stylesheet mixes its own alphas in 127 places; as triplets, one value per
family flips all of them. `:root[data-theme='light']` redeclares the set.

Three things are deliberately not inverted:

- **The top strip and the footer stay dark in both themes.** They frame the
  page and carry the logo and the flags. Inside them the dark theme's text
  tokens are redeclared, so they do not render dark type on dark navy.
- **The header stays dark too, for the logo's sake.** The mark is 60% white
  and pale chrome, measured, drawn for a dark ground. On a light header it
  washes out, and a plate behind it reads as a patch stuck on the page. A
  dark header is the honest fix: the brand's own navy across the top, with
  the mark on the ground it was drawn for.
- **The accent darkens.** `#38CFFF` on a light page is about 1.5:1 — far under
  the 4.5:1 body text needs — so the light theme uses `#0A6E96`. Every text
  and background pair on all five pages was measured in both themes; none
  falls below its WCAG AA threshold.

The choice is stored per browser in `localStorage` under `ausx-theme` and
applied by a small inline script in `app/layout.jsx` before the first paint,
so a returning visitor never sees the other theme flash past.

## Before launch

Body copy on About and Services is the client's own supplied text. What is still
outstanding:

1. **Security licence number** — `licences` holds a placeholder VIC number
   (`000-000-00S`). The footer publishes it on every page and the About page
   invites visitors to verify it, so a wrong number there would do real damage.
   This is the last thing blocking launch. Once it is in, delete the `robots`
   block in `app/layout.jsx` so the site can be indexed.
2. **Contact details are done.** `phone`, `phoneHref`, `mobile`, `whatsapp`,
   `email`, `address`, `abn` and `domain` in `site.config.js` are the real
   ones.
   One deliberate gap: `enquiryFaqs` on the contact page makes **no
   response-time promise** ("we reply within X hours"). AusX has not stated
   one, and a reply time is a commitment, not a detail to invent. If the
   client wants it, add it to that answer.
3. **Careers page — live, copy still needs approval.** `/careers/` is in the
   nav and ships. The copy in `careers` (site.config.js) was **written for
   AusX, not supplied by them**: every claim on it is drawn from what the rest of the
   site already says (direct employment, licence verification, training,
   safety and equipment), so it promises nothing new. Still to confirm:
   - **Pay, hours, shifts and benefits are deliberately absent.** Only AusX
     can commit to those. There is no reply-time promise either.
   - **The licence wording** ("a Private Security Individual Licence or
     Registration issued by Victoria Police, covering the activities you are
     applying for") describes the Victorian requirement as we understand it.
     Check it against the regulator's current terms before launch.
   - **Where applications go.** They currently open a mail client addressed to
     `info@`. If AusX wants a `careers@` address, change it in
     `components/CareersForm.jsx`.
   - **ATTACHMENTS NEED ONE LINE OF CONFIG.** The form takes a résumé and a
     cover letter, but nothing is uploaded from a static page: a `mailto:`
     cannot carry a file, and no browser will attach one to an email the user
     has not opened. Until then the form opens the mail client with every
     typed field filled in and names the chosen files so the applicant can
     attach them, and says so on the page.

     Put a form service's URL in `careers.form.endpoint` (site.config.js) and
     the form POSTs the whole thing as `multipart/form-data` instead, files
     included, with no other change. Formspree, Web3Forms, Netlify Forms or an
     AusX endpoint all take that shape. The notice on the page disappears by
     itself once the endpoint is set.
   - **The privacy notice needs a legal read.** `careers.privacy` states only
     what the site already says AusX does — it verifies every licence with
     the regulator. But the form collects a licence number, a licence expiry
     date and a résumé, which engages the Privacy Act, and this wording has
     not been through a lawyer. AusX should have one check it and confirm how
     long applications are kept; the notice makes no retention claim because
     nobody has told us the answer. A link to a full privacy policy should go
     beside it once one exists.
   - **Applicant data.** The form asks for licence details and nothing more
     sensitive — no date of birth, no address, no identity documents. Those
     belong behind a login in an onboarding process, not in a public form.
4. **Social URLs.** `site.social` still holds `#` for LinkedIn, Facebook and
   Instagram. The side rail filters those out so nothing leads nowhere, which
   means the rail currently shows phone and email only. Supply the URLs and the
   icons appear by themselves — in the rail and in the footer.
5. **Live chat.** The "Chat with us" button opens the real contact channels
   (call, email, enquiry form) because no chat provider is connected. Add a
   Tawk.to / Crisp / Intercom snippet to `app/layout.jsx` and swap the button's
   handler in `components/SideRail.jsx` for the provider's open() call.
6. **Public liability figure.** The credential bar under the hero publishes
   `$20M` from `credentials` in `site.config.js`. Check it against the current
   certificate of currency — it is a factual claim about cover.
7. **Accreditations.** The scrolling strip now lists plain capability
   statements, not memberships. If AusX holds ASIAL/ISO memberships, insurances
   or a labour-hire licence, add them to `capabilities` once confirmed.
8. **No statistics or testimonials are published.** Both were removed rather
   than invented. Supply real figures (officers, sites, response times) and real
   client references and they can be added back — the components still exist.
9. **Name the Traditional Custodians** in `acknowledgement.nations`. It is
   `null`, so the footer uses generic wording. Look up the correct Peoples for
   where AusX actually operates.
10. **Logo.** `public/brand/ausx-logo.png` is a transparent PNG generated from
   the supplied JPEG by `tools-logo-to-png.py` (luminance-to-alpha, so the
   artwork's own glow becomes soft alpha instead of a dark rectangle). It looks
   right on dark backgrounds; on a light background the glow reads as a faint
   blue haze. If you have the original vector or a transparent export from the
   designer, drop it in and it will be sharper still. The source JPEG is kept
   alongside it and is no longer referenced by the site.
11. **FORMS: DEPLOY THE MAIL RELAY BEFORE LAUNCH.** `forms.endpoint` is empty
   until you do.

   Both forms send to a small Google Apps Script in `tools/mail-relay/`, which
   emails the enquiry or application to `info@ausxsecurity.com.au` with the
   résumé and cover letter attached. Setup is five minutes and is written out
   in `tools/mail-relay/README.md`: paste `Code.gs` into a new Apps Script
   project, deploy it as a web app, put the URL in `site.config.js`.

   It replaced FormSubmit. FormSubmit never delivered a single submission: its
   activation email link answered "Not a valid link — Confirmation token not
   found" however it was clicked, so the form stayed inactive. Worse, it
   answers **HTTP 200 even when it refuses** (`{"success":"false",...}`), and
   the form believed the status, so visitors were thanked for messages that
   went nowhere.

   How the forms behave now, so nothing like that can recur:
   - They post JSON, résumé included as base64, and read the reply. The
     thank-you panel appears only when the relay says `{"ok":true}`. Anything
     else — a refusal, an unreadable reply, a timeout — shows an error with the
     phone and email, and the cause goes to the browser console.
   - Neither leaves the page: a spinner, a "still sending" note after 4 seconds,
     then the panel. The enquiry gives up after 40 seconds, the application
     after 90.
   - The body goes as `text/plain` so the browser sends no preflight request,
     which Apps Script web apps do not answer. The script parses it as JSON.
   - A hidden honeypot field catches ordinary bots; they are told it worked and
     nothing is sent.

   **With `forms.endpoint` empty** the forms fall back to opening the visitor's
   mail client with a draft and a copy button. A `mailto:` sends nothing by
   itself and opens an app chooser on many machines, so **do not launch like
   that.**

   The script enforces file types (PDF, DOC, DOCX), at most two files, and a
   fixed recipient; the site enforces 9MB for the two files together. Its logic
   was tested against mocked Google services; it has not yet run on Google's
   own, so **send one real enquiry and one real application with a PDF after
   deploying.**

   The application form carries a licence number and a résumé, and the sending
   Google account keeps a copy in its Sent folder. Whether that account is the
   right home for them is a data-handling decision for AusX.

12. **Service artwork is custom SVG**, not stock photography — see
   `components/ServiceArt.jsx`, one scene per service slug. Nothing was taken
   from an image search: photographs found that way are copyrighted and using
   them on a commercial site is a real legal risk. If you want photography
   instead, commission a shoot of your own officers (strongest option, and it
   is what the competitor sites lack) or buy licensed stock, then swap the
   `<ServiceArt>` calls for `<img>`.
13. **Add real photography** of officers and sites. The uniform mockups carry the
   hero, About and the uniform showcase today.
14. **Flag artwork.** The three flags in the Acknowledgement of Country are hand
   drawn as inline SVG in `components/Flags.jsx` — close, but not the official
   artwork. Drop official files into `public/brand/` and swap for `<img>` if you
   want exact reproductions.
11. Add `robots.txt`, a sitemap, and analytics if wanted.
