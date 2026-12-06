// ../grtblog/packages/extension-sdk/dist/runtime.js
function e(e) {
	return {
		apiVersion: 1,
		kind: "page-effect",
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
function r(e, t, n) {
	let r = (e ?? "").trim().toLowerCase();
	return t.includes(r) ? r : n;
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
// packages/letter/src/entry.ts
var a = [
	"ruled",
	"grid",
	"plain"
], o = e({ mount(e, { params: n, contentRoot: o }, s) {
	if (!o) return;
	let c = i(s), l = r(n.paper, a, "ruled"), u = (n.seal ?? "").trim(), d = `grt-pe-letter--${l}`;
	o.classList.add("grt-pe-letter", d);
	let f = null;
	return u && (f = t("span", {
		class: "grt-pe-letter-seal",
		"aria-hidden": "true"
	}, u.slice(0, 6)), o.prepend(f)), c.add(() => {
		o.classList.remove("grt-pe-letter", d), f?.remove();
	}), c.dispose;
} });
export { o as default };
