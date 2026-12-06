import type { HostSDKv1 } from '@grtblog/extension-sdk';

type Child = Node | string | number | null | undefined | false;
type AttrValue = string | number | boolean | null | undefined;

/** Tiny hyperscript helper. Text children are always inserted as text nodes (never HTML). */
export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Record<string, AttrValue> | null = null,
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  if (attrs) {
    for (const [key, value] of Object.entries(attrs)) {
      if (value === null || value === undefined || value === false) continue;
      if (key === 'class') el.className = String(value);
      else el.setAttribute(key, value === true ? '' : String(value));
    }
  }
  append(el, children);
  return el;
}

export function append(parent: Node, children: Child[]): void {
  for (const child of children) {
    if (child === null || child === undefined || child === false) continue;
    parent.appendChild(typeof child === 'object' ? child : document.createTextNode(String(child)));
  }
}

/** Parses a trusted, static SVG string shipped with the extension. Never pass user input. */
export function svg(markup: string): SVGSVGElement {
  const tpl = document.createElement('template');
  tpl.innerHTML = markup.trim();
  return tpl.content.firstElementChild as SVGSVGElement;
}

export const SVG_NS = 'http://www.w3.org/2000/svg';

export function s<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, AttrValue> = {},
  ...children: (SVGElement | Text | null | false | undefined)[]
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === null || value === undefined || value === false) continue;
    el.setAttribute(key, String(value));
  }
  for (const child of children) if (child) el.appendChild(child);
  return el;
}

/** Only allow http(s) URLs (and protocol-relative / root-relative paths). */
export function safeUrl(raw: string | undefined): string {
  const value = (raw ?? '').trim();
  if (!value) return '';
  if (value.startsWith('/') && !value.startsWith('//')) return value;
  try {
    const url = new URL(value.startsWith('//') ? `https:${value}` : value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : '';
  } catch {
    return '';
  }
}

export function num(raw: string | undefined, fallback: number, min = -Infinity, max = Infinity): number {
  const n = Number.parseFloat(raw ?? '');
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export function bool(raw: string | undefined, fallback = false): boolean {
  if (raw === undefined || raw.trim() === '') return fallback;
  return !['false', '0', 'no', 'off'].includes(raw.trim().toLowerCase());
}

export function pick<T extends string>(raw: string | undefined, allowed: readonly T[], fallback: T): T {
  const v = (raw ?? '').trim().toLowerCase() as T;
  return allowed.includes(v) ? v : fallback;
}

/**
 * Lifecycle scope bound to the host AbortSignal: event listeners, timers and
 * disposers registered here are all released by `dispose()` (or when the host aborts).
 */
export function createScope(sdk: Pick<HostSDKv1, 'signal'>) {
  const disposers: Array<() => void> = [];
  const controller = new AbortController();
  const onAbort = () => dispose();
  sdk.signal.addEventListener('abort', onAbort, { once: true });

  function dispose() {
    sdk.signal.removeEventListener('abort', onAbort);
    controller.abort();
    while (disposers.length) {
      try {
        disposers.pop()!();
      } catch {
        /* never let cleanup throw */
      }
    }
  }

  return {
    signal: controller.signal,
    add(fn: () => void) {
      disposers.push(fn);
    },
    on<E extends Event = Event>(
      target: EventTarget,
      type: string,
      fn: (ev: E) => void,
      options: AddEventListenerOptions = {},
    ) {
      target.addEventListener(type, fn as EventListener, { ...options, signal: controller.signal });
    },
    interval(fn: () => void, ms: number) {
      const id = window.setInterval(fn, ms);
      disposers.push(() => window.clearInterval(id));
    },
    timeout(fn: () => void, ms: number) {
      const id = window.setTimeout(fn, ms);
      disposers.push(() => window.clearTimeout(id));
    },
    dispose,
  };
}

export type Scope = ReturnType<typeof createScope>;

/** Creates the themed root element for a block and keeps `data-theme` in sync. */
export function createBlockRoot(
  target: HTMLElement,
  sdk: HostSDKv1,
  scope: Scope,
  className: string,
): HTMLDivElement {
  const root = h('div', { class: `grt-root ${className}`, 'data-theme': sdk.theme });
  scope.add(sdk.onThemeChange((theme) => (root.dataset.theme = theme)));
  scope.add(() => root.remove());
  target.appendChild(root);
  return root;
}

export function formatCompact(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1)}m`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 10_000 ? 0 : 1)}k`;
  return String(n);
}

export function formatClock(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return '0:00';
  const m = Math.floor(totalSeconds / 60);
  const sec = Math.floor(totalSeconds % 60);
  return `${m}:${String(sec).padStart(2, '0')}`;
}
