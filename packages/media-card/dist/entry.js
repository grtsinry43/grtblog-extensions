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
function i(e, t = {}, ...n) {
	let r = document.createElementNS("http://www.w3.org/2000/svg", e);
	for (let [e, n] of Object.entries(t)) n != null && n !== !1 && r.setAttribute(e, String(n));
	for (let e of n) e && r.appendChild(e);
	return r;
}
function a(e) {
	let t = (e ?? "").trim();
	if (!t) return "";
	if (t.startsWith("/") && !t.startsWith("//")) return t;
	try {
		let e = new URL(t.startsWith("//") ? `https:${t}` : t);
		return e.protocol === "https:" || e.protocol === "http:" ? e.href : "";
	} catch {
		return "";
	}
}
function o(e, t, n = -1e400, r = 1e400) {
	let i = Number.parseFloat(e ?? "");
	return Number.isFinite(i) ? Math.min(r, Math.max(n, i)) : t;
}
function s(e, t, n) {
	let r = (e ?? "").trim().toLowerCase();
	return t.includes(r) ? r : n;
}
function c(e) {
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
function l(e, n, r, i) {
	let a = t("div", {
		class: `grt-root ${i}`,
		"data-theme": n.theme
	});
	return r.add(n.onThemeChange((e) => a.dataset.theme = e)), r.add(() => a.remove()), e.appendChild(a), a;
}
// shared/icons.ts
var u = (e, t = "") => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${t}>${e}</svg>`, d = {
	play: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M7.5 5.4v13.2a1 1 0 0 0 1.52.85l10.6-6.6a1 1 0 0 0 0-1.7L9.02 4.55A1 1 0 0 0 7.5 5.4Z\" fill=\"currentColor\"/></svg>",
	pause: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" aria-hidden=\"true\"><rect x=\"6\" y=\"5\" width=\"4\" height=\"14\" rx=\"1\" fill=\"currentColor\"/><rect x=\"14\" y=\"5\" width=\"4\" height=\"14\" rx=\"1\" fill=\"currentColor\"/></svg>",
	arrowUpRight: u("<path d=\"M7 17 17 7\"/><path d=\"M7 7h10v10\"/>"),
	chevronRight: u("<path d=\"m9 18 6-6-6-6\"/>"),
	chevronLeft: u("<path d=\"m15 18-6-6 6-6\"/>"),
	check: u("<path d=\"M20 6 9 17l-5-5\"/>"),
	x: u("<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>"),
	star: u("<path d=\"M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9Z\"/>"),
	fork: u("<circle cx=\"12\" cy=\"18\" r=\"3\"/><circle cx=\"6\" cy=\"6\" r=\"3\"/><circle cx=\"18\" cy=\"6\" r=\"3\"/><path d=\"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9\"/><path d=\"M12 12v3\"/>"),
	eye: u("<path d=\"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>"),
	pin: u("<path d=\"M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>"),
	map: u("<path d=\"M14.1 6.3 9.9 4.2a2 2 0 0 0-1.8 0L3.6 6.4A1 1 0 0 0 3 7.3v12.1a1 1 0 0 0 1.4.9l3.7-1.9a2 2 0 0 1 1.8 0l4.2 2.1a2 2 0 0 0 1.8 0l4.5-2.2a1 1 0 0 0 .6-.9V5.3a1 1 0 0 0-1.4-.9l-3.7 1.9a2 2 0 0 1-1.8 0Z\"/><path d=\"M15 6v15\"/><path d=\"M9 3v15\"/>"),
	music: u("<path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/>"),
	clock: u("<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>"),
	rotate: u("<path d=\"M3 12a9 9 0 1 0 3-6.7L3 8\"/><path d=\"M3 3v5h5\"/>"),
	github: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z\"/></svg>"
}, f = [
	"book",
	"movie",
	"music",
	"game"
], p = {
	book: "Book · 书籍",
	movie: "Film · 影视",
	music: "Album · 专辑",
	game: "Game · 游戏"
};
function m(e) {
	let n = t("span", {
		class: "grt-mc-stars",
		"aria-label": `${e} / 5 分`
	});
	for (let t = 1; t <= 5; t++) {
		let r = Math.max(0, Math.min(1, e - (t - 1))), a = i("svg", {
			viewBox: "0 0 24 24",
			width: 13,
			height: 13,
			"aria-hidden": "true"
		}), o = "M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9Z";
		if (r >= .85) a.appendChild(i("path", {
			d: o,
			fill: "currentColor",
			stroke: "currentColor",
			"stroke-width": 1.4,
			"stroke-linejoin": "round"
		}));
		else if (r >= .35) {
			let e = `half-${t}-${Math.random().toString(36).slice(2, 7)}`;
			a.appendChild(i("defs", {}, i("clipPath", { id: e }, i("rect", {
				x: 0,
				y: 0,
				width: 12,
				height: 24
			})))), a.appendChild(i("path", {
				d: o,
				fill: "none",
				stroke: "currentColor",
				"stroke-width": 1.5,
				"stroke-linejoin": "round",
				opacity: .3
			})), a.appendChild(i("path", {
				d: o,
				fill: "currentColor",
				"clip-path": `url(#${e})`
			}));
		} else a.appendChild(i("path", {
			d: o,
			fill: "none",
			stroke: "currentColor",
			"stroke-width": 1.5,
			"stroke-linejoin": "round",
			opacity: .28
		}));
		n.appendChild(a);
	}
	return n;
}
var h = e({ mount(e, { attrs: n, body: i }, u) {
	let h = c(u), g = l(e, u, h, "grt-media-card"), _ = s(n.type, f, "book"), v = (n.title ?? "").trim() || "未命名作品", y = (n.creator ?? "").trim(), b = (n.year ?? "").trim(), x = (n.status ?? "").trim(), S = a(n.cover), C = a(n.url), w = n.rating !== void 0 && n.rating.trim() !== "" ? o(n.rating, 0, 0, 5) : null, T = (i ?? "").trim(), E = S ? t("div", { class: `grt-mc-cover grt-mc-cover--${_}` }, t("img", {
		src: S,
		alt: v,
		loading: "lazy",
		decoding: "async",
		referrerpolicy: "no-referrer"
	})) : t("div", {
		class: `grt-mc-cover grt-mc-cover--${_} grt-mc-cover--blank`,
		"aria-hidden": "true"
	}, t("span", { class: "grt-serif" }, v.slice(0, 1))), D = [
		y,
		b,
		x
	].filter(Boolean), O = C ? t("a", {
		class: "grt-mc-link",
		href: C,
		target: "_blank",
		rel: "noopener noreferrer"
	}, v, r(d.arrowUpRight)) : t("span", null, v), k = t("article", { class: "grt-card grt-card--hover grt-card--ornate grt-mc-card" }, S ? t("div", {
		class: "grt-mc-wash",
		"aria-hidden": "true"
	}, t("img", {
		src: S,
		alt: "",
		loading: "lazy"
	})) : null, t("div", { class: "grt-bar grt-bar--accent" }), t("div", { class: "grt-mc-inner" }, E, t("div", { class: "grt-mc-info" }, t("div", { class: "grt-mc-kicker" }, t("span", { class: "grt-eyebrow" }, p[_]), t("span", { class: "grt-rule" })), t("h4", { class: "grt-title grt-mc-title grt-serif" }, O), D.length ? t("p", { class: "grt-mc-sub" }, D.join(" · ")) : null, w === null ? null : t("div", { class: "grt-mc-rating" }, m(w), t("span", { class: "grt-mono grt-mc-score" }, w.toFixed(1))), T ? t("p", { class: "grt-mc-review" }, T) : null)));
	return g.appendChild(k), h.dispose;
} });
export { h as default };
