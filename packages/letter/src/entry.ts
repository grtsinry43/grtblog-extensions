import { definePageEffect } from '@grtblog/extension-sdk';
import { createScope, h, pick } from '../../../shared/dom';
import './style.css';

const PAPERS = ['ruled', 'grid', 'plain'] as const;

export default definePageEffect({
  mount(_target, { params, contentRoot }, sdk) {
    if (!contentRoot) return;
    const scope = createScope(sdk);
    const paper = pick(params.paper, PAPERS, 'ruled');
    const sealText = (params.seal ?? '').trim();

    const cls = `grt-pe-letter--${paper}`;
    contentRoot.classList.add('grt-pe-letter', cls);

    let sealEl: HTMLElement | null = null;
    if (sealText) {
      sealEl = h('span', { class: 'grt-pe-letter-seal', 'aria-hidden': 'true' }, sealText.slice(0, 6));
      contentRoot.prepend(sealEl);
    }

    scope.add(() => {
      contentRoot.classList.remove('grt-pe-letter', cls);
      sealEl?.remove();
    });

    return scope.dispose;
  },
});
