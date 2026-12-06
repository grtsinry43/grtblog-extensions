import { definePageEffect } from '@grtblog/extension-sdk';
import { createScope, pick } from '../../../shared/dom';
import './style.css';

const VARIANTS = ['classic', 'jade', 'boxed'] as const;

export default definePageEffect({
  mount(_target, { params, contentRoot }, sdk) {
    if (!contentRoot) return;
    const scope = createScope(sdk);
    const variant = pick(params.variant, VARIANTS, 'classic');

    // Find the first meaningful top-level paragraph with text content.
    const paragraphs = contentRoot.querySelectorAll<HTMLParagraphElement>('p');
    let firstP: HTMLParagraphElement | null = null;
    for (const p of paragraphs) {
      if (p.closest('blockquote, pre, figure, [data-grt-ext-id]')) continue;
      if ((p.textContent ?? '').trim().length >= 12) {
        firstP = p;
        break;
      }
    }
    if (!firstP) return;

    const cls = `grt-pe-dropcap--${variant}`;
    firstP.classList.add('grt-pe-dropcap', cls);

    scope.add(() => {
      firstP?.classList.remove('grt-pe-dropcap', cls);
    });

    return scope.dispose;
  },
});
