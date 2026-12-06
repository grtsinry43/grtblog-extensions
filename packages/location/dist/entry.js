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
function i(e) {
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
function a(e, n, r, i) {
	let a = t("div", {
		class: `grt-root ${i}`,
		"data-theme": n.theme
	});
	return r.add(n.onThemeChange((e) => a.dataset.theme = e)), r.add(() => a.remove()), e.appendChild(a), a;
}
// shared/icons.ts
var o = (e, t = "") => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${t}>${e}</svg>`, s = {
	play: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M7.5 5.4v13.2a1 1 0 0 0 1.52.85l10.6-6.6a1 1 0 0 0 0-1.7L9.02 4.55A1 1 0 0 0 7.5 5.4Z\" fill=\"currentColor\"/></svg>",
	pause: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" aria-hidden=\"true\"><rect x=\"6\" y=\"5\" width=\"4\" height=\"14\" rx=\"1\" fill=\"currentColor\"/><rect x=\"14\" y=\"5\" width=\"4\" height=\"14\" rx=\"1\" fill=\"currentColor\"/></svg>",
	arrowUpRight: o("<path d=\"M7 17 17 7\"/><path d=\"M7 7h10v10\"/>"),
	chevronRight: o("<path d=\"m9 18 6-6-6-6\"/>"),
	chevronLeft: o("<path d=\"m15 18-6-6 6-6\"/>"),
	check: o("<path d=\"M20 6 9 17l-5-5\"/>"),
	x: o("<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>"),
	star: o("<path d=\"M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9Z\"/>"),
	fork: o("<circle cx=\"12\" cy=\"18\" r=\"3\"/><circle cx=\"6\" cy=\"6\" r=\"3\"/><circle cx=\"18\" cy=\"6\" r=\"3\"/><path d=\"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9\"/><path d=\"M12 12v3\"/>"),
	eye: o("<path d=\"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>"),
	pin: o("<path d=\"M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>"),
	map: o("<path d=\"M14.1 6.3 9.9 4.2a2 2 0 0 0-1.8 0L3.6 6.4A1 1 0 0 0 3 7.3v12.1a1 1 0 0 0 1.4.9l3.7-1.9a2 2 0 0 1 1.8 0l4.2 2.1a2 2 0 0 0 1.8 0l4.5-2.2a1 1 0 0 0 .6-.9V5.3a1 1 0 0 0-1.4-.9l-3.7 1.9a2 2 0 0 1-1.8 0Z\"/><path d=\"M15 6v15\"/><path d=\"M9 3v15\"/>"),
	music: o("<path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/>"),
	clock: o("<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>"),
	rotate: o("<path d=\"M3 12a9 9 0 1 0 3-6.7L3 8\"/><path d=\"M3 3v5h5\"/>"),
	github: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z\"/></svg>"
}, c = "<svg viewBox=\"0 0 280 140\" fill=\"none\" preserveAspectRatio=\"xMaxYMid slice\" aria-hidden=\"true\">\n  <g stroke=\"currentColor\" stroke-width=\"0.9\" opacity=\"0.22\">\n    <path d=\"M120 -10 C 160 22, 170 46, 220 38 S 270 10, 300 32\"/>\n    <path d=\"M90 18 C 145 48, 175 74, 232 62 S 275 44, 305 64\"/>\n    <path d=\"M110 56 C 160 82, 188 106, 240 94 S 278 78, 305 98\"/>\n    <path d=\"M135 96 C 180 118, 210 132, 260 122 S 285 112, 308 126\"/>\n    <circle cx=\"228\" cy=\"64\" r=\"22\" stroke-dasharray=\"2 3\"/>\n    <circle cx=\"228\" cy=\"64\" r=\"42\" stroke-dasharray=\"2 4\" opacity=\"0.55\"/>\n    <line x1=\"228\" y1=\"12\" x2=\"228\" y2=\"116\" stroke-dasharray=\"2 4\" opacity=\"0.45\"/>\n    <line x1=\"176\" y1=\"64\" x2=\"280\" y2=\"64\" stroke-dasharray=\"2 4\" opacity=\"0.45\"/>\n  </g>\n  <circle cx=\"228\" cy=\"64\" r=\"3.5\" fill=\"var(--grt-jade-500)\"/>\n  <circle cx=\"228\" cy=\"64\" r=\"8.5\" stroke=\"var(--grt-jade-500)\" stroke-width=\"1\" opacity=\"0.45\"/>\n</svg>";
function l(e, t, n) {
	if (!e || !e.trim()) return null;
	let r = Number.parseFloat(e);
	return Number.isFinite(r) && r >= t && r <= n ? r : null;
}
function u(e, t) {
	let n = e >= 0 ? "N" : "S", r = t >= 0 ? "E" : "W";
	return `${Math.abs(e).toFixed(4)}° ${n}  /  ${Math.abs(t).toFixed(4)}° ${r}`;
}
var d = e({ mount(e, { attrs: n, body: o }, d) {
	let f = i(d), p = a(e, d, f, "grt-loc"), m = (n.name ?? "").trim() || "未命名地点", h = (n.address ?? "").trim(), g = (n.date ?? "").trim(), _ = l(n.lat, -90, 90), v = l(n.lng, -180, 180), y = _ !== null && v !== null, b = (o ?? "").trim(), x = encodeURIComponent([m, h].filter(Boolean).join(" ")), S = y ? `https://uri.amap.com/marker?position=${v},${_}&name=${encodeURIComponent(m)}` : `https://ditu.amap.com/search?query=${x}`, C = y ? `https://maps.apple.com/?ll=${_},${v}&q=${encodeURIComponent(m)}` : `https://maps.apple.com/?q=${x}`, w = y ? `https://www.google.com/maps/search/?api=1&query=${_},${v}` : `https://www.google.com/maps/search/?api=1&query=${x}`, T = t("div", { class: "grt-loc-links" }, t("a", {
		href: S,
		target: "_blank",
		rel: "noopener noreferrer"
	}, "高德地图", r(s.arrowUpRight)), t("span", {
		class: "grt-loc-sep",
		"aria-hidden": "true"
	}, "·"), t("a", {
		href: C,
		target: "_blank",
		rel: "noopener noreferrer"
	}, "Apple 地图", r(s.arrowUpRight)), t("span", {
		class: "grt-loc-sep",
		"aria-hidden": "true"
	}, "·"), t("a", {
		href: w,
		target: "_blank",
		rel: "noopener noreferrer"
	}, "Google Maps", r(s.arrowUpRight))), E = t("div", { class: "grt-card grt-card--hover grt-card--ornate grt-loc-card" }, t("div", {
		class: "grt-loc-contour",
		"aria-hidden": "true"
	}, r(c)), t("div", { class: "grt-bar grt-bar--accent" }), t("div", { class: "grt-body grt-loc-body" }, t("div", { class: "grt-loc-top" }, t("span", { class: "grt-eyebrow" }, r(s.pin), g || "Footprint"), t("span", { class: "grt-rule" })), t("h4", { class: "grt-title grt-loc-name grt-serif" }, m), h ? t("p", { class: "grt-desc grt-loc-addr" }, h) : null, y ? t("p", { class: "grt-loc-coords grt-mono" }, u(_, v)) : null, b ? t("p", { class: "grt-loc-note" }, b) : null, T));
	return p.appendChild(E), f.dispose;
} });
export { d as default };
