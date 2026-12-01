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
  icons: { icon: '/brand/ausx-logo.png' },
};

export const viewport = {
  themeColor: '#050A1C',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-AU">
      <head>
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
