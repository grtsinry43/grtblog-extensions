import { defineBlock } from '@grtblog/extension-sdk';
import { createBlockRoot, createScope, h, num, pick, s } from '../../../shared/dom';
import './style.css';

const TYPES = ['bar', 'line', 'donut'] as const;
type ChartType = (typeof TYPES)[number];

interface Datum {
  label: string;
  value: number;
}

const PALETTE = [
  'var(--grt-jade-600)',
  'var(--grt-jade-400)',
  'var(--grt-amber-500)',
  'var(--grt-ink-600)',
  'var(--grt-cinnabar-500)',
  'var(--grt-bamboo-500)',
  'var(--grt-ink-400)',
];

function parseData(body: string): Datum[] {
  const trimmed = body.trim();
  if (!trimmed) return [];

  if (trimmed.startsWith('[')) {
    try {
      const arr = JSON.parse(trimmed) as unknown[];
      return arr
        .map((item) => {
          if (typeof item !== 'object' || !item) return null;
          const rec = item as Record<string, unknown>;
          const label = String(rec.label ?? rec.name ?? rec.x ?? '').trim();
          const value = Number(rec.value ?? rec.y);
          return label && Number.isFinite(value) ? { label, value } : null;
        })
        .filter((d): d is Datum => d !== null);
    } catch {
      /* fallback */
    }
  }

  const out: Datum[] = [];
  for (const raw of trimmed.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const parts = line.split(/[,:\t|]/).map((p) => p.trim());
    if (parts.length < 2) continue;
    const value = Number.parseFloat(parts[parts.length - 1]);
    const label = parts.slice(0, -1).join(' ');
    if (label && Number.isFinite(value)) out.push({ label, value });
  }
  return out;
}

function niceMax(maxVal: number): number {
  if (maxVal <= 0) return 10;
  const exp = Math.floor(Math.log10(maxVal));
  const pow = 10 ** exp;
  const frac = maxVal / pow;
  const nice = frac <= 1 ? 1 : frac <= 2 ? 2 : frac <= 5 ? 5 : 10;
  return nice * pow;
}

function formatVal(v: number, unit: string): string {
  const formatted = Number.isInteger(v) ? v.toLocaleString('zh-CN') : v.toFixed(1);
  return unit ? `${formatted} ${unit}` : formatted;
}

