import { defineSiteEffect } from '@grtblog/extension-sdk';
import { createScope, h, num, pick } from '../../../shared/dom';
import './style.css';

const THEMES = ['snow', 'lantern', 'moon'] as const;

type ThemeName = (typeof THEMES)[number];

interface SnowSdk {
  theme: 'light' | 'dark';
  onThemeChange: (cb: (t: 'light' | 'dark') => void) => () => void;
  onReducedMotionChange: (cb: (r: boolean) => void) => () => void;
}

/**
 * Pre-renders crisp 6-branch snowflake crystal sprites onto offscreen canvases
 * so each animation frame is a single fast drawImage() call with real crystal geometry.
 */
function createCrystalSprites(dark: boolean): HTMLCanvasElement[] {
  const sizes = [28, 36];
  return sizes.map((size, variant) => {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const g = c.getContext('2d');
    if (!g) return c;

    const cx = size / 2;
    const cy = size / 2;
    const arm = size * 0.42;

    g.translate(cx, cy);
    g.lineCap = 'round';
    g.lineJoin = 'round';

    // Subtle frosty outline so snow reads cleanly on both light paper and dark ink backgrounds
    const strokeMain = dark ? 'rgba(241, 245, 249, 0.92)' : 'rgba(130, 166, 198, 0.78)';
    const strokeCore = dark ? 'rgba(255, 255, 255, 0.98)' : 'rgba(255, 255, 255, 0.92)';

    const drawCrystal = (color: string, widthScale: number) => {
      g.strokeStyle = color;
      for (let i = 0; i < 6; i++) {
        g.save();
        g.rotate((i * Math.PI) / 3);

        // Main branch
        g.lineWidth = Math.max(1, size * 0.048 * widthScale);
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(0, -arm);
        g.stroke();

        // Side chevrons
        g.lineWidth = Math.max(0.8, size * 0.036 * widthScale);
        const branchPositions = variant === 0 ? [0.46, 0.76] : [0.38, 0.64, 0.84];
        for (const t of branchPositions) {
          const y = -arm * t;
          const len = arm * (1 - t * 0.55) * 0.36;
          g.beginPath();
          g.moveTo(0, y);
          g.lineTo(-len * 0.82, y - len * 0.58);
          g.moveTo(0, y);
          g.lineTo(len * 0.82, y - len * 0.58);
          g.stroke();
        }
        g.restore();
      }
    };

    // Outer frosty rim + bright white inner highlight
    drawCrystal(strokeMain, 1.55);
    drawCrystal(strokeCore, 0.78);

    // Soft center gleam
    const glow = g.createRadialGradient(0, 0, 0, 0, 0, arm * 0.35);
    glow.addColorStop(0, dark ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.95)');
    glow.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = glow;
    g.beginPath();
    g.arc(0, 0, arm * 0.35, 0, Math.PI * 2);
    g.fill();

    return c;
  });
}

function createBokehSprite(dark: boolean): HTMLCanvasElement {
  const size = 24;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  if (!g) return c;

  const r = size / 2;
  const grad = g.createRadialGradient(r, r, 0, r, r, r);
  if (dark) {
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
    grad.addColorStop(0.45, 'rgba(226, 232, 240, 0.45)');
    grad.addColorStop(1, 'rgba(226, 232, 240, 0)');
  } else {
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    grad.addColorStop(0.5, 'rgba(148, 184, 214, 0.48)');
    grad.addColorStop(1, 'rgba(148, 184, 214, 0)');
  }
  g.fillStyle = grad;
  g.beginPath();
  g.arc(r, r, r, 0, Math.PI * 2);
  g.fill();
  return c;
}

