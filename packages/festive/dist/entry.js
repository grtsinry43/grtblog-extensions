// ../grtblog/packages/extension-sdk/dist/runtime.js
function e(e) {
	return {
		apiVersion: 1,
		kind: "site-effect",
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
function r(e, t, n = -1e400, r = 1e400) {
	let i = Number.parseFloat(e ?? "");
	return Number.isFinite(i) ? Math.min(r, Math.max(n, i)) : t;
}
function i(e, t, n) {
	let r = (e ?? "").trim().toLowerCase();
	return t.includes(r) ? r : n;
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
// packages/festive/src/entry.ts
var o = [
	"snow",
	"lantern",
	"moon"
];
function s(e) {
	return [28, 36].map((t, n) => {
		let r = document.createElement("canvas");
		r.width = t, r.height = t;
		let i = r.getContext("2d");
		if (!i) return r;
		let a = t / 2, o = t / 2, s = t * .42;
		i.translate(a, o), i.lineCap = "round", i.lineJoin = "round";
		let c = e ? "rgba(241, 245, 249, 0.92)" : "rgba(130, 166, 198, 0.78)", l = e ? "rgba(255, 255, 255, 0.98)" : "rgba(255, 255, 255, 0.92)", u = (e, r) => {
			i.strokeStyle = e;
			for (let e = 0; e < 6; e++) {
				i.save(), i.rotate(e * Math.PI / 3), i.lineWidth = Math.max(1, t * .048 * r), i.beginPath(), i.moveTo(0, 0), i.lineTo(0, -s), i.stroke(), i.lineWidth = Math.max(.8, t * .036 * r);
				let a = n === 0 ? [.46, .76] : [
					.38,
					.64,
					.84
				];
				for (let e of a) {
					let t = -s * e, n = s * (1 - e * .55) * .36;
					i.beginPath(), i.moveTo(0, t), i.lineTo(-n * .82, t - n * .58), i.moveTo(0, t), i.lineTo(n * .82, t - n * .58), i.stroke();
				}
				i.restore();
			}
		};
		u(c, 1.55), u(l, .78);
		let d = i.createRadialGradient(0, 0, 0, 0, 0, s * .35);
		return d.addColorStop(0, e ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.95)"), d.addColorStop(1, "rgba(255,255,255,0)"), i.fillStyle = d, i.beginPath(), i.arc(0, 0, s * .35, 0, Math.PI * 2), i.fill(), r;
	});
}
function c(e) {
	let t = document.createElement("canvas");
	t.width = 24, t.height = 24;
	let n = t.getContext("2d");
	if (!n) return t;
	let r = n.createRadialGradient(12, 12, 0, 12, 12, 12);
	return e ? (r.addColorStop(0, "rgba(255, 255, 255, 0.92)"), r.addColorStop(.45, "rgba(226, 232, 240, 0.45)"), r.addColorStop(1, "rgba(226, 232, 240, 0)")) : (r.addColorStop(0, "rgba(255, 255, 255, 0.95)"), r.addColorStop(.5, "rgba(148, 184, 214, 0.48)"), r.addColorStop(1, "rgba(148, 184, 214, 0)")), n.fillStyle = r, n.beginPath(), n.arc(12, 12, 12, 0, Math.PI * 2), n.fill(), t;
}
function l(e, n, r, i, a) {
	if (r) return;
	let o = t("canvas", {
		class: "grt-se-snow",
		"aria-hidden": "true"
	});
	e.appendChild(o);
	let l = o.getContext("2d");
	if (!l) return;
	let u = window.innerWidth < 640, d = Math.round(Math.min(u ? 32 : 76, Math.max(14, n / 100 * (u ? 40 : 84)))), f = 0, p = 0, m = 1, h = a.theme === "dark", g = document.hidden, _ = 0, v = Math.random() * 100, y = s(h), b = c(h), x = () => {
		m = Math.min(window.devicePixelRatio || 1, 2), f = window.innerWidth, p = window.innerHeight, o.width = Math.round(f * m), o.height = Math.round(p * m), l.setTransform(m, 0, 0, m, 0, 0);
	};
	x();
	let S = (e) => {
		let t = Math.random(), n = t < .45 ? 0 : t < .87 ? 1 : 2;
		return n === 0 ? {
			x: Math.random() * f,
			y: e ? Math.random() * p : -10,
			layer: 0,
			size: 3.5 + Math.random() * 3.5,
			vy: .35 + Math.random() * .45,
			drift: .25 + Math.random() * .3,
			phase: Math.random() * Math.PI * 2,
			phaseSpeed: .008 + Math.random() * .008,
			rot: 0,
			rotSpeed: 0,
			alpha: .32 + Math.random() * .32,
			spriteIdx: 0
		} : n === 1 ? {
			x: Math.random() * f,
			y: e ? Math.random() * p : -24,
			layer: 1,
			size: 9 + Math.random() * 9,
			vy: .55 + Math.random() * .65,
			drift: .45 + Math.random() * .45,
			phase: Math.random() * Math.PI * 2,
			phaseSpeed: .012 + Math.random() * .01,
			rot: Math.random() * Math.PI * 2,
			rotSpeed: (Math.random() - .5) * .018,
			alpha: .52 + Math.random() * .36,
			spriteIdx: Math.random() < .5 ? 0 : 1
		} : {
			x: Math.random() * f,
			y: e ? Math.random() * p : -20,
			layer: 2,
			size: 10 + Math.random() * 8,
			vy: .9 + Math.random() * .75,
			drift: .65 + Math.random() * .5,
			phase: Math.random() * Math.PI * 2,
			phaseSpeed: .014 + Math.random() * .012,
			rot: 0,
			rotSpeed: 0,
			alpha: .35 + Math.random() * .3,
			spriteIdx: 0
		};
	}, C = Array.from({ length: d }, () => S(!0)), w = () => {
		if (g) {
			_ = 0;
			return;
		}
		l.clearRect(0, 0, f, p), v += .004;
		let e = Math.sin(v) * .35 + Math.sin(v * .43) * .2;
		for (let t of C) {
			t.phase += t.phaseSpeed, t.y += t.vy, t.x += e * (.5 + t.layer * .35) + Math.sin(t.phase) * t.drift, t.rot += t.rotSpeed;
			let n = t.size + 8;
			if (t.y > p + n && (t.y = -n, t.x = Math.random() * f), t.x > f + n ? t.x = -n : t.x < -n && (t.x = f + n), l.save(), l.globalAlpha = t.alpha, t.layer === 1) {
				l.translate(t.x, t.y), l.rotate(t.rot);
				let e = y[t.spriteIdx] ?? y[0];
				l.drawImage(e, -t.size / 2, -t.size / 2, t.size, t.size);
			} else l.drawImage(b, t.x - t.size / 2, t.y - t.size / 2, t.size, t.size);
			l.restore();
		}
		_ = window.requestAnimationFrame(w);
	}, T = () => {
		!g && !_ && (_ = window.requestAnimationFrame(w));
	}, E = () => {
		_ && (window.cancelAnimationFrame(_), _ = 0);
	};
	i.on(window, "resize", x, { passive: !0 }), i.on(document, "visibilitychange", () => {
		g = document.hidden, g ? E() : T();
	}), i.add(a.onThemeChange((e) => {
		h = e === "dark", y = s(h), b = c(h);
	})), i.add(a.onReducedMotionChange((e) => {
		e && (g = !0, E(), l.clearRect(0, 0, f, p));
	})), i.add(E), T();
}
function u(e) {
	return e.replace(/[<>&'"]/g, (e) => e === "<" ? "&lt;" : e === ">" ? "&gt;" : e === "&" ? "&amp;" : e === "'" ? "&apos;" : "&quot;");
}
function d(e, n) {
	let r = u(e), i = `grt-l-${n}`, a = t("div", {
		class: `grt-se-lantern grt-se-lantern--${n}`,
		"aria-hidden": "true"
	});
	return a.innerHTML = `
    <svg class="grt-se-lantern-svg" viewBox="0 0 88 148" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="${i}-glow" cx="50%" cy="46%" r="54%">
          <stop offset="0%" stop-color="#fde68a" stop-opacity="0.34"/>
          <stop offset="55%" stop-color="#ef4444" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#ef4444" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${i}-silk" cx="46%" cy="38%" r="58%">
          <stop offset="0%" stop-color="#fb7185"/>
          <stop offset="42%" stop-color="#dc2626"/>
          <stop offset="82%" stop-color="#991b1b"/>
          <stop offset="100%" stop-color="#7f1d1d"/>
        </radialGradient>
        <linearGradient id="${i}-gold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#b45309"/>
          <stop offset="50%" stop-color="#fcd34d"/>
          <stop offset="100%" stop-color="#b45309"/>
        </linearGradient>
      </defs>

      <!-- Warm ambient halo -->
      <circle cx="44" cy="56" r="42" fill="url(#${i}-glow)"/>

      <!-- Hanging silk cord -->
      <line x1="44" y1="0" x2="44" y2="24" stroke="url(#${i}-gold)" stroke-width="1.6"/>
      <circle cx="44" cy="23" r="2.2" fill="#f59e0b"/>

      <!-- Top palace cap -->
      <rect x="30" y="24" width="28" height="4.5" rx="2" fill="url(#${i}-gold)"/>
      <rect x="34" y="28.5" width="20" height="2" rx="1" fill="#92400e"/>

      <!-- Silk lantern body -->
      <ellipse cx="44" cy="57" rx="26" ry="26.5" fill="url(#${i}-silk)"/>

      <!-- Delicate curved bamboo ribs -->
      <ellipse cx="44" cy="57" rx="18" ry="26" stroke="#fca5a5" stroke-opacity="0.28" stroke-width="0.9"/>
      <ellipse cx="44" cy="57" rx="9.5" ry="26.3" stroke="#fca5a5" stroke-opacity="0.24" stroke-width="0.8"/>

      <!-- Inner warm paper medallion -->
      <circle cx="44" cy="57" r="11.5" fill="#7f1d1d" fill-opacity="0.28" stroke="#fcd34d" stroke-opacity="0.45" stroke-width="0.8"/>
      <text x="44" y="62.2" text-anchor="middle" fill="#fef3c7" font-family="'Noto Serif SC', 'Songti SC', Georgia, serif" font-size="14.5" font-weight="600">${r}</text>

      <!-- Bottom gold cap -->
      <rect x="34" y="83" width="20" height="2" rx="1" fill="#92400e"/>
      <rect x="31" y="85" width="26" height="4" rx="1.8" fill="url(#${i}-gold)"/>

      <!-- Chinese knot & flowing silk tassels -->
      <g class="grt-se-lantern-tassel-group">
        <line x1="44" y1="89" x2="44" y2="98" stroke="#d97706" stroke-width="1.4"/>
        <rect x="40.5" y="96.5" width="7" height="7" rx="1.5" transform="rotate(45 44 100)" fill="#b91c1c" stroke="#fcd34d" stroke-width="0.9"/>
        <circle cx="44" cy="107.5" r="2.2" fill="#f59e0b"/>
        <path d="M44 110 L40.5 138" stroke="#dc2626" stroke-width="1.3" stroke-linecap="round" opacity="0.82"/>
        <path d="M44 110 L44 142" stroke="#b91c1c" stroke-width="1.6" stroke-linecap="round" opacity="0.92"/>
        <path d="M44 110 L47.5 138" stroke="#dc2626" stroke-width="1.3" stroke-linecap="round" opacity="0.82"/>
      </g>
    </svg>
  `, a;
}
function f() {
	let e = t("div", {
		class: "grt-se-moon-scene",
		"aria-hidden": "true"
	});
	return e.innerHTML = "\n    <svg class=\"grt-se-moon-svg\" viewBox=\"0 0 260 165\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n      <defs>\n        <radialGradient id=\"grt-m-halo\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n          <stop offset=\"0%\" stop-color=\"#fef3c7\" stop-opacity=\"0.48\"/>\n          <stop offset=\"45%\" stop-color=\"#fde68a\" stop-opacity=\"0.16\"/>\n          <stop offset=\"100%\" stop-color=\"#fde68a\" stop-opacity=\"0\"/>\n        </radialGradient>\n        <radialGradient id=\"grt-m-disc\" cx=\"38%\" cy=\"34%\" r=\"65%\">\n          <stop offset=\"0%\" stop-color=\"#fffef7\"/>\n          <stop offset=\"55%\" stop-color=\"#fef3c7\"/>\n          <stop offset=\"100%\" stop-color=\"#f3d082\"/>\n        </radialGradient>\n        <linearGradient id=\"grt-m-cloud\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\">\n          <stop offset=\"0%\" stop-color=\"currentColor\" stop-opacity=\"0\"/>\n          <stop offset=\"35%\" stop-color=\"currentColor\" stop-opacity=\"0.22\"/>\n          <stop offset=\"70%\" stop-color=\"currentColor\" stop-opacity=\"0.18\"/>\n          <stop offset=\"100%\" stop-color=\"currentColor\" stop-opacity=\"0\"/>\n        </linearGradient>\n      </defs>\n\n      <!-- Quiet twinkling stars -->\n      <g class=\"grt-se-moon-stars\" fill=\"currentColor\">\n        <circle class=\"grt-se-star grt-se-star--1\" cx=\"46\" cy=\"34\" r=\"1.4\"/>\n        <circle class=\"grt-se-star grt-se-star--2\" cx=\"98\" cy=\"22\" r=\"1.1\"/>\n        <circle class=\"grt-se-star grt-se-star--3\" cx=\"72\" cy=\"78\" r=\"1\"/>\n        <circle class=\"grt-se-star grt-se-star--2\" cx=\"122\" cy=\"112\" r=\"1.2\"/>\n      </g>\n\n      <!-- Soft breathing moonlight halo -->\n      <circle class=\"grt-se-moon-halo\" cx=\"176\" cy=\"64\" r=\"56\" fill=\"url(#grt-m-halo)\"/>\n\n      <!-- Full moon with subtle lunar maria shadows -->\n      <g class=\"grt-se-moon-body\">\n        <circle cx=\"176\" cy=\"64\" r=\"28\" fill=\"url(#grt-m-disc)\"/>\n        <circle cx=\"167\" cy=\"56\" r=\"7\" fill=\"#d97706\" opacity=\"0.08\"/>\n        <circle cx=\"185\" cy=\"71\" r=\"9.5\" fill=\"#b45309\" opacity=\"0.06\"/>\n        <circle cx=\"179\" cy=\"51\" r=\"4.5\" fill=\"#d97706\" opacity=\"0.06\"/>\n      </g>\n\n      <!-- Minimal ink-wash osmanthus sprig entering from top-right -->\n      <g class=\"grt-se-osmanthus\" stroke=\"currentColor\" stroke-linecap=\"round\">\n        <path d=\"M260 22 C238 30, 220 44, 198 62\" stroke-width=\"1.3\" opacity=\"0.32\"/>\n        <path d=\"M234 33 C224 27, 214 25, 204 28\" stroke-width=\"1\" opacity=\"0.26\"/>\n        <path d=\"M222 44 C216 54, 212 63, 208 72\" stroke-width=\"1\" opacity=\"0.24\"/>\n        <!-- Delicate leaves -->\n        <path d=\"M214 27 Q207 20 202 27 Q209 30 214 27Z\" fill=\"currentColor\" stroke=\"none\" opacity=\"0.22\"/>\n        <path d=\"M232 39 Q241 40 242 47 Q233 46 232 39Z\" fill=\"currentColor\" stroke=\"none\" opacity=\"0.2\"/>\n        <path d=\"M209 55 Q201 52 197 58 Q205 61 209 55Z\" fill=\"currentColor\" stroke=\"none\" opacity=\"0.22\"/>\n        <!-- Tiny golden osmanthus blossoms -->\n        <g fill=\"#f59e0b\" stroke=\"none\" opacity=\"0.72\">\n          <circle cx=\"222\" cy=\"36\" r=\"1.5\"/>\n          <circle cx=\"225\" cy=\"39\" r=\"1.2\"/>\n          <circle cx=\"218\" cy=\"41\" r=\"1.3\"/>\n          <circle cx=\"206\" cy=\"52\" r=\"1.4\"/>\n          <circle cx=\"211\" cy=\"59\" r=\"1.1\"/>\n        </g>\n      </g>\n\n      <!-- Drifting translucent clouds -->\n      <g class=\"grt-se-cloud grt-se-cloud--1\">\n        <path d=\"M96 84 C112 78, 126 78, 140 82 C152 75, 170 76, 182 83 C196 81, 208 83, 222 87 C198 92, 124 92, 96 84Z\" fill=\"url(#grt-m-cloud)\"/>\n      </g>\n      <g class=\"grt-se-cloud grt-se-cloud--2\">\n        <path d=\"M136 52 C148 48, 160 48, 170 51 C180 47, 192 48, 202 53 C186 56, 152 56, 136 52Z\" fill=\"url(#grt-m-cloud)\"/>\n      </g>\n    </svg>\n  ", e;
}
var p = e({ mount(e, { params: n }, s) {
	let c = a(s), u = i(n.theme, o, "snow"), p = r(n.density, 40, 5, 100), m = Array.from((n.text ?? "春福").trim() || "春福"), h = t("div", {
		class: `grt-se-festive grt-se-festive--${u}`,
		"data-theme": s.theme,
		"data-reduced-motion": String(s.reducedMotion),
		"aria-hidden": "true"
	});
	return e.appendChild(h), c.add(() => h.remove()), c.add(s.onThemeChange((e) => h.dataset.theme = e)), c.add(s.onReducedMotionChange((e) => h.dataset.reducedMotion = String(e))), u === "snow" ? l(h, p, s.reducedMotion, c, s) : u === "lantern" ? (h.appendChild(d(m[0] ?? "春", "left")), h.appendChild(d(m[1] ?? m[0] ?? "福", "right"))) : h.appendChild(f()), c.dispose;
} });
export { p as default };
