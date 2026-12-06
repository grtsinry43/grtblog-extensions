import { definePageEffect } from '@grtblog/extension-sdk';
import { createScope, num } from '../../../shared/dom';
import './style.css';

export default definePageEffect({
  mount(_target, { params, contentRoot }, sdk) {
    if (!contentRoot || sdk.reducedMotion || typeof IntersectionObserver === 'undefined') return;

    const scope = createScope(sdk);
    const distance = Math.round(num(params.distance, 14, 0, 40));
    const duration = Math.round(num(params.duration, 520, 160, 1200));

    contentRoot.style.setProperty('--grt-pe-reveal-y', `${distance}px`);
    contentRoot.style.setProperty('--grt-pe-reveal-ms', `${duration}ms`);

    const targets = Array.from(contentRoot.children).filter(
      (el): el is HTMLElement => el instanceof HTMLElement,
    );

    const vh = window.innerHeight || 800;
    const pending = new Set<HTMLElement>();

    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      // Never hide anything already inside or above the initial viewport.
      if (rect.top > vh * 0.96) {
        el.classList.add('grt-pe-reveal-pending');
        pending.add(el);
      }
    }

    if (!pending.size) {
      contentRoot.style.removeProperty('--grt-pe-reveal-y');
      contentRoot.style.removeProperty('--grt-pe-reveal-ms');
      return scope.dispose;
    }

    const show = (el: HTMLElement) => {
      el.classList.remove('grt-pe-reveal-pending');
      el.classList.add('grt-pe-reveal-shown');
      pending.delete(el);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target instanceof HTMLElement) {
            show(entry.target);
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.02 },
    );

    for (const el of pending) observer.observe(el);

    scope.add(
      sdk.onReducedMotionChange((reduced) => {
        if (reduced) {
          for (const el of [...pending]) show(el);
          observer.disconnect();
        }
      }),
    );

    scope.add(() => {
      observer.disconnect();
      for (const el of targets) {
        el.classList.remove('grt-pe-reveal-pending', 'grt-pe-reveal-shown');
      }
      contentRoot.style.removeProperty('--grt-pe-reveal-y');
      contentRoot.style.removeProperty('--grt-pe-reveal-ms');
    });

    return scope.dispose;
  },
});
