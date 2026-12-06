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
function r(e, t = !1) {
	return e === void 0 || e.trim() === "" ? t : ![
		"false",
		"0",
		"no",
		"off"
	].includes(e.trim().toLowerCase());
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
// packages/countdown/src/entry.ts
var o = [
	"日",
	"一",
	"二",
	"三",
	"四",
	"五",
	"六"
];
function s(e) {
	let t = e.trim();
	if (!t) return null;
	let n = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(t);
	if (n) {
		let e = new Date(Number(n[1]), Number(n[2]) - 1, Number(n[3]));
		return Number.isNaN(e.getTime()) ? null : e;
	}
	let r = Date.parse(t.replace(" ", "T"));
	return Number.isFinite(r) ? new Date(r) : null;
}
function c(e, t) {
	let n = `${e.getFullYear()}.${String(e.getMonth() + 1).padStart(2, "0")}.${String(e.getDate()).padStart(2, "0")} · 周${o[e.getDay()]}`;
	return t ? `${n} ${String(e.getHours()).padStart(2, "0")}:${String(e.getMinutes()).padStart(2, "0")}` : n;
}
var l = (e) => String(e).padStart(2, "0"), u = e({ mount(e, { attrs: n, body: o }, u) {
	let d = i(u), f = a(e, u, d, "grt-countdown"), p = s(n.date ?? ""), m = (n.title ?? "").trim(), h = r(n.clock, !0), g = (o ?? "").trim(), _ = /[T ]\d{1,2}:\d{2}/.test(n.date ?? "");
	if (!p) return f.appendChild(t("div", { class: "grt-card" }, t("div", { class: "grt-bar" }), t("div", { class: "grt-body" }, t("p", { class: "grt-title grt-serif" }, "请填写目标日期，例如 2027-01-01")))), d.dispose;
	let v = t("span", { class: "grt-eyebrow" }), y = t("span", { class: "grt-cd-days grt-serif" }, "0"), b = t("span", { class: "grt-cd-unit" }, "天"), x = t("span", {
		class: "grt-cd-clock grt-mono",
		"aria-hidden": "true"
	}), S = t("div", {
		class: "grt-card grt-card--hover grt-card--ornate grt-cd-card",
		role: "timer",
		"aria-live": "off"
	}, t("div", {
		class: "grt-cd-grid",
		"aria-hidden": "true"
	}), t("div", { class: "grt-bar grt-bar--accent" }), t("div", { class: "grt-body grt-cd-body" }, t("div", { class: "grt-cd-main" }, t("div", { class: "grt-cd-left" }, t("div", { class: "grt-cd-kicker" }, v, t("span", { class: "grt-rule" })), t("h4", { class: "grt-title grt-serif grt-cd-title" }, m || "目标日期"), t("p", { class: "grt-cd-date grt-mono" }, c(p, _))), t("div", {
		class: "grt-cd-sep",
		"aria-hidden": "true"
	}), t("div", { class: "grt-cd-right" }, t("p", { class: "grt-cd-count" }, y, b), h ? x : null)), g ? t("p", { class: "grt-cd-note" }, g) : null));
	f.appendChild(S);
	let C = () => {
		let e = p.getTime() - Date.now(), t = e > 0, n = Math.abs(e), r = Math.floor(n / 864e5), i = Math.floor(n % 864e5 / 36e5), a = Math.floor(n % 36e5 / 6e4), o = Math.floor(n % 6e4 / 1e3), s = !_ && (/* @__PURE__ */ new Date()).toDateString() === p.toDateString();
		S.dataset.state = s ? "today" : t ? "future" : "past", v.textContent = s ? "就在今日" : t ? "距离还有" : "已经过去", s ? (y.textContent = "今日", b.textContent = "", x.textContent = "") : (y.textContent = r.toLocaleString("zh-CN"), b.textContent = "天", x.textContent = `${l(i)} : ${l(a)} : ${l(o)}`, S.setAttribute("aria-label", `${m || "目标日期"}${t ? `还有 ${r} 天` : `已经 ${r} 天`}`));
	};
	return C(), d.interval(C, h ? 1e3 : 6e4), d.on(document, "visibilitychange", () => {
		document.hidden || C();
	}), d.dispose;
} });
export { u as default };
