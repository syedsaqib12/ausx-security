'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site, nav } from '@/site.config';
import Icon from './Icon';

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
      <div id="progress-bar" className="progress-bar" aria-hidden="true" />

      {/* utility strip */}
      <div className="utility">
        <div className="container utility__inner">
          <span className="utility__item">
            <Icon name="clock" size={14} />
            {site.hours}
          </span>
          <span className="utility__sep" aria-hidden="true" />
          <a className="utility__item utility__phone" href={site.mobileHref}>
            <Icon name="phone" size={14} />
            {site.mobile}
          </a>
          <a className="utility__item utility__item--hide-sm" href={`mailto:${site.email}`}>
            <Icon name="mail" size={14} />
            {site.email}
          </a>
        </div>
      </div>

      <header id="site-header" className="header">
        <div className="container header__inner">
          <Link href="/" className="brand" aria-label={`${site.name} home`}>
            <img src="/brand/ausx-logo.png" alt="" className="brand__mark" width="600" height="336" />
            <span className="brand__slogan">{site.tagline}</span>
            <span className="visually-hidden">{site.name}</span>
          </Link>

          <nav className="nav" aria-label="Primary">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav__link${isActive(item.href) ? ' is-active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header__actions">
            <a href={site.phoneHref} className="header__phone">
              <span className="header__phone-pulse" aria-hidden="true" />
              <Icon name="phone" size={16} />
              <span>{site.phone}</span>
            </a>
            <Link href="/contact/" className="btn btn--primary btn--sm header__cta">
              Request a quote
              <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>

            <button
              className={`burger${open ? ' is-open' : ''}`}
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      {/* mobile drawer */}
      <div id="mobile-menu" className={`drawer${open ? ' is-open' : ''}`} hidden={!open}>
        <nav className="drawer__nav" aria-label="Mobile">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className={`drawer__link${isActive(item.href) ? ' is-active' : ''}`}
              style={{ '--i': i }}
            >
              <span className="drawer__num">0{i + 1}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="drawer__foot">
          <a href={site.phoneHref} className="btn btn--ghost">
            <Icon name="phone" size={16} /> {site.phone}
          </a>
          <Link href="/contact/" className="btn btn--primary">
            Request a quote <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </>
  );
}
