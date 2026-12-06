// ../grtblog/packages/extension-sdk/dist/runtime.js
function e(e) {
	return {
		apiVersion: 1,
		kind: "page-effect",
		mount: e.mount
	};
}
// shared/dom.ts
function t(e, t, n = -1e400, r = 1e400) {
	let i = Number.parseFloat(e ?? "");
	return Number.isFinite(i) ? Math.min(r, Math.max(n, i)) : t;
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
// packages/reveal/src/entry.ts
var r = e({ mount(e, { params: r, contentRoot: i }, a) {
	if (!i || a.reducedMotion || typeof IntersectionObserver > "u") return;
	let o = n(a), s = Math.round(t(r.distance, 14, 0, 40)), c = Math.round(t(r.duration, 520, 160, 1200));
	i.style.setProperty("--grt-pe-reveal-y", `${s}px`), i.style.setProperty("--grt-pe-reveal-ms", `${c}ms`);
	let l = Array.from(i.children).filter((e) => e instanceof HTMLElement), u = window.innerHeight || 800, d = /* @__PURE__ */ new Set();
	for (let e of l) e.getBoundingClientRect().top > u * .96 && (e.classList.add("grt-pe-reveal-pending"), d.add(e));
	if (!d.size) return i.style.removeProperty("--grt-pe-reveal-y"), i.style.removeProperty("--grt-pe-reveal-ms"), o.dispose;
	let f = (e) => {
		e.classList.remove("grt-pe-reveal-pending"), e.classList.add("grt-pe-reveal-shown"), d.delete(e);
	}, p = new IntersectionObserver((e) => {
		for (let t of e) t.isIntersecting && t.target instanceof HTMLElement && (f(t.target), p.unobserve(t.target));
	}, {
		rootMargin: "0px 0px -6% 0px",
		threshold: .02
	});
	for (let e of d) p.observe(e);
	return o.add(a.onReducedMotionChange((e) => {
		if (e) {
			for (let e of [...d]) f(e);
			p.disconnect();
		}
	})), o.add(() => {
		p.disconnect();
		for (let e of l) e.classList.remove("grt-pe-reveal-pending", "grt-pe-reveal-shown");
		i.style.removeProperty("--grt-pe-reveal-y"), i.style.removeProperty("--grt-pe-reveal-ms");
	}), o.dispose;
} });
export { r as default };
