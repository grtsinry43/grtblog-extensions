import { defineSiteEffect } from '@grtblog/extension-sdk';
import { createScope, num, pick } from '../../../shared/dom';
import './style.css';

const SCOPES = ['full', 'header'] as const;

export default defineSiteEffect({
  mount(_target, { params }, sdk) {
    const scope = createScope(sdk);
    const mode = pick(params.scope, SCOPES, 'full');
    const intensity = Math.round(num(params.intensity, 100, 0, 100));
    const root = document.documentElement;
    const cls = mode === 'header' ? 'grt-se-mourning--header' : 'grt-se-mourning--full';

    root.style.setProperty('--grt-se-mourning', `${intensity}%`);
    root.classList.add(cls);

    scope.add(() => {
      root.classList.remove(cls);
      root.style.removeProperty('--grt-se-mourning');
    });

    return scope.dispose;
  },
});
