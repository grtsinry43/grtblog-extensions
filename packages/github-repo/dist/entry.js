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
function o(e) {
	return e >= 1e6 ? `${(e / 1e6).toFixed(e >= 1e7 ? 0 : 1)}m` : e >= 1e3 ? `${(e / 1e3).toFixed(e >= 1e4 ? 0 : 1)}k` : String(e);
}
// shared/icons.ts
var s = (e, t = "") => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${t}>${e}</svg>`, c = {
	play: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M7.5 5.4v13.2a1 1 0 0 0 1.52.85l10.6-6.6a1 1 0 0 0 0-1.7L9.02 4.55A1 1 0 0 0 7.5 5.4Z\" fill=\"currentColor\"/></svg>",
	pause: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" aria-hidden=\"true\"><rect x=\"6\" y=\"5\" width=\"4\" height=\"14\" rx=\"1\" fill=\"currentColor\"/><rect x=\"14\" y=\"5\" width=\"4\" height=\"14\" rx=\"1\" fill=\"currentColor\"/></svg>",
	arrowUpRight: s("<path d=\"M7 17 17 7\"/><path d=\"M7 7h10v10\"/>"),
	chevronRight: s("<path d=\"m9 18 6-6-6-6\"/>"),
	chevronLeft: s("<path d=\"m15 18-6-6 6-6\"/>"),
	check: s("<path d=\"M20 6 9 17l-5-5\"/>"),
	x: s("<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>"),
	star: s("<path d=\"M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9Z\"/>"),
	fork: s("<circle cx=\"12\" cy=\"18\" r=\"3\"/><circle cx=\"6\" cy=\"6\" r=\"3\"/><circle cx=\"18\" cy=\"6\" r=\"3\"/><path d=\"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9\"/><path d=\"M12 12v3\"/>"),
	eye: s("<path d=\"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>"),
	pin: s("<path d=\"M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>"),
	map: s("<path d=\"M14.1 6.3 9.9 4.2a2 2 0 0 0-1.8 0L3.6 6.4A1 1 0 0 0 3 7.3v12.1a1 1 0 0 0 1.4.9l3.7-1.9a2 2 0 0 1 1.8 0l4.2 2.1a2 2 0 0 0 1.8 0l4.5-2.2a1 1 0 0 0 .6-.9V5.3a1 1 0 0 0-1.4-.9l-3.7 1.9a2 2 0 0 1-1.8 0Z\"/><path d=\"M15 6v15\"/><path d=\"M9 3v15\"/>"),
	music: s("<path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/>"),
	clock: s("<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>"),
	rotate: s("<path d=\"M3 12a9 9 0 1 0 3-6.7L3 8\"/><path d=\"M3 3v5h5\"/>"),
	github: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z\"/></svg>"
}, l = 36e5, u = {
	TypeScript: "#3178c6",
	JavaScript: "#f1e05a",
	Go: "#00add8",
	Rust: "#dea584",
	Python: "#3572a5",
	Java: "#b07219",
	Kotlin: "#a97bff",
	Swift: "#f05138",
	"C++": "#f34b7d",
	C: "#555555",
	"C#": "#178600",
	Vue: "#41b883",
	Svelte: "#ff3e00",
	HTML: "#e34c26",
	CSS: "#563d7c",
	SCSS: "#c6538c",
	Shell: "#89e051",
	Dart: "#00b4ab",
	Ruby: "#701516",
	PHP: "#4f5d95",
	Lua: "#000080",
	Zig: "#ec915c",
	Astro: "#ff5a03",
	MDX: "#fcb32c"
};
function d(e) {
	let t = e.trim().replace(/\.git$/, "").replace(/\/+$/, ""), n = /^(?:https?:\/\/(?:www\.)?github\.com\/)?([A-Za-z0-9-]{1,39})\/([A-Za-z0-9._-]{1,100})$/.exec(t);
	return n ? `${n[1]}/${n[2]}` : null;
}
function f(e) {
	let t = Date.parse(e);
	if (!Number.isFinite(t)) return "";
	let n = Math.floor((Date.now() - t) / 864e5);
	return n < 1 ? "今日更新" : n < 30 ? `${n} 天前` : n < 365 ? `${Math.floor(n / 30)} 个月前` : `${Math.floor(n / 365)} 年前`;
}
function p(e) {
	try {
		let t = window.sessionStorage?.getItem(e);
		if (!t) return null;
		let n = JSON.parse(t);
		return Date.now() - n.at < l ? n.data : null;
	} catch {
		return null;
	}
}
function m(e, t) {
	try {
		window.sessionStorage?.setItem(e, JSON.stringify({
			at: Date.now(),
			data: t
		}));
	} catch {}
}
var h = e({ mount(e, { attrs: n }, s) {
	let l = i(s), h = a(e, s, l, "grt-gh"), g = d(n.repo ?? ""), _ = (n.description ?? "").trim();
	if (!g) return h.appendChild(t("div", { class: "grt-card" }, t("div", { class: "grt-bar" }), t("div", { class: "grt-body" }, t("p", { class: "grt-eyebrow" }, r(c.github), "GitHub", t("span", { class: "grt-rule" })), t("p", { class: "grt-title grt-serif" }, "请填写仓库，例如 owner/name")))), l.dispose;
	let [v, y] = g.split("/"), b = t("p", { class: "grt-desc grt-clamp-2 grt-gh-desc" }, _ || "\xA0"), x = t("div", {
		class: "grt-gh-stats",
		"aria-busy": "true"
	}, t("span", { class: "grt-gh-skel" }), t("span", { class: "grt-gh-skel grt-gh-skel--short" })), S = t("span", {
		class: "grt-gh-archived",
		hidden: !0
	}, "已归档"), C = t("a", {
		class: "grt-card grt-card--hover grt-card--ornate grt-gh-card",
		href: `https://github.com/${g}`,
		target: "_blank",
		rel: "noopener noreferrer"
	}, t("div", {
		class: "grt-gh-lines",
		"aria-hidden": "true"
	}), t("div", { class: "grt-bar grt-bar--accent" }), t("div", { class: "grt-body grt-gh-body" }, t("div", { class: "grt-gh-top" }, t("span", { class: "grt-eyebrow" }, r(c.github), v), t("span", { class: "grt-rule" }), S), t("div", { class: "grt-gh-heading" }, t("h4", { class: "grt-title grt-serif grt-gh-name" }, y), t("span", {
		class: "grt-gh-arrow",
		"aria-hidden": "true"
	}, r(c.arrowUpRight))), b, t("div", { class: "grt-gh-divider" }), x));
	h.appendChild(C);
	let w = (e) => {
		_ || (b.textContent = e.description?.trim() || "暂无仓库简介"), S.hidden = !e.archived;
		let n = [];
		if (e.language) {
			let r = t("i", { class: "grt-gh-lang" });
			r.style.background = u[e.language] ?? "var(--grt-ink-400)", n.push(t("span", null, r, e.language));
		}
		n.push(t("span", { title: `${e.stargazers_count} stars` }, r(c.star), o(e.stargazers_count))), n.push(t("span", { title: `${e.forks_count} forks` }, r(c.fork), o(e.forks_count)));
		let i = f(e.pushed_at);
		i && n.push(t("span", { class: "grt-gh-updated" }, i)), x.replaceChildren(...n), x.removeAttribute("aria-busy");
	}, T = () => {
		_ || (b.textContent = `github.com/${g}`), x.replaceChildren(t("span", { class: "grt-gh-updated" }, "前往 GitHub 查看源码")), x.removeAttribute("aria-busy");
	}, E = `grtblog:gh:${g.toLowerCase()}`, D = p(E);
	return D ? w(D) : fetch(`https://api.github.com/repos/${g}`, {
		headers: { Accept: "application/vnd.github+json" },
		signal: l.signal
	}).then((e) => e.ok ? e.json() : Promise.reject(Error(String(e.status)))).then((e) => {
		m(E, e), w(e);
	}).catch(() => {
		l.signal.aborted || T();
	}), l.dispose;
} });
export { h as default };
