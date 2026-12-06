import { defineBlock } from '@grtblog/extension-sdk';
import { createBlockRoot, createScope, h, num, safeUrl, svg } from '../../../shared/dom';
import { icons } from '../../../shared/icons';
import './style.css';

export default defineBlock({
  mount(target, { attrs }, sdk) {
    const scope = createScope(sdk);
    const root = createBlockRoot(target, sdk, scope, 'grt-compare');
    const before = safeUrl(attrs.before);
    const after = safeUrl(attrs.after);
    const [labelA = '之前', labelB = '之后'] = (attrs.labels ?? '').split('|').map((s) => s.trim()).filter(Boolean);
    const caption = (attrs.caption ?? '').trim();
    let pos = num(attrs.start, 50, 0, 100);

    if (!before || !after) {
      root.appendChild(
        h(
          'div',
          { class: 'grt-card' },
          h('div', { class: 'grt-bar' }),
          h('div', { class: 'grt-body' }, h('p', { class: 'grt-eyebrow' }, 'Compare'), h('p', { class: 'grt-title' }, '请同时填写前图与后图地址')),
        ),
      );
      return scope.dispose;
    }

    const imgAfter = h('img', { class: 'grt-compare-img', src: after, alt: labelB, decoding: 'async', loading: 'lazy', draggable: 'false' });
    const imgBefore = h('img', { class: 'grt-compare-img', src: before, alt: labelA, decoding: 'async', loading: 'lazy', draggable: 'false' });
    const beforeLayer = h('div', { class: 'grt-compare-before' }, imgBefore);
    const handle = h(
      'div',
      {
        class: 'grt-compare-handle',
        role: 'slider',
        tabindex: 0,
        'aria-label': `${labelA} / ${labelB} 对比位置`,
        'aria-valuemin': 0,
        'aria-valuemax': 100,
      },
      h('span', { class: 'grt-compare-line' }),
      h('span', { class: 'grt-compare-knob' }, svg(icons.chevronLeft), svg(icons.chevronRight)),
    );
    const stage = h(
      'div',
      { class: 'grt-compare-stage' },
      imgAfter,
      beforeLayer,
      h('span', { class: 'grt-compare-tag grt-compare-tag--a' }, labelA),
      h('span', { class: 'grt-compare-tag grt-compare-tag--b' }, labelB),
      handle,
    );

    root.appendChild(
      h('figure', { class: 'grt-compare-figure' }, stage, caption ? h('figcaption', { class: 'grt-compare-caption' }, caption) : null),
    );

    const apply = () => {
      stage.style.setProperty('--pos', `${pos}%`);
      handle.setAttribute('aria-valuenow', String(Math.round(pos)));
      stage.classList.toggle('is-a-hidden', pos < 12);
      stage.classList.toggle('is-b-hidden', pos > 88);
    };
    apply();

    // Let the base image define the stage height once it has loaded.
    scope.on(imgAfter, 'load', () => stage.classList.add('is-ready'), { once: true });

    let dragging = false;
    const setFromClientX = (clientX: number) => {
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0) return;
      pos = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
      apply();
    };

    scope.on<PointerEvent>(stage, 'pointerdown', (ev) => {
      if (ev.button !== 0) return;
      dragging = true;
      stage.classList.add('is-dragging');
      stage.setPointerCapture(ev.pointerId);
      setFromClientX(ev.clientX);
      handle.focus({ preventScroll: true });
    });
    scope.on<PointerEvent>(stage, 'pointermove', (ev) => {
      if (dragging) setFromClientX(ev.clientX);
    });
    const end = (ev: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove('is-dragging');
      if (stage.hasPointerCapture(ev.pointerId)) stage.releasePointerCapture(ev.pointerId);
    };
    scope.on<PointerEvent>(stage, 'pointerup', end);
    scope.on<PointerEvent>(stage, 'pointercancel', end);

    scope.on<KeyboardEvent>(handle, 'keydown', (ev) => {
      const step = ev.shiftKey ? 10 : 2;
      if (ev.key === 'ArrowLeft' || ev.key === 'ArrowDown') pos = Math.max(0, pos - step);
      else if (ev.key === 'ArrowRight' || ev.key === 'ArrowUp') pos = Math.min(100, pos + step);
      else if (ev.key === 'Home') pos = 0;
      else if (ev.key === 'End') pos = 100;
      else return;
      ev.preventDefault();
      apply();
    });

    return scope.dispose;
  },
});
