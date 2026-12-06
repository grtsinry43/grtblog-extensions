import { defineBlock } from '@grtblog/extension-sdk';
import { createBlockRoot, createScope, h, pick, svg } from '../../../shared/dom';
import { icons } from '../../../shared/icons';
import './style.css';

interface ChoiceQuestion {
  prompt: string;
  options: Array<{ text: string; correct: boolean }>;
  explain: string;
}

interface FlashCard {
  front: string;
  back: string;
}

/**
 * Supports standard Markdown checkboxes:
 *   问题文本
 *   - [ ] 干扰选项
 *   - [x] 正确选项
 *   > 可选解析
 * Also backward-compatible with `Q:` / `-` / `*` shorthand.
 */
function parseChoices(body: string): ChoiceQuestion[] {
  const blocks = body
    .trim()
    .split(/\n\s*---\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  const out: ChoiceQuestion[] = [];
  for (const block of blocks) {
    let prompt = '';
    const options: Array<{ text: string; correct: boolean }> = [];
    const explainLines: string[] = [];

    for (const raw of block.split(/\r?\n/)) {
      const line = raw.trim();
      if (!line) continue;
      if (/^-\s*\[[xX]\]\s+/.test(line)) {
        options.push({ text: line.replace(/^-\s*\[[xX]\]\s+/, ''), correct: true });
      } else if (/^-\s*\[\s*\]\s+/.test(line)) {
        options.push({ text: line.replace(/^-\s*\[\s*\]\s+/, ''), correct: false });
      } else if (/^\*\s+/.test(line)) {
        options.push({ text: line.replace(/^\*\s+/, ''), correct: true });
      } else if (/^-\s+/.test(line)) {
        options.push({ text: line.replace(/^-\s+/, ''), correct: false });
      } else if (/^>\s*/.test(line)) {
        explainLines.push(line.replace(/^>\s*/, ''));
      } else if (/^(?:Q|问)[:：]\s*/i.test(line)) {
        prompt = line.replace(/^(?:Q|问)[:：]\s*/i, '');
      } else if (!prompt) {
        prompt = line;
      }
    }
    if (prompt && options.length >= 2) {
      out.push({ prompt, options, explain: explainLines.join(' ') });
    }
  }
  return out;
}

/**
 * Supports `问：... / 答：...`, `Q: ... / A: ...`, or simply first line = front, remaining lines = back.
 * Multiple cards separated by `---`.
 */
function parseFlashcards(body: string): FlashCard[] {
  const blocks = body
    .trim()
    .split(/\n\s*---\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  const cards: FlashCard[] = [];
  for (const block of blocks) {
    const lines = block.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const frontLines: string[] = [];
    const backLines: string[] = [];
    let inBack = false;
    for (const line of lines) {
      if (/^(?:A|答)[:：]\s*/i.test(line)) {
        inBack = true;
        backLines.push(line.replace(/^(?:A|答)[:：]\s*/i, ''));
      } else if (/^(?:Q|问)[:：]\s*/i.test(line)) {
        frontLines.push(line.replace(/^(?:Q|问)[:：]\s*/i, ''));
      } else if (inBack) {
        backLines.push(line);
      } else {
        frontLines.push(line);
      }
    }
    if (!backLines.length && frontLines.length >= 2) {
      const first = frontLines.shift()!;
      cards.push({ front: first, back: frontLines.join('\n') });
    } else if (frontLines.length && backLines.length) {
      cards.push({ front: frontLines.join('\n'), back: backLines.join('\n') });
    }
  }
  return cards;
}

const pad2 = (n: number) => String(n).padStart(2, '0');

export default defineBlock({
  mount(target, { attrs, body }, sdk) {
    const scope = createScope(sdk);
    const root = createBlockRoot(target, sdk, scope, 'grt-quiz');
    const mode = pick(attrs.mode, ['choice', 'card'] as const, 'choice');
    const title = (attrs.title ?? '').trim();

    if (mode === 'card') {
      const cards = parseFlashcards(body ?? '');
      if (!cards.length) {
        root.appendChild(
          h(
            'div',
            { class: 'grt-card' },
            h('div', { class: 'grt-bar' }),
            h(
              'div',
              { class: 'grt-body' },
              h('p', { class: 'grt-title grt-serif' }, title || '记忆闪卡'),
              h('p', { class: 'grt-desc' }, '在正文第一行写正面问题，第二行写背面答案（多张闪卡用 --- 分隔）。'),
            ),
          ),
        );
        return scope.dispose;
      }

      let idx = 0;
      let flipped = false;

      const indexEl = h('span', { class: 'grt-mono grt-quiz-index' });
      const sideTag = h('span', { class: 'grt-eyebrow' });
      const textEl = h('p', { class: 'grt-quiz-face-text grt-serif' });
      const hint = h('span', { class: 'grt-quiz-hint' }, '轻触翻转');
      const faceBtn = h('button', { type: 'button', class: 'grt-quiz-face' }, sideTag, textEl, hint);
      const prevBtn = h('button', { type: 'button', class: 'grt-btn', 'aria-label': '上一张' }, svg(icons.chevronLeft), '上一张');
      const nextBtn = h('button', { type: 'button', class: 'grt-btn', 'aria-label': '下一张' }, '下一张', svg(icons.chevronRight));

      const render = () => {
        const cur = cards[idx];
        indexEl.textContent = cards.length > 1 ? `${pad2(idx + 1)} / ${pad2(cards.length)}` : '';
        faceBtn.classList.toggle('is-back', flipped);
        sideTag.textContent = flipped ? 'Answer' : 'Prompt';
        textEl.textContent = flipped ? cur.back : cur.front;
        hint.textContent = flipped ? '轻触翻回' : '轻触查看答案';
        prevBtn.disabled = idx === 0;
        nextBtn.disabled = idx === cards.length - 1;
      };

      scope.on(faceBtn, 'click', () => {
        flipped = !flipped;
        render();
      });
      scope.on(prevBtn, 'click', () => {
        if (idx > 0) {
          idx--;
          flipped = false;
          render();
        }
      });
      scope.on(nextBtn, 'click', () => {
        if (idx < cards.length - 1) {
          idx++;
          flipped = false;
          render();
        }
      });

      const footer = cards.length > 1 ? h('div', { class: 'grt-quiz-foot' }, prevBtn, indexEl, nextBtn) : null;
      root.appendChild(
        h(
          'div',
          { class: 'grt-card grt-card--ornate' },
          h('div', { class: 'grt-bar grt-bar--accent' }),
          h(
            'div',
            { class: 'grt-body grt-quiz-body' },
            title ? h('div', { class: 'grt-quiz-title-row' }, h('h4', { class: 'grt-title grt-serif' }, title), h('span', { class: 'grt-rule' })) : null,
            faceBtn,
            footer,
          ),
        ),
      );
      render();
      return scope.dispose;
    }

    const questions = parseChoices(body ?? '');
    if (!questions.length) {
      root.appendChild(
        h(
          'div',
          { class: 'grt-card' },
          h('div', { class: 'grt-bar' }),
          h(
            'div',
            { class: 'grt-body' },
            h('p', { class: 'grt-title grt-serif' }, title || '小测验'),
            h('p', { class: 'grt-desc' }, '在正文写下题干，并用标准 Markdown 复选框列出选项（- [x] 为正确答案，- [ ] 为干扰项）。'),
          ),
        ),
      );
      return scope.dispose;
    }

    let idx = 0;
    const answers = new Array<number | null>(questions.length).fill(null);
    const content = h('div', { class: 'grt-quiz-stage' });
    const foot = h('div', { class: 'grt-quiz-foot' });

    root.appendChild(
      h(
        'div',
        { class: 'grt-card grt-card--ornate' },
        h('div', { class: 'grt-bar grt-bar--accent' }),
        h(
          'div',
          { class: 'grt-body grt-quiz-body' },
          title ? h('div', { class: 'grt-quiz-title-row' }, h('h4', { class: 'grt-title grt-serif' }, title), h('span', { class: 'grt-rule' })) : null,
          content,
          foot,
        ),
      ),
    );

    const render = () => {
      const q = questions[idx];
      const picked = answers[idx];
      const answered = picked !== null;
      const doneCount = answers.filter((a) => a !== null).length;
      const rightCount = answers.filter((a, i) => a !== null && questions[i].options[a]?.correct).length;

      const list = h('div', { class: 'grt-quiz-options', role: 'radiogroup', 'aria-label': q.prompt });
      q.options.forEach((opt, optIdx) => {
        const state = !answered
          ? ''
          : opt.correct
            ? 'is-correct'
            : optIdx === picked
              ? 'is-wrong'
              : 'is-muted';
        const marker = !answered
          ? h('span', { class: 'grt-quiz-letter grt-mono' }, String.fromCharCode(65 + optIdx))
          : opt.correct
            ? h('span', { class: 'grt-quiz-icon' }, svg(icons.check))
            : optIdx === picked
              ? h('span', { class: 'grt-quiz-icon' }, svg(icons.x))
              : h('span', { class: 'grt-quiz-letter grt-mono' }, String.fromCharCode(65 + optIdx));

        const btn = h(
          'button',
          {
            type: 'button',
            class: `grt-quiz-opt ${state}`.trim(),
            disabled: answered,
            role: 'radio',
            'aria-checked': String(optIdx === picked),
          },
          marker,
          h('span', null, opt.text),
        );
        scope.on(btn, 'click', () => {
          answers[idx] = optIdx;
          render();
        });
        list.appendChild(btn);
      });

      const explain = answered && q.explain ? h('p', { class: 'grt-quiz-explain' }, q.explain) : null;
      content.replaceChildren(h('p', { class: 'grt-quiz-prompt' }, q.prompt), list, ...(explain ? [explain] : []));

      const footItems: Node[] = [];
      if (questions.length > 1) {
        const prev = h('button', { type: 'button', class: 'grt-btn', disabled: idx === 0 }, svg(icons.chevronLeft), '上一题');
        const next = h('button', { type: 'button', class: 'grt-btn', disabled: idx === questions.length - 1 }, '下一题', svg(icons.chevronRight));
        scope.on(prev, 'click', () => {
          idx--;
          render();
        });
        scope.on(next, 'click', () => {
          idx++;
          render();
        });
        footItems.push(
          prev,
          h('span', { class: 'grt-mono grt-quiz-index' }, `${pad2(idx + 1)} / ${pad2(questions.length)}${doneCount ? ` · 对 ${rightCount}` : ''}`),
          next,
        );
      }
      if (doneCount > 0) {
        const reset = h('button', { type: 'button', class: 'grt-btn grt-quiz-reset' }, svg(icons.rotate), '重做');
        scope.on(reset, 'click', () => {
          answers.fill(null);
          idx = 0;
          render();
        });
        footItems.push(reset);
      }
      foot.replaceChildren(...footItems);
      foot.hidden = footItems.length === 0;
    };

    render();
    return scope.dispose;
  },
});
