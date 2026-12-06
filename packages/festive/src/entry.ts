import { defineSiteEffect } from '@grtblog/extension-sdk';
import { createScope, h, num, pick } from '../../../shared/dom';
import './style.css';

const THEMES = ['snow', 'lantern', 'moon'] as const;

function mountSnow(layer: HTMLElement, density: number, reducedMotion: boolean, scope: ReturnType<typeof createScope>, sdk: { theme: string; onThemeChange: (cb: (t: 'light' | 'dark') => void) => () => void; onReducedMotionChange: (cb: (r: boolean) => void) => () => void }) {
  if (reducedMotion) return;

  const canvas = h('canvas', { class: 'grt-se-snow', 'aria-hidden': 'true' });
  layer.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const isMobile = window.innerWidth < 640;
  const count = Math.round(Math.min(isMobile ? 28 : 64, Math.max(10, (density / 100) * (isMobile ? 36 : 72))));

  let w = 0;
  let hPx = 0;
  let dpr = 1;
  let dark = sdk.theme === 'dark';
  let paused = document.hidden;
  let raf = 0;

  interface Flake {
    x: number;
    y: number;
    r: number;
    vy: number;
    vx: number;
    phase: number;
    alpha: number;
  }

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    hPx = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(hPx * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  const flakes: Flake[] = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * hPx,
    r: 1.2 + Math.random() * 2.2,
    vy: 0.4 + Math.random() * 0.9,
    vx: (Math.random() - 0.5) * 0.35,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.25 + Math.random() * 0.45,
  }));

  const step = () => {
    if (paused) {
      raf = 0;
      return;
    }
    ctx.clearRect(0, 0, w, hPx);
    const rgb = dark ? '245, 245, 244' : '120, 113, 108';
    for (const f of flakes) {
      f.phase += 0.015;
      f.y += f.vy;
      f.x += f.vx + Math.sin(f.phase) * 0.35;
      if (f.y > hPx + 6) {
        f.y = -6;
        f.x = Math.random() * w;
      }
      if (f.x > w + 6) f.x = -6;
      else if (f.x < -6) f.x = w + 6;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, ${f.alpha})`;
      ctx.fill();
    }
    raf = window.requestAnimationFrame(step);
  };

  const start = () => {
    if (!paused && !raf) raf = window.requestAnimationFrame(step);
  };
  const stop = () => {
    if (raf) {
      window.cancelAnimationFrame(raf);
      raf = 0;
    }
  };

  scope.on(window, 'resize', resize, { passive: true });
  scope.on(document, 'visibilitychange', () => {
    paused = document.hidden;
    if (paused) stop();
    else start();
  });
  scope.add(sdk.onThemeChange((t) => (dark = t === 'dark')));
  scope.add(
    sdk.onReducedMotionChange((r) => {
      if (r) {
        paused = true;
        stop();
        ctx.clearRect(0, 0, w, hPx);
      }
    }),
  );
  scope.add(stop);
  start();
}

function createLantern(char: string, side: 'left' | 'right'): HTMLElement {
  return h(
    'div',
    { class: `grt-se-lantern grt-se-lantern--${side}`, 'aria-hidden': 'true' },
    h('span', { class: 'grt-se-lantern-cord' }),
    h(
      'span',
      { class: 'grt-se-lantern-body' },
      h('span', { class: 'grt-se-lantern-cap grt-se-lantern-cap--top' }),
      h('span', { class: 'grt-se-lantern-char' }, char),
      h('span', { class: 'grt-se-lantern-cap grt-se-lantern-cap--bot' }),
    ),
    h('span', { class: 'grt-se-lantern-tassel' }),
  );
}

export default defineSiteEffect({
  mount(target, { params }, sdk) {
    const scope = createScope(sdk);
    const theme = pick(params.theme, THEMES, 'snow');
    const density = num(params.density, 40, 5, 100);
    const chars = Array.from((params.text ?? '福').trim() || '福');

    const layer = h('div', {
      class: `grt-se-festive grt-se-festive--${theme}`,
      'data-reduced-motion': String(sdk.reducedMotion),
      'aria-hidden': 'true',
    });
    target.appendChild(layer);
    scope.add(() => layer.remove());
    scope.add(sdk.onReducedMotionChange((r) => (layer.dataset.reducedMotion = String(r))));

    if (theme === 'snow') {
      mountSnow(layer, density, sdk.reducedMotion, scope, sdk);
    } else if (theme === 'lantern') {
      layer.appendChild(createLantern(chars[0] ?? '福', 'left'));
      layer.appendChild(createLantern(chars[1] ?? chars[0] ?? '福', 'right'));
    } else {
      layer.appendChild(
        h(
          'div',
          { class: 'grt-se-moon', 'aria-hidden': 'true' },
          h('span', { class: 'grt-se-moon-halo' }),
          h('span', { class: 'grt-se-moon-disc' }),
        ),
      );
    }

    return scope.dispose;
  },
});
