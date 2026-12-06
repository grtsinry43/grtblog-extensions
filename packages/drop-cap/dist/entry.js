// ../grtblog/packages/extension-sdk/dist/runtime.js
function e(e) {
	return {
		apiVersion: 1,
		kind: "page-effect",
		mount: e.mount
	};
}
// shared/dom.ts
function t(e, t, n) {
	let r = (e ?? "").trim().toLowerCase();
	return t.includes(r) ? r : n;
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
// packages/drop-cap/src/entry.ts
var r = [
	"classic",
	"jade",
	"boxed"
], i = e({ mount(e, { params: i, contentRoot: a }, o) {
	if (!a) return;
	let s = n(o), c = t(i.variant, r, "classic"), l = a.querySelectorAll("p"), u = null;
	for (let e of l) if (!e.closest("blockquote, pre, figure, [data-grt-ext-id]") && (e.textContent ?? "").trim().length >= 12) {
		u = e;
		break;
	}
	if (!u) return;
	let d = `grt-pe-dropcap--${c}`;
	return u.classList.add("grt-pe-dropcap", d), s.add(() => {
		u?.classList.remove("grt-pe-dropcap", d);
	}), s.dispose;
} });
export { i as default };
