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
function a(e, t, n = -1e400, r = 1e400) {
	let i = Number.parseFloat(e ?? "");
	return Number.isFinite(i) ? Math.min(r, Math.max(n, i)) : t;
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
// shared/icons.ts
var c = (e, t = "") => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${t}>${e}</svg>`, l = {
	play: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M7.5 5.4v13.2a1 1 0 0 0 1.52.85l10.6-6.6a1 1 0 0 0 0-1.7L9.02 4.55A1 1 0 0 0 7.5 5.4Z\" fill=\"currentColor\"/></svg>",
	pause: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" aria-hidden=\"true\"><rect x=\"6\" y=\"5\" width=\"4\" height=\"14\" rx=\"1\" fill=\"currentColor\"/><rect x=\"14\" y=\"5\" width=\"4\" height=\"14\" rx=\"1\" fill=\"currentColor\"/></svg>",
	arrowUpRight: c("<path d=\"M7 17 17 7\"/><path d=\"M7 7h10v10\"/>"),
	chevronRight: c("<path d=\"m9 18 6-6-6-6\"/>"),
	chevronLeft: c("<path d=\"m15 18-6-6 6-6\"/>"),
	check: c("<path d=\"M20 6 9 17l-5-5\"/>"),
	x: c("<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>"),
	star: c("<path d=\"M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9Z\"/>"),
	fork: c("<circle cx=\"12\" cy=\"18\" r=\"3\"/><circle cx=\"6\" cy=\"6\" r=\"3\"/><circle cx=\"18\" cy=\"6\" r=\"3\"/><path d=\"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9\"/><path d=\"M12 12v3\"/>"),
	eye: c("<path d=\"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>"),
	pin: c("<path d=\"M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>"),
	map: c("<path d=\"M14.1 6.3 9.9 4.2a2 2 0 0 0-1.8 0L3.6 6.4A1 1 0 0 0 3 7.3v12.1a1 1 0 0 0 1.4.9l3.7-1.9a2 2 0 0 1 1.8 0l4.2 2.1a2 2 0 0 0 1.8 0l4.5-2.2a1 1 0 0 0 .6-.9V5.3a1 1 0 0 0-1.4-.9l-3.7 1.9a2 2 0 0 1-1.8 0Z\"/><path d=\"M15 6v15\"/><path d=\"M9 3v15\"/>"),
	music: c("<path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/>"),
	clock: c("<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>"),
	rotate: c("<path d=\"M3 12a9 9 0 1 0 3-6.7L3 8\"/><path d=\"M3 3v5h5\"/>"),
	github: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z\"/></svg>"
}, u = e({ mount(e, { attrs: n }, c) {
	let u = o(c), d = s(e, c, u, "grt-compare"), f = i(n.before), p = i(n.after), [m = "之前", h = "之后"] = (n.labels ?? "").split("|").map((e) => e.trim()).filter(Boolean), g = (n.caption ?? "").trim(), _ = a(n.start, 50, 0, 100);
	if (!f || !p) return d.appendChild(t("div", { class: "grt-card" }, t("div", { class: "grt-bar" }), t("div", { class: "grt-body" }, t("p", { class: "grt-eyebrow" }, "Compare"), t("p", { class: "grt-title" }, "请同时填写前图与后图地址")))), u.dispose;
	let v = t("img", {
		class: "grt-compare-img",
		src: p,
		alt: h,
		decoding: "async",
		loading: "lazy",
		draggable: "false"
	}), y = t("div", { class: "grt-compare-before" }, t("img", {
		class: "grt-compare-img",
		src: f,
		alt: m,
		decoding: "async",
		loading: "lazy",
		draggable: "false"
	})), b = t("div", {
		class: "grt-compare-handle",
		role: "slider",
		tabindex: 0,
		"aria-label": `${m} / ${h} 对比位置`,
		"aria-valuemin": 0,
		"aria-valuemax": 100
	}, t("span", { class: "grt-compare-line" }), t("span", { class: "grt-compare-knob" }, r(l.chevronLeft), r(l.chevronRight))), x = t("div", { class: "grt-compare-stage" }, v, y, t("span", { class: "grt-compare-tag grt-compare-tag--a" }, m), t("span", { class: "grt-compare-tag grt-compare-tag--b" }, h), b);
	d.appendChild(t("figure", { class: "grt-compare-figure" }, x, g ? t("figcaption", { class: "grt-compare-caption" }, g) : null));
	let S = () => {
		x.style.setProperty("--pos", `${_}%`), b.setAttribute("aria-valuenow", String(Math.round(_))), x.classList.toggle("is-a-hidden", _ < 12), x.classList.toggle("is-b-hidden", _ > 88);
	};
	S(), u.on(v, "load", () => x.classList.add("is-ready"), { once: !0 });
	let C = !1, w = (e) => {
		let t = x.getBoundingClientRect();
		t.width <= 0 || (_ = Math.min(100, Math.max(0, (e - t.left) / t.width * 100)), S());
	};
	u.on(x, "pointerdown", (e) => {
		e.button === 0 && (C = !0, x.classList.add("is-dragging"), x.setPointerCapture(e.pointerId), w(e.clientX), b.focus({ preventScroll: !0 }));
	}), u.on(x, "pointermove", (e) => {
		C && w(e.clientX);
	});
	let T = (e) => {
		C && (C = !1, x.classList.remove("is-dragging"), x.hasPointerCapture(e.pointerId) && x.releasePointerCapture(e.pointerId));
	};
	return u.on(x, "pointerup", T), u.on(x, "pointercancel", T), u.on(b, "keydown", (e) => {
		let t = e.shiftKey ? 10 : 2;
		if (e.key === "ArrowLeft" || e.key === "ArrowDown") _ = Math.max(0, _ - t);
		else if (e.key === "ArrowRight" || e.key === "ArrowUp") _ = Math.min(100, _ + t);
		else if (e.key === "Home") _ = 0;
		else if (e.key === "End") _ = 100;
		else return;
		e.preventDefault(), S();
	}), u.dispose;
} });
export { u as default };
