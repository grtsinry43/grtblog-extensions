import { defineBlock } from '@grtblog/extension-sdk';
import { createBlockRoot, createScope, formatClock, h, safeUrl, svg } from '../../../shared/dom';
import { icons } from '../../../shared/icons';
import './style.css';

interface LyricLine {
  time: number;
  text: string;
}

interface Track {
  title: string;
  artist: string;
  urls: string[];
  cover: string;
  lrcUrl?: string;
  lrcText?: string;
}

interface NeteaseSource {
  kind: 'song' | 'playlist' | 'album';
  label: string;
  id: string;
  pageUrl: string;
}

interface SpotifySource {
  kind: 'track' | 'playlist' | 'album';
  label: string;
  id: string;
  pageUrl: string;
  frameHeight: number;
}

interface MetingItem {
  name?: string;
  title?: string;
  artist?: string;
  author?: string;
  url?: string;
  pic?: string;
  cover?: string;
  lrc?: string;
}

const DEFAULT_METING_API = 'https://api.i-meto.com/meting/api?server=:server&type=:type&id=:id';
const EXCLUSIVE_EVENT = 'grtblog:music-play';
const METING_CACHE_TTL = 15 * 60 * 1000;

function parseNetease(raw: string): NeteaseSource | null {
  const urlStr = safeUrl(raw);
  if (!urlStr) return null;
  let u: URL;
  try {
    u = new URL(urlStr);
  } catch {
    return null;
  }
  const host = u.hostname.toLowerCase();
  if (host !== 'music.163.com' && host !== 'y.music.163.com') return null;

  const combined = `${u.pathname}${u.search}${u.hash}`;
  const kindMatch = /\/(song|playlist|album)\b/i.exec(combined);
  const idMatch = /[?&#]id=(\d+)/.exec(combined) ?? /\/(?:song|playlist|album)\/(\d+)/i.exec(combined);
  if (!kindMatch || !idMatch) return null;

  const kind = kindMatch[1].toLowerCase() as 'song' | 'playlist' | 'album';
  const id = idMatch[1];
  const label = kind === 'song' ? '网易云 · 单曲' : kind === 'playlist' ? '网易云 · 歌单' : '网易云 · 专辑';
  return { kind, label, id, pageUrl: `https://music.163.com/#/${kind}?id=${id}` };
}

function parseSpotify(raw: string): SpotifySource | null {
  const urlStr = safeUrl(raw);
  if (!urlStr) return null;
  let u: URL;
  try {
    u = new URL(urlStr);
  } catch {
    return null;
  }
  const host = u.hostname.toLowerCase();
  if (host !== 'open.spotify.com' && host !== 'play.spotify.com') return null;

  // Handles /track/<id>, /intl-zh/track/<id>, /embed/playlist/<id>, etc.
  const m = /\/(track|playlist|album)\/([A-Za-z0-9]{22})\b/.exec(u.pathname);
  if (!m) return null;

  const kind = m[1].toLowerCase() as 'track' | 'playlist' | 'album';
  const id = m[2];
  const label = kind === 'track' ? 'Spotify · 单曲' : kind === 'playlist' ? 'Spotify · 歌单' : 'Spotify · 专辑';
  return {
    kind,
    label,
    id,
    pageUrl: `https://open.spotify.com/${kind}/${id}`,
    frameHeight: kind === 'track' ? 152 : 352,
  };
}

function buildMetingUrl(customApi: string | undefined, target: NeteaseSource): string {
  const tpl = safeUrl(customApi) || DEFAULT_METING_API;
  if (tpl.includes(':id')) {
    return tpl
      .replace(':server', 'netease')
      .replace(':type', target.kind)
      .replace(':id', target.id)
      .replace(':r', String(Math.random()));
  }
  const u = new URL(tpl);
  u.searchParams.set('server', 'netease');
  u.searchParams.set('type', target.kind);
  u.searchParams.set('id', target.id);
  return u.href;
}

function readCache(key: string): Track[] | null {
  try {
    const raw = window.sessionStorage?.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { at: number; tracks: Track[] };
    return Date.now() - parsed.at < METING_CACHE_TTL ? parsed.tracks : null;
  } catch {
    return null;
  }
}

function writeCache(key: string, tracks: Track[]) {
  try {
    window.sessionStorage?.setItem(key, JSON.stringify({ at: Date.now(), tracks }));
  } catch {
    /* storage may be unavailable */
  }
}

export function parseLrc(body: string): LyricLine[] {
  const lines: LyricLine[] = [];
  const stamp = /\[(\d{1,3}):(\d{1,2})(?:[.:](\d{1,3}))?\]/g;
  for (const raw of body.split(/\r?\n/)) {
    const times: number[] = [];
    let m: RegExpExecArray | null;
    stamp.lastIndex = 0;
    while ((m = stamp.exec(raw))) {
      const frac = m[3] ? Number(`0.${m[3].padStart(2, '0')}`) : 0;
      times.push(Number(m[1]) * 60 + Number(m[2]) + frac);
    }
    const text = raw.replace(stamp, '').trim();
    if (!times.length || !text) continue;
    for (const time of times) lines.push({ time, text });
  }
  return lines.sort((a, b) => a.time - b.time);
}

function findLine(lines: LyricLine[], t: number): number {
  let lo = 0;
  let hi = lines.length - 1;
  let ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (lines[mid].time <= t + 0.15) {
      ans = mid;
      lo = mid + 1;
    } else hi = mid - 1;
  }
  return ans;
}

