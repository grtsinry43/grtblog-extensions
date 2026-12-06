// ../grtblog/packages/extension-sdk/dist/runtime.js
function e(e) {
	return {
		apiVersion: 1,
		kind: "page-effect",
		mount: e.mount
	};
}
// shared/dom.ts
function t(e, t = !1) {
	return e === void 0 || e.trim() === "" ? t : ![
		"false",
		"0",
		"no",
		"off"
	].includes(e.trim().toLowerCase());
}
function n(e) {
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
// packages/vertical-text/src/entry.ts
var r = /^\d+(?:\.\d+)?(?:px|vh|rem|em)$/, i = e({ mount(e, { params: i, contentRoot: a }, o) {
	if (!a) return;
	let s = n(o), c = r.test((i.height ?? "").trim()) ? i.height.trim() : "68vh", l = t(i.wheel, !0);
	return a.classList.add("grt-pe-vertical"), a.style.setProperty("--grt-pe-vertical-h", c), l && s.on(a, "wheel", (e) => {
		Math.abs(e.deltaY) <= Math.abs(e.deltaX) || a.scrollWidth <= a.clientWidth + 2 || (a.scrollLeft -= e.deltaY, e.preventDefault());
	}, { passive: !1 }), s.add(() => {
		a.classList.remove("grt-pe-vertical"), a.style.removeProperty("--grt-pe-vertical-h");
	}), s.dispose;
} });
export { i as default };
