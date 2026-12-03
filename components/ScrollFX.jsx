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
 *   - stage-by-stage activation of the five-stage rail
 *   - a pointer-following highlight and tilt on cards (fine pointers only)
 *   - a magnetic pull on the primary buttons (fine pointers only)
 *   - a wipe-in reveal for the hero headline
 *
 * New nodes are picked up by a MutationObserver, so client-side route changes
 * animate exactly like a hard page load. (The App Router updates `pathname`
 * before the new page's DOM exists, so a pathname effect alone is not enough.)
 */
export default function ScrollFX() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;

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

      document.querySelectorAll('.rstage:not(.is-live)').forEach((el) => {
        if (reduce) el.classList.add('is-live');
        else railObserver.observe(el);
      });

      /* The headline wipes in on its own, without waiting for a scroll. */
      document.querySelectorAll('.hero__title:not(.is-lit)').forEach((el) => {
        el.classList.add('is-lit');
      });
    };

    /* --------------------------------------- progress / header / scroll --- */
    const bar = document.getElementById('progress-bar');
    const header = document.getElementById('site-header');
    const hero = document.querySelector('.hero, .pagehero');
    if (hero) root.classList.add('at-hero');

    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;

        if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
        if (header) header.classList.toggle('is-stuck', y > 24);

        /* The quote pill and the chat button dock in the bottom-right corner.
           On a phone that is where the hero's own "Explore services" button
           sits at rest — one button on top of another — and the pair only
           repeats what the hero already offers. They step aside until the
           hero has scrolled past. Driven from here rather than from an
           IntersectionObserver: the hero is taller than the viewport, and a
           box that tall makes "is it still on screen" a fiddly question an
           observer answers differently on the way up than on the way down. */
        if (hero) {
          root.classList.toggle('at-hero', y < hero.offsetHeight - 160);
        }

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

    /* ------------------------------------------------- the stage rail --- */
    /* Each stage lights up as it reaches the middle of the screen and its
       connector draws down to the next one, so the five stages read as a
       sequence rather than as five paragraphs. */
    const railObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-live');
            railObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -45% 0px' }
    );

    /* ------------------------------------------------ pointer effects --- */
    /* Touch screens have no hover, and a tilt that only fires on tap is worse
       than none, so everything below is for fine pointers only. */
    const fine = window.matchMedia('(pointer: fine)').matches && !reduce;
    const CARD_SELECTOR = '.svc, .commit, .uniform, .diff, .licplate';

    let pointerFrame = 0;
    let pending = null;

    const applyPointer = () => {
      pointerFrame = 0;
      if (!pending) return;
      const { card, x, y } = pending;
      pending = null;
      const r = card.getBoundingClientRect();
      const px = (x - r.left) / r.width;
      const py = (y - r.top) / r.height;
      card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      if (card.dataset.tilt !== 'off') {
        card.style.setProperty('--rx', `${((0.5 - py) * 5).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${((px - 0.5) * 6).toFixed(2)}deg`);
      }
    };

    const onPointerMove = (e) => {
      const card = e.target.closest?.(CARD_SELECTOR);
      if (!card) return;
      card.classList.add('fx-live');
      pending = { card, x: e.clientX, y: e.clientY };
      if (!pointerFrame) pointerFrame = requestAnimationFrame(applyPointer);
    };

    const onPointerOut = (e) => {
      const card = e.target.closest?.(CARD_SELECTOR);
      if (!card || card.contains(e.relatedTarget)) return;
      card.classList.remove('fx-live');
      card.style.removeProperty('--rx');
      card.style.removeProperty('--ry');
    };

    /* --------------------------------------------- magnetic buttons ----- */
    /* A few pixels of pull towards the cursor. Enough to feel responsive,
       small enough that the button never runs away from the click. */
    const PULL = 6;
    const onBtnMove = (e) => {
      const btn = e.target.closest?.('.btn--primary');
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      btn.style.setProperty('--pull-x', `${(((e.clientX - r.left) / r.width - 0.5) * PULL * 2).toFixed(1)}px`);
      btn.style.setProperty('--pull-y', `${(((e.clientY - r.top) / r.height - 0.5) * PULL).toFixed(1)}px`);
    };
    const onBtnOut = (e) => {
      const btn = e.target.closest?.('.btn--primary');
      if (!btn || btn.contains(e.relatedTarget)) return;
      btn.style.removeProperty('--pull-x');
      btn.style.removeProperty('--pull-y');
    };

    if (fine) {
      document.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('pointerout', onPointerOut, { passive: true });
      document.addEventListener('pointermove', onBtnMove, { passive: true });
      document.addEventListener('pointerout', onBtnOut, { passive: true });
    }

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
      railObserver.disconnect();
      if (pointerFrame) cancelAnimationFrame(pointerFrame);
      if (fine) {
        document.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('pointerout', onPointerOut);
        document.removeEventListener('pointermove', onBtnMove);
        document.removeEventListener('pointerout', onBtnOut);
      }
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  return null;
}
