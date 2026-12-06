import { defineBlock } from '@grtblog/extension-sdk';
import { createBlockRoot, createScope, formatCompact, h, svg } from '../../../shared/dom';
import { icons } from '../../../shared/icons';
import './style.css';

interface RepoData {
  full_name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  archived: boolean;
  pushed_at: string;
}

const CACHE_TTL = 60 * 60 * 1000;

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Go: '#00add8',
  Rust: '#dea584',
  Python: '#3572a5',
  Java: '#b07219',
  Kotlin: '#a97bff',
  Swift: '#f05138',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  Vue: '#41b883',
  Svelte: '#ff3e00',
  HTML: '#e34c26',
  CSS: '#563d7c',
  SCSS: '#c6538c',
  Shell: '#89e051',
  Dart: '#00b4ab',
  Ruby: '#701516',
  PHP: '#4f5d95',
  Lua: '#000080',
  Zig: '#ec915c',
  Astro: '#ff5a03',
  MDX: '#fcb32c',
};

function parseRepo(raw: string): string | null {
  const v = raw.trim().replace(/\.git$/, '').replace(/\/+$/, '');
  const m = /^(?:https?:\/\/(?:www\.)?github\.com\/)?([A-Za-z0-9-]{1,39})\/([A-Za-z0-9._-]{1,100})$/.exec(v);
  return m ? `${m[1]}/${m[2]}` : null;
}

function relativeTime(iso: string): string {
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return '';
  const days = Math.floor((Date.now() - t) / 86_400_000);
  if (days < 1) return '今日更新';
  if (days < 30) return `${days} 天前`;
  if (days < 365) return `${Math.floor(days / 30)} 个月前`;
  return `${Math.floor(days / 365)} 年前`;
}

function readCache(key: string): RepoData | null {
  try {
    const raw = window.sessionStorage?.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { at: number; data: RepoData };
    return Date.now() - parsed.at < CACHE_TTL ? parsed.data : null;
  } catch {
    return null;
  }
}

function writeCache(key: string, data: RepoData) {
  try {
    window.sessionStorage?.setItem(key, JSON.stringify({ at: Date.now(), data }));
  } catch {
    /* storage may be unavailable */
  }
}

export default defineBlock({
  mount(target, { attrs }, sdk) {
    const scope = createScope(sdk);
    const root = createBlockRoot(target, sdk, scope, 'grt-gh');
    const repo = parseRepo(attrs.repo ?? '');
    const customDesc = (attrs.description ?? '').trim();

    if (!repo) {
      root.appendChild(
        h(
          'div',
          { class: 'grt-card' },
          h('div', { class: 'grt-bar' }),
          h(
            'div',
            { class: 'grt-body' },
            h('p', { class: 'grt-eyebrow' }, svg(icons.github), 'GitHub', h('span', { class: 'grt-rule' })),
            h('p', { class: 'grt-title grt-serif' }, '请填写仓库，例如 owner/name'),
          ),
        ),
      );
      return scope.dispose;
    }

    const [owner, name] = repo.split('/');
    const desc = h('p', { class: 'grt-desc grt-clamp-2 grt-gh-desc' }, customDesc || '\u00a0');
    const stats = h(
      'div',
      { class: 'grt-gh-stats', 'aria-busy': 'true' },
      h('span', { class: 'grt-gh-skel' }),
      h('span', { class: 'grt-gh-skel grt-gh-skel--short' }),
    );
    const archivedTag = h('span', { class: 'grt-gh-archived', hidden: true }, '已归档');

    const card = h(
      'a',
      {
        class: 'grt-card grt-card--hover grt-card--ornate grt-gh-card',
        href: `https://github.com/${repo}`,
        target: '_blank',
        rel: 'noopener noreferrer',
      },
      h('div', { class: 'grt-gh-lines', 'aria-hidden': 'true' }),
      h('div', { class: 'grt-bar grt-bar--accent' }),
      h(
        'div',
        { class: 'grt-body grt-gh-body' },
        h(
          'div',
          { class: 'grt-gh-top' },
          h('span', { class: 'grt-eyebrow' }, svg(icons.github), owner),
          h('span', { class: 'grt-rule' }),
          archivedTag,
        ),
        h(
          'div',
          { class: 'grt-gh-heading' },
          h('h4', { class: 'grt-title grt-serif grt-gh-name' }, name),
          h('span', { class: 'grt-gh-arrow', 'aria-hidden': 'true' }, svg(icons.arrowUpRight)),
        ),
        desc,
        h('div', { class: 'grt-gh-divider' }),
        stats,
      ),
    );
    root.appendChild(card);

    const render = (data: RepoData) => {
      if (!customDesc) desc.textContent = data.description?.trim() || '暂无仓库简介';
      archivedTag.hidden = !data.archived;
      const items: Node[] = [];
      if (data.language) {
        const dot = h('i', { class: 'grt-gh-lang' });
        dot.style.background = LANG_COLORS[data.language] ?? 'var(--grt-ink-400)';
        items.push(h('span', null, dot, data.language));
      }
      items.push(h('span', { title: `${data.stargazers_count} stars` }, svg(icons.star), formatCompact(data.stargazers_count)));
      items.push(h('span', { title: `${data.forks_count} forks` }, svg(icons.fork), formatCompact(data.forks_count)));
      const updated = relativeTime(data.pushed_at);
      if (updated) items.push(h('span', { class: 'grt-gh-updated' }, updated));
      stats.replaceChildren(...items);
      stats.removeAttribute('aria-busy');
    };

    const renderOffline = () => {
      if (!customDesc) desc.textContent = `github.com/${repo}`;
      stats.replaceChildren(h('span', { class: 'grt-gh-updated' }, '前往 GitHub 查看源码'));
      stats.removeAttribute('aria-busy');
    };

    const cacheKey = `grtblog:gh:${repo.toLowerCase()}`;
    const cached = readCache(cacheKey);
    if (cached) {
      render(cached);
    } else {
      fetch(`https://api.github.com/repos/${repo}`, {
        headers: { Accept: 'application/vnd.github+json' },
        signal: scope.signal,
      })
        .then((res) => (res.ok ? (res.json() as Promise<RepoData>) : Promise.reject(new Error(String(res.status)))))
        .then((data) => {
          writeCache(cacheKey, data);
          render(data);
        })
        .catch(() => {
          if (!scope.signal.aborted) renderOffline();
        });
    }

    return scope.dispose;
  },
});
