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
function o(e, n, r, i) {
	let a = t("div", {
		class: `grt-root ${i}`,
		"data-theme": n.theme
	});
	return r.add(n.onThemeChange((e) => a.dataset.theme = e)), r.add(() => a.remove()), e.appendChild(a), a;
}
function s(e) {
	if (!Number.isFinite(e) || e < 0) return "0:00";
	let t = Math.floor(e / 60), n = Math.floor(e % 60);
	return `${t}:${String(n).padStart(2, "0")}`;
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
}, u = "https://api.i-meto.com/meting/api?server=:server&type=:type&id=:id", d = "grtblog:music-play", f = 9e5;
function ee(e) {
	let t = i(e);
	if (!t) return null;
	let n;
	try {
		n = new URL(t);
	} catch {
		return null;
	}
	let r = n.hostname.toLowerCase();
	if (r !== "music.163.com" && r !== "y.music.163.com") return null;
	let a = `${n.pathname}${n.search}${n.hash}`, o = /\/(song|playlist|album)\b/i.exec(a), s = /[?&#]id=(\d+)/.exec(a) ?? /\/(?:song|playlist|album)\/(\d+)/i.exec(a);
	if (!o || !s) return null;
	let c = o[1].toLowerCase(), l = s[1];
	return {
		kind: c,
		label: c === "song" ? "网易云 · 单曲" : c === "playlist" ? "网易云 · 歌单" : "网易云 · 专辑",
		id: l,
		pageUrl: `https://music.163.com/#/${c}?id=${l}`
	};
}
function te(e) {
	let t = i(e);
	if (!t) return null;
	let n;
	try {
		n = new URL(t);
	} catch {
		return null;
	}
	let r = n.hostname.toLowerCase();
	if (r !== "open.spotify.com" && r !== "play.spotify.com") return null;
	let a = /\/(track|playlist|album)\/([A-Za-z0-9]{22})\b/.exec(n.pathname);
	if (!a) return null;
	let o = a[1].toLowerCase(), s = a[2];
	return {
		kind: o,
		label: o === "track" ? "Spotify · 单曲" : o === "playlist" ? "Spotify · 歌单" : "Spotify · 专辑",
		id: s,
		pageUrl: `https://open.spotify.com/${o}/${s}`,
		frameHeight: o === "track" ? 152 : 352
	};
}
function ne(e, t) {
	let n = i(e) || u;
	if (n.includes(":id")) return n.replace(":server", "netease").replace(":type", t.kind).replace(":id", t.id).replace(":r", String(Math.random()));
	let r = new URL(n);
	return r.searchParams.set("server", "netease"), r.searchParams.set("type", t.kind), r.searchParams.set("id", t.id), r.href;
}
function re(e) {
	try {
		let t = window.sessionStorage?.getItem(e);
		if (!t) return null;
		let n = JSON.parse(t);
		return Date.now() - n.at < f ? n.tracks : null;
	} catch {
		return null;
	}
}
function ie(e, t) {
	try {
		window.sessionStorage?.setItem(e, JSON.stringify({
			at: Date.now(),
			tracks: t
		}));
	} catch {}
}
function p(e) {
	let t = [], n = /\[(\d{1,3}):(\d{1,2})(?:[.:](\d{1,3}))?\]/g;
	for (let r of e.split(/\r?\n/)) {
		let e = [], i;
		for (n.lastIndex = 0; i = n.exec(r);) {
			let t = i[3] ? Number(`0.${i[3].padStart(2, "0")}`) : 0;
			e.push(Number(i[1]) * 60 + Number(i[2]) + t);
		}
		let a = r.replace(n, "").trim();
		if (e.length && a) for (let n of e) t.push({
			time: n,
			text: a
		});
	}
	return t.sort((e, t) => e.time - t.time);
}
function m(e, t) {
	let n = 0, r = e.length - 1, i = -1;
	for (; n <= r;) {
		let a = n + r >> 1;
		e[a].time <= t + .15 ? (i = a, n = a + 1) : r = a - 1;
	}
	return i;
}
var h = (e) => String(e).padStart(2, "0"), g = e({ mount(e, { attrs: n, body: c }, u) {
	let f = a(u), g = o(e, u, f, "grt-music"), _ = (n.src ?? "").trim(), v = (n.title ?? "").trim(), y = (n.artist ?? "").trim(), b = i(n.cover), x = te(_);
	if (x) {
		let e = (e) => `https://open.spotify.com/embed/${x.kind}/${x.id}?utm_source=generator&theme=${e === "dark" ? "0" : "1"}`, n = t("p", { class: "grt-title grt-serif grt-music-sp-title" }, v);
		n.hidden = !v;
		let i = t("iframe", {
			class: "grt-music-sp-frame",
			src: e(u.theme),
			title: v || x.label,
			allow: "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture",
			loading: "lazy"
		});
		return i.style.height = `${x.frameHeight}px`, f.add(u.onThemeChange((t) => {
			i.src = e(t);
		})), v || fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(x.pageUrl)}`, { signal: f.signal }).then((e) => e.ok ? e.json() : null).then((e) => {
			e?.title && (n.textContent = e.title, n.hidden = !1, i.title = e.title);
		}).catch(() => {}), g.appendChild(t("div", { class: "grt-card grt-card--hover grt-card--ornate grt-music-card" }, t("div", { class: "grt-bar grt-bar--accent grt-music-bar" }), t("div", { class: "grt-body grt-music-sp-body" }, t("div", { class: "grt-music-sp-head" }, t("div", { class: "grt-music-kicker" }, t("span", { class: "grt-eyebrow" }, r(l.music), x.label), t("span", { class: "grt-rule" })), t("a", {
			class: "grt-music-ext",
			href: x.pageUrl,
			target: "_blank",
			rel: "noopener noreferrer"
		}, "Spotify", r(l.arrowUpRight))), n, t("div", { class: "grt-music-sp-wrap" }, i)))), f.dispose;
	}
	let S = ee(_), C = Math.random().toString(36).slice(2), w = t("audio", { preload: "none" }), T = t("div", {
		class: "grt-music-wash",
		"aria-hidden": "true"
	}), E = t("div", { class: "grt-music-art" }), D = t("span", { class: "grt-eyebrow" }, r(l.music), S ? S.label : y || "Track"), O = t("p", { class: "grt-title grt-serif grt-music-title" }, v || (S ? "正在加载曲目…" : "未命名曲目")), k = t("p", {
		class: "grt-music-status",
		hidden: !0
	}), A = t("span", { class: "grt-mono" }, "0:00"), j = t("span", { class: "grt-mono" }, "--:--"), M = t("input", {
		type: "range",
		class: "grt-music-range",
		min: 0,
		max: 1e3,
		value: 0,
		step: 1,
		"aria-label": "播放进度",
		disabled: !0
	}), N = t("button", {
		type: "button",
		class: "grt-music-step",
		"aria-label": "上一首",
		hidden: !0
	}, r(l.chevronLeft)), P = t("button", {
		type: "button",
		class: "grt-music-play",
		"aria-label": "播放",
		disabled: !0
	}, r(l.play)), F = t("button", {
		type: "button",
		class: "grt-music-step",
		"aria-label": "下一首",
		hidden: !0
	}, r(l.chevronRight)), ae = t("div", { class: "grt-music-controls" }, N, P, F), I = t("p", { class: "grt-music-lyric-line is-current" }, "\xA0"), L = t("p", { class: "grt-music-lyric-line" }, ""), R = t("div", {
		class: "grt-music-lyrics",
		"aria-live": "off",
		hidden: !0
	}, I, L), z = t("ol", {
		class: "grt-music-list",
		hidden: !0
	}), oe = S ? t("a", {
		class: "grt-music-ext",
		href: S.pageUrl,
		target: "_blank",
		rel: "noopener noreferrer"
	}, "网易云", r(l.arrowUpRight)) : null, B = t("div", { class: "grt-card grt-card--hover grt-card--ornate grt-music-card" }, T, t("div", { class: "grt-bar grt-bar--accent grt-music-bar" }), t("div", { class: "grt-music-main" }, E, t("div", { class: "grt-music-info" }, t("div", { class: "grt-music-kicker" }, D, t("span", { class: "grt-rule" }), oe), O, k, t("div", { class: "grt-music-progress" }, A, M, j)), ae), R, z, w);
	g.appendChild(B);
	let V = [], H = 0, U = 0, W = !1, G = [], K = -2, q = !1, J = null, Y = [], X = (e) => {
		let n = t("span", {
			class: "grt-music-eq",
			"aria-hidden": "true"
		}, t("i"), t("i"), t("i"));
		e ? (E.replaceChildren(t("img", {
			class: "grt-music-cover",
			src: e,
			alt: "",
			loading: "lazy",
			decoding: "async",
			referrerpolicy: "no-referrer"
		}), n), T.replaceChildren(t("img", {
			src: e,
			alt: "",
			loading: "lazy",
			referrerpolicy: "no-referrer"
		}))) : (E.replaceChildren(t("div", {
			class: "grt-music-cover grt-music-cover--blank",
			"aria-hidden": "true"
		}, r(l.music)), n), T.replaceChildren());
	}, Z = (e) => {
		B.classList.toggle("is-playing", e), P.replaceChildren(r(e ? l.pause : l.play)), P.setAttribute("aria-label", e ? "暂停" : "播放");
	}, Q = (e) => {
		G = p(e), K = -2, G.length ? (R.hidden = !1, I.textContent = "\xA0", L.textContent = G[0]?.text ?? "") : R.hidden = !0;
	}, se = () => {
		let e = w.duration, t = Number.isFinite(e) && e > 0 ? w.currentTime / e : 0;
		q || (M.value = String(Math.round(t * 1e3))), M.style.setProperty("--p", `${t * 100}%`), A.textContent = s(w.currentTime);
	}, ce = () => {
		if (!G.length) return;
		let e = m(G, w.currentTime);
		e !== K && (K = e, I.textContent = e >= 0 ? G[e].text : "\xA0", L.textContent = G[e + 1]?.text ?? "", u.reducedMotion || (R.classList.remove("is-shift"), R.offsetWidth, R.classList.add("is-shift")));
	}, $ = (e, t) => {
		let n = V[e];
		if (!n) return;
		H = e, U = 0, W = t, J?.abort(), J = null, w.pause(), Z(!1), B.classList.remove("is-error"), k.hidden = !0, O.textContent = n.title || "未命名曲目", D.replaceChildren(r(l.music), n.artist || (S ? S.label : "Track")), X(n.cover), A.textContent = "0:00", j.textContent = "--:--", M.value = "0", M.style.setProperty("--p", "0%");
		let i = n.urls.length > 0;
		P.disabled = !i, M.disabled = !i, i ? (w.src = n.urls[0], t && w.play().catch(() => {})) : (w.removeAttribute("src"), k.textContent = S ? "此曲目暂无可播放音频源，可前往网易云收听" : "请填写音频地址", k.hidden = !1), Y.forEach((t, n) => t.classList.toggle("is-active", n === e)), n.lrcText ? Q(n.lrcText) : n.lrcUrl ? (Q(""), J = new AbortController(), fetch(n.lrcUrl, { signal: J.signal }).then((e) => e.ok ? e.text() : "").then((t) => {
			H === e && t && Q(t);
		}).catch(() => {})) : Q("");
	}, le = () => {
		let e = V.length > 1;
		if (N.hidden = !e, F.hidden = !e, z.hidden = !e, Y.length = 0, !e) return;
		let n = document.createDocumentFragment();
		V.forEach((e, r) => {
			let i = t("button", {
				type: "button",
				class: `grt-music-item ${r === H ? "is-active" : ""}`.trim()
			}, t("span", { class: "grt-music-idx grt-mono" }, h(r + 1)), t("span", { class: "grt-music-item-title" }, e.title), e.artist ? t("span", { class: "grt-music-item-artist" }, e.artist) : null);
			f.on(i, "click", () => $(r, !0)), Y.push(i), n.appendChild(t("li", null, i));
		}), z.replaceChildren(n);
	};
	if (f.on(P, "click", () => {
		w.paused ? (W = !0, w.play().catch(() => {})) : (W = !1, w.pause());
	}), f.on(N, "click", () => {
		V.length > 1 && $((H - 1 + V.length) % V.length, !0);
	}), f.on(F, "click", () => {
		V.length > 1 && $((H + 1) % V.length, !0);
	}), f.on(w, "play", () => {
		Z(!0), window.dispatchEvent(new CustomEvent(d, { detail: C }));
	}), f.on(w, "pause", () => Z(!1)), f.on(w, "ended", () => {
		Z(!1), V.length > 1 && $((H + 1) % V.length, !0);
	}), f.on(w, "loadedmetadata", () => {
		j.textContent = s(w.duration);
	}), f.on(w, "timeupdate", () => {
		se(), ce();
	}), f.on(w, "error", () => {
		let e = V[H];
		e && U + 1 < e.urls.length ? (U++, w.src = e.urls[U], w.load(), W && w.play().catch(() => {})) : (Z(!1), B.classList.add("is-error"), k.textContent = S ? "此曲目暂无法直接播放（可能为 VIP 版权曲目），可点击右上角前往网易云" : "音频加载失败", k.hidden = !1);
	}), f.on(M, "input", () => {
		q = !0;
		let e = w.duration, t = Number(M.value) / 1e3;
		M.style.setProperty("--p", `${t * 100}%`), Number.isFinite(e) && (A.textContent = s(t * e));
	}), f.on(M, "change", () => {
		let e = w.duration, t = Number(M.value) / 1e3, n = () => {
			w.currentTime = t * w.duration, q = !1;
		};
		Number.isFinite(e) ? n() : (w.preload = "metadata", f.on(w, "loadedmetadata", n, { once: !0 }), w.load());
	}), f.on(window, d, (e) => {
		e.detail !== C && !w.paused && w.pause();
	}), f.add(() => {
		J?.abort(), w.pause(), w.removeAttribute("src"), w.load();
	}), S) {
		X(b);
		let e = !!i(n.api), t = `grtblog:meting:v2:${S.kind}:${S.id}:${e ? "custom" : "default"}`, r = re(t), a = (e) => {
			e.length ? (V = e, v && V.length === 1 && (V[0].title = v), le(), $(0, !1)) : (O.textContent = v || S.label, k.textContent = "未解析到可播放曲目，可点击右上角前往网易云收听", k.hidden = !1);
		};
		if (r) a(r);
		else {
			let r = ne(n.api, S);
			fetch(r, { signal: f.signal }).then((e) => e.ok ? e.json() : Promise.reject(Error(String(e.status)))).then((n) => {
				if (!Array.isArray(n)) return [];
				let r = n.map((t) => {
					let n = i(t.url), r = /[?&]id=(\d+)/.exec(t.url ?? "")?.[1] ?? /[?&]id=(\d+)/.exec(t.lrc ?? "")?.[1] ?? (S.kind === "song" ? S.id : ""), a = r ? `https://music.163.com/song/media/outer/url?id=${r}.mp3` : "", o = e ? [n, a].filter(Boolean) : [a, n].filter(Boolean);
					return {
						title: (t.name ?? t.title ?? "").trim() || "未命名曲目",
						artist: (t.artist ?? t.author ?? "").trim(),
						urls: o,
						cover: i(t.pic ?? t.cover) || b,
						lrcUrl: i(t.lrc) || void 0
					};
				});
				return ie(t, r), r;
			}).then(a).catch(() => {
				f.signal.aborted || (S.kind === "song" ? a([{
					title: v || "网易云单曲",
					artist: y,
					urls: [`https://music.163.com/song/media/outer/url?id=${S.id}.mp3`],
					cover: b
				}]) : (O.textContent = v || S.label, k.textContent = "音乐解析服务暂时不可用，可点击右上角前往网易云收听", k.hidden = !1));
			});
		}
	} else {
		let e = i(_);
		V = [{
			title: v || "未命名曲目",
			artist: y,
			urls: e ? [e] : [],
			cover: b,
			lrcText: (c ?? "").trim() || void 0
		}], $(0, !1);
	}
	return f.dispose;
} });
export { g as default, p as parseLrc };