const pad2 = (n: number) => String(n).padStart(2, '0');

export default defineBlock({
  mount(target, { attrs, body }, sdk) {
    const scope = createScope(sdk);
    const root = createBlockRoot(target, sdk, scope, 'grt-music');
    const rawSrc = (attrs.src ?? '').trim();
    const customTitle = (attrs.title ?? '').trim();
    const customArtist = (attrs.artist ?? '').trim();
    const customCover = safeUrl(attrs.cover);
    const spotify = parseSpotify(rawSrc);

    if (spotify) {
      const embedSrc = (theme: 'light' | 'dark') =>
        `https://open.spotify.com/embed/${spotify.kind}/${spotify.id}?utm_source=generator&theme=${theme === 'dark' ? '0' : '1'}`;

      const titleNode = h('p', { class: 'grt-title grt-serif grt-music-sp-title' }, customTitle);
      titleNode.hidden = !customTitle;

      const iframe = h('iframe', {
        class: 'grt-music-sp-frame',
        src: embedSrc(sdk.theme),
        title: customTitle || spotify.label,
        allow: 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture',
        loading: 'lazy',
      });
      iframe.style.height = `${spotify.frameHeight}px`;

      scope.add(
        sdk.onThemeChange((theme) => {
          iframe.src = embedSrc(theme);
        }),
      );

      if (!customTitle) {
        fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(spotify.pageUrl)}`, { signal: scope.signal })
          .then((r) => (r.ok ? (r.json() as Promise<{ title?: string }>) : null))
          .then((data) => {
            if (data?.title) {
              titleNode.textContent = data.title;
              titleNode.hidden = false;
              iframe.title = data.title;
            }
          })
          .catch(() => {
            /* oEmbed is optional */
          });
      }

      root.appendChild(
        h(
          'div',
          { class: 'grt-card grt-card--hover grt-card--ornate grt-music-card' },
          h('div', { class: 'grt-bar grt-bar--accent grt-music-bar' }),
          h(
            'div',
            { class: 'grt-body grt-music-sp-body' },
            h(
              'div',
              { class: 'grt-music-sp-head' },
              h(
                'div',
                { class: 'grt-music-kicker' },
                h('span', { class: 'grt-eyebrow' }, svg(icons.music), spotify.label),
                h('span', { class: 'grt-rule' }),
              ),
              h(
                'a',
                { class: 'grt-music-ext', href: spotify.pageUrl, target: '_blank', rel: 'noopener noreferrer' },
                'Spotify',
                svg(icons.arrowUpRight),
              ),
            ),
            titleNode,
            h('div', { class: 'grt-music-sp-wrap' }, iframe),
          ),
        ),
      );
      return scope.dispose;
    }

    const netease = parseNetease(rawSrc);
    const id = Math.random().toString(36).slice(2);

    const audio = h('audio', { preload: 'none' });

    const washWrap = h('div', { class: 'grt-music-wash', 'aria-hidden': 'true' });
    const artWrap = h('div', { class: 'grt-music-art' });
    const eyebrowText = h('span', { class: 'grt-eyebrow' }, svg(icons.music), netease ? netease.label : customArtist || 'Track');
    const titleEl = h('p', { class: 'grt-title grt-serif grt-music-title' }, customTitle || (netease ? '正在加载曲目…' : '未命名曲目'));
    const statusNotice = h('p', { class: 'grt-music-status', hidden: true });

    const elapsed = h('span', { class: 'grt-mono' }, '0:00');
    const duration = h('span', { class: 'grt-mono' }, '--:--');
    const range = h('input', {
      type: 'range',
      class: 'grt-music-range',
      min: 0,
      max: 1000,
      value: 0,
      step: 1,
      'aria-label': '播放进度',
      disabled: true,
    });

    const prevBtn = h('button', { type: 'button', class: 'grt-music-step', 'aria-label': '上一首', hidden: true }, svg(icons.chevronLeft));
    const playBtn = h('button', { type: 'button', class: 'grt-music-play', 'aria-label': '播放', disabled: true }, svg(icons.play));
    const nextBtn = h('button', { type: 'button', class: 'grt-music-step', 'aria-label': '下一首', hidden: true }, svg(icons.chevronRight));
    const controls = h('div', { class: 'grt-music-controls' }, prevBtn, playBtn, nextBtn);

    const lyricCur = h('p', { class: 'grt-music-lyric-line is-current' }, '\u00a0');
    const lyricNext = h('p', { class: 'grt-music-lyric-line' }, '');
    const lyricBox = h('div', { class: 'grt-music-lyrics', 'aria-live': 'off', hidden: true }, lyricCur, lyricNext);

    const listEl = h('ol', { class: 'grt-music-list', hidden: true });
    const extLink = netease
      ? h('a', { class: 'grt-music-ext', href: netease.pageUrl, target: '_blank', rel: 'noopener noreferrer' }, '网易云', svg(icons.arrowUpRight))
      : null;

    const card = h(
      'div',
      { class: 'grt-card grt-card--hover grt-card--ornate grt-music-card' },
      washWrap,
      h('div', { class: 'grt-bar grt-bar--accent grt-music-bar' }),
      h(
        'div',
        { class: 'grt-music-main' },
        artWrap,
        h(
          'div',
          { class: 'grt-music-info' },
          h('div', { class: 'grt-music-kicker' }, eyebrowText, h('span', { class: 'grt-rule' }), extLink),
          titleEl,
          statusNotice,
          h('div', { class: 'grt-music-progress' }, elapsed, range, duration),
        ),
        controls,
      ),
      lyricBox,
      listEl,
      audio,
    );
    root.appendChild(card);

    let tracks: Track[] = [];
    let currentIdx = 0;
    let currentUrlIdx = 0;
    let wantAutoPlay = false;
    let lyrics: LyricLine[] = [];
    let lastLine = -2;
    let seeking = false;
    let lrcAbort: AbortController | null = null;
    const listButtons: HTMLButtonElement[] = [];

    const setArt = (coverUrl: string) => {
      const eq = h('span', { class: 'grt-music-eq', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'));
      if (coverUrl) {
        artWrap.replaceChildren(
          h('img', { class: 'grt-music-cover', src: coverUrl, alt: '', loading: 'lazy', decoding: 'async', referrerpolicy: 'no-referrer' }),
          eq,
        );
        washWrap.replaceChildren(h('img', { src: coverUrl, alt: '', loading: 'lazy', referrerpolicy: 'no-referrer' }));
      } else {
        artWrap.replaceChildren(h('div', { class: 'grt-music-cover grt-music-cover--blank', 'aria-hidden': 'true' }, svg(icons.music)), eq);
        washWrap.replaceChildren();
      }
    };

    const setPlaying = (on: boolean) => {
      card.classList.toggle('is-playing', on);
      playBtn.replaceChildren(svg(on ? icons.pause : icons.play));
      playBtn.setAttribute('aria-label', on ? '暂停' : '播放');
    };

    const applyLyrics = (text: string) => {
      lyrics = parseLrc(text);
      lastLine = -2;
      if (lyrics.length) {
        lyricBox.hidden = false;
        lyricCur.textContent = '\u00a0';
        lyricNext.textContent = lyrics[0]?.text ?? '';
      } else {
        lyricBox.hidden = true;
      }
    };

    const syncRange = () => {
      const d = audio.duration;
      const pct = Number.isFinite(d) && d > 0 ? audio.currentTime / d : 0;
      if (!seeking) range.value = String(Math.round(pct * 1000));
      range.style.setProperty('--p', `${pct * 100}%`);
      elapsed.textContent = formatClock(audio.currentTime);
    };

    const syncLyric = () => {
      if (!lyrics.length) return;
      const idx = findLine(lyrics, audio.currentTime);
      if (idx === lastLine) return;
      lastLine = idx;
      lyricCur.textContent = idx >= 0 ? lyrics[idx].text : '\u00a0';
      lyricNext.textContent = lyrics[idx + 1]?.text ?? '';
      if (!sdk.reducedMotion) {
        lyricBox.classList.remove('is-shift');
        void lyricBox.offsetWidth;
        lyricBox.classList.add('is-shift');
      }
    };

    const loadTrack = (idx: number, autoPlay: boolean) => {
      const track = tracks[idx];
      if (!track) return;
      currentIdx = idx;
      currentUrlIdx = 0;
      wantAutoPlay = autoPlay;

      lrcAbort?.abort();
      lrcAbort = null;

      audio.pause();
      setPlaying(false);
      card.classList.remove('is-error');
      statusNotice.hidden = true;

      titleEl.textContent = track.title || '未命名曲目';
      eyebrowText.replaceChildren(svg(icons.music), track.artist || (netease ? netease.label : 'Track'));
      setArt(track.cover);

      elapsed.textContent = '0:00';
      duration.textContent = '--:--';
      range.value = '0';
      range.style.setProperty('--p', '0%');

      const playable = track.urls.length > 0;
      playBtn.disabled = !playable;
      range.disabled = !playable;

      if (playable) {
        audio.src = track.urls[0];
        if (autoPlay) {
          void audio.play().catch(() => {
            /* audio error event handles fallback URLs */
          });
        }
      } else {
        audio.removeAttribute('src');
        statusNotice.textContent = netease ? '此曲目暂无可播放音频源，可前往网易云收听' : '请填写音频地址';
        statusNotice.hidden = false;
      }

      listButtons.forEach((btn, i) => btn.classList.toggle('is-active', i === idx));

      if (track.lrcText) {
        applyLyrics(track.lrcText);
      } else if (track.lrcUrl) {
        applyLyrics('');
        lrcAbort = new AbortController();
        fetch(track.lrcUrl, { signal: lrcAbort.signal })
          .then((r) => (r.ok ? r.text() : ''))
          .then((txt) => {
            if (currentIdx === idx && txt) applyLyrics(txt);
          })
          .catch(() => {
            /* lyrics are optional */
          });
      } else {
        applyLyrics('');
      }
    };

    const renderPlaylist = () => {
      const multi = tracks.length > 1;
      prevBtn.hidden = !multi;
      nextBtn.hidden = !multi;
      listEl.hidden = !multi;
      listButtons.length = 0;

      if (!multi) return;
      const frag = document.createDocumentFragment();
      tracks.forEach((t, i) => {
        const btn = h(
          'button',
          { type: 'button', class: `grt-music-item ${i === currentIdx ? 'is-active' : ''}`.trim() },
          h('span', { class: 'grt-music-idx grt-mono' }, pad2(i + 1)),
          h('span', { class: 'grt-music-item-title' }, t.title),
          t.artist ? h('span', { class: 'grt-music-item-artist' }, t.artist) : null,
        );
        scope.on(btn, 'click', () => loadTrack(i, true));
        listButtons.push(btn);
        frag.appendChild(h('li', null, btn));
      });
      listEl.replaceChildren(frag);
    };

    // Controls & audio events
    scope.on(playBtn, 'click', () => {
      if (audio.paused) {
        wantAutoPlay = true;
        void audio.play().catch(() => {
          /* audio error event will try fallback URLs or show notice */
        });
      } else {
        wantAutoPlay = false;
        audio.pause();
      }
    });
    scope.on(prevBtn, 'click', () => {
      if (tracks.length > 1) loadTrack((currentIdx - 1 + tracks.length) % tracks.length, true);
    });
    scope.on(nextBtn, 'click', () => {
      if (tracks.length > 1) loadTrack((currentIdx + 1) % tracks.length, true);
    });
    scope.on(audio, 'play', () => {
      setPlaying(true);
      window.dispatchEvent(new CustomEvent(EXCLUSIVE_EVENT, { detail: id }));
    });
    scope.on(audio, 'pause', () => setPlaying(false));
    scope.on(audio, 'ended', () => {
      setPlaying(false);
      if (tracks.length > 1) loadTrack((currentIdx + 1) % tracks.length, true);
    });
    scope.on(audio, 'loadedmetadata', () => {
      duration.textContent = formatClock(audio.duration);
    });
    scope.on(audio, 'timeupdate', () => {
      syncRange();
      syncLyric();
    });
    scope.on(audio, 'error', () => {
      const track = tracks[currentIdx];
      if (track && currentUrlIdx + 1 < track.urls.length) {
        currentUrlIdx++;
        audio.src = track.urls[currentUrlIdx];
        audio.load();
        if (wantAutoPlay) {
          void audio.play().catch(() => {
            /* handled on next error if exhausted */
          });
        }
        return;
      }
      setPlaying(false);
      card.classList.add('is-error');
      statusNotice.textContent = netease ? '此曲目暂无法直接播放（可能为 VIP 版权曲目），可点击右上角前往网易云' : '音频加载失败';
      statusNotice.hidden = false;
    });
    scope.on(range, 'input', () => {
      seeking = true;
      const d = audio.duration;
      const pct = Number(range.value) / 1000;
      range.style.setProperty('--p', `${pct * 100}%`);
      if (Number.isFinite(d)) elapsed.textContent = formatClock(pct * d);
    });
    scope.on(range, 'change', () => {
      const d = audio.duration;
      const pct = Number(range.value) / 1000;
      const apply = () => {
        audio.currentTime = pct * audio.duration;
        seeking = false;
      };
      if (Number.isFinite(d)) apply();
      else {
        audio.preload = 'metadata';
        scope.on(audio, 'loadedmetadata', apply, { once: true });
        audio.load();
      }
    });
    scope.on<CustomEvent<string>>(window, EXCLUSIVE_EVENT, (ev) => {
      if (ev.detail !== id && !audio.paused) audio.pause();
    });

    scope.add(() => {
      lrcAbort?.abort();
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    });

    // Boot: either resolve via Meting API for NetEase, or load direct audio track.
    if (netease) {
      setArt(customCover);
      const hasCustomApi = Boolean(safeUrl(attrs.api));
      const cacheKey = `grtblog:meting:v2:${netease.kind}:${netease.id}:${hasCustomApi ? 'custom' : 'default'}`;
      const cached = readCache(cacheKey);
      const onTracks = (resolved: Track[]) => {
        if (!resolved.length) {
          titleEl.textContent = customTitle || netease.label;
          statusNotice.textContent = '未解析到可播放曲目，可点击右上角前往网易云收听';
          statusNotice.hidden = false;
          return;
        }
        tracks = resolved;
        if (customTitle && tracks.length === 1) tracks[0].title = customTitle;
        renderPlaylist();
        loadTrack(0, false);
      };

      if (cached) {
        onTracks(cached);
      } else {
        const endpoint = buildMetingUrl(attrs.api, netease);
        fetch(endpoint, { signal: scope.signal })
          .then((r) => (r.ok ? (r.json() as Promise<MetingItem[]>) : Promise.reject(new Error(String(r.status)))))
          .then((items) => {
            if (!Array.isArray(items)) return [];
            const mapped: Track[] = items.map((it) => {
              const metingUrl = safeUrl(it.url);
              const idFromItem =
                /[?&]id=(\d+)/.exec(it.url ?? '')?.[1] ??
                /[?&]id=(\d+)/.exec(it.lrc ?? '')?.[1] ??
                (netease.kind === 'song' ? netease.id : '');
              const outerUrl = idFromItem ? `https://music.163.com/song/media/outer/url?id=${idFromItem}.mp3` : '';
              const urls = hasCustomApi
                ? [metingUrl, outerUrl].filter(Boolean)
                : [outerUrl, metingUrl].filter(Boolean);
              return {
                title: (it.name ?? it.title ?? '').trim() || '未命名曲目',
                artist: (it.artist ?? it.author ?? '').trim(),
                urls,
                cover: safeUrl(it.pic ?? it.cover) || customCover,
                lrcUrl: safeUrl(it.lrc) || undefined,
              };
            });
            writeCache(cacheKey, mapped);
            return mapped;
          })
          .then(onTracks)
          .catch(() => {
            if (scope.signal.aborted) return;
            if (netease.kind === 'song') {
              // Even if Meting is unreachable, NetEase's official outer URL still plays non-VIP songs directly.
              onTracks([
                {
                  title: customTitle || '网易云单曲',
                  artist: customArtist,
                  urls: [`https://music.163.com/song/media/outer/url?id=${netease.id}.mp3`],
                  cover: customCover,
                },
              ]);
              return;
            }
            titleEl.textContent = customTitle || netease.label;
            statusNotice.textContent = '音乐解析服务暂时不可用，可点击右上角前往网易云收听';
            statusNotice.hidden = false;
          });
      }
    } else {
      const directUrl = safeUrl(rawSrc);
      tracks = [
        {
          title: customTitle || '未命名曲目',
          artist: customArtist,
          urls: directUrl ? [directUrl] : [],
          cover: customCover,
          lrcText: (body ?? '').trim() || undefined,
        },
      ];
      loadTrack(0, false);
    }

    return scope.dispose;
  },
});