export default defineBlock({
  mount(target, { attrs, body }, sdk) {
    const scope = createScope(sdk);
    const root = createBlockRoot(target, sdk, scope, 'grt-chart');
    const type: ChartType = pick(attrs.type, TYPES, 'bar');
    const title = (attrs.title ?? '').trim();
    const unit = (attrs.unit ?? '').trim();
    const height = Math.round(num(attrs.height, 220, 140, 460));
    const data = parseData(body ?? '');

    if (!data.length) {
      root.appendChild(
        h(
          'div',
          { class: 'grt-card' },
          h('div', { class: 'grt-bar' }),
          h(
            'div',
            { class: 'grt-body' },
            h('p', { class: 'grt-title grt-serif' }, title || '暂无图表数据'),
            h('p', { class: 'grt-desc' }, '在正文每行填写「标签, 数值」即可生成图表'),
          ),
        ),
      );
      return scope.dispose;
    }

    const readout = h('span', { class: 'grt-chart-readout grt-mono', 'aria-live': 'polite' }, unit ? `单位 · ${unit}` : '');
    const stage = h('div', { class: 'grt-chart-stage' });
    const header =
      title || unit
        ? h(
            'div',
            { class: 'grt-chart-head' },
            h('div', { class: 'grt-chart-title-wrap' }, title ? h('h4', { class: 'grt-title grt-serif grt-chart-title' }, title) : null, h('span', { class: 'grt-rule' })),
            readout,
          )
        : h('div', { class: 'grt-chart-head grt-chart-head--minimal' }, readout);

    const card = h(
      'div',
      { class: 'grt-card grt-card--ornate grt-chart-card' },
      h('div', { class: 'grt-bar grt-bar--accent' }),
      h('div', { class: 'grt-body grt-chart-body' }, header, stage),
    );
    root.appendChild(card);

    const setActive = (d: Datum | null) => {
      if (!d) {
        readout.textContent = unit ? `单位 · ${unit}` : '';
        readout.classList.remove('is-active');
      } else {
        readout.textContent = `${d.label}  ${formatVal(d.value, unit)}`;
        readout.classList.add('is-active');
      }
    };

    if (type === 'donut') {
      const total = data.reduce((sum, d) => sum + Math.max(0, d.value), 0) || 1;
      const size = Math.min(height, 200);
      const r = size * 0.37;
      const stroke = Math.max(14, size * 0.12);
      const cx = size / 2;
      const cy = size / 2;
      const circ = 2 * Math.PI * r;

      const svgEl = s('svg', { viewBox: `0 0 ${size} ${size}`, width: size, height: size, class: 'grt-chart-donut-svg' });
      const centerVal = s('text', { x: cx, y: cy - 2, 'text-anchor': 'middle', class: 'grt-chart-center-val' }, document.createTextNode(formatVal(total, '')));
      const centerSub = s('text', { x: cx, y: cy + 15, 'text-anchor': 'middle', class: 'grt-chart-center-sub' }, document.createTextNode(unit || '总计'));

      const legend = h('ul', { class: 'grt-chart-legend' });
      let offset = 0;

      data.forEach((d, idx) => {
        const val = Math.max(0, d.value);
        const frac = val / total;
        const dash = frac * circ;
        const color = PALETTE[idx % PALETTE.length];
        const seg = s('circle', {
          cx,
          cy,
          r,
          fill: 'none',
          stroke: color,
          'stroke-width': stroke,
          'stroke-dasharray': `${Math.max(0, dash - 2)} ${circ}`,
          'stroke-dashoffset': -offset,
          transform: `rotate(-90 ${cx} ${cy})`,
          class: 'grt-chart-seg',
        });
        offset += dash;

        const pct = `${(frac * 100).toFixed(1)}%`;
        const dot = h('i', { class: 'grt-chart-dot' });
        dot.style.background = color;
        const li = h(
          'li',
          { class: 'grt-chart-legend-item', tabindex: 0 },
          dot,
          h('span', { class: 'grt-chart-legend-label' }, d.label),
          h('span', { class: 'grt-chart-legend-val grt-mono' }, formatVal(d.value, unit)),
          h('span', { class: 'grt-chart-legend-pct grt-mono' }, pct),
        );

        const enter = () => {
          setActive(d);
          centerVal.textContent = pct;
          centerSub.textContent = d.label.slice(0, 10);
          seg.classList.add('is-hot');
          li.classList.add('is-hot');
        };
        const leave = () => {
          setActive(null);
          centerVal.textContent = formatVal(total, '');
          centerSub.textContent = unit || '总计';
          seg.classList.remove('is-hot');
          li.classList.remove('is-hot');
        };

        scope.on(seg, 'pointerenter', enter);
        scope.on(seg, 'pointerleave', leave);
        scope.on(li, 'pointerenter', enter);
        scope.on(li, 'pointerleave', leave);
        scope.on(li, 'focus', enter);
        scope.on(li, 'blur', leave);

        svgEl.appendChild(seg);
        legend.appendChild(li);
      });

      svgEl.appendChild(centerVal);
      svgEl.appendChild(centerSub);
      stage.appendChild(h('div', { class: 'grt-chart-donut' }, svgEl, legend));
      return scope.dispose;
    }

    const W = 560;
    const H = height;
    const padL = 42;
    const padR = 14;
    const padT = 18;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxRaw = Math.max(...data.map((d) => Math.max(0, d.value)));
    const maxY = niceMax(maxRaw);
    const ticks = 4;

    const svgEl = s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'grt-chart-svg', role: 'img', 'aria-label': title || '统计图表' });

    for (let i = 0; i <= ticks; i++) {
      const frac = i / ticks;
      const y = padT + plotH * (1 - frac);
      const val = maxY * frac;
      svgEl.appendChild(s('line', { x1: padL, x2: W - padR, y1: y, y2: y, class: i === 0 ? 'grt-chart-axis' : 'grt-chart-grid' }));
      svgEl.appendChild(
        s('text', { x: padL - 10, y: y + 3.5, 'text-anchor': 'end', class: 'grt-chart-tick' }, document.createTextNode(Number.isInteger(val) ? String(val) : val.toFixed(1))),
      );
    }

    if (type === 'bar') {
      const gradId = `grt-bar-${Math.random().toString(36).slice(2, 7)}`;
      svgEl.appendChild(
        s(
          'defs',
          {},
          s(
            'linearGradient',
            { id: gradId, x1: '0', y1: '0', x2: '0', y2: '1' },
            s('stop', { offset: '0%', 'stop-color': 'var(--grt-jade-500)', 'stop-opacity': '0.92' }),
            s('stop', { offset: '100%', 'stop-color': 'var(--grt-jade-600)', 'stop-opacity': '0.45' }),
          ),
        ),
      );
      const slot = plotW / data.length;
      const barW = Math.min(38, Math.max(10, slot * 0.52));
      data.forEach((d, i) => {
        const cx = padL + slot * (i + 0.5);
        const hVal = (Math.max(0, d.value) / maxY) * plotH;
        const y = padT + plotH - hVal;
        const rect = s('rect', {
          x: cx - barW / 2,
          y,
          width: barW,
          height: Math.max(1, hVal),
          rx: 2,
          fill: `url(#${gradId})`,
          class: 'grt-chart-bar',
          tabindex: 0,
        });
        const valText = s('text', { x: cx, y: Math.max(11, y - 6), 'text-anchor': 'middle', class: 'grt-chart-val' }, document.createTextNode(formatVal(d.value, '')));
        const label = s('text', { x: cx, y: H - 10, 'text-anchor': 'middle', class: 'grt-chart-xlabel' }, document.createTextNode(d.label.slice(0, 8)));

        const enter = () => {
          setActive(d);
          rect.classList.add('is-hot');
          valText.classList.add('is-hot');
        };
        const leave = () => {
          setActive(null);
          rect.classList.remove('is-hot');
          valText.classList.remove('is-hot');
        };
        scope.on(rect, 'pointerenter', enter);
        scope.on(rect, 'pointerleave', leave);
        scope.on(rect, 'focus', enter);
        scope.on(rect, 'blur', leave);

        svgEl.appendChild(rect);
        svgEl.appendChild(valText);
        svgEl.appendChild(label);
      });
    } else {
      const step = data.length > 1 ? plotW / (data.length - 1) : 0;
      const pts = data.map((d, i) => ({
        d,
        x: data.length > 1 ? padL + step * i : padL + plotW / 2,
        y: padT + plotH - (Math.max(0, d.value) / maxY) * plotH,
      }));
      const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
      const areaPath = `${linePath} L${pts[pts.length - 1].x.toFixed(1)} ${padT + plotH} L${pts[0].x.toFixed(1)} ${padT + plotH} Z`;

      const gradId = `grt-area-${Math.random().toString(36).slice(2, 7)}`;
      svgEl.appendChild(
        s(
          'defs',
          {},
          s(
            'linearGradient',
            { id: gradId, x1: '0', y1: '0', x2: '0', y2: '1' },
            s('stop', { offset: '0%', 'stop-color': 'var(--grt-jade-500)', 'stop-opacity': '0.2' }),
            s('stop', { offset: '100%', 'stop-color': 'var(--grt-jade-500)', 'stop-opacity': '0' }),
          ),
        ),
      );
      svgEl.appendChild(s('path', { d: areaPath, fill: `url(#${gradId})` }));
      svgEl.appendChild(s('path', { d: linePath, fill: 'none', class: 'grt-chart-line' }));

      const labelStep = Math.max(1, Math.ceil(data.length / 8));
      pts.forEach(({ d, x, y }, i) => {
        if (i % labelStep === 0 || i === pts.length - 1) {
          svgEl.appendChild(s('text', { x, y: H - 10, 'text-anchor': 'middle', class: 'grt-chart-xlabel' }, document.createTextNode(d.label.slice(0, 8))));
        }
        const guide = s('line', { x1: x, x2: x, y1: y, y2: padT + plotH, class: 'grt-chart-guide' });
        const dot = s('circle', { cx: x, cy: y, r: 3.8, class: 'grt-chart-point', tabindex: 0 });
        const hit = s('circle', { cx: x, cy: y, r: 14, fill: 'transparent', class: 'grt-chart-hit' });
        const enter = () => {
          setActive(d);
          dot.classList.add('is-hot');
          guide.classList.add('is-hot');
        };
        const leave = () => {
          setActive(null);
          dot.classList.remove('is-hot');
          guide.classList.remove('is-hot');
        };
        scope.on(hit, 'pointerenter', enter);
        scope.on(hit, 'pointerleave', leave);
        scope.on(dot, 'focus', enter);
        scope.on(dot, 'blur', leave);
        svgEl.appendChild(guide);
        svgEl.appendChild(dot);
        svgEl.appendChild(hit);
      });
    }

    stage.appendChild(svgEl);
    return scope.dispose;
  },
});
