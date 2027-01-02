import { __exportAll as e } from "./rolldown-runtime.js";
const t = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i, n = /^(rgba?|hsla?)\(([^()]{1,100})\)$/i, r = /^([+-]?(?:\d{1,10}(?:\.\d{1,10})?|\.\d{1,10}))(%|deg)?$/i;
let i;
function a(e) {
	if (!i) {
		i = /* @__PURE__ */ new Map();
		for (let e of `alicebluef0f8ff antiquewhitefaebd7 aqua00ffff aquamarine7fffd4 azuref0ffff beigef5f5dc bisqueffe4c4 black000000 blanchedalmondffebcd blue0000ff blueviolet8a2be2 browna52a2a burlywooddeb887 cadetblue5f9ea0 chartreuse7fff00 chocolated2691e coralff7f50 cornflowerblue6495ed cornsilkfff8dc crimsondc143c cyan00ffff darkblue00008b darkcyan008b8b darkgoldenrodb8860b darkgraya9a9a9 darkgreen006400 darkkhakibdb76b darkmagenta8b008b darkolivegreen556b2f darkorangeff8c00 darkorchid9932cc darkred8b0000 darksalmone9967a darkseagreen8fbc8f darkslateblue483d8b darkslategray2f4f4f darkturquoise00ced1 darkviolet9400d3 deeppinkff1493 deepskyblue00bfff dimgray696969 dodgerblue1e90ff firebrickb22222 floralwhitefffaf0 forestgreen228b22 fuchsiaff00ff gainsborodcdcdc ghostwhitef8f8ff goldffd700 goldenroddaa520 gray808080 green008000 greenyellowadff2f honeydewf0fff0 hotpinkff69b4 indianredcd5c5c indigo4b0082 ivoryfffff0 khakif0e68c lavendere6e6fa lavenderblushfff0f5 lawngreen7cfc00 lemonchiffonfffacd lightblueadd8e6 lightcoralf08080 lightcyane0ffff lightgoldenrodyellowfafad2 lightgrayd3d3d3 lightgreen90ee90 lightpinkffb6c1 lightsalmonffa07a lightseagreen20b2aa lightskyblue87cefa lightslategray778899 lightsteelblueb0c4de lightyellowffffe0 lime00ff00 limegreen32cd32 linenfaf0e6 magentaff00ff maroon800000 mediumaquamarine66cdaa mediumblue0000cd mediumorchidba55d3 mediumpurple9370db mediumseagreen3cb371 mediumslateblue7b68ee mediumspringgreen00fa9a mediumturquoise48d1cc mediumvioletredc71585 midnightblue191970 mintcreamf5fffa mistyroseffe4e1 moccasinffe4b5 navajowhiteffdead navy000080 oldlacefdf5e6 olive808000 olivedrab6b8e23 orangeffa500 orangeredff4500 orchidda70d6 palegoldenrodeee8aa palegreen98fb98 paleturquoiseafeeee palevioletreddb7093 papayawhipffefd5 peachpuffffdab9 perucd853f pinkffc0cb plumdda0dd powderblueb0e0e6 purple800080 rebeccapurple663399 redff0000 rosybrownbc8f8f royalblue4169e1 saddlebrown8b4513 salmonfa8072 sandybrownf4a460 seagreen2e8b57 seashellfff5ee siennaa0522d silverc0c0c0 skyblue87ceeb slateblue6a5acd slategray708090 snowfffafa springgreen00ff7f tand2b48c teal008080 thistled8bfd8 turquoise40e0d0 violetee82ee wheatf5deb3 whiteffffff whitesmokef5f5f5 yellowffff00 yellowgreen9acd32`.split(` `)) i.set(e.slice(0, -6), e.slice(-6));
	}
	return i.get(e.replace(/grey/g, `gray`));
}
function o(e) {
	let t = e.length < 6 ? e.replace(/./g, `$&$&`) : e, n = (e) => parseInt(t.slice(2 * e, 2 * e + 2), 16);
	return [
		n(0),
		n(1),
		n(2),
		t.length === 8 ? n(3) / 255 : 1
	];
}
function s(e, t, n = !1) {
	let i = r.exec((e ?? ``).trim());
	if (!i) return NaN;
	let a = Number(i[1]);
	return i[2] === `%` ? n ? NaN : a / 100 * t : i[2] && !n ? NaN : a;
}
const c = (e, t) => Math.min(Math.max(e, 0), t);
function l(e, t, n) {
	let r = t * Math.min(n, 1 - n);
	return [
		0,
		8,
		4
	].map((t) => {
		let i = (t + e) % 12;
		return (n - r * Math.max(-1, Math.min(i - 3, 9 - i, 1))) * 255;
	});
}
function u(e) {
	let r = e.trim().toLowerCase(), i = t.exec(r);
	if (i) return o(i[1]);
	if (r === `transparent`) return [
		0,
		0,
		0,
		0
	];
	let u = a(r);
	if (u) return o(u);
	let d = n.exec(r);
	if (!d) return;
	let f = d[2], [p, m, h] = f.includes(`,`) ? [f] : f.split(`/`);
	if (h !== void 0 || p === void 0) return;
	let g = p.trim().split(f.includes(`,`) ? `,` : /\s+/);
	if (m !== void 0 && g.push(m), g.length < 3 || g.length > 4) return;
	let _ = g[3] === void 0 ? 1 : c(s(g[3], 1), 1), v;
	v = d[1].startsWith(`rgb`) ? g.slice(0, 3).map((e) => c(s(e, 255), 255)) : l((s(g[0], 0, !0) % 360 + 360) % 360 / 30, c(s(g[1], 1), 1), c(s(g[2], 1), 1));
	let y = [
		v[0],
		v[1],
		v[2],
		_
	];
	return y.some((e) => Number.isNaN(e)) ? void 0 : y;
}
function d(e, t, n) {
	let r = 1 - n, i = e[3] * n + t[3] * r;
	if (i === 0) return [
		0,
		0,
		0,
		0
	];
	let a = (a) => (e[a] * e[3] * n + t[a] * t[3] * r) / i;
	return [
		a(0),
		a(1),
		a(2),
		i
	];
}
const f = (e) => Math.round(e * 1e10) / 1e10;
function p(e) {
	let [t, n, r] = [
		e[0] / 255,
		e[1] / 255,
		e[2] / 255
	], i = Math.max(t, n, r), a = Math.min(t, n, r), o = (i + a) / 2, s = i - a, c = 0, l = 0;
	return s > 0 && (l = s / (1 - Math.abs(2 * o - 1)), c = i === t ? ((n - r) / s + 6) % 6 : i === n ? (r - t) / s + 2 : (t - n) / s + 4), [
		c * 60,
		l * 100,
		o * 100
	];
}
function m(e, t, n) {
	return [
		f(t === 0 ? e[0] : (e[0] + t) % 360),
		f(e[1]),
		f(c(e[2] + n, 100))
	];
}
function h(e, t) {
	let [n, r, i] = l((e[0] < 0 ? e[0] % 360 + 360 : e[0]) / 30, e[1] / 100, e[2] / 100);
	return [
		n,
		r,
		i,
		t
	];
}
function g(e, t, n, r) {
	return [
		c(e[0] + t, 255),
		c(e[1] + n, 255),
		c(e[2] + r, 255),
		e[3]
	];
}
function _(e) {
	return [
		255 - e[0],
		255 - e[1],
		255 - e[2],
		e[3]
	];
}
const v = (e) => Math.round(c(e, 255)).toString(16).padStart(2, `0`);
function y(e) {
	return `#` + v(e[0]) + v(e[1]) + v(e[2]) + (e[3] >= 1 ? `` : v(e[3] * 255));
}
const b = (e) => {
	let t = e / 255;
	return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
};
function x(e) {
	return .2126 * b(e[0]) + .7152 * b(e[1]) + .0722 * b(e[2]);
}
function S(e, t) {
	let n = x(e), r = x(t);
	return (Math.max(n, r) + .05) / (Math.min(n, r) + .05);
}
function ee(e, t) {
	let n = e[3];
	return [
		e[0] * n + t[0] * (1 - n),
		e[1] * n + t[1] * (1 - n),
		e[2] * n + t[2] * (1 - n),
		1
	];
}
const C = 55296, te = 56319, w = 56320, ne = 57343, T = `\\x00-\\x08\\x0b\\x0c\\x0e-\\x1f\\x7f\\ud800-\\udfff\\ufffe\\uffff`, re = RegExp(`[${T}]`, `u`), ie = RegExp(`[&<>"${T}]`, `u`), ae = RegExp(`[&<>"\\t\\n\\r${T}]`, `u`), E = RegExp(`[&<>"]|[${T}]+`, `gu`), oe = RegExp(`[&<>"\\t\\n\\r]|[${T}]+`, `gu`), D = {
	"&": `&amp;`,
	"<": `&lt;`,
	">": `&gt;`,
	"\"": `&quot;`,
	"	": `&#9;`,
	"\n": `&#10;`,
	"\r": `&#13;`
};
function se(e, t) {
	let n = ``, r = 0;
	for (let i = 0; i < e.length; i++) {
		let a = e.charCodeAt(i);
		if (a > 62 && a < 127) continue;
		if (a < 32 || a >= 127) return e.replace(t, (e) => D[e] ?? ``);
		let o = D[e[i]];
		o !== void 0 && (n += e.slice(r, i) + o, r = i + 1);
	}
	return n + e.slice(r);
}
const ce = (e) => ie.test(e) ? se(e, E) : e, O = (e) => ae.test(e) ? se(e, oe) : e, le = [];
for (let e = 0; e < 100; e++) le.push(e === 0 ? `` : `.` + String(e).padStart(2, `0`).replace(/0$/, ``));
function k(e) {
	if ((e | 0) === e) return String(e);
	if (!Number.isFinite(e)) throw RangeError(`Cannot write the number ${e} into SVG`);
	let t = Math.round(e * 100);
	if (t === 0) return `0`;
	let n = t < 0 ? -t : t;
	if (n < 1e11) {
		let e = Math.floor(n / 100);
		return (t < 0 ? `-` : ``) + e + le[n - e * 100];
	}
	return String(t / 100);
}
const ue = /url\s*\(|expression\s*\(|javascript:|@import|image-set|\/\*|[<>{};\\]/i, de = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i, fe = /^[a-z]{3,30}$/i, pe = /^[a-z0-9_#.,%()\s+\-/]+$/i, me = /[a-z-]*$/i, he = /* @__PURE__ */ new Set([
	`rgb`,
	`rgba`,
	`hsl`,
	`hsla`,
	`hwb`,
	`lab`,
	`lch`,
	`oklab`,
	`oklch`,
	`color`,
	`color-mix`,
	`light-dark`,
	`var`
]), ge = /^\s*--(?:mermaid-|_)[\w-]/, _e = /^-?(?:\d{1,10}(?:\.\d{1,10})?|\.\d{1,10})(?:px|em|rem|ex|ch|pt|pc|cm|mm|in|vw|vh|%)?$/i, ve = /^(?:\d{1,10}(?:\.\d{1,10})?|\.\d{1,10})%?$/, ye = /^[\p{L}\p{N}\s,'"_.-]{1,200}$/u, be = /^--[A-Za-z0-9_-]{1,64}$/;
function xe(e) {
	return e.replace(/!important/gi, ``).trim();
}
function Se(e) {
	return e !== `` && !ue.test(e) && !re.test(e);
}
function Ce(e) {
	return ye.test(e) ? e : void 0;
}
function we(e) {
	let t = xe(e);
	return Se(t) ? Ce(t) : void 0;
}
function Te(e) {
	let t = e.trim();
	if (t.length > 200 || !Se(t)) return;
	if (de.test(t) || fe.test(t)) return t;
	if (!pe.test(t)) return;
	let n = 0;
	for (let e = 0; e < t.length; e++) {
		let r = t[e];
		if (r === `(`) {
			let r = me.exec(t.slice(0, e).trimEnd())[0].toLowerCase();
			if (!he.has(r) || r === `var` && !ge.test(t.slice(e + 1)) || ++n > 8) return;
		} else if (r === `)` && --n < 0) return;
	}
	return n === 0 ? t : void 0;
}
const Ee = new Set(`none currentcolor inherit initial unset revert revert-layer accentcolor accentcolortext activetext buttonborder buttonface buttontext canvas canvastext field fieldtext graytext highlight highlighttext linktext mark marktext selecteditem selecteditemtext visitedtext activeborder activecaption appworkspace background buttonhighlight buttonshadow captiontext inactiveborder inactivecaption inactivecaptiontext infobackground infotext menu menutext scrollbar threeddarkshadow threedface threedhighlight threedlightshadow threedshadow window windowframe windowtext`.split(` `)), et = /^[a-z-]+\s*\(.*\)$/i, tt = /^(?:(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(|color\(\s*(?:srgb(?:-linear)?|display-p3|a98-rgb|prophoto-rgb|rec2020|xyz(?:-d50|-d65)?)\s)(.*)\)$/i, nt = /^(?:[+-]?(?:\d{1,10}(?:\.\d{1,10})?|\.\d{1,10})(?:%|deg|g?rad|turn)?|none)$/i, rt = /^(?:color-mix\(\s*in\s+[a-z\d-]+(?:\s+[a-z]+\s+hue)?\s*,|light-dark\()(.*)\)$/i;
function it(e) {
	let t = tt.exec(e);
	if (t) {
		let e = t[1].trim().split(/\s*[,/]\s*|\s+/);
		return e.length > 2 && e.length < 5 && e.every((e) => nt.test(e));
	}
	t = rt.exec(e);
	let n = t && ct(t[1], `comma`);
	return n ? n.length === 2 && n.every((t) => function(e, t) {
		let n = ct(e, `space`) ?? [], r = n.filter((e) => !(t && e.endsWith(`%`) && ve.test(e)));
		return r.length === 1 && n.length < 3 && at(r[0]) !== void 0;
	}(t, /^c/i.test(e))) : /^var\(/i.test(e);
}
function at(e) {
	let t = Te(e);
	if (t !== void 0) return Ee.has(t.toLowerCase()) || u(t) !== void 0 || et.test(t) && it(t) ? t : void 0;
}
const ot = /^(-?)(\d{1,6}(?:\.\d{1,6})?|\.\d{1,6})(px|em|rem)?$/i;
function st(e, t) {
	let n = ot.exec(e);
	return !n || t && n[1] === `-` ? !1 : Number(n[2]) * (n[3] && n[3].toLowerCase() !== `px` ? 16 : 1) <= 100;
}
function ct(e, t) {
	let n = [], r = 0, i = ``, a = () => {
		let e = i.trim();
		e !== `` && n.push(e), i = ``;
	};
	for (let n of e) {
		if (n === `(`) r++;
		else if (n === `)` && --r < 0) return;
		r === 0 && (t === `comma` ? n === `,` : /\s/.test(n)) ? a() : i += n;
	}
	if (r === 0) return a(), n;
}
function lt(e) {
	if (!e.toLowerCase().startsWith(`drop-shadow(`) || !e.endsWith(`)`)) return;
	let t = ct(e.slice(12, -1), `space`);
	if (!t) return;
	let n = 0;
	for (; n < t.length && n < 3 && ot.test(t[n]);) {
		if (!st(t[n], n === 2)) return;
		n++;
	}
	if (n < 2 || t.length > n + 1) return;
	let r = t[n];
	if (r === void 0 || Te(r) !== void 0) return `drop-shadow(` + t.join(` `) + `)`;
}
function ut(e) {
	let t = e.trim();
	if (t.length > 400 || !Se(t)) return;
	if (t.toLowerCase() === `none`) return `none`;
	let n = ct(t, `space`);
	if (!n || n.length === 0 || n.length > 4) return;
	let r = [];
	for (let e of n) {
		let t = lt(e);
		if (t === void 0) return;
		r.push(t);
	}
	return r.join(` `);
}
function dt(e) {
	let t = e.trim();
	return _e.test(t) ? t : void 0;
}
function ft(e) {
	return k(e) + `px`;
}
const pt = `mix-blend-mode`, mt = /* @__PURE__ */ new Set([`normal`, `multiply`]), ht = {
	fill: [`color`, `shape`],
	stroke: [`color`, `shape`],
	"stroke-width": [`length`, `shape`],
	rx: [`length`, `shape`],
	ry: [`length`, `shape`],
	"stroke-dasharray": [`dash`, `shape`],
	"stroke-dashoffset": [`length`, `shape`],
	"stroke-opacity": [`opacity`, `shape`],
	"stroke-linecap": [`cap`, `shape`],
	"stroke-linejoin": [`join`, `shape`],
	"fill-opacity": [`opacity`, `shape`],
	opacity: [`opacity`, `both`],
	color: [`color`, `text`],
	"font-size": [`size`, `text`],
	"font-family": [`family`, `text`],
	"font-weight": [`weight`, `text`],
	"font-style": [`fontStyle`, `text`],
	"text-decoration": [`decoration`, `text`],
	"letter-spacing": [`spacing`, `text`],
	[pt]: [`blend`, `style`]
}, gt = new Set(Object.keys(ht).filter((e) => e !== pt)), _t = /* @__PURE__ */ new Set([
	...gt,
	`max-width`,
	`width`,
	`height`,
	pt
]);
function vt(e, t) {
	let n = ``;
	for (let t in e) {
		let r = e[t];
		if (r === void 0) continue;
		if (!be.test(t) && !_t.has(t)) throw TypeError(`${JSON.stringify(t)} is not an allowed style property`);
		let i = typeof r == `number` ? k(r) : r;
		if (ue.test(i) || re.test(i) || t === `mix-blend-mode` && !mt.has(i)) throw TypeError(`Unsafe style value for ${t}`);
		n += (n === `` ? `` : `;`) + t + `:` + i;
	}
	if (t) {
		let e = n === `` ? `` : n + `;`;
		n = e + t, t === yt?.text && (bt = n, xt = (e === `` ? `` : O(e)) + (yt.attr ??= O(t)));
	}
	return n;
}
let yt, bt, xt = ``;
function St(e) {
	return e === bt ? xt : void 0;
}
const Ct = /^[A-Za-z_][\w-]{0,63}$/;
function wt(e) {
	return Ct.test(e) ? e : `p-${Tt(e)}`;
}
function Tt(e) {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return (t >>> 0).toString(36);
}
const Et = `@media (prefers-color-scheme:dark){`;
function en(e, t) {
	let n = ``;
	for (let e in t) {
		let r = t[e];
		if (!be.test(e) || typeof r != `string` || !tn(r)) throw TypeError(`${JSON.stringify(e)} cannot go in a theme style sheet`);
		n += (n === `` ? `` : `;`) + e + `:` + r;
	}
	return `svg[data-p=${e}]{${n}}`;
}
function tn(e) {
	return e.trim() !== `` && !ue.test(e) && !re.test(e) && !/["'&]/.test(e);
}
function nn(e) {
	if (!Ct.test(e)) throw TypeError(`${JSON.stringify(e)} is not a style scope`);
	return `@media (prefers-reduced-motion:reduce){svg[data-p=${e}] .edge-step-dot[data-p=${e}],svg[data-p=${e}] .edge-step-highlight[data-p=${e}]{display:none}}`;
}
function rn(e, t, n, r = !1) {
	if (!Ct.test(e)) throw TypeError(`${JSON.stringify(e)} is not a style scope`);
	return en(e, t) + Et + en(e, n) + `}` + (r ? nn(e) : ``);
}
const an = /^svg\[data-p=[A-Za-z_][\w-]{0,63}\]\{/, on = /^@media \(prefers-reduced-motion:reduce\)\{svg\[data-p=([A-Za-z_][\w-]{0,63})\] \.edge-step-dot\[data-p=\1\],svg\[data-p=\1\] \.edge-step-highlight\[data-p=\1\]\{display:none\}\}$/;
function sn(e, t) {
	let n = on.exec(e);
	return n !== null && (t === void 0 || n[1] === t);
}
function cn(e, t = !0, n) {
	if (sn(e, n)) return;
	if (!t) return `a style sheet that is not the reduced-motion rule`;
	let r = e, i = () => {
		let e = an.exec(r);
		if (!e) return `a style rule that is not svg[data-p=…]`;
		let t = r.indexOf(`}`);
		if (t === -1) return `an unclosed style rule`;
		let n = r.slice(e[0].length, t);
		if (r = r.slice(t + 1), n.includes(`{`)) return `a nested style rule`;
		if (n !== ``) for (let e of n.split(`;`)) {
			let t = e.indexOf(`:`);
			if (t < 0 || !be.test(e.slice(0, t)) || !tn(e.slice(t + 1))) return `style declaration ${JSON.stringify(e.slice(0, 40))}`;
		}
	}, a = i();
	if (a) return a;
	if (!r.startsWith(Et)) return `a style sheet without the dark-scheme rule`;
	r = r.slice(35);
	let o = i();
	if (o) return o;
	if (!r.startsWith(`}`)) return `extra style sheet content`;
	let s = r.slice(1);
	return s === `` || sn(s, n) ? void 0 : `extra style sheet content`;
}
const A = (e) => e.split(` `), ln = A(`#e879f9 #2dd4bf #fb923c #22d3ee #4ade80 #a78bfa #f87171 #facc15 #818cf8 #a3e635 #38bdf8 #fb7185`), un = A(`#fdf4ff #f0fdfa #fff7ed #ecfeff #f0fdf4 #f5f3ff #fef2f2 #fefce8 #eef2ff #f7fee7 #f0f9ff #fff1f2`), dn = A(`#f4a8ff #46ecd5 #ffb86a #dab2ff #7bf1a8 #c4b4ff #ffa2a2 #ffdf20 #a3b3ff #bbf451 #74d4ff #ffa1ad`), fn = `primaryColor secondaryColor adjustHue(primaryColor,64) adjustHue(secondaryColor,64) adjustHue(primaryColor,-64) adjustHue(secondaryColor,-64) adjustHue(primaryColor,128) adjustHue(secondaryColor,128)`, pn = A(`primaryColor secondaryColor tertiaryColor darkenHsl(primaryColor,10%) darkenHsl(secondaryColor,10%) darkenHsl(tertiaryColor,10%) darkenHsl(adjustHue(primaryColor,60),10%) darkenHsl(adjustHue(primaryColor,-60),10%) adjustHue(primaryColor,120) darkenHsl(adjustHue(primaryColor,60),20%) darkenHsl(adjustHue(primaryColor,-60),20%) darkenHsl(adjustHue(primaryColor,120),10%) primaryColor secondaryColor adjustHue(primaryColor,64) adjustHue(secondaryColor,64) adjustHue(primaryColor,-64) adjustHue(secondaryColor,-64) adjustHue(primaryColor,128) adjustHue(secondaryColor,128)`), mn = A(`#FFF4DD #FFD8B1 #FFA07A #ECEFF1 #D6DBDF #C3E0A8 #FFB6A4 #FFD74D #738FA7 #FFFFF0`), j = (e, t = 12) => Array.from({ length: t }, (t, n) => e(n)), hn = `ifSet(secondaryColor, adjustHue(primaryColor, -120))`, gn = j((e) => `invert(cScale${e})`), _n = j(() => `scaleLabelColor`), vn = [
	30,
	60,
	90,
	120,
	150,
	210,
	270,
	300,
	330
];
function yn(e, t = `primaryColor`, n = `secondaryColor`, r = `tertiaryColor`) {
	return [
		t,
		n,
		r,
		...vn.map((n) => n === 210 && e ? `lightenHsl(adjustHue(${t}, ${n}), 100%)` : `adjustHue(${t}, ${n})`)
	];
}
function M(e, t, n = (e) => `invert(${e})`) {
	return {
		cScale: e.map((e) => `darkenHsl(${e}, ${t}%)`),
		cScaleInv: e.map((e, r) => n(`darkenHsl(ifSet(cScale${r}, ${e}), ${t}%)`))
	};
}
const bn = (e, t, n) => [
	e,
	t,
	n,
	...[
		-30,
		-60,
		-90,
		60,
		120
	].map((t) => `adjustHue(${e}, ${t})`)
], N = (e, t = `darkenHsl`, n = `scaleLabelColor`) => ({
	git: e.map((e) => `${t}(${e}, 25%)`),
	gitInv: e.map((e, n) => `invert(${t}(ifSet(git${n}, ${e}), 25%))`),
	gitBranchLabel: e.map(() => n)
});
let xn;
function Sn(e) {
	if (!xn) {
		let e = yn(!0), t = bn(`primaryColor`, `secondaryColor`, `tertiaryColor`);
		xn = [{
			...M(e, 25),
			cScaleLabel: _n,
			...N(t)
		}, {
			...M(e, 75),
			cScaleLabel: _n,
			...N(t, `lightenHsl`, `black`)
		}];
	}
	return xn[+!!e];
}
const Cn = [
	`borderColorArray`,
	`bkgColorArray`,
	`cScale`,
	`cScaleInv`,
	`cScaleLabel`,
	`seriesColorArray`,
	`plotColorArray`,
	`git`,
	`gitInv`,
	`gitBranchLabel`
], wn = RegExp(`^(${Cn.join(`|`)})(0|[1-9]\\d?)$`), Tn = /^(cScale(?:Inv|Label)?|git(?:Inv|BranchLabel)?)(0|[1-9]\d?)$/, En = {
	spec: {},
	user: {},
	slots: /* @__PURE__ */ new Map()
};
function er(e) {
	let t = Array.isArray(e) ? e : typeof e == `string` ? ct(e, `comma`) : void 0;
	if (!t || t.length > 64) return;
	let n = [];
	for (let e of t) {
		let t = typeof e == `string` ? at(e) : void 0;
		if (t === void 0) return;
		n.push(t);
	}
	return n;
}
function tr(e, t) {
	let n = [];
	for (let r of Object.keys(e)) {
		let i = Tn.exec(r), a = e[r];
		if (!i || Number(i[2]) >= (i[1].startsWith(`g`) ? 8 : 12) || a == null || a === ``) continue;
		let o = typeof a == `string` ? at(a) : void 0;
		o === void 0 ? t(r, a) : n.push([r, o]);
	}
	return n;
}
const nr = [
	`cScale`,
	`cScaleInv`,
	`cScaleLabel`,
	`git`,
	`gitInv`,
	`gitBranchLabel`
];
function rr(e, t) {
	if (nr.every((t) => Object.hasOwn(e, t))) return e;
	let n = (t) => e[t] && { [`${t}Inv`]: e[t].map((e, n) => `invert(${t}${n})`) };
	return {
		...Sn(t),
		...n(`cScale`),
		...n(`git`),
		...e
	};
}
function ir(e, t, n) {
	let r = {};
	for (let i of [...Cn, ...t]) {
		let a = Object.hasOwn(e, i) ? e[i] : void 0;
		if (a == null) continue;
		let o = er(a);
		o ? (o.length || i !== `plotColorArray` && !t.includes(i)) && (r[i] = o) : n(i, a);
	}
	return r;
}
function ar(e, t, n, r, i = []) {
	let a = (e, t) => n?.({
		code: `THEME_VARIABLE_DROPPED`,
		message: `themeVariables.${e} value ${JSON.stringify(String(t).slice(0, 60))} is not allowed and was dropped.`
	}), o = rr({
		plotColorArray: mn,
		...e.palettes,
		...r ? e.darkModePalettes : void 0
	}, r), s = /* @__PURE__ */ new Map();
	if (!t) return {
		spec: o,
		user: {},
		slots: s
	};
	let c = ir(t, i, a);
	for (let [e, n] of tr(t, a)) {
		let t = Tn.exec(e), r = t[1];
		Number(t[2]) < (c[r] ?? o[r] ?? []).length && s.set(e, n);
	}
	return {
		spec: o,
		user: c,
		slots: s
	};
}
const or = {
	primaryBorderColor: `mix(primaryColor, black, 15%)`,
	secondaryBorderColor: `mix(secondaryColor, black, 15%)`,
	tertiaryBorderColor: `mix(tertiaryColor, black, 15%)`,
	secondaryTextColor: `contrast(secondaryColor, primaryTextColor, background)`,
	tertiaryTextColor: `contrast(tertiaryColor, primaryTextColor, background)`,
	textColor: `primaryTextColor`,
	mainBkg: `primaryColor`,
	nodeBorder: `primaryBorderColor`,
	nodeTextColor: `contrast(mainBkg, textColor, background)`,
	clusterBkg: `tertiaryColor`,
	clusterBorder: `tertiaryBorderColor`,
	titleColor: `contrast(clusterBkg, textColor, background)`,
	edgeLabelBackground: `background`,
	arrowheadColor: `lineColor`,
	defaultLinkColor: `lineColor`,
	border1: `primaryBorderColor`,
	border2: `tertiaryBorderColor`,
	noteBkgColor: `#fff5ad`,
	noteTextColor: `contrast(noteBkgColor, textColor, background)`,
	noteBorderColor: `mix(noteBkgColor, black, 30%)`,
	errorBkgColor: `#552222`,
	errorTextColor: `contrast(background, #552222, #ffdddd)`,
	gradientStart: `primaryBorderColor`,
	gradientStop: `secondaryBorderColor`,
	headingTextColor: `textColor`,
	seriesTextColor: `textColor`,
	scaleLabelColor: `primaryTextColor`,
	mutedBkg: `secondaryColor`,
	mutedBorder: `mix(secondaryColor, black, 12.5%)`,
	linkInkColor: `textColor`,
	lineTextColor: `invert(lineColor)`,
	softBorder: `nodeBorder`,
	frameBorder: `softBorder`,
	actorBkg: `mainBkg`,
	actorBorder: `inline(softBorder)`,
	badgeBkg: hn,
	badgeTextColor: `ifSet(secondaryTextColor, invert(${hn}))`,
	calloutBkg: `primaryColor`,
	calloutTextColor: `primaryTextColor`,
	calloutBorder: `primaryBorderColor`,
	rowBkg: `lightenHsl(mainBkg, 75%)`,
	rowAltBkg: `lightenHsl(mainBkg, 5%)`,
	linkLabelBkg: `edgeLabelBackground`,
	nestedBkg: `tertiaryColor`,
	embedBkg: `background`,
	canvasBkg: `background`,
	canvasLineColor: `lineColor`,
	canvasTextColor: `primaryTextColor`,
	canvasItemBkg: `primaryColor`,
	canvasItemBkg3: `tertiaryColor`,
	canvasNodeBkg: `mainBkg`,
	guideLineColor: `lineColor`
}, sr = {
	...or,
	primaryBorderColor: `mix(primaryColor, white, 20%)`,
	secondaryBorderColor: `mix(secondaryColor, white, 20%)`,
	tertiaryBorderColor: `mix(tertiaryColor, white, 20%)`,
	noteBkgColor: `secondaryColor`,
	noteBorderColor: `mix(noteBkgColor, white, 30%)`,
	errorBkgColor: `#a44141`,
	errorTextColor: `contrast(background, #dddddd, #552222)`,
	rowBkg: `lightenHsl(mainBkg, 5%)`,
	rowAltBkg: `darkenHsl(mainBkg, 10%)`
}, cr = `primaryColor p color secondaryColor s color tertiaryColor t color background bg color primaryTextColor pt color lineColor l color fontFamily ff font fontSize fs length primaryBorderColor pb color secondaryBorderColor sb color tertiaryBorderColor tb color secondaryTextColor st color tertiaryTextColor tt color textColor tx color mainBkg mb color nodeBorder nb color nodeTextColor nt color clusterBkg cb color clusterBorder cs color titleColor tc color edgeLabelBackground el color arrowheadColor ah color defaultLinkColor dl color border1 b1 color border2 b2 color noteBkgColor nk color noteTextColor nx color noteBorderColor no color errorBkgColor eb color errorTextColor et color strokeWidth sw length clusterStrokeWidth cw length radius r length fontWeight fw weight spacing1 g1 length spacing2 g2 length spacing3 g3 length arrowheadGap ag length arrowheadLength al length arrowheadWidth aw length circleArrowheadSize ocs length circleArrowheadGap ocg length crossArrowheadSize xs length crossArrowheadGap xg length crossArrowheadStrokeWidth xw length nodePaddingX npx padding nodePaddingY npy padding stadiumPaddingX spx padding stadiumPaddingY spy padding hexagonPaddingX hpx padding hexagonPaddingY hpy padding hexagonSlant hs length doubleCircleGap dcg length doubleCirclePadding dcp padding circlePadding cp padding circleMinDiameter cmd length subroutinePaddingX srx padding subroutinePaddingY sry padding cylinderPaddingX cyx padding cylinderPaddingY cyy padding leanPaddingX lnx padding leanPaddingY lny padding oddPaddingX odx padding oddPaddingY ody padding diamondRadius dmr length dropShadow ds filter headingTextColor hdt color seriesTextColor sxt color scaleLabelColor slc color mutedBkg mbk color mutedBorder mbd color linkInkColor lki color lineTextColor ltx color softBorder sfb color frameBorder frb color actorBkg ab color actorBorder ar color badgeBkg bgk color badgeTextColor bgt color calloutBkg clk color calloutTextColor clt color calloutBorder clb color rowBkg rbk color rowAltBkg rab color linkLabelBkg llb color nestedBkg nbk color embedBkg ebk color canvasBkg cvb color canvasLineColor cvl color canvasTextColor cvt color canvasItemBkg cvi color canvasItemBkg3 cv3 color canvasNodeBkg cvn color guideLineColor gdl color useGradient ug flag gradientStart gs color gradientStop ge color`.split(` `), lr = {};
for (let e = 0; e < cr.length; e += 3) lr[cr[e]] = {
	alias: cr[e + 1],
	kind: cr[e + 2]
};
function ur(e) {
	if (typeof e == `string`) return JSON.stringify(e);
	if (typeof e == `number`) return Object.is(e, -0) ? `-0` : String(e);
	if (typeof e == `boolean` || e == null) return String(e);
	let t, n = `{`;
	if (Array.isArray(e)) t = e.map(ur), n = `[`;
	else {
		let n = typeof e == `object` ? Object.getPrototypeOf(e) : void 0;
		if (n !== Object.prototype && n !== null) return;
		let r = e;
		t = Object.keys(r).map((e) => {
			let t = ur(r[e]);
			return t === void 0 ? t : `${JSON.stringify(e)}:${t}`;
		});
	}
	if (!t.includes(void 0)) return n + t.join(`,`) + (n === `[` ? `]` : `}`);
}
function dr(e, t) {
	let n = e, r = t.length - 1;
	for (let e = 0; e < r; e++) {
		let r = n.get(t[e]);
		r || n.set(t[e], r = /* @__PURE__ */ new WeakMap()), n = r;
	}
	let i = n.get(t[r]);
	return i || n.set(t[r], i = /* @__PURE__ */ new Map()), i;
}
function fr(e, t, n) {
	let r = e.get(t), i = r !== void 0;
	return i ? e.delete(t) : (r = n(), e.size > 8 && e.delete([...e.keys()].find(Boolean))), e.set(t, r), [r, i];
}
const pr = (e) => String(+e.toFixed(6));
function mr(e, t) {
	let n = [], r = (e, t, r) => {
		if (t - e <= 1e-12) return;
		let i = n.at(-1);
		i?.[1].every((e, t) => e === r[1][t]) ? i[0] = t : n.push([
			t,
			r[1],
			r[2]
		]);
	};
	for (let n = 0, i = 0, a = 0; n < e.length && i < t.length;) {
		let o = e[n], s = t[i], c = Math.min(o[0], s[0]), l = o[2], u = s[2];
		if (l === u) r(a, c, o);
		else {
			let e = l + .05, t = Math.sqrt(e * (u + .05)) - .05, n = Math.max(a, Math.min(c, Math.max(e / 4.5 - .05, l > u ? t : -1))), i = Math.max(a, Math.min(c, Math.min(4.5 * e - .05, l < u ? t : 2)));
			r(a, n, o), r(n, i, s), r(i, c, o);
		}
		a = c, o[0] <= c && n++, s[0] <= c && i++;
	}
	return n;
}
function hr(e, t) {
	let n = Math.min(t.length - 1, 3);
	if (!n) return y(t[0][1]);
	let r = [
		0,
		1,
		2
	].map((e) => e < n ? `clamp(0,((0.2126*r + 0.7152*g + 0.0722*b) - ${pr(t[e][0])})*1e9,1)` : `0`).join(` `), i = (e) => {
		let r = e < 3 ? 255 : 1, i = pr(t[0][1][e] / r);
		for (let a = 0; a < n; a++) {
			let n = (t[a + 1][1][e] - t[a][1][e]) / r;
			n && (i += ` + ${pr(n)}*${`rgb`[a]}`);
		}
		return i.includes(` `) ? `calc(${i})` : i;
	}, a = t.every((e) => e[1][3] >= 1) ? `` : ` / ${i(3)}`;
	return `color(from color(from ${e} srgb-linear ${r} / 1) srgb ${i(0)} ${i(1)} ${i(2)}${a})`;
}
function gr(e, t, n, r, i) {
	let a = mr(r?.bg === e ? r.pieces : [t], i?.bg === e ? i.pieces : [n]);
	return {
		css: hr(e, a),
		plan: {
			bg: e,
			pieces: a
		}
	};
}
const _r = {
	mix: 3,
	lighten: 2,
	darken: 2,
	lightenHsl: 2,
	darkenHsl: 2,
	alpha: 2,
	contrast: 3,
	invert: 1,
	adjust: 4,
	adjustHue: 2,
	ifSet: 2,
	literal: 1,
	inline: 1,
	slot: 3
}, vr = /\s*(?:([A-Za-z][\w-]{0,63})|(#[0-9A-Fa-f]{3,8})|(\d{1,3}(?:\.\d{1,4})?)%|([(),])|([+-]?\d{1,3}(?:\.\d{1,4})?))/y;
function yr(e) {
	let t = 0, n = (n) => {
		throw SyntaxError(`Theme rule ${JSON.stringify(e)}: ${n} at ${t}`);
	}, r = () => {
		vr.lastIndex = t;
		let n = vr.exec(e);
		if (n) return t = vr.lastIndex, n;
	}, i = () => (vr.lastIndex = t, vr.exec(e)?.[4]), a = (e) => {
		e > 8 && n(`nested too deep`);
		let t = r() ?? n(`expected a value`);
		if (t[3] !== void 0) return {
			k: `pct`,
			value: Number(t[3])
		};
		if (t[5] !== void 0) return {
			k: `num`,
			value: Number(t[5])
		};
		if (t[2] !== void 0) return {
			k: `lit`,
			text: t[2]
		};
		let o = t[1] ?? n(`expected a value`);
		if (i() !== `(`) return {
			k: `ref`,
			name: o
		};
		Object.hasOwn(_r, o) || n(`unknown function ${o}`);
		let s = o;
		r();
		let c = [];
		for (;;) {
			c.push(a(e + 1));
			let t = r()?.[4];
			if (t === `)`) break;
			t !== `,` && n(`expected , or )`);
		}
		return c.length === _r[s] || s === `inline` && c.length === 2 || n(`${s} takes ${_r[s]} arguments`), {
			k: `call`,
			fn: s,
			args: c
		};
	}, o = a(0);
	return e.slice(t).trim() !== `` && n(`unexpected text`), o;
}
function br(e) {
	var t;
	return e.hsl && e.rgba ? (t = e.rgba, [
		f(t[0]),
		f(t[1]),
		f(t[2]),
		t[3]
	]) : e.rgba;
}
function xr(e, t, n, r) {
	return {
		css: t,
		lit: n ? y(n) : e.lit,
		rgba: n,
		hsl: r,
		authored: e.authored,
		deps: e.deps
	};
}
function Sr(e) {
	return {
		...e,
		css: e.lit,
		deps: [],
		contrast: void 0
	};
}
function Cr(e, t) {
	return typeof t.authored == `string` ? t.authored : e.authored || t.authored;
}
function wr(e, t, n, r) {
	let i = Cr(t, n);
	return typeof i == `string` ? i : Cr(r, e);
}
const Tr = /^(\d{1,6}(?:\.\d{1,6})?)(?:px)?$/, Er = /^(\d{1,3}(?:\.\d{1,6})?)%$/, ei = /^(?:(\d{1,6}(?:\.\d{1,6})?)\s*\*\s*)?padding$/, ti = /* @__PURE__ */ new Set([
	`normal`,
	`bold`,
	`100`,
	`200`,
	`300`,
	`400`,
	`500`,
	`600`,
	`700`,
	`800`,
	`900`
]), ni = [
	0,
	0,
	0,
	1
], ri = [
	255,
	255,
	255,
	1
], ii = 4.5, P = (e, t) => Object.hasOwn(e, t);
function ai(e) {
	let t = Er.exec(e);
	return t ? +t[1] <= 100 ? String(Math.round(t[1] * 1e4) / 1e6) : void 0 : Tr.test(e) && +e <= 1 ? e : void 0;
}
function oi(e, t) {
	if (typeof t == `boolean`) return e === `flag` ? String(t) : void 0;
	if (typeof t == `number`) return e === `length` || e === `padding` || e === `weight` || e === `opacity` ? oi(e, String(t)) : void 0;
	if (typeof t != `string`) return;
	let n = t.trim();
	switch (e) {
		case `color`: return at(n);
		case `length`: return Tr.test(n) ? n : void 0;
		case `padding`: return Tr.test(n) || ei.test(n) ? n : void 0;
		case `weight`: return ti.has(n.toLowerCase()) ? n.toLowerCase() : void 0;
		case `font`: return we(n);
		case `filter`: return ut(n);
		case `flag`: {
			let e = n.toLowerCase();
			return e === `true` || e === `false` ? e : void 0;
		}
		case `opacity`: return ai(n);
	}
}
const si = /* @__PURE__ */ new Map();
function ci(e) {
	let t = si.get(e);
	return t || (t = yr(e), si.set(e, t)), t;
}
var li = class {
	spec;
	rules;
	writes;
	overrides;
	defs;
	palettes;
	memo = /* @__PURE__ */ new Map();
	active = /* @__PURE__ */ new Set();
	constructor(e, t, n, r, i, a = En) {
		this.spec = e, this.rules = t, this.writes = n, this.overrides = r, this.defs = i, this.palettes = a;
	}
	slots = /* @__PURE__ */ new Map();
	slot(e, t) {
		let n = `${e}${t}`;
		if (this.slots.has(n)) return this.slots.get(n);
		let r = this.palettes.slots.get(n) ?? this.palettes.user[e]?.[t], i;
		if (r !== void 0) i = this.literal(``, r, !0);
		else {
			let n = this.palettes.spec[e]?.[t] ?? (e === `seriesColorArray` ? pn[t] : void 0);
			n !== void 0 && (i = this.evaluate(ci(n)));
		}
		return this.slots.set(n, i), i;
	}
	paletteOf(e) {
		if (Cn.includes(e)) return e;
		if (this.defs[e]?.kind !== `palette`) return;
		let t = !this.palettes.user[e] && this.rules[e];
		return t && Cn.includes(t) ? t : e;
	}
	palette(e, t) {
		let n = this.paletteOf(e) ?? e, r = (this.palettes.user[n] ?? this.palettes.spec[n] ?? []).length;
		return Array.from({ length: r }, (e, r) => {
			let i = this.slot(n, r);
			return t ? i?.rgba : Te(i?.lit ?? ``) ?? `currentColor`;
		});
	}
	isSet(e) {
		return this.source(e) !== void 0 || this.writes.rules.has(e);
	}
	source(e) {
		let t = this.spec;
		if (P(t.base, e)) return t.base[e];
		if (P(t.tokens, e)) return String(t.tokens[e]);
		if (t.values && P(t.values, e)) return t.values[e];
		let { lits: n } = this.writes;
		return P(n, e) ? String(n[e]) : void 0;
	}
	get(e) {
		return this.once(e, e, () => this.compute(e));
	}
	written(e) {
		return this.once(` ` + e, e, () => this.fromSpec(e) ?? this.unset(e));
	}
	once(e, t, n) {
		let r = this.memo.get(e);
		if (r) return r;
		if (this.active.has(e)) throw Error(`Theme rule cycle through ${t}`);
		this.active.add(e);
		let i = n();
		return this.active.delete(e), this.memo.set(e, i), i;
	}
	unset(e) {
		let t = this.defs[e]?.kind === `filter` ? `none` : `currentColor`;
		return {
			css: t,
			lit: t,
			rgba: void 0,
			deps: []
		};
	}
	literal(e, t, n = !1) {
		let r = this.defs[e]?.kind ?? `color`, i = r === `padding` && ei.exec(t), a = t, o = t;
		i ? a = o = `${k(Number(i[1] ?? 1))}*padding` : (r === `length` || r === `padding`) && (a = k(Number(Tr.exec(t)?.[1] ?? 0)), o = a + `px`);
		let s = r === `color` ? u(t) : void 0;
		return {
			css: o,
			lit: a,
			rgba: s,
			authored: n && (r === `color` && !s ? t : !0),
			deps: []
		};
	}
	compute(e) {
		if (this.defs[e]?.kind === `palette`) {
			let t = this.paletteOf(e) ?? e, n = this.palette(e).join(`,`);
			return {
				css: n,
				lit: n,
				rgba: void 0,
				authored: !!this.palettes.user[t],
				deps: []
			};
		}
		let t = this.overrides.get(e);
		if (t !== void 0) {
			let n = this.literal(e, t, !0);
			return n.rgba !== void 0 || this.defs[e]?.kind !== `color` ? n : {
				...n,
				rgba: this.fromSpec(e)?.rgba
			};
		}
		return this.fromSpec(e) ?? this.unset(e);
	}
	fromSpec(e) {
		let t = this.source(e);
		if (t !== void 0) return P(this.spec.base, e) && this.defs[e]?.kind === `color` && !Te(t) ? this.evaluate(ci(t)) : this.literal(e, t);
		if (P(this.rules, e)) return this.evaluate(ci(this.rules[e]));
		let n = !P(this.defs, e) && wn.exec(e);
		return n ? this.entry(n[1], +n[2]) : void 0;
	}
	entry(e, t) {
		let n = this.slot(e, t);
		return n ? e === `seriesColorArray` ? n : Sr(n) : this.literal(``, `currentColor`);
	}
	evaluate(e) {
		switch (e.k) {
			case `pct`: throw SyntaxError(`A percentage is only an argument of mix, lighten, darken, lightenHsl, darkenHsl or alpha`);
			case `num`: throw SyntaxError(`A plain number is only an argument of adjust or adjustHue`);
			case `lit`: return this.literal(``, e.text);
			case `ref`: {
				if (P(this.defs, e.name)) return {
					...this.get(e.name),
					css: `var(--_${this.defs[e.name].alias})`,
					deps: [e.name]
				};
				let t = this.fromSpec(e.name);
				if (t) return t;
				if (u(e.name) === void 0) throw SyntaxError(`Unknown colour ${e.name}`);
				return this.literal(``, e.name);
			}
			case `call`: {
				let [t] = e.args;
				if (e.fn === `inline`) {
					if (t.k !== `ref` || !P(this.defs, t.name)) throw SyntaxError(`inline needs a variable`);
					let n = e.args[1];
					return n !== void 0 && !this.isSet(t.name) ? this.evaluate(n) : this.written(t.name);
				}
				if (e.fn === `slot`) {
					let [, n, r] = e.args, i = t.k === `ref` ? this.paletteOf(t.name) : void 0;
					if (i === void 0) throw SyntaxError(`slot needs a palette`);
					if (n.k !== `num` || !Number.isInteger(n.value) || n.value < 0) throw SyntaxError(`slot needs a slot number`);
					return (this.palettes.user[i] ?? this.palettes.spec[i])?.length ? this.entry(i, n.value) : this.evaluate(r);
				}
				return e.fn === `literal` ? Sr(this.evaluate(t)) : this.call(e);
			}
		}
	}
	call(e) {
		let t = (t) => {
			if (t?.k !== `pct` || t.value > 100) throw SyntaxError(`${e.fn} needs a percentage`);
			return t.value;
		}, [n, r, i] = e.args;
		switch (e.fn) {
			case `mix`: return this.mix(this.evaluate(n), this.evaluate(r), t(i));
			case `lighten`: return this.mix(this.evaluate(n), this.literal(``, `white`), t(r));
			case `darken`: return this.mix(this.evaluate(n), this.literal(``, `black`), t(r));
			case `lightenHsl`:
			case `darkenHsl`: {
				let i = this.evaluate(n), a = e.fn === `lightenHsl` ? t(r) : -t(r), o = `l ${a < 0 ? `-` : `+`} ${k(Math.abs(a))}`;
				return this.hslStep(i, 0, a, `hsl(from ${i.css} h s clamp(0, ${o}, 100) / alpha)`);
			}
			case `adjustHue`: return this.adjustHue(this.evaluate(n), r);
			case `ifSet`: return this.ifSet(n, r);
			case `alpha`: {
				let e = this.evaluate(n), i = t(r), a = e.rgba && d(e.rgba, [
					0,
					0,
					0,
					0
				], i / 100);
				return xr(e, `color-mix(in srgb,${e.css} ${k(i)}%,transparent)`, a);
			}
			case `invert`: return this.invert(this.evaluate(n));
			case `adjust`: {
				let t = this.evaluate(n), [r, i, a] = e.args.slice(1).map((e) => {
					if (e.k !== `num` || Math.abs(e.value) > 255) throw SyntaxError(`adjust needs a number from -255 to 255`);
					return e.value;
				}), o = br(t), s = o && g(o, r, i, a), c = (e, t) => `clamp(0, ${e} ${t < 0 ? `-` : `+`} ${k(Math.abs(t))}, 255)`;
				return xr(t, `rgb(from ${t.css} ${c(`r`, r)} ${c(`g`, i)} ${c(`b`, a)} / alpha)`, s);
			}
			case `contrast`: {
				let e = this.evaluate(n), t = this.opaque(e.rgba), a = this.evaluate(r), o = this.evaluate(i);
				if (!t || !a.rgba || !o.rgba) return {
					...a,
					authored: wr(e, a, o, a)
				};
				let s = this.opaque(a.rgba, t), c = this.opaque(o.rgba, t), l = S(s, t), u = S(c, t), d = l >= ii || l >= u ? a : o, { css: f, plan: p } = gr(e.css, [
					1,
					a.rgba,
					x(s)
				], [
					1,
					o.rgba,
					x(c)
				], a.contrast, o.contrast);
				return {
					css: f,
					lit: d.lit,
					rgba: d.rgba,
					authored: wr(e, a, o, d),
					deps: e.deps,
					contrast: p
				};
			}
		}
	}
	hslStep(e, t, n, r) {
		if (!e.rgba) return xr(e, r, void 0);
		let i = m(e.hsl ?? p(e.rgba), t, n);
		return xr(e, r, h(i, e.rgba[3]), i);
	}
	adjustHue(e, t) {
		let n = t?.k === `num` ? t.value : NaN;
		if (!(Math.abs(n) <= 360)) throw SyntaxError(`adjustHue needs degrees, ±360`);
		if (n === 0) return e;
		let r = `calc(h ${n < 0 ? `-` : `+`} ${k(Math.abs(n))})`;
		return this.hslStep(e, n, 0, `hsl(from ${e.css} ${r} s l / alpha)`);
	}
	ifSet(e, t) {
		let n = e.k === `ref` && !P(this.defs, e.name) ? wn.exec(e.name) : null;
		if (e.k !== `ref` || !n && !P(this.defs, e.name)) throw SyntaxError(`ifSet needs a variable`);
		if (n ? this.palettes.slots.has(e.name) || this.palettes.user[n[1]]?.[+n[2]] !== void 0 : this.overrides.has(e.name)) return this.evaluate(e);
		let r = this.evaluate(t);
		return n ? r : {
			...r,
			css: `var(--mermaid-${e.name},${r.css})`
		};
	}
	invert(e) {
		let t = br(e), n = t && _(t);
		return xr(e, `color(from ${e.css} srgb calc(1 - r) calc(1 - g) calc(1 - b) / alpha)`, n);
	}
	mix(e, t, n) {
		let r = e.rgba && t.rgba && d(e.rgba, t.rgba, 1 - n / 100);
		return {
			...xr(e, `color-mix(in srgb,${e.css} ${k(100 - n)}%,${t.css})`, r),
			authored: Cr(e, t),
			deps: [...e.deps, ...t.deps]
		};
	}
	opaque(e, t) {
		return !e || e[3] >= 1 ? e : ee(e, t ?? this.opaque(this.get(`background`).rgba, ri) ?? ri);
	}
};
function ui(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	if (!e) return r;
	for (let i of Object.keys(e)) {
		let a = P(t, i) ? t[i] : void 0, o = e[i];
		if (!a || a.kind === `palette` || o == null || o === ``) continue;
		let s = oi(a.kind, o);
		s === void 0 ? n?.({
			code: `THEME_VARIABLE_DROPPED`,
			message: `themeVariables.${i} value ${JSON.stringify(String(o).slice(0, 60))} is not allowed and was dropped.`
		}) : r.set(i, s);
	}
	return r;
}
function di(e, t) {
	let n = [];
	for (let r = t.family; r;) {
		let t = e?.families?.[r];
		if (!t || n.includes(t)) break;
		n.unshift(t), r = t.fallback;
	}
	let r = {}, i = {};
	for (let e of n) for (let n of [e, t.dark ? e.dark : void 0]) Object.assign(r, n?.rules), Object.assign(i, n?.values, n?.tokens);
	return {
		rules: r,
		lits: i
	};
}
const fi = (e) => e == null || e === `` || Array.isArray(e) && e.length === 0;
function pi(e, t) {
	let n = t?.section === void 0 ? void 0 : e?.[t.section];
	if (!e || typeof n != `object` || !n) return e;
	let r = { ...e };
	for (let [e, { nested: i }] of Object.entries(t.vars)) i !== void 0 && P(n, i) && fi(r[e]) && (r[e] = n[i]);
	return r;
}
const mi = /* @__PURE__ */ new WeakMap(), hi = {};
function gi(e, t) {
	let n = pi(t.themeVariables, t.diagram), r = n === void 0 || !Object.keys(n).length ? `` : ur(t.themeVariables);
	if (r === void 0) return _i(e, t, n);
	let i = [
		e,
		t.dark ?? hi,
		t.diagram ?? hi,
		t.rules ?? hi
	], [a, o] = fr(dr(mi, i), r, () => _i(e, t, n));
	if (o) for (let e of a.warnings) t.warn?.(e);
	return a;
}
function _i(e, t, n) {
	let r = t.diagram, i = [], a = (e) => {
		i.push(e), t.warn?.(e);
	}, o = { ...lr }, s = {};
	for (let [e, n] of Object.entries(t.rules ?? {})) r && P(r.vars, e) && !P(lr, e) || (s[e] = n, P(o, e) || (o[e] = {
		alias: e,
		kind: `color`
	}));
	for (let [e, t] of Object.entries(r?.vars ?? {})) P(lr, e) || (o[e] = t);
	let c = ui(n, o, a), l = Object.keys(o).filter((e) => o[e].kind === `palette`), u = n?.darkMode === !0 || n?.darkMode === `true`, d = e.dark || u, f = (e, t, n) => {
		let i = di(r, e), a = {
			...t ? sr : or,
			...r?.rules.light,
			...t ? r?.rules.dark : void 0,
			...e.rules,
			...i.rules,
			...s
		}, l = /* @__PURE__ */ new Set([...Object.keys(e.rules ?? {}), ...Object.keys(i.rules)]);
		return new li(e, a, {
			lits: i.lits,
			rules: l
		}, c, o, n);
	};
	return {
		darkMode: d,
		main: f(e, d, ar(e, n, a, u, l)),
		night: t.dark ? f(t.dark, !0, ar(t.dark, n, void 0, u, l)) : void 0,
		palettes: /* @__PURE__ */ new Map(),
		byName: new Map(Object.entries(o)),
		rootTexts: { next: /* @__PURE__ */ new Map() },
		paddings: /* @__PURE__ */ new Map(),
		warnings: i
	};
}
function vi(e, t = {}) {
	let { byName: n, darkMode: r, main: i, night: a, palettes: o, rootTexts: s, paddings: c } = gi(e, t), l = t.cssVariables !== !1, d = /* @__PURE__ */ new Set(), f, p = () => {
		if (f === void 0) {
			if (i.get(`useGradient`).lit !== `true`) f = null;
			else {
				let e = (e) => {
					let t = i.get(e).lit;
					return l ? `var(--mermaid-${e},${t})` : t;
				};
				f = {
					id: `${wt(t.idPrefix?.() ?? `mermaid`)}-gradient`,
					start: e(`gradientStart`),
					stop: e(`gradientStop`)
				};
			}
		}
		return f ?? void 0;
	}, m = (e) => {
		let t = n.get(e);
		if (!t) throw TypeError(`Unknown theme variable ${JSON.stringify(e)}`);
		return t;
	}, h = (e) => (d.add(e), `var(--_${m(e).alias})`), g = (e, t, n) => {
		let r = {}, i = /* @__PURE__ */ new Set(), a = (t) => {
			if (i.has(t)) return;
			i.add(t);
			let o = e.get(t), s = m(t);
			(n === void 0 || s.kind === `color` === n) && (r[`--_${s.alias}`] = `var(--mermaid-${t},${o.css})`);
			for (let e of o.deps) a(e);
		};
		for (let e of t) a(e);
		return r;
	}, _ = {
		name: e.name,
		dark: r,
		cssVariables: l,
		color(e) {
			if (m(e).kind !== `color`) throw TypeError(`${e} is not a colour`);
			return l ? h(e) : i.get(e).lit;
		},
		outline(e) {
			let t = p();
			return t ? `url(#${t.id})` : _.color(e);
		},
		gradient: p,
		length(e) {
			if (m(e).kind !== `length`) throw TypeError(`${e} is not a length`);
			return l ? h(e) : Number(i.get(e).lit);
		},
		number(e) {
			let t = m(e).kind;
			if (t !== `length` && t !== `padding` && t !== `opacity`) throw TypeError(`${e} is not a length`);
			return Number(i.get(e).lit);
		},
		padding(e, t) {
			let n = c.get(e);
			if (!n) {
				if (m(e).kind !== `padding`) throw TypeError(`${e} is not a padding`);
				let t = i.get(e).lit, r = ei.exec(t);
				n = r ? {
					scale: !0,
					n: Number(r[1] ?? 1)
				} : {
					scale: !1,
					n: Number(t)
				}, c.set(e, n);
			}
			return n.scale ? n.n * t : n.n;
		},
		font(e = `fontFamily`) {
			return l ? h(e) : i.get(e).lit;
		},
		filter(e) {
			if (m(e).kind !== `filter`) throw TypeError(`${e} is not a filter`);
			return l ? h(e) : i.get(e).lit;
		},
		value: (e) => i.get(e).lit,
		authorColor(e) {
			let t = i.get(e);
			return typeof t.authored == `string` ? t.authored : t.authored ? t.lit : void 0;
		},
		rgba: (e) => i.get(e).rgba,
		ink(e) {
			let t = u(e);
			if (!t || t[3] < .5) return;
			let n = i.opaque(t), r = i.get(`nodeTextColor`).rgba;
			if (!(r && S(i.opaque(r, n), n) >= ii)) return S(ni, n) >= S(ri, n) ? `#000000` : `#ffffff`;
		},
		rootStyle: () => l ? g(i, d, !a && void 0) : {},
		rootStyleText() {
			var e;
			if (!l) return ``;
			let t = s;
			for (let e of d) {
				let n = t.next.get(e);
				n || t.next.set(e, n = { next: /* @__PURE__ */ new Map() }), t = n;
			}
			return t.text ??= { text: vt(g(i, d, !a && void 0)) }, yt = e = t.text, e.text;
		},
		autoDeclarations: () => l && a ? {
			light: g(i, d, !0),
			dark: g(a, d, !0)
		} : void 0,
		paletteRgba: (e) => i.palette(e, !0),
		palette(e) {
			let t = o.get(e);
			return t || o.set(e, t = i.palette(e)), t;
		}
	};
	return _;
}
const yi = yn(!0, `primaryColor`, `ifSet(secondaryColor, lightenHsl(#1f2020, 16%))`, `ifSet(tertiaryColor, adjustHue(#1f2020, -160))`), bi = j((e) => `contrast(cScale${e}, scaleLabelColor, #000000)`), xi = (e = {}) => j((t) => e[t] ?? `ifSet(scaleLabelColor, #000000)`), Si = (e) => j((t) => t === 0 || t === 3 ? `invert(${e})` : e, 8), Ci = (e) => ({
	git: e,
	gitInv: e.map((e) => `invert(${e})`)
}), wi = (e, t, n = `secondaryColor`) => ({
	badgeTextColor: `ifSet(secondaryTextColor, ${e})`,
	badgeBkg: n,
	calloutBorder: `ifSet(primaryBorderColor, ${t})`
}), F = `Arimo, Arial, "Liberation Sans", Helvetica, sans-serif`, Ti = `"Recursive Variable", Recursive, ${F}`;
function Ei(e) {
	let t = e.length;
	for (; e[t - 1] === `;`;) t--;
	return e.slice(0, t);
}
const ea = (e) => e === void 0 ? `` : Ei(e.trim()).trim();
function ta(e, t) {
	return ea(t) || ea(e) || `Arimo, Arial, "Liberation Sans", Helvetica, sans-serif`;
}
function na(e) {
	return e.split(`,`).map((e) => Ei(e.trim()).replace(/^(['"])(.*)\1$/, `$2`).trim().toLowerCase()).filter((e) => e !== ``);
}
const ra = {
	arrowheadGap: 4,
	arrowheadLength: 10.5,
	arrowheadWidth: 12.78,
	circleArrowheadSize: 14,
	circleArrowheadGap: 3.15,
	crossArrowheadSize: 10.4,
	crossArrowheadGap: 2.96,
	crossArrowheadStrokeWidth: 2
}, ia = {
	nodePaddingX: 16,
	nodePaddingY: 12,
	stadiumPaddingX: 40,
	stadiumPaddingY: 24,
	hexagonPaddingX: 70,
	hexagonPaddingY: 32,
	hexagonSlant: 3.5,
	doubleCircleGap: 12,
	doubleCirclePadding: 16,
	circlePadding: 16,
	circleMinDiameter: 44,
	subroutinePaddingX: 28,
	subroutinePaddingY: 12,
	cylinderPaddingX: 24,
	cylinderPaddingY: 24,
	leanPaddingX: `2 * padding`,
	leanPaddingY: `padding`,
	oddPaddingX: 42,
	oddPaddingY: 24,
	diamondRadius: 0
}, aa = {
	primaryColor: `#1f2020`,
	secondaryColor: `#474949`,
	tertiaryColor: `#201f1f`,
	background: `#333333`,
	primaryTextColor: `#e0dfdf`,
	lineColor: `#cccccc`,
	fontFamily: Ti,
	fontSize: `14px`
}, oa = {
	strokeWidth: 2,
	clusterStrokeWidth: 1,
	radius: 12,
	fontWeight: 600,
	spacing1: 4,
	spacing2: 8,
	spacing3: 16,
	...ra,
	...ia,
	useGradient: !1
}, sa = {
	frameBorder: `#bdbccc`,
	dropShadow: `drop-shadow(4px 4px 0 rgb(255 255 255 / 0.06))`,
	primaryBorderColor: `#cccccc`,
	secondaryBorderColor: `#2f2f2f`,
	tertiaryBorderColor: `#060606`,
	secondaryTextColor: `#b9b7b7`,
	tertiaryTextColor: `#dfe0e0`,
	textColor: `#cccccc`,
	mainBkg: `#111113`,
	nodeBorder: `#ffffff`,
	nodeTextColor: `#e0dfdf`,
	clusterBkg: `#1e1a2e`,
	clusterBorder: `#bdbccc`,
	titleColor: `#dfe0e0`,
	border1: `#cccccc`,
	border2: `#ffffff40`,
	noteBkgColor: `#fef9c3`,
	noteTextColor: `#28253d`,
	noteBorderColor: `#facc15`,
	errorBkgColor: `#201f1f`,
	errorTextColor: `#dfe0e0`,
	gradientStart: `#0042eb`,
	gradientStop: `#eb0042`
}, ca = A(`primaryColor secondaryColor tertiaryColor darkenHsl(primaryColor,10%) darkenHsl(secondaryColor,10%) darkenHsl(tertiaryColor,10%) #060606 #060606 #201f20 #000000 #000000 #060606 #1f2020 #474949 #1f1f20 #474749 #1f201f #474947 #201f20 #494749`), la = bn(...yi.slice(0, 3)), ua = N(la), da = N(la, `lightenHsl`, `black`);
var fa = e({ default: () => pa });
const pa = {
	name: `redux-dark`,
	dark: !0,
	family: `redux`,
	base: aa,
	tokens: oa,
	rules: { ...wi(`invert(lightenHsl(#1f2020, 16%))`, `#cccccc`) },
	values: sa,
	palettes: {
		plotColorArray: mn,
		...M(yi, 25),
		cScaleLabel: bi,
		seriesColorArray: ca,
		...ua
	},
	darkModePalettes: {
		...M(yi, 75),
		...da
	}
};
var ma = e({ default: () => ha });
const ha = {
	name: `redux-dark-color`,
	dark: !0,
	family: `redux`,
	base: aa,
	tokens: oa,
	rules: { ...wi(`invert(lightenHsl(#1f2020, 16%))`, `#cccccc`) },
	values: {
		...sa,
		seriesTextColor: `#28253d`
	},
	palettes: {
		plotColorArray: mn,
		borderColorArray: ln,
		bkgColorArray: [],
		cScale: dn,
		cScaleInv: gn,
		cScaleLabel: j((e) => `darkenHsl(cScale${e}, 75%)`),
		seriesColorArray: [...j((e) => `cScale${e}`), ...A(`#701a75 #134e4a #7c2d12 #581c87 #14532d #4c1d95 #7f1d1d #713f12`)],
		...ua
	},
	darkModePalettes: da
};
var ga = e({ default: () => ya });
const _a = `#e8e9f7`, va = `#8a8ff5`, ya = {
	...ha,
	name: `dark`,
	family: `indigo`,
	base: {
		...ha.base,
		fontFamily: F,
		background: `#13141f`,
		primaryTextColor: _a,
		lineColor: _a
	},
	palettes: {
		...ha.palettes,
		plotColorArray: [`#7175cf`, ...j((e) => `borderColorArray${(e + 2) % 12}`)]
	},
	tokens: {
		...ha.tokens,
		diamondRadius: 4
	},
	values: {
		...ha.values,
		primaryBorderColor: va,
		nodeBorder: va,
		mainBkg: `#23254a`,
		textColor: _a,
		nodeTextColor: _a,
		titleColor: _a
	}
}, ba = {
	arrowheadGap: 0,
	arrowheadLength: 8,
	arrowheadWidth: 8,
	circleArrowheadSize: 11,
	circleArrowheadGap: 1.1,
	crossArrowheadSize: 9,
	crossArrowheadGap: 2,
	crossArrowheadStrokeWidth: 2
}, xa = {
	nodePaddingX: `2 * padding`,
	nodePaddingY: `padding`,
	stadiumPaddingX: `padding`,
	stadiumPaddingY: `padding`,
	hexagonPaddingX: `padding`,
	hexagonPaddingY: `padding`,
	hexagonSlant: 4,
	doubleCircleGap: 5,
	doubleCirclePadding: `padding`,
	circlePadding: `padding`,
	circleMinDiameter: 0,
	subroutinePaddingX: `padding`,
	subroutinePaddingY: `padding`,
	cylinderPaddingX: `padding`,
	cylinderPaddingY: `padding`,
	leanPaddingX: `padding`,
	leanPaddingY: `padding`,
	oddPaddingX: `padding`,
	oddPaddingY: `padding`,
	diamondRadius: 0
};
var Sa = e({ default: () => wa });
const Ca = bn(`#ececff`, `#ffffde`, `adjustHue(#ececff, -160)`).map((e) => `darkenHsl(${e}, 25%)`), wa = {
	name: `classic`,
	dark: !1,
	family: `classic`,
	base: {
		primaryColor: `#ececff`,
		secondaryColor: `#ffffde`,
		tertiaryColor: `#f9ffec`,
		background: `#ffffff`,
		primaryTextColor: `#131300`,
		lineColor: `#333333`,
		fontFamily: F,
		fontSize: `16px`
	},
	tokens: {
		strokeWidth: 1,
		clusterStrokeWidth: 1,
		radius: 5,
		fontWeight: `normal`,
		spacing1: 4,
		spacing2: 8,
		spacing3: 16,
		...ba,
		...xa,
		useGradient: !1
	},
	values: {
		mainBkg: `#ececff`,
		guideLineColor: `#333333`,
		border1: `#9370db`,
		primaryBorderColor: `#c7c7f1`,
		secondaryBorderColor: `#eeeebc`,
		tertiaryBorderColor: `#e3f1c7`,
		secondaryTextColor: `#000021`,
		tertiaryTextColor: `#060013`,
		noteBkgColor: `#fff5ad`,
		errorBkgColor: `#552222`,
		errorTextColor: `#552222`,
		headingTextColor: `black`,
		nestedBkg: `#f0f0f0`,
		scaleLabelColor: `#000000`,
		mutedBkg: `#f4f4f4`,
		mutedBorder: `#666666`,
		lineTextColor: `#ffffff`,
		textColor: `#333333`,
		nodeBorder: `#9370db`,
		clusterBkg: `#ffffde`,
		clusterBorder: `#aaaa33`,
		titleColor: `#333333`,
		border2: `#aaaa33`,
		noteTextColor: `#000000`,
		noteBorderColor: `#aaaa33`,
		canvasBkg: `#ffffff`,
		canvasLineColor: `#333333`,
		canvasTextColor: `#131300`,
		canvasItemBkg: `#ececff`,
		canvasItemBkg3: `#f9ffec`,
		canvasNodeBkg: `#ececff`
	},
	rules: {
		rowBkg: `lightenHsl(primaryColor, 75%)`,
		rowAltBkg: `lightenHsl(primaryColor, 1%)`,
		badgeTextColor: `#000021`,
		badgeBkg: `#ffffde`,
		calloutTextColor: `#131300`,
		calloutBkg: `#ececff`,
		calloutBorder: `ifSet(primaryBorderColor, #c7c7f1)`
	},
	palettes: {
		plotColorArray: A(`#ECECFF #8493A6 #FFC3A0 #DCDDE1 #B8E994 #D1A36F #C3CDE6 #FFB6C1 #496078 #F8F3E3`),
		seriesColorArray: A(`#ececff #ffffde #b9ff20 #b9b9ff #ffff45 #d9ff86 #ff86ff #20ffff #ff2020 #ff20ff #20ff8f #ff5353 ` + fn),
		cScale: [
			`#8686ff`,
			`#ffff78`,
			`#d7ff86`,
			`#c286ff`,
			`#ff86ff`,
			`#ff86c2`,
			`#ff8686`,
			`#ffc286`,
			`#c2ff86`,
			`#86ffc2`,
			`#86ffff`,
			`#86c2ff`
		],
		cScaleInv: [
			`#ffffb9`,
			`#ababff`,
			`#d0b9ff`,
			`#dcffb9`,
			`#b9ffb9`,
			`#b9ffdc`,
			`#b9ffff`,
			`#b9dcff`,
			`#dcb9ff`,
			`#ffb9dc`,
			`#ffb9b9`,
			`#ffdcb9`
		],
		cScaleLabel: j((e) => e === 0 || e === 3 ? `#ffffff` : `#000000`),
		git: Ca.map((e) => `darkenHsl(${e}, 25%)`),
		gitInv: Ca.map((e, t) => t ? `invert(${e})` : `darkenHsl(invert(${e}), 25%)`),
		gitBranchLabel: j((e) => e === 0 || e === 3 ? `white` : `black`, 8)
	},
	darkModePalettes: { git: Ca.map((e) => `lightenHsl(${e}, 25%)`) }
};
var Ta = e({ default: () => Ea });
const Ea = {
	name: `classic-dark`,
	dark: !0,
	family: `classic`,
	base: {
		primaryColor: `#1f2020`,
		secondaryColor: `#474949`,
		tertiaryColor: `#201f1f`,
		background: `#333333`,
		primaryTextColor: `#e0dfdf`,
		lineColor: `#d3d3d3`,
		fontFamily: F,
		fontSize: `16px`
	},
	tokens: {
		strokeWidth: 1,
		clusterStrokeWidth: 1,
		radius: 5,
		fontWeight: `normal`,
		spacing1: 4,
		spacing2: 8,
		spacing3: 16,
		...ba,
		...xa,
		useGradient: !1
	},
	rules: {
		...wi(`invert(lightenHsl(#1f2020, 16%))`, `#cccccc`),
		noteBkgColor: `lightenHsl(mainBkg, 16%)`,
		clusterBkg: `lightenHsl(mainBkg, 16%)`
	},
	values: {
		mainBkg: `#1f2020`,
		guideLineColor: `#d3d3d3`,
		border1: `#cccccc`,
		primaryBorderColor: `#cccccc`,
		secondaryBorderColor: `#2f2f2f`,
		tertiaryBorderColor: `#060606`,
		tertiaryTextColor: `#dfe0e0`,
		defaultLinkColor: `#d3d3d3`,
		headingTextColor: `lightgrey`,
		nestedBkg: `#555555`,
		scaleLabelColor: `#d3d3d3`,
		linkInkColor: `#d3d3d3`,
		mutedBorder: `#cccccc`,
		lineTextColor: `#000000`,
		textColor: `#cccccc`,
		nodeBorder: `#cccccc`,
		clusterBorder: `#ffffff40`,
		titleColor: `#f9fffe`,
		border2: `#ffffff40`,
		noteBorderColor: `#2f2f2f`,
		errorTextColor: `#dddddd`,
		rowBkg: `#2c2d2d`,
		rowAltBkg: `#060606`,
		canvasLineColor: `#d3d3d3`
	},
	palettes: {
		plotColorArray: A(`#3498db #2ecc71 #e74c3c #f1c40f #bdc3c7 #ffffff #34495e #9b59b6 #1abc9c #e67e22`),
		cScale: [
			`primaryColor`,
			`#0b0000`,
			`#4d1037`,
			`#3f5258`,
			`#4f2f1b`,
			`#6e0a0a`,
			`#3b0048`,
			`#995a01`,
			`#154706`,
			`#161722`,
			`#00296f`,
			`#01629c`
		],
		cScaleInv: gn,
		seriesColorArray: [...j((e) => `cScale${(e + 1) % 12}`), ...A(fn)],
		cScaleLabel: j(() => `scaleLabelColor`),
		...Ci([
			`lightenHsl(ifSet(secondaryColor, lightenHsl(#1f2020, 16%)), 20%)`,
			`lightenHsl(cScale2, 20%)`,
			`lightenHsl(cScale3, 20%)`,
			`lightenHsl(cScale4, 20%)`,
			`lightenHsl(cScale5, 20%)`,
			`lightenHsl(cScale6, 10%)`,
			`lightenHsl(cScale7, 10%)`,
			`lightenHsl(cScale8, 20%)`
		]),
		gitBranchLabel: Si(`#d3d3d3`)
	},
	darkModePalettes: { cScaleLabel: xi() }
};
var eo = e({ default: () => no });
const to = bn(`primaryColor`, `secondaryColor`, `ifSet(tertiaryColor, lightenHsl(#cde498, 10%))`), no = {
	name: `forest`,
	dark: !1,
	family: `classic`,
	base: {
		primaryColor: `#cde498`,
		secondaryColor: `#cdffb2`,
		tertiaryColor: `#e1efc0`,
		background: `#ffffff`,
		primaryTextColor: `#321b67`,
		lineColor: `#000000`,
		fontFamily: F,
		fontSize: `16px`
	},
	tokens: {
		strokeWidth: 1,
		clusterStrokeWidth: 1,
		radius: 5,
		fontWeight: `normal`,
		spacing1: 4,
		spacing2: 8,
		spacing3: 16,
		...ba,
		...xa,
		useGradient: !1
	},
	rules: {
		rowAltBkg: `lightenHsl(mainBkg, 20%)`,
		...wi(`#32004d`, `#abb594`)
	},
	values: {
		mainBkg: `#cde498`,
		guideLineColor: `#000000`,
		border1: `#13540c`,
		primaryBorderColor: `#abb594`,
		secondaryBorderColor: `#b4e599`,
		tertiaryBorderColor: `#c3cab2`,
		secondaryTextColor: `#32004d`,
		tertiaryTextColor: `#321b67`,
		noteBkgColor: `#fff5ad`,
		errorBkgColor: `#552222`,
		errorTextColor: `#552222`,
		nestedBkg: `#f0f0f0`,
		softBorder: `#a6cf47`,
		frameBorder: `#326932`,
		scaleLabelColor: `#000000`,
		linkInkColor: `#333333`,
		mutedBkg: `#f4f4f4`,
		mutedBorder: `#666666`,
		lineTextColor: `#ffffff`,
		textColor: `#000000`,
		nodeBorder: `#13540c`,
		clusterBkg: `#cdffb2`,
		clusterBorder: `#6eaa49`,
		titleColor: `#333333`,
		border2: `#6eaa49`,
		noteTextColor: `#000000`,
		noteBorderColor: `#6eaa49`
	},
	palettes: {
		plotColorArray: A(`#CDE498 #FF6B6B #A0D2DB #D7BDE2 #F0F0F0 #FFC3A0 #7FD8BE #FF9A8B #FAF3E0 #FFF176`),
		...M(yn(!1, `primaryColor`, `secondaryColor`, `ifSet(tertiaryColor, lightenHsl(#cde498, 10%))`), 10, (e) => `adjustHue(${e}, 180)`),
		cScaleLabel: j(() => `scaleLabelColor`),
		seriesColorArray: A(`primaryColor secondaryColor tertiaryColor darkenHsl(primaryColor,30%) darkenHsl(secondaryColor,30%) darkenHsl(adjustHue(tertiaryColor,40),40%) darkenHsl(adjustHue(primaryColor,60),10%) darkenHsl(adjustHue(primaryColor,-60),10%) adjustHue(primaryColor,120) darkenHsl(adjustHue(primaryColor,60),50%) darkenHsl(adjustHue(primaryColor,-60),50%) darkenHsl(adjustHue(primaryColor,120),50%) ` + fn),
		...N(to),
		gitBranchLabel: Si(`scaleLabelColor`)
	},
	darkModePalettes: {
		...N(to, `lightenHsl`),
		gitBranchLabel: Si(`scaleLabelColor`)
	}
};
var ro = e({ default: () => io });
const io = {
	name: `neutral`,
	dark: !1,
	family: `classic`,
	base: {
		primaryColor: `#eeeeee`,
		secondaryColor: `#fcfcfc`,
		tertiaryColor: `#eeeeee`,
		background: `#ffffff`,
		primaryTextColor: `#111111`,
		lineColor: `#666666`,
		fontFamily: F,
		fontSize: `16px`
	},
	tokens: {
		strokeWidth: 1,
		clusterStrokeWidth: 1,
		radius: 5,
		fontWeight: `normal`,
		spacing1: 4,
		spacing2: 8,
		spacing3: 16,
		...ba,
		...xa,
		useGradient: !1
	},
	rules: wi(`#030303`, `#d4d4d4`),
	values: {
		mainBkg: `#eeeeee`,
		guideLineColor: `#666666`,
		border1: `#999999`,
		primaryBorderColor: `#d4d4d4`,
		secondaryBorderColor: `#e3e3e3`,
		tertiaryBorderColor: `#d4d4d4`,
		secondaryTextColor: `#030303`,
		tertiaryTextColor: `#111111`,
		errorBkgColor: `#552222`,
		errorTextColor: `#552222`,
		headingTextColor: `#333333`,
		nestedBkg: `#f4f4f4`,
		softBorder: `#d4d4d4`,
		scaleLabelColor: `#333333`,
		linkInkColor: `#333333`,
		mutedBkg: `#f4f4f4`,
		mutedBorder: `#666666`,
		lineTextColor: `#ffffff`,
		textColor: `#000000`,
		nodeBorder: `#999999`,
		clusterBkg: `#fcfcfc`,
		clusterBorder: `#707070`,
		titleColor: `#333333`,
		border2: `#707070`,
		noteBkgColor: `#666666`,
		noteTextColor: `#ffffff`,
		noteBorderColor: `#999999`,
		rowBkg: `#ffffff`,
		rowAltBkg: `#f4f4f4`
	},
	palettes: {
		plotColorArray: A(`#EEE #6BB8E4 #8ACB88 #C7ACD6 #E8DCC2 #FFB2A8 #FFF380 #7E8D91 #FFD8B1 #FAF3E0`),
		cScale: [
			`#555555`,
			`#f4f4f4`,
			`#555555`,
			`#bbbbbb`,
			`#777777`,
			`#999999`,
			`#dddddd`,
			`#ffffff`,
			`#dddddd`,
			`#bbbbbb`,
			`#999999`,
			`#777777`
		],
		cScaleInv: gn,
		seriesColorArray: [...j((e) => `cScale${(e + 1) % 12}`), ...A(fn)],
		cScaleLabel: j((e) => e === 0 || e === 2 ? `cScale1` : `scaleLabelColor`),
		...Ci([`darkenHsl(cScale1, 25%)`, ...[
			2,
			3,
			4,
			5,
			6,
			7,
			8
		].map((e) => `cScale${e}`)]),
		gitBranchLabel: j((e) => e === 1 || e === 3 ? `white` : `#333333`, 8)
	},
	darkModePalettes: { cScaleLabel: xi({
		0: `cScale1`,
		2: `cScale1`
	}) }
};
var ao = e({ default: () => co });
const oo = yn(!0), so = bn(`primaryColor`, `secondaryColor`, `tertiaryColor`), co = {
	name: `base`,
	dark: !1,
	family: `classic`,
	base: {
		primaryColor: `#fff4dd`,
		secondaryColor: `adjustHue(primaryColor, -120)`,
		tertiaryColor: `lightenHsl(adjustHue(primaryColor, 180), 5%)`,
		background: `#f4f4f4`,
		primaryTextColor: `#333333`,
		lineColor: `invert(background)`,
		fontFamily: F,
		fontSize: `16px`
	},
	tokens: {
		strokeWidth: 1,
		clusterStrokeWidth: 1,
		radius: 5,
		fontWeight: `normal`,
		spacing1: 4,
		spacing2: 8,
		spacing3: 16,
		...ba,
		...xa,
		useGradient: !1
	},
	values: {
		noteBkgColor: `#fff5ad`,
		noteTextColor: `#333333`
	},
	rules: {
		errorBkgColor: `tertiaryColor`,
		errorTextColor: `tertiaryTextColor`
	},
	palettes: {
		plotColorArray: mn,
		...M(oo, 25),
		cScaleLabel: _n,
		seriesColorArray: pn,
		...N(so)
	},
	darkModePalettes: {
		...M(oo, 75),
		...N(so, `lightenHsl`, `black`)
	}
}, lo = (e) => ({
	cScale: j(() => `darkenHsl(mainBkg, ${e}%)`),
	cScaleInv: j(() => `invert(darkenHsl(mainBkg, ${e}%))`)
}), uo = bn(`#ececfe`, `#e9e9f1`, `lightenHsl(adjustHue(#ececfe, 180), 5%)`), fo = (e) => uo.map((t, n) => `invert(${e}(ifSet(git${n}, ${t}), 25%))`), po = {
	git: A(`#7373f8 #9b9bbf #f9f986 #73b5f8 #73f8f8 #73f8b5 #f873f8 #f87373`),
	gitInv: fo(`darkenHsl`),
	gitBranchLabel: uo.map(() => `scaleLabelColor`)
}, mo = {
	git: uo.map(() => `#ffffff`),
	gitInv: fo(`lightenHsl`),
	gitBranchLabel: uo.map(() => `black`)
}, ho = {
	badgeTextColor: `ifSet(secondaryTextColor, invert(${hn}))`,
	badgeBkg: hn,
	calloutBorder: `ifSet(primaryBorderColor, #171717)`
}, go = A(`#ececfe #e9e9f1 #ffffff #bcbcfb #cacadd #fcfccf #fbbcfb #bcfbfb #feecec #f98bf9 #8bf9f9 #fbbcbc #ececfe #e9e9f1 #feecfd #f1e9f0 #ecfefd #e9f1f0 #feeeec #f1eae9`), _o = {
	name: `redux`,
	dark: !1,
	family: `redux`,
	base: {
		primaryColor: `#cccccc`,
		secondaryColor: `#cccccc`,
		tertiaryColor: `#ffffff`,
		background: `#ffffff`,
		primaryTextColor: `#28253d`,
		lineColor: `#000000`,
		fontFamily: Ti,
		fontSize: `14px`
	},
	tokens: {
		strokeWidth: 2,
		clusterStrokeWidth: 1,
		radius: 12,
		fontWeight: 600,
		spacing1: 4,
		spacing2: 8,
		spacing3: 16,
		...ra,
		...ia,
		useGradient: !1
	},
	rules: ho,
	values: {
		dropShadow: `drop-shadow(4px 4px 0 rgb(0 0 0 / 0.06))`,
		primaryBorderColor: `#28253d`,
		mainBkg: `#ffffff`,
		clusterBkg: `#f9f9fb`,
		clusterBorder: `#bdbccc`,
		noteBkgColor: `#fff5ad`,
		noteTextColor: `#28253d`,
		noteBorderColor: `#facc15`,
		errorBkgColor: `#ffffff`,
		errorTextColor: `#000000`,
		gradientStart: `#0042eb`,
		gradientStop: `#eb0042`
	},
	palettes: {
		plotColorArray: mn,
		...lo(25),
		cScaleLabel: _n,
		seriesColorArray: go,
		...po
	},
	darkModePalettes: {
		...lo(75),
		...mo
	}
};
var vo = e({ default: () => bo });
const yo = yn(!0, `#ececfe`, `#e9e9f1`, `lightenHsl(adjustHue(#ececfe, 180), 5%)`), bo = {
	name: `neo`,
	dark: !1,
	family: `neo`,
	base: {
		primaryColor: `#cccccc`,
		secondaryColor: `#cccccc`,
		tertiaryColor: `#ffffff`,
		background: `#ffffff`,
		primaryTextColor: `#333333`,
		lineColor: `#000000`,
		fontFamily: F,
		fontSize: `14px`
	},
	tokens: {
		strokeWidth: 2,
		clusterStrokeWidth: 1,
		radius: 3,
		fontWeight: `normal`,
		spacing1: 4,
		spacing2: 8,
		spacing3: 16,
		...ra,
		...ia,
		useGradient: !0
	},
	rules: { ...wi(`invert(${hn})`, `#b3b3b3`, hn) },
	values: {
		dropShadow: `drop-shadow(0 1px 2px rgb(0 0 0 / 0.25))`,
		mainBkg: `#ffffff`,
		nodeBorder: `#000000`,
		primaryBorderColor: `#b3b3b3`,
		secondaryBorderColor: `#b3b3b3`,
		tertiaryBorderColor: `#e6e6e6`,
		tertiaryTextColor: `#000000`,
		titleColor: `#000000`,
		noteBorderColor: `#e4db95`,
		softBorder: `#b3b3b3`,
		errorBkgColor: `#ffffff`,
		errorTextColor: `#000000`,
		gradientStart: `#0042eb`,
		gradientStop: `#eb0042`
	},
	palettes: {
		plotColorArray: mn,
		...M(yo, 25),
		cScaleLabel: _n,
		seriesColorArray: go,
		...po
	},
	darkModePalettes: {
		...M(yo, 75),
		...mo
	}
};
var xo = e({ default: () => Co });
const So = N([
	`#0b0000`,
	`#4d1037`,
	`#3f5258`,
	`#4f2f1b`,
	`#6e0a0a`,
	`#3b0048`,
	`#995a01`,
	`#154706`
], `lightenHsl`), Co = {
	name: `neo-dark`,
	dark: !0,
	family: `neo`,
	base: {
		primaryColor: `#1f2020`,
		secondaryColor: `#474949`,
		tertiaryColor: `#201f1f`,
		background: `#333333`,
		primaryTextColor: `#e0dfdf`,
		lineColor: `#cccccc`,
		fontFamily: F,
		fontSize: `14px`
	},
	tokens: {
		strokeWidth: 2,
		clusterStrokeWidth: 1,
		radius: 3,
		fontWeight: `normal`,
		spacing1: 4,
		spacing2: 8,
		spacing3: 16,
		...ra,
		...ia,
		useGradient: !0
	},
	rules: { ...wi(`invert(lightenHsl(#1f2020, 16%))`, `#cccccc`) },
	values: {
		dropShadow: `drop-shadow(1px 2px 2px rgb(185 185 185 / 0.2))`,
		mainBkg: `#2a2020`,
		textColor: `#cccccc`,
		primaryBorderColor: `#cccccc`,
		secondaryTextColor: `#b9b7b7`,
		tertiaryTextColor: `#dfe0e0`,
		nodeTextColor: `#e0dfdf`,
		titleColor: `#dfe0e0`,
		border2: `#ffffff40`,
		noteBkgColor: `#fff5ad`,
		mutedBorder: `#2e3030`,
		errorBkgColor: `#201f1f`,
		errorTextColor: `#dfe0e0`,
		gradientStart: `#0042eb`,
		gradientStop: `#eb0042`
	},
	palettes: {
		plotColorArray: mn,
		...M(yi, 25),
		cScaleLabel: _n,
		seriesColorArray: ca,
		...So
	},
	darkModePalettes: {
		...M(yi, 75),
		gitBranchLabel: So.gitBranchLabel.map(() => `black`)
	}
}, wo = {
	..._o,
	name: `redux-color`,
	palettes: {
		plotColorArray: mn,
		borderColorArray: ln,
		bkgColorArray: un,
		cScale: dn,
		cScaleInv: gn,
		cScaleLabel: _n,
		seriesColorArray: [...j((e) => `cScale${e}`), ...un.slice(0, 8)],
		...po
	},
	darkModePalettes: mo
}, To = `#1f2240`, Eo = {
	...wo,
	name: `default`,
	family: `indigo`,
	base: {
		...wo.base,
		fontFamily: F,
		primaryTextColor: To,
		lineColor: To
	},
	palettes: {
		...wo.palettes,
		plotColorArray: [`#c9cbf5`, ...j((e) => `borderColorArray${(e + 2) % 12}`)]
	},
	tokens: {
		...wo.tokens,
		diamondRadius: 4
	},
	values: {
		...wo.values,
		primaryBorderColor: `#6a6fdc`,
		mainBkg: `#f0f1fe`
	}
}, es = [
	`default`,
	`dark`,
	`redux-color`,
	`redux`,
	`redux-dark`,
	`redux-dark-color`,
	`classic`,
	`classic-dark`,
	`forest`,
	`neutral`,
	`base`,
	`neo`,
	`neo-dark`
], ts = `default`, ns = {
	"redux-color": () => Promise.resolve({ default: wo }),
	redux: () => Promise.resolve({ default: _o }),
	"redux-dark": () => Promise.resolve(fa),
	"redux-dark-color": () => Promise.resolve(ma),
	default: () => Promise.resolve({ default: Eo }),
	dark: () => Promise.resolve(ga),
	classic: () => Promise.resolve(Sa),
	"classic-dark": () => Promise.resolve(Ta),
	forest: () => Promise.resolve(eo),
	neutral: () => Promise.resolve(ro),
	base: () => Promise.resolve(ao),
	neo: () => Promise.resolve(vo),
	"neo-dark": () => Promise.resolve(xo)
}, rs = { null: `base` }, is = /* @__PURE__ */ new Map([
	[`default`, Eo],
	[`redux-color`, wo],
	[`redux`, _o]
]);
function as(e, t) {
	if (e == null || e === ``) return { name: ts };
	if (e === `auto`) return {
		name: ts,
		dark: `dark`
	};
	if (typeof e == `string` && es.includes(e)) return { name: e };
	let n = String(e), r = (Object.hasOwn(rs, n) ? rs[n] : void 0) ?? `default`;
	return t?.({
		code: `THEME_UNAVAILABLE`,
		message: `Theme ${JSON.stringify(n.slice(0, 40))} is not available; using ${r}.`
	}), { name: r };
}
async function os(e) {
	let t = is.get(e);
	if (t) return t;
	let n = (await ns[e]()).default;
	return is.set(e, n), n;
}
function ss(e) {
	return is.get(e);
}
const cs = {};
function ls(e, t, n) {
	if (e && typeof e == `object`) {
		if (`value` in e) return e.type === `html` && !n ? `` : e.value;
		if (t && `alt` in e && e.alt) return e.alt;
		if (`children` in e) return us(e.children, t, n);
	}
	return Array.isArray(e) ? us(e, t, n) : ``;
}
function us(e, t, n) {
	let r = [], i = -1;
	for (; ++i < e.length;) r[i] = ls(e[i], t, n);
	return r.join(``);
}
const ds = {
	AElig: `Æ`,
	AMP: `&`,
	Aacute: `Á`,
	Abreve: `Ă`,
	Acirc: `Â`,
	Acy: `А`,
	Afr: `𝔄`,
	Agrave: `À`,
	Alpha: `Α`,
	Amacr: `Ā`,
	And: `⩓`,
	Aogon: `Ą`,
	Aopf: `𝔸`,
	ApplyFunction: `⁡`,
	Aring: `Å`,
	Ascr: `𝒜`,
	Assign: `≔`,
	Atilde: `Ã`,
	Auml: `Ä`,
	Backslash: `∖`,
	Barv: `⫧`,
	Barwed: `⌆`,
	Bcy: `Б`,
	Because: `∵`,
	Bernoullis: `ℬ`,
	Beta: `Β`,
	Bfr: `𝔅`,
	Bopf: `𝔹`,
	Breve: `˘`,
	Bscr: `ℬ`,
	Bumpeq: `≎`,
	CHcy: `Ч`,
	COPY: `©`,
	Cacute: `Ć`,
	Cap: `⋒`,
	CapitalDifferentialD: `ⅅ`,
	Cayleys: `ℭ`,
	Ccaron: `Č`,
	Ccedil: `Ç`,
	Ccirc: `Ĉ`,
	Cconint: `∰`,
	Cdot: `Ċ`,
	Cedilla: `¸`,
	CenterDot: `·`,
	Cfr: `ℭ`,
	Chi: `Χ`,
	CircleDot: `⊙`,
	CircleMinus: `⊖`,
	CirclePlus: `⊕`,
	CircleTimes: `⊗`,
	ClockwiseContourIntegral: `∲`,
	CloseCurlyDoubleQuote: `”`,
	CloseCurlyQuote: `’`,
	Colon: `∷`,
	Colone: `⩴`,
	Congruent: `≡`,
	Conint: `∯`,
	ContourIntegral: `∮`,
	Copf: `ℂ`,
	Coproduct: `∐`,
	CounterClockwiseContourIntegral: `∳`,
	Cross: `⨯`,
	Cscr: `𝒞`,
	Cup: `⋓`,
	CupCap: `≍`,
	DD: `ⅅ`,
	DDotrahd: `⤑`,
	DJcy: `Ђ`,
	DScy: `Ѕ`,
	DZcy: `Џ`,
	Dagger: `‡`,
	Darr: `↡`,
	Dashv: `⫤`,
	Dcaron: `Ď`,
	Dcy: `Д`,
	Del: `∇`,
	Delta: `Δ`,
	Dfr: `𝔇`,
	DiacriticalAcute: `´`,
	DiacriticalDot: `˙`,
	DiacriticalDoubleAcute: `˝`,
	DiacriticalGrave: "`",
	DiacriticalTilde: `˜`,
	Diamond: `⋄`,
	DifferentialD: `ⅆ`,
	Dopf: `𝔻`,
	Dot: `¨`,
	DotDot: `⃜`,
	DotEqual: `≐`,
	DoubleContourIntegral: `∯`,
	DoubleDot: `¨`,
	DoubleDownArrow: `⇓`,
	DoubleLeftArrow: `⇐`,
	DoubleLeftRightArrow: `⇔`,
	DoubleLeftTee: `⫤`,
	DoubleLongLeftArrow: `⟸`,
	DoubleLongLeftRightArrow: `⟺`,
	DoubleLongRightArrow: `⟹`,
	DoubleRightArrow: `⇒`,
	DoubleRightTee: `⊨`,
	DoubleUpArrow: `⇑`,
	DoubleUpDownArrow: `⇕`,
	DoubleVerticalBar: `∥`,
	DownArrow: `↓`,
	DownArrowBar: `⤓`,
	DownArrowUpArrow: `⇵`,
	DownBreve: `̑`,
	DownLeftRightVector: `⥐`,
	DownLeftTeeVector: `⥞`,
	DownLeftVector: `↽`,
	DownLeftVectorBar: `⥖`,
	DownRightTeeVector: `⥟`,
	DownRightVector: `⇁`,
	DownRightVectorBar: `⥗`,
	DownTee: `⊤`,
	DownTeeArrow: `↧`,
	Downarrow: `⇓`,
	Dscr: `𝒟`,
	Dstrok: `Đ`,
	ENG: `Ŋ`,
	ETH: `Ð`,
	Eacute: `É`,
	Ecaron: `Ě`,
	Ecirc: `Ê`,
	Ecy: `Э`,
	Edot: `Ė`,
	Efr: `𝔈`,
	Egrave: `È`,
	Element: `∈`,
	Emacr: `Ē`,
	EmptySmallSquare: `◻`,
	EmptyVerySmallSquare: `▫`,
	Eogon: `Ę`,
	Eopf: `𝔼`,
	Epsilon: `Ε`,
	Equal: `⩵`,
	EqualTilde: `≂`,
	Equilibrium: `⇌`,
	Escr: `ℰ`,
	Esim: `⩳`,
	Eta: `Η`,
	Euml: `Ë`,
	Exists: `∃`,
	ExponentialE: `ⅇ`,
	Fcy: `Ф`,
	Ffr: `𝔉`,
	FilledSmallSquare: `◼`,
	FilledVerySmallSquare: `▪`,
	Fopf: `𝔽`,
	ForAll: `∀`,
	Fouriertrf: `ℱ`,
	Fscr: `ℱ`,
	GJcy: `Ѓ`,
	GT: `>`,
	Gamma: `Γ`,
	Gammad: `Ϝ`,
	Gbreve: `Ğ`,
	Gcedil: `Ģ`,
	Gcirc: `Ĝ`,
	Gcy: `Г`,
	Gdot: `Ġ`,
	Gfr: `𝔊`,
	Gg: `⋙`,
	Gopf: `𝔾`,
	GreaterEqual: `≥`,
	GreaterEqualLess: `⋛`,
	GreaterFullEqual: `≧`,
	GreaterGreater: `⪢`,
	GreaterLess: `≷`,
	GreaterSlantEqual: `⩾`,
	GreaterTilde: `≳`,
	Gscr: `𝒢`,
	Gt: `≫`,
	HARDcy: `Ъ`,
	Hacek: `ˇ`,
	Hat: `^`,
	Hcirc: `Ĥ`,
	Hfr: `ℌ`,
	HilbertSpace: `ℋ`,
	Hopf: `ℍ`,
	HorizontalLine: `─`,
	Hscr: `ℋ`,
	Hstrok: `Ħ`,
	HumpDownHump: `≎`,
	HumpEqual: `≏`,
	IEcy: `Е`,
	IJlig: `Ĳ`,
	IOcy: `Ё`,
	Iacute: `Í`,
	Icirc: `Î`,
	Icy: `И`,
	Idot: `İ`,
	Ifr: `ℑ`,
	Igrave: `Ì`,
	Im: `ℑ`,
	Imacr: `Ī`,
	ImaginaryI: `ⅈ`,
	Implies: `⇒`,
	Int: `∬`,
	Integral: `∫`,
	Intersection: `⋂`,
	InvisibleComma: `⁣`,
	InvisibleTimes: `⁢`,
	Iogon: `Į`,
	Iopf: `𝕀`,
	Iota: `Ι`,
	Iscr: `ℐ`,
	Itilde: `Ĩ`,
	Iukcy: `І`,
	Iuml: `Ï`,
	Jcirc: `Ĵ`,
	Jcy: `Й`,
	Jfr: `𝔍`,
	Jopf: `𝕁`,
	Jscr: `𝒥`,
	Jsercy: `Ј`,
	Jukcy: `Є`,
	KHcy: `Х`,
	KJcy: `Ќ`,
	Kappa: `Κ`,
	Kcedil: `Ķ`,
	Kcy: `К`,
	Kfr: `𝔎`,
	Kopf: `𝕂`,
	Kscr: `𝒦`,
	LJcy: `Љ`,
	LT: `<`,
	Lacute: `Ĺ`,
	Lambda: `Λ`,
	Lang: `⟪`,
	Laplacetrf: `ℒ`,
	Larr: `↞`,
	Lcaron: `Ľ`,
	Lcedil: `Ļ`,
	Lcy: `Л`,
	LeftAngleBracket: `⟨`,
	LeftArrow: `←`,
	LeftArrowBar: `⇤`,
	LeftArrowRightArrow: `⇆`,
	LeftCeiling: `⌈`,
	LeftDoubleBracket: `⟦`,
	LeftDownTeeVector: `⥡`,
	LeftDownVector: `⇃`,
	LeftDownVectorBar: `⥙`,
	LeftFloor: `⌊`,
	LeftRightArrow: `↔`,
	LeftRightVector: `⥎`,
	LeftTee: `⊣`,
	LeftTeeArrow: `↤`,
	LeftTeeVector: `⥚`,
	LeftTriangle: `⊲`,
	LeftTriangleBar: `⧏`,
	LeftTriangleEqual: `⊴`,
	LeftUpDownVector: `⥑`,
	LeftUpTeeVector: `⥠`,
	LeftUpVector: `↿`,
	LeftUpVectorBar: `⥘`,
	LeftVector: `↼`,
	LeftVectorBar: `⥒`,
	Leftarrow: `⇐`,
	Leftrightarrow: `⇔`,
	LessEqualGreater: `⋚`,
	LessFullEqual: `≦`,
	LessGreater: `≶`,
	LessLess: `⪡`,
	LessSlantEqual: `⩽`,
	LessTilde: `≲`,
	Lfr: `𝔏`,
	Ll: `⋘`,
	Lleftarrow: `⇚`,
	Lmidot: `Ŀ`,
	LongLeftArrow: `⟵`,
	LongLeftRightArrow: `⟷`,
	LongRightArrow: `⟶`,
	Longleftarrow: `⟸`,
	Longleftrightarrow: `⟺`,
	Longrightarrow: `⟹`,
	Lopf: `𝕃`,
	LowerLeftArrow: `↙`,
	LowerRightArrow: `↘`,
	Lscr: `ℒ`,
	Lsh: `↰`,
	Lstrok: `Ł`,
	Lt: `≪`,
	Map: `⤅`,
	Mcy: `М`,
	MediumSpace: ` `,
	Mellintrf: `ℳ`,
	Mfr: `𝔐`,
	MinusPlus: `∓`,
	Mopf: `𝕄`,
	Mscr: `ℳ`,
	Mu: `Μ`,
	NJcy: `Њ`,
	Nacute: `Ń`,
	Ncaron: `Ň`,
	Ncedil: `Ņ`,
	Ncy: `Н`,
	NegativeMediumSpace: `​`,
	NegativeThickSpace: `​`,
	NegativeThinSpace: `​`,
	NegativeVeryThinSpace: `​`,
	NestedGreaterGreater: `≫`,
	NestedLessLess: `≪`,
	NewLine: `
`,
	Nfr: `𝔑`,
	NoBreak: `⁠`,
	NonBreakingSpace: `\xA0`,
	Nopf: `ℕ`,
	Not: `⫬`,
	NotCongruent: `≢`,
	NotCupCap: `≭`,
	NotDoubleVerticalBar: `∦`,
	NotElement: `∉`,
	NotEqual: `≠`,
	NotEqualTilde: `≂̸`,
	NotExists: `∄`,
	NotGreater: `≯`,
	NotGreaterEqual: `≱`,
	NotGreaterFullEqual: `≧̸`,
	NotGreaterGreater: `≫̸`,
	NotGreaterLess: `≹`,
	NotGreaterSlantEqual: `⩾̸`,
	NotGreaterTilde: `≵`,
	NotHumpDownHump: `≎̸`,
	NotHumpEqual: `≏̸`,
	NotLeftTriangle: `⋪`,
	NotLeftTriangleBar: `⧏̸`,
	NotLeftTriangleEqual: `⋬`,
	NotLess: `≮`,
	NotLessEqual: `≰`,
	NotLessGreater: `≸`,
	NotLessLess: `≪̸`,
	NotLessSlantEqual: `⩽̸`,
	NotLessTilde: `≴`,
	NotNestedGreaterGreater: `⪢̸`,
	NotNestedLessLess: `⪡̸`,
	NotPrecedes: `⊀`,
	NotPrecedesEqual: `⪯̸`,
	NotPrecedesSlantEqual: `⋠`,
	NotReverseElement: `∌`,
	NotRightTriangle: `⋫`,
	NotRightTriangleBar: `⧐̸`,
	NotRightTriangleEqual: `⋭`,
	NotSquareSubset: `⊏̸`,
	NotSquareSubsetEqual: `⋢`,
	NotSquareSuperset: `⊐̸`,
	NotSquareSupersetEqual: `⋣`,
	NotSubset: `⊂⃒`,
	NotSubsetEqual: `⊈`,
	NotSucceeds: `⊁`,
	NotSucceedsEqual: `⪰̸`,
	NotSucceedsSlantEqual: `⋡`,
	NotSucceedsTilde: `≿̸`,
	NotSuperset: `⊃⃒`,
	NotSupersetEqual: `⊉`,
	NotTilde: `≁`,
	NotTildeEqual: `≄`,
	NotTildeFullEqual: `≇`,
	NotTildeTilde: `≉`,
	NotVerticalBar: `∤`,
	Nscr: `𝒩`,
	Ntilde: `Ñ`,
	Nu: `Ν`,
	OElig: `Œ`,
	Oacute: `Ó`,
	Ocirc: `Ô`,
	Ocy: `О`,
	Odblac: `Ő`,
	Ofr: `𝔒`,
	Ograve: `Ò`,
	Omacr: `Ō`,
	Omega: `Ω`,
	Omicron: `Ο`,
	Oopf: `𝕆`,
	OpenCurlyDoubleQuote: `“`,
	OpenCurlyQuote: `‘`,
	Or: `⩔`,
	Oscr: `𝒪`,
	Oslash: `Ø`,
	Otilde: `Õ`,
	Otimes: `⨷`,
	Ouml: `Ö`,
	OverBar: `‾`,
	OverBrace: `⏞`,
	OverBracket: `⎴`,
	OverParenthesis: `⏜`,
	PartialD: `∂`,
	Pcy: `П`,
	Pfr: `𝔓`,
	Phi: `Φ`,
	Pi: `Π`,
	PlusMinus: `±`,
	Poincareplane: `ℌ`,
	Popf: `ℙ`,
	Pr: `⪻`,
	Precedes: `≺`,
	PrecedesEqual: `⪯`,
	PrecedesSlantEqual: `≼`,
	PrecedesTilde: `≾`,
	Prime: `″`,
	Product: `∏`,
	Proportion: `∷`,
	Proportional: `∝`,
	Pscr: `𝒫`,
	Psi: `Ψ`,
	QUOT: `"`,
	Qfr: `𝔔`,
	Qopf: `ℚ`,
	Qscr: `𝒬`,
	RBarr: `⤐`,
	REG: `®`,
	Racute: `Ŕ`,
	Rang: `⟫`,
	Rarr: `↠`,
	Rarrtl: `⤖`,
	Rcaron: `Ř`,
	Rcedil: `Ŗ`,
	Rcy: `Р`,
	Re: `ℜ`,
	ReverseElement: `∋`,
	ReverseEquilibrium: `⇋`,
	ReverseUpEquilibrium: `⥯`,
	Rfr: `ℜ`,
	Rho: `Ρ`,
	RightAngleBracket: `⟩`,
	RightArrow: `→`,
	RightArrowBar: `⇥`,
	RightArrowLeftArrow: `⇄`,
	RightCeiling: `⌉`,
	RightDoubleBracket: `⟧`,
	RightDownTeeVector: `⥝`,
	RightDownVector: `⇂`,
	RightDownVectorBar: `⥕`,
	RightFloor: `⌋`,
	RightTee: `⊢`,
	RightTeeArrow: `↦`,
	RightTeeVector: `⥛`,
	RightTriangle: `⊳`,
	RightTriangleBar: `⧐`,
	RightTriangleEqual: `⊵`,
	RightUpDownVector: `⥏`,
	RightUpTeeVector: `⥜`,
	RightUpVector: `↾`,
	RightUpVectorBar: `⥔`,
	RightVector: `⇀`,
	RightVectorBar: `⥓`,
	Rightarrow: `⇒`,
	Ropf: `ℝ`,
	RoundImplies: `⥰`,
	Rrightarrow: `⇛`,
	Rscr: `ℛ`,
	Rsh: `↱`,
	RuleDelayed: `⧴`,
	SHCHcy: `Щ`,
	SHcy: `Ш`,
	SOFTcy: `Ь`,
	Sacute: `Ś`,
	Sc: `⪼`,
	Scaron: `Š`,
	Scedil: `Ş`,
	Scirc: `Ŝ`,
	Scy: `С`,
	Sfr: `𝔖`,
	ShortDownArrow: `↓`,
	ShortLeftArrow: `←`,
	ShortRightArrow: `→`,
	ShortUpArrow: `↑`,
	Sigma: `Σ`,
	SmallCircle: `∘`,
	Sopf: `𝕊`,
	Sqrt: `√`,
	Square: `□`,
	SquareIntersection: `⊓`,
	SquareSubset: `⊏`,
	SquareSubsetEqual: `⊑`,
	SquareSuperset: `⊐`,
	SquareSupersetEqual: `⊒`,
	SquareUnion: `⊔`,
	Sscr: `𝒮`,
	Star: `⋆`,
	Sub: `⋐`,
	Subset: `⋐`,
	SubsetEqual: `⊆`,
	Succeeds: `≻`,
	SucceedsEqual: `⪰`,
	SucceedsSlantEqual: `≽`,
	SucceedsTilde: `≿`,
	SuchThat: `∋`,
	Sum: `∑`,
	Sup: `⋑`,
	Superset: `⊃`,
	SupersetEqual: `⊇`,
	Supset: `⋑`,
	THORN: `Þ`,
	TRADE: `™`,
	TSHcy: `Ћ`,
	TScy: `Ц`,
	Tab: `	`,
	Tau: `Τ`,
	Tcaron: `Ť`,
	Tcedil: `Ţ`,
	Tcy: `Т`,
	Tfr: `𝔗`,
	Therefore: `∴`,
	Theta: `Θ`,
	ThickSpace: `  `,
	ThinSpace: ` `,
	Tilde: `∼`,
	TildeEqual: `≃`,
	TildeFullEqual: `≅`,
	TildeTilde: `≈`,
	Topf: `𝕋`,
	TripleDot: `⃛`,
	Tscr: `𝒯`,
	Tstrok: `Ŧ`,
	Uacute: `Ú`,
	Uarr: `↟`,
	Uarrocir: `⥉`,
	Ubrcy: `Ў`,
	Ubreve: `Ŭ`,
	Ucirc: `Û`,
	Ucy: `У`,
	Udblac: `Ű`,
	Ufr: `𝔘`,
	Ugrave: `Ù`,
	Umacr: `Ū`,
	UnderBar: `_`,
	UnderBrace: `⏟`,
	UnderBracket: `⎵`,
	UnderParenthesis: `⏝`,
	Union: `⋃`,
	UnionPlus: `⊎`,
	Uogon: `Ų`,
	Uopf: `𝕌`,
	UpArrow: `↑`,
	UpArrowBar: `⤒`,
	UpArrowDownArrow: `⇅`,
	UpDownArrow: `↕`,
	UpEquilibrium: `⥮`,
	UpTee: `⊥`,
	UpTeeArrow: `↥`,
	Uparrow: `⇑`,
	Updownarrow: `⇕`,
	UpperLeftArrow: `↖`,
	UpperRightArrow: `↗`,
	Upsi: `ϒ`,
	Upsilon: `Υ`,
	Uring: `Ů`,
	Uscr: `𝒰`,
	Utilde: `Ũ`,
	Uuml: `Ü`,
	VDash: `⊫`,
	Vbar: `⫫`,
	Vcy: `В`,
	Vdash: `⊩`,
	Vdashl: `⫦`,
	Vee: `⋁`,
	Verbar: `‖`,
	Vert: `‖`,
	VerticalBar: `∣`,
	VerticalLine: `|`,
	VerticalSeparator: `❘`,
	VerticalTilde: `≀`,
	VeryThinSpace: ` `,
	Vfr: `𝔙`,
	Vopf: `𝕍`,
	Vscr: `𝒱`,
	Vvdash: `⊪`,
	Wcirc: `Ŵ`,
	Wedge: `⋀`,
	Wfr: `𝔚`,
	Wopf: `𝕎`,
	Wscr: `𝒲`,
	Xfr: `𝔛`,
	Xi: `Ξ`,
	Xopf: `𝕏`,
	Xscr: `𝒳`,
	YAcy: `Я`,
	YIcy: `Ї`,
	YUcy: `Ю`,
	Yacute: `Ý`,
	Ycirc: `Ŷ`,
	Ycy: `Ы`,
	Yfr: `𝔜`,
	Yopf: `𝕐`,
	Yscr: `𝒴`,
	Yuml: `Ÿ`,
	ZHcy: `Ж`,
	Zacute: `Ź`,
	Zcaron: `Ž`,
	Zcy: `З`,
	Zdot: `Ż`,
	ZeroWidthSpace: `​`,
	Zeta: `Ζ`,
	Zfr: `ℨ`,
	Zopf: `ℤ`,
	Zscr: `𝒵`,
	aacute: `á`,
	abreve: `ă`,
	ac: `∾`,
	acE: `∾̳`,
	acd: `∿`,
	acirc: `â`,
	acute: `´`,
	acy: `а`,
	aelig: `æ`,
	af: `⁡`,
	afr: `𝔞`,
	agrave: `à`,
	alefsym: `ℵ`,
	aleph: `ℵ`,
	alpha: `α`,
	amacr: `ā`,
	amalg: `⨿`,
	amp: `&`,
	and: `∧`,
	andand: `⩕`,
	andd: `⩜`,
	andslope: `⩘`,
	andv: `⩚`,
	ang: `∠`,
	ange: `⦤`,
	angle: `∠`,
	angmsd: `∡`,
	angmsdaa: `⦨`,
	angmsdab: `⦩`,
	angmsdac: `⦪`,
	angmsdad: `⦫`,
	angmsdae: `⦬`,
	angmsdaf: `⦭`,
	angmsdag: `⦮`,
	angmsdah: `⦯`,
	angrt: `∟`,
	angrtvb: `⊾`,
	angrtvbd: `⦝`,
	angsph: `∢`,
	angst: `Å`,
	angzarr: `⍼`,
	aogon: `ą`,
	aopf: `𝕒`,
	ap: `≈`,
	apE: `⩰`,
	apacir: `⩯`,
	ape: `≊`,
	apid: `≋`,
	apos: `'`,
	approx: `≈`,
	approxeq: `≊`,
	aring: `å`,
	ascr: `𝒶`,
	ast: `*`,
	asymp: `≈`,
	asympeq: `≍`,
	atilde: `ã`,
	auml: `ä`,
	awconint: `∳`,
	awint: `⨑`,
	bNot: `⫭`,
	backcong: `≌`,
	backepsilon: `϶`,
	backprime: `‵`,
	backsim: `∽`,
	backsimeq: `⋍`,
	barvee: `⊽`,
	barwed: `⌅`,
	barwedge: `⌅`,
	bbrk: `⎵`,
	bbrktbrk: `⎶`,
	bcong: `≌`,
	bcy: `б`,
	bdquo: `„`,
	becaus: `∵`,
	because: `∵`,
	bemptyv: `⦰`,
	bepsi: `϶`,
	bernou: `ℬ`,
	beta: `β`,
	beth: `ℶ`,
	between: `≬`,
	bfr: `𝔟`,
	bigcap: `⋂`,
	bigcirc: `◯`,
	bigcup: `⋃`,
	bigodot: `⨀`,
	bigoplus: `⨁`,
	bigotimes: `⨂`,
	bigsqcup: `⨆`,
	bigstar: `★`,
	bigtriangledown: `▽`,
	bigtriangleup: `△`,
	biguplus: `⨄`,
	bigvee: `⋁`,
	bigwedge: `⋀`,
	bkarow: `⤍`,
	blacklozenge: `⧫`,
	blacksquare: `▪`,
	blacktriangle: `▴`,
	blacktriangledown: `▾`,
	blacktriangleleft: `◂`,
	blacktriangleright: `▸`,
	blank: `␣`,
	blk12: `▒`,
	blk14: `░`,
	blk34: `▓`,
	block: `█`,
	bne: `=⃥`,
	bnequiv: `≡⃥`,
	bnot: `⌐`,
	bopf: `𝕓`,
	bot: `⊥`,
	bottom: `⊥`,
	bowtie: `⋈`,
	boxDL: `╗`,
	boxDR: `╔`,
	boxDl: `╖`,
	boxDr: `╓`,
	boxH: `═`,
	boxHD: `╦`,
	boxHU: `╩`,
	boxHd: `╤`,
	boxHu: `╧`,
	boxUL: `╝`,
	boxUR: `╚`,
	boxUl: `╜`,
	boxUr: `╙`,
	boxV: `║`,
	boxVH: `╬`,
	boxVL: `╣`,
	boxVR: `╠`,
	boxVh: `╫`,
	boxVl: `╢`,
	boxVr: `╟`,
	boxbox: `⧉`,
	boxdL: `╕`,
	boxdR: `╒`,
	boxdl: `┐`,
	boxdr: `┌`,
	boxh: `─`,
	boxhD: `╥`,
	boxhU: `╨`,
	boxhd: `┬`,
	boxhu: `┴`,
	boxminus: `⊟`,
	boxplus: `⊞`,
	boxtimes: `⊠`,
	boxuL: `╛`,
	boxuR: `╘`,
	boxul: `┘`,
	boxur: `└`,
	boxv: `│`,
	boxvH: `╪`,
	boxvL: `╡`,
	boxvR: `╞`,
	boxvh: `┼`,
	boxvl: `┤`,
	boxvr: `├`,
	bprime: `‵`,
	breve: `˘`,
	brvbar: `¦`,
	bscr: `𝒷`,
	bsemi: `⁏`,
	bsim: `∽`,
	bsime: `⋍`,
	bsol: `\\`,
	bsolb: `⧅`,
	bsolhsub: `⟈`,
	bull: `•`,
	bullet: `•`,
	bump: `≎`,
	bumpE: `⪮`,
	bumpe: `≏`,
	bumpeq: `≏`,
	cacute: `ć`,
	cap: `∩`,
	capand: `⩄`,
	capbrcup: `⩉`,
	capcap: `⩋`,
	capcup: `⩇`,
	capdot: `⩀`,
	caps: `∩︀`,
	caret: `⁁`,
	caron: `ˇ`,
	ccaps: `⩍`,
	ccaron: `č`,
	ccedil: `ç`,
	ccirc: `ĉ`,
	ccups: `⩌`,
	ccupssm: `⩐`,
	cdot: `ċ`,
	cedil: `¸`,
	cemptyv: `⦲`,
	cent: `¢`,
	centerdot: `·`,
	cfr: `𝔠`,
	chcy: `ч`,
	check: `✓`,
	checkmark: `✓`,
	chi: `χ`,
	cir: `○`,
	cirE: `⧃`,
	circ: `ˆ`,
	circeq: `≗`,
	circlearrowleft: `↺`,
	circlearrowright: `↻`,
	circledR: `®`,
	circledS: `Ⓢ`,
	circledast: `⊛`,
	circledcirc: `⊚`,
	circleddash: `⊝`,
	cire: `≗`,
	cirfnint: `⨐`,
	cirmid: `⫯`,
	cirscir: `⧂`,
	clubs: `♣`,
	clubsuit: `♣`,
	colon: `:`,
	colone: `≔`,
	coloneq: `≔`,
	comma: `,`,
	commat: `@`,
	comp: `∁`,
	compfn: `∘`,
	complement: `∁`,
	complexes: `ℂ`,
	cong: `≅`,
	congdot: `⩭`,
	conint: `∮`,
	copf: `𝕔`,
	coprod: `∐`,
	copy: `©`,
	copysr: `℗`,
	crarr: `↵`,
	cross: `✗`,
	cscr: `𝒸`,
	csub: `⫏`,
	csube: `⫑`,
	csup: `⫐`,
	csupe: `⫒`,
	ctdot: `⋯`,
	cudarrl: `⤸`,
	cudarrr: `⤵`,
	cuepr: `⋞`,
	cuesc: `⋟`,
	cularr: `↶`,
	cularrp: `⤽`,
	cup: `∪`,
	cupbrcap: `⩈`,
	cupcap: `⩆`,
	cupcup: `⩊`,
	cupdot: `⊍`,
	cupor: `⩅`,
	cups: `∪︀`,
	curarr: `↷`,
	curarrm: `⤼`,
	curlyeqprec: `⋞`,
	curlyeqsucc: `⋟`,
	curlyvee: `⋎`,
	curlywedge: `⋏`,
	curren: `¤`,
	curvearrowleft: `↶`,
	curvearrowright: `↷`,
	cuvee: `⋎`,
	cuwed: `⋏`,
	cwconint: `∲`,
	cwint: `∱`,
	cylcty: `⌭`,
	dArr: `⇓`,
	dHar: `⥥`,
	dagger: `†`,
	daleth: `ℸ`,
	darr: `↓`,
	dash: `‐`,
	dashv: `⊣`,
	dbkarow: `⤏`,
	dblac: `˝`,
	dcaron: `ď`,
	dcy: `д`,
	dd: `ⅆ`,
	ddagger: `‡`,
	ddarr: `⇊`,
	ddotseq: `⩷`,
	deg: `°`,
	delta: `δ`,
	demptyv: `⦱`,
	dfisht: `⥿`,
	dfr: `𝔡`,
	dharl: `⇃`,
	dharr: `⇂`,
	diam: `⋄`,
	diamond: `⋄`,
	diamondsuit: `♦`,
	diams: `♦`,
	die: `¨`,
	digamma: `ϝ`,
	disin: `⋲`,
	div: `÷`,
	divide: `÷`,
	divideontimes: `⋇`,
	divonx: `⋇`,
	djcy: `ђ`,
	dlcorn: `⌞`,
	dlcrop: `⌍`,
	dollar: `$`,
	dopf: `𝕕`,
	dot: `˙`,
	doteq: `≐`,
	doteqdot: `≑`,
	dotminus: `∸`,
	dotplus: `∔`,
	dotsquare: `⊡`,
	doublebarwedge: `⌆`,
	downarrow: `↓`,
	downdownarrows: `⇊`,
	downharpoonleft: `⇃`,
	downharpoonright: `⇂`,
	drbkarow: `⤐`,
	drcorn: `⌟`,
	drcrop: `⌌`,
	dscr: `𝒹`,
	dscy: `ѕ`,
	dsol: `⧶`,
	dstrok: `đ`,
	dtdot: `⋱`,
	dtri: `▿`,
	dtrif: `▾`,
	duarr: `⇵`,
	duhar: `⥯`,
	dwangle: `⦦`,
	dzcy: `џ`,
	dzigrarr: `⟿`,
	eDDot: `⩷`,
	eDot: `≑`,
	eacute: `é`,
	easter: `⩮`,
	ecaron: `ě`,
	ecir: `≖`,
	ecirc: `ê`,
	ecolon: `≕`,
	ecy: `э`,
	edot: `ė`,
	ee: `ⅇ`,
	efDot: `≒`,
	efr: `𝔢`,
	eg: `⪚`,
	egrave: `è`,
	egs: `⪖`,
	egsdot: `⪘`,
	el: `⪙`,
	elinters: `⏧`,
	ell: `ℓ`,
	els: `⪕`,
	elsdot: `⪗`,
	emacr: `ē`,
	empty: `∅`,
	emptyset: `∅`,
	emptyv: `∅`,
	emsp13: ` `,
	emsp14: ` `,
	emsp: ` `,
	eng: `ŋ`,
	ensp: ` `,
	eogon: `ę`,
	eopf: `𝕖`,
	epar: `⋕`,
	eparsl: `⧣`,
	eplus: `⩱`,
	epsi: `ε`,
	epsilon: `ε`,
	epsiv: `ϵ`,
	eqcirc: `≖`,
	eqcolon: `≕`,
	eqsim: `≂`,
	eqslantgtr: `⪖`,
	eqslantless: `⪕`,
	equals: `=`,
	equest: `≟`,
	equiv: `≡`,
	equivDD: `⩸`,
	eqvparsl: `⧥`,
	erDot: `≓`,
	erarr: `⥱`,
	escr: `ℯ`,
	esdot: `≐`,
	esim: `≂`,
	eta: `η`,
	eth: `ð`,
	euml: `ë`,
	euro: `€`,
	excl: `!`,
	exist: `∃`,
	expectation: `ℰ`,
	exponentiale: `ⅇ`,
	fallingdotseq: `≒`,
	fcy: `ф`,
	female: `♀`,
	ffilig: `ﬃ`,
	fflig: `ﬀ`,
	ffllig: `ﬄ`,
	ffr: `𝔣`,
	filig: `ﬁ`,
	fjlig: `fj`,
	flat: `♭`,
	fllig: `ﬂ`,
	fltns: `▱`,
	fnof: `ƒ`,
	fopf: `𝕗`,
	forall: `∀`,
	fork: `⋔`,
	forkv: `⫙`,
	fpartint: `⨍`,
	frac12: `½`,
	frac13: `⅓`,
	frac14: `¼`,
	frac15: `⅕`,
	frac16: `⅙`,
	frac18: `⅛`,
	frac23: `⅔`,
	frac25: `⅖`,
	frac34: `¾`,
	frac35: `⅗`,
	frac38: `⅜`,
	frac45: `⅘`,
	frac56: `⅚`,
	frac58: `⅝`,
	frac78: `⅞`,
	frasl: `⁄`,
	frown: `⌢`,
	fscr: `𝒻`,
	gE: `≧`,
	gEl: `⪌`,
	gacute: `ǵ`,
	gamma: `γ`,
	gammad: `ϝ`,
	gap: `⪆`,
	gbreve: `ğ`,
	gcirc: `ĝ`,
	gcy: `г`,
	gdot: `ġ`,
	ge: `≥`,
	gel: `⋛`,
	geq: `≥`,
	geqq: `≧`,
	geqslant: `⩾`,
	ges: `⩾`,
	gescc: `⪩`,
	gesdot: `⪀`,
	gesdoto: `⪂`,
	gesdotol: `⪄`,
	gesl: `⋛︀`,
	gesles: `⪔`,
	gfr: `𝔤`,
	gg: `≫`,
	ggg: `⋙`,
	gimel: `ℷ`,
	gjcy: `ѓ`,
	gl: `≷`,
	glE: `⪒`,
	gla: `⪥`,
	glj: `⪤`,
	gnE: `≩`,
	gnap: `⪊`,
	gnapprox: `⪊`,
	gne: `⪈`,
	gneq: `⪈`,
	gneqq: `≩`,
	gnsim: `⋧`,
	gopf: `𝕘`,
	grave: "`",
	gscr: `ℊ`,
	gsim: `≳`,
	gsime: `⪎`,
	gsiml: `⪐`,
	gt: `>`,
	gtcc: `⪧`,
	gtcir: `⩺`,
	gtdot: `⋗`,
	gtlPar: `⦕`,
	gtquest: `⩼`,
	gtrapprox: `⪆`,
	gtrarr: `⥸`,
	gtrdot: `⋗`,
	gtreqless: `⋛`,
	gtreqqless: `⪌`,
	gtrless: `≷`,
	gtrsim: `≳`,
	gvertneqq: `≩︀`,
	gvnE: `≩︀`,
	hArr: `⇔`,
	hairsp: ` `,
	half: `½`,
	hamilt: `ℋ`,
	hardcy: `ъ`,
	harr: `↔`,
	harrcir: `⥈`,
	harrw: `↭`,
	hbar: `ℏ`,
	hcirc: `ĥ`,
	hearts: `♥`,
	heartsuit: `♥`,
	hellip: `…`,
	hercon: `⊹`,
	hfr: `𝔥`,
	hksearow: `⤥`,
	hkswarow: `⤦`,
	hoarr: `⇿`,
	homtht: `∻`,
	hookleftarrow: `↩`,
	hookrightarrow: `↪`,
	hopf: `𝕙`,
	horbar: `―`,
	hscr: `𝒽`,
	hslash: `ℏ`,
	hstrok: `ħ`,
	hybull: `⁃`,
	hyphen: `‐`,
	iacute: `í`,
	ic: `⁣`,
	icirc: `î`,
	icy: `и`,
	iecy: `е`,
	iexcl: `¡`,
	iff: `⇔`,
	ifr: `𝔦`,
	igrave: `ì`,
	ii: `ⅈ`,
	iiiint: `⨌`,
	iiint: `∭`,
	iinfin: `⧜`,
	iiota: `℩`,
	ijlig: `ĳ`,
	imacr: `ī`,
	image: `ℑ`,
	imagline: `ℐ`,
	imagpart: `ℑ`,
	imath: `ı`,
	imof: `⊷`,
	imped: `Ƶ`,
	in: `∈`,
	incare: `℅`,
	infin: `∞`,
	infintie: `⧝`,
	inodot: `ı`,
	int: `∫`,
	intcal: `⊺`,
	integers: `ℤ`,
	intercal: `⊺`,
	intlarhk: `⨗`,
	intprod: `⨼`,
	iocy: `ё`,
	iogon: `į`,
	iopf: `𝕚`,
	iota: `ι`,
	iprod: `⨼`,
	iquest: `¿`,
	iscr: `𝒾`,
	isin: `∈`,
	isinE: `⋹`,
	isindot: `⋵`,
	isins: `⋴`,
	isinsv: `⋳`,
	isinv: `∈`,
	it: `⁢`,
	itilde: `ĩ`,
	iukcy: `і`,
	iuml: `ï`,
	jcirc: `ĵ`,
	jcy: `й`,
	jfr: `𝔧`,
	jmath: `ȷ`,
	jopf: `𝕛`,
	jscr: `𝒿`,
	jsercy: `ј`,
	jukcy: `є`,
	kappa: `κ`,
	kappav: `ϰ`,
	kcedil: `ķ`,
	kcy: `к`,
	kfr: `𝔨`,
	kgreen: `ĸ`,
	khcy: `х`,
	kjcy: `ќ`,
	kopf: `𝕜`,
	kscr: `𝓀`,
	lAarr: `⇚`,
	lArr: `⇐`,
	lAtail: `⤛`,
	lBarr: `⤎`,
	lE: `≦`,
	lEg: `⪋`,
	lHar: `⥢`,
	lacute: `ĺ`,
	laemptyv: `⦴`,
	lagran: `ℒ`,
	lambda: `λ`,
	lang: `⟨`,
	langd: `⦑`,
	langle: `⟨`,
	lap: `⪅`,
	laquo: `«`,
	larr: `←`,
	larrb: `⇤`,
	larrbfs: `⤟`,
	larrfs: `⤝`,
	larrhk: `↩`,
	larrlp: `↫`,
	larrpl: `⤹`,
	larrsim: `⥳`,
	larrtl: `↢`,
	lat: `⪫`,
	latail: `⤙`,
	late: `⪭`,
	lates: `⪭︀`,
	lbarr: `⤌`,
	lbbrk: `❲`,
	lbrace: `{`,
	lbrack: `[`,
	lbrke: `⦋`,
	lbrksld: `⦏`,
	lbrkslu: `⦍`,
	lcaron: `ľ`,
	lcedil: `ļ`,
	lceil: `⌈`,
	lcub: `{`,
	lcy: `л`,
	ldca: `⤶`,
	ldquo: `“`,
	ldquor: `„`,
	ldrdhar: `⥧`,
	ldrushar: `⥋`,
	ldsh: `↲`,
	le: `≤`,
	leftarrow: `←`,
	leftarrowtail: `↢`,
	leftharpoondown: `↽`,
	leftharpoonup: `↼`,
	leftleftarrows: `⇇`,
	leftrightarrow: `↔`,
	leftrightarrows: `⇆`,
	leftrightharpoons: `⇋`,
	leftrightsquigarrow: `↭`,
	leftthreetimes: `⋋`,
	leg: `⋚`,
	leq: `≤`,
	leqq: `≦`,
	leqslant: `⩽`,
	les: `⩽`,
	lescc: `⪨`,
	lesdot: `⩿`,
	lesdoto: `⪁`,
	lesdotor: `⪃`,
	lesg: `⋚︀`,
	lesges: `⪓`,
	lessapprox: `⪅`,
	lessdot: `⋖`,
	lesseqgtr: `⋚`,
	lesseqqgtr: `⪋`,
	lessgtr: `≶`,
	lesssim: `≲`,
	lfisht: `⥼`,
	lfloor: `⌊`,
	lfr: `𝔩`,
	lg: `≶`,
	lgE: `⪑`,
	lhard: `↽`,
	lharu: `↼`,
	lharul: `⥪`,
	lhblk: `▄`,
	ljcy: `љ`,
	ll: `≪`,
	llarr: `⇇`,
	llcorner: `⌞`,
	llhard: `⥫`,
	lltri: `◺`,
	lmidot: `ŀ`,
	lmoust: `⎰`,
	lmoustache: `⎰`,
	lnE: `≨`,
	lnap: `⪉`,
	lnapprox: `⪉`,
	lne: `⪇`,
	lneq: `⪇`,
	lneqq: `≨`,
	lnsim: `⋦`,
	loang: `⟬`,
	loarr: `⇽`,
	lobrk: `⟦`,
	longleftarrow: `⟵`,
	longleftrightarrow: `⟷`,
	longmapsto: `⟼`,
	longrightarrow: `⟶`,
	looparrowleft: `↫`,
	looparrowright: `↬`,
	lopar: `⦅`,
	lopf: `𝕝`,
	loplus: `⨭`,
	lotimes: `⨴`,
	lowast: `∗`,
	lowbar: `_`,
	loz: `◊`,
	lozenge: `◊`,
	lozf: `⧫`,
	lpar: `(`,
	lparlt: `⦓`,
	lrarr: `⇆`,
	lrcorner: `⌟`,
	lrhar: `⇋`,
	lrhard: `⥭`,
	lrm: `‎`,
	lrtri: `⊿`,
	lsaquo: `‹`,
	lscr: `𝓁`,
	lsh: `↰`,
	lsim: `≲`,
	lsime: `⪍`,
	lsimg: `⪏`,
	lsqb: `[`,
	lsquo: `‘`,
	lsquor: `‚`,
	lstrok: `ł`,
	lt: `<`,
	ltcc: `⪦`,
	ltcir: `⩹`,
	ltdot: `⋖`,
	lthree: `⋋`,
	ltimes: `⋉`,
	ltlarr: `⥶`,
	ltquest: `⩻`,
	ltrPar: `⦖`,
	ltri: `◃`,
	ltrie: `⊴`,
	ltrif: `◂`,
	lurdshar: `⥊`,
	luruhar: `⥦`,
	lvertneqq: `≨︀`,
	lvnE: `≨︀`,
	mDDot: `∺`,
	macr: `¯`,
	male: `♂`,
	malt: `✠`,
	maltese: `✠`,
	map: `↦`,
	mapsto: `↦`,
	mapstodown: `↧`,
	mapstoleft: `↤`,
	mapstoup: `↥`,
	marker: `▮`,
	mcomma: `⨩`,
	mcy: `м`,
	mdash: `—`,
	measuredangle: `∡`,
	mfr: `𝔪`,
	mho: `℧`,
	micro: `µ`,
	mid: `∣`,
	midast: `*`,
	midcir: `⫰`,
	middot: `·`,
	minus: `−`,
	minusb: `⊟`,
	minusd: `∸`,
	minusdu: `⨪`,
	mlcp: `⫛`,
	mldr: `…`,
	mnplus: `∓`,
	models: `⊧`,
	mopf: `𝕞`,
	mp: `∓`,
	mscr: `𝓂`,
	mstpos: `∾`,
	mu: `μ`,
	multimap: `⊸`,
	mumap: `⊸`,
	nGg: `⋙̸`,
	nGt: `≫⃒`,
	nGtv: `≫̸`,
	nLeftarrow: `⇍`,
	nLeftrightarrow: `⇎`,
	nLl: `⋘̸`,
	nLt: `≪⃒`,
	nLtv: `≪̸`,
	nRightarrow: `⇏`,
	nVDash: `⊯`,
	nVdash: `⊮`,
	nabla: `∇`,
	nacute: `ń`,
	nang: `∠⃒`,
	nap: `≉`,
	napE: `⩰̸`,
	napid: `≋̸`,
	napos: `ŉ`,
	napprox: `≉`,
	natur: `♮`,
	natural: `♮`,
	naturals: `ℕ`,
	nbsp: `\xA0`,
	nbump: `≎̸`,
	nbumpe: `≏̸`,
	ncap: `⩃`,
	ncaron: `ň`,
	ncedil: `ņ`,
	ncong: `≇`,
	ncongdot: `⩭̸`,
	ncup: `⩂`,
	ncy: `н`,
	ndash: `–`,
	ne: `≠`,
	neArr: `⇗`,
	nearhk: `⤤`,
	nearr: `↗`,
	nearrow: `↗`,
	nedot: `≐̸`,
	nequiv: `≢`,
	nesear: `⤨`,
	nesim: `≂̸`,
	nexist: `∄`,
	nexists: `∄`,
	nfr: `𝔫`,
	ngE: `≧̸`,
	nge: `≱`,
	ngeq: `≱`,
	ngeqq: `≧̸`,
	ngeqslant: `⩾̸`,
	nges: `⩾̸`,
	ngsim: `≵`,
	ngt: `≯`,
	ngtr: `≯`,
	nhArr: `⇎`,
	nharr: `↮`,
	nhpar: `⫲`,
	ni: `∋`,
	nis: `⋼`,
	nisd: `⋺`,
	niv: `∋`,
	njcy: `њ`,
	nlArr: `⇍`,
	nlE: `≦̸`,
	nlarr: `↚`,
	nldr: `‥`,
	nle: `≰`,
	nleftarrow: `↚`,
	nleftrightarrow: `↮`,
	nleq: `≰`,
	nleqq: `≦̸`,
	nleqslant: `⩽̸`,
	nles: `⩽̸`,
	nless: `≮`,
	nlsim: `≴`,
	nlt: `≮`,
	nltri: `⋪`,
	nltrie: `⋬`,
	nmid: `∤`,
	nopf: `𝕟`,
	not: `¬`,
	notin: `∉`,
	notinE: `⋹̸`,
	notindot: `⋵̸`,
	notinva: `∉`,
	notinvb: `⋷`,
	notinvc: `⋶`,
	notni: `∌`,
	notniva: `∌`,
	notnivb: `⋾`,
	notnivc: `⋽`,
	npar: `∦`,
	nparallel: `∦`,
	nparsl: `⫽⃥`,
	npart: `∂̸`,
	npolint: `⨔`,
	npr: `⊀`,
	nprcue: `⋠`,
	npre: `⪯̸`,
	nprec: `⊀`,
	npreceq: `⪯̸`,
	nrArr: `⇏`,
	nrarr: `↛`,
	nrarrc: `⤳̸`,
	nrarrw: `↝̸`,
	nrightarrow: `↛`,
	nrtri: `⋫`,
	nrtrie: `⋭`,
	nsc: `⊁`,
	nsccue: `⋡`,
	nsce: `⪰̸`,
	nscr: `𝓃`,
	nshortmid: `∤`,
	nshortparallel: `∦`,
	nsim: `≁`,
	nsime: `≄`,
	nsimeq: `≄`,
	nsmid: `∤`,
	nspar: `∦`,
	nsqsube: `⋢`,
	nsqsupe: `⋣`,
	nsub: `⊄`,
	nsubE: `⫅̸`,
	nsube: `⊈`,
	nsubset: `⊂⃒`,
	nsubseteq: `⊈`,
	nsubseteqq: `⫅̸`,
	nsucc: `⊁`,
	nsucceq: `⪰̸`,
	nsup: `⊅`,
	nsupE: `⫆̸`,
	nsupe: `⊉`,
	nsupset: `⊃⃒`,
	nsupseteq: `⊉`,
	nsupseteqq: `⫆̸`,
	ntgl: `≹`,
	ntilde: `ñ`,
	ntlg: `≸`,
	ntriangleleft: `⋪`,
	ntrianglelefteq: `⋬`,
	ntriangleright: `⋫`,
	ntrianglerighteq: `⋭`,
	nu: `ν`,
	num: `#`,
	numero: `№`,
	numsp: ` `,
	nvDash: `⊭`,
	nvHarr: `⤄`,
	nvap: `≍⃒`,
	nvdash: `⊬`,
	nvge: `≥⃒`,
	nvgt: `>⃒`,
	nvinfin: `⧞`,
	nvlArr: `⤂`,
	nvle: `≤⃒`,
	nvlt: `<⃒`,
	nvltrie: `⊴⃒`,
	nvrArr: `⤃`,
	nvrtrie: `⊵⃒`,
	nvsim: `∼⃒`,
	nwArr: `⇖`,
	nwarhk: `⤣`,
	nwarr: `↖`,
	nwarrow: `↖`,
	nwnear: `⤧`,
	oS: `Ⓢ`,
	oacute: `ó`,
	oast: `⊛`,
	ocir: `⊚`,
	ocirc: `ô`,
	ocy: `о`,
	odash: `⊝`,
	odblac: `ő`,
	odiv: `⨸`,
	odot: `⊙`,
	odsold: `⦼`,
	oelig: `œ`,
	ofcir: `⦿`,
	ofr: `𝔬`,
	ogon: `˛`,
	ograve: `ò`,
	ogt: `⧁`,
	ohbar: `⦵`,
	ohm: `Ω`,
	oint: `∮`,
	olarr: `↺`,
	olcir: `⦾`,
	olcross: `⦻`,
	oline: `‾`,
	olt: `⧀`,
	omacr: `ō`,
	omega: `ω`,
	omicron: `ο`,
	omid: `⦶`,
	ominus: `⊖`,
	oopf: `𝕠`,
	opar: `⦷`,
	operp: `⦹`,
	oplus: `⊕`,
	or: `∨`,
	orarr: `↻`,
	ord: `⩝`,
	order: `ℴ`,
	orderof: `ℴ`,
	ordf: `ª`,
	ordm: `º`,
	origof: `⊶`,
	oror: `⩖`,
	orslope: `⩗`,
	orv: `⩛`,
	oscr: `ℴ`,
	oslash: `ø`,
	osol: `⊘`,
	otilde: `õ`,
	otimes: `⊗`,
	otimesas: `⨶`,
	ouml: `ö`,
	ovbar: `⌽`,
	par: `∥`,
	para: `¶`,
	parallel: `∥`,
	parsim: `⫳`,
	parsl: `⫽`,
	part: `∂`,
	pcy: `п`,
	percnt: `%`,
	period: `.`,
	permil: `‰`,
	perp: `⊥`,
	pertenk: `‱`,
	pfr: `𝔭`,
	phi: `φ`,
	phiv: `ϕ`,
	phmmat: `ℳ`,
	phone: `☎`,
	pi: `π`,
	pitchfork: `⋔`,
	piv: `ϖ`,
	planck: `ℏ`,
	planckh: `ℎ`,
	plankv: `ℏ`,
	plus: `+`,
	plusacir: `⨣`,
	plusb: `⊞`,
	pluscir: `⨢`,
	plusdo: `∔`,
	plusdu: `⨥`,
	pluse: `⩲`,
	plusmn: `±`,
	plussim: `⨦`,
	plustwo: `⨧`,
	pm: `±`,
	pointint: `⨕`,
	popf: `𝕡`,
	pound: `£`,
	pr: `≺`,
	prE: `⪳`,
	prap: `⪷`,
	prcue: `≼`,
	pre: `⪯`,
	prec: `≺`,
	precapprox: `⪷`,
	preccurlyeq: `≼`,
	preceq: `⪯`,
	precnapprox: `⪹`,
	precneqq: `⪵`,
	precnsim: `⋨`,
	precsim: `≾`,
	prime: `′`,
	primes: `ℙ`,
	prnE: `⪵`,
	prnap: `⪹`,
	prnsim: `⋨`,
	prod: `∏`,
	profalar: `⌮`,
	profline: `⌒`,
	profsurf: `⌓`,
	prop: `∝`,
	propto: `∝`,
	prsim: `≾`,
	prurel: `⊰`,
	pscr: `𝓅`,
	psi: `ψ`,
	puncsp: ` `,
	qfr: `𝔮`,
	qint: `⨌`,
	qopf: `𝕢`,
	qprime: `⁗`,
	qscr: `𝓆`,
	quaternions: `ℍ`,
	quatint: `⨖`,
	quest: `?`,
	questeq: `≟`,
	quot: `"`,
	rAarr: `⇛`,
	rArr: `⇒`,
	rAtail: `⤜`,
	rBarr: `⤏`,
	rHar: `⥤`,
	race: `∽̱`,
	racute: `ŕ`,
	radic: `√`,
	raemptyv: `⦳`,
	rang: `⟩`,
	rangd: `⦒`,
	range: `⦥`,
	rangle: `⟩`,
	raquo: `»`,
	rarr: `→`,
	rarrap: `⥵`,
	rarrb: `⇥`,
	rarrbfs: `⤠`,
	rarrc: `⤳`,
	rarrfs: `⤞`,
	rarrhk: `↪`,
	rarrlp: `↬`,
	rarrpl: `⥅`,
	rarrsim: `⥴`,
	rarrtl: `↣`,
	rarrw: `↝`,
	ratail: `⤚`,
	ratio: `∶`,
	rationals: `ℚ`,
	rbarr: `⤍`,
	rbbrk: `❳`,
	rbrace: `}`,
	rbrack: `]`,
	rbrke: `⦌`,
	rbrksld: `⦎`,
	rbrkslu: `⦐`,
	rcaron: `ř`,
	rcedil: `ŗ`,
	rceil: `⌉`,
	rcub: `}`,
	rcy: `р`,
	rdca: `⤷`,
	rdldhar: `⥩`,
	rdquo: `”`,
	rdquor: `”`,
	rdsh: `↳`,
	real: `ℜ`,
	realine: `ℛ`,
	realpart: `ℜ`,
	reals: `ℝ`,
	rect: `▭`,
	reg: `®`,
	rfisht: `⥽`,
	rfloor: `⌋`,
	rfr: `𝔯`,
	rhard: `⇁`,
	rharu: `⇀`,
	rharul: `⥬`,
	rho: `ρ`,
	rhov: `ϱ`,
	rightarrow: `→`,
	rightarrowtail: `↣`,
	rightharpoondown: `⇁`,
	rightharpoonup: `⇀`,
	rightleftarrows: `⇄`,
	rightleftharpoons: `⇌`,
	rightrightarrows: `⇉`,
	rightsquigarrow: `↝`,
	rightthreetimes: `⋌`,
	ring: `˚`,
	risingdotseq: `≓`,
	rlarr: `⇄`,
	rlhar: `⇌`,
	rlm: `‏`,
	rmoust: `⎱`,
	rmoustache: `⎱`,
	rnmid: `⫮`,
	roang: `⟭`,
	roarr: `⇾`,
	robrk: `⟧`,
	ropar: `⦆`,
	ropf: `𝕣`,
	roplus: `⨮`,
	rotimes: `⨵`,
	rpar: `)`,
	rpargt: `⦔`,
	rppolint: `⨒`,
	rrarr: `⇉`,
	rsaquo: `›`,
	rscr: `𝓇`,
	rsh: `↱`,
	rsqb: `]`,
	rsquo: `’`,
	rsquor: `’`,
	rthree: `⋌`,
	rtimes: `⋊`,
	rtri: `▹`,
	rtrie: `⊵`,
	rtrif: `▸`,
	rtriltri: `⧎`,
	ruluhar: `⥨`,
	rx: `℞`,
	sacute: `ś`,
	sbquo: `‚`,
	sc: `≻`,
	scE: `⪴`,
	scap: `⪸`,
	scaron: `š`,
	sccue: `≽`,
	sce: `⪰`,
	scedil: `ş`,
	scirc: `ŝ`,
	scnE: `⪶`,
	scnap: `⪺`,
	scnsim: `⋩`,
	scpolint: `⨓`,
	scsim: `≿`,
	scy: `с`,
	sdot: `⋅`,
	sdotb: `⊡`,
	sdote: `⩦`,
	seArr: `⇘`,
	searhk: `⤥`,
	searr: `↘`,
	searrow: `↘`,
	sect: `§`,
	semi: `;`,
	seswar: `⤩`,
	setminus: `∖`,
	setmn: `∖`,
	sext: `✶`,
	sfr: `𝔰`,
	sfrown: `⌢`,
	sharp: `♯`,
	shchcy: `щ`,
	shcy: `ш`,
	shortmid: `∣`,
	shortparallel: `∥`,
	shy: `­`,
	sigma: `σ`,
	sigmaf: `ς`,
	sigmav: `ς`,
	sim: `∼`,
	simdot: `⩪`,
	sime: `≃`,
	simeq: `≃`,
	simg: `⪞`,
	simgE: `⪠`,
	siml: `⪝`,
	simlE: `⪟`,
	simne: `≆`,
	simplus: `⨤`,
	simrarr: `⥲`,
	slarr: `←`,
	smallsetminus: `∖`,
	smashp: `⨳`,
	smeparsl: `⧤`,
	smid: `∣`,
	smile: `⌣`,
	smt: `⪪`,
	smte: `⪬`,
	smtes: `⪬︀`,
	softcy: `ь`,
	sol: `/`,
	solb: `⧄`,
	solbar: `⌿`,
	sopf: `𝕤`,
	spades: `♠`,
	spadesuit: `♠`,
	spar: `∥`,
	sqcap: `⊓`,
	sqcaps: `⊓︀`,
	sqcup: `⊔`,
	sqcups: `⊔︀`,
	sqsub: `⊏`,
	sqsube: `⊑`,
	sqsubset: `⊏`,
	sqsubseteq: `⊑`,
	sqsup: `⊐`,
	sqsupe: `⊒`,
	sqsupset: `⊐`,
	sqsupseteq: `⊒`,
	squ: `□`,
	square: `□`,
	squarf: `▪`,
	squf: `▪`,
	srarr: `→`,
	sscr: `𝓈`,
	ssetmn: `∖`,
	ssmile: `⌣`,
	sstarf: `⋆`,
	star: `☆`,
	starf: `★`,
	straightepsilon: `ϵ`,
	straightphi: `ϕ`,
	strns: `¯`,
	sub: `⊂`,
	subE: `⫅`,
	subdot: `⪽`,
	sube: `⊆`,
	subedot: `⫃`,
	submult: `⫁`,
	subnE: `⫋`,
	subne: `⊊`,
	subplus: `⪿`,
	subrarr: `⥹`,
	subset: `⊂`,
	subseteq: `⊆`,
	subseteqq: `⫅`,
	subsetneq: `⊊`,
	subsetneqq: `⫋`,
	subsim: `⫇`,
	subsub: `⫕`,
	subsup: `⫓`,
	succ: `≻`,
	succapprox: `⪸`,
	succcurlyeq: `≽`,
	succeq: `⪰`,
	succnapprox: `⪺`,
	succneqq: `⪶`,
	succnsim: `⋩`,
	succsim: `≿`,
	sum: `∑`,
	sung: `♪`,
	sup1: `¹`,
	sup2: `²`,
	sup3: `³`,
	sup: `⊃`,
	supE: `⫆`,
	supdot: `⪾`,
	supdsub: `⫘`,
	supe: `⊇`,
	supedot: `⫄`,
	suphsol: `⟉`,
	suphsub: `⫗`,
	suplarr: `⥻`,
	supmult: `⫂`,
	supnE: `⫌`,
	supne: `⊋`,
	supplus: `⫀`,
	supset: `⊃`,
	supseteq: `⊇`,
	supseteqq: `⫆`,
	supsetneq: `⊋`,
	supsetneqq: `⫌`,
	supsim: `⫈`,
	supsub: `⫔`,
	supsup: `⫖`,
	swArr: `⇙`,
	swarhk: `⤦`,
	swarr: `↙`,
	swarrow: `↙`,
	swnwar: `⤪`,
	szlig: `ß`,
	target: `⌖`,
	tau: `τ`,
	tbrk: `⎴`,
	tcaron: `ť`,
	tcedil: `ţ`,
	tcy: `т`,
	tdot: `⃛`,
	telrec: `⌕`,
	tfr: `𝔱`,
	there4: `∴`,
	therefore: `∴`,
	theta: `θ`,
	thetasym: `ϑ`,
	thetav: `ϑ`,
	thickapprox: `≈`,
	thicksim: `∼`,
	thinsp: ` `,
	thkap: `≈`,
	thksim: `∼`,
	thorn: `þ`,
	tilde: `˜`,
	times: `×`,
	timesb: `⊠`,
	timesbar: `⨱`,
	timesd: `⨰`,
	tint: `∭`,
	toea: `⤨`,
	top: `⊤`,
	topbot: `⌶`,
	topcir: `⫱`,
	topf: `𝕥`,
	topfork: `⫚`,
	tosa: `⤩`,
	tprime: `‴`,
	trade: `™`,
	triangle: `▵`,
	triangledown: `▿`,
	triangleleft: `◃`,
	trianglelefteq: `⊴`,
	triangleq: `≜`,
	triangleright: `▹`,
	trianglerighteq: `⊵`,
	tridot: `◬`,
	trie: `≜`,
	triminus: `⨺`,
	triplus: `⨹`,
	trisb: `⧍`,
	tritime: `⨻`,
	trpezium: `⏢`,
	tscr: `𝓉`,
	tscy: `ц`,
	tshcy: `ћ`,
	tstrok: `ŧ`,
	twixt: `≬`,
	twoheadleftarrow: `↞`,
	twoheadrightarrow: `↠`,
	uArr: `⇑`,
	uHar: `⥣`,
	uacute: `ú`,
	uarr: `↑`,
	ubrcy: `ў`,
	ubreve: `ŭ`,
	ucirc: `û`,
	ucy: `у`,
	udarr: `⇅`,
	udblac: `ű`,
	udhar: `⥮`,
	ufisht: `⥾`,
	ufr: `𝔲`,
	ugrave: `ù`,
	uharl: `↿`,
	uharr: `↾`,
	uhblk: `▀`,
	ulcorn: `⌜`,
	ulcorner: `⌜`,
	ulcrop: `⌏`,
	ultri: `◸`,
	umacr: `ū`,
	uml: `¨`,
	uogon: `ų`,
	uopf: `𝕦`,
	uparrow: `↑`,
	updownarrow: `↕`,
	upharpoonleft: `↿`,
	upharpoonright: `↾`,
	uplus: `⊎`,
	upsi: `υ`,
	upsih: `ϒ`,
	upsilon: `υ`,
	upuparrows: `⇈`,
	urcorn: `⌝`,
	urcorner: `⌝`,
	urcrop: `⌎`,
	uring: `ů`,
	urtri: `◹`,
	uscr: `𝓊`,
	utdot: `⋰`,
	utilde: `ũ`,
	utri: `▵`,
	utrif: `▴`,
	uuarr: `⇈`,
	uuml: `ü`,
	uwangle: `⦧`,
	vArr: `⇕`,
	vBar: `⫨`,
	vBarv: `⫩`,
	vDash: `⊨`,
	vangrt: `⦜`,
	varepsilon: `ϵ`,
	varkappa: `ϰ`,
	varnothing: `∅`,
	varphi: `ϕ`,
	varpi: `ϖ`,
	varpropto: `∝`,
	varr: `↕`,
	varrho: `ϱ`,
	varsigma: `ς`,
	varsubsetneq: `⊊︀`,
	varsubsetneqq: `⫋︀`,
	varsupsetneq: `⊋︀`,
	varsupsetneqq: `⫌︀`,
	vartheta: `ϑ`,
	vartriangleleft: `⊲`,
	vartriangleright: `⊳`,
	vcy: `в`,
	vdash: `⊢`,
	vee: `∨`,
	veebar: `⊻`,
	veeeq: `≚`,
	vellip: `⋮`,
	verbar: `|`,
	vert: `|`,
	vfr: `𝔳`,
	vltri: `⊲`,
	vnsub: `⊂⃒`,
	vnsup: `⊃⃒`,
	vopf: `𝕧`,
	vprop: `∝`,
	vrtri: `⊳`,
	vscr: `𝓋`,
	vsubnE: `⫋︀`,
	vsubne: `⊊︀`,
	vsupnE: `⫌︀`,
	vsupne: `⊋︀`,
	vzigzag: `⦚`,
	wcirc: `ŵ`,
	wedbar: `⩟`,
	wedge: `∧`,
	wedgeq: `≙`,
	weierp: `℘`,
	wfr: `𝔴`,
	wopf: `𝕨`,
	wp: `℘`,
	wr: `≀`,
	wreath: `≀`,
	wscr: `𝓌`,
	xcap: `⋂`,
	xcirc: `◯`,
	xcup: `⋃`,
	xdtri: `▽`,
	xfr: `𝔵`,
	xhArr: `⟺`,
	xharr: `⟷`,
	xi: `ξ`,
	xlArr: `⟸`,
	xlarr: `⟵`,
	xmap: `⟼`,
	xnis: `⋻`,
	xodot: `⨀`,
	xopf: `𝕩`,
	xoplus: `⨁`,
	xotime: `⨂`,
	xrArr: `⟹`,
	xrarr: `⟶`,
	xscr: `𝓍`,
	xsqcup: `⨆`,
	xuplus: `⨄`,
	xutri: `△`,
	xvee: `⋁`,
	xwedge: `⋀`,
	yacute: `ý`,
	yacy: `я`,
	ycirc: `ŷ`,
	ycy: `ы`,
	yen: `¥`,
	yfr: `𝔶`,
	yicy: `ї`,
	yopf: `𝕪`,
	yscr: `𝓎`,
	yucy: `ю`,
	yuml: `ÿ`,
	zacute: `ź`,
	zcaron: `ž`,
	zcy: `з`,
	zdot: `ż`,
	zeetrf: `ℨ`,
	zeta: `ζ`,
	zfr: `𝔷`,
	zhcy: `ж`,
	zigrarr: `⇝`,
	zopf: `𝕫`,
	zscr: `𝓏`,
	zwj: `‍`,
	zwnj: `‌`
}, fs = {}.hasOwnProperty;
function ps(e) {
	return fs.call(ds, e) ? ds[e] : !1;
}
function ms(e, t, n, r) {
	let i = e.length, a = 0, o;
	if (t = t < 0 ? -t > i ? 0 : i + t : t > i ? i : t, n = n > 0 ? n : 0, r.length < 1e4) (o = Array.from(r)).unshift(t, n), e.splice(...o);
	else for (n && e.splice(t, n); a < r.length;) (o = r.slice(a, a + 1e4)).unshift(t, 0), e.splice(...o), a += 1e4, t += 1e4;
}
function I(e, t) {
	return e.length > 0 ? (ms(e, e.length, 0, t), e) : t;
}
const hs = {}.hasOwnProperty;
function gs(e) {
	let t = {}, n = -1;
	for (; ++n < e.length;) _s(t, e[n]);
	return t;
}
function _s(e, t) {
	let n;
	for (n in t) {
		let r = (hs.call(e, n) ? e[n] : void 0) || (e[n] = {}), i = t[n], a;
		if (i) for (a in i) {
			hs.call(r, a) || (r[a] = []);
			let e = i[a];
			vs(r[a], Array.isArray(e) ? e : e ? [e] : []);
		}
	}
}
function vs(e, t) {
	let n = -1, r = [];
	for (; ++n < t.length;) (t[n].add === `after` ? e : r).push(t[n]);
	ms(e, 0, 0, r);
}
function ys(e, t) {
	let n = Number.parseInt(e, t);
	return n < 9 || n === 11 || n > 13 && n < 32 || n > 126 && n < 160 || n > 55295 && n < 57344 || n > 64975 && n < 65008 || (n & 65535) == 65535 || (n & 65535) == 65534 || n > 1114111 ? `�` : String.fromCodePoint(n);
}
function bs(e) {
	return e.replace(/[\t\n\r ]+/g, ` `).replace(/^ | $/g, ``).toLowerCase().toUpperCase();
}
const L = tc(/[A-Za-z]/), R = tc(/[\dA-Za-z]/), xs = tc(/[#-'*+\--9=?A-Z^-~]/);
function Ss(e) {
	return e !== null && (e < 32 || e === 127);
}
const Cs = tc(/\d/), ws = tc(/[\dA-Fa-f]/), Ts = tc(/[!-/:-@[-`{-~]/);
function z(e) {
	return e !== null && e < -2;
}
function B(e) {
	return e !== null && (e < 0 || e === 32);
}
function V(e) {
	return e === -2 || e === -1 || e === 32;
}
const Es = tc(/\p{P}|\p{S}/u), ec = tc(/\s/);
function tc(e) {
	return function(t) {
		return t !== null && t > -1 && e.test(String.fromCharCode(t));
	};
}
function H(e, t, n, r) {
	let i = r ? r - 1 : 1 / 0, a = 0;
	return function(r) {
		return V(r) ? (e.enter(n), o(r)) : t(r);
	};
	function o(r) {
		return V(r) && a++ < i ? (e.consume(r), o) : (e.exit(n), t(r));
	}
}
function nc(e, t, n, r, i, a) {
	let o = 0;
	return function(t) {
		return a > 0 && V(t) ? (e.enter(r), s(t)) : c(t);
	};
	function s(t) {
		return V(t) && o < a ? (e.consume(t), o++, s) : (e.exit(r), c(t));
	}
	function c(e) {
		return o >= i ? t(e) : n(e);
	}
}
const rc = { tokenize: function(e) {
	let t = e.attempt(this.parser.constructs.contentInitial, function(n) {
		if (n === null) e.consume(n);
		else return e.enter(`lineEnding`), e.consume(n), e.exit(`lineEnding`), H(e, t, `linePrefix`);
	}, function(t) {
		return e.enter(`paragraph`), r(t);
	}), n;
	return t;
	function r(t) {
		let r = e.enter(`chunkText`, {
			contentType: `text`,
			previous: n
		});
		return n && (n.next = r), n = r, i(t);
	}
	function i(t) {
		if (t === null) e.exit(`chunkText`), e.exit(`paragraph`), e.consume(t);
		else return z(t) ? (e.consume(t), e.exit(`chunkText`), r) : (e.consume(t), i);
	}
} };
var ic = class {
	constructor() {
		this.index = /* @__PURE__ */ new Map(), this.map = [];
	}
	add(e, t, n) {
		ac(this, e, t, n, !1);
	}
	addBefore(e, t, n) {
		ac(this, e, t, n, !0);
	}
	consume(e) {
		if (this.map.sort(function(e, t) {
			return e[0] - t[0];
		}), this.map.length === 0) return;
		let t = this.map.length, n = [];
		for (; t > 0;) --t, n.push(e.slice(this.map[t][0] + this.map[t][1]), this.map[t][2]), e.length = this.map[t][0];
		n.push(e.slice()), e.length = 0;
		let r = n.pop();
		for (; r;) {
			for (let t of r) e.push(t);
			r = n.pop();
		}
		this.map.length = 0, this.index.clear();
	}
};
function ac(e, t, n, r, i) {
	if (n === 0 && r.length === 0) return;
	let a = e.index.get(t);
	if (a) {
		a[1] += n, i ? (r.push(...a[2]), a[2] = r) : a[2].push(...r);
		return;
	}
	let o = [
		t,
		n,
		r
	];
	e.map.push(o), e.index.set(t, o);
}
const oc = { tokenize: function(e) {
	let t = this, n = [], r = 0, i, a, o;
	return s;
	function s(i) {
		if (r < n.length) {
			let a = n[r];
			return t.containerState = a[1], e.attempt(a[0].continuation, c, l)(i);
		}
		return l(i);
	}
	function c(e) {
		if (r++, t.containerState._closeFlow) {
			t.containerState._closeFlow = void 0, i && v();
			let n = t.events.length, a = n, o;
			for (; a--;) if (t.events[a][0] === `exit` && t.events[a][1].type === `chunkFlow`) {
				o = t.events[a][1].end;
				break;
			}
			_(r);
			let s = n;
			for (; s < t.events.length;) t.events[s][1].end = { ...o }, s++;
			let c = new ic();
			return c.add(a + 1, 0, t.events.slice(n)), c.add(n, s - n, []), c.consume(t.events), l(e);
		}
		return s(e);
	}
	function l(a) {
		if (r === n.length) {
			if (!i) return f(a);
			if (i.currentConstruct && i.currentConstruct.concrete) return m(a);
			t.interrupt = !(!i.currentConstruct || i._gfmTableDynamicInterruptHack);
		}
		return t.containerState = {}, e.check(sc, u, d)(a);
	}
	function u(e) {
		return i && v(), _(r), f(e);
	}
	function d(e) {
		return t.parser.lazy[t.now().line] = r !== n.length, o = t.now().offset, m(e);
	}
	function f(n) {
		return t.containerState = {}, e.attempt(sc, p, m)(n);
	}
	function p(e) {
		return r++, n.push([t.currentConstruct, t.containerState]), f(e);
	}
	function m(n) {
		if (n === null) i && v(), _(0), e.consume(n);
		else return i ||= t.parser.flow(t.now()), e.enter(`chunkFlow`, {
			_tokenizer: i,
			contentType: `flow`,
			previous: a
		}), h(n);
	}
	function h(n) {
		if (n === null) g(e.exit(`chunkFlow`), !0), _(0), e.consume(n);
		else return z(n) ? (e.consume(n), g(e.exit(`chunkFlow`)), r = 0, t.interrupt = void 0, s) : (e.consume(n), h);
	}
	function g(e, n) {
		let s = t.sliceStream(e);
		if (n && s.push(null), e.previous = a, a && (a.next = e), a = e, i.defineSkip(e.start), i.write(s), t.parser.lazy[e.start.line]) {
			let e = i.events.length;
			for (; e--;) if (i.events[e][1].start.offset < o && (!i.events[e][1].end || i.events[e][1].end.offset > o)) return;
			let n = t.events.length, a = n, s, c;
			for (; a--;) if (t.events[a][0] === `exit` && t.events[a][1].type === `chunkFlow`) {
				if (s) {
					c = t.events[a][1].end;
					break;
				}
				s = !0;
			}
			for (_(r), e = n; e < t.events.length;) t.events[e][1].end = { ...c }, e++;
			let l = new ic();
			l.add(a + 1, 0, t.events.slice(n)), l.add(n, e - n, []), l.consume(t.events);
		}
	}
	function _(r) {
		let i = n.length;
		for (; i-- > r;) {
			let r = n[i];
			t.containerState = r[1], r[0].exit.call(t, e);
		}
		n.length = r;
	}
	function v() {
		i.write([null]), a = void 0, i = void 0, t.containerState._closeFlow = void 0;
	}
} }, sc = { tokenize: function(e, t, n) {
	return H(e, e.attempt(this.parser.constructs.document, t, n), `linePrefix`, this.parser.constructs.disable.null.includes(`codeIndented`) ? void 0 : 4);
} };
function cc(e) {
	if (e === null || B(e) || ec(e)) return 1;
	if (Es(e)) return 2;
}
function lc(e, t, n) {
	let r = [], i = -1;
	for (; ++i < e.length;) {
		let a = e[i].resolveAll;
		a && !r.includes(a) && (t = a(t, n), r.push(a));
	}
	return t;
}
const uc = {
	name: `attention`,
	resolveAll: function(e, t) {
		let n = -1, r;
		for (; ++n < e.length;) if (e[n][0] === `enter` && e[n][1].type === `attentionSequence` && e[n][1]._close) {
			let i = n;
			for (; i--;) if (e[i][0] === `exit` && e[i][1].type === `attentionSequence` && e[i][1]._open && t.sliceSerialize(e[i][1]).charCodeAt(0) === t.sliceSerialize(e[n][1]).charCodeAt(0)) {
				if ((e[i][1]._close || e[n][1]._open) && (e[n][1].end.offset - e[n][1].start.offset) % 3 && !((e[i][1].end.offset - e[i][1].start.offset + e[n][1].end.offset - e[n][1].start.offset) % 3)) continue;
				let a = e[i][1].end.offset - e[i][1].start.offset > 1 && e[n][1].end.offset - e[n][1].start.offset > 1 ? 2 : 1, o = { ...e[i][1].end }, s = { ...e[n][1].start };
				dc(o, -a), dc(s, a);
				let c = {
					type: a > 1 ? `strongSequence` : `emphasisSequence`,
					start: o,
					end: { ...e[i][1].end }
				}, l = {
					type: a > 1 ? `strongSequence` : `emphasisSequence`,
					start: { ...e[n][1].start },
					end: s
				}, u = {
					type: a > 1 ? `strongText` : `emphasisText`,
					start: { ...e[i][1].end },
					end: { ...e[n][1].start }
				}, d = {
					type: a > 1 ? `strong` : `emphasis`,
					start: { ...c.start },
					end: { ...l.end }
				};
				e[i][1].end = { ...c.start }, e[n][1].start = { ...l.end }, r = [], e[i][1].end.offset - e[i][1].start.offset && (r = I(r, [[
					`enter`,
					e[i][1],
					t
				], [
					`exit`,
					e[i][1],
					t
				]])), r = I(r, [
					[
						`enter`,
						d,
						t
					],
					[
						`enter`,
						c,
						t
					],
					[
						`exit`,
						c,
						t
					],
					[
						`enter`,
						u,
						t
					]
				]), r = I(r, lc(t.parser.constructs.insideSpan.null, e.slice(i + 1, n), t)), r = I(r, [
					[
						`exit`,
						u,
						t
					],
					[
						`enter`,
						l,
						t
					],
					[
						`exit`,
						l,
						t
					],
					[
						`exit`,
						d,
						t
					]
				]);
				let f = 0;
				e[n][1].end.offset - e[n][1].start.offset && (f = 2, r = I(r, [[
					`enter`,
					e[n][1],
					t
				], [
					`exit`,
					e[n][1],
					t
				]])), ms(e, i - 1, n - i + 3, r), n = i + r.length - f - 2;
				break;
			}
		}
		for (n = -1; ++n < e.length;) e[n][1].type === `attentionSequence` && (e[n][1].type = `data`);
		return e;
	},
	tokenize: function(e, t) {
		let n = this.parser.constructs.attentionMarkers.null, r = this.previous, i = cc(r), a;
		return function(t) {
			return a = t, e.enter(`attentionSequence`), o(t);
		};
		function o(s) {
			if (s === a) return e.consume(s), o;
			let c = e.exit(`attentionSequence`), l = cc(s), u = !l || l === 2 && i || n.includes(s) && s !== 42 && s !== 95, d = !i || i === 2 && l || n.includes(r) && r !== 42 && r !== 95;
			return c._open = !!(a === 42 ? u : u && (i || !d)), c._close = !!(a === 42 ? d : d && (l || !u)), t(s);
		}
	}
};
function dc(e, t) {
	e.column += t, e.offset += t, e._bufferIndex += t;
}
const fc = {
	name: `autolink`,
	tokenize: function(e, t, n) {
		let r = 0;
		return function(t) {
			return e.enter(`autolink`), e.enter(`autolinkMarker`), e.consume(t), e.exit(`autolinkMarker`), e.enter(`autolinkProtocol`), i;
		};
		function i(t) {
			return L(t) ? (e.consume(t), a) : t === 64 ? n(t) : c(t);
		}
		function a(e) {
			return e === 43 || e === 45 || e === 46 || R(e) ? (r = 1, o(e)) : c(e);
		}
		function o(t) {
			return t === 58 ? (e.consume(t), r = 0, s) : (t === 43 || t === 45 || t === 46 || R(t)) && r++ < 32 ? (e.consume(t), o) : (r = 0, c(t));
		}
		function s(r) {
			return r === 62 ? (e.exit(`autolinkProtocol`), e.enter(`autolinkMarker`), e.consume(r), e.exit(`autolinkMarker`), e.exit(`autolink`), t) : r === null || r === 32 || r === 60 || Ss(r) ? n(r) : (e.consume(r), s);
		}
		function c(t) {
			return t === 64 ? (e.consume(t), l) : xs(t) ? (e.consume(t), c) : n(t);
		}
		function l(e) {
			return R(e) ? u(e) : n(e);
		}
		function u(n) {
			return n === 46 ? (e.consume(n), r = 0, l) : n === 62 ? (e.exit(`autolinkProtocol`).type = `autolinkEmail`, e.enter(`autolinkMarker`), e.consume(n), e.exit(`autolinkMarker`), e.exit(`autolink`), t) : d(n);
		}
		function d(t) {
			if ((t === 45 || R(t)) && r++ < 63) {
				let n = t === 45 ? d : u;
				return e.consume(t), n;
			}
			return n(t);
		}
	}
}, pc = {
	partial: !0,
	tokenize: function(e, t, n) {
		return function(t) {
			return V(t) ? H(e, r, `linePrefix`)(t) : r(t);
		};
		function r(e) {
			return e === null || z(e) ? t(e) : n(e);
		}
	}
}, mc = {
	continuation: { tokenize: function(e, t, n) {
		let r = this;
		return function(t) {
			return V(t) ? H(e, i, `linePrefix`, r.parser.constructs.disable.null.includes(`codeIndented`) ? void 0 : 4)(t) : i(t);
		};
		function i(r) {
			return e.attempt(mc, t, n)(r);
		}
	} },
	exit: function(e) {
		e.exit(`blockQuote`);
	},
	name: `blockQuote`,
	tokenize: function(e, t, n) {
		let r = this;
		return function(t) {
			if (t === 62) {
				let n = r.containerState;
				return n.open ||= (e.enter(`blockQuote`, { _container: !0 }), !0), e.enter(`blockQuotePrefix`), e.enter(`blockQuoteMarker`), e.consume(t), e.exit(`blockQuoteMarker`), i;
			}
			return n(t);
		};
		function i(n) {
			return V(n) ? (e.enter(`blockQuotePrefixWhitespace`), e.consume(n), e.exit(`blockQuotePrefixWhitespace`), e.exit(`blockQuotePrefix`), t) : (e.exit(`blockQuotePrefix`), t(n));
		}
	}
}, hc = {
	name: `characterEscape`,
	tokenize: function(e, t, n) {
		return function(t) {
			return e.enter(`characterEscape`), e.enter(`escapeMarker`), e.consume(t), e.exit(`escapeMarker`), r;
		};
		function r(r) {
			return Ts(r) ? (e.enter(`characterEscapeValue`), e.consume(r), e.exit(`characterEscapeValue`), e.exit(`characterEscape`), t) : n(r);
		}
	}
}, gc = {
	name: `characterReference`,
	tokenize: function(e, t, n) {
		let r = this, i = 0, a, o;
		return function(t) {
			return e.enter(`characterReference`), e.enter(`characterReferenceMarker`), e.consume(t), e.exit(`characterReferenceMarker`), s;
		};
		function s(t) {
			return t === 35 ? (e.enter(`characterReferenceMarkerNumeric`), e.consume(t), e.exit(`characterReferenceMarkerNumeric`), c) : (e.enter(`characterReferenceValue`), a = 31, o = R, l(t));
		}
		function c(t) {
			return t === 88 || t === 120 ? (e.enter(`characterReferenceMarkerHexadecimal`), e.consume(t), e.exit(`characterReferenceMarkerHexadecimal`), e.enter(`characterReferenceValue`), a = 6, o = ws, l) : (e.enter(`characterReferenceValue`), a = 7, o = Cs, l(t));
		}
		function l(s) {
			if (s === 59 && i) {
				let i = e.exit(`characterReferenceValue`);
				return o === R && !ps(r.sliceSerialize(i)) ? n(s) : (e.enter(`characterReferenceMarker`), e.consume(s), e.exit(`characterReferenceMarker`), e.exit(`characterReference`), t);
			}
			return o(s) && i++ < a ? (e.consume(s), l) : n(s);
		}
	}
}, _c = {
	partial: !0,
	tokenize: function(e, t, n) {
		let r = this;
		return function(t) {
			return t === null ? n(t) : (e.enter(`lineEnding`), e.consume(t), e.exit(`lineEnding`), i);
		};
		function i(e) {
			return r.parser.lazy[r.now().line] ? n(e) : t(e);
		}
	}
}, vc = {
	concrete: !0,
	name: `codeFenced`,
	tokenize: function(e, t, n) {
		let r = this, i = {
			partial: !0,
			tokenize: function(e, t, n) {
				let i = 0;
				return function(t) {
					return e.enter(`lineEnding`), e.consume(t), e.exit(`lineEnding`), a;
				};
				function a(t) {
					return e.enter(`codeFencedFence`), V(t) ? H(e, c, `linePrefix`, r.parser.constructs.disable.null.includes(`codeIndented`) ? void 0 : 4)(t) : c(t);
				}
				function c(t) {
					return t === s ? (e.enter(`codeFencedFenceSequence`), l(t)) : n(t);
				}
				function l(t) {
					return t === s ? (i++, e.consume(t), l) : i >= o ? (e.exit(`codeFencedFenceSequence`), V(t) ? H(e, u, `whitespace`)(t) : u(t)) : n(t);
				}
				function u(r) {
					return r === null || z(r) ? (e.exit(`codeFencedFence`), t(r)) : n(r);
				}
			}
		}, a = 0, o = 0, s;
		return function(e) {
			return c(e);
		};
		function c(t) {
			let n = r.events[r.events.length - 1];
			return a = n && n[1].type === `linePrefix` ? n[2].sliceSerialize(n[1], !0).length : 0, s = t, e.enter(`codeFenced`), e.enter(`codeFencedFence`), e.enter(`codeFencedFenceSequence`), l(t);
		}
		function l(t) {
			return t === s ? (o++, e.consume(t), l) : o < 3 ? n(t) : (e.exit(`codeFencedFenceSequence`), V(t) ? H(e, u, `whitespace`)(t) : u(t));
		}
		function u(n) {
			return n === null || z(n) ? (e.exit(`codeFencedFence`), r.interrupt ? t(n) : e.check(_c, m, y)(n)) : (e.enter(`codeFencedFenceInfo`), e.enter(`chunkString`, { contentType: `string` }), d(n));
		}
		function d(t) {
			return t === null || z(t) ? (e.exit(`chunkString`), e.exit(`codeFencedFenceInfo`), u(t)) : V(t) ? (e.exit(`chunkString`), e.exit(`codeFencedFenceInfo`), H(e, f, `whitespace`)(t)) : t === 96 && t === s ? n(t) : (e.consume(t), d);
		}
		function f(t) {
			return t === null || z(t) ? u(t) : (e.enter(`codeFencedFenceMeta`), e.enter(`chunkString`, { contentType: `string` }), p(t));
		}
		function p(t) {
			return t === null || z(t) ? (e.exit(`chunkString`), e.exit(`codeFencedFenceMeta`), u(t)) : t === 96 && t === s ? n(t) : (e.consume(t), p);
		}
		function m(t) {
			return e.attempt(i, y, h)(t);
		}
		function h(t) {
			return e.enter(`lineEnding`), e.consume(t), e.exit(`lineEnding`), g;
		}
		function g(t) {
			return a > 0 && V(t) ? H(e, _, `linePrefix`, a + 1)(t) : _(t);
		}
		function _(t) {
			return t === null || z(t) ? e.check(_c, m, y)(t) : (e.enter(`codeFlowValue`), v(t));
		}
		function v(t) {
			return t === null || z(t) ? (e.exit(`codeFlowValue`), _(t)) : (e.consume(t), v);
		}
		function y(n) {
			return e.exit(`codeFenced`), t(n);
		}
	}
}, yc = {
	name: `codeIndented`,
	tokenize: function(e, t, n) {
		return function(t) {
			return e.enter(`codeIndented`), nc(e, r, n, `linePrefix`, 4, 4)(t);
		};
		function r(t) {
			return t === null ? a(t) : z(t) ? e.attempt(bc, r, a)(t) : (e.enter(`codeFlowValue`), i(t));
		}
		function i(t) {
			return t === null || z(t) ? (e.exit(`codeFlowValue`), r(t)) : (e.consume(t), i);
		}
		function a(n) {
			return e.exit(`codeIndented`), t(n);
		}
	}
}, bc = {
	partial: !0,
	tokenize: function(e, t, n) {
		let r = this;
		return i;
		function i(o) {
			return r.parser.lazy[r.now().line] ? n(o) : z(o) ? (e.enter(`lineEnding`), e.consume(o), e.exit(`lineEnding`), i) : nc(e, t, a, `linePrefix`, 4, 4)(o);
		}
		function a(e) {
			return z(e) ? i(e) : n(e);
		}
	}
}, xc = {
	name: `codeText`,
	previous: function(e) {
		return e !== 96 || this.events[this.events.length - 1][1].type === `characterEscape`;
	},
	resolve: function(e) {
		let t = e.length - 4, n = 3, r, i;
		if ((e[n][1].type === `lineEnding` || e[n][1].type === `space`) && (e[t][1].type === `lineEnding` || e[t][1].type === `space`)) {
			for (r = n; ++r < t;) if (e[r][1].type === `codeTextData`) {
				e[n][1].type = `codeTextPadding`, e[t][1].type = `codeTextPadding`, n += 2, t -= 2;
				break;
			}
		}
		for (r = n - 1, t++; ++r <= t;) i === void 0 ? r !== t && e[r][1].type !== `lineEnding` && (i = r) : (r === t || e[r][1].type === `lineEnding`) && (e[i][1].type = `codeTextData`, r !== i + 2 && (e[i][1].end = e[r - 1][1].end, e.splice(i + 2, r - i - 2), t -= r - i - 2, r = i + 2), i = void 0);
		return e;
	},
	tokenize: function(e, t, n) {
		let r = 0, i, a;
		return function(t) {
			return e.enter(`codeText`), e.enter(`codeTextSequence`), o(t);
		};
		function o(t) {
			return t === 96 ? (e.consume(t), r++, o) : (e.exit(`codeTextSequence`), s(t));
		}
		function s(t) {
			return t === null ? n(t) : t === 32 ? (e.enter(`space`), e.consume(t), e.exit(`space`), s) : t === 96 ? (a = e.enter(`codeTextSequence`), i = 0, l(t)) : z(t) ? (e.enter(`lineEnding`), e.consume(t), e.exit(`lineEnding`), s) : (e.enter(`codeTextData`), c(t));
		}
		function c(t) {
			return t === null || t === 32 || t === 96 || z(t) ? (e.exit(`codeTextData`), s(t)) : (e.consume(t), c);
		}
		function l(n) {
			return n === 96 ? (e.consume(n), i++, l) : i === r ? (e.exit(`codeTextSequence`), e.exit(`codeText`), t(n)) : (a.type = `codeTextData`, c(n));
		}
	}
};
var Sc = class {
	constructor(e) {
		this.left = e ? [...e] : [], this.right = [];
	}
	get(e) {
		if (e < 0 || e >= this.left.length + this.right.length) throw RangeError("Cannot access index `" + e + "` in a splice buffer of size `" + (this.left.length + this.right.length) + "`");
		return e < this.left.length ? this.left[e] : this.right[this.right.length - e + this.left.length - 1];
	}
	get length() {
		return this.left.length + this.right.length;
	}
	shift() {
		return this.setCursor(0), this.right.pop();
	}
	slice(e, t) {
		let n = t ?? 1 / 0;
		return n < this.left.length ? this.left.slice(e, n) : e > this.left.length ? this.right.slice(this.right.length - n + this.left.length, this.right.length - e + this.left.length).reverse() : this.left.slice(e).concat(this.right.slice(this.right.length - n + this.left.length).reverse());
	}
	splice(e, t, n) {
		let r = t || 0;
		this.setCursor(Math.trunc(e));
		let i = this.right.splice(this.right.length - r, 1 / 0);
		return n && Cc(this.left, n), i.reverse();
	}
	pop() {
		return this.setCursor(1 / 0), this.left.pop();
	}
	push(e) {
		this.setCursor(1 / 0), this.left.push(e);
	}
	pushMany(e) {
		this.setCursor(1 / 0), Cc(this.left, e);
	}
	unshift(e) {
		this.setCursor(0), this.right.push(e);
	}
	unshiftMany(e) {
		this.setCursor(0), Cc(this.right, e.reverse());
	}
	setCursor(e) {
		if (!(e === this.left.length || e > this.left.length && this.right.length === 0 || e < 0 && this.left.length === 0)) {
			if (e < this.left.length) {
				let t = this.left.splice(e, 1 / 0);
				Cc(this.right, t.reverse());
			} else {
				let t = this.right.splice(this.left.length + this.right.length - e, 1 / 0);
				Cc(this.left, t.reverse());
			}
		}
	}
};
function Cc(e, t) {
	let n = 0;
	if (t.length < 1e4) e.push(...t);
	else for (; n < t.length;) e.push(...t.slice(n, n + 1e4)), n += 1e4;
}
function wc(e) {
	let t = {}, n = -1, r, i, a, o, s, c, l, u = new Sc(e);
	for (; ++n < u.length;) {
		for (; n in t;) n = t[n];
		if (r = u.get(n), n && r[1].type === `chunkFlow` && u.get(n - 1)[1].type === `listItemPrefix` && (c = r[1]._tokenizer.events, (a = 0) < c.length && c[a][1].type === `lineEndingBlank` && (a += 2), a < c.length && c[a][1].type === `content`)) for (; ++a < c.length && c[a][1].type !== `content`;) c[a][1].type === `chunkText` && (c[a][1]._isInFirstContentOfListItem = !0, a++);
		if (r[0] === `enter`) r[1].contentType && (Object.assign(t, Tc(u, n)), n = t[n], l = !0);
		else if (r[1]._container) {
			for (a = n, i = void 0; a--;) if ((o = u.get(a))[1].type === `lineEnding` || o[1].type === `lineEndingBlank`) o[0] === `enter` && (i && (u.get(i)[1].type = `lineEndingBlank`), o[1].type = `lineEnding`, i = a);
			else if (o[1].type !== `linePrefix` && o[1].type !== `listItemIndent`) break;
			i && (r[1].end = { ...u.get(i)[1].start }, (s = u.slice(i, n)).unshift(r), u.splice(i, n - i + 1, s));
		}
	}
	return ms(e, 0, 1 / 0, u.slice(0)), !l;
}
function Tc(e, t) {
	let n = e.get(t)[1], r = e.get(t)[2], i = t - 1, a = [], o = n._tokenizer;
	o || (o = r.parser[n.contentType](n.start), n._contentTypeTextTrailing && (o._contentTypeTextTrailing = !0));
	let s = o.events, c = [], l = {}, u, d, f = -1, p = n, m = 0, h = 0, g = [h];
	for (; p;) {
		for (; e.get(++i)[1] !== p;);
		a.push(i), p._tokenizer || (u = r.sliceStream(p), p.next || u.push(null), d && o.defineSkip(p.start), p._isInFirstContentOfListItem && (o._gfmTasklistFirstContentOfListItem = !0), o.write(u), p._isInFirstContentOfListItem && (o._gfmTasklistFirstContentOfListItem = void 0)), d = p, p = p.next;
	}
	for (p = n; ++f < s.length;) s[f][0] === `exit` && s[f - 1][0] === `enter` && s[f][1].type === s[f - 1][1].type && s[f][1].start.line !== s[f][1].end.line && (h = f + 1, g.push(h), p._tokenizer = void 0, p.previous = void 0, p = p.next);
	for (o.events = [], p ? (p._tokenizer = void 0, p.previous = void 0) : g.pop(), f = g.length; f--;) {
		let t = s.slice(g[f], g[f + 1]), n = a.pop();
		c.push([n, n + t.length - 1]), e.splice(n, 2, t);
	}
	for (c.reverse(), f = -1; ++f < c.length;) l[m + c[f][0]] = m + c[f][1], m += c[f][1] - c[f][0] - 1;
	return l;
}
const Ec = {
	resolve: function(e) {
		return wc(e), e;
	},
	tokenize: function(e, t) {
		let n;
		return function(t) {
			return e.enter(`content`), n = e.enter(`chunkContent`, { contentType: `content` }), r(t);
		};
		function r(t) {
			return t === null ? i(t) : z(t) ? e.check(el, a, i)(t) : (e.consume(t), r);
		}
		function i(n) {
			return e.exit(`chunkContent`), e.exit(`content`), t(n);
		}
		function a(t) {
			return e.consume(t), e.exit(`chunkContent`), n.next = e.enter(`chunkContent`, {
				contentType: `content`,
				previous: n
			}), n = n.next, r;
		}
	}
}, el = {
	partial: !0,
	tokenize: function(e, t, n) {
		let r = this;
		return function(t) {
			return e.exit(`chunkContent`), e.enter(`lineEnding`), e.consume(t), e.exit(`lineEnding`), H(e, i, `linePrefix`);
		};
		function i(i) {
			if (i === null || z(i)) return n(i);
			let a = r.events[r.events.length - 1];
			return !r.parser.constructs.disable.null.includes(`codeIndented`) && a && a[1].type === `linePrefix` && a[2].sliceSerialize(a[1], !0).length >= 4 ? t(i) : e.interrupt(r.parser.constructs.flow, n, t)(i);
		}
	}
};
function tl(e, t, n, r, i, a, o, s, c) {
	let l = c || 1 / 0, u = 0;
	return function(t) {
		return t === 60 ? (e.enter(r), e.enter(i), e.enter(a), e.consume(t), e.exit(a), d) : t === null || t === 32 || t === 41 || Ss(t) ? n(t) : (e.enter(r), e.enter(o), e.enter(s), e.enter(`chunkString`, { contentType: `string` }), m(t));
	};
	function d(n) {
		return n === 62 ? (e.enter(a), e.consume(n), e.exit(a), e.exit(i), e.exit(r), t) : (e.enter(s), e.enter(`chunkString`, { contentType: `string` }), f(n));
	}
	function f(t) {
		return t === 62 ? (e.exit(`chunkString`), e.exit(s), d(t)) : t === null || t === 60 || z(t) ? n(t) : (e.consume(t), t === 92 ? p : f);
	}
	function p(t) {
		return t === 60 || t === 62 || t === 92 ? (e.consume(t), f) : f(t);
	}
	function m(i) {
		return !u && (i === null || i === 41 || B(i)) ? (e.exit(`chunkString`), e.exit(s), e.exit(o), e.exit(r), t(i)) : u < l && i === 40 ? (e.consume(i), u++, m) : i === 41 ? (e.consume(i), u--, m) : i === null || i === 32 || i === 40 || Ss(i) ? n(i) : (e.consume(i), i === 92 ? h : m);
	}
	function h(t) {
		return t === 40 || t === 41 || t === 92 ? (e.consume(t), m) : m(t);
	}
}
function nl(e, t, n, r, i, a) {
	let o = this, s = 0, c;
	return function(t) {
		return e.enter(r), e.enter(i), e.consume(t), e.exit(i), e.enter(a), l;
	};
	function l(d) {
		return s > 999 || d === null || d === 91 || d === 93 && !c || d === 94 && !s && `_hiddenFootnoteSupport` in o.parser.constructs ? n(d) : d === 93 ? (e.exit(a), e.enter(i), e.consume(d), e.exit(i), e.exit(r), t) : z(d) ? (e.enter(`lineEnding`), e.consume(d), e.exit(`lineEnding`), l) : (e.enter(`chunkString`, { contentType: `string` }), u(d));
	}
	function u(t) {
		return t === null || t === 91 || t === 93 || z(t) || s++ > 999 ? (e.exit(`chunkString`), l(t)) : (e.consume(t), c ||= !V(t), t === 92 ? d : u);
	}
	function d(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), s++, u) : u(t);
	}
}
function rl(e, t, n, r, i, a) {
	let o;
	return function(t) {
		return t === 34 || t === 39 || t === 40 ? (e.enter(r), e.enter(i), e.consume(t), e.exit(i), o = t === 40 ? 41 : t, s) : n(t);
	};
	function s(n) {
		return n === o ? (e.enter(i), e.consume(n), e.exit(i), e.exit(r), t) : (e.enter(a), c(n));
	}
	function c(t) {
		return t === o ? (e.exit(a), s(o)) : t === null ? n(t) : z(t) ? (e.enter(`lineEnding`), e.consume(t), e.exit(`lineEnding`), H(e, c, `linePrefix`)) : (e.enter(`chunkString`, { contentType: `string` }), l(t));
	}
	function l(t) {
		return t === o || t === null || z(t) ? (e.exit(`chunkString`), c(t)) : (e.consume(t), t === 92 ? u : l);
	}
	function u(t) {
		return t === o || t === 92 ? (e.consume(t), l) : l(t);
	}
}
function il(e, t) {
	let n;
	return r;
	function r(i) {
		return z(i) ? (e.enter(`lineEnding`), e.consume(i), e.exit(`lineEnding`), n = !0, r) : V(i) ? H(e, r, n ? `linePrefix` : `lineSuffix`)(i) : t(i);
	}
}
const al = {
	name: `definition`,
	tokenize: function(e, t, n) {
		let r = this, i;
		return function(t) {
			return e.enter(`definition`), function(t) {
				return nl.call(r, e, a, n, `definitionLabel`, `definitionLabelMarker`, `definitionLabelString`)(t);
			}(t);
		};
		function a(t) {
			return i = bs(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1)), t === 58 ? (e.enter(`definitionMarker`), e.consume(t), e.exit(`definitionMarker`), o) : n(t);
		}
		function o(t) {
			return B(t) ? il(e, s)(t) : s(t);
		}
		function s(t) {
			return tl(e, c, n, `definitionDestination`, `definitionDestinationLiteral`, `definitionDestinationLiteralMarker`, `definitionDestinationRaw`, `definitionDestinationString`)(t);
		}
		function c(t) {
			return e.attempt(ol, l, l)(t);
		}
		function l(t) {
			return V(t) ? H(e, u, `whitespace`)(t) : u(t);
		}
		function u(a) {
			return a === null || z(a) ? (e.exit(`definition`), r.parser.defined.push(i), t(a)) : n(a);
		}
	}
}, ol = {
	partial: !0,
	tokenize: function(e, t, n) {
		return function(t) {
			return B(t) ? il(e, r)(t) : n(t);
		};
		function r(t) {
			return rl(e, i, n, `definitionTitle`, `definitionTitleMarker`, `definitionTitleString`)(t);
		}
		function i(t) {
			return V(t) ? H(e, a, `whitespace`)(t) : a(t);
		}
		function a(e) {
			return e === null || z(e) ? t(e) : n(e);
		}
	}
}, sl = {
	name: `hardBreakEscape`,
	tokenize: function(e, t, n) {
		return function(t) {
			return e.enter(`hardBreakEscape`), e.consume(t), r;
		};
		function r(r) {
			return z(r) ? (e.exit(`hardBreakEscape`), t(r)) : n(r);
		}
	}
}, cl = {
	name: `headingAtx`,
	resolve: function(e, t) {
		let n = e.length - 2, r = 3;
		if (e[r][1].type === `whitespace` && (r += 2), n - 2 > r && e[n][1].type === `whitespace` && (n -= 2), e[n][1].type === `atxHeadingSequence` && (r === n - 1 || n - 4 > r && e[n - 2][1].type === `whitespace`) && (n -= r + 1 === n ? 2 : 4), n > r) {
			let i = {
				type: `atxHeadingText`,
				start: e[r][1].start,
				end: e[n][1].end
			}, a = {
				type: `chunkText`,
				start: e[r][1].start,
				end: e[n][1].end,
				contentType: `text`
			};
			ms(e, r, n - r + 1, [
				[
					`enter`,
					i,
					t
				],
				[
					`enter`,
					a,
					t
				],
				[
					`exit`,
					a,
					t
				],
				[
					`exit`,
					i,
					t
				]
			]);
		}
		return e;
	},
	tokenize: function(e, t, n) {
		let r = 0;
		return function(t) {
			return e.enter(`atxHeading`), function(t) {
				return e.enter(`atxHeadingSequence`), i(t);
			}(t);
		};
		function i(t) {
			return t === 35 && r++ < 6 ? (e.consume(t), i) : t === null || B(t) ? (e.exit(`atxHeadingSequence`), a(t)) : n(t);
		}
		function a(n) {
			return n === 35 ? (e.enter(`atxHeadingSequence`), o(n)) : n === null || z(n) ? (e.exit(`atxHeading`), t(n)) : V(n) ? H(e, a, `whitespace`)(n) : (e.enter(`atxHeadingText`), s(n));
		}
		function o(t) {
			return t === 35 ? (e.consume(t), o) : (e.exit(`atxHeadingSequence`), a(t));
		}
		function s(t) {
			return t === null || t === 35 || B(t) ? (e.exit(`atxHeadingText`), a(t)) : (e.consume(t), s);
		}
	}
}, ll = `address.article.aside.base.basefont.blockquote.body.caption.center.col.colgroup.dd.details.dialog.dir.div.dl.dt.fieldset.figcaption.figure.footer.form.frame.frameset.h1.h2.h3.h4.h5.h6.head.header.hr.html.iframe.legend.li.link.main.menu.menuitem.nav.noframes.ol.optgroup.option.p.param.search.section.summary.table.tbody.td.tfoot.th.thead.title.tr.track.ul`.split(`.`), ul = [
	`pre`,
	`script`,
	`style`,
	`textarea`
], dl = {
	concrete: !0,
	name: `htmlFlow`,
	resolveTo: function(e) {
		let t = e.length;
		for (; t-- && (e[t][0] !== `enter` || e[t][1].type !== `htmlFlow`););
		return t > 1 && e[t - 2][1].type === `linePrefix` && (e[t][1].start = e[t - 2][1].start, e[t + 1][1].start = e[t - 2][1].start, e.splice(t - 2, 2)), e;
	},
	tokenize: function(e, t, n) {
		let r = this, i, a, o, s, c;
		return function(t) {
			return function(t) {
				return e.enter(`htmlFlow`), e.enter(`htmlFlowData`), e.consume(t), l;
			}(t);
		};
		function l(s) {
			return s === 33 ? (e.consume(s), u) : s === 47 ? (e.consume(s), a = !0, p) : s === 63 ? (e.consume(s), i = 3, r.interrupt ? t : D) : L(s) ? (e.consume(s), o = String.fromCharCode(s), m) : n(s);
		}
		function u(a) {
			return a === 45 ? (e.consume(a), i = 2, d) : a === 91 ? (e.consume(a), i = 5, s = 0, f) : L(a) ? (e.consume(a), i = 4, r.interrupt ? t : D) : n(a);
		}
		function d(i) {
			return i === 45 ? (e.consume(i), r.interrupt ? t : D) : n(i);
		}
		function f(i) {
			return i === `CDATA[`.charCodeAt(s++) ? (e.consume(i), s === 6 ? r.interrupt ? t : w : f) : n(i);
		}
		function p(t) {
			return L(t) ? (e.consume(t), o = String.fromCharCode(t), m) : n(t);
		}
		function m(s) {
			if (s === null || s === 47 || s === 62 || B(s)) {
				let c = s === 47, l = o.toLowerCase();
				return !c && !a && ul.includes(l) ? (i = 1, r.interrupt ? t(s) : w(s)) : ll.includes(o.toLowerCase()) ? (i = 6, c ? (e.consume(s), h) : r.interrupt ? t(s) : w(s)) : (i = 7, r.interrupt && !r.parser.lazy[r.now().line] ? n(s) : a ? g(s) : _(s));
			}
			return s === 45 || R(s) ? (e.consume(s), o += String.fromCharCode(s), m) : n(s);
		}
		function h(i) {
			return i === 62 ? (e.consume(i), r.interrupt ? t : w) : n(i);
		}
		function g(t) {
			return V(t) ? (e.consume(t), g) : C(t);
		}
		function _(t) {
			return t === 47 ? (e.consume(t), C) : t === 58 || t === 95 || L(t) ? (e.consume(t), v) : V(t) ? (e.consume(t), _) : C(t);
		}
		function v(t) {
			return t === 45 || t === 46 || t === 58 || t === 95 || R(t) ? (e.consume(t), v) : y(t);
		}
		function y(t) {
			return t === 61 ? (e.consume(t), b) : V(t) ? (e.consume(t), y) : _(t);
		}
		function b(t) {
			return t === null || t === 60 || t === 61 || t === 62 || t === 96 ? n(t) : t === 34 || t === 39 ? (e.consume(t), c = t, x) : V(t) ? (e.consume(t), b) : S(t);
		}
		function x(t) {
			return t === c ? (e.consume(t), c = null, ee) : t === null || z(t) ? n(t) : (e.consume(t), x);
		}
		function S(t) {
			return t === null || t === 34 || t === 39 || t === 47 || t === 60 || t === 61 || t === 62 || t === 96 || B(t) ? y(t) : (e.consume(t), S);
		}
		function ee(e) {
			return e === 47 || e === 62 || V(e) ? _(e) : n(e);
		}
		function C(t) {
			return t === 62 ? (e.consume(t), te) : n(t);
		}
		function te(t) {
			return t === null || z(t) ? w(t) : V(t) ? (e.consume(t), te) : n(t);
		}
		function w(t) {
			return t === 45 && i === 2 ? (e.consume(t), ie) : t === 60 && i === 1 ? (e.consume(t), ae) : t === 62 && i === 4 ? (e.consume(t), se) : t === 63 && i === 3 ? (e.consume(t), D) : t === 93 && i === 5 ? (e.consume(t), oe) : z(t) && (i === 6 || i === 7) ? (e.exit(`htmlFlowData`), e.check(fl, ce, ne)(t)) : t === null || z(t) ? (e.exit(`htmlFlowData`), ne(t)) : (e.consume(t), w);
		}
		function ne(t) {
			return e.check(_c, T, ce)(t);
		}
		function T(t) {
			return e.enter(`lineEnding`), e.consume(t), e.exit(`lineEnding`), re;
		}
		function re(t) {
			return t === null || z(t) ? ne(t) : (e.enter(`htmlFlowData`), w(t));
		}
		function ie(t) {
			return t === 45 ? (e.consume(t), D) : w(t);
		}
		function ae(t) {
			return t === 47 ? (e.consume(t), o = ``, E) : w(t);
		}
		function E(t) {
			if (t === 62) {
				let n = o.toLowerCase();
				return ul.includes(n) ? (e.consume(t), se) : w(t);
			}
			return L(t) && o.length < 8 ? (e.consume(t), o += String.fromCharCode(t), E) : w(t);
		}
		function oe(t) {
			return t === 93 ? (e.consume(t), D) : w(t);
		}
		function D(t) {
			return t === 62 ? (e.consume(t), se) : t === 45 && i === 2 ? (e.consume(t), D) : w(t);
		}
		function se(t) {
			return t === null || z(t) ? (e.exit(`htmlFlowData`), ce(t)) : (e.consume(t), se);
		}
		function ce(n) {
			return e.exit(`htmlFlow`), t(n);
		}
	}
}, fl = {
	partial: !0,
	tokenize: function(e, t, n) {
		return function(r) {
			return e.enter(`lineEnding`), e.consume(r), e.exit(`lineEnding`), e.attempt(pc, t, n);
		};
	}
}, pl = {
	name: `htmlText`,
	tokenize: function(e, t, n) {
		let r = this, i, a, o;
		return function(t) {
			return e.enter(`htmlText`), e.enter(`htmlTextData`), e.consume(t), s;
		};
		function s(t) {
			return t === 33 ? (e.consume(t), c) : t === 47 ? (e.consume(t), b) : t === 63 ? (e.consume(t), v) : L(t) ? (e.consume(t), ee) : n(t);
		}
		function c(t) {
			return t === 45 ? (e.consume(t), l) : t === 91 ? (e.consume(t), a = 0, p) : L(t) ? (e.consume(t), _) : n(t);
		}
		function l(t) {
			return t === 45 ? (e.consume(t), f) : n(t);
		}
		function u(t) {
			return t === null ? n(t) : t === 45 ? (e.consume(t), d) : z(t) ? (o = u, E(t)) : (e.consume(t), u);
		}
		function d(t) {
			return t === 45 ? (e.consume(t), f) : u(t);
		}
		function f(e) {
			return e === 62 ? ae(e) : e === 45 ? d(e) : u(e);
		}
		function p(t) {
			return t === `CDATA[`.charCodeAt(a++) ? (e.consume(t), a === 6 ? m : p) : n(t);
		}
		function m(t) {
			return t === null ? n(t) : t === 93 ? (e.consume(t), h) : z(t) ? (o = m, E(t)) : (e.consume(t), m);
		}
		function h(t) {
			return t === 93 ? (e.consume(t), g) : m(t);
		}
		function g(t) {
			return t === 62 ? ae(t) : t === 93 ? (e.consume(t), g) : m(t);
		}
		function _(t) {
			return t === null || t === 62 ? ae(t) : z(t) ? (o = _, E(t)) : (e.consume(t), _);
		}
		function v(t) {
			return t === null ? n(t) : t === 63 ? (e.consume(t), y) : z(t) ? (o = v, E(t)) : (e.consume(t), v);
		}
		function y(e) {
			return e === 62 ? ae(e) : v(e);
		}
		function b(t) {
			return L(t) ? (e.consume(t), x) : n(t);
		}
		function x(t) {
			return t === 45 || R(t) ? (e.consume(t), x) : S(t);
		}
		function S(t) {
			return z(t) ? (o = S, E(t)) : V(t) ? (e.consume(t), S) : ae(t);
		}
		function ee(t) {
			return t === 45 || R(t) ? (e.consume(t), ee) : t === 47 || t === 62 || B(t) ? C(t) : n(t);
		}
		function C(t) {
			return t === 47 ? (e.consume(t), ae) : t === 58 || t === 95 || L(t) ? (e.consume(t), te) : z(t) ? (o = C, E(t)) : V(t) ? (e.consume(t), C) : ae(t);
		}
		function te(t) {
			return t === 45 || t === 46 || t === 58 || t === 95 || R(t) ? (e.consume(t), te) : w(t);
		}
		function w(t) {
			return t === 61 ? (e.consume(t), ne) : z(t) ? (o = w, E(t)) : V(t) ? (e.consume(t), w) : C(t);
		}
		function ne(t) {
			return t === null || t === 60 || t === 61 || t === 62 || t === 96 ? n(t) : t === 34 || t === 39 ? (e.consume(t), i = t, T) : z(t) ? (o = ne, E(t)) : V(t) ? (e.consume(t), ne) : (e.consume(t), re);
		}
		function T(t) {
			return t === i ? (e.consume(t), i = void 0, ie) : t === null ? n(t) : z(t) ? (o = T, E(t)) : (e.consume(t), T);
		}
		function re(t) {
			return t === null || t === 34 || t === 39 || t === 60 || t === 61 || t === 96 ? n(t) : t === 47 || t === 62 || B(t) ? C(t) : (e.consume(t), re);
		}
		function ie(e) {
			return e === 47 || e === 62 || B(e) ? C(e) : n(e);
		}
		function ae(r) {
			return r === 62 ? (e.consume(r), e.exit(`htmlTextData`), e.exit(`htmlText`), t) : n(r);
		}
		function E(t) {
			return e.exit(`htmlTextData`), e.enter(`lineEnding`), e.consume(t), e.exit(`lineEnding`), oe;
		}
		function oe(t) {
			return V(t) ? H(e, D, `linePrefix`, r.parser.constructs.disable.null.includes(`codeIndented`) ? void 0 : 4)(t) : D(t);
		}
		function D(t) {
			return e.enter(`htmlTextData`), o(t);
		}
	}
}, ml = {
	name: `labelEnd`,
	resolveAll: function(e) {
		let t = -1, n = [];
		for (; ++t < e.length;) {
			let r = e[t][1];
			if (n.push(e[t]), r.type === `labelImage` || r.type === `labelLink` || r.type === `labelEnd`) {
				let e = r.type === `labelImage` ? 4 : 2;
				r.type = `data`, t += e;
			}
		}
		return e.length !== n.length && ms(e, 0, e.length, n), e;
	},
	resolveTo: function(e, t) {
		let n = e.length, r = 0, i, a, o;
		for (; n--;) {
			let t = e[n][1];
			if (i) {
				if (t.type === `link` || t.type === `labelLink` && t._inactive) break;
				e[n][0] === `enter` && t.type === `labelLink` && (t._inactive = !0);
			} else if (a) {
				if (e[n][0] === `enter` && (t.type === `labelImage` || t.type === `labelLink`) && !t._balanced && (i = n, t.type !== `labelLink`)) {
					r = 2;
					break;
				}
			} else t.type === `labelEnd` && (a = n);
		}
		let s = {
			type: e[i][1].type === `labelLink` ? `link` : `image`,
			start: { ...e[i][1].start },
			end: { ...e[e.length - 1][1].end }
		}, c = {
			type: `label`,
			start: { ...e[i][1].start },
			end: { ...e[a][1].end }
		}, l = {
			type: `labelText`,
			start: { ...e[i + r + 2][1].end },
			end: { ...e[a - 2][1].start }
		};
		return o = [[
			`enter`,
			s,
			t
		], [
			`enter`,
			c,
			t
		]], o = I(o, e.slice(i + 1, i + r + 3)), o = I(o, [[
			`enter`,
			l,
			t
		]]), o = I(o, lc(t.parser.constructs.insideSpan.null, e.slice(i + r + 4, a - 3), t)), o = I(o, [
			[
				`exit`,
				l,
				t
			],
			e[a - 2],
			e[a - 1],
			[
				`exit`,
				c,
				t
			]
		]), o = I(o, e.slice(a + 1)), o = I(o, [[
			`exit`,
			s,
			t
		]]), ms(e, i, e.length, o), e;
	},
	tokenize: function(e, t, n) {
		let r = this, i = r._labelStarts, a, o;
		if (i) {
			for (; i.length > 0 && i[i.length - 1]._balanced;) i.pop();
			a = i[i.length - 1];
		}
		return function(t) {
			return a ? a._inactive ? u(t) : (o = r.parser.defined.includes(bs(r.sliceSerialize({
				start: a.end,
				end: r.now()
			}))), e.enter(`labelEnd`), e.enter(`labelMarker`), e.consume(t), e.exit(`labelMarker`), e.exit(`labelEnd`), s) : n(t);
		};
		function s(t) {
			return t === 40 ? e.attempt(hl, l, o ? l : u)(t) : t === 91 ? e.attempt(gl, l, o ? c : u)(t) : o ? l(t) : u(t);
		}
		function c(t) {
			return e.attempt(_l, l, u)(t);
		}
		function l(e) {
			return i.pop(), t(e);
		}
		function u(e) {
			return a._balanced = !0, n(e);
		}
	}
}, hl = { tokenize: function(e, t, n) {
	return function(t) {
		return e.enter(`resource`), e.enter(`resourceMarker`), e.consume(t), e.exit(`resourceMarker`), r;
	};
	function r(t) {
		return B(t) ? il(e, i)(t) : i(t);
	}
	function i(t) {
		return t === 41 ? l(t) : tl(e, a, o, `resourceDestination`, `resourceDestinationLiteral`, `resourceDestinationLiteralMarker`, `resourceDestinationRaw`, `resourceDestinationString`, 32)(t);
	}
	function a(t) {
		return B(t) ? il(e, s)(t) : l(t);
	}
	function o(e) {
		return n(e);
	}
	function s(t) {
		return t === 34 || t === 39 || t === 40 ? rl(e, c, n, `resourceTitle`, `resourceTitleMarker`, `resourceTitleString`)(t) : l(t);
	}
	function c(t) {
		return B(t) ? il(e, l)(t) : l(t);
	}
	function l(r) {
		return r === 41 ? (e.enter(`resourceMarker`), e.consume(r), e.exit(`resourceMarker`), e.exit(`resource`), t) : n(r);
	}
} }, gl = { tokenize: function(e, t, n) {
	let r = this;
	return function(t) {
		return nl.call(r, e, i, a, `reference`, `referenceMarker`, `referenceString`)(t);
	};
	function i(e) {
		return r.parser.defined.includes(bs(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1))) ? t(e) : n(e);
	}
	function a(e) {
		return n(e);
	}
} }, _l = { tokenize: function(e, t, n) {
	return function(t) {
		return e.enter(`reference`), e.enter(`referenceMarker`), e.consume(t), e.exit(`referenceMarker`), r;
	};
	function r(r) {
		return r === 93 ? (e.enter(`referenceMarker`), e.consume(r), e.exit(`referenceMarker`), e.exit(`reference`), t) : n(r);
	}
} }, vl = {
	name: `labelStartImage`,
	resolveAll: ml.resolveAll,
	tokenize: function(e, t, n) {
		let r = this, i;
		return function(t) {
			return e.enter(`labelImage`), e.enter(`labelImageMarker`), e.consume(t), e.exit(`labelImageMarker`), a;
		};
		function a(t) {
			return t === 91 ? (e.enter(`labelMarker`), e.consume(t), e.exit(`labelMarker`), i = e.exit(`labelImage`), o) : n(t);
		}
		function o(e) {
			return e === 94 && `_hiddenFootnoteSupport` in r.parser.constructs ? n(e) : (r._labelStarts = r._labelStarts || [], r._labelStarts.push(i), t(e));
		}
	}
}, yl = {
	name: `labelStartLink`,
	resolveAll: ml.resolveAll,
	tokenize: function(e, t, n) {
		let r = this, i;
		return function(t) {
			return e.enter(`labelLink`), e.enter(`labelMarker`), e.consume(t), e.exit(`labelMarker`), i = e.exit(`labelLink`), a;
		};
		function a(e) {
			return e === 94 && `_hiddenFootnoteSupport` in r.parser.constructs ? n(e) : (r._labelStarts = r._labelStarts || [], r._labelStarts.push(i), t(e));
		}
	}
}, bl = {
	name: `lineEnding`,
	tokenize: function(e, t) {
		return function(n) {
			return e.enter(`lineEnding`), e.consume(n), e.exit(`lineEnding`), H(e, t, `linePrefix`);
		};
	}
}, xl = {
	name: `thematicBreak`,
	tokenize: function(e, t, n) {
		let r = 0, i;
		return function(t) {
			return e.enter(`thematicBreak`), i = t, a(t);
		};
		function a(a) {
			return a === i ? (e.enter(`thematicBreakSequence`), o(a)) : r >= 3 && (a === null || z(a)) ? (e.exit(`thematicBreak`), t(a)) : n(a);
		}
		function o(t) {
			return t === i ? (e.consume(t), r++, o) : (e.exit(`thematicBreakSequence`), V(t) ? H(e, a, `whitespace`)(t) : a(t));
		}
	}
}, U = {
	continuation: { tokenize: function(e, t, n) {
		let r = this;
		return r.containerState._closeFlow = void 0, e.check(pc, function(n) {
			return r.containerState.furtherBlankLines = r.containerState.furtherBlankLines || r.containerState.initialBlankLine, H(e, t, `listItemIndent`, r.containerState.size + 1)(n);
		}, function(n) {
			return r.containerState.furtherBlankLines || !V(n) ? (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, i(n)) : (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, e.attempt(Cl, t, i)(n));
		});
		function i(i) {
			return r.containerState._closeFlow = !0, r.interrupt = void 0, H(e, e.attempt(U, t, n), `linePrefix`, r.parser.constructs.disable.null.includes(`codeIndented`) ? void 0 : 4)(i);
		}
	} },
	exit: function(e) {
		e.exit(this.containerState.type);
	},
	name: `list`,
	tokenize: function(e, t, n) {
		let r = this, i = r.events[r.events.length - 1], a = i && i[1].type === `linePrefix` ? i[2].sliceSerialize(i[1], !0).length : 0, o = 0;
		return function(t) {
			let i = r.containerState.type || (t === 42 || t === 43 || t === 45 ? `listUnordered` : `listOrdered`);
			if (i === `listUnordered` ? !r.containerState.marker || t === r.containerState.marker : Cs(t)) {
				if (r.containerState.type || (r.containerState.type = i, e.enter(i, { _container: !0 })), i === `listUnordered`) return e.enter(`listItemPrefix`), t === 42 || t === 45 ? e.check(xl, n, c)(t) : c(t);
				if (!r.interrupt || t === 49) return e.enter(`listItemPrefix`), e.enter(`listItemValue`), s(t);
			}
			return n(t);
		};
		function s(t) {
			return Cs(t) && ++o < 10 ? (e.consume(t), s) : (!r.interrupt || o < 2) && (r.containerState.marker ? t === r.containerState.marker : t === 41 || t === 46) ? (e.exit(`listItemValue`), c(t)) : n(t);
		}
		function c(t) {
			return e.enter(`listItemMarker`), e.consume(t), e.exit(`listItemMarker`), r.containerState.marker = r.containerState.marker || t, e.check(pc, r.interrupt ? n : l, e.attempt(Sl, d, u));
		}
		function l(e) {
			return r.containerState.initialBlankLine = !0, a++, d(e);
		}
		function u(t) {
			return V(t) ? (e.enter(`listItemPrefixWhitespace`), e.consume(t), e.exit(`listItemPrefixWhitespace`), d) : n(t);
		}
		function d(n) {
			return r.containerState.size = a + r.sliceSerialize(e.exit(`listItemPrefix`), !0).length, t(n);
		}
	}
}, Sl = {
	partial: !0,
	tokenize: function(e, t, n) {
		let r = this;
		return H(e, function(e) {
			let i = r.events[r.events.length - 1];
			return !V(e) && i && i[1].type === `listItemPrefixWhitespace` ? t(e) : n(e);
		}, `listItemPrefixWhitespace`, r.parser.constructs.disable.null.includes(`codeIndented`) ? void 0 : 5);
	}
}, Cl = {
	partial: !0,
	tokenize: function(e, t, n) {
		let r = this;
		return H(e, function(e) {
			let i = r.events[r.events.length - 1];
			return i && i[1].type === `listItemIndent` && i[2].sliceSerialize(i[1], !0).length === r.containerState.size ? t(e) : n(e);
		}, `listItemIndent`, r.containerState.size + 1);
	}
}, wl = {
	name: `setextUnderline`,
	resolveTo: function(e, t) {
		let n = new ic(), r = e.length, i, a, o;
		for (; r--;) if (e[r][0] === `enter`) {
			if (e[r][1].type === `content`) {
				i = r;
				break;
			}
			e[r][1].type === `paragraph` && (a = r);
		} else e[r][1].type === `content` && n.add(r, 1, []), !o && e[r][1].type === `definition` && (o = r);
		let s = {
			type: `setextHeading`,
			start: { ...e[i][1].start },
			end: { ...e[e.length - 1][1].end }
		};
		return e[a][1].type = `setextHeadingText`, o ? (n.add(a, 0, [[
			`enter`,
			s,
			t
		]]), n.add(o + 1, 0, [[
			`exit`,
			e[i][1],
			t
		]]), e[i][1].end = { ...e[o][1].end }) : e[i][1] = s, n.add(e.length, 0, [[
			`exit`,
			s,
			t
		]]), n.consume(e), e;
	},
	tokenize: function(e, t, n) {
		let r = this, i;
		return function(t) {
			let o = r.events.length, s;
			for (; o--;) if (r.events[o][1].type !== `lineEnding` && r.events[o][1].type !== `linePrefix` && r.events[o][1].type !== `content`) {
				s = r.events[o][1].type === `paragraph`;
				break;
			}
			return !r.parser.lazy[r.now().line] && (r.interrupt || s) ? (e.enter(`setextHeadingLine`), i = t, function(t) {
				return e.enter(`setextHeadingLineSequence`), a(t);
			}(t)) : n(t);
		};
		function a(t) {
			return t === i ? (e.consume(t), a) : (e.exit(`setextHeadingLineSequence`), V(t) ? H(e, o, `lineSuffix`)(t) : o(t));
		}
		function o(r) {
			return r === null || z(r) ? (e.exit(`setextHeadingLine`), t(r)) : n(r);
		}
	}
}, Tl = { tokenize: function(e) {
	let t = this, n = e.attempt(pc, function(r) {
		if (r === null) e.consume(r);
		else return e.enter(`lineEndingBlank`), e.consume(r), e.exit(`lineEndingBlank`), t.currentConstruct = void 0, n;
	}, e.attempt(this.parser.constructs.flowInitial, r, H(e, e.attempt(this.parser.constructs.flow, r, e.attempt(Ec, r)), `linePrefix`)));
	return n;
	function r(r) {
		if (r === null) e.consume(r);
		else return e.enter(`lineEnding`), e.consume(r), e.exit(`lineEnding`), t.currentConstruct = void 0, n;
	}
} }, El = { resolveAll: ru() }, eu = nu(`string`), tu = nu(`text`);
function nu(e) {
	return {
		resolveAll: ru(e === `text` ? iu : void 0),
		tokenize: function(t) {
			let n = this, r = this.parser.constructs[e], i = t.attempt(r, a, o);
			return a;
			function a(e) {
				return c(e) ? i(e) : o(e);
			}
			function o(e) {
				if (e === null) t.consume(e);
				else return t.enter(`data`), t.consume(e), s;
			}
			function s(e) {
				return c(e) ? (t.exit(`data`), i(e)) : (t.consume(e), s);
			}
			function c(e) {
				if (e === null) return !0;
				let t = r[e], i = -1;
				if (t) for (; ++i < t.length;) {
					let e = t[i];
					if (!e.previous || e.previous.call(n, n.previous)) return !0;
				}
				return !1;
			}
		}
	};
}
function ru(e) {
	return function(t, n) {
		let r = -1, i;
		for (; ++r <= t.length;) i === void 0 ? t[r] && t[r][1].type === `data` && (i = r, r++) : t[r] && t[r][1].type === `data` || (r !== i + 2 && (t[i][1].end = t[r - 1][1].end, t.splice(i + 2, r - i - 2), r = i + 2), i = void 0);
		return e ? e(t, n) : t;
	};
}
function iu(e, t) {
	let n = new ic(), r = 0;
	for (; ++r <= e.length;) if ((r === e.length || e[r][1].type === `lineEnding`) && e[r - 1][1].type === `data`) {
		let i = e[r - 1][1], a = t.sliceStream(i), o = a.length, s = -1, c = 0, l;
		for (; o--;) {
			let e = a[o];
			if (typeof e == `string`) {
				for (s = e.length; e.charCodeAt(s - 1) === 32;) c++, s--;
				if (s) break;
				s = -1;
			} else if (e === -2) l = !0, c++;
			else if (e !== -1) {
				o++;
				break;
			}
		}
		if (t._contentTypeTextTrailing && r === e.length && (c = 0), c) {
			let a = {
				type: r === e.length || l || c < 2 ? `lineSuffix` : `hardBreakTrailing`,
				start: {
					_bufferIndex: o ? s : i.start._bufferIndex + s,
					_index: i.start._index + o,
					line: i.end.line,
					column: i.end.column - c,
					offset: i.end.offset - c
				},
				end: { ...i.end }
			};
			i.end = { ...a.start }, i.start.offset === i.end.offset ? Object.assign(i, a) : n.add(r, 0, [[
				`enter`,
				a,
				t
			], [
				`exit`,
				a,
				t
			]]);
		}
		r++;
	}
	return n.consume(e), e;
}
var au = e({
	attentionMarkers: () => pu,
	contentInitial: () => su,
	disable: () => mu,
	document: () => ou,
	flow: () => lu,
	flowInitial: () => cu,
	insideSpan: () => fu,
	string: () => uu,
	text: () => du
});
const ou = {
	42: U,
	43: U,
	45: U,
	48: U,
	49: U,
	50: U,
	51: U,
	52: U,
	53: U,
	54: U,
	55: U,
	56: U,
	57: U,
	62: mc
}, su = { 91: al }, cu = {
	[-2]: yc,
	[-1]: yc,
	32: yc
}, lu = {
	35: cl,
	42: xl,
	45: [wl, xl],
	60: dl,
	61: wl,
	95: xl,
	96: vc,
	126: vc
}, uu = {
	38: gc,
	92: hc
}, du = {
	[-5]: bl,
	[-4]: bl,
	[-3]: bl,
	33: vl,
	38: gc,
	42: uc,
	60: [fc, pl],
	91: yl,
	92: [sl, hc],
	93: ml,
	95: uc,
	96: xc
}, fu = { null: [uc, El] }, pu = { null: [42, 95] }, mu = { null: [] };
function hu(e, t, n) {
	let r = {
		_bufferIndex: -1,
		_index: 0,
		line: n && n.line || 1,
		column: n && n.column || 1,
		offset: n && n.offset || 0
	}, i = {}, a = [], o = [], s = [], c = {
		attempt: g(function(e, t) {
			_(e, t.from);
		}),
		check: g(h),
		consume: function(e) {
			z(e) ? (r.line++, r.column = 1, r.offset += e === -3 ? 2 : 1, v()) : e !== -1 && (r.column++, r.offset++), r._bufferIndex < 0 ? r._index++ : (r._bufferIndex++, r._bufferIndex === o[r._index].length && (r._bufferIndex = -1, r._index++)), l.previous = e;
		},
		enter: function(e, t) {
			let n = t || {};
			return n.type = e, n.start = f(), l.events.push([
				`enter`,
				n,
				l
			]), s.push(n), n;
		},
		exit: function(e) {
			let t = s.pop();
			return t.end = f(), l.events.push([
				`exit`,
				t,
				l
			]), t;
		},
		interrupt: g(h, { interrupt: !0 })
	}, l = {
		code: null,
		containerState: {},
		defineSkip: function(e) {
			i[e.line] = e.column, v();
		},
		events: [],
		now: f,
		parser: e,
		previous: null,
		sliceSerialize: function(e, t) {
			return _u(d(e), t);
		},
		sliceStream: d,
		write: function(e) {
			return o = I(o, e), p(), o[o.length - 1] === null ? (_(t, 0), l.events = lc(a, l.events, l), l.events) : [];
		}
	}, u = t.tokenize.call(l, c);
	return t.resolveAll && a.push(t), l;
	function d(e) {
		return gu(o, e);
	}
	function f() {
		let { _bufferIndex: e, _index: t, line: n, column: i, offset: a } = r;
		return {
			_bufferIndex: e,
			_index: t,
			line: n,
			column: i,
			offset: a
		};
	}
	function p() {
		for (; r._index < o.length;) {
			let e = o[r._index];
			if (typeof e == `string`) {
				let t = r._index;
				for (r._bufferIndex < 0 && (r._bufferIndex = 0); r._index === t && r._bufferIndex < e.length;) m(e.charCodeAt(r._bufferIndex));
			} else m(e);
		}
	}
	function m(e) {
		u = u(e);
	}
	function h(e, t) {
		t.restore();
	}
	function g(e, t) {
		return function(n, i, a) {
			let o, u, d, p;
			return Array.isArray(n) ? m(n) : `tokenize` in n ? m([n]) : function(e) {
				return function(t) {
					let n = t !== null && e[t], r = t !== null && e.null;
					return m([...Array.isArray(n) ? n : n ? [n] : [], ...Array.isArray(r) ? r : r ? [r] : []])(t);
				};
			}(n);
			function m(e) {
				return o = e, u = 0, e.length === 0 ? a : h(e[u]);
			}
			function h(e) {
				return function(n) {
					return p = function() {
						let e = f(), t = l.previous, n = l.currentConstruct, i = l.events.length, a = Array.from(s);
						return {
							from: i,
							restore: function() {
								r = e, l.previous = t, l.currentConstruct = n, l.events.length = i, s = a, v();
							}
						};
					}(), d = e, e.partial || (l.currentConstruct = e), e.name && l.parser.constructs.disable.null.includes(e.name) ? _(n) : e.tokenize.call(t ? Object.assign(Object.create(l), t) : l, c, g, _)(n);
				};
			}
			function g(t) {
				return e(d, p), i;
			}
			function _(e) {
				return p.restore(), ++u < o.length ? h(o[u]) : a;
			}
		};
	}
	function _(e, t) {
		e.resolveAll && !a.includes(e) && a.push(e), e.resolve && ms(l.events, t, l.events.length - t, e.resolve(l.events.slice(t), l)), e.resolveTo && (l.events = e.resolveTo(l.events, l));
	}
	function v() {
		r.line in i && r.column < 2 && (r.column = i[r.line], r.offset += i[r.line] - 1);
	}
}
function gu(e, t) {
	let n = t.start._index, r = t.start._bufferIndex, i = t.end._index, a = t.end._bufferIndex, o;
	if (n === i) o = [e[n].slice(r, a)];
	else {
		if (o = e.slice(n, i), r > -1) {
			let e = o[0];
			typeof e == `string` ? o[0] = e.slice(r) : o.shift();
		}
		a > 0 && o.push(e[i].slice(0, a));
	}
	return o;
}
function _u(e, t) {
	let n = -1, r = [], i;
	for (; ++n < e.length;) {
		let a = e[n], o;
		if (typeof a == `string`) o = a;
		else switch (a) {
			case -5:
				o = `\r`;
				break;
			case -4:
				o = `
`;
				break;
			case -3:
				o = `\r
`;
				break;
			case -2:
				o = t ? ` ` : `	`;
				break;
			case -1:
				if (!t && i) continue;
				o = ` `;
				break;
			default: o = String.fromCharCode(a);
		}
		i = a === -2, r.push(o);
	}
	return r.join(``);
}
function vu(e) {
	let t = {
		constructs: gs([au, ...(e || {}).extensions || []]),
		content: n(rc),
		defined: [],
		document: n(oc),
		flow: n(Tl),
		lazy: {},
		string: n(eu),
		text: n(tu)
	};
	return t;
	function n(e) {
		return function(n) {
			return hu(t, e, n);
		};
	}
}
const yu = /[\0\t\n\r]/g;
function bu() {
	let e = 1, t = ``, n = !0, r;
	return function(i, a, o) {
		i = t + (typeof i == `string` ? i.toString() : new TextDecoder(a || void 0).decode(i));
		let s = [], c = 0;
		for (t = ``, n &&= (i.charCodeAt(0) === 65279 && c++, void 0); c < i.length;) {
			yu.lastIndex = c;
			let n = yu.exec(i), a = n && n.index !== void 0 ? n.index : i.length, o = i.charCodeAt(a);
			if (!n) {
				t = i.slice(c);
				break;
			}
			if (o === 10 && c === a && r) s.push(-3), r = void 0;
			else switch (r &&= (s.push(-5), void 0), c < a && (s.push(i.slice(c, a)), e += a - c), o) {
				case 0:
					s.push(65533), e++;
					break;
				case 9: {
					let t = Math.ceil(e / 4) * 4;
					for (s.push(-2); e++ < t;) s.push(-1);
					break;
				}
				case 10:
					s.push(-4), e = 1;
					break;
				default: r = !0, e = 1;
			}
			c = a + 1;
		}
		return o && (r && s.push(-5), t && s.push(t), s.push(null)), s;
	};
}
const xu = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
function Su(e, t, n) {
	if (t) return t;
	if (n.charCodeAt(0) === 35) {
		let e = n.charCodeAt(1), t = e === 120 || e === 88;
		return ys(n.slice(t ? 2 : 1), t ? 16 : 10);
	}
	return ps(n) || e;
}
function Cu(e) {
	return !e || typeof e != `object` ? `` : `position` in e || `type` in e ? Tu(e.position) : `start` in e || `end` in e ? Tu(e) : `line` in e || `column` in e ? wu(e) : ``;
}
function wu(e) {
	return Eu(e && e.line) + `:` + Eu(e && e.column);
}
function Tu(e) {
	return wu(e && e.start) + `-` + wu(e && e.end);
}
function Eu(e) {
	return e && typeof e == `number` ? e : 1;
}
const ed = {}.hasOwnProperty;
function td(e, t, n) {
	return t && typeof t == `object` && (n = t, t = void 0), nd(n)(function(e) {
		for (; !wc(e););
		return e;
	}(vu(n).document().write(bu()(e, t, !0))));
}
function nd(e) {
	let t = {
		afterExit: [],
		beforeEnter: [],
		transforms: [],
		canContainEols: [
			`emphasis`,
			`fragment`,
			`heading`,
			`paragraph`,
			`strong`
		],
		enter: {
			autolink: a(y),
			autolinkProtocol: d,
			autolinkEmail: d,
			atxHeading: a(g),
			blockQuote: a(function() {
				return {
					type: `blockquote`,
					children: [],
					position: void 0
				};
			}),
			characterEscape: d,
			characterReference: d,
			codeFenced: a(h),
			codeFencedFenceInfo: o,
			codeFencedFenceMeta: o,
			codeIndented: a(h, o),
			codeText: a(function() {
				return {
					type: `inlineCode`,
					value: ``,
					position: void 0
				};
			}, o),
			codeTextData: d,
			data: d,
			codeFlowValue: d,
			definition: a(function() {
				return {
					type: `definition`,
					identifier: ``,
					label: null,
					title: null,
					url: ``,
					position: void 0
				};
			}),
			definitionDestinationString: o,
			definitionLabelString: o,
			definitionTitleString: o,
			emphasis: a(function() {
				return {
					type: `emphasis`,
					children: [],
					position: void 0
				};
			}),
			hardBreakEscape: a(_),
			hardBreakTrailing: a(_),
			htmlFlow: a(v, o),
			htmlFlowData: d,
			htmlText: a(v, o),
			htmlTextData: d,
			image: a(function() {
				return {
					type: `image`,
					title: null,
					url: ``,
					alt: null,
					position: void 0
				};
			}),
			label: o,
			link: a(y),
			listItem: a(function(e) {
				return {
					type: `listItem`,
					spread: e._spread,
					checked: null,
					children: [],
					position: void 0
				};
			}),
			listItemValue: function(e) {
				if (this.data.expectingFirstListItemValue) {
					let t = this.stack[this.stack.length - 2];
					t.start = Number.parseInt(this.sliceSerialize(e), 10), this.data.expectingFirstListItemValue = void 0;
				}
			},
			listOrdered: a(b, function() {
				this.data.expectingFirstListItemValue = !0;
			}),
			listUnordered: a(b),
			paragraph: a(function() {
				return {
					type: `paragraph`,
					children: [],
					position: void 0
				};
			}),
			reference: function() {
				this.data.referenceType = `collapsed`;
			},
			referenceString: o,
			resourceDestinationString: o,
			resourceTitleString: o,
			setextHeading: a(g),
			strong: a(function() {
				return {
					type: `strong`,
					children: [],
					position: void 0
				};
			}),
			thematicBreak: a(function() {
				return {
					type: `thematicBreak`,
					position: void 0
				};
			})
		},
		exit: {
			atxHeading: c(),
			atxHeadingSequence: function(e) {
				let t = this.stack[this.stack.length - 1];
				t.depth ||= this.sliceSerialize(e).length;
			},
			autolink: c(),
			autolinkEmail: function(e) {
				f.call(this, e);
				let t = this.stack[this.stack.length - 1];
				t.url = `mailto:` + this.sliceSerialize(e);
			},
			autolinkProtocol: function(e) {
				f.call(this, e);
				let t = this.stack[this.stack.length - 1];
				t.url = this.sliceSerialize(e);
			},
			blockQuote: c(),
			characterEscapeValue: f,
			characterReferenceMarkerHexadecimal: m,
			characterReferenceMarkerNumeric: m,
			characterReferenceValue: function(e) {
				let t = this.sliceSerialize(e), n = this.data.characterReferenceType, r;
				n ? (r = ys(t, n === `characterReferenceMarkerNumeric` ? 10 : 16), this.data.characterReferenceType = void 0) : r = ps(t);
				let i = this.stack[this.stack.length - 1];
				i.value += r;
			},
			characterReference: function(e) {
				let t = this.stack.pop();
				t.position.end = rd(e.end);
			},
			codeFenced: c(function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.value = e.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ``), this.data.flowCodeInside = void 0;
			}),
			codeFencedFence: function() {
				this.data.flowCodeInside || (this.buffer(), this.data.flowCodeInside = !0);
			},
			codeFencedFenceInfo: function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.lang = e;
			},
			codeFencedFenceMeta: function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.meta = e;
			},
			codeFlowValue: f,
			codeIndented: c(function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.value = e.replace(/(\r?\n|\r)$/g, ``);
			}),
			codeText: c(function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.value = e;
			}),
			codeTextData: f,
			data: f,
			definition: c(),
			definitionDestinationString: function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.url = e;
			},
			definitionLabelString: function(e) {
				let t = this.resume(), n = this.stack[this.stack.length - 1];
				n.label = t, n.identifier = bs(this.sliceSerialize(e)).toLowerCase();
			},
			definitionTitleString: function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.title = e;
			},
			emphasis: c(),
			hardBreakEscape: c(p),
			hardBreakTrailing: c(p),
			htmlFlow: c(function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.value = e;
			}),
			htmlFlowData: f,
			htmlText: c(function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.value = e;
			}),
			htmlTextData: f,
			image: c(function() {
				let e = this.stack[this.stack.length - 1];
				if (this.data.inReference) {
					let t = this.data.referenceType || `shortcut`;
					e.type += `Reference`, e.referenceType = t, delete e.url, delete e.title;
				} else delete e.identifier, delete e.label;
				this.data.referenceType = void 0;
			}),
			label: function() {
				let e = this.stack[this.stack.length - 1], t = this.resume(), n = this.stack[this.stack.length - 1];
				this.data.inReference = !0, n.type === `link` ? n.children = e.children : n.alt = t;
			},
			labelText: function(e) {
				let t = this.sliceSerialize(e), n = this.stack[this.stack.length - 2];
				n.label = t.replace(xu, Su), n.identifier = bs(t).toLowerCase();
			},
			lineEnding: function(e) {
				let n = this.stack[this.stack.length - 1];
				if (this.data.atHardBreak) {
					let t = n.children[n.children.length - 1];
					t.position.end = rd(e.end), this.data.atHardBreak = void 0;
				} else !this.data.setextHeadingSlurpLineEnding && t.canContainEols.includes(n.type) && (d.call(this, e), f.call(this, e));
			},
			link: c(function() {
				let e = this.stack[this.stack.length - 1];
				if (this.data.inReference) {
					let t = this.data.referenceType || `shortcut`;
					e.type += `Reference`, e.referenceType = t, delete e.url, delete e.title;
				} else delete e.identifier, delete e.label;
				this.data.referenceType = void 0;
			}),
			listItem: c(),
			listOrdered: c(),
			listUnordered: c(),
			paragraph: c(),
			referenceString: function(e) {
				let t = this.resume(), n = this.stack[this.stack.length - 1];
				n.label = t, n.identifier = bs(this.sliceSerialize(e)).toLowerCase(), this.data.referenceType = `full`;
			},
			resourceDestinationString: function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.url = e;
			},
			resourceTitleString: function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.title = e;
			},
			resource: function() {
				this.data.inReference = void 0;
			},
			setextHeading: c(function() {
				this.data.setextHeadingSlurpLineEnding = void 0;
			}),
			setextHeadingLineSequence: function(e) {
				let t = this.stack[this.stack.length - 1];
				t.depth = this.sliceSerialize(e).codePointAt(0) === 61 ? 1 : 2;
			},
			setextHeadingText: function() {
				this.data.setextHeadingSlurpLineEnding = !0;
			},
			strong: c(),
			thematicBreak: c()
		}
	};
	id(t, (e || {}).mdastExtensions || []);
	let n = {};
	return function(e) {
		let a = {
			type: `root`,
			children: [],
			position: void 0
		}, c = {
			stack: [a],
			tokenStack: [],
			config: t,
			enter: s,
			exit: l,
			buffer: o,
			resume: u,
			data: n
		}, d = [], f = [], p = -1;
		for (; ++p < e.length;) f.push(e[p]), (e[p][1].type === `listOrdered` || e[p][1].type === `listUnordered`) && (e[p][0] === `enter` ? d.push(f.length - 1) : i(f, d.pop()));
		for (e = f, p = -1; ++p < e.length;) {
			let n = t[e[p][0]];
			e[p][0] === `enter` && t.beforeEnter.length > 0 && r(t.beforeEnter, {
				...c,
				sliceSerialize: e[p][2].sliceSerialize
			}, e[p][1]), ed.call(n, e[p][1].type) && n[e[p][1].type].call({
				...c,
				sliceSerialize: e[p][2].sliceSerialize
			}, e[p][1]), e[p][0] === `exit` && t.afterExit.length > 0 && r(t.afterExit, {
				...c,
				sliceSerialize: e[p][2].sliceSerialize
			}, e[p][1]);
		}
		if (c.tokenStack.length > 0) {
			let e = c.tokenStack[c.tokenStack.length - 1];
			(e[1] || od).call(c, void 0, e[0]);
		}
		for (a.position = {
			start: rd(e.length > 0 ? e[0][1].start : {
				line: 1,
				column: 1,
				offset: 0
			}),
			end: rd(e.length > 0 ? e[e.length - 2][1].end : {
				line: 1,
				column: 1,
				offset: 0
			})
		}, p = -1; ++p < t.transforms.length;) a = t.transforms[p](a) || a;
		return a;
	};
	function r(e, t, n) {
		let r = -1;
		for (; ++r < e.length;) e[r].call(t, n);
	}
	function i(e, t) {
		let n = e.length - 1, r = t - 1, i = -1, a = !1, o, s, c, l, u = [];
		for (; ++r <= n;) {
			let t = e[r];
			switch (t[1].type) {
				case `listUnordered`:
				case `listOrdered`:
				case `blockQuote`:
					t[0] === `enter` ? i++ : i--, l = void 0;
					break;
				case `lineEndingBlank`:
					t[0] === `enter` && (o && !l && !i && !c && (c = r), l = void 0);
					break;
				case `linePrefix`:
				case `listItemValue`:
				case `listItemMarker`:
				case `listItemPrefix`:
				case `listItemPrefixWhitespace`: break;
				default: l = void 0;
			}
			if (!i && t[0] === `enter` && t[1].type === `listItemPrefix` || i === -1 && t[0] === `exit` && (t[1].type === `listUnordered` || t[1].type === `listOrdered`)) {
				if (o) {
					let n = r;
					for (s = void 0; n--;) {
						let t = e[n];
						if (t[1].type === `lineEnding` || t[1].type === `lineEndingBlank`) {
							if (t[0] === `exit`) continue;
							s && (e[s][1].type = `lineEndingBlank`, a = !0), t[1].type = `lineEnding`, s = n;
						} else if (t[1].type !== `linePrefix` && t[1].type !== `blockQuotePrefix` && t[1].type !== `blockQuotePrefixWhitespace` && t[1].type !== `blockQuoteMarker` && t[1].type !== `listItemIndent`) break;
					}
					c && (!s || c < s) && (o._spread = !0), o.end = Object.assign({}, s ? e[s][1].start : t[1].end), u.push({
						at: s || r,
						event: [
							`exit`,
							o,
							t[2]
						]
					});
				}
				if (t[1].type === `listItemPrefix`) {
					let e = {
						type: `listItem`,
						_spread: !1,
						start: Object.assign({}, t[1].start),
						end: void 0
					};
					o = e, u.push({
						at: r,
						event: [
							`enter`,
							e,
							t[2]
						]
					}), c = void 0, l = !0;
				}
			}
		}
		let d = e.splice(t), f = 0;
		for (r = -1; ++r < d.length;) {
			for (; f < u.length && u[f].at === t + r;) e.push(u[f++].event);
			e.push(d[r]);
		}
		e[t][1]._spread = a;
	}
	function a(e, t) {
		return function(n) {
			s.call(this, e(n), n), t && t.call(this, n);
		};
	}
	function o() {
		this.stack.push({
			type: `fragment`,
			children: []
		});
	}
	function s(e, t, n) {
		this.stack[this.stack.length - 1].children.push(e), this.stack.push(e), this.tokenStack.push([t, n || void 0]), e.position = {
			start: rd(t.start),
			end: void 0
		};
	}
	function c(e) {
		return function(t) {
			e && e.call(this, t), l.call(this, t);
		};
	}
	function l(e, t) {
		let n = this.stack.pop(), r = this.tokenStack.pop();
		if (!r) throw Error("Cannot close `" + e.type + "` (" + Cu({
			start: e.start,
			end: e.end
		}) + `): it’s not open`);
		r[0].type !== e.type && (t ? t.call(this, e, r[0]) : (r[1] || od).call(this, e, r[0])), n.position.end = rd(e.end);
	}
	function u() {
		return function(e, t) {
			let n = cs;
			return ls(e, typeof n.includeImageAlt != `boolean` || n.includeImageAlt, typeof n.includeHtml != `boolean` || n.includeHtml);
		}(this.stack.pop());
	}
	function d(e) {
		let t = this.stack[this.stack.length - 1].children, n = t[t.length - 1];
		n && n.type === `text` || (n = {
			type: `text`,
			value: ``,
			position: void 0
		}, n.position = {
			start: rd(e.start),
			end: void 0
		}, t.push(n)), this.stack.push(n);
	}
	function f(e) {
		let t = this.stack.pop();
		t.value += this.sliceSerialize(e), t.position.end = rd(e.end);
	}
	function p() {
		this.data.atHardBreak = !0;
	}
	function m(e) {
		this.data.characterReferenceType = e.type;
	}
	function h() {
		return {
			type: `code`,
			lang: null,
			meta: null,
			value: ``,
			position: void 0
		};
	}
	function g() {
		return {
			type: `heading`,
			depth: 0,
			children: [],
			position: void 0
		};
	}
	function _() {
		return {
			type: `break`,
			position: void 0
		};
	}
	function v() {
		return {
			type: `html`,
			value: ``,
			position: void 0
		};
	}
	function y() {
		return {
			type: `link`,
			title: null,
			url: ``,
			children: [],
			position: void 0
		};
	}
	function b(e) {
		return {
			type: `list`,
			ordered: e.type === `listOrdered`,
			start: null,
			spread: e._spread,
			children: [],
			position: void 0
		};
	}
}
function rd(e) {
	return {
		line: e.line,
		column: e.column,
		offset: e.offset
	};
}
function id(e, t) {
	let n = -1;
	for (; ++n < t.length;) {
		let r = t[n];
		Array.isArray(r) ? id(e, r) : ad(e, r);
	}
}
function ad(e, t) {
	let n;
	for (n in t) if (ed.call(t, n)) switch (n) {
		case `canContainEols`:
		case `transforms`: {
			let r = t[n];
			r && e[n].push(...r);
			break;
		}
		case `afterExit`:
		case `beforeEnter`: {
			let r = t[n];
			r && e[n].push(r);
			break;
		}
		case `enter`:
		case `exit`: {
			let r = t[n];
			r && Object.assign(e[n], r);
		}
	}
}
function od(e, t) {
	throw Error(e ? "Cannot close `" + e.type + "` (" + Cu({
		start: e.start,
		end: e.end
	}) + "): a different token (`" + t.type + "`, " + Cu({
		start: t.start,
		end: t.end
	}) + `) is open` : "Cannot close document, a token (`" + t.type + "`, " + Cu({
		start: t.start,
		end: t.end
	}) + `) is still open`);
}
function sd() {
	return {
		enter: {
			table: cd,
			tableData: fd,
			tableHeader: fd,
			tableRow: ud
		},
		exit: {
			codeText: pd,
			table: ld,
			tableData: dd,
			tableHeader: dd,
			tableRow: dd
		}
	};
}
function cd(e) {
	let t = e._align;
	this.enter({
		type: `table`,
		align: t.map(function(e) {
			return e === `none` ? null : e;
		}),
		children: [],
		position: void 0
	}, e), this.data.inTable = !0;
}
function ld(e) {
	this.exit(e), this.data.inTable = void 0;
}
function ud(e) {
	this.enter({
		type: `tableRow`,
		children: [],
		position: void 0
	}, e);
}
function dd(e) {
	this.exit(e);
}
function fd(e) {
	this.enter({
		type: `tableCell`,
		children: [],
		position: void 0
	}, e);
}
function pd(e) {
	let t = this.resume();
	this.data.inTable && (t = t.replace(/\\([\\|])/g, md));
	let n = this.stack[this.stack.length - 1];
	n.type, n.value = t, this.exit(e);
}
function md(e, t) {
	return t === `|` ? t : e;
}
var hd = class {
	constructor() {
		this.map = [], this.index = /* @__PURE__ */ new Map();
	}
	add(e, t, n) {
		gd(this, e, t, n);
	}
	consume(e) {
		if (this.map.sort(function(e, t) {
			return e[0] - t[0];
		}), this.map.length === 0) return;
		let t = this.map.length, n = [];
		for (; t > 0;) --t, n.push(e.slice(this.map[t][0] + this.map[t][1]), this.map[t][2]), e.length = this.map[t][0];
		n.push(e.slice()), e.length = 0;
		let r = n.pop();
		for (; r;) {
			for (let t of r) e.push(t);
			r = n.pop();
		}
		this.map.length = 0, this.index.clear();
	}
};
function gd(e, t, n, r) {
	if (n === 0 && r.length === 0) return;
	let i = e.index.get(t);
	if (i) {
		i[1] += n, i[2].push(...r);
		return;
	}
	let a = [
		t,
		n,
		r
	];
	e.map.push(a), e.index.set(t, a);
}
function _d(e, t) {
	let n = !1, r = [];
	for (; t < e.length;) {
		let i = e[t];
		if (n) {
			if (i[0] === `enter`) i[1].type === `tableContent` && r.push(e[t + 1][1].type === `tableDelimiterMarker` ? `left` : `none`);
			else if (i[1].type === `tableContent`) {
				if (e[t - 1][1].type === `tableDelimiterMarker`) {
					let e = r.length - 1;
					r[e] = r[e] === `left` ? `center` : `right`;
				}
			} else if (i[1].type === `tableDelimiterRow`) break;
		} else i[0] === `enter` && i[1].type === `tableDelimiterRow` && (n = !0);
		t += 1;
	}
	return r;
}
function vd() {
	return { flow: { null: {
		name: `table`,
		tokenize: yd,
		resolveAll: bd
	} } };
}
function yd(e, t, n) {
	let r = this, i = 0, a = 0, o;
	return function(e) {
		let t = r.events.length - 1;
		for (; t > -1;) {
			let { type: e } = r.events[t][1];
			if (e === `lineEnding` || e === `linePrefix`) t--;
			else break;
		}
		let i = t > -1 ? r.events[t][1].type : null, a = i === `tableHead` || i === `tableRow` ? b : s;
		return a === b && r.parser.lazy[r.now().line] ? n(e) : a(e);
	};
	function s(t) {
		return e.enter(`tableHead`), e.enter(`tableRow`), t === 124 || (o = !0, a += 1), c(t);
	}
	function c(t) {
		return t === null ? n(t) : z(t) ? a > 1 ? (a = 0, r.interrupt = !0, e.exit(`tableRow`), e.enter(`lineEnding`), e.consume(t), e.exit(`lineEnding`), d) : n(t) : V(t) ? H(e, c, `whitespace`)(t) : (a += 1, o && (o = !1, i += 1), t === 124 ? (e.enter(`tableCellDivider`), e.consume(t), e.exit(`tableCellDivider`), o = !0, c) : (e.enter(`data`), l(t)));
	}
	function l(t) {
		return t === null || t === 124 || B(t) ? (e.exit(`data`), c(t)) : (e.consume(t), t === 92 ? u : l);
	}
	function u(t) {
		return t === 92 || t === 124 ? (e.consume(t), l) : l(t);
	}
	function d(t) {
		return r.interrupt = !1, r.parser.lazy[r.now().line] ? n(t) : (e.enter(`tableDelimiterRow`), o = !1, V(t) ? H(e, f, `linePrefix`, r.parser.constructs.disable.null.includes(`codeIndented`) ? void 0 : 4)(t) : f(t));
	}
	function f(t) {
		return t === 45 || t === 58 ? m(t) : t === 124 ? (o = !0, e.enter(`tableCellDivider`), e.consume(t), e.exit(`tableCellDivider`), p) : y(t);
	}
	function p(t) {
		return V(t) ? H(e, m, `whitespace`)(t) : m(t);
	}
	function m(t) {
		return t === 58 ? (a += 1, o = !0, e.enter(`tableDelimiterMarker`), e.consume(t), e.exit(`tableDelimiterMarker`), h) : t === 45 ? (a += 1, h(t)) : t === null || z(t) ? v(t) : y(t);
	}
	function h(t) {
		return t === 45 ? (e.enter(`tableDelimiterFiller`), g(t)) : y(t);
	}
	function g(t) {
		return t === 45 ? (e.consume(t), g) : t === 58 ? (o = !0, e.exit(`tableDelimiterFiller`), e.enter(`tableDelimiterMarker`), e.consume(t), e.exit(`tableDelimiterMarker`), _) : (e.exit(`tableDelimiterFiller`), _(t));
	}
	function _(t) {
		return V(t) ? H(e, v, `whitespace`)(t) : v(t);
	}
	function v(n) {
		return n === 124 ? f(n) : n === null || z(n) ? !o || i !== a ? y(n) : (e.exit(`tableDelimiterRow`), e.exit(`tableHead`), t(n)) : y(n);
	}
	function y(e) {
		return n(e);
	}
	function b(t) {
		return e.enter(`tableRow`), x(t);
	}
	function x(n) {
		return n === 124 ? (e.enter(`tableCellDivider`), e.consume(n), e.exit(`tableCellDivider`), x) : n === null || z(n) ? (e.exit(`tableRow`), t(n)) : V(n) ? H(e, x, `whitespace`)(n) : (e.enter(`data`), S(n));
	}
	function S(t) {
		return t === null || t === 124 || B(t) ? (e.exit(`data`), x(t)) : (e.consume(t), t === 92 ? ee : S);
	}
	function ee(t) {
		return t === 92 || t === 124 ? (e.consume(t), S) : S(t);
	}
}
function bd(e, t) {
	let n = -1, r = !0, i = 0, a = [
		0,
		0,
		0,
		0
	], o = [
		0,
		0,
		0,
		0
	], s = !1, c = 0, l, u, d, f = new hd();
	for (; ++n < e.length;) {
		let p = e[n], m = p[1];
		p[0] === `enter` ? m.type === `tableHead` ? (s = !1, c !== 0 && (Sd(f, t, c, l, u), u = void 0, c = 0), l = {
			type: `table`,
			start: Object.assign({}, m.start),
			end: Object.assign({}, m.end)
		}, f.add(n, 0, [[
			`enter`,
			l,
			t
		]])) : m.type === `tableRow` || m.type === `tableDelimiterRow` ? (r = !0, d = void 0, a = [
			0,
			0,
			0,
			0
		], o = [
			0,
			n + 1,
			0,
			0
		], s && (s = !1, u = {
			type: `tableBody`,
			start: Object.assign({}, m.start),
			end: Object.assign({}, m.end)
		}, f.add(n, 0, [[
			`enter`,
			u,
			t
		]])), i = m.type === `tableDelimiterRow` ? 2 : u ? 3 : 1) : i && (m.type === `data` || m.type === `tableDelimiterMarker` || m.type === `tableDelimiterFiller`) ? (r = !1, o[2] === 0 && (a[1] !== 0 && (o[0] = o[1], d = xd(f, t, a, i, void 0, d), a = [
			0,
			0,
			0,
			0
		]), o[2] = n)) : m.type === `tableCellDivider` && (r ? r = !1 : (a[1] !== 0 && (o[0] = o[1], d = xd(f, t, a, i, void 0, d)), a = o, o = [
			a[1],
			n,
			0,
			0
		])) : m.type === `tableHead` ? (s = !0, c = n) : m.type === `tableRow` || m.type === `tableDelimiterRow` ? (c = n, a[1] === 0 ? o[1] !== 0 && (d = xd(f, t, o, i, n, d)) : (o[0] = o[1], d = xd(f, t, a, i, n, d)), i = 0) : i && (m.type === `data` || m.type === `tableDelimiterMarker` || m.type === `tableDelimiterFiller`) && (o[3] = n);
	}
	for (c !== 0 && Sd(f, t, c, l, u), f.consume(t.events), n = -1; ++n < t.events.length;) {
		let e = t.events[n];
		e[0] === `enter` && e[1].type === `table` && (e[1]._align = _d(t.events, n));
	}
	return e;
}
function xd(e, t, n, r, i, a) {
	let o = r === 1 ? `tableHeader` : r === 2 ? `tableDelimiter` : `tableData`;
	n[0] !== 0 && (a.end = Object.assign({}, Cd(t.events, n[0])), e.add(n[0], 0, [[
		`exit`,
		a,
		t
	]]));
	let s = Cd(t.events, n[1]);
	if (a = {
		type: o,
		start: Object.assign({}, s),
		end: Object.assign({}, s)
	}, e.add(n[1], 0, [[
		`enter`,
		a,
		t
	]]), n[2] !== 0) {
		let i = Cd(t.events, n[2]), a = Cd(t.events, n[3]), o = {
			type: `tableContent`,
			start: Object.assign({}, i),
			end: Object.assign({}, a)
		};
		if (e.add(n[2], 0, [[
			`enter`,
			o,
			t
		]]), r !== 2) {
			let r = t.events[n[2]], i = t.events[n[3]];
			if (r[1].end = Object.assign({}, i[1].end), r[1].type = `chunkText`, r[1].contentType = `text`, n[3] > n[2] + 1) {
				let t = n[2] + 1, r = n[3] - n[2] - 1;
				e.add(t, r, []);
			}
		}
		e.add(n[3] + 1, 0, [[
			`exit`,
			o,
			t
		]]);
	}
	return i !== void 0 && (a.end = Object.assign({}, Cd(t.events, i)), e.add(i, 0, [[
		`exit`,
		a,
		t
	]]), a = void 0), a;
}
function Sd(e, t, n, r, i) {
	let a = [], o = Cd(t.events, n);
	i && (i.end = Object.assign({}, o), a.push([
		`exit`,
		i,
		t
	])), r.end = Object.assign({}, o), a.push([
		`exit`,
		r,
		t
	]), e.add(n + 1, 0, a);
}
function Cd(e, t) {
	let n = e[t], r = n[0] === `enter` ? `start` : `end`;
	return n[1][r];
}
const wd = 15e5, Td = Object.freeze({
	maxSourceLength: 5e4,
	maxEdges: 5e3,
	maxNodes: 1e4,
	maxDepth: 100,
	maxOutputLength: 4e6,
	maxLayoutWork: wd
}), Ed = Object.keys(Td), ef = Object.freeze({
	maxSourceLength: `SOURCE_LIMIT`,
	maxEdges: `EDGE_LIMIT`,
	maxNodes: `NODE_LIMIT`,
	maxDepth: `DEPTH_LIMIT`,
	maxOutputLength: `OUTPUT_LIMIT`,
	maxLayoutWork: `LAYOUT_LIMIT`
}), tf = new Set(Object.values(ef)), nf = (e) => tf.has(e);
var rf = class extends RangeError {
	code = `LIMIT`;
	limit;
	max;
	found;
	constructor(e, t, n, r, i) {
		super(r, i), this.name = `LimitError`, this.limit = e, this.max = t, this.found = n;
	}
};
const af = (e, t) => {
	if (typeof t != `number` || Number.isNaN(t) || t < 0) throw TypeError(`Limit ${e} must be a non-negative number (Infinity for none).`);
	return t;
};
function of(e, t) {
	let n = { ...Td };
	if (e?.maxTextSize !== void 0 && (n.maxSourceLength = af(`maxTextSize`, e.maxTextSize)), e?.maxEdges !== void 0 && (n.maxEdges = af(`maxEdges`, e.maxEdges)), t) for (let e of Ed) {
		if (!Object.hasOwn(t, e)) continue;
		let r = t[e];
		r !== void 0 && (n[e] = af(e, r));
	}
	return Object.freeze(n);
}
function sf(e, t) {
	if (e.length > t.maxSourceLength) throw new rf(`maxSourceLength`, t.maxSourceLength, e.length, `The diagram text is ${e.length} characters long, over the limit of ${t.maxSourceLength}. The limit is set by the page or app that renders the diagram (maxTextSize).`);
}
function cf(e, t) {
	if (e.length > t.maxOutputLength) throw new rf(`maxOutputLength`, t.maxOutputLength, e.length, `The rendered SVG is ${e.length} characters long, over the limit of ${t.maxOutputLength}.`);
}
const lf = /call stack|too much recursion/i;
function uf(e) {
	if (e instanceof rf) return e;
	if (e instanceof Error && (e instanceof RangeError || e.name === `InternalError`) && lf.test(e.message)) return new rf(`maxDepth`, void 0, void 0, `The diagram is nested too deeply to draw.`, { cause: e });
}
const df = `The limit is set by the page or app that renders the diagram.`;
function ff(e, t, n, r, i, a) {
	let o = r ?? Td[t];
	n > o && n - 1 <= o && e.error(ef[t], `The diagram has more than ${o} ${i}, the limit. ${df}`, a);
}
function pf(e, t, n) {
	let r = n ?? Td.maxDepth, i = t.find((e) => e.depth > r);
	i && e.error(ef.maxDepth, `The diagram is nested ${i.depth} deep here, over the limit of ${r}. ${df}`, i.range);
}
function mf(e, t, n) {
	let r = t;
	for (; r < e.length && n(e.charCodeAt(r));) r++;
	return r;
}
function W(e, t) {
	let n = t;
	for (; n < e.length;) {
		let t = e.charCodeAt(n);
		if (t === 10 || t === 13) break;
		n++;
	}
	return n;
}
function hf(e, t) {
	let n = e.charCodeAt(t);
	return n === 10 ? 1 : n === 13 ? e.charCodeAt(t + 1) === 10 ? 2 : 1 : 0;
}
function gf(e) {
	return e < 128 ? e === 32 || e >= 9 && e <= 13 : e === 160 || e === 5760 || e >= 8192 && e <= 8202 || e === 8232 || e === 8233 || e === 8239 || e === 8287 || e === 12288 || e === 65279;
}
function _f(e) {
	return e >= 48 && e <= 57;
}
function vf(e) {
	return e >= 65 && e <= 90 || e >= 97 && e <= 122;
}
function yf(e) {
	return vf(e) || _f(e) || e === 95;
}
function bf(e) {
	return e === 32 || e === 9;
}
var xf = class {
	list = [];
	add(e, t, n, r, i) {
		let a = {
			severity: e,
			code: t,
			message: n,
			range: r,
			...i
		};
		return this.list.push(a), a;
	}
	error(e, t, n, r) {
		return this.add(`error`, e, t, n, r);
	}
	warning(e, t, n, r) {
		return this.add(`warning`, e, t, n, r);
	}
	unexpected(e, t, n, r, i, a) {
		let o = a ? `; ${a}` : ``;
		return this.error(e, `Expected ${Sf(n)}, got ${r}${o}.`, t, {
			...i,
			expected: n
		});
	}
	get hasErrors() {
		return this.list.some((e) => e.severity === `error`);
	}
};
function Sf(e) {
	return e.length < 2 ? e[0] ?? `something else` : `${e.slice(0, -1).join(`, `)} or ${e[e.length - 1]}`;
}
function Cf(e) {
	return e.length < 2 ? e.join(``) : `${e.slice(0, -1).join(`, `)} and ${e[e.length - 1]}`;
}
function wf(e, t) {
	if (t.start !== e.length || t.end !== e.length) return t;
	let n = e.length - 1;
	for (; n >= 0 && gf(e.charCodeAt(n));) n--;
	if (n < 0) return t.start === 0 ? t : {
		start: 0,
		end: 0
	};
	let r = W(e, n + 1);
	return r === e.length ? t : {
		start: r,
		end: r
	};
}
function Tf(e, t) {
	if (!t) return;
	let n;
	for (let r = 0; r < t.length; r++) {
		let i = t[r], a = wf(e, i.range);
		a === i.range ? n && n.push(i) : (n ??= t.slice(0, r)).push({
			...i,
			range: a
		});
	}
	return n;
}
function Ef(e, t) {
	let n = wf(e, t.range), r = Tf(e, t.related);
	return n === t.range && r === void 0 ? t : r === void 0 ? {
		...t,
		range: n
	} : {
		...t,
		range: n,
		related: r
	};
}
var ep = class {
	src;
	starts = [0];
	constructor(e) {
		this.src = e;
		for (let t = 0; t < e.length; t++) {
			let n = e.charCodeAt(t);
			n === 13 && e.charCodeAt(t + 1) === 10 && t++, (n === 10 || n === 13) && this.starts.push(t + 1);
		}
	}
	get lineCount() {
		return this.starts.length;
	}
	position(e) {
		let t = Math.max(0, Math.min(e, this.src.length)), n = 0, r = this.starts.length - 1;
		for (; n < r;) {
			let e = n + r + 1 >> 1;
			(this.starts[e] ?? 0) <= t ? n = e : r = e - 1;
		}
		return {
			line: n,
			column: t - (this.starts[n] ?? 0)
		};
	}
	offset(e, t) {
		if (e >= this.starts.length) return this.src.length;
		let n = this.starts[Math.max(0, e)] ?? 0, r = this.starts[e + 1] ?? this.src.length;
		return e + 1 < this.starts.length && (r -= this.src.charCodeAt(r - 2) === 13 && this.src.charCodeAt(r - 1) === 10 ? 2 : 1), Math.min(n + Math.max(0, t), r);
	}
};
function tp(e, t, n, r) {
	let { line: i, column: a } = t.position(n.start), o = t.offset(i, 0), s = e.slice(o, t.offset(i, 2 ** 53 - 1)).replace(/\t/g, ` `), c = Math.max(1, Math.min(n.end, o + s.length) - n.start);
	return [`${String(i + 1).padStart(r)} | ${s}`, `${` `.repeat(r)} | ${` `.repeat(a)}${`^`.repeat(c)}`];
}
const np = {
	error: `Error`,
	warning: `Warning`,
	info: `Note`
};
function rp(e, t, n = new ep(e)) {
	let r = Ef(e, t), i = n.position(r.range.start), a = r.related ?? [], o = String(Math.max(i.line, ...a.map((e) => n.position(e.range.start).line)) + 1).length, s = [`${np[r.severity]} at line ${i.line + 1}, column ${i.column + 1}: ${r.message}`];
	s.push(...tp(e, n, r.range, o)), r.expected?.length && s.push(`Expected: ${r.expected.join(`, `)}`);
	for (let t of a) {
		let r = n.position(t.range.start);
		s.push(`Note at line ${r.line + 1}, column ${r.column + 1}: ${t.message}`), s.push(...tp(e, n, t.range, o));
	}
	return s.join(`
`);
}
const ip = new Map(Object.entries(ef).map(([e, t]) => [t, e]));
function ap(e) {
	let t = e.search(/[\r\n]/);
	return t === -1 ? e : e.slice(0, t);
}
function op(e, t, n) {
	if (e === void 0) return {
		offset: t,
		line: 1,
		column: 1
	};
	let r = n === 0 && t === e.length ? wf(e, {
		start: t,
		end: t
	}).start : t, i = new ep(e).position(r);
	return {
		offset: r,
		line: i.line + 1,
		column: i.column + 1
	};
}
function sp(e, t) {
	return t ? e === void 0 ? t : t.map((t) => Ef(e, t)) : [];
}
function cp(e, t) {
	return e.limit === void 0 ? e.cause instanceof rf ? e.cause.limit : t.map((e) => ip.get(e.code)).find((e) => e !== void 0) : e.limit;
}
var lp = class extends Error {
	code;
	shortMessage;
	line;
	column;
	offset;
	length;
	expected;
	diagnostics;
	limit;
	constructor(e, t, n = {}) {
		super(t, n.cause === void 0 ? void 0 : { cause: n.cause }), this.name = `MermaidError`, this.code = e, this.length = n.length ?? 0;
		let r = op(n.source, n.offset ?? 0, this.length);
		if (this.offset = r.offset, this.line = r.line, this.column = r.column, n.expected && (this.expected = n.expected), this.diagnostics = sp(n.source, n.diagnostics), this.shortMessage = this.diagnostics[0]?.message ?? ap(t), e === `LIMIT`) {
			let e = cp(n, this.diagnostics);
			e !== void 0 && (this.limit = e);
		}
	}
}, up = class extends lp {
	missing;
	constructor(e) {
		super(`NOT_LOADED`, `Not loaded: ${e.map((e) => `${e.kind} "${e.name}"`).join(`, `)}. Call prepare() or preload() first, or use render().`), this.name = `NotLoadedError`, this.missing = e;
	}
}, dp = class extends lp {
	diagramType;
	format;
	constructor(e, t) {
		super(`UNSUPPORTED_FORMAT`, `Diagram type "${e}" cannot be rendered as ${t}.`), this.name = `UnsupportedFormatError`, this.diagramType = e, this.format = t;
	}
};
const fp = /* @__PURE__ */ new Set([
	`UNKNOWN_SHAPE`,
	`SHAPE_DATA`,
	`LINK_STYLE_INDEX`,
	`UNKNOWN_DIRECTION`,
	`EMBED_DUPLICATE_ID`
]);
function pp(e, t) {
	var n;
	let r = t.filter((e) => e.severity === `error`), i = r.find((e) => nf(e.code)), a = (i ? [i, ...r.filter((e) => e !== i)] : r).map((t) => Ef(e, t)), o = a[0];
	if (!o) return;
	let s = rp(e, o, new ep(e));
	return a.length > 1 && (s += `
(${a.length - 1} more error${a.length > 2 ? `s` : ``})`), new lp((n = o.code, nf(n) ? `LIMIT` : fp.has(n) ? `SEMANTIC` : `SYNTAX`), s, {
		source: e,
		offset: o.range.start,
		length: o.range.end - o.range.start,
		expected: o.expected,
		diagnostics: a
	});
}
const mp = (e) => e.split(` `), hp = new Set(mp(`svg g path rect circle ellipse polygon polyline line text tspan a title desc image animate animateMotion defs linearGradient stop`)), gp = new Set(mp(`xmlns viewBox width height preserveAspectRatio class id role aria-roledescription aria-labelledby aria-describedby aria-label aria-hidden data-id data-ast data-mermaid-version data-p data-color-id data-venn-sets data-step style transform pointer-events cursor x y x1 y1 x2 y2 cx cy r rx ry dx dy d points fill fill-opacity fill-rule clip-rule stroke stroke-width stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity opacity filter color font-family font-size font-weight font-style text-anchor dominant-baseline text-decoration letter-spacing xml:space href target rel attributeName from to values keyTimes keyPoints calcMode path dur repeatCount offset stop-color stop-opacity gradientUnits`)), _p = /* @__PURE__ */ new Set([
	`defs`,
	`linearGradient`,
	`stop`
]), vp = /* @__PURE__ */ new Map([
	[`gradientUnits`, `linearGradient`],
	[`offset`, `stop`],
	[`stop-color`, `stop`],
	[`stop-opacity`, `stop`]
]), yp = {
	gradientUnits: `objectBoundingBox`,
	x1: `0`,
	y1: `0`,
	x2: `1`,
	y2: `0`
}, bp = /^[A-Za-z_][\w-]{0,63}-gradient$/, xp = /^([A-Za-z_][\w-]{0,63})-g-[0-9a-z]{1,7}$/, Sp = new Set(mp(`text tspan title desc`)), Cp = new Set(mp(`x y x1 y1 x2 y2 cx cy r dx dy stroke-miterlimit from to dur`)), wp = /* @__PURE__ */ new Set([`a`, `image`]), Tp = [
	`_self`,
	`_blank`,
	`_parent`,
	`_top`
], Ep = new Set(Tp), em = `noopener noreferrer`, tm = new Set([...hp].filter((e) => !_p.has(e))), nm = [
	`none`,
	`currentColor`,
	`transparent`
], rm = [`nonzero`, `evenodd`], im = {
	preserveAspectRatio: [
		`none`,
		`xMidYMid meet`,
		`xMinYMin meet`
	],
	role: [
		`img`,
		`graphics-document`,
		`math`,
		`presentation`
	],
	"aria-hidden": [`true`, `false`],
	"pointer-events": [
		`none`,
		`all`,
		`visiblePainted`
	],
	cursor: [`pointer`],
	fill: nm,
	stroke: nm,
	color: nm,
	"fill-rule": rm,
	"clip-rule": rm,
	"stroke-dasharray": [`none`],
	"stroke-linecap": [
		`butt`,
		`round`,
		`square`
	],
	"stroke-linejoin": [
		`miter`,
		`round`,
		`bevel`
	],
	"font-weight": [`normal`, `bold`],
	"font-style": [`normal`, `italic`],
	"text-anchor": [
		`start`,
		`middle`,
		`end`
	],
	"dominant-baseline": [
		`auto`,
		`middle`,
		`central`,
		`hanging`,
		`alphabetic`,
		`text-before-edge`
	],
	"text-decoration": [
		`underline`,
		`line-through`,
		`underline line-through`,
		`none`
	],
	"xml:space": [`preserve`],
	target: Tp,
	rel: [em],
	attributeName: [`stroke-dashoffset`, `opacity`],
	calcMode: [`linear`, `discrete`],
	repeatCount: [`indefinite`]
}, am = new Map([...gp].filter((e) => !vp.has(e) && e !== `href` && e !== `xmlns`).map((e) => {
	let t = new Set(im[e]);
	for (let e of t) if (O(e) !== e) throw Error(`${e} needs escaping`);
	return [e, t];
}));
function om(e) {
	return gp.has(e) && !vp.has(e);
}
function sm(e) {
	let t = Object.create(null);
	for (let n of e) t[n] = !0;
	return t;
}
const cm = sm(tm);
function lm(e) {
	if (typeof e != `string` || !cm[e]) throw TypeError(`<${e}> is not an allowed SVG element`);
}
function um(e, t) {
	if (vp.has(t)) throw TypeError(`${t} is not allowed on <${e}>`);
	if (!om(t)) throw TypeError(`${t} is not an allowed SVG attribute`);
	if (t === `href` && !wp.has(e)) throw TypeError(`href is not allowed on <${e}>`);
	if (t === `xmlns` && e !== `svg`) throw TypeError(`xmlns is only allowed on <svg>`);
}
function dm(e, t, n) {
	if (n !== void 0) return am.has(t) || um(e, t), hm(t, n);
}
function fm(e, t) {
	if (!Number.isFinite(e)) throw RangeError(`Cannot write the number ${e} into SVG`);
	if (e === 0) return `0`;
	let n = e.toFixed(t);
	if (n.includes(`e`)) return n;
	let r = n.length;
	for (; r > 0 && n[r - 1] === `0`;) r--;
	r > 0 && n[r - 1] === `.` && r--;
	let i = n.slice(0, r);
	return i === `-0` || i === `` ? `0` : i;
}
function pm(e) {
	let t = e.map((e) => fm(e, 6));
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = t[n], a = r !== 0 && i === `0` || r !== 1 && i === `1`, o = n > 0 && r !== e[n - 1] && i === t[n - 1];
		if (a || o) return e.map((e) => fm(e, 16)).join(`;`);
	}
	return t.join(`;`);
}
function mm(e) {
	if (!Number.isFinite(e) || e <= 0) throw RangeError(`Cannot write duration ${e} into SVG`);
	if (e >= 1e21) return String(e);
	let t = fm(e, 6);
	return t === `0` ? fm(e, 16) : t;
}
function hm(e, t) {
	if (typeof t == `number`) return e === `dur` ? mm(t) : k(t);
	if (typeof t == `string`) return t;
	if (Array.isArray(t)) {
		let n = t;
		for (let t of n) if (typeof t != `number`) throw TypeError(`${e} takes numbers`);
		let r = n;
		if (e === `viewBox`) return r.map(k).join(` `);
		if (e === `values` || e === `keyTimes` || e === `keyPoints`) return pm(r);
		if (e === `points`) {
			let e = ``;
			for (let t = 0; t + 1 < r.length; t += 2) e += (t === 0 ? `` : ` `) + k(r[t]) + `,` + k(r[t + 1]);
			return e;
		}
	}
	throw TypeError(`Unsupported value for ${e}`);
}
const gm = [
	``,
	``,
	``,
	``
];
let _m = 0;
function vm(e) {
	return gm[_m = _m + 1 & 3] = e;
}
function ym(e) {
	return gm[_m] === e || gm.includes(e);
}
var bm = class {
	#e = ``;
	moveTo(e, t) {
		return this.#e += `M` + k(e) + `,` + k(t), this;
	}
	lineTo(e, t) {
		return this.#e += `L` + k(e) + `,` + k(t), this;
	}
	curveTo(e, t, n, r, i, a) {
		return this.#e += `C` + k(e) + `,` + k(t) + ` ` + k(n) + `,` + k(r) + ` ` + k(i) + `,` + k(a), this;
	}
	quadTo(e, t, n, r) {
		return this.#e += `Q` + k(e) + `,` + k(t) + ` ` + k(n) + `,` + k(r), this;
	}
	arcTo(e, t, n, r, i, a, o) {
		return this.#e += `A` + k(e) + `,` + k(t) + ` ` + k(n) + ` ` + (r ? `1` : `0`) + `,` + (i ? `1` : `0`) + ` ` + k(a) + `,` + k(o), this;
	}
	close() {
		return this.#e += `Z`, this;
	}
	done() {
		return vm(this.#e);
	}
};
function xm() {
	return new bm();
}
function Sm(e, t) {
	return vm(`translate(${k(e)},${k(t)})`);
}
function Cm(e, t, n) {
	return vm(t === void 0 || n === void 0 ? `rotate(${k(e)})` : `rotate(${k(e)},${k(t)},${k(n)})`);
}
function wm(e, t = e) {
	return vm(`scale(${k(e)},${k(t)})`);
}
function Tm(...e) {
	return e.join(` `);
}
const Em = `#text`, eh = `#document`, th = `#raw`;
var nh = class {
	root = 0;
	#e = [eh];
	#t = [``];
	#n = [0];
	#r = [0];
	#i = [-1];
	#a = [-1];
	#o = [-1];
	#s = [-1];
	#c = [];
	#l = [];
	#u(e) {
		if (!Number.isInteger(e) || e < 0 || e >= this.#e.length) throw RangeError(`No such SVG node: ${e}`);
		return e;
	}
	#d(e, t, n) {
		let r = this.#e.length;
		this.#e.push(t), this.#t.push(n), this.#n.push(this.#c.length), this.#r.push(0), this.#i.push(e), this.#a.push(-1), this.#o.push(-1), this.#s.push(-1);
		let i = this.#o[e];
		return i === -1 ? this.#a[e] = r : this.#s[i] = r, this.#o[e] = r, r;
	}
	appendElement(e, t, n) {
		lm(t);
		let r = this.#d(e, t, ``);
		if (n) {
			let e = !1;
			for (let i in n) {
				let a = dm(t, i, n[i]);
				a !== void 0 && (i === `target` && a === `_blank` && (e = !0), this.#c.push(i), this.#l.push(a), this.#r[r] = this.#r[r] + 1);
			}
			e && t === `a` && this.#p(r, `rel`, em);
		}
		return r;
	}
	tagOf(e) {
		return this.#e[e];
	}
	appendStyleSheet(e, t) {
		let n = this.#d(e, `style`, ``);
		this.#d(n, Em, t);
	}
	appendRaw(e, t) {
		this.#d(e, th, t);
	}
	appendTextNode(e, t) {
		if (!Sp.has(this.#e[e])) throw TypeError(`<${this.#e[e]}> cannot hold text`);
		ce(t) !== `` && this.#d(e, Em, t);
	}
	#f(e, t) {
		let n = this.#n[e], r = n + this.#r[e];
		for (let e = n; e < r; e++) if (this.#c[e] === t) return e;
		return -1;
	}
	#p(e, t, n) {
		let r = this.#f(e, t);
		if (n === void 0) {
			if (r === -1) return;
			let t = this.#n[e] + this.#r[e];
			for (let e = r; e + 1 < t; e++) this.#c[e] = this.#c[e + 1], this.#l[e] = this.#l[e + 1];
			this.#r[e] = this.#r[e] - 1;
			return;
		}
		if (r !== -1) {
			this.#l[r] = n;
			return;
		}
		let i = this.#n[e], a = this.#r[e];
		if (i + a !== this.#c.length) {
			let t = this.#c.slice(i, i + a), n = this.#l.slice(i, i + a);
			this.#n[e] = this.#c.length, this.#c.push(...t), this.#l.push(...n);
		}
		this.#c.push(t), this.#l.push(n), this.#r[e] = a + 1;
	}
	#m(e) {
		let t = this.#e[e];
		return t !== Em && t !== eh && t !== th;
	}
	find(e) {
		let t = [], n = typeof e == `function` ? (t) => e(t, this) : (t) => (e.tag === void 0 || this.#e[t] === e.tag) && (e[`data-id`] === void 0 || this.getAttr(t, `data-id`) === e[`data-id`]) && (e.class === void 0 || (this.getAttr(t, `class`) ?? ``).split(/\s+/).includes(e.class)), r = [], i = this.#a[0];
		for (; i !== -1 || r.length > 0;) i === -1 ? i = this.#s[r.pop()] : (this.#m(i) && n(i) && t.push(i), r.push(i), i = this.#a[i]);
		return t;
	}
	tag(e) {
		let t = this.#u(e);
		return this.#m(t) ? this.#e[t] : void 0;
	}
	textOf(e) {
		let t = this.#u(e);
		return this.#e[t] === Em ? this.#t[t] : void 0;
	}
	getAttr(e, t) {
		let n = this.#u(e), r = this.#f(n, t);
		return r === -1 ? void 0 : this.#l[r];
	}
	setAttr(e, t, n) {
		let r = this.#u(e);
		if (!this.#m(r)) throw TypeError(`Only elements have attributes`);
		let i = this.#e[r], a = dm(i, t, n);
		t === `rel` && a !== void 0 && this.getAttr(e, `target`) === `_blank` && (a = em), this.#p(r, t, a), i === `a` && t === `target` && a === `_blank` && this.#p(r, `rel`, em);
	}
	append(e, t, n) {
		let r = this.#u(e);
		if (this.#e[r] === Em || this.#e[r] === th) throw TypeError(`Text nodes have no children`);
		return this.appendElement(r, t, n);
	}
	appendText(e, t) {
		this.appendTextNode(this.#u(e), t);
	}
	remove(e) {
		let t = this.#u(e);
		if (t === 0) throw TypeError(`The document node cannot be removed`);
		let n = this.#i[t];
		if (n === -1) return;
		let r = -1, i = this.#a[n];
		for (; i !== -1 && i !== t;) r = i, i = this.#s[i];
		if (i === -1) return;
		let a = this.#s[t];
		r === -1 ? this.#a[n] = a : this.#s[r] = a, this.#o[n] === t && (this.#o[n] = r), this.#i[t] = -1, this.#s[t] = -1;
	}
	children(e) {
		let t = [];
		for (let n = this.#a[this.#u(e)]; n !== -1; n = this.#s[n]) t.push(n);
		return t;
	}
	parent(e) {
		let t = this.#i[this.#u(e)];
		return t === -1 ? void 0 : t;
	}
	serialize() {
		let e = ``, t = [], n = this.#a[0];
		for (;;) {
			if (n === -1) {
				let r = t.pop();
				if (r === void 0) break;
				e += `</` + this.#e[r] + `>`, n = this.#s[r];
				continue;
			}
			let r = this.#e[n];
			if (r === Em || r === th) {
				e += r === th ? this.#t[n] : ce(this.#t[n]), n = this.#s[n];
				continue;
			}
			e += `<` + r;
			let i = this.#n[n], a = i + this.#r[n];
			for (let t = i; t < a; t++) e += ` ` + this.#c[t] + `="` + O(this.#l[t]) + `"`;
			let o = this.#a[n];
			o === -1 ? (e += `/>`, n = this.#s[n]) : (e += `>`, t.push(n), n = o);
		}
		return e;
	}
};
const rh = `data-ast`, ih = (e) => e?.[rh] === void 0 ? e : {
	...e,
	[rh]: void 0
}, ah = Object.freeze({}), oh = Object.create(null), sh = {
	d: 1,
	transform: 1,
	style: 2,
	stroke: 3,
	fill: 3
};
for (let [e, t] of am) oh[e] = {
	k: t.size ? [...t] : void 0,
	p: ` ${e}="`,
	t: sh[e] ?? 0
};
const ch = sm(Sp);
function lh(e, t, n, r, i) {
	t?.(n, r, i ?? ah, e) || e.leaf(r, i);
}
const uh = (e) => e === void 0 ? void 0 : `url(#${e.id})`, dh = Object.entries(yp).map(([e, t]) => ` ${e}="${t}"`).join(``), fh = (e, t) => `<stop offset="0" stop-color="${O(e)}"/><stop offset="1" stop-color="${O(t)}"/></linearGradient>`;
var ph = class {
	scope;
	ids = /* @__PURE__ */ new Map();
	taken = /* @__PURE__ */ new Set();
	markup = ``;
	constructor(e) {
		this.scope = e;
	}
	ref(e) {
		for (let t of [e.from, e.to]) if (Te(t) !== t) throw TypeError(`${JSON.stringify(t)} is not a stop colour`);
		let t = k(e.y ?? 0), n = ` x1="${k(e.x1)}" y1="${t}" x2="${k(e.x2)}" y2="${t}"`, r = n + e.from + ` ` + e.to, i = this.ids.get(r);
		if (i === void 0) {
			let t = r;
			for (; this.taken.has(i = `${this.scope}-g-${Tt(t)}`);) t += ` `;
			this.ids.set(r, i), this.taken.add(i), this.markup += `<linearGradient id="${i}" gradientUnits="userSpaceOnUse"${n}>` + fh(e.from, e.to);
		}
		return `url(#${i})`;
	}
};
function mh(e, t, n) {
	if (t === void 0 && !n) return e;
	let r = e.indexOf(`>`);
	if (r < 0 || e[r - 1] === `/`) throw Error(`SvgWriter: the gradient is referred to by an empty root`);
	let i = `<defs>` + (t ? `<linearGradient id="${O(t.id)}"${dh}>` + fh(t.start, t.stop) : ``) + (n?.markup ?? ``) + `</defs>`;
	return e.slice(0, r + 1) + i + e.slice(r + 1);
}
const hh = (e) => new ph(wt(e ? e() : `mermaid`));
function gh(e, t) {
	if (e !== `svg` || t !== 1) throw TypeError(`A theme style sheet must be a child of the root <svg>`);
}
function _h(e, t) {
	return !e.bold && !e.italic && !e.underline && !e.strike && !e.attrs ? t : {
		...t,
		...e.attrs,
		"font-weight": e.bold ? `bold` : e.attrs?.[`font-weight`],
		"font-style": e.italic ? `italic` : e.attrs?.[`font-style`],
		"text-decoration": e.underline ? e.strike ? `underline line-through` : `underline` : e.strike ? `line-through` : e.attrs?.[`text-decoration`]
	};
}
const vh = (e) => e.kind === `box`;
function yh(e, t, n) {
	e.open(`a`, {
		href: t.href,
		target: t.target,
		"text-decoration": n ? `underline` : void 0,
		cursor: `pointer`
	}), t.title && (e.open(`title`), e.text(t.title), e.close());
}
function bh(e, t, n) {
	return t === n || t && n && t.href === n.href && t.target === n.target && t.title === n.title ? t : (t && e.close(), n && yh(e, n, !0), n);
}
function xh(e, t, n, r) {
	let i = !1;
	for (let a of t) typeof a == `string` ? e.text(a) : wh(e, a, n, r) && (i = !0);
	return i;
}
const Sh = /* @__PURE__ */ new Set([
	`href`,
	`target`,
	`rel`,
	`cursor`
]);
function Ch(e, t, n) {
	let r;
	for (let e in t) {
		let n = t[e];
		n !== void 0 && !Sh.has(e) && ((r ??= {})[e] = n);
	}
	return r ? (e.open(n ? `tspan` : `g`, r), !0) : !1;
}
function wh(e, t, n, r = !1) {
	let i = n && t.tag === `a`, a = t.children;
	if (!a?.length) return i || e.leaf(t.tag, t.attrs), i;
	let o = i ? Ch(e, t.attrs, r) : (e.open(t.tag, t.attrs), !0), s = xh(e, a, n, r || Sp.has(t.tag));
	return o && e.close(), i || s;
}
function Th(e, t) {
	wh(e, t, !1);
}
function Eh(e) {
	let t = 0;
	for (let n of e) t += n.width ?? 0;
	return t;
}
const eg = (e, t) => e.left === !0 && e.width !== void 0 ? t - e.width / 2 : void 0, tg = (e, t) => e.indents?.[t] ?? 0, ng = (e) => e === void 0 ? `middle` : `start`;
function rg(e, t, n, r, i) {
	r ? i.nested ||= t.link !== void 0 : i.anchor = bh(e, i.anchor, t.link), e.open(`tspan`, _h(t, n)), e.text(t.text), e.close();
}
function ig(e, t, n, r, { class: i, fill: a, style: o, "data-id": s, cursor: c, transform: l } = ah, u) {
	let d = Sm(t, n);
	e.open(`g`, {
		class: i,
		fill: a,
		style: o,
		"data-id": s,
		cursor: c,
		transform: l === void 0 ? d : Tm(l, d)
	});
	let f = r.link !== void 0 && !u;
	f && yh(e, r.link, !1);
	let p = wh(e, r.node, f || u);
	return f && e.close(), e.close(), p || r.link !== void 0 && u;
}
function ag(e, t, n, r, i) {
	if (t.length === 0) return e.open(`tspan`, {
		x: n,
		y: r
	}), e.text(` `), e.close(), !1;
	let a = {
		anchor: void 0,
		nested: !1
	};
	for (let o = 0; o < t.length; o++) rg(e, t[o], o === 0 ? {
		x: n,
		y: r
	} : void 0, i, a);
	return a.anchor && e.close(), a.nested;
}
function og(e, t, n, r, i) {
	let a = n, o = !1;
	i.anchor = void 0;
	for (let n of t) vh(n) ? (i.anchor = bh(e, i.anchor, void 0), i.open &&= (e.close(), !1), i.nested = ig(e, a, r - n.baseline, n, i.attrs, i.inAnchor) || i.nested, o = !1, a += n.width) : (i.open ||= (e.open(`text`, i.textAttrs), i.textAttrs = {
		...i.textAttrs,
		id: void 0,
		[rh]: void 0
	}, !0), rg(e, n, o ? void 0 : {
		x: a,
		y: r
	}, i.inAnchor, i), o = !0, a += n.width ?? 0);
	i.anchor && e.close();
}
function sg(e, t, n, r, i, a) {
	let o = r - t.height / 2, s = eg(t, n), c = t.baselines, l = {
		anchor: void 0,
		nested: !1,
		open: !1,
		textAttrs: {
			...i,
			"text-anchor": `start`,
			"xml:space": `preserve`
		},
		attrs: i,
		inAnchor: a
	};
	for (let r = 0; r < t.lines.length; r++) {
		let i = t.lines[r], a = o + (c ? c[r] : r * t.lineHeight + t.baseline);
		og(e, i, s === void 0 ? n - Eh(i) / 2 : s + tg(t, r), a, l);
	}
	l.open && e.close(), l.nested && t.onNestedLink?.();
}
const cg = (e, t) => e !== void 0 && !vh(e) && !_h(e, void 0) && (!e.link || t), lg = (e) => !e || !(`text-anchor` in e) && !(`xml:space` in e);
function ug(e) {
	for (let t of e) if (t.length > 0 && (t.length !== 1 || !cg(t[0], !1))) return !1;
	return !0;
}
function dg(e, t, n, r, i, a) {
	let o = t.lines;
	if (o.length === 0) return;
	let s = o.length === 1 && o[0].length === 1 ? o[0][0] : void 0;
	if (cg(s, a)) {
		let a = eg(t, n);
		s.link && t.onNestedLink?.(), e.open(`text`, {
			...i,
			x: a === void 0 ? n : a + tg(t, 0),
			y: r - t.height / 2 + t.baseline,
			"text-anchor": ng(a)
		}), e.text(s.text), e.close();
		return;
	}
	if (o.some((e) => e.some(vh))) return sg(e, t, n, r, i, a);
	let c = eg(t, n), l = r - t.height / 2;
	e.open(`text`, {
		...i,
		"text-anchor": ng(c),
		"xml:space": `preserve`
	});
	let u = !1;
	for (let r = 0; r < o.length; r++) {
		let i = c === void 0 ? n : c + tg(t, r), s = l + r * t.lineHeight + t.baseline;
		ag(e, o[r], i, s, a) && (u = !0);
	}
	e.close(), u && t.onNestedLink?.();
}
var fg = class {
	gradient;
	draw;
	idPrefix;
	dataAst;
	out = ``;
	stack = [];
	pending = !1;
	ref;
	referred = !1;
	user;
	constructor(e, t, n, r) {
		this.gradient = e, this.draw = t, this.idPrefix = n, this.dataAst = r, this.ref = uh(e);
	}
	linearGradient(e) {
		return (this.user ??= hh(this.idPrefix)).ref(e);
	}
	stringAttr(e, t) {
		let n = e ? e.t : 0;
		return n === 1 ? ym(t) ? t : O(t) : n === 2 ? St(t) || O(t) : (n === 3 && this.ref !== void 0 && t === this.ref && (this.referred = !0), e?.k?.includes(t) ? t : O(t));
	}
	attrChunk(e, t, n) {
		let r = oh[t];
		r === void 0 && um(e, t);
		let i = r?.p ?? ` ${t}="`;
		return typeof n == `number` ? i + (t === `dur` ? mm(n) : k(n)) + `"` : typeof n == `string` ? i + this.stringAttr(r, n) + `"` : i + hm(t, n) + `"`;
	}
	attrs(e, t) {
		if (!t) return ``;
		let n = ``, r = e === `a` && t.target === `_blank`, i = this.dataAst, a = !1;
		for (let o in t) {
			let s = t[o];
			s === void 0 || !i && o === rh || (r && o === `rel` ? (a = !0, n += ` rel="${em}"`) : n += this.attrChunk(e, o, s));
		}
		return r && !a && (n += ` rel="${em}"`), n;
	}
	flush() {
		this.pending &&= (this.out += `>`, !1);
	}
	begin(e, t) {
		lm(e);
		let n = this.attrs(e, t);
		this.flush(), this.out += `<` + e + n;
	}
	open(e, t) {
		this.begin(e, t), this.pending = !0, this.stack.push(e);
	}
	close() {
		let e = this.stack.pop();
		if (e === void 0) throw Error(`SvgWriter.close() without a matching open()`);
		this.pending ? (this.out += `/>`, this.pending = !1) : this.out += `</` + e + `>`;
	}
	leaf(e, t) {
		this.begin(e, t), this.out += `/>`;
	}
	outline(e, t, n) {
		lh(this, this.draw, e, t, n);
	}
	plainEdge(e) {
		this.leaf(`path`, e);
	}
	text(e) {
		let t = this.stack[this.stack.length - 1];
		if (t === void 0 || !ch[t]) throw TypeError(`<${t ?? `document`}> cannot hold text`);
		let n = ce(e);
		n !== `` && (this.flush(), this.out += n);
	}
	writePlainMulti(e, t, n, r, i) {
		let a = eg(t, n), o = this.attrs(`text`, i), s = r - t.height / 2, c = ``;
		for (let r = 0; r < e.length; r++) {
			let i = k(a === void 0 ? n : a + tg(t, r)), o = k(s + r * t.lineHeight + t.baseline), l = e[r], u = l.length === 0 ? ` ` : ce(l[0].text);
			c += `<tspan x="${i}" y="${o}"` + (u === `` ? `/>` : `>${u}</tspan>`);
		}
		this.flush(), this.out += `<text${o} text-anchor="${ng(a)}" xml:space="preserve">${c}</text>`;
	}
	label(e, t, n, r) {
		let i = e.lines;
		i.length !== 0 && (i.length > 1 && lg(r) && ug(i) ? this.writePlainMulti(i, e, t, n, r) : dg(this, e, t, n, r, this.stack.includes(`a`)));
	}
	path() {
		return xm();
	}
	styleSheet(e) {
		gh(this.stack[this.stack.length - 1], this.stack.length), this.flush(), this.out += `<style>` + ce(e) + `</style>`;
	}
	embed(e) {
		if (this.stack.length === 0) throw TypeError(`An embedded <svg> must be inside the root`);
		this.flush(), this.out += e;
	}
	finish() {
		if (this.stack.length > 0) throw Error(`SvgWriter.finish() with <${this.stack[this.stack.length - 1]}> still open`);
		return mh(this.out, this.referred ? this.gradient : void 0, this.user);
	}
}, pg = class {
	gradient;
	draw;
	idPrefix;
	dataAst;
	compact = new nh();
	stack = [0];
	user;
	constructor(e, t, n, r) {
		this.gradient = e, this.draw = t, this.idPrefix = n, this.dataAst = r;
	}
	linearGradient(e) {
		return (this.user ??= hh(this.idPrefix)).ref(e);
	}
	get tree() {
		return this.compact;
	}
	get current() {
		return this.stack[this.stack.length - 1];
	}
	open(e, t) {
		let n = this.dataAst ? t : ih(t);
		this.stack.push(this.compact.appendElement(this.current, e, n));
	}
	close() {
		if (this.stack.length === 1) throw Error(`SvgWriter.close() without a matching open()`);
		this.stack.pop();
	}
	leaf(e, t) {
		this.compact.appendElement(this.current, e, this.dataAst ? t : ih(t));
	}
	plainEdge(e) {
		this.leaf(`path`, e);
	}
	outline(e, t, n) {
		lh(this, this.draw, e, t, n);
	}
	text(e) {
		this.compact.appendTextNode(this.current, e);
	}
	label(e, t, n, r) {
		dg(this, e, t, n, r, this.stack.some((e) => this.compact.tagOf(e) === `a`));
	}
	path() {
		return xm();
	}
	styleSheet(e) {
		gh(this.compact.tagOf(this.current), this.stack.length - 1), this.compact.appendStyleSheet(this.current, e);
	}
	embed(e) {
		if (this.stack.length === 1) throw TypeError(`An embedded <svg> must be inside the root`);
		this.compact.appendRaw(this.current, e);
	}
	finish() {
		if (this.stack.length > 1) throw Error(`SvgWriter.finish() with an element still open`);
		let e = this.compact.serialize(), t = uh(this.gradient), n = this.compact;
		return mh(e, t !== void 0 && n.find((e) => n.getAttr(e, `stroke`) === t || n.getAttr(e, `fill`) === t).length > 0 ? this.gradient : void 0, this.user);
	}
};
function mg(e) {
	return new fg(e?.gradient, e?.outline, e?.idPrefix, e?.dataAst !== !1);
}
function hg(e) {
	return new pg(e?.gradient, e?.outline, e?.idPrefix, e?.dataAst !== !1);
}
function gg(e, t = {}) {
	let n = t.theme ?? vi(ss(`default`)), r = n.color(`errorBkgColor`), i = n.color(`errorTextColor`), a = [`Syntax error in text (${e.code})`, ...e.message.split(`
`)], o = a.length > 16 ? [...a.slice(0, 15), `…`] : a, s = Math.ceil(Math.max(320, Math.min(1200, 32 + Math.max(...o.map((e) => e.length)) * 7.8))), c = 32 + o.length * 18, l = mg();
	return l.open(`svg`, {
		xmlns: `http://www.w3.org/2000/svg`,
		id: t.id,
		class: `mermaid mermaid-error`,
		viewBox: [
			0,
			0,
			s,
			c
		],
		width: `100%`,
		role: `img`,
		"aria-roledescription": `error`,
		"data-mermaid-version": t.version ?? `13`,
		style: vt({ "max-width": ft(s) }, n.rootStyleText())
	}), l.leaf(`rect`, {
		class: `error-frame`,
		x: 0,
		y: 0,
		width: s,
		height: c,
		fill: r
	}), l.open(`text`, {
		class: `error-text`,
		fill: i,
		"font-family": `monospace`,
		"font-size": 13,
		"xml:space": `preserve`
	}), o.forEach((e, t) => {
		l.open(`tspan`, {
			x: 16,
			y: 16 + (t + 1) * 18 - 5
		}), l.text(e), l.close();
	}), l.close(), l.close(), l.finish();
}
function _g(e, t) {
	let n = e.lastIndexOf(`{`, t - 1), r = e.lastIndexOf(`
`, n) + 1;
	for (; e[r] === ` ` || e[r] === `	`;) r++;
	return {
		start: r,
		end: n + 1
	};
}
function vg(e, t, n) {
	return {
		severity: `error`,
		code: `EMBED_DEPTH`,
		message: `The \`mermaid ${t}\` block is nested more than 4 deep.`,
		range: _g(e, n)
	};
}
const yg = [
	`http`,
	`https`,
	`mailto`
], bg = /* @__PURE__ */ new Set([
	`antiscript`,
	`sandbox`,
	`default`
]);
function xg(e, t) {
	return e === void 0 || e === `strict` ? `strict` : e === `loose` || e === `stricter` ? e : (t?.({
		code: `SECURITY_LEVEL`,
		message: bg.has(String(e)) ? `securityLevel "${String(e)}" is no longer supported and is treated as "strict".` : `Unknown securityLevel ${JSON.stringify(e)}; using "strict".`
	}), `strict`);
}
const Sg = /^([a-zA-Z][a-zA-Z0-9+.-]*):/, Cg = /^[\\/]{2}/;
function wg(e) {
	try {
		return decodeURIComponent(e);
	} catch {
		return e;
	}
}
const Tg = /[<>]/, Eg = /^data:image\/(?:png|jpeg|gif|webp)(?:;base64)?,/i;
function e_(e) {
	return Eg.test(e) && !Tg.test(e);
}
const t_ = /^(?:0|1|0?\.\d{1,6})$/, n_ = /^(?:\d{1,2}(?:\.\d{1,6})?|100)%$/;
function r_(e, t, n, r) {
	let i = t[t.length - 1], a = t.length - n;
	switch (a === 1 && r.rootChildren++, e) {
		case `defs`: return a !== 1 || i !== `svg` || r.rootChildren !== 1 || ++r.defs > 1 ? `<defs> that is not the first child of <svg>` : void 0;
		case `linearGradient`:
			if (i !== `defs`) return `<linearGradient> out of place`;
			r.attrs = {}, r.stops = 0;
			return;
		case `stop`: return i === `linearGradient` && ++r.stops <= 2 ? void 0 : `<stop> out of place`;
	}
	return i !== void 0 && _p.has(i) ? `<${e}> in <${i}>` : void 0;
}
function i_(e, t, n, r) {
	let i = vp.get(t);
	if (i !== void 0 && i !== e) return `${t} on <${e}>`;
	if (e === `linearGradient`) r.attrs[t] = n;
	else {
		if (e === `stop`) return t === `offset` ? t_.test(n) || n_.test(n) ? void 0 : `offset="${n}"` : t === `stop-color` ? Te(n) ? void 0 : `stop-color="${n}"` : t === `stop-opacity` ? !r.user && t_.test(n) ? void 0 : `stop-opacity="${n}"` : `${t} on <stop>`;
		if (e === `defs`) return `${t} on <defs>`;
		if (t === `id` && (n === r.id || r.ids.has(n))) return `id="${n}" is a gradient's`;
	}
}
function a_(e, t) {
	let n = e.attrs, r = n.id ?? ``, i = Object.keys(n).length;
	if (e.user = n.gradientUnits === `userSpaceOnUse`, e.user) {
		let t = xp.exec(r)?.[1];
		if (e.scope ??= t, t === void 0 || t !== e.scope) return `gradient id="${r}" is not this SVG's`;
		if (i !== 6 || n.x1 === void 0 || n.x2 === void 0 || n.y1 === void 0 || n.y2 === void 0 || n.y1 !== n.y2) return `<linearGradient id="${r}"> that is not horizontal in user space`;
	} else {
		if (t.gradient === !1) return `<defs> holds a gradient this render does not have`;
		if (e.id === void 0 && bp.test(r) && (e.id = r), r !== e.id || ++e.box > 1) return `gradient id="${r}" is not this SVG's`;
		if (e.scope ??= r.slice(0, -9), i !== Object.keys(yp).length + 1) return `<linearGradient> without its id, units and direction`;
		for (let e in yp) if (n[e] !== yp[e]) return `${e}="${n[e]}" on <linearGradient>`;
	}
	if (e.ids.has(r)) return `a second gradient id="${r}"`;
	e.ids.add(r);
}
const o_ = /^-?\d{1,21}(?:\.\d{1,16})?(?:e[-+]?\d{1,3})?$/, s_ = /^\d{1,15}(?:\.\d{1,15})?%$/, c_ = /^[\d\s,.eE+-]*$/, l_ = /^[MLHVCSQTAZmlhvcsqtaz\d\s,.eE+-]*$/, u_ = /^var\(--_[A-Za-z0-9_-]{1,64}\)$/, d_ = /^color-\d{1,3}$/, f_ = /^[1-9]\d{0,15}$/, p_ = /* @__PURE__ */ new Set([`animate`, `animateMotion`]), m_ = /^[a-zA-Z(),.\d\s+-]*$/, h_ = new Set(`translate rotate scale matrix skewX skewY e`.split(` `)), g_ = /[a-zA-Z]+/g, __ = /^&(?:amp|lt|gt|quot|apos|#\d{1,8}|#x[0-9a-fA-F]{1,8});/, v_ = new Set(`fill stroke color font-family font-size font-weight font-style text-decoration letter-spacing opacity fill-opacity stroke-opacity stroke-width stroke-dasharray stroke-dashoffset`.split(` `)), y_ = {
	quot: `"`,
	apos: `'`,
	lt: `<`,
	gt: `>`,
	amp: `&`
};
function b_(e) {
	for (let t = e.indexOf(`&`); t !== -1; t = e.indexOf(`&`, t + 1)) if (!__.test(e.slice(t, t + 12))) return !0;
	return !1;
}
const x_ = /^[\u0000-\u0020]+/;
function S_(e) {
	return e.replace(/[\t\n\r]/g, ``).replace(x_, ``);
}
function C_(e, t, n) {
	let r = n.securityLevel === `stricter`, i = e === `image`, a = S_(t);
	if (i && e_(a) && e_(wg(a))) return;
	let o = n.linkSchemes ?? yg;
	r ? o = [] : i && (o = [`http`, `https`]);
	for (let e of [a, S_(wg(a))]) {
		if (Cg.test(e)) return `href="${t}" is a network path`;
		let n = Sg.exec(e);
		if (n && !o.includes(n[1].toLowerCase())) return `href="${t}" has a scheme that is not allowed`;
	}
}
const G = (e, t) => `${e}="${t}"`, w_ = (e) => (t, n, r) => e.test(r) ? void 0 : G(n, r), T_ = (e) => (t, n, r) => e.has(r) ? void 0 : G(n, r), E_ = (e, t, n) => o_.test(n) || s_.test(n) ? void 0 : `${t}="${n}" is not a size`, e1 = (e, t, n) => o_.test(n) || dt(n) !== void 0 ? void 0 : `${t}="${n}" is not a length`, t1 = (e, t, n) => e === `svg` && n === `http://www.w3.org/2000/svg` ? void 0 : `xmlns="${n}" on <${e}>`, n1 = (e, t, n, r) => wp.has(e) ? C_(e, n, r) : `href on <${e}>`, r1 = (e, t, n) => n === `noopener noreferrer` ? void 0 : `rel="${n}"`, i1 = (e, t, n) => {
	if (!m_.test(n)) return G(t, n);
	for (let e of n.match(g_) ?? []) if (!h_.has(e)) return G(t, n);
}, a1 = (e, t, n) => u_.test(n) || ut(n) !== void 0 ? void 0 : G(t, n), o1 = (e, t, n) => {
	for (let e of n.split(`;`)) {
		if (e.trim() === ``) continue;
		let r = e.indexOf(`:`), i = (r < 0 ? e : e.slice(0, r)).trim();
		if (r < 0 || !i.startsWith(`--`) && !_t.has(i)) return `style property ${i}`;
		let a = e.slice(r + 1);
		if (ue.test(a) || i === `mix-blend-mode` && !mt.has(a.trim())) return G(t, n);
	}
}, s1 = (e) => T_(am.get(e));
function c1(e, t, n) {
	return (r, i, a) => {
		if (!n.has(r)) return `${i} on <${r}>`;
		let o = a.split(`;`), s = -1 / 0;
		for (let n = 0; n < o.length; n++) {
			let r = o[n];
			if (!o_.test(r)) return G(i, a);
			let c = Number(r);
			if (e && (c < 0 || c > 1) || t && (n === 0 ? c !== 0 : c < s)) return G(i, a);
			s = c;
		}
	};
}
const l1 = /* @__PURE__ */ new Set([`animateMotion`]), u1 = /* @__PURE__ */ new Set([`animate`]), d1 = {
	width: E_,
	height: E_,
	rx: e1,
	ry: e1,
	xmlns: t1,
	href: n1,
	target: T_(Ep),
	rel: r1,
	d: w_(l_),
	path: (e, t, n) => e === `animateMotion` && l_.test(n) ? void 0 : G(t, n),
	points: w_(c_),
	viewBox: w_(c_),
	transform: i1,
	"fill-rule": s1(`fill-rule`),
	"clip-rule": s1(`clip-rule`),
	"data-color-id": w_(d_),
	"data-step": w_(f_),
	cursor: s1(`cursor`),
	attributeName: s1(`attributeName`),
	values: c1(!1, !1, u1),
	keyTimes: c1(!0, !0, p_),
	keyPoints: c1(!0, !1, l1),
	calcMode: (e, t, n, r) => p_.has(e) ? s1(`calcMode`)(e, t, n, r) : `${t} on <${e}>`,
	repeatCount: s1(`repeatCount`),
	filter: a1,
	style: o1
};
function f1(e, t, n, r) {
	if (!gp.has(t)) return `attribute ${t} on <${e}>`;
	if (Cp.has(t)) return o_.test(n) && Number.isFinite(Number(n)) ? void 0 : `${t}="${n}" is not a number`;
	let i = d1[t];
	if (i !== void 0) return i(e, t, n, r);
	if (v_.has(t) && ue.test(n)) return G(t, n);
}
function p1(e, t) {
	return {
		base: e,
		options: t,
		g: {
			id: typeof t.gradient == `string` ? t.gradient : void 0,
			scope: t.scope ?? (typeof t.gradient == `string` ? t.gradient.slice(0, -9) : void 0),
			rootChildren: 0,
			defs: 0,
			box: 0,
			ids: /* @__PURE__ */ new Set(),
			attrs: {},
			user: !1,
			stops: 0
		},
		sheets: 0
	};
}
function m1(e) {
	for (; e.i < e.n && /\s/.test(e.svg[e.i]);) e.i++;
}
function h1(e) {
	let t = e.i;
	for (; e.i < e.n && /[\w:.-]/.test(e.svg[e.i]);) e.i++;
	return e.svg.slice(t, e.i);
}
function g1(e) {
	e.lt = e.svg.indexOf(`<`, e.i);
	let t = e.svg.slice(e.i, e.lt === -1 ? e.n : e.lt);
	if (t.includes(`>`)) return `unescaped ">" in text near ${JSON.stringify(t.slice(0, 40))}`;
	if (b_(t)) return `unescaped "&" in text near ${JSON.stringify(t.slice(0, 40))}`;
}
function _1(e) {
	let { svg: t, stack: n, f: r } = e, i = !!e.options.themeStyle;
	if (t.slice(e.lt, e.lt + 7) !== `<style>`) return i ? `<style> with attributes` : `element <style>`;
	if (n.length !== r.base + 1 || n[r.base] !== `svg`) return i ? `<style> that is not a child of <svg>` : `element <style>`;
	if (++r.sheets > 1) return `a second <style>`;
	r.g.rootChildren++;
	let a = t.indexOf(`</style>`, e.lt);
	if (a === -1) return `unclosed <style>`;
	let o = t.slice(e.lt + 7, a);
	if (o.includes(`<`) || o.includes(`&`)) return `markup in <style>`;
	let s = r.dataP ?? ``;
	if (!i && !sn(o, s)) return `element <style>`;
	let c = cn(o, i, s);
	if (c !== void 0) return `<style> holds ${c}`;
	e.i = a + 8;
}
function v1(e, t) {
	if (m1(e), e.svg[e.i] !== `>`) return `malformed </${t}>`;
	e.i++;
	let { stack: n, frames: r } = e, i = n.pop();
	if (i !== t) return `</${t}> closes <${i ?? `nothing`}>`;
	if (t === `linearGradient` && e.f.g.stops !== 2) return `<linearGradient> without two stops`;
	if (t === `defs` && e.f.g.ids.size === 0) return `<defs> without a gradient`;
	t === `svg` && r.length > 1 && n.length === e.f.base && (r.pop(), e.f = r[r.length - 1]);
}
function y1(e, t) {
	let { svg: n } = e, r = h1(e);
	if (r === `` || n[e.i] !== `=` || n[e.i + 1] !== `"`) return `malformed attribute on <${t}>`;
	e.i += 2;
	let i = n.indexOf(`"`, e.i);
	if (i === -1) return `unterminated attribute ${r} on <${t}>`;
	let a = n.slice(e.i, i);
	if (e.i = i + 1, a.includes(`<`)) return `"<" in attribute ${r} on <${t}>`;
	if (b_(a)) return `unescaped "&" in attribute ${r} on <${t}>`;
	if (e.attrs.has(r)) return `<${t}> has ${r} twice`;
	e.attrs.set(r, ``);
	let o = a.includes(`&`) ? a.replace(/&(?:#x([0-9a-fA-F]{1,8})|#(\d{1,8})|(quot|apos|lt|gt|amp));/g, (e, t, n, r) => r ? y_[r] : String.fromCodePoint(Math.min(t ? parseInt(t, 16) : Number(n), 1114111))) : a, s = e.f.g, c = i_(t, r, o, s) ?? (function(e, t, n) {
		return (e === `fill` || e === `stroke`) && t.startsWith(`url(#`) && t.endsWith(`)`) && n.ids.has(t.slice(5, -1));
	}(r, o, s) ? void 0 : f1(t, r, o, e.options));
	if (c !== void 0) return c;
	e.attrs.set(r, o);
}
function b1(e, t) {
	for (e.attrs = /* @__PURE__ */ new Map(), e.selfClosing = !1;;) {
		let n = e.i;
		if (m1(e), e.svg[e.i] === `>`) {
			e.i++;
			return;
		}
		if (e.svg[e.i] === `/` && e.svg[e.i + 1] === `>`) {
			e.i += 2, e.selfClosing = !0;
			return;
		}
		if (e.i === n) return `malformed <${t}>`;
		let r = y1(e, t);
		if (r !== void 0) return r;
	}
}
function x1(e, t) {
	let n = r_(t, e.stack, e.f.base, e.f.g) ?? b1(e, t);
	if (n !== void 0) return n;
	if (e.attrs.get(`target`) === `_blank` && e.attrs.get(`rel`) !== `noopener noreferrer`) return `<${t} target="_blank"> without rel="${em}"`;
	if (t === `linearGradient`) {
		let t = a_(e.f.g, e.f.options);
		if (t !== void 0) return t;
	}
	if (e.selfClosing && (t === `defs` || t === `linearGradient`)) return `an empty <${t}>`;
	if (t === `stop` && !e.attrs.has(`offset`)) return `<stop> without an offset`;
	e.selfClosing || (t === `svg` && e.stack.length > 0 && (e.f = p1(e.stack.length, {
		...e.options,
		gradient: void 0,
		scope: void 0
	}), e.frames.push(e.f)), t === `svg` && (e.f.dataP = e.attrs.get(`data-p`)), e.stack.push(t));
}
function S1(e) {
	let { svg: t } = e;
	e.i = e.lt + 1;
	let n = t[e.i] === `/`;
	n && e.i++;
	let r = h1(e);
	return r === `` || !/^[A-Za-z]/.test(r) ? `markup ${JSON.stringify(t.slice(e.lt, e.lt + 20))}` : r === `style` && !n ? _1(e) : hp.has(r) ? n ? v1(e, r) : x1(e, r) : `element <${r}>`;
}
function C1(e, t = {}) {
	let n = re.exec(e);
	if (n) return `character U+${n[0].charCodeAt(0).toString(16).toUpperCase()} at ${n.index}`;
	let r = p1(0, t), i = {
		svg: e,
		n: e.length,
		options: t,
		i: 0,
		lt: -1,
		stack: [],
		frames: [r],
		f: r,
		attrs: /* @__PURE__ */ new Map(),
		selfClosing: !1
	};
	for (; i.i < i.n;) {
		let e = g1(i) ?? (i.lt === -1 ? void 0 : S1(i));
		if (e !== void 0) return e;
		if (i.lt === -1) break;
	}
	if (i.stack.length > 0) return `unclosed <${i.stack[i.stack.length - 1]}>`;
}
function w1(e, t = {}) {
	if (!e.startsWith(`<svg`) || !e.endsWith(`</svg>`)) throw Error(`An embedded diagram must be one root <svg>`);
	let n = C1(e, {
		...t,
		themeStyle: !0
	});
	if (n !== void 0) throw Error(`Embedded SVG is not inert: ${n}`);
	return e;
}
function T1() {
	return 0;
}
function E1(e, t) {}
function e0(e) {
	e?.ast && e.run.postParse(e.ast);
}
const t0 = /^<svg\b[^>]*?\sviewBox="(-?[\d.]+) (-?[\d.]+) ([\d.]+) ([\d.]+)"/, n0 = (e) => e;
function r0(e, t, n, r) {
	let i = e.layout ? e.layout(t, n) : void 0;
	if (!r) return i;
	let a = n.units.id;
	return r.postLayout({
		kind: e.layoutKind,
		diagram: e.id,
		units: a,
		layout: i
	}).layout;
}
function i0(e, t, n, r, i = n0) {
	let a;
	try {
		let o = r?.run;
		e0(r);
		let s = r0(e, t, n, o), c = n.theme.gradient(), l = o?.outline(), u = () => n.idPrefix, d = n.dataAst !== !1, f = l ? {
			gradient: c,
			idPrefix: u,
			dataAst: d,
			outline: l.draw
		} : {
			gradient: c,
			idPrefix: u,
			dataAst: d
		};
		if (o?.editsTree) {
			let r = i(hg(f));
			e.render(t, s, n, r), o.postRender(r.tree), a = r.finish();
		} else {
			let r = i(mg(f));
			e.render(t, s, n, r), a = r.finish();
		}
		if (o?.editsTree || l?.wrote) {
			let e = C1(a, {
				securityLevel: n.securityLevel,
				linkSchemes: n.linkSchemes,
				themeStyle: n.theme.autoDeclarations() !== void 0,
				gradient: c?.id ?? !1,
				scope: wt(n.idPrefix)
			});
			if (e !== void 0) throw new lp(`INTERNAL`, `${l && !o?.editsTree ? `Extension "${l.id}"'s outline` : `An extension's postRender`} output fails the allow-list: ${e}`);
		}
	} catch (e) {
		throw uf(e) ?? e;
	}
	cf(a, n.limits);
	let o = t0.exec(a);
	return {
		svg: a,
		width: o ? Number(o[3]) : 0,
		height: o ? Number(o[4]) : 0
	};
}
function a0(e, t, n, r, i) {
	let a;
	try {
		e0(i), a = t(n, r0(e, n, r, i?.run), r);
	} catch (e) {
		throw uf(e) ?? e;
	}
	return cf(a, r.limits), a;
}
function o0(e, t, n) {
	if (n instanceof lp) return n;
	let r = n instanceof Error ? n.message : String(n);
	return new lp(`INTERNAL`, `Extension "${e.id}" failed in ${t}: ${r}`, { cause: n });
}
function s0(e) {
	for (let t of [
		`width`,
		`height`,
		`baseline`
	]) {
		let n = e[t];
		if (typeof n != `number` || !Number.isFinite(n) || t !== `baseline` && n < 0) throw TypeError(`an inline box needs a finite ${t}, got ${String(n)}`);
	}
	return c0(e.node), e;
}
function c0(e, t = 0) {
	var n;
	if (t > 64) throw TypeError(`a node is nested over 64 deep`);
	let r = e;
	if (typeof r != `object` || !r || typeof r.tag != `string` || (n = r.tag, !hp.has(n) || _p.has(n))) throw TypeError(`a node holds ${typeof r != `object` || !r ? String(r) : typeof r.tag == `string` ? `<${r.tag}>` : `an element without a tag`}, not an allowed SVG element`);
	l0(r.tag, r.attrs), u0(r.tag, r.children, t);
}
function l0(e, t) {
	if (t !== void 0) {
		if (typeof t != `object` || !t) throw TypeError(`<${e}> has attrs that are not an object`);
		for (let n of Object.keys(t)) if (!om(n)) throw TypeError(`${n} on <${e}> is not an allowed attribute`);
	}
}
function u0(e, t, n) {
	if (t !== void 0) {
		if (!Array.isArray(t)) throw TypeError(`<${e}> has children that are not an array`);
		for (let e of t) typeof e != `string` && c0(e, n + 1);
	}
}
function d0(e, t) {
	let { open: n, close: r, pattern: i, box: a } = t;
	if (typeof a != `function` || !(i instanceof RegExp || n && r && typeof n == `string` && typeof r == `string`)) throw TypeError(`Extension "${e.id}": an inline provider needs open and close strings or a pattern, and box()`);
	return {
		...t,
		box: (n, r) => {
			try {
				let e = t.box(n, r);
				return e && s0(e);
			} catch (t) {
				throw o0(e, `inline`, t);
			}
		}
	};
}
function f0(e, t) {
	if (t === void 0) return;
	let n = t;
	if (typeof n != `object` || !n || typeof n.active != `function` || typeof n.draw != `function`) throw TypeError(`Extension "${e.id}": outline needs active() and draw()`);
	return n;
}
function p0(e, t, n) {
	let r = {
		id: e.id,
		wrote: !1,
		draw: (i, a, o, s) => {
			let c = 0, l = !0, u = () => {
				if (!l) throw TypeError(`an outline sink was used after its draw() returned`);
				r.wrote = !0;
			}, d = {
				open(e, t) {
					if (u(), e !== `g`) throw TypeError(`an outline sink opens <g> only, not <${String(e)}>`);
					s.open(e, t), c++;
				},
				leaf(e, t) {
					if (u(), e !== `path`) throw TypeError(`an outline sink writes <path> leaves only, not <${String(e)}>`);
					s.leaf(e, t);
				},
				close() {
					if (u(), c === 0) throw TypeError(`an outline sink close() without its open()`);
					c--, s.close();
				},
				path: () => s.path()
			};
			try {
				let e = t.draw(i, a, o, d, n);
				if (typeof e != `boolean`) throw TypeError(`draw() must return a boolean, got ${typeof e}`);
				if (c !== 0) throw TypeError(`draw() returned with ${c} <g> still open`);
				return e;
			} catch (t) {
				throw o0(e, `outline`, t);
			} finally {
				l = !1;
			}
		}
	};
	return r;
}
const m0 = (e, t) => e.kind === t.kind && (e.name === t.name || e.name === `*`);
function h0(e, t) {
	if (t === void 0) return;
	let n = t;
	if (typeof n != `object` || !n || !Array.isArray(n.provides) || typeof n.missing != `function` || typeof n.load != `function`) throw TypeError(`Extension "${e.id}": resources needs provides, missing() and load()`);
	return n;
}
function g0(e, t, n) {
	let r = e[t];
	if (r && typeof r[n] != `function`) throw TypeError(`Extension "${e.id}": ${t} needs a ${n}() function`);
}
function _0(e, t, n) {
	let r = e.filter((e) => e.label);
	r[0] && t && (t.boxer = v0(r, n));
}
function v0(e, t) {
	return (n, r) => {
		for (let i of e) try {
			let e = i.label.box(n, r, t(i));
			if (e) return s0(e);
		} catch (e) {
			throw o0(i, `label`, e);
		}
	};
}
function y0(e, t, n) {
	return {
		resource: n,
		load: () => Promise.resolve().then(() => t.load(n)).catch((t) => {
			throw o0(e, `resources`, t);
		})
	};
}
var b0 = class {
	list = [];
	providers = /* @__PURE__ */ new Map();
	loaders = /* @__PURE__ */ new Map();
	drawers = /* @__PURE__ */ new Map();
	register(e) {
		if (typeof e.id != `string` || e.id === ``) throw TypeError(`An extension plugin needs a non-empty string id`);
		let t = e.inline ?? [];
		if (!Array.isArray(t)) throw TypeError(`Extension "${e.id}": inline must be an array of providers`);
		let n = t.map((t) => d0(e, t)), r = h0(e, e.resources);
		g0(e, `glyphs`, `glyph`), g0(e, `label`, `box`);
		let i = f0(e, e.outline), a = this.list.findIndex((t) => t.id === e.id);
		a >= 0 ? (this.providers.delete(this.list[a]), this.loaders.delete(this.list[a]), this.drawers.delete(this.list[a]), this.list[a] = e) : this.list.push(e), this.providers.set(e, n), r && this.loaders.set(e, r), i && this.drawers.set(e, i);
	}
	resources(e, t) {
		return this.list.flatMap((n) => {
			let r = this.loaders.get(n);
			if (!r) return [];
			try {
				return r.missing(e, t).map((e) => {
					if (e.kind === `iconPack`) return {
						resource: e,
						load: () => t.iconPacks.load(e.name)
					};
					if (!r.provides.some((t) => m0(t, e))) throw TypeError(`missing() reported ${e.kind} "${e.name}", which it does not provide`);
					return y0(n, r, e);
				});
			} catch (e) {
				throw o0(n, `resources`, e);
			}
		});
	}
	provided(e) {
		return this.list.flatMap((t) => {
			let n = this.loaders.get(t);
			return n ? n.provides.filter((t) => t.kind === e && t.name !== `*`).map((e) => y0(t, n, e)) : [];
		});
	}
	inline() {
		return this.list.flatMap((e) => this.providers.get(e) ?? []);
	}
	icon(e, t) {
		let n = this.list.filter((e) => e.glyphs);
		if (!n[0]) return;
		let { warn: r, scratch: i } = e;
		return (e, a, o) => {
			let { pending: s, ...c } = o ?? {}, l = {
				...c,
				size: a,
				warn: r,
				iconPacks: t,
				scratch: i
			}, u = !1, d;
			for (let t of n) try {
				let n = t.glyphs.glyph(e, l);
				if (n === `pending`) d = s;
				else if (n) return c0(n), n;
				else n === null && (u = !0);
			} catch (e) {
				throw o0(t, `glyphs`, e);
			}
			return u ? null : d ? `pending` : void 0;
		};
	}
	get size() {
		return this.list.length;
	}
	get readsAst() {
		return this.list.some((e) => typeof e.postParse == `function`);
	}
	claims() {
		return [...new Set(this.list.flatMap((e) => e.claims ?? []))];
	}
	start(e, t) {
		let n = [...this.list], r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = (e) => {
			let t = i.get(e);
			return t || i.set(e, t = {}), t;
		}, o = (n) => {
			let i = r.get(n);
			return i || r.set(n, i = Object.freeze({
				...e,
				diagram: t,
				state: a(n)
			})), i;
		}, s = (e, t, r) => {
			for (let i of n) if (typeof i[e] == `function`) try {
				t = r(i, t);
			} catch (t) {
				throw o0(i, e, t);
			}
			return t;
		};
		_0(n, e.inline, o);
		let c = n.find((e) => this.drawers.has(e)), l = c === void 0 ? void 0 : null;
		return {
			editsTree: n.some((e) => typeof e.postRender == `function`),
			mounts: n.some((e) => typeof e.afterMount == `function`),
			postParse: (e) => s(`postParse`, e, (e, t) => {
				let n = e.postParse(t, o(e));
				if (typeof n != `object` || !n || typeof n.type != `string`) throw TypeError(`postParse must return an AST node`);
				return n;
			}),
			postLayout: (e) => s(`postLayout`, e, (e, t) => {
				let n = e.postLayout(t, o(e));
				if (typeof n != `object` || !n || n.kind !== t.kind) throw TypeError(`postLayout must return the kind it was given ("${t.kind}"), got "${n?.kind}"`);
				if (n.diagram !== t.diagram) throw TypeError(`postLayout must not change the diagram id`);
				if (n.units !== t.units) throw TypeError(`postLayout must not change the units`);
				return n;
			}),
			postRender: (e) => void s(`postRender`, e, (e, t) => (e.postRender(t, o(e)), t)),
			afterMount: (e, t, n) => void s(`afterMount`, e, (e, r) => (e.afterMount(r, t, a(e), n), r)),
			outline: () => {
				if (l !== null) return l;
				let e = c, t = this.drawers.get(e), n = o(e), r;
				try {
					if (typeof (r = t.active(n)) != `boolean`) throw TypeError(`active() must return a boolean, got ${typeof r}`);
				} catch (t) {
					throw o0(e, `outline`, t);
				}
				return l = r ? p0(e, t, n) : void 0;
			}
		};
	}
};
const x0 = /* @__PURE__ */ new Set([`svg`, `ascii`]), S0 = /^[a-z][a-z0-9-]*$/i, C0 = /^[a-z][a-z0-9.-]*$/i, K = (e) => {
	throw TypeError(`Invalid mermaid plugin manifest: ${e}`);
}, w0 = (e, t) => {
	let n = e[t];
	return n !== void 0 && (typeof n != `string` || n === ``) && K(`"${t}" must be a string`), n;
};
function T0(e) {
	if (typeof e != `object` || !e || Array.isArray(e)) return K(`expected an object`);
	let t = e;
	if (t.plugin === `layout`) return E0(t);
	let n = t.id;
	if (typeof n != `string` || !S0.test(n)) return K(`"id" must be a plugin id`);
	let r = w0(t, `entry`), i = w0(t, `export`), a = {
		id: n,
		...r === void 0 ? {} : { entry: r },
		...i === void 0 ? {} : { export: i }
	};
	if (t.plugin === `extension`) return t.detector !== void 0 && K(`extension "${n}" must not have a detector`), t.formats !== void 0 && K(`extension "${n}" has no formats`), t.ascii !== void 0 && K(`extension "${n}" has no ascii entry`), {
		plugin: `extension`,
		...a
	};
	if (t.plugin !== `diagram`) return K(`"plugin" must be "diagram", "extension" or "layout"`);
	let o = t.formats ?? [`svg`];
	Array.isArray(o) && o.length !== 0 || K(`"formats" of "${n}" must be a non-empty array`);
	for (let e of o) typeof e == `string` && x0.has(e) || K(`unknown format ${JSON.stringify(e)}`);
	let s = w0(t, `detector`), c = w0(t, `ascii`);
	return c !== void 0 && !o.includes(`ascii`) && K(`"${n}" has an ascii entry but no "ascii" in formats`), {
		plugin: `diagram`,
		...a,
		formats: [...new Set(o)],
		...s === void 0 ? {} : { detector: s },
		...c === void 0 ? {} : { ascii: c }
	};
}
function E0(e) {
	let t = e.id;
	t === void 0 || typeof t == `string` && S0.test(t) || K(`"id" must be a plugin id`);
	let n = e.names;
	Array.isArray(n) && n.length !== 0 || K(`"names" of a layout must be a non-empty array`);
	for (let e of n) typeof e == `string` && C0.test(e) || K(`layout name ${JSON.stringify(e)} is not a name`), (e === `layered` || e === `dagre`) && K(`layout name "${e}" is built in`);
	let r = w0(e, `entry`);
	r === void 0 && K(`a layout needs an "entry"`);
	for (let t of [
		`detector`,
		`formats`,
		`ascii`
	]) e[t] !== void 0 && K(`a layout has no "${t}"`);
	let i = w0(e, `export`), a = w0(e, `config`), o = function(e) {
		if (e !== void 0) return (!Array.isArray(e) || e.some((e) => typeof e != `string`)) && K(`"supports" must be an array of strings`), [...new Set(e)].filter((e) => e === `pin`);
	}(e.supports);
	return {
		plugin: `layout`,
		...t === void 0 ? {} : { id: t },
		names: [...new Set(n)],
		entry: r,
		...i === void 0 ? {} : { export: i },
		...a === void 0 ? {} : { config: a },
		...o === void 0 ? {} : { supports: o }
	};
}
function ev(e) {
	if (typeof e == `object` && e && !Object.isFrozen(e)) {
		Object.freeze(e);
		for (let t of Object.values(e)) ev(t);
	}
	return e;
}
const tv = {
	theme: `default`,
	layout: `layered`,
	lineHops: !1,
	maxTextSize: 5e4,
	maxEdges: 5e3,
	darkMode: !1,
	imageLabels: !1,
	fontFamily: `Arimo, Arial, "Liberation Sans", Helvetica, sans-serif`,
	logLevel: 5,
	securityLevel: `strict`,
	startOnLoad: !1,
	arrowMarkerAbsolute: !1,
	secure: [
		`secure`,
		`securityLevel`,
		`startOnLoad`,
		`maxTextSize`,
		`suppressErrorRendering`,
		`maxEdges`
	],
	legacyMathML: !1,
	forceLegacyMathML: !1,
	deterministicIds: !1,
	swimlane: {
		useMaxWidth: !0,
		theme: `default`,
		layout: `swimlane`,
		lineHops: `arc`,
		ignoreCrossLaneEdges: !0,
		optimizeRanksByCrossings: !0,
		automaticLaneOrdering: !1
	},
	markdownAutoWrap: !0,
	markdownAlwaysOn: !1,
	suppressErrorRendering: !1
}, q = {
	useWidth: 0,
	useMaxWidth: 0,
	theme: 0,
	look: 0,
	layout: 0,
	markdownAlwaysOn: 0
}, nv = {
	...q,
	titleTopMargin: 0,
	subGraphTitleMargin: {
		top: 0,
		bottom: 0
	},
	groupTitlePosition: 0,
	arrowMarkerAbsolute: 0,
	diagramPadding: 0,
	htmlLabels: `removed`,
	nodeSpacing: 0,
	rankSpacing: 0,
	curve: 0,
	padding: 0,
	wrappingWidth: 0,
	minNodeWidth: 0,
	stepDuration: 0,
	stepNumbers: 0,
	inheritDir: 0
}, rv = {
	...q,
	lineHops: `open`,
	curve: 0,
	ignoreCrossLaneEdges: 0,
	optimizeRanksByCrossings: 0,
	automaticLaneOrdering: 0
}, iv = {
	...q,
	curve: 0,
	groupTitlePosition: 0,
	titleTopMargin: 0,
	diagramPadding: 0,
	nodeSpacing: 0,
	rankSpacing: 0,
	wrappingWidth: 0,
	minNodeWidth: 0
}, av = {
	...q,
	arrowMarkerAbsolute: 0,
	hideUnusedParticipants: 0,
	activationWidth: 0,
	diagramMarginX: 0,
	diagramMarginY: 0,
	actorMargin: 0,
	width: 0,
	height: 0,
	boxMargin: 0,
	boxTextMargin: 0,
	noteMargin: 0,
	messageMargin: 0,
	messageAlign: 0,
	mirrorActors: 0,
	forceMenus: 0,
	bottomMarginAdj: 0,
	rightAngles: 0,
	showSequenceNumbers: 0,
	actorFontSize: 0,
	actorFontFamily: 0,
	actorFontWeight: 0,
	noteFontSize: 0,
	noteFontFamily: 0,
	noteFontWeight: 0,
	noteAlign: 0,
	messageFontSize: 0,
	messageFontFamily: 0,
	messageFontWeight: 0,
	wrap: 0,
	wrapPadding: 0,
	labelBoxWidth: 0,
	labelBoxHeight: 0,
	messageFont: `open`,
	noteFont: `open`,
	actorFont: `open`
}, ov = {
	...q,
	titleTopMargin: 0,
	barHeight: 0,
	barGap: 0,
	topPadding: 0,
	rightPadding: 0,
	leftPadding: 0,
	gridLineStartPadding: 0,
	fontSize: 0,
	sectionFontSize: 0,
	numberSectionStyles: 0,
	axisFormat: 0,
	tickInterval: 0,
	topAxis: 0,
	displayMode: 0,
	weekday: 0
}, sv = {
	...q,
	diagramMarginX: 0,
	diagramMarginY: 0,
	leftMargin: 0,
	maxLabelWidth: 0,
	width: 0,
	height: 0,
	boxMargin: 0,
	boxTextMargin: 0,
	noteMargin: 0,
	messageMargin: 0,
	messageAlign: 0,
	bottomMarginAdj: 0,
	rightAngles: 0,
	taskFontSize: 0,
	taskFontFamily: 0,
	taskMargin: 0,
	activationWidth: 0,
	textPlacement: 0,
	actorColours: 0,
	sectionFills: `removed`,
	sectionColours: 0,
	titleColor: 0,
	titleFontFamily: 0,
	titleFontSize: 0
}, cv = {
	...q,
	diagramMarginX: 0,
	diagramMarginY: 0,
	leftMargin: 0,
	width: 0,
	height: 0,
	padding: 0,
	boxMargin: 0,
	boxTextMargin: 0,
	noteMargin: 0,
	messageMargin: 0,
	messageAlign: 0,
	bottomMarginAdj: 0,
	rightAngles: 0,
	taskFontSize: 0,
	taskFontFamily: 0,
	taskMargin: 0,
	activationWidth: 0,
	textPlacement: 0,
	actorColours: 0,
	sectionFills: `removed`,
	sectionColours: 0,
	disableMulticolor: 0
}, lv = {
	...q,
	curve: 0,
	groupTitlePosition: 0,
	titleTopMargin: 0,
	arrowMarkerAbsolute: 0,
	dividerMargin: 0,
	padding: 0,
	textHeight: 0,
	nodeSpacing: 0,
	rankSpacing: 0,
	diagramPadding: 0,
	htmlLabels: `removed`,
	hideEmptyMembersBox: 0,
	hierarchicalNamespaces: 0
}, uv = {
	...q,
	wrappingWidth: 0,
	minNodeWidth: 0,
	curve: 0,
	groupTitlePosition: 0,
	titleTopMargin: 0,
	arrowMarkerAbsolute: 0,
	dividerMargin: 0,
	sizeUnit: 0,
	padding: 0,
	textHeight: 0,
	titleShift: 0,
	noteMargin: 0,
	nodeSpacing: 0,
	rankSpacing: 0,
	forkWidth: 0,
	forkHeight: 0,
	miniPadding: 0,
	fontSizeFactor: 0,
	fontSize: 0,
	labelHeight: 0,
	edgeLengthFactor: 0,
	compositTitleSize: 0,
	radius: 0
}, dv = {
	...q,
	titleTopMargin: 0,
	diagramPadding: 0,
	layoutDirection: 0,
	minEntityWidth: 0,
	minEntityHeight: 0,
	entityPadding: 0,
	wrappingWidth: 0,
	nodeSpacing: 0,
	rankSpacing: 0,
	stroke: 0,
	fill: 0,
	fontSize: 0,
	groupTitlePosition: 0
}, fv = {
	...q,
	textPosition: 0,
	donutHole: 0,
	legendPosition: 0,
	highlightSlice: 0
}, pv = {
	...q,
	chartWidth: 0,
	chartHeight: 0,
	titleFontSize: 0,
	titlePadding: 0,
	quadrantPadding: 0,
	xAxisLabelPadding: 0,
	yAxisLabelPadding: 0,
	xAxisLabelFontSize: 0,
	yAxisLabelFontSize: 0,
	quadrantLabelFontSize: 0,
	quadrantTextTopPadding: 0,
	pointTextPadding: 0,
	pointLabelFontSize: 0,
	pointRadius: 0,
	xAxisPosition: 0,
	yAxisPosition: 0,
	quadrantInternalBorderStrokeWidth: 0,
	quadrantExternalBorderStrokeWidth: 0
}, mv = {
	$ref: 0,
	showLabel: 0,
	labelFontSize: 0,
	labelPadding: 0,
	showTitle: 0,
	titleFontSize: 0,
	titlePadding: 0,
	showTick: 0,
	tickLength: 0,
	tickWidth: 0,
	showAxisLine: 0,
	axisLineWidth: 0,
	labelRotation: 0
}, hv = {
	...q,
	width: 0,
	height: 0,
	titleFontSize: 0,
	titlePadding: 0,
	showDataLabel: 0,
	showDataLabelOutsideBar: 0,
	showTitle: 0,
	showLegend: 0,
	legendFontSize: 0,
	legendPadding: 0,
	xAxis: mv,
	yAxis: mv,
	chartOrientation: `open`,
	plotReservedSpacePercent: 0
}, gv = {
	...q,
	rect_fill: 0,
	text_color: 0,
	rect_border_size: 0,
	rect_border_color: 0,
	rect_min_width: 0,
	rect_min_height: 0,
	curve: 0,
	fontSize: 0,
	rect_padding: 0,
	line_height: 0
}, _v = {
	...q,
	padding: 0,
	iconSize: 0,
	fontSize: 0,
	randomize: 0,
	nodeSeparation: 0,
	idealEdgeLengthMultiplier: 0,
	edgeElasticity: 0,
	numIter: 0,
	seed: 0
}, vv = {
	...q,
	colorBy: 0,
	padding: 0,
	maxNodeWidth: 0,
	layoutAlgorithm: 0
}, yv = {
	...q,
	diagramPadding: 0
}, bv = {
	...q,
	padding: 0,
	diagramPadding: 0,
	showValues: 0,
	nodeWidth: 0,
	nodeHeight: 0,
	borderWidth: 0,
	valueFontSize: 0,
	labelFontSize: 0,
	valueFormat: 0
}, xv = {
	...q,
	padding: 0,
	sectionWidth: 0,
	ticketBaseUrl: 0
}, Sv = {
	width: 0,
	height: 0,
	x: 0,
	y: 0
}, Cv = {
	theme: 0,
	themeVariables: `open`,
	themeCSS: `removed`,
	look: 0,
	layout: 0,
	lineHops: 0,
	curve: 0,
	groupTitlePosition: 0,
	maxTextSize: 0,
	maxEdges: 0,
	ascii: {
		charset: 0,
		padding: 0,
		maxWidth: 0
	},
	darkMode: 0,
	htmlLabels: `removed`,
	imageLabels: 0,
	fontFamily: 0,
	altFontFamily: 0,
	logLevel: 0,
	securityLevel: 0,
	startOnLoad: 0,
	arrowMarkerAbsolute: 0,
	secure: 0,
	legacyMathML: 0,
	forceLegacyMathML: 0,
	deterministicIds: 0,
	deterministicIDSeed: 0,
	flowchart: nv,
	swimlane: rv,
	agentflow: iv,
	sequence: av,
	gantt: ov,
	journey: sv,
	timeline: cv,
	class: lv,
	state: uv,
	er: dv,
	pie: fv,
	quadrantChart: pv,
	xyChart: hv,
	requirement: gv,
	architecture: _v,
	mindmap: vv,
	ishikawa: yv,
	treemap: bv,
	kanban: xv,
	gitGraph: {
		...q,
		titleTopMargin: 0,
		diagramPadding: 0,
		nodeLabel: { ...Sv },
		mainBranchName: 0,
		mainBranchOrder: 0,
		showCommitLabel: 0,
		showBranches: 0,
		rotateCommitLabel: 0,
		parallelCommits: 0,
		arrowMarkerAbsolute: 0
	},
	c4: {
		...q,
		diagramMarginX: 0,
		diagramMarginY: 0,
		c4ShapeMargin: 0,
		c4ShapePadding: 0,
		width: 0,
		height: 0,
		boxMargin: 0,
		c4ShapeInRow: 0,
		nextLinePaddingX: 0,
		c4BoundaryInRow: 0,
		personFontSize: 0,
		personFontFamily: 0,
		personFontWeight: 0,
		external_personFontSize: 0,
		external_personFontFamily: 0,
		external_personFontWeight: 0,
		systemFontSize: 0,
		systemFontFamily: 0,
		systemFontWeight: 0,
		external_systemFontSize: 0,
		external_systemFontFamily: 0,
		external_systemFontWeight: 0,
		system_dbFontSize: 0,
		system_dbFontFamily: 0,
		system_dbFontWeight: 0,
		external_system_dbFontSize: 0,
		external_system_dbFontFamily: 0,
		external_system_dbFontWeight: 0,
		system_queueFontSize: 0,
		system_queueFontFamily: 0,
		system_queueFontWeight: 0,
		external_system_queueFontSize: 0,
		external_system_queueFontFamily: 0,
		external_system_queueFontWeight: 0,
		boundaryFontSize: 0,
		boundaryFontFamily: 0,
		boundaryFontWeight: 0,
		messageFontSize: 0,
		messageFontFamily: 0,
		messageFontWeight: 0,
		containerFontSize: 0,
		containerFontFamily: 0,
		containerFontWeight: 0,
		external_containerFontSize: 0,
		external_containerFontFamily: 0,
		external_containerFontWeight: 0,
		container_dbFontSize: 0,
		container_dbFontFamily: 0,
		container_dbFontWeight: 0,
		external_container_dbFontSize: 0,
		external_container_dbFontFamily: 0,
		external_container_dbFontWeight: 0,
		container_queueFontSize: 0,
		container_queueFontFamily: 0,
		container_queueFontWeight: 0,
		external_container_queueFontSize: 0,
		external_container_queueFontFamily: 0,
		external_container_queueFontWeight: 0,
		componentFontSize: 0,
		componentFontFamily: 0,
		componentFontWeight: 0,
		external_componentFontSize: 0,
		external_componentFontFamily: 0,
		external_componentFontWeight: 0,
		component_dbFontSize: 0,
		component_dbFontFamily: 0,
		component_dbFontWeight: 0,
		external_component_dbFontSize: 0,
		external_component_dbFontFamily: 0,
		external_component_dbFontWeight: 0,
		component_queueFontSize: 0,
		component_queueFontFamily: 0,
		component_queueFontWeight: 0,
		external_component_queueFontSize: 0,
		external_component_queueFontFamily: 0,
		external_component_queueFontWeight: 0,
		wrap: 0,
		wrapPadding: 0,
		person_bg_color: 0,
		person_border_color: 0,
		external_person_bg_color: 0,
		external_person_border_color: 0,
		system_bg_color: 0,
		system_border_color: 0,
		system_db_bg_color: 0,
		system_db_border_color: 0,
		system_queue_bg_color: 0,
		system_queue_border_color: 0,
		external_system_bg_color: 0,
		external_system_border_color: 0,
		external_system_db_bg_color: 0,
		external_system_db_border_color: 0,
		external_system_queue_bg_color: 0,
		external_system_queue_border_color: 0,
		container_bg_color: 0,
		container_border_color: 0,
		container_db_bg_color: 0,
		container_db_border_color: 0,
		container_queue_bg_color: 0,
		container_queue_border_color: 0,
		external_container_bg_color: 0,
		external_container_border_color: 0,
		external_container_db_bg_color: 0,
		external_container_db_border_color: 0,
		external_container_queue_bg_color: 0,
		external_container_queue_border_color: 0,
		component_bg_color: 0,
		component_border_color: 0,
		component_db_bg_color: 0,
		component_db_border_color: 0,
		component_queue_bg_color: 0,
		component_queue_border_color: 0,
		external_component_bg_color: 0,
		external_component_border_color: 0,
		external_component_db_bg_color: 0,
		external_component_db_border_color: 0,
		external_component_queue_bg_color: 0,
		external_component_queue_border_color: 0,
		personFont: `open`,
		external_personFont: `open`,
		systemFont: `open`,
		external_systemFont: `open`,
		system_dbFont: `open`,
		external_system_dbFont: `open`,
		system_queueFont: `open`,
		external_system_queueFont: `open`,
		containerFont: `open`,
		external_containerFont: `open`,
		container_dbFont: `open`,
		external_container_dbFont: `open`,
		container_queueFont: `open`,
		external_container_queueFont: `open`,
		componentFont: `open`,
		external_componentFont: `open`,
		component_dbFont: `open`,
		external_component_dbFont: `open`,
		component_queueFont: `open`,
		external_component_queueFont: `open`,
		boundaryFont: `open`,
		messageFont: `open`
	},
	c4beta: {
		...q,
		diagramPadding: 0,
		showStereotypes: 0,
		hideStereotypes: 0,
		personWrappingWidth: 0
	},
	sankey: {
		...q,
		width: 0,
		height: 0,
		linkColor: `open`,
		nodeAlignment: 0,
		showValues: 0,
		prefix: 0,
		suffix: 0,
		nodeWidth: 0,
		nodePadding: 0,
		labelStyle: 0,
		nodeColors: `open`
	},
	packet: {
		...q,
		rowHeight: 0,
		bitWidth: 0,
		bitsPerRow: 0,
		showBits: 0,
		bitOrder: 0,
		paddingX: 0,
		paddingY: 0
	},
	block: {
		...q,
		padding: 0
	},
	eventmodeling: {
		...q,
		padding: 0,
		curve: 0,
		rowHeight: 0
	},
	treeView: {
		...q,
		rowIndent: 0,
		paddingX: 0,
		paddingY: 0,
		lineThickness: 0,
		showIcons: 0,
		defaultIconPack: 0,
		filenameIcons: `open`,
		extensionIcons: `open`
	},
	radar: {
		...q,
		width: 0,
		height: 0,
		marginTop: 0,
		marginRight: 0,
		marginBottom: 0,
		marginLeft: 0,
		axisScaleFactor: 0,
		axisLabelFactor: 0,
		curveTension: 0
	},
	usecase: {
		...q,
		wrappingWidth: 0,
		minNodeWidth: 0,
		curve: 0,
		actorFontSize: 0,
		actorFontFamily: 0,
		actorFontWeight: 0,
		usecaseFontSize: 0,
		usecaseFontFamily: 0,
		usecaseFontWeight: 0,
		nodeSpacing: 0,
		rankSpacing: 0,
		diagramPadding: 0,
		colorScheme: 0
	},
	venn: {
		...q,
		width: 0,
		height: 0,
		padding: 0,
		useDebugLayout: 0
	},
	"wardley-beta": {
		...q,
		width: 0,
		height: 0,
		padding: 0,
		nodeRadius: 0,
		nodeLabelOffset: 0,
		axisFontSize: 0,
		labelFontSize: 0,
		showGrid: 0
	},
	cynefin: {
		...q,
		width: 0,
		height: 0,
		padding: 0,
		showDomainDescriptions: 0,
		boundaryAmplitude: 0,
		seed: 0
	},
	railroad: {
		...q,
		compactMode: 0,
		padding: 0,
		verticalSeparation: 0,
		horizontalSeparation: 0,
		arcRadius: 0,
		fontSize: 0,
		fontFamily: 0,
		terminalFill: 0,
		terminalStroke: 0,
		terminalTextColor: 0,
		nonTerminalFill: 0,
		nonTerminalStroke: 0,
		nonTerminalTextColor: 0,
		lineColor: 0,
		strokeWidth: 0,
		markerFill: 0,
		commentFill: 0,
		commentStroke: 0,
		commentTextColor: 0,
		specialFill: 0,
		specialStroke: 0,
		ruleNameColor: 0,
		showMarkers: 0,
		markerRadius: 0
	},
	json: {
		maxValueWidth: 0,
		collapseDepth: 0,
		useMaxWidth: 0
	},
	zenuml: {
		useMaxWidth: 0,
		mirrorActors: 0,
		actorMargin: 0,
		showSequenceNumbers: 0,
		markdownAlwaysOn: 0
	},
	dompurifyConfig: `removed`,
	wrap: 0,
	fontSize: 0,
	markdownAutoWrap: 0,
	markdownAlwaysOn: 0,
	suppressErrorRendering: 0
}, wv = {
	themeCSS: {
		status: `removed`,
		since: `13.0.0`,
		reason: `v13 output carries no author stylesheet (R-SEC-2).`,
		replacement: "`themeVariables`, or `--mermaid-*` CSS variables set by the host page"
	},
	htmlLabels: {
		status: `removed`,
		since: `13.0.0`,
		reason: `Core draws labels as SVG text only (D5).`,
		replacement: "the HTML labels plugin, which reads the key as `html.labels` (D694, D696)"
	},
	"flowchart.htmlLabels": {
		status: `removed`,
		since: `13.0.0`,
		reason: `Core draws labels as SVG text only (D5).`,
		replacement: "the HTML labels plugin, which reads the key as `html.labels` (D694, D696)"
	},
	"journey.sectionFills": {
		status: `removed`,
		since: `13.0.0`,
		reason: `v12's theme rules hid it.`,
		replacement: "`fillType<n>`, n 0 to 7"
	},
	"timeline.sectionFills": {
		status: `removed`,
		since: `13.0.0`,
		reason: `v12 never read it.`,
		replacement: "`cScale<n>`, `mainBkg` or `borderColorArray` by theme"
	},
	"class.htmlLabels": {
		status: `removed`,
		since: `13.0.0`,
		reason: `Core draws labels as SVG text only (D5).`,
		replacement: "the HTML labels plugin, which reads the key as `html.labels` (D694, D696)"
	},
	dompurifyConfig: {
		status: `removed`,
		since: `13.0.0`,
		reason: `v13 has no HTML sanitizer: output is safe by construction (R-SEC-1).`,
		replacement: `none`
	}
}, Tv = Object.freeze([
	`secure`,
	`securityLevel`,
	`startOnLoad`,
	`maxTextSize`,
	`maxEdges`,
	`suppressErrorRendering`,
	`limits`,
	`measurer`,
	`deterministic`,
	`idPrefix`,
	`output`,
	`linkSchemes`,
	`imageLabels`
]), Ev = new Set(Object.keys(Cv)), ey = new Set(Tv), ty = /^[A-Za-z_$][\w$-]*$/, ny = /* @__PURE__ */ new Set([
	`__proto__`,
	`constructor`,
	`prototype`
]), J = (e) => typeof e == `object` && !!e && !Array.isArray(e);
function ry(e, t, n) {
	if (e !== 0 && e !== `open` && e !== `removed` && e !== `moved`) {
		if (!J(e)) throw TypeError(`Config fragment "${n}": bad key tree at "${t}"`);
		for (let [r, i] of Object.entries(e)) {
			if (ny.has(r)) throw TypeError(`Config fragment "${n}": key "${r}" is not allowed`);
			ry(i, t === `` ? r : `${t}.${r}`, n);
		}
	}
}
function iy(e, t, n) {
	if (!(typeof e == `string` && e.split(`.`).every((e) => ty.test(e) && !ny.has(e)))) throw TypeError(`Config fragment "${n}": alias ${t} must be a dotted key path`);
}
function ay(e, t = /* @__PURE__ */ new Set()) {
	if (!J(e) || typeof e.id != `string` || e.id === ``) throw TypeError(`A config fragment needs a non-empty string id`);
	let n = e.id;
	if (!J(e.keys)) throw TypeError(`Config fragment "${n}": keys must be an object`);
	ry(e.keys, ``, n);
	for (let t of Object.keys(e.keys)) if (Ev.has(t)) throw TypeError(`Config fragment "${n}": "${t}" is a core config key`);
	if (e.defaults !== void 0 && !J(e.defaults)) throw TypeError(`Config fragment "${n}": defaults must be an object`);
	for (let t of Object.keys(e.defaults ?? {})) if (!Object.hasOwn(e.keys, t)) throw TypeError(`Config fragment "${n}": default "${t}" is not one of its keys`);
	if (e.aliases !== void 0) {
		if (!Array.isArray(e.aliases)) throw TypeError(`Config fragment "${n}": aliases must be an array`);
		for (let t of e.aliases) {
			if (!J(t)) throw TypeError(`Config fragment "${n}": an alias must be an object`);
			iy(t.from, `"from"`, n), iy(t.to, `"to"`, n);
			for (let e of [t.from, t.to]) {
				let t = e.split(`.`)[0];
				if (ey.has(t)) throw TypeError(`Config fragment "${n}": no alias of "${t}", the integrator's key`);
			}
		}
	}
	if (e.themeVariables !== void 0) {
		if (!J(e.themeVariables)) throw TypeError(`Config fragment "${n}": themeVariables must be an object`);
		for (let [r, i] of Object.entries(e.themeVariables)) {
			if (typeof i != `string`) throw TypeError(`Config fragment "${n}": theme variable "${r}" needs a string`);
			if (t.has(r) || ny.has(r)) throw TypeError(`Config fragment "${n}": theme variable "${r}" is core's; name the plugin's own`);
		}
	}
	return e;
}
function oy(e, t) {
	let n = (e, t) => {
		if (typeof e != `object` || typeof t != `object`) return t;
		let r = { ...e };
		for (let [e, i] of Object.entries(t)) r[e] = n(r[e], i);
		return r;
	}, r = { ...e };
	for (let e of t) for (let [t, i] of Object.entries(e.keys)) r[t] = n(r[t], i);
	return r;
}
function sy(e, t, n = !1) {
	let r;
	for (let i of t) {
		let t = i.from.split(`.`), a = ly(r ?? e, t);
		a === void 0 || i.when !== void 0 && a !== i.when || (r ??= uy(e), n || dy(r, t), cy(r, i, a));
	}
	return r ?? e;
}
function cy(e, t, n) {
	let r = t.to.split(`.`);
	if (ly(e, r) !== void 0) return;
	let i = t.value === void 0 ? n : t.value;
	fy(e, r, J(i) ? uy(i) : i);
}
function ly(e, t) {
	let n = e;
	for (let e of t) {
		if (!J(n) || !Object.hasOwn(n, e)) return;
		n = n[e];
	}
	return n;
}
function uy(e) {
	let t = {};
	for (let [n, r] of Object.entries(e)) ny.has(n) || (t[n] = J(r) ? uy(r) : r);
	return t;
}
function dy(e, t) {
	let n = e;
	for (let e of t.slice(0, -1)) {
		let t = n[e];
		if (!J(t)) return;
		n = t;
	}
	delete n[t[t.length - 1]];
}
function fy(e, t, n) {
	let r = e;
	for (let e of t.slice(0, -1)) {
		let t = r[e];
		r = r[e] = J(t) ? t : {};
	}
	r[t[t.length - 1]] = n;
}
function py(e, t, n, r) {
	if (t.has(e.from)) return !0;
	if (!r) return !1;
	let i = e.from.split(`.`);
	return n.has(i[0]) && ly(r, i) !== void 0;
}
function my(e, t, n) {
	if (t.length === 0) return;
	let r = n ? sy(n, t, !0) : void 0, i = new Set(e), a = !0;
	for (; a;) {
		a = !1;
		for (let n of t) {
			let t = n.to.split(`.`)[0];
			e.has(t) && i.has(n.to) || !py(n, i, e, r) || (i.add(n.to), i.add(t), e.add(t), a = !0);
		}
	}
}
const hy = /* @__PURE__ */ new Set([
	`__proto__`,
	`constructor`,
	`prototype`
]), gy = {
	theme: `string`,
	layout: `string`,
	markdownAlwaysOn: `boolean`
}, _y = Object.keys(gy), vy = () => void 0, yy = /^[\d "#%(),.;A-Za-z]+$/, by = /(?:^|,)\s*(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color(?:-mix)?|light-dark)\(/i, xy = [
	`themeCSS`,
	`fontFamily`,
	`altFontFamily`
];
function Sy(e, t, n, r = {}) {
	var i;
	let a = r.warn ?? vy, o = t2(a), s = r.fragments ?? [], c = s.flatMap((e) => e.aliases ?? []), l = o.strip(Y(n ?? {})), u = oy(Cv, s);
	for (let e of Object.keys(l)) u[e] ??= `open`;
	let d = Y(e);
	for (let e of s) e.defaults && u2(d, Y(e.defaults));
	let f = o.strip(Y(d));
	u2(f, l);
	let p = a2(o.strip(Y(sy(t ?? {}, c)), `initialize`), u, `initialize`, a);
	u2(f, p);
	let m = /* @__PURE__ */ new Set([
		...Tv,
		...(i = f.secure, Array.isArray(i) ? i.filter((e) => typeof e == `string`) : []),
		...s.flatMap((e) => e.secure ?? [])
	]);
	my(m, c, t);
	let h = r.section ?? function(e) {
		let t = Object.keys(e);
		return t.length === 1 ? t[0] : void 0;
	}(l), g = [h ?? []].flat(), _ = g[1] ? Object.keys(Object(u[g[0]])).filter((e) => e !== `curve` && g.every((t) => e in Object(u[t]))) : _y, v = {
		base: ev({ ...f }),
		site: ev(p),
		plugin: ev(l),
		defaults: ev(o.strip(d)),
		keys: _,
		sections: g
	};
	return {
		plain: e2(v, {}),
		...v,
		tree: u,
		secure: m,
		section: h,
		lookWarned: o.warned(),
		aliases: c
	};
}
function Cy(e, t, n = [], r = {}) {
	let { under: i } = r;
	if (t === void 0 && n.length === 0 && !i) return e.plain;
	let a = r.warn ?? vy, o = t2(a, e.lookWarned), s = {}, c = [[t, `frontMatter`], ...n.map((e) => [e, `directive`])];
	for (let [t, n] of c) {
		if (!J(t)) continue;
		let r = Ty(t, e.secure, n, a), i = e.aliases.length > 0 ? sy(r, e.aliases) : r, c = i === r ? r : Ty(i, e.secure, n, a);
		u2(s, a2(Ey(o.strip(c, n), e, n, a), e.tree, n, a));
	}
	if (typeof s.fontFamily == `string` && !e.secure.has(`themeVariables`)) {
		let e = J(s.themeVariables) ? s.themeVariables : {};
		e.fontFamily === void 0 && (s.themeVariables = {
			...e,
			fontFamily: s.fontFamily
		});
	}
	return e2(e, s, i);
}
function wy(e, t, n) {
	n({
		code: `CONFIG_SECURE_KEY`,
		path: e,
		source: t,
		message: `Config key "${e}" can only be set by the integrator, not by diagram text; ignored.`
	});
}
function Ty(e, t, n, r) {
	let i = {};
	for (let [a, o] of Object.entries(e)) hy.has(a) || (t.has(a) ? wy(a, n, r) : i[a] = o);
	return i;
}
function Ey(e, { sections: t, secure: n }, r, i) {
	if (t.length === 0) return e;
	let a = _y.filter((e) => n.has(e));
	if (a.length === 0) return e;
	for (let n of t) {
		let t = e[n], o;
		if (J(t)) {
			for (let e of a) Object.hasOwn(t, e) && (o ??= { ...t }, delete o[e], wy(`${n}.${e}`, r, i));
			o !== void 0 && (e[n] = o);
		}
	}
	return e;
}
function e2(e, t, n) {
	let r = { ...e.base };
	return n && u2(r, n), u2(r, t), n2(r, [
		t,
		e.site,
		e.plugin,
		e.defaults
	], e), ev(r);
}
function t2(e, t = !1) {
	let n = t, r = (t, r) => {
		if (n || r === void 0) return;
		n = !0;
		let i = wv.look;
		e({
			code: `LOOK_REMOVED`,
			path: t,
			source: r,
			message: [`Config key "${t}" is ignored: \`look\` was removed in ${i?.since ?? `v13`}.`, i?.replacement === void 0 ? void 0 : `Replacement: ${i.replacement}.`].filter((e) => e !== void 0).join(` `)
		});
	};
	return {
		strip: (e, t) => {
			`look` in e && (delete e.look, r(`look`, t));
			for (let [n, i] of Object.entries(e)) if (n !== `themeVariables` && J(i) && `look` in i) {
				let a = { ...i };
				delete a.look, e[n] = a, r(`${n}.look`, t);
			}
			return e;
		},
		warned: () => n
	};
}
function n2(e, t, { sections: n, keys: r }) {
	for (let i of r) {
		let r = gy[i], a = i2(t, n, i, r);
		if (a !== void 0) {
			r && (e[i] = a);
			for (let t of n) {
				let r = r2(e, t);
				(n[1] || r?.[i] !== void 0) && r?.[i] !== a && (e[t] = {
					...r,
					[i]: a
				});
			}
		}
	}
}
function r2(e, t) {
	let n = e[t];
	return J(n) ? n : void 0;
}
function i2(e, t, n, r) {
	for (let i of e) {
		for (let e of t) {
			let t = r2(i, e)?.[n];
			if (r ? typeof t === r : t !== void 0) return t;
		}
		if (r && typeof i[n] === r) return i[n];
	}
}
function a2(e, t, n, r) {
	let i = n !== `initialize`, a = (e, t, a) => {
		let s = {};
		for (let [c, l] of Object.entries(e)) {
			if (hy.has(c) || l === void 0 || l === null && !a.startsWith(`grid.placements.`)) continue;
			let e = a === `` ? c : `${a}.${c}`, u = typeof t == `object` ? t[c] : `open`;
			if (u === void 0) {
				r({
					code: `CONFIG_UNKNOWN_KEY`,
					path: e,
					source: n,
					message: i ? `Unknown config key "${e}"; ignored.` : `Unknown config key "${e}".`
				}), i || (s[c] = Y(l));
				continue;
			}
			if (u === `removed` || u === `moved`) {
				let t = wv[e], i = u === `moved`;
				r({
					code: i ? `CONFIG_MOVED_KEY` : `CONFIG_REMOVED_KEY`,
					path: e,
					source: n,
					message: [
						i ? `Config key "${e}" moved to ${t?.movedTo ?? `another package`}.` : `Config key "${e}" was removed in ${t?.since ?? `v13`} and has no effect.`,
						t?.reason,
						t?.replacement === void 0 ? void 0 : `Replacement: ${t.replacement}.`
					].filter((e) => e !== void 0).join(` `)
				}), i && (s[c] = Y(l));
				continue;
			}
			let d = o(l, u, e, c);
			d !== void 0 && (s[c] = d ?? NaN);
		}
		return s;
	}, o = (e, t, s, c) => {
		if (J(e)) {
			let o = a(e, t, s);
			return i && s === `themeVariables` && c2(o, n, r), o;
		}
		if (Array.isArray(e)) return e.map((e, n) => o(e, t, `${s}.${n}`, c));
		if (i && typeof e == `string`) {
			if (e.includes(`<`) || e.includes(`>`) || e.includes(`url(data:`)) {
				r({
					code: `CONFIG_UNSAFE_VALUE`,
					path: s,
					source: n,
					message: `Config value of "${s}" contains markup or a data URL; ignored.`
				});
				return;
			}
			if (xy.some((e) => c.includes(e))) return l2(e);
		}
		return e;
	};
	return J(e) ? a(e, t, ``) : {};
}
function o2(e, t, n) {
	return n === `(` ? t ? -1 : e + 1 : n === `)` ? e - 1 : e === 0 && t && n !== `,` && n > ` ` ? -1 : e;
}
function s2(e) {
	if (/[;:]/.test(e) || !by.test(e)) return !1;
	let t = 0, n = !1;
	for (let r of e) {
		if ((t = o2(t, n, r)) < 0) return !1;
		n = t === 0 && (r === `)` || n && r !== `,`);
	}
	return t === 0;
}
function c2(e, t, n) {
	for (let [r, i] of Object.entries(e)) typeof i != `string` || yy.test(i) || (s2(i) && n({
		code: `THEME_VARIABLE_DROPPED`,
		path: `themeVariables.${r}`,
		source: t,
		message: `themeVariables.${r} value ${JSON.stringify(i.slice(0, 60))} is not allowed and was dropped.`
	}), e[r] = ``);
}
function l2(e) {
	let t = 0, n = 0;
	for (let r of e) {
		if (t < n) return `{ /* ERROR: Unbalanced CSS */ }`;
		r === `{` ? t++ : r === `}` && n++;
	}
	return t === n ? e : `{ /* ERROR: Unbalanced CSS */ }`;
}
function u2(e, t) {
	for (let [n, r] of Object.entries(t)) {
		if (r == null || hy.has(n)) continue;
		let t = e[n];
		if (J(r)) {
			if (J(t)) {
				let i = Object.isFrozen(t) ? { ...t } : t;
				e[n] = i, u2(i, r);
			} else {
				let t = {};
				u2(t, r), e[n] = t;
			}
		} else if (Array.isArray(r) && Array.isArray(t)) {
			let i = Object.isFrozen(t) ? [...t] : t;
			e[n] = i;
			for (let e of r) i.includes(e) || i.push(Y(e));
		} else e[n] = Y(r);
	}
}
function Y(e) {
	if (Array.isArray(e)) return e.map(Y);
	if (J(e)) {
		let t = {};
		for (let [n, r] of Object.entries(e)) hy.has(n) || (t[n] = Y(r));
		return t;
	}
	return e;
}
const d2 = ev(tv), f2 = /* @__PURE__ */ new Set([
	`__proto__`,
	`constructor`,
	`prototype`
]), p2 = /* @__PURE__ */ new Map([
	[`init`, `init`],
	[`initialize`, `init`],
	[`wrap`, `wrap`]
]);
function m2(e) {
	return e === 32 || e === 9 || e === 10 || e === 13;
}
function h2(e, t, n, r) {
	let i = 0, a = e.indexOf(`%%{`, t);
	for (; a !== -1;) {
		i >= 0 && i < a + 3 && (i = e.indexOf(`}%%`, a + 3));
		let t = v2(e, a, i, n);
		t && r.push(t), a = e.indexOf(`%%{`, t ? t.range.end : a + 3);
	}
}
function g2(e, t) {
	for (; gf(e.charCodeAt(t));) t++;
	return t;
}
function _2(e, t) {
	for (; yf(e.charCodeAt(t));) t++;
	return t;
}
function v2(e, t, n, r) {
	let i = g2(e, t + 3), a = _2(e, i);
	if (a === i) return;
	let o = g2(e, a);
	e.charCodeAt(o) === 58 && (o = g2(e, o + 1));
	let s = n, c = n + 3;
	if (n < 0) {
		if (r.warning(`UNCLOSED_DIRECTIVE`, "This directive is never closed, so it takes the text after it. Add `}%%`.", {
			start: t,
			end: t + 3
		}), (s = _2(e, o)) === o) for (; s < e.length && e.charCodeAt(s) >>> 1 != 4116;) s++;
		c = g2(e, s);
	}
	let l = e.slice(i, a), u = {
		kind: p2.get(l) ?? `other`,
		name: l,
		range: {
			start: t,
			end: c
		}
	};
	for (; s > o && gf(e.charCodeAt(s - 1));) s--;
	if (s <= o) return u;
	if (u.argsRange = {
		start: o,
		end: s
	}, _2(e, o) === s) return u.args = e.slice(o, s), u;
	try {
		u.args = new x2(e, s, l, r).parse(o);
	} catch (e) {
		if (!(e instanceof y2)) throw e;
		n >= 0 && r.warning(e.code, e.message, {
			start: e.at,
			end: e.at + 1
		});
	}
	return u;
}
var y2 = class {
	code;
	message;
	at;
	constructor(e, t, n) {
		this.code = e, this.message = t, this.at = n;
	}
};
const b2 = {
	"\"": `"`,
	"'": `"`,
	"\\": `\\`,
	"/": `/`,
	b: `\b`,
	f: `\f`,
	n: `
`,
	r: `\r`,
	t: `	`
};
var x2 = class {
	src;
	end;
	name;
	diagnostics;
	unsafe = [];
	constructor(e, t, n, r) {
		this.src = e, this.end = t, this.name = n, this.diagnostics = r;
	}
	parse(e) {
		let [t, n] = this.value(e, 1);
		n < this.end && this.fail(`unexpected text after the value`, this.skip(n));
		for (let [e, t] of this.unsafe) this.diagnostics.warning(`DIRECTIVE_UNSAFE_KEY`, `The key \`${e}\` is not allowed and was ignored.`, {
			start: t,
			end: t + e.length + 2
		});
		return t;
	}
	fail(e, t, n = `INVALID_DIRECTIVE`) {
		throw new y2(n, `The \`${this.name}\` directive is not valid JSON: ${e}.`, t);
	}
	got(e) {
		return e >= this.end ? `the end of the directive` : `\`${this.src[e] ?? ``}\``;
	}
	skip(e) {
		for (; e < this.end && m2(this.src.charCodeAt(e));) e++;
		return e;
	}
	isQuote(e) {
		let t = this.src.charCodeAt(e);
		return e < this.end && (t === 34 || t === 39);
	}
	value(e, t) {
		e = this.skip(e);
		let n = this.src, r = n[e];
		if (e < this.end && (r === `{` || r === `[`)) return t > 64 && this.fail(`nesting is deeper than 64 levels`, e, `DIRECTIVE_TOO_DEEP`), r === `{` ? this.object(e, t) : this.array(e, t);
		if (this.isQuote(e)) return this.string(e);
		for (let [t, r] of [
			[`true`, !0],
			[`false`, !1],
			[`null`, null]
		]) if (n.startsWith(t, e) && e + t.length <= this.end) return [r, e + t.length];
		return r === `-` || r !== void 0 && r >= `0` && r <= `9` ? this.number(e) : this.fail(`expected a value, got ${this.got(e)}`, e);
	}
	object(e, t) {
		let n = {}, r = this.skip(e + 1);
		if (this.src[r] === `}` && r < this.end) return [n, r + 1];
		for (;;) {
			r = this.skip(r), this.isQuote(r) || this.fail(`expected a string key, got ${this.got(r)}`, r);
			let e = r, i, a;
			[i, r] = this.string(r), r = this.skip(r), (this.src[r] !== `:` || r >= this.end) && this.fail(`expected \`:\`, got ${this.got(r)}`, r), [a, r] = this.value(r + 1, t + 1), f2.has(i) ? this.unsafe.push([i, e]) : n[i] = a, r = this.skip(r);
			let o = r < this.end ? this.src[r] : void 0;
			if (o === `}`) return [n, r + 1];
			o !== `,` && this.fail(`expected \`,\` or \`}\`, got ${this.got(r)}`, r), r++;
		}
	}
	array(e, t) {
		let n = [], r = this.skip(e + 1);
		if (this.src[r] === `]` && r < this.end) return [n, r + 1];
		for (;;) {
			let e;
			[e, r] = this.value(r, t + 1), n.push(e), r = this.skip(r);
			let i = r < this.end ? this.src[r] : void 0;
			if (i === `]`) return [n, r + 1];
			i !== `,` && this.fail(`expected \`,\` or \`]\`, got ${this.got(r)}`, r), r++;
		}
	}
	string(e) {
		let t = this.src, n = ``, r = e + 1, i = r;
		for (;;) {
			r >= this.end && this.fail(`the string is never closed`, e);
			let a = t.charCodeAt(r);
			if (a === 34 || a === 39) return [n + t.slice(i, r), r + 1];
			if ((a === 10 || a === 13) && this.fail("line breaks in strings must be written as `\\n`", r), a < 32 && this.fail(`control characters in strings must be escaped`, r), a !== 92) {
				r++;
				continue;
			}
			n += t.slice(i, r);
			let o = t[r + 1] ?? ``;
			if (o === `u`) {
				let e = t.slice(r + 2, r + 6);
				(r + 6 > this.end || !/^[0-9a-fA-F]{4}$/.test(e)) && this.fail("`\\u` needs four hex digits", r), n += String.fromCharCode(parseInt(e, 16)), r += 6;
			} else o in b2 && r + 1 < this.end ? (n += b2[o], r += 2) : this.fail(`unknown escape sequence`, r);
			i = r;
		}
	}
	number(e) {
		let t = this.src, n = (e) => {
			for (; e < this.end && t.charCodeAt(e) >= 48 && t.charCodeAt(e) <= 57;) e++;
			return e;
		}, r = e;
		t[r] === `-` && r++;
		let i = r;
		if (t[r] === `0` ? r++ : r = n(r), (r === i || r > this.end) && this.fail(`expected a digit`, r), t[r] === `.` && r < this.end) {
			let e = n(r + 1);
			e === r + 1 && this.fail(`expected a digit`, e), r = e;
		}
		if ((t[r] === `e` || t[r] === `E`) && r < this.end) {
			r++, (t[r] === `+` || t[r] === `-`) && r < this.end && r++;
			let e = n(r);
			e === r && this.fail(`expected a digit`, r), r = e;
		}
		return [Number(t.slice(e, r)), r];
	}
};
const S2 = /^ {2}([A-Za-z][A-Za-z0-9]*): +([A-Za-z][A-Za-z0-9_-]*) *$/, C2 = /^(?:null|Null|NULL|true|True|TRUE|false|False|FALSE)$/, w2 = /^(?:constructor|prototype)$/;
function T2(e, t, n) {
	let r = W(e, t);
	if (r >= n || e.slice(t, r) !== `config:`) return;
	let i = {};
	do {
		r += hf(e, r);
		let t = W(e, r), a = t <= n ? S2.exec(e.slice(r, t)) : null;
		if (!a) return;
		let [, o, s] = a;
		if (C2.test(s) || w2.test(o) || Object.hasOwn(i, o)) return;
		i[o] = s, r = t;
	} while (r < n);
	return { config: i };
}
var X = class {
	code;
	message;
	start;
	end;
	constructor(e, t, n, r) {
		this.code = e, this.message = t, this.start = n, this.end = r;
	}
};
function E2(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
function e4(e, t) {
	return {
		map: {},
		list: [],
		pairs: t && e ? [] : void 0,
		items: t && !e ? [] : void 0
	};
}
const t4 = /[ \t\n\r#:,[\]{}&*!|>'"%@`]/;
function Z(e) {
	return e === ` ` || e === `	` || e === `
` || e === `\r`;
}
function n4(e) {
	return e === `-` || e.startsWith(`- `);
}
function r4(e) {
	return e.includes(`\r`) ? e.replace(/\r\n?/g, `
`) : e;
}
function i4(e) {
	let t = e[0], n, r;
	if (t === `"` || t === `'`) {
		if ((n = d4(e, 0, e.length)) < 0) return null;
		for (r = n; Z(e[r]);) r++;
		if (e[r] !== `:`) return null;
	} else {
		if (t === void 0) return null;
		let i = t === `-` || t === `?` || t === `:`;
		if (!i && t4.test(t) || i && (e.length < 2 || Z(e[1]) || e[1] === `:` || e[1] === `#`)) return null;
		for (r = 1; r < e.length;) {
			let t = e[r];
			if (t === `:` && (r + 1 >= e.length || Z(e[r + 1]))) break;
			if (t === `#` && Z(e[r - 1])) return null;
			r++;
		}
		if (e[r] !== `:`) return null;
		for (n = r; Z(e[n - 1]);) n--;
	}
	let i = r + 1;
	if (i < e.length && !Z(e[i])) return null;
	for (; Z(e[i]);) i++;
	return {
		key: e.slice(0, n),
		length: i
	};
}
const a4 = {
	x: 2,
	u: 4,
	U: 8
}, o4 = {
	0: `\0`,
	a: `\x07`,
	b: `\b`,
	t: `	`,
	n: `
`,
	v: `\v`,
	f: `\f`,
	r: `\r`,
	e: `\x1B`,
	" ": ` `,
	"\"": `"`,
	"/": `/`,
	"\\": `\\`,
	N: ``,
	_: `\xA0`,
	L: `\u2028`,
	P: `\u2029`
};
function s4(e) {
	let t = r4(e);
	if (!t.includes(`
`)) return t;
	let n = t.split(`
`), r = n.length - 1;
	for (let e = 0; e <= r; e++) {
		let t = n[e] ?? ``, i = e > 0 ? Q(t) : 0, a = e < r ? p4(t, t.length, i) : t.length;
		n[e] = t.slice(i, a);
	}
	return n.join(`
`).replace(/\n+/g, (e) => e.length === 1 ? ` ` : `
`.repeat(e.length - 1));
}
function c4(e) {
	let t = ``;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (t) r === `\\` && t === `"` ? n++ : r === t && (t = ``);
		else if (r === `"` || r === `'`) t = r;
		else if (r === `#` && (n === 0 || Z(e[n - 1]))) return e.slice(0, n);
	}
	return e;
}
function l4(e, t) {
	let n = e[0];
	if (t && (n === `"` || n === `'` || n === `{` || n === `[`)) return -1;
	for (let t = 0; t < e.length; t++) if (e[t] === `:` && (t + 1 === e.length || Z(e[t + 1]))) return t;
	return -1;
}
function u4(e, t, n) {
	for (let r = t; r < n; r++) {
		let t = e.charCodeAt(r);
		if (t < 32) {
			if (t !== 9 && t !== 10 && t !== 13) return r;
		} else if (t >= 127 && t <= 159) {
			if (t !== 133) return r;
		} else if (t === 65534 || t === 65535) return r;
		else if (t >= 55296 && t <= 56319) {
			let t = r + 1 < n ? e.charCodeAt(r + 1) : 0;
			if (t < 56320 || t > 57343) return r;
			r++;
		} else if (t >= 56320 && t <= 57343) return r;
	}
	return -1;
}
function Q(e) {
	let t = 0;
	for (; Z(e[t]);) t++;
	return t;
}
function $(e) {
	let t = Q(e);
	return e.slice(t, p4(e, e.length, t));
}
function d4(e, t, n) {
	let r = e[t];
	for (let i = t + 1; i < n; i++) if (r === `"` && e[i] === `\\`) i++;
	else if (e[i] === r && r === `'` && e[i + 1] === r) i++;
	else if (e[i] === r) return i + 1;
	return -1;
}
function f4(e, t, n, r) {
	let i = 0;
	for (; t < n; t++) {
		let a = e[t];
		if (a === `"` || a === `'`) {
			let r = d4(e, t, n);
			r !== -1 && (t = r - 1);
		} else if (a === `#` && (t === r || Z(e[t - 1]))) t = Math.min(W(e, t), n) - 1;
		else if (a === `{` || a === `[`) i++;
		else if (a === `}` || a === `]`) {
			if (i === 0) return t;
			i--;
		} else if (a === `,` && i === 0) return t;
	}
	return n;
}
function p4(e, t = e.length, n = 0) {
	for (; t > n && Z(e[t - 1]);) t--;
	return t;
}
const m4 = /^[-+]?(?:0|[1-9][0-9]*)$/, h4 = /^[-+]?0x[0-9a-fA-F]+$/, g4 = /^[-+]?0o[0-7]+$/, _4 = /^[-+]?0b[01]+$/, v4 = /^[-+]?(?:[0-9][0-9]*(?:\.[0-9]*)?|\.[0-9]+)(?:[eE][-+]?[0-9]+)?$/, y4 = /^[-+]?\.(?:inf|Inf|INF)$/, b4 = /^\.(?:nan|NaN|NAN)$/;
function x4(e) {
	if (m4.test(e) || v4.test(e)) return Number(e);
	if (h4.test(e) || g4.test(e) || _4.test(e)) {
		let t = e.startsWith(`-`), n = Number(t || e.startsWith(`+`) ? e.slice(1) : e);
		return t ? -n : n;
	}
	if (y4.test(e)) return e.startsWith(`-`) ? -1 / 0 : 1 / 0;
	if (b4.test(e)) return NaN;
}
function S4(e, t) {
	if (!e.includes(`\\`)) return s4(e);
	let n = ``, r = s4(r4(e).replace(/\\\n[ \t]*/g, ``));
	for (let e = 0; e < r.length; e++) {
		let i = r[e] ?? ``;
		if (i !== `\\`) {
			n += i;
			continue;
		}
		let a = r[++e] ?? ``;
		if (a === `x` || a === `u` || a === `U`) {
			let i = a4[a], o = r.slice(e + 1, e + 1 + i), s = /^[0-9a-fA-F]+$/.test(o) && o.length === i ? parseInt(o, 16) : NaN;
			s <= 1114111 || t(`invalid escape sequence in a double quoted value`), n += String.fromCodePoint(s), e += i;
		} else a in o4 ? n += o4[a] : t(`unknown escape sequence in a double quoted value`);
	}
	return n;
}
const C4 = /* @__PURE__ */ new Set([
	`__proto__`,
	`constructor`,
	`prototype`
]), w4 = /[ \t\n\r,[\]{}]/, T4 = /[,[\]{}]/, E4 = /^[ \t]/, e3 = /^[|>][-+0-9]*[ \t]*(?:#.*)?$/s, t3 = /[1-9]/, n3 = `end of the stream or a document separator is expected`, r3 = /^&[^ \t\n\r]+$/, i3 = "tags, anchors and aliases (`!`, `&`, `*`) are not supported";
var a3 = class {
	src;
	start;
	end;
	diagnostics;
	tree;
	lines = [];
	at = [];
	raw = [];
	i = 0;
	node;
	errorLines = /* @__PURE__ */ new Set();
	rootFlow = !1;
	constructor(e, t, n, r, i, a = !1) {
		this.src = e, this.start = t, this.end = n, this.diagnostics = i, this.tree = a;
		let o = t;
		for (;;) {
			let t = W(e, o);
			t > n && (t = n);
			let i = e.slice(o, t), a = o;
			if (r && i.startsWith(r) && (i = i.slice(r.length), a += r.length), this.lines.push(i), this.at.push(a), this.raw.push(o), t >= n) break;
			o = t + (hf(e, t) || 1);
		}
	}
	leaf(e, t, n, r) {
		this.node = {
			kind: `scalar`,
			value: e,
			style: r,
			range: {
				start: t,
				end: n
			}
		};
	}
	take(e) {
		let t = this.node ?? {
			kind: `scalar`,
			value: null,
			style: `plain`,
			range: {
				start: e,
				end: e
			}
		};
		return this.node = void 0, t;
	}
	fail(e, t, n = t + 1, r = `YAML_SYNTAX`) {
		throw new X(r, e, t, Math.max(n, t));
	}
	lineRange(e) {
		let t = this.lines[e] ?? ``, n = this.at[e] ?? this.end;
		return [n + Q(t), n + t.length];
	}
	skipBlank() {
		for (; this.i < this.lines.length;) {
			let e = this.lines[this.i] ?? ``, t = $(e);
			if (t && !t.startsWith(`#`) && (t !== `---` || !e.startsWith(`-`))) break;
			this.i++;
		}
	}
	indent(e = !1) {
		let t = this.lines[this.i] ?? ``, n = 0;
		for (; t[n] === ` `;) n++;
		if (t[n] === `	`) {
			let r = Q(t), i = t.slice(r);
			if (e && !n4(i) && i4(i) === null && !e3.test(i)) return r;
			this.fail(`tabs are not allowed for indentation`, (this.at[this.i] ?? 0) + n);
		}
		return n;
	}
	report(e) {
		let t = 0, n = this.raw.length - 1;
		for (; t < n;) {
			let r = t + n + 1 >> 1;
			(this.raw[r] ?? 0) <= e.start ? t = r : n = r - 1;
		}
		return this.errorLines.has(t) || (this.errorLines.add(t), this.diagnostics.error(e.code, `Invalid YAML: ${e.message}.`, {
			start: e.start,
			end: e.end
		})), t;
	}
	resync(e, t) {
		for (this.i = e; this.i < this.lines.length;) {
			let e = this.lines[this.i] ?? ``, n = Q(e), r = e[n];
			if (r && r !== `#` && r !== `}` && r !== `]` && n <= t) break;
			this.i++;
		}
	}
	lineOf(e, t) {
		let n = t;
		for (; n + 1 < this.raw.length && (this.raw[n + 1] ?? 1 / 0) <= e;) n++;
		return n;
	}
	assign(e, t, n, r, i) {
		return C4.has(t) ? (this.diagnostics.warning(`YAML_UNSAFE_KEY`, `The key \`${t}\` is not allowed and was ignored.`, {
			start: r,
			end: i
		}), !1) : Object.hasOwn(e, t) ? this.onDup(t, r, i, !0) : (e[t] = n, !0);
	}
	onDup(e, t, n, r) {
		let i = `duplicated mapping key \`${e}\``;
		return r && this.fail(i, t, n), this.report(new X(`YAML_SYNTAX`, i, t, n)), !1;
	}
	onTag(e) {
		this.fail(i3, e);
	}
	keyName(e) {
		return String(e);
	}
	flowAt(e) {
		return e;
	}
	bind(e, t) {
		return t;
	}
	depth(e, t) {
		e > 64 && this.fail(`nesting is deeper than 64 levels`, t, t + 1, `YAML_TOO_DEEP`);
	}
	scalar(e, t) {
		let n = $(e);
		if (n === `` || n === `~` || n === `null` || n === `Null` || n === `NULL`) return null;
		if (n === `true` || n === `True` || n === `TRUE`) return !0;
		if (n === `false` || n === `False` || n === `FALSE`) return !1;
		let r = n[0] ?? ``;
		return (r === `!` || r === `&` || r === `*`) && this.onTag(t), (r === `@` || r === "`") && this.fail(`\`${r}\` is reserved and cannot start a plain value`, t), r !== `-` && r !== `+` && r !== `.` && (r < `0` || r > `9`) ? n : x4(n) ?? n;
	}
	unquoteDouble(e, t) {
		return S4(e, (e) => this.fail(e, t));
	}
	plainStart(e, t, n) {
		let r = e[0];
		(r === `|` || r === `>`) && this.fail(`a line break is expected`, t), r && `]{},%`.includes(r) && this.fail(`bad indentation of a mapping entry`, t), (r === `-` || r === `?`) && (Z(e[1]) || (r === `-` || n) && e.length === 1) && this.fail(`bad indentation of a mapping entry`, t);
	}
	printable(e, t) {
		let n = u4(this.src, e, t);
		n >= 0 && this.fail(`the stream contains non-printable characters`, n);
	}
	printableQuoted(e, t) {
		for (let n = e; n < t; n++) {
			let e = this.src.charCodeAt(n);
			e < 32 && e !== 9 && e !== 10 && e !== 13 && this.fail(`expected valid JSON character`, n);
		}
	}
	skip(e, t) {
		let n = this.src;
		for (; e < t;) {
			let r = n[e];
			if (Z(r)) e++;
			else if (r === `#` && (e === this.start || Z(n[e - 1]))) e = Math.min(W(n, e), t);
			else break;
		}
		return e;
	}
	entryStart(e, t) {
		t || this.fail(`missed comma between flow collection entries`, e), this.src[e] === `,` && this.fail(`expected the node content, but found ','`, e);
	}
	flowEntry(e, t, n, r, i, a) {
		let o = this.src;
		if (t.key = void 0, this.entryStart(n, a), !e) {
			let e;
			return [e, n] = this.flow(n, r, `,]`, i + 1), t.list.push(e), t.items && t.items.push(this.take(n)), n;
		}
		let s = n, c;
		[c, n] = this.flow(n, r, `:,}`, i + 1);
		let l = n, u = this.node?.range;
		this.node = void 0;
		let d = this.keyName(c);
		u && (t.key = {
			key: d,
			keyRange: u
		}), n = this.skip(n, r);
		let f = null;
		return o[n] === `:` && ([f, n] = this.flow(n + 1, r, `,}`, i + 1)), this.assign(t.map, d, f, s, l) && t.pairs && u && t.pairs.push({
			key: d,
			keyRange: u,
			value: this.take(u.end)
		}), n;
	}
	openCol(e, t, n, r, i) {
		if (!t && !n) return;
		let a = {
			start: r,
			end: r
		};
		return this.node = this.bind(e, t ? {
			kind: `map`,
			flow: i,
			pairs: t,
			range: a
		} : {
			kind: `seq`,
			flow: i,
			items: n ?? [],
			range: a
		});
	}
	endNode(e, t) {
		e && (e.range.end = t, this.node = e);
	}
	flowRecovering(e, t, n) {
		let r = this.src, i = r[e], a = i === `{` ? `}` : `]`, o = e4(i === `{`, !0), s = i === `{` ? o.map : o.list, c = this.openCol(s, o.pairs, o.items, e, !0), l = () => {
			let t = `this \`${i}\` is never closed with \`${a}\``;
			this.report(new X(`YAML_SYNTAX`, t, e, e + 1));
		}, u = e + 1, d = u, f = !0;
		for (;;) {
			if ((u = this.skip(u, t)) >= t) return l(), this.endNode(c, d), [s, t];
			if (r[u] === a) return this.endNode(c, u + 1), [s, u + 1];
			let e = u;
			try {
				d = u = this.flowEntry(i === `{`, o, u, t, n, f), u = this.skip(u, t);
			} catch (n) {
				if (!(n instanceof X)) throw n;
				this.report(n), this.node = void 0;
				let i = o.key;
				if (o.pairs && i && !C4.has(i.key) && o.pairs.push(i), u = f4(r, Math.max(e, n.start), t, this.start), d = Math.max(d, p4(r, u, e)), u < t && r[u] !== `,` && r[u] !== a) return l(), this.endNode(c, d), [s, u];
			}
			(f = r[u] === `,`) && u++;
		}
	}
	flow(e, t, n, r) {
		let i = this.src;
		e = this.skip(e, t);
		let a = i[e], o = e;
		if (e < t && (a === `{` || a === `[`)) {
			if (this.depth(r + 1, e), this.rootFlow) return this.flowRecovering(e, t, r);
			let n = a === `{` ? `}` : `]`, s = e4(a === `{`, this.tree), c = a === `{` ? s.map : s.list, l = this.openCol(c, s.pairs, s.items, o, !0);
			e++;
			let u = !0;
			for (;;) {
				if ((e = this.skip(e, t)) >= t && this.fail(`this \`${a}\` is never closed with \`${n}\``, o), i[e] === n) return this.endNode(l, e + 1), [c, e + 1];
				e = this.flowEntry(a === `{`, s, e, t, r, u), e = this.skip(e, t), (u = i[e] === `,`) && e++;
			}
		}
		if (a === `"` || a === `'`) {
			let n = d4(i, e, t), r = a === `"`, s = r ? `double` : `single`;
			n < 0 && this.fail(`this ${s} quoted value is never closed`, o);
			let c = i.slice(e + 1, n - 1);
			this.printableQuoted(e + 1, n - 1);
			let l = r ? this.unquoteDouble(c, o) : s4(c).replace(/''/g, `'`);
			return this.tree && this.leaf(l, o, n, s), [l, n];
		}
		let s = e, c = n !== ``;
		if (c && (a === `>` || a === `|` || a === `%`) && this.fail(`\`${a}\` cannot start a plain value inside \`{…}\` or \`[…]\``, e), c && (a === `-` || a === `?`)) {
			let n = i[e + 1];
			(e + 1 >= t || T4.test(n ?? ``) || a === `-` && Z(n)) && this.fail(`missed comma between flow collection entries`, e);
		}
		for (; s < t;) {
			let r = i[s] ?? ``;
			if ((n.includes(r) || c && (r === `:` && n.includes(`}`) || T4.test(r))) && (r !== `:` || s + 1 >= t || w4.test(i[s + 1] ?? ``))) break;
			if (r === `#` && s > e && Z(i[s - 1])) {
				this.printable(e, s);
				let n = this.scalar(s4($(i.slice(e, s))), e);
				return this.tree && this.plainLeaf(n, e, s), [n, Math.min(W(i, s), t)];
			}
			s++;
		}
		this.printable(e, s);
		let l = this.scalar(s4($(i.slice(e, s))), e);
		return this.tree && this.plainLeaf(l, e, s), [l, s];
	}
	plainLeaf(e, t, n) {
		this.leaf(e, t, p4(this.src, n, t), `plain`);
	}
	blockScalar(e, t) {
		let n = e.startsWith(`>`), r = ``;
		e.includes(`-`) ? r = `-` : e.includes(`+`) && (r = `+`);
		let i = t3.exec(e), a = i ? t + Number(i[0]) : -1, o = [];
		for (; this.i < this.lines.length;) {
			let e = this.lines[this.i] ?? ``;
			if ($(e) === ``) {
				o.push(``), this.i++;
				continue;
			}
			let n = Q(e);
			if (a === -1) {
				if (n <= t) break;
				a = n;
			}
			if (n < a) break;
			let r = this.at[this.i] ?? 0;
			this.printable(r, r + e.length), o.push(e.slice(a)), this.i++;
		}
		let s = 0, c;
		for (; o.at(-1) === ``;) o.pop(), s++;
		if (n) {
			c = ``;
			for (let e = 0; e < o.length; e++) {
				let t = o[e] ?? ``;
				if (e > 0) {
					let n = o[e - 1] ?? ``;
					t === `` ? c += `
` : n !== `` && (c += E4.test(n) || E4.test(t) ? `
` : ` `);
				}
				c += t;
			}
		} else c = o.join(`
`);
		return o.length === 0 ? r === `+` ? `
`.repeat(s) : `` : r === `-` ? c : r === `+` ? c + `
`.repeat(s + 1) : c + `
`;
	}
	anchorsMapping(e, t) {
		if (!r3.test(e)) return !1;
		let n = this.i;
		for (; n < this.lines.length && $(this.lines[n] ?? ``) === ``;) n++;
		let r = this.lines[n] ?? ``;
		return Q(r) > t && i4($(r)) !== null;
	}
	inlineValue(e, t, n, r, i = !1) {
		let a = e[0];
		if ((a === `|` || a === `>`) && e3.test(e)) {
			let r = this.i - 1, i = this.blockScalar(e, n);
			if (this.tree) {
				let n = this.i - 1;
				for (; n > r && $(this.lines[n] ?? ``) === ``;) n--;
				let o = n > r ? this.lines[n] ?? `` : c4(e), s = (n > r ? this.at[n] ?? 0 : t) + p4(o);
				this.leaf(i, t, s, a === `|` ? `literal` : `folded`);
			}
			return i;
		}
		if (a === `{` || a === `[` || a === `"` || a === `'`) {
			let [e, n] = this.flow(t, this.end, ``, r);
			return this.endFlow(e, n);
		}
		let o = c4(e), s = $(o), c = t + s.length;
		this.printable(t, c), this.anchorsMapping(s, n) && this.fail(i3, t), this.plainStart(s, t, i);
		let l = l4(s, !0);
		l >= 0 && this.fail(`bad indentation of a mapping entry`, t + l);
		let u = o.length < e.length, d = !1, f = n < 0 && !(this.lines[this.i - 1] ?? ``).startsWith(` `);
		for (; this.i < this.lines.length;) {
			let e = this.lines[this.i] ?? ``;
			if ($(e) === ``) {
				let e = this.i;
				for (; e < this.lines.length && $(this.lines[e] ?? ``) === ``;) e++;
				if (e >= this.lines.length || Q(this.lines[e] ?? ``) <= n) break;
				s += `
`.repeat(e - this.i), d = !0, this.i = e;
				continue;
			}
			if (Q(e) <= n) break;
			let t = this.lineRange(this.i)[0];
			if (e[Q(e)] === `#`) {
				u = !0, this.i++;
				continue;
			}
			!f && e.startsWith(`	`) && this.fail(`tab characters must not be used in indentation`, t - 1), u && this.fail(`bad indentation of a mapping entry`, t);
			let r = c4(e), i = $(r);
			r.length < e.length && (u = !0);
			let a = l4(i, !1);
			if (a >= 0) {
				let e = i4(i) === null ? t + a : t;
				this.fail(`bad indentation of a mapping entry`, e);
			}
			this.printable(t, t + i.length), s += (d ? `` : ` `) + i, d = !1, c = t + i.length, this.i++;
		}
		let p = s.length;
		for (; p > 0 && s.charCodeAt(p - 1) === 10;) p--;
		s = s.slice(0, p);
		let m = this.scalar(s, t);
		return this.tree && this.leaf(m, t, c, `plain`), m;
	}
	endFlow(e, t) {
		let n = this.lineOf(t, this.i - 1), r = Math.min(W(this.src, t), this.end), i = c4(this.src.slice(t, r));
		if ($(i) !== ``) {
			let e = t + Q(i);
			this.fail(`unexpected content after a value`, e, t + p4(i));
		}
		return this.i = n + 1, e;
	}
	block(e, t) {
		if (this.node = void 0, this.skipBlank(), this.i >= this.lines.length) return null;
		let n = this.indent(t === 0);
		if (n < e) return null;
		let r = (this.at[this.i] ?? 0) + n;
		this.depth(t + 1, r);
		let i = this.lines[this.i] ?? ``, a = i.slice(n);
		if (n4(a)) {
			let e = [], i = this.tree ? [] : void 0, a = r + 1, o = this.openCol(e, void 0, i, r, !1);
			for (; this.i < this.lines.length && (this.skipBlank(), !(this.i >= this.lines.length));) {
				let r = this.i;
				try {
					if (this.indent() !== n) break;
					let r = (this.lines[this.i] ?? ``).slice(n);
					if (!n4(r)) break;
					let o = r.slice(1), s = Q(o) + 1, c = (this.at[this.i] ?? 0) + n + s, l = $(c4(o));
					if (l === `` ? (this.i++, e.push(this.block(n + 1, t + 1))) : i4(l) !== null || n4(l) ? (this.lines[this.i] = ` `.repeat(n + s) + o.slice(s - 1), e.push(this.block(n + s, t + 1))) : (this.i++, e.push(this.inlineValue($(o), c, n, t + 1))), i) {
						let e = this.take(c - s + 1);
						i.push(e), a = Math.max(a, c - s + 1, e.range.end);
					}
				} catch (e) {
					if (!this.tree || !(e instanceof X)) throw e;
					let t = this.report(e);
					this.resync(Math.max(this.i, t + 1, r + 1), n);
				}
			}
			return this.endNode(o, a), e;
		}
		if (i4(a) === null) {
			this.i++;
			let o = Math.max(e, i.slice(0, n).indexOf(`	`));
			return this.inlineValue($(a), r, o - 1, t);
		}
		let o = {}, s = this.tree ? [] : void 0, c = r, l = this.openCol(o, s, void 0, r, !1);
		for (; this.i < this.lines.length && (this.skipBlank(), !(this.i >= this.lines.length));) {
			let e = this.i, r = -1, i = -1, a;
			try {
				let e = this.indent();
				if (e < n) break;
				e > n && this.fail(`bad indentation of a mapping entry`, ...this.lineRange(this.i));
				let l = (this.lines[this.i] ?? ``).slice(n), u = i4(l);
				u || this.fail(`can not read a block mapping entry`, ...this.lineRange(this.i)), r = (this.at[this.i] ?? 0) + n, i = r + u.key.length, a = this.keyName(this.flow(r, i, ``, t)[0]);
				let d = l.slice(u.length), f = r + u.length;
				this.i++, this.node = void 0;
				let p = null;
				if ($(c4(d)) === ``) {
					if (this.skipBlank(), this.i < this.lines.length) {
						let e = this.indent(), r = n4((this.lines[this.i] ?? ``).slice(e));
						(e > n || r && e === n) && (p = this.block(r ? n : n + 1, t + 1));
					}
				} else p = this.inlineValue($(d), f, n, t + 1, !0);
				let m = s ? this.take(f) : void 0;
				this.assign(o, a, p, r, i) && s && m && s.push({
					key: a,
					keyRange: {
						start: r,
						end: i
					},
					value: m
				}), m && (c = Math.max(c, i + 1, m.range.end));
			} catch (t) {
				if (!s || !(t instanceof X)) throw t;
				let o = this.report(t);
				a !== void 0 && !C4.has(a) && s.push({
					key: a,
					keyRange: {
						start: r,
						end: i
					}
				}), c = Math.max(c, this.lineRange(e)[1]), this.resync(Math.max(this.i, o + 1, e + 1), n);
			}
		}
		return this.endNode(l, c), o;
	}
	read() {
		let e = this.skip(this.start, this.end), t = this.lineOf(e, 0);
		e === this.at[t] && $(this.lines[t] ?? ``) === `---` && (e = this.skip(e + 3, this.end));
		let n = this.flowAt(e), r = this.src[n];
		if (n < this.end && (r === `{` || r === `[`)) {
			let t = this.diagnostics.list.length;
			this.rootFlow = this.tree;
			let [n, r] = this.flow(e, this.end, ``, 0);
			this.rootFlow = !1;
			let i = this.skip(r, this.end);
			if (i >= this.end) return n;
			if (this.tree && this.diagnostics.list.length > t) {
				let [, e] = this.lineRange(this.lineOf(i, 0));
				return this.report(new X(`YAML_SYNTAX`, n3, i, e)), n;
			}
		}
		if (this.tree) return this.readTree();
		let i = this.block(0, 0);
		return this.skipBlank(), this.i < this.lines.length && $(this.lines[this.i] ?? ``) !== `...` && this.fail(n3, ...this.lineRange(this.i)), i;
	}
	readTree() {
		let e, t, n;
		for (; this.skipBlank(), !(this.i >= this.lines.length || $(this.lines[this.i] ?? ``) === `...`);) {
			let r = this.i, i;
			if (e) {
				let [e, t] = this.lineRange(r);
				this.report(new X(`YAML_SYNTAX`, n3, e, Math.max(t, e)));
			}
			try {
				i = this.block(0, 0);
			} catch (e) {
				if (!(e instanceof X)) throw e;
				this.i = Math.max(this.i, this.report(e) + 1, r + 1);
				continue;
			}
			this.i === r && this.i++;
			let a = this.node;
			if (e ??= [i, a], a?.kind !== `map`) continue;
			let o = i;
			if (n && t) for (let e of a.pairs) this.merge(t, n, e, o);
			else [n, t] = [a, o];
		}
		return this.node = n ?? e?.[1], t ?? e?.[0] ?? null;
	}
	merge(e, t, n, r) {
		if (t.range.end = Math.max(t.range.end, n.value?.range.end ?? n.keyRange.end), Object.hasOwn(e, n.key)) {
			let { start: e, end: r } = n.keyRange;
			t.pairs.push(this.onDup(n.key, e, r, !1) ? n : {
				key: n.key,
				keyRange: n.keyRange
			});
		} else n.value && Object.hasOwn(r, n.key) && (e[n.key] = r[n.key] ?? null), t.pairs.push(n);
	}
	run() {
		try {
			for (let e = this.start; e < this.end; e++) {
				if (this.src.charCodeAt(e) !== 0) continue;
				let t = `null byte is not allowed in input`;
				this.tree ? this.report(new X(`YAML_SYNTAX`, t, e, e + 1)) : this.fail(t, e);
			}
			let e = this.read();
			if (!this.tree) return {
				value: e,
				diagnostics: this.diagnostics.list
			};
			let t = [...this.diagnostics.list].sort((e, t) => e.range.start - t.range.start);
			return {
				value: e,
				root: this.node ?? null,
				diagnostics: t
			};
		} catch (e) {
			if (!(e instanceof X)) throw e;
			return this.diagnostics.error(e.code, `Invalid YAML: ${e.message}.`, {
				start: e.start,
				end: e.end
			}), this.tree ? {
				value: null,
				root: null,
				diagnostics: this.diagnostics.list
			} : {
				value: null,
				diagnostics: this.diagnostics.list
			};
		}
	}
};
function o3(e, t = {}) {
	return new a3(e, t.start ?? 0, t.end ?? e.length, t.indent ?? ``, new xf(), t.tree === !0).run();
}
function s3(e, t) {
	let n = t;
	for (; n < e.length;) {
		let t = e.charCodeAt(n);
		if (t === 10 || t === 13 || !gf(t)) break;
		n++;
	}
	return n;
}
function c3(e, t) {
	return t + hf(e, t);
}
function l3(e, t, n, r = ``) {
	let i = t + r.length;
	return e.startsWith(r, t) && e.startsWith(`---`, i) && s3(e, i + 3) === n;
}
function u3(e, t) {
	let n = s3(e, t), r = W(e, n);
	if (r >= e.length) return -1;
	if (r > n) {
		if (!e.startsWith(`%%`, n)) return -1;
		if (e.charCodeAt(n + 2) === 123) {
			let t = e.indexOf(`}%%`, n + 3);
			if (t === -1 || t >= r || s3(e, t + 3) !== r) return -1;
		}
	}
	return c3(e, r);
}
function d3(e, t) {
	let n = +(e.charCodeAt(0) === 65279);
	for (let t; (t = u3(e, n)) !== -1;) n = t;
	let r = s3(e, n), i = W(e, r);
	if (!l3(e, r, i)) return {
		bodyStart: 0,
		fenceStart: 0
	};
	let a = e.slice(n, r), o = {
		start: r,
		end: r + 3
	}, s = c3(e, i), c = s, l = -1, u = -1;
	for (let t = s, n; t < e.length && l <= c; t = c3(e, n)) n = W(e, t), l3(e, t, n, a) ? l = t : t === c && p4(e, n, t) === t ? c = c3(e, n) : u === -1 && a && l3(e, t, n) && (u = t);
	if (l !== -1) {
		let r = c3(e, W(e, l));
		return {
			bodyStart: r,
			fenceStart: n,
			frontMatter: p3(e, {
				start: n,
				end: r
			}, s, l, a, t)
		};
	}
	return u === -1 ? (t.error(`UNCLOSED_FRONT_MATTER`, `The front matter is never closed. Add a line with ${a ? `the same indent and ` : ``}\`---\` after it.`, {
		start: e.length,
		end: e.length
	}, { related: [{
		message: `The front matter starts here.`,
		range: o
	}] }), {
		bodyStart: e.length,
		fenceStart: n
	}) : (t.warning(`FRONT_MATTER_IGNORED`, "The front matter was not read: its closing `---` needs the indent of the opening one.", o), {
		bodyStart: c3(e, W(e, u)),
		fenceStart: n
	});
}
function f3(e, t) {
	let n = W(e, t);
	if (!l3(e, t, n)) return -1;
	for (let t = c3(e, n), r; t > n && t < e.length; t = c3(e, r)) if (r = W(e, t), l3(e, t, r)) {
		let t = c3(e, r);
		return t === r ? -1 : t;
	}
	return -1;
}
function p3(e, t, n, r, i, a) {
	let o = r;
	o > n && e.charCodeAt(o - 1) === 10 && o--, o > n && e.charCodeAt(o - 1) === 13 && o--;
	let s = {
		start: n,
		end: o
	}, c = i ? void 0 : T2(e, n, o);
	if (!c) {
		let t = o3(e, {
			start: n,
			end: o,
			indent: i
		});
		a.list.push(...t.diagnostics), c = t.value;
	}
	let l = {
		range: t,
		yamlRange: s,
		data: null
	};
	if (c === null) return l;
	if (!E2(c)) return a.warning(`FRONT_MATTER_NOT_A_MAPPING`, "The front matter should be a YAML mapping such as `title: …`; it was ignored.", s), l;
	l.data = c;
	let { title: u, config: d, displayMode: f } = c;
	if (u && (l.title = String(u)), E2(d) ? l.config = d : d != null && a.warning(`FRONT_MATTER_CONFIG`, "The front matter `config` should be a mapping of config keys; it was ignored.", s), f) {
		let e = l.config ??= {}, t = e.gantt ??= {};
		E2(t) && (t.displayMode = String(f));
	}
	return l;
}
function m3(e) {
	let t = new xf(), { bodyStart: n, fenceStart: r, frontMatter: i } = d3(e, t), a = [];
	e.slice(0, r).replace(/^\s*%%\{.*/gm, (n, r) => (h2(e.slice(0, r + n.length), r, t, a), n)), h2(e, n, t, a);
	let o = {
		bodyStart: n,
		directives: a,
		diagnostics: t.list
	};
	return i && (o.frontMatter = i), o;
}
function h3(e, t, n) {
	let r = t;
	for (;;) {
		for (; gf(e.charCodeAt(r));) r++;
		if (!e.startsWith(`%%`, r) || e[r + 2] === `{` && n.has(r)) return r;
		let t = e.indexOf(`
`, r);
		if (t === -1) return e.length;
		r = t;
	}
}
function g3(e, t, n) {
	let r = new Set(n.directives.map((e) => e.range.start)), i = h3(e, t, r);
	for (let { range: t } of n.directives) if (!(t.end <= i)) {
		if (t.start > i) break;
		i = h3(e, t.end, r);
	}
	return i;
}
function _3(e, t) {
	let n = g3(e, t.bodyStart, t), r = f3(e, n);
	return r !== -1 && (n = g3(e, r, t)), n;
}
function v3(e, t, n, r = {}) {
	let i = ``, a = t;
	for (let { range: t } of n.directives) t.end <= a || (i += e.slice(a, Math.max(a, t.start)), a = t.end);
	i += e.slice(a);
	let o = ``, s = 0;
	for (let e = i.indexOf(`%%`); e >= 0; e = i.indexOf(`%%`, s)) {
		let t = i.indexOf(`
`, e);
		if (t < 0 && r.keepLastLineComment) break;
		let n = i.lastIndexOf(`
`, e) + 1;
		o += i.slice(s, n) + i.slice(n, e).trimEnd(), s = t < 0 ? i.length : t;
	}
	return s === 0 ? i : o + i.slice(s);
}
function y3(e, t, n) {
	let r = e.slice(t), i = r.includes(`%%`), a;
	return (o) => o(r) || i && o(a ??= v3(e, t, n, { keepLastLineComment: !0 }));
}
export { mt as BLEND_MODES, d2 as CORE_DEFAULTS, Td as DEFAULT_LIMITS, yg as DEFAULT_SCHEMES, ts as DEFAULT_THEME, xf as Diagnostics, C as HIGH_SURROGATE_FIRST, te as HIGH_SURROGATE_LAST, b0 as HookRunner, Tv as INTEGRATOR_ONLY_KEYS, Cv as KEY_TREE, ef as LIMIT_CODES, Ep as LINK_TARGETS, w as LOW_SURROGATE_FIRST, ne as LOW_SURROGATE_LAST, rf as LimitError, ep as LineIndex, wd as MAX_STEPS, lp as MermaidError, up as NotLoadedError, ht as PROPERTIES, _e as RE_LENGTH, Tg as RE_MARKUP, Cg as RE_NETWORK_PATH, ve as RE_NUMBER, Sg as RE_SCHEME, lr as THEME_VARIABLE_TABLE, dp as UnsupportedFormatError, a3 as YamlReader, uf as asLimitError, Te as checkColor, at as checkCssColor, pf as checkDepth, ut as checkFilter, ay as checkFragment, dt as checkLength, ff as checkLimit, er as checkPalette, sf as checkSource, Ef as clampDiagnosticEof, ee as composite, S as contrastRatio, vi as createTheme, ur as dataKey, xe as declarationValue, wg as decodePercent, v3 as detectText, _3 as diagramStart, i0 as drawDiagram, a0 as drawText, w1 as embeddedSvg, pp as errorFromDiagnostics, na as familyNames, y3 as firstPartyDetects, Ce as fontFamilyValue, y as formatColor, rp as formatDiagnostic, Sf as formatExpected, Cf as formatList, td as fromMarkdown, vd as gfmTable, sd as gfmTableFromMarkdown, h as hslToRgb, bf as isBlank, _f as isDigit, e_ as isImageDataUrl, vf as isLetter, Se as isSafeStyleValue, n4 as isSeqItem, gf as isSpace, Z as isSpaceOrBreak, yf as isWord, E2 as isYamlMap, Q as leading, W as lineEnd, os as loadTheme, ss as loadedTheme, x as luminance, hf as newlineAt, k as num, _g as openerRange, u as parseColor, o3 as parseYaml, xm as pathBuilder, m3 as preprocess, ft as px, T0 as readManifest, nn as reducedMotionStyle, gg as renderErrorSvg, ta as resolveFontFamily, of as resolveLimits, xg as resolveSecurityLevel, Sy as resolveSite, Cy as resolveText, as as resolveThemeName, p as rgbToHsl, Cm as rotate, wm as scale, mf as scanWhile, m as shiftHsl, i4 as splitKey, E1 as stageEnd, T1 as stageStart, c4 as stripComment, wt as styleScope, vt as styleText, rn as themeStyleSheet, vg as tooDeep, Tm as transforms, Sm as translate, $ as trimBlanks, Th as writeFragment };
