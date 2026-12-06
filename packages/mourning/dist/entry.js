// ../grtblog/packages/extension-sdk/dist/runtime.js
function e(e) {
	return {
		apiVersion: 1,
		kind: "site-effect",
		mount: e.mount
	};
}
// shared/dom.ts
function t(e, t, n = -1e400, r = 1e400) {
	let i = Number.parseFloat(e ?? "");
	return Number.isFinite(i) ? Math.min(r, Math.max(n, i)) : t;
}
function n(e, t, n) {
	let r = (e ?? "").trim().toLowerCase();
	return t.includes(r) ? r : n;
}
function r(e) {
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
// packages/mourning/src/entry.ts
var i = ["full", "header"], a = e({ mount(e, { params: a }, o) {
	let s = r(o), c = n(a.scope, i, "full"), l = Math.round(t(a.intensity, 100, 0, 100)), u = document.documentElement, d = c === "header" ? "grt-se-mourning--header" : "grt-se-mourning--full";
	return u.style.setProperty("--grt-se-mourning", `${l}%`), u.classList.add(d), s.add(() => {
		u.classList.remove(d), u.style.removeProperty("--grt-se-mourning");
	}), s.dispose;
} });
export { a as default };
