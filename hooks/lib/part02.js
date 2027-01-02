import { __exportAll as e } from "./rolldown-runtime.js";
import { DEFAULT_LIMITS as t, Diagnostics as n, HookRunner as r, INTEGRATOR_ONLY_KEYS as i, LIMIT_CODES as a, LimitError as o, LineIndex as s, MermaidError as c, NotLoadedError as l, THEME_VARIABLE_TABLE as u, UnsupportedFormatError as d, checkColor as f, checkFragment as p, createTheme as m, detectText as h, diagramStart as g, drawDiagram as _, drawText as v, firstPartyDetects as y, isBlank as b, isDigit as x, isSpace as S, isWord as C, isYamlMap as w, loadTheme as T, loadedTheme as E, parseColor as D, parseYaml as O, pathBuilder as ee, preprocess as k, px as A, readManifest as j, reducedMotionStyle as M, renderErrorSvg as N, resolveSecurityLevel as P, resolveThemeName as F, scanWhile as I, styleScope as te, styleText as ne, themeStyleSheet as re } from "./part00.js";
import { Analyser as ie, COORDINATES as ae, LAYERING as oe, OUTWARD as se, Overlays as ce, PRECISION as le, PointKeys as ue, RE_ESCAPABLE as de, SiteConfigs as fe, Style as L, assignLayers_Fixed as R, assignLayers_Gravity as pe, assignLayers_LaneAwareCompact as me, blockLoader as he, buildLaneModel as ge, buildLayerIndex as _e, buildTopLaneOrder as ve, byCodeUnit as ye, cellProfile as be, checkStyle as z, cloneWarning as B, compass as xe, compass_exports as Se, createDomAdapter as Ce, createEdgeLabelNodes as we, createTopLaneResolver as Te, defaultIdPrefix as Ee, directiveConfig as et, endLabels as tt, entityAt as nt, fitLanesToRoutes as rt, fitLanesToTitles as it, flowAxisStretch as at, followBorder as ot, fontSizePx as st, font_tables_exports as ct, fromPx as lt, grow as ut, growGroupToBox as dt, hits as ft, iconPackRegistry as pt, inlineSpans as mt, isDiamondShape as ht, isHexagonShape as gt, isPlaced as _t, isPlain as vt, joinStyle as yt, labelSource as bt, layered as xt, layoutLabel as St, layoutTitles as Ct, makeProperLayering as wt, mdLinkAt as Tt, mergeInto as Et, nestedTitleBand as en, nestedTitleRoom as tn, normalizeGraph as nn, optionsKey as rn, outsideBlocks as an, packsUnsupported as on, postProcessSwimlaneLayout as sn, prepareLayoutForSwimlanes as cn, pxProfile as ln, rectOf as un, removeCycles_DFS as dn, resolveTopLaneOrder as fn, sectionOf as pn, selectMeasurer as mn, sideLaneGap as hn, snapshot as gn, spanOf as V, toGraphView as _n, toLayoutData as vn, toLayoutModel as yn, toMermaidError as bn, toWarning as xn, topLaneGap as Sn, tree_exports as Cn, unregisteredPluginHint as wn, v12Init as Tn, web_fonts_exports as En, why as er, widenLaneSide as tr, writeBackToLayoutData as nr } from "./part01.js";
function rr(e) {
	let t = e.length;
	if (t === 0) return 1 / 0;
	let n = [...e].sort((e, t) => e - t);
	return t % 2 == 1 ? n[(t - 1) / 2] : .5 * (n[t / 2 - 1] + n[t / 2]);
}
function ir(e) {
	return e.length === 0 ? 1 / 0 : e.reduce((e, t) => e + t, 0) / e.length;
}
function ar(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = (e, t, n) => {
		let r = e.get(t);
		r ? r.push(n) : e.set(t, [n]);
	};
	for (let i of e) r(t, i.src, i), r(n, i.dst, i);
	return {
		leaving: t,
		entering: n
	};
}
function or(e, t, n, r) {
	let i = /* @__PURE__ */ new Map();
	for (let t of e) i.set(t, []);
	for (let [e, a] of i) {
		let i = r === `down` ? n.entering.get(e) : n.leaving.get(e);
		for (let e of i ?? []) {
			let n = t.get(r === `down` ? e.src : e.dst);
			n !== void 0 && a.push(n);
		}
	}
	return i;
}
function sr(e, t, n) {
	let r = new Map(e.map((e) => [e, rr(t.get(e) ?? [])]));
	return [...e].sort((e, t) => {
		let i = r.get(e), a = r.get(t);
		return i === a ? function(e, t, n) {
			let r = n.get(e) ?? 0, i = n.get(t) ?? 0;
			return r === i ? ye(e, t) : r - i;
		}(e, t, n) : isFinite(i) ? isFinite(a) ? i - a : -1 : 1;
	});
}
function cr(e) {
	let t = /* @__PURE__ */ new Map();
	return (n) => {
		let r = t.get(n);
		return r === void 0 && (r = ir(e.get(n) ?? []), t.set(n, r)), r;
	};
}
function lr(e, t, n, r, i, a) {
	let o = _e(e), s = _e(t), c = or(t, o, n, r);
	if (!i || !a || a.length === 0) return sr(t, c, s);
	let l = ur(t, i), u = dr(a, l, c, s);
	return fr(u, l.get(null), c, s), u;
}
function ur(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = t(r), i = n.get(e) ?? [];
		i.push(r), n.set(e, i);
	}
	return n;
}
function dr(e, t, n, r) {
	let i = [];
	for (let a of e) {
		let e = t.get(a);
		if (!e || e.length === 0) continue;
		let o = sr(e, n, r);
		i.push(...o);
	}
	return i;
}
function fr(e, t, n, r) {
	if (!t || t.length === 0) return;
	let i = sr(t, n, r), a = cr(n);
	for (let t of i) {
		let r = ir(n.get(t) ?? []);
		e.splice(pr(r, e, a), 0, t);
	}
}
function pr(e, t, n) {
	if (!isFinite(e)) return t.length;
	for (let [r, i] of t.entries()) if (e < n(i)) return r;
	return t.length;
}
function mr(e, t) {
	let n = 0, r = 0;
	for (let i of e) {
		for (; r < t.length && t[r] < i;) r++;
		n += r;
	}
	return n;
}
function hr(e, t, n, r) {
	let i = _e(r), a = new Map(e.map((e) => [e, []]));
	for (let [e, r] of a) {
		for (let a of t.get(e) ?? []) {
			let e = i.get(a[n]);
			e !== void 0 && r.push(e);
		}
		r.sort((e, t) => e - t);
	}
	return a;
}
function gr(e, t, n, r, i) {
	let a = [...t], o = hr(t, n.entering, `src`, e), s = hr(t, n.leaving, `dst`, r ?? []), c = (e, t) => mr(o.get(e), o.get(t)) + mr(s.get(e), s.get(t)), l = function(e, t) {
		return t ? new Map(e.map((e) => [e, t(e)])) : null;
	}(t, i), u = !0;
	for (; u;) u = _r(a, l, c);
	return a;
}
function _r(e, t, n) {
	let r = !1;
	for (let i = 0; i + 1 < e.length; i++) {
		let a = e[i], o = e[i + 1];
		t && t.get(a) !== t.get(o) || n(o, a) < n(a, o) && ([e[i], e[i + 1]] = [o, a], r = !0);
	}
	return r;
}
function vr(e, t, n) {
	let r = e.layers.map((e) => [...e]), i = ar(t.edges), a = Te(t), o = fn(t, n?.laneOrder);
	for (let e = 0; e < 3; e++) {
		for (let e = 1; e < r.length; e++) r[e] = lr(r[e - 1], r[e], i, `down`, a, o), r[e] = gr(r[e - 1], r[e], i, r[e + 1], a);
		for (let e = r.length - 2; e >= 0; e--) r[e] = lr(r[e + 1], r[e], i, `up`, a, o), r[e] = gr(r[e + 1], r[e], i, r[e - 1], a);
	}
	return { layers: r };
}
const yr = (e) => ({
	x: e.x ?? 0,
	y: e.y ?? 0
}), br = (e, t, n) => ({
	left: e.x - t / 2,
	right: e.x + t / 2,
	top: e.y - n / 2,
	bottom: e.y + n / 2
}), xr = (e) => br(yr(e), e.width ?? 0, e.height ?? 0), Sr = (e) => e === `left` || e === `right`, Cr = (e, t, n) => Sr(e) ? {
	x: n,
	y: t
} : {
	x: t,
	y: n
};
function wr(e, t = 0) {
	if (e === void 0) {
		let e = 26 + t;
		return {
			standoff: e,
			reach: e
		};
	}
	let n = Math.max(26 + t, 16 + t + e / 2);
	return {
		standoff: n,
		reach: n + e / 2
	};
}
function Tr(e, t) {
	let n = new Map(e.nodes.map((e) => [e.id, e])), r = /* @__PURE__ */ new Map();
	for (let i of e.edges) {
		if (i.isLayoutOnly || i.start !== i.end) continue;
		let e = i.labelNodeId ? n.get(i.labelNodeId) : void 0, a = wr(e ? (t ? e.height : e.width) ?? 0 : void 0).reach + 10;
		r.set(i.start, Math.max(r.get(i.start) ?? 0, a));
	}
	return r;
}
function Er(e, t) {
	let [n, r, i, a] = [
		1 / 0,
		-1 / 0,
		1 / 0,
		-1 / 0
	];
	for (let t of e) n = Math.min(n, t.x), r = Math.max(r, t.x), i = Math.min(i, t.y), a = Math.max(a, t.y);
	return t && (n = Math.min(n, t.left), r = Math.max(r, t.right), i = Math.min(i, t.top), a = Math.max(a, t.bottom)), {
		left: n,
		right: r,
		top: i,
		bottom: a
	};
}
function ei(e, t, n, r, i) {
	let a = function(e, t) {
		let n = xr(e), r = {
			left: n.left,
			right: n.right,
			top: n.top,
			bottom: n.bottom
		}[t], [i, a] = Sr(t) ? [n.top, n.bottom] : [n.left, n.right];
		return {
			edge: r,
			lo: i,
			hi: a,
			mid: (i + a) / 2
		};
	}(e, t), o = t === `right` || t === `bottom` ? 1 : -1, s = n ? (Sr(t) ? n.width : n.height) ?? 0 : void 0, c = n ? (Sr(t) ? n.height : n.width) ?? 0 : void 0, { standoff: l, reach: u } = wr(s, r), d = a.edge + o * l, f = function(e, t, n) {
		let r = Math.max(0, e / 2 - 4), i = t === void 0 ? e / 4 : t / 2 + 5;
		return Math.min(i + n * 6, r);
	}(a.hi - a.lo, c, i), [p, m] = [a.mid - f, a.mid + f], h = [
		Cr(t, p, a.edge),
		Cr(t, p, d),
		Cr(t, m, d),
		Cr(t, m, a.edge)
	], g = n ? Cr(t, a.mid, d) : void 0, _ = g ? br(g, n.width ?? 0, n.height ?? 0) : void 0;
	return {
		points: h,
		labelCenter: g,
		labelBox: _,
		outerEdge: a.edge + o * u,
		reach: u,
		bounds: Er(h, _)
	};
}
function ti(e) {
	switch (e) {
		case `LR`: return [
			`bottom`,
			`top`,
			`left`,
			`right`
		];
		case `RL`: return [
			`bottom`,
			`top`,
			`right`,
			`left`
		];
		case `BT`: return [
			`right`,
			`left`,
			`bottom`,
			`top`
		];
		default: return [
			`right`,
			`left`,
			`top`,
			`bottom`
		];
	}
}
function ni(e, t) {
	let n = xr(e);
	if (Math.abs(t.x - n.left) <= 1) return `left`;
	if (Math.abs(t.x - n.right) <= 1) return `right`;
	if (Math.abs(t.y - n.top) <= 1) return `top`;
	if (Math.abs(t.y - n.bottom) <= 1) return `bottom`;
}
const ri = (e, t, n) => e.left - n < t.right && t.left < e.right + n && e.top - n < t.bottom && t.top < e.bottom + n, ii = (e, t) => ({
	left: Math.min(e.x, t.x),
	right: Math.max(e.x, t.x),
	top: Math.min(e.y, t.y),
	bottom: Math.max(e.y, t.y)
}), ai = (e, t, n) => n === 0 ? e : t === `x` ? {
	x: e.x + n,
	y: e.y
} : {
	x: e.x,
	y: e.y + n
}, oi = (e, t, n) => n === 0 ? e : t === `x` ? {
	...e,
	left: e.left + n,
	right: e.right + n
} : {
	...e,
	top: e.top + n,
	bottom: e.bottom + n
}, si = (e, t) => t.grow > 0 && e[t.axis] >= t.cut ? ai(e, t.axis, t.grow) : e, ci = (e, t) => e ? t === `top` || t === `bottom` : t === `left` || t === `right`;
function li(e, t, n, r, i) {
	let a = e === `LR` || e === `RL`, o = a ? `y` : `x`;
	if (!ci(a, n) || !t || !_t(t)) return {
		axis: o,
		laneSide: `hi`,
		grow: 0,
		cut: 1 / 0,
		shiftCandidate: 0
	};
	let s = ((o === `x` ? t.width : t.height) ?? 0) / 2, c = t[o] ?? 0, l = (i + 1) * 10;
	if (n === `left` || n === `top`) {
		let e = c - s, t = Math.max(0, e + l - r);
		return {
			axis: o,
			laneSide: `lo`,
			grow: t,
			cut: e + .5,
			shiftCandidate: t
		};
	}
	let u = c + s;
	return {
		axis: o,
		laneSide: `hi`,
		grow: Math.max(0, r - (u - l)),
		cut: u - .5,
		shiftCandidate: 0
	};
}
function ui(e, t, n) {
	if (t && ri(t, n, 3)) return !0;
	for (let t = 1; t < e.length; t++) if (ri(ii(e[t - 1], e[t]), n, 3)) return !0;
	return !1;
}
function di(e, t) {
	return {
		pts: e.points.map((e) => ai(e, t.axis, t.shiftCandidate)),
		lBox: e.labelBox ? oi(e.labelBox, t.axis, t.shiftCandidate) : void 0
	};
}
function fi(e, t, n, r, i, a) {
	for (let o of e.nodes) {
		if (o === t || o === n || o.isGroup || o.x === void 0 || o.y === void 0) continue;
		let e = a.grow > 0 && o[a.axis] >= a.cut ? a.grow : 0;
		if (ui(r, i, oi(xr(o), a.axis, e))) return !0;
	}
	return !1;
}
function pi(e, t, n, r) {
	for (let i of e.edges) {
		let e = i.points;
		if (!(i === t || i.isLayoutOnly || !e || e.length < 2)) {
			for (let t = 1; t < e.length; t++) if (r(ii(si(e[t - 1], n), si(e[t], n)))) return !0;
		}
	}
	return !1;
}
function mi(e, t, n, r = !1) {
	let { pts: i, lBox: a } = di(t, n);
	return fi(e.data, e.node, e.label, i, a, n) ? !1 : r && !a ? !0 : !pi(e.data, e.edge, n, (e) => r ? ri(a, e, 3) : ui(i, a, e));
}
function hi(e, t, n) {
	switch (e) {
		case `right`: return n.right + 3 - t.left;
		case `left`: return t.right - (n.left - 3);
		case `bottom`: return n.bottom + 3 - t.top;
		case `top`: return t.bottom - (n.top - 3);
	}
}
function gi(e, t, n, r, i) {
	let { lBox: a } = di(r, i);
	if (!a) return 0;
	let o = 0;
	return pi(e, t, i, (e) => (ri(a, e, 3) && (o = Math.max(o, hi(n, a, e))), !1)), o;
}
function _i(e, t, n) {
	let r = ni(e, t);
	r && n.add(r);
}
function vi(e, t, n) {
	let r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
	for (let a of e.edges) {
		if (a === t || a.isLayoutOnly || !a.points?.length) continue;
		let e = a.start === a.end ? i : r;
		a.start === n.id && _i(n, a.points[0], e), a.end === n.id && _i(n, a.points.at(-1), e);
	}
	return {
		byOther: r,
		byLoop: i
	};
}
function yi(e, t, n) {
	if (e.isGroup && n.isLane(e.id)) return {
		lane: void 0,
		nested: []
	};
	let r = [], i = /* @__PURE__ */ new Set([e.id]);
	for (let a = e.parentId; a !== void 0 && !i.has(a); a = t.get(a)?.parentId) {
		i.add(a);
		let e = t.get(a);
		if (!e?.isGroup) break;
		if (n.isLane(e.id)) return {
			lane: e,
			nested: r
		};
		r.push(e);
	}
	return {
		lane: void 0,
		nested: r
	};
}
function bi(e, t, n = !0) {
	let r = n ? e.stack.get(`${e.node.id} ${t}`) : void 0;
	return r ? {
		side: t,
		extraOut: r.reach + 12,
		nestLevel: r.count
	} : {
		side: t,
		extraOut: 0,
		nestLevel: 0
	};
}
function xi(e, t, n) {
	for (let r of t) {
		let t = bi(e, r, n), i = ei(e.node, r, e.label, t.extraOut, t.nestLevel);
		if (mi(e, i, li(e.data.direction, e.lane, r, i.outerEdge, e.nestedDepth))) return t;
	}
}
function Si(e, t) {
	for (let n of t) {
		let { extraOut: t, nestLevel: r } = bi(e, n), i = ei(e.node, n, e.label, t, r), a = li(e.data.direction, e.lane, n, i.outerEdge, e.nestedDepth), o = gi(e.data, e.edge, n, i, a), s = t + o, c = o > 0 ? ei(e.node, n, e.label, s, r) : i;
		if (mi(e, c, li(e.data.direction, e.lane, n, c.outerEdge, e.nestedDepth), !0)) return {
			side: n,
			extraOut: s,
			nestLevel: r
		};
	}
}
function Ci(e) {
	let t = ti(e.data.direction), { byOther: n, byLoop: r } = vi(e.data, e.edge, e.node), i = t.filter((e) => !n.has(e)), a = i.filter((e) => !r.has(e)), o = i.filter((e) => r.has(e));
	return xi(e, a, !1) ?? xi(e, o, !0) ?? Si(e, i) ?? (i[0] ? bi(e, i[0]) : void 0) ?? xi(e, t, !0) ?? bi(e, t[0]);
}
function wi(e) {
	let t = new Map(e.nodes.map((e) => [e.id, e])), n = ge(e.nodes), r = /* @__PURE__ */ new Map();
	for (let i of e.edges) {
		if (i.isLayoutOnly || i.start !== i.end) continue;
		let a = t.get(i.start);
		if (!a) continue;
		let o = i.labelNodeId ? t.get(i.labelNodeId) : void 0, { lane: s, nested: c } = yi(a, t, n), { side: l, extraOut: u, nestLevel: d } = Ci({
			data: e,
			edge: i,
			node: a,
			label: o,
			lane: s,
			nestedDepth: c.length,
			stack: r
		}), f = ei(a, l, o, u, d), p = li(e.direction, s, l, f.outerEdge, c.length);
		p.grow > 0 && s && (tr(e, s, p.axis, p.laneSide, p.grow), f = ei(a, l, o, u, d)), i.points = f.points, o && f.labelCenter && (o.x = f.labelCenter.x, o.y = f.labelCenter.y), r.set(`${a.id} ${l}`, {
			reach: f.reach,
			count: d + 1
		});
		let m = f.bounds;
		for (let t of c) dt(e, t, m, 10), m = xr(t);
	}
}
const Ti = `null`;
function Ei(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let t of e) {
		if (!t.parentId) continue;
		let e = r.get(t.parentId);
		e ? e.push(t) : r.set(t.parentId, [t]);
	}
	let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o = (e) => {
		if (i.has(e)) return i.get(e);
		if (a.has(e)) return;
		a.add(e);
		let s;
		for (let i of r.get(e) ?? []) {
			let e = i.isGroup ? o(i.id) : t.get(i.id);
			if (e === void 0) continue;
			let r = i.isGroup || n ? e : e - 1;
			(s === void 0 || (n ? r > s : r < s)) && (s = r);
		}
		return a.delete(e), i.set(e, s), s;
	}, s = /* @__PURE__ */ new Map(), c = (e, t) => {
		let n = s.get(e.id);
		if (n !== void 0) return n;
		if (a.has(e.id)) return 0;
		a.add(e.id);
		let i = 0;
		for (let n of r.get(e.id) ?? []) n.isGroup && o(n.id) === t && (i = Math.max(i, c(n, t)));
		a.delete(e.id);
		let l = tn(e) + i;
		return s.set(e.id, l), l;
	}, l = /* @__PURE__ */ new Map();
	for (let t of e) {
		if (!t.isGroup || !t.parentId) continue;
		let e = o(t.id);
		if (e === void 0) continue;
		let n = l.get(e) ?? {
			room: 0,
			groups: /* @__PURE__ */ new Set()
		};
		n.room = Math.max(n.room, c(t, e)), n.groups.add(t.id), l.set(e, n);
	}
	return l;
}
function ea(e, t, n, r) {
	if (!e) return 0;
	let i = /* @__PURE__ */ new Set();
	for (let e = t(n)?.parentId; e && !i.has(e); e = t(e)?.parentId) i.add(e);
	return ([...e.groups].some((e) => i.has(e)) === r ? -e.room : e.room) / 2;
}
function ta(e, t, n) {
	let r = (t) => {
		let n = [], r = e.nodeById.get(e.nodeById.get(t)?.parentId ?? ``);
		for (; r?.parentId && !n.includes(r); r = e.nodeById.get(r.parentId)) n.push(r);
		return n;
	}, i = r(t[n]);
	return r(t[n + 1]).filter((e) => !i.includes(e)).reduce((e, t) => e + tn(t), 0);
}
function na(e, t, n, r, i, a) {
	let o = e[t], s = e[t + 1], c = t > 0 || i.has(o) ? r.get(o) ?? 0 : 0, l = t + 1 < e.length - 1 || a.has(s) ? r.get(s) ?? 0 : 0;
	return Math.max(n, c, l);
}
function ra(e, t, n) {
	let r = 0;
	for (let i = 0; i < e.length; i++) r += t(e[i]), i + 1 < e.length && (r += n(i));
	return r;
}
function ia(e, t, n) {
	let r = n?.layerGap ?? ae.DEFAULT_LAYER_GAP, i = n?.nodeGap ?? ae.DEFAULT_NODE_GAP, a = n?.laneGap ?? i * 2, o = n?.direction ?? `TB`, s = o === `LR` || o === `RL`, c = Object.create(null), l = Object.create(null), u = new Map(t.layout.nodes.filter((e) => e.isEdgeLabel).map((e) => [e.id, e])), d = (e) => u.get(e) ?? t.nodeById.get(e), f = (e) => d(e)?.width ?? 0, p = (e) => d(e)?.height ?? 0, m = Te(t), h = /* @__PURE__ */ new Map(), g = (e) => h.has(e) ? h.get(e) ?? null : m(e), _ = fn(t, n?.laneOrder), v = /* @__PURE__ */ new Set();
	for (let t of e.layers) for (let e of t) v.add(m(e));
	let y = v.has(null), b = _.filter((e) => v.has(e)), x = [...y ? [null] : [], ...b], S = e.layers, C = /* @__PURE__ */ new Map();
	for (let [e, t] of S.entries()) for (let n of t) C.set(n, e);
	let w = [], T = [], E = [];
	for (let e of t.layout.edges) {
		let t = e.labelNodeId, n = e.start, r = e.end;
		if (!t || !u.has(t) || n === r) continue;
		let i = C.get(n), a = C.get(r);
		if (i === void 0 || a === void 0) {
			let e = i === void 0 ? r : n, a = C.get(e);
			if (a === void 0) {
				E.push({
					labelId: t,
					near: e
				});
				continue;
			}
			let o = e === n ? r : n, s = m(e), c = (e) => _.indexOf(e ?? ``);
			h.set(t, s), w.push({
				labelId: t,
				rank: a,
				lane: s,
				side: c(m(o) ?? o) < c(s) ? `before` : `after`
			});
			continue;
		}
		if (h.set(t, m(r)), i === a) {
			let e = (e) => x.indexOf(m(e));
			w.push({
				labelId: t,
				rank: a,
				lane: m(r),
				side: e(n) < e(r) ? `before` : `after`
			});
			continue;
		}
		let o = Math.min(i, a), s = Math.max(i, a);
		T.push({
			labelId: t,
			start: n,
			end: r,
			gap: o + Math.floor((s - o - 1) / 2),
			crossesLanes: m(n) !== m(r)
		});
	}
	let D = S.map((e) => e.reduce((e, t) => Math.max(e, p(t)), 0));
	for (let { labelId: e, rank: t } of w) D[t] = Math.max(D[t], p(e));
	let O = S.map(() => 0);
	if (s) for (let e = 0; e + 1 < S.length; e++) {
		let t = S[e].reduce((e, t) => Math.max(e, f(t)), 0), n = S[e + 1].reduce((e, t) => Math.max(e, f(t)), 0), i = D[e], a = D[e + 1], o = i / 2 + a / 2, s = (t + n) / 2;
		O[e] = Math.max(0, s - o - r);
	}
	let ee = s ? at(t.layout.nodes) : 1, k = S.map(() => 0);
	for (let { labelId: e, gap: t } of T) {
		let n = ((s ? f(e) : p(e)) + 2 * ae.EDGE_LABEL_CLEARANCE) / ee;
		k[t] = Math.max(k[t], n);
	}
	for (let [e, t] of k.entries()) O[e] += t;
	let A = Tr(t.layout, s), j = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Set();
	if (A.size > 0) {
		let e = (e) => x.indexOf(m(e));
		for (let n of t.layout.edges) {
			if (n.isLayoutOnly || n.start === n.end) continue;
			let [t, r] = [e(n.start), e(n.end)];
			t < 0 || r < 0 || t === r || (r < t && j.add(n.start), r > t && M.add(n.start), t < r && j.add(n.end), t > r && M.add(n.end));
		}
	}
	let N = (e) => (n) => (A.size === 0 ? i : na(e, n, i, A, j, M)) + (s ? ta(t, e, n) : 0), P = Object.create(null);
	for (let e of b) P[e] = 0;
	y && (P[Ti] = 0);
	for (let e of S) {
		let t = Object.create(null), n = [];
		for (let r of e) {
			let e = g(r);
			e === null ? n.push(r) : (t[e] ??= []).push(r);
		}
		for (let [e, n] of Object.entries(t)) {
			let t = ra(n, f, N(n));
			P[e] = Math.max(P[e] ?? 0, t);
		}
		if (y && n.length) {
			let e = ra(n, f, N(n));
			P[Ti] = Math.max(P[Ti] ?? 0, e);
		}
	}
	let F = /* @__PURE__ */ new Map();
	for (let e of T) {
		let t = `${e.gap}:${g(e.labelId)}`, n = F.get(t);
		n ? n.push(e) : F.set(t, [e]);
	}
	for (let e of F.values()) {
		let t = g(e[0].labelId);
		if (t !== null) {
			let n = e.reduce((e, t, n) => e + f(t.labelId) + (n > 0 ? i : 0), 0);
			P[t] = Math.max(P[t] ?? 0, n);
		}
	}
	let I = /* @__PURE__ */ new Map();
	for (let { labelId: e, rank: t, lane: n, side: r } of w) {
		let a = `${t}:${n}:${r}`;
		I.set(a, (I.get(a) ?? 0) + i + f(e));
	}
	let te = (e, t, n) => I.get(`${e}:${t}:${n}`) ?? 0;
	for (let { rank: e, lane: t } of w) {
		let n = S[e].filter((e) => g(e) === t), r = ra(n, f, N(n)), i = Math.max(te(e, t, `before`), te(e, t, `after`)), a = t ?? Ti;
		P[a] = Math.max(P[a] ?? 0, r + 2 * i);
	}
	let ne = /* @__PURE__ */ new Map();
	{
		let e = x.map((e) => P[e ?? Ti] ?? 0), t = -(e.reduce((e, t) => e + t, 0) + a * Math.max(0, x.length - 1)) / 2;
		for (let n = 0; n < x.length; n++) {
			let r = x[n], i = e[n] ?? 0, o = t + i / 2;
			ne.set(r, o), t += i, n < x.length - 1 && (t += a);
		}
	}
	let re = [], ie = s ? /* @__PURE__ */ new Map() : Ei(t.layout.nodes, C, o === `BT`);
	for (let [e, { room: t }] of ie) e >= 0 && e + 1 < S.length && (O[e] += t);
	let oe = 0;
	for (let [e, t] of S.entries()) {
		let n = D[e] ?? 0, i = /* @__PURE__ */ new Map();
		for (let e of t) {
			let t = g(e), n = i.get(t) ?? [];
			n.push(e), i.set(t, n);
		}
		for (let e of x) {
			let t = i.get(e) ?? [];
			if (t.length === 0) continue;
			let r = ne.get(e);
			if (t.length === 1) {
				let e = t[0];
				c[e] = r, l[e] = oe + n / 2;
			} else {
				let e = t.map((e) => f(e)), i = N(t), a = r - ra(t, f, i) / 2;
				for (let [r, o] of t.entries()) {
					let s = e[r];
					c[o] = a + s / 2, l[o] = oe + n / 2, a += s + (r + 1 < t.length ? i(r) : 0);
				}
			}
		}
		let a = r + (O[e] ?? 0);
		re[e] = oe + n + a / 2, oe += n + a;
	}
	let se = /* @__PURE__ */ new Map();
	for (let { labelId: e, rank: t, lane: n, side: r } of w) {
		let a = `${t}:${n}:${r}`;
		if (!se.has(a)) {
			let e = S[t].filter((e) => g(e) === n).map((e) => r === `before` ? c[e] - f(e) / 2 : c[e] + f(e) / 2);
			se.set(a, r === `before` ? Math.min(...e) : Math.max(...e));
		}
		let o = f(e), s = se.get(a) + (r === `before` ? -1 : 1) * (i + o / 2);
		c[e] = s, l[e] = l[S[t].find((e) => g(e) === n)], se.set(a, s + o / 2 * (r === `before` ? -1 : 1));
	}
	for (let e of F.values()) {
		let t = e.map(({ start: e, end: t, crossesLanes: n }) => n ? c[t] : ((c[e] ?? 0) + (c[t] ?? 0)) / 2), n = e.map((e, t) => t).sort((e, n) => t[e] - t[n] || e - n), r = [], a = -1 / 0;
		for (let o of n) {
			let n = f(e[o].labelId);
			r[o] = Math.max(t[o], a + i + n / 2), a = r[o] + n / 2;
		}
		let s = (e) => e.reduce((e, t) => e + t, 0) / e.length, u = s(t) - s(r);
		for (let [t, { labelId: n, gap: i }] of e.entries()) c[n] = r[t] + u, l[n] = re[i] + ea(ie.get(i), d, n, o === `BT`);
	}
	for (let { labelId: e, near: t } of E) c[e] = c[t] ?? 0, l[e] = l[t] ?? 0;
	let ce = /* @__PURE__ */ new Map();
	for (let e of t.edges) {
		let t = e.ref.id;
		ce.has(t) || ce.set(t, []), ce.get(t).push(e);
	}
	for (let [, e] of ce) {
		if (e.length === 0) continue;
		let n = e[0].ref, r = n.start, i = n.end, a = Math.round(((c[r] ?? 0) + (c[i] ?? 0)) / 2), o = /* @__PURE__ */ new Set();
		for (let t of e) o.add(t.src), o.add(t.dst);
		for (let e of o) e !== r && e !== i && t.nodeById.get(e)?.isDummy && (c[e] = a);
	}
	return {
		x: c,
		y: l
	};
}
function aa(e) {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return t >>> 0;
}
function oa(e) {
	let t = e >>> 0;
	return () => {
		t += 0x6d2b79f5;
		let e = t;
		return e = Math.imul(e ^ e >>> 15, e | 1), (((e ^= e + Math.imul(e ^ e >>> 7, e | 61)) ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function sa(e, t) {
	let n = [...e], r = oa(t);
	for (let e = n.length - 1; e > 0; e--) {
		let t = Math.floor(r() * (e + 1));
		[n[e], n[t]] = [n[t], n[e]];
	}
	return n;
}
function ca(e, t) {
	let n = 0;
	for (let [r, i] of e.entries()) n += Math.abs(r - (t.get(i) ?? r));
	return n;
}
function la(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let [t, r] of e.entries()) n.set(r, t);
	let r = 0;
	for (let { a: e, b: i, weight: a } of t) {
		let t = n.get(e), o = n.get(i);
		t !== void 0 && o !== void 0 && (r += a * Math.abs(t - o));
	}
	return r;
}
function ua(e) {
	let t = ve(e);
	if (t.length < 2) return [];
	let n = new Map(t.map((e, t) => [e, t])), r = Te(e), i = /* @__PURE__ */ new Map();
	for (let t of e.layout.edges) {
		if (t.isLayoutOnly) continue;
		let a = typeof t.start == `string` ? t.start : void 0, o = typeof t.end == `string` ? t.end : void 0;
		if (!a || !o || !e.nodeById.has(a) || !e.nodeById.has(o)) continue;
		let s = r(a), c = r(o);
		if (!s || !c || s === c) continue;
		let l = n.get(s), u = n.get(c);
		if (l === void 0 || u === void 0) continue;
		let [d, f] = l <= u ? [s, c] : [c, s], p = `${d} ${f}`, m = i.get(p);
		m ? m.weight++ : i.set(p, {
			a: d,
			b: f,
			weight: 1
		});
	}
	return [...i.values()];
}
function da(e, t, n) {
	let r = [...e], i = la(r, t), a = !0, o = 0, s = Math.max(1, r.length);
	for (; a && o < s;) {
		a = !1, o++;
		for (let e = 0; e + 1 < r.length; e++) {
			[r[e], r[e + 1]] = [r[e + 1], r[e]];
			let n = la(r, t);
			n < i ? (i = n, a = !0) : [r[e], r[e + 1]] = [r[e + 1], r[e]];
		}
	}
	return {
		order: r,
		cost: i,
		sourceDistance: ca(r, n)
	};
}
function fa(e, t) {
	return e.cost === t.cost ? e.sourceDistance < t.sourceDistance : e.cost < t.cost;
}
function pa(e, t, n) {
	let r = [...t].sort((e, t) => e.a === t.a ? ye(e.b, t.b) : ye(e.a, t.a)).map(({ a: e, b: t, weight: n }) => `${e}:${t}:${n}`).join(`|`);
	return aa(`${e.join(`|`)}#${r}#${n}`);
}
function ma(e, t, n) {
	if (n > 0) return e.indexOf(t[n - 1]) + 1;
	let r = t.find((t) => e.includes(t));
	return r === void 0 ? 0 : e.indexOf(r);
}
function ha(e, t, n) {
	let r = e.filter((e) => !n.has(e));
	for (let [e, i] of t.entries()) n.has(i) && r.splice(ma(r, t, e), 0, i);
	return r;
}
function ga(e, t = {}) {
	let n = ve(e);
	if (n.length < 2) return n;
	let r = ua(e);
	if (r.length === 0) return n;
	let i = new Map(n.map((e, t) => [e, t])), a = da(n, r, i), o = Math.max(0, t.restarts ?? 8);
	for (let e = 0; e < o; e++) {
		let t = da(sa(n, pa(n, r, e)), r, i);
		fa(t, a) && (a = t);
	}
	return a.order;
}
function _a(e, t) {
	if (t?.fixedRanks) return R(e, t.fixedRanks);
	let n = t?.compactSingleInput ?? oe.DEFAULT_COMPACT_SINGLE_INPUT;
	return t?.ignoreCrossLaneEdges ?? !0 ? me(e, {
		compactSingleInput: n,
		ignoreCrossLaneEdges: !0,
		direction: t?.direction
	}) : pe(e, {
		compactSingleInput: n,
		ignoreCrossLaneEdges: !1,
		optimizeRanksByCrossings: t?.optimizeRanksByCrossings ?? !0
	});
}
function va(e, t) {
	let n = nn(e), r = t?.automaticLaneOrdering ? ga(n, { restarts: 8 }) : void 0, i = dn(n), a = i.acyclic, o = _a(a, t), { layering: s, graphWithDummies: c } = wt(o, a), l = vr(s, c, { laneOrder: r }), u = ia(l, c, {
		layerGap: t?.layerGap,
		nodeGap: t?.nodeGap,
		laneGap: t?.laneGap,
		direction: t?.direction,
		laneOrder: r
	});
	return {
		acyclic: a,
		reversed: i.reversed,
		layering: s,
		ordered: l,
		coordinates: u,
		laneOrder: r
	};
}
function ya(e, t) {
	let n = 0, r = e.length;
	for (; n < r;) {
		let i = n + r >>> 1;
		e[i] < t ? n = i + 1 : r = i;
	}
	return n;
}
var ba = class {
	lines = {
		horizontal: {
			coords: [],
			items: []
		},
		vertical: {
			coords: [],
			items: []
		}
	};
	add(e) {
		let { coords: t, items: n } = this.lines[e.orientation], r = ya(t, e.coord);
		t.splice(r, 0, e.coord), n.splice(r, 0, e);
	}
	countAcross(e, t, [n, r], i, a) {
		let { coords: o, items: s } = this.lines[e], c = 0;
		for (let e = ya(o, n); e < s.length && o[e] <= r; e++) {
			let n = s[e];
			n.edgeIndex !== t && n.from - a <= i && n.to + a >= i && c++;
		}
		return c;
	}
};
function xa(e, t) {
	let n = 0, r = e.length;
	for (; n < r;) {
		let i = n + r >>> 1;
		e[i].coord - t > -1 ? r = i : n = i + 1;
	}
	return n < e.length && Math.abs(e[n].coord - t) < 1 ? n : -1;
}
var Sa = class {
	boxes;
	rows = /* @__PURE__ */ new Map();
	columns = /* @__PURE__ */ new Map();
	constructor(e) {
		this.boxes = e;
	}
	row(e) {
		let t = this.rows.get(e);
		return t || (t = this.boxes.filter((t) => t.minY < e && t.maxY > e), this.rows.set(e, t)), t;
	}
	column(e) {
		let t = this.columns.get(e);
		return t || (t = this.boxes.filter((t) => t.minX < e && t.maxX > e), this.columns.set(e, t)), t;
	}
	blocksStep(e, t, [n, r, i, a], o, s) {
		return n === r ? this.column(e).some((e) => e.nodeId !== o && e.nodeId !== s && e.maxY > i && e.minY < a) : this.row(t).some((e) => e.nodeId !== o && e.nodeId !== s && e.maxX > n && e.minX < r);
	}
}, Ca = class {
	sorted = [];
	pushed = [];
	changed = [];
	byKey = /* @__PURE__ */ new Map();
	get length() {
		return this.sorted.length + this.pushed.length;
	}
	push(e) {
		let t = {
			entry: e,
			placedF: e.f,
			state: `pushed`,
			at: -1
		};
		this.pushed.push(t), this.byKey.set(e.key, t);
	}
	setF(e, t) {
		let n = this.byKey.get(e);
		n && (n.state === `sorted` && (n.at = this.indexOf(n), n.state = `changed`, this.changed.push(n)), n.entry.f = t);
	}
	shift() {
		(this.changed.length > 0 || this.pushed.length > 0) && this.settle();
		let e = this.sorted.shift();
		return e && this.byKey.delete(e.entry.key), e?.entry;
	}
	indexOf(e) {
		let { sorted: t } = this, n = 0, r = t.length;
		for (; n < r;) {
			let i = n + r >>> 1;
			t[i].placedF - e.placedF < 0 ? n = i + 1 : r = i;
		}
		for (; t[n] !== e;) n++;
		return n;
	}
	settle() {
		let { sorted: e } = this, t = this.changed.map((e) => e.at).sort((e, t) => e - t), n = [...this.changed.map((e) => ({
			placed: e,
			at: e.at
		})), ...this.pushed.map((t, n) => ({
			placed: t,
			at: e.length + n
		}))].sort((e, t) => e.placed.entry.f - t.placed.entry.f || e.at - t.at);
		for (let n = t.length - 1; n >= 0; n--) e.splice(t[n], 1);
		let r = (e) => {
			let n = 0;
			for (let r of t) {
				if (r > e + n) break;
				n++;
			}
			return e + n;
		}, i = n.map(({ placed: t, at: n }) => {
			let i = 0, a = e.length;
			for (; i < a;) {
				let o = i + a >>> 1, s = e[o].entry.f - t.entry.f;
				s < 0 || s === 0 && r(o) < n ? i = o + 1 : a = o;
			}
			return i;
		});
		for (let t = n.length - 1; t >= 0; t--) {
			let { placed: r } = n[t];
			r.placedF = r.entry.f, r.state = `sorted`, e.splice(i[t], 0, r);
		}
		this.changed.length = 0, this.pushed.length = 0;
	}
};
const H = le.EPSILON;
function wa(e, t, n) {
	let r = e.x ?? 0, i = e.y ?? 0, a = t.x - r, o = t.y - i, s = Math.abs(a), c = Math.abs(o);
	return s < H && c < H ? n : c > H && c * 3 >= s ? o > 0 ? `bottom` : `top` : s > H ? a > 0 ? `right` : `left` : n;
}
const Ta = (e) => typeof e == `number` && Number.isFinite(e) && e > 0;
function Ea(e, t) {
	let n = e.metadata?.drawnExtent;
	return {
		w: Ta(n?.width) ? n.width : e.width ?? t,
		h: Ta(n?.height) ? n.height : e.height ?? t
	};
}
function eo(e, t) {
	return Math.abs(e.to - t.from) < H || Math.abs(e.to - t.to) < H ? e.to : e.from;
}
function to(e, t) {
	return e.orient === `vertical` ? {
		x: e.coord,
		y: t
	} : {
		x: t,
		y: e.coord
	};
}
function no(e, t) {
	let n = e.nodes, r = e.edges, i = [];
	for (let e of r) e.isLayoutOnly || i.push({
		...e,
		__originalEdge: e
	});
	let a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = [], c = t === `LR`;
	for (let e of n) a.set(e.id, e);
	let l = ge(n), u = n.filter((e) => l.isLane(e.id));
	for (let e of u) {
		let t = { id: e.id }, r = (e) => {
			o.set(e.id, t), n.filter((t) => t.parentId === e.id).forEach(r);
		};
		r(e);
	}
	let d = n.filter((e) => !e.isGroup && !e.isEdgeLabel).map((e) => {
		let t = e.width ?? 10, n = e.height ?? 10, r = e.x ?? 0, i = e.y ?? 0;
		return {
			nodeId: e.id,
			minX: r - t / 2 - 8,
			maxX: r + t / 2 + 8,
			minY: i - n / 2 - 8,
			maxY: i + n / 2 + 8,
			visualXHalfExtent: c ? n / 2 + 8 : t / 2 + 8
		};
	}), f = new Sa(d), p = new ue(1), m = (e, t, n, r) => {
		let i = s.find((n) => n.orientation === e && Math.abs(n.coord - t) < 1);
		return i || (i = {
			id: `pipe-${e}-${t.toFixed(0)}`,
			orientation: e,
			coord: t,
			spanMin: n,
			spanMax: r,
			tracks: []
		}, s.push(i)), i.spanMin = Math.min(i.spanMin, n), i.spanMax = Math.max(i.spanMax, r), i;
	}, h = (e, t) => {
		let { w: n, h: r } = Ea(e, 10), i = e.x ?? 0, a = e.y ?? 0;
		switch (t) {
			case `top`: return {
				x: i,
				y: a - r / 2
			};
			case `bottom`: return {
				x: i,
				y: a + r / 2
			};
			case `left`: return {
				x: i - n / 2,
				y: a
			};
			case `right`: return {
				x: i + n / 2,
				y: a
			};
		}
	}, g = (e, t, n) => h(e, wa(e, t, n ? `bottom` : `top`)), _ = [], v = new ba(), y = (e) => (v.add({
		...e,
		coord: e.pipe.coord
	}), _.push(e)), b = [], x = /* @__PURE__ */ new Set(), S = (e, t, n) => {
		if (_.length === 0) return 0;
		let r = Math.abs(t.y - n.y) < H, i = Math.abs(t.x - n.x) < H;
		if (!r && !i) return 0;
		let [a, o, s] = r ? [
			Math.min(t.x, n.x) - H,
			Math.max(t.x, n.x) + H,
			t.y
		] : [
			Math.min(t.y, n.y) - H,
			Math.max(t.y, n.y) + H,
			t.x
		];
		return o <= a ? 0 : 1e3 * v.countAcross(r ? `vertical` : `horizontal`, e, [a, o], s, H);
	}, C = i.map((e, t) => {
		if (!e.start || !e.end) return {
			idx: t,
			crossLane: 0,
			dx: 0,
			dy: 0
		};
		let n = a.get(e.start), r = a.get(e.end), i = o.get(e.start), s = o.get(e.end);
		return {
			idx: t,
			crossLane: i && s && i.id !== s.id ? 1 : 0,
			dx: n && r ? Math.abs((r.x ?? 0) - (n.x ?? 0)) : 0,
			dy: n && r ? Math.abs((r.y ?? 0) - (n.y ?? 0)) : 0
		};
	}).sort((e, t) => {
		if (e.crossLane !== t.crossLane) return t.crossLane - e.crossLane;
		let n = e.dx + e.dy, r = t.dx + t.dy;
		return Math.abs(n - r) > 1 ? n - r : e.idx - t.idx;
	}).map((e) => e.idx), w = (e, t, n, r) => {
		let i = Math.min(e.x, t.x), a = Math.max(e.x, t.x), o = Math.min(e.y, t.y), s = Math.max(e.y, t.y);
		return d.some((c) => n && c.nodeId === n || r && c.nodeId === r ? !1 : Math.abs(e.x - t.x) > H ? c.minY < e.y && c.maxY > e.y && c.maxX > i && c.minX < a : c.minX < e.x && c.maxX > e.x && c.maxY > o && c.minY < s);
	}, T = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new Map();
	for (let e of i) e.start && e.end && e.start !== e.end && (E.set(e.start, (E.get(e.start) ?? 0) + 1), E.set(e.end, (E.get(e.end) ?? 0) + 1));
	let D = (e, t) => wa(e, t, `bottom`), O = /* @__PURE__ */ new Map();
	for (let [e, t] of i.entries()) {
		if (!t.start || !t.end || t.start === t.end || t.points && t.points.length > 0) continue;
		let n = a.get(t.start), r = a.get(t.end);
		if (!n || !r) continue;
		let i = (r.x ?? 0) - (n.x ?? 0), o = (r.y ?? 0) - (n.y ?? 0);
		O.set(e, {
			edgeIdx: e,
			srcId: t.start,
			dstId: t.end,
			srcSide: D(n, {
				x: r.x ?? 0,
				y: r.y ?? 0
			}),
			dstSide: D(r, {
				x: n.x ?? 0,
				y: n.y ?? 0
			}),
			absDx: Math.abs(i),
			absDy: Math.abs(o),
			dxSign: Math.sign(i),
			dySign: Math.sign(o)
		});
	}
	let ee = (e) => e.srcSide === `top` || e.srcSide === `bottom` ? e.absDx === 0 ? 1 / 0 : e.absDy / e.absDx : e.absDy === 0 ? 1 / 0 : e.absDx / e.absDy, k = (e) => e.srcSide === `top` || e.srcSide === `bottom` ? e.dxSign === 0 ? [`right`, `left`] : [e.dxSign > 0 ? `right` : `left`] : e.dySign === 0 ? [`bottom`, `top`] : [e.dySign > 0 ? `bottom` : `top`], A = (e) => k(e)[0], j = /* @__PURE__ */ new Map();
	for (let e of O.values()) {
		let t = `${e.srcId}:${e.srcSide}`;
		j.has(t) || j.set(t, []), j.get(t).push(e);
	}
	let M = /* @__PURE__ */ new Map(), N = (e, t) => `${e}:${t}`;
	for (let e of O.values()) M.set(N(e.srcId, e.srcSide), (M.get(N(e.srcId, e.srcSide)) ?? 0) + 1), M.set(N(e.dstId, e.dstSide), (M.get(N(e.dstId, e.dstSide)) ?? 0) + 1);
	for (let e of j.values()) if (!(e.length < 2)) {
		e.sort((e, t) => {
			let n = ee(e), r = ee(t);
			return Math.abs(n - r) > 1e-9 ? r - n : e.edgeIdx - t.edgeIdx;
		});
		for (let t = 1; t < e.length; t++) {
			let n = e[t], r = M.get(N(n.srcId, n.srcSide)) ?? 0, i = k(n).reduce((e, t) => (M.get(N(n.srcId, t)) ?? 0) < (M.get(N(n.srcId, e)) ?? 0) ? t : e), a = M.get(N(n.srcId, i)) ?? 0;
			a >= r || (M.set(N(n.srcId, n.srcSide), r - 1), M.set(N(n.srcId, i), a + 1), n.srcSide = i);
		}
	}
	let P = (e) => ht(e?.shape), F = /* @__PURE__ */ new Map();
	for (let e of O.values()) F.has(e.dstId) || F.set(e.dstId, /* @__PURE__ */ new Set()), F.get(e.dstId).add(e.dstSide);
	for (let e of O.values()) {
		if (!P(a.get(e.srcId))) continue;
		let t = F.get(e.srcId);
		if (!t?.has(e.srcSide)) continue;
		let n = A(e);
		if (t.has(n) || (M.get(N(e.srcId, n)) ?? 0) > 0) continue;
		let r = M.get(N(e.srcId, e.srcSide)) ?? 0;
		M.set(N(e.srcId, e.srcSide), Math.max(0, r - 1)), M.set(N(e.srcId, n), 1), e.srcSide = n;
	}
	let I = (e) => gt(e?.shape), te = /* @__PURE__ */ new Map();
	for (let e of O.values()) te.has(e.srcId) || te.set(e.srcId, /* @__PURE__ */ new Set()), te.get(e.srcId).add(e.srcSide);
	let ne = (e) => e.dstSide === `top` || e.dstSide === `bottom` ? e.dxSign >= 0 ? `left` : `right` : e.dySign >= 0 ? `top` : `bottom`;
	for (let e of O.values()) {
		if (!I(a.get(e.dstId))) continue;
		let t = te.get(e.dstId);
		if (!t?.has(e.dstSide)) continue;
		let n = ne(e);
		if (t.has(n) || (M.get(N(e.dstId, n)) ?? 0) > 0) continue;
		let r = M.get(N(e.dstId, e.dstSide)) ?? 0;
		M.set(N(e.dstId, e.dstSide), Math.max(0, r - 1)), M.set(N(e.dstId, n), 1), e.dstSide = n;
		let i = e.dySign >= 0 ? `bottom` : `top`;
		if ((n === `top` || n === `bottom`) && F.get(e.srcId)?.has(e.srcSide) && !F.get(e.srcId)?.has(i) && (M.get(N(e.srcId, i)) ?? 0) === 0) {
			let t = M.get(N(e.srcId, e.srcSide)) ?? 0;
			M.set(N(e.srcId, e.srcSide), Math.max(0, t - 1)), M.set(N(e.srcId, i), 1), e.srcSide = i;
		}
	}
	for (let e of O.values()) {
		let { edgeIdx: t, srcId: n, dstId: r, srcSide: i, dstSide: o } = e, s = a.get(n), c = a.get(r), l = `${n}:${i}:src`, u = i === `top` || i === `bottom` ? c.x ?? 0 : c.y ?? 0;
		T.has(l) || T.set(l, []), T.get(l).push({
			edgeIdx: t,
			oppositeCoord: u
		});
		let d = `${r}:${o}:dst`, f = o === `top` || o === `bottom` ? s.x ?? 0 : s.y ?? 0;
		T.has(d) || T.set(d, []), T.get(d).push({
			edgeIdx: t,
			oppositeCoord: f
		});
	}
	let re = /* @__PURE__ */ new Map();
	for (let [e, t] of T) {
		if (t.length < 2) continue;
		t.sort((e, t) => e.oppositeCoord - t.oppositeCoord);
		let n = e.split(`:`), r = n.slice(0, -2).join(`:`), i = n[n.length - 2], o = n[n.length - 1], s = a.get(r);
		if (!s) continue;
		let c = i === `left` || i === `right`, l = Ea(s, 10), u = c ? l.h : l.w, d = ht(s.shape) ? u * .3 : u, f = Math.min(20, d / (t.length - 1), Math.max(8, d / (t.length + 1))), p = -(f * (t.length - 1)) / 2;
		for (let [e, n] of t.entries()) {
			let t = p + e * f, r = `${n.edgeIdx}:${o}`;
			re.set(r, t);
		}
	}
	let ie = (e) => !!i[e]?.labelNodeId, ae = (e, t) => e ? (T.get(`${e}:${t}:src`) ?? []).some(({ edgeIdx: e }) => ie(e)) || (T.get(`${e}:${t}:dst`) ?? []).some(({ edgeIdx: e }) => ie(e)) : !1, oe = (e, t, n) => t === `top` || t === `bottom` ? {
		x: e.x + n,
		y: e.y
	} : {
		x: e.x,
		y: e.y + n
	}, se = (e, t, n) => {
		let r = O.get(e), i = {
			x: n.x ?? 0,
			y: n.y ?? 0
		}, a = {
			x: t.x ?? 0,
			y: t.y ?? 0
		}, o = r?.srcSide ?? D(t, i), s = r?.dstSide ?? D(n, a), c = r ? h(t, r.srcSide) : g(t, i, !0), l = r ? h(n, r.dstSide) : g(n, a, !1), u = re.get(`${e}:src`), d = re.get(`${e}:dst`);
		return u !== void 0 && (c = oe(c, o, u)), d !== void 0 && (l = oe(l, s, d)), {
			pSrcPort: c,
			pDstPort: l,
			srcSide: o,
			dstSide: s
		};
	};
	for (let e of C) {
		let t = i[e];
		if (b[e] = [], !t.start || !t.end || t.points && t.points.length > 0 || t.start === t.end) continue;
		let n = a.get(t.start), r = a.get(t.end);
		if (!n || !r) continue;
		let { pSrcPort: o, pDstPort: l, srcSide: u, dstSide: h } = se(e, n, r), g = { ...o }, _ = { ...l }, v = u === `top` || u === `bottom`, C = h === `top` || h === `bottom`;
		v ? g.y = o.y > (n.y ?? 0) ? o.y + 20 : o.y - 20 : g.x = o.x > (n.x ?? 0) ? o.x + 20 : o.x - 20, C ? _.y = l.y > (r.y ?? 0) ? l.y + 20 : l.y - 20 : _.x = l.x > (r.x ?? 0) ? l.x + 20 : l.x - 20;
		let D = (e, t) => {
			for (let n of d) if (!t.includes(n.nodeId) && e.x > n.minX && e.x < n.maxX && e.y > n.minY && e.y < n.maxY) return {
				inside: !0,
				obstacle: n
			};
			return { inside: !1 };
		}, O = (e, t, n, r, i) => {
			if (i) {
				let i = e.y > (t.y ?? 0);
				return {
					x: (n.x ?? 0) >= e.x ? r.maxX + 15 : r.minX - 15,
					y: i ? r.maxY + 15 : r.minY - 15,
					leavesPositiveSide: i
				};
			}
			let a = e.x > (t.x ?? 0), o = (n.y ?? 0) >= e.y;
			return {
				x: a ? r.maxX + 15 : r.minX - 15,
				y: o ? r.maxY + 15 : r.minY - 15,
				leavesPositiveSide: a
			};
		}, ee = [], k = [t.start, t.end], A = D(g, k);
		if (A.inside && A.obstacle) {
			let e = A.obstacle;
			if (v) {
				let t = O(o, n, r, e, !0);
				g.x = t.x, g.y = t.y;
				let i = t.leavesPositiveSide ? Math.min(e.minY - 2, o.y + 20) : Math.max(e.maxY + 2, o.y - 20);
				ee = [
					{
						x: o.x,
						y: i
					},
					{
						x: t.x,
						y: i
					},
					{
						x: t.x,
						y: t.y
					}
				];
			} else {
				let t = O(o, n, r, e, !1), i = t.leavesPositiveSide ? Math.min(e.minX - 2, o.x + 20) : Math.max(e.maxX + 2, o.x - 20);
				g.x = t.x, g.y = t.y, ee = [
					{
						x: i,
						y: o.y
					},
					{
						x: i,
						y: t.y
					},
					{
						x: t.x,
						y: t.y
					}
				];
			}
		}
		let j = [], M = D(_, k);
		if (M.inside && M.obstacle) {
			let e = M.obstacle;
			if (C) {
				let t = O(l, r, n, e, !0);
				_.x = t.x, _.y = t.y, j = [{
					x: t.x,
					y: t.y
				}, {
					x: l.x,
					y: t.y
				}];
			} else {
				let t = O(l, r, n, e, !1);
				_.x = t.x, _.y = t.y, j = [{
					x: t.x,
					y: t.y
				}, {
					x: t.x,
					y: l.y
				}];
			}
		}
		if (ee.length === 0 && j.length === 0) {
			let n = Math.abs(g.x - _.x) < 15, r = Math.abs(g.y - _.y) < 15, i = re.get(`${e}:src`) !== void 0 || re.get(`${e}:dst`) !== void 0, a = (T.get(`${t.start ?? ``}:${u}:src`)?.length ?? 0) + (T.get(`${t.start ?? ``}:${u}:dst`)?.length ?? 0), s = (T.get(`${t.end ?? ``}:${h}:src`)?.length ?? 0) + (T.get(`${t.end ?? ``}:${h}:dst`)?.length ?? 0), c = a > 1 || s > 1, d = E.get(t.start ?? ``) ?? 0, f = E.get(t.end ?? ``) ?? 0, p = a > 1 && ae(t.start, u) || s > 1 && ae(t.end, h);
			if ((n || r) && !i && (!c || c && !p && (a <= 1 || d <= 2) && (s <= 1 || f <= 2)) && !w(o, l, t.start, t.end)) {
				t.points = [
					{ ...o },
					{ ...g },
					{ ..._ },
					{ ...l }
				], x.add(e);
				let n = r ? `horizontal` : `vertical`, i = r ? o.y : o.x, a = r ? Math.min(o.x, l.x) : Math.min(o.y, l.y), s = r ? Math.max(o.x, l.x) : Math.max(o.y, l.y);
				y({
					edgeIndex: e,
					segmentIndex: 0,
					orientation: n,
					pipe: {
						id: `fast-path-${n}-${i.toFixed(0)}-${e}`,
						orientation: n,
						coord: i,
						spanMin: a,
						spanMax: s,
						tracks: []
					},
					trackIndex: 0,
					from: a,
					to: s
				});
				continue;
			}
		}
		g.x = m(`vertical`, g.x, g.y, g.y).coord, _.x = m(`vertical`, _.x, _.y, _.y).coord;
		let N = Math.min(g.x, _.x) - 50, P = Math.max(g.x, _.x) + 50, F = Math.min(g.y, _.y) - 50, I = Math.max(g.y, _.y) + 50;
		for (let e of d) {
			let t = Math.min(g.x, _.x), n = Math.max(g.x, _.x), r = Math.min(g.y, _.y), i = Math.max(g.y, _.y);
			e.minX < n && e.maxX > t && e.minY < i && e.maxY > r && (N = Math.min(N, e.minX - 25), P = Math.max(P, e.maxX + 25), F = Math.min(F, e.minY - 25), I = Math.max(I, e.maxY + 25));
		}
		for (let e of d) e.maxX < N || e.minX > P || e.maxY < F || e.minY > I || (m(`horizontal`, e.minY - 15, N, P), m(`horizontal`, e.maxY + 15, N, P), m(`vertical`, e.minX - 15, F, I), m(`vertical`, e.maxX + 15, F, I));
		m(`horizontal`, g.y, N, P), m(`horizontal`, _.y, N, P);
		let te = s.filter((e) => e.orientation === `horizontal` && e.coord >= F && e.coord <= I), ne = s.filter((e) => e.orientation === `vertical` && e.coord >= N && e.coord <= P), ie = (e, t) => p.key(e, t), oe = ie(g.x, g.y), ce = ie(_.x, _.y), le = /* @__PURE__ */ new Map(), ue = /* @__PURE__ */ new Map(), de = /* @__PURE__ */ new Map(), fe = /* @__PURE__ */ new Set(), L = new Ca();
		le.set(oe, 0), de.set(oe, `n`), L.push({
			key: oe,
			f: Math.hypot(_.x - g.x, _.y - g.y),
			pt: g
		}), fe.add(oe);
		let R = [], pe = (e, n) => w(e, n, t.start, t.end), me = {
			x: _.x,
			y: g.y
		}, he = pe(g, me), ge = pe(me, _), _e = he || ge, ve = {
			x: g.x,
			y: _.y
		}, ye = pe(g, ve), be = pe(ve, _);
		if (_e ? ye || be || (R = Math.abs(g.x - _.x) < H ? [g, _] : [
			g,
			ve,
			_
		]) : R = Math.abs(g.y - _.y) < H || Math.abs(g.x - _.x) < H ? [g, _] : [
			g,
			me,
			_
		], R.length === 0) {
			let n = ne.sort((e, t) => e.coord - t.coord), r = te.sort((e, t) => e.coord - t.coord);
			for (; L.length > 0;) {
				let i = L.shift();
				if (fe.delete(i.key), i.key === ce) {
					let e = ce, t = _;
					for (R = [t]; ue.has(e);) {
						let n = ue.get(e);
						R.unshift(n), t = n, e = ie(n.x, n.y);
					}
					break;
				}
				let a = i.pt.x, o = i.pt.y, s = xa(n, a), c = xa(r, o), l = [];
				s > 0 && l.push({
					x: n[s - 1].coord,
					y: o
				}), s >= 0 && s < n.length - 1 && l.push({
					x: n[s + 1].coord,
					y: o
				}), c > 0 && l.push({
					x: a,
					y: r[c - 1].coord
				}), c >= 0 && c < r.length - 1 && l.push({
					x: a,
					y: r[c + 1].coord
				});
				for (let n of l) {
					let r = Math.min(a, n.x), s = Math.max(a, n.x), c = Math.min(o, n.y), l = Math.max(o, n.y);
					if (f.blocksStep(a, o, [
						r,
						s,
						c,
						l
					], t.start, t.end)) continue;
					let u = ie(n.x, n.y), d = Math.abs(n.x - a) + Math.abs(n.y - o), p = S(e, i.pt, n), m = 0, h = _.x - g.x, v = _.y - g.y, y = n.x - a, b = n.y - o;
					(v > 10 && b < -5 || v < -10 && b > 5) && (m = Math.abs(b) * 100), (h > 10 && y < -5 || h < -10 && y > 5) && (m += Math.abs(y) * 50);
					let x = 0, C = de.get(i.key) ?? `n`, w = Math.abs(y) > H ? `h` : `v`;
					C !== `n` && C !== w && (x = 50);
					let T = d + p + m + x, E = (le.get(i.key) ?? 1 / 0) + T, D = Math.abs(_.x - n.x) + Math.abs(_.y - n.y);
					E < (le.get(u) ?? 1 / 0) && (ue.set(u, i.pt), le.set(u, E), de.set(u, w), fe.has(u) ? L.setF(u, E + D) : (L.push({
						key: u,
						f: E + D,
						pt: n
					}), fe.add(u)));
				}
			}
		}
		if (R.length === 0 && (R = [
			g,
			{
				x: g.x,
				y: _.y
			},
			_
		]), R.length > 4) {
			let e = R[0], t = R[R.length - 1], n = Math.min(e.x, t.x), r = Math.max(e.x, t.x), i = Math.min(e.y, t.y), a = Math.max(e.y, t.y);
			for (let e of R) n = Math.min(n, e.x), r = Math.max(r, e.x), i = Math.min(i, e.y), a = Math.max(a, e.y);
			let o = r > Math.max(e.x, t.x), s = n < Math.min(e.x, t.x);
			if (c) {
				if (o) {
					let n = Math.max(e.x, t.x), i = Math.min(e.y, t.y), a = Math.max(e.y, t.y), o = d.filter((e) => e.minX < n && e.maxX > n && e.minY < a && e.maxY > i);
					if (o.length > 0) {
						let n = Math.max(e.x, t.x);
						for (let e of o) {
							let t = (e.minX + e.maxX) / 2;
							if (isNaN(e.visualXHalfExtent)) continue;
							let r = t + e.visualXHalfExtent + 15;
							n = Math.max(n, r);
						}
						isNaN(n) || (r = n);
					}
				}
				if (s) {
					let r = d.filter((n) => n.minX < Math.min(e.x, t.x) + 15 && n.minY < Math.max(e.y, t.y) && n.maxY > Math.min(e.y, t.y));
					if (r.length > 0) {
						let i = Math.min(e.x, t.x);
						for (let e of r) {
							let t = (e.minX + e.maxX) / 2 - e.visualXHalfExtent - 15;
							i = Math.min(i, t);
						}
						n = i;
					}
				}
			}
			let l = (n) => {
				let r = t.y > e.y, i = d.filter((n) => {
					let r = Math.min(e.x, t.x) < n.maxX && Math.max(e.x, t.x) > n.minX, i = Math.min(e.y, t.y) < n.maxY && Math.max(e.y, t.y) > n.minY;
					return r && i;
				}), a = i;
				if (c && i.length > 0) {
					let e = i.filter((e) => e.minX < n && e.maxX > n);
					e.length > 0 && (a = e);
				}
				if (a.length === 0) return t.y;
				if (r) {
					let e = Math.max(...a.map((e) => e.maxY)) + 15;
					if (e < t.y - H) return e;
				} else {
					let e = Math.min(...a.map((e) => e.minY)) - 15;
					if (e > t.y + H) return e;
				}
				return t.y;
			}, u = (n) => {
				let r = l(n), i = {
					x: n,
					y: e.y
				}, a = {
					x: n,
					y: r
				}, o = {
					x: t.x,
					y: r
				}, s = pe(e, i), c = pe(i, a), u = pe(a, o), d = r !== t.y && pe(o, t);
				return !s && !c && !u && !d ? Math.abs(r - t.y) < H ? [
					e,
					i,
					a,
					t
				] : [
					e,
					i,
					a,
					o,
					t
				] : null;
			}, f = o && !s ? u(r) : s && !o ? u(n) : null;
			f && (R = f);
		}
		let z = [
			o,
			...ee,
			...R,
			...j.reverse(),
			l
		];
		if (z.length >= 3) {
			let e = z[z.length - 1], t = z[z.length - 2], n = z[z.length - 3], r = Math.abs(n.y - t.y) < H && Math.abs(t.y - e.y) < H, i = Math.abs(n.x - t.x) < H && Math.abs(t.x - e.x) < H;
			if (r) {
				let r = Math.sign(t.x - n.x), i = Math.sign(e.x - n.x);
				r !== 0 && r === i && Math.abs(t.x - n.x) > Math.abs(e.x - n.x) && z.splice(-2, 1);
			} else if (i) {
				let r = Math.sign(t.y - n.y), i = Math.sign(e.y - n.y);
				r !== 0 && r === i && Math.abs(t.y - n.y) > Math.abs(e.y - n.y) && z.splice(-2, 1);
			}
		}
		let B = [z[0]];
		for (let e = 1; e < z.length - 1; e++) {
			if (e === 1) {
				B.push(z[e]);
				continue;
			}
			let t = B[B.length - 1], n = z[e], r = z[e + 1];
			Math.abs(t.y - n.y) < H && Math.abs(n.y - r.y) < H ? n.x > t.x != r.x > n.x && B.push(n) : Math.abs(t.x - n.x) < H && Math.abs(n.x - r.x) < H ? n.y > t.y != r.y > n.y && B.push(n) : B.push(n);
		}
		B.push(z[z.length - 1]);
		for (let t = 0; t < B.length - 1; t++) {
			let n = B[t], r = B[t + 1], i = Math.abs(n.x - r.x) < H ? `vertical` : `horizontal`, a = i === `vertical` ? n.x : n.y, o = i === `vertical` ? Math.min(n.y, r.y) : Math.min(n.x, r.x), s = i === `vertical` ? Math.max(n.y, r.y) : Math.max(n.x, r.x), c = m(i, a, o, s), l = {
				edgeIndex: e,
				segmentIndex: t,
				orientation: i,
				pipe: c,
				trackIndex: 0,
				from: o,
				to: s
			};
			b[e].push(y(l) - 1);
			let u = c.tracks[0] ?? {
				index: 0,
				coord: c.coord,
				segments: []
			};
			c.tracks[0] = u, u.segments.push({
				edgeIndex: e,
				segmentIndex: t,
				from: o,
				to: s
			});
		}
	}
	let ce = (e, t) => e.from < t.to && t.from < e.to, le = (e, t, n, r) => {
		let i = !r.segments.some((n) => (n.edgeIndex !== t.edgeIndex || n.segmentIndex !== t.segmentIndex) && ce(n, e)), a = !n.segments.some((n) => (n.edgeIndex !== e.edgeIndex || n.segmentIndex !== e.segmentIndex) && ce(n, t));
		return i && a ? (e.trackIndex = r.index, t.trackIndex = n.index, n.segments = [...n.segments.filter((t) => t.edgeIndex !== e.edgeIndex || t.segmentIndex !== e.segmentIndex), {
			edgeIndex: t.edgeIndex,
			segmentIndex: t.segmentIndex,
			from: t.from,
			to: t.to
		}], r.segments = [...r.segments.filter((e) => e.edgeIndex !== t.edgeIndex || e.segmentIndex !== t.segmentIndex), {
			edgeIndex: e.edgeIndex,
			segmentIndex: e.segmentIndex,
			from: e.from,
			to: e.to
		}], !0) : !1;
	}, de = (e) => {
		let t = e.tracks.length;
		return e.tracks[t] = {
			index: t,
			coord: e.coord,
			segments: []
		}, t;
	}, fe = (e, t) => {
		let n = e.pipe.tracks[e.trackIndex];
		n.segments = n.segments.filter((t) => t.edgeIndex !== e.edgeIndex || t.segmentIndex !== e.segmentIndex), e.trackIndex = t, e.pipe.tracks[t].segments.push({
			edgeIndex: e.edgeIndex,
			segmentIndex: e.segmentIndex,
			from: e.from,
			to: e.to
		});
	}, L = (e, t) => {
		let n = b[e.edgeIndex];
		for (let r of n) {
			let n = _[r];
			n.pipe === e.pipe && fe(n, t);
		}
	}, R = (e) => {
		let t = b[e.edgeIndex], n = t.indexOf(_.indexOf(e)), r = [];
		return n > 0 && r.push(_[t[n - 1]]), n < t.length - 1 && r.push(_[t[n + 1]]), r;
	}, pe = (e, t) => {
		if (e.orientation === t.orientation) return !1;
		let n = e.orientation === `horizontal` ? e : t, r = e.orientation === `horizontal` ? t : e;
		return r.pipe.coord > n.from && r.pipe.coord < n.to && n.pipe.coord > r.from && n.pipe.coord < r.to;
	}, me = (e, t) => {
		for (let n of e.tracks) if (!n.segments.some((e) => (e.edgeIndex !== t.edgeIndex || e.segmentIndex !== t.segmentIndex) && ce(e, t))) return n.index;
		return -1;
	}, he = (e, t) => {
		if (e.trackIndex === t.trackIndex) return ce(e, t);
		let n = R(e), r = R(t);
		return n.some((e) => r.some((t) => pe(e, t)));
	}, _e = (e, t, n) => {
		if (le(e, t, e.pipe.tracks[e.trackIndex], t.pipe.tracks[t.trackIndex])) return;
		let r = me(e.pipe, t);
		n(t, r === -1 ? de(e.pipe) : r);
	}, ve = (e) => {
		let t = 0;
		for (let n = 0; n < e.length; n++) for (let r = n + 1; r < e.length; r++) {
			let i = e[n], a = e[r];
			i.pipe === a.pipe && he(i, a) && (t++, _e(i, a, L));
		}
		return t;
	}, ye = /* @__PURE__ */ new Map(), be = (e) => {
		if (ye.has(e)) return ye.get(e);
		let t = b[e];
		if (t.length === 0) {
			let t = {
				dest: 0,
				deviation: 0,
				base: 0,
				delta: 0
			};
			return ye.set(e, t), t;
		}
		let n = _[t[0]].pipe.coord, r = n;
		for (let e = 1; e < t.length; e++) {
			let i = _[t[e]];
			if (i.orientation === `horizontal`) {
				let e = i.from, t = i.to;
				r = Math.abs(e - n) > Math.abs(t - n) ? e : t;
				break;
			}
		}
		let i = Math.abs(r - n), a = {
			dest: r,
			deviation: i,
			base: n,
			delta: r - n
		};
		return ye.set(e, a), a;
	}, z = () => {
		let e = 0, t = /* @__PURE__ */ new Map();
		for (let [e, n] of i.entries()) b[e].length !== 0 && n.start && (t.has(n.start) || t.set(n.start, []), t.get(n.start).push(e));
		let n = (e) => {
			let t = i[e];
			if (!t.start || !t.end) return 0;
			let n = a.get(t.start), r = a.get(t.end);
			if (!n || !r) return 0;
			let o = (r.x ?? 0) - (n.x ?? 0), s = (r.y ?? 0) - (n.y ?? 0);
			return Math.abs(o) + Math.abs(s);
		};
		for (let r of t.values()) {
			r.sort((e, t) => {
				let r = be(e), i = be(t);
				if (Math.abs(r.deviation - i.deviation) > 1) return r.deviation - i.deviation;
				if (Math.abs(r.dest - i.dest) > 1) return r.dest - i.dest;
				let a = n(e), o = n(t);
				if (Math.abs(a - o) > 1) return o - a;
				let s = b[e].length, c = b[t].length;
				if (s !== c) return s - c;
				if (s === 1) {
					let n = b[e][0], r = b[t][0];
					if (_[n] && _[r]) {
						let e = _[n], t = _[r], i = Math.abs(e.to - e.from), a = Math.abs(t.to - t.from);
						if (Math.abs(i - a) > 1) return i - a;
					}
				}
				return 0;
			});
			let t = r.map((e) => _[b[e][0]]);
			e += ve(t);
		}
		return e;
	}, B = () => {
		let e = 0, t = /* @__PURE__ */ new Map();
		for (let [e, n] of i.entries()) b[e].length !== 0 && n.end && (t.has(n.end) || t.set(n.end, []), t.get(n.end).push(e));
		for (let n of t.values()) {
			n.sort((e, t) => {
				let n = (e) => {
					let t = b[e];
					if (t.length < 2) return 0;
					let n = _[t[t.length - 2]];
					return Math.abs(n.to - n.from);
				}, r = n(e), i = n(t);
				return Math.abs(r - i) > .1 ? r - i : e - t;
			});
			let t = n.map((e) => _[b[e][b[e].length - 1]]);
			e += ve(t);
		}
		return e;
	}, xe = () => {
		let e = 0;
		for (let t of s) {
			let n = [];
			for (let e of t.tracks) for (let t of e.segments) {
				let e = b[t.edgeIndex].find((e) => _[e].segmentIndex === t.segmentIndex);
				e !== void 0 && n.push(_[e]);
			}
			n.sort((e, t) => e.edgeIndex - t.edgeIndex || e.segmentIndex - t.segmentIndex);
			for (let t = 0; t < n.length; t++) for (let r = t + 1; r < n.length; r++) {
				let i = n[t], a = n[r];
				he(i, a) && (e++, _e(i, a, fe));
			}
		}
		return e;
	}, Se = 0;
	for (; Se < 10;) {
		let e = 0;
		if (e += z(), e += B(), (e += xe()) === 0) break;
		Se++;
	}
	let Ce = /* @__PURE__ */ new Map();
	for (let e of s) {
		let t = [];
		e.tracks.forEach((e) => {
			e.segments.forEach((n) => {
				t.push({
					edgeIndex: n.edgeIndex,
					segmentIndex: n.segmentIndex,
					trackIndex: e.index,
					from: n.from,
					to: n.to
				});
			});
		}), t.sort((e, t) => e.from - t.from);
		let n = [];
		if (t.length > 0) {
			let e = [t[0]], r = t[0].to;
			for (let i = 1; i < t.length; i++) {
				let a = t[i];
				a.from < r ? (e.push(a), r = Math.max(r, a.to)) : (n.push(e), e = [a], r = a.to);
			}
			n.push(e);
		}
		let r = (t, n) => {
			let r = i[t.edgeIndex], a = (e, t) => d.some((n) => (n.nodeId === r?.start || n.nodeId === r?.end) && Math.max(e.x, t.x) > n.minX + 8 + 1 && Math.min(e.x, t.x) < n.maxX - 8 - 1 && Math.max(e.y, t.y) > n.minY + 8 + 1 && Math.min(e.y, t.y) < n.maxY - 8 - 1), o = (n) => {
				let [i, o] = e.orientation === `vertical` ? [{
					x: n,
					y: t.from
				}, {
					x: n,
					y: t.to
				}] : [{
					x: t.from,
					y: n
				}, {
					x: t.to,
					y: n
				}];
				return w(i, o, r?.start, r?.end) || a(i, o);
			};
			if (!o(n)) return n;
			let s = 2 * e.coord - n;
			return o(s) ? e.coord : s;
		};
		for (let t of n) {
			let n = /* @__PURE__ */ new Set();
			t.forEach((e) => n.add(e.trackIndex));
			let i = /* @__PURE__ */ new Map();
			t.forEach((e) => {
				let t = be(e.edgeIndex);
				i.set(e.trackIndex, (i.get(e.trackIndex) ?? 0) + t.delta);
			});
			let a = [...n].filter((e) => (i.get(e) ?? 0) < -1), o = [...n].filter((e) => (i.get(e) ?? 0) > 1), s = [...n].filter((e) => Math.abs(i.get(e) ?? 0) <= 1);
			a.sort((e, t) => (i.get(t) ?? 0) - (i.get(e) ?? 0)), o.sort((e, t) => (i.get(e) ?? 0) - (i.get(t) ?? 0));
			let c = (n, i) => {
				t.filter((e) => e.trackIndex === n).forEach((t) => {
					let n = x.has(t.edgeIndex) ? e.coord : r(t, i);
					Ce.set(`${t.edgeIndex}-${t.segmentIndex}`, n);
				});
			}, l = 0;
			for (let t of a) l++, c(t, e.coord - l * 10);
			if (s.length === 0 && n.size > 0) {
				let e = [...n].sort((e, t) => Math.abs(i.get(e) ?? 0) - Math.abs(i.get(t) ?? 0))[0], t = a.indexOf(e);
				t !== -1 && a.splice(t, 1);
				let r = o.indexOf(e);
				r !== -1 && o.splice(r, 1), s.push(e);
			}
			let u = 0;
			for (let t of s) {
				if (u === 0) c(t, e.coord);
				else {
					let n = u % 2 == 1 ? 1 : -1, r = Math.ceil(u / 2);
					c(t, e.coord + n * r * 10 * .5);
				}
				u++;
			}
			let d = 0;
			for (let t of o) d++, c(t, e.coord + d * 10);
		}
	}
	for (let [e, t] of i.entries()) {
		let n = b[e] ?? [];
		if (n.length === 0) continue;
		let r = [], { pSrcPort: i, pDstPort: o } = se(e, a.get(t.start), a.get(t.end)), s = n.map((e) => {
			let t = _[e], n = Ce.get(`${t.edgeIndex}-${t.segmentIndex}`) ?? t.pipe.coord;
			return {
				orient: t.orientation,
				coord: n,
				from: t.from,
				to: t.to
			};
		});
		r.push(i);
		for (let e = 0; e < s.length; e++) {
			let t = s[e], n = r[r.length - 1], i = t.orient === `vertical` ? n.y : n.x, a = t.orient === `vertical` ? n.x : n.y, o = s[e + 1], c = e < s.length - 1;
			if (Math.abs(a - t.coord) > H && r.push(to(t, i)), c && o.orient === t.orient) {
				if (Math.abs(t.coord - o.coord) > H) {
					let e = t.orient === `vertical` ? (i + o.from) / 2 : eo(t, o);
					r.push(to(t, e), to(o, e));
				} else (e === 0 || e === s.length - 2) && r.push(to(t, eo(t, o)));
			} else if (c) r.push(to(t, o.coord));
			else {
				let e = Math.abs(t.from - i) < Math.abs(t.to - i) ? t.to : t.from;
				r.push(to(t, e));
			}
		}
		let c = r[r.length - 1];
		(Math.abs(c.x - o.x) > H || Math.abs(c.y - o.y) > H) && r.push(o);
		let l = r[0];
		l && (Math.abs(l.x - i.x) > H || Math.abs(l.y - i.y) > H) && r.unshift(i);
		let u = [];
		r.length > 0 && u.push(r[0]);
		for (let e = 1; e < r.length; e++) {
			let t = r[e], n = u[u.length - 1];
			(Math.abs(t.x - n.x) > H || Math.abs(t.y - n.y) > H) && u.push(t);
		}
		t.points = u;
	}
	for (let e of i) {
		let t = e.__originalEdge;
		t && e.points && (t.points = e.points);
	}
	e.edges = e.edges.filter((e) => !e.isLayoutOnly);
	let we = (e, t) => {
		let n = t.x ?? 0, r = t.y ?? 0, { w: i, h: a } = Ea(t, 0);
		if (i <= 0 || a <= 0) return e;
		let o = n - i / 2, s = n + i / 2, c = r - a / 2, l = r + a / 2;
		if (e.x < o || e.x > s || e.y < c || e.y > l) return e;
		let u = e.x - o, d = s - e.x, f = e.y - c, p = l - e.y, m = Math.min(u, d, f, p);
		return m === u ? {
			x: o,
			y: e.y
		} : m === d ? {
			x: s,
			y: e.y
		} : m === f ? {
			x: e.x,
			y: c
		} : {
			x: e.x,
			y: l
		};
	};
	for (let t of e.edges) {
		let e = t.points;
		if (!e || e.length < 2) continue;
		let n = t.start, r = t.end, i = n ? a.get(n) : void 0, o = r ? a.get(r) : void 0;
		i && (e[0] = we(e[0], i)), o && (e[e.length - 1] = we(e[e.length - 1], o));
	}
	return e;
}
function ro(e, t) {
	if (t !== `LR` && t !== `RL`) {
		no(e, t);
		return;
	}
	let n = at(e.nodes.filter((e) => !e.isGroup)), r = e.nodes.map((e) => [
		e,
		e.y,
		e.width,
		e.height
	]);
	for (let t of e.nodes) t.y !== void 0 && (t.y *= n), t.width !== void 0 && t.height !== void 0 && ([t.width, t.height] = [t.height, t.width]);
	try {
		no(e, `TB`);
	} finally {
		for (let [e, t, n, i] of r) e.y = t, e.width = n, e.height = i;
		for (let t of e.edges) for (let e of t.points ?? []) e.y /= n;
	}
}
const io = .01, ao = .5, oo = (e, t) => e.lo < t.hi && t.lo < e.hi;
function so(e, t, n, r, i) {
	if (!e) return;
	let [a, o] = n === `x` ? [`left`, `right`] : [`top`, `bottom`], s = e[a] < r;
	return e[o] <= r || s && !t && n === `x` ? e : {
		...e,
		[a]: e[a] + (s && t ? 0 : i),
		[o]: e[o] + i
	};
}
function co(e, t, n, r) {
	let i = t === `x` ? `width` : `height`;
	for (let a of e.data.nodes) {
		let o = V(a, t);
		if (o.hi <= n) continue;
		let s = o.lo < n ? r : 0;
		a[i] = o.hi - o.lo + s, a[t] = (o.lo + o.hi + s) / 2 + r - s, a.groupTitleRect = so(a.groupTitleRect, e.lanes.isLane(a.id), t, n, r);
	}
	for (let i of e.data.edges) for (let e of i.points ?? []) e[t] >= n && (e[t] += r);
	e.legs = void 0;
}
function lo(e, t, n, r) {
	let i = e.boxes.map((e) => V(e, t));
	i.sort((e, t) => r > 0 ? e.lo - t.lo : t.hi - e.hi);
	let a = n;
	for (let e of i) if (r > 0) {
		if (e.lo >= a) break;
		e.hi > a && (a = e.hi + io);
	} else {
		if (e.hi <= a) break;
		e.lo < a && (a = e.lo - io);
	}
	return a;
}
function uo(e) {
	if (e.legs) return e.legs;
	let t = (e, t) => ({
		lo: Math.min(e, t),
		hi: Math.max(e, t)
	});
	return e.legs = e.data.edges.filter((e) => !e.isLayoutOnly).flatMap(({ points: e = [], start: n, end: r }) => e.slice(1).map((i, a) => {
		let o = e[a], s = t(o.x, i.x), c = t(o.y, i.y);
		return {
			x: s,
			y: c,
			level: c.hi - c.lo < ao && s.hi - s.lo >= ao,
			start: n,
			end: r
		};
	})), e.legs;
}
function fo(e, t, n) {
	let r = {
		lo: n.top - 4,
		hi: n.bottom + 4
	}, i = V(t, `x`), a = uo(e).map(({ x: e, y: t, level: n }) => ({
		x: {
			lo: e.lo - 10,
			hi: e.hi + 10
		},
		y: t,
		level: n
	})).filter(({ x: e, y: t }) => t.lo < r.hi && t.hi > r.lo && oo(e, i)), o = e.boxes.map((e) => ({
		x: V(e, `x`),
		y: V(e, `y`)
	})).filter(({ x: e, y: t }) => oo(t, r) && oo(e, i));
	return {
		spans: [...a, ...o].map((e) => e.x).sort((e, t) => e.lo - t.lo),
		along: a.filter((e) => e.level).map((e) => e.y.hi)
	};
}
function po(e, t, n) {
	let r = t.lo;
	for (let t of e) {
		if (t.lo >= r + n) break;
		r = Math.max(r, t.hi);
	}
	return r + n <= t.hi ? r : void 0;
}
function mo(e, t, n, r) {
	let i = V(t, `y`).lo + en(t), a = lo(e, `y`, Math.max(...r) + io, 1);
	if (a > i) return 0;
	let o = a + 4 - n.top;
	return co(e, `y`, a, o), o;
}
function ho(e, t) {
	let n = [];
	for (let r = t; r?.parentId !== void 0 && !n.includes(r); r = e.get(r.parentId)) n.push(r);
	return n;
}
function go(e, t, n) {
	let r = /* @__PURE__ */ new Set();
	for (let i = n; i !== void 0 && !r.has(i); i = e.get(i)?.parentId) {
		if (i === t) return !0;
		r.add(i);
	}
	return !1;
}
const _o = (e, t) => {
	let n = V(e, `x`);
	return t ? n.hi : n.lo;
};
function vo(e, t, n, r) {
	let i = r ? 1 : -1, a = [], o = _o(e[0], r) + i * t;
	for (let t of e) {
		let e = _o(t, r);
		if (a.length > 0 && (o += i * (t.paddingBox?.[r ? `right` : `left`] ?? 0)), i * (e - n) > 0 || i * (e - o) >= 0) break;
		a.push({
			group: t,
			to: o
		});
	}
	return a;
}
function yo(e, t, n, r, i, a) {
	return uo(e).some(({ x: o, y: s, level: c, start: l, end: u }) => !oo(o, t) || !oo(s, n) ? !1 : !c || !go(e.byId, i, l) && !go(e.byId, i, u) || oo(s, r) && !a.some((e) => e.group.id === l || e.group.id === u));
}
function bo(e, t, n, r, i) {
	if (n <= 0) return;
	let a = r ? 1 : -1, o = _o(t, r), s = o - a * io, c = lo(e, `x`, s, a);
	if (c === s) return {
		at: c,
		by: n,
		grown: [],
		far: r
	};
	if (function(e, t, n, r) {
		let i = e.lanes.laneIdOf(t.id), a = i ? e.byId.get(i) : void 0;
		return !!(a && _t(a) && (r ? 1 : -1) * (_o(a, r) - n) <= 0);
	}(e, t, c, r)) return;
	let l = ho(e.byId, t), u = vo(l, n, c, r), d = u.at(-1);
	if (!d) return;
	let f = {
		lo: Math.min(c, s),
		hi: Math.max(c, s)
	}, p = V(d.group, `y`);
	if (!(e.data.nodes.filter((t) => _t(t) && !e.lanes.isLane(t.id) && !l.includes(t)).filter((e) => a * (_o(e, r) - o) > 0).some((e) => oo(V(e, `x`), f) && oo(V(e, `y`), p)) || yo(e, f, p, i, d.group.id, u))) return {
		at: c,
		by: Math.max(0, a * (d.to - c) + 8),
		grown: u,
		far: r
	};
}
function xo(e, t, n, r, i, a) {
	let o = Math.max(r.lo, ...n.map((e) => e.hi)), s = Math.min(...n.map((e) => e.lo)), c = r.lo + i > s, l = (c ? o : r.lo) + i - r.hi, u = n.length === 0 || c ? r.lo + i - Math.min(s, r.hi) : 0, d = [bo(e, t, l, !0, a), bo(e, t, u, !1, a)].filter((e) => e !== void 0).reduce((e, t) => e && e.by <= t.by ? e : t, void 0);
	if (d) {
		d.by > 0 && co(e, `x`, d.at, d.by);
		for (let { group: t, to: n } of d.grown) {
			let r = V(t, `x`), [i, a, o, s] = d.far ? [
				r.lo,
				n,
				r.hi,
				n
			] : [
				n + d.by,
				r.hi,
				r.lo,
				n + d.by
			];
			t.x = (i + a) / 2, t.width = a - i, ot(e.data.edges, t, `x`, o, s);
		}
		d.grown.length > 0 && (e.legs = void 0);
	}
}
function So(e, t, { width: n, height: r }) {
	let i = (e, t) => ({
		left: e,
		right: e + n,
		top: t,
		bottom: t + r
	}), a = () => {
		let e = V(t, `x`);
		return {
			lo: e.lo + (t.paddingBox?.left ?? 0),
			hi: e.hi - 8
		};
	}, o = (r) => {
		let i = fo(e, t, r);
		return {
			...i,
			x: po(i.spans, a(), n)
		};
	}, s = i(a().lo, V(t, `y`).lo + (en(t) - r) * .3333333333333333), c = o(s);
	if (c.x === void 0 && c.along.length > 0 && (s = i(s.left, s.top + mo(e, t, s, c.along)), c = o(s)), c.x === void 0) {
		let r = {
			lo: s.top - 4,
			hi: s.bottom + 4
		};
		xo(e, t, c.spans, a(), n, r), c = o(s);
	}
	t.groupTitleRect = i(c.x ?? a().lo, s.top);
}
function Co(e) {
	let t = {
		data: e,
		byId: new Map(e.nodes.map((e) => [e.id, e])),
		lanes: ge(e.nodes),
		boxes: e.nodes.filter((e) => !e.isGroup && _t(e))
	}, n = e.nodes.filter((e) => e.isGroup && e.parentId && (e.titleSize?.width ?? 0) > 0 && _t(e)).map((e) => ({
		g: e,
		depth: ho(t.byId, e).length
	})).sort((e, t) => e.depth - t.depth);
	for (let { g: e } of n) So(t, e, e.titleSize);
}
const wo = .5, To = (e) => {
	let [t, n, r, i] = [
		e.x ?? 0,
		e.y ?? 0,
		(e.width ?? 0) / 2,
		(e.height ?? 0) / 2
	];
	return {
		left: t - r,
		right: t + r,
		top: n - i,
		bottom: n + i
	};
}, Eo = (e, t, n) => e >= t - wo && e <= n + wo;
function es(e, t) {
	let n = Eo(e.x, t.left, t.right), r = Eo(e.y, t.top, t.bottom), i = Math.abs(e.x - t.left) <= wo || Math.abs(e.x - t.right) <= wo, a = Math.abs(e.y - t.top) <= wo || Math.abs(e.y - t.bottom) <= wo;
	return i && r || a && n;
}
const ts = (e, t, n) => t > n ? (t + n) / 2 : Math.min(n, Math.max(t, e));
function ns(e, t) {
	let n = e[0], r = e.find((e) => e.x !== n.x || e.y !== n.y), i = Eo(n.x, t.left, t.right), a = Eo(n.y, t.top, t.bottom);
	if (i && a) return;
	if (i) {
		let i = n.y < t.top, a = i ? t.top : t.bottom, o = r !== void 0 && (i ? r.y <= n.y : r.y >= n.y);
		return r && o && Math.abs(r.x - n.x) <= wo ? [{
			x: n.x,
			y: a
		}, ...e.slice(1)] : [{
			x: n.x,
			y: a
		}, ...e];
	}
	if (a) {
		let i = n.x < t.left, a = i ? t.left : t.right, o = r !== void 0 && (i ? r.x <= n.x : r.x >= n.x);
		return r && o && Math.abs(r.y - n.y) <= wo ? [{
			x: a,
			y: n.y
		}, ...e.slice(1)] : [{
			x: a,
			y: n.y
		}, ...e];
	}
	let o = ts(n.x, t.left + 4, t.right - 4);
	return [
		{
			x: o,
			y: n.y < t.top ? t.top : t.bottom
		},
		{
			x: o,
			y: n.y
		},
		...e
	];
}
function rs(e) {
	let t = new Map(e.nodes.map((e) => [e.id, e]));
	for (let n of e.edges) {
		let e = n.points, r = t.get(n.start), i = t.get(n.end);
		if (n.isLayoutOnly || !e || e.length < 2 || !r || !i) continue;
		let a = e;
		if (es(a[0], To(r)) || (a = ns(a, To(r)) ?? a), !es(a.at(-1), To(i))) {
			let e = ns([...a].reverse(), To(i));
			e && (a = e.reverse());
		}
		a !== e && (n.points = a);
	}
}
function is(e) {
	let t = _n(e), n = e.config.flowchart.nodeSpacing, r = e.config.flowchart.rankSpacing, i = e.config.swimlane.ignoreCrossLaneEdges ?? !0, a = e.config.swimlane.optimizeRanksByCrossings ?? !0, o = e.config.swimlane.automaticLaneOrdering ?? !1, s = e.direction, { ordered: c, coordinates: l, laneOrder: u } = va(t, {
		nodeGap: n,
		laneGap: (s === `TB` || s === `BT` ? Sn : hn)(e.nodes, n),
		layerGap: r,
		ignoreCrossLaneEdges: i,
		optimizeRanksByCrossings: a,
		automaticLaneOrdering: o,
		direction: s,
		...e.fixedRanks ? { fixedRanks: e.fixedRanks } : {}
	});
	nr(t, c, l, {
		nodeGap: n,
		layerGap: r
	});
	let d = new Set(e.nodes.filter((e) => e.isGroup && !_t(e)).map((e) => e.id));
	e.laneOrder = ha(fn(t, u), ve(t), d);
	for (let t of e.edges) delete t.points;
	return ro(e, s), sn(e, s), rs(e), rt(e), wi(e), rt(e), it(e), Co(e), s;
}
function as(e) {
	let t = new Set(e.nodes.map((e) => e.parentId)), n = e.nodes.filter((e) => e.isGroup && e.parentId && !t.has(e.id));
	for (let e of n) {
		let t = e.paddingBox ?? {
			top: 0,
			right: 0,
			bottom: 0,
			left: 0
		};
		e.isGroup = !1, e.width = t.left + t.right + (e.titleSize?.width ?? 0), e.height = Math.max(t.top, e.titleSize?.height ?? 0) + t.bottom;
	}
	return n;
}
function os(e, t, n) {
	let r = vn(e, t);
	n && (r.fixedRanks = n);
	let i = as(r);
	cn(r);
	let a = we(r);
	r.nodes = a.nodes, r.edges = a.edges, is(r);
	for (let e of i) e.isGroup = !0;
	return r;
}
function ss(e, t, n) {
	return yn(e, os(e, t, n));
}
var cs = e({
	layout: () => ls,
	swimlane: () => ls,
	swimlaneInLayers: () => us
});
const ls = (e, t) => ss(e, t?.config?.swimlane), us = (e, t, n) => ss(e, n?.config?.swimlane, t), ds = `@mermaid-js/core/cell-layout`;
function fs(e, t, n) {
	return (t.units[`@mermaid-js/core/cell-layout`] ?? n)(e, t);
}
var ps = e({ loadAscii: () => ms });
async function ms(e, t, n, r) {
	if (!e.ascii && !t.loadAscii) return;
	let i = e[ds];
	i && !r.has(e) && r.set(e, await i());
	let a = e.ascii?.bind(e) ?? n.hook;
	if (a || !t.loadAscii) return a;
	let o = await t.loadAscii();
	if (typeof o != `function`) throw TypeError(`The ascii entry of "${t.id}" has no ascii function`);
	return n.hook = o, o;
}
var hs = e({ resolveManifest: () => xs });
function gs(e, t, n) {
	if (typeof e != `object` || !e || Array.isArray(e)) return e;
	let r = e;
	return t.export === void 0 ? n(r) : r[t.export];
}
const _s = (e, t) => gs(e, t, (e) => typeof e.id == `string` ? e : e.default ?? e.diagram ?? e.extension);
function vs(e, t, n) {
	let r = n(_s(t, e));
	if (r.id !== e.id) throw TypeError(`Extension entry has id "${r.id}", its manifest says "${e.id}"`);
	return { extension: r };
}
const ys = (e, t) => gs(e, t, (e) => e.default ?? e.layouts ?? e.layout);
function bs(e, t) {
	let n = e.id ?? e.names[0];
	if (t.detector !== void 0) throw TypeError(`Layout package "${n}" must not have a detector`);
	if (e.config !== void 0 && t.config === void 0) throw TypeError(`Layout package "${n}" needs its config fragment`);
	let r, i = () => (r || (r = t.load().then((t) => ys(t, e)), r.catch(() => r = void 0)), r);
	if (t.extension !== void 0 && e.config === void 0) throw TypeError(`Layout package "${n}" has an extension but no "config" module`);
	return e.names.map((r) => ({
		name: r,
		...t.config === void 0 ? {} : { config: t.config },
		...t.extension === void 0 ? {} : { extension: t.extension },
		supports: e.supports,
		loader: async () => {
			let e = await i();
			if (typeof e == `function`) return e;
			let t = Array.isArray(e) ? e.find((e) => e?.name === r) : void 0;
			if (typeof t?.loader != `function`) throw TypeError(`Layout entry of "${n}" has no layout "${r}"`);
			return t.loader();
		}
	}));
}
function xs(e, t, n, r) {
	if (e.plugin === `extension`) {
		if (t.detector !== void 0) throw TypeError(`Extension "${e.id}" must not have a detector`);
		return vs(e, n, r.checkExtension);
	}
	if (e.plugin === `layout`) return { layouts: bs(e, t) };
	let { detector: i, loadAscii: a } = t;
	if (typeof i != `function`) throw TypeError(`Diagram "${e.id}" needs its detector function`);
	if (e.ascii !== void 0 && typeof a != `function`) throw TypeError(`Diagram "${e.id}" needs loadAscii for its ascii entry`);
	return { diagram: r.diagramEntry({
		id: e.id,
		detector: i,
		formats: e.formats,
		loader: async () => {
			let n = _s(await t.load(), e);
			if (n?.id !== e.id) throw TypeError(`Diagram entry has id "${String(n?.id)}", its manifest says "${e.id}"`);
			return n;
		}
	}, !1, e.ascii === void 0 || !a ? void 0 : async () => {
		let e = await a();
		return typeof e == `function` ? e : e?.ascii;
	}) };
}
const Ss = 1e-6, Cs = {
	M: 2,
	L: 2,
	C: 6,
	Q: 4,
	A: 7,
	Z: 0
};
function ws(e) {
	let t = e.match(/[A-Za-z]|-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/g) ?? [], n = [], r = 0;
	for (; r < t.length;) {
		let e = t[r++];
		if (!(e in Cs)) return;
		let i = Cs[e], a = t.slice(r, r + i).map(Number);
		if (a.length !== i || a.some((e) => !Number.isFinite(e))) return;
		r += i, n.push({
			op: e,
			args: a
		});
	}
	return n.length > 0 && n[0].op === `M` ? n : void 0;
}
function Ts(e, t) {
	let n = [], r = {
		x: 0,
		y: 0
	}, i = r;
	return t.forEach((t, a) => {
		if (t.op === `Z`) {
			r = i;
			return;
		}
		let o = {
			x: t.args[t.args.length - 2],
			y: t.args[t.args.length - 1]
		};
		t.op === `L` && n.push({
			edge: e,
			index: a,
			a: r,
			b: o
		}), t.op === `M` && (i = o), r = o;
	}), n;
}
function Es(e, t) {
	let n = e.b.x - e.a.x, r = e.b.y - e.a.y, i = t.b.x - t.a.x, a = t.b.y - t.a.y, o = n * a - r * i;
	if (o === 0) return null;
	let s = t.a.x - e.a.x, c = t.a.y - e.a.y, l = (s * a - c * i) / o, u = (s * r - c * n) / o;
	return l <= Ss || l >= .999999 || u <= Ss || u >= .999999 ? null : {
		point: {
			x: e.a.x + l * n,
			y: e.a.y + l * r
		},
		tA: l,
		tB: u
	};
}
const ec = (e) => Math.abs(e.b.x - e.a.x) >= Math.abs(e.b.y - e.a.y);
function tc(e) {
	let t = e.map((e, t) => e ? Ts(t, e) : []), n = /* @__PURE__ */ new Map(), r = (e, t, r) => {
		let i = n.get(e.edge) ?? /* @__PURE__ */ new Map();
		n.set(e.edge, i);
		let a = i.get(e.index) ?? [];
		i.set(e.index, a), a.push({
			d: t * Math.hypot(e.b.x - e.a.x, e.b.y - e.a.y),
			point: r,
			r: 6
		});
	}, i = (e, t) => {
		for (let n of e) for (let e of t) {
			let t = Es(n, e);
			t && (ec(n) !== ec(e) && ec(n) ? r(n, t.tA, t.point) : r(e, t.tB, t.point));
		}
	};
	for (let e = 0; e < t.length; e++) for (let n = e + 1; n < t.length; n++) i(t[e], t[n]);
	return n;
}
function nc(e, t) {
	let n = 6 * .6, r = [...e].sort((e, t) => e.d - t.d).filter((e) => (e.r = Math.min(e.r, Math.min(e.d, t - e.d) - 2), e.r >= n)), i = r.map((e) => e.r);
	for (let e = 0; e < r.length - 1; e++) {
		let t = r[e + 1].d - r[e].d;
		r[e].r + r[e + 1].r > t && (r[e].r = Math.min(r[e].r, t / 2), r[e + 1].r = Math.min(r[e + 1].r, t / 2));
	}
	let a = [];
	for (let e = 0; e < r.length; e++) {
		let t = r[e];
		if (t.r >= n) {
			a.push(t);
			continue;
		}
		let o = e;
		for (; r[o + 1] && r[o + 1].r < n;) o++;
		let s = r[o], c = r[e - 1], l = r[o + 1], u = Math.min(i[e], i[o], c ? t.d - c.d - c.r : 6, l ? l.d - s.d - l.r : 6);
		u >= n && a.push({
			d: (t.d + s.d) / 2,
			point: {
				x: (t.point.x + s.point.x) / 2,
				y: (t.point.y + s.point.y) / 2
			},
			r: u,
			w: (s.d - t.d) / 2 + u
		}), e = o;
	}
	return a;
}
function rc(e, t, n) {
	let r = ee(), i = 0, a = {
		x: 0,
		y: 0
	}, o = a;
	return e.forEach((e, s) => {
		let [c, l, u, d, f, p, m] = e.args, h = e.op === `Z` ? o : {
			x: e.args[e.args.length - 2],
			y: e.args[e.args.length - 1]
		};
		if (e.op === `L`) {
			let e = Math.hypot(h.x - a.x, h.y - a.y), o = (h.x - a.x) / e, c = (h.y - a.y) / e, l = Math.abs(o) >= Math.abs(c) ? o >= 0 : c >= 0;
			for (let a of nc(t.get(s) ?? [], e)) {
				i++;
				let e = a.w ?? a.r;
				r.lineTo(a.point.x - o * e, a.point.y - c * e);
				let t = a.point.x + o * e, s = a.point.y + c * e, u = e - a.r > Ss ? Math.atan(c / o) * 180 / Math.PI : 0;
				n === `arc` ? r.arcTo(e, a.r, u, !1, l, t, s) : r.moveTo(t, s);
			}
			r.lineTo(h.x, h.y);
		} else e.op === `M` ? (r.moveTo(c, l), o = h) : e.op === `C` ? r.curveTo(c, l, u, d, f, p) : e.op === `Q` ? r.quadTo(c, l, u, d) : e.op === `A` ? r.arcTo(c, l, u, d !== 0, f !== 0, p, m) : r.close();
		a = h;
	}), i > 0 ? r.done() : void 0;
}
function ic(e, t) {
	let n = e.map(ws), r = e.map(() => void 0);
	for (let [e, i] of tc(n)) r[e] = rc(n[e], i, t);
	return r;
}
function ac(e) {
	let t = ws(e);
	if (!t) return e;
	let n = t[0].args[0], r = t[0].args[1], i = ee();
	for (let { op: e, args: a } of t) e === `M` ? i.moveTo(a[0] - n, a[1] - r) : e === `L` ? i.lineTo(a[0] - n, a[1] - r) : e === `C` ? i.curveTo(a[0] - n, a[1] - r, a[2] - n, a[3] - r, a[4] - n, a[5] - r) : e === `Q` ? i.quadTo(a[0] - n, a[1] - r, a[2] - n, a[3] - r) : e === `A` ? i.arcTo(a[0], a[1], a[2], a[3] !== 0, a[4] !== 0, a[5] - n, a[6] - r) : i.close();
	return i.done();
}
function oc(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = r.get(t.frame) ?? [];
		r.set(t.frame, e), e.push(t);
	}
	for (let e of r.values()) ic(e.map((e) => e.d), t).forEach((t, r) => {
		t !== void 0 && n.set(e[r], t);
	});
	return n;
}
function sc(e, t, n, r) {
	let i = e.indexOf(`</g>`, t);
	if (i < 0) return {
		tail: ``,
		next: t
	};
	let a = e.slice(t, i);
	return {
		tail: r === void 0 ? a : function(e, t, n) {
			return e.replace(` d="${t}"`, ` d="${n}"`).replace(/<animateMotion path="[^"]*"/, `<animateMotion path="${ac(n)}"`);
		}(a, n, r),
		next: i
	};
}
function cc(e, t, n) {
	let r = ``, i = 0;
	for (let a of t) {
		let t = ` d="${a.d}"`, o = e.indexOf(t, i);
		if (o < 0) continue;
		let s = o + t.length, c = n.get(a);
		if (r += e.slice(i, o) + (c === void 0 ? t : ` d="${c}"`), a.hasStep) {
			let t = sc(e, s, a.d, c);
			r += t.tail, i = t.next;
		} else i = s;
	}
	return r + e.slice(i);
}
function lc(e, t) {
	let n = [], r = [0], i = 0, a, o = 0, s = () => r[r.length - 1], c = (e) => {
		if (typeof e?.d == `string`) {
			let t = {
				d: e.d,
				frame: e.transform === void 0 ? s() : ++i
			};
			n.push(t), a = t, o = r.length;
		}
	}, l = (e, t) => {
		a && e === `path` && t?.class === `edge-step-highlight` && (a.hasStep = !0);
	}, u = (e) => {
		if (n.length < 2) return e;
		let r = oc(n, t);
		return r.size === 0 ? e : cc(e, n, r);
	};
	return {
		open(t, n) {
			l(t, n), r.push(n?.transform === void 0 ? s() : ++i), e.open(t, n);
		},
		close() {
			r.pop(), r.length < o && (a = void 0), e.close();
		},
		leaf(t, n) {
			l(t, n), e.leaf(t, n);
		},
		outline(t, n, r) {
			t === `edge` && n === `path` && c(r), e.outline(t, n, r);
		},
		plainEdge(t) {
			c(t), e.plainEdge(t);
		},
		text: (t) => e.text(t),
		label: (t, n, r, i) => e.label(t, n, r, i),
		path: () => e.path(),
		styleSheet: (t) => e.styleSheet(t),
		linearGradient: (t) => e.linearGradient(t),
		embed: (t) => e.embed(t),
		finish: () => u(e.finish()),
		get tree() {
			return e.tree;
		}
	};
}
const uc = /* @__PURE__ */ new Set([
	!1,
	!0,
	`arc`,
	`gap`
]), dc = (e) => e?.lineHops, fc = (e, t) => e.some((e) => uc.has(dc(t(e))));
function pc(e, t, n) {
	let r = n === void 0 ? void 0 : dc(e[n]);
	if (!r && !e.lineHops) return !1;
	let i = fc(t, (e) => e);
	if (i && e.lineHops === !1) return !1;
	let a = r ?? e.lineHops;
	return n !== void 0 && fc(t, (e) => e?.[n]) ? a = r : i && (a = e.lineHops), a ? a === `gap` ? `gap` : `arc` : !1;
}
function mc({ prepared: { config: e }, sources: t, plugin: n }) {
	let r = String(e.layout), i = pc(e, t, n.layoutKind === `graph` ? (n.layoutEngine?.aliases?.[r] ?? r).split(`.`)[0] : void 0);
	return i ? (e) => lc(e, i) : void 0;
}
const hc = [
	`detector`,
	`parse`,
	`render`,
	`layoutKind`
];
function gc(e) {
	if (`manifest` in e) return `manifest`;
	let t = e.kind;
	return t === void 0 ? `loader` in e ? `name` in e && !(`id` in e) ? `layout` : `lazy` : hc.some((t) => t in e) ? `plugin` : `extension` : _c(e, t);
}
function _c(e, t) {
	if (t === `extension` || t === `layout`) return t;
	if (t === `diagram`) return `loader` in e ? `lazy` : `plugin`;
	throw TypeError(`Unknown plugin kind ${JSON.stringify(t)}`);
}
function vc(e) {
	for (let t of e) {
		let e = gc(t), n = e === `manifest` ? j(t.manifest) : void 0;
		if (n ? n.plugin === `diagram` : e !== `extension` && e !== `layout`) continue;
		let r = n ?? t;
		throw TypeError(`"${r.id ?? r.name ?? r.names?.[0] ?? n?.plugin ?? e}" is not a diagram: register it with registerPlugins`);
	}
}
function yc(e, t, n) {
	for (let r of n) if (typeof t[r] != `function`) throw TypeError(`${e}: ${r} must be a function`);
}
function bc(e) {
	if (typeof e.name != `string` || e.name === ``) throw TypeError(`A layout loader needs a non-empty string name`);
	yc(`Layout "${e.name}"`, e, [`loader`]);
}
function xc(e) {
	try {
		let t = gc(e);
		if (t === `extension`) return e.id;
		if (t !== `manifest`) return;
		let n = j(e.manifest);
		return n.plugin === `extension` ? n.id : void 0;
	} catch {}
}
const Sc = /* @__PURE__ */ new Set([`layered`, `dagre`]), Cc = (e) => Sc.has(e), wc = /* @__PURE__ */ new Set([`flowchartLanes`]), Tc = /* @__PURE__ */ new Map([
	[`tree`, () => Promise.resolve(Cn).then((e) => e.tree)],
	[`compass`, () => Promise.resolve(Se).then((e) => e.compass)],
	[`swimlane`, () => Promise.resolve(cs)]
]), Ec = /* @__PURE__ */ new Set([`compass`, `swimlane`]);
function el(e, t) {
	let n = String(e.layout ?? `layered`), r = t.layoutEngine?.aliases;
	return r && Object.hasOwn(r, n) ? r[n] : n;
}
const tl = (e) => e === `elk` || e.startsWith(`elk.`);
function nl(e, t) {
	let n = e;
	if (typeof n.id != `string` || n.id === ``) throw TypeError(`A diagram plugin needs a non-empty string id`);
	yc(`Diagram "${n.id}"`, n, t ? [
		`detector`,
		`parse`,
		`render`
	] : [`detector`, `loader`]);
}
const rl = (e) => typeof e.parse == `function` && typeof e.render == `function`, il = (e) => typeof e == `object` && e && !rl(e) && (`diagram` in e || `layout` in e || `default` in e) ? e.diagram ?? e.layout ?? e.default : e, al = new Set(Object.keys(u)), ol = [
	`postParse`,
	`postLayout`,
	`postRender`,
	`afterMount`
];
function sl(e) {
	let t = e;
	if (typeof e != `object` || !e || typeof t.id != `string` || t.id === ``) throw TypeError(`An extension plugin needs a non-empty string id`);
	for (let e of ol) if (t[e] !== void 0 && typeof t[e] != `function`) throw TypeError(`Extension "${t.id}": ${e} must be a function`);
	if (`detector` in t) throw TypeError(`Extension "${t.id}" must not have a detector`);
	if (`load` in t || `needs` in t) {
		if (typeof t.load != `function`) throw TypeError(`Extension "${t.id}": load must be a function`);
		if (typeof t.needs != `function`) throw TypeError(`Extension "${t.id}": needs must be a function`);
	}
	return e;
}
function cl(e) {
	let t = sl(e);
	if (`load` in t) throw TypeError(`A layout extension "${t.id}" must not be lazy: register it with registerPlugins`);
	for (let e of [
		`claims`,
		`inline`,
		`glyphs`,
		`resources`
	]) if (t[e] !== void 0) throw TypeError(`A layout extension "${t.id}" must not have "${e}": register it with registerPlugins`);
	return t;
}
const ll = (e, t) => e.seq - t.seq;
function ul(e) {
	let t = e.flatMap((e) => [e.config, e.extension?.config]);
	for (let e of new Set(t)) e !== void 0 && p(e, al);
	for (let t of e) t.extension !== void 0 && cl(t.extension);
}
function dl(e, t, n, r) {
	if (typeof e != `string` || e === ``) return `a layout name is empty`;
	if (t) return `layout "${e}" was already discovered`;
	if (Sc.has(e) || Tc.has(e)) return `"${e}" is a first-party layout`;
	if (n && n.seq < r) return `layout "${e}" belongs to "${n.package}"`;
}
var fl = class {
	entries = [];
	#e = /* @__PURE__ */ new Set();
	replaced = /* @__PURE__ */ new Map();
	#t = [];
	#n = [];
	order;
	#r = [];
	#i = /* @__PURE__ */ new Set();
	#a = 0;
	#o = [];
	#s = /* @__PURE__ */ new Map();
	#c = /* @__PURE__ */ new Map();
	#l = /* @__PURE__ */ new Map();
	cellLayouts = /* @__PURE__ */ new WeakMap();
	#u = /* @__PURE__ */ new Map();
	#d = !1;
	#f = [];
	#p = /* @__PURE__ */ new Map([[`layered`, xt]]);
	#m = /* @__PURE__ */ new Map();
	#h;
	#g = /* @__PURE__ */ new Map();
	#_ = [];
	#v;
	constructor(e, t = e, n) {
		this.#h = n;
		for (let e of t) this.#e.add(e.type), e.id !== void 0 && this.#e.add(e.id);
		for (let t of e) this.entries.push({
			...t,
			id: t.id,
			formats: t.formats ?? [],
			rowFormats: t.formats,
			detect: (e) => e((e) => t.pattern.test(e))
		});
	}
	fragments() {
		return this.#_;
	}
	#y(e) {
		let t = p(e, al);
		if (this.#g.get(t.id) === t) return;
		this.#g.delete(t.id), this.#g.set(t.id, t), this.#_ = Object.freeze([...this.#g.values()]);
		let n = {};
		for (let e of this.#_) Object.assign(n, e.themeVariables);
		this.#v = Object.keys(n).length > 0 ? Object.freeze(n) : void 0;
	}
	themeRules() {
		return this.#v;
	}
	#b(e) {
		return (e.id === void 0 ? void 0 : this.replaced.get(e.id)) ?? this.replaced.get(e.type);
	}
	#x(e) {
		let t = this.#t.find((t) => e(t.value))?.value;
		return t && !this.#n.some((e) => e.id === t.id) ? t : void 0;
	}
	#S() {
		if (this.order) return this.order;
		let e = [], t = /* @__PURE__ */ new Set();
		for (let n of this.entries) {
			let r = this.#b(n);
			r ? t.has(r) || e.push(r) : e.push(n), r && t.add(r);
		}
		let n = new Set(this.#n.map((e) => e.id));
		for (let { value: t } of this.#t) n.has(t.id) || e.push(t);
		return e.push(...this.#n), this.order = e;
	}
	types() {
		return this.#S().map((e) => e.type);
	}
	detect(e, t, n) {
		let r = g(e, t), i = e.slice(r);
		if (i.trimStart().startsWith(`---`)) throw new c(`SYNTAX`, "Diagrams beginning with --- are not valid. If you were trying to use a YAML front-matter, please ensure that you've correctly opened and closed the YAML front-matter with un-indented `---` blocks", {
			source: e,
			offset: r,
			length: 3
		});
		if (/^\s*error\s*$/i.test(i)) return {
			type: `error`,
			id: void 0
		};
		let a, o = () => a ??= h(e, r, t), s = y(e, r, t);
		for (let e of this.#S()) if (e.detect(s, o, n)) return e;
		throw new c(`UNSUPPORTED_DIAGRAM`, `No diagram type detected matching given configuration for text: ${i.slice(0, 200)}${wn()}`, {
			source: e,
			offset: r
		});
	}
	layoutOf(e) {
		return this.entries.find((t) => t.type === e)?.layout;
	}
	plugin(e) {
		return this.#s.get(e);
	}
	#C(e) {
		let t = (t) => t.type === e || t.id === e, n = this.#n.find(t);
		if (n) return n;
		let r = this.entries.find((t) => t.type === e) ?? this.entries.find(t);
		return r ? this.#b(r) ?? r : this.replaced.get(e) ?? this.#x(t);
	}
	async load(e) {
		let t = this.#C(e), n = t?.id;
		if (!t || n === void 0 || !t.load) return;
		let r = this.#s.get(n);
		if (r) return r;
		let i = this.#c.get(n);
		if (!i) {
			let e = this.#C(n);
			i = t.load().then((t) => (this.#C(n) === e && this.#s.set(n, t), t)), this.#c.set(n, i), i.catch(() => this.#c.delete(n));
		}
		return i;
	}
	async loadAscii(e) {
		let t = this.#C(e);
		if (!t?.id || t.rowFormats?.includes(`ascii`) === !1) return;
		let n = this.#l.get(t.id) ?? {};
		this.#l.set(t.id, n);
		let [r, { loadAscii: i }] = await Promise.all([this.load(t.id), Promise.resolve(ps)]);
		return r && i(r, t, n, this.cellLayouts);
	}
	ascii(e) {
		let t = this.#s.get(e);
		return typeof t?.ascii == `function` ? t.ascii.bind(t) : this.#l.get(e)?.hook;
	}
	formats(e) {
		let t = this.#C(e);
		if (!t?.id) return [];
		let n = this.#s.get(t.id), r = n?.formats ?? t.formats, i = t.rowFormats, a = i ? r.filter((e) => i.includes(e)) : r;
		return n && typeof n.ascii != `function` && !t.loadAscii ? a.filter((e) => e !== `ascii`) : a;
	}
	reset(e) {
		this.order = void 0, this.#s.delete(e), this.#c.delete(e), this.#l.delete(e);
		let t = this.#C(e);
		if (t?.eager) return this.#s.set(e, t.eager), t.eager.ascii && t.eager[`@mermaid-js/core/cell-layout`] ? this.loadAscii(e) : void 0;
	}
	async #w(e) {
		let t = gc(e);
		if (t === `extension`) return { extension: sl(e) };
		if (t === `layout`) return bc(e), { layouts: [e] };
		if (t !== `manifest`) return { diagram: pl(e, t === `plugin`) };
		let n = e, r = j(n.manifest), i = r.plugin === `extension` && n.detector === void 0 ? n.load() : void 0, [a, { resolveManifest: o }] = await Promise.all([i, Promise.resolve(hs)]);
		return o(r, n, a, {
			diagramEntry: pl,
			checkExtension: sl
		});
	}
	registerExtension(e) {
		let t = sl(e);
		t.config !== void 0 && this.#y(t.config);
		let n = this.#o.findIndex((e) => e.id === t.id);
		n >= 0 ? this.#o[n] = t : this.#o.push(t);
	}
	async registerExternal(e, t, n = !1, r = !1) {
		let i = e.flat();
		r && vc(i);
		for (let e of i) {
			let r = await this.#w(e);
			if (`layouts` in r) {
				this.registerLayouts(r.layouts);
				continue;
			}
			if (`extension` in r) {
				this.registerExtension(r.extension);
				continue;
			}
			let i = r.diagram, a = i.id;
			if (this.#e.has(a)) {
				if (!n) throw TypeError(`"${a}" is a first-party diagram id or type; pass { replace: true } to replace it`);
				this.replaced.set(a, i);
			} else {
				let e = this.#n.findIndex((e) => e.id === a);
				e >= 0 ? this.#n[e] = i : this.#n.push(i);
			}
			let o = this.reset(a);
			o && await o, !i.eager && !t && await this.load(a);
		}
	}
	extensions() {
		let e = new Set(this.#o.map((e) => e.id));
		return [...this.#r.filter((t) => !e.has(t.value.id)).map((e) => e.value), ...this.#o];
	}
	async registerDiscovered(e) {
		let t = [], n = (e, n) => void t.push({
			code: `PLUGIN_SKIPPED`,
			message: `Plugin package "${e}" was skipped: ${n}`,
			package: e
		}), r = this.#i, i = (e) => {
			if (r.has(e)) throw TypeError(`it was already discovered`);
			r.add(e);
		}, a = this.#a;
		this.#a += e.length;
		let o = e.map((e) => {
			let { package: t, kind: n } = e;
			if (n !== `plugin` || typeof t != `string` || t === ``) return;
			let r = this.#T(e.plugin);
			return r.catch(() => void 0), r;
		});
		for (let [t, s] of e.entries()) {
			let { package: e, kind: c } = s, l = typeof e == `string` ? e : ``, u = {
				package: l,
				seq: a + t
			};
			try {
				if (l === ``) throw TypeError(`it has no package name`);
				if (c !== `layout` && c !== `plugin`) throw TypeError(`unknown kind ${JSON.stringify(c)}`);
				if (s.kind === `layout`) {
					if (typeof s.loader != `function`) throw TypeError(`its layout loader is missing`);
					if (!Array.isArray(s.names) || s.names.length === 0) throw TypeError(`it names no layouts`);
					let e = s.names.map((e) => ({
						...s,
						name: e
					}));
					this.#O(u, e, r, n);
				} else {
					let e = this.#D(u, await o[t], i, n, r);
					e && await e;
				}
			} catch (e) {
				n(l || `(unnamed)`, er(e));
			}
		}
		return t;
	}
	async #T(e) {
		let t = xc(e);
		return t !== void 0 && this.#o.some((e) => e.id === t) ? { explicit: t } : this.#w(e);
	}
	#E(e, t, n, r, i, a) {
		let o = r.id, s = e.find((e) => e.value.id === o);
		if (s && s.seq < t.seq) throw TypeError(`${n} "${o}" belongs to "${s.package}"`);
		return a?.(), s && i(s.package, `${n} "${o}" belongs to "${t.package}"`), [...e.filter((e) => e !== s), {
			...t,
			value: r
		}].sort(ll);
	}
	#D(e, t, n, r, i) {
		let a = e.package;
		if (`explicit` in t) return void n(`${a} extension ${t.explicit}`);
		if (`layouts` in t) {
			this.#O(e, t.layouts, i, r);
			return;
		}
		if (`extension` in t) {
			let i = t.extension.id;
			if (n(`${a} extension ${i}`), this.#o.some((e) => e.id === i)) return;
			this.#r = this.#E(this.#r, e, `extension`, t.extension, r, () => t.extension.config !== void 0 && this.#y(t.extension.config));
			return;
		}
		let o = t.diagram, s = o.id;
		if (n(`${a} diagram ${s}`), this.#e.has(s)) throw TypeError(`"${s}" is a first-party diagram id or type`);
		return this.#t = this.#E(this.#t, e, `diagram`, o, r), this.reset(s);
	}
	#O(e, t, n, r) {
		let i = e.package;
		ul(t);
		for (let { name: a, loader: o, config: s, extension: c, supports: l } of t) {
			let t = `${i} layout ${String(a)}`, u = this.#f.find((e) => e.name === a), d = dl(a, n.has(t), u, e.seq);
			d === void 0 ? (n.add(t), s !== void 0 && this.#y(s), c?.config !== void 0 && this.#y(c.config), u && r(u.package, `layout "${a}" belongs to "${i}"`), this.#f = [...this.#f.filter((e) => e !== u), {
				...e,
				name: a,
				value: o,
				extension: c,
				supports: l
			}], tl(a) && (this.#d = !0), this.#u.has(a) || this.#k(a)) : r(i, d);
		}
	}
	#k(e) {
		this.#p.delete(e), this.#m.delete(e);
	}
	registerLayouts(e) {
		let t = !1;
		for (let n of e) n.extension !== void 0 && (cl(n.extension), t = !0);
		for (let t of e) t.config !== void 0 && this.#y(t.config), t.extension?.config !== void 0 && this.#y(t.extension.config);
		for (let t of e) wc.has(t.name) || (this.#u.set(t.name, t), tl(t.name) && (this.#d = !0), this.#k(t.name));
		return t;
	}
	layoutEntry(e) {
		return this.#u.get(e) ?? this.#f.find((t) => t.name === e);
	}
	#A(e) {
		return this.#u.get(e)?.loader ?? this.#f.find((t) => t.name === e)?.value ?? Tc.get(e) ?? this.#h?.[e];
	}
	layout(e, t) {
		let n = this.#j(e, e === t?.default);
		return n.state === `ready` || n.state === `missing` || !t || t.default === e ? n : {
			...this.#j(t.default, !0),
			state: n.state,
			standIn: t.default
		};
	}
	#j(e, t) {
		let n = this.#A(e);
		if (wc.has(e) || !t && !Ec.has(e) && n !== void 0 && n === Tc.get(e)) return {
			engine: xt,
			state: `unknown`
		};
		let r = this.#p.get(e);
		return r ? {
			engine: r,
			state: `ready`
		} : n ? {
			engine: xt,
			state: `missing`,
			need: e
		} : Cc(e) ? {
			engine: xt,
			state: `ready`
		} : tl(e) && !this.#d ? {
			engine: xt,
			state: `elk`
		} : e === `tidy-tree` ? {
			engine: xt,
			state: `tidy-tree`
		} : e === `grid` ? {
			engine: xt,
			state: `grid`
		} : {
			engine: xt,
			state: `unknown`
		};
	}
	layoutPart(e, t) {
		let n = this.#u.has(t) || e.layoutParts?.get(t);
		return n === `flowchartLanes` && this.#h?.[n] ? [n, this.#p.get(n)] : [];
	}
	hops = mc;
	loadLayout(e) {
		let t = this.#A(e);
		if (!t || this.#p.has(e)) return Promise.resolve();
		let n = this.#m.get(e);
		if (n?.loader === t) return n.pending;
		let r = t().then((n) => {
			let r = il(n);
			if (typeof r != `function`) throw TypeError(`Layout "${e}" loaded no engine`);
			this.#A(e) === t && this.#p.set(e, r);
		}).finally(() => {
			this.#m.get(e)?.pending === r && this.#m.delete(e);
		});
		return this.#m.set(e, {
			loader: t,
			pending: r
		}), r;
	}
};
function pl(e, t, n) {
	nl(e, t);
	let r = t ? () => Promise.resolve(e) : async () => il(await e.loader());
	return {
		type: e.id,
		id: e.id,
		formats: e.formats ?? [`svg`],
		detect: (t, n, r) => e.detector(n(), r),
		load: r,
		...t ? { eager: e } : {},
		...n ? { loadAscii: n } : {}
	};
}
function ml(e, t) {
	let n = new r();
	e.extensionList = t;
	for (let e of t) n.register(e);
	e.hooks = n, e.layoutRunners.clear();
}
function hl(e, { plugin: t, prepared: { config: n } }, i = !1) {
	if (i || t.layoutKind !== `graph`) return e.hooks;
	let a = e.registry.layoutEntry(el(n, t))?.extension;
	if (!a) return e.hooks;
	let o = e.layoutRunners.get(a);
	if (!o) {
		o = new r();
		for (let t of e.extensionList) `load` in t || o.register(t);
		o.register(a), e.layoutRunners.set(a, o);
	}
	return o;
}
function gl(e, t, n) {
	if (t.plugin.layoutKind !== `graph`) return;
	let r = el(t.prepared.config, t.plugin), { need: i } = e.layout(r, t.plugin.layoutEngine);
	i !== void 0 && n.push({
		kind: `layout`,
		name: i
	});
	let [a, o] = e.layoutPart(t.plugin, r);
	a && !o && n.push({
		kind: `layout`,
		name: a
	});
}
function _l(e, t, n = !1) {
	let { config: r } = t.prepared, i = [];
	n || gl(e, t, i);
	let a = r.themeVariables;
	(!n || a && typeof a == `object` && Object.keys(a).length) && function(e, t) {
		let { name: n, dark: r } = F(e.theme);
		E(n) || t.push({
			kind: `theme`,
			name: n
		}), r && !E(r) && t.push({
			kind: `theme`,
			name: r
		});
	}(r, i);
	for (let e of t.plugin.resources?.(t.prepared.parse, r) ?? []) i.push(e);
	return i;
}
async function vl(e, t) {
	await Promise.all(t.map(async (t) => {
		t.kind === `layout` ? await e.loadLayout(t.name) : t.kind === `theme` ? await T(t.name) : t.kind === `diagram` && await e.load(t.name);
	}));
}
function yl({ hooks: e, iconPacks: t }, n, r, i) {
	if (e.size === 0) return [];
	let { parse: a, config: o } = n.prepared, { plugin: s } = n;
	return e.resources(a, {
		iconPacks: t,
		config: o,
		format: r ? `ascii` : `svg`,
		deterministic: i.options.deterministic,
		labels: s.labels && (() => s.labels(a.model)),
		icons: s.icons && (() => s.icons(a.model))
	});
}
function bl(e, t) {
	let n = t.options.fontTables;
	return n && e.fontTables.get(n);
}
async function xl(e, t) {
	let n = t.options.fontTables;
	if (n === void 0 || bl(e, t)) return;
	let { createTableMeasurer: r } = await Promise.resolve(ct);
	e.fontTables.set(n, r({ faces: n }));
}
function Sl(e, t, n, r) {
	let i = vl(e.registry, _l(e.registry, t, n));
	return e.lazy ? e.lazy.prepare(e, t, n, r, i) : Promise.all([i, ...yl(e, t, n, r).map((e) => e.load())]);
}
function Cl(e) {
	let t = +(e?.now ?? Date.now());
	if (!Number.isFinite(t)) throw TypeError(`RenderOptions.now is no instant: ${String(e?.now)}`);
	return t;
}
function wl(e, t, n, r, i, a) {
	let o = e.lazy?.hooks(e, n, i, t), s = [..._l(e.registry, n, i), ...(o?.needs ?? yl(e, n, i, t)).flatMap(({ resource: t }) => t.kind !== `iconPack` || e.iconPacks.state(t.name) === `pending` ? t : [])], c = t.options.fontTables;
	if (!i && c !== void 0 && !bl(e, t) && s.push({
		kind: `fontTables`,
		name: [c].flat().map((e) => e?.family).join(`, `)
	}), s.length > 0) {
		if (i || !r?.placeholders) throw new l(s);
		a({
			code: `PLACEHOLDER`,
			message: `Drawn with stand-ins for what is not loaded: ${s.map((e) => `${e.kind} "${e.name}"`).join(`, `)}.`
		});
	}
	for (let t of on(e.iconPacks, e.hooks.claims())) a(t);
	return [s, o];
}
function Tl(e, t, n) {
	let r = `using the built-in ${t.standIn ?? `layered`} engine`;
	t.state === `unknown` ? n({
		code: `LAYOUT_UNKNOWN`,
		message: `Unknown layout "${e}"; ${r}.`
	}) : t.state !== `ready` && t.state !== `missing` && n({
		code: `${t.state.toUpperCase().replace(`-`, `_`)}_NOT_INSTALLED`,
		message: `Layout "${e}" needs @mermaid-js/layout-${t.state}, which is not registered; ${r}.`
	});
}
function El(e, t, n, r, i) {
	if (t.layoutKind !== `graph`) return {};
	let a = el(n, t), o = r ? `layered` : a, s = r ? {
		engine: xt,
		state: `ready`
	} : e.layout(o, t.layoutEngine);
	Tl(o, s, i);
	let c = s.state === `ready`, [l, u] = c ? e.layoutPart(t, o) : [], d = e.layoutEntry(o);
	o === `swimlane` && c && !d && !l && i({
		code: `SWIMLANE_LANES_NOT_DRAWN`,
		message: `Layout "swimlane" draws lanes only for flowchart; this ${t.id} diagram's groups are placed side by side as plain groups.`
	});
	let f = d?.supports;
	return {
		ignoresPins: r || !(Array.isArray(f) && f.includes(`pin`)),
		found: c || s.state === `missing`,
		engine: s.engine,
		elkName: tl(o) && (c || s.state === `missing`) ? o : void 0,
		part: u
	};
}
function eu({ engine: e, elkName: t, ignoresPins: n }, r, i, a, o) {
	let s = t, c = e !== xt, l = n;
	return (t) => {
		if (!e) throw TypeError(`${r.id} has no graph layout`);
		if (c && t.edges.some((e) => e.ports) && (o({
			code: `LAYOUT_PORT_IGNORED`,
			message: `This layout ignores edge ports.`
		}), c = !1), l && t.nodes.some((e) => e.pin) && (o({
			code: `LAYOUT_PIN_IGNORED`,
			message: `The layout that draws ignores pins.`
		}), l = !1), s !== void 0) {
			let e = [...new Set(t.groups.flatMap((e) => e.algorithm ?? []))];
			e.length > 0 && (o({
				code: `ELK_ALGORITHM_IGNORED`,
				message: `Per-group layout algorithms (@{ algorithm }) are not applied yet: ${e.join(`, `)}. Those groups are laid out with "${s}".`
			}), s = void 0);
		}
		return Ct(e, a !== void 0 && t.availableWidth === void 0 ? {
			...t,
			availableWidth: a
		} : t, {
			config: i,
			warn: o
		});
	};
}
function tu(e, t, n, r, i, { units: a, measurer: o, width: s, text: c, blocks: l, rootId: u }) {
	let { registry: d, blocks: f, packs: p } = e, { prepared: h, plugin: g } = i, { config: _ } = h, v = Cl(r), y = a.id === `cell`, b = [...e.skipped, ...h.warnings.map(B)], x = (t) => {
		let { code: n } = t, r = e.hooks.claims();
		if (n === `HTML_NOT_RENDERED` && r.includes(`html-labels`)) return;
		let i = n.endsWith(`_NOT_RENDERED`) && (n.startsWith(`M`) && T.some((e) => e.open === `$$`) || n.startsWith(`I`) && (!!te.icon || r.includes(`icons`)));
		b.push(xn(t, d.fragments(), i));
	}, [S, C] = wl(e, n, i, r, y, x), w = C?.hooks ?? hl(e, i, y), T = w.inline(), D = El(d, g, _, y, x), O = function(e, t, n, r, i) {
		let a = F(e.theme, n), o = E(a.name) ?? E(`default`);
		return m(o, {
			themeVariables: e.themeVariables,
			dark: a.dark ? E(a.dark) : void 0,
			...r,
			cssVariables: t.options.output?.cssVariables,
			warn: n,
			idPrefix: i
		});
	}(_, n, x, {
		rules: d.themeRules(),
		diagram: g.theme
	}, () => te.idPrefix), ee, k = P(_.securityLevel, x), A = mt(T, x, y ? `ascii` : `svg`, p, S, {
		image: _.imageLabels ? k : void 0,
		securityLevel: k,
		linkSchemes: n.options.linkSchemes
	}), j = y ? void 0 : w.icon(A, p), { embed: M, mounter: N } = f.lookup(l, () => te.idPrefix, x), I = r?.id ?? void 0, te = {
		config: _,
		measurer: o ?? mn({
			measurer: n.options.measurer,
			deterministic: n.options.deterministic,
			table: bl(e, n)
		}),
		units: a,
		theme: O,
		securityLevel: k,
		idPrefix: I,
		rootId: u,
		version: e.version,
		linkSchemes: n.options.linkSchemes,
		deterministic: n.options.deterministic,
		limits: n.limits,
		dataAst: C?.dataAst ?? i.dataAst,
		now: v,
		availableWidth: s,
		iconPacks: p,
		layoutPart: D.part,
		layoutFound: D.found,
		layout: eu(D, g, _, s, x),
		inline: A,
		icon: j,
		embed: M,
		foldedType: f.foldedType(i, n),
		warn: x,
		...c
	};
	return I === void 0 && Object.defineProperty(te, "idPrefix", {
		get: () => ee ??= Ee(t, _, rn(n.options, bl(e, n)), a),
		enumerable: !0,
		configurable: !0
	}), {
		ctx: te,
		warnings: b,
		mounter: N,
		hooks: w
	};
}
var nu = e({
	hooks: () => du,
	isLazyExtension: () => au,
	load: () => fu,
	prepare: () => mu,
	provided: () => pu,
	rebuild: () => su
});
const ru = /* @__PURE__ */ new WeakMap();
function iu(e) {
	let t = ru.get(e);
	return t || (t = {
		loaded: /* @__PURE__ */ new WeakMap(),
		loading: /* @__PURE__ */ new WeakMap(),
		claims: []
	}, ru.set(e, t)), t;
}
const au = (e) => typeof e.load == `function`;
function ou(e, t, n) {
	let r = new e.hooks.constructor();
	for (let e of t) r.register(e);
	return n && r.register(n), r;
}
function su(e) {
	let t = iu(e);
	e.extensionList = e.registry.extensions();
	let n = e.extensionList.filter((e) => !au(e));
	t.claims = [...new Set(e.extensionList.flatMap((e) => e.claims ?? []))];
	let r = ou(e, n);
	r.claims = () => t.claims, e.hooks = r, e.layoutRunners.clear();
}
function cu(e, t, n, r) {
	let { parse: i, config: a } = t.prepared, { plugin: o } = t;
	return {
		iconPacks: e.iconPacks,
		config: a,
		format: n ? `ascii` : `svg`,
		diagram: o.id,
		source: t.source,
		deterministic: r.options.deterministic,
		labels: o.labels && (() => o.labels(i.model)),
		icons: o.icons && (() => o.icons(i.model)),
		ast: o.leanParse ? void 0 : () => t.full().ast
	};
}
function lu(e, t, n) {
	try {
		return !!e.needs(t.prepared.parse, n);
	} catch (t) {
		if (t instanceof c) throw t;
		let n = t instanceof Error ? t.message : String(t);
		throw new c(`INTERNAL`, `Extension "${e.id}" failed in needs: ${n}`, { cause: t });
	}
}
function uu(e, t, n, r) {
	if (r) return ou(e, t, n);
	if (!n) return e.hooks;
	let i = e.layoutRunners.get(n);
	return i || (i = ou(e, t, n), e.layoutRunners.set(n, i)), i;
}
function du(e, t, n, r) {
	let i = iu(e), a = cu(e, t, n, r), o = function(e, t, n) {
		if (!(n || t.plugin.layoutKind !== `graph`)) return e.registry.layoutEntry(el(t.prepared.config, t.plugin))?.extension;
	}(e, t, n), s = [], c = [], l = !1;
	for (let n of e.extensionList) {
		if (!au(n)) {
			s.push(n);
			continue;
		}
		if (!lu(n, t, a)) continue;
		let r = i.loaded.get(n);
		if (r) s.push(r), l = !0;
		else {
			let t = n.id;
			c.push({
				resource: {
					kind: `extension`,
					name: t
				},
				load: () => fu(e, t)
			});
		}
	}
	let u = uu(e, s, o, l);
	return {
		hooks: u,
		needs: [...c, ...u.size === 0 ? [] : u.resources(t.prepared.parse, a)],
		dataAst: r.options.output?.dataAst ?? (!t.plugin.leanParse || u.readsAst)
	};
}
function fu(e, t) {
	let n = iu(e), r = e.extensionList.find((e) => au(e) && e.id === t);
	if (!r || n.loaded.has(r)) return Promise.resolve();
	let i = n.loading.get(r);
	return i || (i = Promise.resolve().then(() => r.load()).then((e) => {
		let i = e, a = typeof i?.id == `string` ? i : i?.default ?? i?.extension;
		if (!a || a.id !== t) throw TypeError(`Extension "${t}" resolved to "${String(a?.id)}"`);
		n.loaded.set(r, a);
	}).catch((e) => {
		if (e instanceof c) throw e;
		let n = e instanceof Error ? e.message : String(e);
		throw new c(`INTERNAL`, `Extension "${t}" failed to load: ${n}`, { cause: e });
	}).finally(() => void n.loading.delete(r)), n.loading.set(r, i)), i;
}
function pu(e, t) {
	let n = iu(e), r = [];
	for (let t of e.extensionList) {
		let e = au(t) ? n.loaded.get(t) : void 0;
		e && r.push(e);
	}
	return r.length === 0 ? [] : ou(e, r).provided(t);
}
async function mu(e, t, n, r, i) {
	i.catch(() => void 0);
	let a = du(e, t, n, r), o = a.needs.some((e) => e.resource.kind === `extension`);
	if (await Promise.all([i, ...a.needs.map((e) => e.load())]), o) {
		let i = du(e, t, n, r);
		await Promise.all(i.needs.map((e) => e.load()));
	}
}
var hu = class {
	emit;
	defaultOwner = { role: `border` };
	owner = this.defaultOwner;
	label;
	spans = [];
	constructor(e) {
		this.emit = e;
	}
	mark(e, t, n, r = this.owner) {
		this.spans.push([
			e,
			t,
			n,
			r
		]);
	}
	finish(e, t, n, r = !1) {
		for (let [r, i, a, o] of this.spans) i >= t && (a === 0 ? r >= e : r + a > e) && this.emit(r - e, i - t + n.length, a, o);
		if (!r) for (let e = 0; e < n.length; e++) this.emit(0, e, 1 / 0, { role: `label` });
	}
};
const gu = (e) => {
	let [t, n, r, i, a, o] = [...e];
	return {
		h: t,
		v: n,
		tl: r,
		tr: i,
		bl: a,
		br: o
	};
}, _u = (e) => {
	let [t, n, r, i] = [...e];
	return {
		up: t,
		down: n,
		left: r,
		right: i
	};
}, vu = {
	name: `unicode`,
	solid: gu(`─│┌┐└┘`),
	dotted: gu(`┄┆┌┐└┘`),
	thick: gu(`━┃┏┓┗┛`),
	rounded: gu(`─│╭╮╰╯`),
	double: gu(`═║╔╗╚╝`),
	tee: _u(`┴┬┤├`),
	head: _u(`▲▼◄►`),
	circle: `●`,
	cross: `✕`,
	cardinality: {
		bar: {
			h: `|`,
			v: `╪`
		},
		ring: `o`,
		many: _u(`VΛ}{`),
		parent: `◇`
	}
}, yu = {
	name: `ascii`,
	solid: gu(`-|++++`),
	dotted: gu(`.:++++`),
	thick: gu(`=I++++`),
	rounded: gu(`-|++++`),
	double: gu(`=I++++`),
	tee: _u(`++++`),
	head: _u(`^v<>`),
	circle: `o`,
	cross: `x`,
	cardinality: {
		bar: {
			h: `|`,
			v: `=`
		},
		ring: `o`,
		many: _u(`v^}{`),
		parent: `*`
	}
}, bu = ` ╴╸ ╷┐┑╕╻┒┓  ╖ ╗╶─╾ ┌┬┭ ┎┰┱ ╓╥  ╺╼━ ┍┮┯ ┏┲┳        ═╒  ╤    ╔  ╦╵┘┙╛│┤┥╡╽┧┪     └┴┵ ├┼┽ ┟╁╅     ┕┶┷ ┝┾┿ ┢╆╈     ╘  ╧╞  ╪        ╹┚┛ ╿┦┩ ┃┨┫     ┖┸┹ ┞╀╃ ┠╂╉     ┗┺┻ ┡╄╇ ┣╊╋                      ╜ ╝        ║╢ ╣╙╨          ╟╫                  ╚  ╩        ╠  ╬`, xu = /* @__PURE__ */ new Map();
for (let e = 1; e < 256; e++) {
	let t = bu[e];
	t !== ` ` && xu.set(t, e);
}
for (let [e, t] of [
	[`╭`, 20],
	[`╮`, 5],
	[`╰`, 80],
	[`╯`, 65],
	[`┄┈╌`, 17],
	[`┅┉╍`, 34],
	[`┆┊╎`, 68],
	[`┇┋╏`, 136]
]) for (let n of e) xu.set(n, t);
const Su = /* @__PURE__ */ new Map([
	[`-`, 17],
	[`.`, 17],
	[`=`, 34],
	[`|`, 68],
	[`:`, 68],
	[`I`, 136],
	[`+`, 85]
]), Cu = (e, t) => t << 6 - 2 * e, wu = [
	`up`,
	`right`,
	`down`,
	`left`
], Tu = (e, t) => e[wu[t]];
function Eu(e, t) {
	if (t.name === `unicode`) {
		let t = bu[e];
		return t === ` ` ? void 0 : t;
	}
	let n = e & 204 ? 1 : 0, r = e & 51 ? 1 : 0;
	if (n && r) return `+`;
	let i = e & 170;
	if (r) return i ? `=` : `-`;
	if (n) return i ? `I` : `|`;
}
function ed(e, t) {
	if (e === t) return e;
	let n = Su.has(e) || Su.has(t) ? yu : vu, r = n === yu ? Su : xu, i = r.get(e), a = r.get(t);
	if (i === void 0 || a === void 0) return t;
	let o = 0;
	for (let e = 0; e < 8; e += 2) o |= Math.max(i >> e & 3, a >> e & 3) << e;
	return Eu(o, n) ?? t;
}
const td = Object.freeze({}), nd = (e) => Number.isSafeInteger(e) && e >= 0;
function rd(e, t) {
	if (e > t || e < 0 || !Number.isSafeInteger(e)) throw new o(`maxLayoutWork`, t, e, e > t ? `Text rendering needs ${e} cells or route steps, over the work limit of ${t}.` : `Text rendering work must be a non-negative safe integer. Received ${e}.`);
}
var id = class {
	max;
	used = 0;
	constructor(e) {
		this.max = e;
	}
	reserve(e) {
		rd(e, this.max);
		let t = this.used + e;
		rd(t, this.max), this.used = t;
	}
}, ad = class {
	maxWork;
	grid = [];
	width = 0;
	ownership;
	constructor(e = 0, t = 0, n, r = 1 / 0) {
		this.maxWork = r, n && (this.ownership = new hu(n)), this.grow(e, t);
	}
	get columns() {
		return this.width;
	}
	get rows() {
		return this.grid.length;
	}
	get(e, t) {
		return nd(e) && nd(t) ? this.grid.at(t)?.at(e) ?? ` ` : ` `;
	}
	set(e, t, n, r = 1, i) {
		if (!nd(e) || !nd(t)) return;
		this.grow(e + Math.max(r, 1), t + 1);
		let a = this.grid.at(t), o = e;
		for (; o > 0 && a[o] === ``;) o--;
		a.fill(` `, o, e), o < e && this.ownership?.mark(o, t, e - o, {}), this.ownership?.mark(e, t, Math.max(r, 1), i), a[e] = n, r > 1 && a.fill(``, e + 1, e + r);
		let s = e + Math.max(r, 1), c = s;
		for (; a[c] === ``;) a[c++] = ` `;
		c > s && this.ownership?.mark(s, t, c - s, {});
	}
	clear(e, t) {
		this.set(e, t, ` `, 1, td);
	}
	draw(e, t, n) {
		this.set(e, t, ed(this.get(e, t), n));
	}
	toString() {
		return this.grid.map((e) => {
			let t = e.length;
			for (; t > 0 && (e[t - 1] === ` ` || e[t - 1] === ``);) t--;
			return e.slice(0, t).join(``);
		}).join(`
`);
	}
	grow(e, t) {
		if (e <= this.width && t <= this.grid.length) return;
		let n = Math.max(1, e, this.width) * Math.max(t, this.grid.length);
		if (typeof this.maxWork == `number` ? rd(n, this.maxWork) : this.maxWork.reserve(n - Math.max(1, this.width) * this.grid.length), e > this.width) {
			for (let t of this.grid) for (; t.length < e;) t.push(` `);
			this.width = e;
		}
		for (; this.grid.length < t;) this.grid.push(Array(this.width).fill(` `));
	}
};
const U = [
	0,
	1,
	0,
	-1
], od = [
	-1,
	0,
	1,
	0
], sd = {
	top: 2,
	right: 3,
	bottom: 0,
	left: 1
}, W = (e) => (e + 2) % 4, cd = /^[\p{M}\p{Cc}\p{Cf}]+$/u, ld = /\p{Emoji_Presentation}|\p{Regional_Indicator}|️/u, ud = /^[ᄀ-ᅟ〈〉⺀-〾ぁ-㏿㐀-䶿一-鿿ꀀ-꓏ꥠ-꥿가-힣豈-﫿︐-︙︰-﹯＀-｠￠-￦\u{16FE0}-\u{16FE4}\u{17000}-\u{18CFF}\u{1B000}-\u{1B2FF}\u{1F200}-\u{1F2FF}\u{20000}-\u{3FFFD}]/u;
let dd;
function fd(e) {
	return cd.test(e) ? 0 : ld.test(e) || ud.test(e) ? 2 : 1;
}
const pd = /^[\x20-\x7e─-╿…]*$/;
function md(e) {
	if (pd.test(e)) return Array.from(e, (e) => ({
		text: e,
		width: 1
	}));
	dd ??= new Intl.Segmenter(`en`, { granularity: `grapheme` });
	let t = [];
	for (let { segment: n } of dd.segment(e)) t.push({
		text: n,
		width: fd(n)
	});
	return t;
}
function G(e) {
	let t = 0;
	for (let n of md(e)) t += n.width;
	return t;
}
const hd = {
	ascent: 1,
	descent: 0,
	lineHeight: 1
}, gd = {
	id: `cell`,
	width: (e) => G(e),
	metrics: () => hd
};
function _d(e, t, n, r) {
	let i = e.ownership, a = i?.owner;
	i && (i.label || a === i.defaultOwner) && (i.owner = i.label ?? { role: `label` });
	let o = t;
	return r.split(/\r?\n/).forEach((r, i) => {
		let a = t, s;
		for (let t of md(r)) t.width === 0 ? s && e.set(s.col, n + i, s.text += t.text, s.width) : (e.set(a, n + i, t.text, t.width), s = {
			col: a,
			text: t.text,
			width: t.width
		}, a += t.width);
		o = Math.max(o, a);
	}), i && a && (i.owner = a), o;
}
function vd(e, t, n) {
	let { x: r, y: i } = n, a = r + n.width - 1, o = i + n.height - 1;
	for (let n = r + 1; n < a; n++) e.draw(n, i, t.h), e.draw(n, o, t.h);
	for (let n = i + 1; n < o; n++) e.draw(r, n, t.v), e.draw(a, n, t.v);
	e.draw(r, i, t.tl), e.draw(a, i, t.tr), e.draw(r, o, t.bl), e.draw(a, o, t.br);
}
function yd(e, t, n, r = {}) {
	let { x: i, y: a, width: o, height: s } = n;
	if (o < 2 || s < 2) return;
	let c = r.form ?? `square`, l = i + o - 1, u = a + s - 1, d = c === `caps` ? 3 : 1, f = c === `double-side` ? 3 : 1, p = Eu(d * 17, t), m = Eu(f * 68, t);
	for (let t = i + 1; t < l; t++) e.draw(t, a, p), e.draw(t, u, p);
	for (let t = a + 1; t < u; t++) e.draw(i, t, m), e.draw(l, t, m);
	let h = c === `rounded` ? t.rounded : void 0;
	e.draw(i, a, h?.tl ?? Eu(d * 16 + f * 4, t)), e.draw(l, a, h?.tr ?? Eu(+d + f * 4, t)), e.draw(i, u, h?.bl ?? Eu(f * 64 + d * 16, t)), e.draw(l, u, h?.br ?? Eu(f * 64 + d * 1, t));
	let { marks: g = {}, marker: _ } = r, v = i + Math.floor((o - 1) / 2), y = a + Math.floor((s - 1) / 2);
	g.top && e.set(v, a, g.top), g.bottom && e.set(v, u, g.bottom), g.left && e.set(i, y, g.left), g.right && e.set(l, y, g.right), _ && o > 2 && e.set(i + 1, a, _);
}
var bd = class {
	ties;
	keys = [];
	order = [];
	items = [];
	count = 0;
	constructor(e = `pushed`) {
		this.ties = e;
	}
	get size() {
		return this.items.length;
	}
	push(e, t) {
		let n = this.ties, r = n === `item` ? t : 0;
		this.keys.push(e), this.order.push(n === `pushed` ? this.count++ : r), this.items.push(t);
		let i = this.items.length - 1;
		for (; i > 0;) {
			let e = i - 1 >> 1;
			if (!this.less(i, e)) break;
			this.swap(i, e), i = e;
		}
	}
	pop() {
		let e = this.items[0], t = this.items.length - 1;
		this.swap(0, t), this.keys.pop(), this.order.pop(), this.items.pop();
		let n = 0;
		for (;;) {
			let e = 2 * n + 1, t = e + 1, r = n;
			if (e < this.items.length && this.less(e, r) && (r = e), t < this.items.length && this.less(t, r) && (r = t), r === n) break;
			this.swap(n, r), n = r;
		}
		return e;
	}
	less(e, t) {
		let n = this.keys[e], r = this.keys[t];
		return n < r || n === r && this.order[e] < this.order[t];
	}
	swap(e, t) {
		let { keys: n, order: r, items: i } = this, a = n[e];
		n[e] = n[t], n[t] = a;
		let o = r[e];
		r[e] = r[t], r[t] = o;
		let s = i[e];
		i[e] = i[t], i[t] = s;
	}
};
const xd = 1e4, Sd = (e, t) => Math.round(Math.round(e / t * xd) / xd);
function Cd(e, t = 1) {
	let n = [], r = (e) => {
		for (;;) {
			let t = n[n.length - 1], r = n[n.length - 2];
			if (!t || !r || r.x === t.x != (t.x === e.x) || r.y === t.y != (t.y === e.y)) break;
			n.pop();
		}
		let t = n[n.length - 1];
		t && t.x === e.x && t.y === e.y || n.push(e);
	};
	for (let i of e) {
		let e = {
			x: Sd(i.x, t),
			y: Sd(i.y, t)
		}, a = n[n.length - 1];
		a && a.x !== e.x && a.y !== e.y && r(i.axis === `v` ? {
			x: e.x,
			y: a.y
		} : {
			x: a.x,
			y: e.y
		}), r(e);
	}
	return n;
}
const wd = [
	4,
	16,
	64
], Td = (e) => e === 5 || e === 10;
function Ed(e, t) {
	return {
		left: Math.round((e.x - e.width / 2) / t + .5),
		top: Math.round((e.y - e.height / 2) / t + .5),
		right: Math.round((e.x + e.width / 2) / t - .5),
		bottom: Math.round((e.y + e.height / 2) / t - .5)
	};
}
var ef = class {
	graph;
	model;
	grid;
	width;
	height;
	box;
	nodeIds;
	labels = /* @__PURE__ */ new Map();
	frames = /* @__PURE__ */ new Map();
	owners = /* @__PURE__ */ new Map();
	parent = /* @__PURE__ */ new Map();
	edgeIds = [];
	constructor(e, t, n) {
		this.graph = e, this.model = t, this.grid = n, this.width = Math.round(t.width / n), this.height = Math.round(t.height / n), this.box = new Int32Array(this.width * this.height), this.nodeIds = [...t.nodes.keys()];
		for (let t of e.nodes) t.parent && this.parent.set(t.id, t.parent);
		for (let t of e.groups) t.parent && this.parent.set(t.id, t.parent);
		[...t.nodes.values()].forEach((e, t) => this.fill(Ed(e, n), (e) => this.box[e] = t + 1));
		for (let t of e.groups) this.addGroup(t.id, t.title);
		for (let r of e.edges) {
			let e = t.edges.get(r.id);
			r.label && e?.label && this.fill(Ed({
				...e.label,
				...r.label
			}, n), (e) => this.addLabel(e, r.id));
		}
	}
	inPage(e, t) {
		return e >= 0 && t >= 0 && e < this.width && t < this.height;
	}
	index(e, t) {
		return t * this.width + e;
	}
	inside(e, t) {
		for (let n = this.parent.get(e); n !== void 0; n = this.parent.get(n)) if (n === t) return !0;
		return !1;
	}
	occupy(e, t, n) {
		this.edgeIds[e.index] = e.id;
		let r = this.owners.get(t);
		r ? r.push({
			edge: e.index,
			arms: n
		}) : this.owners.set(t, [{
			edge: e.index,
			arms: n
		}]);
	}
	check(e, t, n, r) {
		if (!this.inPage(t, n)) return [`box`, ``];
		let i = this.index(t, n), a = this.box[i];
		if (a) return [`box`, this.nodeIds[a - 1]];
		let o = this.labels.get(i)?.find((t) => t !== e.id);
		if (o !== void 0) return [`label`, o];
		for (let t of this.frames.get(i) ?? []) if ((t.group !== e.source && t.group !== e.target || !e.ends.has(i)) && (this.inside(e.source, t.group) === this.inside(e.target, t.group) || t.across === 0 || r !== t.across)) return [`frame`, t.group];
		let s = 0, c = -1;
		for (let t of this.owners.get(i) ?? []) t.edge !== e.index && (s |= t.arms, c < 0 && (c = t.edge));
		if (s === 0) return;
		let l = this.edgeIds[c] ?? ``;
		return s & r ? [`shared`, l] : Td(s) && Td(r) ? void 0 : [`corner`, l];
	}
	addLabel(e, t) {
		let n = this.labels.get(e);
		n ? n.includes(t) || n.push(t) : this.labels.set(e, [t]);
	}
	fill(e, t) {
		for (let n = Math.max(e.top, 0); n <= Math.min(e.bottom, this.height - 1); n++) for (let r = Math.max(e.left, 0); r <= Math.min(e.right, this.width - 1); r++) t(this.index(r, n));
	}
	addGroup(e, t) {
		let n = this.model.groups.get(e);
		if (!n) return;
		let r = Ed(n, this.grid), i = (t, n, r) => {
			if (!this.inPage(t, n)) return;
			let i = this.index(t, n), a = this.frames.get(i);
			a ? a.push({
				group: e,
				across: r
			}) : this.frames.set(i, [{
				group: e,
				across: r
			}]);
		};
		for (let e = r.left; e <= r.right; e++) {
			let t = e === r.left || e === r.right;
			i(e, r.top, t ? 0 : 5), r.bottom !== r.top && i(e, r.bottom, t ? 0 : 5);
		}
		for (let e = r.top + 1; e < r.bottom; e++) i(r.left, e, 10), r.right !== r.left && i(r.right, e, 10);
		t && t.width > 0 && this.fill(Ed({
			...n.title,
			width: t.width,
			height: Math.max(t.height, this.grid)
		}, this.grid), (t) => this.addLabel(t, e));
	}
};
function tf(e, t) {
	let n = {
		cells: [],
		xs: [],
		ys: []
	}, r = (t, r) => {
		n.cells.push(e.index(t, r)), n.xs.push(t), n.ys.push(r);
	};
	return t.forEach((e, n) => {
		let i = t[n - 1];
		if (!i) return r(e.x, e.y);
		let a = Math.sign(e.x - i.x), o = Math.sign(e.y - i.y);
		if (a !== 0 && o !== 0) throw RangeError(`route is not orthogonal: (${i.x}, ${i.y}) to (${e.x}, ${e.y})`);
		if (a !== 0 || o !== 0) for (let t = i.x + a, n = i.y + o; r(t, n), t !== e.x || n !== e.y; t += a, n += o);
	}), n;
}
function nf(e, t, n) {
	let r = e[n + 1] - e[n], i = t[n + 1] - t[n];
	return r > 0 ? 1 : r < 0 ? 3 : i > 0 ? 2 : 0;
}
function rf(e, t, n) {
	let r = e.cells.length - 1, i = t === 0 ? n.srcArm : W(nf(e.xs, e.ys, t - 1)), a = t === r ? n.tgtArm : nf(e.xs, e.ys, t);
	return 1 << i | 1 << a;
}
function af(e) {
	let t = [], n = e.cells.length;
	for (let r = 0; r < n; r++) r > 0 && r < n - 1 && nf(e.xs, e.ys, r - 1) === nf(e.xs, e.ys, r) || t.push({
		x: e.xs[r],
		y: e.ys[r]
	});
	return t;
}
var of = class {
	cost = /* @__PURE__ */ new Float64Array();
	from = /* @__PURE__ */ new Int32Array();
	stamp = /* @__PURE__ */ new Uint32Array();
	searches = 0;
	begin(e) {
		return this.stamp.length < e && (this.cost = new Float64Array(e), this.from = new Int32Array(e), this.stamp = new Uint32Array(e), this.searches = 0), ++this.searches;
	}
};
function sf({ field: e, edge: t, turnPenalty: n, maxSearch: r, maxExpanded: i, result: a, scratch: o }, s, c, { t: l, tOut: u, window: d, own: f }) {
	let p = d.right - d.left + 1, m = p * (d.bottom - d.top + 1) * 4, h = m, g = o.begin(m + 1), { cost: _, from: v, stamp: y } = o, b = (e) => y[e] === g ? _[e] : 1 / 0, x = (e, t, n) => {
		y[e] = g, _[e] = t, v[e] = n;
	}, S = (e, t, n) => ((t - d.top) * p + (e - d.left)) * 4 + n, C = new bd(), w = (e, t) => Math.abs(e - l[0]) + Math.abs(t - l[1]), T = S(s[0], s[1], c);
	x(T, 0, -1), C.push(w(s[0], s[1]), T);
	let E = 0;
	for (; C.size > 0;) {
		let o = C.pop();
		if (o === h) break;
		if (++E > r || a.expanded >= i) return;
		a.expanded++;
		let s = o % 4, c = (o - s) / 4, m = c % p + d.left, g = Math.floor(c / p) + d.top, v = _[o];
		for (let r = 0; r < 4; r++) {
			if (r === W(s) || e.check(t, m, g, 1 << W(s) | 1 << r)) continue;
			let i = m + U[r], a = g + od[r];
			if (i < d.left || i > d.right || a < d.top || a > d.bottom) continue;
			let c = v + 1 + (r === s ? 0 : n);
			if (i === l[0] && a === l[1]) {
				if (r === W(u) || e.check(t, i, a, 1 << W(r) | 1 << u)) continue;
				let s = c + (r === u ? 0 : n);
				s < b(h) && (x(h, s, o), C.push(s, h));
				continue;
			}
			if (f.has(e.index(i, a))) continue;
			let p = S(i, a, r);
			c < b(p) && (x(p, c, o), C.push(c + w(i, a), p));
		}
	}
	if (y[h] !== g) return;
	let D = [[l[0], l[1]]];
	for (let e = v[h]; e !== T; e = v[e]) {
		let t = (e - e % 4) / 4;
		D.push([t % p + d.left, Math.floor(t / p) + d.top]);
	}
	return D.reverse();
}
function cf(e, t) {
	let n = [];
	return e.edges.forEach((e, r) => {
		let i = t.edges.get(e.id);
		i && n.push({
			id: e.id,
			index: r,
			source: e.source,
			target: e.target,
			srcArm: sd[i.ports.source],
			tgtArm: sd[i.ports.target],
			loop: e.source === e.target,
			ends: /* @__PURE__ */ new Set()
		});
	}), n;
}
function lf(e, t, n) {
	for (let r of t) {
		let t = n.get(r.id), i = t.cells.length - 1;
		for (let n of i > 0 ? [0, i] : [0]) e.inPage(t.xs[n], t.ys[n]) && (r.ends.add(t.cells[n]), e.occupy(r, t.cells[n], 15));
	}
}
function uf(e, t, n) {
	let r = n.cells.length - 1;
	for (let i = 1; i < r; i++) e.inPage(n.xs[i], n.ys[i]) && e.occupy(t, n.cells[i], rf(n, i, t));
}
function df(e, t, n = {}) {
	let r = e.grid ?? 1, i = new ef(e, t, r), a = cf(e, t), o = new Map(a.map((e) => [e.id, tf(i, Cd(t.edges.get(e.id).points, r))]));
	lf(i, a, o);
	let s = n.windows ?? wd, c = {
		routes: /* @__PURE__ */ new Map(),
		repaired: [],
		unresolved: [],
		expanded: 0
	}, l = new of();
	for (let e of a) {
		let t = o.get(e.id), r = {
			field: i,
			edge: e,
			turnPenalty: n.turnPenalty ?? 3,
			maxSearch: n.maxSearch ?? 4e5,
			maxExpanded: n.maxExpanded ?? 1e6,
			result: c,
			scratch: l
		}, a = e.loop ? t : hf(r, t, s, c);
		a === t ? e.loop && c.unresolved.push(...pf(i, e, t)) : c.repaired.push(e.id), uf(i, e, a), c.routes.set(e.id, af(a));
	}
	return c;
}
function ff(e, t, n, r, i) {
	let a = n.cells[r], o = i.has(a);
	return i.add(a), o ? [`shared`, t.id] : e.check(t, n.xs[r], n.ys[r], rf(n, r, t));
}
function pf(e, t, n) {
	let r = [], i = /* @__PURE__ */ new Set();
	for (let a = 0; a < n.cells.length; a++) {
		let o = ff(e, t, n, a, i);
		o && r.push({
			edge: t.id,
			kind: o[0],
			cell: {
				x: n.xs[a],
				y: n.ys[a]
			},
			with: o[1]
		});
	}
	return r;
}
function mf(e, t, n, { s: r, t: i, inDir: a, windows: o }) {
	let s = t.cells.length - 1, c = [t.xs[r], t.ys[r]];
	for (let l of i === s ? [s] : [i, s]) {
		let i = l === s ? e.edge.tgtArm : nf(t.xs, t.ys, l), u = {
			left: c[0],
			top: c[1],
			right: c[0],
			bottom: c[1]
		};
		for (let e = r; e <= l; e++) u = {
			left: Math.min(u.left, t.xs[e]),
			top: Math.min(u.top, t.ys[e]),
			right: Math.max(u.right, t.xs[e]),
			bottom: Math.max(u.bottom, t.ys[e])
		};
		let d = /* @__PURE__ */ new Set([...n.cells, ...t.cells.slice(l + 1)]);
		for (let n of o) {
			let r = {
				left: Math.max(0, u.left - n),
				top: Math.max(0, u.top - n),
				right: Math.min(e.field.width - 1, u.right + n),
				bottom: Math.min(e.field.height - 1, u.bottom + n)
			}, o = sf(e, c, a, {
				t: [t.xs[l], t.ys[l]],
				tOut: i,
				window: r,
				own: d
			});
			if (o) return {
				cells: o,
				end: l
			};
		}
	}
}
function hf(e, t, n, r) {
	let { field: i, edge: a } = e, o = t.cells.length - 1, s = /* @__PURE__ */ new Set(), c = t.cells.map((e, n) => ff(i, a, t, n, s));
	for (let e of [0, o]) {
		let n = c[e];
		n && r.unresolved.push({
			edge: a.id,
			kind: n[0],
			cell: {
				x: t.xs[e],
				y: t.ys[e]
			},
			with: n[1]
		});
	}
	if (!c.some((e, t) => e && t > 0 && t < o)) return t;
	let l = {
		cells: [],
		xs: [],
		ys: []
	}, u = (e, t) => {
		l.cells.push(i.index(e, t)), l.xs.push(e), l.ys.push(t);
	}, d = (e, n) => {
		for (let r = e; r <= n; r++) u(t.xs[r], t.ys[r]);
	};
	u(t.xs[0], t.ys[0]);
	let f = 0, p = !1;
	for (;;) {
		let i = f + 1;
		for (; i < o && !c[i];) i++;
		if (i >= o) {
			d(f + 1, o);
			break;
		}
		d(f + 1, i - 1);
		let s = i - 1, m = i + 1;
		for (; m < o && c[m];) m++;
		let h = l.cells.length - 1, g = h === 0 ? W(a.srcArm) : nf(l.xs, l.ys, h - 1), _ = mf(e, t, l, {
			s,
			t: m,
			inDir: g,
			windows: n
		});
		if (_ && (m = _.end), _) {
			for (let [e, t] of _.cells) u(e, t);
			p = !0;
		} else {
			d(i, m);
			for (let e = i; e < m; e++) {
				let n = c[e];
				n && r.unresolved.push({
					edge: a.id,
					kind: n[0],
					cell: {
						x: t.xs[e],
						y: t.ys[e]
					},
					with: n[1]
				});
			}
		}
		if ((f = m) >= o) break;
	}
	if (!p) return t;
	for (let e of pf(i, a, l)) e.kind === `shared` && e.with === a.id && r.unresolved.push(e);
	return l;
}
function gf(e, t = {}) {
	let n = typeof e.ascii == `object` && e.ascii !== null ? e.ascii : {}, r = (e) => t[e] ?? n[e], i = r(`maxWidth`);
	return {
		charset: r(`charset`) === `ascii` ? `ascii` : `unicode`,
		padding: r(`padding`) === `roomy` ? `roomy` : `compact`,
		maxWidth: typeof i == `number` && i >= 1 ? Math.floor(i) : void 0
	};
}
const _f = Symbol(`authored diagram option`);
function vf(e, t) {
	return e[_f]?.(t) ?? !1;
}
function yf(e) {
	if (!e.style) return e;
	let { style: t, ...n } = e, r = t.foreground?.trim(), i = t.background?.trim(), { bold: a, italic: o } = t, s = {
		...r && D(r) && { foreground: r },
		...i && D(i) && { background: i },
		...a !== void 0 && { bold: a },
		...o !== void 0 && { italic: o }
	};
	return Object.keys(s).length ? {
		...n,
		style: s
	} : n;
}
function bf(e, t) {
	let n = Array(e), r = /* @__PURE__ */ new Map();
	for (let { start: e, end: i, owner: a } of t) if (e === i) {
		let t = r.get(e);
		t ? t.push(a) : r.set(e, [a]);
	} else n.fill(a, Math.max(0, e), Math.max(0, i));
	return {
		cells: n,
		breaks: r
	};
}
var xf = class {
	spans = /* @__PURE__ */ new Map();
	checked = /* @__PURE__ */ new WeakMap();
	validate(e) {
		if (!e.style) return e;
		let t = this.checked.get(e);
		return t || (t = yf(e), this.checked.set(e, t)), t;
	}
	mark = (e, t, n, r) => {
		let i = this.spans.get(t) ?? [];
		i.push({
			start: e,
			end: e + n,
			owner: this.validate(r)
		}), this.spans.set(t, i);
	};
	rows(e) {
		return e.map((e, t) => {
			if (!e) return [];
			let n = this.spans.get(t);
			return n?.length ? Sf(e, n) : [{ text: e }];
		});
	}
};
function Sf(e, t) {
	let n = md(e), { cells: r, breaks: i } = bf(n.reduce((e, t) => e + t.width, 0), t), a = [], o = 0, s, c = 0, l = ``;
	for (let e of n) {
		let t = r[o];
		e.width ? c = 0 : t = (e.text === `​` ? i.get(o)?.[c++] : void 0) ?? (o > 0 ? s : t), l && t !== s && (a.push({
			...s,
			text: l
		}), l = ``), s = t, l += e.text, o += e.width;
	}
	return a.push({
		...s,
		text: l
	}), a;
}
var Cf = e({
	blockStandIn: () => tp,
	drawAscii: () => ep
});
function wf({ plugin: e, prepared: { config: t }, sources: n, secure: r }) {
	let i = e.configSection ?? e.id, a = t[i], o = r.has(i) ? n.slice(0, 1) : n;
	return (e) => vt(a) && Object.hasOwn(a, e) && o.some((t) => {
		let n = t?.[i];
		return vt(n) && Object.hasOwn(n, e) && n[e] === a[e];
	});
}
function Tf(e, t, n) {
	let r = e.cellLayouts.get(t);
	if (t[`@mermaid-js/core/cell-layout`] && !r) throw new l([{
		kind: `diagram`,
		name: `${t.id}/ascii`
	}]);
	let i = be(n);
	return r ? Object.defineProperty({ ...i }, ds, { value: r }) : i;
}
function Ef(e, t) {
	if (e.layoutKind !== `graph`) return;
	let n = el(t.config, e), r = (e[`@mermaid-js/core/cell-layout`] && e.layoutEngine?.default) ?? `layered`;
	r === n || r === `layered` && Cc(n) || t.warn({
		code: `ASCII_DROPPED`,
		feature: `layout`,
		message: `Text output lays out with the built-in ${r} engine; layout "${n}" is not used.`
	});
}
function ep(e, t, n, r, { analysis: i, full: a }, [o, s]) {
	let { prepared: c, plugin: l } = i, u = e.registry.ascii(l.id), d = a ?? i.full(), { ascii: f, styled: p } = r ?? {}, m = p === !0 ? new xf() : void 0, { charset: h, padding: g, maxWidth: _ } = gf(c.config, f), y = Tf(e.registry, l, g), { title: b } = i, x = Object.freeze({
		charset: h,
		padding: g,
		..._ === void 0 ? {} : { maxWidth: _ }
	}), S = s?.({
		format: `ascii`,
		styled: p,
		now: r?.now,
		ascii: {
			charset: h,
			padding: g
		}
	}), { embed: C } = e.blocks.lookup(S, () => w.idPrefix, (e) => w.warn(e)), { ctx: w, warnings: T, hooks: E } = o(e, t, n, r, i, {
		units: y,
		measurer: gd,
		width: _,
		text: {
			config: function(e, t) {
				return Object.freeze(Object.defineProperty(e, _f, { value: t }));
			}({
				...c.config,
				ascii: x
			}, wf(i)),
			...b === void 0 ? {} : { title: b },
			ast: d.ast,
			...m && { styleCells: m.mark },
			...C ? { embedText: C } : {}
		}
	}), D = w;
	Ef(l, D);
	let O = E.size === 0 ? void 0 : E.start(D, l.id), ee = v(l, u, d.model, D, O && {
		run: O,
		ast: d.ast
	}), k = ee === `` ? [] : ee.split(`
`), A = k.reduce((e, t) => Math.max(e, G(t)), 0);
	return _ !== void 0 && A > _ && w.warn({
		code: `ASCII_TOO_WIDE`,
		message: `The drawing is ${A} columns wide; ascii.maxWidth is ${_}.`
	}), {
		format: `ascii`,
		text: ee,
		...m && { styledRows: m.rows(k) },
		columns: A,
		rows: k.length,
		diagramType: c.diagramType,
		warnings: T
	};
}
function tp(e, t, n) {
	let r = `[${e}]`;
	return {
		text: r,
		columns: G(r),
		rows: 1,
		...n && { styledRows: [[{
			text: r,
			role: `label`
		}]] },
		warnings: [{
			code: `ASCII_DROPPED`,
			feature: `embed`,
			message: `Block "${t}" is a ${e}, which has no text output; it is drawn as a frame with its type.`
		}]
	};
}
async function np(e) {
	let t = e.registry.extensions();
	!e.lazy && t.some((e) => `load` in e) && (e.lazy = await Promise.resolve(nu)), e.lazy ? e.lazy.rebuild(e) : ml(e, t);
}
async function rp(e, t) {
	e.analyser.checkText(t.detected);
	let [n, r] = await Promise.all([e.registry.loadAscii(t.plugin.id), e.textBackend ?? Promise.resolve(Cf)]);
	if (e.textBackend = r, !n) throw new d(t.detected.type, `ascii`);
}
function ip(e, t, n, r = `svg`) {
	if (r === `svg` || r === `ascii`) return r;
	let i = `unknown`;
	try {
		i = e.analyser.detect(t, n).detected.type;
	} catch {}
	throw new d(i, r);
}
async function ap(e, t, n, r, i = !1, a) {
	let { analyser: o, registry: s } = e;
	e.discovery.pending && await e.discovery.settle();
	let c = ip(e, t, n, r) === `ascii`, l = o.cache.get(t, n), u;
	if (l) u = {
		analysis: l,
		full: i ? l.full() : void 0
	};
	else {
		let e = o.detectSupported(t, n, c), r = await s.load(e.detected.id);
		u = o.analysisOf(t, n, e, r, i || c);
	}
	let { analysis: d } = u, f = !c && !a && !n.options.deterministic && globalThis.document?.fonts?.size ? {} : void 0;
	return c && await rp(e, d), await (await e.blocks.load(d))?.prepare({
		root: t,
		at: 0,
		a: d,
		s: n
	}, c ? `ascii` : `svg`, f), await Promise.all([Sl(e, d, c, n), c || xl(e, n)]), f && await Promise.resolve(En).then((e) => e.default(d, f), () => void 0), u;
}
async function op(e, t, n) {
	let { analyser: r } = e;
	e.discovery.pending && await e.discovery.settle();
	let a = e.site;
	try {
		let n = r.detectSupported(t, a, !1), { detected: o, pre: s } = n, c = await e.registry.load(o.id), l = r.cache.get(t, a) ?? r.analysisOf(t, a, n, c).analysis;
		await (await e.blocks.load(l))?.prepare({
			root: t,
			at: 0,
			a: l,
			s: a
		}, void 0);
		let u = {}, d = s.frontMatter?.config;
		for (let e of [...d ? [d] : [], ...et(an(s, l.prepared.parse), pn(o, c))]) Et(u, e);
		for (let e of i) delete u[e];
		return {
			diagramType: l.prepared.diagramType,
			config: u,
			warnings: l.prepared.warnings.map(B)
		};
	} catch (t) {
		if (n?.suppressErrors) return !1;
		let r = bn(t);
		throw e.parseErrorHandler?.(r), r;
	}
}
function sp(e, t, n, r, i) {
	let { analyser: a } = e, o = a.cache.get(t, n);
	if (o) return { analysis: o };
	let s = a.detectSupported(t, n, i), c = e.registry.plugin(s.detected.id);
	if (c) return a.analysisOf(t, n, s, c, i);
	let u = new l([{
		kind: `diagram`,
		name: s.detected.id
	}]);
	if (i || !r?.placeholders) throw u;
	return {
		svg: N(u, {
			version: e.version,
			id: r.id ?? void 0
		}),
		diagramType: s.detected.type,
		width: 0,
		height: 0,
		warnings: [...e.skipped, {
			code: `PLACEHOLDER`,
			message: u.message
		}]
	};
}
function cp(e, t, n, r, i, a) {
	let { detected: o, plugin: s } = i.analysis;
	e.analyser.checkText(o);
	let c = e.registry.ascii(s.id), u = e.textBackend;
	if (!c || !u) throw new l([{
		kind: `diagram`,
		name: `${s.id}/ascii`
	}]);
	return u.drawAscii(e, t, n, r, i, [tu, a]);
}
function lp(e, t, n, r, { analysis: i, full: a }, o) {
	let { ctx: s, warnings: c, mounter: l, hooks: u } = tu(e, t, n, r, i, {
		units: ln,
		width: r?.availableWidth,
		...o
	}), d = u.size === 0 ? void 0 : u.start(s, i.plugin.id), f = u.readsAst ? a ?? i.full() : i.prepared.parse, p = e.registry.hops(i), m = d && {
		run: d,
		ast: f.lean ? void 0 : f.ast
	};
	return {
		drawn: _(i.plugin, f.model, s, m, p),
		ctx: s,
		warnings: c,
		mount: l(d)
	};
}
function up(e, t, n, r, i) {
	let a = ip(e, t, n, r?.format), o = i ?? sp(e, t, n, r, a === `ascii`);
	if (!(`analysis` in o)) return o;
	let { analysis: s } = o;
	if (a === `ascii`) return cp(e, t, n, r, o, (r) => e.blocks.of(s)?.drawText({
		root: t,
		at: 0,
		a: s,
		s: n
	}, r));
	let { drawn: c, warnings: l, mount: u } = lp(e, t, n, r, o, {
		blocks: e.blocks.of(s)?.draw({
			root: t,
			at: 0,
			a: s,
			s: n
		}, r),
		rootId: r?.id ?? void 0
	}), d = {
		...c,
		diagramType: s.prepared.diagramType,
		warnings: l
	}, f = u(d, !0);
	return f && (d.bindFunctions = f), d;
}
function dp(e, t, n, r, i) {
	let a = e.skipped.length, o = up(e, t, n, r, i);
	return a > 0 && e.skipped.splice(0, a), o;
}
function fp(e, t, n, r) {
	let { registry: i } = e;
	t.push(i.load(n).then((e) => {
		if (!e) throw new c(`UNSUPPORTED_DIAGRAM`, `Diagram type "${n}" is not supported.`);
		let t = i.layoutOf(n) ?? e.layoutEngine?.default;
		return Promise.all([t, i.layoutPart(e, t)[0]].map((e) => e && i.loadLayout(e)));
	})), r && t.push(i.loadAscii(n).then((e) => {
		if (!e) throw new d(n, `ascii`);
	}));
}
function pp(e, t) {
	for (let n of t) {
		let t = F(n);
		e.push(T(t.name)), t.dark && e.push(T(t.dark));
	}
}
async function mp(e, t) {
	let { registry: n } = e;
	e.discovery.pending && await e.discovery.settle();
	let r = [], i = t.formats?.includes(`ascii`);
	i && r.push(Promise.resolve(Cf).then((t) => void (e.textBackend = t)));
	for (let n of t.types ?? []) fp(e, r, n, i);
	for (let e of t.layouts ?? []) r.push(n.loadLayout(e));
	pp(r, t.themes ?? []);
	let a = (t.extensions ?? []).map((t) => e.lazy?.load(e, t));
	t.math ? r.push(Promise.all(a).then(() => Promise.all([...e.hooks.provided(`math`).map((e) => e.load()), ...(e.lazy?.provided(e, `math`) ?? []).map((e) => e.load())]))) : r.push(...a);
	for (let n of t.iconPacks ?? []) r.push(e.iconPacks.load(n));
	r.push(xl(e, e.site));
	try {
		await Promise.all(r);
	} catch (e) {
		throw bn(e);
	}
}
function hp(e, t) {
	let n = t - Date.now();
	if (n <= 0) return Promise.resolve(!1);
	let r;
	return Promise.race([e.then(() => !0, () => !0), new Promise((e) => r = setTimeout(() => e(!1), n))]).finally(() => clearTimeout(r));
}
function gp(e, t) {
	return e.map((e) => {
		let { package: n } = e, r = typeof n == `string` && n !== `` ? n : `(unnamed)`;
		return {
			code: `PLUGIN_SKIPPED`,
			message: `Plugin package "${r}" was skipped: ${t}`,
			package: r
		};
	});
}
var _p = class {
	register;
	clear;
	skipped = [];
	adding = /* @__PURE__ */ new Map();
	constructor(e, t) {
		this.register = e, this.clear = t;
	}
	get pending() {
		return this.adding.size > 0;
	}
	async settle() {
		for (; this.adding.size > 0;) {
			let [e, { list: t, deadline: n, limit: r }] = this.adding.entries().next().value;
			!await hp(e, n) && this.adding.delete(e) && this.skipped.push(...gp(t, `it did not finish within ${r} ms; rendering without it.`));
		}
	}
	add(e, { timeLimitMs: t = 5e3 } = {}) {
		this.clear();
		let n = this.register(e).then((e) => (this.skipped.push(...e), e), (t) => {
			let n = gp(e, `its registration failed: ${er(t)}`);
			return this.skipped.push(...n), n;
		}).finally(() => {
			this.clear(), this.adding.delete(n);
		});
		return this.adding.set(n, {
			list: e,
			deadline: Date.now() + t,
			limit: t
		}), n;
	}
};
const vp = /* @__PURE__ */ new WeakMap();
async function yp(e, t, { lazyLoad: n = !0, replace: r = !1 }, i) {
	e.analyser.invalidate();
	try {
		await e.registry.registerExternal(t, n, r, i);
	} finally {
		await np(e), e.analyser.invalidate();
	}
}
function bp(e, t, n, i, a = ``) {
	let o = new fl(e, t, i), s = new fe(), c = new ie(o, s, () => u.hooks.claims(), (e, t) => hl(u, {
		plugin: e,
		prepared: { config: t }
	}).readsAst), l = new _p(async (e) => {
		let t = await o.registerDiscovered(e);
		return await np(u), t;
	}, () => c.invalidate()), u = {
		registry: o,
		analyser: c,
		discovery: l,
		skipped: l.skipped,
		siteConfigs: s,
		iconPacks: n,
		packs: (({ load: e, ...t }) => t)(n),
		overlays: new ce(),
		layoutRunners: /* @__PURE__ */ new Map(),
		hooks: new r(),
		extensionList: [],
		site: gn(),
		parseErrorHandler: void 0,
		textBackend: void 0,
		blocks: void 0,
		fontTables: /* @__PURE__ */ new WeakMap(),
		version: a
	};
	return u.blocks = he(u, {
		loadFor: Sl,
		loadText: rp,
		drawSvg: lp,
		drawAscii: cp
	}), u;
}
function xp(e) {
	function t(t) {
		let n = t?.config;
		return vt(n) ? e.overlays.get(e.site, n) : e.site;
	}
	return {
		prepare: async function(n, r, i) {
			try {
				let { analysis: a, full: o } = await ap(e, n, t(r), r?.format, !0, i);
				return {
					...a.prepared,
					parse: o ?? a.full()
				};
			} catch (e) {
				throw bn(e);
			}
		},
		render: async function(n, r, i) {
			let a = function(e) {
				if (vt(e) && typeof e.nodeType != `number`) return e;
			}(i), o = t(a);
			try {
				let t = await ap(e, r, o, a?.format);
				return dp(e, r, o, {
					...a,
					id: n
				}, t);
			} catch (t) {
				let n = bn(t);
				throw e.parseErrorHandler?.(n), n;
			}
		},
		renderSync: function(n, r) {
			try {
				return dp(e, n, t(r), r);
			} catch (e) {
				throw bn(e);
			}
		}
	};
}
function Sp(e, t, n, r) {
	let [i, a] = pt(), o = bp(e, t, i, n, r), { registry: s, analyser: c } = o, { prepare: l, render: u, renderSync: d } = xp(o);
	function f(e) {
		o.site = gn(e), v.onInitialize(e);
	}
	let p = (e) => function(e, t) {
		let n = e.registry.fragments(), r = e.registry.registerLayouts(t);
		e.layoutRunners.clear(), (e.registry.fragments() !== n || r) && e.analyser.invalidate();
	}(o, e), m = a, { run: h, mount: g, contentLoaded: _, startOnLoad: v } = Ce({
		prepare: l,
		renderSync: d,
		siteConfig: () => o.site.config,
		onParseError: (e) => o.parseErrorHandler?.(e),
		version: o.version
	}), y = {
		get startOnLoad() {
			return v.enabled();
		},
		set startOnLoad(e) {
			v.setProp(e);
		},
		render: u,
		prepare: l,
		renderSync: d,
		preload: (e) => mp(o, e),
		parse: async function(e, t) {
			return op(o, e, t);
		},
		initialize: f,
		run: h,
		mount: g,
		contentLoaded: _,
		detectType: function(e, t) {
			try {
				return c.detect(e, o.site).detected.type;
			} catch (e) {
				throw bn(e);
			}
		},
		supportsFormat: function(e, t) {
			return s.formats(e).includes(t);
		},
		registerPlugins: (e, t = {}) => yp(o, e, t, !1),
		registerExternalDiagrams: (e, t = {}) => yp(o, e, t, !0),
		registerLayoutLoaders: p,
		registerIconPacks: m,
		setParseErrorHandler: function(e) {
			o.parseErrorHandler = e;
		},
		init: Tn(f, h),
		getRegisteredDiagramsMetadata: function() {
			return [
				`error`,
				`---`,
				...s.types()
			].map((e) => ({ id: e }));
		},
		get parseError() {
			return o.parseErrorHandler;
		},
		set parseError(e) {
			o.parseErrorHandler = e;
		}
	};
	return o.startOnLoad = v, function(e, t) {
		vp.set(e, t);
	}(y, o), y;
}
const Cp = .01;
function wp(e, t) {
	let n = t && t.width > e.width + Cp ? t.width : e.width, r = t && t.height > e.height + Cp ? t.height : e.height;
	return {
		width: n,
		height: r,
		dx: (n - e.width) / 2,
		dy: (r - e.height) / 2
	};
}
function Tp(e, t, n) {
	let r = 1 / 0;
	for (let i = 0; i < n.length; i++) {
		let a = n[i], o = n[(i + 1) % n.length], s = o.x - a.x, c = o.y - a.y, l = t.x * c - t.y * s;
		if (l === 0) continue;
		let u = a.x - e.x, d = a.y - e.y, f = (u * c - d * s) / l, p = (u * t.y - d * t.x) / l;
		f >= 0 && p >= 0 && p <= 1 && f < r && (r = f);
	}
	return r === 1 / 0 ? void 0 : {
		x: e.x + r * t.x,
		y: e.y + r * t.y
	};
}
function Ep(e, t, n) {
	let r = n.x - t.x, i = n.y - t.y, a = r * r + i * i, o = a === 0 ? 0 : Math.max(0, Math.min(1, ((e.x - t.x) * r + (e.y - t.y) * i) / a));
	return {
		x: t.x + o * r,
		y: t.y + o * i
	};
}
function em(e, t) {
	let n = e, r = 1 / 0;
	for (let i = 0; i < t.length; i++) {
		let a = Ep(e, t[i], t[(i + 1) % t.length]), o = Math.hypot(a.x - e.x, a.y - e.y);
		o < r && (r = o, n = a);
	}
	return n;
}
const tm = (e, t) => [
	{
		x: -e / 2,
		y: -t / 2
	},
	{
		x: e / 2,
		y: -t / 2
	},
	{
		x: e / 2,
		y: t / 2
	},
	{
		x: -e / 2,
		y: t / 2
	}
];
function nm(e, t, { box: n, outline: r }, i) {
	let a = {
		x: e.x - n.x,
		y: e.y - n.y
	}, o = n.width / 2, s = n.height / 2, c;
	if (Math.abs(Math.abs(a.y) - s) < i && Math.abs(a.x) <= o + i) {
		let e = a.y < 0 ? 1 : -1;
		c = Tp({
			x: a.x,
			y: -e * (s + i)
		}, {
			x: 0,
			y: e
		}, r);
	} else if (Math.abs(Math.abs(a.x) - o) < i && Math.abs(a.y) <= s + i) {
		let e = a.x < 0 ? 1 : -1;
		c = Tp({
			x: -e * (o + i),
			y: a.y
		}, {
			x: e,
			y: 0
		}, r);
	} else if (Math.abs(a.x) < o && Math.abs(a.y) < s) {
		let n = t ? {
			x: t.x - e.x,
			y: t.y - e.y
		} : {
			x: 0,
			y: 0
		}, i = Math.hypot(n.x, n.y);
		i > 0 && (c = Tp(a, {
			x: n.x / i,
			y: n.y / i
		}, r));
	} else return e;
	return c ??= em(a, r), {
		...e,
		x: c.x + n.x,
		y: c.y + n.y
	};
}
function rm(e, t) {
	return Math.abs(e.x - t.x) + e.width / 2 <= t.width / 2 && Math.abs(e.y - t.y) + e.height / 2 <= t.height / 2;
}
function im(e, t, n) {
	let r = e.box, i = [
		[r.y - r.height / 2 - (t.y - t.height / 2), {
			x: 0,
			y: -1
		}],
		[t.x + t.width / 2 - (r.x + r.width / 2), {
			x: 1,
			y: 0
		}],
		[t.y + t.height / 2 - (r.y + r.height / 2), {
			x: 0,
			y: 1
		}],
		[r.x - r.width / 2 - (t.x - t.width / 2), {
			x: -1,
			y: 0
		}]
	], [a, o] = i[0];
	for (let [e, t] of i) e < a && ([a, o] = [e, t]);
	let s = o.x === 0 ? `v` : `h`, c = nm({
		x: r.x + o.x * r.width / 2,
		y: r.y + o.y * r.height / 2,
		axis: s
	}, void 0, e, n), l = {
		x: o.x === 0 ? c.x : t.x + o.x * t.width / 2,
		y: o.y === 0 ? c.y : t.y + o.y * t.height / 2,
		axis: s
	};
	return [{
		...c,
		axis: s
	}, l];
}
const am = [
	`row`,
	`column`,
	`horizontalAlign`,
	`verticalAlign`
];
function om(e, t) {
	if (t) for (let n of am) n in t && ((e.placement ??= {})[n] = t[n]);
}
function sm(e, t, n = !0) {
	return n ? {
		x: e.x + t.width / 2,
		y: e.y + t.height / 2
	} : {
		x: e.x,
		y: e.y
	};
}
function cm(e, t, n, r) {
	let i = {
		id: e.id,
		width: e.w,
		height: e.h,
		shape: e.shape
	};
	return e.parent !== void 0 && (i.parent = e.parent), n !== void 0 && (i.pin = sm(n, i)), t !== void 0 && (i.span = t), om(i, r), i;
}
const lm = (e) => Number.isInteger(e) && Math.abs(e) <= 1e9;
function um(e) {
	let t = Object(e);
	return t.x === void 0 && t.y === void 0 ? {} : lm(t.x) && lm(t.y) ? { values: {
		x: t.x,
		y: t.y
	} } : { problem: `x and y must both be integers from -1e9 to 1e9` };
}
function dm(e, t, n, r = (e) => [e]) {
	let i = t.tala?.pins;
	if (i === void 0 || e.grid !== void 0) return e;
	if (typeof i != `object` || !i || Array.isArray(i)) return n({
		code: `PIN_INVALID`,
		message: `tala.pins must be a map of { x, y }.`
	}), e;
	let a = new Map(e.nodes.map((e) => [e.id, e])), o = /* @__PURE__ */ new Map();
	for (let [e, t] of Object.entries(i)) {
		let i = r(e).map((e) => a.get(e)).find(Boolean), { values: s } = um(t);
		i === void 0 ? n({
			code: `PIN_UNKNOWN_NODE`,
			message: `tala.pins names "${e}", which is not a node.`
		}) : s === void 0 ? n({
			code: `PIN_INVALID`,
			message: `tala.pins "${e}" needs integer x and y.`
		}) : i.pin === void 0 && o.set(i, sm(s, i));
	}
	return o.size === 0 ? e : {
		...e,
		nodes: e.nodes.map((e) => o.has(e) ? {
			...e,
			pin: o.get(e)
		} : e)
	};
}
var fm = class {
	x0 = 1 / 0;
	y0 = 1 / 0;
	x1 = -1 / 0;
	y1 = -1 / 0;
	add(e) {
		this.x0 = Math.min(this.x0, e.x), this.y0 = Math.min(this.y0, e.y), this.x1 = Math.max(this.x1, e.x + e.width), this.y1 = Math.max(this.y1, e.y + e.height);
	}
	rect() {
		return {
			x: this.x0,
			y: this.y0,
			width: this.x1 - this.x0,
			height: this.y1 - this.y0
		};
	}
};
function pm(e) {
	if (e.length === 0) return {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
	let t = new fm();
	for (let n of e) t.add(n);
	return t.rect();
}
const mm = (e) => e === `LR` || e === `RL`;
function hm(e, t, n, r = 0) {
	let i = e.builder, a = (t, r) => {
		let a = n(`${t}Spacing`);
		return a === void 0 ? i.spacing[t] : lt(e, a, r, i.minSpacing[t]);
	}, o = (e, t) => {
		let n = a(`node`, t), o = a(`rank`, e);
		return {
			node: n,
			rank: r > 0 ? Math.max(o, r) : o,
			edge: i.spacing.edge
		};
	}, s = mm(t) ? `x` : `y`, c = o(s, s === `x` ? `y` : `x`), l = o(`y`, `x`);
	return l.node !== c.node || l.rank !== c.rank ? {
		spacing: c,
		turnedSpacing: l
	} : { spacing: c };
}
function gm(e, t, n = 0) {
	return {
		top: t ? e.titlePad + n : e.groupPad,
		right: e.groupPad,
		bottom: e.groupPad,
		left: e.groupPad
	};
}
function _m(e, t, n, r, i, a = 1) {
	let o = {
		id: t,
		source: n,
		target: r,
		minLen: a
	};
	return i && i.width > 0 && (o.label = {
		width: i.width + e.labelPatch.x,
		height: i.height + e.labelPatch.y
	}), o;
}
const vm = {
	code: `MARKDOWN_NOT_READ`,
	message: "Markdown is read only in \"`…`\" or with markdownAlwaysOn: true."
}, ym = {
	code: `HTML_NOT_RENDERED`,
	message: `HTML in labels is not rendered without an HTML labels extension (for <img>, set imageLabels: true): tags are shown as written.`
}, bm = /\$\$[\s\S]*?\$\$|`[^`]*`|(?<!\w)(\*\*?|__?)[^\s*_][^\n]*?(?<![\s*_])\1(?!\.?\w)/g, xm = (e) => (e.includes(`*`) || e.includes(`_`)) && (e.match(bm)?.some((e) => e > `%` && e < "`") ?? !1), Sm = /<br\s*\/?>/iy, Cm = /<br\s*\/?>|[\r\n]/i, wm = /[\r\n]/, Tm = /\w/, Em = /^(?:mailto:\S|[^:/?#\s]+:\/\/)|[./#]/i;
function eh(e, t, n) {
	if (n !== `$` || e[t + 1] !== `$`) return -1;
	let r = e.indexOf(`$$`, t + 2);
	return r >= 0 ? r + 2 : -1;
}
function th(e, t, n) {
	if (n !== "`") return -1;
	let r = e.indexOf("`", t + 1);
	return r > t + 1 && !Cm.test(e.slice(t + 1, r)) ? r + 1 : -1;
}
function nh(e, t, n) {
	return n === `\r` ? t + (e[t + 1] === `
` ? 2 : 1) : n === `<` ? (Sm.lastIndex = t, Sm.test(e) ? Sm.lastIndex : -1) : -1;
}
function rh(e) {
	let t = ``;
	for (let n = 0; n < e.length;) {
		let r = e[n];
		if (r === `\\` && de.test(e[n + 1] ?? ``)) {
			t += r + e[n + 1], n += 2;
			continue;
		}
		let i = th(e, n, r);
		if (i > 0) {
			t += e.slice(n, i), n = i;
			continue;
		}
		let a = eh(e, n, r);
		if (a > 0) {
			t += wm.test(e.slice(n, a)) ? `
` : `.`, n = a;
			continue;
		}
		let o = nh(e, n, r);
		o > 0 ? (t += `
`, n = o) : (t += r, n++);
	}
	return t;
}
function ih(e, t, n, r, i) {
	let a = Tt(e, t, n);
	if (!a) return t;
	let o = e[t - 1] === `!` && !r, s = o ? e[t - 2] : e[t - 1], c = s !== void 0 && Tm.test(s), l = o ? i : a[0].trim() !== ``;
	return !c && l && Em.test(a[1]) ? -1 : a[3] - 1;
}
const ah = (e, t) => {
	let n = e.indexOf("`", t + 1);
	return n > t + 1 ? n : t;
};
function oh(e, t) {
	if (!e.includes(`](`)) return !1;
	let n = {}, r = -1;
	for (let i = 0; i < e.length; i++) {
		let a = e[i];
		if (a === `\\` && de.test(e[i + 1] ?? ``)) r = ++i;
		else if (a === "`") i = ah(e, i);
		else if (a === `[`) {
			let a = ih(e, i, n, r === i - 1, t);
			if (a < 0) return !0;
			i = a;
		}
	}
	return !1;
}
const sh = (e, t) => e.includes(`](`) && rh(e).split(`
`).some((e) => oh(e, t)), ch = (e, t) => xm(e) || sh(e, t), lh = new Set(`blockquote button code dd div dl dt font form h1 h2 h3 h4 h5 h6 header hr iframe input kbd label li main mark nav ol p pre script section small span style svg table tbody td th thead tr ul`.split(` `)), uh = /\$\$[\s\S]*?\$\$|`[^`\r\n]*`|(?<!<)<(\/?)([a-z][a-z0-9]*)(?=[\s/>])([^<>]*)>/gi, dh = /\\[!-/:-@[-`{-~]|\$\$[\s\S]*?\$\$|`[^`\r\n]*`|(?<!<)<(\/?)([a-z][a-z0-9]*)(?=[\s/>])([^<>]*)>/gi;
function fh(e, t, n) {
	let r = e[t];
	if (r === `\\` && de.test(e[t + 1] ?? ``)) return [e.slice(t, t + 2), t + 2];
	if (r === "`") {
		let n = ah(e, t);
		return [e.slice(t, n + 1), n + 1];
	}
	if (r === `$`) {
		let n = eh(e, t, r);
		return n > 0 ? [e.slice(t, n), n] : void 0;
	}
	if (r === `[`) {
		let r = Tt(e, t, n);
		return r ? [r[0], r[3]] : void 0;
	}
}
function ph(e) {
	if (!e.includes(`](`)) return e;
	let t = {}, n = ``;
	for (let r = 0; r < e.length;) {
		let i = fh(e, r, t);
		i ? (n += i[0], r = i[1]) : n += e[r++];
	}
	return n;
}
const mh = (e) => e.split(`
`).map(ph).join(`
`);
function hh(e, t, n) {
	if (!e.includes(`<`) || !e.includes(`>`)) return !1;
	let r = t && e.includes(`](`) ? mh(e) : e, i = t ? dh : uh;
	i.lastIndex = 0;
	for (let e = i.exec(r); e; e = i.exec(r)) {
		let t = e[2];
		if (t === void 0) continue;
		let r = t.toLowerCase();
		if (!(r === `img` ? n : !lh.has(r)) && (e[1] || e[3] !== `` || t === r || t === t.toUpperCase())) return !0;
	}
	return !1;
}
function gh(e, t, n) {
	let r = bt(e, t, n.config), i = n.config.imageLabels === !0, a = n.inline?.warn ?? n.warn;
	return r.markup === `plain` && ch(r.text, i) && a(vm), !n.inline?.boxer && !n.inline?.link?.ascii && hh(r.text, r.markup === `markdown`, i) && a(ym), r;
}
const _h = (e) => e && {
	...e,
	extract: () => void 0,
	image: void 0,
	link: void 0
};
function vh(e, t, n, r) {
	e.open(t, r === void 0 ? void 0 : { id: r }), e.text(n), e.close();
}
function yh(e, t, n) {
	let { theme: r } = t, i = () => t.idPrefix ?? `mermaid`, a = n.viewBox, o = (e) => Math.max(1, Math.ceil(e)), s = `width` in a ? [
		a.x ?? 0,
		a.y ?? 0,
		o(a.width),
		o(a.height)
	] : a, c = s[2], l = r.autoDeclarations(), u = !!n.reducedMotion, d = l || u ? te(i()) : void 0, { maxWidth: f } = n, p = n.title?.trim(), m = n.desc?.trim(), h = n.name.indexOf(` `);
	e.open(`svg`, {
		xmlns: `http://www.w3.org/2000/svg`,
		id: t.rootId,
		class: `mermaid mermaid-${n.name}`,
		viewBox: s,
		width: f ? `100%` : c,
		height: f ? void 0 : s[3],
		role: `img`,
		"aria-roledescription": n.roleDescription ?? (h < 0 ? n.name : n.name.slice(0, h)),
		"aria-labelledby": p ? `${i()}-title` : void 0,
		"aria-describedby": m ? `${i()}-desc` : void 0,
		"data-mermaid-version": t.version ?? `13`,
		"data-p": d,
		style: ne(f ? { "max-width": A(c) } : {}, r.rootStyleText()),
		...n.attrs
	}), function(e, t, n, r) {
		r && (t ? e.styleSheet(re(r, t.light, t.dark, n)) : n && e.styleSheet(M(r)));
	}(e, l, u, d), p && vh(e, `title`, p, `${i()}-title`), m && vh(e, `desc`, m, `${i()}-desc`);
}
function bh(e) {
	let t = ``;
	for (let n of e) {
		let e = n.replace(/[^\w-]/g, ``);
		e && (t += ` ` + e);
	}
	return t;
}
const xh = (e) => e.includes(`clickable`) ? `pointer` : void 0, Sh = (e) => f(e), Ch = (e) => e.x + e.width / 2, wh = (e) => e.y + e.height / 2;
function Th(e, t = `order`) {
	let n = e.palette(`borderColorArray`), r = e.palette(`bkgColorArray`);
	return (e) => {
		if (n.length === 0) return;
		let i = e % n.length;
		return {
			id: `color-${i}`,
			stroke: n[i],
			fill: r.length > 0 ? r[(t === `slot` ? i : e) % r.length] : void 0
		};
	};
}
const Eh = z([]);
function eg(e, t, n = []) {
	let r = /* @__PURE__ */ new Map(), i = n.length > 0, a = e.size > 0, o = (t, n) => {
		let r = e.get(n);
		if (r) for (let e of yt(r)) t.push(e.trim());
	};
	return (e, s) => {
		let c = s !== void 0 && s.length > 0;
		if (!i && !c && (!a || e.length === 0)) return Eh;
		let l = [];
		if (i) for (let e of n) o(l, e);
		if (a) for (let t of e) o(l, t);
		if (c) for (let e of yt(s)) l.push(e.trim());
		if (l.length === 0) return Eh;
		let u = l.join(`;`), d = r.get(u);
		return d || r.set(u, d = z(l, t, !0)), d;
	};
}
function tg(e, t) {
	return !t.animate && t.animation === void 0 ? !1 : (e.leaf(`animate`, {
		attributeName: `stroke-dashoffset`,
		from: 900,
		to: 0,
		dur: t.animation === `slow` ? 50 : 20,
		repeatCount: `indefinite`
	}), !0);
}
function ng(e, t, n, r, i) {
	let a = e?.trim();
	if (!a) return;
	let o = {
		family: r.theme.value(`fontFamily`),
		size: i,
		weight: 400
	}, s = gh(a, void 0, r);
	return rg(St(s.text, o, 1 / 0, r.measurer, {
		...s,
		inline: _h(r.inline)
	}), t, n);
}
function rg(e, t, n) {
	return {
		label: e,
		x: t / 2,
		y: e.height / 2 - n - e.baseline
	};
}
function ig(e, t, n) {
	if (!t) return {
		width: e.width,
		height: e.height
	};
	let r = t.label.width / 2, i = Math.floor(Math.min(0, t.x - r - n)), a = Math.floor(Math.min(0, t.y - t.label.height / 2 - n));
	return [
		i,
		a,
		Math.ceil(Math.max(Math.max(1, Math.ceil(e.width)), t.x + r + n)) - i,
		Math.max(1, Math.ceil(e.height)) - a
	];
}
const ag = /* @__PURE__ */ new Set([
	`basis`,
	`bumpX`,
	`bumpY`,
	`cardinal`,
	`catmullRom`,
	`monotoneX`,
	`monotoneY`,
	`natural`
]), og = (e) => e === `step` || e === `stepBefore` || e === `stepAfter`, sg = `rounded`;
function cg(e, t) {
	return e === void 0 || ag.has(e) ? `curved` : e === `linear` || e === `rounded` || og(e) ? e : (t?.({
		code: `CURVE_UNKNOWN`,
		message: `Unknown curve "${e}": edges are drawn with the default curve (curve: ${sg})`
	}), sg);
}
function lg(e, t, n) {
	let r = function(e) {
		let t = /* @__PURE__ */ new Set();
		return (n) => cg(n, (r) => {
			n === void 0 || t.has(n) || (t.add(n), e(r));
		});
	}(n);
	return (...n) => {
		let i = n.find((e) => e !== void 0) ?? e;
		return i === void 0 ? t : r(i);
	};
}
function ug(e) {
	return e === `linear` ? `straight` : e === `curved` ? `curved` : `stepped`;
}
const dg = (e, t) => Math.max(.25, Math.min(.5, 4 * Math.abs(t) / (Math.abs(e) || 1)));
function fg(e, t, n, r, i) {
	let a = Math.sign(n - t), o = Math.min(12, Math.max(0, Math.abs(n - t) - r - i) / 4);
	return e === `stepBefore` ? t + a * (r + o) : e === `stepAfter` ? n - a * (i + o) : (t + n) / 2;
}
function pg(e, t, n, r) {
	if (e === `step` || t.length !== 4) return t;
	let [i, a, o, s] = t, c = (e, t) => Math.abs(e - t) < .01, l = (e, t, i) => {
		let a = Math.sign(i - t);
		return a !== 0 && a * (e - (t + a * n)) > 0 && a * (i - a * r - e) > 0;
	};
	if (c(i.x, a.x) && c(a.y, o.y) && c(o.x, s.x)) {
		if (!l(a.y, i.y, s.y)) return t;
		let c = fg(e, i.y, s.y, n, r);
		return [
			i,
			{
				...a,
				y: c
			},
			{
				...o,
				y: c
			},
			s
		];
	}
	if (c(i.y, a.y) && c(a.x, o.x) && c(o.y, s.y)) {
		if (!l(a.x, i.x, s.x)) return t;
		let c = fg(e, i.x, s.x, n, r);
		return [
			i,
			{
				...a,
				x: c
			},
			{
				...o,
				x: c
			},
			s
		];
	}
	return t;
}
const mg = (e, t, n, r) => Math.abs(e - n) < .01 && Math.abs(t - r) < .01;
var hg = class {
	kind;
	p;
	last = 0;
	ux = 0;
	uy = 0;
	linear;
	constructor(e, t, n, r) {
		if (this.kind = e, this.linear = e === `linear`, og(e)) {
			let i = pg(e, t, n, r);
			this.p = [];
			for (let [e, t] of i.entries()) this.step(t, e === 1 ? n : 0, e === i.length - 1 ? r : 0), this.p.push(t);
		} else this.p = t;
		this.last = this.p.length - 1;
	}
	step(e, t, n) {
		let r = this.p.length - 1;
		if (r < 0) return;
		let i = this.x(r), a = this.y(r);
		if (!(Math.abs(e.x - i) >= .01 && Math.abs(e.y - a) >= .01)) return;
		if (e.axis !== `h`) {
			let r = fg(this.kind, a, e.y, t, n);
			this.turn(i, r, i, a, e), this.turn(e.x, r, i, a, e);
			return;
		}
		let o = fg(this.kind, i, e.x, t, n);
		this.turn(o, a, i, a, e), this.turn(o, e.y, i, a, e);
	}
	turn(e, t, n, r, i) {
		mg(e, t, n, r) || mg(e, t, i.x, i.y) || this.p.push({
			x: e,
			y: t,
			axis: i.axis
		});
	}
	x(e) {
		return this.p[e].x;
	}
	y(e) {
		return this.p[e].y;
	}
	axis(e) {
		return +(this.p[e]?.axis === `h`);
	}
	move(e, t, n) {
		this.p[e] = {
			x: t,
			y: n,
			axis: this.p[e].axis
		};
	}
	aligned(e) {
		return Math.abs(this.x(e) - this.x(e - 1)) < .01 || Math.abs(this.y(e) - this.y(e - 1)) < .01;
	}
	straight(e) {
		return this.linear || this.kind === `rounded` || this.aligned(e);
	}
	unit(e, t, n) {
		if (!this.straight(Math.max(e, t))) {
			this.ux = n === 0 ? 0 : Math.sign(this.x(t) - this.x(e)) || 1, this.uy = n === 0 ? Math.sign(this.y(t) - this.y(e)) || 1 : 0;
			return;
		}
		let r = this.x(t) - this.x(e), i = this.y(t) - this.y(e), a = Math.hypot(r, i) || 1;
		this.ux = r / a, this.uy = i / a;
	}
	length(e) {
		return Math.abs(this.x(e) - this.x(e - 1)) + Math.abs(this.y(e) - this.y(e - 1));
	}
	turns(e) {
		return !this.linear && e > 0 && e < this.last && this.aligned(e) && this.aligned(e + 1) && this.length(e) >= .01 && this.length(e + 1) >= .01 && Math.abs(this.x(e) - this.x(e - 1)) < .01 != Math.abs(this.x(e + 1) - this.x(e)) < .01;
	}
	midRun(e) {
		if (e >= this.last || !this.aligned(e) || !this.aligned(e + 1)) return !1;
		let t = this.x(e), n = this.y(e);
		return (t - this.x(e - 1)) * (this.x(e + 1) - t) + (n - this.y(e - 1)) * (this.y(e + 1) - n) > 0;
	}
	along(e, t, n) {
		return Math.abs(this.x(e) - this.x(e - 1)) * Math.abs(t) + Math.abs(this.y(e) - this.y(e - 1)) * Math.abs(n);
	}
	insert(e, t, n) {
		this.p.splice(e, 0, {
			x: t,
			y: n,
			axis: this.p[e].axis
		}), this.last++;
	}
};
const gg = (e) => Math.min(6, e / 4);
function _g(e, t, n, r, i, a) {
	return yg(e, [...t], n, r, i, a);
}
function vg(e, t, n, r, i, a) {
	let o = t.curve ?? (n.source === n.target ? `rounded` : n.curve);
	return a ? yg(e, a, o, r, i, t.radius) : _g(e, t.points, o, r, i, t.radius);
}
function yg(e, t, n, r, i, a) {
	let o = new hg(n, t, r, i), s = o.last;
	o.unit(0, 1, o.axis(1));
	let c = o.ux, l = o.uy;
	o.unit(s - 1, s, o.axis(s));
	let u = o.ux, d = o.uy, f = o.x(0), p = o.y(0), m = o.x(s), h = o.y(s);
	o.move(0, f + c * r, p + l * r), o.move(s, m - u * i, h - d * i);
	let g = i > 0 && (!o.straight(s) || o.turns(s - 1)) ? gg(o.along(s, u, d)) : 0, _ = r > 0 && (!o.straight(1) || o.turns(1)) ? gg(o.along(1, c, l)) : 0;
	return g >= 1 && (o.insert(s, o.x(s) - u * g, o.y(s) - d * g), s++), _ >= 1 && (o.insert(1, o.x(0) + c * _, o.y(0) + l * _), s++), {
		d: xg(e, o, n, a),
		sx: f,
		sy: p,
		sdx: -c,
		sdy: -l,
		ex: m,
		ey: h,
		edx: u,
		edy: d
	};
}
var bg = class {
	r;
	kind;
	b;
	atX;
	atY;
	stepped;
	constructor(e, t, n) {
		this.r = t, this.kind = n, this.stepped = og(n), this.atX = t.x(0), this.atY = t.y(0), this.b = e.path().moveTo(this.atX, this.atY);
	}
	lineTo(e, t) {
		mg(e, t, this.atX, this.atY) || (this.b.lineTo(e, t), this.atX = e, this.atY = t);
	}
	sweep(e) {
		let { atX: t, atY: n } = this, r = this.r.x(e), i = this.r.y(e), a = this.r.axis(e) === 0, o = a ? i - n : r - t, s = Math.abs(o) * dg(a ? r - t : i - n, o), c = a ? 0 : Math.sign(o) * s, l = a ? Math.sign(o) * s : 0;
		this.b.curveTo(t + c, n + l, r - c, i - l, r, i), this.atX = r, this.atY = i;
	}
	corner(e, t = 5) {
		let { r: n, kind: r } = this, i = n.x(e), a = n.y(e), o = n.turns(e - 1) ? n.length(e) / 2 : n.length(e), s = n.turns(e + 1) ? n.length(e + 1) / 2 : n.length(e + 1);
		if (r === `rounded` && (o = s = Math.min(t, o, s)), this.stepped || !o) {
			this.lineTo(i, a);
			return;
		}
		n.unit(e - 1, e, n.axis(e));
		let c = n.ux, l = n.uy;
		n.unit(e, e + 1, n.axis(e + 1));
		let u = n.ux, d = n.uy;
		this.lineTo(i - c * o, a - l * o);
		let f = i + u * s, p = a + d * s;
		this.atX = f, this.atY = p, r === `rounded` ? this.b.arcTo(o, o, 0, !1, c * d - l * u > 0, f, p) : this.b.curveTo(i - c * o * .38, a - l * o * .38, i + u * s * .38, a + d * s * .38, f, p);
	}
	done() {
		return this.b.done();
	}
};
function xg(e, t, n, r) {
	let i = new bg(e, t, n);
	for (let e = 1; e <= t.last; e++) t.straight(e) ? t.turns(e) ? i.corner(e, r) : t.midRun(e) || i.lineTo(t.x(e), t.y(e)) : i.sweep(e);
	return i.done();
}
function Sg(e, t, n, r, i) {
	if (t.lines.every((e) => e.every((e) => e.kind !== `box` && !e.text.trim()))) return;
	let { fill: a, stroke: o, text: s, patch: c } = i, l = t.width + c.x, u = t.height + c.y;
	e.open(`g`, {
		class: `edgeLabel`,
		"data-id": r
	}), e.outline(`label`, `rect`, {
		x: n.x - l / 2,
		y: n.y - u / 2,
		width: l,
		height: u,
		rx: 6,
		fill: a,
		stroke: o,
		"stroke-width": 1
	}), e.label(t, n.x, n.y, s), e.close();
}
function Cg(e) {
	let t = e.text, n = t[`font-weight`];
	return (n === `bold` || n === `bolder` || Number(n) >= 600 ? L.Bold : 0) | (t[`font-style`] === `italic` ? L.Italic : 0);
}
function wg(e, t) {
	let n = st(e.text[`font-size`], t.size);
	return [n !== void 0 && n > 0 && n < 1e3 ? {
		...t,
		size: n
	} : t, Cg(e)];
}
const Tg = /^\s*agentflow(?:-beta)?(?=\s|;|$)/, Eg = (e) => Tg.test(e), K = {
	EOF: 0,
	Newline: 1,
	Comment: 2,
	Directive: 3,
	Space: 4,
	Error: 5
};
function e_(e, t) {
	return e.source.slice(e.start[t] ?? 0, e.end[t] ?? 0);
}
var t_ = class {
	kind;
	start;
	end;
	n = 0;
	constructor(e = 16) {
		let t = Math.max(4, e | 0);
		this.kind = new Uint16Array(t), this.start = new Uint32Array(t), this.end = new Uint32Array(t);
	}
	push(e, t, n) {
		this.n === this.kind.length && this.grow(), this.kind[this.n] = e, this.start[this.n] = t, this.end[this.n] = n, this.n++;
	}
	finish(e) {
		this.push(K.EOF, e.length, e.length);
		let t = this.n;
		return {
			kind: this.kind.slice(0, t),
			start: this.start.slice(0, t),
			end: this.end.slice(0, t),
			source: e,
			length: t
		};
	}
	grow() {
		let e = this.kind.length * 2, t = new Uint16Array(e);
		t.set(this.kind), this.kind = t;
		let n = new Uint32Array(e);
		n.set(this.start), this.start = n;
		let r = new Uint32Array(e);
		r.set(this.end), this.end = r;
	}
};
function n_(...e) {
	let t = /* @__PURE__ */ new Uint8Array(128);
	for (let [n, r] of e) for (let e = 0; e < r.length; e++) {
		let i = r.charCodeAt(e);
		if (i > 127) throw RangeError(`charTable: non-ASCII character ${r[e]}`);
		t[i] = (t[i] ?? 0) | n;
	}
	return t;
}
function r_(e, t, n) {
	return t < 128 && ((e[t] ?? 0) & n) !== 0;
}
function i_(e) {
	return e === 10 || e === 13 || e === 8232 || e === 8233;
}
function a_(e) {
	return x(e) || e >= 65 && e <= 70 || e >= 97 && e <= 102;
}
const o_ = function(e) {
	let t = e.split(` `), n = new Uint16Array(t.length), r = 0;
	for (let e = 0; e < t.length; e += 2) {
		let i = r + parseInt(t[e] ?? ``, 36);
		r = i + parseInt(t[e + 1] ?? ``, 36), n[e] = i, n[e + 1] = r;
	}
	return n;
}(`4q 0 b 0 5 0 6 m 2 u 2 cp 5 b f 4 8 0 2 0 3m 4 2 1 3 3 9 0 2 2 2 0 2 j 2 2a 2 3u 9 4d a 11 3 0 8 12 21 q 6 2 1a 16 10 1 2 2q 2 0 g 1 8 1 b 2 3 0 h 0 2 t u 2g c 0 p w a 1 5 0 6 l 5 0 a 0 4 0 o o 20 0 2 a 2g 1h 4 0 j 0 8 9 g 6 2 6 6 7 3 1 3 l 2 6 2 0 4 3 4 0 h 0 e 1 2 2 f 1 k 5 5 1 3 l 2 6 2 1 2 1 2 1 w 3 2 0 k 2 h 8 2 2 2 l 2 6 2 1 2 4 4 0 j 0 g 1 10 7 3 1 3 l 2 6 2 1 2 4 4 0 v 1 2 2 g 0 i 0 2 5 4 2 2 3 4 1 2 0 2 1 4 1 4 2 4 b n 0 1h 7 2 2 2 m 2 9 2 4 4 0 r 1 7 1 10 7 2 2 2 m 2 9 2 4 4 0 x 0 2 1 g 1 j 7 2 2 2 14 3 0 h 0 i 1 p 5 6 h 4 n 2 8 2 0 3 6 1n 1b 2 1 d 6 1n 1 2 0 3 1 2 0 3 0 7 3 2 6 2 2 2 0 2 0 3 1 2 3 2 1 a 0 3 4 2 0 m 3 x 0 1s 7 2 z s 4 38 16 l 0 h 5 5 3 4 0 4 1 8 2 5 c d 0 i 11 2 0 6 0 3 16 2 98 2 3 3 6 2 0 2 3 3 14 2 3 3 w 2 3 3 6 2 0 2 3 3 e 2 1k 2 3 3 1u 12 f h 2c d h7 3 g 2 p 6 22 m c 2 3 f h f h f c 2 2 g 1f 10 0 5 0 1w 2f 9 14 2 0 6 1x b s 1g t 3 4 c 17 m 6 1l m a 1g 2b 0 2m 1a i 6 1k t e 1 b 17 r z 16 2 b z 30 3 2 3 4 1 a 5b 1t 7p 3 5 3 11 3 5 3 7 2 0 2 0 2 0 2 u 3 1g 2 6 2 0 4 2 2 6 4 3 3 5 5 c 6 2 2 6 39 0 e 0 h c 2u 0 5 0 3 9 2 0 4 4 7 0 2 0 2 0 2 3 2 a 3 3 6 4 5 0 1h 1 22k 1a 2 1a 2 3o 7 3 4 1 d 11 2 0 6 0 3 1j 8 0 h m a 6 2 6 2 6 2 6 2 6 2 6 2 6 2 6 29 0 d2 1 17 4 6 1 5 2d 7 2 2 2h 2 3 6 14 4 2l i q 1i f e9 52t 23 g5o 1g wc 1w 19 3 7g 4 f b 1 l 1a h o 9 1x 1e 8 3 2u 3 3 2 3 d a 26 9 2 2 2 3 2 m u 1f f 1d 1r 5 4 0 f r b m q s 8 1a t 0 1d 14 o 2 2 7 l m 4 0 6 1b 2 0 4 1 3 4 3 0 2 0 p 2 3 a 8 2 d 5 3 5 3 5 a 6 2 6 42 y u 8mb d m 5 1c 6it a5 3 2x 13 6 d 4 6 0 2 9 2 c 2 4 2 0 2 1 2 1 2 2z y a2 j 1r 3 1h 15 b 39 4 2 3q 11 p 7 p c 2g 4 5 3 5 3 5 3 2`);
function s_(e) {
	if (!(e >= 170 && e <= 65500)) return !1;
	let t = 0, n = (o_.length >> 1) - 1;
	for (; t <= n;) {
		let r = t + n >> 1;
		if (e < (o_[r * 2] ?? 0)) n = r - 1;
		else if (e > (o_[r * 2 + 1] ?? 0)) t = r + 1;
		else return !0;
	}
	return !1;
}
function c_(e, t) {
	let n = e.charCodeAt(t);
	if (n < 55296 || n > 56319) return t + 1;
	let r = e.charCodeAt(t + 1);
	return r >= 56320 && r <= 57343 ? t + 2 : t + 1;
}
function l_(e, t, n) {
	if (!e.startsWith(`mermaid`, t) || !b(e.charCodeAt(t + 7))) return -1;
	let r = n - 1;
	for (; r > t + 7 && b(e.charCodeAt(r));) r--;
	if (e.charCodeAt(r) !== 123) return -1;
	let i = t + 7;
	for (; i < r && b(e.charCodeAt(i));) i++;
	return i === r ? -1 : r;
}
function u_(e, t, n, r = b) {
	let i = !1, a = -1, o = !1;
	for (let s = t; s < n; s++) {
		let t = e.charCodeAt(s);
		t === 34 && (i = !i), r(t) || (a = t, o = i);
	}
	return a === 123 && !o;
}
function d_(e, t, n, r) {
	let i = 1;
	for (let a = t; a < n;) {
		let t = a;
		for (; t < n && e.charCodeAt(t) !== 10 && e.charCodeAt(t) !== 13;) t++;
		let o = a;
		for (; o < t && b(e.charCodeAt(o));) o++;
		if (e.charCodeAt(o) === 125 && --i === 0) return a;
		u_(e, o, t, r) && i++, a = t + (e.charCodeAt(t) === 13 && e.charCodeAt(t + 1) === 10 ? 2 : 1);
	}
	return -1;
}
var f_ = class {
	byKind = /* @__PURE__ */ new Map();
	groups;
	constructor(e) {
		this.groups = e.map(([e]) => e), e.forEach(([, e], t) => {
			for (let n of e) this.byKind.has(n) || this.byKind.set(n, t);
		});
	}
	names(e) {
		let t = /* @__PURE__ */ new Set();
		for (let n of e) {
			let e = this.byKind.get(n);
			e !== void 0 && t.add(e);
		}
		return [...t].sort((e, t) => e - t).slice(0, 5).map((e) => this.groups[e] ?? ``);
	}
	name(e) {
		let t = this.byKind.get(e);
		return t === void 0 ? `unexpected text` : this.groups[t] ?? ``;
	}
};
function q(...e) {
	let t = new Uint8Array(Math.max(0, ...e) + 1);
	for (let n of e) t[n] = 1;
	return t;
}
function J(e, t) {
	return e[t] === 1;
}
const p_ = q(K.Comment, K.Directive, K.Space);
var m_ = class {
	tokens;
	trivia;
	pos;
	constructor(e, t = p_) {
		this.tokens = e, this.trivia = t, this.pos = this.skip(0);
	}
	skip(e) {
		let t = this.tokens.length - 1;
		for (; e < t && this.trivia[this.tokens.kind[e] ?? 0] === 1;) e++;
		return Math.min(e, t);
	}
	get kind() {
		return this.tokens.kind[this.pos] ?? K.EOF;
	}
	get text() {
		return e_(this.tokens, this.pos);
	}
	get start() {
		return this.tokens.start[this.pos] ?? 0;
	}
	get end() {
		return this.tokens.end[this.pos] ?? 0;
	}
	get range() {
		return {
			start: this.start,
			end: this.end
		};
	}
	peek() {
		return this.tokens.kind[this.skip(this.pos + 1)] ?? K.EOF;
	}
	next() {
		let e = this.pos;
		return this.pos = this.skip(e + 1), e;
	}
	peekAt(e) {
		return this.peek() === e;
	}
	at(e) {
		return this.kind === e;
	}
	eat(e) {
		return this.kind === e && (this.next(), !0);
	}
	tested(e) {}
	recovering() {}
}, h_ = class extends m_ {
	probe;
	target;
	constructor(e, t, n = p_) {
		super(e, n), this.probe = t, t.trivia(e), this.target = t.targetIn(e, 0, n);
	}
	record(e, t) {
		e === this.target && this.probe.tested(t, this.tokens.start[e] ?? 0);
	}
	peekAt(e) {
		return this.record(this.skip(this.pos + 1), e), super.peekAt(e);
	}
	at(e) {
		return this.record(this.pos, e), super.at(e);
	}
	eat(e) {
		return this.record(this.pos, e), super.eat(e);
	}
	tested(e) {
		this.record(this.pos, e);
	}
	recovering() {
		this.probe.freeze();
	}
};
const g_ = (e) => S(e) || i_(e), __ = /* @__PURE__ */ new Uint8Array();
var v_ = class {
	source;
	follow;
	offset;
	mode = ``;
	kinds = [];
	start = -1;
	frozen = !1;
	modeSet = !1;
	off = !1;
	view;
	viewFrom = -1;
	target = -1;
	constructor(e, t, n = __) {
		this.source = e, this.follow = n;
		let r = 0;
		Number.isFinite(t) ? r = Math.trunc(t) : t > 0 && (r = e.length), this.offset = Math.max(0, Math.min(r, e.length));
	}
	follows(e) {
		return e === K.Newline || e === K.Space || this.follow[e] === 1;
	}
	covers(e, t, n) {
		let r = this.offset;
		if (t < r || e === t) return t >= r;
		let i = this.follows(n), a = t;
		for (; a > e && g_(this.source.charCodeAt(a - 1));) a--;
		if (a > e) {
			if (a < r) return !1;
			if (a === r) return !i;
		} else if (t === r) return !i;
		if (i) {
			for (let t = e; t < r; t++) if (i_(this.source.charCodeAt(t))) return !1;
		}
		return !0;
	}
	blankIn(e, t) {
		if (t > e && g_(this.source.charCodeAt(t - 1))) return !0;
		for (let n = e; n < t; n++) if (i_(this.source.charCodeAt(n))) return !0;
		return !1;
	}
	targetIn(e, t = 0, n = __) {
		if (e === this.view && t === this.viewFrom) return this.target;
		if (this.view = e, this.viewFrom = t, this.target = -1, t > this.offset) return -1;
		let { kind: r, start: i, end: a } = e, o = 0;
		for (; o < e.length && (n[r[o] ?? 0] === 1 || !this.covers(i[o] ?? 0, a[o] ?? 0, r[o] ?? 0));) o++;
		if (o === e.length) return -1;
		let s = (e) => (i[e] ?? 0) < (a[e] ?? 0) && !this.follows(r[e] ?? 0);
		if (s(o)) for (let e = o - 1; e >= 0 && n[r[e] ?? 0] !== 1; e--) {
			let t = i[o] ?? 0;
			if (!s(e) || a[e] !== t || S(this.source.charCodeAt(t)) || this.blankIn(i[e] ?? 0, t)) break;
			o = e;
		}
		return this.target = o, o;
	}
	isAt(e, t, n = 0) {
		return t === this.targetIn(e, n);
	}
	outside(e) {
		this.off = !0, this.mode = e, this.modeSet = !0;
	}
	trivia(e) {
		let t = this.offset;
		for (let n = 0; n < e.length; n++) {
			let r = e.kind[n];
			if (r !== K.Comment && r !== K.Directive) continue;
			let i = e.end[n] ?? 0, a = t < i || t === i && !i_(this.source.charCodeAt(i - 1));
			if ((e.start[n] ?? 0) < t && a) {
				this.outside(r === K.Comment ? `comment` : `directive`);
				return;
			}
		}
	}
	tested(e, t) {
		if (!(this.frozen || this.off)) {
			if (this.start < 0 && (this.start = t), typeof e == `number`) this.kinds.includes(e) || this.kinds.push(e);
			else for (let t of e) this.kinds.includes(t) || this.kinds.push(t);
		}
	}
	freeze(e = !1) {
		(e || this.start >= 0) && (this.frozen = !0);
	}
	reset() {
		this.kinds = [], this.start = -1, this.frozen = !1, this.off || (this.modeSet = !1);
	}
	lexed(e, t, n) {
		if (this.modeSet) return;
		let r = this.offset;
		(e >= r || t > r) && (this.mode = n, this.modeSet = !0);
	}
	result() {
		let e = this.offset, t = this.start >= 0 && this.start < e ? this.start : e;
		for (; t < e && S(this.source.charCodeAt(t));) t++;
		return {
			offset: e,
			expected: [...this.kinds],
			mode: this.mode,
			prefix: {
				start: t,
				end: e
			}
		};
	}
};
function y_(e, t) {
	e.recovering();
	let n = e.start, r = n;
	for (; e.kind !== K.EOF && t[e.kind] !== 1;) r = e.end, e.next();
	return {
		start: n,
		end: r
	};
}
function b_(e, t = p_) {
	let n = 0;
	for (let r = 0; r < e.length; r++) t[e.kind[r] ?? K.EOF] === 1 && n++;
	if (n === 0) return e;
	let r = e.length - n, i = new Uint16Array(r), a = new Uint32Array(r), o = new Uint32Array(r), s = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e.kind[n] ?? K.EOF;
		t[r] !== 1 && (i[s] = r, a[s] = e.start[n] ?? 0, o[s] = e.end[n] ?? 0, s++);
	}
	return {
		kind: i,
		start: a,
		end: o,
		length: r
	};
}
function x_(e, t, n) {
	let r = t;
	for (; r < e.length && n[e.kind[r] ?? K.EOF] !== 1;) r++;
	return r;
}
function S_(e, t) {
	if (t === void 0) return [e];
	let n = 0;
	for (let e of t) e === `"` && n++;
	let r = [], i = 0;
	for (let e = 0; e <= t.length; e++) {
		let a = t[e];
		if (a === `"`) n--;
		else if (e === t.length || a === `,` && n % 2 == 0) {
			let n = t.slice(i, e).trim();
			r.push(n.startsWith(`"`) && n.endsWith(`"`) ? n.slice(1, -1) : n), i = e + 1;
		}
	}
	return r;
}
function C_(e) {
	for (let t = 0; t < e.length; t++) {
		let n = e.charCodeAt(t);
		if (n === 37 || n === 62 || n === 64 || n === 35) return e.replace(/[%>@#]/g, (e) => `%${e.charCodeAt(0).toString(16).toUpperCase()}`);
	}
	return e;
}
function w_(e, t) {
	let n = (e.get(t) ?? 0) + 1;
	return e.set(t, n), n;
}
function T_(e) {
	return `n:${C_(e)}`;
}
var E_ = class {
	nodes = /* @__PURE__ */ new Map();
	edges = /* @__PURE__ */ new Map();
	subgraphs = /* @__PURE__ */ new Map();
	statements = /* @__PURE__ */ new Map();
	node(e) {
		let t = w_(this.nodes, e), n = T_(e);
		return t === 1 ? n : `${n}@${t}`;
	}
	edge(e, t) {
		let n = this.edges.get(e);
		n || this.edges.set(e, n = /* @__PURE__ */ new Map());
		let r = w_(n, t), i = `e:${C_(e)}>${C_(t)}`;
		return r === 1 ? i : `${i}#${r}`;
	}
	subgraph(e) {
		let t = w_(this.subgraphs, e), n = `s:${C_(e)}`;
		return t === 1 ? n : `${n}@${t}`;
	}
	statement(e) {
		return `${e}:${w_(this.statements, e)}`;
	}
};
const e1 = Object.freeze({
	kind: ``,
	range: Object.freeze({
		start: 0,
		end: 0
	})
});
var t1 = class {
	diagnostics = new n();
	symbols = [];
	statements = [];
	ids = new E_();
	lean;
	astIds;
	open = [];
	constructor(e) {
		this.lean = e?.lean === !0, this.astIds = !this.lean || e?.astIds === !0;
	}
	symbol(e, t, n, r) {
		this.lean || this.symbols.push({
			name: e,
			kind: t,
			range: n,
			role: r
		});
	}
	place(e) {
		let t = this.open[this.open.length - 1];
		return t ? (t.children ??= []).push(e) : this.statements.push(e), e;
	}
	statement(e, t) {
		return this.lean ? e1 : this.place({
			kind: e,
			range: t
		});
	}
	beginStatement(e, t) {
		if (this.lean) return e1;
		let n = this.place({
			kind: e,
			range: {
				start: t,
				end: t
			}
		});
		return this.open.push(n), n;
	}
	endStatement(e, t) {
		let n = this.open.lastIndexOf(e);
		if (!(n < 0)) for (let e of this.open.splice(n)) e.range.end = t;
	}
	result(e, t, n, r, i) {
		let a = {
			model: e,
			ast: t,
			diagnostics: this.diagnostics.list,
			symbols: this.symbols,
			statements: this.statements
		};
		return r?.keepTokens && (a.tokens = n), i && (a.probe = i.result()), a;
	}
	leanResult(e) {
		return {
			lean: !0,
			model: e,
			diagnostics: this.diagnostics.list
		};
	}
};
const n1 = (e) => e === 10 || e === 13;
function r1(e, t, n, r = {}) {
	let i, a = (t, n) => {
		i ??= new Uint8Array(e.length), i[t] = (i[t] ?? 0) | n;
	};
	r.tagQuotes !== !1 && o1(e, t, a);
	let o = v1(e, t, n);
	if (r.styleSemicolons !== !1 && function(e, t, n) {
		return e.includes(`;`, t) && (n || e.includes(`style`, t) || e.includes(`classDef`, t));
	}(e, t, o.length > 0)) {
		let n = i1(e, o), r = n.runs ? new a1(n.runs) : void 0;
		p1(n.text, t, (e) => r ? r.source(e) : e, a, () => i);
	}
	let s = i;
	if (s) {
		let e = o.length, n = 0;
		for (let r = t; r < s.length; r++) {
			if (!((s[r] ?? 0) & 2)) continue;
			for (; n < e && (o[n]?.end ?? 0) <= r;) n++;
			let t = n < e ? o[n] : void 0;
			(!t || t.start > r) && o.push({
				start: r,
				end: r + 1,
				kind: `drop`
			});
		}
		o.sort((e, t) => e.start - t.start);
	}
	return {
		mask: i,
		holes: o,
		...i1(e, o),
		braceNewline: r.braceNewline === !0
	};
}
function i1(e, t) {
	if (t.length === 0) return {
		text: e,
		runs: void 0
	};
	let n = [], r = new Uint32Array(2 * t.length + 2), i = 0, a = 0, o = 0, s = (t) => {
		t <= o || (n.push(e.slice(o, t)), r[i++] = a, r[i++] = o, a += t - o);
	};
	for (let e of t) s(e.start), e.end > o && (o = e.end);
	return s(e.length), i === 0 && (i = 2), {
		text: n.join(``),
		runs: r.subarray(0, i)
	};
}
var a1 = class {
	runs;
	k = 0;
	last;
	constructor(e, t = 0) {
		this.runs = e, this.last = (e.length >> 1) - 1;
		let n = this.last;
		for (; this.k < n;) {
			let r = this.k + n + 1 >> 1;
			(e[2 * r] ?? 0) <= t ? this.k = r : n = r - 1;
		}
	}
	source(e) {
		let t = this.runs, n = this.k;
		for (; n < this.last && (t[2 * n + 2] ?? 0) <= e;) n++;
		for (; n > 0 && (t[2 * n] ?? 0) > e;) n--;
		return this.k = n, (t[2 * n + 1] ?? 0) + e - (t[2 * n] ?? 0);
	}
};
function o1(e, t, n) {
	let r = -1, i = e.indexOf(`<`, t);
	for (; i !== -1 && i + 1 < e.length;) {
		if (!C(e.charCodeAt(i + 1))) {
			i = e.indexOf(`<`, i + 1);
			continue;
		}
		if (r < i && (r = e.indexOf(`>`, i)), r === -1) return;
		let t = i + 1;
		for (; t < r;) if (e.charCodeAt(t) === 61 && e.charCodeAt(t + 1) === 34) {
			let i = t + 2;
			for (; i < r && e.charCodeAt(i) !== 34;) i++;
			if (i >= r) break;
			n(t + 1, 1), n(i, 1), t = i + 1;
		} else t++;
		i = e.indexOf(`<`, r + 1);
	}
}
const s1 = [`
`, `\r`], c1 = [
	`
`,
	`\r`,
	`\u2028`,
	`\u2029`
];
function l1(e, t = s1) {
	let n = t.map(() => -2);
	return (r) => {
		let i = e.length;
		for (let a = 0; a < t.length; a++) {
			let o = n[a] ?? -1;
			o !== -1 && o < r && (n[a] = o = e.indexOf(t[a] ?? ``, r)), o !== -1 && o < i && (i = o);
		}
		return i;
	};
}
function u1(e, t, n) {
	return e !== void 0 && !!((e[t(n)] ?? 0) & 2);
}
function d1(e, t, n, r, i) {
	let a = !1;
	for (let o = t; o < n; o++) {
		let t = e.charCodeAt(o);
		if (!u1(i, r, o)) {
			if (t === 58) a = !0;
			else if (t === 35 && a) return o;
			else S(t) && (a = !1);
		}
	}
	return -1;
}
function f1(e, t, n, r, i, a) {
	let o = d1(e, t, n, r, a);
	if (!(o < 0)) {
		for (let t = n - 1; t > o; t--) if (e.charCodeAt(t) === 59 && !u1(a, r, t)) {
			i(r(t), 2);
			break;
		}
	}
}
function p1(e, t, n, r, i) {
	if (!e.includes(`style`, t) && !e.includes(`classDef`, t)) return;
	let a = [`style`, `classDef`], o = [-2, -2], s = l1(e, c1), c = t;
	for (; c <= e.length;) {
		let t = s(c);
		for (let s = 0; s < 2; s++) {
			let l = a[s] ?? ``;
			(o[s] ?? 0) !== -1 && (o[s] ?? 0) < c && (o[s] = e.indexOf(l, c));
			let u = o[s] ?? -1;
			u === -1 || u >= t || f1(e, u + l.length, t, n, r, i());
		}
		if (t >= e.length) break;
		c = t + (e.charCodeAt(t) === 13 && e.charCodeAt(t + 1) === 10 ? 2 : 1);
	}
}
function m1(e, t) {
	if (t.length === 0) return e;
	let n = 0;
	return (r) => {
		for (;;) {
			let i = e(r);
			for (; n < t.length && (t[n]?.end ?? 0) <= i;) n++;
			let a = t[n];
			if (!a || a.start > i) return i;
			r = a.end;
		}
	};
}
function h1(e, t, n) {
	let r = [], i = 0;
	for (let a of t) {
		if (a.start < n) continue;
		for (; i < e.length && e[i].end <= a.start;) r.push(e[i++]);
		let t = e[i];
		t && t.start <= a.start && a.end <= t.end || (t && t.start <= a.start && r.push(e[i++]), r.push({
			start: a.start,
			end: a.end,
			kind: `directive`
		}));
	}
	for (; i < e.length;) r.push(e[i++]);
	return r;
}
function g1(e, t, n) {
	for (t = n(t); t < e.length && S(e.charCodeAt(t)); t = n(t + 1));
	if (e.charCodeAt(t) !== 37) return -1;
	let r = n(t + 1);
	if (e.charCodeAt(r) !== 37) return -1;
	let i = n(r + 1);
	return i < e.length && e.charCodeAt(i) !== 123 && !n1(e.charCodeAt(i)) ? i : -1;
}
function _1(e, t, n = 0) {
	let r = t;
	return e.charCodeAt(r) === 13 && r++, e.charCodeAt(r) === 10 && r++, r === t ? t + n : r;
}
function v1(e, t, n) {
	if (n.length === 0 && !e.includes(`%%`, t)) return [];
	let r = [], i = 0, a = (e) => {
		for (; i < n.length && (n[i]?.end ?? 0) <= e;) i++;
		let t = n[i];
		return t && t.start === e ? t : void 0;
	}, o = m1(l1(e), n), s = m1(l1(e, c1), n), c = (e) => {
		for (let t = a(e); t; t = a(e)) e = t.end;
		return e;
	}, l = t;
	for (; l < e.length;) {
		let t = g1(e, l, c);
		if (t >= 0) {
			let n = _1(e, o(t));
			r.push({
				start: l,
				end: n,
				kind: `comment`
			}), l = n;
			continue;
		}
		let n = s(l);
		if (n >= e.length) break;
		l = _1(e, n, 1);
	}
	return n.length > 0 ? h1(r, n, t) : r;
}
function y1(e, t, n, r) {
	let { mask: i, braceNewline: a } = r;
	if (function(e, t, n) {
		let r = e.holes, i = i0(e, t);
		return (r[i]?.start ?? n) < n || i > 0 && r[i - 1]?.end === t;
	}(r, t, n) || a && e.charCodeAt(t - 1) === 125) return !1;
	if (n - t > 16) {
		if ((a ? /[\r#}]/ : /[\r#]/).test(e.slice(t, n))) return !1;
	} else for (let r = t; r < n; r++) {
		let t = e.charCodeAt(r);
		if (t === 13 || t === 35 || a && t === 125) return !1;
	}
	if (i) {
		for (let e = t; e < n; e++) if (i[e]) return !1;
	}
	return !0;
}
function b1(e, t, n, r) {
	if (y1(e, t, n, r)) return e.slice(t, n);
	let { text: i, mask: a, braceNewline: o } = r, s = r0(r, t), c = r0(r, n), l = r.runs ? new a1(r.runs, s) : void 0, u = ``;
	for (let e = s; e < c; e++) {
		let t = i.charCodeAt(e), n;
		S1(a, l, e) ? u += `'` : t === 13 ? (u += `
`, e = C1(i, l, e)) : t === 35 && (n = w1(i, e, c)) > 0 ? (u += T1(i.slice(e + 1, n)), e = n) : o && (n = n0(i, e, s, c, t)) !== x1 ? (u += t0(t, n), e = n < x1 ? x1 - 1 - n : n) : u += i[e];
	}
	return u;
}
const x1 = -1;
function S1(e, t, n) {
	return !!((e?.[t ? t.source(n) : n] ?? 0) & 1);
}
function C1(e, t, n) {
	return e.charCodeAt(n + 1) === 10 && (!t || t.source(n + 1) === t.source(n) + 1) ? n + 1 : n;
}
function w1(e, t, n) {
	let r = t + 1;
	for (; r < n && C(e.charCodeAt(r));) r++;
	return r > t + 1 && r < n && e.charCodeAt(r) === 59 ? r : -1;
}
function T1(e) {
	let t = /^\d+$/.test(e) ? `&#${e};` : `&${e};`;
	return t[1] === `#` || nt(t, 0) ? t : `#${e};`;
}
function E1(e, t, n) {
	let r = t;
	for (; r < n && S(e.charCodeAt(r));) r++;
	return r;
}
function e0(e, t, n) {
	for (let r = n - 1; r >= t; r--) if (n1(e.charCodeAt(r))) return r;
	return -1;
}
const t0 = (e, t) => (e === 125 ? `}` : ``) + (t < -1 ? `
` : ``);
function n0(e, t, n, r, i) {
	let a = i === 125;
	if (!a && (t !== n || e.charCodeAt(t - 1) !== 125 || !S(i))) return -1;
	let o = a ? t + 1 : t, s = E1(e, o, r), c = e0(e, o, s);
	return s >= e.length ? s - 1 : c >= 0 ? -2 - (e.charCodeAt(c) === 13 && e.charCodeAt(c + 1) === 10 ? c + 1 : c) : -1;
}
function r0(e, t) {
	let n = e.runs;
	if (!n) return t;
	let r = 0, i = (n.length >> 1) - 1;
	for (; r < i;) {
		let e = r + i + 1 >> 1;
		(n[2 * e + 1] ?? 0) <= t ? r = e : i = e - 1;
	}
	let a = n[2 * r] ?? 0, o = n[2 * r + 1] ?? 0;
	if (t < o) return a;
	let s = 2 * r + 2 < n.length ? n[2 * r + 2] ?? 0 : e.text.length;
	return Math.min(a + t - o, s);
}
function i0(e, t) {
	let n = e.holes, r = 0, i = n.length;
	for (; r < i;) {
		let e = r + i >> 1;
		(n[e]?.end ?? 0) <= t ? r = e + 1 : i = e;
	}
	return r;
}
const a0 = new class extends Error {}(), Y = {
	INITIAL: 0,
	string: 1,
	md_string: 2,
	acc_title: 3,
	acc_descr: 4,
	acc_descr_multiline: 5,
	dir: 6,
	text: 7,
	ellipseText: 8,
	trapText: 9,
	edgeText: 10,
	thickEdgeText: 11,
	dottedEdgeText: 12,
	click: 13,
	callbackname: 14,
	callbackargs: 15,
	shapeData: 16,
	shapeDataStr: 17
}, o0 = Object.keys(Y);
function s0(e, t, n) {
	let r = e ? `%` : ``, i = `a@c"h_`;
	return n.forEach((e, t) => {
		e && (i += String.fromCharCode(t));
	}), n_([1, `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!"#$%&'*+.\`?\\_/`], [2, `[](){}|` + r], [4, `()[]{}`], [8, `\\[](){}/` + r], [16, `}^`], [32, t ? `[](){}|` : ``], [64, i], [128, `0123456789#:&;,*^xo.<-=~[(|{>\\v`]);
}
function c0(e) {
	let t = Array(128).fill(void 0);
	for (let n of e) (t[n[0].charCodeAt(0)] ??= []).push(n);
	return t;
}
const l0 = (e) => e === 10 || e === 13;
function u0(e, t, n) {
	let r = t;
	for (; r < e.length && (e[r]?.start ?? n) < n;) r++;
	let i = e[r];
	return i && i.start === n && i.kind === `drop` ? i.end : n;
}
function d0(e) {
	let { text: t, mask: n, runs: r } = e;
	if (!n) return t;
	let i = r ? new a1(r) : void 0, a = ``, o = 0;
	for (let e = t.indexOf(`"`); e !== -1; e = t.indexOf(`"`, e + 1)) (n[i ? i.source(e) : e] ?? 0) & 1 && (a += t.slice(o, e) + `'`, o = e + 1);
	return a + t.slice(o);
}
const f0 = [
	`
`,
	`\u2028`,
	`\u2029`
], p0 = (e) => e >= 65 && e <= 90 ? e + 32 : e;
function m0(e) {
	return e.includes(`#`) ? e.replace(/#(\w+);/g, (e, t) => `ﬂ${t}¶`) : e;
}
function h0(e) {
	return m0(e.includes(`\r`) ? e.replace(/\r/g, `
`) : e);
}
var g0 = class {
	src;
	text;
	len;
	n;
	raw;
	at;
	offsets;
	holes;
	hole;
	covered = 0;
	w;
	stack = [];
	state = 0;
	p;
	crStart;
	nextEnd = [
		-2,
		-2,
		-2
	];
	dropSpace;
	plain;
	tailDelta;
	tailFrom;
	constructor(e, t, n, r) {
		this.src = e, this.crStart = r.crlf === `keep`, this.dropSpace = r.dropSpace, this.offsets = n.runs && new a1(n.runs), this.holes = n.holes, this.hole = i0(n, t);
		let i = r0(n, t);
		this.raw = n.text;
		let a = this.viewText(n);
		if (r.crlf === `fold` && a.includes(`\r`, i)) {
			let e = new Uint32Array(a.length + 1);
			a = this.fold(a, i, e), this.at = e.subarray(0, a.length + 1);
		}
		this.len = a.length, this.text = this.prepare(a, n) + `
`, this.n = this.text.length, this.p = i, this.w = new t_(((this.len - this.p) / r.charsPerToken | 0) + 8), this.plain = this.isPlain(e.length), this.tailDelta = e.length - this.len, this.tailFrom = this.initTail(n);
	}
	viewText(e) {
		return e.text;
	}
	prepare(e, t) {
		return e;
	}
	fold(e, t, n) {
		let r = [], i = 0, a = 0;
		for (let o = 0; o < e.length; o++) n[i++] = o, e.charCodeAt(o) === 13 && (r.push(e.slice(a, o), `
`), a = o + 1, o >= t && e.charCodeAt(o + 1) === 10 && this.adjacent(o) && (o++, a = o + 1));
		return r.push(e.slice(a)), n[i] = e.length, r.join(``);
	}
	adjacent(e) {
		let t = this.offsets;
		return !t || t.source(e + 1) === t.source(e) + 1;
	}
	trim() {
		let { text: e } = this;
		for (; this.p < this.len && S(e.charCodeAt(this.p));) this.p++;
	}
	loop(e, t) {
		let { text: n, n: r } = this;
		if (e === void 0) for (; this.p < r;) this.step(n.charCodeAt(this.p));
		else {
			for (; this.p < r;) {
				let r = this.source(this.p), i = this.state;
				this.step(n.charCodeAt(this.p)), e.lexed(r, this.source(this.p), t[i] ?? ``);
			}
			e.lexed(this.src.length, this.src.length, t[this.state] ?? ``);
		}
	}
	view(e) {
		return this.at ? this.at[e] ?? 0 : e;
	}
	source(e) {
		if (e >= this.len) return this.src.length;
		let t = this.at ? this.at[e] ?? 0 : e;
		return this.offsets ? this.offsets.source(t) : t;
	}
	sourceEnd(e) {
		let t = (this.at ? this.at[e + 1] ?? 0 : e + 1) - 1;
		return (this.offsets ? this.offsets.source(t) : t) + 1;
	}
	trivia(e) {
		let t = this.holes;
		for (let n = t[this.hole]; n && n.start < e; n = t[++this.hole]) n.kind === `comment` ? this.w.push(K.Comment, n.start, n.end) : n.kind === `directive` ? this.w.push(K.Directive, n.start, n.end) : this.dropSpace && n.start >= this.covered && this.w.push(K.Space, n.start, n.end);
	}
	emit(e, t, n, r = n) {
		this.plain ? this.emitPlain(e, t, n, r) : this.hole >= this.holes.length && t >= this.tailFrom ? this.emitTail(e, t, n, r) : this.emitMapped(e, t, n, r);
	}
	emitMapped(e, t, n, r) {
		let i = this.source(t), a = Math.min(n, this.len), o = a > t ? this.sourceEnd(a - 1) : i;
		if (this.crStart && o > i) {
			let { src: e } = this;
			e.charCodeAt(i) === 10 && e.charCodeAt(i - 1) === 13 && i--;
		}
		this.hole < this.holes.length && (this.trivia(i), o > i && (o = this.dropAt(o))), this.w.push(e, i, o), o > this.covered && (this.covered = o), this.p = r;
	}
	emitPlain(e, t, n, r) {
		let i = this.len, a = t < i ? t : i, o = n < i ? n : i, s = o > t ? o : a;
		this.w.push(e, a, s), s > this.covered && (this.covered = s), this.p = r;
	}
	emitTail(e, t, n, r) {
		let i = this.len, a = this.tailDelta, o = t < i ? t + a : this.src.length, s = n < i ? n : i, c = s > t ? s + a : o;
		this.w.push(e, o, c), c > this.covered && (this.covered = c), this.p = r;
	}
	isPlain(e) {
		return !this.offsets && !this.at && !this.crStart && this.holes.length === 0 && this.len === e;
	}
	initTail(e) {
		if (this.at || this.crStart || this.len !== this.raw.length) return this.n + 1;
		if (!e.runs) return this.holes.length === 0 && this.tailDelta === 0 ? 0 : this.len + 1;
		let t = e.runs.length - 2, n = e.runs[t] ?? 0;
		return (e.runs[t + 1] ?? 0) - n === this.tailDelta ? n : this.len;
	}
	dropAt(e) {
		return u0(this.holes, this.hole, e);
	}
	pushState(e) {
		this.stack.push(this.state), this.state = e;
	}
	popState() {
		this.state = this.stack.pop() ?? 0;
	}
	begin(e, t, n) {
		this.emit(e, this.p, t), this.stack.push(this.state), this.state = n;
	}
	pop(e, t) {
		this.emit(e, this.p, t), this.state = this.stack.pop() ?? 0;
	}
	lineEnd(e) {
		let t = this.text.indexOf(`
`, e);
		return t === -1 ? this.n : t;
	}
	dotEnd(e) {
		let t = this.n;
		for (let n = 0; n < 3; n++) {
			let r = this.nextEnd[n] ?? -1;
			r !== -1 && r < e && (this.nextEnd[n] = r = this.text.indexOf(f0[n] ?? ``, e)), r !== -1 && r < t && (t = r);
		}
		return t;
	}
	blanks(e) {
		return I(this.text, e, b);
	}
	spaces(e) {
		return I(this.text, e, S);
	}
	literal(e, t) {
		if (t + e.length > this.n) return !1;
		for (let n = 0; n < e.length; n++) if (p0(this.text.charCodeAt(t + n)) !== e.charCodeAt(n)) return !1;
		return !0;
	}
};
const _0 = /accTitle\s*:\s*/y, v0 = /accDescr\s*:\s*/y, y0 = /accDescr\s*\{\s*/y, b0 = /call\s+/y, x0 = /click\s+/y, S0 = /\s*(?:LR|RL|TB|BT|TD|BR)\b/y, C0 = /\s*[<>^]/y, w0 = /\s*v\b/y, T0 = [
	/.*direction\s+TB[^\n\r]*/y,
	/.*direction\s+BT[^\n\r]*/y,
	/.*direction\s+RL[^\n\r]*/y,
	/.*direction\s+LR[^\n\r]*/y,
	/.*direction\s+TD[^\n\r]*/y
], E0 = /\s*/y, ev = /\(\s*\)/y, tv = /#\w+;/y, nv = [
	`_self`,
	`_blank`,
	`_parent`,
	`_top`
];
var rv = class extends g0 {
	T;
	chars;
	keywords;
	trimmed;
	mask;
	firstGraph;
	dirNext;
	atNext;
	lineEndAt = -1;
	dirFailed = 0;
	runEnd = 0;
	runAt = -1;
	wsFrom = -1;
	wsTo = -1;
	constructor(e, t, n, r, i) {
		super(e, t, n, {
			charsPerToken: i.charsPerToken,
			crlf: `raw`,
			dropSpace: !1
		}), this.T = i.kinds, this.chars = i.chars, this.keywords = i.keywords, this.trimmed = i.trim, this.mask = n.mask, this.firstGraph = r, this.dirNext = this.text.indexOf(`direction`, this.p), this.atNext = this.text.indexOf(`@`, this.p);
	}
	run(e) {
		let { T: t } = this;
		this.trimmed && this.firstGraph && this.trim(), e === void 0 ? this.steps() : this.probedSteps(e);
		let n = this.eofValueKind(this.state);
		return n !== -1 && this.emit(n, this.len, this.len), this.state === Y.INITIAL && this.emit(t.Eof, this.len, this.len), this.trivia(this.src.length + 1), this.w.finish(this.src);
	}
	steps() {
		let { text: e, n: t } = this;
		for (; this.p < t;) {
			let t = this.p;
			this.step(e.charCodeAt(this.p)) && this.p !== t || this.noMatch();
		}
	}
	probedSteps(e) {
		let { text: t, n } = this;
		for (; this.p < n;) {
			let n = this.p, r = o0[this.state] ?? ``;
			this.step(t.charCodeAt(this.p)) && this.p !== n || this.noMatch(), e.lexed(this.source(n), this.source(this.p), r);
		}
		e.lexed(this.src.length, this.src.length, o0[this.state] ?? ``);
	}
	noMatch() {
		this.emit(K.Error, this.p, Math.min(c_(this.text, this.p), this.n)), this.stack.length = 0, this.state = Y.INITIAL;
	}
	eofValueKind(e) {
		let { T: t } = this;
		switch (e) {
			case Y.acc_title: return t.AccTitleValue;
			case Y.acc_descr: return t.AccDescrValue;
			case Y.acc_descr_multiline: return t.AccDescrMultilineValue;
			case Y.click: return t.Click;
			case Y.callbackname: return t.CallbackName;
			case Y.callbackargs: return t.CallbackArgs;
			default: return -1;
		}
	}
	isQuote(e) {
		return this.text.charCodeAt(e) === 34 && !((this.mask?.[this.source(e)] ?? 0) & 1);
	}
	find(e, t) {
		let n = this.text.indexOf(e, t);
		return n === -1 ? this.n : n;
	}
	nextQuote(e) {
		let t = this.find(`"`, e);
		for (; t < this.n && !this.isQuote(t);) t = this.find(`"`, t + 1);
		return t;
	}
	blankRunEnd(e) {
		let t = e;
		for (; t + 1 < this.n && S(this.text.charCodeAt(t + 1));) t++;
		return t;
	}
	reAt(e, t) {
		return e.lastIndex = t, e.test(this.text) ? e.lastIndex : -1;
	}
	noDirEnd(e) {
		let t = -1;
		for (let n = e; n < this.n && S(this.text.charCodeAt(n)); n++) {
			let e = this.text.charCodeAt(n);
			(e === 10 || e === 13 && this.text.charCodeAt(n + 1) !== 10) && (t = n);
		}
		return t < 0 ? -1 : t + 1;
	}
	newlineEnd(e) {
		let t = e;
		for (; t < this.n && l0(this.text.charCodeAt(t));) t++;
		return t > e ? t : -1;
	}
	entityAt(e) {
		return this.reAt(tv, e) >= 0;
	}
	kw(e) {
		return this.text.startsWith(e, this.p) && !C(this.text.charCodeAt(this.p + e.length));
	}
	skipWs(e) {
		if (e >= this.wsFrom && e <= this.wsTo) return this.wsTo;
		let t = e;
		if (S(this.text.charCodeAt(e))) {
			for (; t < this.n && S(this.text.charCodeAt(t));) t++;
			this.wsFrom = e, this.wsTo = t;
		}
		return t;
	}
	quote() {
		this.text.charCodeAt(this.p + 1) === 96 ? (this.pushState(Y.md_string), this.p += 2) : (this.pushState(Y.string), this.p++);
	}
	opener(e) {
		return e === 40 ? this.parenOpener(this.text.charCodeAt(this.p + 1)) : e === 91 ? this.bracketOpener(this.text.charCodeAt(this.p + 1)) : e === 124 ? this.open(Y.text, this.T.Pipe, 1) : e === 123 && this.open(Y.text, this.T.DiamondStart, 1);
	}
	parenOpener(e) {
		let { T: t } = this;
		return e === 45 ? this.open(Y.ellipseText, t.EllipseStart, 2) : e === 91 ? this.open(Y.text, t.StadiumStart, 2) : e === 40 && this.text.charCodeAt(this.p + 2) === 40 ? this.open(Y.text, t.DoubleCircleStart, 3) : this.open(Y.text, t.PS, 1);
	}
	bracketOpener(e) {
		let { T: t } = this;
		return e === 91 ? this.open(Y.text, t.SubroutineStart, 2) : e === 40 ? this.open(Y.text, t.CylinderStart, 2) : e === 47 ? this.open(Y.trapText, t.TrapStart, 2) : e === 92 ? this.open(Y.trapText, t.InvTrapStart, 2) : this.open(Y.text, t.SQS, 1);
	}
	open(e, t, n) {
		return this.pushState(e), this.token(t, n);
	}
	token(e, t) {
		return this.emit(e, this.p, this.p + t), !0;
	}
	graph(e) {
		return this.firstGraph && (this.firstGraph = !1, this.pushState(Y.dir)), this.token(this.T.Graph, e);
	}
	nodeString() {
		let { text: e, n: t, chars: n } = this, r = this.p, i = r;
		for (; i < t;) {
			let r = e.charCodeAt(i);
			if (r === 35 && this.entityAt(i)) break;
			if (r_(n, r, 1)) i++;
			else if (r === 45 && i + 1 < t) {
				let t = e.charCodeAt(i + 1);
				if (t === 62 || t === 45 || t === 46) break;
				i++;
			} else break;
		}
		return i !== r && (this.emit(this.T.NodeString, r, i), !0);
	}
	isRunBreak(e, t) {
		return r_(this.chars, e, 32) ? !0 : e === 34 && this.isQuote(t) || S(e);
	}
	step(e) {
		switch (this.state) {
			case Y.INITIAL: return this.initial(e);
			case Y.string: return this.string(e);
			case Y.md_string: return this.mdString(e);
			case Y.acc_title:
			case Y.acc_descr: return this.accValue();
			case Y.acc_descr_multiline: return this.accDescrMultiline(e);
			case Y.dir: return this.dir(e);
			case Y.text: return this.textState(e);
			case Y.ellipseText: return this.ellipseText(e);
			case Y.trapText: return this.trapText(e);
			case Y.edgeText:
			case Y.thickEdgeText:
			case Y.dottedEdgeText: return this.edgeText(e);
			case Y.click: return this.click(e);
			case Y.callbackname: return this.callbackName(e);
			case Y.callbackargs: return this.callbackArgs(e);
			case Y.shapeData: return this.shapeData(e);
			case Y.shapeDataStr: return this.shapeDataStr(e);
		}
		return !1;
	}
	initial(e) {
		let t = e > 127 ? 0 : this.chars[e] ?? 0;
		return t & 64 && this.keyword(e) || this.direction() || this.linkId(e) || t & 128 && this.punctuation(e) ? !0 : (e > 127 || S(e)) && this.blankRule(e) || this.word(e);
	}
	keyword(e) {
		switch (e) {
			case 97: return this.accKeyword() || this.ownKeyword(e);
			case 64: return this.shapeDataStart();
			case 99: return this.cKeyword() || this.ownKeyword(e);
			case 34: return this.quoteStart();
			case 104: return this.href();
			case 95: return this.linkTarget();
		}
		return this.ownKeyword(e);
	}
	shapeDataStart() {
		return this.text.charCodeAt(this.p + 1) === 123 && (this.pushState(Y.shapeData), this.token(this.T.ShapeData, 2));
	}
	quoteStart() {
		return this.isQuote(this.p) ? (this.quote(), !0) : !1;
	}
	href() {
		let e = this.p;
		if (!this.text.startsWith(`href`, e) || !S(this.text.charCodeAt(e + 4))) return !1;
		let t = this.text.charCodeAt(e + 4) === 13 && this.text.charCodeAt(e + 5) === 10;
		return this.emit(this.T.Href, e, e + (t ? 6 : 5)), !0;
	}
	linkTarget() {
		for (let e of nv) if (this.kw(e)) return this.token(this.T.LinkTarget, e.length);
		return !1;
	}
	accKeyword() {
		let { T: e } = this, t = this.p, n;
		return this.text.startsWith(`acc`, t) ? (n = this.reAt(_0, t)) >= 0 ? (this.pushState(Y.acc_title), this.emit(e.AccTitle, t, n), !0) : (n = this.reAt(v0, t)) >= 0 ? (this.pushState(Y.acc_descr), this.emit(e.AccDescr, t, n), !0) : (n = this.reAt(y0, t)) >= 0 && (this.pushState(Y.acc_descr_multiline), this.p = n, !0) : !1;
	}
	cKeyword() {
		let { T: e } = this, t = this.p, n;
		return (n = this.reAt(b0, t)) >= 0 ? (this.pushState(Y.callbackname), this.p = n, !0) : this.kw(`classDef`) ? this.token(e.ClassDef, 8) : this.kw(`class`) ? this.token(e.Class, 5) : (n = this.reAt(x0, t)) >= 0 && (this.pushState(Y.click), this.emit(e.ClickKeyword, t, t + 5), this.p = n, !0);
	}
	ownKeyword(e) {
		let t = e <= 127 ? this.keywords[e] : void 0;
		if (t === void 0) return !1;
		for (let e of t) {
			let t = e[0];
			if (!this.kw(t)) continue;
			let n = e[2];
			if (n === `graph`) return this.graph(t.length);
			let r = this.p + t.length;
			if (n === `blanks`) for (; b(this.text.charCodeAt(r));) r++;
			else n === `spaces` && (r = this.reAt(E0, r));
			return this.emit(e[1], this.p, r), !0;
		}
		return !1;
	}
	direction() {
		let e = this.p;
		if (this.dirNext === -1 || e < this.dirFailed || (this.dirNext < e && (this.dirNext = this.text.indexOf(`direction`, e)), this.dirNext === -1)) return !1;
		if (this.lineEndAt < e) for (this.lineEndAt = e; this.lineEndAt < this.n && !i_(this.text.charCodeAt(this.lineEndAt));) this.lineEndAt++;
		if (this.dirNext >= this.lineEndAt) return !1;
		for (let t = 0; t < T0.length; t++) {
			let n = T0[t], r = n ? this.reAt(n, e) : -1;
			if (r >= 0) return this.emit(this.T.DirectionTB + t, e, r), !0;
		}
		return this.dirFailed = this.lineEndAt, !1;
	}
	linkId(e) {
		let t = this.p;
		return this.atNext === -1 || this.isRunBreak(e, t) || (t >= this.runEnd && this.scanRun(t), this.runAt <= t) ? !1 : (this.emit(this.T.LinkId, t, this.runAt + 1), !0);
	}
	scanRun(e) {
		this.atNext < e && (this.atNext = this.text.indexOf(`@`, e));
		let t = e;
		for (; t < this.n && !this.isRunBreak(this.text.charCodeAt(t), t);) t++;
		this.runEnd = t, this.runAt = this.atNext !== -1 && this.atNext < t ? this.lastLinkAt(t) : -1;
	}
	lastLinkAt(e) {
		for (let t = Math.min(e, this.n - 1) - 1; t >= this.atNext; t--) {
			if (this.text.charCodeAt(t) !== 64) continue;
			let e = this.text.charCodeAt(t + 1);
			if (e !== 123 && !(e === 34 && this.isQuote(t + 1))) return t;
		}
		return -1;
	}
	punctuation(e) {
		let { T: t } = this, n = this.p;
		if (x(e)) {
			let e = n + 1;
			for (; x(this.text.charCodeAt(e));) e++;
			return this.emit(t.Num, n, e), !0;
		}
		switch (e) {
			case 35: return !this.entityAt(n) && this.token(t.Brkt, 1);
			case 58: return this.text.charCodeAt(n + 1) === 58 && this.text.charCodeAt(n + 2) === 58 ? this.token(t.StyleSeparator, 3) : this.token(t.Colon, 1);
			case 38: return this.token(t.Amp, 1);
			case 59: return this.token(t.Semi, 1);
			case 44: return this.token(t.Comma, 1);
			case 42: return this.token(t.Mult, 1);
			case 94: return this.token(t.Up, 1);
		}
		return this.shapeOrLink(e);
	}
	shapeOrLink(e) {
		switch (e) {
			case 120:
			case 111:
			case 46: return this.link(e) || this.nodeString();
			case 60: return this.link(e) || this.token(this.T.TagStart, 1);
			case 45: return this.link(e) || this.nodeString() || this.token(this.T.Minus, 1);
			case 61:
			case 126: return this.link(e);
		}
		return this.shape(e);
	}
	shape(e) {
		let { T: t } = this, n = this.p;
		switch (e) {
			case 91: return this.text.charCodeAt(n + 1) === 124 ? this.token(t.VertexWithPropsStart, 2) : this.opener(e);
			case 40:
			case 124:
			case 123: return this.opener(e);
			case 62: return this.pushState(Y.text), this.token(t.TagEnd, 1);
			case 92: return this.text.charCodeAt(n + 1) === 124 ? this.token(t.Sep, 2) : this.nodeString();
			case 118: return C(this.text.charCodeAt(n + 1)) ? this.nodeString() : this.token(t.Down, 1);
		}
		return !1;
	}
	word(e) {
		return e <= 127 ? this.nodeString() : s_(e) ? this.token(this.T.UnicodeText, 1) : !1;
	}
	string(e) {
		return e === 34 && this.isQuote(this.p) ? this.text.charCodeAt(this.p + 1) === 96 ? (this.pushState(Y.md_string), this.p += 2) : (this.popState(), this.p++) : this.emit(this.T.Str, this.p, this.nextQuote(this.p)), !0;
	}
	mdString(e) {
		if (e === 96) return this.isQuote(this.p + 1) ? (this.popState(), this.p += 2, !0) : !1;
		if (e === 34 && this.isQuote(this.p)) return this.quote(), !0;
		let { text: t, n } = this, r = this.p + 1;
		for (; r < n;) {
			let e = t.charCodeAt(r);
			if (e === 96 || e === 34 && this.isQuote(r)) break;
			r++;
		}
		return this.emit(this.T.MdStr, this.p, r), !0;
	}
	accValue() {
		let { T: e } = this, t = this.p;
		for (; t < this.n && !l0(this.text.charCodeAt(t));) t++;
		let n = this.state === Y.acc_title ? e.AccTitleValue : e.AccDescrValue;
		return this.popState(), this.emit(n, this.p, t), !0;
	}
	accDescrMultiline(e) {
		return e === 125 ? (this.popState(), this.p++) : this.emit(this.T.AccDescrMultilineValue, this.p, this.find(`}`, this.p)), !0;
	}
	dir(e) {
		let { T: t } = this, n = this.p, r;
		if (e === 34 && this.isQuote(n)) this.quote();
		else if ((r = this.noDirEnd(n)) >= 0) this.popState(), this.emit(t.NoDir, n, r);
		else if ((r = this.reAt(S0, n)) >= 0 || (r = this.reAt(C0, n)) >= 0 || (r = this.reAt(w0, n)) >= 0) this.popState(), this.emit(t.Dir, n, r);
		else return this.labelToken(e) ?? this.opener(e);
		return !0;
	}
	textState(e) {
		let { T: t } = this, n = this.p, r = this.text.charCodeAt(n + 1);
		switch (e) {
			case 40:
			case 91:
			case 123: return this.opener(e);
			case 93: return this.popState(), r === 41 ? this.token(t.StadiumEnd, 2) : r === 93 ? this.token(t.SubroutineEnd, 2) : this.token(t.SQE, 1);
			case 41: return this.popState(), r === 93 ? this.token(t.CylinderEnd, 2) : r === 41 && this.text.charCodeAt(n + 2) === 41 ? this.token(t.DoubleCircleEnd, 3) : this.token(t.PE, 1);
			case 124: return this.popState(), this.token(t.Pipe, 1);
			case 125: return this.popState(), this.token(t.DiamondStop, 1);
		}
		if (e === 34 && this.isQuote(n)) return this.quote(), !0;
		let i = this.labelToken(e);
		return i === void 0 ? (this.emit(t.Text, n, this.runEndAt(n + 1, 2, !0)), !0) : i;
	}
	runEndAt(e, t, n) {
		let { text: r, n: i, chars: a } = this;
		for (; e < i;) {
			let i = r.charCodeAt(e);
			if (r_(a, i, t)) {
				if (i !== 37 || r.charCodeAt(e + 1) === 37) break;
			} else if (n && i === 34 && this.isQuote(e)) break;
			e++;
		}
		return e;
	}
	ellipseText(e) {
		let { T: t } = this, n = this.p, r = this.text.charCodeAt(n + 1);
		if (e === 34 && this.isQuote(n)) return this.quote(), !0;
		let i = this.labelToken(e);
		return i === void 0 ? (e === 45 || e === 47 || e === 41) && r === 41 ? (this.popState(), this.token(t.EllipseEnd, 2)) : e === 40 || e === 91 || e === 123 ? this.opener(e) : e === 41 || e === 93 || e === 125 ? !1 : (this.emit(t.Text, n, this.ellipseRun(n + 1)), !0) : i;
	}
	trapText(e) {
		let { T: t } = this, n = this.p, r = this.text.charCodeAt(n + 1);
		if (e === 34 && this.isQuote(n)) return this.quote(), !0;
		let i = this.labelToken(e);
		if (i !== void 0) return i;
		let a = r === 93;
		switch (e) {
			case 40: return a ? (this.popState(), this.token(t.TrapEnd, 2)) : this.opener(e);
			case 91:
			case 123: return this.opener(e);
			case 92: return a ? (this.popState(), this.token(t.TrapEnd, 2)) : this.token(t.Text, 1);
			case 47: return a ? (this.popState(), this.token(t.InvTrapEnd, 2)) : this.token(t.Text, 1);
			case 93:
			case 41: return a ? (this.popState(), this.token(t.TrapEnd, 2)) : !1;
			case 125: return !1;
		}
		return (e === 63 || e === 61) && a ? (this.popState(), this.token(t.TrapEnd, 2)) : (this.emit(t.Text, n, this.runEndAt(n + 1, 8, !1)), !0);
	}
	click(e) {
		if (e === 34 && this.isQuote(this.p)) this.quote();
		else if (S(e)) this.popState(), this.p += e === 13 && this.text.charCodeAt(this.p + 1) === 10 ? 2 : 1;
		else {
			let e = this.p + 1;
			for (; e < this.n && !S(this.text.charCodeAt(e));) e++;
			this.emit(this.T.Click, this.p, e);
		}
		return !0;
	}
	callbackName(e) {
		if (e === 40) {
			let e = this.reAt(ev, this.p);
			this.popState(), e >= 0 ? this.p = e : (this.pushState(Y.callbackargs), this.p++);
		} else this.emit(this.T.CallbackName, this.p, this.find(`(`, this.p));
		return !0;
	}
	callbackArgs(e) {
		return e === 41 ? (this.popState(), this.p++) : this.emit(this.T.CallbackArgs, this.p, this.find(`)`, this.p)), !0;
	}
	shapeData(e) {
		let { T: t } = this;
		return e === 34 && this.isQuote(this.p) ? (this.pushState(Y.shapeDataStr), this.token(t.ShapeData, 1)) : e === 125 ? (this.popState(), this.token(t.ShapeDataEnd, 1)) : e !== 94 && (this.emit(t.ShapeData, this.p, this.runEndAt(this.p + 1, 16, !0)), !0);
	}
	shapeDataStr(e) {
		let { T: t } = this;
		return e === 34 && this.isQuote(this.p) ? (this.popState(), this.token(t.ShapeData, 1)) : (this.emit(t.ShapeData, this.p, this.nextQuote(this.p)), !0);
	}
};
const iv = Object.freeze([
	`TB`,
	`BT`,
	`RL`,
	`LR`,
	`TD`
]), av = Object.freeze([]);
function ov(e, t, n) {
	return {
		ID: q(...t),
		ALPHANUM: q(e.Num, e.UnicodeText, e.NodeString, e.Dir, e.Down, e.Minus, e.Comma, e.Colon, e.Amp, e.Brkt, e.Mult),
		NO_TAGS: q(e.Num, e.NodeString, e.Space, e.Minus, e.Amp, e.UnicodeText, e.Colon, e.Mult, e.Brkt, e.Style, e.LinkStyle, e.ClassDef, e.Class, e.Click, e.Graph, e.Dir, ...n, e.End, e.Down, e.Up, e.StartLink),
		STYLE_PART: q(e.Num, e.NodeString, e.Colon, e.Space, e.Brkt, e.Style),
		TEXT_PART: q(e.Text, e.TagStart, e.TagEnd, e.UnicodeText),
		EDGE_PART: q(e.EdgeText, e.UnicodeText),
		NONE: q(),
		LEXER_MODE: q(e.Text, e.EdgeText, e.Str, e.MdStr, e.ShapeData, e.Click, e.CallbackName, e.CallbackArgs),
		KEYWORDS: q(e.End, e.Graph, ...n)
	};
}
function sv(e, t, n) {
	return q(...t, ...n, e.StyleSeparator, e.Semi, e.Space, e.NoDir, e.Pipe, e.SQE, e.PE, e.DiamondStop, e.StadiumEnd, e.SubroutineEnd, e.CylinderEnd, e.DoubleCircleEnd, e.EllipseEnd, e.TrapEnd, e.InvTrapEnd, e.TagStart, e.ShapeDataEnd, e.Sep);
}
function cv(e, t, n) {
	let { keywords: r, separators: i, names: a } = t, { ID_KINDS: o, LINK_KINDS: s, SHAPE_KINDS: c } = n;
	return new f_([
		["`&`", [e.Amp]],
		["a link number such as `0`", [e.Num]],
		[`a node id`, o],
		["a link such as `-->`", s],
		["a node shape such as `[text]`", c],
		[`label text`, [
			e.Text,
			e.TagStart,
			e.EdgeText
		]],
		[`a quoted string`, [e.Str, e.MdStr]],
		["`]`", [e.SQE]],
		["`)`", [e.PE]],
		["`}`", [e.DiamondStop]],
		["`|`", [e.Pipe]],
		["`])`", [e.StadiumEnd]],
		["`]]`", [e.SubroutineEnd]],
		["`)]`", [e.CylinderEnd]],
		["`)))`", [e.DoubleCircleEnd]],
		["`-)`", [e.EllipseEnd]],
		["`\\]`", [e.TrapEnd]],
		["`/]`", [e.InvTrapEnd]],
		["`:::`", [e.StyleSeparator]],
		[a.separator, [
			K.Newline,
			e.Semi,
			...i
		]],
		[`a space`, [e.Space]],
		["a direction such as `TD` or `LR`", [e.Dir, e.NoDir]],
		[a.header, [e.Graph]],
		["`end`", [e.End]],
		[a.statement, [
			e.Style,
			e.LinkStyle,
			e.ClassDef,
			e.Class,
			e.Click,
			...r,
			e.AccTitle,
			e.AccDescr,
			e.AccDescrMultilineValue,
			e.DirectionTB,
			e.DirectionBT,
			e.DirectionLR,
			e.DirectionRL,
			e.DirectionTD
		]],
		["`default`", [e.Default]],
		["`interpolate`", [e.Interpolate]],
		["`href`", [e.Href]],
		["a link target such as `_blank`", [e.LinkTarget]],
		[`${a.data} \`@{ … }\``, [e.ShapeData]],
		...(t.expected ?? []).map(([e, t]) => [e, [...t]]),
		["`}`", [e.ShapeDataEnd]],
		[`the end of the text`, [K.EOF, e.Eof]]
	]);
}
function lv(e, t) {
	let { keywords: n, separators: r, names: i } = t, a = [
		e.Num,
		e.NodeString,
		e.Down,
		e.Minus,
		e.Default,
		e.Comma,
		e.Colon,
		e.Amp,
		e.Brkt,
		e.Mult,
		e.UnicodeText
	], o = [
		K.Newline,
		e.Semi,
		e.Eof,
		...r
	], s = [
		K.Comment,
		K.Directive,
		e.ClickKeyword
	], c = [
		...t.starts ?? [],
		e.Style,
		e.LinkStyle,
		e.ClassDef,
		e.Class,
		e.Click,
		...n,
		e.AccTitle,
		e.AccDescr,
		e.NodeString
	], l = [
		...c,
		e.AccDescrMultilineValue,
		e.DirectionTB,
		e.DirectionBT,
		e.DirectionRL,
		e.DirectionLR,
		e.DirectionTD
	], u = [
		...l,
		e.Semi,
		K.Newline,
		e.Space,
		e.Eof,
		...r,
		K.EOF
	], d = [e.Space, K.Newline], f = [
		e.SQS,
		e.PS,
		e.DiamondStart,
		e.StadiumStart,
		e.SubroutineStart,
		e.CylinderStart,
		e.DoubleCircleStart,
		e.EllipseStart,
		e.TrapStart,
		e.InvTrapStart,
		e.TagEnd,
		e.VertexWithPropsStart
	], p = [
		e.Link,
		e.StartLink,
		e.LinkId
	], m = [
		e.Semi,
		K.Newline,
		...r
	];
	return {
		...ov(e, a, n),
		SHAPES: {
			[e.SQS]: [
				`square`,
				e.SQE,
				`node label`,
				"`]`"
			],
			[e.DoubleCircleStart]: [
				`doublecircle`,
				e.DoubleCircleEnd,
				`node label`,
				"`)))`"
			],
			[e.EllipseStart]: [
				`ellipse`,
				e.EllipseEnd,
				`node label`,
				"`-)`"
			],
			[e.StadiumStart]: [
				`stadium`,
				e.StadiumEnd,
				`node label`,
				"`])`"
			],
			[e.SubroutineStart]: [
				`subroutine`,
				e.SubroutineEnd,
				`node label`,
				"`]]`"
			],
			[e.CylinderStart]: [
				`cylinder`,
				e.CylinderEnd,
				`node label`,
				"`)]`"
			],
			[e.TagEnd]: [
				`odd`,
				e.SQE,
				`node label`,
				"`]`"
			]
		},
		LINE_END: o,
		LINE_END_SET: q(...o),
		READ_PAST: q(...s),
		PARSER_TRIVIA: q(...s, K.Space),
		BOUNDARY: q(K.EOF, e.Eof, K.Newline, e.Semi, ...r),
		STATEMENT_START: c,
		STATEMENT_KINDS: l,
		DOC_KINDS: u,
		BLOCK_DOC_KINDS: [...u, e.End],
		BLANKS: d,
		HEADER_START: [
			...d,
			...r,
			e.Graph
		],
		HEADER_SKIP: q(...d, ...r),
		DIR_KINDS: [e.NoDir, e.Dir],
		AFTER_DIR: [e.Space, ...o],
		AFTER_DIR_END: q(...m),
		AFTER_DIR_WANT: r.length === 0 ? o : m,
		SHAPE_KINDS: f,
		GRAPH: [e.Graph],
		PS_ONLY: [e.PS],
		DIAMOND_ONLY: [e.DiamondStart],
		TRAP_ENDS: [e.TrapEnd, e.InvTrapEnd],
		STYLE_SEPARATOR: [e.StyleSeparator],
		SHAPE_DATA: [e.ShapeData],
		SHAPE_DATA_PARTS: [e.ShapeData, e.ShapeDataEnd],
		SPACE: [e.Space],
		AMP: [e.Amp],
		LINK_KINDS: p,
		LINK_AFTER_ID: [e.Link, e.StartLink],
		AFTER_EDGE_LABEL: [e.Space, e.NodeString],
		PIPE: [e.Pipe],
		COMMA: [e.Comma],
		STYLE_WANT: [e.NodeString],
		TEXT_WANT: [e.Text, e.Str],
		EDGE_WANT: [e.EdgeText, e.Str],
		NO_TAGS_WANT: [e.NodeString, e.Str],
		STR_WANT: [e.Str],
		LINK_STYLE_INDEX: [e.Default, e.Num],
		INTERPOLATE_OR_STYLE: [e.Interpolate, e.NodeString],
		CLICK_ACTION: [
			e.CallbackName,
			e.Href,
			e.Str,
			e.NodeString
		],
		CALLBACK_ARGS: [e.CallbackArgs],
		LINK_TARGET_OR_TOOLTIP: [e.LinkTarget, e.Str],
		BLOCK_HEADER: [e.Space, ...o],
		PROBE_FOLLOWS: sv(e, f, p),
		EXPECTED: cv(e, t, {
			ID_KINDS: a,
			LINK_KINDS: p,
			SHAPE_KINDS: f
		}),
		STATEMENT_HINTS: {
			[e.Style]: "write it as `style <node id> <styles>`, e.g. `style A fill:#f9f,stroke:#333`",
			[e.ClassDef]: "write it as `classDef <name> <styles>`, e.g. `classDef hot fill:#f96`",
			[e.Class]: "write it as `class <node ids> <class name>`, e.g. `class A,B hot`",
			[e.LinkStyle]: "write it as `linkStyle <link numbers or default> <styles>`, e.g. `linkStyle 0,1 stroke:red`",
			[e.Click]: "write it as `click <node id> <callback>` or `click <node id> \"<url>\"`, e.g. `click A \"https://example.com\"`",
			...t.hints
		},
		dataName: i.data,
		linkHint: t.linkHint
	};
}
var uv = class extends Error {};
const X = new uv(), dv = `%>@#`, fv = `\\x00-\\x08\\x0b\\x0c\\x0e-\\x1f\\x7f\\ud800-\\udfff\\ufffe\\uffff`;
function pv(e = dv) {
	let t = RegExp(`[${e}]`, `u`), n = RegExp(`[${e}]`, `gu`), r = (e) => {
		let t = e.charCodeAt(0);
		return `%${t.toString(16).toUpperCase().padStart(t < 128 ? 2 : 4, `0`)}`;
	};
	return (e) => t.test(e) ? e.replace(n, r) : e;
}
function mv(e, t) {
	if (e === K.EOF) return `the end of the text`;
	if (e === K.Newline) return `a line break`;
	let n = t.trim(), r = n.split(`
`, 1)[0] ?? ``;
	return r.length > 24 || r !== n ? `\`${r.slice(0, 24)}…\`` : `\`${r}\``;
}
function hv(e, t = {
	start: e.length,
	end: e.length
}) {
	return {
		message: `The text ends here.`,
		range: t
	};
}
function gv(e, t) {
	return { related: [hv(e, t)] };
}
const _v = /[\r#}]/g;
function vv(e) {
	return {
		maxEdges: e.maxEdges ?? t.maxEdges,
		maxNodes: e.maxNodes ?? t.maxNodes,
		inheritDir: e.inheritDir ?? !1
	};
}
var yv = class {
	src;
	options;
	dialect;
	T;
	tb;
	pre;
	view;
	st = new t1();
	ids;
	db;
	fullTokens;
	tokens;
	i = 0;
	probe;
	viewFrom;
	lines;
	opens = [];
	hint;
	restartFrom = -1;
	lastRestart = -1;
	restarts = 0;
	children = [];
	frames = [];
	maxDepth;
	list = [];
	collect = !1;
	body;
	constructor(e, n, r) {
		this.src = e, this.options = n, this.dialect = r, this.T = r.kinds;
		let i = this.tb = r.tables, a = this.pre = n.preprocessed ?? k(e);
		this.view = r.view(e, a, n), n.preprocessed || this.st.diagnostics.list.push(...a.diagnostics), this.ids = this.st.ids, this.db = r.builder(n, this.st.diagnostics), this.maxDepth = n.maxDepth ?? t.maxDepth, this.body = this.children;
		let o = n.probe === void 0 ? void 0 : new v_(e, n.probe, i.PROBE_FOLLOWS);
		this.viewFrom = a.bodyStart, this.probe = o, this.fullTokens = r.lex(e, a.bodyStart, this.view, !0, o), this.tokens = b_(this.fullTokens, i.PARSER_TRIVIA), o && (a.frontMatter && o.offset < a.bodyStart ? o.outside(`frontMatter`) : o.trivia(this.fullTokens));
	}
	kind(e = this.i) {
		return this.tokens.kind[e] ?? K.EOF;
	}
	start(e) {
		return this.tokens.start[e] ?? 0;
	}
	end(e) {
		return this.tokens.end[e] ?? 0;
	}
	lo = 0;
	hi = 0;
	raw(e = this.i) {
		let { src: t, view: n } = this, r = this.start(e), i = this.end(e);
		return n.holes.length === 0 && !n.mask && (r > this.hi && (_v.lastIndex = this.lo = r - 1, this.hi = _v.test(t) ? _v.lastIndex - 1 : t.length), r > this.lo && i <= this.hi) ? t.slice(r, i) : b1(t, r, i, n);
	}
	tested(e) {
		let t = this.probe;
		t?.isAt(this.tokens, this.i, this.viewFrom) && t.tested(e, this.start(this.i));
	}
	tokStart(e) {
		let { src: t, T: n } = this, r = this.start(e), i = this.kind(e);
		return i === n.Str && t[r - 1] === `"` ? r - 1 : i === n.MdStr && t.startsWith("\"`", r - 2) ? r - 2 : i === n.Click ? this.keywordBefore(r, `click`, !1) ?? r : i === n.AccDescrMultilineValue ? this.keywordBefore(r, `accDescr`, !0) ?? r : r;
	}
	keywordBefore(e, t, n) {
		let { src: r } = this, i = e;
		for (; i > 0 && S(r.charCodeAt(i - 1));) i--;
		if (n) {
			if (r.charCodeAt(i - 1) !== 123) return;
			for (i--; i > 0 && S(r.charCodeAt(i - 1));) i--;
		}
		return r.startsWith(t, i - t.length) ? i - t.length : void 0;
	}
	tokEnd(e) {
		let { T: t } = this, n = this.end(e), r = this.kind(e);
		return r === t.Str && this.src[n] === `"` ? n + 1 : r === t.MdStr && this.src.startsWith("`\"", n) ? n + 2 : r === t.AccDescrMultilineValue && this.src.charCodeAt(n) === 125 ? n + 1 : n;
	}
	range(e, t = e) {
		return {
			start: this.tokStart(e),
			end: this.tokEnd(t)
		};
	}
	span(e) {
		let t = this.tokStart(e);
		return {
			start: t,
			end: this.i > e ? this.tokEnd(this.i - 1) : t
		};
	}
	runText(e, t) {
		let n = ``;
		for (let r = e; r < t; r++) n += this.raw(r);
		return n;
	}
	lineOf(e) {
		return (this.lines ??= new s(this.src)).position(e).line + 1;
	}
	found(e = this.i) {
		let { T: t } = this, n = this.kind(e);
		if (n === K.EOF || n === t.Eof) return `the end of the text`;
		if (n === K.Newline) return `a line break`;
		if (n === t.Space) return `a space`;
		if (n === K.Error) return `the character \`${this.raw(e)}\``;
		let { src: r } = this, i = (n === t.Str || n === t.MdStr ? r.slice(this.tokStart(e), this.start(e)) + this.raw(e) + r.slice(this.end(e), this.tokEnd(e)) : this.raw(e)).trim();
		return i.length > 24 ? `\`${i.slice(0, 24)}…\`` : `\`${i}\``;
	}
	lineBreakAfter(e) {
		let { src: t } = this, n = e;
		for (; n < t.length && t[n] !== `
` && t[n] !== `\r`;) n++;
		return n;
	}
	boundaryAfter(e) {
		let { src: t } = this, n = e;
		for (; n < t.length && t[n] !== `
` && t[n] !== `\r` && t[n] !== `;`;) n++;
		return n;
	}
	restartAt(e) {
		e > this.lastRestart && e <= this.src.length && this.restarts < 64 && (this.restartFrom = e);
	}
	hintFor(e) {
		if (/^\s*[-=.<>ox~]+\s*$/.test(e) && /[-=.~]/.test(e)) return this.tb.linkHint;
	}
	fail(e, t) {
		this.tested(e);
		let { st: n, opens: r, tb: i } = this, a = this.kind(), o = this.range(this.i);
		this.unclosedString(a, o);
		let s = r[r.length - 1];
		throw s && this.unclosed(s, a, o, e), this.restartAt(r.length > 0 || J(i.LEXER_MODE, a) || a === K.Error && this.raw() === `#` ? this.lineBreakAfter(o.start) : this.boundaryAfter(o.start)), a === K.Error && this.badCharacter(e, t, o), n.diagnostics.unexpected(`UNEXPECTED`, o, i.EXPECTED.names(e), this.found(), void 0, t ?? this.explain(e, s !== void 0)), X;
	}
	unclosedString(e, t) {
		let { st: n, src: r, T: i } = this;
		if (e !== K.EOF) return;
		let a = this.i - 1, o = this.kind(a);
		if (o !== i.Str && o !== i.MdStr || this.end(a) < r.length) return;
		let s = {
			start: this.tokStart(a),
			end: this.start(a)
		};
		throw n.diagnostics.error(`UNCLOSED_STRING`, o === i.MdStr ? `Unclosed markdown string: this string has no closing backtick and quote. Add a closing backtick and quote.` : "Unclosed string: this string has no closing quote. Add `\"` to close it.", s, gv(r, t)), this.restartAt(this.lineBreakAfter(s.end)), X;
	}
	unclosed(e, t, n, r) {
		let { st: i, src: a, tb: o } = this, s = t === K.EOF;
		if (!s && this.lineOf(n.start) <= this.lineOf(e.range.start)) return;
		let c = s ? `` : ` before ${this.found()}`;
		throw i.diagnostics.error(`UNCLOSED`, `Unclosed ${e.what}: the \`${a.slice(e.range.start, e.range.end)}\` has no closing ${e.closer}${c}. Add ${e.closer} to close it.`, e.range, {
			expected: o.EXPECTED.names(r),
			related: [s ? hv(a, n) : {
				message: `Found here.`,
				range: n
			}]
		}), this.restartAt(this.lineBreakAfter(e.range.end)), X;
	}
	badCharacter(e, t, n) {
		let { st: r, src: i, tb: a } = this, o = this.raw();
		if (o === `#` && /^#\w+;/.test(i.slice(n.start, n.start + 40))) throw r.diagnostics.error(`ENTITY_OUTSIDE_LABEL`, "Entities such as `#quot;` work only inside labels: put the text in a label, e.g. `A[\"#quot;\"]`.", n), X;
		let s = t ?? this.hintFor(o);
		throw r.diagnostics.error(`UNEXPECTED_CHARACTER`, `Unexpected character \`${o}\`${s ? `; ${s}` : ``}.`, n, { expected: a.EXPECTED.names(e) }), X;
	}
	explain(e, t) {
		let { T: n, tb: r } = this, i = this.kind(), a = this.raw();
		if (t && /^[[\](){}|]/.test(a)) return "to use brackets in a label, put it in quotes, e.g. `A[\"a (b)\"]`";
		if (t && (i === n.Str || i === n.MdStr)) return "to use quotes in a label, quote it all and write them as `#quot;`, e.g. `A[\"say #quot;hi#quot;\"]`";
		let o = this.hintFor(a);
		if (o) return o;
		if (J(r.KEYWORDS, i)) {
			let e = a.trim();
			return `\`${e}\` is a keyword: use another node id, and \`${e}\` as its label if needed, e.g. \`X[${e}]\``;
		}
		return e === r.LINE_END && J(r.ID, i) ? "put each statement on its own line, or separate them with `;`" : this.hint;
	}
	recover() {
		this.opens.length = 0;
		let { probe: e, tb: t } = this;
		if (this.restartFrom < 0) {
			e?.freeze(), this.i = x_(this.tokens, this.i, t.BOUNDARY);
			return;
		}
		let n = this.restartFrom;
		this.restartFrom = -1, this.lastRestart = n, this.restarts++;
		let r = e !== void 0 && n < e.offset ? e : void 0;
		r ? r.reset() : e?.freeze(!0), this.tokens = b_(this.dialect.lex(this.src, n, this.view, !1, r), t.PARSER_TRIVIA), this.viewFrom = n, this.i = 0;
	}
	expect(e, ...t) {
		return this.probe !== void 0 && this.tested([e, ...t]), this.kind() !== e && this.fail([e, ...t]), this.i++;
	}
	separator() {
		let { tb: e } = this;
		this.tested(e.LINE_END), J(e.LINE_END_SET, this.kind()) || this.fail(e.LINE_END), this.i++;
	}
	run(e, t) {
		this.tested(t), J(e, this.kind()) || this.fail(t);
		let n = this.i++;
		for (; this.tested(t), J(e, this.kind());) this.i++;
		return [this.runText(n, this.i), this.span(n)];
	}
	idString() {
		return this.run(this.tb.ID, this.tb.STYLE_WANT);
	}
	alphaNum() {
		return this.run(this.tb.ALPHANUM, this.tb.STYLE_WANT);
	}
	labelRun(e, t, n) {
		let { T: r } = this, i = this.i;
		this.tested(t);
		let a = this.kind(), o;
		if (a === r.Str || a === r.MdStr) o = a === r.Str ? n : `markdown`;
		else if (J(e, a)) o = `text`;
		else return this.fail(t);
		for (this.i++; this.tested(t), J(e, this.kind());) this.i++;
		return {
			text: this.runText(i, this.i),
			type: o,
			range: this.span(i)
		};
	}
	text() {
		return this.labelRun(this.tb.TEXT_PART, this.tb.TEXT_WANT, `string`);
	}
	edgeText() {
		return this.labelRun(this.tb.EDGE_PART, this.tb.EDGE_WANT, `string`);
	}
	textNoTags() {
		return this.labelRun(this.tb.NO_TAGS, this.tb.NO_TAGS_WANT, `text`);
	}
	open(e, t) {
		this.opens.push({
			range: this.range(this.i),
			what: e,
			closer: t
		}), this.i++;
	}
	closer(e) {
		this.expect(e, this.T.Text), this.opens.pop();
	}
	dataBlock() {
		let { src: e, T: t, tb: n } = this, r = this.range(this.i);
		this.i++;
		let i = {
			built: ``,
			inString: !1
		}, a, o = r;
		for (; this.dataPieces(i), this.kind() !== t.ShapeDataEnd && (this.opens.push({
			range: o,
			what: n.dataName,
			closer: "`}`"
		}), this.fail([t.ShapeDataEnd])), a = this.start(this.i), this.i++, this.tested(n.SHAPE_DATA), this.kind() === t.ShapeData;) o = this.range(this.i), this.i++;
		let { built: s } = i, c = {
			start: r.end,
			end: a
		};
		return {
			built: s,
			opener: r,
			whole: {
				start: r.start,
				end: a + 1
			},
			inner: c,
			inPlace: e.slice(c.start, c.end) === s && !s.includes(`#`),
			multiline: s.includes(`
`)
		};
	}
	dataPieces(e) {
		let { T: t, tb: n } = this;
		for (;;) {
			if (this.tested(n.SHAPE_DATA_PARTS), this.kind() !== t.ShapeData) return;
			let r = this.raw();
			r === `"` && this.end(this.i) === this.start(this.i) + 1 ? (e.inString = !e.inString, e.built += r) : e.built += e.inString ? r.replace(/\n\s*/g, `<br/>`) : r, this.i++;
		}
	}
	readData(e, t) {
		let { built: n, whole: r, inner: i, inPlace: a, multiline: o } = e;
		return a ? O(this.src, o ? i : {
			start: t,
			end: r.end
		}) : O(o ? n + `
` : `{
${n}
}`);
	}
	reportData(e, t, n) {
		let { st: r } = this;
		for (let i of e) {
			let e = t ? i.range : n;
			i.severity === `error` ? r.diagnostics.error(`SHAPE_DATA`, i.message, e) : r.diagnostics.warning(i.code, i.message, e);
		}
	}
};
function bv(e) {
	return e === `markdown` || e === `string` || e === `text` ? e : `markdown`;
}
function xv(e, t) {
	let n = t === void 0 ? /^`([^`]*)`$/.exec(e.trim())?.[1] : void 0;
	return n === void 0 ? {
		text: e,
		labelType: t === void 0 ? `text` : bv(t)
	} : {
		text: n,
		labelType: `markdown`
	};
}
function Sv(e) {
	return e.startsWith(`"`) && e.endsWith(`"`) ? e.substring(1, e.length - 1) : e;
}
function Cv(e, t) {
	let n = 0;
	for (let r of t) r === e && n++;
	return n;
}
var wv = class {
	options;
	direction = `TB`;
	vertices = /* @__PURE__ */ new Map();
	edges = [];
	classes = /* @__PURE__ */ new Map();
	tooltips = /* @__PURE__ */ new Map();
	links = [];
	callbacks = [];
	defaultInterpolate;
	defaultStyle;
	accTitle = ``;
	accDescr = ``;
	edgeById = /* @__PURE__ */ new Map();
	indexed = 0;
	userIds = !1;
	pairCount = /* @__PURE__ */ new Map();
	limitHit = /* @__PURE__ */ new Set();
	constructor(e) {
		this.options = e;
	}
	atNodeLimit(e) {
		return this.vertices.size < this.options.maxNodes ? !1 : (this.limitHit.has(`nodes`) || (this.limitHit.add(`nodes`), this.options.error(a.maxNodes, `Node limit exceeded: the diagram has more than ${this.options.maxNodes} nodes. The limit is set by the page or app that renders the diagram.`, e)), !0);
	}
	listed(e) {
		let t = /* @__PURE__ */ new Set(), n = [], r, i = (e) => {
			e.trim() !== `` && !t.has(e) && (t.add(e), n.push(e));
		};
		for (let t of e) typeof t == `string` ? i(t) : `stmt` in t ? r = t.value : t.forEach(i);
		return r === void 0 && this.options.inheritDir && (r = this.direction), {
			nodeList: n,
			dir: r
		};
	}
	hasEdge(e) {
		return this.edgeNamed(e) !== void 0;
	}
	edgeNamed(e) {
		if (!this.userIds && !e.startsWith(`L_`)) return;
		let { edges: t, edgeById: n } = this;
		for (; this.indexed < t.length; this.indexed++) {
			let e = t[this.indexed];
			e && !n.has(e.id) && n.set(e.id, e);
		}
		return n.get(e);
	}
	edgeData(e, t, n) {
		let r = (r, i) => {
			this.options.warn(`EDGE_DATA_DROPPED`, `Edge ${JSON.stringify(e.id)}: ${r} must be ${i}; ${JSON.stringify(t[r])} was ignored.`, n);
		}, { animate: i, animation: a, curve: o } = t;
		i !== void 0 && (typeof i == `boolean` ? e.animate = i : i === `true` || i === `false` ? e.animate = i === `true` : r(`animate`, `true or false`)), a !== void 0 && (a === `fast` || a === `slow` ? e.animation = a : r(`animation`, `fast or slow`)), o !== void 0 && (typeof o == `string` ? e.interpolate = o : r(`curve`, `a curve name`));
	}
	addSingleLink(e) {
		let { start: t, end: n, info: r, id: i, ast: a } = e, o = {
			id: ``,
			ast: a,
			isUserDefinedId: !1,
			start: t,
			end: n,
			type: r.type,
			stroke: r.stroke,
			text: ``,
			labelType: `text`,
			classes: []
		};
		r.length !== void 0 && (o.length = r.length > 10 ? 10 : r.length);
		let s = this.edgeOf(o, r);
		this.defaultInterpolate !== void 0 && (s.interpolate = this.defaultInterpolate), r.text !== void 0 && (s.text = Sv(r.text.text.trim()), s.labelType = bv(r.text.type));
		let c = this.pairCount.get(t);
		c || this.pairCount.set(t, c = /* @__PURE__ */ new Map());
		let l = c.get(n) ?? 0;
		i && !this.hasEdge(i) ? (s.id = i, s.isUserDefinedId = !0, this.userIds = !0) : s.id = `L_${t}_${n}_${l === 0 ? 0 : l + 1}`, this.edges.push(s), c.set(n, l + 1);
	}
	addLink(e) {
		let { starts: t, ends: n, info: r, astFor: i, at: o } = e;
		if (this.limitHit.has(`edges`)) return;
		let s = this.options.maxEdges, c = this.edges.length + t.length * n.length;
		if (c > s) {
			this.limitHit.add(`edges`), this.options.error(a.maxEdges, `Edge limit exceeded: the diagram asks for ${c} edges, but the limit is ${s}. The limit is set by the page or app that renders the diagram.`, o);
			return;
		}
		let l = r.id?.replace(`@`, ``), u = t[t.length - 1], d = n[0];
		for (let e of t) for (let t of n) {
			let n = e === u && t === d ? l : void 0;
			this.addSingleLink({
				start: e,
				end: t,
				info: r,
				id: n,
				ast: i(e, t)
			});
		}
	}
	edgeAt(e, t) {
		let n = /^(?:0|[1-9]\d*)$/.test(e) ? this.edges[Number(e)] : void 0;
		return n || this.options.error(`LINK_STYLE_INDEX`, this.noEdgeAt(e), t), n;
	}
	updateLinkInterpolate(e, t, n) {
		for (let r of e) if (r === "default") this.defaultInterpolate = t;
		else {
			let e = this.edgeAt(r, n);
			if (!e) return !1;
			e.interpolate = t;
		}
		return !0;
	}
	updateLink(e, t, n) {
		for (let r of e) {
			if (r === "default") {
				this.defaultStyle = t;
				continue;
			}
			let e = this.edgeAt(r, n);
			if (!e) return !1;
			e.style = t, t.length > 0 && !t.some((e) => e.startsWith(`fill`)) && t.push(`fill:none`);
		}
		return !0;
	}
	addClass(e, t) {
		let n = t.join(), r = n.includes(`\\,`) || n.includes(`§§§`) ? n.replace(/\\,/g, `§§§`).replace(/,/g, `;`).replace(/§§§/g, `,`).split(`;`) : n.split(/[,;]/);
		for (let t of e.split(`,`)) {
			let e = this.classes.get(t);
			e === void 0 && (e = {
				id: t,
				styles: [],
				textStyles: []
			}, this.classes.set(t, e));
			for (let t of r) t.includes(`color`) && e.textStyles.push(t.replace(`fill`, `bgFill`)), e.styles.push(t);
		}
	}
	setDirection(e) {
		let t = e.trim();
		t.includes(`<`) && (t = `RL`), t.includes(`^`) && (t = `BT`), t.includes(`>`) && (t = `LR`), t.includes(`v`) && (t = `TB`), t === `TD` && (t = `TB`), this.direction = t;
	}
	setClass(e, t) {
		for (let n of e.split(`,`)) this.vertices.get(n)?.classes.push(t), this.edgeNamed(n)?.classes.push(t), this.container(n)?.classes.push(t);
	}
	setTooltip(e, t) {
		for (let n of e.split(`,`)) this.tooltips.set(n, t);
	}
	setLink(e, t, n, r) {
		let i = t.trim();
		for (let t of e.split(`,`)) {
			this.links.push(r === void 0 ? {
				id: t,
				url: i,
				range: n
			} : {
				id: t,
				url: i,
				target: r,
				range: n
			});
			let e = this.vertices.get(t);
			e !== void 0 && (e.link = i, r === void 0 ? delete e.linkTarget : e.linkTarget = r);
		}
		this.setClass(e, `clickable`);
	}
	setClickEvent(e, t, n, r) {
		for (let i of e.split(`,`)) this.callbacks.push(r === void 0 ? {
			id: i,
			name: t,
			range: n
		} : {
			id: i,
			name: t,
			args: r,
			range: n
		});
		this.setClass(e, `clickable`);
	}
	setAccTitle(e) {
		this.accTitle = e.replace(/^\s+/g, ``);
	}
	setAccDescription(e) {
		this.accDescr = e.replace(/\n\s+/g, `
`);
	}
};
function Tv(e) {
	if (e.length < 8) return (t) => e.find((e) => e.name === t);
	let t = /* @__PURE__ */ new Map();
	for (let n of e) t.has(n.name) || t.set(n.name, n);
	return (e) => t.get(e);
}
var Ev = class extends yv {
	ownStatement(e, t) {}
	creates(e) {
		return e.trim() !== ``;
	}
	mentionParts(e, t, n) {
		return t;
	}
	notDirection(e) {}
	styledOnly = /* @__PURE__ */ new Map();
	nodeAst(e) {
		return this.db.vertices.get(e)?.ast ?? T_(e);
	}
	nodeMention(e) {
		return this.styledOnly.size > 0 && this.styledOnly.delete(e), this.ids.node(e);
	}
	nodeSymbol(e, t) {
		let n = this.db.vertices.has(e);
		if (!n && this.db.hasEdge(e)) return this.edgeSymbol(e, t);
		let r = !n && this.creates(e);
		this.st.symbol(e, `node`, t, r ? `def` : `ref`);
	}
	namesEdge(e) {
		return !this.db.vertices.has(e) && this.db.hasEdge(e);
	}
	classTarget(e, t) {
		this.namesEdge(e) ? this.edgeSymbol(e, t) : this.st.symbol(e, `node`, t, `ref`);
	}
	edgeSymbol(e, t) {
		this.st.symbol(e, `edge`, t, `ref`);
		let n = this.db.edgeNamed(e);
		if (!n || n.isUserDefinedId || this.src.slice(t.start, t.end) !== e) return;
		let { start: r, end: i } = n;
		if (!e.startsWith(`L_${r}_${i}_`)) return;
		let a = t.start + 2, o = a + r.length + 1;
		this.st.symbol(r, `node`, {
			start: a,
			end: a + r.length
		}, `ref`), this.st.symbol(i, `node`, {
			start: o,
			end: o + i.length
		}, `ref`);
	}
	vertex() {
		let e = this.i, [t, n] = this.idString();
		this.nodeSymbol(t, n);
		let r = {
			id: this.nodeMention(t),
			type: `Node`,
			range: n,
			name: t,
			nameRange: n
		}, i = this.i, a = this.shape();
		return this.db.addVertex(t, this.nodeAst(t), n, this.mentionParts(r, a, i)), a.type !== void 0 && (r.shape = a.type), a.label && (r.label = a.label), r.range = this.span(e), r;
	}
	shape() {
		let { T: e, tb: t } = this;
		this.tested(t.SHAPE_KINDS);
		let n = this.kind(), r = t.SHAPES[n];
		if (r) {
			this.open(r[2], r[3]);
			let e = this.text();
			return this.closer(r[1]), {
				label: e,
				type: r[0]
			};
		}
		return n === e.PS || n === e.DiamondStart ? this.nestedShape(n) : n === e.VertexWithPropsStart ? this.propsShape() : n === e.TrapStart || n === e.InvTrapStart ? this.trapShape(n) : {};
	}
	nestedShape(e) {
		let { T: t, tb: n } = this, r = e === t.PS, i = r ? t.PE : t.DiamondStop, a = r ? "`)`" : "`}`";
		if (this.open(`node label`, a), this.tested(r ? n.PS_ONLY : n.DIAMOND_ONLY), this.kind() !== e) {
			let e = this.text();
			return this.closer(i), {
				label: e,
				type: r ? `round` : `diamond`
			};
		}
		this.open(`node label`, a);
		let o = this.text();
		return this.closer(i), this.closer(i), {
			label: o,
			type: r ? `circle` : `hexagon`
		};
	}
	propsShape() {
		let { T: e } = this;
		this.open(`node label`, "`]`");
		let t = this.raw(this.expect(e.NodeString));
		this.expect(e.Colon);
		let n = this.raw(this.expect(e.NodeString));
		this.expect(e.Pipe);
		let r = this.text();
		return this.closer(e.SQE), {
			label: r,
			type: `rect`,
			props: Object.fromEntries([[t, n]])
		};
	}
	trapShape(e) {
		let { T: t, tb: n } = this, r = e === t.TrapStart;
		this.open(`node label`, r ? "`\\]` or `/]`" : "`/]` or `\\]`");
		let i = this.text();
		return this.tested(n.TRAP_ENDS), this.kind() === (r ? t.InvTrapEnd : t.TrapEnd) ? (this.i++, this.opens.pop(), {
			label: i,
			type: r ? `lean_right` : `lean_left`
		}) : (this.closer(r ? t.TrapEnd : t.InvTrapEnd), {
			label: i,
			type: r ? `trapezoid` : `inv_trapezoid`
		});
	}
	styledVertex() {
		let e = this.vertex();
		if (this.tested(this.tb.STYLE_SEPARATOR), this.kind() === this.T.StyleSeparator) {
			this.i++;
			let [t, n] = this.idString();
			this.st.symbol(t, `class`, n, `ref`), this.db.setClass(e.name, t), e.className = t, e.range = {
				start: e.range.start,
				end: n.end
			};
		}
		return e;
	}
	applyData(e, t) {
		this.db.addVertex(e.name, this.nodeAst(e.name), t.range, this.mentionParts(e, { data: t.value })), e.dataRange = t.range, e.range = {
			start: e.range.start,
			end: t.range.end
		};
	}
	node(e) {
		let { T: t, tb: n } = this, r = this.styledVertex(), i = [r];
		for (e.push(r);;) {
			this.tested(n.SHAPE_DATA), this.dialect.dataBlanks && this.kind() === t.Space && this.kind(this.i + 1) === t.ShapeData && this.i++;
			let a = this.kind() === t.ShapeData ? this.shapeData() : void 0;
			this.tested(n.SPACE);
			let o = this.kind() === t.Space && this.ampersand(!!a) ? this.styledVertex() : void 0;
			if (a && this.applyData(r, a), !o) return i;
			i.push(o), e.push(o), r = o;
		}
	}
	ampersand(e) {
		let { T: t, tb: n } = this;
		do
			this.i++, this.tested(n.SPACE);
		while (this.kind() === t.Space);
		if (this.tested(n.AMP), this.kind() !== t.Amp) return e && !this.dialect.dataBlanks && this.fail([t.Amp], `after ${n.dataName} \`@{ … }\` only \`&\` and another node may follow on the line`), !1;
		this.i++, this.tested(n.SPACE), this.kind() !== t.Space && this.fail([t.Space]);
		do
			this.i++;
		while (this.kind() === t.Space);
		return !0;
	}
	link() {
		let { T: e, tb: t } = this, n = this.i, r;
		if (this.tested(t.LINK_KINDS), this.kind() === e.LinkId) {
			r = this.raw();
			let e = {
				start: this.start(this.i),
				end: this.end(this.i) - 1
			};
			this.st.symbol(r.slice(0, -1), `edge`, e, `def`), this.i++;
		}
		if (this.tested(t.LINK_AFTER_ID), this.kind() === e.Link) {
			let i = this.dialect.destructLink(this.raw(this.i++)), a;
			return r !== void 0 && (i.id = r), this.tested(t.PIPE), this.kind() === e.Pipe && (this.open(`edge label`, "`|`"), a = this.text(), i.text = {
				text: a.text,
				type: a.type
			}, this.closer(e.Pipe), this.tested(t.AFTER_EDGE_LABEL), this.kind() === e.Space && this.i++), [
				i,
				this.span(n),
				a
			];
		}
		if (this.kind() === e.StartLink) {
			let t = this.raw();
			this.opens.push({
				range: this.range(this.i),
				what: `edge label`,
				closer: "arrow such as `-->`"
			}), this.i++;
			let i = this.edgeText(), a = this.raw(this.expect(e.Link, e.EdgeText));
			this.opens.pop();
			let o = this.dialect.destructLink(a, t);
			return o.text = {
				text: i.text,
				type: i.type
			}, r !== void 0 && (o.id = r), [
				o,
				this.span(n),
				i
			];
		}
		return this.fail([e.Link, e.StartLink]);
	}
	vertexStatement(e, t) {
		let { db: n, ids: r, T: i, tb: a } = this, o = this.node(t), s = o.map((e) => e.name), c = s, l = [];
		for (;;) {
			this.tested(a.LINK_KINDS);
			let u = this.kind();
			if (u !== i.Link && u !== i.StartLink && u !== i.LinkId) return l.length === 0 ? c : [...l.reverse().flat(), ...c];
			let [d, f, p] = this.link(), m = this.node(t), h = m.map((e) => e.name), g = n.edges.length;
			n.addLink({
				starts: s,
				ends: h,
				info: d,
				astFor: (e, t) => r.edge(e, t),
				at: f
			}), this.edgeNodes(g, o, m, f, p, t), e && l.push(h), o = m, s = h;
		}
	}
	edgeNodes(e, t, n, r, i, a) {
		let { db: o } = this, s = Tv(t), c = Tv(n);
		for (let t = e; t < o.edges.length; t++) {
			let e = o.edges[t], n = s(e.start), l = c(e.end), u = {
				id: e.ast,
				type: `Edge`,
				range: {
					start: n?.range.start ?? r.start,
					end: l?.range.end ?? r.end
				},
				from: e.start,
				to: e.end,
				edgeId: e.id,
				linkRange: r
			};
			i && (u.label = i), a.push(u);
		}
	}
	style() {
		let { tb: e } = this;
		this.tested(e.STYLE_WANT), J(e.STYLE_PART, this.kind()) || this.fail([this.T.NodeString]);
		let t = this.i++;
		for (; this.tested(e.STYLE_WANT), J(e.STYLE_PART, this.kind());) this.i++;
		return this.runText(t, this.i);
	}
	stylesOpt() {
		let e = [this.style()];
		for (; this.tested(this.tb.COMMA), this.kind() === this.T.Comma;) this.i++, e.push(this.style());
		return e;
	}
	refs(e, t, n, r) {
		let i = t.start, a = this.src.slice(t.start, t.end) === e;
		for (let o of e.split(`,`)) r(o, a ? {
			start: i,
			end: i + o.length
		} : t), n.push(o), i += o.length + 1;
	}
	linkStyleStatement() {
		let { db: e, T: t, tb: n } = this, r = this.i;
		this.i++, this.expect(t.Space);
		let i = [];
		if (this.tested(n.LINK_STYLE_INDEX), this.kind() === t.Default) i.push(this.raw(this.i++));
		else for (i.push(this.raw(this.expect(t.Num, t.Default))); this.kind() === t.Comma;) this.i++, i.push(this.raw(this.expect(t.Num)));
		if (this.expect(t.Space), this.tested(n.INTERPOLATE_OR_STYLE), this.kind() !== t.Interpolate) {
			let t = this.stylesOpt();
			e.updateLink(i, t, this.span(r));
			return;
		}
		this.i++, this.expect(t.Space);
		let [a] = this.alphaNum();
		if (this.kind() === t.Space) {
			this.i++;
			let t = this.stylesOpt();
			e.updateLinkInterpolate(i, a, this.span(r)) && e.updateLink(i, t, this.span(r));
		} else e.updateLinkInterpolate(i, a, this.span(r));
	}
	expectStr(...e) {
		let { T: t, tb: n } = this;
		return this.probe !== void 0 && this.tested([t.Str, ...e]), this.kind() === t.Str ? this.labelRun(n.NONE, n.STR_WANT, `string`).text : this.fail([t.Str, ...e]);
	}
	clickStatement(e) {
		let { db: t, T: n, tb: r } = this, i = this.i, a = this.raw(this.i++);
		this.refs(a, {
			start: this.start(i),
			end: this.end(i)
		}, e, (e, t) => this.st.symbol(e, `node`, t, `ref`)), this.tested(r.CLICK_ACTION);
		let o = this.kind(), s;
		if (o === n.CallbackName) {
			let e = this.raw(this.i++);
			this.tested(r.CALLBACK_ARGS);
			let t = this.kind() === n.CallbackArgs ? this.raw(this.i++) : void 0;
			return this.callback(a, i, e, t);
		}
		if (o === n.Href) this.i++, s = this.expectStr();
		else if (o === n.Str) s = this.expectStr();
		else return this.callback(a, i, this.alphaNum()[0]);
		if (this.tested(r.SPACE), this.kind() !== n.Space) {
			t.setLink(a, s, this.span(i));
			return;
		}
		if (this.i++, this.tested(r.LINK_TARGET_OR_TOOLTIP), this.kind() === n.LinkTarget) {
			t.setLink(a, s, this.span(i), this.raw(this.i++));
			return;
		}
		let c = this.expectStr(n.LinkTarget);
		if (this.kind() === n.Space) {
			this.i++;
			let e = this.raw(this.expect(n.LinkTarget));
			t.setLink(a, s, this.span(i), e);
		} else t.setLink(a, s, this.span(i));
		t.setTooltip(a, c);
	}
	callback(e, t, n, r) {
		let { db: i } = this, a = this.tooltip();
		return i.setClickEvent(e, n, this.span(t), r), a !== void 0 && i.setTooltip(e, a), r === void 0 ? {
			targets: e.split(`,`),
			name: n
		} : {
			targets: e.split(`,`),
			name: n,
			args: r
		};
	}
	tooltip() {
		if (this.tested(this.tb.SPACE), this.kind() === this.T.Space) return this.i++, this.expectStr();
	}
	simple(e, t, n) {
		let r = this.span(t), i = e.charAt(0).toLowerCase() + e.slice(1);
		return this.st.statement(i, r), {
			id: this.ids.statement(i),
			type: e,
			range: r,
			refs: n
		};
	}
	statement(e, t) {
		let { db: n, st: r, T: i, tb: a } = this;
		this.tested(a.STATEMENT_KINDS);
		let o = this.kind();
		this.hint = a.STATEMENT_HINTS[o];
		let s = this.i, c = [];
		switch (o) {
			case i.Style: {
				this.i++, this.expect(i.Space);
				let [e, r] = this.idString();
				this.nodeSymbol(e, r), c.push(e), this.expect(i.Space);
				let a = this.stylesOpt(), o = n.vertices.has(e);
				n.addVertex(e, this.nodeAst(e), r, { styles: a });
				let l = this.simple(`Style`, s, c);
				return !o && n.vertices.has(e) && this.styledOnly.set(e, l.id), t.push(l), this.separator(), av;
			}
			case i.LinkStyle: return this.linkStyleStatement(), t.push(this.simple(`LinkStyle`, s, c)), this.separator(), av;
			case i.ClassDef: {
				this.i++, this.expect(i.Space);
				let [e, a] = this.idString();
				this.expect(i.Space);
				let o = this.stylesOpt();
				return this.refs(e, a, c, (e, t) => r.symbol(e, `class`, t, `def`)), n.addClass(e, o), t.push(this.simple(`ClassDef`, s, c)), this.separator(), av;
			}
			case i.Class: {
				this.i++, this.expect(i.Space);
				let [e, a] = this.idString();
				this.expect(i.Space);
				let [o, l] = this.idString();
				return this.refs(e, a, c, (e, t) => this.classTarget(e, t)), r.symbol(o, `class`, l, `ref`), c.push(o), n.setClass(e, o), t.push(this.simple(`Class`, s, c)), this.separator(), av;
			}
			case i.Click: {
				let e = this.clickStatement(c), n = this.simple(`Click`, s, c);
				return e !== void 0 && (n.callback = e), t.push(n), this.separator(), av;
			}
			case i.DirectionTB:
			case i.DirectionBT:
			case i.DirectionRL:
			case i.DirectionLR:
			case i.DirectionTD: return this.i++, t.push(this.simple(`Direction`, s, c)), {
				stmt: `dir`,
				value: iv[o - i.DirectionTB] ?? `TB`
			};
			default: return J(a.ID, o) ? this.chain(e, t) : this.accStatement(o, t) ?? this.ownStatement(o, t) ?? this.fail(a.STATEMENT_START);
		}
	}
	accStatement(e, t) {
		let { db: n, T: r } = this, i = this.i, a;
		if (e === r.AccTitle) this.i++, a = this.raw(this.expect(r.AccTitleValue)).trim(), n.setAccTitle(a);
		else if (e === r.AccDescr) this.i++, a = this.raw(this.expect(r.AccDescrValue)).trim(), n.setAccDescription(a);
		else if (e === r.AccDescrMultilineValue) a = this.raw(this.i++).trim(), n.setAccDescription(a);
		else return;
		return t.push(this.simple(e === r.AccTitle ? `AccTitle` : `AccDescr`, i, [])), a;
	}
	chain(e, t) {
		let n = this.i, r = [], i = this.vertexStatement(e, r), a = this.span(n);
		return this.st.statement(`chain`, a), t.push({
			id: this.ids.statement(`chain`),
			type: `Chain`,
			range: a,
			children: r
		}), this.separator(), i;
	}
	document() {
		let { frames: e, tb: t } = this;
		for (;;) {
			this.tested(e.length > 0 ? t.BLOCK_DOC_KINDS : t.DOC_KINDS);
			let n = this.kind();
			if (n === K.EOF) break;
			try {
				this.documentItem(n);
			} catch (e) {
				if (e !== X) throw e;
				this.recover();
			}
		}
		this.closeOpenBlocks();
		for (let [e, t] of this.styledOnly) {
			let n = this.db.vertices.get(e);
			n && (n.ast = t);
		}
	}
	documentItem(e) {
		if (e === this.T.End) {
			this.closeEnd();
			return;
		}
		if (this.blankItem(e) || this.block(e)) return;
		let t = this.statement(this.collect, this.body);
		this.collect && (typeof t != `object` || `stmt` in t || t.length > 0) && this.list.push(t);
	}
	blankItem(e) {
		let { T: t } = this;
		return e !== t.Semi && e !== K.Newline && e !== t.Space && e !== t.Eof ? !1 : (this.collect && this.list.push(this.raw()), this.i++, !0);
	}
	header(e) {
		let { db: t, st: n, T: r, tb: i } = this;
		for (; this.tested(i.HEADER_START), J(i.HEADER_SKIP, this.kind());) this.i++;
		let a = this.i;
		try {
			this.tested(i.GRAPH), this.kind() !== r.Graph && this.fail([r.Graph], e), this.i++, this.tested(i.DIR_KINDS), this.kind() === r.NoDir ? (this.i++, t.setDirection(`TB`)) : t.setDirection(this.headerDirection());
			let o = {
				start: this.start(a),
				end: this.end(a + 1)
			};
			this.kind(a + 1) === r.NoDir && (o.end = this.end(a)), n.statement(`header`, o);
			let s = {
				id: this.ids.statement(`header`),
				type: `Header`,
				range: o,
				keyword: this.raw(a),
				direction: t.direction
			};
			this.children.push(s);
		} catch (e) {
			if (e !== X) throw e;
			this.recover();
		}
	}
	headerDirection() {
		let { T: e, tb: t } = this;
		this.kind() === K.Error && this.unknownDirection();
		let n = this.raw(this.expect(e.Dir, e.NoDir));
		this.tested(t.AFTER_DIR);
		let r = this.kind();
		if (r === e.Space) {
			do
				this.i++, this.tested(t.BLANKS);
			while (this.kind() === e.Space);
			(r = this.kind()) !== K.Newline && this.fail([K.Newline]);
		} else J(t.AFTER_DIR_END, r) || this.fail(t.AFTER_DIR_WANT);
		return this.i++, n;
	}
	unknownDirection() {
		let { src: e, tb: t } = this, n = this.start(this.i);
		for (; n < e.length && /\s/.test(e[n] ?? ``);) n++;
		let r = n;
		for (; r < e.length && !/\s/.test(e[r] ?? ``);) r++;
		let { probe: i, tokens: a } = this;
		if (i !== void 0) for (let e = this.i; e < a.length && this.start(e) < r; e++) i.isAt(a, e, this.viewFrom) && i.tested(t.DIR_KINDS, this.start(e));
		throw this.notDirection(n), this.st.diagnostics.error(`UNKNOWN_DIRECTION`, `Unknown direction \`${e.slice(n, r)}\`: use TB, TD, BT, LR or RL (or \`>\`, \`<\`, \`^\`, \`v\`).`, {
			start: n,
			end: r
		}, { expected: t.EXPECTED.names([this.T.Dir]) }), X;
	}
	result(e) {
		let { st: t, src: n, options: r } = this;
		if (e.callbacks.length > 0 && !r.claims?.includes(`callbacks`)) {
			let n = e.callbacks[0], r = t.diagnostics.warning(`CALLBACK_IGNORED`, "`click … callback` and `call` are ignored: install the interactions plugin to run callbacks.", n?.range ?? {
				start: 0,
				end: 0
			});
			e.warnings.push(r);
		}
		let i = {
			id: `doc`,
			type: `Document`,
			range: {
				start: this.pre.bodyStart,
				end: n.length
			},
			children: this.children
		};
		return t.result(e, i, this.fullTokens, r, this.probe);
	}
};
const ey = Object.freeze([
	[
		`rect`,
		`proc`,
		`process`,
		`rectangle`,
		`squareRect`,
		`note`
	],
	[
		`rounded`,
		`event`,
		`roundedRect`,
		`state`
	],
	[
		`stadium`,
		`terminal`,
		`pill`
	],
	[
		`fr-rect`,
		`subprocess`,
		`subproc`,
		`framed-rectangle`,
		`subroutine`
	],
	[
		`cyl`,
		`db`,
		`database`,
		`cylinder`
	],
	[`circle`, `circ`],
	[
		`diam`,
		`decision`,
		`diamond`,
		`question`
	],
	[
		`hex`,
		`hexagon`,
		`prepare`
	],
	[
		`lean-r`,
		`lean-right`,
		`in-out`,
		`lean_right`
	],
	[
		`lean-l`,
		`lean-left`,
		`out-in`,
		`lean_left`
	],
	[
		`trap-b`,
		`priority`,
		`trapezoid-bottom`,
		`trapezoid`
	],
	[
		`trap-t`,
		`manual`,
		`trapezoid-top`,
		`inv-trapezoid`,
		`inv_trapezoid`
	],
	[
		`dbl-circ`,
		`double-circle`,
		`doublecircle`
	],
	[
		`notch-rect`,
		`card`,
		`notched-rectangle`
	],
	[
		`lin-rect`,
		`lined-rectangle`,
		`lined-process`,
		`lin-proc`,
		`shaded-process`
	],
	[
		`sm-circ`,
		`start`,
		`small-circle`,
		`stateStart`
	],
	[
		`fr-circ`,
		`stop`,
		`framed-circle`,
		`stateEnd`
	],
	[
		`fork`,
		`join`,
		`forkJoin`
	],
	[`hourglass`, `collate`],
	[
		`brace`,
		`comment`,
		`brace-l`
	],
	[
		`bolt`,
		`com-link`,
		`lightning-bolt`
	],
	[`doc`, `document`],
	[`delay`, `half-rounded-rectangle`],
	[
		`h-cyl`,
		`das`,
		`horizontal-cylinder`
	],
	[
		`lin-cyl`,
		`disk`,
		`lined-cylinder`
	],
	[
		`curv-trap`,
		`curved-trapezoid`,
		`display`
	],
	[
		`div-rect`,
		`div-proc`,
		`divided-rectangle`,
		`divided-process`
	],
	[
		`tri`,
		`extract`,
		`triangle`
	],
	[
		`win-pane`,
		`internal-storage`,
		`window-pane`
	],
	[
		`f-circ`,
		`junction`,
		`filled-circle`
	],
	[
		`notch-pent`,
		`loop-limit`,
		`notched-pentagon`
	],
	[
		`flip-tri`,
		`manual-file`,
		`flipped-triangle`
	],
	[
		`sl-rect`,
		`manual-input`,
		`sloped-rectangle`
	],
	[
		`docs`,
		`documents`,
		`st-doc`,
		`stacked-document`
	],
	[
		`st-rect`,
		`procs`,
		`processes`,
		`stacked-rectangle`
	],
	[
		`bow-rect`,
		`stored-data`,
		`bow-tie-rectangle`
	],
	[
		`cross-circ`,
		`summary`,
		`crossed-circle`
	],
	[`tag-doc`, `tagged-document`],
	[
		`tag-rect`,
		`tagged-rectangle`,
		`tag-proc`,
		`tagged-process`
	],
	[`flag`, `paper-tape`],
	[`odd`, `rect_left_inv_arrow`],
	[`lin-doc`, `lined-document`],
	[`datastore`, `data-store`],
	[`folder`, `directory`]
]), ty = Object.freeze([...ey.flat(), ...`bucket console browser person bang cloud text brace-r braces choice composite rectWithTitle labelRect block_arrow collapsedGroup iconSquare iconCircle icon iconRounded imageSquare anchor kanbanItem mindmapCircle defaultMindmapNode classBox erBox requirementBox usecaseActor usecaseActorHollow usecaseActorAwesome usecaseActorIcon usecaseBusiness usecaseEllipse usecaseJsonTable bpmn-start bpmn-intermediate bpmn-boundary bpmn-end bpmn-gateway bpmn-activity bpmn-data bpmn-data-store bpmn-annotation`.split(` `)]), ny = Object.freeze(Object.fromEntries(ty.map((e) => [e, !0])));
function ry(e) {
	return Object.hasOwn(ny, e);
}
const Z = {
	AccTitle: 16,
	AccTitleValue: 17,
	AccDescr: 18,
	AccDescrValue: 19,
	AccDescrMultilineValue: 20,
	ShapeData: 21,
	CallbackName: 22,
	CallbackArgs: 23,
	MdStr: 24,
	Str: 25,
	Style: 26,
	Default: 27,
	LinkStyle: 28,
	Interpolate: 29,
	ClassDef: 30,
	Class: 31,
	Href: 32,
	Click: 33,
	Graph: 34,
	Flow: 35,
	Connector: 36,
	Global: 37,
	End: 38,
	LinkTarget: 39,
	NoDir: 40,
	Dir: 41,
	DirectionTB: 42,
	DirectionBT: 43,
	DirectionRL: 44,
	DirectionLR: 45,
	DirectionTD: 46,
	LinkId: 47,
	Num: 48,
	Brkt: 49,
	StyleSeparator: 50,
	Colon: 51,
	Amp: 52,
	Semi: 53,
	Comma: 54,
	Mult: 55,
	Link: 56,
	StartLink: 57,
	EdgeText: 58,
	EllipseEnd: 59,
	Text: 60,
	EllipseStart: 61,
	StadiumEnd: 62,
	StadiumStart: 63,
	SubroutineEnd: 64,
	SubroutineStart: 65,
	VertexWithPropsStart: 66,
	TagEnd: 67,
	CylinderEnd: 68,
	CylinderStart: 69,
	DoubleCircleEnd: 70,
	DoubleCircleStart: 71,
	TrapEnd: 72,
	InvTrapEnd: 73,
	TrapStart: 74,
	InvTrapStart: 75,
	TagStart: 76,
	Up: 77,
	Sep: 78,
	Down: 79,
	Comment: 80,
	NodeString: 81,
	Minus: 82,
	UnicodeText: 83,
	Pipe: 84,
	PE: 85,
	PS: 86,
	SQE: 87,
	SQS: 88,
	DiamondStop: 89,
	DiamondStart: 90,
	Space: 91,
	Eof: 92,
	ShapeDataEnd: 93,
	ClickKeyword: 94
}, iy = {
	TB: `TB`,
	TD: `TB`,
	BT: `BT`,
	LR: `LR`,
	RL: `RL`
}, ay = (e) => e !== void 0 && Object.hasOwn(iy, e) ? iy[e] : void 0, oy = lv(Z, {
	keywords: [
		Z.Flow,
		Z.Global,
		Z.Connector
	],
	separators: [Z.Comment],
	names: {
		separator: "a line break, `;` or a comment",
		header: "`agentflow` (or its alias `agentflow-beta`)",
		statement: "a statement such as `flow`, `connector`, `style` or `classDef`",
		data: `metadata`
	},
	hints: { [Z.Connector]: "write it as `connector <id>`, `connector <id>[title]` or `connector <id>@{ … }`, on its own line" },
	linkHint: "agentflow links are written `-->`, `--x` or `-.-`"
});
oy.READ_PAST;
const { LINE_END: sy } = oy, cy = [
	Z.SQS,
	Z.ShapeData,
	...sy
], ly = [Z.ShapeData, ...sy], uy = [Z.Space], dy = c0([
	[
		`agentflow-beta`,
		Z.Graph,
		`graph`
	],
	[`connector`, Z.Connector],
	[
		`global`,
		Z.Global,
		`blanks`
	],
	[
		`end`,
		Z.End,
		`blanks`
	],
	[`style`, Z.Style],
	[`default`, Z.Default],
	[`linkStyle`, Z.LinkStyle],
	[`interpolate`, Z.Interpolate],
	[`flow`, Z.Flow]
]), fy = {
	kinds: Z,
	chars: s0(!0, !1, dy),
	keywords: dy,
	charsPerToken: 3,
	trim: !1
};
var py = class extends rv {
	tabFrom = -1;
	tabTo = -1;
	linkMemo = {
		from: -1,
		link: -1,
		startLink: -1,
		dotted: -1
	};
	dashFrom = -1;
	dashTo = -1;
	dropAt(e) {
		let t = super.dropAt(e);
		return t !== e && this.src.charCodeAt(e) === 59 ? t : e;
	}
	lineBreak(e) {
		let t = e;
		for (; t < this.n && !l0(this.text.charCodeAt(t));) t++;
		return t;
	}
	skipTabs(e) {
		if (e >= this.tabFrom && e <= this.tabTo) return this.tabTo;
		let t = e;
		for (; t < this.n && b(this.text.charCodeAt(t));) t++;
		return this.tabFrom = e, this.tabTo = t, t;
	}
	isComment(e) {
		return this.text.charCodeAt(e) === 37 && this.text.charCodeAt(e + 1) === 37 && this.text.charCodeAt(e + 2) !== 123;
	}
	links(e) {
		let t = this.linkMemo, n = this.skipWs(e);
		if (n === t.from) return t;
		t.from = n, t.link = t.startLink = t.dotted = -1;
		let r = this.text;
		if (r.charCodeAt(n) !== 45) return t;
		let i = r.charCodeAt(n + 1);
		if (i === 45) {
			let e = this.dashRunEnd(n), i = r.charCodeAt(e);
			t.startLink = this.skipWs(n + 2), (i === 120 || i === 62) && (t.link = this.skipWs(e + 1));
		} else if (i === 46) {
			let e = n + 2;
			for (; r.charCodeAt(e) === 46;) e++;
			r.charCodeAt(e) === 45 && (t.dotted = this.skipWs(e + 1));
		}
		return t;
	}
	dashRunEnd(e) {
		if (e < this.dashFrom || e >= this.dashTo) {
			let t = e;
			for (; this.text.charCodeAt(t) === 45;) t++;
			this.dashFrom = e, this.dashTo = t;
		}
		return this.dashTo;
	}
	link() {
		let e = this.p, { link: t, startLink: n, dotted: r } = this.links(e);
		return t >= 0 ? this.token(Z.Link, t - e) : n >= 0 ? (this.pushState(Y.edgeText), this.token(Z.StartLink, n - e)) : r >= 0 && this.token(Z.Link, r - e);
	}
	comment() {
		let e = this.skipTabs(this.p);
		return this.isComment(e) ? (this.emit(Z.Comment, this.p, this.lineBreak(e)), !0) : !1;
	}
	labelComment() {
		return this.isComment(this.p) ? (this.emit(K.Comment, this.p, this.lineBreak(this.p)), !0) : !1;
	}
	bareHeader() {
		let e = this.p + 9;
		if (!this.text.startsWith(`agentflow`, this.p)) return !1;
		let t = this.text.charCodeAt(e);
		return (e >= this.n || S(t) || t === 59) && this.graph(9);
	}
	initial(e) {
		return this.firstGraph && (e === 37 || b(e)) && this.comment() || this.firstGraph && this.bareHeader() ? !0 : super.initial(e);
	}
	word(e) {
		return e === 37 && this.comment() || super.word(e);
	}
	blankRule(e) {
		if (!S(e)) return !1;
		if (this.link() || b(e) && this.comment()) return !0;
		let t = this.newlineEnd(this.p);
		return t >= 0 ? (this.emit(K.Newline, this.p, t), !0) : this.token(Z.Space, 1);
	}
	labelToken(e) {
		switch (this.state) {
			case Y.text:
			case Y.trapText: return e !== 37 || this.text.charCodeAt(this.p + 1) !== 37 ? void 0 : this.labelComment();
			case Y.ellipseText: return this.labelComment() ? !0 : void 0;
		}
	}
	ellipseRun(e) {
		let { text: t, n, chars: r } = this;
		for (; e < n;) {
			let n = t.charCodeAt(e);
			if (r_(r, n, 4) || n === 34 && this.isQuote(e) || (n === 45 || n === 47) && t.charCodeAt(e + 1) === 41 || this.isComment(e)) break;
			e++;
		}
		return e;
	}
	edgeText(e) {
		let t = this.p;
		if (e === 34 && this.isQuote(t)) return this.quote(), !0;
		let { link: n } = this.links(t);
		if (n >= 0) return this.popState(), this.token(Z.Link, n - t);
		if (e === 45 && this.text.charCodeAt(t + 1) === 45) return !1;
		let r = t + 1;
		for (; r < this.n;) {
			let e = this.text.charCodeAt(r);
			if (e === 34 && this.isQuote(r)) break;
			if (e === 45) {
				if (this.text.charCodeAt(r + 1) === 45) break;
			} else if (S(e)) {
				if (this.links(r).link >= 0) break;
				r = this.blankRunEnd(r);
			}
			r++;
		}
		return this.emit(Z.EdgeText, t, r), !0;
	}
}, my = class {
	first = /* @__PURE__ */ new Map();
	latest = /* @__PURE__ */ new Map();
	listed = /* @__PURE__ */ new Map();
	closed(e, t, n) {
		for (let e of n) {
			let n = this.latest.get(e), r = n && n.at.start > t.at.start ? { nested: n } : {};
			this.listed.set(e, {
				container: t.ast,
				...r
			});
		}
		this.latest.set(e, t), this.first.has(e) || this.first.set(e, t);
	}
	cycle(e, t) {
		let n = this.listed.get(t), r = n?.nested ?? this.first.get(t), i = n?.container ?? this.first.get(e)?.ast;
		return {
			range: r?.at ?? {
				start: 0,
				end: 0
			},
			astIds: [r?.ast, i].filter((e) => e !== void 0)
		};
	}
};
function hy(e, t) {
	let n = t;
	for (; e.has(n);) n = e.get(n);
	for (let r = t; r !== n;) {
		let t = e.get(r);
		e.set(r, n), r = t;
	}
	return n;
}
function gy(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
	for (let a of e) {
		if (!a.collapsed || n.has(a.id)) continue;
		let e = a.id;
		r.add(e);
		let o = /* @__PURE__ */ new Set(), s = [e];
		for (; s.length > 0;) {
			let a = s.pop();
			if (o.has(a)) continue;
			if (o.add(a), a !== e && r.has(a)) {
				i.set(a, e);
				continue;
			}
			let c = t.get(a);
			if (c) for (let t = c.nodes.length - 1; t >= 0; t--) {
				let r = c.nodes[t];
				r === e || o.has(r) || (n.set(r, e), s.push(r));
			}
		}
	}
	return (e) => {
		let t = n.get(e);
		return t === void 0 ? void 0 : hy(i, t);
	};
}
function _y(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
	for (let a = e.length - 1; a >= 0; a--) {
		let o = e[a];
		if (t(o.id) === void 0) for (let e of o.nodes) {
			let t = hy(i, o.id);
			t === e ? n(o.id, e) : (r.set(e, o.id), i.set(e, t));
		}
	}
	return r;
}
const vy = /* @__PURE__ */ new Map([
	[`task`, `roundedRect`],
	[`tool`, `subroutine`],
	[`input`, `lean-right`],
	[`lean_right`, `lean-right`],
	[`decision`, `diamond`],
	[`refdoc`, `lin-doc`],
	[`action`, `hexagon`],
	[`round`, `rect`]
]), yy = new Set(`doc stadium terminal circle trapezoid inv_trapezoid inv-trapezoid doublecircle double-circle typeDeclaration procs lean_left lean-left in-out cylinder ellipse odd tag-rect tagged-rectangle delay half-rounded-rectangle lin-rect lined-rectangle win-pane window-pane curv-trap curved-trapezoid`.split(` `)), by = /* @__PURE__ */ new Map([
	[`roundedRect`, `rounded`],
	[`subroutine`, `fr-rect`],
	[`subprocess`, `fr-rect`],
	[`subproc`, `fr-rect`],
	[`framed-rectangle`, `fr-rect`],
	[`lean-right`, `lean-r`],
	[`diamond`, `diam`],
	[`lin-doc`, `lin-doc`],
	[`lined-document`, `lin-doc`],
	[`hexagon`, `hex`],
	[`hex`, `hex`]
]), xy = {
	rounded: `task`,
	"fr-rect": `tool`,
	"lean-r": `input`,
	diam: `decision`,
	"lin-doc": `refdoc`,
	hex: `action`
};
function Sy(e) {
	return e === void 0 ? void 0 : vy.get(e) ?? e;
}
function Cy(e) {
	let t = Sy(e);
	return xy[(t === void 0 ? void 0 : by.get(t)) ?? `rounded`];
}
function wy(e) {
	let t = Sy(e), n = t === void 0 || t === `square` ? `squareRect` : t;
	if (n === `squareRect` || n === `rect`) return {
		shape: `rounded`,
		name: n
	};
	if (yy.has(n)) return {
		shape: `rounded`,
		name: n,
		problem: `removed`
	};
	let r = by.get(n);
	return r === void 0 ? {
		shape: `rounded`,
		name: n,
		problem: `unsupported`
	} : {
		shape: r,
		name: n
	};
}
function Ty(e) {
	return Array.isArray(e) ? e.map((e) => e === null ? `` : Ty(e)).join(`,`) : typeof e == `object` && e ? `[object Object]` : typeof e == `string` ? e : JSON.stringify(e);
}
function Ey(e, t) {
	if (e === `arrow_point` && t === `normal`) return `sequence`;
	if (e === `arrow_cross` && t === `normal`) return `failure`;
	if (e === `arrow_open` && t === `dotted`) return `reference`;
}
const e2 = {
	start: 0,
	end: 0
};
var t2 = class extends wv {
	flows = [];
	flowById = /* @__PURE__ */ new Map();
	openings = new my();
	connectorIds = [];
	globalNodes = /* @__PURE__ */ new Set();
	members = /* @__PURE__ */ new Set();
	marks = /* @__PURE__ */ new Map();
	firstAt = /* @__PURE__ */ new Map();
	subCount = 0;
	reservedAt = [];
	replaced = [];
	findings = [];
	edgeOf(e, t) {
		let n = e;
		return t.semantic !== void 0 && (n.semantic = t.semantic), n;
	}
	container(e) {
		return this.flowById.get(e);
	}
	noEdgeAt(e) {
		return `The index ${e} for linkStyle is out of bounds. Valid indices for linkStyle are between 0 and ${this.edges.length - 1}. (Help: Ensure that the index is within the range of existing edges.)`;
	}
	isConnector(e) {
		return this.vertices.get(e)?.connector === !0;
	}
	marksOf(e) {
		let t = this.marks.get(e);
		return t || this.marks.set(e, t = { data: [] }), t;
	}
	addVertex(e, t, n, r = {}) {
		if (!e || e.trim().length === 0) return;
		let { label: i, type: a, styles: o, props: s, data: c } = r, l = r.mention ?? t, u, d;
		if (c != null && (u = { ...c }, typeof (d = u.shape) == `string`)) {
			let e = Sy(d);
			e !== void 0 && (u.shape = e);
		}
		if (this.routed(e, u, {
			at: n,
			ast: l
		})) return;
		let f = this.vertices.get(e);
		if (f === void 0) {
			if (this.atNodeLimit(n)) return;
			f = {
				id: e,
				ast: t,
				text: e,
				labelType: `text`,
				kind: `task`,
				shape: `rounded`,
				connector: !1,
				styles: [],
				classes: [],
				props: Object.create(null)
			}, this.vertices.set(e, f), this.firstAt.set(e, n);
		}
		if (i !== void 0 && (f.labelType = i.type, f.text = Sv(i.text.trim())), a !== void 0 && (f.type = a, this.marksOf(e).shape = {
			at: r.shapeAt ?? n,
			ast: l
		}), o && f.styles.push(...o), s) for (let [e, t] of Object.entries(s)) f.props[e] = t;
		if (u === void 0) return;
		f.metadata = {
			...f.metadata,
			...u
		};
		let p = this.marksOf(e), m = {
			at: n,
			ast: l
		};
		p.data.push(m), `view` in u && (p.view = m), u.shape && this.dataShape(f, d, u.shape, m), u.label && this.dataLabel(f, u, n), this.dataPin(f, u, n);
	}
	dataPin(e, t, n) {
		let { values: r, problem: i } = um(t);
		r ? e.pin = r : i && this.options.warn(`PIN_INVALID`, `Node ${JSON.stringify(e.id)}: ${i}; this block does not pin it.`, n);
	}
	dataLabel(e, t, n) {
		let { label: r, labelType: i } = t, a = (t, r, i) => this.options.warn(`NODE_DATA_COERCED`, `Node ${JSON.stringify(e.id)}: ${t} ${JSON.stringify(r)} is read as ${i} (as in v12); write it as ${t === `label` ? `a quoted string` : "`text`, `string` or `markdown`"}.`, n), o = xv(Ty(r), i);
		e.text = o.text, typeof r != `string` && a(`label`, r, JSON.stringify(e.text)), e.labelType = o.labelType, i !== void 0 && i !== e.labelType && a(`labelType`, i, "`markdown`");
	}
	reservedClaimed() {
		return this.flowById.has(`connectors`) || this.vertices.get(`connectors`)?.connector === !0;
	}
	routed(e, t, n) {
		let r = this.flowById.get(e);
		if (r && t) return r.metadata = {
			...r.metadata,
			...t
		}, r.collapsed = r.metadata.view === `collapsed`, !0;
		let i = this.vertices.get(e);
		if (i?.connector && t) return i.metadata = {
			...i.metadata,
			...t
		}, !0;
		if (e === `connectors`) return this.reservedAt.push(n), !0;
		let a = this.edgeNamed(e);
		return a ? (t && this.edgeData(a, t, n.at), !0) : !1;
	}
	dataShape(e, t, n, r) {
		let { options: i } = this, { at: a } = r;
		if (typeof t != `string`) {
			i.error(`UNKNOWN_SHAPE`, `No such shape: ${String(t)}.`, a);
			return;
		}
		if (t !== t.toLowerCase() || t.includes(`_`)) {
			i.error(`UNKNOWN_SHAPE`, `No such shape: ${t}. Shape names should be lowercase.`, a);
			return;
		}
		let o = String(n);
		if (ry(o)) e.type = o, this.marksOf(e.id).shape = r;
		else {
			let e = t.length;
			for (; e > 0 && /[\s,]/.test(t.charAt(e - 1));) e--;
			let n = t.slice(0, e), r = n !== t && ry(Sy(n) ?? n) ? ` The comma is part of the name: remove it (\`shape: ${n}\`), or quote the name (\`shape: "${n}",\`).` : ``;
			i.error(`UNKNOWN_SHAPE`, `No such shape: ${o}.${r}`, a);
		}
	}
	edgeData(e, t, n) {
		e.metadata = {
			...e.metadata,
			...t
		}, super.edgeData(e, t, n);
	}
	addFlow(e) {
		let { id: t, list: n, title: r, opener: i, astFor: a } = e, { nodeList: o, dir: s } = this.listed(n), c = t?.text.trim() ?? `subGraph` + this.subCount;
		this.subCount++;
		let { members: l, globalNodes: u } = this, d = o.filter((e) => e !== c && !u.has(e) && !l.has(e));
		for (let e of d) l.add(e);
		let f = a(c);
		this.openings.closed(c, {
			at: i,
			ast: f
		}, d);
		let p = (r?.text ?? ``).trim(), m = this.flowById.get(c);
		if (m) return m.nodes.push(...d), p && (m.title = p), s !== void 0 && (m.dir = s), c;
		let h = {
			id: c,
			ast: f,
			title: p,
			labelType: bv(r?.type),
			nodes: d,
			classes: [],
			styles: [],
			collapsed: !1
		};
		return s !== void 0 && (h.dir = s), this.flows.push(h), this.flowById.set(c, h), c;
	}
	flow(e) {
		return this.flowById.get(e);
	}
	addGlobal(e) {
		let { globalNodes: t } = this;
		for (let n of e.flat()) {
			if (typeof n != `string`) continue;
			let e = n.trim();
			e !== `` && t.add(e);
		}
	}
	addConnector(e, t, n, r) {
		let i = e.trim();
		if (!i) return ``;
		let a = (t?.text ?? ``).trim(), o = t && a.length > 0 ? t.type : `text`, s = this.vertices.get(i);
		if (s?.connector) return a.length > 0 && (s.text = a, s.labelType = o), i;
		s && (this.replaced.push({
			at: r,
			ast: n,
			id: i,
			first: this.firstAt.get(i) ?? r
		}), this.marks.delete(i));
		let c = {
			id: i,
			ast: n,
			text: a.length > 0 ? a : i,
			labelType: o,
			kind: `connector`,
			shape: `rounded`,
			connector: !0,
			styles: [],
			classes: [],
			props: Object.create(null)
		};
		return this.vertices.set(i, c), this.firstAt.set(i, r), this.connectorIds.push(i), i;
	}
	dropWarnings() {
		let { options: e, flowById: t, vertices: n } = this, r = [], i = [];
		for (let [e, a] of this.marks) if (a.data.length !== 0) {
			if (t.has(e)) for (let t of a.data) r.push({
				...t,
				message: `The metadata on \`${e}\` is lost.`
			});
			else a.view !== void 0 && n.get(e)?.connector !== !0 && i.push({
				...a.view,
				message: `\`view\` on the node \`${e}\` is ignored.`
			});
		}
		let a = (t, n, r) => {
			let [i, ...a] = n;
			if (!i) return;
			let o = [];
			for (let e of n) e.extra && o.push(e.extra);
			for (let e of a) o.push({
				message: e.message,
				range: e.at
			});
			e.warn(t, r(i.message), i.at, {
				...o.length ? { related: o } : {},
				astIds: n.map((e) => e.ast)
			});
		};
		r.sort((e, t) => e.at.start - t.at.start), a(`AGENTFLOW_METADATA_DROPPED`, r, (e) => `${e.slice(0, -1)}: it is written before its \`flow\`, so it lands on a node that the flow replaces (as in v12). Write it on the \`flow\` line, or after the flow's \`end\`.`), a(`AGENTFLOW_VIEW_IGNORED`, i, (e) => `${e.slice(0, -1)}: only a flow can be collapsed (as in v12). Put \`view: collapsed\` on a flow.`), this.reservedClaimed() || a(`AGENTFLOW_RESERVED_ID`, this.reservedAt.map((e) => ({
			...e,
			message: "The node `connectors` is left out."
		})), () => "`connectors` is a reserved id: the node is left out of the diagram and its edges have no end there (as in v12). Use another id."), a(`AGENTFLOW_CONNECTOR_REPLACED`, this.replaced.map(({ at: e, ast: t, id: n, first: r }) => ({
			at: e,
			ast: t,
			message: `\`connector ${n}\` replaces the earlier node \`${n}\`.`,
			extra: {
				message: `Node \`${n}\` was written here.`,
				range: r
			}
		})), (e) => `${e.slice(0, -1)}: the node's label, shape and metadata are dropped (as in v12). Declare the connector before using its id, or use another id.`);
	}
	finish() {
		let { flows: e, flowById: t, vertices: n, globalNodes: r } = this;
		if (r.size > 0) for (let t of e) t.nodes.some((e) => r.has(e)) && (t.nodes = t.nodes.filter((e) => !r.has(e)));
		for (let e of n.values()) e.connector || (e.kind = Cy(e.type));
		let i = gy(e, t), a = _y(e, i, (e, t) => {
			let n = `Container "${e}" cannot contain "${t}" because "${t}" already contains it. The nesting that would close the loop is dropped.`, { range: r, astIds: i } = this.openings.cycle(e, t);
			this.options.warn(`CONTAINMENT_VIOLATION`, n, r, { astIds: i }), this.findings.push({
				id: `CONTAINMENT_VIOLATION`,
				severity: `warning`,
				message: n,
				nodeId: t,
				range: r
			});
		});
		for (let t of e) {
			let e = a.get(t.id);
			e !== void 0 && (t.parent = e);
			let n = i(t.id);
			n !== void 0 && (t.collapsedInto = n);
		}
		for (let e of n.values()) {
			let n = a.get(e.id);
			n !== void 0 && (e.parent = n);
			let r = i(e.id);
			r !== void 0 && (e.collapsedInto = r);
			let o = wy(e.type);
			if (e.shape = o.shape, !o.problem || r !== void 0 || t.has(e.id)) continue;
			let s = o.problem === `removed`, c = s ? `SHAPE_REMOVED` : `SHAPE_UNSUPPORTED`, l = s ? `shape "${o.name}" was removed in v0.8.1, using "roundedRect"` : `shape "${o.name}" is not supported, using "roundedRect"`, u = this.marks.get(e.id)?.shape, d = u?.at ?? this.firstAt.get(e.id) ?? e2;
			this.options.warn(c, l, d, { astIds: [u?.ast ?? e.ast] }), this.findings.push({
				id: c,
				severity: `warning`,
				message: l,
				nodeId: e.id,
				range: d
			});
		}
		this.dropWarnings();
	}
	model(e, t) {
		let { flowById: n } = this, r = [];
		for (let e of this.vertices.values()) {
			let t = n.get(e.id);
			t === void 0 ? r.push(e) : (t.styles = e.styles, t.classes = e.classes);
		}
		let i = {
			direction: this.direction,
			vertices: r,
			edges: this.edges,
			flows: this.flows,
			connectors: this.connectorIds,
			globals: [...this.globalNodes],
			classes: [...this.classes.values()],
			tooltips: [...this.tooltips],
			links: this.links,
			callbacks: this.callbacks,
			accTitle: this.accTitle,
			accDescr: this.accDescr,
			findings: this.findings,
			warnings: e
		};
		return t && (i.title = t), this.defaultInterpolate !== void 0 && (i.defaultInterpolate = this.defaultInterpolate), this.defaultStyle !== void 0 && (i.defaultStyle = this.defaultStyle), i;
	}
};
const n2 = [];
function r2(e, n, r, i = t.maxSourceLength) {
	if (i2(e, n, r) > i) {
		let t = r1(e, n, r);
		return a2(e, n, t.holes, t.mask, !0);
	}
	let { mask: a } = r1(e, n, n2, { styleSemicolons: !1 }), o = [];
	for (let e of r) e.start >= n && o.push({
		start: e.start,
		end: e.end,
		kind: `directive`
	});
	for (let t of o2(e, n, o)) o.push(t);
	return o.sort((e, t) => e.start - t.start), a2(e, n, o, a, !1);
}
function i2(e, t, n) {
	let r = e.length - t, i = 0;
	for (let e of n) e.start >= t && (r -= e.end - e.start);
	for (let a = e.indexOf(`\r
`, t); a !== -1; a = e.indexOf(`\r
`, a + 2)) {
		for (; i < n.length && (n[i]?.end ?? 0) <= a;) i++;
		let e = n[i];
		(!e || e.start > a) && r--;
	}
	return r;
}
function a2(e, t, n, r, i) {
	let a = n.length > 0 ? i1(e, n) : {
		text: e,
		runs: void 0
	}, o = a.runs && new a1(a.runs), s = s2(a.text, t);
	if (i) {
		let e = t;
		for (; e < a.text.length && S(a.text.charCodeAt(e));) e++;
		e > t && s.unshift([t, e]);
	}
	let c, l = [];
	for (let [e, t] of s) for (let n = e; n < t; n++) {
		let e = o ? o.source(n) : n;
		c?.end === e ? c.end++ : l.push(c = {
			start: e,
			end: e + 1,
			kind: `drop`
		});
	}
	if (l.length === 0) return {
		mask: r,
		holes: n,
		text: a.text,
		runs: a.runs,
		braceNewline: !1
	};
	let u = [...n, ...l].sort((e, t) => e.start - t.start);
	return {
		mask: r,
		holes: u,
		...i1(e, u),
		braceNewline: !1
	};
}
function o2(e, t, n) {
	if (!e.includes(`;`, t)) return [];
	let r = i1(e, n), i = r.runs && new a1(r.runs), a;
	p1(r.text, t, (e) => i ? i.source(e) : e, (t, n) => {
		a ??= new Uint8Array(e.length), a[t] = (a[t] ?? 0) | n;
	}, () => a);
	let o = [];
	if (a) for (let e = t; e < a.length; e++) a[e] && o.push({
		start: e,
		end: e + 1,
		kind: `drop`
	});
	return o;
}
function s2(e, t) {
	let n = [], r = e.indexOf(`}`, t);
	for (; r !== -1;) {
		let t = r + 1;
		for (let n = e.charCodeAt(t); t < e.length && S(n) && n !== 10 && n !== 13;) n = e.charCodeAt(++t);
		let i = e.charCodeAt(t);
		t > r + 1 && (t === e.length || i === 10 || i === 13) && n.push([r + 1, t]), r = e.indexOf(`}`, t);
	}
	return n;
}
function c2(e, t) {
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (t.double) r === `\\` ? n++ : r === `"` && (t.double = !1);
		else if (t.single) r === `'` && (t.single = !1);
		else if (r === `"`) t.double = !0;
		else if (r === `'`) t.single = !0;
		else if (r === `#` && (n === 0 || e[n - 1] === ` ` || e[n - 1] === `	`)) return n;
		else r === `[` || r === `{` ? t.flowDepth++ : (r === `]` || r === `}`) && (t.flowDepth = Math.max(0, t.flowDepth - 1));
	}
	return -1;
}
function l2(e) {
	let t = {
		single: !1,
		double: !1,
		flowDepth: 0
	}, n, r = [];
	for (let i of e.split(`
`)) {
		if (n !== void 0) {
			let e = i.length - i.trimStart().length;
			if (i.trim() === `` || e > n) {
				r.push(i);
				continue;
			}
			n = void 0;
		}
		let e = c2(i, t);
		if (t.single || t.double || t.flowDepth > 0) {
			r.push(i);
			continue;
		}
		let a = e >= 0 ? i.slice(0, e) : i, o = e >= 0 ? i.slice(e) : ``;
		/:\s*[>|][\d+-]*\s*$/.test(a) ? (n = i.length - i.trimStart().length, r.push(i)) : r.push(a.replace(/,([\t ]*)$/, `$1`) + o);
	}
	return r.join(`
`);
}
const { LINE_END: u2, LINE_END_SET: d2 } = oy, f2 = {
	kinds: Z,
	tables: oy,
	view: (e, t, n) => r2(e, t.bodyStart, t.directives.map((e) => e.range), n.maxTextSize),
	lex: function(e, t, n, r = !0, i) {
		return new py(e, t, n, r, fy).run(i);
	},
	builder: (e, t) => new t2({
		...vv(e),
		error: (e, n, r) => {
			t.error(e, n, r);
		},
		warn: (e, n, r, i) => {
			let { related: a, astIds: o } = i ?? {}, s = t.warning(e, n, r, a ? { related: a } : void 0);
			o && Object.assign(s, { astIds: o });
		}
	}),
	destructLink: function(e, t) {
		let n = e.trim(), r = n.slice(0, -1), i = `arrow_open`, a = n.slice(-1);
		a === `x` ? i = `arrow_cross` : a === `>` ? i = `arrow_point` : r = n;
		let o = `normal`, s = r.length - 1, c = Cv(`.`, r);
		if (c > 0 && (o = `dotted`, s = c), t !== void 0 && t.trim().includes(`.`) !== (o === `dotted`)) return {
			type: `INVALID`,
			stroke: `INVALID`
		};
		let l = {
			type: i,
			stroke: o,
			length: s
		}, u = Ey(i, o);
		return u !== void 0 && (l.semantic = u), l;
	},
	dataBlanks: !1
};
function p2(e, t = {}) {
	return new m2(e, t).parse();
}
var m2 = class extends Ev {
	offsets;
	directiveAt;
	constructor(e, t) {
		super(e, t, f2);
	}
	parse() {
		let { st: e, db: t } = this;
		this.header("an agentflow starts with `agentflow` (or its alias `agentflow-beta`) and an optional direction"), this.document(), t.finish(), this.dropUnclaimedReserved(), e.diagnostics.list.sort((e, t) => e.range.start - t.range.start);
		let n = e.diagnostics.list.filter((e) => e.severity === `warning`);
		return this.result(t.model(n, this.pre.frontMatter?.title));
	}
	keywordBefore(e, t, n) {
		let { view: r } = this, i = r.text, a = r0(r, e);
		for (; a > 0 && S(i.charCodeAt(a - 1));) a--;
		if (n) {
			if (i.charCodeAt(a - 1) !== 123) return;
			for (a--; a > 0 && S(i.charCodeAt(a - 1));) a--;
		}
		let o = a - t.length;
		if (!(o < 0 || !i.startsWith(t, o))) return r.runs ? (this.offsets ??= new a1(r.runs), this.offsets.source(o)) : o;
	}
	blanksAfter(e, t) {
		let { src: n } = this, r = t;
		for (;;) {
			for (; r > e && (n[r - 1] === ` ` || n[r - 1] === `	`);) r--;
			let t = (this.directiveAt ??= new Map(this.pre.directives.map((e) => [e.range.end, e.range.start]))).get(r);
			if (t === void 0 || t < e) return r;
			r = t;
		}
	}
	tokEnd(e) {
		let t = this.kind(e);
		return t === Z.End || t === Z.Global ? this.blanksAfter(this.start(e), this.end(e)) : super.tokEnd(e);
	}
	found(e = this.i) {
		return this.kind(e) === Z.Comment ? `a comment` : super.found(e);
	}
	shapeData() {
		let e = this.dataBlock(), { built: t, whole: n } = e, r = this.readData(e, e.opener.end - 1), i = e.inPlace, a = (e) => e.diagnostics.some((e) => e.severity === `error`);
		if (a(r) && e.multiline) {
			let e = l2(t);
			if (e !== t) {
				let t = O(e + `
`);
				a(t) || (r = t, i = !1);
			}
		}
		if (this.reportData(r.diagnostics, i, n), a(r)) return {
			value: null,
			range: n
		};
		let o = r.value;
		return {
			value: w(o) ? o : {},
			range: n
		};
	}
	creates(e) {
		return super.creates(e) && !this.db.flow(e) && e !== `connectors`;
	}
	mentionParts(e, t, n) {
		return n !== void 0 && t.type !== void 0 && (t.shapeAt = this.span(n)), {
			...t,
			mention: e.id
		};
	}
	dropUnclaimedReserved() {
		let { symbols: e } = this.st;
		if (this.db.reservedClaimed() || !e.some((e) => e.name === `connectors`)) return;
		let t = e.filter((e) => e.name !== `connectors` || e.kind !== `node` && e.kind !== `subgraph`);
		e.length = 0, e.push(...t);
	}
	ownStatement(e, t) {
		return e === Z.Connector ? this.connectorStatement(t) : void 0;
	}
	connectorStatement(e) {
		let { db: t, st: n } = this, r = this.i;
		this.i++, this.tested(uy), this.expect(Z.Space);
		let i = this.textNoTags(), a;
		this.tested(cy), this.kind() === Z.SQS && (this.open(`connector title`, "`]`"), a = this.text(), this.closer(Z.SQE)), this.tested(ly);
		let o = this.kind() === Z.ShapeData ? this.shapeData() : void 0;
		this.tested(u2), J(d2, this.kind()) || this.fail(o || a ? u2 : [
			...u2,
			Z.SQS,
			Z.ShapeData
		]);
		let s = i.text.trim(), c = this.trimmed(i.range), l = s !== `` && t.vertices.has(s) && !t.isConnector(s), u = this.ids.node(s);
		s !== `` && n.symbol(s, `node`, c, t.vertices.has(s) && !l ? `ref` : `def`);
		let d = t.addConnector(s, a, u, c);
		o !== void 0 && d !== `` && t.addVertex(d, u, o.range, { data: o.value });
		let f = this.span(r);
		n.statement(`connector`, f);
		let p = {
			id: u,
			type: `Connector`,
			range: f,
			name: s,
			nameRange: c
		};
		return a && (p.title = a), o && (p.dataRange = o.range), e.push(p), this.separator(), d;
	}
	trimmed(e) {
		let t = this.src.slice(e.start, e.end), n = e.start + (t.length - t.trimStart().length);
		return {
			start: n,
			end: n + t.trim().length
		};
	}
	block(e) {
		if (e === Z.Comment) this.i++;
		else if (e === Z.Flow) this.hint = "write a flow as `flow`, `flow id` or `flow id[title]`, with optional metadata `@{ … }`, on its own line", this.flowHeader();
		else if (e === Z.Global) this.hint = "write `global` on its own line, and the nodes it holds on the lines after it", this.globalHeader();
		else return !1;
		return !0;
	}
	flowHeader() {
		let e = this.i, t = this.range(e);
		this.i++;
		let n, r, i, a = !1;
		try {
			this.tested(oy.BLOCK_HEADER), J(d2, this.kind()) || (this.expect(Z.Space, ...u2), n = this.textNoTags(), this.tested(cy), this.kind() === Z.SQS && (this.open(`flow title`, "`]`"), r = this.text(), this.closer(Z.SQE)), this.tested(ly), this.kind() === Z.ShapeData && (i = this.shapeData()), this.tested(u2), J(d2, this.kind()) || this.fail(i || r ? u2 : [
				...u2,
				Z.SQS,
				Z.ShapeData
			])), this.i++;
		} catch (e) {
			if (e !== X) throw e;
			a = !0;
		}
		if (this.openFrame(`flow`, e, t, {
			id: n,
			title: r,
			data: i,
			failed: a
		}), a) throw X;
	}
	globalHeader() {
		let e = this.i, t = this.range(e);
		this.i++;
		let n = !1;
		try {
			this.separator();
		} catch (e) {
			if (e !== X) throw e;
			n = !0;
		}
		if (this.openFrame(`global`, e, t, { failed: n }), n) throw X;
	}
	openFrame(e, t, n, r) {
		let { id: i, title: o, data: s, failed: c } = r, { frames: l, maxDepth: u } = this, d = this.start(t), f = {
			kind: e,
			failed: c,
			id: i,
			title: o,
			data: s,
			list: this.list,
			collect: this.collect,
			start: d,
			opener: {
				start: n.start,
				end: this.i > t ? this.tokEnd(this.i - 1) : n.end
			},
			span: this.st.beginStatement(e, d),
			children: [],
			outer: this.body
		};
		if (e === `flow`) {
			let e = this.kind(this.i - 1);
			J(d2, e) && this.i - 1 > t && (f.opener.end = this.tokEnd(this.i - 2));
		} else f.opener = n;
		l.push(f), this.list = [], this.collect = !0, this.body = f.children, l.length === u + 1 && this.st.diagnostics.error(a.maxDepth, `Flows are nested ${l.length} deep here, over the limit of ${u}. The limit is set by the page or app that renders the diagram.`, f.opener);
	}
	closeFrame(e, t) {
		let { db: n, st: r, ids: i } = this, a;
		if (r.endStatement(e.span, t), e.kind === `global`) {
			n.addGlobal(this.list);
			let r = {
				id: i.statement(`global`),
				type: `Global`,
				range: {
					start: e.start,
					end: t
				},
				children: e.children
			};
			e.outer.push(r);
		} else a = this.closeFlow(e, t);
		this.body = e.outer, this.list = e.list, this.collect = e.collect, this.collect && a !== void 0 && this.list.push(a);
	}
	closeFlow(e, t) {
		let { db: n, st: r, ids: i } = this, a, o = e.id === void 0 ? void 0 : e.title ?? {
			text: ``,
			type: `text`,
			range: e.opener
		}, s = n.addFlow({
			id: e.id,
			list: this.list,
			title: o,
			opener: e.opener,
			astFor: (e) => a = i.subgraph(e)
		});
		e.id && r.symbol(s, `subgraph`, this.trimmed(e.id.range), `def`), e.data && n.addVertex(s, a ?? i.subgraph(s), e.data.range, { data: e.data.value });
		let c = n.flow(s), l = {
			id: a ?? c?.ast ?? i.subgraph(s),
			type: `Flow`,
			range: {
				start: e.start,
				end: t
			},
			name: s,
			openerRange: e.opener,
			children: e.children
		};
		return e.title && (l.title = e.title), e.data && (l.dataRange = e.data.range), e.outer.push(l), s;
	}
	closeOpenBlocks() {
		let { frames: e, st: t, src: n } = this;
		for (; e.length > 0;) {
			let r = e[e.length - 1];
			r.failed || t.diagnostics.error(`UNCLOSED_BLOCK`, `Unclosed ${r.kind}: this \`${r.kind}\` has no \`end\`. Add \`end\` to close it.`, r.opener, gv(n)), e.pop(), this.closeFrame(r, n.length);
		}
	}
	closeEnd() {
		let e = this.frames.pop();
		if (e !== void 0) {
			this.i++, this.closeFrame(e, this.tokEnd(this.i - 1));
			return;
		}
		let t = this.start(this.i);
		throw this.st.diagnostics.error(`UNEXPECTED_END`, "Unexpected `end`: there is no open `flow` or `global` to close. Remove it, or add a `flow` above.", {
			start: t,
			end: t + 3
		}), this.i++, X;
	}
	notDirection(e) {
		if (this.src.startsWith(`%%`, e)) throw this.st.diagnostics.error(`HEADER_COMMENT`, "A comment cannot follow `agentflow` on its line unless a direction comes first: put the comment on its own line, or write `agentflow TB %% …`.", {
			start: e,
			end: this.lineBreakAfter(e)
		}, { expected: oy.EXPECTED.names([Z.Dir, Z.NoDir]) }), X;
	}
};
const h2 = /^\s*[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?\s*$/i, g2 = (e) => typeof e == `string` && h2.test(e) ? Number(e) : e;
function _2(e, t = !1) {
	return typeof e == `number` ? e : typeof e == `string` && (t || e.trim() !== ``) ? Number(e) : NaN;
}
function v2(e, t = -1 / 0, n = 1 / 0, r = !1) {
	let i = _2(e, r);
	return Number.isFinite(i) && i >= t ? Math.min(i, n) : void 0;
}
const y2 = (e) => typeof e == `string` ? `"${e}"` : String(JSON.stringify(e)), b2 = { wants: `a number` }, x2 = {
	min: 0,
	wants: `a number of 0 or more`
};
function S2(e, t, n, r, i = !1) {
	return (a, o, s = b2) => {
		if (!n || !Object.hasOwn(n, a) || n[a] === void 0) return o;
		let c = n[a], l = _2(c), { min: u = -1 / 0, max: d = 1 / 0, wants: f } = s;
		if (Number.isFinite(l) && l >= u && l <= d) return l;
		let p = `${e}.${a}`, m = `${p} is ${y2(c)}, not ${f}; using the default ${o}`;
		return r(i ? {
			code: t,
			message: m,
			path: p
		} : {
			code: t,
			message: m
		}), o;
	};
}
function C2(e, t, n) {
	if (e === `bold` || e === `bolder`) return t;
	let r = Number(e);
	return Number.isFinite(r) && r > 0 ? r : n;
}
function w2(e, t = `not-false`, n = !0, r) {
	return t === `not-false` ? e !== !1 : t === `truthy` ? e === void 0 || !!e : typeof e == `boolean` ? e : (e !== void 0 && r?.(e), n);
}
function T2(e, t) {
	return (n, r, i, a = 0) => typeof n == `number` && Number.isFinite(n) && n >= a ? n : (n !== void 0 && t?.({
		code: e,
		message: `Ignored ${i}: it is not a number of at least ${a}; using ${r}`,
		path: i
	}), r);
}
function E2(e, t, n, r, i) {
	let a = /* @__PURE__ */ new Map();
	return (o) => {
		if (a.has(o)) return a.get(o);
		let s = Object.hasOwn(n, o) ? n[o] : void 0, c = g2(s), l = typeof c == `number` && c >= 0 && c < 1e4 ? c : void 0, u = r[o], d = l ?? (s !== void 0 && typeof u == `number` ? u : void 0);
		if (a.set(o, d), l === void 0 && s !== void 0) {
			let n = `${e}.${o}`;
			i?.({
				code: t,
				message: `Ignored ${n}: it is not a number from 0 up to 10000; using ${d ?? `the default`}`,
				path: n
			});
		}
		return d;
	};
}
function e4(e, t, n, r) {
	let i = typeof e == `object` && e ? e : {}, a = (e) => {
		let n = t[e];
		return typeof n == `number` ? n : 0;
	}, o = E2(n, `AGENTFLOW_CONFIG_INVALID`, i, t, r);
	return Object.assign((e) => o(e) ?? a(e), { fallback: a });
}
const t4 = {
	useMaxWidth: !0,
	theme: `default`,
	titleTopMargin: 25,
	diagramPadding: 8,
	nodeSpacing: 50,
	rankSpacing: 50,
	wrappingWidth: 120,
	minNodeWidth: 120
}, n4 = Object.freeze({ padding: 15 }), r4 = Object.freeze({
	top: 0,
	bottom: 0
}), i4 = Object.freeze({
	flowRadius: 10,
	card: Object.freeze({
		pad: 8,
		row: 20,
		inset: 8,
		dot: 2.5,
		dotGap: 10
	}),
	curveSteps: 8,
	onSide: .5,
	slantSpan: .75
});
function a4(e, t) {
	let n = (n) => e.padding(n, t), r = (e) => ({
		x: n(`${e}PaddingX`),
		y: n(`${e}PaddingY`)
	});
	return {
		node: r(`node`),
		r: e.number(`radius`),
		pad: t,
		stadium: r(`stadium`),
		hexagon: r(`hexagon`),
		hexagonSlant: Math.max(e.number(`hexagonSlant`), 1),
		subroutine: r(`subroutine`),
		cylinder: r(`cylinder`),
		lean: r(`lean`),
		odd: r(`odd`),
		ringGap: e.number(`doubleCircleGap`),
		ringPad: n(`doubleCirclePadding`),
		circlePad: n(`circlePadding`),
		circleMin: e.number(`circleMinDiameter`),
		diamondR: e.number(`diamondRadius`)
	};
}
const o4 = {
	fill: `none`,
	stroke: `none`
}, s4 = (e, t, n) => (n ? t : e) - 24, c4 = (e) => (t, n, r) => (r ? n : t - 2 * e(n)) - 24;
function l4(e, t) {
	let n = 1 / 0, r = -1 / 0;
	for (let i of e) for (let e = t; e < i.length; e += 2) n = Math.min(n, i[e]), r = Math.max(r, i[e]);
	return [n, r];
}
const u4 = (e) => (t, n, r, i, a) => {
	let o = e(t, n, a), [s, c] = l4([o], r & 1);
	return d4(o, t, n, r, Math.min(c, Math.max(s, i)), !0);
};
function d4(e, t, n, r, i, a = !1) {
	let o = r & 1, s = r === 1 || r === 2 ? 1 : -1, c = 1 / 0;
	for (let r = 0; r < e.length; r += 2) {
		let l = (r + 2) % e.length, [u, d] = [e[r + o], e[l + o]];
		if ((u - i) * (d - i) > 0 || u === d && !a) continue;
		let [f, p] = [e[r + (o ^ 1)], e[l + (o ^ 1)]], m = u === d ? s * Math.max(s * f, s * p) : f + (i - u) / (d - u) * (p - f);
		c = Math.min(c, (o ? t : n) / 2 - s * m);
	}
	return c;
}
function f4(e, t, n, r, i) {
	let [a, o] = l4(e, r & 1), s = Math.min(o - 1e-9, Math.max(a + 1e-9, i)), c = 1 / 0;
	for (let i of e) c = Math.min(c, d4(i, t, n, r, s));
	return c;
}
function p4(e, t, n, r, i = 64) {
	let a = [];
	for (let o = 0; o < i; o++) {
		let s = 2 * Math.PI * o / i;
		a.push(e + n * Math.cos(s), t + r * Math.sin(s));
	}
	return a;
}
function m4(e, t, n, r, i) {
	let a = Math.min(i, n / 2, r / 2), o = [
		[
			e + n - a,
			t + a,
			-Math.PI / 2
		],
		[
			e + n - a,
			t + r - a,
			0
		],
		[
			e + a,
			t + r - a,
			Math.PI / 2
		],
		[
			e + a,
			t + a,
			Math.PI
		]
	], s = [];
	for (let [e, t, n] of o) for (let r = 0; r <= 8; r++) {
		let i = n + r * Math.PI / 16;
		s.push(e + a * Math.cos(i), t + a * Math.sin(i));
	}
	return s;
}
const h4 = (e) => [p4(0, 0, e / 2, e / 2)], g4 = (e, t, n) => {
	let r = Math.min(1, Math.abs(e) / t);
	return n * (1 - Math.sqrt(1 - r * r));
}, _4 = (e, t, n, r) => n & 1 ? g4(r, t / 2, e / 2) : g4(r, e / 2, t / 2), v4 = (e, t, n) => (n ? t : e) * .6, y4 = (e) => Math.min(12, Math.max(6, e / 14)), b4 = (e) => Math.min(12, e / 4), x4 = (e, t, n, r) => n & 1 ? 0 : g4(r, e / 2, y4(e)), S4 = (e, t) => () => ({
	w: e,
	h: t,
	dy: 0
}), C4 = (e, t, n) => ({
	w: Math.max(e, 12) + 2 * n.node.x,
	h: t + 2 * n.node.y,
	dy: 0
}), w4 = (e, t, n = 0, r = 0) => (i, a, o) => {
	let s = a + 2 * o.node.y + t;
	return {
		w: i + 2 * o.node.x + e + r * s,
		h: s,
		dy: n
	};
}, T4 = (e, t = 0, n = 0, r = !1) => (i, a, o) => {
	let { x: s, y: c } = e(o), l = r ? 2 : 1, u = a + l * c;
	return {
		w: i + l * s + t + n * u,
		h: u,
		dy: 0
	};
};
function E4(e, t, n, r = 0, i = 56) {
	let a = Math.max(e + n.x, i), o = y4(a);
	return {
		w: a,
		h: t + n.y + 3 * o + r,
		dy: o / 2 + r / 2
	};
}
function e3(e, t, n) {
	e.outline(`node`, `rect`, {
		x: t.x,
		y: t.y,
		width: t.width,
		height: t.height,
		rx: t.rx,
		...n
	});
}
const t3 = (e, t, n, r, i) => e3(e, {
	x: -t / 2,
	y: -n / 2,
	width: t,
	height: n,
	rx: i
}, r), n3 = (e, t, n) => e.outline(`node`, `polygon`, {
	points: t,
	...n
});
function r3(e, t) {
	let n = e.length, r = [];
	for (let i = 0; i < n; i += 2) {
		let [a, o] = [e[i], e[i + 1]], s = [a, o];
		for (let r of [(i + n - 2) % n, (i + 2) % n]) {
			let [n, i] = [e[r] - a, e[r + 1] - o], c = Math.hypot(n, i), l = c > 0 ? Math.min(Math.max(t, 0) / c, .5) : 0;
			s.push(a + n * l, o + i * l);
		}
		r.push([
			s[2],
			s[3],
			a,
			o,
			s[4],
			s[5]
		]);
	}
	return r;
}
function i3(e, t, n = 4) {
	let r = [];
	for (let [i, a, o, s, c, l] of r3(e, t)) for (let e = 0; e <= n; e++) {
		let t = e / n, [u, d, f] = [
			(1 - t) * (1 - t),
			2 * t * (1 - t),
			t * t
		];
		r.push(u * i + d * o + f * c, u * a + d * s + f * l);
	}
	return r;
}
function a3(e, t, n, r, i) {
	r && r > 0 ? e.outline(t, `path`, {
		d: function(e, t, n) {
			let r = e.path();
			return r3(t, n).forEach(([e, t, n, i, a, o], s) => {
				s === 0 ? r.moveTo(e, t) : r.lineTo(e, t), r.quadTo(n, i, a, o);
			}), r.close().done();
		}(e, n, r),
		...i
	}) : e.outline(t, `polygon`, {
		points: n,
		...i
	});
}
const o3 = (e, t, n, r = `node`, i, a) => e.outline(r, `circle`, {
	cx: i,
	cy: a,
	r: t,
	...n
}), s3 = (e, t, n) => o3(e, t, {
	...n,
	fill: `none`
}, `divider`);
function c3(e, t) {
	let n = e.path();
	for (let e = 0; e + 3 < t.length; e += 4) n.moveTo(t[e], t[e + 1]).lineTo(t[e + 2], t[e + 3]);
	return n.done();
}
function l3(e, t, n) {
	e.outline(`divider`, `path`, {
		d: c3(e, t),
		...n,
		fill: `none`
	});
}
function u3(e, t, n, r) {
	let i = t / 2 - 8;
	l3(e, [
		-i,
		-n / 2,
		-i,
		n / 2,
		i,
		-n / 2,
		i,
		n / 2
	], r);
}
const d3 = {
	depth: 10,
	control: 12
}, f3 = (e, t) => {
	let n = Math.min(1, Math.abs(e) / t);
	return 2 * d3.control * n * (1 - n) * (e > 0 ? -1 : 1);
};
function p3(e, t, n, r) {
	let i = t / 2, a = n / 2 - d3.depth, o = t / 4, s = e.path().moveTo(-i, -n / 2).lineTo(i, -n / 2).lineTo(i, a).quadTo(i - o, a - d3.control, 0, a).quadTo(-o, a + d3.control, -i, a).close().done();
	e.outline(`node`, `path`, {
		d: s,
		...r
	});
}
const m3 = (e, { left: t, right: n, top: r, bottom: i, rx: a, ry: o }) => e.path().moveTo(t, r).arcTo(a, o, 0, !1, !0, n, r).lineTo(n, i).arcTo(a, o, 0, !1, !0, t, i).close().done();
function h3(e, { left: t, right: n, top: r, rx: i, ry: a }, o = 0) {
	let s = e.path().moveTo(t, r).arcTo(i, a, 0, !1, !1, n, r);
	return o && s.moveTo(t, r + o).arcTo(i, a, 0, !1, !1, n, r + o), s.done();
}
const g3 = (e, { left: t, right: n, top: r, bottom: i, rx: a, ry: o }) => e.path().moveTo(t, r).lineTo(n, r).arcTo(a, o, 0, !1, !0, n, i).lineTo(t, i).arcTo(a, o, 0, !1, !0, t, r).close().done(), _3 = (e, { right: t, top: n, bottom: r, rx: i, ry: a }) => e.path().moveTo(t, n).arcTo(i, a, 0, !1, !1, t, r).done(), v3 = .27, y3 = (e) => Math.min(80, Math.max(16, e * .23)), b3 = (e) => 2 * e - e * v3;
function x3(e, t) {
	let n = y3(e), r = n * v3;
	return {
		h: Math.max(r + t, e * .6) + 2 * n - r,
		dy: n
	};
}
function S3(e, t) {
	let n = y3(e);
	return {
		r: n,
		bodyTop: -t / 2 + 2 * n - n * v3
	};
}
function C3(e, t) {
	let n = 1;
	for (let r of t) for (let t = 0, i = r.length - 2; t < r.length; i = t, t += 2) {
		let [a, o] = [r[t] - r[i], r[t + 1] - r[i + 1]], [s, c] = [r[i] - e.x, r[i + 1] - e.y], l = o * -e.x + a * e.y;
		if (l === 0) continue;
		let u = (s * o - c * a) / l, d = (c * e.x - s * e.y) / l;
		u >= 0 && u <= 1 && d >= 0 && d <= 1 && (n = Math.min(n, u));
	}
	return n;
}
const w3 = {
	size: C4,
	span: s4,
	draw: (e, t, n, r) => t3(e, t, n, r)
}, T3 = {
	size: (e, t, n) => ({
		w: Math.max(e, 12) + 2 * n.pad,
		h: t + 2 * n.pad,
		dy: 0
	}),
	span: s4,
	draw: (e, t, n, r, i, a) => t3(e, t, n, r, Math.min(a.r, n / 2))
}, E3 = {
	inset: (e, t, n, r) => n & 1 ? g4(r, t / 2, t / 2) : g4(Math.max(0, Math.abs(r) - (e - t) / 2), t / 2, t / 2),
	span: (e, t, n) => n ? t * .6 : e - t,
	size: (e, t, n) => {
		let { x: r, y: i } = n.stadium, a = t + i, o = Math.sqrt(Math.max(0, a * a - t * t));
		return {
			w: Math.max(e + a / 4 + r, 1.5 * a, e + r + a - o),
			h: a,
			dy: 0
		};
	},
	draw: (e, t, n, r) => t3(e, t, n, r, n / 2)
}, e6 = {
	span: s4,
	size: T4((e) => e.subroutine, 16),
	draw: (e, t, n, r, i) => {
		t3(e, t, n, r), u3(e, t, n, i);
	}
};
function t6(e, { W: t, H: n, extra: r }, i, a) {
	let o = t / 2, s = y4(t), c = {
		left: -o,
		right: o,
		top: -n / 2 + s,
		bottom: n / 2 - s,
		rx: o,
		ry: s
	};
	e.outline(`node`, `path`, {
		d: m3(e, c),
		...i
	}), e.outline(`divider`, `path`, {
		d: h3(e, c, r),
		...a,
		fill: `none`
	});
}
const n6 = {
	inset: x4,
	span: (e, t, n) => n ? t - 24 - 12 : e * .6,
	size: (e, t, n) => E4(e, t, n.cylinder),
	draw: (e, t, n, r, i) => t6(e, {
		W: t,
		H: n,
		extra: 0
	}, r, i)
}, r6 = {
	inset: _4,
	span: v4,
	size: (e, t, n) => {
		let r = Math.max(Math.hypot(e, t) + n.circlePad, n.circleMin);
		return {
			w: r,
			h: r,
			dy: 0
		};
	},
	draw: (e, t, n, r) => o3(e, t / 2, r)
}, i6 = {
	inset: _4,
	span: v4,
	size: (e, t, n) => {
		let r = Math.hypot(e, t) + 2 * (n.ringPad + n.ringGap);
		return {
			w: r,
			h: r,
			dy: 0
		};
	},
	draw: (e, t, n, r, i, a) => {
		o3(e, t / 2, r), s3(e, Math.max(0, t / 2 - a.ringGap), i);
	}
}, a6 = (e, t) => [
	0,
	-t / 2,
	e / 2,
	0,
	0,
	t / 2,
	-e / 2,
	0
], o6 = (e, t, n, r) => n & 1 ? Math.abs(r) * e / t : Math.abs(r) * t / e, s6 = (e) => e.diamondR !== void 0 && e.diamondR > 0, c6 = (e, t, n) => [s6(n) ? i3(a6(e, t), n.diamondR) : a6(e, t)], l6 = (e, t, n, r, i) => {
	let [a, o] = n & 1 ? [t / 2, e / 2] : [e / 2, t / 2], s = Math.min(i.diamondR / Math.hypot(a, o), .5), c = Math.abs(r);
	if (c > a * (1 - s)) return f4(c6(e, t, i), e, t, n, r);
	if (c >= a * s) return c * o / a;
	let l = (r / (a * s) + 1) / 2, u = Math.min(3, Math.floor(l * 4)), d = (e) => o * s * (1 - 2 * e + 2 * e * e), [f, p] = [d(u / 4), d((u + 1) / 4)];
	return f + (p - f) * (l * 4 - u);
}, u6 = {
	inset: (e, t, n, r, i) => s6(i) ? l6(e, t, n, r, i) : o6(e, t, n, r, i),
	span: v4,
	size: (e, t, n) => {
		let r = e + t + 2 * n.pad;
		return {
			w: r,
			h: r,
			dy: 0
		};
	},
	points: a6,
	outline: c6,
	draw: (e, t, n, r, i, a) => a3(e, `node`, a6(t, n), a.diamondR, r)
}, d6 = {
	inset: (e, t, n, r, i) => n & 1 ? 2 * Math.abs(r) / i.hexagonSlant : 0,
	span: (e, t, n) => n ? t * .5 : e - t / 2 - 12,
	size: (e, t, n) => {
		let r = t + n.hexagon.y;
		return {
			w: e + 2 * (r / n.hexagonSlant) + n.hexagon.x,
			h: r,
			dy: 0
		};
	},
	points: (e, t, n) => {
		let r = t / n.hexagonSlant, i = e / 2, a = t / 2;
		return [
			-i + r,
			-a,
			i - r,
			-a,
			i,
			0,
			i - r,
			a,
			-i + r,
			a,
			-i,
			0
		];
	},
	draw: (e, t, n, r, i, a) => n3(e, d6.points(t, n, a), r)
}, f6 = {
	inset: (e, t, n, r) => n === 3 ? t / 4 * (1 - Math.min(1, 2 * Math.abs(r) / t)) : 0,
	span: c4(() => 0),
	size: T4((e) => e.odd, 0, .25),
	points: (e, t) => {
		let n = e / 2, r = t / 2;
		return [
			-n,
			-r,
			n,
			-r,
			n,
			r,
			-n,
			r,
			-n + t / 4,
			0
		];
	},
	draw: (e, t, n, r, i, a) => n3(e, f6.points(t, n, a), r)
}, p6 = T4((e) => e.lean, 0, .5);
function m6([e, t, n, r]) {
	return (i, a, o, s) => {
		if (!(o & 1)) return 0;
		let c = Math.min(1, Math.max(0, s / a + .5)), [l, u] = o === 1 ? [t, n] : [e, r];
		return a / 4 * ((l ? 1 - c : 0) + (u ? c : 0));
	};
}
function h6(e, t = p6) {
	let [n, r, i, a] = e, o = (e, t) => {
		let o = t / 4, s = -e / 2, c = e / 2;
		return [
			n ? s + o : s,
			-t / 2,
			r ? c - o : c,
			-t / 2,
			i ? c - o : c,
			t / 2,
			a ? s + o : s,
			t / 2
		];
	};
	return {
		inset: m6(e),
		span: c4((e) => e / 4),
		size: t,
		points: o,
		draw: (e, t, n, r) => n3(e, o(t, n), r)
	};
}
const g6 = h6([
	!0,
	!1,
	!0,
	!1
]), _6 = h6([
	!1,
	!0,
	!1,
	!0
]), v6 = h6([
	!0,
	!0,
	!1,
	!1
]), y6 = h6([
	!1,
	!1,
	!0,
	!0
], T4((e) => e.lean, 0, .5, !0)), b6 = (e, t, n, r) => n === 2 ? d3.depth - f3(r, e / 2) : 0, x6 = (e, t, n) => {
	let r = Math.abs(t) - (e / 2 - n);
	return n > 0 && r > 0 ? n - Math.sqrt(Math.max(0, n * n - Math.min(r, n) ** 2)) : 0;
}, S6 = (e, t, n) => Math.min(n.r, e / 2, t / 2), C6 = {
	plain: !0,
	inset: b6,
	span: s4,
	size: w4(8, d3.depth, -d3.depth / 2),
	draw: (e, t, n, r, i) => {
		p3(e, t, n, r), l3(e, [
			-t / 2 + 8,
			-n / 2,
			-t / 2 + 8,
			n / 2 - 6
		], i);
	}
}, w6 = {
	span: s4,
	inset: (e, t, n, r, i) => x6(n & 1 ? t : e, r, S6(e, t, i)),
	size: (e, t) => ({
		w: Math.max(e + 16, 80),
		h: t + 8 + 20 + 16,
		dy: -14
	}),
	draw: (e, t, n, r, i, a) => {
		let o = -t / 2, s = -n / 2;
		e3(e, {
			x: o,
			y: s,
			width: t,
			height: n,
			rx: S6(t, n, a)
		}, r);
		let c = n - 8 - 20 - 16, l = s + 8 + c + 8;
		e.outline(`divider`, `line`, {
			class: `collapsed-separator`,
			x1: o + 8,
			y1: l,
			x2: o + t - 8,
			y2: l,
			stroke: i.stroke,
			"stroke-width": .75,
			"stroke-dasharray": `3,3`
		});
		for (let t = -1; t <= 1; t++) e.outline(`mark`, `circle`, {
			class: `collapsed-indicator`,
			cx: t * 10,
			cy: l + 10,
			r: 2.5,
			fill: i.stroke,
			opacity: .6
		});
	}
};
function T6(e, t, n, r) {
	let i = e / 2, a = t / 2;
	if (n <= 0) return [
		{
			x: -i,
			y: -a
		},
		{
			x: i,
			y: -a
		},
		{
			x: i,
			y: a
		},
		{
			x: -i,
			y: a
		}
	];
	let o = [], s = [
		[
			-i + n,
			-a + n,
			Math.PI
		],
		[
			i - n,
			-a + n,
			-Math.PI / 2
		],
		[
			i - n,
			a - n,
			0
		],
		[
			-i + n,
			a - n,
			Math.PI / 2
		]
	];
	for (let [e, t, i] of s) for (let a = 0; a <= r; a++) {
		let s = i + a / r * (Math.PI / 2);
		o.push({
			x: e + n * Math.cos(s),
			y: t + n * Math.sin(s)
		});
	}
	return o;
}
const E6 = (e) => ({
	shape: e,
	outline: (t, n, { pads: r }) => {
		let i = e.outline?.(t, n, r)[0] ?? e.points(t, n, r), a = [];
		for (let e = 0; e + 1 < i.length; e += 2) a.push({
			x: i[e],
			y: i[e + 1]
		});
		return a;
	}
}), eb = {
	rounded: {
		shape: T3,
		radius: (e, t, { pads: n }) => Math.min(n.r, e / 2, t / 2),
		outline: (e, t, n) => T6(e, t, ib(`rounded`, e, t, n), i4.curveSteps)
	},
	"fr-rect": {
		shape: e6,
		outline: (e, t) => T6(e, t, 0, 0)
	},
	"lean-r": {
		...E6(g6),
		span: (e, t, n) => n ? t * i4.slantSpan : g6.span?.(e, t, !1) ?? 0
	},
	diam: E6(u6),
	"lin-doc": {
		shape: C6,
		span: s4,
		outline: (e, t) => {
			let n = e / 2, r = t / 2 - d3.depth, i = 2 * d3.control, a = 2 * i4.curveSteps, o = [{
				x: -n,
				y: -t / 2
			}, {
				x: n,
				y: -t / 2
			}];
			for (let e = 0; e <= a; e++) {
				let t = e / a;
				o.push({
					x: n * (1 - t),
					y: r - i * t * (1 - t)
				});
			}
			for (let e = 1; e <= a; e++) {
				let t = e / a;
				o.push({
					x: -n * t,
					y: r + i * t * (1 - t)
				});
			}
			return o;
		}
	},
	hex: E6(d6),
	collapsedGroup: {
		shape: w6,
		radius: (e, t) => Math.min(i4.flowRadius, e / 2, t / 2),
		outline: (e, t, n) => T6(e, t, ib(`collapsedGroup`, e, t, n), i4.curveSteps)
	}
}, tb = (e) => eb[e].shape, nb = (e, t, n, r) => eb[e].shape.size(t, n, r.pads), rb = (e, t, n, r) => Math.max(0, (eb[e].span ?? eb[e].shape.span)?.(t, n, r) ?? 0), ib = (e, t, n, r) => eb[e].radius?.(t, n, r) ?? 0, ab = (e, t, n, r) => eb[e].outline(t, n, r), ob = [
	`top-left`,
	`top-center`,
	`top-right`,
	`bottom-left`,
	`bottom-center`,
	`bottom-right`
], sb = ob.filter((e) => e.startsWith(`top`)), cb = `auto`;
function lb(e, t, n) {
	let { type: r, own: i } = t, a = [...t.bottom ? ob : sb, cb], o = a.join(`, `), s = r.toUpperCase(), c = (e) => a.includes(e), l = (e) => e === cb ? { titleLadder: t.bottom ? `bottom-center` : `top-right` } : e && { titlePosition: e }, u = (e, t, r) => {
		if (e === void 0) return r();
		if (c(e)) return e;
		let i = r();
		return n({
			code: `${s}_CONFIG_IGNORED`,
			message: `Ignored ${t}: it is not one of ${o}; using ${i ?? `the default`}`,
			path: t
		}), i;
	}, d = u(e[r]?.groupTitlePosition, `${r}.groupTitlePosition`, () => u(e.groupTitlePosition, `groupTitlePosition`, () => void 0));
	return (e) => i === void 0 || e?.value === void 0 ? l(d) : c(e.value) ? l(e.value) : (n({
		code: `${s}_TITLE_POSITION`,
		message: `Ignored ${i.key} of ${i.noun} "${e.id}": it is not one of ${o}; using ${d ?? `the default`}`,
		astIds: [e.ast]
	}), l(d));
}
function ub(e, t, n) {
	return t.height > 0 && Object.assign(e, { title: {
		width: t.width,
		height: t.height
	} }, n()), e;
}
const db = (e) => e === `arrow_open` ? [`none`, `none`] : [`none`, e === `arrow_cross` ? `arrow_cross` : `arrow_point`];
function fb(e, t) {
	let { theme: n, measurer: r, inline: i } = t, a = t.units ?? ln, o = (e) => t.warn(e), s = e4(t.config.agentflow, t4, `agentflow`, o), c = t.config.flowchart, l = e4(c, n4, `flowchart`, o), u = e4(c?.subGraphTitleMargin, r4, `flowchart.subGraphTitleMargin`, o), d = {
		family: n.value(`fontFamily`),
		size: n.number(`fontSize`),
		weight: 400
	}, f = lg(t.config.curve, `rounded`, (e) => t.warn(e)), p = f(e.defaultInterpolate, t.config.agentflow?.curve), m = {
		ctx: t,
		units: a,
		agentflowLength: s,
		cells: a.id === `cell`,
		font: d,
		geometry: { pads: a4(n, l(`padding`)) },
		curve: p,
		curveOf: f,
		wrap: lt(a, s(`wrappingWidth`), `x`) || a.builder.wrapWidth,
		minWidth: lt(a, s(`minNodeWidth`), `x`),
		edgeWrap: a.builder.edgeWrap,
		label: (e, n, o, s, c = 0, { role: l = `node`, minWidth: u } = {}) => {
			let d = gh(e, { markdown: n }, t);
			return St(d.text, o, s, r, {
				...d,
				style: c,
				inline: i,
				keepWords: a.id !== `cell`,
				role: l,
				minWidth: u
			});
		},
		styleOf: eg(new Map(e.classes.map((e) => [e.id, e.styles])), (e) => t.warn(e))
	}, h = ay(e.direction) ?? `TB`, { views: g, groups: _, nodes: v, flowDir: y } = pb(e, h, m), b = hb(e, g, _, m), x = {
		top: u(`top`),
		bottom: u(`bottom`)
	}, S = dm(gb(e, h, {
		groups: _,
		nodes: v,
		edges: b,
		flowDir: y,
		titleMargin: x
	}, m), t.config, (e) => t.warn(e)), C = e.title?.trim() ? s(`titleTopMargin`) : s.fallback(`titleTopMargin`);
	return {
		graph: S,
		groups: _,
		nodes: v,
		edges: b,
		views: g,
		geometry: m.geometry,
		titleMargin: x,
		titleTopMargin: C
	};
}
function pb(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = [], o = n.label(``, !1, n.font, 0);
	for (let t of e.flows) {
		if (t.collapsedInto !== void 0) continue;
		let e = n.styleOf(t.classes, t.styles);
		if (t.collapsed) {
			let n = {
				id: t.id,
				ast: t.ast,
				shape: `collapsedGroup`,
				label: o,
				w: 0,
				h: 0,
				dy: 0,
				style: e,
				classes: t.classes,
				flow: t
			};
			r.set(t.id, n), a.push(n);
		} else i.set(t.id, {
			id: t.id,
			ast: t.ast,
			flow: t,
			label: o,
			style: e,
			classes: t.classes,
			depth: 0
		});
	}
	for (let t of e.vertices) {
		if (t.collapsedInto !== void 0 || r.has(t.id) || i.has(t.id)) continue;
		let e = {
			id: t.id,
			ast: t.ast,
			shape: t.shape,
			label: o,
			w: 0,
			h: 0,
			dy: 0,
			style: n.styleOf([
				`default`,
				`node`,
				...t.classes
			], t.styles),
			classes: t.classes,
			vertex: t
		};
		r.set(t.id, e), a.push(e);
	}
	let s = (e) => e !== void 0 && i.has(e) ? e : void 0;
	for (let e of a) {
		let t = s(e.flow?.parent ?? e.vertex?.parent);
		t !== void 0 && (e.parent = t);
	}
	for (let e of i.values()) {
		let t = s(e.flow.parent);
		t !== void 0 && (e.parent = t);
	}
	let c = (e, t) => {
		let n = /* @__PURE__ */ new Map();
		return (r) => {
			let a = [], o = e;
			for (let e = r; e !== void 0; e = a[a.length - 1].parent) {
				let t = n.get(e);
				if (t !== void 0) {
					o = t;
					break;
				}
				a.push(i.get(e));
			}
			for (let e = a.length - 1; e >= 0; e--) o = t(a[e], o), n.set(a[e].id, o);
			return o;
		};
	}, l = c(t, (e, t) => ay(e.flow.dir) ?? t), u = c(0, (e, t) => t + 1);
	for (let e of a) mb(e, n);
	let d = [...i.values()];
	for (let e of d) {
		e.depth = u(e.id) - 1;
		let [t, r] = wg(e.style, n.font);
		e.label = n.label(e.flow.title, e.flow.labelType === `markdown`, t, 1 / 0, r, { role: `group` });
	}
	return d.sort((e, t) => e.depth - t.depth), {
		views: r,
		groups: d,
		nodes: a,
		flowDir: l
	};
}
function mb(e, t) {
	let [n, r] = wg(e.style, t.font), i = e.vertex?.text ?? e.flow?.title ?? ``, a = (e.vertex?.labelType ?? e.flow?.labelType) === `markdown`, o = e.shape === `collapsedGroup`, s = t.cells || o || t.minWidth <= 0 ? void 0 : t.minWidth;
	e.label = t.label(i, a, n, t.wrap, r, { minWidth: s });
	let c = e.label.width;
	if (t.cells) {
		let n = t.units.builder.nodePad;
		e.w = c + 2 * (n.x + 1), e.h = Math.max(e.label.lines.length, 1) + 2 * (n.y + 1), e.dy = 0;
		return;
	}
	let l = nb(e.shape, c > 0 && !o ? Math.max(c, t.minWidth) : c, e.label.height, t.geometry);
	e.w = l.w, e.h = l.h, e.dy = l.dy;
}
function hb(e, t, n, r) {
	let i = /* @__PURE__ */ new Map();
	for (let t of e.vertices) t.collapsedInto !== void 0 && i.set(t.id, t.collapsedInto);
	for (let t of e.flows) t.collapsedInto !== void 0 && i.set(t.id, t.collapsedInto);
	let a = /* @__PURE__ */ new Set([...t.keys(), ...n.map((e) => e.id)]), o = [], s = /* @__PURE__ */ new Set();
	for (let t of e.edges) {
		let n = i.get(t.start) ?? t.start, c = i.get(t.end) ?? t.end;
		if (!a.has(n) || !a.has(c) || n === c && t.start !== t.end) continue;
		let l = t.id;
		for (let e = 2; s.has(l); e++) l = `${t.id}#${e}`;
		s.add(l);
		let [u, d] = db(t.type), f = r.styleOf(t.classes, [...e.defaultStyle ?? [], ...t.style ?? []]), [p, m] = wg(f, r.font);
		o.push({
			edge: t,
			id: l,
			source: n,
			target: c,
			label: r.label(t.text, t.labelType === `markdown`, p, r.edgeWrap, m, { role: `edge` }),
			style: f,
			start: u,
			end: d,
			curve: t.interpolate === void 0 ? r.curve : r.curveOf(t.interpolate)
		});
	}
	return o;
}
function gb(e, t, { groups: n, nodes: r, edges: i, flowDir: a, titleMargin: o }, s) {
	let { units: c, agentflowLength: l } = s, u = c.builder, d = hm(c, t, l), f = s.cells ? () => void 0 : lb(s.ctx.config, {
		type: `agentflow`,
		bottom: !1
	}, (e) => s.ctx.warn(e)), p = s.cells ? 0 : lt(c, o.top + o.bottom, `y`), m = {
		direction: t,
		nodes: r.map((e) => cm(e, s.cells ? void 0 : rb(e.shape, e.w, e.h, mm(a(e.parent))), s.cells ? void 0 : e.vertex?.pin, e.vertex?.metadata)),
		groups: n.map((e) => {
			let t = gm(u, e.label.height > 0, p), n = ub({
				id: e.id,
				padding: t
			}, e.label, f);
			e.parent !== void 0 && (n.parent = e.parent), om(n, e.flow.metadata);
			let r = ay(e.flow.dir);
			r && (n.direction = r);
			let i = e.flow.metadata?.algorithm;
			return typeof i == `string` && (n.algorithm = i), n;
		}),
		edges: i.map((e) => _m(u, e.id, e.source, e.target, e.label, e.edge.length ?? 1)),
		...d,
		diagramPadding: s.cells ? u.diagramPadding : lt(c, l(`diagramPadding`), `x`, 0),
		routing: c.grid === void 0 ? ug(s.curve) : `stepped`,
		headRoom: u.headRoom,
		metrics: c.engine
	};
	return c.grid !== void 0 && (m.grid = c.grid), m;
}
function _b(e, t) {
	let n = fb(e, t), r = (t.layout ?? xt)(n.graph);
	return n.graph.grid === void 0 ? {
		...r,
		edges: yb(n, r),
		agentflow: n
	} : {
		...r,
		agentflow: n
	};
}
function vb(e, t, n) {
	let r = e[t];
	for (let i = t + n; i >= 0 && i < e.length; i += n) {
		let t = e[i];
		if (t.x !== r.x || t.y !== r.y) return t;
	}
}
function yb(e, t) {
	let n = /* @__PURE__ */ new Map(), r = (r) => {
		if (n.has(r)) return n.get(r);
		let i = e.views.get(r), a = t.nodes.get(r), o = t.groups.get(r), s;
		if (i && a) {
			let t = wp({
				width: i.w,
				height: i.h
			}, a);
			s = {
				box: a,
				outline: ab(i.shape, t.width, t.height, e.geometry),
				frame: !1
			};
		} else o && (s = {
			box: o,
			outline: tm(o.width, o.height),
			frame: !0
		});
		return n.set(r, s), s;
	}, i = i4.onSide, a = /* @__PURE__ */ new Map();
	for (let n of e.edges) {
		let e = t.edges.get(n.id);
		if (!e) continue;
		let o = r(n.source), s = r(n.target), c;
		if (e.points.length < 2 || !o || !s) a.set(n.id, e);
		else {
			if (n.source !== n.target && s.frame && rm(o.box, s.box)) c = im(o, s.box, i);
			else if (n.source !== n.target && o.frame && rm(s.box, o.box)) c = im(s, o.box, i).reverse();
			else {
				c = [...e.points];
				let t = c.length - 1;
				c[0] = nm(c[0], vb(c, 0, 1), o, i), c[t] = nm(c[t], vb(c, t, -1), s, i);
			}
			a.set(n.id, {
				...e,
				points: c
			});
		}
	}
	for (let [e, n] of t.edges) a.has(e) || a.set(e, n);
	return a;
}
function bb(e, t = e.map((e) => e.text).join(``)) {
	let n = e.map(() => 0), r = 0, i = 0, a = e[0]?.text.length ?? 0;
	for (let o of md(t)) {
		for (; i >= a && r + 1 < e.length;) a += e[++r].text.length;
		n[r] += o.width, i += o.text.length;
	}
	return n;
}
const xb = (e) => typeof e == `string` && D(e) ? e : void 0;
function Sb(e, t, n = 0) {
	let r = e === `label`, i = e === `fill` ? void 0 : xb(r ? t?.text.fill : t?.shape.stroke), a = e === `fill` || r ? xb(t?.shape.fill) : void 0, o = t?.text[`font-weight`], s = r && (!!(n & L.Bold) || o === `bold` || String(o) === `700`), c = r && (!!(n & L.Italic) || t?.text[`font-style`] === `italic`);
	return {
		role: e,
		...i || a || s || c ? { style: {
			...i && { foreground: i },
			...a && { background: a },
			...s && { bold: s },
			...c && { italic: c }
		} } : {}
	};
}
function Cb(e, t) {
	let n = Object.entries(e.shape).filter(([e, n]) => t && e === `fill` ? n !== `none` : e !== `stroke` && e !== `fill` || !xb(n)), r = Object.entries(e.text).filter(([e, t]) => e === `fill` ? !xb(t) : !(e === `font-weight` && [
		`bold`,
		`normal`,
		`400`,
		`700`
	].includes(String(t)) || e === `font-style` && [`italic`, `normal`].includes(String(t))));
	return [...n.map(([e]) => `shape.` + e), ...r.map(([e]) => `text.` + e)];
}
function wb(e, t) {
	return Cb(e, t).length > 0;
}
function Tb(e, t, n) {
	let r = e.ownership;
	if (!r) return;
	let i = Sb(`fill`, t);
	for (let e = n.y + 1; e < n.y + n.height - 1; e++) r.mark(n.x + 1, e, n.width - 2, i);
	r.owner = Sb(`border`, t);
}
function Eb(e, t, n, r, i, { style: a, base: o = 0, leftAligned: s, centerLines: c } = {}) {
	e.ownership && t.lines.forEach((l, u) => {
		let d = t.left && !c ? n + Math.floor((i - t.width) / 2) + (t.indents[u] ?? 0) : n + Math.floor((i - (t.widths[u] ?? 0)) / 2);
		s && (d = n);
		let f = bb(l);
		for (let [t, n] of l.entries()) {
			let i = f[t];
			e.ownership?.mark(d, r + u, i, Sb(`label`, a, o | n.style)), d += i;
		}
	});
}
function e8(e, t, n, r, i = 1 / 0, { base: a = 0, style: o, title: s = !1 } = {}) {
	let c = 0, l, u = bb(r);
	for (let [d, f] of r.entries()) {
		let r = Math.min(i - c, u[d]), p = a | f.style;
		if (l?.bits !== p && (l = {
			bits: p,
			owner: Sb(`label`, o, p)
		}), r > 0 && e(t + c, n, r, l.owner), c += r, s && f.text.endsWith(`​`) && e(t + c, n, 0, l.owner), c >= i) break;
	}
}
const t8 = L.Sub | L.Sup | L.Strike | L.Underline, n8 = L.Bold | L.Italic;
function r8(e, t) {
	return e?.lines.some((e) => e.some((e) => (e.style & t) !== 0)) ?? !1;
}
function i8(e, t) {
	return r8(e, t ? t8 : n8);
}
function a8(e, t) {
	return r8(e, t8 | (t ? 0 : n8));
}
function o8(e, t) {
	let n = e.flatMap((e, t) => {
		let n = e.flatMap((e) => (e.text.match(/\s+|\S+/gu) ?? []).map((t) => ({
			text: t,
			style: e.style
		})));
		return t && n.unshift({
			text: ` `,
			style: 0
		}), n;
	}), r = n.findIndex((e) => e.text.trim() !== ``);
	if (r < 0) return [];
	let i = n.length;
	for (; n[i - 1].text.trim() === ``;) i--;
	let a = n.slice(r, i);
	if (!t) return a;
	let o = [];
	for (let e of a) e.text.trim() === `` ? o.at(-1)?.text !== ` ` && o.push({
		text: ` `,
		style: e.style
	}) : o.push(e);
	return o;
}
function s8(e, t, n, r) {
	if (!e || !t) return;
	let i = o8(t.lines, !1).flatMap((e) => e.text.split(/(?<=\u200b)/u).map((t) => ({
		...e,
		text: t
	}))), a = 0;
	function o(e) {
		if (e === ` ` && i[a]?.text.trim() === ``) return [{
			text: e,
			style: i[a++].style
		}];
		if (e.trim()) for (; a < i.length && !i[a].text.trim();) a++;
		let t = [], n = 0;
		for (; n < e.length && i[a] && e.startsWith(i[a].text, n);) {
			let e = i[a++];
			t.push(e), n += e.text.length;
		}
		return n < e.length && t.push({
			text: e.slice(n),
			style: 0
		}), t;
	}
	return (t, i, a) => {
		i && e(0, n + a, i, { role: `label` });
		let s = t.match(/\s+|\S+/gu) ?? [];
		e8(e, i, n + a, s.flatMap(o), 1 / 0, {
			title: !0,
			style: r
		});
	};
}
function c8(e, t, n) {
	let r = e[0], i = e.at(-1);
	return r?.x === t.x && r.y === t.y && i?.x === n.x && i.y === n.y;
}
function l8(e) {
	let t = Math.round(e.x - e.width / 2 + .5), n = Math.round(e.y - e.height / 2 + .5);
	return {
		x: t,
		y: n,
		width: Math.round(e.x + e.width / 2 - .5) - t + 1,
		height: Math.round(e.y + e.height / 2 - .5) - n + 1
	};
}
function u8(e, t) {
	return t.x === e.x ? t.y > e.y ? 2 : 0 : t.x > e.x ? 1 : 3;
}
function d8(e) {
	let t = [];
	return e.forEach((n, r) => {
		if (r === 0) return void t.push(n);
		let i = e[r - 1], a = u8(i, n), o = Math.abs(n.x - i.x) + Math.abs(n.y - i.y);
		for (let e = 1; e <= o; e++) t.push({
			x: i.x + U[a] * e,
			y: i.y + od[a] * e
		});
	}), t;
}
function f8(e, t, n, r, i, a = {}) {
	let o = e.ownership, s = o && o.owner === o.defaultOwner;
	s && (o.owner = { role: `connector` });
	let { dotted: c, weight: l = 1 } = a, u = n.length - 1;
	n.forEach((a, o) => {
		let s = 0, d = (e) => void (s |= Cu(e, l));
		o > 0 && d(u8(a, n[o - 1])), o < u && d(u8(a, n[o + 1])), o === 0 && d(r), o === u && d(i);
		let f = Eu(s, t);
		c && s === (Cu(3, l) | Cu(1, l)) && (f = c.h), c && s === (Cu(0, l) | Cu(2, l)) && (f = c.v), f && e.draw(a.x, a.y, f);
	}), s && (o.owner = o.defaultOwner);
}
function p8(e, t, n, r) {
	let i = n.x + n.width - 1;
	for (let a = n.x; a <= i; a++) {
		let o = (a > n.x ? Cu(3, 1) : 0) | (a < i ? Cu(1, 1) : 0);
		e.draw(a, r, Eu(o, t));
	}
}
function m8(e, t, n, r, i = 1) {
	let a = r.cell.x + U[r.into], o = r.cell.y + od[r.into], s = W(r.into), c = Tu(t, s);
	if (!n) return void e.set(a, o, c);
	let l = Eu(Cu(s, i), vu), u = ed(e.get(a, o), l);
	e.set(a, o, u === l ? c : u);
}
const h8 = (e, t = 0) => (e.lines[t] ?? []).map((e) => e.text).join(``);
function g8(e, t, n, r, i, a) {
	t.lines.forEach((o, s) => {
		let c = h8(t, s);
		a !== void 0 && t.left && (c = c.replace(/^(\s*)[•◦]/, `$1${a}`));
		let l = n + Math.floor((i - t.width) / 2) + (t.indents[s] ?? 0), u = n + Math.floor((i - (t.widths[s] ?? 0)) / 2);
		_d(e, t.left ? l : u, r + s, c);
	});
}
function _8(e, t, n, r = !1) {
	if (G(e) <= t) return e;
	if (r && t <= 0) return ``;
	let i = ``, a = 0;
	for (let n of md(e)) {
		if (a + n.width > t - 1) break;
		i += n.text, a += n.width;
	}
	return i + n;
}
function v8(e, t) {
	if (G(e) <= t) return [e];
	let n = [], r = ``, i = 0, a = ``;
	for (let o of e.match(/\s+|[^\s\u200b]+\u200b?|\u200b/gu) ?? []) {
		if (!o.trim()) {
			r && (a = ` `);
			continue;
		}
		let e = G(o);
		i > 0 && i + a.length + e > t && (n.push(r), r = ``, i = 0, a = ``), r += a + o, i += a.length + e, a = ``;
	}
	return r && n.push(r), n;
}
function y8(e) {
	let t = String(e).split(`
`), n = 0;
	for (; t.length > 0 && t[0] === ``;) t.shift(), n++;
	for (; t.length > 0 && t[t.length - 1] === ``;) t.pop();
	let r = 1 / 0;
	for (let e of t) e && (r = Math.min(r, e.search(/[^ ]/)));
	let i = r > 0 && Number.isFinite(r) ? r : 0;
	return i > 0 && (t = t.map((e) => e.slice(i))), {
		text: t.join(`
`),
		top: n,
		left: i
	};
}
const b8 = {
	family: `monospace`,
	size: 1,
	weight: 400
};
function x8(e, t) {
	let n = e?.trim();
	if (!n) return;
	let r = t ? gh(n, void 0, t) : bt(n);
	return St(r.text, b8, 1 / 0, gd, r);
}
function S8(e, t, n = []) {
	for (let e of n) t?.warn(e);
	let r = x8(e, t);
	return a8(r, !!t?.styleCells) && !n.some((e) => e.code === `ASCII_DROPPED` && e.feature === `emphasis`) && t?.warn(rx(`emphasis`, [], `support for some inline label styles`)), r;
}
function C8(e) {
	let t = ``, n = 0, r = 0;
	for (let i of md(e)) (n || i.width || i.text === `​`) && (t += i.text, n += i.width, i.text !== ` ` && (r = t.length));
	return {
		text: t.slice(0, r),
		cells: n
	};
}
function w8(e, t, n, r, i) {
	let a = e.flatMap((e) => n === void 0 ? [e] : v8(e, Math.max(t, n))), o = [];
	return a.forEach((e, n) => {
		let a = C8(e), s = a.text && a.cells ? Math.max(0, Math.floor((t - a.cells) / 2)) : 0;
		if (i?.reserve(Math.max(1, s + a.cells)), r?.(e, s, n), a.text || a.cells) {
			for (; o.length < n;) o.push(``);
			o.push(` `.repeat(s) + a.text);
		}
	}), o.length ? o : [``];
}
function T8(e, t, n, r, i) {
	if (!e) return [];
	let a = t.reduce((e, t) => Math.max(e, G(t)), 0);
	return w8(e.lines.map((e) => e.map((e) => e.text).join(``)).filter(Boolean), a, n, r, i);
}
function E8(e, t, n, r, i) {
	let { text: a, top: o, left: s } = y8(e), c = a === `` ? [] : a.split(`
`), l = typeof t == `string` ? S8(t, r) : t, u = s8(r?.styleCells, l, 0, i), d = T8(l, c, n, u);
	return c.unshift(...d), e.ownership?.finish(s, o, d, !!u), c.join(`
`);
}
function ex(e, t) {
	if (!e.accTitle && !e.accDescr) return;
	let n = ox({ accessibility: `accTitle and accDescr` }, { accessibility: [`AccTitle`, `AccDescr`] });
	n.add(`accessibility`);
	for (let e of n.warnings(t.ast)) t.warn(e);
}
const tx = (e) => Object.keys(e.shape).length > 0 || Object.keys(e.text).length > 0;
function nx(e, t) {
	if (!e) return;
	let n = t.get(e.type);
	n ? n.push(e.id) : t.set(e.type, [e.id]);
	for (let n of e.children ?? []) nx(n, t);
}
function rx(e, t, n, r = ``) {
	return {
		code: `ASCII_DROPPED`,
		feature: e,
		astIds: t,
		message: `Text output has no ${n}${r}; dropped.`
	};
}
const ix = (e) => gf(e).charset === `ascii` ? yu : vu;
function ax(e, t, n = (e) => e) {
	if (e.length === 0) return;
	let r = [...new Set(e.map((e) => e.edge))];
	return {
		code: `ASCII_ROUTE`,
		astIds: r.flatMap(n),
		message: `No free lane for ${t} ${r.join(`, `)}; their lines touch other lines or text.`
	};
}
function ox(e, t) {
	let n = /* @__PURE__ */ new Map(), r = (e, t) => {
		let r = n.get(e);
		r || n.set(e, r = /* @__PURE__ */ new Set()), t && r.add(t);
	};
	return {
		add: r,
		warnings(i, a) {
			let o = /* @__PURE__ */ new Map();
			nx(i, o);
			let s = [];
			for (let i of Object.keys(e)) {
				for (let e of t[i] ?? []) for (let t of o.get(e) ?? []) r(i, t);
				let c = n.get(i);
				c && s.push(rx(i, [...c], e[i], a?.[i]));
			}
			return s;
		}
	};
}
const sx = (e) => (t, n, r, i, a) => g8(t, n, r, i, a, e.name === `ascii` ? `-` : void 0);
function cx(e, t) {
	return l8({
		...e,
		width: t.width,
		height: Math.max(t.height, 1)
	});
}
const lx = Object.freeze({ role: `connector` });
function ux(e, t, n, r, i, a) {
	px(e, t, i);
	let o = (e) => gx(r, e);
	for (let r of n) {
		let n = a(t, o(r) ? {
			...r,
			into: W(r.into)
		} : r);
		n && e.set(r.cell.x, r.cell.y, n, 1, r.owner ?? lx);
	}
	return o;
}
function dx(e, t, n, r, i, a = fx) {
	let o = [];
	for (let s of n) {
		let n = r.groups.get(s.id);
		if (!n || (yd(e, t, l8(n)), s.label.width === 0)) continue;
		let c = cx(n.title, s.label);
		i(e, s.label, c.x, c.y, c.width, s.style), o.push(...a(s.label, c));
	}
	return o;
}
function fx(e, t) {
	return [{
		x: t.x - 1,
		y: t.y
	}, {
		x: t.x + t.width,
		y: t.y
	}];
}
function px(e, t, n) {
	for (let { x: r, y: i } of n) e.get(r, i) === t.solid.h && e.clear(r, i);
}
function mx(e, t, n, r) {
	for (let i of t) {
		let t = n.edges.get(i.id)?.label;
		if (!t || i.label.width === 0) continue;
		let a = l8({
			...t,
			width: i.label.width,
			height: Math.max(i.label.height, 1)
		});
		for (let t = a.y; t < a.y + a.height; t++) for (let n = a.x - 1; n <= a.x + a.width; n++) e.clear(n, t);
		r(e, i.label, a.x, a.y, a.width, i.style);
	}
}
function hx(e, t, n, r, i) {
	let a = n.y + Math.floor((n.height - t.lines.length) / 2);
	r(e, t, n.x + 1, a, n.width - 2, i);
}
function gx(e, t) {
	let n = e.groups.get(t.at);
	if (!n) return !1;
	let r = l8(n), { x: i, y: a } = t.cell, o = i >= r.x && i < r.x + r.width, s = a >= r.y && a < r.y + r.height;
	return o && (a === r.y || a === r.y + r.height - 1) || s && (i === r.x || i === r.x + r.width - 1);
}
function _x(e, t, n, r, i) {
	(r ? wb(e.style, n) : tx(e.style)) && i(`style`, t), (i8(e.label, !0) || !r && function(e, t) {
		let n = (L.Bold | L.Italic) & ~Cg(t);
		return e.lines.some((e) => e.some((e) => (e.style & n) !== 0));
	}(e.label, e.style)) && i(`emphasis`, t);
}
const vx = (e, t, n, r, i) => {
	t.lines.forEach((a, o) => _d(e, n + Math.floor((i - (t.widths[o] ?? 0)) / 2), r + o, h8(t, o)));
};
function yx(e, t = !1) {
	return (n, r, i, a, o, s) => {
		e(n, r, i, a, o), Eb(n, r, i, a, o, {
			style: s,
			centerLines: t
		});
	};
}
function bx(e, t, n, r, i, a) {
	return n.flatMap((n) => {
		let o = r.groups.get(n.id);
		return o && Tb(e, n.style, l8(o)), dx(e, t, [n], r, i, a);
	});
}
function xx(e, t, n) {
	let r = new Set(e.map((e) => e.id)), i = new Set(e.flatMap((e) => e.classes)), a = [];
	function o(e) {
		let n = e, s = n.refs ?? (n.name ? [n.name] : []);
		(e.type === `ClassDef` && (n.classNames?.map((e) => e.text) ?? s).some((e) => i.has(e)) || [`Class`, `Style`].includes(e.type) && (n.targets?.map((e) => `text` in e ? e.text : e.name) ?? s).some((e) => r.has(e)) || e.type === `LinkStyle` && t) && a.push(e.id), e.children?.forEach(o);
	}
	return n && o(n), a;
}
const Sx = () => ({ form: `rounded` }), Cx = (e) => ({
	top: e,
	right: e,
	bottom: e,
	left: e
}), wx = /* @__PURE__ */ new Map([
	[`rect`, () => ({})],
	[`rounded`, Sx],
	[`stadium`, Sx],
	[`circle`, Sx],
	[`ellipse`, Sx],
	[`diam`, (e) => ({ marks: Cx(e.name === `unicode` ? `◇` : `*`) })],
	[`hex`, () => ({ marks: {
		left: `<`,
		right: `>`
	} })],
	[`fr-rect`, () => ({ form: `double-side` })],
	[`cyl`, () => ({ form: `caps` })],
	[`collapsedGroup`, () => ({ marker: `+` })]
]);
function Tx(e, t) {
	return wx.get(e)?.(t);
}
function Ex(e, t) {
	return e === `lean-r` ? { box: { marks: {
		left: `/`,
		right: `/`
	} } } : e === `lin-doc` ? {
		box: {},
		fold: t.name === `unicode` ? `╲` : `\\`
	} : { box: Tx(e, t) ?? {} };
}
function e5(e, t, n, r, i, a) {
	let o = d8(r);
	if (o.length === 0) return;
	let s = n.edge.stroke === `dotted` ? t.dotted : void 0, c = o.length - 1, l = {
		at: n.source,
		cell: o[0],
		into: sd[i.source],
		marker: n.start
	}, u = {
		at: n.target,
		cell: o[c],
		into: sd[i.target],
		marker: n.end
	};
	e.ownership && (e.ownership.owner = Sb(`connector`, n.style)), f8(e, t, o, l.into, u.into, { dotted: s }), a.push({
		...l,
		owner: e.ownership?.owner
	}, {
		...u,
		owner: e.ownership?.owner
	});
}
function t5(e, t) {
	switch (t.marker) {
		case `arrow_point`: return Tu(e.head, t.into);
		case `arrow_cross`: return e.cross;
	}
}
function n5(e, t, n, r, i) {
	for (let a of n.nodes) {
		let n = r.nodes.get(a.id);
		if (!n) continue;
		let o = l8(n), s = Ex(a.shape, t);
		Tb(e, a.style, o), yd(e, t, o, s.box), s.fold && e.set(o.x + o.width - 1, o.y, s.fold), hx(e, a.label, o, i, a.style);
	}
}
function r5(e, t, n, r, i = {}) {
	let a = new ad(0, 0, i.ctx?.styleCells), o = a.ownership ? yx(sx(r)) : sx(r), s = bx(a, r, e.groups, t, o), c = [];
	for (let i of e.edges) {
		let e = t.edges.get(i.id), o = n.get(i.id);
		e && o && e5(a, r, i, o, e.ports, c);
	}
	let l = ux(a, r, c, t, s, t5);
	mx(a, e.edges, t, o), n5(a, r, e, t, o);
	for (let e of c) a.ownership && e.owner && (a.ownership.owner = e.owner), !t5(r, e) && !l(e) && m8(a, r.tee, r.name === `unicode`, e);
	return E8(a, i.title, i.maxWidth, i.ctx);
}
const i5 = {
	style: `colours and styles (style, classDef, class, linkStyle)`,
	curve: `edge curves`,
	emphasis: `support for some inline label styles`,
	animation: `edge animation`,
	link: `links, tooltips and callbacks`,
	config: `options that only shape the SVG`,
	accessibility: `accTitle and accDescr`
}, a5 = {
	style: [
		`Style`,
		`ClassDef`,
		`Class`,
		`LinkStyle`
	],
	curve: [`LinkStyle`],
	emphasis: [],
	animation: [],
	link: [`Click`],
	config: [],
	accessibility: [`AccTitle`, `AccDescr`]
}, o5 = [
	`useMaxWidth`,
	`diagramPadding`,
	`minNodeWidth`,
	`titleTopMargin`
];
function s5(e) {
	let t = [], n = e.agentflow ?? {}, r = t4;
	for (let e of o5) {
		let i = n[e];
		i !== void 0 && g2(i) !== r[e] && t.push(`agentflow.${e}`);
	}
	let i = e.flowchart ?? {};
	i.padding !== void 0 && t.push(`flowchart.padding`);
	let a = i.subGraphTitleMargin;
	return [`top`, `bottom`].some((e) => a?.[e] !== void 0 && g2(a[e]) !== r4[e]) && t.push(`flowchart.subGraphTitleMargin`), t;
}
function c5(e, t, n, r) {
	for (let i of e.edges) _x(i, i.edge.ast, !0, r, n), (i.edge.interpolate ?? t.defaultInterpolate) !== void 0 && n(`curve`, i.edge.ast), (i.edge.animate === !0 || i.edge.animation !== void 0) && n(`animation`, i.edge.ast);
}
function l5(e, t, n, r) {
	let i = {}, a = (e, t) => {
		let n = i[e] ??= /* @__PURE__ */ new Set();
		t && n.add(t);
	};
	(function(e, t, n) {
		for (let r of [...e.groups, ...e.nodes]) _x(r, r.ast, !1, n, t);
	})(t, a, r), c5(t, e, a, r), (n.agentflow?.curve ?? n.curve) !== void 0 && a(`curve`);
	let o = new Map(t.nodes.map((e) => [e.id, e.ast]));
	for (let t of e.vertices) t.link && a(`link`, o.get(t.id) ?? t.ast);
	for (let [t] of e.tooltips) a(`link`, o.get(t));
	for (let t of e.callbacks) a(`link`, o.get(t.id));
	return s5(n).length > 0 && a(`config`), (e.accTitle || e.accDescr) && a(`accessibility`), i;
}
function u5({ prepared: e, feature: t, ids: n, stmts: r, ast: i, styledOutput: a }) {
	if (a && t === `style`) {
		let t = [...e.groups, ...e.nodes].filter((e) => n.has(e.ast)), r = e.edges.some((e) => n.has(e.edge.ast));
		for (let e of xx(t, r, i)) n.add(e);
	} else for (let e of a5[t]) for (let t of r.get(e) ?? []) n.add(t);
}
function d5(e, t, n, r, i = !1) {
	let a = l5(e, t, n, i), o = /* @__PURE__ */ new Map();
	nx(r, o);
	let s = [];
	for (let e of Object.keys(i5)) {
		let c = a[e];
		if (!c) continue;
		u5({
			prepared: t,
			feature: e,
			ids: c,
			stmts: o,
			ast: r,
			styledOutput: i
		});
		let l = e === `config` ? ` (${s5(n).join(`, `)})` : ``;
		s.push(rx(e, [...c], i5[e], l));
	}
	return s;
}
var f5 = e({
	ascii: () => m5,
	layoutAscii: () => p5
});
function p5(e, t) {
	let { padding: n } = gf(t.config);
	return _b(e, {
		...t,
		measurer: gd,
		units: be(n),
		layout: xt
	});
}
function m5(e, t, n) {
	let r = `agentflow` in t && t.agentflow.graph.grid !== void 0 ? t : p5(e, n), i = r.agentflow, a = gf(n.config), o = a.charset === `ascii` ? yu : vu, { routes: s, unresolved: c } = df(i.graph, r), l = d5(e, i, n.config, n.ast, !!n.styleCells), u = S8(n.title ?? e.title, n, l), d = new Map(i.edges.map((e) => [e.id, e.edge.ast])), f = ax(c, `edges`, (e) => d.get(e) ?? []);
	return f && n.warn(f), r5(i, r, s, o, {
		title: u,
		ctx: n,
		...a.maxWidth === void 0 ? {} : { maxWidth: a.maxWidth }
	});
}
const h5 = `ARCHITECTURE_DUPLICATE_ID`, g5 = `ARCHITECTURE_SELF_PARENT`, _5 = `ARCHITECTURE_UNKNOWN_PARENT`, v5 = `ARCHITECTURE_PARENT_NOT_GROUP`, y5 = `ARCHITECTURE_UNKNOWN_ID`, b5 = `ARCHITECTURE_GROUP_EDGE_END`, x5 = `ARCHITECTURE_GROUP_EDGE_SAME_GROUP`, S5 = `ARCHITECTURE_ALIGN_MEMBER`, C5 = `ARCHITECTURE_ALIGN_REPEAT`, w5 = `ARCHITECTURE_ALIGN_SHORT`, T5 = `ARCHITECTURE_GROUP_EDGE_UNGROUPED`, E5 = `ARCHITECTURE_ARROW_SHRUNK`, e7 = `ARCHITECTURE_EDGE_NOT_DRAWN`, t7 = {
	listed: 8,
	longest: 60
}, n7 = { default: `compass` }, r7 = (e) => e === `compass` || e === `swimlane` || e === `elk` || e.startsWith(`elk.`);
function i7(e) {
	let t = e.config.layout;
	return typeof t != `string` || r7(t) ? !1 : e.layoutFound ?? (t === `layered` || t === `dagre`);
}
function a7(e) {
	let t = [];
	return e.edges.some((e) => e.border?.source === !0 || e.border?.target === !0) && t.push("`{group}` on an edge end (the line meets the service, not the group border)"), (e.align?.length ?? 0) > 0 && t.push("`align` rows and columns"), t;
}
function o7(e, t) {
	let n = t.config.layout;
	if (!i7(t)) return;
	let r = `Layout "${String(n)}"`, i = e.edges.length === 0 ? [] : [`${r} does not place services on the sides their edges name (L, R, T, B); the sides only set where lines attach.`], a = a7(e);
	if (a.length > 0 && i.push(`${i.length > 0 ? `It also` : r} ignores ${a.join(` and `)}.`), i.length === 0) return;
	let o = t.config.architecture?.layout;
	t.warn({
		code: `ARCHITECTURE_PLACEMENT_IGNORED`,
		message: i.join(` `),
		path: o === n ? `architecture.layout` : `layout`
	});
}
const s7 = (e, t) => ({
	x0: Math.min(e.x, t.x),
	y0: Math.min(e.y, t.y),
	x1: Math.max(e.x, t.x),
	y1: Math.max(e.y, t.y)
}), c7 = (e, t) => ({
	x0: e.x0 - t,
	y0: e.y0 - t,
	x1: e.x1 + t,
	y1: e.y1 + t
});
function l7(e, t, n) {
	let r = 0, i = [];
	for (let a = 1; a < e.length; a++) {
		let [o, s] = [e[a - 1], e[a]], c = [Math.sign(s.x - o.x), Math.sign(s.y - o.y)];
		if (!c[0] && !c[1]) continue;
		i.length && (r += c[0] === -i[0] && c[1] === -i[1] ? 9 : +(c[0] !== i[0] || c[1] !== i[1])), i = c, r += Math.abs(s.x - o.x + s.y - o.y) * 1e-6;
		let l = c[0] ? `h` : `v`, u = s7(o, s);
		for (let e of t) (e.a ?? l) === l && ft(u, e) ? r += 9 : !e.a && ft(u, c7(e, n)) && (r += .5);
	}
	return r;
}
function u7(e, t, n, r, i, a) {
	let o = e.at(-1), s = [], c = 1 / 0, l = i, u = [
		...e.slice(-2),
		t,
		...n
	];
	for (let i = 0; i < 2 && c >= 9; i++) {
		let i = c7([...u.map((e) => s7(e, e)), ...l].reduce((e, t) => ({
			x0: Math.min(e.x0, t.x0),
			y0: Math.min(e.y0, t.y0),
			x1: Math.max(e.x1, t.x1),
			y1: Math.max(e.y1, t.y1)
		})), 2 * a), d = r.filter((e) => ft(i, e));
		for (let r of [`x`, `y`]) {
			let i = [
				t[r],
				o[r],
				(o[r] + t[r]) / 2
			];
			for (let e of l) i.push(e[`${r}0`] - a, e[`${r}1`] + a);
			for (let l of i) {
				let i = [{
					...o,
					[r]: l
				}, {
					...t,
					[r]: l
				}], u = l7([
					...e.slice(-2),
					...i,
					t,
					...n
				], d, a / 2);
				u < c && ([c, s] = [u, i]);
			}
		}
		let f = [
			o,
			...s,
			t
		];
		l = d.filter((e) => f.some((t, n) => n > 0 && ft(s7(f[n - 1], t), e)));
	}
	return s.filter((e) => e.x !== t.x || e.y !== t.y);
}
function d7(e, t, n, r) {
	let i = n.edges.get(e.id), a = t === `source` ? i.points[0] : i.points.at(-1), o = e.ports?.[t] ? void 0 : e.sides?.[t], s = o ?? i.ports[t], c = n.nodes.get(e[t]) ?? n.groups.get(e[t]), { axis: l, sign: u } = se[s], d = {
		x: a.x,
		y: a.y
	};
	return o && (d.x = c.x, d.y = c.y, d[l] += u * (l === `x` ? c.width : c.height) / 2, l === `x` && r !== void 0 && (d.y = c.y - c.height / 2 + r)), [
		d,
		s,
		c
	];
}
function f7(e, t, n, r, i) {
	let a = t, o = 1 / 0;
	for (let s = 2; s < e.length - 1; s++) {
		let [c, l] = [e[s - 1], e[s]], u = s7(c, l), d = c.y === l.y ? `y` : `x`;
		if (c.x !== l.x || d !== `y`) for (let e of [{
			x: Math.min(Math.max(t.x, u.x0), u.x1),
			y: Math.min(Math.max(t.y, u.y0), u.y1)
		}, {
			x: (c.x + l.x) / 2,
			y: (c.y + l.y) / 2
		}]) for (let s of [-.5, .5]) {
			let c = {
				...e,
				[d]: e[d] + s * ((d === `x` ? n.width : n.height) + 2 * i)
			}, l = Math.hypot(c.x - t.x, c.y - t.y) + 1e6 * r.filter((e) => ft(un(c, n), e)).length;
			l < o && ([o, a] = [l, c]);
		}
	}
	return a;
}
function p7(e, [[t, n, r, i = 0], [a, o, s, c = 0]], l, u, d, f) {
	let p = (e, t, n) => {
		let { axis: r, sign: i } = se[t];
		return {
			...e,
			[r]: e[r] + i * (d.corner + n)
		};
	}, m = p(t, n, i + (e.startMarker?.length ?? 0)), h = p(a, o, c + f + (e.endMarker?.length ?? 0)), g = l.edges.get(e.id), _ = [t, m], v = [un(r, r), un(s, s)];
	_.push(...u7(_, h, [a], [...u, ...v], v, d.corner), h, a);
	let y = [];
	for (let e of _) {
		let [t, r] = [y.at(-1), y.at(-2)];
		if (t?.x === e.x && t.y === e.y) continue;
		r && t && (r.x === t.x && t.x === e.x || r.y === t.y && t.y === e.y) && y.pop();
		let i = y.length ? y.at(-1).y === e.y : se[n].axis === `x`;
		y.push({
			x: e.x,
			y: e.y,
			axis: i ? `h` : `v`
		});
	}
	return [{
		...g,
		points: y,
		ports: {
			source: n,
			target: o
		}
	}, _];
}
function m7(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e.values()) for (let e of t) {
		let [[, t, r], [i]] = e, { axis: a, sign: o } = se[t], s = a === `x` ? `y` : `x`;
		n.set(e, Math.atan2(i[s] - r[s], o * (i[a] - r[a])));
	}
	for (let r of e.values()) {
		let [[[e, i, a]]] = r, o = se[i].axis === `x` ? `y` : `x`, s = r.length - 1;
		if (!s) continue;
		let c = o === `x` ? a.width : a.height, l = Math.max(c - 2 * t.corner, c * s / (s + 2)), u = Math.min(t.portPitch, l / s), d = a[o] - l / 2 + s * u / 2, f = Math.min(Math.max(e[o], d), d + l - s * u);
		r.sort((e, t) => n.get(e) - n.get(t)), r.forEach((e, t) => {
			e[0][0][o] = f + (t - s / 2) * u, e[0][3] = u * (n.get(e) > 0 ? s - t : t);
		});
	}
}
function h7(e, t) {
	let n = new Map([...e.nodes, ...e.groups].map((e, t) => [e.id, t])), r = (e) => n.get(e), i = (t) => (e.nodes[r(t)] ?? e.groups[r(t) - e.nodes.length])?.parent, a = (t, n) => {
		let r = i(t);
		for (let t = 0; r !== void 0 && r !== n && t < e.groups.length; t++) r = i(r);
		return r === n;
	}, o = [], s = /* @__PURE__ */ new Map(), c = (e, t, n) => s.set(e + t[1], [...s.get(e + t[1]) ?? [], [t, n]]);
	for (let n of e.edges) {
		let i = {
			source: n.ports?.source ? void 0 : n.sides?.source,
			target: n.ports?.target ? void 0 : n.sides?.target
		};
		if (!(i.source ?? i.target) || a(n.source, n.target) || a(n.target, n.source)) continue;
		let s = d7(n, `source`, t, e.nodes[r(n.source)]?.anchorY), l = d7(n, `target`, t, e.nodes[r(n.target)]?.anchorY), { ports: u } = t.edges.get(n.id);
		(n.source !== n.target || s[1] !== l[1] && (s[1] !== u.source || l[1] !== u.target)) && (o.push([
			n,
			s,
			l
		]), i.source && c(n.source, s, l), i.target && c(n.target, l, s));
	}
	return [o, s];
}
const g7 = (e, t) => e.some((n, r) => r && ft(s7(e[r - 1], n), t));
function _7(e, t) {
	let n = e.metrics ?? ln.engine, [r, i] = h7(e, t);
	if (e.grid || !r.length) return t;
	m7(i, n);
	let a = Array.from(t.nodes.values(), (e) => un(e, e)), o = [...a], s = [], c = [];
	for (let [i, l, u] of r) {
		let r = t.edges.get(i.id), d = p7(i, [l, u], t, o, n, e.headRoom ?? 0), [f, p] = l[1] === r.ports.source && u[1] === r.ports.target && a.some((e) => g7(d[0].points, e) && !g7(r.points, e)) ? [r] : d;
		t.edges.set(i.id, f);
		let m = f.points;
		s.push(...m), i.label && c.push([
			i.label,
			f,
			p
		]);
		for (let e = 1; e < m.length; e++) o.push({
			...c7(s7(m[e - 1], m[e]), n.portPitch / 2),
			a: m[e].axis
		});
	}
	o.push(...function(e, t) {
		return e.groups.flatMap((e) => {
			let n = t.groups.get(e.id), { x0: r, y0: i, x1: a, y1: o } = un(n, n), s = [
				{
					x0: r,
					y0: i,
					x1: a,
					y1: i
				},
				{
					x0: r,
					y0: o,
					x1: a,
					y1: o
				},
				{
					x0: r,
					y0: i,
					x1: r,
					y1: o
				},
				{
					x0: a,
					y0: i,
					x1: a,
					y1: o
				}
			];
			return e.title ? [un(n.title, e.title), ...s] : s;
		});
	}(e, t));
	for (let [e, t, r] of c) {
		if (!t.label) continue;
		r && (t.label = f7(r, t.label, e, o, n.portPitch / 2));
		let i = un(t.label, e);
		o.push(i), s.push({
			x: i.x0,
			y: i.y0
		}, {
			x: i.x1,
			y: i.y1
		});
	}
	return tt(e, ut(t, s, e.diagramPadding ?? 0), 0);
}
const v7 = (e, t, n) => gh(t ? e.slice(1, -1) : e, { markdown: t }, n), y7 = {
	useMaxWidth: !0,
	markdownAlwaysOn: !0,
	padding: 40,
	iconSize: 80
}, b7 = {
	iconSize: y7.iconSize,
	padding: y7.padding,
	arrowDivisor: 6,
	labelWidthRatio: 1.5,
	groupIconRatio: .75,
	groupLabelGap: 4,
	groupDash: 8,
	fontWeight: 400,
	arrowTip: 2,
	serviceCorner: 5,
	iconTextMargin: 1,
	verticalLabelWrap: 1.5,
	verticalLabelTurn: -90,
	bendLabelTurn: 45
};
function x7(e, t = b7.iconSize, n = b7.padding) {
	let r = b7, i = e.fontSize - e.lineHeight / 2;
	return {
		iconSize: t,
		padding: n,
		arrow: t / r.arrowDivisor,
		labelWidth: t * r.labelWidthRatio,
		anchorY: t / 2,
		labelGap: i,
		labelAt: {
			x: t / 2,
			y: t + i
		},
		groupIcon: n * r.groupIconRatio,
		groupLabelGap: r.groupLabelGap,
		groupDash: r.groupDash,
		arrowTip: r.arrowTip,
		serviceCorner: Math.min(r.serviceCorner, t / 2),
		iconTextMargin: r.iconTextMargin
	};
}
const S7 = {
	L: `left`,
	R: `right`,
	T: `top`,
	B: `bottom`
}, C7 = [
	`randomize`,
	`nodeSeparation`,
	`idealEdgeLengthMultiplier`,
	`edgeElasticity`,
	`numIter`,
	`seed`
], w7 = [
	...C7,
	`fontSize`,
	`useWidth`
];
function T7(e) {
	let t = e.config.architecture ?? {}, n = w7.filter((e) => Object.hasOwn(t, e) && t[e] !== void 0);
	if (n.length === 0) return;
	let r = (e) => `architecture.${e}`, i = n.filter((e) => C7.includes(e)), a = [
		i.length > 0 ? `v13 has no fcose layout, so ${i.join(`, `)} ${i.length === 1 ? `does` : `do`} nothing.` : void 0,
		n.includes(`fontSize`) ? `For fontSize, use themeVariables.fontSize.` : void 0,
		n.includes(`useWidth`) ? `useWidth was never read, in v12 either.` : void 0
	];
	e.warn({
		code: `ARCHITECTURE_SETTINGS_IGNORED`,
		message: [`Ignored ${n.map(r).join(`, `)}.`, ...a.filter((e) => e !== void 0)].join(` `),
		path: r(n[0])
	});
}
function E7(e, t, n) {
	if (!e && !t) return;
	let r = e ? n.groupIcon : 0;
	return {
		width: r + (t ? n.groupLabelGap + t.width : 0),
		height: Math.max(r, t?.height ?? 0)
	};
}
function e9(e, t) {
	let n = {
		family: t.theme.value(`fontFamily`),
		size: t.theme.number(`fontSize`),
		weight: b7.fontWeight
	}, r = function(e, t) {
		let n = y7, r = E2(`architecture`, `ARCHITECTURE_CONFIG_IGNORED`, e.config.architecture ?? {}, n, e.warn);
		return x7({
			fontSize: t.size,
			lineHeight: e.measurer.metrics(t).lineHeight
		}, r(`iconSize`) ?? n.iconSize, r(`padding`) ?? n.padding);
	}(t, n);
	T7(t);
	let { iconSize: i, padding: a, anchorY: o, labelGap: s } = r, c = ({ title: e, titleMarkdown: r }, i, a) => {
		if (e === void 0 || e.trim() === ``) return;
		let o = v7(e, r, t);
		return St(o.text, n, i, t.measurer, {
			...o,
			inline: t.inline,
			role: a
		});
	}, l = [], u = [];
	for (let [t, n] of e.services.entries()) {
		let e = c(n, r.labelWidth, `node`), a = Math.max(i, e?.width ?? 0), d = i + (e ? s + e.height : 0);
		l.push({
			id: n.id,
			kind: `service`,
			index: t,
			...e ? { label: e } : {}
		}), u.push({
			id: n.id,
			width: a,
			height: d,
			anchorY: o,
			shape: `service`,
			...n.in === void 0 ? {} : { parent: n.in }
		});
	}
	for (let [t, n] of e.junctions.entries()) l.push({
		id: n.id,
		kind: `junction`,
		index: t
	}), u.push({
		id: n.id,
		width: i,
		height: i,
		anchorY: o,
		shape: `junction`,
		...n.in === void 0 ? {} : { parent: n.in }
	});
	let d = [], f = [];
	for (let [t, n] of e.groups.entries()) {
		let e = c(n, 1 / 0, `group`), i = E7(n.icon !== void 0, e, r);
		d.push({
			id: n.id,
			index: t,
			...e ? { label: e } : {},
			...i ? { title: i } : {}
		}), f.push({
			id: n.id,
			...n.in === void 0 ? {} : { parent: n.in },
			padding: {
				top: a,
				right: a,
				bottom: a,
				left: a
			},
			...i ? { title: i } : {}
		});
	}
	let p = [], m = [];
	for (let [t, n] of e.edges.entries()) {
		let e = c(n, 1 / 0, `edge`);
		p.push({
			id: n.astId,
			index: t,
			...e ? { label: e } : {}
		}), m.push({
			id: n.astId,
			source: n.lhsId,
			target: n.rhsId,
			minLen: 1,
			sides: {
				source: S7[n.lhsDir],
				target: S7[n.rhsDir]
			},
			...n.lhsGroup || n.rhsGroup ? { border: {
				source: n.lhsGroup,
				target: n.rhsGroup
			} } : {},
			...e ? { label: {
				width: e.width,
				height: e.height
			} } : {}
		});
	}
	let h = e.alignments.map((e) => ({
		axis: e.direction,
		members: e.members
	}));
	return {
		graph: dm({
			direction: `TB`,
			nodes: u,
			edges: m,
			groups: f,
			spacing: ln.builder.spacing,
			diagramPadding: a,
			...h.length > 0 ? { align: h } : {}
		}, t.config, (e) => t.warn(e)),
		sizes: r,
		font: n,
		nodes: l,
		groups: d,
		edges: p
	};
}
const t9 = (e) => e.label !== void 0 && (e.sides?.source === `right` && e.sides.target === `left` || e.sides?.source === `left` && e.sides.target === `right`);
function n9(e) {
	let { label: t, ...n } = e;
	return n;
}
function r9(e, t) {
	if (i7(t)) return {
		graph: e,
		layout: _7(e, t.layout(e))
	};
	if (!e.edges.some(t9)) return {
		graph: e,
		layout: t.layout(e)
	};
	let n = {
		...e,
		edges: e.edges.map((e) => t9(e) ? n9(e) : e)
	}, r = t.layout(n), i = (e) => {
		let t = r.edges.get(e.id)?.points;
		return t?.length === 2 && Math.abs(t[0].y - t[1].y) < .5;
	};
	if (e.edges.every((e) => !t9(e) || i(e))) return {
		graph: n,
		layout: r
	};
	let a = {
		...e,
		edges: e.edges.map((e) => t9(e) && i(e) ? n9(e) : e)
	};
	return {
		graph: a,
		layout: t.layout(a)
	};
}
function i9(e, t) {
	let n = e9(e, t);
	o7(n.graph, t);
	let { graph: r, layout: i } = r9(n.graph, t);
	return {
		...i,
		architecture: {
			...n,
			graph: r
		}
	};
}
function a9(e, t, n, r, i) {
	let a = r.map((e) => e.text).join(``);
	if (_d(e, t, n, a), !i.mark) return;
	let o = bb(r, a), s = t;
	for (let [e, t] of r.entries()) {
		let r = o[e];
		if (!r) continue;
		let a = !!(t.style & L.Bold), c = !!(t.style & L.Italic);
		i.mark(s, n, r, {
			role: `label`,
			...i.series !== void 0 && { series: i.series },
			...(i.style !== void 0 || a || c) && { style: {
				...i.style,
				...a && { bold: a },
				...c && { italic: c }
			} }
		}), s += r;
	}
}
function o9(e, t, n, r, i, a) {
	let o = e.ownership, s = {
		mark: o?.mark.bind(o),
		series: i,
		style: a
	};
	return t.lines.forEach((i, a) => a9(e, n + (t.indents[a] ?? 0), r + a, i, s)), Math.max(1, t.lines.length);
}
function s9(e, t, n, r, i) {
	let a = e.ownership, o = a?.owner;
	a && (a.owner = i);
	try {
		_d(e, t, n, r);
	} finally {
		a && o && (a.owner = o);
	}
}
function c9(e, t, n) {
	let r = L.Mono | (e.styleCells ? L.Bold | L.Italic : 0), i;
	for (let t of e.ast?.children ?? []) t.type === `Title` && (i = t.id);
	let a = [{
		label: t,
		ast: i
	}, ...n].filter(({ label: e }) => e?.lines.some((e) => e.some((e) => (e.style & ~r) !== 0)));
	if (a.length) {
		let t = new Set(a.flatMap(({ ast: e }) => e ? [e] : []));
		e.warn(rx(`emphasis`, [...t], `support for some inline label styles`));
	}
}
function l9(e, t, n) {
	let r = e.config.themeVariables;
	if (!t || !r || typeof r != `object`) return;
	if (e.theme.authorColor) return e.theme.authorColor(t);
	let i = r, a = n && i[n], o = n ? t.slice(n.length) : ``, s = a && typeof a == `object` ? a[o.charAt(0).toLowerCase() + o.slice(1)] : void 0, c = i[t] ?? s;
	return typeof c == `string` ? c : void 0;
}
var u9 = class {
	ctx;
	dropped = /* @__PURE__ */ new Set();
	constructor(e) {
		this.ctx = e;
	}
	lose(e) {
		this.dropped.add(e);
	}
	literal(e, t) {
		if (e != null && e !== ``) {
			if (this.ctx.styleCells && typeof e == `string` && D(e)) return e;
			this.lose(t);
		}
	}
	resolved(e) {
		return l9(this.ctx, e);
	}
	theme(e, t, n) {
		return this.literal(l9(this.ctx, e, n), t);
	}
	variable(e, t) {
		let n = this.literal(this.resolved(e));
		if (n !== void 0) return typeof t == `string` && D(t) ? t : n;
	}
	finish() {
		this.dropped.size && this.ctx.warn(rx(`style`, [...this.dropped].filter((e) => e !== void 0), `support for some visual styling`));
	}
};
function d9(e, t) {
	return !e && !t ? {} : { style: {
		...e && { foreground: e },
		...t && { background: t }
	} };
}
function f9(e) {
	return e?.lines.map((e) => e.map((e) => {
		let t = (e.style & L.Bold) !== 0, n = (e.style & L.Italic) !== 0;
		return {
			text: e.text,
			...e.style & ~(L.Bold | L.Italic | L.Mono) ? { unsupported: !0 } : {},
			...t || n ? { style: {
				...t && { bold: t },
				...n && { italic: n }
			} } : {}
		};
	})) ?? [];
}
const p9 = (e) => [{ text: e }], m9 = (e) => G(e.map((e) => e.text).join(``)), h9 = (e) => e.reduce((e, t) => Math.max(e, m9(t)), 0);
function g9(e, t) {
	let n = f9(t);
	return !n.length || n.length === 1 && n[0].map((e) => e.text).join(``) === e ? [n[0] ?? p9(e)] : [p9(e), ...n];
}
function _9(e, t, n) {
	let { nodes: r, groups: i, edges: a, font: o } = t.architecture, s = /* @__PURE__ */ new Map();
	for (let [t, i] of e.services.entries()) {
		let e = g9(i.id, r[t].label);
		if (!i.iconText) {
			s.set(i.id, e);
			continue;
		}
		let a = v7(i.iconText, i.iconTextMarkdown, n), c = St(a.text, o, 1 / 0, n.measurer, {
			...a,
			inline: n.inline
		});
		s.set(i.id, [...f9(c), ...e]);
	}
	for (let e of i) s.set(e.id, g9(e.id, e.label));
	return {
		labels: s,
		edgeLabels: a.map((e) => f9(e.label))
	};
}
const v9 = {
	L: `left`,
	R: `right`,
	T: `top`,
	B: `bottom`
}, y9 = {
	L: 3,
	R: 1,
	T: 0,
	B: 2
};
function b9(e, t) {
	let n = e.boxes.get(t.id), r = y9[t.side], i = od[r] === 0, a = e.counts.get(t.id + `:` + t.side) ?? 1, o = i ? n.height : n.width, s = Math.floor(o / 2) + (t.border && i ? 2 : 0) + 2 * t.slot - a + 1, c = o === 1 ? 0 : Math.min(o - 2, Math.max(1, s)), l = i ? n.x + (r === 1 ? n.width - 1 : 0) : n.x + c, u = i ? n.y + c : n.y + (r === 2 ? n.height - 1 : 0);
	return {
		x: l + U[r],
		y: u + od[r]
	};
}
function x9(e, t, n, r) {
	let i = y9[e.side], a = y9[t.side], o = {
		x: n.x + U[i],
		y: n.y + od[i]
	}, s = {
		x: r.x + U[a],
		y: r.y + od[a]
	}, c = [];
	if (U[i] && U[a]) {
		let e = Math.floor((o.x + s.x) / 2);
		c.push({
			x: e,
			y: o.y
		}, {
			x: e,
			y: s.y
		});
	} else if (od[i] && od[a]) {
		let e = Math.floor((o.y + s.y) / 2);
		c.push({
			x: o.x,
			y: e
		}, {
			x: s.x,
			y: e
		});
	} else c.push(U[i] ? {
		x: s.x,
		y: o.y
	} : {
		x: o.x,
		y: s.y
	});
	return [
		n,
		o,
		...c,
		s,
		r
	].map((e) => ({
		...e,
		axis: `h`
	}));
}
function S9(e, t) {
	let n = {
		...e.placement,
		edges: new Map(e.placement.edges)
	}, r = t.architecture.graph.edges.map((t, r) => {
		let { source: i, target: a } = e.ends[r], o = n.edges.get(t.id);
		if (o && e.boxes.has(i.id) && e.boxes.has(a.id)) {
			let r = b9(e, i), s = b9(e, a);
			c8(o.points, r, s) || n.edges.set(t.id, {
				...o,
				points: x9(i, a, r, s)
			});
		}
		return {
			...t,
			source: i.id,
			target: a.id
		};
	});
	return df({
		...t.architecture.graph,
		groups: t.architecture.graph.groups.map(({ title: e, ...t }) => t),
		edges: r,
		grid: 1
	}, n);
}
const C9 = (e) => sd[v9[e.side]];
function w9(e, t) {
	let n = W(y9[t.side]);
	return {
		x: e.x + U[n],
		y: e.y + od[n]
	};
}
function T9(e, t, n, r) {
	let i = r.map((e) => e.text).join(``);
	if (_d(e.canvas, t, n, i), !e.ctx.styleCells) return;
	let a = bb(r, i), o = t;
	for (let [t, i] of r.entries()) {
		let r = a[t];
		r && e.ctx.styleCells(o, n, r, {
			role: `label`,
			...i.style && { style: i.style }
		}), o += r;
	}
}
function E9(e, t, n) {
	for (let r of [...t.groups, ...t.services]) {
		let t = n.boxes.get(r.id);
		yd(e.canvas, e.glyphs, t), e.ctx.styleCells?.(t.x, t.y, t.width, { role: `border` }), e.ctx.styleCells?.(t.x, t.y + t.height - 1, t.width, { role: `border` });
		for (let n = 1; n < t.height - 1; n++) e.ctx.styleCells?.(t.x, t.y + n, 1, { role: `border` }), e.ctx.styleCells?.(t.x + t.width - 1, t.y + n, 1, { role: `border` });
	}
}
function eS(e, t, n, r) {
	for (let i of t.services) {
		let t = n.boxes.get(i.id), a = r.get(i.id), o = t.y + Math.floor((t.height - a.length) / 2);
		a.forEach((n, r) => T9(e, t.x + Math.floor((t.width - m9(n)) / 2), o + r, n));
	}
}
function tS(e, t, n, r, i) {
	for (let a = 0; a < i; a++) for (let i = 0; i < r; i++) if (e.get(t + i, n + a) !== ` `) return !1;
	return !0;
}
function nS(e, t, n, r, i) {
	for (let a of t.groups) {
		let t = n.boxes.get(a.id), o = r.get(a.id), s = h9(o), c = t.x + 1;
		for (; c + s < t.x + t.width && !tS(e.canvas, c, t.y + 1, s, o.length);) c++;
		c + s >= t.x + t.width ? i.push(p9(`group ${a.id} (${t.x},${t.y})`), ...o.map((e) => [...e])) : o.forEach((n, r) => T9(e, c, t.y + 1 + r, n));
	}
}
function rS(e, t, n) {
	return `${n ? `group ` : ``}${e}.${t}`;
}
function iS(e, t, n, r) {
	let i = e.edges[n], { source: a, target: o } = t.ends[n], s = p9(`[${n + 1}] ${rS(a.id, a.side, a.border)} ${i.lhsInto ? `<` : ``}--${i.rhsInto ? `>` : ``} ${rS(o.id, o.side, o.border)}`);
	return r.length ? [[
		...s,
		...p9(`  `),
		...r[0]
	], ...r.slice(1).map((e) => [...p9(`    `), ...e])] : [s];
}
function aS(e, t) {
	let n = 1 / 0, r = 1 / 0;
	for (let t of e.boxes.values()) n = Math.min(n, t.x), r = Math.min(r, t.y);
	for (let e of t.values()) for (let t of e) n = Math.min(n, t.x), r = Math.min(r, t.y);
	for (let [t, i] of e.boxes) e.boxes.set(t, {
		...i,
		x: i.x - n,
		y: i.y - r
	});
	for (let [e, i] of t) t.set(e, i.map((e) => ({
		x: e.x - n,
		y: e.y - r
	})));
}
function oS(e, t, n, r) {
	let { x: i, y: a } = t[n];
	if (r === 1 && e.canvas.get(i, a) === e.glyphs.solid.v) return i;
	let o = t[n + 1].x < i ? -1 : 1;
	for (let s = 0; s < r; s++) {
		let r = t[n + s];
		if (r.x !== i + s * o || r.y !== a || e.canvas.get(r.x, a) !== e.glyphs.solid.h) return;
	}
	return o > 0 ? i : i - r + 1;
}
function sS(e, t, n) {
	let r = String(n + 1), i = Math.floor(t.length / 2);
	for (let a = 0; a < t.length; a++) {
		let o = (i + a) % t.length;
		if (o === 0 || o + r.length > t.length - 1) continue;
		let s = oS(e, t, o, r.length);
		if (s === void 0) continue;
		let c = t[o].y;
		_d(e.canvas, s, c, r), e.ctx.styleCells?.(s, c, r.length, {
			role: `connector`,
			series: n
		});
		return;
	}
}
function cS(e, t, { labels: n, edgeLabels: r }, i, a, o) {
	let s = {
		canvas: new ad(0, 0, void 0, o.limits.maxLayoutWork),
		ctx: o,
		glyphs: a
	};
	aS(t, i), E9(s, e, t);
	let c = [], l = [];
	e.edges.forEach((n, u) => {
		let d = d8(i.get(n.astId) ?? []);
		c.push(d);
		let { source: f, target: p } = t.ends[u];
		f8(s.canvas, a, d, C9(f), C9(p));
		for (let e of d) o.styleCells?.(e.x, e.y, 1, {
			role: `connector`,
			series: u
		});
		for (let [e, t, r] of [[
			d[0],
			f,
			n.lhsInto
		], [
			d.at(-1),
			p,
			n.rhsInto
		]]) {
			if (!e) continue;
			let n = w9(e, t);
			s.canvas.get(n.x, n.y) !== ` ` && s.canvas.set(n.x, n.y, Tu(a.tee, W(C9(t)))), r && s.canvas.set(e.x, e.y, Tu(a.head, C9(t)));
		}
		l.push(...iS(e, t, u, r[u]));
	}), nS(s, e, t, n, l), c.forEach((e, t) => sS(s, e, t));
	for (let n of e.junctions) {
		let e = t.boxes.get(n.id), r = a.name === `ascii` ? `*` : `●`;
		s.canvas.set(e.x, e.y, r), o.styleCells?.(e.x, e.y, 1, { role: `connector` }), l.push(p9(`${r} ${n.id} (${e.x},${e.y})`));
	}
	eS(s, e, t, n);
	let u = s.canvas.rows + 1;
	return l.forEach((e, t) => T9(s, 0, u + t, e)), s.canvas.toString();
}
const lS = {
	L: 0,
	R: 1,
	T: 2,
	B: 3
};
function uS(e, t) {
	let { graph: n } = t.architecture, r = new Map(n.nodes.map((e, t) => [e.id, t])), i = new Map(e.groups.map((e, t) => [e.id, t]));
	return xe.placeOnGrid({
		nodes: r.size,
		nodeParent: Int32Array.from(n.nodes, (e) => i.get(e.parent ?? ``) ?? -1),
		groupParent: Int32Array.from(e.groups, (e) => i.get(e.in ?? ``) ?? -1),
		edges: e.edges.map((e) => ({
			a: r.get(e.lhsId),
			b: r.get(e.rhsId),
			sa: lS[e.lhsDir],
			sb: lS[e.rhsDir]
		})),
		hints: e.alignments.flatMap((e) => e.members.slice(1).map((t, n) => ({
			a: r.get(e.members[n]),
			b: r.get(t),
			row: e.direction === `row`
		})))
	});
}
function dS(e, t) {
	let n = new Map(t.architecture.graph.nodes.map((e) => [e.id, e.parent])), r = /* @__PURE__ */ new Map();
	function i(e, t, i) {
		let a = i ? n.get(e) : e, o = a + `:` + t, s = r.get(o) ?? 0;
		return r.set(o, s + 1), {
			id: a,
			side: t,
			slot: s,
			border: i
		};
	}
	return {
		ends: e.edges.map((e) => ({
			source: i(e.lhsId, e.lhsDir, e.lhsGroup),
			target: i(e.rhsId, e.rhsDir, e.rhsGroup)
		})),
		counts: r
	};
}
function fS(e, t, n) {
	let r = [...new Set(e)].sort((e, t) => e - t);
	return new Map(r.map((e, r) => [e, n + r * t]));
}
const pS = (e) => ({
	x: e.x + (e.width - 1) / 2,
	y: e.y + (e.height - 1) / 2,
	width: e.width,
	height: e.height
});
function mS(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let [e, r] of t.nodes) n.set(e, l8(r));
	for (let [e, r] of t.groups) n.set(e, l8(r));
	return {
		placement: t,
		boxes: n,
		...dS(e, t)
	};
}
function hS(e, t, n, r) {
	let i = uS(e, t), { ends: a, counts: o } = dS(e, t), s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), d = 0, f = 0, p = 1, m = 1;
	for (let t of e.groups) {
		let e = (u.get(t.in ?? ``) ?? 0) + 1;
		u.set(t.id, e), d = Math.max(d, e), f = Math.max(f, n.get(t.id).length);
	}
	let h = (e, t, n) => 2 * Math.max(o.get(e + `:` + t) ?? 0, o.get(e + `:` + n) ?? 0) + 1;
	for (let r of [...t.architecture.nodes, ...e.groups]) {
		let e = n.get(r.id) ?? [];
		p = Math.max(p, h9(e) + 2, h(r.id, `T`, `B`)), m = Math.max(m, e.length + 2, h(r.id, `L`, `R`));
	}
	let g = p + 4 * d + r, _ = m + 2 * (f + 2) * d + r, v = [...i.col], y = [...i.row];
	e.groups.forEach((e, t) => {
		v.push(i.groupCol[t], i.groupCol[t] + i.groupCols[t] - 1), y.push(i.groupRow[t], i.groupRow[t] + i.groupRows[t] - 1);
	});
	let b = fS(v, g, Math.ceil(g / 2) + 2), x = fS(y, _, Math.ceil(_ / 2) + 2);
	t.architecture.nodes.forEach((e, t) => {
		let r = n.get(e.id) ?? [], a = e.kind === `junction` ? 1 : Math.max(h9(r) + 2, h(e.id, `T`, `B`)), o = e.kind === `junction` ? 1 : Math.max(r.length + 2, h(e.id, `L`, `R`)), l = {
			x: b.get(i.col[t]) - Math.floor(a / 2),
			y: x.get(i.row[t]) - Math.floor(o / 2),
			width: a,
			height: o
		};
		s.set(e.id, l), c.set(e.id, pS(l));
	}), e.groups.forEach((e, t) => {
		let r = d - u.get(e.id) + 1, a = b.get(i.groupCol[t]) - Math.ceil(p / 2) - 2 * r, o = b.get(i.groupCol[t] + i.groupCols[t] - 1) + Math.ceil(p / 2) + 2 * r, c = x.get(i.groupRow[t]) - Math.ceil(m / 2) - (f + 2) * r, h = x.get(i.groupRow[t] + i.groupRows[t] - 1) + Math.ceil(m / 2) + r, g = {
			x: a,
			y: c,
			width: o - a + 1,
			height: h - c + 1
		};
		s.set(e.id, g), l.set(e.id, {
			...pS(g),
			title: {
				x: a + 1 + (h9(n.get(e.id)) - 1) / 2,
				y: c + 1 + (n.get(e.id).length - 1) / 2
			}
		});
	});
	let S = {
		width: 0,
		height: 0,
		groups: l,
		nodes: c,
		edges: /* @__PURE__ */ new Map(),
		direction: `TB`
	};
	for (let e of s.values()) S.width = Math.max(S.width, e.x + e.width + r), S.height = Math.max(S.height, e.y + e.height + r);
	return {
		boxes: s,
		ends: a,
		counts: o,
		placement: S
	};
}
var gS = e({
	ascii: () => vS,
	layoutCells: () => _S
});
function _S(e, t) {
	let n = n7.default, r = i9(e, t.config.layout === n ? t : {
		...t,
		config: {
			...t.config,
			layout: n
		}
	}), i = _9(e, r, t), { maxWidth: a, padding: o } = gf(t.config), s = a === void 0 ? o === `roomy` ? 9 : 5 : 3, c = hS(e, r, i.labels, s);
	return function(e, t) {
		t.architecture.graph.edges.forEach((t, n) => {
			let { source: r, target: i } = e.ends[n];
			e.placement.edges.set(t.id, {
				points: x9(r, i, b9(e, r), b9(e, i)),
				ports: {
					source: v9[r.side],
					target: v9[i.side]
				}
			});
		});
	}(c, r), {
		...r,
		...c.placement,
		cellLabels: i
	};
}
function vS(e, t, n) {
	let r = {
		...t,
		architecture: t.architecture ?? e9(e, {
			...n,
			warn: () => void 0
		})
	}, i = t.cellLabels ?? _9(e, r, n), { labels: a, edgeLabels: o } = i, s = mS(e, r);
	rd(Math.round(r.width) * Math.round(r.height), n.limits.maxLayoutWork);
	let { routes: c, unresolved: l } = S9(s, r), u = ax(l, `architecture edges`);
	u && n.warn(u);
	let d = ox({
		icon: `service and group icons`,
		emphasis: `label formatting`,
		accessibility: `accTitle and accDescr`
	}, { accessibility: [`AccTitle`, `AccDescr`] }), f = (e) => e?.some((e) => e.some((e) => e.unsupported === !0 || !n.styleCells && e.style !== void 0));
	for (let t of [...e.groups, ...e.services]) t.icon && d.add(`icon`, t.astId), f(a.get(t.id)) && d.add(`emphasis`, t.astId);
	e.edges.forEach((e, t) => {
		f(o[t]) && d.add(`emphasis`, e.astId);
	});
	for (let e of d.warnings(n.ast)) n.warn(e);
	return cS(e, s, i, c, ix(n.config), n);
}
function yS(e, t) {
	let n = z([]), r = e.classDefs.length > 0, i;
	return (a) => {
		if (a.styles.length === 0 && (!r || a.classes.length === 0)) return;
		if (!i) {
			let n = /* @__PURE__ */ new Map();
			for (let t of e.classDefs) n.set(t.id, t.styles);
			i = eg(n, t);
		}
		let o = i(a.classes, a.styles);
		return o === n ? void 0 : o;
	};
}
function bS(e, t, n, r) {
	let i = e.ownership;
	if (!i) return;
	i.mark(t.x, t.y, t.width, Sb(`label`, r));
	let a = t.x;
	for (let e of n ?? []) {
		let n = e.map((e) => e.text).join(``), o = G(n) - G(n.trimStart()), s = Math.min(t.x + t.width, a + G(n.trim())), c = a - o, l = bb(e, n);
		for (let [n, o] of e.entries()) {
			let e = c + l[n], u = Math.max(a, c), d = Math.min(s, e) - u;
			d > 0 && i.mark(u, t.y, d, Sb(`label`, r, o.style)), c = e;
		}
		if ((a = s + 1) >= t.x + t.width) break;
	}
}
const xS = () => void 0, SS = Object.freeze({ markdown: !0 }), CS = Object.freeze({ markdown: !1 }), wS = (e) => e.warn !== void 0;
function TS(e, t) {
	let n = e.markdown === !0 ? SS : CS;
	if (!t) return bt(e.label, n);
	if (wS(t)) return gh(e.label, n, t);
	let { config: r, inline: i } = t;
	return gh(e.label, n, i ? {
		config: r,
		warn: xS,
		inline: i
	} : {
		config: r,
		warn: xS
	});
}
function ES(e) {
	let t = [], n = [...e.blocks].reverse();
	for (; n.length > 0;) {
		let e = n.pop();
		e.type !== `space` && e.label !== `` && t.push(e.label);
		for (let t = e.children.length - 1; t >= 0; t--) n.push(e.children[t]);
	}
	for (let n of e.edges) n.label !== `` && t.push(n.label);
	return t;
}
function eC(e, t) {
	return e <= 0 ? {
		px: t,
		py: 0
	} : e === 1 ? {
		px: 0,
		py: t
	} : {
		px: t % e,
		py: Math.floor(t / e)
	};
}
function tC(e, t, n) {
	return t + (e > 0 ? Math.min(n, e - t % e) : n);
}
function nC(e) {
	let t = 0, n = 0;
	for (let r of e.children) {
		if (r.space) continue;
		let e = r.w / r.span;
		e > t && (t = e), r.h > n && (n = r.h);
	}
	return {
		mW: t,
		mH: n
	};
}
function rC(e, t, n, r) {
	for (let i of e.children) i.w = t * i.span + r * (i.span - 1), i.h = n;
}
const iC = Object.freeze({
	mW: 0,
	mH: 0
});
function aC(e, t, n, r) {
	let i = (t - n * r - r) / n;
	for (let t of e) t.w = i;
}
function oC(e, t, n, r) {
	let { mW: i, mH: a } = t, { mW: o, mH: s } = n, c = e.columns ?? -1, l = e.children, u = 0;
	for (let e of l) u += e.span;
	let d = c > 0 && c < u ? c : l.length, f = Math.ceil(u / d), p = d * (i + r) + r, m = f * (a + r) + r + e.band;
	p < o && (p = o, aC(l, o, d, r)), m < s && (m = s, function(e, t, n, r, i) {
		let a = Math.max(0, (t - r - n * i - i) / n);
		for (let t of e) t.h = a;
	}(l, s, f, e.band, r));
	let h = e.w || 0;
	if (p < h) {
		p = h;
		let e = c > 0 ? Math.min(l.length, c) : l.length;
		aC(l, p, e, r);
	}
	e.w = p, e.h = m;
}
function sC(e, t, n) {
	let r, i = [], a = (t, a) => {
		let o = t.children.length > 0;
		if (o) {
			if (t !== e) {
				r ??= /* @__PURE__ */ new Map();
				let e = r.get(t) ?? 0;
				if (e >= n) return;
				r.set(t, e + 1);
			} else if (n <= 0) return;
		}
		t.w || (t.w = a.mW, t.h = a.mH), o && i.push({
			node: t,
			sibling: a,
			next: 0,
			second: !1,
			max: iC
		});
	};
	for (e.w = 0, a(e, iC); i.length > 0;) {
		let e = i[i.length - 1], n = e.node.children;
		e.next < n.length ? a(n[e.next++], e.second ? e.max : iC) : e.second ? (i.pop(), oC(e.node, e.max, e.sibling, t)) : (e.max = nC(e.node), rC(e.node, e.max.mW, e.max.mH, t), e.second = !0, e.next = 0);
	}
}
function cC(e, t) {
	return e <= 0 ? 0 : e === 1 ? t : Math.floor(t / e);
}
function lC(e, t, n) {
	let r = [], i = 0;
	for (let n of e) {
		let e = cC(t, i);
		n.h > (r[e] ?? 0) && (r[e] = n.h), i = tC(t, i, n.span);
	}
	let a = [], o = 0;
	for (let e = 0; e < r.length; e++) r[e] !== void 0 && (a[e] = o, o += r[e] + n);
	return {
		rowHeights: r,
		rowOffsets: a
	};
}
function uC(e, t) {
	let n = e.children, r = e.columns ?? -1, { rowHeights: i, rowOffsets: a } = lC(n, r, t), o = e.x ? e.x + (-e.w / 2 || 0) : -t, s = e.y - e.h / 2 + e.band, c = o, l = 0, u = 0;
	for (let e of n) {
		let n = cC(r, u);
		n !== l && (l = n, c = o), e.x = c + t + e.w / 2, c = e.x + e.w / 2;
		let d = i[n] ?? e.h;
		e.y = s + (a[n] ?? 0) + d / 2 + t, u = tC(r, u, e.span);
	}
}
function dC(e, t) {
	if (e.x = 0, e.y = 0, e.children.length === 0) return;
	let n = [e];
	for (; n.length > 0;) {
		let e = n.pop();
		uC(e, t);
		let r = e.children;
		for (let e = r.length - 1; e >= 0; e--) {
			let t = r[e];
			t.children.length > 0 && n.push(t);
		}
	}
}
const fC = (e) => e.type === `composite`, pC = [
	`right`,
	`left`,
	`up`,
	`down`
], mC = `point`, hC = (e) => {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) switch (n) {
		case `x`:
			t.add(`right`), t.add(`left`);
			break;
		case `y`:
			t.add(`up`), t.add(`down`);
			break;
		case `right`:
		case `left`:
		case `up`:
		case `down`: t.add(n);
	}
	return t;
}, gC = (e) => pC.filter((t) => e.has(t)).join(`|`) || mC, _C = /* @__PURE__ */ new Map([
	[`right|left|up|down`, ({ height: e, midpoint: t, padding: n, width: r }) => [
		{
			x: 0,
			y: 0
		},
		{
			x: t,
			y: 0
		},
		{
			x: r / 2,
			y: 2 * n
		},
		{
			x: r - t,
			y: 0
		},
		{
			x: r,
			y: 0
		},
		{
			x: r,
			y: -e / 3
		},
		{
			x: r + 2 * n,
			y: -e / 2
		},
		{
			x: r,
			y: -2 * e / 3
		},
		{
			x: r,
			y: -e
		},
		{
			x: r - t,
			y: -e
		},
		{
			x: r / 2,
			y: -e - 2 * n
		},
		{
			x: t,
			y: -e
		},
		{
			x: 0,
			y: -e
		},
		{
			x: 0,
			y: -2 * e / 3
		},
		{
			x: -2 * n,
			y: -e / 2
		},
		{
			x: 0,
			y: -e / 3
		}
	]],
	[`right|left|up`, ({ height: e, midpoint: t, width: n }) => [
		{
			x: t,
			y: 0
		},
		{
			x: n - t,
			y: 0
		},
		{
			x: n,
			y: -e / 2
		},
		{
			x: n - t,
			y: -e
		},
		{
			x: t,
			y: -e
		},
		{
			x: 0,
			y: -e / 2
		}
	]],
	[`right|left|down`, ({ height: e, midpoint: t, width: n }) => [
		{
			x: 0,
			y: 0
		},
		{
			x: t,
			y: -e
		},
		{
			x: n - t,
			y: -e
		},
		{
			x: n,
			y: 0
		}
	]],
	[`right|up|down`, ({ height: e, midpoint: t, width: n }) => [
		{
			x: 0,
			y: 0
		},
		{
			x: n,
			y: -t
		},
		{
			x: n,
			y: -e + t
		},
		{
			x: 0,
			y: -e
		}
	]],
	[`left|up|down`, ({ height: e, midpoint: t, width: n }) => [
		{
			x: n,
			y: 0
		},
		{
			x: 0,
			y: -t
		},
		{
			x: 0,
			y: -e + t
		},
		{
			x: n,
			y: -e
		}
	]],
	[`right|left`, ({ height: e, midpoint: t, padding: n, width: r }) => [
		{
			x: t,
			y: 0
		},
		{
			x: t,
			y: -n
		},
		{
			x: r - t,
			y: -n
		},
		{
			x: r - t,
			y: 0
		},
		{
			x: r,
			y: -e / 2
		},
		{
			x: r - t,
			y: -e
		},
		{
			x: r - t,
			y: -e + n
		},
		{
			x: t,
			y: -e + n
		},
		{
			x: t,
			y: -e
		},
		{
			x: 0,
			y: -e / 2
		}
	]],
	[`up|down`, ({ height: e, midpoint: t, padding: n, width: r }) => [
		{
			x: r / 2,
			y: 0
		},
		{
			x: 0,
			y: -n
		},
		{
			x: t,
			y: -n
		},
		{
			x: t,
			y: -e + n
		},
		{
			x: 0,
			y: -e + n
		},
		{
			x: r / 2,
			y: -e
		},
		{
			x: r,
			y: -e + n
		},
		{
			x: r - t,
			y: -e + n
		},
		{
			x: r - t,
			y: -n
		},
		{
			x: r,
			y: -n
		}
	]],
	[`right|up`, ({ height: e, midpoint: t, width: n }) => [
		{
			x: 0,
			y: 0
		},
		{
			x: n,
			y: -t
		},
		{
			x: 0,
			y: -e
		}
	]],
	[`right|down`, ({ height: e, width: t }) => [
		{
			x: 0,
			y: 0
		},
		{
			x: t,
			y: 0
		},
		{
			x: 0,
			y: -e
		}
	]],
	[`left|up`, ({ height: e, midpoint: t, width: n }) => [
		{
			x: n,
			y: 0
		},
		{
			x: 0,
			y: -t
		},
		{
			x: n,
			y: -e
		}
	]],
	[`left|down`, ({ height: e, width: t }) => [
		{
			x: t,
			y: 0
		},
		{
			x: 0,
			y: 0
		},
		{
			x: t,
			y: -e
		}
	]],
	[`right`, ({ height: e, midpoint: t, padding: n, width: r }) => [
		{
			x: t,
			y: -n
		},
		{
			x: t,
			y: -n
		},
		{
			x: r - t,
			y: -n
		},
		{
			x: r - t,
			y: 0
		},
		{
			x: r,
			y: -e / 2
		},
		{
			x: r - t,
			y: -e
		},
		{
			x: r - t,
			y: -e + n
		},
		{
			x: t,
			y: -e + n
		},
		{
			x: t,
			y: -e + n
		}
	]],
	[`left`, ({ height: e, midpoint: t, padding: n, width: r }) => [
		{
			x: t,
			y: 0
		},
		{
			x: t,
			y: -n
		},
		{
			x: r - t,
			y: -n
		},
		{
			x: r - t,
			y: -e + n
		},
		{
			x: t,
			y: -e + n
		},
		{
			x: t,
			y: -e
		},
		{
			x: 0,
			y: -e / 2
		}
	]],
	[`up`, ({ height: e, midpoint: t, padding: n, width: r }) => [
		{
			x: t,
			y: -n
		},
		{
			x: t,
			y: -e + n
		},
		{
			x: 0,
			y: -e + n
		},
		{
			x: r / 2,
			y: -e
		},
		{
			x: r,
			y: -e + n
		},
		{
			x: r - t,
			y: -e + n
		},
		{
			x: r - t,
			y: -n
		}
	]],
	[`down`, ({ height: e, midpoint: t, padding: n, width: r }) => [
		{
			x: r / 2,
			y: 0
		},
		{
			x: 0,
			y: -n
		},
		{
			x: t,
			y: -n
		},
		{
			x: t,
			y: -e + n
		},
		{
			x: r - t,
			y: -e + n
		},
		{
			x: r - t,
			y: -n
		},
		{
			x: r,
			y: -n
		}
	]],
	[mC, () => [{
		x: 0,
		y: 0
	}]]
]);
function vC(e, t, n) {
	let r = t / 2, i = e.height + 4 * r, a = i / 2;
	return {
		height: i,
		midpoint: a,
		padding: r,
		width: n ?? e.width + 2 * a + 2 * r
	};
}
const yC = (e, t, n, r) => {
	let i = gC(hC(e));
	return (_C.get(i) ?? _C.get(mC))(vC(t, n.padding ?? 0, r));
}, bC = Object.freeze({
	x: 0,
	y: 0
});
function xC(e) {
	let t = !1, n = !1, r = !1, i = !1;
	for (let a of e) switch (a) {
		case `x`:
			n = t = !0;
			break;
		case `y`:
			i = r = !0;
			break;
		case `right`:
			t = !0;
			break;
		case `left`:
			n = !0;
			break;
		case `up`:
			r = !0;
			break;
		case `down`: i = !0;
	}
	return t && n && r && i;
}
function SC(e, t, n) {
	return !xC(e) || !(n > 0) ? bC : {
		x: n,
		y: n
	};
}
function CC(e, t, n) {
	let { width: r, height: i } = vC(e, t), a = SC(n, e, t);
	return {
		w: r + 2 * a.x,
		h: i + 2 * a.y
	};
}
function wC({ directions: e, label: t, padding: n, width: r }) {
	let { height: i } = vC(t, n, r);
	return yC(e, t, { padding: n }, r).map((e) => ({
		x: e.x - r / 2,
		y: e.y + i / 2
	}));
}
const TC = {
	spacing: {
		compact: {
			padX: 1,
			padY: 0,
			gapX: 4,
			gapY: 2,
			marginX: 2,
			marginY: 1
		},
		roomy: {
			padX: 2,
			padY: 1,
			gapX: 6,
			gapY: 3,
			marginX: 3,
			marginY: 1
		}
	},
	labelCap: 40,
	minLabel: 2,
	titleFrame: 6,
	around: 2,
	perEdge: 2,
	edges: 10,
	turn: 3,
	frame: 2,
	cross: 2,
	offMiddle: .01,
	windows: [
		4,
		12,
		1 / 0
	],
	maxSearch: 2e5,
	labelReach: 10
}, EC = {
	family: ``,
	size: 1,
	weight: 400
};
function ew(e, t = {}) {
	if (e.label === ``) return {
		lines: [],
		width: 0,
		emphasis: !1
	};
	let n = TS(e, t.labels), r = St(n.text, EC, 1 / 0, gd, {
		...n,
		...t.inline ? { inline: t.inline } : {}
	}), i = r.lines.map((e) => e.map((e) => e.text).join(``).trim());
	return {
		lines: i,
		...t.styleOf && { runs: r.lines },
		width: Math.max(0, ...i.map(G)),
		emphasis: i8(r, !!t.styleOf)
	};
}
const tw = (e) => e.type === `space`;
function nw(e, t) {
	let n = tw(e);
	return {
		block: e,
		frame: !n && fC(e),
		label: ew(n ? { label: `` } : e, t),
		span: n ? 1 : e.span,
		cells: n ? Math.max(0, e.cells ?? 1) : 1,
		children: [],
		w: 0,
		h: 0,
		box: 0
	};
}
function rw(e, t) {
	let n = e.map((e) => nw(e, t)), r = [], i = [...n].reverse();
	for (; i.length > 0;) {
		let e = i.pop();
		r.push(e);
		for (let n of e.block.children) e.children.push(nw(n, t));
		for (let t = e.children.length - 1; t >= 0; t--) i.push(e.children[t]);
	}
	return {
		roots: n,
		order: r
	};
}
function iw(e, t) {
	let n = [], r = 0, i = 0;
	for (let a of e) if (n.push(eC(t, r)), tw(a.block)) for (let e = 0; e < a.cells; e++) i = Math.max(i, eC(t, r).px + 1), r = tC(t, r, 1);
	else i = Math.max(i, eC(t, r).px + a.span), r = tC(t, r, a.span);
	return {
		at: n,
		widest: i
	};
}
function aw(e, t, n) {
	if (tw(e.block)) return;
	e.children.length > 0 && (e.grid = ow(e.children, e.block.columns ?? -1, t));
	let r = e.grid ? sw(e.grid, t) : {
		w: 0,
		h: 0
	};
	if (!e.frame) {
		let i = Math.max(1, Math.min(e.label.width, n));
		e.box = Math.max(1, e.label.lines.length) + 2 * t.padY + 2, e.w = Math.max(i + 2 * t.padX + 2, r.w), e.h = e.box + (r.h > 0 ? t.gapY + r.h : 0);
		return;
	}
	let i = e.label.width > 0 ? Math.min(e.label.width, n) + TC.titleFrame : 0;
	e.w = Math.max(r.w + 2 * t.marginX + 2, i, 4), e.h = r.h + 2 * t.marginY + 2;
}
function ow(e, t, n) {
	let { at: r, widest: i } = iw(e, t), a = 0;
	for (let t of e) tw(t.block) || (a = Math.max(a, Math.ceil((t.w - (t.span - 1) * n.gapX) / t.span)));
	let o = [...new Set(e.flatMap((e, t) => tw(e.block) ? [] : [r[t].py]))].sort((e, t) => e - t), s = new Map(o.map((e, t) => [e, t])), c = o.map(() => 0);
	return e.forEach((e, t) => {
		let n = s.get(r[t].py);
		!tw(e.block) && n !== void 0 && (c[n] = Math.max(c[n], e.h));
	}), {
		columns: i,
		rows: o.length,
		cw: a,
		rh: c,
		at: r.map((e) => ({
			px: e.px,
			row: s.get(e.py) ?? -1
		}))
	};
}
function sw(e, t) {
	return {
		w: e.columns > 0 ? e.columns * e.cw + (e.columns - 1) * t.gapX : 0,
		h: e.rows > 0 ? e.rh.reduce((e, t) => e + t, 0) + (e.rows - 1) * t.gapY : 0
	};
}
function cw(e, t, n, r) {
	let i = t.columns > 0 ? Math.max(t.cw, Math.floor((n.width - (t.columns - 1) * r.gapX) / t.columns)) : 0, a = Math.max(0, n.height - sw(t, r).h), o = t.rh.map((e, n) => e + Math.floor(a / t.rows) + (n === t.rows - 1 ? a % t.rows : 0)), s = [], c = n.y;
	for (let e of o) s.push(c), c += e + r.gapY;
	let l = [];
	return e.forEach((e, a) => {
		let { px: c, row: u } = t.at[a];
		tw(e.block) || u < 0 || l.push([e, {
			x: n.x + c * (i + r.gapX),
			y: s[u],
			width: e.span * i + (e.span - 1) * r.gapX,
			height: o[u]
		}]);
	}), l;
}
const lw = (e, t, n) => e.width > 0 ? [_8(e.lines.join(` `), t, n, !0)] : [];
function uw(e, t, n) {
	if (!e.frame) {
		let r = t.y + e.box + n.gapY;
		return {
			x: t.x,
			y: r,
			width: t.width,
			height: t.y + t.height - r
		};
	}
	return {
		x: t.x + 1 + n.marginX,
		y: t.y + 1 + n.marginY,
		width: t.width - 2 - 2 * n.marginX,
		height: t.height - 2 - 2 * n.marginY
	};
}
function dw(e, t, n, r) {
	let i = n.spacing;
	for (let e = t.order.length - 1; e >= 0; e--) aw(t.order[e], i, r);
	let a = ow(t.roots, e.columns, i), o = sw(a, i), s = [], c = [], l = (e, t) => {
		for (let n = e.length - 1; n >= 0; n--) c.push({
			node: e[n][0],
			cell: e[n][1],
			parent: t
		});
	};
	for (l(cw(t.roots, a, {
		x: 0,
		y: 0,
		width: o.w,
		height: o.h
	}, i), void 0); c.length > 0;) {
		let { node: e, cell: t, parent: a } = c.pop(), o = s.length, u = e.frame || !e.grid ? t : {
			...t,
			height: e.box
		}, d = e.frame ? lw(e.label, Math.min(r, u.width - TC.titleFrame), n.mark) : e.label.lines.map((e) => _8(e, Math.min(r, u.width - 2 - 2 * i.padX), n.mark, !0)), { block: f } = e;
		s.push({
			id: f.id,
			ast: f.ast,
			...n.styleOf && {
				style: n.styleOf(f),
				runs: e.label.runs
			},
			type: f.type,
			frame: e.frame,
			...a === void 0 ? {} : { parent: a },
			rect: u,
			lines: d,
			emphasis: e.label.emphasis,
			...f.type === `block_arrow` ? { directions: [...hC(f.directions ?? [])] } : {}
		}), e.grid && l(cw(e.children, e.grid, uw(e, t, i), i), e.frame ? o : a);
	}
	return {
		boxes: s,
		width: o.w,
		height: o.h
	};
}
function fw(e, t) {
	let n = rw(e.blocks, t), { labelCap: r, minLabel: i } = TC, a = dw(e, n, t, r), o = t.maxWidth;
	if (o === void 0 || a.width <= o) return a;
	let s = i, c = r - 1, l;
	for (; s <= c;) {
		let r = s + c >> 1, i = dw(e, n, t, r);
		i.width <= o ? (l = i, s = r + 1) : c = r - 1;
	}
	return l ?? dw(e, n, t, i);
}
const pw = TC, Q = {
	Free: 0,
	Wall: 1,
	FrameH: 2,
	FrameV: 3
}, $ = {
	None: 0,
	H: 1,
	V: 2,
	Taken: 3
};
var mw = class {
	width;
	height;
	kind;
	use;
	owner;
	scratch;
	constructor(e, t) {
		this.width = e, this.height = t, this.kind = new Uint8Array(e * t), this.use = new Uint8Array(e * t), this.owner = new Int32Array(e * t);
	}
	at(e, t) {
		return t * this.width + e;
	}
	inside(e, t) {
		return e >= 0 && t >= 0 && e < this.width && t < this.height;
	}
	search(e) {
		let t = e * 4, n = this.scratch;
		(!n || n.stamp.length < t) && (this.scratch = {
			g: new Float64Array(t),
			from: new Int32Array(t),
			origin: new Int32Array(t),
			stamp: new Uint32Array(t),
			generation: 0
		});
		let r = this.scratch;
		return r.generation++, r;
	}
	empty(e) {
		return this.kind[e] === Q.Free && this.use[e] === $.None;
	}
	runOf(e, t, n) {
		return this.owner[e] === t + 1 && this.use[e] === n;
	}
	wall(e) {
		for (let t = e.y; t < e.y + e.height; t++) for (let n = e.x; n < e.x + e.width; n++) this.kind[this.at(n, t)] = Q.Wall;
	}
	frame(e, t) {
		let n = e.x + e.width - 1, r = e.y + e.height - 1;
		for (let t = e.x; t <= n; t++) this.kind[this.at(t, e.y)] = Q.FrameH, this.kind[this.at(t, r)] = Q.FrameH;
		for (let t = e.y; t <= r; t++) this.kind[this.at(e.x, t)] = Q.FrameV, this.kind[this.at(n, t)] = Q.FrameV;
		for (let [t, i] of [
			[e.x, e.y],
			[n, e.y],
			[e.x, r],
			[n, r]
		]) this.kind[this.at(t, i)] = Q.Wall;
		if (t) for (let n = t.x; n < t.x + t.width; n++) this.kind[this.at(n, e.y)] = Q.Wall;
	}
};
function hw(e, t, n = !1) {
	let r = /* @__PURE__ */ new Map(), { rect: i, inside: a } = t, o = i.x + i.width - 1, s = i.y + i.height - 1, c = t.sides ?? [
		0,
		1,
		2,
		3
	], l = (i, o, s) => {
		if (t.marks?.has(e.at(i, o))) return;
		let c = a ? W(s) : s, l = i + U[c], u = o + od[c];
		if (!e.inside(l, u)) return;
		let d = e.at(l, u);
		(n || e.empty(d)) && r.set(d, W(c));
	};
	for (let e of c) if (e === 0 || e === 2) for (let t = i.x + 1; t < o; t++) l(t, e === 0 ? i.y : s, e);
	else for (let t = i.y + 1; t < s; t++) l(e === 3 ? i.x : o, t, e);
	return r;
}
function gw(e, t, n) {
	let r = e.x + (e.width - 1) / 2, i = e.y + (e.height - 1) / 2, a = t > e.x && t < e.x + e.width - 1;
	return pw.offMiddle * Math.abs(a ? t - r : n - i);
}
function _w(e, t, n, r) {
	let i = Number.isFinite(r) ? r : Math.max(e.width, e.height);
	return {
		x0: Math.max(0, Math.min(t.x, n.x) - i),
		y0: Math.max(0, Math.min(t.y, n.y) - i),
		x1: Math.min(e.width - 1, Math.max(t.x + t.width, n.x + n.width) + i),
		y1: Math.min(e.height - 1, Math.max(t.y + t.height, n.y + n.height) + i)
	};
}
function vw(e, t, n, r, i, a) {
	let o = e.at(i, a), s = e.kind[o], c = n === 0 || n === 2;
	if (s === Q.Wall || s === Q.FrameH && !c || s === Q.FrameV && c) return;
	let l = e.use[o];
	if (l === $.Taken || l !== $.None && (s !== Q.Free || l === $.H !== c) || l !== $.None && t.goals.has(o)) return;
	let u = 1;
	return n !== r && (u += pw.turn), s !== Q.Free && (u += pw.frame), l !== $.None && (u += pw.cross), t.goals.has(o) && (u += gw(t.goalRect, i, a)), u;
}
function yw(e, t) {
	let { width: n } = e, { win: r } = t, i = r.x1 - r.x0 + 1, { g: a, from: o, origin: s, stamp: c, generation: l } = e.search(i * (r.y1 - r.y0 + 1)), u = (e, t) => e - r.x0 + (t - r.y0) * i, d = (t) => {
		let n = t % i;
		return e.at(r.x0 + n, r.y0 + (t - n) / i);
	}, f = new bd(`none`), { goalRect: p } = t, m = (e, t) => Math.max(0, p.x - 1 - e, e - p.x - p.width) + Math.max(0, p.y - 1 - t, t - p.y - p.height);
	for (let [e, r] of t.starts) {
		let i = e % n, d = (e - i) / n, p = u(i, d) * 4 + W(r), h = gw(t.startRect, i, d);
		c[p] = l, a[p] = h, o[p] = -1, s[p] = e, f.push(h + m(i, d), p);
	}
	let h = !1, g = 0;
	for (; f.size > 0;) {
		let i = f.pop(), p = a[i], _ = d(i >> 2), v = i & 3, y = s[i], b = t.goals.get(_);
		if (_ !== y && b !== void 0 && (!t.strict || b === v)) {
			let e = [];
			for (let t = i; t >= 0; t = o[t]) e.push(d(t >> 2));
			return { cells: e.reverse() };
		}
		if (++g > pw.maxSearch) return `clipped`;
		let x = _ % n, S = (_ - x) / n, C = t.strict && _ === y || !e.empty(_);
		for (let n = 0; n < 4; n += 1) {
			if (n === W(v) || C && n !== v) continue;
			let d = x + U[n], g = S + od[n];
			if (d < r.x0 || g < r.y0 || d > r.x1 || g > r.y1) {
				h ||= e.inside(d, g);
				continue;
			}
			let _ = vw(e, t, n, v, d, g);
			if (_ === void 0) continue;
			let b = u(d, g) * 4 + n, w = p + _;
			c[b] === l && a[b] <= w || (c[b] = l, a[b] = w, o[b] = i, s[b] = y, f.push(w + m(d, g), b));
		}
	}
	return h ? `clipped` : `exhausted`;
}
function bw(e, t, n) {
	t.forEach((r, i) => {
		let a = t[i - 1], o = t[i + 1], s = $.Taken;
		a !== void 0 && o !== void 0 && e.kind[r] === Q.Free && (Math.abs(a - o) === 2 ? s = $.H : Math.abs(a - o) === 2 * e.width && (s = $.V));
		let c = e.use[r];
		e.use[r] = c === $.None ? s : $.Taken, e.owner[r] = c === $.None && e.owner[r] === 0 ? n + 1 : -1, e.kind[r] !== Q.Free && (e.use[r] = $.Taken);
	});
}
const xw = (e) => ({
	x: e.x + Math.floor((e.width - 1) / 2),
	y: e.y + Math.floor((e.height - 1) / 2)
});
function Sw(e, t, n) {
	let r, i = 1 / 0;
	for (let [a, o] of t) {
		let t = a % e.width, s = (a - t) / e.width, c = Math.abs(t - n.x) + Math.abs(s - n.y);
		c < i && (i = c, r = [a, o]);
	}
	return r;
}
function Cw(e, t, n) {
	let r = t % e.width, i = (t - r) / e.width, a = n % e.width, o = (n - a) / e.width, s = [], c = Math.sign(a - r), l = Math.sign(o - i);
	for (let t = r; t !== a; t += c) s.push(e.at(t, i));
	for (let t = i; t !== o; t += l) s.push(e.at(a, t));
	return s.push(n), s;
}
function ww(e, t, n) {
	let r = (t) => {
		let n = t % e.width;
		return {
			x: n,
			y: (t - n) / e.width
		};
	};
	for (let i of [!0, !1]) for (let [a, o] of n) {
		let n = hw(e, a), s = hw(e, o);
		if (n.size !== 0 && s.size !== 0) for (let c of pw.windows) {
			let l = _w(e, a.rect, o.rect, c), u = yw(e, {
				starts: n,
				goals: s,
				startRect: a.rect,
				goalRect: o.rect,
				win: l,
				strict: i
			});
			if (u === `exhausted`) break;
			if (u !== `clipped`) return bw(e, u.cells, t), {
				cells: u.cells.map(r),
				startInto: n.get(u.cells[0]),
				endInto: s.get(u.cells[u.cells.length - 1]),
				forced: !1
			};
		}
	}
	let [i, a] = n[0], o = hw(e, i), s = hw(e, a), c = Sw(e, o.size > 0 ? o : hw(e, i, !0), xw(a.rect)), l = Sw(e, s.size > 0 ? s : hw(e, a, !0), xw(i.rect));
	if (!c || !l) return {
		cells: [],
		startInto: 2,
		endInto: 2,
		forced: !0
	};
	let u = Cw(e, c[0], l[0]);
	return bw(e, u, t), {
		cells: u.map(r),
		startInto: c[1],
		endInto: l[1],
		forced: !0
	};
}
const Tw = {
	na: `rect`,
	square: `rect`,
	round: `rounded`,
	circle: `circle`,
	stadium: `stadium`,
	diamond: `diam`,
	hexagon: `hex`,
	subroutine: `fr-rect`,
	cylinder: `cyl`
}, Ew = (e, t) => {
	let n = Tw[e];
	return n === void 0 ? void 0 : Tx(n, t);
}, eT = (e) => e === `block_arrow` || e === `composite` || Tw[e] !== void 0, tT = {
	up: 0,
	right: 1,
	down: 2,
	left: 3
}, nT = [
	`top`,
	`right`,
	`bottom`,
	`left`
], rT = [
	[0, 1],
	[1, 2],
	[2, 3],
	[3, 0],
	[0, 2],
	[1, 3],
	[0, 0],
	[2, 2],
	[3, 3],
	[1, 1]
];
function iT(e, t) {
	if (e.type === `block_arrow`) {
		let n = {};
		for (let r of e.directions ?? []) {
			let e = tT[r];
			n[nT[e]] = Tu(t.head, e);
		}
		return { marks: n };
	}
	return Ew(e.type, t) ?? {};
}
function aT(e, t) {
	let n = e.x + Math.floor((e.width - 1) / 2), r = e.y + Math.floor((e.height - 1) / 2), i = t.marks ?? {}, a = [];
	return i.top && a.push({
		x: n,
		y: e.y
	}), i.bottom && a.push({
		x: n,
		y: e.y + e.height - 1
	}), i.left && a.push({
		x: e.x,
		y: r
	}), i.right && a.push({
		x: e.x + e.width - 1,
		y: r
	}), a;
}
const oT = (e, t) => ({
	...e,
	x: e.x + t,
	y: e.y + t
});
function sT(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r = e[t].parent; r !== void 0; r = e[r].parent) n.add(r);
	return n;
}
function cT(e, t, n) {
	if (e === `arrow_point`) return Tu(n.head, t);
	if (e === `arrow_circle`) return n.circle;
	if (e === `arrow_cross`) return n.cross;
}
function lT(e, t, n) {
	let r = e.rects[n];
	Tb(e.canvas, t.style, r), yd(e.canvas, e.glyphs, r);
	let i = t.lines[0] ?? ``, a = function(e, t) {
		let n = G(t);
		if (n !== 0) return {
			x: e.x + Math.floor((e.width - n) / 2),
			width: n
		};
	}(r, i);
	if (e.board.frame(r, a ? {
		x: a.x - 1,
		width: a.width + 2
	} : void 0), a) {
		for (let t = a.x - 1; t <= a.x + a.width; t++) e.marks[n].add(e.board.at(t, r.y));
		e.canvas.clear(a.x - 1, r.y), _d(e.canvas, a.x, r.y, i), bS(e.canvas, {
			x: a.x,
			y: r.y,
			width: a.width
		}, t.runs, t.style), e.canvas.clear(a.x + a.width, r.y);
	}
}
function uT(e, t, n) {
	let r = e.rects[n], i = iT(t, e.glyphs);
	if (Tb(e.canvas, t.style, r), yd(e.canvas, e.glyphs, r, i), e.board.wall(r), t.type === `block_arrow`) for (let t of aT(r, i)) e.marks[n].add(e.board.at(t.x, t.y));
	let a = r.width - 2, o = r.y + 1 + Math.floor((r.height - 2 - t.lines.length) / 2);
	t.lines.forEach((n, i) => {
		let s = G(n), c = r.x + 1 + Math.floor((a - s) / 2);
		_d(e.canvas, c, o + i, n), e.canvas.ownership && bS(e.canvas, {
			x: c,
			y: o + i,
			width: s
		}, t.runs?.slice(i, i + 1), t.style);
	});
}
function dT(e, t) {
	let n = new Map(e.grid.boxes.map((e, t) => [e.id, t])), r = [], i = [];
	return t.edges.forEach((t, a) => {
		let o = n.get(t.start), s = n.get(t.end);
		if (o === void 0 || s === void 0) return;
		let c = o === s, l = (t, n, r) => ({
			rect: e.rects[t],
			inside: !c && sT(e.grid.boxes, n).has(t),
			marks: e.marks[t],
			...r ? { sides: r } : {}
		}), u = c ? rT.map(([e, t]) => [l(o, s, [e]), l(s, o, [t])]) : [[l(o, s), l(s, o)]], d = ww(e.board, a, u);
		d.forced && r.push(t.ast), d.cells.length > 0 && i.push({
			edge: t,
			index: a,
			route: d
		});
	}), {
		routed: i,
		forced: r
	};
}
function fT(e, { edge: t, route: n }) {
	let { canvas: r, glyphs: i } = e, a = t.thickness === `thick` ? 2 : 1, o = t.pattern === `dotted` ? i.dotted : void 0;
	f8(r, i, n.cells, n.startInto, n.endInto, {
		dotted: o,
		weight: a
	});
	let s = i.name === `unicode`, c = n.cells.length - 1, l = n.cells[0], u = n.cells[c], d = cT(t.arrowTypeStart, n.startInto, i), f = cT(t.arrowTypeEnd, n.endInto, i);
	d && c > 0 ? r.set(l.x, l.y, d) : m8(r, i.tee, s, {
		cell: l,
		into: n.startInto
	}, a), f ? r.set(u.x, u.y, f) : m8(r, i.tee, s, {
		cell: u,
		into: n.endInto
	}, a);
}
var pT = class {
	sc;
	labelled;
	constructor(e) {
		this.sc = e, this.labelled = new Uint8Array(e.board.width * e.board.height);
	}
	free(e, t) {
		let { board: n, canvas: r } = this.sc;
		if (!n.inside(e, t)) return e >= 0 && t >= 0 && r.get(e, t) === ` `;
		let i = n.at(e, t);
		return n.empty(i) && this.labelled[i] === 0 && r.get(e, t) === ` `;
	}
	own(e, t, n, r) {
		let { board: i } = this.sc;
		if (!i.inside(e, t)) return !1;
		let a = i.at(e, t);
		return i.runOf(a, n, r) && this.labelled[a] === 0;
	}
	fits(e, t, n, r) {
		for (let i = e - 1; i <= e + n; i++) if (i !== r && !this.free(i, t)) return !1;
		return !0;
	}
	across(e, t, n, r, i) {
		let a = e.cells;
		for (let e = 1; e < a.length - 1;) {
			let o = a[e], s = e;
			for (; s < a.length - 1 && a[s].y === o.y && this.own(a[s].x, o.y, t, $.H);) s++;
			let c = s - e;
			c >= n + 2 && i({
				x: Math.min(o.x, a[s - 1].x) + 1 + Math.floor((c - n - 2) / 2),
				y: o.y,
				d: Math.abs((e + s - 1) / 2 - r)
			}), e = Math.max(s, e + 1);
		}
	}
	down(e, t, n, r, i) {
		for (let a = 1; a < e.cells.length - 1; a++) {
			let o = e.cells[a];
			if (!this.own(o.x, o.y, t, $.V)) continue;
			let s = o.x - Math.floor((n - 1) / 2);
			this.fits(s, o.y, n, o.x) && i({
				x: s,
				y: o.y,
				d: Math.abs(a - r) + .5
			});
		}
	}
	beside(e, t, n) {
		let r = TC.labelReach;
		for (let i = e.y - r; i <= e.y + r; i++) for (let a = e.x - r - t; a <= e.x + r; a++) this.fits(a, i, t) && n({
			x: a,
			y: i,
			d: 1e3 + Math.abs(i - e.y) + Math.abs(a + t / 2 - e.x)
		});
	}
	place({ index: e, route: t }, n, r) {
		let i = G(n);
		if (i === 0) return;
		let a = (t.cells.length - 1) / 2, o, s = (e) => {
			(!o || e.d < o.d) && (o = e);
		};
		this.across(t, e, i, a, s), this.down(t, e, i, a, s);
		let c = t.cells[Math.floor(a)];
		o || this.beside(c, i, s);
		let l = o ?? {
			x: Math.max(this.sc.canvas.columns, this.sc.board.width) + 1,
			y: c.y
		}, { canvas: u, board: d } = this.sc;
		for (let e = l.x - 1; e <= l.x + i; e++) u.set(e, l.y, ` `), d.inside(e, l.y) && (this.labelled[d.at(e, l.y)] = 1);
		_d(u, l.x, l.y, n), bS(u, {
			...l,
			width: i
		}, r);
	}
};
function mT(e, t) {
	let { glyphs: n, spacing: r } = t, i = n.name === `unicode` ? `…` : `~`, a = fw(e, {
		spacing: r,
		mark: i,
		styleOf: t.styleOf,
		...t.maxWidth === void 0 ? {} : { maxWidth: t.maxWidth },
		...t.inline ? { inline: t.inline } : {},
		...t.labels ? { labels: t.labels } : {}
	}), o = TC, s = function(e) {
		let t = TC;
		return t.around + t.perEdge * Math.min(e, Math.max(t.edges, Math.ceil(Math.sqrt(e))));
	}(e.edges.length), c = {
		glyphs: n,
		canvas: new ad(0, 0, t.styleCells),
		board: new mw(a.width + 2 * s, a.height + 2 * s),
		grid: a,
		rects: a.boxes.map((e) => oT(e.rect, s)),
		marks: a.boxes.map(() => /* @__PURE__ */ new Set())
	};
	a.boxes.forEach((e, t) => e.frame ? lT(c, e, t) : uT(c, e, t));
	let { routed: l, forced: u } = dT(c, e);
	c.canvas.ownership && (c.canvas.ownership.owner = { role: `connector` });
	for (let e of l) fT(c, e);
	let d = new pT(c);
	for (let e of l) {
		if (e.edge.label === ``) continue;
		let n = ew(e.edge, t);
		d.place(e, _8(n.lines.join(` `), o.labelCap, i, !0), n.runs);
	}
	let { text: f, top: p, left: m } = y8(c.canvas);
	c.canvas.ownership?.finish(m, p, []);
	let h = (e) => ({
		x: e.x - s,
		y: e.y - s
	});
	return {
		text: f,
		grid: a,
		routes: new Map(l.map(({ edge: e, route: t }) => [e.ast, {
			...t,
			cells: t.cells.map(h)
		}])),
		origin: {
			x: s - m,
			y: s - p
		},
		forced: u
	};
}
const hT = {
	style: `colours and styles (style, classDef, class)`,
	emphasis: `bold and italic text`
};
function gT(e, t, n) {
	if (!e) return;
	let r = [e];
	for (; r.length > 0;) {
		let e = r.pop();
		t(e) && n.push(e.id);
		let i = e.children ?? [];
		for (let e = i.length - 1; e >= 0; e--) r.push(i[e]);
	}
}
function _T(e) {
	let t = [], n = [...e.blocks].reverse();
	for (; n.length > 0;) {
		let e = n.pop();
		t.push(e);
		for (let t = e.children.length - 1; t >= 0; t--) n.push(e.children[t]);
	}
	return t;
}
function vT(e, t, n, r, i) {
	let a = _T(e), o = [];
	if (r.styleOf) {
		let e = new Set(t.boxes.filter((e) => e.style && wb(e.style, !1)).map((e) => e.ast));
		o.push(...e), e.size && o.push(...xx(a.filter((t) => e.has(t.ast)), !1, n));
		let r = new Set(a.flatMap((e) => e.classes));
		gT(n, (e) => e.type === `ClassDef` && !r.has(e.name), o);
	} else {
		for (let e of a) (e.classes.length || e.styles.length) && o.push(e.ast);
		gT(n, (e) => [
			`ClassDef`,
			`Class`,
			`Style`
		].includes(e.type), o);
	}
	o.length && i(`style`, o);
}
function yT(e, t, n, r, i) {
	let a = [];
	vT(e, t, r, i, (e, t) => void a.push(rx(e, t, hT[e])));
	let o = t.boxes.filter((e) => e.emphasis).map((e) => e.ast);
	for (let t of e.edges) t.label !== `` && ew(t, i).emphasis && o.push(t.ast);
	o.length > 0 && a.push(rx(`emphasis`, o, i.styleOf ? `label formatting` : hT.emphasis));
	let s = [], c = [];
	for (let e of t.boxes) e.frame || eT(e.type) || (s.includes(e.type) || s.push(e.type), c.push(e.ast));
	return s.length > 0 && a.push({
		code: `ASCII_SHAPE`,
		shapes: s,
		astIds: c,
		message: `Text output draws these shapes as plain boxes: ${s.join(`, `)}.`
	}), n.length > 0 && a.push({
		code: `ASCII_ROUTE`,
		astIds: n,
		message: `No free route for edges ${n.join(`, `)}; their lines cross other lines or boxes.`
	}), a;
}
function bT(e, t) {
	let { charset: n, padding: r, maxWidth: i } = gf(t.config), a = t.styleCells ? yS(e, t.warn) : void 0, o = mT(e, {
		styleOf: a,
		glyphs: n === `ascii` ? yu : vu,
		spacing: TC.spacing[r],
		...i === void 0 ? {} : { maxWidth: i },
		...t.inline ? { inline: t.inline } : {},
		styleCells: t.styleCells,
		labels: t
	}), s = {
		styleOf: a,
		labels: t,
		...t.inline ? { inline: t.inline } : {}
	}, c = yT(e, o.grid, o.forced, t.ast, s);
	return {
		...o,
		warnings: c
	};
}
var xT = e({ ascii: () => ST });
function ST(e, t, n) {
	let { text: r, warnings: i } = bT(e, n);
	for (let e of i) n.warn(e);
	return r;
}
function CT(e) {
	return `kind` in e;
}
const wT = /^[\w-]+$/, TT = /^currentColor$/i;
function ET(e) {
	return !wT.test(e) || TT.test(e) || D(e) ? f(e) : void 0;
}
const eE = /* @__PURE__ */ new Set([
	`fill`,
	`stroke`,
	`color`,
	`line`
]);
function tE(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.styles) {
		let e = t.get(n.target);
		e ? e.push(n) : t.set(n.target, [n]);
	}
	return t;
}
function nE(e, t) {
	let n = {};
	for (let r of t) for (let t of e.get(r) ?? []) for (let { key: e, value: i } of t.entries) eE.has(e) && (n[e] = {
		key: e,
		value: i,
		target: r,
		ast: t.ast
	});
	return n;
}
function rE(e, t, n) {
	return z([
		e && `fill:` + e,
		t && `stroke:` + t,
		n && `color:` + n
	].filter((e) => !!e));
}
function iE(e) {
	let t = /* @__PURE__ */ new Map(), n = tE(e);
	for (let r of [...e.elements, ...e.relations]) {
		let e = nE(n, `kind` in r ? [r.kind, ...r.tags] : r.tags), i = (t) => {
			let n = e[t];
			return n && ET(n.value);
		}, a = i(`fill`);
		t.set(r.ast, rE(`kind` in r ? a : void 0, i(`stroke`) ?? a, i(`color`)));
	}
	return t;
}
function aE(e) {
	let t = /* @__PURE__ */ new Map();
	if (CT(e)) return iE(e);
	for (let n of [...e.elements, ...e.boundaries]) t.set(n.ast, rE(n.bgColor, n.borderColor, n.fontColor));
	for (let n of e.relations) t.set(n.ast, rE(void 0, n.lineColor, n.textColor));
	return t;
}
function oE(e, t, n, r = !1) {
	if (t <= 0) return ``;
	if (!r && G(e) <= t) return e;
	let i = G(n), a = i <= t ? t - i : t, o = ``, s = 0;
	for (let t of md(e)) {
		if (s + t.width > a) break;
		o += t.text, s += t.width;
	}
	return i <= t ? o.trimEnd() + n : o;
}
function sE(e, t, n, r) {
	if (e.length <= t) return [...e];
	let i = e.slice(0, Math.max(0, t));
	return i.length > 0 && (i[i.length - 1] = oE(i[i.length - 1], n, r, !0)), i;
}
function cE(e, { x: t, y: n }, r, { start: i, raw: a, shown: o }, s) {
	let c = e.canvas.ownership;
	if (!c) return;
	let l = a.startsWith(o) ? o : o.slice(0, -e.ellipsis.length), u = [], d = 0;
	for (let e of r) {
		let t = Math.max(0, i - d), n = Math.min(e.text.length, i + l.length - d);
		t < n && u.push({
			text: e.text.slice(t, n),
			style: e.style
		}), d += e.text.length;
	}
	e8(c.mark.bind(c), t, n, u, 1 / 0, { style: s });
}
function lE(e, t, n, r) {
	let i = [];
	return e.forEach(function(e, a) {
		let o = ``;
		for (let s of e.matchAll(/\S+/gu)) {
			let e = s[0], c = o ? o + ` ` + e : e;
			G(c) > t ? (o && i.push(o), o = oE(e, t, n), r?.(i.length, 0, a, s.index, o)) : (r?.(i.length, o ? G(o) + 1 : 0, a, s.index, e), o = c);
		}
		i.push(o);
	}), i;
}
function uE(e, t, n) {
	for (let r of t) if (_d(e.canvas, r.x, r.y, r.text), e.canvas.ownership && r.runs) {
		let t = r.inset ?? 0, i = t ? r.text.slice(t, -t) : r.text;
		cE(e, {
			x: r.x + t,
			y: r.y
		}, r.runs, {
			start: 0,
			raw: r.runs.map((e) => e.text).join(``),
			shown: i
		}, n);
	}
}
function dE(e, t, n, { lines: r, at: i, width: a, wrappedAt: o }, s) {
	let c = (o, c, l, u, d) => {
		let f = n[l].slice(u);
		cE(e, {
			x: i.x + 1 + Math.floor((a - 2 - G(r[o])) / 2) + c,
			y: i.y + o
		}, t[l], {
			start: u,
			raw: f,
			shown: d
		}, s);
	};
	o === void 0 ? r.forEach((e, t) => c(t, 0, t, 0, e)) : lE(n, o, e.ellipsis, c);
}
var fE = class {
	region;
	sums;
	stride;
	constructor(e, t) {
		this.region = e;
		let { x: n, y: r, width: i, height: a } = e;
		this.stride = i + 1, this.sums = new Int32Array(this.stride * (a + 1));
		for (let e = 0; e < a; e++) {
			let a = 0, o = (e + 1) * this.stride + 1;
			for (let s = 0; s < i; s++) t(n + s, r + e) && a++, this.sums[o + s] = this.sums[o + s - this.stride] + a;
		}
	}
	count(e, t, n, r) {
		let { sums: i, stride: a } = this, o = (t - this.region.y) * a + (e - this.region.x), s = o + r * a;
		return i[s + n] - i[s] - i[o + n] + i[o];
	}
};
const pE = (e, t, n) => Math.max(t, Math.min(n, e)), mE = (e, t) => e.x === t.x && e.y === t.y;
var hE = class {
	sx;
	sy;
	constructor(e) {
		if (!e.cell) throw Error(`C4 text output draws a layout laid out on the cell profile (C4Layout.cell)`);
		this.sx = e.cell.x, this.sy = e.cell.y;
	}
	col(e) {
		return Math.round(e / this.sx);
	}
	row(e) {
		return Math.round(e / this.sy);
	}
	at(e, t) {
		return {
			x: e / this.sx,
			y: t / this.sy
		};
	}
	rect(e) {
		let t = this.col(e.x), n = this.row(e.y);
		return {
			x: t,
			y: n,
			width: Math.max(2, this.col(e.x + e.width) - t),
			height: Math.max(2, this.row(e.y + e.height) - n)
		};
	}
}, gE = class e {
	cells = /* @__PURE__ */ new Set();
	static key(e, t) {
		return t * 1048576 + e;
	}
	add(t, n) {
		this.cells.add(e.key(t, n));
	}
	has(t, n) {
		return this.cells.has(e.key(t, n));
	}
	rect(e) {
		for (let t = e.y; t < e.y + e.height; t++) for (let n = e.x; n < e.x + e.width; n++) this.add(n, t);
	}
	border(e) {
		let t = e.x + e.width - 1, n = e.y + e.height - 1;
		for (let r = e.x; r <= t; r++) this.add(r, e.y), this.add(r, n);
		for (let r = e.y; r <= n; r++) this.add(e.x, r), this.add(t, r);
	}
};
export { i4 as AGENTFLOW_METRICS, S5 as ARCHITECTURE_ALIGN_MEMBER, C5 as ARCHITECTURE_ALIGN_REPEAT, w5 as ARCHITECTURE_ALIGN_SHORT, E5 as ARCHITECTURE_ARROW_SHRUNK, h5 as ARCHITECTURE_DUPLICATE_ID, e7 as ARCHITECTURE_EDGE_NOT_DRAWN, b5 as ARCHITECTURE_GROUP_EDGE_END, x5 as ARCHITECTURE_GROUP_EDGE_SAME_GROUP, T5 as ARCHITECTURE_GROUP_EDGE_UNGROUPED, b7 as ARCHITECTURE_METRICS, v5 as ARCHITECTURE_PARENT_NOT_GROUP, g5 as ARCHITECTURE_SELF_PARENT, y5 as ARCHITECTURE_UNKNOWN_ID, _5 as ARCHITECTURE_UNKNOWN_PARENT, E_ as AstIds, fE as BlockCounts, ad as Canvas, id as CellBudget, gE as CellSet, sg as DEFAULT_CURVE, U as DX, od as DY, f_ as ExpectedTable, Y as FLOW_STATE, wv as FlowBuilderBase, rv as FlowLexer, Ev as FlowParser, hE as Grid, bd as Heap, fv as ID_CONTROL, dv as ID_RESERVED, sd as INTO, K as Kind, o4 as NONE, x2 as NON_NEGATIVE, h2 as NUMERIC, t1 as ParseState, v_ as Probe, h_ as ProbeCursor, fm as RectUnion, ey as SHAPE_GROUPS, X as STOP, a0 as STOP$1, a1 as SourceOffsets, g0 as StateLexer, uv as Stop, p_ as TRIVIA, u9 as TextColours, m_ as TokenCursor, t_ as TokenWriter, t7 as WARNING_NAMES, d3 as WAVE, t4 as agentflowConfigDefaults, tg as animateEdge, y7 as architectureConfigDefaults, n7 as architectureLayoutEngine, Cu as armOf, yu as ascii, rx as asciiDropped, gf as asciiOptions, ax as asciiRoute, xT as ascii_exports, gS as ascii_exports$1, f5 as ascii_exports$2, l9 as authorColour, wC as blockArrowPolygon, SC as blockArrowReach, CC as blockArrowSize, TS as blockLabelSource, ES as blockLabels, yS as blockStyles, C4 as box, Tx as boxForm, Tb as boxOwnership, g4 as bulge, S_ as callbackArgs, x4 as capInset, y4 as capRy, ds as cellLayout, gd as cellMeasurer, l8 as cellRect, G as cellWidth, d8 as cellsOf, Ch as centreX, wh as centreY, t3 as centred, w8 as centredTitleLines, n_ as charTable, rd as checkCellWork, r6 as circle, h4 as circleOutline, pE as clamp, px as clearGaps, xh as clickCursor, d_ as closingLine, bh as cls, c_ as codePointEnd, w6 as collapsedGroup, E2 as configLengths, v2 as configNumber, S2 as configRanges, b1 as cook, om as copyPlacement, ib as cornerRadius, Cv as countChar, Sp as createMermaid, cg as curveKind, lg as curveResolver, ug as curveRouting, oE as cut, _8 as cut$1, n6 as cylinder, m3 as cylinderPath, h3 as cylinderRim, E4 as cylinderSize, Eg as detectAgentflow, u6 as diamond, u8 as dirOf, i6 as doubleCircle, yd as drawBox, o3 as drawCircle, t6 as drawCylinder, mx as drawEdgeLabels, vg as drawEdgeRoute, vd as drawFrame, dx as drawFrames, a9 as drawLabelLine, f8 as drawLineCells, ux as drawMarkers, o9 as drawMeasuredLabel, s9 as drawOwnedText, a3 as drawPoly, e3 as drawRect, p8 as drawRule, _d as drawText, u0 as dropAt, ox as droppedFeatures, Cb as droppedStyleKeys, Sg as edgeLabel, p4 as ellipsePolygon, m0 as entityPlaceholders, gv as eofNote, hv as eofRelated, E8 as finish, i0 as firstHole, sE as fit, S4 as fixed, Sh as fixedPaint, s4 as flat, o8 as flatRuns, vv as flowBuilderLimits, s0 as flowChars, c0 as flowKeywords, bv as flowLabelType, lv as flowTables, C2 as fontWeightOf, mv as foundText, u3 as frameLines, e6 as framedRect, Eu as glyphFor, ix as glyphSetOf, hm as graphSpacing, _x as graphStyleDrops, gm as groupPadding, lb as groupTitlePositions, cx as groupTitleRect, w4 as grown, wp as grownBox, vf as hasAuthoredDiagramOption, r_ as hasClass, d6 as hexagon, pv as idEscaper, J as inKindSet, CT as isC4Beta, fC as isComposite, a_ as isHex, i_ as isLineEnd, l0 as isNl, s_ as isUnicodeLetter, ry as isValidShape, c8 as joinsPorts, nE as keysOf, q as kindSet, Eb as labelOwnership, _m as labelledEdge, _b as layoutAgentflow, i9 as layoutArchitecture, fs as layoutForUnits, cm as layoutNode, _6 as leanLeft, g6 as leanRight, T2 as lengthReader, h0 as lexerText, C6 as linedDocument, l3 as lines, sx as listWriter, r0 as localOffset, i8 as losesEmphasis, a8 as losesLabelStyle, p0 as lowerCode, dE as markRelation, e8 as markRuns, x8 as measureTextTitle, T_ as nodeId, g2 as numericValue, f6 as odd, gx as onFrame, yh as openSvgRoot, l_ as openerBrace, W as opposite, f4 as outlineInset, Sb as ownerFor, Th as paletteSlots, p2 as parseAgentflow, wb as partiallyStyled, S3 as personFigure, y3 as personHead, b3 as personNeck, x3 as personSize, dC as placeGrid, ng as placeTitle, n3 as poly, u4 as polygonInset, S8 as prepareTextTitle, g3 as queuePath, _3 as queueRim, b4 as queueRx, _2 as rawConfigNumber, v7 as readArchitectureLabel, gh as readLabel, um as readPin, w3 as rect, df as repairRoutes, o6 as rhombusInset, a6 as rhombusPoints, s3 as ring, _4 as roundInset, v4 as roundSpan, T3 as rounded, i3 as roundedPolygon, m4 as roundedRectPolygon, _g as routePath, bb as runCellWidths, mE as sameCell, c3 as segments, xv as shapeDataLabel, tb as sharedShape, y2 as shownValue, Tu as sideOf, mm as sideways, b_ as significantTokens, sC as sizeGrid, x_ as skipTo, Cd as snapRoute, r1 as sourceView, E3 as stadium, nx as statements, eg as styleCache, ET as styleColour, xx as styleStatementIds, tx as styled, bx as styledFrames, yx as styledWriter, tE as stylesByTarget, us as swimlaneInLayers, y_ as syncTo, d0 as tagQuotes, _h as tagsOnly, m8 as tee, vh as textElement, d9 as textInk, h8 as textOf, wg as textStyle, aE as textStyles, a4 as themePads, rg as titleAt, ub as titleGroup, s8 as titleMarker, ig as titledViewBox, C3 as towardCentre, v6 as trapezoidBottom, y6 as trapezoidTop, y8 as trimmed, vu as unicode, pm as unionRects, Sv as unquoteLabel, w2 as useMaxWidth, c9 as warnLostLabelStyles, ex as warnTextAccessibility, p3 as wave, f3 as waveDip, b6 as waveInset, dm as withConfigPins, lE as wrapped, hx as writeBoxLabel, vx as writeCentred, g8 as writeLabel, uE as writePlaced };
