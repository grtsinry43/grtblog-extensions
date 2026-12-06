import { defineBlock } from '@grtblog/extension-sdk';
import { bool, createBlockRoot, createScope, h } from '../../../shared/dom';
import './style.css';

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六'];

function parseDate(raw: string): Date | null {
  const v = raw.trim();
  if (!v) return null;
  const dateOnly = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(v);
  if (dateOnly) {
    const d = new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]));
    return Number.isNaN(d.getTime()) ? null : d;
  }
  const t = Date.parse(v.replace(' ', 'T'));
  return Number.isFinite(t) ? new Date(t) : null;
}

function formatDate(d: Date, withTime: boolean): string {
  const base = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')} · 周${WEEKDAYS[d.getDay()]}`;
  if (!withTime) return base;
  return `${base} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

const pad = (n: number) => String(n).padStart(2, '0');

export default defineBlock({
  mount(target, { attrs, body }, sdk) {
    const scope = createScope(sdk);
    const root = createBlockRoot(target, sdk, scope, 'grt-countdown');
    const date = parseDate(attrs.date ?? '');
    const title = (attrs.title ?? '').trim();
    const showClock = bool(attrs.clock, true);
    const note = (body ?? '').trim();
    const hasTime = /[T ]\d{1,2}:\d{2}/.test(attrs.date ?? '');

    if (!date) {
      root.appendChild(
        h(
          'div',
          { class: 'grt-card' },
          h('div', { class: 'grt-bar' }),
          h('div', { class: 'grt-body' }, h('p', { class: 'grt-title grt-serif' }, '请填写目标日期，例如 2027-01-01')),
        ),
      );
      return scope.dispose;
    }

    const labelEl = h('span', { class: 'grt-eyebrow' });
    const days = h('span', { class: 'grt-cd-days grt-serif' }, '0');
    const unit = h('span', { class: 'grt-cd-unit' }, '天');
    const clock = h('span', { class: 'grt-cd-clock grt-mono', 'aria-hidden': 'true' });

    const card = h(
      'div',
      { class: 'grt-card grt-card--hover grt-card--ornate grt-cd-card', role: 'timer', 'aria-live': 'off' },
      h('div', { class: 'grt-cd-grid', 'aria-hidden': 'true' }),
      h('div', { class: 'grt-bar grt-bar--accent' }),
      h(
        'div',
        { class: 'grt-body grt-cd-body' },
        h(
          'div',
          { class: 'grt-cd-main' },
          h(
            'div',
            { class: 'grt-cd-left' },
            h('div', { class: 'grt-cd-kicker' }, labelEl, h('span', { class: 'grt-rule' })),
            h('h4', { class: 'grt-title grt-serif grt-cd-title' }, title || '目标日期'),
            h('p', { class: 'grt-cd-date grt-mono' }, formatDate(date, hasTime)),
          ),
          h('div', { class: 'grt-cd-sep', 'aria-hidden': 'true' }),
          h(
            'div',
            { class: 'grt-cd-right' },
            h('p', { class: 'grt-cd-count' }, days, unit),
            showClock ? clock : null,
          ),
        ),
        note ? h('p', { class: 'grt-cd-note' }, note) : null,
      ),
    );
    root.appendChild(card);

    const tick = () => {
      const diff = date.getTime() - Date.now();
      const future = diff > 0;
      const abs = Math.abs(diff);
      const d = Math.floor(abs / 86_400_000);
      const hh = Math.floor((abs % 86_400_000) / 3_600_000);
      const mm = Math.floor((abs % 3_600_000) / 60_000);
      const ss = Math.floor((abs % 60_000) / 1000);
      const isToday = !hasTime && new Date().toDateString() === date.toDateString();

      card.dataset.state = isToday ? 'today' : future ? 'future' : 'past';
      labelEl.textContent = isToday ? '就在今日' : future ? '距离还有' : '已经过去';

      if (isToday) {
        days.textContent = '今日';
        unit.textContent = '';
        clock.textContent = '';
        return;
      }

      days.textContent = d.toLocaleString('zh-CN');
      unit.textContent = '天';
      clock.textContent = `${pad(hh)} : ${pad(mm)} : ${pad(ss)}`;
      card.setAttribute('aria-label', `${title || '目标日期'}${future ? `还有 ${d} 天` : `已经 ${d} 天`}`);
    };

    tick();
    scope.interval(tick, showClock ? 1000 : 60_000);
    scope.on(document, 'visibilitychange', () => {
      if (!document.hidden) tick();
    });

    return scope.dispose;
  },
});
