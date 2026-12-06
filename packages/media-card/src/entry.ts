import { defineBlock } from '@grtblog/extension-sdk';
import { createBlockRoot, createScope, h, num, pick, s, safeUrl, svg } from '../../../shared/dom';
import { icons } from '../../../shared/icons';
import './style.css';

const TYPES = ['book', 'movie', 'music', 'game'] as const;
type MediaType = (typeof TYPES)[number];

const TYPE_META: Record<MediaType, string> = {
  book: 'Book · 书籍',
  movie: 'Film · 影视',
  music: 'Album · 专辑',
  game: 'Game · 游戏',
};

function renderStars(score: number): HTMLElement {
  const wrap = h('span', { class: 'grt-mc-stars', 'aria-label': `${score} / 5 分` });
  for (let i = 1; i <= 5; i++) {
    const fill = Math.max(0, Math.min(1, score - (i - 1)));
    const star = s('svg', { viewBox: '0 0 24 24', width: 13, height: 13, 'aria-hidden': 'true' });
    const d = 'M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9Z';
    if (fill >= 0.85) {
      star.appendChild(s('path', { d, fill: 'currentColor', stroke: 'currentColor', 'stroke-width': 1.4, 'stroke-linejoin': 'round' }));
    } else if (fill >= 0.35) {
      const clipId = `half-${i}-${Math.random().toString(36).slice(2, 7)}`;
      star.appendChild(s('defs', {}, s('clipPath', { id: clipId }, s('rect', { x: 0, y: 0, width: 12, height: 24 }))));
      star.appendChild(s('path', { d, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linejoin': 'round', opacity: 0.3 }));
      star.appendChild(s('path', { d, fill: 'currentColor', 'clip-path': `url(#${clipId})` }));
    } else {
      star.appendChild(s('path', { d, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linejoin': 'round', opacity: 0.28 }));
    }
    wrap.appendChild(star);
  }
  return wrap;
}

export default defineBlock({
  mount(target, { attrs, body }, sdk) {
    const scope = createScope(sdk);
    const root = createBlockRoot(target, sdk, scope, 'grt-media-card');
    const type = pick(attrs.type, TYPES, 'book');
    const title = (attrs.title ?? '').trim() || '未命名作品';
    const creator = (attrs.creator ?? '').trim();
    const year = (attrs.year ?? '').trim();
    const status = (attrs.status ?? '').trim();
    const cover = safeUrl(attrs.cover);
    const url = safeUrl(attrs.url);
    const hasRating = attrs.rating !== undefined && attrs.rating.trim() !== '';
    const rating = hasRating ? num(attrs.rating, 0, 0, 5) : null;
    const review = (body ?? '').trim();

    const coverEl = cover
      ? h('div', { class: `grt-mc-cover grt-mc-cover--${type}` }, h('img', { src: cover, alt: title, loading: 'lazy', decoding: 'async', referrerpolicy: 'no-referrer' }))
      : h('div', { class: `grt-mc-cover grt-mc-cover--${type} grt-mc-cover--blank`, 'aria-hidden': 'true' }, h('span', { class: 'grt-serif' }, title.slice(0, 1)));

    const subParts = [creator, year, status].filter(Boolean);
    const titleNode = url
      ? h('a', { class: 'grt-mc-link', href: url, target: '_blank', rel: 'noopener noreferrer' }, title, svg(icons.arrowUpRight))
      : h('span', null, title);

    const card = h(
      'article',
      { class: 'grt-card grt-card--hover grt-card--ornate grt-mc-card' },
      cover ? h('div', { class: 'grt-mc-wash', 'aria-hidden': 'true' }, h('img', { src: cover, alt: '', loading: 'lazy' })) : null,
      h('div', { class: 'grt-bar grt-bar--accent' }),
      h(
        'div',
        { class: 'grt-mc-inner' },
        coverEl,
        h(
          'div',
          { class: 'grt-mc-info' },
          h('div', { class: 'grt-mc-kicker' }, h('span', { class: 'grt-eyebrow' }, TYPE_META[type]), h('span', { class: 'grt-rule' })),
          h('h4', { class: 'grt-title grt-mc-title grt-serif' }, titleNode),
          subParts.length ? h('p', { class: 'grt-mc-sub' }, subParts.join(' · ')) : null,
          rating !== null
            ? h('div', { class: 'grt-mc-rating' }, renderStars(rating), h('span', { class: 'grt-mono grt-mc-score' }, rating.toFixed(1)))
            : null,
          review ? h('p', { class: 'grt-mc-review' }, review) : null,
        ),
      ),
    );

    root.appendChild(card);
    return scope.dispose;
  },
});
