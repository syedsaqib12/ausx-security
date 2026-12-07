import './globals.css';
import './components.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollFX from '@/components/ScrollFX';
import SideRail from '@/components/SideRail';
import { site } from '@/site.config';

export const metadata = {
  metadataBase: new URL(`https://${site.domain}`),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description:
    'Licensed security officers, mobile patrols, alarm response and electronic security. Australian owned, fully licensed, with reporting you can audit.',
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
  },
  // Kept out of search results while the site still carries placeholder
  // contact details and a placeholder security licence number.
  // REMOVE THIS BLOCK once the real details are in (see README).
  robots: { index: false, follow: false },
  icons: { icon: '/brand/ausx-icon.png' },
};

export const viewport = {
  themeColor: '#050A1C',
  width: 'device-width',
  initialScale: 1,
};

/* Runs before the page paints, so a visitor who chose light does not watch
   the dark theme flash past first. It is deliberately tiny and dependency
   free: anything heavier here delays every page. The try/catch matters —
   localStorage throws outright in a private window with site data blocked,
   and an exception in <head> would stop the document. */
/* The theme itself is applied at once — that is the whole point of running
   here. The browser-chrome colour waits for DOMContentLoaded, because this
   script is the first thing in <head> and the meta tag it needs has not been
   parsed yet. */
const THEME_BOOT = `(function(){try{var t=localStorage.getItem('ausx-theme');if(t!=='light'&&t!=='dark')return;document.documentElement.dataset.theme=t;if(t==='light'){document.addEventListener('DOMContentLoaded',function(){var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content','#EEF3FA')})}}catch(e){}})()`;

/* suppressHydrationWarning on <html> below: the boot script rewrites
   data-theme before React hydrates, so the server's "dark" and the client's
   "light" do not match. That is what the script is for — but React treats an
   attribute mismatch on this element as a failed hydration and stops patching
   the tree, which left every reveal animation stuck at opacity 0. The flag
   covers this one element's attributes and nothing else. */
export default function RootLayout({ children }) {
  return (
    <html lang="en-AU" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Saira:ital,wght@0,500;0,600;0,700;0,800;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to main content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <SideRail />
        <ScrollFX />
      </body>
    </html>
  );
}
