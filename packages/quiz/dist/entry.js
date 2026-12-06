// ../grtblog/packages/extension-sdk/dist/runtime.js
function e(e) {
	return {
		apiVersion: 1,
		kind: "block",
		mount: e.mount
	};
}
// shared/dom.ts
function t(e, t = null, ...r) {
	let i = document.createElement(e);
	if (t) for (let [e, n] of Object.entries(t)) n != null && n !== !1 && (e === "class" ? i.className = String(n) : i.setAttribute(e, n === !0 ? "" : String(n)));
	return n(i, r), i;
}
function n(e, t) {
	for (let n of t) n != null && n !== !1 && e.appendChild(typeof n == "object" ? n : document.createTextNode(String(n)));
}
function r(e) {
	let t = document.createElement("template");
	return t.innerHTML = e.trim(), t.content.firstElementChild;
}
function i(e, t, n) {
	let r = (e ?? "").trim().toLowerCase();
	return t.includes(r) ? r : n;
}
function a(e) {
	let t = [], n = new AbortController(), r = () => i();
	e.signal.addEventListener("abort", r, { once: !0 });
	function i() {
		for (e.signal.removeEventListener("abort", r), n.abort(); t.length;) try {
			t.pop()();
		} catch {}
	}
	return {
		signal: n.signal,
		add(e) {
			t.push(e);
		},
		on(e, t, r, i = {}) {
			e.addEventListener(t, r, {
				...i,
				signal: n.signal
			});
		},
		interval(e, n) {
			let r = window.setInterval(e, n);
			t.push(() => window.clearInterval(r));
		},
		timeout(e, n) {
			let r = window.setTimeout(e, n);
			t.push(() => window.clearTimeout(r));
		},
		dispose: i
	};
}
function o(e, n, r, i) {
	let a = t("div", {
		class: `grt-root ${i}`,
		"data-theme": n.theme
	});
	return r.add(n.onThemeChange((e) => a.dataset.theme = e)), r.add(() => a.remove()), e.appendChild(a), a;
}
// shared/icons.ts
var s = (e, t = "") => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${t}>${e}</svg>`, c = {
	play: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M7.5 5.4v13.2a1 1 0 0 0 1.52.85l10.6-6.6a1 1 0 0 0 0-1.7L9.02 4.55A1 1 0 0 0 7.5 5.4Z\" fill=\"currentColor\"/></svg>",
	pause: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" aria-hidden=\"true\"><rect x=\"6\" y=\"5\" width=\"4\" height=\"14\" rx=\"1\" fill=\"currentColor\"/><rect x=\"14\" y=\"5\" width=\"4\" height=\"14\" rx=\"1\" fill=\"currentColor\"/></svg>",
	arrowUpRight: s("<path d=\"M7 17 17 7\"/><path d=\"M7 7h10v10\"/>"),
	chevronRight: s("<path d=\"m9 18 6-6-6-6\"/>"),
	chevronLeft: s("<path d=\"m15 18-6-6 6-6\"/>"),
	check: s("<path d=\"M20 6 9 17l-5-5\"/>"),
	x: s("<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>"),
	star: s("<path d=\"M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9Z\"/>"),
	fork: s("<circle cx=\"12\" cy=\"18\" r=\"3\"/><circle cx=\"6\" cy=\"6\" r=\"3\"/><circle cx=\"18\" cy=\"6\" r=\"3\"/><path d=\"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9\"/><path d=\"M12 12v3\"/>"),
	eye: s("<path d=\"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>"),
	pin: s("<path d=\"M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>"),
	map: s("<path d=\"M14.1 6.3 9.9 4.2a2 2 0 0 0-1.8 0L3.6 6.4A1 1 0 0 0 3 7.3v12.1a1 1 0 0 0 1.4.9l3.7-1.9a2 2 0 0 1 1.8 0l4.2 2.1a2 2 0 0 0 1.8 0l4.5-2.2a1 1 0 0 0 .6-.9V5.3a1 1 0 0 0-1.4-.9l-3.7 1.9a2 2 0 0 1-1.8 0Z\"/><path d=\"M15 6v15\"/><path d=\"M9 3v15\"/>"),
	music: s("<path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/>"),
	clock: s("<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>"),
	rotate: s("<path d=\"M3 12a9 9 0 1 0 3-6.7L3 8\"/><path d=\"M3 3v5h5\"/>"),
	github: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z\"/></svg>"
};
// packages/quiz/src/entry.ts
function l(e) {
	let t = e.trim().split(/\n\s*---\s*\n/).map((e) => e.trim()).filter(Boolean), n = [];
	for (let e of t) {
		let t = "", r = [], i = [];
		for (let n of e.split(/\r?\n/)) {
			let e = n.trim();
			e && (/^-\s*\[[xX]\]\s+/.test(e) ? r.push({
				text: e.replace(/^-\s*\[[xX]\]\s+/, ""),
				correct: !0
			}) : /^-\s*\[\s*\]\s+/.test(e) ? r.push({
				text: e.replace(/^-\s*\[\s*\]\s+/, ""),
				correct: !1
			}) : /^\*\s+/.test(e) ? r.push({
				text: e.replace(/^\*\s+/, ""),
				correct: !0
			}) : /^-\s+/.test(e) ? r.push({
				text: e.replace(/^-\s+/, ""),
				correct: !1
			}) : /^>\s*/.test(e) ? i.push(e.replace(/^>\s*/, "")) : /^(?:Q|问)[:：]\s*/i.test(e) ? t = e.replace(/^(?:Q|问)[:：]\s*/i, "") : t || (t = e));
		}
		t && r.length >= 2 && n.push({
			prompt: t,
			options: r,
			explain: i.join(" ")
		});
	}
	return n;
}
function u(e) {
	let t = e.trim().split(/\n\s*---\s*\n/).map((e) => e.trim()).filter(Boolean), n = [];
	for (let e of t) {
		let t = e.split(/\r?\n/).map((e) => e.trim()).filter(Boolean), r = [], i = [], a = !1;
		for (let e of t) /^(?:A|答)[:：]\s*/i.test(e) ? (a = !0, i.push(e.replace(/^(?:A|答)[:：]\s*/i, ""))) : /^(?:Q|问)[:：]\s*/i.test(e) ? r.push(e.replace(/^(?:Q|问)[:：]\s*/i, "")) : a ? i.push(e) : r.push(e);
		if (!i.length && r.length >= 2) {
			let e = r.shift();
			n.push({
				front: e,
				back: r.join("\n")
			});
		} else r.length && i.length && n.push({
			front: r.join("\n"),
			back: i.join("\n")
		});
	}
	return n;
}
var d = (e) => String(e).padStart(2, "0"), f = e({ mount(e, { attrs: n, body: s }, f) {
	let p = a(f), m = o(e, f, p, "grt-quiz"), h = i(n.mode, ["choice", "card"], "choice"), g = (n.title ?? "").trim();
	if (h === "card") {
		let e = u(s ?? "");
		if (!e.length) return m.appendChild(t("div", { class: "grt-card" }, t("div", { class: "grt-bar" }), t("div", { class: "grt-body" }, t("p", { class: "grt-title grt-serif" }, g || "记忆闪卡"), t("p", { class: "grt-desc" }, "在正文第一行写正面问题，第二行写背面答案（多张闪卡用 --- 分隔）。")))), p.dispose;
		let n = 0, i = !1, a = t("span", { class: "grt-mono grt-quiz-index" }), o = t("span", { class: "grt-eyebrow" }), l = t("p", { class: "grt-quiz-face-text grt-serif" }), f = t("span", { class: "grt-quiz-hint" }, "轻触翻转"), h = t("button", {
			type: "button",
			class: "grt-quiz-face"
		}, o, l, f), _ = t("button", {
			type: "button",
			class: "grt-btn",
			"aria-label": "上一张"
		}, r(c.chevronLeft), "上一张"), v = t("button", {
			type: "button",
			class: "grt-btn",
			"aria-label": "下一张"
		}, "下一张", r(c.chevronRight)), y = () => {
			let t = e[n];
			a.textContent = e.length > 1 ? `${d(n + 1)} / ${d(e.length)}` : "", h.classList.toggle("is-back", i), o.textContent = i ? "Answer" : "Prompt", l.textContent = i ? t.back : t.front, f.textContent = i ? "轻触翻回" : "轻触查看答案", _.disabled = n === 0, v.disabled = n === e.length - 1;
		};
		p.on(h, "click", () => {
			i = !i, y();
		}), p.on(_, "click", () => {
			n > 0 && (n--, i = !1, y());
		}), p.on(v, "click", () => {
			n < e.length - 1 && (n++, i = !1, y());
		});
		let b = e.length > 1 ? t("div", { class: "grt-quiz-foot" }, _, a, v) : null;
		return m.appendChild(t("div", { class: "grt-card grt-card--ornate" }, t("div", { class: "grt-bar grt-bar--accent" }), t("div", { class: "grt-body grt-quiz-body" }, g ? t("div", { class: "grt-quiz-title-row" }, t("h4", { class: "grt-title grt-serif" }, g), t("span", { class: "grt-rule" })) : null, h, b))), y(), p.dispose;
	}
	let _ = l(s ?? "");
	if (!_.length) return m.appendChild(t("div", { class: "grt-card" }, t("div", { class: "grt-bar" }), t("div", { class: "grt-body" }, t("p", { class: "grt-title grt-serif" }, g || "小测验"), t("p", { class: "grt-desc" }, "在正文写下题干，并用标准 Markdown 复选框列出选项（- [x] 为正确答案，- [ ] 为干扰项）。")))), p.dispose;
	let v = 0, y = Array(_.length).fill(null), b = t("div", { class: "grt-quiz-stage" }), x = t("div", { class: "grt-quiz-foot" });
	m.appendChild(t("div", { class: "grt-card grt-card--ornate" }, t("div", { class: "grt-bar grt-bar--accent" }), t("div", { class: "grt-body grt-quiz-body" }, g ? t("div", { class: "grt-quiz-title-row" }, t("h4", { class: "grt-title grt-serif" }, g), t("span", { class: "grt-rule" })) : null, b, x)));
	let S = () => {
		let e = _[v], n = y[v], i = n !== null, a = y.filter((e) => e !== null).length, o = y.filter((e, t) => e !== null && _[t].options[e]?.correct).length, s = t("div", {
			class: "grt-quiz-options",
			role: "radiogroup",
			"aria-label": e.prompt
		});
		e.options.forEach((e, a) => {
			let o = i ? e.correct ? "is-correct" : a === n ? "is-wrong" : "is-muted" : "", l = i ? e.correct ? t("span", { class: "grt-quiz-icon" }, r(c.check)) : a === n ? t("span", { class: "grt-quiz-icon" }, r(c.x)) : t("span", { class: "grt-quiz-letter grt-mono" }, String.fromCharCode(65 + a)) : t("span", { class: "grt-quiz-letter grt-mono" }, String.fromCharCode(65 + a)), u = t("button", {
				type: "button",
				class: `grt-quiz-opt ${o}`.trim(),
				disabled: i,
				role: "radio",
				"aria-checked": String(a === n)
			}, l, t("span", null, e.text));
			p.on(u, "click", () => {
				y[v] = a, S();
			}), s.appendChild(u);
		});
		let l = i && e.explain ? t("p", { class: "grt-quiz-explain" }, e.explain) : null;
		b.replaceChildren(t("p", { class: "grt-quiz-prompt" }, e.prompt), s, ...l ? [l] : []);
		let u = [];
		if (_.length > 1) {
			let e = t("button", {
				type: "button",
				class: "grt-btn",
				disabled: v === 0
			}, r(c.chevronLeft), "上一题"), n = t("button", {
				type: "button",
				class: "grt-btn",
				disabled: v === _.length - 1
			}, "下一题", r(c.chevronRight));
			p.on(e, "click", () => {
				v--, S();
			}), p.on(n, "click", () => {
				v++, S();
			}), u.push(e, t("span", { class: "grt-mono grt-quiz-index" }, `${d(v + 1)} / ${d(_.length)}${a ? ` · 对 ${o}` : ""}`), n);
		}
		if (a > 0) {
			let e = t("button", {
				type: "button",
				class: "grt-btn grt-quiz-reset"
			}, r(c.rotate), "重做");
			p.on(e, "click", () => {
				y.fill(null), v = 0, S();
			}), u.push(e);
		}
		x.replaceChildren(...u), x.hidden = u.length === 0;
	};
	return S(), p.dispose;
} });
export { f as default };
