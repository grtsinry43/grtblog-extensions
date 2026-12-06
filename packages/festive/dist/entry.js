// ../grtblog/packages/extension-sdk/dist/runtime.js
function e(e) {
	return {
		apiVersion: 1,
		kind: "site-effect",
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
function r(e, t, n = -1e400, r = 1e400) {
	let i = Number.parseFloat(e ?? "");
	return Number.isFinite(i) ? Math.min(r, Math.max(n, i)) : t;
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
// packages/festive/src/entry.ts
var o = [
	"snow",
	"lantern",
	"moon"
];
function s(e, n, r, i, a) {
	if (r) return;
	let o = t("canvas", {
		class: "grt-se-snow",
		"aria-hidden": "true"
	});
	e.appendChild(o);
	let s = o.getContext("2d");
	if (!s) return;
	let c = window.innerWidth < 640, l = Math.round(Math.min(c ? 28 : 64, Math.max(10, n / 100 * (c ? 36 : 72)))), u = 0, d = 0, f = 1, p = a.theme === "dark", m = document.hidden, h = 0, g = () => {
		f = Math.min(window.devicePixelRatio || 1, 2), u = window.innerWidth, d = window.innerHeight, o.width = Math.round(u * f), o.height = Math.round(d * f), s.setTransform(f, 0, 0, f, 0, 0);
	};
	g();
	let _ = Array.from({ length: l }, () => ({
		x: Math.random() * u,
		y: Math.random() * d,
		r: 1.2 + Math.random() * 2.2,
		vy: .4 + Math.random() * .9,
		vx: (Math.random() - .5) * .35,
		phase: Math.random() * Math.PI * 2,
		alpha: .25 + Math.random() * .45
	})), v = () => {
		if (m) {
			h = 0;
			return;
		}
		s.clearRect(0, 0, u, d);
		let e = p ? "245, 245, 244" : "120, 113, 108";
		for (let t of _) t.phase += .015, t.y += t.vy, t.x += t.vx + Math.sin(t.phase) * .35, t.y > d + 6 && (t.y = -6, t.x = Math.random() * u), t.x > u + 6 ? t.x = -6 : t.x < -6 && (t.x = u + 6), s.beginPath(), s.arc(t.x, t.y, t.r, 0, Math.PI * 2), s.fillStyle = `rgba(${e}, ${t.alpha})`, s.fill();
		h = window.requestAnimationFrame(v);
	}, y = () => {
		!m && !h && (h = window.requestAnimationFrame(v));
	}, b = () => {
		h && (window.cancelAnimationFrame(h), h = 0);
	};
	i.on(window, "resize", g, { passive: !0 }), i.on(document, "visibilitychange", () => {
		m = document.hidden, m ? b() : y();
	}), i.add(a.onThemeChange((e) => p = e === "dark")), i.add(a.onReducedMotionChange((e) => {
		e && (m = !0, b(), s.clearRect(0, 0, u, d));
	})), i.add(b), y();
}
function c(e, n) {
	return t("div", {
		class: `grt-se-lantern grt-se-lantern--${n}`,
		"aria-hidden": "true"
	}, t("span", { class: "grt-se-lantern-cord" }), t("span", { class: "grt-se-lantern-body" }, t("span", { class: "grt-se-lantern-cap grt-se-lantern-cap--top" }), t("span", { class: "grt-se-lantern-char" }, e), t("span", { class: "grt-se-lantern-cap grt-se-lantern-cap--bot" })), t("span", { class: "grt-se-lantern-tassel" }));
}
var l = e({ mount(e, { params: n }, l) {
	let u = a(l), d = i(n.theme, o, "snow"), f = r(n.density, 40, 5, 100), p = Array.from((n.text ?? "福").trim() || "福"), m = t("div", {
		class: `grt-se-festive grt-se-festive--${d}`,
		"data-reduced-motion": String(l.reducedMotion),
		"aria-hidden": "true"
	});
	return e.appendChild(m), u.add(() => m.remove()), u.add(l.onReducedMotionChange((e) => m.dataset.reducedMotion = String(e))), d === "snow" ? s(m, f, l.reducedMotion, u, l) : d === "lantern" ? (m.appendChild(c(p[0] ?? "福", "left")), m.appendChild(c(p[1] ?? p[0] ?? "福", "right"))) : m.appendChild(t("div", {
		class: "grt-se-moon",
		"aria-hidden": "true"
	}, t("span", { class: "grt-se-moon-halo" }), t("span", { class: "grt-se-moon-disc" }))), u.dispose;
} });
export { l as default };