function mountSnow(
  layer: HTMLElement,
  density: number,
  reducedMotion: boolean,
  scope: ReturnType<typeof createScope>,
  sdk: SnowSdk,
) {
  if (reducedMotion) return;

  const canvas = h('canvas', { class: 'grt-se-snow', 'aria-hidden': 'true' });
  layer.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const isMobile = window.innerWidth < 640;
  const count = Math.round(
    Math.min(isMobile ? 32 : 76, Math.max(14, (density / 100) * (isMobile ? 40 : 84))),
  );

  let w = 0;
  let hPx = 0;
  let dpr = 1;
  let dark = sdk.theme === 'dark';
  let paused = document.hidden;
  let raf = 0;
  let windTime = Math.random() * 100;

  let crystalSprites = createCrystalSprites(dark);
  let bokehSprite = createBokehSprite(dark);

  interface Flake {
    x: number;
    y: number;
    layer: 0 | 1 | 2; // 0: distant fine, 1: mid crystal, 2: near soft bokeh
    size: number;
    vy: number;
    drift: number;
    phase: number;
    phaseSpeed: number;
    rot: number;
    rotSpeed: number;
    alpha: number;
    spriteIdx: number;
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

  const makeFlake = (randomY: boolean): Flake => {
    const roll = Math.random();
    // 45% distant soft mist flakes, 42% crisp 6-point crystals, 13% near bokeh flakes
    const layerKind: 0 | 1 | 2 = roll < 0.45 ? 0 : roll < 0.87 ? 1 : 2;

    if (layerKind === 0) {
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * hPx : -10,
        layer: 0,
        size: 3.5 + Math.random() * 3.5,
        vy: 0.35 + Math.random() * 0.45,
        drift: 0.25 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: 0.008 + Math.random() * 0.008,
        rot: 0,
        rotSpeed: 0,
        alpha: 0.32 + Math.random() * 0.32,
        spriteIdx: 0,
      };
    }

    if (layerKind === 1) {
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * hPx : -24,
        layer: 1,
        size: 9 + Math.random() * 9,
        vy: 0.55 + Math.random() * 0.65,
        drift: 0.45 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: 0.012 + Math.random() * 0.01,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.018,
        alpha: 0.52 + Math.random() * 0.36,
        spriteIdx: Math.random() < 0.5 ? 0 : 1,
      };
    }

    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * hPx : -20,
      layer: 2,
      size: 10 + Math.random() * 8,
      vy: 0.9 + Math.random() * 0.75,
      drift: 0.65 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: 0.014 + Math.random() * 0.012,
      rot: 0,
      rotSpeed: 0,
      alpha: 0.35 + Math.random() * 0.3,
      spriteIdx: 0,
    };
  };

  const flakes: Flake[] = Array.from({ length: count }, () => makeFlake(true));

  const step = () => {
    if (paused) {
      raf = 0;
      return;
    }
    ctx.clearRect(0, 0, w, hPx);
    windTime += 0.004;
    // Gentle oscillating breeze
    const breeze = Math.sin(windTime) * 0.35 + Math.sin(windTime * 0.43) * 0.2;

    for (const f of flakes) {
      f.phase += f.phaseSpeed;
      f.y += f.vy;
      f.x += breeze * (0.5 + f.layer * 0.35) + Math.sin(f.phase) * f.drift;
      f.rot += f.rotSpeed;

      const pad = f.size + 8;
      if (f.y > hPx + pad) {
        f.y = -pad;
        f.x = Math.random() * w;
      }
      if (f.x > w + pad) f.x = -pad;
      else if (f.x < -pad) f.x = w + pad;

      ctx.save();
      ctx.globalAlpha = f.alpha;
      if (f.layer === 1) {
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        const sprite = crystalSprites[f.spriteIdx] ?? crystalSprites[0];
        ctx.drawImage(sprite, -f.size / 2, -f.size / 2, f.size, f.size);
      } else {
        ctx.drawImage(bokehSprite, f.x - f.size / 2, f.y - f.size / 2, f.size, f.size);
      }
      ctx.restore();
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
  scope.add(
    sdk.onThemeChange((t) => {
      dark = t === 'dark';
      crystalSprites = createCrystalSprites(dark);
      bokehSprite = createBokehSprite(dark);
    }),
  );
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

function escapeXml(str: string): string {
  return str.replace(/[<>&'"]/g, (ch) => {
    if (ch === '<') return '&lt;';
    if (ch === '>') return '&gt;';
    if (ch === '&') return '&amp;';
    if (ch === "'") return '&apos;';
    return '&quot;';
  });
}

function createLantern(char: string, side: 'left' | 'right'): HTMLElement {
  const safeChar = escapeXml(char);
  const uid = `grt-l-${side}`;
  const wrap = h('div', {
    class: `grt-se-lantern grt-se-lantern--${side}`,
    'aria-hidden': 'true',
  });

  // Refined traditional palace lantern SVG with silk ribs, warm inner glow, gold caps & tassel
  wrap.innerHTML = `
    <svg class="grt-se-lantern-svg" viewBox="0 0 88 148" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="${uid}-glow" cx="50%" cy="46%" r="54%">
          <stop offset="0%" stop-color="#fde68a" stop-opacity="0.34"/>
          <stop offset="55%" stop-color="#ef4444" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#ef4444" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${uid}-silk" cx="46%" cy="38%" r="58%">
          <stop offset="0%" stop-color="#fb7185"/>
          <stop offset="42%" stop-color="#dc2626"/>
          <stop offset="82%" stop-color="#991b1b"/>
          <stop offset="100%" stop-color="#7f1d1d"/>
        </radialGradient>
        <linearGradient id="${uid}-gold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#b45309"/>
          <stop offset="50%" stop-color="#fcd34d"/>
          <stop offset="100%" stop-color="#b45309"/>
        </linearGradient>
      </defs>

      <!-- Warm ambient halo -->
      <circle cx="44" cy="56" r="42" fill="url(#${uid}-glow)"/>

      <!-- Hanging silk cord -->
      <line x1="44" y1="0" x2="44" y2="24" stroke="url(#${uid}-gold)" stroke-width="1.6"/>
      <circle cx="44" cy="23" r="2.2" fill="#f59e0b"/>

      <!-- Top palace cap -->
      <rect x="30" y="24" width="28" height="4.5" rx="2" fill="url(#${uid}-gold)"/>
      <rect x="34" y="28.5" width="20" height="2" rx="1" fill="#92400e"/>

      <!-- Silk lantern body -->
      <ellipse cx="44" cy="57" rx="26" ry="26.5" fill="url(#${uid}-silk)"/>

      <!-- Delicate curved bamboo ribs -->
      <ellipse cx="44" cy="57" rx="18" ry="26" stroke="#fca5a5" stroke-opacity="0.28" stroke-width="0.9"/>
      <ellipse cx="44" cy="57" rx="9.5" ry="26.3" stroke="#fca5a5" stroke-opacity="0.24" stroke-width="0.8"/>

      <!-- Inner warm paper medallion -->
      <circle cx="44" cy="57" r="11.5" fill="#7f1d1d" fill-opacity="0.28" stroke="#fcd34d" stroke-opacity="0.45" stroke-width="0.8"/>
      <text x="44" y="62.2" text-anchor="middle" fill="#fef3c7" font-family="'Noto Serif SC', 'Songti SC', Georgia, serif" font-size="14.5" font-weight="600">${safeChar}</text>

      <!-- Bottom gold cap -->
      <rect x="34" y="83" width="20" height="2" rx="1" fill="#92400e"/>
      <rect x="31" y="85" width="26" height="4" rx="1.8" fill="url(#${uid}-gold)"/>

      <!-- Chinese knot & flowing silk tassels -->
      <g class="grt-se-lantern-tassel-group">
        <line x1="44" y1="89" x2="44" y2="98" stroke="#d97706" stroke-width="1.4"/>
        <rect x="40.5" y="96.5" width="7" height="7" rx="1.5" transform="rotate(45 44 100)" fill="#b91c1c" stroke="#fcd34d" stroke-width="0.9"/>
        <circle cx="44" cy="107.5" r="2.2" fill="#f59e0b"/>
        <path d="M44 110 L40.5 138" stroke="#dc2626" stroke-width="1.3" stroke-linecap="round" opacity="0.82"/>
        <path d="M44 110 L44 142" stroke="#b91c1c" stroke-width="1.6" stroke-linecap="round" opacity="0.92"/>
        <path d="M44 110 L47.5 138" stroke="#dc2626" stroke-width="1.3" stroke-linecap="round" opacity="0.82"/>
      </g>
    </svg>
  `;

  return wrap;
}

function createMoonScene(): HTMLElement {
  const wrap = h('div', {
    class: 'grt-se-moon-scene',
    'aria-hidden': 'true',
  });

  // Poetic Mid-Autumn corner vignette: soft silver-gold full moon, subtle maria texture, drifting clouds, osmanthus sprig & quiet stars
  wrap.innerHTML = `
    <svg class="grt-se-moon-svg" viewBox="0 0 260 165" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="grt-m-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef3c7" stop-opacity="0.48"/>
          <stop offset="45%" stop-color="#fde68a" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="#fde68a" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="grt-m-disc" cx="38%" cy="34%" r="65%">
          <stop offset="0%" stop-color="#fffef7"/>
          <stop offset="55%" stop-color="#fef3c7"/>
          <stop offset="100%" stop-color="#f3d082"/>
        </radialGradient>
        <linearGradient id="grt-m-cloud" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="currentColor" stop-opacity="0"/>
          <stop offset="35%" stop-color="currentColor" stop-opacity="0.22"/>
          <stop offset="70%" stop-color="currentColor" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="currentColor" stop-opacity="0"/>
        </linearGradient>
      </defs>

      <!-- Quiet twinkling stars -->
      <g class="grt-se-moon-stars" fill="currentColor">
        <circle class="grt-se-star grt-se-star--1" cx="46" cy="34" r="1.4"/>
        <circle class="grt-se-star grt-se-star--2" cx="98" cy="22" r="1.1"/>
        <circle class="grt-se-star grt-se-star--3" cx="72" cy="78" r="1"/>
        <circle class="grt-se-star grt-se-star--2" cx="122" cy="112" r="1.2"/>
      </g>

      <!-- Soft breathing moonlight halo -->
      <circle class="grt-se-moon-halo" cx="176" cy="64" r="56" fill="url(#grt-m-halo)"/>

      <!-- Full moon with subtle lunar maria shadows -->
      <g class="grt-se-moon-body">
        <circle cx="176" cy="64" r="28" fill="url(#grt-m-disc)"/>
        <circle cx="167" cy="56" r="7" fill="#d97706" opacity="0.08"/>
        <circle cx="185" cy="71" r="9.5" fill="#b45309" opacity="0.06"/>
        <circle cx="179" cy="51" r="4.5" fill="#d97706" opacity="0.06"/>
      </g>

      <!-- Minimal ink-wash osmanthus sprig entering from top-right -->
      <g class="grt-se-osmanthus" stroke="currentColor" stroke-linecap="round">
        <path d="M260 22 C238 30, 220 44, 198 62" stroke-width="1.3" opacity="0.32"/>
        <path d="M234 33 C224 27, 214 25, 204 28" stroke-width="1" opacity="0.26"/>
        <path d="M222 44 C216 54, 212 63, 208 72" stroke-width="1" opacity="0.24"/>
        <!-- Delicate leaves -->
        <path d="M214 27 Q207 20 202 27 Q209 30 214 27Z" fill="currentColor" stroke="none" opacity="0.22"/>
        <path d="M232 39 Q241 40 242 47 Q233 46 232 39Z" fill="currentColor" stroke="none" opacity="0.2"/>
        <path d="M209 55 Q201 52 197 58 Q205 61 209 55Z" fill="currentColor" stroke="none" opacity="0.22"/>
        <!-- Tiny golden osmanthus blossoms -->
        <g fill="#f59e0b" stroke="none" opacity="0.72">
          <circle cx="222" cy="36" r="1.5"/>
          <circle cx="225" cy="39" r="1.2"/>
          <circle cx="218" cy="41" r="1.3"/>
          <circle cx="206" cy="52" r="1.4"/>
          <circle cx="211" cy="59" r="1.1"/>
        </g>
      </g>

      <!-- Drifting translucent clouds -->
      <g class="grt-se-cloud grt-se-cloud--1">
        <path d="M96 84 C112 78, 126 78, 140 82 C152 75, 170 76, 182 83 C196 81, 208 83, 222 87 C198 92, 124 92, 96 84Z" fill="url(#grt-m-cloud)"/>
      </g>
      <g class="grt-se-cloud grt-se-cloud--2">
        <path d="M136 52 C148 48, 160 48, 170 51 C180 47, 192 48, 202 53 C186 56, 152 56, 136 52Z" fill="url(#grt-m-cloud)"/>
      </g>
    </svg>
  `;

  return wrap;
}

export default defineSiteEffect({
  mount(target, { params }, sdk) {
    const scope = createScope(sdk);
    const theme: ThemeName = pick(params.theme, THEMES, 'snow');
    const density = num(params.density, 40, 5, 100);
    const chars = Array.from((params.text ?? '春福').trim() || '春福');

    const layer = h('div', {
      class: `grt-se-festive grt-se-festive--${theme}`,
      'data-theme': sdk.theme,
      'data-reduced-motion': String(sdk.reducedMotion),
      'aria-hidden': 'true',
    });
    target.appendChild(layer);
    scope.add(() => layer.remove());
    scope.add(sdk.onThemeChange((t) => (layer.dataset.theme = t)));
    scope.add(sdk.onReducedMotionChange((r) => (layer.dataset.reducedMotion = String(r))));

    if (theme === 'snow') {
      mountSnow(layer, density, sdk.reducedMotion, scope, sdk);
    } else if (theme === 'lantern') {
      layer.appendChild(createLantern(chars[0] ?? '春', 'left'));
      layer.appendChild(createLantern(chars[1] ?? chars[0] ?? '福', 'right'));
    } else {
      layer.appendChild(createMoonScene());
    }

    return scope.dispose;
  },
});
