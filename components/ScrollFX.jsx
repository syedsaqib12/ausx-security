'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * One client component that drives every scroll-linked effect on the site:
 *   - reveal-on-scroll for [data-reveal]
 *   - count-up for [data-count]
 *   - top reading-progress bar
 *   - condensed header once the page scrolls
 *   - subtle parallax for [data-parallax]
 *
 * New nodes are picked up by a MutationObserver, so client-side route changes
 * animate exactly like a hard page load. (The App Router updates `pathname`
 * before the new page's DOM exists, so a pathname effect alone is not enough.)
 */
export default function ScrollFX() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let revealObserver = null;
    if (!reduce) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
      );
    }

    /* ---------------------------------------------------- counters ----- */
    const runCount = (el) => {
      el.dataset.counted = '1';
      const target = parseFloat(el.dataset.count);
      if (reduce) {
        el.textContent = target.toLocaleString('en-AU');
        return;
      }
      const duration = 1600;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString('en-AU');
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCount(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    /* ------------------------------------------------------- scanning --- */
    /* observe() is idempotent, so re-scanning is safe and keeps this correct
       even when the observers are torn down and rebuilt. */
    let parallaxEls = [];

    const scan = () => {
      document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => {
        if (reduce) el.classList.add('is-in');
        else revealObserver.observe(el);
      });
      document
        .querySelectorAll('[data-count]:not([data-counted])')
        .forEach((el) => countObserver.observe(el));
      parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
    };

    /* --------------------------------------- progress / header / scroll --- */
    const bar = document.getElementById('progress-bar');
    const header = document.getElementById('site-header');
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;

        if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
        if (header) header.classList.toggle('is-stuck', y > 24);

        if (!reduce) {
          parallaxEls.forEach((el) => {
            const speed = parseFloat(el.dataset.parallax) || 0.15;
            const rect = el.getBoundingClientRect();
            const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * speed;
            el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
          });
        }
        ticking = false;
      });
    };

    /* Catch nodes the router adds after this effect has already run. */
    const mo = new MutationObserver(() => {
      scan();
      onScroll();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    scan();
    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      mo.disconnect();
      revealObserver?.disconnect();
      countObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  return null;
}
