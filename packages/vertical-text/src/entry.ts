import { definePageEffect } from '@grtblog/extension-sdk';
import { bool, createScope } from '../../../shared/dom';
import './style.css';

const SAFE_HEIGHT = /^\d+(?:\.\d+)?(?:px|vh|rem|em)$/;

export default definePageEffect({
  mount(_target, { params, contentRoot }, sdk) {
    if (!contentRoot) return;
    const scope = createScope(sdk);
    const height = SAFE_HEIGHT.test((params.height ?? '').trim()) ? params.height.trim() : '68vh';
    const enableWheel = bool(params.wheel, true);

    contentRoot.classList.add('grt-pe-vertical');
    contentRoot.style.setProperty('--grt-pe-vertical-h', height);

    if (enableWheel) {
      scope.on<WheelEvent>(
        contentRoot,
        'wheel',
        (ev) => {
          if (Math.abs(ev.deltaY) <= Math.abs(ev.deltaX)) return;
          if (contentRoot.scrollWidth <= contentRoot.clientWidth + 2) return;
          contentRoot.scrollLeft -= ev.deltaY;
          ev.preventDefault();
        },
        { passive: false },
      );
    }

    scope.add(() => {
      contentRoot.classList.remove('grt-pe-vertical');
      contentRoot.style.removeProperty('--grt-pe-vertical-h');
    });

    return scope.dispose;
  },
});
