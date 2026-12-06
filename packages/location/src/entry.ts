import { defineBlock } from '@grtblog/extension-sdk';
import { createBlockRoot, createScope, h, svg } from '../../../shared/dom';
import { icons } from '../../../shared/icons';
import './style.css';

const CONTOUR_SVG = `<svg viewBox="0 0 280 140" fill="none" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
  <g stroke="currentColor" stroke-width="0.9" opacity="0.22">
    <path d="M120 -10 C 160 22, 170 46, 220 38 S 270 10, 300 32"/>
    <path d="M90 18 C 145 48, 175 74, 232 62 S 275 44, 305 64"/>
    <path d="M110 56 C 160 82, 188 106, 240 94 S 278 78, 305 98"/>
    <path d="M135 96 C 180 118, 210 132, 260 122 S 285 112, 308 126"/>
    <circle cx="228" cy="64" r="22" stroke-dasharray="2 3"/>
    <circle cx="228" cy="64" r="42" stroke-dasharray="2 4" opacity="0.55"/>
    <line x1="228" y1="12" x2="228" y2="116" stroke-dasharray="2 4" opacity="0.45"/>
    <line x1="176" y1="64" x2="280" y2="64" stroke-dasharray="2 4" opacity="0.45"/>
  </g>
  <circle cx="228" cy="64" r="3.5" fill="var(--grt-jade-500)"/>
  <circle cx="228" cy="64" r="8.5" stroke="var(--grt-jade-500)" stroke-width="1" opacity="0.45"/>
</svg>`;

function parseCoord(raw: string | undefined, min: number, max: number): number | null {
  if (!raw || !raw.trim()) return null;
  const n = Number.parseFloat(raw);
  return Number.isFinite(n) && n >= min && n <= max ? n : null;
}

function formatCoords(lat: number, lng: number): string {
  const ns = lat >= 0 ? 'N' : 'S';
  const ew = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}° ${ns}  /  ${Math.abs(lng).toFixed(4)}° ${ew}`;
}

export default defineBlock({
  mount(target, { attrs, body }, sdk) {
    const scope = createScope(sdk);
    const root = createBlockRoot(target, sdk, scope, 'grt-loc');
    const name = (attrs.name ?? '').trim() || '未命名地点';
    const address = (attrs.address ?? '').trim();
    const date = (attrs.date ?? '').trim();
    const lat = parseCoord(attrs.lat, -90, 90);
    const lng = parseCoord(attrs.lng, -180, 180);
    const hasCoords = lat !== null && lng !== null;
    const note = (body ?? '').trim();

    const query = encodeURIComponent([name, address].filter(Boolean).join(' '));
    const amapHref = hasCoords
      ? `https://uri.amap.com/marker?position=${lng},${lat}&name=${encodeURIComponent(name)}`
      : `https://ditu.amap.com/search?query=${query}`;
    const appleHref = hasCoords
      ? `https://maps.apple.com/?ll=${lat},${lng}&q=${encodeURIComponent(name)}`
      : `https://maps.apple.com/?q=${query}`;
    const googleHref = hasCoords
      ? `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
      : `https://www.google.com/maps/search/?api=1&query=${query}`;

    const links = h(
      'div',
      { class: 'grt-loc-links' },
      h('a', { href: amapHref, target: '_blank', rel: 'noopener noreferrer' }, '高德地图', svg(icons.arrowUpRight)),
      h('span', { class: 'grt-loc-sep', 'aria-hidden': 'true' }, '·'),
      h('a', { href: appleHref, target: '_blank', rel: 'noopener noreferrer' }, 'Apple 地图', svg(icons.arrowUpRight)),
      h('span', { class: 'grt-loc-sep', 'aria-hidden': 'true' }, '·'),
      h('a', { href: googleHref, target: '_blank', rel: 'noopener noreferrer' }, 'Google Maps', svg(icons.arrowUpRight)),
    );

    const card = h(
      'div',
      { class: 'grt-card grt-card--hover grt-card--ornate grt-loc-card' },
      h('div', { class: 'grt-loc-contour', 'aria-hidden': 'true' }, svg(CONTOUR_SVG)),
      h('div', { class: 'grt-bar grt-bar--accent' }),
      h(
        'div',
        { class: 'grt-body grt-loc-body' },
        h(
          'div',
          { class: 'grt-loc-top' },
          h('span', { class: 'grt-eyebrow' }, svg(icons.pin), date || 'Footprint'),
          h('span', { class: 'grt-rule' }),
        ),
        h('h4', { class: 'grt-title grt-loc-name grt-serif' }, name),
        address ? h('p', { class: 'grt-desc grt-loc-addr' }, address) : null,
        hasCoords ? h('p', { class: 'grt-loc-coords grt-mono' }, formatCoords(lat!, lng!)) : null,
        note ? h('p', { class: 'grt-loc-note' }, note) : null,
        links,
      ),
    );

    root.appendChild(card);
    return scope.dispose;
  },
});
