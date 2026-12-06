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
function r(e, t = {}, ...n) {
	let r = document.createElementNS("http://www.w3.org/2000/svg", e);
	for (let [e, n] of Object.entries(t)) n != null && n !== !1 && r.setAttribute(e, String(n));
	for (let e of n) e && r.appendChild(e);
	return r;
}
function i(e, t, n = -1e400, r = 1e400) {
	let i = Number.parseFloat(e ?? "");
	return Number.isFinite(i) ? Math.min(r, Math.max(n, i)) : t;
}
function a(e, t, n) {
	let r = (e ?? "").trim().toLowerCase();
	return t.includes(r) ? r : n;
}
function o(e) {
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
function s(e, n, r, i) {
	let a = t("div", {
		class: `grt-root ${i}`,
		"data-theme": n.theme
	});
	return r.add(n.onThemeChange((e) => a.dataset.theme = e)), r.add(() => a.remove()), e.appendChild(a), a;
}
// packages/chart/src/entry.ts
var c = [
	"bar",
	"line",
	"donut"
], l = [
	"var(--grt-jade-600)",
	"var(--grt-jade-400)",
	"var(--grt-amber-500)",
	"var(--grt-ink-600)",
	"var(--grt-cinnabar-500)",
	"var(--grt-bamboo-500)",
	"var(--grt-ink-400)"
];
function u(e) {
	let t = e.trim();
	if (!t) return [];
	if (t.startsWith("[")) try {
		return JSON.parse(t).map((e) => {
			if (typeof e != "object" || !e) return null;
			let t = e, n = String(t.label ?? t.name ?? t.x ?? "").trim(), r = Number(t.value ?? t.y);
			return n && Number.isFinite(r) ? {
				label: n,
				value: r
			} : null;
		}).filter((e) => e !== null);
	} catch {}
	let n = [];
	for (let e of t.split(/\r?\n/)) {
		let t = e.trim();
		if (!t || t.startsWith("#")) continue;
		let r = t.split(/[,:\t|]/).map((e) => e.trim());
		if (r.length < 2) continue;
		let i = Number.parseFloat(r[r.length - 1]), a = r.slice(0, -1).join(" ");
		a && Number.isFinite(i) && n.push({
			label: a,
			value: i
		});
	}
	return n;
}
function d(e) {
	if (e <= 0) return 10;
	let t = 10 ** Math.floor(Math.log10(e)), n = e / t;
	return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * t;
}
function f(e, t) {
	let n = Number.isInteger(e) ? e.toLocaleString("zh-CN") : e.toFixed(1);
	return t ? `${n} ${t}` : n;
}
var p = e({ mount(e, { attrs: n, body: p }, m) {
	let h = o(m), g = s(e, m, h, "grt-chart"), _ = a(n.type, c, "bar"), v = (n.title ?? "").trim(), y = (n.unit ?? "").trim(), b = Math.round(i(n.height, 220, 140, 460)), x = u(p ?? "");
	if (!x.length) return g.appendChild(t("div", { class: "grt-card" }, t("div", { class: "grt-bar" }), t("div", { class: "grt-body" }, t("p", { class: "grt-title grt-serif" }, v || "暂无图表数据"), t("p", { class: "grt-desc" }, "在正文每行填写「标签, 数值」即可生成图表")))), h.dispose;
	let S = t("span", {
		class: "grt-chart-readout grt-mono",
		"aria-live": "polite"
	}, y ? `单位 · ${y}` : ""), C = t("div", { class: "grt-chart-stage" }), w = v || y ? t("div", { class: "grt-chart-head" }, t("div", { class: "grt-chart-title-wrap" }, v ? t("h4", { class: "grt-title grt-serif grt-chart-title" }, v) : null, t("span", { class: "grt-rule" })), S) : t("div", { class: "grt-chart-head grt-chart-head--minimal" }, S), T = t("div", { class: "grt-card grt-card--ornate grt-chart-card" }, t("div", { class: "grt-bar grt-bar--accent" }), t("div", { class: "grt-body grt-chart-body" }, w, C));
	g.appendChild(T);
	let E = (e) => {
		e ? (S.textContent = `${e.label}  ${f(e.value, y)}`, S.classList.add("is-active")) : (S.textContent = y ? `单位 · ${y}` : "", S.classList.remove("is-active"));
	};
	if (_ === "donut") {
		let e = x.reduce((e, t) => e + Math.max(0, t.value), 0) || 1, n = Math.min(b, 200), i = n * .37, a = Math.max(14, n * .12), o = n / 2, s = n / 2, c = 2 * Math.PI * i, u = r("svg", {
			viewBox: `0 0 ${n} ${n}`,
			width: n,
			height: n,
			class: "grt-chart-donut-svg"
		}), d = r("text", {
			x: o,
			y: s - 2,
			"text-anchor": "middle",
			class: "grt-chart-center-val"
		}, document.createTextNode(f(e, ""))), p = r("text", {
			x: o,
			y: s + 15,
			"text-anchor": "middle",
			class: "grt-chart-center-sub"
		}, document.createTextNode(y || "总计")), m = t("ul", { class: "grt-chart-legend" }), g = 0;
		return x.forEach((n, _) => {
			let v = Math.max(0, n.value) / e, b = v * c, x = l[_ % l.length], S = r("circle", {
				cx: o,
				cy: s,
				r: i,
				fill: "none",
				stroke: x,
				"stroke-width": a,
				"stroke-dasharray": `${Math.max(0, b - 2)} ${c}`,
				"stroke-dashoffset": -g,
				transform: `rotate(-90 ${o} ${s})`,
				class: "grt-chart-seg"
			});
			g += b;
			let C = `${(v * 100).toFixed(1)}%`, w = t("i", { class: "grt-chart-dot" });
			w.style.background = x;
			let T = t("li", {
				class: "grt-chart-legend-item",
				tabindex: 0
			}, w, t("span", { class: "grt-chart-legend-label" }, n.label), t("span", { class: "grt-chart-legend-val grt-mono" }, f(n.value, y)), t("span", { class: "grt-chart-legend-pct grt-mono" }, C)), D = () => {
				E(n), d.textContent = C, p.textContent = n.label.slice(0, 10), S.classList.add("is-hot"), T.classList.add("is-hot");
			}, O = () => {
				E(null), d.textContent = f(e, ""), p.textContent = y || "总计", S.classList.remove("is-hot"), T.classList.remove("is-hot");
			};
			h.on(S, "pointerenter", D), h.on(S, "pointerleave", O), h.on(T, "pointerenter", D), h.on(T, "pointerleave", O), h.on(T, "focus", D), h.on(T, "blur", O), u.appendChild(S), m.appendChild(T);
		}), u.appendChild(d), u.appendChild(p), C.appendChild(t("div", { class: "grt-chart-donut" }, u, m)), h.dispose;
	}
	let D = b, O = D - 18 - 30, k = d(Math.max(...x.map((e) => Math.max(0, e.value)))), A = r("svg", {
		viewBox: `0 0 560 ${D}`,
		class: "grt-chart-svg",
		role: "img",
		"aria-label": v || "统计图表"
	});
	for (let e = 0; e <= 4; e++) {
		let t = e / 4, n = 18 + O * (1 - t), i = k * t;
		A.appendChild(r("line", {
			x1: 42,
			x2: 546,
			y1: n,
			y2: n,
			class: e === 0 ? "grt-chart-axis" : "grt-chart-grid"
		})), A.appendChild(r("text", {
			x: 32,
			y: n + 3.5,
			"text-anchor": "end",
			class: "grt-chart-tick"
		}, document.createTextNode(Number.isInteger(i) ? String(i) : i.toFixed(1))));
	}
	if (_ === "bar") {
		let e = `grt-bar-${Math.random().toString(36).slice(2, 7)}`;
		A.appendChild(r("defs", {}, r("linearGradient", {
			id: e,
			x1: "0",
			y1: "0",
			x2: "0",
			y2: "1"
		}, r("stop", {
			offset: "0%",
			"stop-color": "var(--grt-jade-500)",
			"stop-opacity": "0.92"
		}), r("stop", {
			offset: "100%",
			"stop-color": "var(--grt-jade-600)",
			"stop-opacity": "0.45"
		}))));
		let t = 504 / x.length, n = Math.min(38, Math.max(10, t * .52));
		x.forEach((i, a) => {
			let o = 42 + t * (a + .5), s = Math.max(0, i.value) / k * O, c = 18 + O - s, l = r("rect", {
				x: o - n / 2,
				y: c,
				width: n,
				height: Math.max(1, s),
				rx: 2,
				fill: `url(#${e})`,
				class: "grt-chart-bar",
				tabindex: 0
			}), u = r("text", {
				x: o,
				y: Math.max(11, c - 6),
				"text-anchor": "middle",
				class: "grt-chart-val"
			}, document.createTextNode(f(i.value, ""))), d = r("text", {
				x: o,
				y: D - 10,
				"text-anchor": "middle",
				class: "grt-chart-xlabel"
			}, document.createTextNode(i.label.slice(0, 8))), p = () => {
				E(i), l.classList.add("is-hot"), u.classList.add("is-hot");
			}, m = () => {
				E(null), l.classList.remove("is-hot"), u.classList.remove("is-hot");
			};
			h.on(l, "pointerenter", p), h.on(l, "pointerleave", m), h.on(l, "focus", p), h.on(l, "blur", m), A.appendChild(l), A.appendChild(u), A.appendChild(d);
		});
	} else {
		let e = x.length > 1 ? 504 / (x.length - 1) : 0, t = x.map((t, n) => ({
			d: t,
			x: x.length > 1 ? 42 + e * n : 294,
			y: 18 + O - Math.max(0, t.value) / k * O
		})), n = t.map((e, t) => `${t === 0 ? "M" : "L"}${e.x.toFixed(1)} ${e.y.toFixed(1)}`).join(" "), i = `${n} L${t[t.length - 1].x.toFixed(1)} ${18 + O} L${t[0].x.toFixed(1)} ${18 + O} Z`, a = `grt-area-${Math.random().toString(36).slice(2, 7)}`;
		A.appendChild(r("defs", {}, r("linearGradient", {
			id: a,
			x1: "0",
			y1: "0",
			x2: "0",
			y2: "1"
		}, r("stop", {
			offset: "0%",
			"stop-color": "var(--grt-jade-500)",
			"stop-opacity": "0.2"
		}), r("stop", {
			offset: "100%",
			"stop-color": "var(--grt-jade-500)",
			"stop-opacity": "0"
		})))), A.appendChild(r("path", {
			d: i,
			fill: `url(#${a})`
		})), A.appendChild(r("path", {
			d: n,
			fill: "none",
			class: "grt-chart-line"
		}));
		let o = Math.max(1, Math.ceil(x.length / 8));
		t.forEach(({ d: e, x: n, y: i }, a) => {
			(a % o === 0 || a === t.length - 1) && A.appendChild(r("text", {
				x: n,
				y: D - 10,
				"text-anchor": "middle",
				class: "grt-chart-xlabel"
			}, document.createTextNode(e.label.slice(0, 8))));
			let s = r("line", {
				x1: n,
				x2: n,
				y1: i,
				y2: 18 + O,
				class: "grt-chart-guide"
			}), c = r("circle", {
				cx: n,
				cy: i,
				r: 3.8,
				class: "grt-chart-point",
				tabindex: 0
			}), l = r("circle", {
				cx: n,
				cy: i,
				r: 14,
				fill: "transparent",
				class: "grt-chart-hit"
			}), u = () => {
				E(e), c.classList.add("is-hot"), s.classList.add("is-hot");
			}, d = () => {
				E(null), c.classList.remove("is-hot"), s.classList.remove("is-hot");
			};
			h.on(l, "pointerenter", u), h.on(l, "pointerleave", d), h.on(c, "focus", u), h.on(c, "blur", d), A.appendChild(s), A.appendChild(c), A.appendChild(l);
		});
	}
	return C.appendChild(A), h.dispose;
} });
export { p as default };
