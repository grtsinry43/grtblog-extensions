import { defineBlock } from '@grtblog/extension-sdk';
import { createBlockRoot, createScope, h, num, safeUrl, svg } from '../../../shared/dom';
import { icons } from '../../../shared/icons';
import './style.css';

type Provider = 'bilibili' | 'youtube' | 'vimeo' | 'file';

interface Resolved {
  provider: Provider;
  label: string;
  embed: string;
  page: string;
  cover: string;
}

function resolveSource(raw: string, start: number): Resolved | null {
  const value = raw.trim();
  if (!value) return null;

  // Bare BV / av id
  const bare = /^(BV[0-9A-Za-z]{10}|av\d+)$/i.exec(value);
  const url = bare ? null : safeUrl(value);
  if (!bare && !url) return null;

  const t = start > 0 ? Math.floor(start) : 0;

  if (bare || /(^|\.)bilibili\.com$/.test(new URL(url!).hostname)) {
    let bvid = '';
    let aid = '';
    let page = 1;
    if (bare) {
      if (/^BV/i.test(value)) bvid = value;
      else aid = value.slice(2);
    } else {
      const u = new URL(url!);
      const m = /\/video\/(BV[0-9A-Za-z]{10}|av(\d+))/i.exec(u.pathname);
      if (!m) return null;
      if (m[2]) aid = m[2];
      else bvid = m[1];
      page = Math.max(1, Number.parseInt(u.searchParams.get('p') ?? '1', 10) || 1);
    }
    const q = new URLSearchParams({ page: String(page), autoplay: '1', high_quality: '1', danmaku: '0' });
    if (bvid) q.set('bvid', bvid);
    else q.set('aid', aid);
    if (t) q.set('t', String(t));
    return {
      provider: 'bilibili',
      label: 'Bilibili',
      embed: `https://player.bilibili.com/player.html?${q}`,
      page: bvid ? `https://www.bilibili.com/video/${bvid}` : `https://www.bilibili.com/video/av${aid}`,
      cover: '',
    };
  }

  const u = new URL(url!);
  const host = u.hostname.replace(/^www\.|^m\./, '');

  if (host === 'youtube.com' || host === 'youtu.be' || host === 'youtube-nocookie.com') {
    let id = '';
    if (host === 'youtu.be') id = u.pathname.slice(1);
    else if (u.pathname.startsWith('/watch')) id = u.searchParams.get('v') ?? '';
    else id = /^\/(?:embed|shorts|live)\/([\w-]{11})/.exec(u.pathname)?.[1] ?? '';
    if (!/^[\w-]{11}$/.test(id)) return null;
    const q = new URLSearchParams({ autoplay: '1', rel: '0' });
    if (t) q.set('start', String(t));
    return {
      provider: 'youtube',
      label: 'YouTube',
      embed: `https://www.youtube-nocookie.com/embed/${id}?${q}`,
      page: `https://www.youtube.com/watch?v=${id}`,
      cover: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    };
  }

  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const id = /(\d{6,})/.exec(u.pathname)?.[1];
    if (!id) return null;
    return {
      provider: 'vimeo',
      label: 'Vimeo',
      embed: `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1${t ? `#t=${t}s` : ''}`,
      page: `https://vimeo.com/${id}`,
      cover: '',
    };
  }

  if (/\.(mp4|webm|ogv|mov|m3u8)(\?|#|$)/i.test(u.pathname + u.search)) {
    return { provider: 'file', label: 'Video', embed: u.href, page: u.href, cover: '' };
  }

  return null;
}

function parseRatio(raw: string | undefined): string {
  const m = /^\s*(\d+(?:\.\d+)?)\s*[:/x]\s*(\d+(?:\.\d+)?)\s*$/.exec(raw ?? '');
  return m ? `${m[1]} / ${m[2]}` : '16 / 9';
}

export default defineBlock({
  mount(target, { attrs }, sdk) {
    const scope = createScope(sdk);
    const root = createBlockRoot(target, sdk, scope, 'grt-video');
    const title = (attrs.title ?? '').trim();
    const start = num(attrs.start, 0, 0);
    const src = resolveSource(attrs.src ?? '', start);

    if (!src) {
      root.appendChild(
        h(
          'div',
          { class: 'grt-card grt-video-empty' },
          h('div', { class: 'grt-bar' }),
          h(
            'div',
            { class: 'grt-body' },
            h('p', { class: 'grt-eyebrow' }, 'Video'),
            h('p', { class: 'grt-title' }, title || '无法识别的视频地址'),
            h('p', { class: 'grt-desc' }, '支持 B 站、YouTube、Vimeo 链接或 mp4 / webm 文件'),
          ),
        ),
      );
      return scope.dispose;
    }

    const frame = h('div', { class: 'grt-video-frame' });
    frame.style.aspectRatio = parseRatio(attrs.ratio);
    const figure = h('figure', { class: 'grt-video' }, frame);
    root.appendChild(figure);

    const cover = safeUrl(attrs.cover) || src.cover;

    if (src.provider === 'file') {
      const video = h('video', {
        class: 'grt-video-media',
        src: src.embed,
        controls: true,
        preload: 'none',
        playsinline: true,
        poster: cover || null,
        'aria-label': title || '视频',
      });
      if (start > 0) {
        scope.on(video, 'loadedmetadata', () => (video.currentTime = start), { once: true });
      }
      frame.appendChild(video);
    } else {
      const facade = h(
        'button',
        { type: 'button', class: 'grt-video-facade', 'aria-label': `播放${title ? `：${title}` : '视频'}` },
        cover
          ? h('img', { class: 'grt-video-cover', src: cover, alt: '', loading: 'lazy', decoding: 'async', referrerpolicy: 'no-referrer' })
          : h('span', { class: 'grt-video-paper', 'aria-hidden': 'true' }),
        h('span', { class: 'grt-video-shade', 'aria-hidden': 'true' }),
        h('span', { class: 'grt-video-play', 'aria-hidden': 'true' }, svg(icons.play)),
        h(
          'span',
          { class: 'grt-video-meta' },
          h('span', { class: 'grt-video-provider' }, src.label, h('i'), '点击播放'),
          title ? h('span', { class: 'grt-video-title' }, title) : null,
        ),
      );

      scope.on(
        facade,
        'click',
        () => {
          const iframe = h('iframe', {
            class: 'grt-video-media',
            src: src.embed,
            title: title || `${src.label} 视频`,
            allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen',
            allowfullscreen: true,
            referrerpolicy: 'strict-origin-when-cross-origin',
            loading: 'eager',
          });
          frame.replaceChildren(iframe);
          frame.classList.add('is-playing');
        },
        { once: true },
      );
      frame.appendChild(facade);
    }

    figure.appendChild(
      h(
        'figcaption',
        { class: 'grt-video-caption' },
        h('span', null, title || src.label),
        h(
          'a',
          { href: src.page, target: '_blank', rel: 'noopener noreferrer' },
          `在 ${src.label === 'Video' ? '新标签页' : src.label} 打开`,
          svg(icons.arrowUpRight),
        ),
      ),
    );

    return scope.dispose;
  },
});
