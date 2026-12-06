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
};
// packages/video/src/entry.ts
function u(e, t) {
	let n = e.trim();
	if (!n) return null;
	let r = /^(BV[0-9A-Za-z]{10}|av\d+)$/i.exec(n), a = r ? null : i(n);
	if (!r && !a) return null;
	let o = t > 0 ? Math.floor(t) : 0;
	if (r || /(^|\.)bilibili\.com$/.test(new URL(a).hostname)) {
		let e = "", t = "", i = 1;
		if (r) /^BV/i.test(n) ? e = n : t = n.slice(2);
		else {
			let n = new URL(a), r = /\/video\/(BV[0-9A-Za-z]{10}|av(\d+))/i.exec(n.pathname);
			if (!r) return null;
			r[2] ? t = r[2] : e = r[1], i = Math.max(1, Number.parseInt(n.searchParams.get("p") ?? "1", 10) || 1);
		}
		let s = new URLSearchParams({
			page: String(i),
			autoplay: "1",
			high_quality: "1",
			danmaku: "0"
		});
		return e ? s.set("bvid", e) : s.set("aid", t), o && s.set("t", String(o)), {
			provider: "bilibili",
			label: "Bilibili",
			embed: `https://player.bilibili.com/player.html?${s}`,
			page: e ? `https://www.bilibili.com/video/${e}` : `https://www.bilibili.com/video/av${t}`,
			cover: ""
		};
	}
	let s = new URL(a), c = s.hostname.replace(/^www\.|^m\./, "");
	if (c === "youtube.com" || c === "youtu.be" || c === "youtube-nocookie.com") {
		let e = "";
		if (e = c === "youtu.be" ? s.pathname.slice(1) : s.pathname.startsWith("/watch") ? s.searchParams.get("v") ?? "" : /^\/(?:embed|shorts|live)\/([\w-]{11})/.exec(s.pathname)?.[1] ?? "", !/^[\w-]{11}$/.test(e)) return null;
		let t = new URLSearchParams({
			autoplay: "1",
			rel: "0"
		});
		return o && t.set("start", String(o)), {
			provider: "youtube",
			label: "YouTube",
			embed: `https://www.youtube-nocookie.com/embed/${e}?${t}`,
			page: `https://www.youtube.com/watch?v=${e}`,
			cover: `https://i.ytimg.com/vi/${e}/hqdefault.jpg`
		};
	}
	if (c === "vimeo.com" || c === "player.vimeo.com") {
		let e = /(\d{6,})/.exec(s.pathname)?.[1];
		return e ? {
			provider: "vimeo",
			label: "Vimeo",
			embed: `https://player.vimeo.com/video/${e}?autoplay=1&dnt=1${o ? `#t=${o}s` : ""}`,
			page: `https://vimeo.com/${e}`,
			cover: ""
		} : null;
	}
	return /\.(mp4|webm|ogv|mov|m3u8)(\?|#|$)/i.test(s.pathname + s.search) ? {
		provider: "file",
		label: "Video",
		embed: s.href,
		page: s.href,
		cover: ""
	} : null;
}
function d(e) {
	let t = /^\s*(\d+(?:\.\d+)?)\s*[:/x]\s*(\d+(?:\.\d+)?)\s*$/.exec(e ?? "");
	return t ? `${t[1]} / ${t[2]}` : "16 / 9";
}
var f = e({ mount(e, { attrs: n }, c) {
	let f = o(c), p = s(e, c, f, "grt-video"), m = (n.title ?? "").trim(), h = a(n.start, 0, 0), g = u(n.src ?? "", h);
	if (!g) return p.appendChild(t("div", { class: "grt-card grt-video-empty" }, t("div", { class: "grt-bar" }), t("div", { class: "grt-body" }, t("p", { class: "grt-eyebrow" }, "Video"), t("p", { class: "grt-title" }, m || "无法识别的视频地址"), t("p", { class: "grt-desc" }, "支持 B 站、YouTube、Vimeo 链接或 mp4 / webm 文件")))), f.dispose;
	let _ = t("div", { class: "grt-video-frame" });
	_.style.aspectRatio = d(n.ratio);
	let v = t("figure", { class: "grt-video" }, _);
	p.appendChild(v);
	let y = i(n.cover) || g.cover;
	if (g.provider === "file") {
		let e = t("video", {
			class: "grt-video-media",
			src: g.embed,
			controls: !0,
			preload: "none",
			playsinline: !0,
			poster: y || null,
			"aria-label": m || "视频"
		});
		h > 0 && f.on(e, "loadedmetadata", () => e.currentTime = h, { once: !0 }), _.appendChild(e);
	} else {
		let e = t("button", {
			type: "button",
			class: "grt-video-facade",
			"aria-label": `播放${m ? `：${m}` : "视频"}`
		}, y ? t("img", {
			class: "grt-video-cover",
			src: y,
			alt: "",
			loading: "lazy",
			decoding: "async",
			referrerpolicy: "no-referrer"
		}) : t("span", {
			class: "grt-video-paper",
			"aria-hidden": "true"
		}), t("span", {
			class: "grt-video-shade",
			"aria-hidden": "true"
		}), t("span", {
			class: "grt-video-play",
			"aria-hidden": "true"
		}, r(l.play)), t("span", { class: "grt-video-meta" }, t("span", { class: "grt-video-provider" }, g.label, t("i"), "点击播放"), m ? t("span", { class: "grt-video-title" }, m) : null));
		f.on(e, "click", () => {
			let e = t("iframe", {
				class: "grt-video-media",
				src: g.embed,
				title: m || `${g.label} 视频`,
				allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
				allowfullscreen: !0,
				referrerpolicy: "strict-origin-when-cross-origin",
				loading: "eager"
			});
			_.replaceChildren(e), _.classList.add("is-playing");
		}, { once: !0 }), _.appendChild(e);
	}
	return v.appendChild(t("figcaption", { class: "grt-video-caption" }, t("span", null, m || g.label), t("a", {
		href: g.page,
		target: "_blank",
		rel: "noopener noreferrer"
	}, `在 ${g.label === "Video" ? "新标签页" : g.label} 打开`, r(l.arrowUpRight)))), f.dispose;
} });
export { f as default };
