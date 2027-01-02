import { __exportAll as e } from "./rolldown-runtime.js";
import { LimitError as t, checkColor as n, checkCssColor as r, formatExpected as i, isBlank as a, isDigit as o, isSpace as s, isWord as c, lineEnd as l, newlineAt as u, parseColor as d, pathBuilder as f, scanWhile as p, styleScope as m, translate as h, writeFragment as g } from "./part00.js";
import { RE_ESCAPABLE as _, Style as v, cellProfile as y, checkImageUrl as b, checkLinkTarget as x, checkStyle as S, checkUrl as C, decodeEntities as w, entityAt as ee, fontSizePx as te, formattingTagAt as ne, fromPx as T, growRect as re, isMonotoneMeasurer as ie, joinStyle as ae, layered as oe, layoutLabel as E, pxProfile as D, scanAnchorAt as se, tagEnd as ce, tree as le } from "./part01.js";
import { BlockCounts as ue, Canvas as O, CellBudget as de, CellSet as fe, DX as pe, DY as me, Grid as he, Heap as ge, INTO as k, Kind as A, NONE as _e, NUMERIC as ve, ParseState as ye, Probe as be, RectUnion as xe, SHAPE_GROUPS as Se, STOP as Ce, SourceOffsets as we, TRIVIA as Te, TextColours as Ee, TokenWriter as et, WAVE as tt, animateEdge as nt, armOf as j, ascii as rt, asciiDropped as it, asciiOptions as M, asciiRoute as at, authorColour as ot, box as st, boxForm as ct, boxOwnership as N, bulge as lt, callbackArgs as ut, capInset as dt, cellMeasurer as ft, cellRect as pt, cellWidth as P, cellsOf as mt, centred as ht, centredTitleLines as gt, checkCellWork as _t, circle as vt, circleOutline as yt, clamp as bt, clearGaps as xt, clickCursor as St, cls as Ct, codePointEnd as wt, collapsedGroup as Tt, configLengths as Et, configNumber as en, cook as tn, copyPlacement as nn, curveKind as rn, curveResolver as an, curveRouting as on, cut as sn, cut$1 as cn, cylinder as ln, cylinderSize as un, diamond as dn, dirOf as fn, doubleCircle as pn, drawBox as F, drawCircle as mn, drawCylinder as hn, drawEdgeLabels as gn, drawEdgeRoute as _n, drawFrame as vn, drawFrames as yn, drawLabelLine as bn, drawLineCells as xn, drawMarkers as Sn, drawMeasuredLabel as I, drawOwnedText as L, drawRect as Cn, drawRule as wn, drawText as R, dropAt as Tn, droppedFeatures as En, droppedStyleKeys as er, edgeLabel as tr, ellipsePolygon as nr, finish as rr, firstHole as ir, fit as ar, fixed as or, flat as z, flatRuns as sr, fontWeightOf as cr, foundText as lr, framedRect as ur, glyphFor as B, glyphSetOf as V, graphSpacing as dr, graphStyleDrops as fr, groupPadding as pr, groupTitlePositions as mr, grown as H, grownBox as hr, hasAuthoredDiagramOption as gr, hexagon as _r, idEscaper as vr, isC4Beta as yr, isHex as br, isLineEnd as xr, joinsPorts as Sr, kindSet as Cr, labelOwnership as wr, labelledEdge as Tr, layoutNode as Er, leanLeft as ei, leanRight as ti, lengthReader as ni, linedDocument as ri, lines as ii, listWriter as ai, localOffset as oi, losesEmphasis as si, losesLabelStyle as ci, markRelation as li, markRuns as ui, measureTextTitle as di, odd as fi, onFrame as pi, openSvgRoot as mi, opposite as hi, outlineInset as gi, ownerFor as U, paletteSlots as _i, partiallyStyled as vi, personFigure as yi, personSize as bi, placeTitle as xi, poly as Si, polygonInset as Ci, prepareTextTitle as wi, queuePath as Ti, queueRim as Ei, queueRx as ea, rawConfigNumber as ta, readLabel as W, rect as na, repairRoutes as ra, rhombusInset as ia, rhombusPoints as aa, roundInset as oa, roundSpan as sa, rounded as ca, roundedPolygon as la, roundedRectPolygon as ua, runCellWidths as da, sameCell as fa, shownValue as pa, sideOf as ma, sideways as ha, significantTokens as ga, skipTo as _a, snapRoute as va, sourceView as ya, stadium as ba, statements as xa, styleCache as Sa, styleStatementIds as Ca, styled as wa, styledFrames as Ta, styledWriter as Ea, tagQuotes as eo, tagsOnly as to, tee as no, textElement as ro, textInk as G, textOf as K, textStyle as io, textStyles as ao, themePads as oo, titleGroup as so, titleMarker as co, titledViewBox as lo, towardCentre as uo, trapezoidBottom as fo, trapezoidTop as po, trimmed as mo, unicode as ho, unionRects as go, warnLostLabelStyles as _o, warnTextAccessibility as vo, wave as yo, waveDip as bo, waveInset as xo, withConfigPins as So, wrapped as Co, writeBoxLabel as wo, writeCentred as To, writePlaced as Eo } from "./part02.js";
var es = class {
	left;
	constructor(e) {
		this.left = e;
	}
	charge(e) {
		this.left -= e;
	}
	get done() {
		return this.left <= 0;
	}
};
const ts = {
	step: 1,
	turn: 4,
	along: 40,
	parallel: 30,
	cross: 2,
	guide: .5,
	guideCap: 8
}, ns = (e) => pe[e] !== 0;
function rs(e, t, n) {
	if (n.length === 1) return Math.hypot(e - n[0].x, t - n[0].y);
	let r = 1 / 0;
	for (let i = 0; i + 1 < n.length; i++) {
		let a = n[i], o = n[i + 1], s = o.x - a.x, c = o.y - a.y, l = s * s + c * c, u = l === 0 ? 0 : Math.max(0, Math.min(1, ((e - a.x) * s + (t - a.y) * c) / l));
		r = Math.min(r, Math.hypot(e - (a.x + u * s), t - (a.y + u * c)));
	}
	return r;
}
function is(e, t, { x: n, y: r, d: i }) {
	let a = ns(i), o = ts.step;
	return (a ? e.frameLevel : e.frameUpright).has(n, r) ? o += ts.along : (a ? e.frameUpright : e.frameLevel).has(n, r) && (o += ts.cross), (a ? e.level : e.upright).has(n, r) ? o += ts.parallel : (a ? e.upright : e.level).has(n, r) && (o += ts.cross), o + ts.guide * Math.min(ts.guideCap, rs(n, r, t));
}
function as(e, t, n) {
	let { start: r, end: i, endInto: a, guide: o } = e, { bounds: s } = t, c = (e, t, n) => ((t - s.y) * s.width + (e - s.x)) * 4 + n, l = (e) => {
		let t = e % 4, n = (e - t) / 4;
		return [
			s.x + n % s.width,
			s.y + Math.floor(n / s.width),
			t
		];
	}, u = (e, t) => e >= s.x && t >= s.y && e < s.x + s.width && t < s.y + s.height, d = (e, t) => 3 * (Math.abs(e - i.x) + Math.abs(t - i.y));
	if (!u(r.x, r.y) || !u(i.x, i.y)) return;
	let f = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Set(), h = new ge(`item`), g = c(r.x, r.y, hi(e.startInto));
	f.set(g, 0), h.push(d(r.x, r.y), g);
	let _ = Math.min(5e4, n.left), v = 0, y;
	for (; h.size > 0 && v < _;) {
		let e = h.pop();
		if (m.has(e)) continue;
		m.add(e), v++;
		let [n, r, s] = l(e);
		if (n === i.x && r === i.y) {
			y = e;
			break;
		}
		let g = f.get(e);
		for (let l of [
			0,
			1,
			2,
			3
		]) {
			if (l === hi(s)) continue;
			let m = n + pe[l], _ = r + me[l];
			if (!u(m, _) || (m === i.x && _ === i.y ? l !== a : t.blocked.has(m, _) || t.ends.has(m, _))) continue;
			let v = is(t, o, {
				x: m,
				y: _,
				d: l
			}) + (l === s ? 0 : ts.turn), y = c(m, _, l), b = g + v;
			b >= (f.get(y) ?? 1 / 0) || (f.set(y, b), p.set(y, e), h.push(b + d(m, _), y));
		}
	}
	if (n.left -= v, y === void 0) return;
	let b = [];
	for (let e = y; e !== void 0; e = p.get(e)) {
		let [t, n] = l(e);
		b.push({
			x: t,
			y: n
		});
	}
	return b.reverse();
}
function os(e) {
	let t = e.guide.slice(1, -1).map((e) => ({
		x: Math.round(e.x),
		y: Math.round(e.y)
	})), n = [
		e.start,
		...t,
		e.end
	], r = [n[0]];
	for (let t = 0; t + 1 < n.length; t++) {
		let i = n[t], a = n[t + 1];
		if (i.x !== a.x && i.y !== a.y) {
			let o = ns(e.startInto);
			if (n.length === 2 && o === ns(e.endInto)) {
				let e = Math.round(o ? (i.x + a.x) / 2 : (i.y + a.y) / 2);
				o ? r.push({
					x: e,
					y: i.y
				}, {
					x: e,
					y: a.y
				}) : r.push({
					x: i.x,
					y: e
				}, {
					x: a.x,
					y: e
				});
			} else t === 0 ? r.push(o ? {
				x: a.x,
				y: i.y
			} : {
				x: i.x,
				y: a.y
			}) : r.push(ns(e.endInto) ? {
				x: i.x,
				y: a.y
			} : {
				x: a.x,
				y: i.y
			});
		}
		r.push(a);
	}
	return r;
}
function ss(e, t, n) {
	if (fa(e.start, e.end)) return [e.start];
	let r = os(e);
	return as({
		...e,
		guide: r
	}, t, n) ?? mt(r);
}
const cs = 1e6, ls = [
	0,
	1,
	2,
	3
], us = {
	person: { form: `rounded` },
	rounded: { form: `rounded` },
	cyl: { form: `caps` },
	"h-cyl": {},
	"fr-rect": { form: `double-side` }
}, ds = (e) => e ? e.text.lines.map((e) => e.map((e) => e.text).join(``)) : [];
function fs(e, t, n, r, i) {
	return n.map((n, a) => {
		let o = sn(n, t.width - 4, e.ellipsis);
		return {
			x: t.x + Math.floor((t.width - P(o)) / 2),
			y: r + a,
			text: o,
			runs: i[a]
		};
	});
}
function ps(e, t) {
	let n = e.grid.rect(t.box), r = [], i = ds(t.label).join(` `).trim();
	if (i !== `` && n.width >= 5) {
		let a = sn(i, n.width - 4, e.ellipsis), o = P(a) + 2;
		r.push({
			x: n.x + 1 + Math.floor((n.width - 2 - o) / 2),
			y: n.y,
			text: ` ${a} `,
			inset: 1,
			runs: e.canvas.ownership && t.label && sr(t.label.text.lines, !1)
		});
	}
	let a = Math.min(e.grid.row(t.box.y + t.head), n.y + n.height - 2), o = [...ds(t.type), ...ds(t.descr)];
	return r.push(...fs(e, n, ar(o, a - n.y, n.width - 4, e.ellipsis), n.y + 1, [t.type, t.descr].flatMap((e) => e?.text.lines ?? []))), r;
}
function ms(e, t) {
	let n = e.grid.rect(t.box), r = [
		t.name,
		t.type,
		t.descr
	].filter((e) => e !== void 0), i = ar(r.flatMap(ds), n.height - 2, n.width - 4, e.ellipsis), a = r[0], o = r[r.length - 1], s = (e.grid.row(a.y) + e.grid.row(o.y + o.height)) / 2;
	return fs(e, n, i, bt(Math.round(s - i.length / 2), n.y + 1, n.y + n.height - 1 - i.length), r.flatMap((e) => e.text.lines));
}
function hs(e, t) {
	if (!t) return [];
	let n = e.grid.row(t.y), r = e.grid.col(t.x + t.width / 2);
	return ds(t).map((e, i) => ({
		x: Math.max(0, r - Math.floor(P(e) / 2)),
		y: n + i,
		text: e,
		runs: t.text.lines[i]
	}));
}
function gs(e, t) {
	for (let n of t) {
		let t = P(n.text);
		for (let r = 0; r < t; r++) e.add(n.x + r, n.y);
	}
}
function _s(e, t) {
	let n = t.x + t.width / 2, r = t.y + t.height / 2, i = (i) => pe[i] === 0 ? Math.abs(e.y - (r - me[i] * t.height / 2)) : Math.abs(e.x - (n - pe[i] * t.width / 2)), a = Math.min(...ls.map(i)), o = ls.filter((e) => i(e) - a < 1e-6), s = Math.abs(e.dx) >= Math.abs(e.dy), c = ls.find((t) => s ? pe[t] === Math.sign(e.dx) && pe[t] !== 0 : me[t] === Math.sign(e.dy) && me[t] !== 0);
	return c !== void 0 && o.includes(c) ? c : o[0];
}
function vs(e, t, n) {
	let r = bt(Math.round(n.x), e.x + 1, e.x + e.width - 2), i = bt(Math.round(n.y), e.y + 1, e.y + e.height - 2), a = (e, t, n) => e + (t - 1 - n * (t + 1)) / 2;
	return {
		x: pe[t] === 0 ? r : a(e.x, e.width, pe[t]),
		y: me[t] === 0 ? i : a(e.y, e.height, me[t])
	};
}
function ys(e, t, n, r) {
	let { grid: i } = e, a = t.points.map((e) => i.at(e.x, e.y)), o = _s(t.start, n.px), s = _s(t.end, r.px), c = vs(n.cells, o, a[0]), l = vs(r.cells, s, a[a.length - 1]);
	if (t.route === `loop` && l.x === c.x && l.y === c.y) {
		let e = c.y + 1 < r.cells.y + r.cells.height - 1;
		l = {
			x: l.x,
			y: e ? c.y + 1 : c.y - 1
		};
	}
	let u = (t.controls ?? []).map((e) => i.at(e.x, e.y)), d = u.length === 2 ? [
		a[0],
		u[0],
		u[1],
		a[a.length - 1]
	] : a;
	return {
		start: c,
		startInto: o,
		end: l,
		endInto: s,
		guide: d
	};
}
function bs(e, t) {
	let { canvas: n, glyphs: r } = e, { cells: i, rel: a, startInto: o, endInto: s } = t;
	i.forEach((e, t) => {
		let c = 0;
		t > 0 && (c |= j(fn(e, i[t - 1]), 1)), t + 1 < i.length && (c |= j(fn(e, i[t + 1]), 1)), t === 0 && !a.startArrow && (c |= j(o, 1)), t + 1 === i.length && !a.endArrow && (c |= j(s, 1));
		let l = B(c, r);
		l && n.draw(e.x, e.y, l);
	});
}
function xs(e, t) {
	let { canvas: n, glyphs: r, labelBlocks: i } = e, a = [{
		c: t.cells[0],
		d: t.startInto,
		arrow: t.rel.startArrow
	}, {
		c: t.cells[t.cells.length - 1],
		d: t.endInto,
		arrow: t.rel.endArrow
	}];
	for (let { c: e, d: t, arrow: o } of a) if (o) n.set(e.x, e.y, ma(r.head, t)), i.add(e.x, e.y);
	else {
		let i = B(j(hi(t), 1), r);
		i && n.draw(e.x + pe[t], e.y + me[t], i);
	}
}
function Ss(e) {
	let t = new fe();
	return e.forEach((n, r) => {
		r !== 0 && r + 1 !== e.length && fn(e[r - 1], n) === fn(n, e[r + 1]) && t.add(n.x, n.y);
	}), t;
}
function Cs(e, t, n, r) {
	let i = [];
	for (let a = e.y - n + 1 - r; a <= e.y + r; a++) for (let o = e.x - t + 1 - r; o <= e.x + r; o++) {
		let s = Math.max(o - e.x, e.x - (o + t - 1), 0), c = Math.max(a - e.y, e.y - (a + n - 1), 0);
		Math.max(s, c) === r && i.push({
			x: o,
			y: a
		});
	}
	let a = {
		x: e.x - Math.floor(t / 2),
		y: e.y - Math.floor((n - 1) / 2)
	}, o = (e) => Math.abs(e.x - a.x) + Math.abs(e.y - a.y);
	return i.sort((e, t) => o(e) - o(t) || e.y - t.y || e.x - t.x);
}
function ws(e, t) {
	let n = [e];
	for (let r = e; r > t;) r = Math.max(t, Math.min(r - 1, Math.floor(r * 5 / 6))), n.push(r);
	return n;
}
function Ts(e, t, n) {
	for (let r = 0; r <= 2; r++) for (let i of e) for (let e of t(r)) {
		let t = {
			x: i.x + e.x,
			y: i.y + e.y
		};
		if (n(t)) return t;
	}
}
function Es(e, t, n, r) {
	let i = e.map((e) => e.x), a = e.map((e) => e.y), o = Math.max(0, Math.min(...i) - t + 1 - 2), s = Math.max(0, Math.min(...a) - n + 1 - 2), c = {
		x: o,
		y: s,
		width: Math.max(0, Math.max(...i) + 2 + t - o),
		height: Math.max(0, Math.max(...a) + 2 + n - s)
	}, l = [];
	return (e, i) => {
		if (e.x < 0 || e.y < 0) return !1;
		for (let a = r.length - 1; a >= i; a--) if (l[a] ??= new ue(c, r[a]), l[a].count(e.x, e.y, t, n) > 0) return !1;
		return !0;
	};
}
function ec(e, t, n, r) {
	let { cells: i } = t, a = Ss(i), o = Math.floor((i.length - 1) / 2), s = [];
	for (let e = 0; e <= 12; e++) for (let t of e === 0 ? [o] : [o - e, o + e]) t >= 0 && t < i.length && s.push(i[t]);
	let c = [
		(e, t) => n.has(e, t) && !a.has(e, t),
		(t, n) => e.frameCells.has(t, n),
		(t, n) => e.labelBlocks.has(t, n)
	], l = Math.max(...r.map(P)), u = Math.max(...r.flatMap((e) => e.split(/\s+/)).map(P)), d = e.wrap ? ws(l, Math.max(6, u)) : [l], f = e.wrap ? u : l, p = f > 6 ? ws(f - 1, 6) : [], m = (t) => t === l ? [...r] : e.wrap ? Co(r, t, e.ellipsis) : r.map((n) => sn(n, t, e.ellipsis)), h = [
		[d, [0, 1]],
		[p, [0, 1]],
		[[...d, ...p], [2]]
	];
	for (let [t, n] of h) for (let r of t) {
		if (e.budget.done) break;
		let t = m(r), i = Math.max(...t.map(P)) + 2, a = t.length, o = Es(s, i, a, c), u = [], d = (e) => u[e] ??= Cs({
			x: 0,
			y: 0
		}, i, a, e);
		for (let c of n) {
			let n = Ts(s, d, (t) => (e.budget.charge(i * a), o(t, c)));
			if (n) return {
				at: n,
				lines: t,
				crowded: c === 2,
				...r < f && { truncated: !0 },
				wrappedAt: e.wrap && r !== l ? r : void 0
			};
		}
	}
	let g = i[o];
	return {
		at: {
			x: Math.max(0, g.x - Math.floor((l + 2) / 2)),
			y: Math.max(0, g.y - Math.floor((r.length - 1) / 2))
		},
		lines: [...r],
		crowded: !0
	};
}
function tc(e, t, n, r) {
	let i = [...ds(t.rel.label), ...ds(t.rel.techn)];
	if (i.length === 0) return;
	let { at: a, lines: o, crowded: s, wrappedAt: c, truncated: l } = ec(e, t, n, i), u = Math.max(...o.map(P)) + 2, d = o.length, { canvas: f, labelBlocks: p } = e;
	for (let e = 0; e < d; e++) for (let t = 0; t < u; t++) f.set(a.x + t, a.y + e, ` `), p.add(a.x + t, a.y + e);
	if (o.forEach((e, t) => R(f, a.x + 1 + Math.floor((u - 2 - P(e)) / 2), a.y + t, e)), f.ownership) {
		let n = [t.rel.label, t.rel.techn].flatMap((e) => e?.text.lines ?? []);
		li(e, n, i, {
			lines: o,
			at: a,
			width: u,
			wrappedAt: c
		}, r);
	}
	return {
		ast: t.rel.ast,
		x: a.x,
		y: a.y,
		width: u,
		height: d,
		...s && { crowded: s },
		...l && { truncated: l }
	};
}
function nc(e, t) {
	let [n, r, i, a] = [
		1 / 0,
		1 / 0,
		-1 / 0,
		-1 / 0
	];
	for (let t of e) n = Math.min(n, t.x), r = Math.min(r, t.y), i = Math.max(i, t.x + t.width), a = Math.max(a, t.y + t.height);
	for (let e of t) n = Math.min(n, e.x), r = Math.min(r, e.y), i = Math.max(i, e.x + 1), a = Math.max(a, e.y + 1);
	let o = Math.max(0, n - 3), s = Math.max(0, r - 3);
	return {
		x: o,
		y: s,
		width: i + 3 - o,
		height: a + 3 - s
	};
}
function rc(e, t, n = cs, r, i) {
	let a = new he(e), o = {
		budget: new es(n),
		wrap: e.labelsWrap === !0,
		canvas: new O(0, 0, r),
		glyphs: t,
		grid: a,
		ellipsis: t.name === `ascii` ? `...` : `…`,
		labelBlocks: new fe(),
		frameCells: new fe()
	}, { canvas: s, labelBlocks: c } = o, l = {
		blocked: new fe(),
		ends: new fe(),
		frameLevel: new fe(),
		frameUpright: new fe(),
		level: new fe(),
		upright: new fe(),
		bounds: {
			x: 0,
			y: 0,
			width: 0,
			height: 0
		}
	}, u = e.boundaries.map((e) => a.rect(e.box));
	e.boundaries.forEach((e, t) => {
		let n = u[t];
		N(s, i?.get(e.ast), n), vn(o.canvas, e.nodeKind === void 0 ? o.glyphs.dotted : o.glyphs.solid, n), o.frameCells.border(n);
		let r = n.x + n.width - 1, a = n.y + n.height - 1;
		for (let e = n.x + 1; e < r; e++) l.frameLevel.add(e, n.y), l.frameLevel.add(e, a);
		for (let e = n.y + 1; e < a; e++) l.frameUpright.add(n.x, e), l.frameUpright.add(r, e);
		for (let [e, t] of [
			[n.x, n.y],
			[r, n.y],
			[n.x, a],
			[r, a]
		]) l.blocked.add(e, t);
	});
	let d = e.elements.map((e) => a.rect(e.box));
	for (let e of d) l.blocked.rect(e);
	let f = [...e.boundaries.flatMap((e) => ps(o, e)), ...hs(o, e.title)];
	gs(l.blocked, f), gs(c, f);
	let p = (e) => ({
		px: e,
		cells: a.rect(e)
	}), m = /* @__PURE__ */ new Map();
	for (let t of e.boundaries) m.has(t.alias) || m.set(t.alias, p(t.box));
	let h = /* @__PURE__ */ new Map();
	for (let t of e.elements) h.has(t.alias) || h.set(t.alias, p(t.box));
	let g = (e) => h.get(e) ?? m.get(e), _ = [];
	for (let t of e.relations) {
		let e = g(t.from), n = g(t.to);
		e && n && _.push({
			rel: t,
			req: ys(o, t, e, n)
		});
	}
	for (let { req: e } of _) l.ends.add(e.start.x, e.start.y), l.ends.add(e.end.x, e.end.y);
	let v = nc([...u, ...d], _.flatMap(({ req: e }) => [
		e.start,
		e.end,
		...e.guide.map((e) => ({
			x: Math.round(e.x),
			y: Math.round(e.y)
		}))
	])), y = {
		...l,
		bounds: v
	}, b = new fe(), x = _.map(({ rel: e, req: t }) => {
		let n = ss(t, y, o.budget);
		return n.forEach((e, t) => {
			let r = n[t - 1], i = n[t + 1];
			for (let t of [r, i]) t && (t.y === e.y ? l.level : l.upright).add(e.x, e.y);
			b.add(e.x, e.y);
		}), {
			rel: e,
			cells: n,
			startInto: t.startInto,
			endInto: t.endInto
		};
	}), S = (e, t) => {
		s.ownership && (s.ownership.owner = U(e, i?.get(t)));
	};
	for (let e of x) S(`connector`, e.rel.ast), bs(o, e);
	for (let e of d) {
		for (let t = e.y; t < e.y + e.height; t++) for (let n = e.x; n < e.x + e.width; n++) s.set(n, t, ` `);
		c.rect(e);
	}
	e.elements.forEach((e, n) => {
		N(s, i?.get(e.ast), d[n]), F(s, t, d[n], us[e.shape]);
	});
	for (let e of x) S(`connector`, e.rel.ast), xs(o, e);
	let C = (e, t) => {
		S(`label`, t), Eo(o, e, i?.get(t));
	};
	for (let t of e.boundaries) C(ps(o, t), t.ast);
	C(hs(o, e.title), ``);
	for (let t of e.elements) C(ms(o, t), t.ast);
	let w = x.flatMap((e) => (S(`label`, e.rel.ast), tc(o, e, b, i?.get(e.rel.ast)) ?? [])), { text: ee, left: te, top: ne } = mo(s);
	s.ownership?.finish(te, ne, []);
	let T = (e) => ({
		...e,
		x: e.x - te,
		y: e.y - ne
	});
	return {
		text: ee,
		left: te,
		top: ne,
		lines: x.map((e) => ({
			ast: e.rel.ast,
			cells: e.cells.map(T)
		})),
		labels: w.map(T),
		headers: f.map((e) => T({
			x: e.x,
			y: e.y,
			width: P(e.text),
			height: 1
		}))
	};
}
const ic = {
	emphasis: `label formatting`,
	style: `colours ($bgColor, $fontColor, $borderColor, $textColor, $lineColor)`,
	offset: `label offsets ($offsetX, $offsetY)`,
	tooltip: `relation descriptions (the SVG tooltip)`,
	accessibility: `accTitle and accDescr`,
	legend: `legend (its swatches key colours)`,
	"relation-label": `room for the full relation label beside its line`
}, ac = /* @__PURE__ */ new Set([
	`fill`,
	`stroke`,
	`color`,
	`line`
]), oc = (...e) => e.some((e) => e !== void 0 && e.trim() !== ``);
function sc(e, t, n = !1) {
	let r = {
		style: [],
		offset: [],
		tooltip: []
	}, i = (...e) => e.some((e) => e?.trim() && (!n || !d(e)));
	for (let n of t.boundaries) {
		let { bgColor: t, fontColor: a, borderColor: o, ast: s } = e.boundaries[n.index];
		i(t, a, o) && r.style.push(s);
	}
	for (let n of t.elements) {
		let { bgColor: t, fontColor: a, borderColor: o, ast: s } = e.elements[n.index];
		i(t, a, o) && r.style.push(s);
	}
	for (let n of t.relations) {
		let t = e.relations[n.index];
		i(t.textColor, t.lineColor) && r.style.push(t.ast), ((t.offsetX ?? 0) !== 0 || (t.offsetY ?? 0) !== 0) && r.offset.push(t.ast), oc(t.descr) && r.tooltip.push(t.ast);
	}
	let a = [], o = (e, t) => void a.push(it(e, t, ic[e]));
	for (let e of [
		`style`,
		`offset`,
		`tooltip`
	]) r[e].length > 0 && o(e, [...new Set(r[e])]);
	return oc(e.accTitle, e.accDescr) && o(`accessibility`, []), a;
}
function cc(e, t, n = !1) {
	let r = [
		...t.elements.map((t) => e.elements[t.index]),
		...t.boundaries.map((t) => e.elements.filter((e) => e.boundary)[t.index]),
		...t.relations.map((t) => e.relations[t.index])
	], i = e.styles.filter((e) => e.entries.some((e) => ac.has(e.key) && (!n || (e.key === `line` ? e.value !== `solid` : !d(e.value)))) && r.some((t) => `kind` in t && t.kind === e.target || t.tags.includes(e.target))), a = [], o = (e, t) => void a.push(it(e, t, ic[e]));
	return i.length > 0 && o(`style`, i.map((e) => e.ast)), t.legendDropped && o(`legend`, []), oc(e.accTitle, e.accDescr) && o(`accessibility`, []), a;
}
function lc(e, t) {
	let n = [];
	for (let t of e.boundaries) [
		t.label,
		t.type,
		t.descr
	].some((e) => si(e?.text, !0)) && n.push(t.ast);
	for (let t of e.elements) [
		t.name,
		t.type,
		t.descr
	].some((e) => si(e?.text, !0)) && n.push(t.ast);
	for (let t of e.relations) [t.label, t.techn].some((e) => si(e?.text, !0)) && n.push(t.ast);
	let r = si(e.title?.text, !0);
	if (r) {
		let e = /* @__PURE__ */ new Map();
		xa(t, e);
		let r = e.get(`Title`)?.at(-1);
		r && n.push(r);
	}
	return n.length || r ? it(`emphasis`, n, ic.emphasis) : void 0;
}
var uc = e({ ascii: () => dc });
function dc(e, t, n) {
	let r = V(n.config), i = yr(e) ? cc(e, t, !!n.styleCells) : sc(e, t, !!n.styleCells);
	for (let e of i) n.warn(e);
	let a = n.styleCells && lc(t, n.ast);
	a && n.warn(a);
	let o = rc(t, r, Math.min(cs, n.limits?.maxLayoutWork ?? 1 / 0), n.styleCells, n.styleCells && ao(e)), s = function(e) {
		let t = e.filter((e) => e.truncated).map((e) => e.ast);
		if (t.length) return it(`relation-label`, t, ic[`relation-label`]);
	}(o.labels);
	return s && n.warn(s), o.text;
}
function fc(e, t, n) {
	if (t.layout !== `grid`) return e;
	let r = (e) => {
		let t = n(e.id);
		return t === void 0 || t === e.id ? e : {
			...e,
			placement: {
				...e.placement,
				key: t
			}
		};
	};
	return {
		...e,
		nodes: e.nodes.map(r),
		groups: e.groups.map(r)
	};
}
const pc = Object.freeze([`<`, `>`]), mc = Object.freeze([`&lt;`, `&gt;`]), hc = (e) => {
	let t = 0;
	for (let n of e) n === `~` && t++;
	return t;
};
function gc(e, [t, n]) {
	let r = hc(e);
	if (r <= 1) return e;
	let i = e, a = !1;
	r % 2 != 0 && i.startsWith(`~`) && (i = i.substring(1), a = !0);
	let o = [];
	for (let e = 0; e < i.length; e++) i[e] === `~` && o.push(e);
	let s = i.split(``);
	for (let e = 0; e < o.length - 1 - e; e++) s[o[e] ?? 0] = t, s[o[o.length - 1 - e] ?? 0] = n;
	return (a ? `~` : ``) + s.join(``);
}
function _c(e) {
	let t = [], n = 0;
	for (let r = e.indexOf(`,`); r !== -1; r = e.indexOf(`,`, n)) t.push(e.slice(n, r), `,`), n = r + 1;
	return t.push(e.slice(n)), t;
}
function vc(e, t = pc) {
	let n = _c(e), r = [];
	for (let e = 0; e < n.length; e++) {
		let i = n[e - 1] ?? ``, a = n[e + 1] ?? ``;
		n[e] === `,` && e > 0 && e + 1 < n.length && hc(i) === 1 && hc(a) === 1 ? (r.pop(), r.push(gc(i + `,` + a, t)), e++) : r.push(gc(n[e] ?? ``, t));
	}
	return r.join(``);
}
const yc = (e) => e === `#` || e === `+` || e === `~` || e === `-`, bc = (e) => e === `$` || e === `*`, xc = (e) => e !== `` && e.trim() === ``, Sc = (e, t) => xr(e.charCodeAt(t)), Cc = (e) => e.startsWith(` `) ? ` ` + e.trim() : e.trim();
function wc(e) {
	for (let t = 0; t <= e.length;) {
		let n = t;
		for (; n < e.length && !Sc(e, n);) n++;
		let r = n > t ? e.lastIndexOf(`)`, n - 1) : -1, i = r > t ? e.lastIndexOf(`(`, r - 1) : -1;
		if (r >= t && i >= t + 1) {
			let n = e[t] ?? ``, a = yc(n) && i >= t + 2 ? n : ``, o = r + 1, s = ``, c = e[o] ?? ``;
			(xc(c) || bc(c)) && (s = c.trim(), o++);
			let l = o;
			for (; l < e.length && !Sc(e, l);) l++;
			let u = e.slice(o, l).trim(), d = bc(s) ? s : ``;
			if (d === ``) {
				let e = u.slice(-1);
				bc(e) && (d = e, u = u.slice(0, -1));
			}
			return {
				kind: `method`,
				visibility: a,
				name: Cc(e.slice(a ? t + 1 : t, i)),
				parameters: e.slice(i + 1, r).trim(),
				returnType: u,
				classifier: d
			};
		}
		t = n + 1;
	}
}
function Tc(e) {
	let t = e.slice(0, 1), n = e.slice(-1), r = yc(t) ? t : ``, i = bc(n) ? n : ``, a = e.slice(+!!r, i ? e.length - 1 : e.length);
	return {
		kind: `attribute`,
		visibility: r,
		name: Cc(a),
		parameters: ``,
		returnType: ``,
		classifier: i
	};
}
function Ec(e) {
	let t = e.trim();
	if (t.startsWith(`<<`) && t.endsWith(`>>`)) return { annotation: t.substring(2, t.length - 2) };
	if (t.indexOf(`)`) > 0) {
		let e = wc(t);
		return e ? { member: e } : { invalid: !0 };
	}
	return t ? { member: Tc(t) } : void 0;
}
const el = (e) => function(e, t) {
	let n = e.visibility + vc(e.name, t);
	return e.kind === `method` && (n += `(${vc(e.parameters.trim(), t)})`, e.returnType && (n += ` : ` + vc(e.returnType, t))), n.trim();
}(e, mc), tl = /^`[^`]*`$/;
function nl(e, t) {
	tl.test(t) ? e.markdown = !0 : delete e.markdown;
}
function q(e) {
	if (e.indexOf(`~`) <= 0) return {
		id: e,
		type: ``
	};
	let t = e.split(`~`);
	return {
		id: t[0] ?? ``,
		type: t[1] ?? ``
	};
}
const rl = vr();
var il = class {
	options;
	classes = /* @__PURE__ */ new Map();
	relations = [];
	namespaces = /* @__PURE__ */ new Map();
	namespaceStack = [];
	notes = [];
	noteById = /* @__PURE__ */ new Map();
	placed = /* @__PURE__ */ new Map();
	interfaces = [];
	styleClasses = /* @__PURE__ */ new Map();
	callbacks = [];
	memberCount = /* @__PURE__ */ new Map();
	direction = `TB`;
	accTitle = ``;
	accDescr = ``;
	constructor(e) {
		this.options = e;
	}
	has(e) {
		return this.classes.has(e);
	}
	getClass(e) {
		return this.classes.get(e);
	}
	addClass(e, t) {
		let { id: n, type: r } = q(e);
		return !this.classes.has(n) && (this.classes.set(n, {
			id: n,
			ast: t,
			label: n,
			type: r,
			classes: [`default`],
			styles: [],
			annotations: [],
			attributes: [],
			methods: []
		}), !0);
	}
	setClassLabel(e, t) {
		let n = this.classes.get(q(e).id);
		n && (n.label = t, nl(n, t));
	}
	addRelation(e) {
		let t = e.from, n = e.to;
		e.startType === `lollipop` && e.endType === `none` ? (this.addClass(n, e.toAst), t = this.addInterface(t, n, e.fromAst)) : e.endType === `lollipop` && e.startType === `none` ? (this.addClass(t, e.fromAst), n = this.addInterface(n, t, e.toAst)) : (this.addClass(t, e.fromAst), this.addClass(n, e.toAst));
		let r = {
			id: q(t).id,
			type: e.startType
		}, i = {
			id: q(n).id,
			type: e.endType
		};
		e.startLabel !== void 0 && (r.multiplicity = e.startLabel.trim()), e.endLabel !== void 0 && (i.multiplicity = e.endLabel.trim());
		let a = {
			ast: e.ast,
			start: r,
			end: i,
			line: e.line
		};
		e.label !== void 0 && (a.label = e.label), this.relations.push(a);
	}
	addInterface(e, t, n) {
		let r = `interface${this.interfaces.length}`;
		return this.interfaces.push({
			id: r,
			ast: n,
			label: e,
			classId: t
		}), r;
	}
	addAnnotation(e, t, n) {
		let r = this.classes.get(q(e).id);
		r ? r.annotations.push(t) : this.options.error(`UNKNOWN_CLASS`, `Unknown class \`${q(e).id}\`: declare it (for example \`class ${q(e).id}\`) before giving it an annotation.`, n);
	}
	addMember(e, t, n, r) {
		this.addClass(e, r);
		let i = q(e).id, a = this.classes.get(i);
		if (!a) return;
		let o = Ec(t);
		if (o === void 0) return;
		if (`annotation` in o) {
			a.annotations.push(o.annotation);
			return;
		}
		if (`invalid` in o) {
			this.options.error(`INVALID_METHOD`, "Invalid method: a method needs a name before its `(`, e.g. `+getName() String`.", n);
			return;
		}
		let s = (this.memberCount.get(i) ?? 0) + 1;
		this.memberCount.set(i, s);
		let c = {
			...o.member,
			ast: `m:${rl(i)}#${s}`
		};
		return c.kind === `method` ? a.methods.push(c) : a.attributes.push(c), c;
	}
	get classCount() {
		return this.classes.size;
	}
	get interfaceCount() {
		return this.interfaces.length;
	}
	get relationCount() {
		return this.relations.length;
	}
	addNote(e, t, n) {
		let r = `note${this.notes.length}`, i = {
			id: r,
			ast: t,
			text: e
		};
		return nl(i, e), n !== void 0 && (i.class = n), this.notes.push(i), this.noteById.set(r, i), r;
	}
	cssTarget(e) {
		let t = /^\d/.test(e) ? `classId-` + e : e;
		return this.classes.get(q(t).id);
	}
	setCssClass(e, t) {
		let n = [];
		for (let r of e.split(`,`)) {
			let e = this.cssTarget(r);
			e && (e.classes.push(t), n.push(e.id));
		}
		return n;
	}
	defineClass(e, t) {
		let n = /* @__PURE__ */ new Set();
		for (let r of e) {
			let e = this.styleClasses.get(r);
			e || (e = {
				id: r,
				styles: [],
				textStyles: []
			}, this.styleClasses.set(r, e));
			for (let n of t) n.includes(`color`) && e.textStyles.push(n.replace(`fill`, `bgFill`)), e.styles.push(n);
			for (let e of this.classes.values()) if (e.classes.join(` `).includes(r)) {
				n.add(e.id);
				for (let n of t) e.styles.push(...n.split(`,`));
			}
		}
		return [...n];
	}
	setTooltip(e, t) {
		for (let n of e.split(`,`)) {
			let e = this.classes.get(q(n).id);
			e && (e.tooltip = t);
		}
	}
	setLink(e, t, n = `_blank`) {
		let r = t.trim();
		for (let t of e.split(`,`)) {
			let e = this.cssTarget(t);
			e && (r ? e.link = r : delete e.link, e.linkTarget = n);
		}
		this.setCssClass(e, `clickable`);
	}
	setClickEvent(e, t, n, r) {
		for (let i of e.split(`,`)) {
			let e = q(i).id, a = this.classes.get(e);
			a && (this.callbacks.push({
				id: e,
				name: t,
				args: ut(e, r),
				range: n
			}), a.haveCallback = !0);
		}
		this.setCssClass(e, `clickable`);
	}
	setCssStyle(e, t) {
		let n = this.classes.get(e);
		if (!n) return [];
		for (let e of t) n.styles.push(...e.split(`,`));
		return [n.id];
	}
	setDirection(e) {
		this.direction = e;
	}
	setAccTitle(e) {
		this.accTitle = e.replace(/^\s+/, ``);
	}
	setAccDescription(e) {
		this.accDescr = e.replace(/\n\s+/g, `
`);
	}
	addNamespace(e, t, n) {
		let r = this.namespaceStack[this.namespaceStack.length - 1], i = r ? `${r}.${e}` : e;
		this.namespaceStack.push(i);
		let a = this.namespaces.get(i);
		if (a) return a.explicit = !0, a.ast ??= t, n && (a.label = n, nl(a, n)), i;
		let o = i.split(`.`), s = ``;
		for (let e = 0; e < o.length; e++) {
			let r = e > 0 ? s : void 0;
			s = e > 0 ? `${s}.${o[e] ?? ``}` : o[0] ?? ``;
			let i = e === o.length - 1, a = this.namespaces.get(s);
			if (a) i && (a.explicit = !0);
			else {
				let a = {
					id: s,
					label: i && n ? n : o[e] ?? ``,
					explicit: i,
					classes: [],
					notes: [],
					children: []
				};
				i && (a.ast = t), i && n && nl(a, n), r !== void 0 && (a.parent = r), this.namespaces.set(s, a);
			}
			r !== void 0 && this.linkParentChild(r, s);
		}
		return i;
	}
	linkParentChild(e, t) {
		let n = this.namespaces.get(e), r = this.namespaces.get(t);
		n && r && (n.children.includes(t) || n.children.push(t), r.parent ??= e);
	}
	namespaceExists(e) {
		return this.namespaces.has(e);
	}
	popNamespace() {
		this.namespaceStack.pop();
	}
	addClassesToNamespace(e, t, n) {
		let r = this.namespaces.get(e);
		if (!r) return;
		let i = this.placed.get(e);
		i || this.placed.set(e, i = /* @__PURE__ */ new Set());
		for (let n of t) {
			let t = q(n).id, a = this.classes.get(t);
			a && (a.parent = e, i.has(`c${t}`) || (i.add(`c${t}`), r.classes.push(t)));
		}
		for (let t of n) {
			let n = this.noteById.get(t);
			n && (n.parent = e, i.has(`n${t}`) || (i.add(`n${t}`), r.notes.push(t)));
		}
	}
	model(e) {
		return {
			direction: this.direction,
			accTitle: this.accTitle,
			accDescr: this.accDescr,
			classes: [...this.classes.values()],
			relations: this.relations,
			namespaces: [...this.namespaces.values()],
			notes: this.notes,
			interfaces: this.interfaces,
			styleClasses: [...this.styleClasses.values()],
			callbacks: this.callbacks,
			warnings: e
		};
	}
};
function al(e, t = !0) {
	let n = new Map(e.namespaces.map((e) => [e.id, e])), r = [];
	for (let n of e.namespaces) {
		if (!t && !n.explicit) continue;
		let e = {
			id: n.id,
			label: t ? n.label : n.id
		};
		n.ast !== void 0 && (e.ast = n.ast), t && n.markdown && (e.markdown = !0), t && n.parent !== void 0 && (e.parent = n.parent), r.push(e);
	}
	return {
		groups: r,
		parentOf: (e) => {
			if (t) return e;
			for (let t = e; t !== void 0;) {
				let e = n.get(t);
				if (!e) return;
				if (e.explicit) return t;
				t = e.parent;
			}
		}
	};
}
function ol(e, t, n) {
	let r = (t) => Math.max(0, e.number(t));
	return {
		line: t,
		hollow: n,
		hollowWidth: Math.min(4, r(`classMarkerStrokeWidth`)),
		filledWidth: Math.min(4, r(`classFilledMarkerStrokeWidth`)),
		length: {
			none: 0,
			aggregation: 17,
			composition: 17,
			extension: Math.min(24, r(`extensionMarkerLength`)),
			dependency: 9,
			lollipop: 12
		},
		gap: {
			none: 0,
			aggregation: .25,
			composition: r(`compositionMarkerGap`),
			extension: r(`extensionMarkerGap`),
			dependency: r(`dependencyMarkerGap`),
			lollipop: 1.5
		}
	};
}
function sl(e, t) {
	return e === `none` ? 0 : t.gap[e] + (e === `dependency` ? 4 : t.length[e]);
}
function cl(e, t, n, r) {
	if (t === `none`) return;
	let { x: i, y: a, dx: o, dy: s } = n, c = t === `composition` || t === `dependency`, l = c ? r.filledWidth : r.hollowWidth, u = 6 - l / 2, d = -s * u, f = o * u, p = r.gap[t], m = (e) => [i - o * (p + e), a - s * (p + e)];
	if (t === `lollipop`) {
		let [t, n] = m(6);
		e.leaf(`circle`, {
			class: `marker lollipop`,
			cx: t,
			cy: n,
			r: u,
			fill: r.hollow,
			stroke: r.line,
			"stroke-width": l
		});
		return;
	}
	let h = r.length[t], [g, _] = m(l / 2), v = e.path().moveTo(g, _);
	if (t === `dependency`) {
		let [e, t] = m(9), [n, r] = m(4);
		v.lineTo(e + d, t + f).lineTo(n, r).lineTo(e - d, t - f);
	} else if (t === `extension`) {
		let [e, t] = m(h);
		v.lineTo(e + d, t + f).lineTo(e - d, t - f);
	} else {
		let [e, t] = m((h + l / 2) / 2), [n, r] = m(h);
		v.lineTo(e + d, t + f).lineTo(n, r).lineTo(e - d, t - f);
	}
	e.leaf(`path`, {
		class: `marker ${t}`,
		d: v.close().done(),
		fill: c ? r.line : `none`,
		stroke: l > 0 ? r.line : `none`,
		"stroke-width": l > 0 ? l : void 0,
		"stroke-linejoin": `miter`
	});
}
const ll = {
	"": 0,
	"*": v.Italic,
	$: v.Underline
}, ul = (e) => e.type ? `${e.label}&lt;${e.type}&gt;` : e.label, dl = (e, t) => e.markdown ? t(ul({
	...e,
	label: e.label.slice(1, -1)
}), !0) : t(ul(e)), fl = /^([+\-#~]?)("`[^`]*`")$/;
function pl(e, t) {
	let n = fl.exec(e);
	if (!n) return t(e);
	let r = t(n[2]);
	return n[1] ? {
		...r,
		text: `\\${n[1]}${r.text}`
	} : r;
}
function ml(e, t, n, r, i, a) {
	let o = (e, r) => E(e.text, t, 1 / 0, n, {
		...e,
		style: r,
		inline: a,
		role: `node`
	}), { lineHeight: s } = n.metrics(t), c = (e) => Math.max(e.height, s), l = r.pad.y, u = r.border ?? 0, d = l + u, f = [], p = e.annotations[0], m;
	if (p !== void 0) {
		let e = r.asciiQuotes ? `<<${p}>>` : `«${p}»`;
		m = {
			text: e,
			label: o(i(r.asciiQuotes ? `&lt;&lt;${p}&gt;&gt;` : e), 0),
			style: 0,
			y: d
		}, f.push(m), d += c(m.label);
	}
	let h = {
		text: ul(e),
		label: o(dl(e, i), r.nameStyle ?? v.Bold),
		style: v.Bold,
		y: d
	};
	f.push(h), d += c(h.label) + l;
	let g = Math.max(...f.map((e) => e.label.width)), _ = e.attributes.length + e.methods.length === 0, y = [], b = [];
	for (let [t, n] of [[`attributes`, e.attributes], [`methods`, e.methods]]) {
		if (r.hideEmpty && n.length === 0) continue;
		b.push(d);
		let e = d, a = [], s = e + u + l;
		for (let e of n) {
			let t = el(e), n = ll[e.classifier] ?? 0, l = o(pl(t, i), n);
			a.length > 0 && (s += r.rowGap), a.push({
				text: t,
				label: l,
				x: r.pad.x + u,
				y: s,
				anchor: `start`,
				style: n,
				member: e,
				ast: e.ast
			}), s += c(l), g = Math.max(g, l.width);
		}
		let f = _ ? 1.5 * l : 2 * l, p = u ? u + 1 + 2 * l : f, m = a.length > 0 ? s + l - e : p;
		y.push({
			kind: t,
			top: e,
			height: m,
			rows: a
		}), d = e + m;
	}
	let x = Math.max(u, g) + 2 * (r.pad.x + u), S = (e) => ({
		text: e.text,
		label: e.label,
		x: x / 2,
		y: e.y,
		anchor: `middle`,
		style: e.style
	});
	return {
		width: x,
		height: d + u,
		...m ? { annotation: S(m) } : {},
		name: S(h),
		compartments: y,
		dividers: b
	};
}
const { padding: hl, ...gl } = {
	useMaxWidth: !0,
	theme: `default`,
	titleTopMargin: 25,
	arrowMarkerAbsolute: !1,
	dividerMargin: 10,
	padding: 12,
	textHeight: 10,
	diagramPadding: 8,
	hideEmptyMembersBox: !1,
	hierarchicalNamespaces: !0
}, _l = gl, vl = (e) => e === void 0 ? {} : { parent: e };
function yl(e, t) {
	let n = t.units ?? D, r = t.config.class ?? {}, i = {
		family: t.theme.value(`fontFamily`),
		size: t.theme.number(`fontSize`),
		weight: 400
	}, { groups: a, parentOf: o } = al(e, r.hierarchicalNamespaces !== !1), s = {
		config: t.config,
		inline: t.inline,
		warn: (e) => t.warn?.(e)
	}, c = (e, t = !1) => W(e, { markdown: t }, s), l = (e, n, r, a = i) => E(e.text, a, n, t.measurer, {
		...e,
		inline: t.inline,
		role: r
	}), u = {
		model: e,
		ctx: t,
		units: n,
		read: c,
		label: (e, t = 1 / 0, n = !1, r = `node`) => l(c(e, n), t, r),
		terminal: (e) => l(c(e), 1 / 0, `edge`, {
			...i,
			size: function(e, t) {
				let n = e.theme.number(`classTerminalFontSize`);
				return Number.isFinite(n) && n > 0 && n < 1e3 ? n : t;
			}(t, i.size)
		}),
		px: (e, t) => T(n, e, t),
		groupOf: (e) => {
			let t = o(e);
			return t === void 0 ? void 0 : `s:${t}`;
		},
		views: /* @__PURE__ */ new Map(),
		classIds: /* @__PURE__ */ new Map(),
		interfaceIds: /* @__PURE__ */ new Map()
	}, d = Et(`class`, `CLASS_CONFIG_IGNORED`, r, _l, (e) => t.warn?.(e)), f = d(`padding`), p = f ?? 12, m = {
		pad: n.grid ? n.builder.nodePad : {
			x: u.px(p, `x`),
			y: u.px(p, `y`)
		},
		...n.grid ? {
			border: 1,
			nameStyle: 0,
			asciiQuotes: t.config.ascii?.charset === `ascii`
		} : {},
		rowGap: u.px(3, `y`),
		hideEmpty: r.hideEmptyMembersBox === !0
	}, h = bl(a, u), g = e.classes.map((e) => function(e, t, n, r) {
		let i = {
			kind: `class`,
			layoutId: `c:${e.id}`,
			id: e.id,
			ast: e.ast,
			node: e,
			...ml(e, t, r.ctx.measurer, n, r.read, r.ctx.inline),
			...vl(r.groupOf(e.parent))
		};
		return r.views.set(i.layoutId, i), r.classIds.set(e.id, i.layoutId), i;
	}(e, i, m, u)), _ = [], v = xl(f ?? 6, u, _), y = e.interfaces.map((e) => Sl(e, u));
	_.push(...Cl(u));
	let b = an(t.config.curve, `rounded`, (e) => t.warn?.(e))(r.curve);
	return {
		graph: fc(So(Tl(e, t, n, b, d, {
			boxes: g,
			notes: v,
			interfaces: y,
			groups: h,
			edges: _
		}), t.config, (e) => t.warn?.(e), (e) => [`c:${e}`]), t.config, (e) => e.slice(2)),
		boxes: g,
		notes: v,
		interfaces: y,
		groups: h,
		edges: _,
		views: u.views,
		curve: b
	};
}
function bl(e, t) {
	let n = /* @__PURE__ */ new Map(), r = [];
	for (let i of e) {
		let e = i.parent === void 0 ? 0 : (n.get(i.parent) ?? 0) + 1;
		n.set(i.id, e);
		let a = {
			layoutId: `s:${i.id}`,
			id: i.id,
			...i.ast === void 0 ? {} : { ast: i.ast },
			label: i.markdown ? t.label(i.label.slice(1, -1), 1 / 0, !0, `group`) : t.label(i.label, 1 / 0, !1, `group`),
			...vl(i.parent === void 0 ? void 0 : `s:${i.parent}`),
			depth: e
		};
		r.push(a), t.views.set(a.layoutId, a);
	}
	return r.sort((e, t) => e.depth - t.depth);
}
function xl(e, t, n) {
	return t.model.notes.map((r) => {
		let i = r.markdown ? t.label(r.text.slice(1, -1), 1 / 0, !0) : t.label(r.text), a = {
			kind: `note`,
			layoutId: `t:${r.id}`,
			id: r.id,
			ast: r.ast,
			note: r,
			width: i.width + 2 * (t.units.grid ? 1 + t.units.builder.nodePad.x : t.px(e, `x`)),
			height: i.height + 2 * (t.units.grid ? 1 + t.units.builder.nodePad.y : t.px(e, `y`)),
			label: i,
			...vl(t.groupOf(r.parent))
		};
		t.views.set(a.layoutId, a);
		let o = r.class === void 0 ? void 0 : t.classIds.get(r.class);
		return o !== void 0 && n.push({
			layoutId: `note>:${r.id}`,
			kind: `note`,
			ast: r.ast,
			note: r,
			source: a.layoutId,
			target: o,
			line: `dashed`,
			startMarker: `none`,
			endMarker: `none`
		}), a;
	});
}
function Sl(e, t) {
	let n = t.units.builder.labelPatch, r = t.label(e.label), i = t.classIds.get(e.classId), a = {
		kind: `interface`,
		layoutId: `i:${e.id}`,
		id: e.id,
		ast: e.ast,
		iface: e,
		width: r.width + n.x,
		height: r.height + (t.units.grid ? 2 : n.y),
		label: r,
		...vl(i === void 0 ? void 0 : t.views.get(i).parent)
	};
	return t.views.set(a.layoutId, a), t.interfaceIds.set(e.id, a.layoutId), a;
}
function Cl(e) {
	let t = e.units.builder.edgeWrap, n = (t) => (t.type === `lollipop` ? e.interfaceIds.get(t.id) : void 0) ?? e.classIds.get(t.id), r = (t) => t === void 0 || t === `` || t === `none` ? void 0 : e.terminal(t), i = [];
	for (let a of e.model.relations) {
		let o = n(a.start), s = n(a.end);
		if (o === void 0 || s === void 0) continue;
		let c = a.label ? e.label(a.label, t, !1, `edge`) : void 0, l = r(a.start.multiplicity), u = r(a.end.multiplicity);
		i.push({
			layoutId: a.ast,
			kind: a.start.type === `lollipop` || a.end.type === `lollipop` ? `lollipop` : `relation`,
			ast: a.ast,
			relation: a,
			source: o,
			target: s,
			line: a.line === `dotted` ? `dashed` : `solid`,
			startMarker: a.start.type,
			endMarker: a.end.type,
			...c && c.width > 0 ? { label: c } : {},
			...l ? { startLabel: l } : {},
			...u ? { endLabel: u } : {}
		});
	}
	return i;
}
const wl = {
	none: 0,
	aggregation: 20,
	composition: 20,
	extension: 19,
	dependency: 13,
	lollipop: 14
};
function Tl(e, t, n, r, i, a) {
	let o = n.builder, s = e.direction, c = (e, t, r, a) => {
		let o = i(e);
		return o === void 0 ? t : T(n, o, r, a);
	}, l = dr(n, s, i, n.grid && a.edges.some((e) => e.startLabel && e.endLabel) ? 6 : 0), u = o.headRoom, d = i(`padding`) ?? 16, f = {
		x: T(n, d, `x`),
		y: T(n, d, `y`)
	}, p = (e) => ({
		width: e.width,
		height: e.height
	}), m = mr(t.config, {
		type: `class`,
		bottom: !0
	}, (e) => t.warn?.(e)), h = (e) => {
		let t = wl[e];
		if (t) return n.grid ? {
			length: 1,
			width: 1
		} : {
			length: t,
			width: 12
		};
	}, g = (e, t) => ({
		id: e.layoutId,
		width: e.width,
		height: e.height,
		shape: t,
		...e.parent === void 0 ? {} : { parent: e.parent }
	}), _ = {
		direction: s,
		nodes: [
			...a.boxes.map((e) => g(e, `classBox`)),
			...a.notes.map((e) => g(e, `note`)),
			...a.interfaces.map((e) => g(e, `interface`))
		],
		groups: a.groups.map((e) => {
			let t = e.label.height > 0;
			return {
				id: e.layoutId,
				padding: {
					top: f.y,
					right: f.x,
					bottom: f.y,
					left: f.x
				},
				...t ? { title: {
					width: e.label.width,
					height: e.label.height
				} } : {},
				...t ? m() : {},
				...e.parent === void 0 ? {} : { parent: e.parent }
			};
		}),
		edges: a.edges.map((e) => ({
			id: e.layoutId,
			source: e.source,
			target: e.target,
			minLen: 1,
			...e.label ? { label: {
				width: e.label.width + o.labelPatch.x,
				height: e.label.height + o.labelPatch.y
			} } : {},
			...e.startLabel ? { startLabel: p(e.startLabel) } : {},
			...e.endLabel ? { endLabel: p(e.endLabel) } : {},
			...h(e.startMarker) ? { startMarker: h(e.startMarker) } : {},
			...h(e.endMarker) ? { endMarker: h(e.endMarker) } : {},
			...e.startMarker !== `none` || e.endMarker === `none` ? { heads: {
				source: e.startMarker !== `none`,
				target: e.endMarker !== `none`
			} } : {}
		})),
		...l,
		diagramPadding: n.grid === void 0 ? c(`diagramPadding`, o.diagramPadding, `x`, 0) : o.diagramPadding,
		routing: n.grid === void 0 ? on(r) : `stepped`,
		headRoom: u,
		metrics: n.engine
	};
	return n.grid !== void 0 && (_.grid = n.grid), _;
}
function El(e, t) {
	let n = yl(e, t);
	return {
		...(t.layout ?? oe)(n.graph),
		class: n
	};
}
function eu(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e.styleClasses) n.set(t.id, ae(t.styles.flatMap((e) => e.split(`,`))));
	let r = /* @__PURE__ */ new Map();
	return (e) => {
		let i = ae(e.styles), a = new Set(i.map((e) => e.trim())), o = [], s = /* @__PURE__ */ new Set();
		for (let t of e.classes) for (let e of n.get(t) ?? []) {
			let t = e.trim();
			a.has(t) || s.has(t) || (s.add(t), o.push(e));
		}
		o.push(...i);
		let c = o.join(`;`), l = r.get(c);
		return l || r.set(c, l = S(o, (e) => t.warn(e), !0)), l;
	};
}
function tu(e, t, n) {
	let r = e.get(t);
	r ? r.push(n) : e.set(t, [n]);
}
function nu(e, t, n, r) {
	let i = e.assignments.get(t);
	i || e.assignments.set(t, i = /* @__PURE__ */ new Map());
	for (let e of n) i.has(e) || i.set(e, r);
}
function ru(e, t, n) {
	if (!t.styleSource) return;
	let { targets: r = [], classes: i = [], declarations: a = [] } = t.styleSource;
	if (t.type === `Class` || t.type === `CssClass`) {
		for (let n of r) nu(e, n, i, t.id);
		return;
	}
	let o = S(a.flatMap((e) => e.split(`,`))), s = [...Object.keys(o.shape).map((e) => `shape.` + e), ...Object.keys(o.text).map((e) => `text.` + e)], c = {
		id: t.id,
		keys: s
	};
	if (t.type === `Style`) for (let t of r) tu(e.inline, t, c);
	else {
		for (let t of r) {
			let n = e.assignments.get(t), r = i.flatMap((e) => n?.get(e) ?? []);
			tu(e.inline, t, {
				...c,
				assignments: r
			});
		}
		for (let t of i) n === `replace` ? e.defs.set(t, [c]) : tu(e.defs, t, c);
	}
}
function iu(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let i of n) {
		let n = e.assignments.get(t)?.get(i);
		for (let t of e.defs.get(i) ?? []) {
			let e = n ? [t.id, n] : [t.id];
			for (let n of t.keys) r.set(n, e);
		}
	}
	for (let n of e.inline.get(t) ?? []) for (let e of n.keys) r.set(e, [n.id, ...n.assignments ?? []]);
	return r;
}
function au(e, t) {
	let n = {
		defs: /* @__PURE__ */ new Map(),
		inline: /* @__PURE__ */ new Map(),
		assignments: /* @__PURE__ */ new Map()
	};
	function r(e) {
		ru(n, e, t), e.children?.forEach(r);
	}
	return e && r(e), (e, t, r, i, a = !1) => {
		let o = er(i, a);
		if (!o.length) return [];
		let s = iu(n, t, r);
		return [e, ...o.flatMap((e) => s.get(e) ?? [])];
	};
}
function ou(e, t, n) {
	(e.link || e.tooltip || e.haveCallback) && t.add(`link`, e.ast);
	for (let r of [...e.attributes, ...e.methods]) (r.classifier === `$` || !n && r.classifier === `*`) && t.add(`emphasis`, r.ast);
}
function su(e, t, n) {
	[e.name, e.annotation].some((e) => ci(e?.label, t)) && n(e.ast);
	for (let r of e.compartments) for (let e of r.rows) ci(e.label, t) && n(e.ast);
}
function cu(e, t, n) {
	for (let r of e.boxes) su(r, t, n);
	for (let r of [
		...e.notes,
		...e.groups,
		...e.interfaces
	]) ci(r.label, t) && n(r.ast);
	for (let r of e.edges) [
		r.label,
		r.startLabel,
		r.endLabel
	].some((e) => ci(e, t)) && n(r.ast);
}
function lu(e, t, n, r) {
	let i = !!n.styleCells, a = En({
		style: `colours and styles`,
		link: `links, callbacks and tooltips`,
		accessibility: `accessibility metadata`,
		emphasis: `support for some inline label styles`
	}, {
		style: i ? [] : [
			`Style`,
			`ClassDef`,
			`CssClass`
		],
		link: [`Click`],
		accessibility: [`AccTitle`, `AccDescr`]
	}), o = i ? au(n.ast, `append`) : void 0;
	for (let t of e.classes) {
		let e = r(t);
		if (o) for (let n of o(t.ast, t.id, t.classes, e)) a.add(`style`, n);
		else (t.styles.length || t.classes.some((e) => e !== "default")) && a.add(`style`, t.ast);
		ou(t, a, i);
	}
	return cu(t, i, (e) => a.add(`emphasis`, e)), a.warnings(n.ast);
}
function uu(e, t, n) {
	let r = t.name === `unicode`;
	switch (e) {
		case `aggregation`: return r ? `◇` : `O`;
		case `composition`: return r ? `◆` : `*`;
		case `extension`: return r ? ma({
			up: `△`,
			down: `▽`,
			left: `◁`,
			right: `▷`
		}, n) : `T`;
		case `dependency`: return ma(t.head, n);
		case `lollipop`: return r ? `○` : `o`;
	}
}
function du(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r of e) for (let e of [r.startMarker, r.endMarker]) {
		let i = uu(e, t, k.left), a = r.line === `solid` ? t.solid.h : t.dotted.h;
		if (e === `none`) continue;
		let o = {
			aggregation: `aggregation (whole)`,
			composition: `composition (owner)`,
			lollipop: `lollipop interface`,
			extension: r.line === `solid` ? `inheritance` : `realization`,
			dependency: r.line === `solid` ? `association` : `dependency`
		}[e];
		n.add(`${a}${i} ${o}`);
	}
	return [...n];
}
function fu(e, t, n, r) {
	for (let i of e) {
		let e = `${i.x},${i.y}`, a = n.get(e);
		if (a && a !== t) {
			let n = r.get(e) ?? {
				...i,
				edges: /* @__PURE__ */ new Set([a])
			};
			n.edges.add(t), r.set(e, n);
		} else n.set(e, t);
	}
}
function pu(e, t, n, r, i) {
	let a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = [];
	for (let c of n) {
		let n = r.edges.get(c.layoutId), l = mt(i.get(c.layoutId) ?? []);
		if (!n || l.length === 0) continue;
		fu(l, c, a, o);
		let u = k[n.ports.source], d = k[n.ports.target];
		xn(e, t, l, u, d, { dotted: c.line === `dashed` ? t.dotted : void 0 }), s.push({
			cell: l[0],
			into: u,
			marker: c.startMarker
		}, {
			cell: l.at(-1),
			into: d,
			marker: c.endMarker
		});
	}
	let c = t.name === `unicode` ? `×` : `x`;
	for (let { x: t, y: n } of o.values()) e.set(t, n, c);
	return {
		ends: s,
		crossings: [...o.values()]
	};
}
function mu(e, t, n) {
	for (let r of n) {
		r.marker !== `lollipop` && no(e, t.tee, t.name === `unicode`, r);
		let n = uu(r.marker, t, r.into);
		n && e.set(r.cell.x, r.cell.y, n);
	}
}
function hu(e, t, n, r) {
	if (!n || !r) return;
	let i = pt({
		...r,
		width: n.width,
		height: n.height
	});
	t(e, n, i.x, i.y, i.width);
}
function gu(e, t, n, r) {
	let i = t.name === `unicode` ? `×` : `x`;
	return e.flatMap(({ x: e, y: t, edges: a }) => [...a].map((a) => {
		let o = a.relation?.label, s = a.source.slice(2) + ` to ` + a.target.slice(2);
		return `${i} (${t - r + 1},${e - n + 1}) ${s}${o ? ` (` + o + `)` : ``}`;
	}));
}
var _u = e({ ascii: () => bu });
function vu(e, t, n, r, i) {
	N(e, i, r), F(e, t, r);
	let a = ai(t), o = (t) => {
		let n = r.y + Math.round(t.y);
		t.anchor === `middle` ? (a(e, t.label, r.x + 1, n, r.width - 2), wr(e, t.label, r.x + 1, n, r.width - 2, {
			style: i,
			base: t.style
		})) : (t.label.lines.forEach((i, a) => R(e, r.x + t.x, n + a, K(t.label, a))), wr(e, t.label, r.x + t.x, n, r.width, {
			style: i,
			leftAligned: !0
		}));
	};
	n.annotation && o(n.annotation), o(n.name);
	for (let i of n.compartments) {
		wn(e, t, r, r.y + Math.round(i.top));
		for (let e of i.rows) o(e);
	}
}
function yu(e, t, n, r, i, a) {
	for (let o of [
		...n.boxes,
		...n.notes,
		...n.interfaces
	]) {
		let n = r.nodes.get(o.layoutId);
		if (!n) continue;
		let s = pt(n);
		o.kind === `class` ? vu(e, t, o, s, a?.(o.node)) : (o.kind === `note` && (N(e, void 0, s), F(e, t, s, { form: `rounded` })), wo(e, o.label, s, i));
	}
}
function bu(e, t, n) {
	let r = t.class ?? yl(e, n), i = V(n.config), a = new O(0, 0, n.styleCells, n.limits.maxLayoutWork), o = a.ownership, s = eu(e, n), c = ai(i), l = o ? (e, t, n, r, i) => {
		c(e, t, n, r, i), wr(e, t, n, r, i);
	} : c, u = r.groups.map((e) => ({
		id: e.layoutId,
		label: e.label
	})), d = yn(a, i, u, t, l), { routes: f, unresolved: p } = ra(r.graph, t);
	o && (o.owner = { role: `connector` });
	let { ends: m, crossings: h } = pu(a, i, r.edges, t, f);
	xt(a, i, d);
	let g = r.edges.flatMap((e) => e.label ? [{
		id: e.layoutId,
		label: e.label
	}] : []);
	gn(a, g, t, l), yu(a, i, r, t, l, o ? s : void 0), o && (o.owner = { role: `connector` }), mu(a, i, m);
	for (let e of r.edges) {
		let n = t.edges.get(e.layoutId);
		hu(a, l, e.startLabel, n?.startLabel), hu(a, l, e.endLabel, n?.endLabel);
	}
	let _ = wi(n.title, n, lu(e, r, n, s)), v = at(p, `relationships`);
	v && n.warn(v);
	let y = rr(a, _, n.config.ascii?.maxWidth, n), b = du(r.edges, i);
	if (h.length) {
		let e = mo(a), t = y.split(`
`).length - e.text.split(`
`).length;
		b.push(...gu(h, i, e.left, e.top - t));
	}
	if (n.styleCells && b.length) {
		let e = y.split(`
`).length + 1;
		b.forEach((t, r) => {
			let i = t.indexOf(` `);
			n.styleCells(0, e + r, i, { role: `connector` }), n.styleCells(i + 1, e + r, 1 / 0, { role: `label` });
		});
	}
	return b.length ? [
		y,
		``,
		...b
	].join(`
`) : y;
}
function xu(e, t = ``) {
	return e ? {
		text: e.lines.map((e) => e.map((e) => e.text).join(``)).join(` `),
		measured: e
	} : { text: t };
}
var Su = class {
	mark;
	canvas;
	constructor(e, t) {
		this.mark = e, this.canvas = new O(0, 0, void 0, t);
	}
	write(e, t, n, r, i, a) {
		let o = typeof n == `string` ? n : n.text;
		if (R(this.canvas, e, t, o), !this.mark) return;
		let s = {
			role: r,
			...i !== void 0 && { series: i },
			...a && { style: a }
		};
		this.mark(e, t, P(o), s), typeof n != `string` && n.measured && this.markInline(e, t, n.measured, s);
	}
	markInline(e, t, n, r) {
		let i = n.lines.flatMap((e, t) => [...t ? [{
			text: ` `,
			style: 0
		}] : [], ...e]), a = da(i), o = e;
		for (let [e, n] of i.entries()) {
			let i = a[e];
			this.markRun(o, t, i, n.style, r), o += i;
		}
	}
	markRun(e, t, n, r, i) {
		let a = (r & v.Bold) !== 0, o = (r & v.Italic) !== 0;
		this.mark?.(e, t, n, a || o ? {
			...i,
			style: {
				...i.style,
				...a && { bold: a },
				...o && { italic: o }
			}
		} : i);
	}
	label(e, t, n, r, i) {
		let a = {
			mark: this.mark,
			series: r,
			style: i ? { foreground: i } : void 0
		};
		return n.lines.forEach((r, i) => bn(this.canvas, e + (n.indents[i] ?? 0), t + i, r, a)), t + n.lines.length;
	}
	toString() {
		return this.canvas.toString();
	}
};
function Cu(e, t, n) {
	let r = Math.round(Math.max(0, Math.min(1, e)) * t);
	return r === 0 && e > 0 ? `.` : (n === `ascii` ? `#` : `█`).repeat(r);
}
var wu = class {
	ctx;
	ids = /* @__PURE__ */ new Set();
	dropped = !1;
	constructor(e) {
		this.ctx = e;
	}
	check(e, t) {
		let n = v.Mono | (this.ctx.styleCells ? v.Bold | v.Italic : 0);
		t?.lines.some((e) => e.some((e) => (e.style & ~n) !== 0)) && (e !== void 0 && this.ids.add(e), this.dropped = !0);
	}
	title(e) {
		let t = this.ctx.ast?.children?.filter((e) => e.type === `Title`), n = t?.[t.length - 1]?.id;
		this.check(n, e);
	}
	finish() {
		this.dropped && this.ctx.warn(it(`emphasis`, [...this.ids], `label formatting`));
	}
};
function Tu(e) {
	return e.charAt(0).toUpperCase() + e.slice(1);
}
const Eu = {
	complex: {
		model: `Probe → Sense → Respond`,
		practice: `Emergent Practices`
	},
	complicated: {
		model: `Sense → Analyse → Respond`,
		practice: `Good Practices`
	},
	clear: {
		model: `Sense → Categorise → Respond`,
		practice: `Best Practices`
	},
	chaotic: {
		model: `Act → Sense → Respond`,
		practice: `Novel Practices`
	},
	confusion: {
		model: ``,
		practice: `Disorder`
	}
};
var ed = e({ ascii: () => od });
function td(e, t, n, r) {
	let { maxWidth: i, charset: a } = M(n.config), o = i ? Math.max(1, Math.floor((i - 7) / 2)) : 1 / 0, s = new Map(e.domains.map((e) => [e.name, e]));
	return new Map(t.labels.map((e) => {
		let i = e.domain, c = s.get(i), l = [c?.ast], u = [e.text];
		for (let e of t.subtitles.filter((e) => e.domain === i)) {
			let r = e.text.lines.flat().map((e) => e.text).join(``), i = a === `ascii` ? r.replaceAll(`→`, `->`) : r;
			l.push(c?.ast), u.push(E(i, t.fonts.subtitle, o, n.measurer, {
				style: v.Italic,
				keepWords: !0
			}));
		}
		for (let e of c?.items ?? []) {
			let i = e.markdown ? e.label.slice(1, -1) : e.label, a = W(i, { markdown: e.markdown }, n), s = E(a.text, t.fonts.item, o, n.measurer, {
				...a,
				...n.inline && { inline: n.inline },
				keepWords: !0
			});
			r.check(e.ast, s), u.push(s), l.push(e.ast);
		}
		let d = u.reduce((e, t) => Math.max(e, t.width), 0) + 4, f = u.reduce((e, t) => e + Math.max(1, t.lines.length), 2);
		return [i, {
			name: i,
			ast: c?.ast,
			lineIds: l,
			lines: u,
			width: d,
			height: f
		}];
	}));
}
function nd(e, t, n) {
	let { canvas: r } = e, i = e.color(`cynefin` + Tu(t.name) + `Bg`, t.ast), a = e.color(`cynefinBoundaryColor`, t.ast), o = i ? { background: i } : {};
	if (r.ownership) {
		for (let e = n.y + 1; e < n.y + n.height - 1; e++) r.ownership.mark(n.x + 1, e, n.width - 2, {
			role: `fill`,
			style: o
		});
		r.ownership.owner = {
			role: `border`,
			...a && { style: { foreground: a } }
		};
	}
	F(r, e.glyph, n);
	let s = n.y + 1;
	for (let [i, a] of t.lines.entries()) {
		let c = n.x + Math.floor((n.width - a.width) / 2), l = e.color(i === 0 ? `cynefinLabelColor` : `cynefinTextColor`, t.lineIds[i]);
		s += I(r, a, c, s, void 0, {
			...o,
			...l && { foreground: l }
		});
	}
}
function rd(e, t, n, r, i) {
	let a = Math.max(t.height, n.height);
	return nd(e, t, {
		x: 0,
		y: i,
		width: r,
		height: a
	}), nd(e, n, {
		x: r - 1,
		y: i,
		width: r,
		height: a
	}), i + a - 1;
}
function id(e, t, n, r) {
	let i = r, a = e.glyph.name === `ascii` ? ` -> ` : ` → `;
	t.transitions.forEach((t, r) => {
		let o = e.color(`cynefinArrowColor`, t.ast), s = Tu(t.from), c = Tu(t.to);
		L(e.canvas, 0, i, s, { role: `label` }), L(e.canvas, s.length, i, a, {
			role: `connector`,
			...o && { style: { foreground: o } }
		}), L(e.canvas, s.length + P(a), i, c, { role: `label` });
		let l = n.transitions[r]?.label;
		l ? i += I(e.canvas, l.text, P(s + a + c) + 2, i) : i++;
	});
}
function ad(e, t, n, r, i, a) {
	let o = (e, t) => Math.max(n.get(e).height, n.get(t).height), s = (t.title?.text.lines.length ?? 0) + o(`complex`, `complicated`) + n.get(`confusion`).height + o(`chaotic`, `clear`) - 2, c = Math.max(2 * r - 1, t.title?.text.width ?? 0);
	e.transitions.forEach((e, n) => {
		let r = t.transitions[n]?.label?.text, a = Tu(e.from).length + (i.name === `ascii` ? 4 : 3) + Tu(e.to).length;
		c = Math.max(c, a + (r ? 2 + r.width : 0)), s += r?.lines.length ?? 1;
	}), _t(c * s, a);
}
function od(e, t, n) {
	vo(e, n);
	let r = new Ee(n), i = {
		canvas: new O(0, 0, n.styleCells, n.limits.maxLayoutWork),
		glyph: V(n.config),
		color: (e, t) => r.theme(e, t, `cynefin`)
	}, a = new wu(n);
	a.title(t.title?.text);
	let o = td(e, t, n, a), s = o.get(`confusion`), c = Math.max(...t.quadrants.map((e) => o.get(e.name).width), Math.ceil((s.width + 1) / 2));
	ad(e, t, o, c, i.glyph, n.limits.maxLayoutWork);
	let l = t.title ? I(i.canvas, t.title.text, 0, 0) : 0, u = rd(i, o.get(`complex`), o.get(`complicated`), c, l);
	nd(i, s, {
		x: Math.floor((2 * c - 1 - s.width) / 2),
		y: u,
		width: s.width,
		height: s.height
	}), u += s.height - 1, u = rd(i, o.get(`chaotic`), o.get(`clear`), c, u), id(i, e, t, u + 1);
	for (let e of t.transitions) a.check(e.ast, e.label?.text);
	return a.finish(), r.finish(), i.canvas.ownership?.finish(0, 0, []), i.canvas.toString();
}
const sd = {
	useMaxWidth: !0,
	theme: `default`,
	markdownAlwaysOn: !0,
	titleTopMargin: 25,
	diagramPadding: 20,
	layoutDirection: `TB`,
	minEntityWidth: 100,
	minEntityHeight: 75,
	entityPadding: 15,
	wrappingWidth: 120,
	nodeSpacing: 140,
	rankSpacing: 80,
	stroke: `gray`,
	fill: `honeydew`,
	fontSize: 12
}, cd = Object.freeze({
	half: 9,
	bar: 9,
	bar2: 15,
	barMany: 24,
	toe: 18,
	circleR: 6,
	circleOne: 21,
	circleManyMax: 30
});
function ld(e) {
	if (e.grid !== void 0) return {
		reach: 2,
		span: e.grid
	};
	let t = cd;
	return {
		reach: Math.max(t.barMany, t.circleOne + t.circleR, t.circleManyMax + t.circleR),
		span: 2 * t.half
	};
}
function ud(e) {
	let t = e.engine;
	if (e.grid !== void 0) return t;
	let n = ld(e);
	return {
		...t,
		loop: Math.max(t.loop, n.reach + t.loopGap),
		portPitch: Math.max(t.portPitch, n.span + t.minPitch)
	};
}
function dd(e, t, n) {
	let r = t(n), i = r === void 0 || r === sd[n];
	return e.grid === void 0 ? i && n === `nodeSpacing` ? 40 : r : i ? void 0 : r;
}
const fd = (e) => vc(e, mc), pd = { markdown: !0 };
function md(e, t) {
	let n = t.units ?? D, { measurer: r, theme: i } = t, a = {
		family: i.value(`fontFamily`),
		size: i.number(`fontSize`),
		weight: 400
	}, o = Et(`er`, `ER_CONFIG_IGNORED`, t.config.er ?? {}, n.grid === void 0 ? {
		...sd,
		nodeSpacing: 40
	} : sd, (e) => t.warn(e)), s = {
		font: a,
		pad: function(e, t) {
			let n = e.grid === void 0 ? t(`entityPadding`) : void 0;
			return n === void 0 ? e.builder.nodePad : {
				x: T(e, n, `x`),
				y: T(e, n, `y`)
			};
		}(n, o),
		rule: +(n.id === `cell`),
		nameWrap: function(e, t) {
			let n = sd.wrappingWidth, r = t(`wrappingWidth`) ?? n;
			return e.grid === void 0 ? r ?? 1 / 0 : r === void 0 || r === n ? e.builder.wrapWidth : T(e, r, `x`);
		}(n, o),
		label: (e, n, i, a = 0, o = {}) => {
			let s = o.markdown ? W(e.slice(1, -1), pd, t) : W(e, void 0, t);
			return E(s.text, n, i, r, {
				...s,
				style: a,
				inline: t.inline,
				keepWords: o.keepWords ?? !1,
				role: o.role ?? `node`
			});
		},
		styleOf: Sa(new Map(e.classes.map((e) => [e.name, e.styles])), (e) => t.warn(e))
	}, c = dd(n, o, `minEntityWidth`), l = hd(e), u = e.entities.map((e, t) => _d(e, t, l.parentOf.get(e.id), s, c === void 0 ? 0 : T(n, c, `x`))), d = e.subgraphs.map((e) => {
		let t = s.styleOf(e.classes, e.styles), [n, r] = io(t, s.font), i = l.parentOf.get(e.id);
		return {
			id: e.id,
			subgraph: e,
			label: s.label(e.title, n, 1 / 0, r, {
				markdown: e.titleMarkdown,
				role: `group`
			}),
			style: t,
			...i === void 0 ? {} : { parent: i },
			depth: l.depthOf(e.id)
		};
	});
	d.sort((e, t) => e.depth - t.depth);
	let f = n.builder.edgeWrap, p = [];
	for (let t of e.relationships) {
		let e = l.endOf(t.from.name), n = l.endOf(t.to.name);
		e !== void 0 && n !== void 0 && p.push({
			id: t.id,
			relationship: t,
			source: e,
			target: n,
			label: s.label(t.label, s.font, f, 0, {
				markdown: t.labelMarkdown,
				role: `edge`
			})
		});
	}
	let m = new Map(e.subgraphs.map((e) => [e.id, e.name]));
	return {
		graph: fc(So(vd(e, {
			entities: u,
			groups: d,
			edges: p
		}, t, o), t.config, (e) => t.warn(e), (e) => [`n:${e}`]), t.config, (e) => e.startsWith(`n:`) ? e.slice(2) : m.get(e)),
		entities: u,
		edges: p,
		groups: d,
		pad: s.pad
	};
}
function hd(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.entities) t.set(n.name, n.id);
	let n = /* @__PURE__ */ new Map();
	for (let t of e.subgraphs) {
		let e = n.get(t.name);
		e || n.set(t.name, e = []), e.push(t.id);
	}
	let r = /* @__PURE__ */ new Map(), i = (e, t) => {
		let n = /* @__PURE__ */ new Set();
		for (let i = t; i !== void 0 && !n.has(i); i = r.get(i)) {
			if (i === e) return !0;
			n.add(i);
		}
		return !1;
	};
	for (let a of e.subgraphs) for (let e of a.members) {
		let o = t.get(e);
		if (o !== void 0) r.has(o) || r.set(o, a.id);
		else for (let t of n.get(e) ?? []) !r.has(t) && !i(t, a.id) && r.set(t, a.id);
	}
	let a = /* @__PURE__ */ new Map(), o = (e) => {
		let t = a.get(e);
		if (t === void 0) {
			let n = r.get(e);
			t = n === void 0 ? 0 : o(n) + 1, a.set(e, t);
		}
		return t;
	};
	return {
		parentOf: r,
		depthOf: o,
		endOf: (e) => t.get(e) ?? n.get(e)?.at(-1)
	};
}
function gd(e, t, n) {
	let r = [], i = t;
	for (let t of e) t > 0 && (i += n), r.push({
		at: i,
		size: t
	}), i += t;
	return r;
}
function _d(e, t, n, r, i) {
	let a = [`default`, ...e.classes], o = r.styleOf(a, e.styles), [s, c] = io(o, r.font), l = e.attributes.length === 0 ? r.nameWrap : 1 / 0, u = e.alias ? r.label(e.alias, s, l, c, {
		markdown: e.aliasMarkdown,
		keepWords: !0
	}) : r.label(e.name, s, l, c, {
		markdown: e.nameMarkdown,
		keepWords: !0
	}), { pad: d, rule: f } = r, p = {
		id: e.id,
		entity: e,
		label: u,
		style: o,
		classes: a,
		...n === void 0 ? {} : { parent: n },
		order: t,
		rule: f
	}, m = u.height + 2 * d.y;
	if (e.attributes.length === 0) return {
		...p,
		width: Math.max(u.width + 2 * (d.x + f), i),
		height: m + 2 * f,
		header: {
			at: f,
			size: m
		},
		columns: [],
		rows: []
	};
	let h = e.attributes.map((e) => [
		r.label(fd(e.type), s, 1 / 0, c),
		r.label(e.name, s, 1 / 0, c),
		r.label(e.keys.join(`,`), s, 1 / 0, c),
		r.label(e.comment, s, 1 / 0, c, { markdown: e.commentMarkdown })
	]), g = [
		0,
		1,
		2,
		3
	].map((e) => {
		let t = 0;
		for (let n of h) t = Math.max(t, n[e].width);
		return e < 2 || t > 0 ? t + 2 * d.x : 0;
	}), _ = g.filter((e) => e > 0).length, v = g.reduce((e, t) => e + t, 0) + (_ - 1) * f, y = u.width + 2 * d.x - v;
	if (y > 0) {
		let e = f > 0 ? Math.floor(y / _) : y / _, t = y, n = 0;
		for (let r = 0; r < g.length; r++) g[r] !== 0 && (g[r] += e, t -= e, n = r);
		g[n] += t;
	}
	let b = g.reduce((e, t) => e + t, 0) + (_ + 1) * f, x = {
		at: f,
		size: m
	}, S = gd(g, 0, f), C = x.at + x.size + f, w = e.attributes.map((e, t) => {
		let n = h[t], r = 0;
		for (let e of n) r = Math.max(r, e.height);
		let i = {
			at: C,
			size: r + 2 * d.y
		};
		return C += i.size, {
			attribute: e,
			band: i,
			cells: n
		};
	});
	return {
		...p,
		width: b,
		height: C + f,
		header: x,
		columns: S,
		rows: w
	};
}
function vd(e, { entities: t, groups: n, edges: r }, i, a) {
	let o = i.units ?? D, s = o.builder, c = (e, t, n, r) => e === void 0 ? t : T(o, e, n, r), l = o.grid === void 0 ? 0 : 6, u = dr(o, e.direction, (e) => dd(o, a, e), l), d = o.grid === void 0 ? mr(i.config, {
		type: `er`,
		bottom: !0
	}, (e) => i.warn(e)) : () => void 0, f = {
		direction: e.direction,
		nodes: t.map((e) => {
			let t = {
				id: e.id,
				width: e.width,
				height: e.height,
				shape: `erBox`
			};
			return e.parent !== void 0 && (t.parent = e.parent), t;
		}),
		groups: n.map((e) => {
			let t = pr(s, e.label.height > 0), n = so({
				id: e.id,
				padding: t
			}, e.label, d);
			return e.parent !== void 0 && (n.parent = e.parent), e.subgraph.direction && (n.direction = e.subgraph.direction), n;
		}),
		edges: r.map((e) => ({
			...Tr(s, e.id, e.source, e.target, e.label),
			heads: {
				source: !0,
				target: !0
			}
		})),
		...u,
		diagramPadding: o.grid === void 0 ? c(a(`diagramPadding`), s.diagramPadding, `x`, 0) : s.diagramPadding,
		routing: `stepped`,
		headRoom: s.headRoom,
		metrics: ud(o)
	};
	return o.grid !== void 0 && (f.grid = o.grid), f;
}
function yd(e, t) {
	let n = md(e, t);
	return {
		...(t.layout ?? oe)(n.graph),
		er: n
	};
}
function bd(e, t, n, r, i, a) {
	let o = mt(r);
	if (o.length === 0) return;
	let s = n.relationship.identifying ? void 0 : t.dotted, c = o.length - 1, l = {
		source: k[i.source],
		target: k[i.target]
	};
	xn(e, t, o, l.source, l.target, { dotted: s });
	let u = (e, t) => o[e + 2 * t] ? o[e + t] : void 0, d = (e, t, n, r, i) => {
		let a = u(e, t);
		return {
			at: r,
			cell: o[e],
			into: n,
			cardinality: i,
			...a ? { before: a } : {}
		};
	}, { from: f, to: p } = n.relationship;
	a.push(d(0, 1, l.source, n.source, f.cardinality)), a.push(d(c, -1, l.target, n.target, p.cardinality));
}
function xd(e, t) {
	let n = e.cardinality, r = t.into === 3 || t.into === 1 ? n.bar.h : n.bar.v, i = ma(n.many, t.into);
	switch (t.cardinality) {
		case `onlyOne`: return [r, r];
		case `zeroOrOne`: return [r, n.ring];
		case `oneOrMore`: return [i, r];
		case `zeroOrMore`: return [i, n.ring];
		case `mdParent`: return [n.parent, void 0];
	}
}
function Sd(e, t, n, r, i, a) {
	N(e, n.style, r), F(e, t, r);
	let o = r.y + r.height - 1, s = r.width - 2;
	if (n.columns.length === 0) {
		wo(e, n.label, r, a, n.style);
		return;
	}
	a(e, n.label, r.x + 1, r.y + n.header.at, s, n.style);
	let c = r.y + n.header.at + n.header.size;
	wn(e, t, r, c), n.columns.forEach((n, i) => {
		if (i === 0 || n.size === 0) return;
		let a = r.x + n.at - 1;
		for (let n = c; n <= o; n++) {
			let r = (n > c ? j(0, 1) : 0) | (n < o ? j(2, 1) : 0);
			e.draw(a, n, B(r, t));
		}
	});
	for (let t of n.rows) t.cells.forEach((a, o) => {
		let s = n.columns[o];
		s.size !== 0 && (a.lines.forEach((n, o) => R(e, r.x + s.at + i, r.y + t.band.at + o, K(a, o))), wr(e, a, r.x + s.at + i, r.y + t.band.at, s.size, {
			style: n.style,
			leftAligned: !0
		}));
	});
}
function Cd(e, t, n, r) {
	e.ownership && (e.ownership.owner = { role: `connector` });
	for (let i of r) {
		let r = pi(n, i);
		r || no(e, t.tee, t.name === `unicode`, i);
		let [a, o] = xd(t, r ? {
			...i,
			into: hi(i.into)
		} : i);
		e.set(i.cell.x, i.cell.y, a), o && i.before && e.set(i.before.x, i.before.y, o);
	}
}
function wd(e, t, n, r, i) {
	let a = new O(0, 0, i.ctx?.styleCells), o = a.ownership ? Ea(To, !0) : To, s = Ta(a, r, e.groups, t, o);
	a.ownership && (a.ownership.owner = { role: `connector` });
	let c = [];
	for (let i of e.edges) {
		let e = t.edges.get(i.id), o = n.get(i.id);
		e && o && bd(a, r, i, o, e.ports, c);
	}
	xt(a, r, s), gn(a, e.edges, t, o);
	for (let n of e.entities) {
		let e = t.nodes.get(n.id);
		e && Sd(a, r, n, pt(e), i.pad, o);
	}
	return Cd(a, r, t, c), rr(a, i.title, i.maxWidth, i.ctx);
}
const Td = {
	style: `colours and styles (style, classDef, class)`,
	accessibility: `accTitle and accDescr`
}, Ed = {
	style: [
		`Style`,
		`ClassDef`,
		`Class`
	],
	accessibility: [`AccTitle`, `AccDescr`]
};
function ef(e, t, n, r = !1) {
	let i = En(Td, r ? {
		...Ed,
		style: []
	} : Ed), a = [], o = r ? vi : wa;
	for (let e of [...t.groups, ...t.entities]) {
		if (!o(e.style, !1)) continue;
		i.add(`style`, e.id);
		let t = `entity` in e ? e.entity : e.subgraph;
		a.push({
			id: t.name,
			classes: [`default`, ...t.classes]
		});
	}
	if (r) for (let e of Ca(a, !1, n)) i.add(`style`, e);
	return (e.accTitle || e.accDescr) && i.add(`accessibility`), i.warnings(n);
}
var tf = e({
	ascii: () => af,
	layoutAscii: () => rf
});
const nf = (e) => V(e.config);
function rf(e, t) {
	let { padding: n } = M(t.config);
	return yd(e, {
		...t,
		measurer: ft,
		units: y(n)
	});
}
function af(e, t, n) {
	let r = t.er?.graph.grid === void 0, i = r ? rf(e, n) : t, a = i.er, o = !r && n.units?.id === `cell` ? n.units : y(M(n.config).padding), s = nf(n), { routes: c, unresolved: l } = ra(a.graph, i), u = ef(e, a, n.ast, !!n.styleCells), d = wi(n.title, n, u), f = at(l, `relationships`);
	f && n.warn(f);
	let p = n.config.ascii?.maxWidth;
	return wd(a, i, c, s, {
		title: d,
		ctx: n,
		pad: o.builder.nodePad.x,
		...p === void 0 ? {} : { maxWidth: p }
	});
}
var of = e({ ascii: () => pf });
const sf = (e) => e.lines.map((t, n) => ` `.repeat(e.indents[n] ?? 0) + t.map((e) => e.text).join(``));
function cf(e) {
	let t = [];
	return {
		rails: e.map((e, n) => {
			if (e < 0) return -1;
			let r = t.findIndex((e) => e < n), i = r < 0 ? t.length : r;
			return t[i] = e, i;
		}),
		count: t.length
	};
}
const lf = {
	ui: `emUi`,
	cmd: `emCommand`,
	evt: `emEvent`,
	pcr: `emProcessor`,
	rmo: `emReadModel`
};
function uf(e, t, n, r) {
	return {
		role: e,
		series: t,
		...n || r ? { style: {
			...n && { foreground: n },
			...r && { background: r }
		} } : {}
	};
}
function df(e, t, n, r, i) {
	for (let { y: a, height: o, labels: s, lane: c, kind: l, ast: u } of t) {
		let t = Math.max(...s.map(P)) + 4, d = i.theme(lf[l] + `Fill`, u), f = i.theme(lf[l] + `Stroke`, u), p = i.theme(`emTextColor`, u);
		if (e.ownership) {
			let r = uf(`fill`, c, void 0, d);
			for (let i = a + 1; i < a + o - 1; i++) e.ownership.mark(n + 1, i, t - 2, r);
			e.ownership.owner = uf(`border`, c, f);
		}
		F(e, r, {
			x: n,
			y: a,
			width: t,
			height: o
		}), e.ownership && (e.ownership.owner = uf(`label`, c, p, d)), s.forEach((t, r) => R(e, n + 2, a + 1 + r, t));
	}
}
function ff(e, t, n, r, i, a) {
	let o = i.name === `ascii` ? `#` : `╪`, s = a === `inferred` ? i.dotted.h : i.solid.h;
	for (let a = t + 1; a < n; a++) e.set(a, r, e.get(a, r) === i.solid.v ? o : s);
	e.set(n, r, i.tee.left), a !== `out` && e.set(n - 1, r, i.head.right);
}
function pf(e, t, n) {
	vo(e, n);
	let r = V(n.config), { maxWidth: i, padding: a } = M(n.config), o = e.frames.map(() => []), s = e.frames.map(() => -1);
	t.relations.forEach((e, t) => {
		o[e.target].push(t), s[e.source] = Math.max(s[e.source], e.target);
	});
	let { rails: c, count: l } = cf(s), u = i === void 0 && a === `roomy` ? 3 : 2, d = l ? l * u + 1 : 0, f = 0, p = 0, m = t.boxes.map((n) => {
		let r = e.frames[n.frame], i = [
			r.id + ` ` + r.keyword + ` ` + r.name,
			...sf(t.lanes[n.lane].label.text),
			...n.data ? sf(n.data.text) : []
		];
		p = Math.max(p, ...i.map(P));
		let a = Math.max(i.length, 1 + o[n.frame].length) + 2, s = {
			y: f,
			height: a,
			labels: i,
			kind: n.kind,
			lane: n.lane,
			ast: r.astId
		};
		return f += a + 1, s;
	});
	_t((d + p + 4) * Math.max(0, f - 1), n.limits.maxLayoutWork);
	let h = new O(0, 0, n.styleCells, n.limits.maxLayoutWork), g = new Ee(n), _;
	df(h, m, d, r, g);
	for (let e of t.relations) _ = g.theme(`emRelationStroke`, e.astId);
	g.finish(), h.ownership && (h.ownership.owner = {
		role: `connector`,
		..._ && { style: { foreground: _ } }
	});
	let v = /* @__PURE__ */ new Map();
	o.forEach((e, t) => e.forEach((e, n) => v.set(e, m[t].y + 2 + n)));
	let y = /* @__PURE__ */ new Map();
	t.relations.forEach((e, t) => y.set(e.source, Math.max(y.get(e.source) ?? 0, v.get(t))));
	for (let [e, t] of y) {
		let n = c[e] * u;
		for (let i = m[e].y + 2; i < t; i++) h.set(n, i, r.solid.v);
	}
	for (let [e] of y) {
		let t = c[e] * u, n = m[e].y + 1;
		h.set(t, n, r.solid.tl), ff(h, t, d, n, r, `out`);
	}
	return t.relations.forEach((e, t) => {
		let n = v.get(t), i = c[e.source] * u;
		h.set(i, n, n === y.get(e.source) ? r.solid.bl : r.tee.right), ff(h, i, d, n, r, e.inferred ? `inferred` : `in`);
	}), rr(h, n.title, i, n);
}
function mf(e, t) {
	return (e.swimlane ? t.swimlane?.curve : void 0) ?? t.flowchart?.curve;
}
const hf = .8, gf = 16 * hf, _f = .65, vf = (e) => e.toUpperCase(), yf = (e, t) => 20.4 + e.width + t * _f;
function bf(e, t, n) {
	return {
		width: Math.max(e.width, yf(t, n)) + 32,
		height: e.height + 12 + 16 + Math.max(gf, t.height)
	};
}
function xf(e, t, n) {
	return {
		width: Math.max(e.width, t.width) + 2 * (n.x + 1),
		height: e.rows + 2 + 2 * (n.y + 1)
	};
}
function Sf(e, t, n, r, i, a) {
	let { width: o, height: s } = t, c = -o / 2, l = -s / 2, { mark: u } = a, d = {
		fill: `none`,
		stroke: u
	};
	e.outline(`node`, `rect`, {
		x: c,
		y: l,
		width: o,
		height: s,
		rx: 2,
		...a.frame
	});
	for (let [t, n] of [
		[1, 1],
		[-1, 1],
		[1, -1],
		[-1, -1]
	]) {
		let r = -t * (o / 2 - 4), i = -n * (s / 2 - 4), a = f().moveTo(r, i + n * 9).lineTo(r, i).lineTo(r + t * 9, i).done();
		e.outline(`mark`, `path`, {
			class: `corner`,
			d: a,
			...d,
			"stroke-width": 1.6
		});
	}
	let p = l + n.height + 12;
	e.label(n, 0, l + 6 + n.height / 2, a.title), e.outline(`divider`, `line`, {
		class: `divider`,
		x1: c + 16,
		y1: p,
		x2: -c - 16,
		y2: p,
		stroke: u,
		"stroke-width": 1,
		"stroke-opacity": .55
	});
	let m = Math.max(gf, r.height), h = p + 8 + m / 2, g = -yf(r, i) / 2;
	Cf(e, g, h - gf / 2, a);
	let _ = _f;
	e.label(r, g + 14.4 + 6 + (r.width + i * _) / 2, h, {
		fill: a.muted,
		"font-size": 10,
		"letter-spacing": _
	});
}
function Cf(e, t, n, r) {
	let i = hf, a = {
		fill: `none`,
		stroke: r.mark,
		"stroke-width": 1.1 * i
	};
	e.open(`g`, {
		class: `diagram-icon`,
		transform: h(t, n)
	}), e.outline(`mark`, `rect`, {
		x: .5 * i,
		y: .5 * i,
		width: 17 * i,
		height: 15 * i,
		rx: i,
		...a
	});
	for (let [t, n] of [[3, 4], [10.5, 8.8]]) e.outline(`mark`, `rect`, {
		x: t * i,
		y: n * i,
		width: 4.5 * i,
		height: 3.2 * i,
		fill: r.ink,
		stroke: `none`
	});
	let o = f().moveTo(7.5 * i, 5.6 * i).lineTo(12.75 * i, 5.6 * i).lineTo(12.75 * i, 8.8 * i).done();
	e.outline(`mark`, `path`, {
		d: o,
		...a
	}), e.close();
}
const wf = {
	width: 120,
	height: 60
}, Tf = /^\s*(\d+(?:\.\d+)?)(?:px)?\s*$/i;
function Ef(e) {
	if (typeof e == `number`) return Number.isFinite(e) ? e : 0;
	let t = typeof e == `string` ? Tf.exec(e) : null;
	return t ? Number(t[1]) : 0;
}
const ep = (e) => e > 0 ? e + 12 : 0;
function tp(e, t) {
	let { width: n, height: r } = e ?? wf, i = ep(t.height);
	return {
		width: Math.max(n, t.width) + 16,
		height: i > 0 ? i + r + 8 : r + 16
	};
}
function np(e, t, n, r, i, a) {
	let { width: o, height: s } = t, c = -s / 2;
	e.outline(`node`, `rect`, {
		x: -o / 2,
		y: c,
		width: o,
		height: s,
		...i
	});
	let l = ep(n), u = c + (l > 0 ? l : 8), d = o - 16, f = s / 2 - 8 - u, p = Math.max(0, Ef(i.rx) - 8);
	return a !== void 0 && d > 0 && f > 0 && e.leaf(`rect`, {
		class: `embed-panel`,
		x: -o / 2 + 8,
		y: u,
		width: d,
		height: f,
		rx: p > 0 ? p : void 0,
		fill: a,
		stroke: `none`
	}), r && (e.open(`g`, {
		class: `embedded`,
		transform: h(-r.width / 2, u)
	}), e.embed(r.svg), e.close()), c + l / 2;
}
function rp(e, t, n) {
	let r = t.width > 0 ? t.rows + 1 : 0, i = r + e.rows + 2 * (n.y + 1);
	return {
		w: Math.max(e.columns, t.width) + 2 * (n.x + 1),
		h: r > 0 ? Math.max(i, 2 * r + 3) : i
	};
}
function ip(e, t) {
	return {
		font: e.font(),
		fontSize: e.length(`fontSize`),
		fill: e.color(`mainBkg`),
		stroke: e.outline(`nodeBorder`),
		plainStroke: e.gradient() && t() ? e.color(`nodeBorder`) : void 0,
		text: e.color(`nodeTextColor`),
		strokeWidth: e.length(`strokeWidth`),
		line: e.color(`lineColor`),
		arrow: e.color(`arrowheadColor`),
		shadow: e.value(`dropShadow`) === `none` ? void 0 : e.filter(`dropShadow`)
	};
}
function ap(e, t, n) {
	return e.plainStroke && t.stroke === e.stroke && n ? {
		...t,
		stroke: e.plainStroke
	} : t;
}
const op = (e, t) => e !== void 0 && e > 0 && e <= 4e3 ? e : t;
function sp(e, t) {
	let n = op(e.assetHeight, e.img ? 80 : 48);
	return cp(e) ? (e.form === `circle` ? n * Math.SQRT2 : n) + t / 2 : n;
}
const cp = (e) => !e.img && (e.form === `circle` || e.form === `square` || e.form === `rounded`);
function lp(e, t, n, r) {
	let i = op(e.assetWidth, e.img ? 80 : 48), a = sp(e, r), o = cp(e) ? 8 : 6, s = e.pos === `t`;
	return {
		w: Math.max(i, cp(e) ? a : 0, t + 8),
		h: a + (n > 0 ? n + o : 0),
		dy: n > 0 ? (s ? -1 : 1) * (a + o) / 2 : 0
	};
}
function up(e, t) {
	return e.label.height === 0 ? -t / 2 : e.vertex?.pos === `t` ? e.h / 2 - t : -e.h / 2;
}
function dp(e, t, n, r, i, a) {
	let o = t.vertex, s = op(o.assetHeight, 48), c = sp(o, a), l = up(t, c), u = i.icon?.(o.icon, s, {
		paint: r,
		pending: !0
	});
	u ?? function(e, t) {
		let n = e.inline?.warn ?? ((t) => e.warn(t));
		e.icon ? t === void 0 && n({
			code: `ICON_NOT_RENDERED`,
			message: `Icons not rendered: no icons extension has a glyph for an icon shape, which draws its frame alone, or nothing without a form.`
		}) : n({
			code: `ICON_NOT_RENDERED`,
			message: `Icons are not rendered without an icons extension: icon shapes draw their frame alone, or nothing without a form.`
		}), n({
			code: `ICON_UNAVAILABLE`,
			message: `ICON_UNAVAILABLE is deprecated and goes in the next alpha: read ICON_NOT_RENDERED.`
		});
	}(i, u);
	let d = u === `pending` ? void 0 : u, f = d ? {
		...n,
		stroke: n.fill
	} : n;
	o.form === `circle` ? e.outline(`node`, `circle`, {
		cy: l + c / 2,
		r: c / 2,
		...f
	}) : cp(o) && e.outline(`node`, `rect`, {
		x: -c / 2,
		y: l,
		width: c,
		height: c,
		rx: o.form === `rounded` ? 5 : void 0,
		...f
	}), d && (e.open(`g`, { transform: h(-s / 2, l + (c - s) / 2) }), g(e, d), e.close());
}
function fp(e, t, n, r) {
	let i = e.vertex;
	if (!cp(i)) return 0;
	let a = sp(i, r), o = a / 2, s = up(e, a) + o, c = e.h / 2, l = function(e, t, n) {
		if (e.label.height !== 0) return e.vertex?.pos === `t` ? [-e.h / 2, t] : [n, e.h / 2];
	}(e, s - o, s + o), u = (e) => {
		if (!(Math.abs(e) > o)) return i.form === `circle` ? Math.sqrt(o * o - e * e) : o;
	};
	if (t & 1) {
		let t = u(n - s), r = l !== void 0 && n >= l[0] && n <= l[1];
		return t === void 0 || r ? 0 : e.w / 2 - t;
	}
	let d = u(n), f = [...d === void 0 ? [] : [s - d, s + d], ...l ?? []];
	return f.length === 0 ? 0 : t === 0 ? Math.min(...f) + c : c - Math.max(...f);
}
function pp(e) {
	return {
		gap: e.number(`arrowheadGap`),
		length: e.number(`arrowheadLength`),
		width: e.number(`arrowheadWidth`),
		circleSize: e.number(`circleArrowheadSize`),
		circleGap: e.number(`circleArrowheadGap`),
		crossSize: e.number(`crossArrowheadSize`),
		crossGap: e.number(`crossArrowheadGap`),
		crossStrokeWidth: e.number(`crossArrowheadStrokeWidth`)
	};
}
function mp(e, t) {
	return e === `arrow_point` ? gp(t.gap, t.length) : e === `arrow_circle` ? t.circleGap + t.circleSize / 2 : e === `arrow_cross` ? t.crossGap + t.crossSize / 2 : 0;
}
function hp(e, t) {
	if (e === `arrow_point`) return {
		back: t.gap + t.length,
		side: t.width / 2
	};
	if (e === `arrow_circle`) return {
		back: t.circleGap + t.circleSize,
		side: t.circleSize / 2
	};
	if (e === `arrow_cross`) {
		let e = t.crossSize / 2 + t.crossStrokeWidth / 2;
		return {
			back: t.crossGap + t.crossSize / 2 + e,
			side: e
		};
	}
	return {
		back: 0,
		side: 0
	};
}
const gp = (e, t) => e + Math.max(0, t - 1);
function _p(e, t, { x: n, y: r, dx: i, dy: a }, o, s, c = !1) {
	if (t === `arrow_point`) {
		let t = n - i * s.gap, c = r - a * s.gap, l = t - i * s.length, u = c - a * s.length, d = -a * (s.width / 2), f = i * (s.width / 2), p = e.path().moveTo(t, c).lineTo(l + d, u + f).lineTo(l - d, u - f).close().done();
		e.leaf(`path`, {
			class: `marker`,
			d: p,
			fill: o.fill,
			opacity: o.opacity,
			"fill-opacity": o[`fill-opacity`],
			stroke: `none`
		});
	} else if (t === `arrow_circle`) {
		let t = s.circleSize / 2, c = s.circleGap + t;
		e.leaf(`circle`, {
			class: `marker`,
			cx: n - i * c,
			cy: r - a * c,
			r: t,
			...o,
			stroke: `none`
		});
	} else if (t === `arrow_cross`) {
		let t = s.crossSize / 2, l = n - i * (s.crossGap + t), u = r - a * (s.crossGap + t), d = (i - a) * t, f = (a + i) * t, p = (i + a) * t, m = (a - i) * t, h = e.path().moveTo(l - d, u - f).lineTo(l + d, u + f).moveTo(l - p, u - m).lineTo(l + p, u + m).done();
		e.leaf(`path`, c ? {
			class: `marker`,
			d: h,
			stroke: o.fill,
			"stroke-width": s.crossStrokeWidth,
			opacity: o.opacity,
			"stroke-opacity": o[`fill-opacity`]
		} : {
			class: `marker`,
			d: h,
			stroke: o.fill,
			"stroke-width": s.crossStrokeWidth
		});
	}
}
const vp = [
	14,
	24,
	34,
	44
], yp = .01, bp = [
	.25,
	.35,
	.15,
	.65,
	.75,
	.5,
	.85,
	.1,
	.9
], xp = /[MLCQAZ][^MLCQAZ]*/g, Sp = /-?\d+(?:\.\d+)?(?:e[-+]?\d+)?/g;
function Cp(e) {
	let t = 0;
	for (let n of e.edges) typeof n.step == `number` && Number.isSafeInteger(n.step) && n.step > t && (t = n.step);
	return t;
}
function wp(e, t, n) {
	let r = Math.max(t, e), i = r * n, a = Number.isFinite(i) && i > 0 ? i : r;
	if (r === 1) return { dur: a };
	let o = (e - 1) / r, s = e / r;
	return e === 1 ? {
		dur: a,
		motion: {
			keyPoints: [
				0,
				1,
				1
			],
			keyTimes: [
				0,
				s,
				1
			]
		},
		opacity: {
			values: [1, 0],
			keyTimes: [0, s]
		}
	} : e === r ? {
		dur: a,
		motion: {
			keyPoints: [
				0,
				0,
				1
			],
			keyTimes: [
				0,
				o,
				1
			]
		},
		opacity: {
			values: [0, 1],
			keyTimes: [0, o]
		}
	} : {
		dur: a,
		motion: {
			keyPoints: [
				0,
				0,
				1,
				1
			],
			keyTimes: [
				0,
				o,
				s,
				1
			]
		},
		opacity: {
			values: [
				0,
				1,
				0
			],
			keyTimes: [
				0,
				o,
				s
			]
		}
	};
}
function Tp(e, t) {
	let n = t.match(xp) ?? [], r = 0, i = 0, a = e.path();
	for (let e = 0; e < n.length; e++) {
		let t = n[e], o = t[0], s = (t.slice(1).match(Sp) ?? []).map(Number);
		e === 0 && s.length >= 2 && (r = s[0], i = s[1]), o === `M` ? a.moveTo(s[0] - r, s[1] - i) : o === `L` ? a.lineTo(s[0] - r, s[1] - i) : o === `C` ? a.curveTo(s[0] - r, s[1] - i, s[2] - r, s[3] - i, s[4] - r, s[5] - i) : o === `Q` ? a.quadTo(s[0] - r, s[1] - i, s[2] - r, s[3] - i) : o === `A` ? a.arcTo(s[0], s[1], s[2], s[3] !== 0, s[4] !== 0, s[5] - r, s[6] - i) : o === `Z` && a.close();
	}
	return {
		x0: r,
		y0: i,
		path: a.done()
	};
}
function Ep(e) {
	if (typeof e == `number`) return Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : void 0;
	if (typeof e != `string`) return;
	let t = e.trim(), n = t.endsWith(`%`) ? Number(t.slice(0, -1)) / 100 : Number(t);
	return Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : void 0;
}
function em(e, { step: t, count: n, stepDuration: r, d: i, color: a, scope: o, opacity: s, strokeOpacity: c }) {
	let l = Tp(e, i), u = wp(t, n, r), d = Ep(s), f = Ep(c), p = d === void 0 && f === void 0 ? void 0 : (d ?? 1) * (f ?? 1);
	p !== void 0 && e.open(`g`, { opacity: p });
	let m = u.opacity ? {
		attributeName: `opacity`,
		values: u.opacity.values,
		keyTimes: u.opacity.keyTimes,
		calcMode: `discrete`,
		dur: u.dur,
		repeatCount: `indefinite`
	} : void 0, h = {
		class: `edge-step-highlight`,
		"aria-hidden": `true`,
		d: i,
		fill: `none`,
		stroke: a,
		"stroke-width": 4,
		"stroke-linecap": `round`,
		"stroke-opacity": .6,
		opacity: m ? 0 : void 0,
		"pointer-events": `none`,
		"data-step": t,
		"data-p": o
	};
	m ? (e.open(`path`, h), e.leaf(`animate`, m), e.close()) : e.leaf(`path`, h), e.open(`circle`, {
		class: `edge-step-dot`,
		"aria-hidden": `true`,
		cx: l.x0,
		cy: l.y0,
		r: 4,
		fill: a,
		stroke: `none`,
		opacity: m ? 0 : void 0,
		"data-step": t,
		"data-p": o
	}), e.leaf(`animateMotion`, {
		path: l.path,
		...u.motion ? {
			...u.motion,
			calcMode: `linear`
		} : {},
		dur: u.dur,
		repeatCount: `indefinite`
	}), m && e.leaf(`animate`, m), e.close(), p !== void 0 && e.close();
}
function tm(e, t) {
	if (e.length === 0) return;
	if (e.length === 1) return e[0];
	let n = [], r = 0;
	for (let t = 1; t < e.length; t++) {
		let i = Math.hypot(e[t].x - e[t - 1].x, e[t].y - e[t - 1].y);
		n.push(i), r += i;
	}
	let i = r * t;
	for (let t = 0; t < n.length; t++) {
		let r = n[t];
		if (i <= r && r > 0) {
			let n = i / r, a = e[t], o = e[t + 1];
			return {
				x: a.x + (o.x - a.x) * n,
				y: a.y + (o.y - a.y) * n
			};
		}
		i -= r;
	}
	return e[e.length - 1];
}
function nm(e, t, n) {
	let r = 1 / 0;
	for (let i of n) {
		let n = Math.abs(e.x - i.x) - i.halfWidth - t, a = Math.abs(e.y - i.y) - i.halfHeight - 9, o = n > 0 && a > 0 ? Math.hypot(n, a) : Math.max(n, a);
		o < r && (r = o);
	}
	return r;
}
function rm(e, t, n) {
	let r = tm(e, t), i = tm(e, Math.max(t - yp, 0)), a = tm(e, Math.min(t + yp, 1));
	if (!r || !i || !a) return [];
	let o = Math.hypot(a.x - i.x, a.y - i.y);
	if (o === 0) return [];
	let s = -(a.y - i.y) / o, c = (a.x - i.x) / o;
	return [{
		x: r.x + s * n,
		y: r.y + c * n
	}, {
		x: r.x - s * n,
		y: r.y - c * n
	}];
}
function im(e, t, n) {
	let r = [...bp.map((t) => tm(e, t)), ...vp.flatMap((t) => bp.flatMap((n) => rm(e, n, t)))], i, a = -1 / 0;
	for (let e of r) {
		if (!e || !Number.isFinite(e.x) || !Number.isFinite(e.y)) continue;
		let r = nm(e, t, n);
		if (r >= 2) return e;
		r > a && (i = e, a = r);
	}
	return a >= 0 ? i : void 0;
}
function am(e, t, n, r) {
	return {
		x: e - n * 6,
		y: t - r * 6,
		halfWidth: Math.abs(n) * 6 + Math.abs(r) * 6,
		halfHeight: Math.abs(r) * 6 + Math.abs(n) * 6
	};
}
function om(e, t, n, r) {
	let i = [];
	for (let n of t.nodes) {
		let t = e.nodes.get(n.id);
		t && i.push({
			x: t.x,
			y: t.y,
			halfWidth: t.width / 2,
			halfHeight: t.height / 2
		});
	}
	for (let a of t.edges) {
		let t = e.edges.get(a.id)?.label;
		t && a.label.width > 0 && i.push({
			x: t.x,
			y: t.y,
			halfWidth: (a.label.width + r.x) / 2,
			halfHeight: (a.label.height + r.y) / 2
		});
		let o = n.get(a.id)?.path;
		o && (a.start !== `none` && i.push(am(o.sx, o.sy, o.sdx, o.sdy)), a.end !== `none` && i.push(am(o.ex, o.ey, o.edx, o.edy)));
	}
	return i;
}
function sm(e, t, n) {
	if (!t || typeof e != `number` || !Number.isSafeInteger(e) || e <= 0) return;
	let r = n.width(String(e), t, 0);
	return r + 5 <= 18 ? 9 : Math.ceil(r / 2 + 4);
}
function cm(e, t, n, r, i, a) {
	let o = om(e, t, n, a), s = [];
	for (let e of t.edges) {
		let t = e.edge.step;
		if (t === void 0 || t <= 0) continue;
		let a = n.get(e.id);
		if (!a) continue;
		let c = e.stepBadgeHalfWidth ?? 9, l = im(a.points, c, o);
		if (!l) continue;
		let u = e.style.shape.stroke, d = u ?? r, f = u === void 0 ? i.color(`background`) : i.ink(String(u)) ?? i.color(`nodeTextColor`);
		s.push({
			step: t,
			x: l.x,
			y: l.y,
			halfWidth: c,
			fill: d,
			textColor: f
		}), o.push({
			x: l.x,
			y: l.y,
			halfWidth: c,
			halfHeight: 9
		});
	}
	return s;
}
function lm(e, t) {
	if (t.length === 0) return e;
	let n = (e) => Math.max(1, Math.ceil(e)), [r, i, a, o] = `width` in e ? [
		e.x ?? 0,
		e.y ?? 0,
		n(e.width),
		n(e.height)
	] : e, s = r, c = i, l = s + a, u = c + o;
	for (let e of t) e.x - e.halfWidth < s && (s = Math.floor(e.x - e.halfWidth)), e.y - 9 < c && (c = Math.floor(e.y - 9)), e.x + e.halfWidth > l && (l = Math.ceil(e.x + e.halfWidth)), e.y + 9 > u && (u = Math.ceil(e.y + 9));
	return [
		s,
		c,
		Math.max(1, l - s),
		Math.max(1, u - c)
	];
}
function um(e, t) {
	if (t.length !== 0) {
		e.open(`g`, { class: `edge-step-badges` });
		for (let n of t) e.open(`g`, {
			class: `edge-step-badge`,
			transform: h(n.x, n.y),
			"pointer-events": `none`,
			"data-step": n.step
		}), n.halfWidth <= 9 ? e.leaf(`circle`, {
			r: 9,
			fill: n.fill
		}) : e.leaf(`rect`, {
			x: -n.halfWidth,
			y: -9,
			width: n.halfWidth * 2,
			height: 18,
			rx: 9,
			fill: n.fill
		}), e.open(`text`, {
			"text-anchor": `middle`,
			"dominant-baseline": `central`,
			"font-size": 11,
			fill: n.textColor
		}), e.text(String(n.step)), e.close(), e.close();
		e.close();
	}
}
const dm = /^\s*[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?\s*$/i;
function fm(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	return (i) => {
		if (r.has(i)) return r.get(i);
		let a = e[i], o = typeof a == `string` && dm.test(a) ? Number(a) : a, s = typeof o == `number` && o >= 0 && o < 1e4 ? o : void 0, c = t[i], l = s ?? (a !== void 0 && typeof c == `number` ? c : void 0);
		if (r.set(i, l), s === void 0 && a !== void 0) {
			let e = `flowchart.${i}`;
			n?.({
				code: `FLOWCHART_CONFIG_IGNORED`,
				message: `Ignored ${e}: it is not a number from 0 up to 10000; using ${l ?? `the default`}`,
				path: e
			});
		}
		return l;
	};
}
const pm = {
	TB: `TB`,
	TD: `TB`,
	BT: `BT`,
	LR: `LR`,
	RL: `RL`
}, mm = (e) => e ? pm[e.toUpperCase()] : void 0;
function hm(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e.subgraphs) n.set(t.id, t);
	let r = gm(e, n), i = (e) => n.get(e)?.metadata?.view === `collapsed`, a = {
		subgraphs: n,
		sgParent: r,
		isCollapsed: i
	}, o = xm(e, a), s = _m(e, o, a), c = (e) => mm(n.get(e)?.dir);
	return {
		subgraphs: n,
		sgParent: r,
		collapsedInto: o,
		parentOf: s,
		isCollapsed: i,
		depthOf: Cm(s, 0, (e, t) => t + 1),
		flowDir: Cm(s, t, (e, t) => c(e) ?? t),
		order: Sm(e, r)
	};
}
function gm(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r = e.subgraphs.length - 1; r >= 0; r--) {
		let i = e.subgraphs[r];
		for (let e of i.nodes) t.has(e) && !vm(e, i.id, n) && n.set(e, i.id);
	}
	return n;
}
function _m(e, t, n) {
	let r = new Map(n.sgParent);
	for (let i = e.subgraphs.length - 1; i >= 0; i--) {
		let a = e.subgraphs[i];
		if (!(t.has(a.id) || n.isCollapsed(a.id))) for (let e of a.nodes) n.subgraphs.has(e) || r.set(e, a.id);
	}
	return r;
}
function vm(e, t, n) {
	for (let r = t; r !== void 0; r = n.get(r)) if (r === e) return !0;
	return !1;
}
function ym(e, t) {
	let n = t.isCollapsed(e) ? e : void 0;
	for (let r = t.sgParent.get(e); r !== void 0; r = t.sgParent.get(r)) t.isCollapsed(r) && (n = r);
	return n;
}
function bm(e, t, n, r) {
	for (let i of e.nodes) i !== t && (n.subgraphs.has(i) && n.sgParent.get(i) !== e.id || r.set(i, t));
}
function xm(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e.subgraphs) {
		let e = ym(r.id, t);
		e !== void 0 && (r.id !== e && n.set(r.id, e), bm(r, e, t, n));
	}
	return n;
}
function Sm(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	for (let n of e.subgraphs) {
		let e = t.get(n.id);
		if (e === void 0) continue;
		let i = r.get(e);
		i ? i.push(n.id) : r.set(e, [n.id]);
	}
	let i = (e) => {
		if (!n.has(e)) {
			n.set(e, n.size);
			for (let t of r.get(e) ?? []) i(t);
		}
	};
	for (let n of e.subgraphs) t.has(n.id) || i(n.id);
	return n;
}
function Cm(e, t, n) {
	if (e.size === 0) return () => t;
	let r = /* @__PURE__ */ new Map();
	return (i) => {
		let a = [], o = i, s = r.get(o);
		for (; s === void 0;) {
			let n = e.get(o);
			if (n === void 0) {
				s = t, r.set(o, s);
				break;
			}
			a.push(o), o = n, s = r.get(o);
		}
		let c = s;
		for (let t = a.length - 1; t >= 0; t--) {
			let i = a[t];
			c = n(e.get(i), c), r.set(i, c);
		}
		return c;
	};
}
const wm = {
	useMaxWidth: !0,
	theme: `default`,
	titleTopMargin: 25,
	subGraphTitleMargin: {
		top: 0,
		bottom: 0
	},
	diagramPadding: 8,
	nodeSpacing: 50,
	rankSpacing: 50,
	padding: 15,
	wrappingWidth: 120,
	minNodeWidth: 120,
	stepDuration: 1,
	stepNumbers: !1,
	inheritDir: !1
};
function Tm(e, t) {
	return e.embed?.(t) ?? null;
}
const Em = 2 * Math.PI, eh = (e, t, n, r) => Math.atan2(e * r - t * n, e * n + t * r);
function th(e, t) {
	let n = Math.abs(t.rx), r = Math.abs(t.ry);
	if (n === 0 || r === 0 || e.x === t.x && e.y === t.y) return;
	let i = t.rotation * Math.PI / 180, a = Math.cos(i), o = Math.sin(i), s = (e.x - t.x) / 2, c = (e.y - t.y) / 2, l = a * s + o * c, u = -o * s + a * c, d = l * l / (n * n) + u * u / (r * r);
	d > 1 && (n *= Math.sqrt(d), r *= Math.sqrt(d));
	let f = n * n * r * r - n * n * u * u - r * r * l * l, p = n * n * u * u + r * r * l * l, m = (t.large === t.sweep ? -1 : 1) * Math.sqrt(p === 0 ? 0 : Math.max(0, f / p)), h = m * n * u / r, g = -m * r * l / n, _ = a * h - o * g + (e.x + t.x) / 2, v = o * h + a * g + (e.y + t.y) / 2, y = eh(1, 0, (l - h) / n, (u - g) / r), b = eh((l - h) / n, (u - g) / r, (-l - h) / n, (-u - g) / r);
	return !t.sweep && b > 0 && (b -= Em), t.sweep && b < 0 && (b += Em), {
		cx: _,
		cy: v,
		rx: n,
		ry: r,
		cos: a,
		sin: o,
		t1: y,
		dt: b
	};
}
const nh = ({ cx: e, cy: t, rx: n, ry: r, cos: i, sin: a }, o) => ({
	x: e + n * i * Math.cos(o) - r * a * Math.sin(o),
	y: t + n * a * Math.cos(o) + r * i * Math.sin(o)
});
function rh(e, t, n, r) {
	let i = {
		x: -e / 2,
		y: -t / 2
	}, { x: a, y: o } = i;
	return {
		start: i,
		arcs: r.map(([e, t, r, i, s]) => (a += i, o += s, {
			rx: e,
			ry: t,
			rotation: r,
			large: !1,
			sweep: n,
			x: a,
			y: o
		}))
	};
}
function ih(e, t) {
	let n = .15 * e, r = .25 * e, i = .35 * e, a = .2 * e;
	return rh(e, t, !0, [
		[
			n,
			n,
			0,
			e * .25,
			-e * .1
		],
		[
			i,
			i,
			1,
			e * .4,
			-e * .1
		],
		[
			r,
			r,
			1,
			e * .35,
			e * .2
		],
		[
			n,
			n,
			1,
			e * .15,
			t * .35
		],
		[
			a,
			a,
			1,
			-e * .15,
			t * .65
		],
		[
			r,
			n,
			1,
			-e * .25,
			e * .15
		],
		[
			i,
			i,
			1,
			-e * .5,
			0
		],
		[
			n,
			n,
			1,
			-e * .25,
			-e * .15
		],
		[
			n,
			n,
			1,
			-e * .1,
			-t * .35
		],
		[
			a,
			a,
			1,
			e * .1,
			-t * .65
		]
	]);
}
const ah = 2 * Math.PI;
function oh(e, t) {
	let n = {
		x0: Math.min(e.x, t.x),
		y0: Math.min(e.y, t.y),
		x1: Math.max(e.x, t.x),
		y1: Math.max(e.y, t.y)
	}, r = th(e, t);
	if (r === void 0) return n;
	let { rx: i, ry: a, cos: o, sin: s, t1: c, dt: l } = r, u = (e) => ((e - c) * Math.sign(l) % ah + ah) % ah <= Math.abs(l), d = Math.atan2(-a * s, i * o), f = Math.atan2(a * o, i * s);
	for (let e of [
		d,
		d + Math.PI,
		f,
		f + Math.PI
	]) {
		if (!u(e)) continue;
		let t = nh(r, e);
		n.x0 = Math.min(n.x0, t.x), n.x1 = Math.max(n.x1, t.x), n.y0 = Math.min(n.y0, t.y), n.y1 = Math.max(n.y1, t.y);
	}
	return n;
}
function sh(e, t, n = 0, r = 0) {
	let i = [], a = e.start;
	for (let o of e.arcs) {
		let e = th(a, o);
		for (let a = 1; e !== void 0 && a < t; a++) {
			let o = nh(e, e.t1 + e.dt * a / t);
			i.push(o.x + n, o.y + r);
		}
		i.push(o.x + n, o.y + r), a = o;
	}
	return i;
}
function ch(e) {
	let t = {
		x0: e.start.x,
		y0: e.start.y,
		x1: e.start.x,
		y1: e.start.y
	}, n = e.start;
	for (let r of e.arcs) {
		let e = oh(n, r);
		t = {
			x0: Math.min(t.x0, e.x0),
			y0: Math.min(t.y0, e.y0),
			x1: Math.max(t.x1, e.x1),
			y1: Math.max(t.y1, e.y1)
		}, n = r;
	}
	return t;
}
function lh(e, t, n, r, i) {
	let a = n / 2, o = 6 * r, s = e.path().moveTo(t, -a).quadTo(t + o, -a, t + o, -a + 6).lineTo(t + o, -6).quadTo(t + o, 0, t + 2 * o, 0).quadTo(t + o, 0, t + o, 6).lineTo(t + o, a - 6).quadTo(t + o, a, t, a).done();
	e.outline(`node`, `path`, {
		d: s,
		...i,
		fill: `none`
	});
}
function uh(e, t, n, r) {
	let i = e + r + t, a = i / 2 - t / 2 - r / 2;
	return {
		w: i,
		h: i,
		dy: n ? -a : a
	};
}
function dh(e) {
	return (t, n, r, i) => {
		if (r & 1) {
			let r = Math.min(n, Math.max(0, e ? n / 2 + i : n / 2 - i));
			return t / 2 * (r / n);
		}
		return r === (e ? 2 : 0) ? Math.min(n, 2 * n * Math.abs(i) / t) : 0;
	};
}
const fh = (e, t) => (n, r, i) => ({
	...e(n, r, i),
	dx: -t
});
function ph(e, t) {
	return (n, r, i, a) => {
		let o = (i & 1) == 1, s = (o ? r : n) / 2, c = Math.min(s, Math.max(-s, a)), l = (t) => o ? -r / 2 + t * e : -n / 2 + (2 - t) * e, u = (i) => o ? r / 2 - (2 - i) * e - t : n / 2 - i * e, d = i === 0 || i === 1, f = d ? 0 : 2, p = 1 / 0;
		for (let e = 0; e < 3; e++) {
			let t = d ? e : 2 - e, n = Math.max(l(t) - c, c - u(t), 0);
			n < p && (p = n, f = t);
		}
		return d ? f * e : (2 - f) * e;
	};
}
const mh = {
	inset: dt,
	span: (e, t, n) => n ? t - 24 - 20 : e * .6,
	size: (e, t, n) => un(e, t, n.cylinder, 8),
	draw: (e, t, n, r, i) => hn(e, {
		W: t,
		H: n,
		extra: 8
	}, r, i)
}, hh = {
	inset: oa,
	span: sa,
	size: (e, t, n) => ({
		w: e * 1.3 + 2 * n.node.x,
		h: t * 1.2 + 2 * n.node.y,
		dy: 0
	}),
	draw: (e, t, n, r) => e.outline(`node`, `ellipse`, {
		rx: t / 2,
		ry: n / 2,
		...r
	})
}, gh = {
	bare: !0,
	span: z,
	size: (e, t) => ({
		w: e + 8,
		h: t + 8,
		dy: 0
	}),
	draw: (e, t, n) => ht(e, t, n, _e)
}, _h = {
	noLabel: !0,
	symbol: !0,
	outline: yt,
	inset: oa,
	span: sa,
	size: or(14, 14),
	draw: (e, t, n, r) => mn(e, t / 2, r)
}, vh = {
	noLabel: !0,
	symbol: !0,
	outline: yt,
	plain: !0,
	solid: !0,
	inset: oa,
	span: sa,
	size: or(14, 14),
	draw: (e, t, n, r, i) => mn(e, t / 2, {
		stroke: r.stroke,
		"stroke-width": i[`stroke-width`],
		fill: i.stroke,
		filter: r.filter
	})
}, yh = {
	noLabel: !0,
	symbol: !0,
	outline: yt,
	plain: !0,
	solid: !0,
	inset: oa,
	span: sa,
	size: or(18, 18),
	draw: (e, t, n, r, i) => {
		mn(e, t / 2, r), mn(e, t / 2 - 4, {
			...i,
			fill: i.stroke
		}, `part`);
	}
}, bh = (e, t, n) => (n ? t : e) - 8, xh = {
	noLabel: !0,
	symbol: !0,
	outline: (e, t) => [[
		-e / 2,
		-t / 2,
		e / 2,
		-t / 2,
		e / 2,
		t / 2,
		-e / 2,
		t / 2
	]],
	plain: !0,
	solid: !0,
	span: bh,
	size: or(70, 10),
	draw: (e, t, n, r, i) => ht(e, t, n, {
		...i,
		stroke: r.stroke,
		fill: i.stroke,
		filter: r.filter
	}, 2)
}, Sh = (e, t) => [
	-e / 2,
	-t / 2,
	e / 2,
	-t / 2,
	-e / 2,
	t / 2,
	e / 2,
	t / 2
], Ch = {
	noLabel: !0,
	symbol: !0,
	points: Sh,
	inset: Ci(Sh),
	span: bh,
	size: or(32, 40),
	draw: (e, t, n, r) => Si(e, Sh(t, n), r)
}, wh = (e, t) => [
	e * .15,
	-t / 2,
	-e / 2,
	t * .08,
	-e * .05,
	t * .08,
	-e * .15,
	t / 2,
	e / 2,
	-t * .08,
	e * .05,
	-t * .08
], Th = {
	noLabel: !0,
	symbol: !0,
	points: wh,
	size: or(36, 56),
	inset: Ci(wh),
	span: sa,
	draw: (e, t, n, r) => Si(e, wh(t, n), r)
}, Eh = {
	noLabel: !0,
	symbol: !0,
	outline: yt,
	inset: oa,
	span: sa,
	size: or(44, 44),
	draw: (e, t, n, r, i) => {
		let a = t / 2 * Math.SQRT1_2;
		mn(e, t / 2, r), ii(e, [
			-a,
			-a,
			a,
			a,
			a,
			-a,
			-a,
			a
		], i);
	}
}, eg = {
	noLabel: !0,
	symbol: !0,
	inset: ia,
	span: sa,
	size: or(28, 28),
	points: aa,
	draw: (e, t, n, r) => Si(e, aa(t, n), r)
}, tg = {
	noLabel: !0,
	symbol: !0,
	bare: !0,
	size: or(2, 2),
	draw: () => void 0
}, ng = {
	size: st,
	span: z,
	draw: (e, t, n, r) => {
		let i = t / 2, a = n / 2;
		Si(e, [
			-i + 10,
			-a,
			i,
			-a,
			i,
			a,
			-i,
			a,
			-i,
			-a + 10
		], r);
	}
}, rg = {
	span: z,
	size: st,
	draw: (e, t, n, r) => {
		let i = t / 2, a = n / 2;
		Si(e, [
			-i + 10,
			-a,
			i - 10,
			-a,
			i,
			-a + 10,
			i,
			a,
			-i,
			a,
			-i,
			-a + 10
		], r);
	}
}, ig = {
	plain: !0,
	span: z,
	size: H(8, 0),
	draw: (e, t, n, r, i) => {
		ht(e, t, n, r), ii(e, [
			-t / 2 + 8,
			-n / 2,
			-t / 2 + 8,
			n / 2
		], i);
	}
}, ag = {
	plain: !0,
	span: z,
	size: H(0, 8, 4),
	draw: (e, t, n, r, i) => {
		ht(e, t, n, r), ii(e, [
			-t / 2,
			-n / 2 + 8,
			t / 2,
			-n / 2 + 8
		], i);
	}
}, og = {
	span: z,
	size: H(8, 8, 4),
	draw: (e, t, n, r, i) => {
		ht(e, t, n, r), ii(e, [
			-t / 2 + 8,
			-n / 2,
			-t / 2 + 8,
			n / 2,
			-t / 2,
			-n / 2 + 8,
			t / 2,
			-n / 2 + 8
		], i);
	}
}, sg = {
	size: st,
	span: z,
	draw: (e, t, n, r, i) => {
		ht(e, t, n, r), ii(e, [
			t / 2 - 12,
			n / 2,
			t / 2,
			n / 2 - 12
		], i);
	}
}, cg = {
	inset: ph(5, 0),
	span: (e, t, n) => (n ? t : e) - 24 - 10,
	size: fh(H(10, 10, 5), 5),
	draw: (e, t, n, r) => {
		for (let i = 0; i < 3; i++) Cn(e, {
			x: -t / 2 + (2 - i) * 5,
			y: -n / 2 + i * 5,
			width: t - 10,
			height: n - 10,
			rx: void 0
		}, r);
	}
}, lg = {
	inset: dh(!1),
	span: z,
	size: (e, t, n) => uh(e, t, !1, n.pad),
	draw: (e, t, n, r) => Si(e, [
		0,
		-n / 2,
		t / 2,
		n / 2,
		-t / 2,
		n / 2
	], r)
}, ug = {
	inset: dh(!0),
	span: z,
	size: (e, t, n) => uh(e, t, !0, n.pad),
	draw: (e, t, n, r) => Si(e, [
		-t / 2,
		-n / 2,
		t / 2,
		-n / 2,
		0,
		n / 2
	], r)
}, dg = {
	inset: (e, t, n, r) => n ? 0 : 5 - 10 * Math.max(-e / 2, Math.min(e / 2, r)) / e,
	span: z,
	size: H(0, 10, 5),
	draw: (e, t, n, r) => Si(e, [
		-t / 2,
		-n / 2 + 10,
		t / 2,
		-n / 2,
		t / 2,
		n / 2,
		-t / 2,
		n / 2
	], r)
}, fg = {
	inset: (e, t, n, r) => {
		let i = t / 2;
		return n === 3 ? 0 : lt(n === 1 ? r : Math.max(0, r - e / 2 + i), i, i);
	},
	span: z,
	size: H(0, 0, 0, .25),
	draw: (e, t, n, r) => {
		let i = n / 2, a = e.path().moveTo(-t / 2, -i).lineTo(t / 2 - i, -i).arcTo(i, i, 0, !1, !0, t / 2 - i, i).lineTo(-t / 2, i).close().done();
		e.outline(`node`, `path`, {
			d: a,
			...r
		});
	}
}, pg = {
	inset: (e, t, n, r) => {
		let i = ea(t);
		return n & 1 ? lt(r, t / 2, i) : lt(Math.max(0, Math.abs(r) - e / 2 + i), i, t / 2);
	},
	span: (e, t, n) => n ? t * .6 : e - 24,
	size: (e, t, n) => {
		let r = t + 2 * n.node.y;
		return {
			w: e + 2 * n.node.x + 2 * ea(r),
			h: r,
			dy: 0
		};
	},
	draw: (e, t, n, r, i) => {
		let a = n / 2, o = ea(n), s = {
			left: -t / 2 + o,
			right: t / 2 - o,
			top: -a,
			bottom: a,
			rx: o,
			ry: a
		};
		e.outline(`node`, `path`, {
			d: Ti(e, s),
			...r
		}), e.outline(`divider`, `path`, {
			d: Ei(e, s),
			...i,
			fill: `none`
		});
	}
}, mg = {
	inset: (e, t, n, r) => {
		let i = t * .3, a = e / 2, o = t / 2;
		return n & 1 ? n === 1 ? lt(r, o, i) : i * Math.min(1, Math.abs(r) / o) : r < i - a ? Math.min(o, o * (i - a - r) / i) : lt(Math.max(0, r - a + i), i, o);
	},
	span: z,
	size: H(0, 0, 0, .6),
	draw: (e, t, n, r) => {
		let i = t / 2, a = n / 2, o = n * .3, s = e.path().moveTo(-i + o, -a).lineTo(i - o, -a).arcTo(o, a, 0, !1, !0, i - o, a).lineTo(-i + o, a).lineTo(-i, 0).close().done();
		e.outline(`node`, `path`, {
			d: s,
			...r
		});
	}
}, hg = {
	size: H(0, 0, 0, .4),
	inset: (e, t, n, r) => {
		let i = t * .2;
		return n & 1 ? n === 1 ? i - lt(r, t / 2, i) : lt(r, t / 2, i) : lt(Math.min(0, r + e / 2 - i), i, t / 2);
	},
	span: z,
	draw: (e, t, n, r) => {
		let i = t / 2, a = n / 2, o = n * .2, s = e.path().moveTo(-i + o, -a).lineTo(i, -a).arcTo(o, a, 0, !1, !1, i, a).lineTo(-i + o, a).arcTo(o, a, 0, !1, !0, -i + o, -a).close().done();
		e.outline(`node`, `path`, {
			d: s,
			...r
		});
	}
}, gg = {
	inset: xo,
	span: z,
	size: H(0, 10, -5),
	draw: (e, t, n, r) => yo(e, t, n, r)
}, _g = {
	inset: xo,
	span: z,
	size: H(0, 10, -5),
	draw: (e, t, n, r, i) => {
		yo(e, t, n, r), ii(e, [
			t / 2 - 12,
			n / 2 - 14,
			t / 2,
			n / 2 - 26
		], i);
	}
}, vg = ph(10, tt.depth), yg = function(e) {
	return (t, n, r, i) => {
		let a = (t - 20) / 2, o = Math.min(t / 2, Math.max(-t / 2, i)), s = -1 / 0;
		for (let t = 0; t < 3; t++) {
			let r = o - (1 - t) * e;
			Math.abs(r) > a || (s = Math.max(s, n / 2 - tt.depth - (2 - t) * e + bo(r, a)));
		}
		return n / 2 - s;
	};
}(10), bg = {
	span: (e, t, n) => (n ? t : e) - 24 - 20,
	inset: (e, t, n, r, i) => n === 2 ? yg(e, t, n, r, i) : vg(e, t, n, r, i),
	size: fh(H(20, 20 + tt.depth, 10 - tt.depth / 2), 10),
	draw: (e, t, n, r) => {
		for (let i = 0; i < 3; i++) e.open(`g`, { transform: h((1 - i) * 10, (i - 1) * 10) }), yo(e, t - 20, n - 20, r), e.close();
	}
}, xg = {
	inset: (e, t, n, r) => {
		let i = Math.min(1, 2 * Math.abs(r) / e);
		return n & 1 ? 0 : 8 + 20 * i * (1 - i) * (n === 0 == r < 0 ? -1 : 1);
	},
	span: z,
	size: H(0, 16),
	draw: (e, t, n, r) => {
		let i = t / 2, a = n / 2 - 8, o = t / 4, s = e.path().moveTo(-i, -a).quadTo(-i + o, -a - 10, 0, -a).quadTo(i - o, -a + 10, i, -a).lineTo(i, a).quadTo(i - o, a + 10, 0, a).quadTo(-i + o, a - 10, -i, a).close().done();
		e.outline(`node`, `path`, {
			d: s,
			...r
		});
	}
}, Sg = {
	bare: !0,
	span: z,
	size: H(12, 0),
	draw: (e, t, n, r, i) => {
		ht(e, t, n, _e), lh(e, -t / 2 + 12, n, -1, i);
	}
}, Cg = {
	bare: !0,
	span: z,
	size: H(12, 0),
	draw: (e, t, n, r, i) => {
		ht(e, t, n, _e), lh(e, t / 2 - 12, n, 1, i);
	}
}, wg = {
	bare: !0,
	span: z,
	size: H(24, 0),
	draw: (e, t, n, r, i) => {
		ht(e, t, n, _e), lh(e, -t / 2 + 12, n, -1, i), lh(e, t / 2 - 12, n, 1, i);
	}
}, Tg = {
	size: st,
	span: z,
	draw: (e, t, n, r, i) => {
		ht(e, t, n, {
			...r,
			stroke: `none`
		}), ii(e, [
			-t / 2,
			-n / 2,
			t / 2,
			-n / 2,
			-t / 2,
			n / 2,
			t / 2,
			n / 2
		], i);
	}
}, Eg = (e, t) => {
	let n = e / 2, r = t / 2, i = Math.min(e * .4, 48);
	return [
		-n,
		-r,
		-n + i,
		-r,
		-n + i + 8,
		-r + 8,
		n,
		-r + 8,
		n,
		r,
		-n,
		r
	];
}, e_ = {
	inset: Ci(Eg),
	span: z,
	size: (e, t, n) => ({
		w: Math.max(e + 2 * n.node.x, 64),
		h: t + 2 * n.node.y + 8,
		dy: 4
	}),
	draw: (e, t, n, r) => Si(e, Eg(t, n), r)
}, t_ = {
	size: H(20, 10, 3),
	inset: (e, t, n, r) => n & 1 ? Math.min(1, Math.max(0, (r + t / 2 - 5) / (t - 10))) * t / 6 : lt(r, n ? e / 2 - t / 6 : e / 2, 5),
	span: (e, t, n) => (n ? t : e - t / 3) - 24,
	draw: (e, t, n, r, i) => {
		let a = t / 2, o = n / 2, s = n / 6, c = e.path().moveTo(-a, -o + 5).arcTo(a, 5, 0, !1, !0, a, -o + 5).lineTo(a - s, o - 5).arcTo(a - s, 5, 0, !1, !0, -a + s, o - 5).close().done();
		e.outline(`node`, `path`, {
			d: c,
			...r
		});
		let l = e.path().moveTo(-a, -o + 5).arcTo(a, 5, 0, !1, !1, a, -o + 5).done();
		e.outline(`divider`, `path`, {
			d: l,
			...i,
			fill: `none`
		});
	}
}, n_ = (e) => (t, n, r) => ({
	w: Math.max(t + 2 * r.pad, 90),
	h: n + 2 * r.pad + e,
	dy: e / 2
});
function r_(e, t) {
	let n = [];
	for (let r = 0; r < 28; r++) {
		let i = Math.PI * r / 14 - Math.PI / 2, a = r % 2 == 0 ? 1 : .82;
		n.push(e / 2 * Math.cos(i) * a, t / 2 * Math.sin(i) * a);
	}
	return n;
}
function i_({ w: e, h: t }) {
	let n = ih(e, t), r = ch(n);
	return {
		o: n,
		b: r,
		dx: -(r.x0 + r.x1) / 2,
		dy: -(r.y0 + r.y1) / 2
	};
}
const a_ = new Map(Object.entries({
	rect: na,
	rounded: ca,
	stadium: ba,
	"fr-rect": ur,
	cyl: ln,
	"lin-cyl": mh,
	circle: vt,
	"dbl-circ": pn,
	ellipse: hh,
	diam: dn,
	hex: _r,
	odd: fi,
	text: gh,
	"sm-circ": _h,
	"f-circ": vh,
	"fr-circ": yh,
	fork: xh,
	hourglass: Ch,
	bolt: Th,
	"cross-circ": Eh,
	choice: eg,
	anchor: tg,
	"lean-r": ti,
	"lean-l": ei,
	"trap-b": fo,
	"trap-t": po,
	"notch-rect": ng,
	"notch-pent": rg,
	"lin-rect": ig,
	"div-rect": ag,
	"win-pane": og,
	"tag-rect": sg,
	"st-rect": cg,
	tri: lg,
	"flip-tri": ug,
	"sl-rect": dg,
	delay: fg,
	"h-cyl": pg,
	"curv-trap": mg,
	"bow-rect": hg,
	doc: gg,
	"tag-doc": _g,
	"lin-doc": ri,
	docs: bg,
	flag: xg,
	brace: Sg,
	"brace-r": Cg,
	braces: wg,
	datastore: Tg,
	folder: e_,
	bucket: t_,
	console: {
		plain: !0,
		span: z,
		size: n_(20),
		draw: (e, t, n, r, i) => {
			ht(e, t, n, r, 12), e.open(`text`, {
				x: -t / 2 + 12,
				y: -n / 2 + 16,
				...S([`font-family:monospace`]).text,
				"font-weight": `bold`,
				"font-size": 14,
				fill: i.stroke
			}), e.text(`>_`), e.close();
		}
	},
	browser: {
		plain: !0,
		span: z,
		size: n_(18),
		draw: (e, t, n, r, i) => {
			let a = -t / 2, o = -n / 2;
			ht(e, t, n, r, 12), ii(e, [
				a,
				o + 18,
				-a,
				o + 18
			], i);
			for (let t = 0; t < 3; t++) mn(e, 2.5, {
				fill: i.stroke,
				stroke: `none`
			}, `mark`, a + 12 + t * 9, o + 9);
			e.outline(`divider`, `rect`, {
				x: a + 44,
				y: o + 4,
				width: Math.max(t - 56, 10),
				height: 10,
				rx: 3,
				...i,
				fill: `none`,
				opacity: .6
			});
		}
	},
	person: {
		inset: (e, t, n, r) => {
			let { r: i, bodyTop: a } = yi(e, t), o = Math.min(12, a + 12 - r);
			return n & 1 ? o > 0 ? 12 - Math.sqrt(144 - o * o) : 0 : n ? 0 : Math.abs(r) < i ? lt(r, i, i) : a + t / 2;
		},
		span: (e, t, n) => {
			let { r, bodyTop: i } = yi(e, t);
			return n ? -2 * i - 12 : 1.2 * r;
		},
		size: (e, t, n) => {
			let r = Math.max(e + 2 * n.node.x, 56);
			return {
				w: r,
				...bi(r, t + 2 * n.node.y)
			};
		},
		outline: (e, t) => {
			let { r: n, bodyTop: r } = yi(e, t);
			return [nr(0, -t / 2 + n, n, n), ua(-e / 2, r, e, t / 2 - r, 12)];
		},
		draw: (e, t, n, r) => {
			let { r: i, bodyTop: a } = yi(t, n);
			Cn(e, {
				x: -t / 2,
				y: a,
				width: t,
				height: n / 2 - a,
				rx: 12
			}, r), mn(e, i, r, `node`, void 0, -n / 2 + i);
		}
	},
	bang: {
		size: H(28, 24),
		inset: Ci((e, t) => r_(e, t).filter((e, t) => t % 4 < 2)),
		span: sa,
		outline: (e, t) => [r_(e, t)],
		draw: (e, t, n, r) => Si(e, r_(t, n), r)
	},
	cloud: {
		size: (e, t, n) => {
			let r = {
				w: e + n.pad,
				h: t + n.pad
			}, { b: i, dx: a, dy: o } = i_(r);
			return {
				w: i.x1 - i.x0,
				h: i.y1 - i.y0,
				dx: a,
				dy: o,
				frame: r
			};
		},
		inset: Ci((e, t, n) => {
			let { o: r, dx: i, dy: a } = i_(n.frame ?? {
				w: e,
				h: t
			});
			return sh(r, 16, i, a);
		}),
		outline: (e, t, n) => {
			let { o: r, dx: i, dy: a } = i_(n.frame ?? {
				w: e,
				h: t
			});
			return [sh(r, 64, i, a)];
		},
		span: sa,
		draw: (e, t, n, r, i, a) => {
			let { o, dx: s, dy: c } = i_(a.frame ?? {
				w: t,
				h: n
			}), l = e.path().moveTo(o.start.x + s, o.start.y + c);
			for (let e of o.arcs) l.arcTo(e.rx, e.ry, e.rotation, e.large, e.sweep, e.x + s, e.y + c);
			e.outline(`node`, `path`, {
				d: l.close().done(),
				...r
			});
		}
	},
	collapsedGroup: Tt
})), o_ = na, s_ = (e) => a_.get(e) ?? o_, c_ = (e, t, n, r) => s_(e).size(t, n, r), l_ = (e, t) => t ? {
	...e,
	frame: t
} : e, u_ = (e) => s_(e.kind).draw(e.w, e.width, e.height, e.attrs, e.lines, l_(e.pads, e.frame));
function d_(e, t, n, r) {
	let i = s_(e);
	return i.outline ? i.outline(t, n, r) : i.points ? [i.points(t, n, r)] : void 0;
}
const f_ = (e, t, n, r, i, a) => {
	let o = s_(e), s = o.inset?.(t, n, r, i, a) ?? 0, c = Math.max(0, o.span?.(t, n, (r & 1) == 1) ?? 0) / 2;
	if (Math.abs(i) <= c) return s;
	let l = d_(e, t, n, a);
	return l ? gi(l, t, n, r, i) : s;
}, p_ = (e) => a_.get(e)?.symbol === !0, m_ = (e, t, n, r) => Math.max(0, s_(e).span?.(t, n, r) ?? 0), h_ = (e) => a_.get(e)?.plain === !0, g_ = (e) => a_.get(e)?.solid === !0, __ = (e) => s_(e).noLabel !== !0, v_ = (e) => s_(e).bare !== !0, y_ = new Map([
	...Se.flatMap((e) => e.map((t) => [t, e[0]])),
	[`square`, `rect`],
	[`round`, `rounded`]
]), b_ = {
	type: `flowchart`,
	bottom: !0,
	own: {
		key: `titlePosition`,
		noun: `subgraph`
	}
};
function x_(e, t) {
	let n = e.config.flowchart?.subGraphTitleMargin, r = typeof e.layoutPart == `function`;
	if (t || r || n === void 0) return 0;
	if (typeof n != `object` || !n || Array.isArray(n)) {
		let t = `flowchart.subGraphTitleMargin`;
		return e.warn({
			code: `FLOWCHART_CONFIG_IGNORED`,
			message: `Ignored ${t}: it is not an object such as { top: 20 }; using 0`,
			path: t
		}), 0;
	}
	let i = `subGraphTitleMargin.top`, a = n.top;
	return fm({ [i]: a }, { [i]: 0 }, (t) => e.warn(t))(i) ?? 0;
}
function S_(e) {
	var t;
	return e.img ? `img` : e.icon ? `icon` : (t = e.type) === void 0 ? `rect` : y_.get(t) ?? (a_.has(t) ? t : `rect`);
}
function C_(e, t) {
	if (t === `invisible` || e === `arrow_open`) return [`none`, `none`];
	if (e.startsWith(`double_`)) {
		let t = e.slice(7);
		return [t, t];
	}
	return [`none`, e === `arrow_circle` || e === `arrow_cross` ? e : `arrow_point`];
}
function w_(e, t) {
	let { theme: n, measurer: r, inline: i } = t, a = t.units ?? D, o = t.config.flowchart ?? {}, s = {
		family: n.value(`fontFamily`),
		size: n.number(`fontSize`),
		weight: 400
	}, c = fm(o, wm, (e) => t.warn(e)), l = c(`padding`) ?? wm.padding, u = a.id === `cell`, d = {
		ctx: t,
		font: s,
		pads: oo(t.theme, l),
		wrap: T(a, c(`wrappingWidth`) ?? 0, `x`) || a.builder.wrapWidth,
		minWidth: c(`minNodeWidth`) ?? 0,
		titleMargin: x_(t, u),
		cells: u,
		label: (e, n, a, o, s = 0, { role: c = `node`, minWidth: l } = {}) => {
			let d = W(e, { markdown: n }, t), f = d.markup === `markdown` && t.config.markdownAutoWrap === !1;
			return E(d.text, a, f ? 1 / 0 : o, r, {
				...d,
				style: s,
				inline: i,
				role: c,
				minWidth: l,
				keepWords: !u
			});
		},
		curveOf: an(t.config.curve, `rounded`, (e) => t.warn(e)),
		styleOf: Sa(new Map(e.classes.map((e) => [e.id, e.styles])), t.warn)
	}, f = mm(e.direction) ?? `TB`, p = hm(e, f), { views: m, groups: h, nodes: g } = E_(e, p, d), _ = a1(e, p.collapsedInto, m, d);
	return {
		graph: So(o1(e, f, p, {
			groups: h,
			nodes: g,
			edges: _
		}, d, c), t.config, (e) => t.warn(e)),
		groups: h,
		nodes: g,
		edges: _,
		views: m,
		pads: d.pads,
		titleTop: d.titleMargin / 2
	};
}
const T_ = [`default`, `node`];
function E_(e, t, n) {
	let { collapsedInto: r, subgraphs: i } = t, a = /* @__PURE__ */ new Map(), o = [], s = [], c = n.label(``, !1, n.font, 0), l = n.styleOf([]), u = (e, n, r, i) => ({
		id: e,
		ast: n,
		group: r,
		shape: i,
		label: c,
		w: 0,
		h: 0,
		dy: 0,
		dx: 0,
		style: l,
		classes: [],
		parent: t.parentOf.get(e),
		depth: t.depthOf(e)
	});
	for (let i of e.subgraphs) {
		if (r.has(i.id)) continue;
		let e = t.isCollapsed(i.id), c = u(i.id, i.ast, !e, e ? `collapsedGroup` : `rect`);
		c.classes = i.classes, c.style = n.styleOf(i.classes), c.order = t.order.get(i.id), a.set(i.id, c), e ? s.push(c) : o.push(c);
	}
	for (let t of e.vertices) {
		if (r.has(t.id)) continue;
		let e = a.get(t.id);
		if (e) {
			e.classes = t.classes, e.style = n.styleOf(t.classes, t.styles);
			continue;
		}
		let i = u(t.id, t.ast, !1, S_(t));
		if (i.vertex = t, t.folded) i.block = `folded`, i.fold = { type: n.ctx.foldedType?.(t.id) ?? `` };
		else if (t.type === `embed`) {
			i.block = `embed`, i.embed = Tm(n.ctx, t.id);
			let e = n.cells ? n.ctx.embedText?.(t.id) : void 0;
			e && (i.embedText = e);
		}
		i.classes = t.classes, i.style = n.styleOf(t.classes.length === 0 ? T_ : [...T_, ...t.classes], t.styles), a.set(t.id, i), s.push(i);
	}
	for (let e of s) {
		let r = i.get(e.id), a = e.vertex;
		r ? r1(e, r.title, r.labelType === `markdown`, n) : a && (r1(e, a.text, a.labelType === `markdown`, n, a), i1(e, t, n.cells));
	}
	for (let e of o) {
		let t = i.get(e.id), [r, a] = io(e.style, n.font);
		e.label = n.label(t.title, t.labelType === `markdown`, r, 1 / 0, a, { role: `group` });
	}
	return o.sort((e, t) => e.depth - t.depth), {
		views: a,
		groups: o,
		nodes: s
	};
}
const e1 = (e) => e.dx ?? 0, t1 = (e) => e === `circle` || e === `dbl-circ` || e === `collapsedGroup`;
function n1(e, t, n) {
	let { fold: r } = e, i = e.label.width, a = (t.ctx.units ?? D).builder.nodePad;
	if (e.dy = 0, r) {
		r.label = t.label(r.type, !1, n, 1 / 0);
		let o = e.label.lines.length;
		({width: e.w, height: e.h} = xf({
			width: i,
			rows: o
		}, r.label, a));
	} else if (e.embedText) {
		let t = i > 0 ? e.label.lines.length : 0;
		({w: e.w, h: e.h} = rp(e.embedText, {
			width: i,
			rows: t
		}, a));
	} else e.w = i + 2 * (a.x + 1), e.h = e.label.lines.length + 2 * (a.y + 1);
}
function r1(e, t, n, r, i) {
	let [a, o] = io(e.style, r.font), s = __(e.shape), { block: c, fold: l } = e, u = l && !t ? e.id : t, d = c ? 1 / 0 : r.wrap;
	if (e.label = r.label(s || i?.img || i?.icon ? u : ``, n, a, d, o, { minWidth: function(e, t, n) {
		if (!(t.cells || e.block || n?.img || n?.icon || t.minWidth <= 0)) return __(e.shape) && !t1(e.shape) ? t.minWidth : void 0;
	}(e, r, i) }), r.cells) {
		n1(e, r, a);
		return;
	}
	let f = e.label.width, p = e.label.height, m;
	if (l) {
		l.label = r.label(vf(l.type), !1, {
			...a,
			size: 10
		}, 1 / 0);
		let { width: t, height: n } = bf(e.label, l.label, l.type.length);
		m = {
			w: t,
			h: n,
			dy: 0
		};
	} else m = c ? function(e, t, n) {
		let { width: r, height: i } = tp(e ?? null, {
			width: t,
			height: n
		});
		return {
			w: r,
			h: i,
			dy: n > 0 ? -i / 2 + ep(n) / 2 : 0
		};
	}(e.embed, f, p) : i?.img || i?.icon ? lp(i, f, p, r.pads.pad) : c_(e.shape, f > 0 && s && !t1(e.shape) ? Math.max(f, r.minWidth) : f, p, r.pads);
	e.w = m.w, e.h = m.h, e.dy = m.dy, e.dx = e1(m), e.frame = m.frame;
}
function i1(e, t, n) {
	e.shape === `fork` && !n && ha(t.flowDir(e.id)) && ([e.w, e.h] = [e.h, e.w]);
}
function a1(e, t, n, r) {
	let i = (r.ctx.units ?? D).builder.edgeWrap, a = r.ctx.config.flowchart?.stepNumbers ? {
		family: r.font.family,
		size: 11,
		weight: 400
	} : void 0, o = [], s = /* @__PURE__ */ new Set();
	for (let c of e.edges) {
		let l = t.get(c.start) ?? c.start, u = t.get(c.end) ?? c.end;
		if (!n.has(l) || !n.has(u) || l === u && (t.has(c.start) || t.has(c.end))) continue;
		let d = c.id;
		for (let e = 2; s.has(d); e++) d = `${c.id}#${e}`;
		s.add(d);
		let [f, p] = C_(c.type, c.stroke), m = r.styleOf(c.classes, e.defaultStyle || c.style ? [...e.defaultStyle ?? [], ...c.style ?? []] : void 0), [h, g] = io(m, r.font);
		o.push({
			edge: c,
			id: d,
			source: l,
			target: u,
			label: r.label(c.text, c.labelType === `markdown`, h, i, g, { role: `edge` }),
			style: m,
			start: f,
			end: p,
			curve: r.curveOf(c.interpolate, e.defaultInterpolate, mf(e, r.ctx.config)),
			stepBadgeHalfWidth: sm(c.step, a, r.ctx.measurer)
		});
	}
	return o;
}
function o1(e, t, n, { groups: r, nodes: i, edges: a }, o, s) {
	let c = o.ctx.units ?? D, l = c.builder, u = (e, t, n, r) => {
		let i = s(e);
		return i === void 0 ? t : T(c, i, n, r);
	}, { theme: d } = o.ctx, f = gp(d.number(`arrowheadGap`), d.number(`arrowheadLength`)) + 6, p = dr(c, t, s, T(c, f, ha(t) ? `x` : `y`)), m = o.curveOf(e.defaultInterpolate, mf(e, o.ctx.config)), h = o.cells ? () => void 0 : mr(o.ctx.config, b_, (e) => o.ctx.warn(e)), g = {
		direction: t,
		nodes: i.map((e) => Er(e, !o.cells && e.shape !== `img` && e.shape !== `icon` ? m_(e.shape, e.w, e.h, ha(n.flowDir(e.id))) : void 0, o.cells ? void 0 : e.vertex?.pin, e.vertex?.metadata)),
		groups: r.map((e) => {
			let t = e.label.height > 0, r = t && !o.cells ? h({
				value: n.subgraphs.get(e.id)?.metadata?.titlePosition,
				id: e.id,
				ast: e.ast
			}) : void 0, i = pr(l, t), a = {
				id: e.id,
				padding: i
			};
			Object.assign(a, r), t && (a.title = {
				width: e.label.width,
				height: e.label.height
			}), t && o.titleMargin > 0 && (a.titleRoom = T(c, o.titleMargin, `y`)), e.parent !== void 0 && (a.parent = e.parent), nn(a, n.subgraphs.get(e.id)?.metadata);
			let s = mm(n.subgraphs.get(e.id)?.dir);
			s && (a.direction = s);
			let u = n.subgraphs.get(e.id)?.metadata?.algorithm;
			return typeof u == `string` && (a.algorithm = u), a;
		}),
		edges: a.map((e) => {
			let t = Tr(l, e.id, e.source, e.target, e.label, e.edge.length ?? 1), n = e.start !== `none`, r = e.end !== `none`;
			return (n || !r) && (t.heads = {
				source: n,
				target: r
			}), t;
		}),
		...p,
		diagramPadding: c.grid === void 0 ? u(`diagramPadding`, l.diagramPadding, `x`, 0) : l.diagramPadding,
		routing: c.grid === void 0 ? on(m) : `stepped`,
		headRoom: l.headRoom,
		metrics: c.engine
	};
	return c.grid !== void 0 && (g.grid = c.grid), g;
}
function s1({ layoutPart: e }, t, n, r, i) {
	return typeof e == `function` ? e(Ct, t, n, r, i) : void 0;
}
function c1(e, t) {
	let n = w_(e, t), r = (t.layout ?? oe)(n.graph), i = s1(t, e, n, r, (e) => t.warn(e));
	return {
		...r,
		flow: n,
		lanes: i
	};
}
const l1 = (e, t, n, r) => e.vertex?.icon ? fp(e, t, n, r.pad) : f_(e.shape, e.w, e.h, t, n, l_(r, e.frame));
function u1(e, t, n, r) {
	let i = e.frame;
	if (!i) return;
	let a = i.w - r.pad, o = i.h - r.pad, s = c_(e.shape, a, o, r);
	for (let i = 0; i < 8 && (Math.abs(s.w - t) > .01 || Math.abs(s.h - n) > .01); i++) a *= t / s.w, o = Math.max(0, o + (n - s.h)), s = c_(e.shape, a, o, r);
	return s.frame ?? i;
}
function d1(e, t, n) {
	if (!t || e.group || e.block || e.vertex?.img || e.vertex?.icon || t.width <= e.w && t.height <= e.h || p_(e.shape)) return e;
	let r = Math.max(e.w, t.width), i = Math.max(e.h, t.height);
	return {
		...e,
		w: r,
		h: i,
		frame: u1(e, r, i, n)
	};
}
function f1(e, t, n, r) {
	if (!t || !n || t.group) return e;
	if ((n.width > t.w + 1 || n.height > t.h + 1) && p_(t.shape)) return function(e, t, n, r) {
		let i = d_(t.shape, t.w, t.h, l_(r, t.frame)) ?? [], a = {
			x: e.x - n.x,
			y: e.y - n.y
		}, o = uo(a, i);
		return {
			...e,
			x: e.x - o * a.x,
			y: e.y - o * a.y
		};
	}(e, t, n, r);
	let i = d1(t, n, r), a = e.x - n.x, o = e.y - n.y;
	if (Math.abs(Math.abs(o) - n.height / 2) < .5) {
		let t = o < 0 ? 0 : 2, s = l1(i, t, a, r) + (n.height - i.h) / 2;
		return {
			...e,
			y: e.y + (t === 0 ? s : -s)
		};
	}
	if (Math.abs(Math.abs(a) - n.width / 2) < .5) {
		let t = a < 0 ? 3 : 1, s = l1(i, t, o, r) + (n.width - i.w) / 2;
		return {
			...e,
			x: e.x + (t === 3 ? s : -s)
		};
	}
	return e;
}
function p1(e) {
	for (let t in e) return !1;
	return !0;
}
const m1 = `currentColor`;
function h1(e, t, n) {
	let r = pp(e), i = ip(e, () => t.nodes.some((e) => h_(e.shape))), a = t.groups.length > 0 || n ? {
		fill: e.color(`clusterBkg`),
		stroke: e.outline(`clusterBorder`),
		strokeWidth: e.length(`clusterStrokeWidth`),
		text: e.color(`titleColor`)
	} : void 0, o = t.nodes.some((e) => e.shape === `collapsedGroup`) ? { stroke: e.color(`clusterBorder`) } : void 0, s = n ? e.color(`clusterBorder`) : void 0, c = t.nodes.some((e) => e.block === `folded`) ? {
		ink: e.color(`nodeBorder`),
		muted: e.color(`mutedBorder`)
	} : void 0, l = t.nodes.some((e) => e.block === `embed`), u = l ? e.color(`embedBkg`) : void 0, d = l && e.value(`flowchartEmbedFrameBkg`) !== m1 ? e.color(`flowchartEmbedFrameBkg`) : void 0, f = _i(e), p = (e) => e.order === void 0 ? void 0 : f(e.order), m = t.edges.some((e) => e.label.width > 0) ? {
		fill: e.color(`flowchartEdgeLabelBackground`),
		text: { fill: e.color(`flowchartEdgeLabelColor`) }
	} : void 0;
	return {
		heads: r,
		node: i,
		shape: {
			fill: i.fill,
			stroke: i.stroke,
			"stroke-width": i.strokeWidth,
			filter: i.shadow
		},
		line: {
			stroke: i.stroke,
			"stroke-width": i.strokeWidth
		},
		symbol: t.nodes.some((e) => g_(e.shape)) && e.value(`flowchartSymbolColor`) !== m1 ? e.color(`flowchartSymbolColor`) : void 0,
		head: {
			fill: i.arrow,
			opacity: void 0,
			"fill-opacity": void 0
		},
		cluster: a,
		laneStroke: s,
		collapsedLine: o,
		folded: c,
		embedBkg: u,
		embedFrame: d,
		slotOf: p,
		edgeLabel: m
	};
}
function g1({ ctx: e, inks: t }, n) {
	let r = t.get(n);
	return r === void 0 && !t.has(n) && t.set(n, r = e.theme.ink(n)), r;
}
const _1 = /* @__PURE__ */ new Map();
function v1(e, t, n, r, i, a) {
	var o;
	let s = i.config.flowchart, c = Cp(a), l = typeof (o = s?.stepDuration) == `number` && Number.isFinite(o) && o > 0 ? o : 1, u = c > 0 ? m(i.idPrefix ?? `mermaid`) : ``, d = c > 0 && s?.stepNumbers ? w1(e, t, n, r.heads) : void 0;
	return {
		stepCount: c,
		stepDuration: l,
		stepScope: u,
		edgePaths: d,
		badges: d ? cm(t, n, d, r.node.line, i.theme, (i.units ?? D).builder.labelPatch) : []
	};
}
function y1(e, t, n, r) {
	let i = t.flow ?? w_(e, n), a = t.lanes ?? s1(n, e, i, t), o = n.config.flowchart, s = h1(n.theme, i, !!a), { stepCount: c, stepDuration: l, stepScope: u, edgePaths: d, badges: f } = v1(r, t, i, s, n, e), p = {
		w: r,
		layout: t,
		flow: i,
		ctx: n,
		paint: s,
		warn: (e) => n.warn(e),
		lanes: a,
		inks: /* @__PURE__ */ new Map(),
		stepCount: c,
		stepDuration: l,
		stepScope: u,
		edgePaths: d
	}, m = xi(e.title, t.width, o?.titleTopMargin ?? 25, n, 18), h = m && n.theme.color(`textColor`);
	b1(p, e, lm(lo(t, m, o?.diagramPadding ?? 8), f)), p.paint.cluster && x1(p), r.open(`g`, {
		class: `edgePaths`,
		fill: `none`,
		stroke: p.paint.node.line,
		"stroke-width": p.paint.node.strokeWidth,
		"stroke-linecap": `round`
	});
	for (let e of i.edges) T1(p, e);
	if (r.close(), r.open(`g`, { class: `edgeLabels` }), p.paint.edgeLabel) for (let e of i.edges) E1(p, e);
	r.close();
	let g = e.tooltips.length > 0 ? new Map(e.tooltips) : _1;
	r.open(`g`, {
		class: `nodes`,
		fill: p.paint.node.text
	});
	for (let e of i.nodes) o0(p, e, g.get(e.id));
	r.close(), um(r, f), m && h && r.label(m.label, m.x, m.y, {
		class: `flowchartTitleText`,
		fill: h,
		"font-size": 18
	}), r.close();
}
function b1({ w: e, ctx: t, paint: n, stepCount: r }, i, a) {
	mi(e, t, {
		name: `flowchart`,
		viewBox: a,
		maxWidth: t.config.flowchart?.useMaxWidth !== !1,
		title: i.accTitle,
		desc: i.accDescr,
		reducedMotion: r > 0,
		attrs: {
			"font-family": n.node.font,
			"font-size": n.node.fontSize
		}
	});
}
function x1(e) {
	let { w: t, layout: n, flow: r, ctx: i, paint: a } = e, o = a.cluster;
	t.open(`g`, { class: `clusters` });
	let s = (e, n) => {
		let s = e.style.shape.fill, c = a.slotOf(e);
		t.open(`g`, {
			class: `cluster` + Ct(e.classes),
			"data-id": e.id,
			"data-ast": e.ast,
			"data-color-id": c?.id
		}), t.outline(`group`, `rect`, {
			x: n.x - n.width / 2,
			y: n.y - n.height / 2,
			width: n.width,
			height: n.height,
			fill: c?.fill ?? o.fill,
			stroke: c?.stroke ?? o.stroke,
			"stroke-width": o.strokeWidth,
			filter: a.node.shadow,
			...e.style.shape
		});
		let l = n.title.y < n.y ? r.titleTop : 0;
		t.label(e.label, n.title.x, n.title.y + l, {
			class: `cluster-label`,
			fill: s && i.theme.ink(s) || o.text,
			...e.style.text
		}), t.close();
	};
	if (e.lanes) e.lanes(e, s);
	else for (let e of r.groups) {
		let t = n.groups.get(e.id);
		t && s(e, t);
	}
	t.close();
}
function S1(e) {
	let t = e.stroke === `invisible` ? ` edge-thickness-invisible` : ` edge-thickness-${e.stroke === `thick` ? `thick` : `normal`} edge-pattern-${e.stroke === `dotted` ? `dotted` : `solid`}`, n = e.animate || e.animation ? ` edge-animation-${e.animation ?? `fast`}` : ``;
	return `edge flowchart-link` + t + n + Ct(e.classes);
}
function C1(e, t, n) {
	let r = e.edges.get(n.id);
	if (!r || r.points.length <= 1 || n.edge.stroke === `invisible`) return;
	let i = r.points.slice(), a = i.length - 1, { views: o, pads: s } = t;
	return i[0] = f1(i[0], o.get(n.source), e.nodes.get(n.source), s), i[a] = f1(i[a], o.get(n.target), e.nodes.get(n.target), s), {
		route: r,
		points: i
	};
}
function w1(e, t, n, r) {
	let i = /* @__PURE__ */ new Map();
	for (let a of n.edges) {
		let o = C1(t, n, a);
		if (!o) continue;
		let s = _n(e, o.route, a, mp(a.start, r), mp(a.end, r), [...o.points]);
		i.set(a.id, {
			path: s,
			points: o.points
		});
	}
	return i;
}
function T1({ w: e, layout: t, flow: n, paint: r, stepCount: i, stepDuration: a, stepScope: o, edgePaths: s }, c) {
	let l = c.edge, u = s ? s.get(c.id)?.path : function(e, t, n, r, i) {
		let a = C1(t, n, i);
		return a ? _n(e, a.route, i, mp(i.start, r), mp(i.end, r), a.points) : void 0;
	}(e, t, n, r.heads, c);
	if (e.open(`g`, {
		class: S1(l),
		"data-id": l.id,
		"data-ast": l.ast
	}), u) {
		let t = c.style.shape;
		e.outline(`edge`, `path`, function(e, t, n, r) {
			let i = e.stroke === `dotted`, a = e.stroke === `thick` ? 3.5 : void 0, o = i ? `2` : void 0, s = i && !r ? `butt` : void 0;
			return !r && p1(n) ? {
				d: t,
				"stroke-width": a,
				"stroke-dasharray": o,
				"stroke-linecap": s,
				fill: `none`
			} : {
				d: t,
				"stroke-width": a,
				"stroke-dasharray": o,
				"stroke-linecap": s,
				...n,
				...r && {
					"stroke-dasharray": `9,5`,
					"stroke-dashoffset": void 0
				},
				fill: `none`
			};
		}(l, u.d, t, nt(e, l)));
		let n = t.stroke === void 0 && t.opacity === void 0 && t[`stroke-opacity`] === void 0 ? r.head : {
			fill: t.stroke ?? r.node.arrow,
			opacity: t.opacity,
			"fill-opacity": t[`stroke-opacity`]
		};
		_p(e, c.start, {
			x: u.sx,
			y: u.sy,
			dx: u.sdx,
			dy: u.sdy
		}, n, r.heads), _p(e, c.end, {
			x: u.ex,
			y: u.ey,
			dx: u.edx,
			dy: u.edy
		}, n, r.heads), i > 0 && function(e) {
			let t = e.edge.step;
			return typeof t == `number` && Number.isSafeInteger(t) && t > 0;
		}(c) && em(e, {
			step: c.edge.step,
			count: i,
			stepDuration: a,
			d: u.d,
			color: t.stroke ?? r.node.line,
			scope: o,
			opacity: t.opacity,
			strokeOpacity: t[`stroke-opacity`]
		});
	}
	e.close();
}
function E1({ w: e, layout: t, ctx: n, paint: r }, i) {
	let a = t.edges.get(i.id)?.label;
	if (!a || i.label.width === 0) return;
	let { fill: o, text: s } = r.edgeLabel, c = p1(i.style.text) ? s : {
		fill: s.fill,
		...i.style.text
	};
	tr(e, i.label, a, i.edge.id, {
		fill: o,
		stroke: i.style.shape.stroke ?? r.node.line,
		text: c,
		patch: (n.units ?? D).builder.labelPatch
	});
}
function e0(e, t) {
	if (e.symbol && g_(t.shape)) return { stroke: e.symbol };
	if (e.embedFrame && t.block === `embed`) return { fill: e.embedFrame };
}
function t0(e, t, n, r) {
	return n === void 0 && p1(t.style.shape) ? r ? {
		...e.shape,
		...r
	} : e.shape : {
		fill: n?.fill ?? r?.fill ?? e.node.fill,
		stroke: n?.stroke ?? r?.stroke ?? e.node.stroke,
		"stroke-width": e.node.strokeWidth,
		filter: e.node.shadow,
		...t.style.shape
	};
}
function n0(e, t, n) {
	let r = e0(e, t), i = t0(e, t, n, r);
	return r?.stroke && n === void 0 && p1(t.style.shape) ? {
		shapeAttrs: i,
		lineAttrs: {
			stroke: r.stroke,
			"stroke-width": e.line[`stroke-width`]
		}
	} : {
		shapeAttrs: i,
		lineAttrs: function(e, t, n, r) {
			let i = n === void 0 && p1(t.style.shape) ? e.line : {
				stroke: r.stroke,
				"stroke-width": r[`stroke-width`]
			};
			return e.collapsedLine && t.shape === `collapsedGroup` && (i = n ? { stroke: n.stroke } : e.collapsedLine), ap(e.node, i, h_(t.shape));
		}(e, t, n, i)
	};
}
function r0({ w: e, flow: t, ctx: n, paint: r, warn: i }, a, o) {
	let s = a.vertex;
	a.block ? np(e, {
		width: a.w,
		height: a.h
	}, a.label.height, a.embed ?? null, {
		rx: t.pads.r > 0 ? t.pads.r : void 0,
		...o.shapeAttrs
	}, r.embedBkg) : s?.img ? function(e, t, n, r, i) {
		let a = t.vertex, o = b(n, {
			securityLevel: r,
			warn: i
		}), s = op(a.assetWidth, 80), c = op(a.assetHeight, 80);
		o && e.leaf(`image`, {
			href: o,
			x: -s / 2,
			y: up(t, c),
			width: s,
			height: c,
			preserveAspectRatio: a.constraint === `on` ? `xMidYMid meet` : `none`
		});
	}(e, a, s.img, n.securityLevel ?? `strict`, i) : s?.icon ? dp(e, a, o.shapeAttrs, a.style.shape.stroke ?? r.node.stroke, n, t.pads.pad) : u_({
		kind: a.shape,
		w: e,
		width: a.w,
		height: a.h,
		attrs: o.shapeAttrs,
		lines: o.lineAttrs,
		pads: t.pads,
		frame: a.frame
	});
}
function i0({ ctx: e, warn: t }, n) {
	if (n?.link !== void 0) return C(n.link, {
		securityLevel: e.securityLevel ?? `strict`,
		linkSchemes: e.linkSchemes,
		warn: t
	});
}
function a0({ w: e, paint: t }, n) {
	let r = function(e, t) {
		return {
			fill: `none`,
			stroke: e.node.stroke,
			"stroke-width": e.node.strokeWidth,
			...t.style.shape
		};
	}(t, n), { type: i, label: a } = n.fold;
	Sf(e, {
		width: n.w,
		height: n.h
	}, n.label, a, i.length, {
		frame: r,
		mark: r.stroke ?? t.node.stroke,
		...t.folded,
		title: n.style.text
	});
}
function o0(e, t, n) {
	let { w: r, layout: i, paint: a, warn: o } = e, s = i.nodes.get(t.id);
	if (!s) return;
	let c = t.vertex, l = a.slotOf(t), { block: u } = t;
	r.open(`g`, {
		class: (t.shape === `collapsedGroup` ? `node cluster collapsed` : t.block ? t.block === `folded` ? `node embed folded` : `node embed` : `node default`) + Ct(t.classes),
		"data-id": t.id,
		"data-ast": t.ast,
		"data-color-id": l?.id,
		transform: h(s.x, s.y),
		role: u ? `img` : void 0,
		"aria-label": u ? c?.text || t.id : void 0,
		cursor: St(t.classes)
	}), n && ro(r, `title`, n);
	let d = i0(e, c);
	d && r.open(`a`, {
		href: d,
		target: x(c?.linkTarget, o)
	}), u === `folded` ? a0(e, t) : (r0(e, d1(t, s, e.flow.pads), n0(a, t, l)), r.label(t.label, t.dx, t.dy, function(e, t) {
		let n = t.vertex, r = t.style.shape.fill, i = r && v_(t.shape) && !n?.img && !n?.icon ? g1(e, r) : void 0;
		return i === void 0 && p1(t.style.text) ? void 0 : {
			fill: i,
			...t.style.text
		};
	}(e, t))), d && r.close(), r.close();
}
function s0(e, t, n, r) {
	t.styledRows?.forEach((t, i) => {
		let a = n;
		for (let { text: n, ...o } of t) {
			let t = P(n);
			e.ownership?.mark(a, r + i, t, o), a += t;
		}
	});
}
function c0(e, t, n, r, i) {
	let a = n.embedText;
	F(e, t, r);
	let o = r.y + 1;
	if (n.label.width > 0) {
		i(e, n.label, r.x + 1, o, r.width - 2, n.style), o += n.label.lines.length;
		let a = r.x + r.width - 1;
		for (let n = r.x + 1; n < a; n++) e.set(n, o, t.solid.h);
		e.set(r.x, o, B(j(0, 1) | j(2, 1) | j(1, 1), t)), e.set(a, o, B(j(0, 1) | j(2, 1) | j(3, 1), t)), o += 1;
	}
	let s = r.y + r.height - 1 - o, c = r.x + Math.floor((r.width - a.columns) / 2), l = o + Math.floor((s - a.rows) / 2);
	R(e, c, l, a.text), s0(e, a, c, l);
}
function l0(e, t, n, r, i) {
	let a = n.fold.label;
	F(e, t, r, { marker: `+` });
	let o = r.x + r.width - 1, s = n.label.lines.length, c = r.y + Math.floor((r.height - s - 2) / 2);
	i(e, n.label, r.x + 1, c, r.width - 2, n.style);
	let l = c + s;
	for (let n = r.x + 1; n < o; n++) e.set(n, l, t.dotted.h);
	e.set(r.x, l, B(j(0, 1) | j(2, 1) | j(1, 1), t)), e.set(o, l, B(j(0, 1) | j(2, 1) | j(3, 1), t)), i(e, a, r.x + 1, l + 1, r.width - 2, n.style);
}
function u0(e, t) {
	return e === `img` || e === `icon` ? {} : ct(e, t);
}
function d0(e, t, n, r, i, a) {
	let o = mt(r);
	if (o.length === 0) return;
	let s = n.edge.stroke === `thick` ? 2 : 1, c = n.edge.stroke === `dotted` ? t.dotted : void 0, l = o.length - 1, u = {
		at: n.source,
		cell: o[0],
		into: k[i.source],
		marker: n.start
	}, d = {
		at: n.target,
		cell: o[l],
		into: k[i.target],
		marker: n.end
	};
	xn(e, t, o, u.into, d.into, {
		dotted: c,
		weight: s
	});
	for (let t of [u, d]) a.push({
		...t,
		owner: e.ownership?.owner,
		stroke: s === 2 ? `thick` : `light`
	});
}
function f0(e, t) {
	switch (t.marker) {
		case `arrow_point`: return ma(e.head, t.into);
		case `arrow_circle`: return e.circle;
		case `arrow_cross`: return e.cross;
	}
}
function p0(e, t) {
	let n = e.widths[0] ?? t.width, r = t.x + Math.floor((t.width - (e.left ? e.width : n)) / 2);
	return [{
		x: (e.left ? r + (e.indents[0] ?? 0) : r) - 1,
		y: t.y
	}, {
		x: r + n,
		y: t.y
	}];
}
function m0(e, t, n, r, i) {
	if (n.block === `folded`) return l0(e, t, n, r, i);
	if (n.embedText) return c0(e, t, n, r, i);
	F(e, t, r, u0(n.shape, t) ?? {}), wo(e, n.label, r, i, n.style);
}
function h0(e, t, n, r, i) {
	let a = e.ownership, o = [];
	for (let s of n.edges) {
		let n = i.edges.get(s.id), c = r.get(s.id);
		n && c && s.edge.stroke !== `invisible` && (a && (a.owner = U(`connector`, s.style)), d0(e, t, s, c, n.ports, o));
	}
	return o;
}
function g0(e, t, n, r, i = {}) {
	let a = new O(0, 0, i.ctx?.styleCells), o = a.ownership, s = o ? function(e) {
		return Ea(ai(e));
	}(r) : ai(r), c = e.groups.flatMap((e) => {
		let n = t.groups.get(e.id);
		return n && N(a, e.style, pt(n)), yn(a, r, [e], t, s, p0);
	}), l = h0(a, r, e, n, t), u = Sn(a, r, l, t, c, f0);
	gn(a, e.edges, t, s);
	for (let n of e.nodes) {
		let e = t.nodes.get(n.id);
		if (!e) continue;
		let i = pt(e);
		N(a, n.style, i), m0(a, r, n, i, s);
	}
	for (let e of l) o && e.owner && (o.owner = e.owner), !f0(r, e) && !u(e) && no(a, r.tee, r.name === `unicode`, e, e.stroke === `thick` ? 2 : 1);
	return rr(a, i.title, i.maxWidth, i.ctx);
}
const _0 = {
	style: `colours and styles (style, classDef, linkStyle)`,
	curve: `edge curves`,
	image: `images and icons (labels kept)`,
	emphasis: `support for some inline label styles`,
	link: `links, tooltips and callbacks`,
	animation: `edge animation`,
	accessibility: `accTitle and accDescr`
}, v0 = {
	style: [
		`Style`,
		`ClassDef`,
		`Class`,
		`LinkStyle`
	],
	curve: [`LinkStyle`],
	image: [],
	emphasis: [],
	link: [`Click`],
	animation: [],
	accessibility: [`AccTitle`, `AccDescr`]
};
function y0(e, t, n, r) {
	for (let i of t) fr(i, i.edge.ast, !0, n, r), (i.edge.interpolate ?? e.defaultInterpolate) !== void 0 && r(`curve`, i.edge.ast), (i.edge.step !== void 0 || i.edge.animate || i.edge.animation !== void 0) && r(`animation`, i.edge.ast);
}
function b0(e, t, n, r) {
	let i = {
		style: void 0,
		curve: void 0,
		image: void 0,
		emphasis: void 0,
		link: void 0,
		animation: void 0,
		accessibility: void 0
	}, a = (e, t) => {
		let n = i[e] ??= /* @__PURE__ */ new Set();
		t && n.add(t);
	}, o = [...t.groups, ...t.nodes], s = new Map(o.map((e) => [e.id, e.ast]));
	(function(e, t, n) {
		for (let r of e) fr(r, r.ast, !1, t, n), (r.vertex?.img || r.vertex?.icon) && n(`image`, r.ast);
	})(o, r, a), y0(e, t.edges, r, a), n !== void 0 && n !== `rounded` && a(`curve`);
	for (let t of e.vertices) t.link && a(`link`, s.get(t.id) ?? t.ast);
	for (let [t] of e.tooltips) a(`link`, s.get(t));
	for (let t of e.callbacks) a(`link`, s.get(t.id));
	return (e.accTitle || e.accDescr) && a(`accessibility`), i;
}
function x0(e, t) {
	let n = [], r = [];
	for (let i of e.nodes) u0(i.shape, t) || (n.includes(i.shape) || n.push(i.shape), r.push(i.ast));
	if (n.length !== 0) return {
		code: `ASCII_SHAPE`,
		shapes: n,
		astIds: r,
		message: `Text output draws these shapes as plain boxes: ${n.join(`, `)}.`
	};
}
function S0(e, t, n, r, i, a = !1) {
	let o = b0(e, t, i, a), s = /* @__PURE__ */ new Map();
	xa(r, s);
	let c = Object.keys(_0).flatMap((e) => {
		let n = o[e];
		if (!n) return [];
		let i = a && e === `style` ? function(e, t, n) {
			let r = [...e.nodes, ...e.groups].filter((e) => t.has(e.ast));
			return Ca(r, e.edges.some((e) => t.has(e.edge.ast)), n);
		}(t, n, r) : v0[e].flatMap((e) => s.get(e) ?? []);
		for (let e of i) n.add(e);
		return [it(e, [...n], _0[e])];
	}), l = x0(t, n);
	return l && c.push(l), c;
}
var C0 = e({ ascii: () => T0 });
const w0 = (e) => V(e.config);
function T0(e, t, n) {
	let r = t.flow?.graph.grid === void 0 ? function(e, t) {
		let { padding: n } = M(t.config);
		return c1(e, {
			...t,
			measurer: ft,
			units: y(n)
		});
	}(e, n) : t, i = r.flow, a = w0(n), { routes: o, unresolved: s } = ra(i.graph, r), c = mf(e, n.config) ?? n.config.curve, l = S0(e, i, a, n.ast, c, !!n.styleCells), u = wi(n.title, n, l), d = new Map(i.edges.map((e) => [e.id, e.edge.ast])), f = at(s, `edges`, (e) => d.get(e) ?? []);
	f && n.warn(f);
	let p = n.config.ascii?.maxWidth;
	return g0(i, r, o, a, {
		title: u,
		ctx: n,
		...p === void 0 ? {} : { maxWidth: p }
	});
}
const E0 = [
	`January`,
	`February`,
	`March`,
	`April`,
	`May`,
	`June`,
	`July`,
	`August`,
	`September`,
	`October`,
	`November`,
	`December`
], ev = [
	`Sunday`,
	`Monday`,
	`Tuesday`,
	`Wednesday`,
	`Thursday`,
	`Friday`,
	`Saturday`
];
function tv(e) {
	return !Number.isNaN(e.getTime());
}
function J(e, t) {
	let n = String(e);
	return n.length >= t ? n : `0`.repeat(t - n.length) + n;
}
function nv(e) {
	let t = [
		`th`,
		`st`,
		`nd`,
		`rd`
	], n = e % 100;
	return e + (t[(n - 20) % 10] || t[n] || t[0]);
}
function rv(e) {
	let t = -Math.round(e.getTimezoneOffset() / 15) * 15;
	return t === 0 ? 0 : t;
}
function iv(e) {
	let t = rv(e), n = Math.abs(t);
	return (t >= 0 ? `+` : `-`) + J(Math.floor(n / 60), 2) + `:` + J(n % 60, 2);
}
function av(e) {
	return e.getDay() || 7;
}
function ov(e, t) {
	let n = new Date(e);
	return n.setDate(n.getDate() + t), n;
}
function sv(e, t) {
	let n = new Date(e);
	return n.setDate(1), t(n), n.setDate(Math.min(e.getDate(), function(e) {
		let t = new Date(e.getFullYear(), e.getMonth() + 1, 0);
		return t.setHours(23, 59, 59, 999), t.getDate();
	}(n))), n;
}
function cv(e, t, n) {
	switch (n) {
		case `M`: return sv(e, (n) => n.setMonth(e.getMonth() + t));
		case `y`: return sv(e, (n) => n.setFullYear(e.getFullYear() + t));
		case `d`: return ov(e, Math.round(t));
		case `w`: return ov(e, Math.round(7 * t));
		case `h`: return new Date(e.getTime() + t * 36e5);
		case `m`: return new Date(e.getTime() + t * 6e4);
		case `s`: return new Date(e.getTime() + t * 1e3);
		case `ms`: return new Date(e.getTime() + t);
	}
}
function lv(e) {
	return ov(e, 4 - av(e));
}
function uv(e) {
	let t = lv(e), n = new Date(t.getFullYear(), 0, 1), r = av(n), i = ov(n, 4 - r + (r > 4 ? 7 : 0)), a = (rv(i) - rv(t)) * 6e4, o = (t.getTime() - i.getTime() - a) / 6048e5;
	return (o < 0 ? Math.ceil(o) || 0 : Math.floor(o)) + 1;
}
const dv = /Q|wo|ww|w|WW|W|zzz|z|gggg|GGGG|Do|X|x|k{1,2}|S/g, fv = /YYYY|YY|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, pv = /* @__PURE__ */ new Map([
	[`Q`, (e) => String(Math.ceil((e.getMonth() + 1) / 3))],
	[`Do`, (e) => `[` + nv(e.getDate()) + `]`],
	[`GGGG`, (e) => String(lv(e).getFullYear())],
	[`W`, (e) => String(uv(e))],
	[`WW`, (e) => J(uv(e), 2)],
	[`k`, (e) => String(e.getHours() || 24)],
	[`kk`, (e) => J(e.getHours() || 24, 2)],
	[`X`, (e) => String(Math.floor(e.getTime() / 1e3))],
	[`x`, (e) => String(e.getTime())]
]), mv = /* @__PURE__ */ new Set([
	`gggg`,
	`wo`,
	`w`,
	`ww`,
	`z`,
	`zzz`
]), hv = (e) => e.getHours() % 12 || 12, gv = /* @__PURE__ */ new Map([
	[`YY`, (e) => String(e.getFullYear()).slice(-2)],
	[`YYYY`, (e) => J(e.getFullYear(), 4)],
	[`M`, (e) => String(e.getMonth() + 1)],
	[`MM`, (e) => J(e.getMonth() + 1, 2)],
	[`MMM`, (e) => E0[e.getMonth()].slice(0, 3)],
	[`MMMM`, (e) => E0[e.getMonth()]],
	[`D`, (e) => String(e.getDate())],
	[`DD`, (e) => J(e.getDate(), 2)],
	[`d`, (e) => String(e.getDay())],
	[`dd`, (e) => ev[e.getDay()].slice(0, 2)],
	[`ddd`, (e) => ev[e.getDay()].slice(0, 3)],
	[`dddd`, (e) => ev[e.getDay()]],
	[`H`, (e) => String(e.getHours())],
	[`HH`, (e) => J(e.getHours(), 2)],
	[`h`, (e) => String(hv(e))],
	[`hh`, (e) => J(hv(e), 2)],
	[`a`, (e) => e.getHours() < 12 ? `am` : `pm`],
	[`A`, (e) => e.getHours() < 12 ? `AM` : `PM`],
	[`m`, (e) => String(e.getMinutes())],
	[`mm`, (e) => J(e.getMinutes(), 2)],
	[`s`, (e) => String(e.getSeconds())],
	[`ss`, (e) => J(e.getSeconds(), 2)],
	[`SSS`, (e) => J(e.getMilliseconds(), 3)],
	[`Z`, iv],
	[`ZZ`, (e) => iv(e).replace(`:`, ``)]
]);
function* _v(e) {
	let t = 0, n = e.indexOf(`[`);
	for (; n !== -1;) {
		let r = e.indexOf(`]`, n + 1);
		if (r === -1) break;
		r > n + 1 && (t < n && (yield {
			text: e.slice(t, n),
			literal: !1
		}), yield {
			text: e.slice(n, r + 1),
			literal: !0
		}, t = r + 1), n = e.indexOf(`[`, r + 1);
	}
	t < e.length && (yield {
		text: e.slice(t),
		literal: !1
	});
}
function vv(e, t) {
	if (!tv(e)) return `Invalid Date`;
	let n = t || `YYYY-MM-DDTHH:mm:ssZ`;
	if (n === `YYYY-MM-DD`) return function(e) {
		let t = e.getFullYear(), n = e.getMonth() + 1, r = e.getDate();
		return (t >= 1e3 && t <= 9999 ? t : J(t, 4)) + (n < 10 ? `-0` : `-`) + n + (r < 10 ? `-0` : `-`) + r;
	}(e);
	let r = ``;
	for (let { text: t, literal: i } of _v(n)) {
		if (!i && t.match(dv)?.some((e) => mv.has(e))) return;
		r += i ? t : t.replace(dv, (t) => pv.get(t)?.(e) ?? t);
	}
	let i = ``;
	for (let { text: t, literal: n } of _v(r)) i += n ? t.slice(1, -1) : t.replace(fv, (t) => gv.get(t)?.(e) ?? t);
	return i;
}
const yv = /(\[[^[]*\])|([-_:/.,()\s]+)|(A|a|Q|YYYY|YY?|ww?|MM?M?M?|Do|DD?|hh?|HH?|mm?|ss?|S{1,3}|z|ZZ?)/g, bv = /\d/, xv = /\d\d/, Sv = /\d{3}/, Cv = /\d{4}/, wv = /\d\d?/, Tv = /[+-]?\d+/, Ev = /[+-]\d\d:?(\d\d)?|Z/, ey = /\d*[^-_:/,()\s\d]+/;
function Y(e) {
	return (t, n) => (t[e] = +n, !0);
}
const ty = (e, t) => {
	if (t === `Z`) return e.offset = 0, !0;
	let n = t.match(/([+-]|\d\d)/g), r = n[1] * 60 + (+(n[2] ?? 0) || 0);
	return e.offset = r === 0 ? 0 : n[0] === `+` ? -r : r, !0;
};
function ny(e) {
	return (t, n) => {
		let r = e.indexOf(n) + 1;
		return r < 1 ? !1 : (t.month = r % 12 || r, !0);
	};
}
const ry = /* @__PURE__ */ new Map([
	[`A`, {
		re: ey,
		read: (e, t) => (e.afternoon = t === `PM`, !0)
	}],
	[`a`, {
		re: ey,
		read: (e, t) => (e.afternoon = t === `pm`, !0)
	}],
	[`Q`, {
		re: bv,
		read: (e, t) => (e.month = (t - 1) * 3 + 1, !0)
	}],
	[`S`, {
		re: bv,
		read: (e, t) => (e.milliseconds = t * 100, !0)
	}],
	[`SS`, {
		re: xv,
		read: (e, t) => (e.milliseconds = t * 10, !0)
	}],
	[`SSS`, {
		re: Sv,
		read: (e, t) => (e.milliseconds = +t, !0)
	}],
	[`s`, {
		re: wv,
		read: Y(`seconds`)
	}],
	[`ss`, {
		re: wv,
		read: Y(`seconds`)
	}],
	[`m`, {
		re: wv,
		read: Y(`minutes`)
	}],
	[`mm`, {
		re: wv,
		read: Y(`minutes`)
	}],
	[`H`, {
		re: wv,
		read: Y(`hours`)
	}],
	[`h`, {
		re: wv,
		read: Y(`hours`)
	}],
	[`HH`, {
		re: wv,
		read: Y(`hours`)
	}],
	[`hh`, {
		re: wv,
		read: Y(`hours`)
	}],
	[`D`, {
		re: wv,
		read: Y(`day`)
	}],
	[`DD`, {
		re: xv,
		read: Y(`day`)
	}],
	[`Do`, {
		re: ey,
		read: (e, t) => {
			let n = /\d+/.exec(t);
			if (!n) return !1;
			e.day = +n[0], e.dayGiven = !0;
			for (let n = 1; n <= 31; n++) nv(n) === t && (e.day = n);
			return !0;
		}
	}],
	[`w`, {
		re: wv,
		read: Y(`week`)
	}],
	[`ww`, {
		re: xv,
		read: Y(`week`)
	}],
	[`M`, {
		re: wv,
		read: Y(`month`)
	}],
	[`MM`, {
		re: xv,
		read: Y(`month`)
	}],
	[`MMM`, {
		re: ey,
		read: ny(E0.map((e) => e.slice(0, 3)))
	}],
	[`MMMM`, {
		re: ey,
		read: ny(E0)
	}],
	[`Y`, {
		re: Tv,
		read: Y(`year`)
	}],
	[`YY`, {
		re: xv,
		read: (e, t) => (e.year = +t + (+t > 68 ? 1900 : 2e3), !0)
	}],
	[`YYYY`, {
		re: Cv,
		read: Y(`year`)
	}],
	[`Z`, {
		re: Ev,
		read: ty
	}],
	[`ZZ`, {
		re: Ev,
		read: ty
	}]
]);
function iy(e) {
	for (let { text: t, literal: n } of _v(e)) if (!n && /[Ll]/.test(t)) return null;
	let t = e.match(yv);
	return t ? t.map((e) => ry.get(e) ?? e.replace(/^\[|\]$/g, ``)) : null;
}
const ay = (e, t) => e || t;
function oy(e, t) {
	{
		let t = e;
		t.afternoon !== void 0 && t.hours !== void 0 && (t.afternoon ? t.hours < 12 && (t.hours += 12) : t.hours === 12 && (t.hours = 0));
	}
	let n = 1;
	e.dayGiven || e.day ? n = e.day : !e.year && !e.month && (n = t.getDate());
	let r = ay(e.year ?? 0, t.getFullYear()), i = 0;
	(!e.year || e.month) && (i = e.month > 0 ? e.month - 1 : t.getMonth());
	let a = e.hours ?? 0, o = e.minutes ?? 0, s = e.seconds ?? 0, c = e.milliseconds ?? 0;
	if (e.offset !== void 0) return new Date(Date.UTC(r, i, n, a, o, s, c + e.offset * 6e4));
	if (!e.week) return new Date(r, i, n, a, o, s, c);
}
function sy(e, t, n) {
	if (t === `x` || t === `X`) return /* @__PURE__ */ new Date((t === `X` ? 1e3 : 1) * Number(e));
	let r = iy(t);
	if (!r) return;
	let i = {}, a = e, o = 0;
	for (let e of r) {
		if (typeof e == `string`) {
			o += e.length;
			continue;
		}
		let t = e.re.exec(a.slice(o));
		if (!t || !e.read(i, t[0])) return;
		a = a.replace(t[0], ``);
	}
	return oy(i, n);
}
function cy(e, t, n) {
	let r = sy(e, t, n);
	return r && tv(r) && vv(r, t) === e ? r : void 0;
}
const ly = /^(\d+(?:\.\d+)?)([Mdhmswy]|ms)$/, uy = /^\d+$/;
function dy(e) {
	let t = ly.exec(e.trim());
	return t ? [Number.parseFloat(t[1]), t[2]] : [NaN, `ms`];
}
function fy(e, t, n) {
	let r = e.trim(), i = t.trim();
	if ((i === `x` || i === `X`) && uy.test(r)) return new Date(Number(r));
	let a = cy(r, i, n);
	if (a) return a;
	let o = new Date(r), s = o.getFullYear();
	return tv(o) && s >= -1e4 && s <= 1e4 ? o : void 0;
}
function py(e, t, n) {
	return cy(e.trim(), t.trim(), n);
}
const my = 1e3, hy = 60 * my, gy = 60 * hy, _y = 24 * gy, vy = 7 * _y, yy = 30 * _y, by = 365 * _y;
function xy(e) {
	e.setHours(0, 0, 0, 0);
}
function Sy(e) {
	return {
		floor(t) {
			t.setDate(t.getDate() - (t.getDay() + 7 - e) % 7), xy(t);
		},
		offset: (e, t) => e.setDate(e.getDate() + t * 7),
		cycle: 1 / 0,
		ms: vy
	};
}
const Cy = {
	millisecond: {
		floor: () => void 0,
		offset: (e, t) => e.setTime(+e + t),
		cycle: 1 / 0,
		ms: 1
	},
	second: {
		floor: (e) => e.setTime(+e - e.getMilliseconds()),
		offset: (e, t) => e.setTime(+e + t * my),
		field: (e) => e.getUTCSeconds(),
		cycle: 60,
		ms: my
	},
	minute: {
		floor: (e) => e.setTime(+e - e.getMilliseconds() - e.getSeconds() * my),
		offset: (e, t) => e.setTime(+e + t * hy),
		field: (e) => e.getMinutes(),
		cycle: 60,
		ms: hy
	},
	hour: {
		floor: (e) => e.setTime(+e - e.getMilliseconds() - e.getSeconds() * my - e.getMinutes() * hy),
		offset: (e, t) => e.setTime(+e + t * gy),
		field: (e) => e.getHours(),
		cycle: 24,
		ms: gy
	},
	day: {
		floor: xy,
		offset: (e, t) => e.setDate(e.getDate() + t),
		field: (e) => e.getDate() - 1,
		cycle: 31,
		ms: _y
	},
	month: {
		floor(e) {
			e.setDate(1), xy(e);
		},
		offset: (e, t) => e.setMonth(e.getMonth() + t),
		field: (e) => e.getMonth(),
		cycle: 12,
		ms: 2628e6
	},
	year: {
		floor(e) {
			e.setMonth(0, 1), xy(e);
		},
		offset: (e, t) => e.setFullYear(e.getFullYear() + t),
		cycle: 1 / 0,
		ms: by
	}
};
function wy(e, t, n) {
	return Math.floor((+t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * hy) / n);
}
function Ty(e, t, n) {
	let r = e === `week` ? Sy(n) : Cy[e];
	if (t <= 1) return r;
	if (e === `millisecond`) return {
		...r,
		floor: (e) => e.setTime(Math.floor(+e / t) * t),
		offset: (e, n) => e.setTime(+e + n * t)
	};
	if (e === `year`) return {
		...r,
		floor(e) {
			e.setFullYear(Math.floor(e.getFullYear() / t) * t), r.floor(e);
		},
		offset: (e, n) => e.setFullYear(e.getFullYear() + n * t)
	};
	if (e === `week`) {
		let e = /* @__PURE__ */ new Date(0);
		return r.floor(e), {
			...r,
			floor(n) {
				r.floor(n), r.offset(n, -function(e, t) {
					return (e % t + t) % t;
				}(wy(e, n, vy), t));
			},
			offset: (e, n) => r.offset(e, n * t)
		};
	}
	let i = r.field, a = (e) => i(e) % t === 0;
	return {
		...r,
		floor(e) {
			for (r.floor(e); Number.isFinite(+e) && !a(e); r.floor(e)) e.setTime(e - 1);
		},
		offset(e, t) {
			for (let n = 0; n < t && Number.isFinite(+e); n++) do
				r.offset(e, 1);
			while (Number.isFinite(+e) && !a(e));
		}
	};
}
function Ey(e, t, n, r) {
	let i = /* @__PURE__ */ new Date(t - 1);
	e.floor(i), e.offset(i, 1), e.floor(i);
	let a = [], o = -1 / 0;
	for (; +i <= n && +i > o;) {
		if (a.length >= r) return;
		o = +i, a.push(o), e.offset(i, 1), e.floor(i);
	}
	return a;
}
function e2(e, t, n) {
	let r = (t - e) / Math.max(0, n), i = Math.floor(Math.log10(r)), a = r / 10 ** i, o = 1;
	return a >= Math.sqrt(50) ? o = 10 : a >= Math.sqrt(10) ? o = 5 : a >= Math.SQRT2 && (o = 2), 10 ** i * o;
}
const t2 = [
	[
		`second`,
		1,
		my
	],
	[
		`second`,
		5,
		5 * my
	],
	[
		`second`,
		15,
		15 * my
	],
	[
		`second`,
		30,
		30 * my
	],
	[
		`minute`,
		1,
		hy
	],
	[
		`minute`,
		5,
		5 * hy
	],
	[
		`minute`,
		15,
		15 * hy
	],
	[
		`minute`,
		30,
		30 * hy
	],
	[
		`hour`,
		1,
		gy
	],
	[
		`hour`,
		3,
		3 * gy
	],
	[
		`hour`,
		6,
		6 * gy
	],
	[
		`hour`,
		12,
		12 * gy
	],
	[
		`day`,
		1,
		_y
	],
	[
		`day`,
		2,
		2 * _y
	],
	[
		`week`,
		1,
		vy
	],
	[
		`month`,
		1,
		yy
	],
	[
		`month`,
		3,
		3 * yy
	],
	[
		`year`,
		1,
		by
	]
];
function n2(e, t, n) {
	let r = (t - e) / n, i = 0, a;
	for (; i < t2.length && t2[i][2] <= r;) i++;
	if (i === t2.length) a = Ty(`year`, Math.max(1, e2(e / by, t / by, n)), 0);
	else if (i === 0) a = Ty(`millisecond`, Math.max(e2(e, t, n), 1), 0);
	else {
		let [e, t] = t2[r / t2[i - 1][2] < t2[i][2] / r ? i - 1 : i];
		a = Ty(e, t, 0);
	}
	return Ey(a, e, t, 4 * n + 8) ?? [];
}
const r2 = /^([1-9]\d*)(millisecond|second|minute|hour|day|week|month)$/, i2 = [
	`sunday`,
	`monday`,
	`tuesday`,
	`wednesday`,
	`thursday`,
	`friday`,
	`saturday`
];
function a2(e, t, n, r, i) {
	let a = r2.exec(e);
	if (!a) return;
	let o = parseInt(a[1], 10), s = Ty(a[2], o, Math.max(0, i2.indexOf(t)));
	if (!((r - n) / (Math.min(o, s.cycle) * s.ms) > i)) return Ey(s, n, r, i);
}
function X(e, t, n) {
	let r = e < 0 ? `-` : ``, i = String(r ? -e : e);
	return r + (i.length < n ? t.repeat(n - i.length) + i : i);
}
function o2(e, t) {
	let n = /* @__PURE__ */ new Date(+e);
	return t.floor(n), n;
}
function s2(e, t) {
	let n = Sy(t), r = o2(e, Cy.year);
	return wy(o2(/* @__PURE__ */ new Date(r - 1), n), o2(e, n), vy);
}
function c2(e) {
	let t = Sy(4), n = e.getDay(), r = o2(n >= 4 || n === 0 ? e : /* @__PURE__ */ new Date(e - 1), t);
	return n >= 4 || n === 0 || (t.offset(r, 1), t.floor(r)), r;
}
const l2 = /* @__PURE__ */ new Map([
	[`-`, ``],
	[`_`, ` `],
	[`0`, `0`]
]);
function u2(e, t) {
	let n = ``, r = 0, i = e.length;
	for (let a = 0; a < i; a++) {
		if (e.charCodeAt(a) !== 37) continue;
		n += e.slice(r, a);
		let i = e.charAt(++a), o = l2.get(i);
		o === void 0 ? o = i === `e` ? ` ` : `0` : i = e.charAt(++a), n += p2(i, t, o), r = a + 1;
	}
	return n + e.slice(r);
}
const d2 = (e, t) => X(e.getDate(), t, 2), f2 = /* @__PURE__ */ new Map([
	[`a`, (e) => ev[e.getDay()].slice(0, 3)],
	[`A`, (e) => ev[e.getDay()]],
	[`b`, (e) => E0[e.getMonth()].slice(0, 3)],
	[`B`, (e) => E0[e.getMonth()]],
	[`c`, (e) => u2(`%x, %X`, e)],
	[`d`, d2],
	[`e`, d2],
	[`f`, (e, t) => X(e.getMilliseconds(), t, 3) + `000`],
	[`g`, (e, t) => X(c2(e).getFullYear() % 100, t, 2)],
	[`G`, (e, t) => X(c2(e).getFullYear() % 1e4, t, 4)],
	[`H`, (e, t) => X(e.getHours(), t, 2)],
	[`I`, (e, t) => X(e.getHours() % 12 || 12, t, 2)],
	[`j`, (e, t) => X(1 + wy(o2(e, Cy.year), o2(e, Cy.day), _y), t, 3)],
	[`L`, (e, t) => X(e.getMilliseconds(), t, 3)],
	[`m`, (e, t) => X(e.getMonth() + 1, t, 2)],
	[`M`, (e, t) => X(e.getMinutes(), t, 2)],
	[`p`, (e) => e.getHours() >= 12 ? `PM` : `AM`],
	[`q`, (e) => String(1 + Math.floor(e.getMonth() / 3))],
	[`Q`, (e) => String(+e)],
	[`s`, (e) => String(Math.floor(e / 1e3))],
	[`S`, (e, t) => X(e.getSeconds(), t, 2)],
	[`u`, (e) => String(e.getDay() || 7)],
	[`U`, (e, t) => X(s2(e, 0), t, 2)],
	[`V`, (e, t) => X(function(e) {
		let t = c2(e), n = o2(t, Cy.year);
		return wy(o2(n, Sy(4)), t, vy) + +(n.getDay() === 4);
	}(e), t, 2)],
	[`w`, (e) => String(e.getDay())],
	[`W`, (e, t) => X(s2(e, 1), t, 2)],
	[`x`, (e) => u2(`%-m/%-d/%Y`, e)],
	[`X`, (e) => u2(`%-I:%M:%S %p`, e)],
	[`y`, (e, t) => X(e.getFullYear() % 100, t, 2)],
	[`Y`, (e, t) => X(e.getFullYear() % 1e4, t, 4)],
	[`Z`, function(e) {
		let t = e.getTimezoneOffset(), n = Math.abs(t);
		return (t > 0 ? `-` : `+`) + X(Math.floor(n / 60), `0`, 2) + X(n % 60, `0`, 2);
	}],
	[`%`, () => `%`]
]);
function p2(e, t, n) {
	return f2.get(e)?.(t, n) ?? e;
}
const m2 = {
	defaults: {
		titleTopMargin: 25,
		barHeight: 20,
		barGap: 4,
		topPadding: 50,
		rightPadding: 75,
		leftPadding: 75,
		gridLineStartPadding: 35,
		fontSize: 11,
		sectionFontSize: 11,
		numberSectionStyles: 4,
		axisFormat: `%Y-%m-%d`,
		weekday: `sunday`
	},
	width: 1200,
	barRadius: 3,
	bandOffset: 2,
	bandRightTrim: .5,
	milestoneCentre: .5,
	milestoneScale: .8,
	vertWidth: .08,
	vertOverhang: 2,
	vertLabelGap: 60,
	vertFontSize: 15,
	labelBaselineLift: 2,
	labelGap: 5,
	labelRightRoom: 1.5,
	sectionX: 10,
	sectionLineEm: 1,
	axisBottomGap: 50,
	tickFontSize: 10,
	tickPadding: 3,
	tickLabelEm: 1,
	tickCount: 10,
	tickUnitMs: {
		millisecond: 1,
		second: 1e3,
		minute: 6e4,
		hour: 36e5,
		day: 864e5,
		week: 6048e5,
		month: 2628e6
	},
	maxTicks: 1e4,
	excludeSpanMonths: 72,
	titleFontSize: 18,
	weightNormal: 400,
	weightBold: 700,
	barStrokeWidth: 2,
	todayStrokeWidth: 2,
	bandOpacity: .2,
	tickOpacity: .8,
	milestoneRotation: 45,
	halfTurnDegrees: 180,
	styledSlots: 4
};
function h2(e) {
	return e.active ? e.crit ? `activeCrit` : `active` : e.done ? e.crit ? `doneCrit` : `done` : e.crit ? `crit` : `task`;
}
const g2 = {
	task: {
		fill: `taskBkgColor`,
		stroke: `taskBorderColor`
	},
	active: {
		fill: `activeTaskBkgColor`,
		stroke: `activeTaskBorderColor`
	},
	done: {
		fill: `doneTaskBkgColor`,
		stroke: `doneTaskBorderColor`
	},
	crit: {
		fill: `critBkgColor`,
		stroke: `critBorderColor`
	},
	activeCrit: {
		fill: `activeTaskBkgColor`,
		stroke: `critBorderColor`
	},
	doneCrit: {
		fill: `doneTaskBkgColor`,
		stroke: `critBorderColor`
	}
}, _2 = {
	0: `sectionBkgColor`,
	1: `altSectionBkgColor`,
	2: `sectionBkgColor2`,
	3: `altSectionBkgColor`
}, Z = {
	text: `textColor`,
	title: `titleColor`,
	exclude: `excludeBkgColor`,
	grid: `gridColor`,
	today: `todayLineColor`,
	vert: `vertLineColor`,
	inside: `taskTextColor`,
	crit: `critTextColor`,
	outside: `taskTextOutsideColor`,
	dark: `taskTextDarkColor`
}, v2 = n(`#003163`), y2 = (e) => e < m2.styledSlots;
function b2(e) {
	let t = y2(e.slot) ? g2[h2(e)] : void 0, n = e.kind === `vert` ? Z.vert : t?.stroke;
	return {
		fill: t?.fill ?? Z.text,
		...n ? { stroke: n } : {}
	};
}
function x2(e) {
	let t = y2(e.slot), n = e.label.side !== `inside`;
	return t && n && e.done ? Z.outside : e.clickable ? v2 : t && e.active && e.crit ? Z.dark : e.kind === `vert` ? Z.vert : t && (e.active || e.done) ? Z.dark : n ? t ? Z.outside : Z.dark : function(e, t) {
		return e ? t ? Z.crit : Z.inside : Z.text;
	}(t, e.crit);
}
const S2 = (e) => _2[e] ?? Z.text, C2 = (e) => y2(e) ? Z.title : Z.text;
function w2(e, t) {
	let n = /* @__PURE__ */ new Map(), r = (t) => {
		let r = n.get(t);
		return r === void 0 && n.set(t, r = e.color(t)), r;
	}, i = (e, t) => e ? r(t) : `none`, a = t.bottomAxis.ticks.length > 0;
	return {
		bars: t.bars.map((e) => {
			let { fill: t, stroke: n } = b2(e);
			return {
				fill: r(t),
				...n ? { stroke: r(n) } : {}
			};
		}),
		labels: t.bars.map((e) => {
			let t = x2(e);
			return t === v2 ? v2 : r(t);
		}),
		bands: t.bands.map((e) => r(S2(e.slot))),
		sections: t.sections.map((e) => r(C2(e.slot))),
		exclude: i(t.excludes.length > 0, Z.exclude),
		grid: i(a, Z.grid),
		tickText: i(a, Z.text),
		today: i(t.today !== void 0, Z.today),
		title: i(t.title !== void 0, Z.title)
	};
}
var T2 = e({ ascii: () => c4 });
function E2(e) {
	let t = [
		e.done && `done`,
		e.active && `active`,
		e.crit && `critical`,
		e.milestone && `milestone`,
		e.kind === `vert` && `vertical`
	].filter(Boolean);
	return t.length ? ` [` + t.join(`, `) + `]` : ``;
}
function e4(e) {
	let t;
	for (let n of e.ast?.children ?? []) n.type === `Setting` && `setting` in n && n.setting === `todayMarker` && (t = n.id);
	return t;
}
function t4(e, t, n) {
	let r = En({
		link: `links and callbacks`,
		accessibility: `accessibility metadata`
	}, {
		link: [`Click`],
		accessibility: [`AccTitle`, `AccDescr`]
	}), i;
	if (t.today?.style) {
		let e = S(t.today.style.split(`,`), (e) => n.warn(e)), r = e.shape.stroke;
		typeof r == `string` && d(r) && (i = r), (!n.styleCells || !i || Object.keys(e.shape).some((e) => e !== `stroke`) || Object.keys(e.text).length) && n.colours.lose(e4(n));
	}
	for (let t of e.clicks) r.add(`link`, t.ast);
	for (let e of r.warnings(n.ast)) n.warn(e);
	return {
		role: `axis`,
		...G(i ?? (t.today && n.colours.variable(`todayLineColor`)))
	};
}
function n4(e, t) {
	let n = e.today ? 5 : 0;
	for (let t of e.bars) n = Math.max(n, t.label.text.width + E2(t).length);
	e.excludes.length && (n = Math.max(n, 8));
	let r = t - n < 14, i = r ? 0 : n + 2, a = e.bottomAxis.ticks.reduce((e, t) => Math.max(e, P(t.label)), 1), o = Math.max(2, Math.min(64, t - i - a + 1)), { start: s, end: c } = e.domain;
	return {
		left: i,
		width: o,
		stacked: r,
		column: (e) => {
			let t = c === s ? .5 : (e - s) / (c - s);
			return i + Math.round(Math.min(1, Math.max(0, t)) * (o - 1));
		}
	};
}
function r4(e, t, n, r, i) {
	let a = V(i.config), o = {
		role: `axis`,
		...G(i.colours.variable(`gridColor`))
	}, s = {
		role: `axis`,
		...G(i.colours.variable(`textColor`))
	};
	L(e, n.left, r + 1, a.solid.h.repeat(n.width), o);
	let c = n.left, l = t.bottomAxis.ticks, u = () => [.../* @__PURE__ */ new Set([t.domain.start, t.domain.end])].map((e) => ({
		time: e,
		label: u2(`%Y-%m-%d`, new Date(e))
	}));
	for (let t of l.length ? l : u()) {
		let i = n.column(t.time);
		i < c || (L(e, i, r, t.label, s), L(e, i, r + 1, a.tee.up, o), c = i + P(t.label) + 1);
	}
}
function i4(e) {
	let t = new Date(e);
	return t.getMilliseconds() ? u2(`%Y-%m-%d %H:%M:%S.%L`, t) : t.getSeconds() ? u2(`%Y-%m-%d %H:%M:%S`, t) : t.getMinutes() || t.getHours() ? u2(`%Y-%m-%d %H:%M`, t) : u2(`%Y-%m-%d`, t);
}
function a4(e, t, n, r, i) {
	let a = G(i.colours.variable(x2(t)), i.colours.variable(S2(t.slot))), o = I(e, t.label.text, 0, r, t.slot, function(e, t) {
		return !e.clickable && !e.milestone ? t : {
			...t,
			...e.clickable && { bold: !0 },
			...e.milestone && { italic: !0 }
		};
	}(t, a.style)), s = E2(t), c = r + o - 1;
	s && L(e, t.label.text.widths[o - 1] ?? 0, c, s, {
		role: `label`,
		...a
	});
	let l = n.stacked ? c + 1 : r, u = V(i.config), d = n.column(t.milestone ? t.start + (t.end - t.start) / 2 : t.start), f = n.column(t.renderEnd ?? t.end), p = u.name === `ascii` ? `#` : `█`, m = u.name === `ascii` ? `*` : `◆`, h = {
		bar: p.repeat(Math.max(1, f - d)),
		milestone: m,
		vert: u.solid.v
	}, g = b2(t), _ = i.colours.variable(g.fill), v = i.colours.variable(g.stroke), y = t.kind === `vert` ? G(v ?? _) : G(_ ?? v, _ && v);
	L(e, d, l, h[t.kind], {
		role: `series`,
		series: t.slot,
		...y
	});
	let b = i4(t.start), x = t.end === t.start ? b : b + ` .. ` + i4(t.end), S = d + P(h[t.kind]) + 1;
	if (S + P(x) <= (i.config.ascii?.maxWidth ?? 80)) return L(e, S, l, x, { role: `label` }), Math.max(c, l) + 1;
	let C = Math.max(c, l) + 1;
	return L(e, 0, C, x, { role: `label` }), C + 1;
}
function o4(e, t, n, r, i, a) {
	let o = a, s = new Map(n.sections.map((e) => [e.section, e])), c = /* @__PURE__ */ new Map();
	for (let e of [...n.bars].sort((e, t) => e.task - t.task)) {
		let n = t.tasks[e.task]?.section, r = c.get(n) ?? [];
		r.push(e), c.set(n, r);
	}
	for (let [n, a] of c) {
		let c = n === void 0 ? void 0 : t.sections[n]?.text, l = c === void 0 ? void 0 : s.get(c);
		if (l) {
			let t = G(r.colours.variable(C2(l.slot)), r.colours.variable(S2(l.slot)));
			o += I(e, l.text, 0, o, l.slot, t.style);
		}
		for (let t of a) o = a4(e, t, i, o, r);
	}
	return o;
}
function s4(e, t, n, r, i) {
	let a = r;
	if (t.excludes.length && t.plot.width > 0) {
		L(e, 0, a, `Excluded`, { role: `label` }), n.stacked && a++;
		let r = (e) => Math.round((e - t.plot.x) / t.plot.width * (n.width - 1));
		for (let o of t.excludes) {
			let t = r(o.x), s = r(o.x + o.width);
			L(e, n.left + t, a, `.`.repeat(Math.max(1, s - t)), {
				role: `fill`,
				...G(i.variable(`excludeBkgColor`))
			});
		}
		a++;
	}
	return a;
}
function c4(e, t, n) {
	let r = {
		...n,
		colours: new Ee(n)
	}, i = new O(0, 0, r.styleCells, r.limits.maxLayoutWork);
	_o(r, t.title?.text, [...t.sections.map((e) => ({
		ast: e.ast,
		label: e.text
	})), ...t.bars.map((e) => ({
		ast: e.ast,
		label: e.label.text
	}))]);
	let a = t4(e, t, r), o = t.title ? I(i, t.title.text, 0, 0, void 0, G(r.colours.variable(`titleColor`)).style) : 0;
	if (t.domain) {
		let n = n4(t, r.config.ascii?.maxWidth ?? 80);
		r4(i, t, n, o, r), o += 2, o = o4(i, e, t, r, n, o), o = s4(i, t, n, o, r.colours), t.today && r.now !== void 0 && (L(i, 0, o, `Today`, { role: `label` }), L(i, n.column(r.now), n.stacked ? o + 1 : o, V(r.config).solid.v, a));
	}
	return r.colours.finish(), i.ownership?.finish(0, 0, []), i.toString();
}
const l4 = {
	nodeColors: `gitNodeColors`,
	paletteColors: `gitPaletteColors`,
	highlightInner: `gitHighlightInnerSize`,
	mergeRadius: `gitMergeRadius`,
	reverseCross: `gitReverseCrossSize`,
	cherryPickDot: `gitCherryPickDotRadius`,
	commitLineColor: `commitLineColor`,
	cherryPickInk: `gitCherryPickInk`,
	ink: `gitInk`,
	textInk: `gitTextInk`,
	branchLabelBkg: `gitBranchLabelBkg`
}, u4 = `currentColor`, d4 = n(`#ffffff`), f4 = (e, t) => e.value(t) === `true`, p4 = (e) => e === `normal` || e === `400` ? void 0 : e;
function m4(e, t, n = e.theme) {
	let { theme: r } = e, i = (e, t) => r.value(e) === u4 ? t : n.color(e), a = f4(r, l4.nodeColors), o = f4(r, l4.paletteColors), s = n.palette(`borderColorArray`), c = s.length > 0, l = n.color(`nodeBorder`), u = i(l4.ink, l), d = i(l4.textInk, l), f = n.color(`mainBkg`), p = r.length(`strokeWidth`), m = /* @__PURE__ */ new Map(), h = (e) => {
		let t = m.get(e);
		return t || m.set(e, t = n.palette(e)), t;
	}, g = (e, t) => {
		let n = h(e);
		return n.length === 0 ? u : n[t % n.length];
	}, _ = (e) => c ? e === 0 : !o || a && e === 0, v = a ? r.outline(r.value(l4.ink) === u4 ? `nodeBorder` : l4.ink) : void 0, y = (e, t) => i(`${l4.branchLabelBkg}${e}`, t), b = (e) => {
		if (_(e)) return {
			ink: u,
			highlight: {
				fill: c ? f : u,
				stroke: u
			},
			box: {
				fill: f,
				stroke: v ?? u,
				strokeWidth: p
			},
			name: d
		};
		if (c) {
			let t = s[e % s.length];
			return {
				ink: t,
				highlight: {
					fill: t,
					stroke: t
				},
				box: a ? {
					fill: y(e, r.dark ? f : t),
					stroke: t,
					strokeWidth: p
				} : {
					fill: t,
					stroke: t,
					strokeWidth: p
				},
				name: d
			};
		}
		let t = g(`git`, e), n = g(`gitInv`, e);
		return {
			ink: t,
			highlight: {
				fill: n,
				stroke: n
			},
			box: a ? {
				fill: f,
				stroke: v,
				strokeWidth: p
			} : { fill: t },
			name: g(`gitBranchLabel`, e)
		};
	}, x = /* @__PURE__ */ new Map(), S = r.value(`dropShadow`) === `none` ? void 0 : r.filter(`dropShadow`), C = a ? {
		text: d,
		fill: `none`
	} : {
		text: n.color(`commitLabelColor`),
		fill: n.color(`commitLabelBackground`),
		opacity: .5
	}, w = a ? {
		fill: f,
		stroke: u,
		filter: S
	} : {
		fill: n.color(`tagLabelBackground`),
		stroke: n.color(`tagLabelBorder`)
	};
	return {
		slot(e) {
			return c ? e === 0 ? 0 : (e - 1) % 7 + 1 : e % 8;
		},
		lane(e) {
			let t = x.get(e);
			return t || x.set(e, t = b(e)), t;
		},
		inset: a ? f : n.color(`primaryColor`),
		crossWidth: a ? p : 3,
		cherry: {
			fill: a ? u : n.color(`textColor`),
			ink: i(l4.cherryPickInk, d4)
		},
		line: {
			stroke: i(l4.commitLineColor, n.color(`lineColor`)),
			dash: a ? `4 2` : `2`
		},
		commitLabel: {
			...C,
			size: r.length(`commitLabelFontSize`)
		},
		tag: {
			...w,
			text: n.color(`tagLabelColor`),
			hole: n.color(`textColor`),
			size: r.length(`tagLabelFontSize`)
		},
		boxFilter: S,
		weight: p4(r.value(`fontWeight`)),
		title: t ? n.color(`textColor`) : `none`,
		highlightInner: r.number(l4.highlightInner),
		mergeRadius: r.number(l4.mergeRadius),
		reverseCross: r.number(l4.reverseCross),
		cherryPickDot: r.number(l4.cherryPickDot)
	};
}
const h4 = n(`none`), g4 = (e) => e === `none` ? void 0 : e;
function _4(e, t) {
	let r = (t) => n(ot(e, t) ?? ``) ?? h4, i = m4(e, !1, {
		color: r,
		palette: (t) => e.theme.palette(t).map((e, n) => r(t + n))
	});
	return (e, n, r) => {
		let a = i.lane(i.slot(n)), o = g4(a.ink), s;
		return e === `axis` ? (o = g4(a.name), s = g4(a.box.fill)) : e === `label` ? (o = g4(i.commitLabel.text), s = g4(i.commitLabel.fill)) : e === `connector` && (o = g4(i.line.stroke) ?? o), {
			role: e,
			series: n,
			...G(t.literal(o, r), t.literal(s, r))
		};
	};
}
function v4(e, t, n, r) {
	e.ownership && t && (e.ownership.owner = t(n, r));
}
function y4(e, t) {
	let r;
	for (let t of e.ast?.children ?? []) t.type === `Title` && (r = `text` in t && t.text ? t.id : void 0);
	let i = t.theme(`textColor`, r), a = i && n(i);
	return a ? {
		shape: {},
		text: { fill: a }
	} : void 0;
}
function b4(e, t, n) {
	let r = {}, i = (e, t) => r[e]?.[t] ?? {
		role: e,
		series: t
	};
	if (!e.config.themeVariables) return { owners: i };
	let a = new Ee(e), o = _4(e, a);
	function s(e, t, n) {
		(r[e] ??= [])[t] = o(e, t, n);
	}
	for (let e of n.lanes) s(`axis`, e.index, t.branches[e.index]?.astId);
	let c = new Set(n.arrows.map((e) => e.to));
	for (let { lane: e, ast: t, id: r } of n.commits) s(`series`, e, t), s(`label`, e, t), c.has(r) && s(`connector`, e, t);
	let l = t.title && y4(e, a);
	return a.finish(), l ? {
		owners: i,
		title: l
	} : { owners: i };
}
var x4 = class {
	maxWork;
	rows = /* @__PURE__ */ new Map();
	work = 0;
	width = 0;
	height = 0;
	paths = [];
	constructor(e) {
		this.maxWork = e;
	}
	path(e, t, n) {
		for (let t = 1; t < e.length; t++) {
			let n = e[t - 1], r = e[t];
			this.width = Math.max(this.width, n.x + 1, r.x + 1), this.height = Math.max(this.height, n.y + 1, r.y + 1), this.work += Math.abs(r.x - n.x) + Math.abs(r.y - n.y);
		}
		_t(Math.max(this.work, this.width * this.height), this.maxWork), this.paths.push({
			points: e,
			path: t,
			lane: n
		});
	}
	trace(e, t, n) {
		for (let r = 1; r < e.length; r++) {
			let i = e[r - 1], a = e[r], o = Math.sign(a.x - i.x), s = Math.sign(a.y - i.y), c = fn(i, a);
			for (let e = i.x, r = i.y; e !== a.x || r !== a.y; e += o, r += s) this.arm(e, r, c, t, n), this.arm(e + o, r + s, hi(c), t, n);
		}
	}
	arm(e, t, n, r, i) {
		let a = this.rows.get(t);
		a || this.rows.set(t, a = /* @__PURE__ */ new Map());
		let o = a.get(e);
		o || a.set(e, o = {
			arms: 0,
			paths: /* @__PURE__ */ new Set(),
			lane: i
		}), o.arms |= j(n, 1), o.paths.add(r);
	}
	draw(e, t, n) {
		for (let { points: e, path: t, lane: n } of this.paths) this.trace(e, t, n);
		for (let [r, i] of this.rows) for (let [a, o] of i) {
			v4(e, n, `connector`, o.lane);
			let i = o.arms === 85 && o.paths.size > 1, s = t.name === `unicode` ? `╪` : `#`;
			e.set(a, r, i ? s : B(o.arms, t) ?? t.solid.h);
		}
	}
}, S4 = e({ ascii: () => t3 });
function C4(e, t) {
	let n = t ? [
		`●`,
		`○`,
		`◆`,
		`◎`,
		`★`
	] : [
		`o`,
		`O`,
		`*`,
		`M`,
		`P`
	], r = e.customType ?? e.type;
	return n[[
		`NORMAL`,
		`REVERSE`,
		`HIGHLIGHT`,
		`MERGE`,
		`CHERRY_PICK`
	].indexOf(r)];
}
function w4(e, t, n, r, i) {
	let a = new Map(e.commits.map((e, t) => [e.id, t])), o = new x4(i), s = [], c = r.at(-1);
	for (let i of e.arrows) {
		let l = a.get(i.from), u = a.get(i.to), d = n(l), f = n(u), p = e.commits[l].lane, m = e.commits[u].lane;
		if (p === m && l + 1 === u) {
			o.path([t(d, r[p]), t(f, r[m])], l, m);
			continue;
		}
		let h = Math.min(d, f), g = s.findIndex((e) => e < h), _ = g < 0 ? s.length : g;
		s[_] = Math.max(d, f);
		let v = c + _;
		o.path([
			t(d, r[p]),
			t(d + 1, r[p]),
			t(d + 1, v),
			t(f - 1, v),
			t(f - 1, r[m]),
			t(f, r[m])
		], l, m);
	}
	return o;
}
function T4(e) {
	return e.type === `MERGE` ? `  merge ` + e.parents.map(w).join(` + `) : e.type === `CHERRY_PICK` ? `  pick ` + w(e.parents.at(-1) ?? ``) + ` onto ` + w(e.parents[0] ?? ``) : ``;
}
function E4(e, t, n, r) {
	let i = e.rows + 1;
	if (t.direction !== `LR`) for (let [t, a] of n.lanes.entries()) {
		v4(e, r, `axis`, t);
		let n = w(a.branch);
		R(e, 0, i, `Lane ` + String(t + 1) + `  ` + n), i += n.split(`
`).length;
	}
	for (let [a, o] of t.commits.entries()) {
		v4(e, r, `label`, n.commits[a].lane);
		let t = T4(o), s = String(a + 1) + `  ` + w(o.id) + o.tags.map((e) => ` [` + w(e) + `]`).join(``) + t;
		R(e, 0, i, s), i += s.split(`
`).length;
	}
}
function e3(e, t) {
	let n = [0], r = String(e.lanes.length).length + 1, i = 0;
	for (let a of e.lanes) {
		let e = w(a.branch).split(`
`);
		i = Math.max(i, ...e.map(P)), n.push(n.at(-1) + (t ? Math.max(2, e.length + 1) : r));
	}
	return {
		laneRows: n,
		nameWidth: i
	};
}
function t3(e, t, n) {
	vo(e, n);
	let r = V(n.config), i = e.direction === `LR`, a = M(n.config).maxWidth !== void 0, { laneRows: o, nameWidth: s } = e3(t, i), c = String(e.commits.length).length, l = (e) => 2 + e * Math.max(c + 1, a ? 3 : 4), u = l(Math.max(0, e.commits.length - 1)), d = (t, n) => i ? {
		x: s + 1 + t,
		y: 2 + n
	} : {
		x: c + 2 + n,
		y: 2 + (e.direction === `BT` ? u + 2 - t : t)
	}, f = new O(0, 0, n.styleCells, n.limits.maxLayoutWork), { owners: p, title: m } = b4(n, e, t), h = n.styleCells && p;
	w4(t, d, l, o, n.limits.maxLayoutWork).draw(f, r, h);
	for (let [e, n] of t.lanes.entries()) {
		let t = d(0, o[e]);
		v4(f, h, `axis`, e), i ? R(f, 0, t.y, w(n.branch)) : R(f, t.x, 0, String(e + 1));
	}
	for (let [n, a] of e.commits.entries()) {
		let e = t.commits[n].lane, s = d(l(n), o[e]);
		f.ownership && (f.ownership.owner = { role: `label` }), R(f, i ? s.x : 0, i ? 0 : s.y, String(n + 1)), v4(f, h, `series`, e), f.set(s.x, s.y, C4(a, r.name === `unicode`));
	}
	return E4(f, e, t, h), rr(f, e.title, M(n.config).maxWidth, n, m);
}
var n3 = e({ ascii: () => r3 });
function r3(e, t, n) {
	let r = new O(0, 0, n.styleCells);
	return R(r, 0, 0, t.text), r.ownership?.finish(0, 0, []), r.toString();
}
const i3 = (e) => e % 2 == 0 ? `upper` : `lower`;
function a3(e, t) {
	let n = [], r = (e, t) => {
		for (let r = e.length - 1; r >= 0; r--) n.push([
			e[r],
			t,
			r === e.length - 1
		]);
	};
	r(e, 1);
	for (let e = n.pop(); e !== void 0; e = n.pop()) {
		let [n, i, a] = e;
		t(n, i, a), r(n.causes, i + 1);
	}
}
function o3(e) {
	let t = 0;
	return a3(e, () => t++), t;
}
function s3(e) {
	let t = [];
	return e.effect && t.push(e.effect.text), a3(e.causes, (e) => t.push(e.text)), t;
}
function c3(e, t = (e) => e) {
	return e.map((e) => t(e.map((e) => e.text).join(``))).join(` `).replace(/\s+/g, ` `).trim();
}
function l3(e) {
	return e?.replace(/\s+/g, ` `).trim() || void 0;
}
const u3 = {
	unicode: {
		tee: `├── `,
		last: `└── `,
		bar: `│   `
	},
	ascii: {
		tee: `|-- `,
		last: "`-- ",
		bar: `|   `
	}
};
function d3(e, t, n, r, i, a) {
	let o = (e) => r.name === `ascii` && e.left ? c3(e.lines, (e) => e.replace(/^(\s*)[•◦]/u, `$1-`)) : c3(e.lines), s = +!!i, c = new O(), l = P(o(e)) + 4;
	if (F(c, r, {
		x: 0,
		y: 0,
		width: l,
		height: 3
	}), R(c, 2, 1, o(e)), a) {
		for (let e = 0; e < 3; e++) a(0, s + e, l, { role: `border` });
		a(1, s + 1, l - 2, { role: `fill` }), ui(a, 2, s + 1, sr(e.lines, !0));
	}
	t.length > 0 && c.set(2, 2, B(j(3, 1) | j(1, 1) | j(2, 1), r));
	let u = c.toString().split(`
`), d = u3[r.name], f = [``, ` `.repeat(2)];
	if (a3(t, (e, t, r) => {
		let i = f[t], c = i + (r ? d.last : d.tee), l = n(e);
		if (a) {
			let e = s + u.length;
			a(0, e, c.length, { role: `connector` }), ui(a, c.length, e, sr(l.lines, !0));
		}
		u.push((c + o(l)).trimEnd()), f[t + 1] = i + (r ? ` `.repeat(d.bar.length) : d.bar);
	}), i) {
		a?.(0, 0, 1 / 0, { role: `label` });
		let e = u.reduce((e, t) => Math.max(e, P(t)), 0);
		u.unshift(` `.repeat(Math.max(0, Math.floor((e - P(i)) / 2))) + i);
	}
	return u.join(`
`);
}
const f3 = (e, t) => W(e, void 0, t);
var p3 = e({ ascii: () => h3 });
const m3 = {
	family: ``,
	size: 1,
	weight: 400
};
function h3(e, t, n) {
	let { effect: r } = e, i = l3(e.title);
	if (!r) return i && n.styleCells?.(0, 0, 1 / 0, { role: `label` }), i ?? ``;
	let a = V(n.config), o = n.inline ? { inline: n.inline } : {}, s = [], c = (e, t) => {
		let r = f3(e, n), i = E(r.text, m3, 1 / 0, ft, {
			...o,
			...r
		});
		return si(i, !!n.styleCells) && s.push(t), i;
	}, l = d3(c(r.text, r.ast), e.causes, (e) => c(e.text, e.ast), a, i, n.styleCells);
	return s.length > 0 && n.warn(it(`emphasis`, s, `support for some inline label styles`)), l;
}
var g3 = e({ ascii: () => w3 });
function _3(e, t) {
	return e?.length && t !== void 0 ? e[t % e.length] : void 0;
}
function v3(e, t, n, r) {
	let i = _3(e.config.journey?.sectionColours, t), a = e.colours.literal(i, r) ?? e.colours.variable(`textColor`);
	return G(a, e.colours.variable(`fillType` + n));
}
function y3(e, t) {
	let n = t.slot < 6 ? e.colours.resolved(`actor` + t.slot) : void 0, r = n === `currentColor` ? void 0 : n;
	return G(e.colours.literal(r ?? _3(e.config.journey?.actorColours, t.slot), t.ast));
}
function b3(e, t, n, r, i, a) {
	let o = r.config.ascii?.maxWidth ?? 80, s = n.x, c = n.y;
	for (let [n, l] of t.dots.entries()) {
		let u = i.get(l.actor), d = u.width;
		s && s + d > o && (s = d + 2 <= o ? 2 : 0, c = Math.max(c + 1, a)), c += I(e, u, s, c, l.slot, y3(r, l).style) - 1, s += u.widths.at(-1) ?? 0, n < t.dots.length - 1 && (L(e, s, c, `,`, { role: `label` }), s += 2);
	}
	return c + 1;
}
function x3(e, t, n, r, i, a) {
	let o = v3(i, t.band, t.slot, t.ast).style, s = t.label ? I(e, t.label.text, 0, n, t.slot, o) : 1, c = String(t.drawnScore), l = function(e, t) {
		let n = Math.ceil(e.drawnScore);
		return n ? (t ? `●` : `*`).repeat(n) : t ? `○` : `o`;
	}(t, V(i.config).name === `unicode`), u = i.config.ascii?.maxWidth ?? 80, d = r + c.length + 2 + l.length > u, f = d ? 0 : r, p = d ? n + s : n;
	L(e, f, p, c, {
		role: `label`,
		series: t.slot,
		...G(i.colours.variable(`textColor`))
	}), L(e, f + c.length + 2, p, l, {
		role: `series`,
		series: t.slot,
		...G(i.colours.variable(`faceColor`))
	});
	let m = b3(e, t, {
		x: f + c.length + l.length + 4,
		y: p
	}, i, a, n + s);
	return Math.max(n + s, m);
}
function S3(e, t) {
	let n = En({ accessibility: `accessibility metadata` }, { accessibility: [`AccTitle`, `AccDescr`] }), r = new Map(e.legend.map((e) => [e.actor, e.label.text]));
	_o(t, e.title?.text, [...[...e.tasks, ...e.bands].map((e) => ({
		ast: e.ast,
		label: e.label?.text
	})), ...e.tasks.flatMap((e) => e.dots.map((e) => ({
		ast: e.ast,
		label: r.get(e.actor)
	})))]);
	for (let e of n.warnings(t.ast)) t.warn(e);
}
function C3(e, t, n, r, i) {
	let a = r === void 0 ? void 0 : t.bands[r];
	if (!a?.label) return i;
	let o = i && i + 1;
	return o + I(e, a.label.text, 0, o, a.slot, v3(n, r, a.slot, a.ast).style);
}
function w3(e, t, n) {
	let r = {
		...n,
		colours: new Ee(n)
	}, i = new O(0, 0, r.styleCells, r.limits.maxLayoutWork), a = t.title ? I(i, t.title.text, 0, 0, void 0, G(r.colours.literal(r.config.journey?.titleColor) ?? r.colours.variable(`textColor`)).style) : 0, o = new Map(t.legend.map((e) => [e.actor, e.label.text])), s, c = t.tasks.reduce((e, t) => Math.max(e, t.label?.text.width ?? 0), 0) + 2;
	for (let e of t.tasks) e.band !== s && (s = e.band, a = C3(i, t, r, s, a)), a = x3(i, e, a, c, r, o);
	return S3(t, r), r.colours.finish(), i.ownership?.finish(0, 0, []), i.toString();
}
const T3 = Object.freeze({
	padX: 14,
	rowPadY: 8,
	headerPadY: 10,
	columnGap: 16,
	swatch: 12,
	swatchGap: 8,
	swatchRadius: 3,
	headerWeight: 700,
	rule: 1,
	edge: 1.5,
	portRadius: 4,
	portRing: 2,
	dot: 4,
	dotGap: 3,
	fold: Object.freeze({
		before: 0,
		after: 26
	}),
	spacing: Object.freeze({
		node: 24,
		rank: 80,
		edge: 20
	}),
	diagramPadding: 8
});
function E3(e) {
	let t = e.builder;
	return {
		padX: t.nodePad.x,
		rowPadY: 0,
		headerPadY: 0,
		columnGap: 2,
		swatch: 0,
		swatchGap: 0,
		headerWeight: 400,
		fold: {
			before: 2,
			after: 0
		},
		spacing: t.spacing,
		diagramPadding: t.diagramPadding,
		frame: 1,
		headerRule: 1,
		grid: e.grid ?? 1,
		engine: e.engine,
		pxPerUnit: e.pxPerUnit.x
	};
}
const e6 = {
	maxValueWidth: 300,
	useMaxWidth: !0
}, t6 = 1e-6, n6 = (e) => e === `LR` || e === `TB`;
function r6(e) {
	let t = e === `TB` || e === `BT`;
	return {
		across: t,
		lead: n6(e),
		at: (e) => t ? e.y : e.x,
		half: (e) => (t ? e.height : e.width) / 2,
		move: (e, n) => t ? {
			...e,
			y: e.y + n
		} : {
			...e,
			x: e.x + n
		}
	};
}
function i6(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let [i, a] of e.nodes) {
		let e = t.get(i) ?? 0, o = r.get(e) ?? {
			lo: 1 / 0,
			hi: -1 / 0
		}, s = n.at(a), c = n.half(a);
		o.lo = Math.min(o.lo, s - c), o.hi = Math.max(o.hi, s + c), r.set(e, o);
	}
	return r;
}
function a6(e, t, n) {
	let r = n.at(e), i = n.half(e);
	return n.lead ? t.lo - (r - i) : t.hi - (r + i);
}
function o6(e, t, n, r, i, a) {
	let o = n.get(e.source), s = n.get(e.target);
	if (e.source === e.target) return {
		...t,
		points: t.points.map((e) => a.move(e, o))
	};
	let c = r.get(e.source) ?? 0, l = r.get(e.target) ?? 0;
	if (c === l) return t;
	let u = (e, t) => {
		let n = i.get(t), r = a.at(e);
		return r >= n.lo - t6 && r <= n.hi + t6;
	}, d = [...t.points];
	for (let e = 0; e < d.length && u(d[e], c); e++) d[e] = a.move(d[e], o);
	for (let e = d.length - 1; e >= 0 && u(t.points[e], l); e--) d[e] = a.move(d[e], s);
	return {
		...t,
		points: d
	};
}
function s6(e, t) {
	let n = r6(e.direction), r = u6(e, t, n), i = i6(e, r, n);
	if (function(e) {
		let t = e.sort((e, t) => e.lo - t.lo);
		return t.some((e, n) => n > 0 && e.lo < t[n - 1].hi - t6);
	}([...i.values()])) return e;
	let a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
	for (let [t, s] of e.nodes) {
		let e = a6(s, i.get(r.get(t) ?? 0), n);
		a.set(t, e), o.set(t, n.move(s, e));
	}
	let s = new Map(e.edges);
	for (let o of t) {
		let t = e.edges.get(o.id);
		t && a.has(o.source) && a.has(o.target) && s.set(o.id, o6(o, t, a, r, i, n));
	}
	return {
		...e,
		nodes: o,
		edges: s
	};
}
const c6 = (e, t, n) => n.lead ? n.at(t) > n.at(e) + t6 : n.at(t) < n.at(e) - t6;
function l6(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let i of t) {
		if (i.source === i.target) continue;
		let t = e.nodes.get(i.source), a = e.nodes.get(i.target);
		if (!t || !a || !c6(t, a, n)) continue;
		let o = r.get(i.source);
		o ? o.push(i.target) : r.set(i.source, [i.target]);
	}
	return r;
}
function u6(e, t, n) {
	let r = l6(e, t, n), i = [...e.nodes.keys()].sort((t, r) => {
		let i = n.at(e.nodes.get(t)), a = n.at(e.nodes.get(r));
		return n.lead ? i - a : a - i;
	}), a = /* @__PURE__ */ new Map();
	for (let e of i) a.set(e, 0);
	for (let e of i) {
		let t = a.get(e) + 1;
		for (let n of r.get(e) ?? []) t > a.get(n) && a.set(n, t);
	}
	return a;
}
const d6 = 1e-4;
function f6(e, t) {
	return e === t ? 0 : e < t ? -1 : 1;
}
function p6(e, t) {
	let n = Math.abs(e.y - t.y) < d6;
	return {
		flat: n,
		a: n ? e.y : e.x,
		b0: n ? Math.min(e.x, t.x) : Math.min(e.y, t.y),
		b1: n ? Math.max(e.x, t.x) : Math.max(e.y, t.y)
	};
}
function m6(e, t) {
	for (let n = 0; n + 1 < e.length; n++) {
		let r = e[n], i = e[n + 1];
		(Math.abs(r.y - i.y) < 1e-4 || Math.abs(r.x - i.x) < 1e-4) && t.push(p6(r, i));
	}
}
function h6(e, t, n = 4) {
	return t.flat !== e.flat || Math.abs(e.a - t.a) >= n ? !1 : Math.min(e.b1, t.b1) - Math.max(e.b0, t.b0) > d6;
}
function g6(e, t) {
	for (let n = 0; n + 1 < e.length; n++) {
		let r = p6(e[n], e[n + 1]);
		if (r.b1 - r.b0 >= 1e-4 && t.some((e) => h6(r, e))) return !0;
	}
	return !1;
}
function _6(e, t, n) {
	return t === `top` || t === `bottom` ? {
		border: t === `top` ? e.y - e.height / 2 : e.y + e.height / 2,
		along: n.x,
		perp: n.y,
		start: e.x - e.width / 2,
		len: e.width
	} : {
		border: t === `left` ? e.x - e.width / 2 : e.x + e.width / 2,
		along: n.y,
		perp: n.x,
		start: e.y - e.height / 2,
		len: e.height
	};
}
function v6(e, t, n) {
	let r = _6(e, t, n);
	if (!(Math.abs(r.perp - r.border) > .5) && !(r.along < r.start - .5 || r.along > r.start + r.len + .5)) return r.along - r.start;
}
function y6(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let [r, i] of e.edges) {
		if (t.has(r) || i.points.length < 2) continue;
		let a = i.points.at(-1), o = i.ports.target, s = o === `top` || o === `bottom` ? i.points[0].x : i.points[0].y;
		for (let [t, r] of e.nodes) {
			let e = v6(r, o, a);
			if (e === void 0) continue;
			let i = `${t}:${o}`, c = n.get(i) ?? [];
			c.push({
				offset: e,
				approachCross: s
			}), n.set(i, c);
			break;
		}
	}
	return n;
}
function b6(e, t, n) {
	let r = [
		t,
		...[...e].sort((e, t) => e - t),
		n
	], i = (t + n) / 2, a = -1;
	for (let e = 0; e + 1 < r.length; e++) {
		let t = r[e + 1] - r[e];
		t > a && (a = t, i = (r[e] + r[e + 1]) / 2);
	}
	return i;
}
function x6(e, t) {
	let n = (n) => n >= t.margin - 1e-4 && n <= t.maxOff + 1e-4 && e.every((e) => Math.abs(e - n) >= t.minGap);
	for (let e of [t.preferSign, -t.preferSign]) for (let r = 1;; r++) {
		let i = t.base + e * r * t.step;
		if (i < t.margin - 1e-4 || i > t.maxOff + 1e-4) break;
		if (n(i)) return i;
	}
	return b6(e, t.margin, t.maxOff);
}
function S6(e, t, n) {
	let r = e[0];
	if (t.length === 0 && e.length === 1) {
		n.set(r.id, r.targetOffset);
		return;
	}
	let { tNode: i, targetSide: a } = r, o = a === `top` || a === `bottom` ? i.width : i.height, s = t.length + e.length, c = Math.min(8, Math.max(2, o / (2 * s + 2))), l = Math.max(1, o - 2 * c), u = Math.min(8, l / Math.max(1, s - 1));
	if (t.length === 0) {
		let t = [...e].sort((e, t) => e.sourceCross - t.sourceCross || f6(e.id, t.id)), i = (t.length - 1) * u, a = Math.max(c, Math.min(o - c - i, r.targetOffset - i / 2));
		t.forEach((e, t) => void n.set(e.id, a + t * u));
		return;
	}
	let d = t.map((e) => e.offset), f = t[0].offset, p = t[0].approachCross, m = Math.max(3.05, u * .85), h = o - c, g = e.filter((e) => e.sourceCross < p).sort((e, t) => t.sourceCross - e.sourceCross || f6(e.id, t.id)), _ = e.filter((e) => e.sourceCross >= p).sort((e, t) => e.sourceCross - t.sourceCross || f6(e.id, t.id));
	for (let e of g) {
		let t = x6(d, {
			base: f,
			preferSign: -1,
			margin: c,
			maxOff: h,
			step: u,
			minGap: m
		});
		d.push(t), n.set(e.id, t);
	}
	for (let e of _) {
		let t = x6(d, {
			base: f,
			preferSign: 1,
			margin: c,
			maxOff: h,
			step: u,
			minGap: m
		});
		d.push(t), n.set(e.id, t);
	}
}
function C6(e, t, n) {
	let r = y6(t, n), i = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = `${t.target}:${t.targetSide}`, n = i.get(e) ?? [];
		n.push(t), i.set(e, n);
	}
	let a = /* @__PURE__ */ new Map();
	for (let [e, t] of i) S6(t, r.get(e) ?? [], a);
	return a;
}
const Q = d6, w6 = {
	left: {
		x: -1,
		y: 0
	},
	right: {
		x: 1,
		y: 0
	},
	top: {
		x: 0,
		y: -1
	},
	bottom: {
		x: 0,
		y: 1
	}
};
function T6(e, t, n) {
	let r = e.x - e.width / 2, i = e.y - e.height / 2;
	return t === `left` ? {
		x: r,
		y: i + n
	} : t === `right` ? {
		x: r + e.width,
		y: i + n
	} : t === `top` ? {
		x: r + n,
		y: i
	} : {
		x: r + n,
		y: i + e.height
	};
}
function E6(e, t) {
	let n = t.nodes.get(e.source), r = e.rowTargets.map((e) => t.nodes.get(e)?.x).filter((e) => e !== void 0), i = r.length > 0 ? r.reduce((e, t) => e + t, 0) / r.length : n.x;
	return t.direction === `TB` || t.direction === `BT` ? e.singleTargetOfBox || i >= n.x ? `right` : `left` : i > n.x + Q ? `right` : i < n.x - Q || t.direction === `RL` ? `left` : `right`;
}
const eb = (e, t) => ({
	id: e,
	x0: t.x - t.width / 2,
	y0: t.y - t.height / 2,
	x1: t.x + t.width / 2,
	y1: t.y + t.height / 2
}), tb = (e, t, n, r) => Math.min(e.x, t.x) < n.x1 + r && Math.max(e.x, t.x) > n.x0 - r && Math.min(e.y, t.y) < n.y1 + r && Math.max(e.y, t.y) > n.y0 - r;
function nb(e, t) {
	let n = t.x - e.x, r = t.y - e.y;
	if (!(Math.abs(n) < Q && Math.abs(r) < Q)) return {
		x: Math.abs(n) < Q ? 0 : Math.sign(n),
		y: Math.abs(r) < Q ? 0 : Math.sign(r)
	};
}
function rb(e, t, n, r, i) {
	if (Math.hypot(e[0].x - t.x, e[0].y - t.y) > .5 || Math.hypot(e.at(-1).x - r.x, e.at(-1).y - r.y) > .5) return !1;
	let a = e.slice(1).map((t) => nb(e[0], t)).find(Boolean), o = e.at(-1), s = [...e].slice(0, -1).reverse().map((e) => nb(e, o)).find(Boolean), c = w6[n], l = w6[i];
	return a !== void 0 && s !== void 0 && a.x === c.x && a.y === c.y && s.x === -l.x && s.y === -l.y;
}
const ib = (e, t) => Math.abs(e.x - t.x) < .01 || Math.abs(e.y - t.y) < .01;
function ab(e, t, n, r) {
	for (let i of n) if (tb(e, t, i, r(i.id) ? -.5 : .5)) return !0;
	return !1;
}
function ob(e, t, n, r) {
	let i;
	for (let a = 0; a + 1 < e.length; a++) {
		let o = e[a], s = e[a + 1];
		if (!ib(o, s)) return !1;
		let c = nb(o, s);
		if (c && i && c.x * i.x + c.y * i.y < 0 || (c && (i = c), ab(o, s, r, (r) => a === 0 && r === t || a + 1 === e.length - 1 && r === n))) return !1;
	}
	return !0;
}
function sb(e, t, n, r, i) {
	return !e || t.source === t.target || e.points.length < 2 || e.ports.source !== n.sSide || e.ports.target !== t.targetSide || !rb(e.points, n.ps, n.sSide, n.pt, t.targetSide) || g6(e.points, i.solid) || g6(e.points, i.alias) ? !1 : ob(e.points, t.source, t.target, r);
}
function cb(e, t, n) {
	return t.x === 0 ? {
		cross: e.x,
		c0: n.x0,
		c1: n.x1,
		main: e.y,
		sign: t.y,
		b0: n.y0,
		b1: n.y1
	} : {
		cross: e.y,
		c0: n.y0,
		c1: n.y1,
		main: e.x,
		sign: t.x,
		b0: n.x0,
		b1: n.x1
	};
}
function lb(e, t, n) {
	let r = cb(e, t, n);
	if (r.cross < r.c0 - 2 || r.cross > r.c1 + 2) return;
	let i = r.sign > 0 ? r.b0 - r.main : r.main - r.b1;
	return i >= 0 ? i - 3 : void 0;
}
function ub(e, t, n) {
	let r = t.x !== 0;
	if (n.flat !== r) return;
	let i = r ? e.y : e.x;
	if (Math.abs(i - n.a) >= 4) return;
	let a = r ? e.x : e.y, o = t.x + t.y > 0 ? n.b0 - a : a - n.b1;
	return o >= 2 ? o - 2 : void 0;
}
function db(e, t, n, r, i, a) {
	let o = 1 / 0, s = w6[t];
	for (let t of i) {
		if (t.id === n) continue;
		let r = lb(e, s, t);
		r !== void 0 && (o = Math.min(o, r));
	}
	for (let t of a) {
		let n = ub(e, s, t);
		n !== void 0 && (o = Math.min(o, n));
	}
	return Math.max(2, Math.min(r, Number.isFinite(o) ? o : r));
}
function fb(e, t, n) {
	let r = w6[t];
	return {
		x: e.x + r.x * n,
		y: e.y + r.y * n
	};
}
function pb(e, t, n, r) {
	return e !== void 0 && Math.abs(t - e) < Q ? !1 : e === void 0 || t - e >= .5 || Math.abs(t - n) < Q || Math.abs(t - r) < Q;
}
function mb(e, t, n) {
	let r = [];
	for (let i of [...e].sort((e, t) => e - t)) pb(r.at(-1), i, t, n) && r.push(i);
	return r;
}
function hb(e, t, n, r) {
	let i = [
		e.x,
		t.x,
		e.x - 8,
		e.x + 8,
		t.x - 8,
		t.x + 8,
		e.x - 12,
		e.x + 12,
		t.x - 12,
		t.x + 12
	], a = [
		e.y,
		t.y,
		e.y - 8,
		e.y + 8,
		t.y - 8,
		t.y + 8,
		e.y - 12,
		e.y + 12,
		t.y - 12,
		t.y + 12
	], o = Math.min(e.x, t.x), s = Math.max(e.x, t.x), c = Math.min(e.y, t.y), l = Math.max(e.y, t.y);
	for (let e of n) o = Math.min(o, e.x0), s = Math.max(s, e.x1), c = Math.min(c, e.y0), l = Math.max(l, e.y1), i.push(e.x0 - 12, e.x1 + 12, e.x0 - 20, e.x1 + 20), a.push(e.y0 - 12, e.y1 + 12, e.y0 - 20, e.y1 + 20);
	for (let e of [...r.solid, ...r.alias]) e.flat ? a.push(e.a - 8, e.a + 8) : i.push(e.a - 8, e.a + 8);
	return i.push(o - 28, s + 28), a.push(c - 28, l + 28), gb(n, !0, i), gb(n, !1, a), {
		xs: mb(i, e.x, t.x),
		ys: mb(a, e.y, t.y)
	};
}
function gb(e, t, n) {
	let r = [...new Set(e.map((e) => t ? e.x0 : e.y0))].sort((e, t) => e - t), i = [...new Set(e.map((e) => t ? e.x1 : e.y1))].sort((e, t) => e - t);
	for (let e of i) {
		let t = r.find((t) => t > e + 4);
		t !== void 0 && n.push((e + t) / 2);
	}
}
function _b(e, t) {
	return e.flat === t.flat ? Math.abs(t.a - e.a) < 4 && t.b1 > e.b0 - 2 && t.b0 < e.b1 + 2 ? 400 : 0 : e.a > t.b0 && e.a < t.b1 && t.a > e.b0 && t.a < e.b1 ? 60 : 0;
}
function vb(e, t) {
	return e.flat === t.flat ? h6(t, e) ? 1e4 : 0 : e.a > t.b0 && e.a < t.b1 && t.a > e.b0 && t.a < e.b1 ? 60 : 0;
}
function yb(e, t) {
	let n = 0;
	for (let r of t.alias) n += _b(r, e);
	for (let r of t.solid) n += vb(r, e);
	return n;
}
function bb(e, t, n) {
	let r = e.length;
	for (e.push(n); r > 0;) {
		let i = r - 1 >> 1;
		if (t[e[i]] <= t[n]) break;
		e[r] = e[i], r = i;
	}
	e[r] = n;
}
function xb(e, t) {
	let n = e[0], r = e.pop();
	if (e.length > 0) {
		let n = 0, i = e.length;
		for (let a = 1; a < i; a = 2 * n + 1) {
			let o = a + 1, s = o < i && t[e[o]] < t[e[a]] ? o : a;
			if (t[r] <= t[e[s]]) break;
			e[n] = e[s], n = s;
		}
		e[n] = r;
	}
	return n;
}
const Sb = [
	0,
	1,
	2
], Cb = Sb.length, wb = [
	[
		1,
		0,
		0
	],
	[
		-1,
		0,
		0
	],
	[
		0,
		1,
		1
	],
	[
		0,
		-1,
		1
	]
];
function Tb(e, t) {
	let n = Math.abs(e.y - t.y) < Q, r = n ? e.x : e.y, i = n ? t.x : t.y;
	return {
		flat: n,
		fixed: n ? t.y : t.x,
		lo: Math.min(r, i),
		hi: Math.max(r, i),
		tipMain: i
	};
}
function Eb(e, t, n) {
	let r = n.flat ? e.y : e.x;
	if (Math.abs(r - n.fixed) >= .5) return !1;
	let i = n.flat ? Math.min(e.x, t.x) : Math.min(e.y, t.y), a = n.flat ? Math.max(e.x, t.x) : Math.max(e.y, t.y);
	return Math.min(a, n.hi) - Math.max(i, n.lo) > Q;
}
function e8(e, t, n) {
	let r = n.flat ? e.x : e.y;
	if (r < n.lo - Q || r > n.hi + Q) return !1;
	let i = n.flat ? Math.min(e.y, t.y) : Math.min(e.x, t.x), a = n.flat ? Math.max(e.y, t.y) : Math.max(e.x, t.x);
	return i > n.fixed + Q || a < n.fixed - Q ? !1 : !(Math.abs(r - n.tipMain) < Q && !(i < n.fixed - Q && a > n.fixed + Q));
}
const t8 = (e, t, n) => t >= 0 && t < e.w && n >= 0 && n < e.h;
function n8(e, t, n, r, i, a) {
	let o = w6[e.sSide];
	if (r === 2 && i === -o.x && a === -o.y) return !1;
	let s = t + i, c = n + a;
	if (!t8(e, s, c)) return !1;
	let l = w6[e.tSide];
	return s !== e.tx || c !== e.ty || i !== l.x || a !== l.y;
}
function r8(e, t, n, r, i, a) {
	let [o, s, c] = a;
	if (!n8(e, n, r, i, o, s)) return;
	let l = n + o, u = r + s, d = {
		x: e.xs[n],
		y: e.ys[r]
	}, f = {
		x: e.xs[l],
		y: e.ys[u]
	};
	if (e.rects.some((t) => tb(d, f, t, e.pad)) || e.stubs.some((e) => function(e, t, n) {
		return Math.abs(e.y - t.y) < Q === n.flat ? Eb(e, t, n) : e8(e, t, n);
	}(d, f, e))) return;
	let p = p6(d, f);
	if (e.strictSolid && e.walls.solid.some((e) => h6(p, e))) return;
	let m = e.dist[t] + function(e, t, n, r) {
		let i = t !== 2 && t !== n ? 25 : 0;
		return e.b1 - e.b0 + i + yb(e, r);
	}(p, i, c, e.walls), h = (u * e.w + l) * Cb + c;
	m >= e.dist[h] || (e.dist[h] = m, e.prev[h] = t, bb(e.heap, e.dist, h));
}
function i8(e, t, n, r, i) {
	let a = [];
	for (let o = t; o >= 0; o = e[o]) {
		let e = Math.floor(o / Cb), t = e % i;
		a.push({
			x: n[t],
			y: r[(e - t) / i]
		});
	}
	return a.reverse();
}
function a8(e) {
	let { xs: t, ys: n, qs: r, qt: i, sSide: a, tSide: o, rects: s, stubs: c, walls: l, strictSolid: u, pad: d } = e, f = t.length, p = n.length, m = t.findIndex((e) => Math.abs(e - r.x) < Q), h = n.findIndex((e) => Math.abs(e - r.y) < Q), g = t.findIndex((e) => Math.abs(e - i.x) < Q), _ = n.findIndex((e) => Math.abs(e - i.y) < Q);
	if (m < 0 || h < 0 || g < 0 || _ < 0) return;
	let v = new Float64Array(f * p * Cb).fill(1 / 0), y = new Int32Array(f * p * Cb).fill(-1), b = [], x = (h * f + m) * Cb + 2;
	v[x] = 0, bb(b, v, x);
	let S = {
		xs: t,
		ys: n,
		w: f,
		h: p,
		tx: g,
		ty: _,
		sSide: a,
		tSide: o,
		rects: s,
		stubs: c,
		walls: l,
		strictSolid: u,
		pad: d,
		dist: v,
		prev: y,
		heap: b
	};
	for (; b.length > 0;) {
		let e = xb(b, v), r = Sb[e % Cb], i = (e - r) / Cb, a = i % f, o = (i - a) / f;
		if (a === g && o === _) return i8(y, e, t, n, f);
		for (let t of wb) r8(S, e, a, o, r, t);
	}
}
const o8 = (e, t, n) => Math.abs(e.x - t.x) < Q && Math.abs(t.x - n.x) < Q || Math.abs(e.y - t.y) < Q && Math.abs(t.y - n.y) < Q;
function s8(e, t) {
	let n = [];
	for (let t of e) {
		let e = n.at(-1);
		if (e && Math.hypot(t.x - e.x, t.y - e.y) < Q) continue;
		let r = n.at(-2);
		r && e && o8(r, e, t) && n.pop(), n.push(t);
	}
	let r = w6[t].x === 0 ? `v` : `h`;
	return n.map((e, t) => ({
		x: e.x,
		y: e.y,
		axis: function(e, t, n) {
			return e === 0 ? n : Math.abs(t[e].y - t[e - 1].y) < Q ? `h` : `v`;
		}(t, n, r)
	}));
}
function c8(e) {
	let { ps: t, sSide: n, sBox: r, sLane: i, pt: a, tSide: o, tBox: s, tLane: c, rects: l, walls: u } = e, d = fb(t, n, db(t, n, r, 16 + i * 8, l, u.solid)), f = fb(a, o, db(a, o, s, 16 + c * 8, l, u.solid)), { xs: p, ys: m } = hb(d, f, l, u), h = {
		xs: p,
		ys: m,
		qs: d,
		qt: f,
		sSide: n,
		tSide: o,
		rects: l,
		stubs: [Tb(t, d), Tb(a, f)],
		walls: u,
		strictSolid: !0,
		pad: 2
	};
	return s8([
		t,
		...a8(h) ?? a8({
			...h,
			pad: .5
		}) ?? a8({
			...h,
			pad: .5,
			strictSolid: !1
		}) ?? [d, f],
		a
	], n);
}
const l8 = () => ({
	minX: 1 / 0,
	minY: 1 / 0,
	maxX: -1 / 0,
	maxY: -1 / 0
});
function u8(e, t, n) {
	e.minX = Math.min(e.minX, t), e.maxX = Math.max(e.maxX, t), e.minY = Math.min(e.minY, n), e.maxY = Math.max(e.maxY, n);
}
function d8(e) {
	let t = l8();
	for (let n of e.nodes.values()) u8(t, n.x - n.width / 2, n.y - n.height / 2), u8(t, n.x + n.width / 2, n.y + n.height / 2);
	for (let n of e.edges.values()) for (let e of n.points) u8(t, e.x, e.y);
	return t;
}
function f8(e, t, n, r, i) {
	let a = /* @__PURE__ */ new Map();
	for (let [r, i] of e.nodes) a.set(r, {
		...i,
		x: i.x + t,
		y: i.y + n
	});
	let o = /* @__PURE__ */ new Map();
	for (let [r, i] of e.edges) o.set(r, {
		...i,
		points: i.points.map((e) => ({
			...e,
			x: e.x + t,
			y: e.y + n
		}))
	});
	return {
		...e,
		width: r,
		height: i,
		nodes: a,
		edges: o
	};
}
function p8(e, t) {
	let n = d8(e);
	if (!Number.isFinite(n.minX)) return e;
	let r = Math.max(0, t - n.minX), i = Math.max(0, t - n.minY), a = Math.max(e.width + r, n.maxX + r + t), o = Math.max(e.height + i, n.maxY + i + t);
	return r === 0 && i === 0 && a === e.width && o === e.height ? e : f8(e, r, i, a, o);
}
function m8(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = `${t.spec.source}:${t.sSide}`, r = n.get(e);
		r ? r.push(t) : n.set(e, [t]);
	}
	for (let e of n.values()) {
		let n = e[0].sSide === `left` || e[0].sSide === `right`, r = e.filter((e) => n ? e.pt.y < e.ps.y : e.pt.x < e.ps.x), i = e.filter((e) => n ? e.pt.y >= e.ps.y : e.pt.x >= e.ps.x), a = (e) => n ? e.ps.y : e.ps.x;
		r.sort((e, t) => a(e) - a(t)), i.sort((e, t) => a(t) - a(e)), r.forEach((e, n) => void t.set(e.spec.id, n)), i.forEach((e, n) => void t.set(e.spec.id, r.length + n));
	}
	return t;
}
function h8(e, t) {
	let n = [];
	for (let r of t) {
		let t = e.nodes.get(r.source), i = e.nodes.get(r.target);
		if (!t || !i) continue;
		let a = E6(r, e), o = T6(t, a, r.sourceOffset), s = r.targetSide === `top` || r.targetSide === `bottom`;
		n.push({
			id: r.id,
			target: r.target,
			targetSide: r.targetSide,
			targetOffset: r.targetOffset,
			spec: r,
			tNode: i,
			sSide: a,
			ps: o,
			sourceCross: s ? o.x : o.y
		});
	}
	return n;
}
function g8(e, t, n, r) {
	let i = m8(e), a = /* @__PURE__ */ new Map();
	for (let o of e) {
		let e = `${o.spec.target}:${o.spec.targetSide}`, s = i.get(o.spec.id) ?? 0, c = a.get(e) ?? 0;
		a.set(e, c + 1);
		let l = c8({
			ps: o.ps,
			sSide: o.sSide,
			sBox: o.spec.source,
			sLane: s,
			pt: o.pt,
			tSide: o.spec.targetSide,
			tBox: o.spec.target,
			tLane: c,
			rects: t,
			walls: n
		});
		m6(l, n.alias), r.set(o.spec.id, {
			points: l,
			ports: {
				source: o.sSide,
				target: o.spec.targetSide
			}
		});
	}
}
function _8(e, t, n) {
	if (t.length === 0) return e;
	let r = [...e.nodes.entries()].map(([e, t]) => eb(e, t)), i = new Set(t.map((e) => e.id)), a = {
		solid: [],
		alias: []
	}, o = a.solid;
	for (let [t, n] of e.edges) i.has(t) || m6(n.points, o);
	let s = h8(e, t), c = C6(s, e, i), l = new Map(e.edges), u = [];
	for (let e of s) {
		let { spec: t, tNode: n, sSide: i, ps: o } = e, s = T6(n, t.targetSide, c.get(t.id) ?? t.targetOffset), d = l.get(t.id);
		sb(d, t, {
			sSide: i,
			ps: o,
			pt: s
		}, r, a) ? m6(d.points, a.alias) : u.push({
			spec: t,
			sSide: i,
			ps: o,
			pt: s
		});
	}
	return g8(u, r, a, l), p8({
		...e,
		edges: l
	}, n);
}
const v8 = {
	"\"": `"`,
	"\\": `\\`,
	"/": `/`,
	b: `\b`,
	f: `\f`,
	n: `
`,
	r: `\r`,
	t: `	`
};
function y8(e, t) {
	let n = e.charAt(t + 1);
	if (n !== `u`) {
		let e = v8[n];
		return e === void 0 ? void 0 : {
			char: e,
			end: t + 2
		};
	}
	let r = t + 6;
	for (let n = t + 2; n < r; n++) if (!br(e.charCodeAt(n))) return;
	return {
		char: String.fromCharCode(parseInt(e.slice(t + 2, r), 16)),
		end: r
	};
}
function b8(e) {
	let t = e.length - 1, n = ``, r = 1, i = 1;
	for (; i < e.length;) {
		let a = e.charCodeAt(i);
		if (a === 34 && i === t) return n + e.slice(r, i);
		if (a < 32) return {
			at: i,
			length: 1,
			message: "a string cannot hold a tab or another control character as written; write it as an escape such as `\\t` or `\\u0009`"
		};
		if (a !== 92) {
			i++;
			continue;
		}
		let o = y8(e, i);
		if (!o) return {
			at: i,
			length: Math.min(2, e.length - i),
			message: "unknown escape; a `\\` is followed by one of `\"`, `\\`, `/`, `b`, `f`, `n`, `r`, `t` or `u` and four hex digits"
		};
		n += e.slice(r, i) + o.char, r = i = o.end;
	}
	return {
		at: 0,
		length: 1,
		message: "this string has no closing `\"`"
	};
}
const x8 = /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?$/;
function S8(e) {
	return x8.test(e) ? void 0 : {
		at: 0,
		length: e.length,
		message: "this is not a JSON number; write it as `12`, `-0.5` or `1e3`, with no leading zero and digits on both sides of the point"
	};
}
const C8 = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
function w8(e, t) {
	let n = e === `$` ? `` : e;
	return !C8.test(t) || n === `` && t === `$` ? `${n}[${JSON.stringify(t)}]` : n === `` ? t : `${n}.${t}`;
}
function T8(e, t) {
	return `${e}[${t}]`;
}
const E8 = /[A-Za-z_$][A-Za-z0-9_$]*/y, ex = /(?:0|[1-9][0-9]*)\]/y, tx = "this is not a path; write it as the headers do: `key`, `key[0].other`, `[\"a key\"]` or `$` for the document";
function nx(e, t) {
	return E8.lastIndex = t, E8.test(e) ? E8.lastIndex : -1;
}
function rx(e, t) {
	for (let n = t + 1; n < e.length; n++) {
		let t = e.charAt(n);
		if (t === `"`) return n + 1;
		t === `\\` && n++;
	}
	return -1;
}
function ix(e, t, n) {
	let r = {
		at: t,
		length: e.length - t,
		message: tx
	};
	if (e[t] === `.`) {
		let i = nx(e, t + 1);
		return i < 0 ? r : {
			path: w8(n, e.slice(t + 1, i)),
			end: i
		};
	}
	if (e[t] !== `[`) return r;
	if (e[t + 1] === `"`) {
		let i = rx(e, t + 1);
		if (i < 0 || e[i] !== `]`) return r;
		let a = b8(e.slice(t + 1, i));
		return typeof a == `string` ? {
			path: w8(n, a),
			end: i + 1
		} : {
			...a,
			at: a.at + t + 1
		};
	}
	return ex.lastIndex = t + 1, ex.test(e) ? {
		path: T8(n, Number(e.slice(t + 1, ex.lastIndex - 1))),
		end: ex.lastIndex
	} : r;
}
function ax(e) {
	let t = {
		path: `$`,
		end: 0
	};
	if (e.startsWith(`$`) && (e.length === 1 || e[1] === `.` || e[1] === `[`)) t = {
		path: `$`,
		end: 1
	};
	else if (!e.startsWith(`[`)) {
		let n = nx(e, 0);
		if (n < 0) return {
			at: 0,
			length: e.length,
			message: tx
		};
		t = {
			path: w8(`$`, e.slice(0, n)),
			end: n
		};
	}
	for (; t.end < e.length;) {
		let n = ix(e, t.end, t.path);
		if (!(`path` in n)) return n;
		t = n;
	}
	return t.path;
}
const ox = (e, t) => `${e} ${e === 1 ? t : `${t}s`}`, sx = (e) => e <= 31 || e === 127 || e >= 55296 && e <= 57343;
function cx(e) {
	let t = ``, n = 0, r = 0;
	for (; r < e.length;) {
		let i = wt(e, r);
		if (i === r + 1 && sx(e.charCodeAt(r))) {
			let a = e.charCodeAt(r);
			t += e.slice(n, r) + (a === 127 ? `\\u007f` : JSON.stringify(e[r]).slice(1, -1)), n = i;
		}
		r = i;
	}
	return n === 0 ? e : t + e.slice(n);
}
const lx = (e) => e.type === `object` && e.members.length > 0 || e.type === `array` && e.items.length > 0, ux = (e) => e.type === `array` && e.items.length > 0 && e.items.every(lx);
function dx(e) {
	let t = /* @__PURE__ */ new Map(), n = (e) => {
		if (t.set(e.ast, e), e.type === `object`) for (let t of e.members) n(t.value);
		else if (e.type === `array`) for (let t of e.items) n(t);
	};
	return n(e), t;
}
function fx(e, t) {
	if (e.scalar) return px(e.scalar, e.name);
	let n = t.get(e.target);
	return !n || n.type === `alias` ? {
		text: `*${e.name}`,
		kind: `alias`,
		alias: !0
	} : lx(n) ? {
		text: `*${e.name}`,
		kind: `alias`,
		alias: !0,
		aliases: [n.ast]
	} : px(n, e.name);
}
function px(e, t) {
	let n = mx(e), r = `(*${t})`, i = (e) => e === `` ? r : `${e} ${r}`, a = n.lines ? [...n.lines.slice(0, -1), i(n.lines.at(-1) ?? ``)] : void 0, o = a ? a.join(`
`) : i(n.text), s = e.type === `string` && !e.multiline ? e.value : void 0;
	return {
		text: o,
		...a ? { lines: a } : {},
		kind: n.kind,
		alias: !0,
		...s === void 0 ? {} : { swatchText: s }
	};
}
function mx(e) {
	switch (e.type) {
		case `string`:
			if (e.multiline) {
				let t = (e.value.endsWith(`
`) ? e.value.slice(0, -1) : e.value).split(`
`).map(cx);
				return {
					text: t.join(`
`),
					lines: t,
					kind: `string`
				};
			}
			return {
				text: cx(e.value),
				kind: `string`
			};
		case `number`: return {
			text: e.text,
			kind: `number`
		};
		case `boolean`: return {
			text: String(e.value),
			kind: `boolean`
		};
		case `null`: return {
			text: `null`,
			kind: `null`
		};
		case `object`: return e.members.length === 0 ? {
			text: `{ }`,
			kind: `empty`
		} : {
			text: `{${ox(e.members.length, `key`)}}`,
			kind: `summary`
		};
		case `array`: return e.items.length === 0 ? {
			text: `[ ]`,
			kind: `empty`
		} : {
			text: `[${ox(e.items.length, `item`)}]`,
			kind: `summary`
		};
	}
}
function hx(e, t, n) {
	if (t.has(e)) return [e];
	let r = n.get(e);
	return r?.type === `array` && ux(r) ? r.items.map((e) => e.ast).filter((e) => t.has(e)) : [];
}
function gx(e, t, n) {
	let r = e.aliases?.[0];
	if (r === void 0) return e;
	let i = hx(r, t, n), { aliases: a, ...o } = e;
	return i.length > 0 ? {
		...o,
		aliases: i
	} : o;
}
const _x = (e, t, n, r) => ({
	path: e.path,
	ast: e.ast,
	...n === void 0 ? {} : { key: r ? n : cx(n) },
	...r ? { index: r } : {},
	...e.type === `alias` ? fx(e, t) : mx(e)
});
function vx(e, t, n, r) {
	return lx(e) ? e.type === `array` && ux(e) ? e.items.map((e, r) => ({
		value: e,
		depth: t,
		name: String(r),
		header: `${n}[${r}]`
	})) : [{
		value: e,
		depth: t,
		name: n,
		header: r
	}] : [];
}
const yx = (e, t, n) => n.folded.has(t.ast) || n.folded.has(e.value.ast) || e.depth > (n.depth ?? 1 / 0) && e.open !== !0, bx = (e, t, n) => e.value !== t && n.folded.has(e.value.ast) && !n.folded.has(t.ast) && !(e.depth > (n.depth ?? 1 / 0) && e.open !== !0), xx = (e, t, n, r) => n.open === !0 || r.expanded.has(t.ast) || r.expanded.has(e.value.ast) ? {
	...e,
	open: !0
} : e;
function Sx(e, t, n) {
	let { value: r, depth: i, name: a } = e, o = [], s = (n, r, i) => {
		let a = i.map((n) => xx(n, r, e, t)).map((e) => bx(e, r, t) ? {
			...e,
			stub: !0
		} : e).filter((e) => e.stub === !0 || !yx(e, r, t));
		return o.push(...a), a.length > 0 ? {
			...n,
			children: a.map((e) => e.value.ast)
		} : i.length > 0 ? {
			...n,
			folded: !0
		} : n;
	};
	return r.type === `object` ? {
		rows: r.members.map((e) => {
			let t = cx(e.key);
			return s(_x(e.value, n, e.key), e.value, vx(e.value, i + 1, t, t));
		}),
		next: o
	} : r.type === `array` ? {
		rows: r.items.map((e, t) => s(_x(e, n, String(t), !0), e, vx(e, i + 1, String(t), `${a}[${t}]`))),
		next: o
	} : {
		rows: [_x(r, n)],
		next: o
	};
}
function Cx(e, t) {
	let { root: n, title: r } = e;
	if (!n) return [];
	let i = dx(n), a = {
		folded: new Set(e.folded),
		expanded: new Set(e.expanded),
		...t === void 0 ? {} : { depth: t }
	}, o = [], s = [{
		value: n,
		depth: 0,
		name: `$`,
		...a.expanded.has(n.ast) ? { open: !0 } : {},
		...r === void 0 || r === `` ? {} : { header: r }
	}];
	for (; s.length > 0;) {
		let e = s.pop(), { value: t, depth: n, header: r } = e, c = e.stub ? {
			rows: [],
			next: []
		} : Sx(e, a, i);
		o.push({
			...e.stub ? { stub: !0 } : {},
			path: t.path,
			ast: t.ast,
			depth: n,
			...r === void 0 ? {} : { header: r },
			rows: c.rows
		}), s.push(...c.next.reverse());
	}
	return function(e, t) {
		let n = new Set(e.map((e) => e.ast));
		return e.map((e) => e.rows.some((e) => e.aliases !== void 0) ? {
			...e,
			rows: e.rows.map((e) => gx(e, n, t))
		} : e);
	}(o, i);
}
function wx(e, t, n, r, i) {
	let a = [], o = ``, s = 0;
	for (let c of e) {
		let e = r.width(c, n, i);
		o !== `` && s + e > t && (a.push(o), o = ``, s = 0), o += c, s += e;
	}
	return a.push(o), a;
}
function Tx(e, t, n, r, i) {
	let a = (e) => r.width(e, n, i) <= t, o = [], s;
	for (let c of e.split(` `)) {
		if (s !== void 0 && a(`${s} ${c}`)) {
			s += ` ${c}`;
			continue;
		}
		if (s !== void 0 && o.push(s), a(c)) {
			s = c;
			continue;
		}
		let e = wx(c, t, n, r, i);
		s = e.pop(), o.push(...e);
	}
	return o.push(s ?? ``), o;
}
function Ex(e, t, n, r, i = 0) {
	let a = (typeof e == `string` ? [e] : e).flatMap((e) => r.width(e, n, i) <= t ? [e] : Tx(e, t, n, r, i)), { ascent: o, lineHeight: s } = r.metrics(n), c = a.map((e) => r.width(e, n, i));
	return {
		lines: a.map((e, t) => [{
			text: e,
			style: i,
			width: c[t]
		}]),
		indents: a.map(() => 0),
		widths: c,
		width: Math.max(...c),
		height: s * a.length,
		lineHeight: s,
		baseline: o,
		left: !0
	};
}
const e5 = (e, t, n, r = 0) => Ex(e, 1 / 0, t, n, r), t5 = (e, t, n, r, i) => Ex(e.lines ?? e.text, t, n, r, i), n5 = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
function r5(e, t, r, i) {
	let { measurer: a, maxValueWidth: o, styleOf: s, boxed: c } = r, l = i.frame ?? 0, u = s.box(e.ast), [d, f] = u ? io(u, t) : [t, 0], p = e.header === void 0 ? void 0 : e5(e.header, {
		...d,
		weight: i.headerWeight
	}, a, f & v.Italic), m = e.stub === !0 && p !== void 0, h = p ? l + p.height + 2 * i.headerPadY + (m ? 0 : i.headerRule ?? 0) : 0, g = 0, _ = 0, y = p ? h : l, b = e.rows.map((e) => {
		let r = function(e, t) {
			return !e || !t ? e : {
				shape: e.shape,
				text: {
					...t.text,
					...e.text
				}
			};
		}(c.has(e.ast) ? void 0 : s.row(e.ast), u), [l, p] = r ? io(r, t) : [d, f], m = e.key === void 0 ? void 0 : e5(e.key, l, a, p), h = e.kind === `null` ? v.Italic : 0, b = t5(e, o, l, a, p | h), x = function(e) {
			let t = e.swatchText ?? e.text;
			return e.kind === `string` && n5.test(t) ? n(t) : void 0;
		}(e), S = e.folded ? i.fold : {
			before: 0,
			after: 0
		}, C = (x ? i.swatch + i.swatchGap : 0) + S.before, w = Math.max(m?.height ?? 0, b.height, x ? i.swatch : 0) + 2 * i.rowPadY;
		g = Math.max(g, m?.width ?? 0), _ = Math.max(_, C + b.width + S.after);
		let ee = {
			row: e,
			...m ? { key: m } : {},
			value: b,
			...x ? { swatch: x } : {},
			offset: C,
			y,
			height: w,
			...r ? { style: r } : {}
		};
		return y += w, ee;
	}), x = b.some((e) => e.key !== void 0), S = l + i.padX, C = S + (x ? g + i.columnGap : 0);
	return {
		id: e.ast,
		box: e,
		...p ? { header: p } : {},
		headerHeight: h,
		keyX: S,
		valueX: C,
		rows: b,
		width: Math.max(C + _, S + (p ? p.width + (m ? i.fold.before + i.fold.after : 0) : 0)) + i.padX + l,
		height: y + l,
		...u ? { style: u } : {}
	};
}
const i5 = (e) => `edge:${e}`, a5 = (e, t) => `alias:${e}:${t}`;
function o5(e, t) {
	return t === `TB` || t === `BT` ? {
		offset: e.width / 2,
		side: t === `TB` ? `top` : `bottom`
	} : {
		offset: e.headerHeight > 0 ? e.headerHeight / 2 : e.height / 2,
		side: t === `LR` ? `left` : `right`
	};
}
function s5(e, { row: t, y: n, height: r }, i, a, o, s) {
	let c = n + r / 2, l = t.children ?? (o ? t.aliases : void 0);
	if (!l) return;
	let u = t.children ? i5 : (e) => a5(t.ast, e);
	for (let t of l) {
		let n = i.get(t);
		n && s.push(l5(u(n.id), e, n, c, a));
	}
}
function c5(e, t, n = !0) {
	let r = new Map(e.map((e) => [e.id, e])), i = [];
	for (let a of e) for (let e of a.rows) s5(a, e, r, t, n, i);
	return i;
}
function l5(e, t, n, r, i) {
	return {
		id: e,
		source: t.id,
		target: n.id,
		minLen: 1,
		heads: {
			source: !1,
			target: !1
		},
		ports: {
			source: {
				offset: r,
				side: `facing`
			},
			target: o5(n, i)
		}
	};
}
function u5(e, t) {
	let n = new Map(e.classDefs.map((e) => [e.name, e.styles])), r = (e) => t.warn(e), i = new Map(e.styled.map((e) => [e.ast, e])), a = Sa(n, r), o = n.has(`default`), s = o ? Sa(n, r, [`default`]) : a;
	return {
		box: (e) => {
			let t = i.get(e);
			if (t || o) return s(t?.classes ?? [], t?.styles ?? []);
		},
		row: (e) => {
			let t = i.get(e);
			return t && a(t.classes, t.styles);
		}
	};
}
function d5(e, t, n = T3) {
	let { theme: r, measurer: i } = t, a = {
		family: r.value(`fontFamily`),
		size: r.number(`fontSize`),
		weight: 400
	}, o = (t.config.json?.maxValueWidth ?? e6.maxValueWidth) / (n.pxPerUnit ?? 1), s = Cx(e, t.config.json?.collapseDepth), c = new Set(s.map((e) => e.ast)), l = {
		measurer: i,
		maxValueWidth: o,
		styleOf: u5(e, t),
		boxed: c
	}, u = s.map((e) => r5(e, a, l, n));
	return {
		boxes: u,
		graph: {
			direction: e.direction,
			nodes: u.map((e) => ({
				id: e.id,
				width: e.width,
				height: e.height
			})),
			edges: c5(u, e.direction, n.grid === void 0),
			groups: [],
			spacing: { ...n.spacing },
			diagramPadding: n.diagramPadding,
			routing: `stepped`,
			...n.grid === void 0 ? {} : { grid: n.grid },
			...n.engine === void 0 ? {} : { metrics: n.engine }
		}
	};
}
function f5(e) {
	let t = /* @__PURE__ */ new Set();
	for (let { row: n } of e.rows) for (let e of n.children ?? n.aliases ?? []) t.add(e);
	return t.size === 1;
}
function p5(e, { row: t, y: n, height: r }, i, a, o, s) {
	let c = t.aliases;
	if (!c?.length) return;
	let l = n + r / 2;
	for (let n of c) {
		let r = i.get(n);
		if (!r) continue;
		let u = o5(r, a);
		s.push({
			id: a5(t.ast, r.id),
			source: e.id,
			target: r.id,
			sourceOffset: l,
			targetSide: u.side,
			targetOffset: u.offset,
			rowTargets: c,
			singleTargetOfBox: o
		});
	}
}
function m5(e, t) {
	let n = new Map(e.map((e) => [e.id, e])), r = [];
	for (let i of e) {
		let e = f5(i);
		for (let a of i.rows) p5(i, a, n, t, e, r);
	}
	return r;
}
function h5(e, t, n = t.units?.id === `cell` ? E3(t.units) : T3) {
	let r = d5(e, t, n), i = s6(t.layout(r.graph), r.graph.edges);
	return {
		...n.grid === void 0 ? _8(i, m5(r.boxes, e.direction), r.graph.diagramPadding ?? 0) : i,
		json: r
	};
}
const g5 = (e) => Math.floor((e.height - 1) / 2), _5 = (e) => e === `LR` || e === `RL`;
function v5(e, t) {
	let n = t.nodes.get(e.id);
	if (!n) return;
	let r = pt(n);
	return {
		...r,
		height: Math.min(r.height, e.height)
	};
}
const y5 = (e, t) => e >= t.lo && e <= t.hi, b5 = (e, t) => y5(t.y, e) || e.children.some((e) => y5(e.y, t));
function x5(e) {
	let t = [...e].sort((e, t) => e.y - t.y), n = [];
	for (; t.length > 0;) {
		let e = t.findIndex((e) => !t.some((t) => t !== e && b5(e, t)));
		e < 0 && (e = 0), n.push(t.splice(e, 1)[0]);
	}
	return n;
}
const S5 = (e) => ({
	...e,
	x: -(e.x + e.width - 1)
});
function C5(e, t, n, r, i, a) {
	let o = !1;
	for (let s of e) {
		let c = r.at(s.box.id), l = {
			x: c.x + c.width,
			y: s.y
		};
		for (let c of s.children) {
			let u = {
				x: r.at(c.id).x + n - 1,
				y: c.y
			};
			if (a) {
				let e = i.get(c.edge);
				if (!e || Sr(e.points, r.flip(l), r.flip(u))) continue;
			}
			o ||= (x5(e).forEach((e, n) => void (e.column = t + 2 + n)), !0);
			let d = va([
				{
					...l,
					axis: `h`
				},
				{
					x: s.column,
					y: l.y,
					axis: `h`
				},
				{
					x: s.column,
					y: u.y,
					axis: `v`
				},
				{
					...u,
					axis: `h`
				}
			]);
			i.set(c.edge, {
				points: d.map(r.flip),
				...r.sides
			});
		}
	}
}
function w5(e, t) {
	let n = [];
	for (let r of e.boxes) t.has(r.id) && (n[r.box.depth] ??= []).push(r);
	return n;
}
function T5(e, t, n, r) {
	let i = function(e, t) {
		return t ? {
			at: (t) => S5(e.get(t)),
			flip: (e) => ({
				x: -e.x,
				y: e.y
			}),
			sides: {
				source: `left`,
				target: `right`
			}
		} : {
			at: (t) => e.get(t),
			flip: (e) => e,
			sides: {
				source: `right`,
				target: `left`
			}
		};
	}(t, n), a = w5(e, t), o = r ?? /* @__PURE__ */ new Map(), s = 0;
	return a.forEach((e, c) => {
		if (s) for (let r of e) e7(t, r.id, n ? -s : s);
		let l = t7(e, i.at, t);
		if (l.length === 0) return;
		let u = Math.max(...e.map((e) => i.at(e.id).x + i.at(e.id).width - 1));
		if (!r) {
			let e = a[c + 1] ?? [], t = Math.min(...e.map((e) => i.at(e.id).x)) + s;
			s += Math.max(0, l.length + 3 - (t - u));
		}
		C5(l, u, s, i, o, r !== void 0);
	}), o;
}
function E5(e, t) {
	let n = Math.min(0, ...[...e.values()].map((e) => e.x));
	if (n === 0) return {
		rects: e,
		routes: t
	};
	for (let t of [...e.keys()]) e7(e, t, -n);
	for (let [e, r] of t) t.set(e, {
		...r,
		points: r.points.map((e) => ({
			x: e.x - n,
			y: e.y
		}))
	});
	return {
		rects: e,
		routes: t
	};
}
function e7(e, t, n) {
	let r = e.get(t);
	e.set(t, {
		...r,
		x: r.x + n
	});
}
function t7(e, t, n) {
	let r = [];
	for (let i of e) {
		let e = t(i.id).y;
		for (let a of i.rows) {
			let o = a.row.children?.filter((e) => n.has(e)) ?? [];
			if (o.length === 0) continue;
			let s = o.map((e) => ({
				edge: i5(e),
				id: e,
				y: t(e).y + 1
			})), c = e + a.y + g5(a), l = [c, ...s.map((e) => e.y)];
			r.push({
				box: i,
				y: c,
				children: s,
				lo: Math.min(...l),
				hi: Math.max(...l),
				column: 0
			});
		}
	}
	return r;
}
function n7(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let n of e.boxes) {
		let e = v5(n, t);
		e && r.set(n.id, e);
	}
	if (_5(n)) return E5(r, T5(e, r, n === `RL`));
	let i = /* @__PURE__ */ new Map();
	for (let [e, n] of t.edges) i.set(e, {
		points: va(n.points),
		...n.ports
	});
	return {
		rects: r,
		routes: i
	};
}
function r7(e, t) {
	let { rects: n, routes: r } = n7(t.json, t, e.direction), i = new Map(t.nodes), a = new Map(t.edges), o = t.width, s = t.height;
	for (let [e, t] of n) i.set(e, {
		x: t.x + (t.width - 1) / 2,
		y: t.y + (t.height - 1) / 2,
		width: t.width,
		height: t.height
	}), o = Math.max(o, t.x + t.width), s = Math.max(s, t.y + t.height);
	for (let [e, t] of r) {
		let n = t.points.map((e, n) => ({
			...e,
			axis: n && t.points[n - 1].x === e.x ? `v` : `h`
		}));
		a.set(e, {
			...a.get(e),
			points: n,
			ports: {
				source: t.source,
				target: t.target
			}
		});
	}
	return {
		...t,
		nodes: i,
		edges: a,
		width: o,
		height: s,
		rowPortsPlaced: !0
	};
}
function i7(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
	for (let [t, n] of e.nodes) r.set(t, pt(n));
	for (let [t, n] of e.edges) i.set(t, {
		points: va(n.points),
		...n.ports
	});
	return i.size && _5(n) && T5(t, r, n === `RL`, i), {
		rects: r,
		routes: i
	};
}
function a7(e, t, n, r) {
	let i = r.y + n.y;
	o7(e, t, n, r, i), n.key && R(e, r.x + t.keyX, i + g5(n), K(n.key)), n.row.folded && R(e, r.x + t.valueX, i + g5(n), `+`), n.value.lines.forEach((a, o) => R(e, r.x + t.valueX + n.offset, i + o, K(n.value, o)));
}
function o7(e, t, n, r, i) {
	let a = e.ownership;
	if (!a) return;
	let o = n.style, s = o ? {
		text: o.text,
		shape: {
			...t.style?.shape,
			...o.shape
		}
	} : t.style;
	if (a.label = U(`label`, s), !o) return;
	let c = U(`border`, o), l = U(`fill`, o);
	for (let e = 0; e < n.height; e++) o.shape.stroke && (a.mark(r.x, i + e, 1, c), a.mark(r.x + r.width - 1, i + e, 1, c)), o.shape.fill && a.mark(r.x + 1, i + e, r.width - 2, l);
}
function s7(e, t, n, r) {
	if (N(e, n.style, r), e.ownership && (e.ownership.label = U(`label`, n.style)), F(e, t, r), n.header) {
		let i = n.box.stub === !0;
		i && R(e, r.x + n.keyX, r.y + 1, `+`), R(e, r.x + n.keyX + (i ? 2 : 0), r.y + 1, K(n.header)), i || wn(e, t, r, r.y + n.headerHeight - 1);
	}
	for (let t of n.rows) a7(e, n, t, r);
}
function c7(e, { rects: t, routes: n }, r, i) {
	let a = new O(0, 0, i.styleCells, i.limits.maxLayoutWork), o = [];
	a.ownership && (a.ownership.owner = { role: `connector` });
	for (let e of n.values()) {
		let t = mt(e.points);
		if (t.length === 0) continue;
		let n = {
			source: k[e.source],
			target: k[e.target]
		};
		xn(a, r, t, n.source, n.target), o.push({
			cell: t[0],
			into: n.source
		}), o.push({
			cell: t[t.length - 1],
			into: n.target
		});
	}
	for (let n of e.boxes) {
		let e = t.get(n.id);
		e && s7(a, r, n, e);
	}
	a.ownership && (a.ownership.owner = { role: `connector` });
	for (let e of o) no(a, r.tee, r.name === `unicode`, e);
	return rr(a, void 0);
}
const l7 = {
	style: `colours and styles (style, classDef, class)`,
	accessibility: `accTitle and accDescr`,
	ports: `row ports in TB and BT (edges leave from the middle of the box)`,
	aliases: `alias edges (YAML *alias)`
}, u7 = {
	style: [
		`ClassDef`,
		`Class`,
		`Style`
	],
	accessibility: [`AccTitle`, `AccDescr`]
};
function d7(e, t, n, r = [], i) {
	let a = En(l7, i ? { accessibility: [`AccTitle`, `AccDescr`] } : u7);
	for (let e of i ?? []) a.add(`style`, e);
	if ((e.accTitle || e.accDescr) && a.add(`accessibility`), t && !_5(e.direction)) {
		let e = /* @__PURE__ */ new Map();
		xa(n, e), a.add(`ports`, e.get(`Direction`)?.at(-1));
	}
	for (let e of r) a.add(`aliases`, e);
	return a.warnings(n);
}
var f7 = e({
	ascii: () => m7,
	layoutCells: () => g7
});
function p7(e, t, n) {
	if (t?.rowPortsPlaced && t.json) return {
		laid: t,
		json: t.json
	};
	let r = n.units.id === `cell` ? n.units : y(M(n.config).padding), i = E3(r), a = {
		...n,
		units: r,
		measurer: ft
	};
	if (t && !t.json) return {
		laid: t,
		json: d5(e, {
			...a,
			warn: () => void 0
		}, i)
	};
	let o = t?.json?.graph.grid === void 0 ? h5(e, a, i) : t;
	return {
		laid: r7(e, o),
		json: o.json
	};
}
function m7(e, t, n) {
	let { laid: r, json: i } = p7(e, t, n), a = i7(r, i, e.direction), o = [];
	for (let e of i.boxes) for (let t of e.rows) t.row.aliases && t.row.aliases.length > 0 && o.push(t.row.ast);
	let s = n.styleCells ? h7(e, i.boxes, n.ast) : void 0;
	for (let t of d7(e, a.routes.size > 0, n.ast, o, s)) n.warn(t);
	return c7(i, a, V(n.config), n);
}
function h7(e, t, n) {
	let r = au(n, `append`), i = new Map(e.styled.map((e) => [e.ast, e.classes])), a = [];
	for (let e of t) {
		e.style && a.push(...r(e.id, e.id, [`default`, ...i.get(e.id) ?? []], e.style));
		for (let { row: t, style: n } of e.rows) n && a.push(...r(t.ast, t.ast, i.get(t.ast) ?? [], n));
	}
	return a;
}
function g7(e, t) {
	return r7(e, h5(e, t));
}
const _7 = `KANBAN_ITEM_WITHOUT_COLUMN`, v7 = `KANBAN_DECORATION_BEFORE_ITEM`, y7 = `KANBAN_DATA_EMPTY`, b7 = `KANBAN_SHAPE`, x7 = `KANBAN_CONFIG_IGNORED`, S7 = [
	`Very High`,
	`High`,
	`Low`,
	`Very Low`
], C7 = new Set(S7), w7 = /* @__PURE__ */ new Set([...S7, `Medium`]), T7 = (e) => C7.has(e), E7 = (e) => w7.has(e);
function e9(e) {
	let t = e.stroke / 2, n = [];
	for (let t of e.columns) n.push(re(t, e.columnStroke / 2)), t.icon && n.push(t.icon), t.title && n.push(t.title);
	for (let r of e.cards) {
		n.push(re(r, t)), r.icon && n.push(r.icon);
		for (let e of [
			r.title,
			r.ticket,
			r.assignee
		]) e && n.push(e);
		r.bar && n.push({
			x: r.bar.x - r.bar.width / 2,
			y: r.bar.y1,
			width: r.bar.width,
			height: r.bar.y2 - r.bar.y1
		});
	}
	return n;
}
const t9 = {
	useMaxWidth: !0,
	markdownAlwaysOn: !0,
	padding: 8,
	sectionWidth: 200,
	ticketBaseUrl: ``
}, n9 = t9, r9 = {
	sectionWidth: n9.sectionWidth,
	padding: n9.padding,
	titleInset: 20,
	columnGap: 5,
	titleRow: 25,
	cardInset: 15,
	cardGap: 5,
	wrapInset: 35,
	minWrap: 1,
	labelInset: 10,
	iconGap: 6,
	cardPadY: 10,
	stackEnd: 30,
	stackMin: 50,
	radius: 5,
	barInsetX: 2,
	barInsetY: 2,
	barWidth: 4,
	stroke: 1
}, i9 = {
	sectionWidth: `x`,
	padding: `x`,
	titleInset: `x`,
	columnGap: `x`,
	titleRow: `y`,
	cardInset: `x`,
	cardGap: `y`,
	wrapInset: `x`,
	minWrap: `x`,
	labelInset: `x`,
	iconGap: `x`,
	cardPadY: `y`,
	stackEnd: `y`,
	stackMin: `y`,
	radius: `x`,
	barInsetX: `x`,
	barInsetY: `y`,
	barWidth: `x`,
	stroke: `x`
}, a9 = Object.keys(r9).filter((e) => e !== `sectionWidth` && e !== `padding`), o9 = {
	titleInset: 6,
	columnGap: 1,
	titleRow: 1,
	cardInset: 4,
	cardGap: 0,
	wrapInset: 8,
	minWrap: 1,
	labelInset: 2,
	iconGap: 0,
	cardPadY: 1,
	stackEnd: 2,
	stackMin: 3,
	radius: 0,
	barInsetX: 0,
	barInsetY: 0,
	barWidth: 1,
	stroke: 0
}, s9 = {
	grow: .5,
	lift: .25
}, c9 = {
	grow: 1,
	lift: 0
}, l9 = {
	grow: 1,
	lift: 0
}, u9 = {
	lengths: o9,
	meta: c9
}, d9 = r9.wrapInset + r9.minWrap;
function f9(e = {}, t) {
	let n = (e, n, r) => t?.({
		code: x7,
		message: `Ignored kanban.${e}: ${n}; using ${r}`,
		path: `kanban.${e}`
	}), r = (t) => {
		let r = e[t], i = r9[t], a = typeof r == `string` && ve.test(r) ? Number(r) : r;
		return typeof a == `number` && Number.isFinite(a) && a >= 0 && a <= 1e4 ? t === `sectionWidth` ? a === 0 ? i : a >= d9 ? a : (n(t, `a column narrower than ${d9} px leaves its cards no width`, d9), d9) : a : (r !== void 0 && n(t, `it is not a number from 0 to 10000`, i), i);
	};
	return {
		sectionWidth: r(`sectionWidth`),
		padding: r(`padding`)
	};
}
function p9(e) {
	if (e.id === `cell`) return u9;
	let t = {};
	for (let n of a9) t[n] = T(e, r9[n], i9[n]);
	return t.minWrap = T(e, r9.minWrap, `x`, r9.minWrap), {
		lengths: t,
		meta: s9
	};
}
function m9(e, t, n, r) {
	let i = T(e.units, n, `x`), a = t.wrapInset + t.minWrap;
	if (i >= a) return i;
	let o = `kanban.sectionWidth`, s = r.findIndex((e) => e.path === o), c = a * e.units.pxPerUnit.x, l = {
		code: x7,
		message: `Ignored kanban.sectionWidth: a column narrower than ${a} ${e.units.id === `cell` ? `cells` : `px`} (${c} px) leaves its cards no width; using ${a}`,
		path: o
	};
	return s < 0 ? r.unshift(l) : r[s] = l, a;
}
function h9(e) {
	let t = [], n = f9(e.config.kanban ?? {}, (e) => t.push(e)), r = (t, n) => T(e.units, t, n), { lengths: i, meta: a } = p9(e.units), o = m9(e, i, n.sectionWidth, t);
	for (let n of t) e.warn(n);
	let s = {
		family: e.theme.value(`fontFamily`),
		size: e.theme.number(`fontSize`),
		weight: 400
	}, c = (t, n, r, i) => {
		if (t === void 0) return;
		let a = W(t, { markdown: r }, e), o = E(a.text, s, n, e.measurer, {
			...a,
			...e.inline ? { inline: e.inline } : {},
			...i ? { role: i } : {}
		});
		return o.lines.length === 0 ? void 0 : o;
	}, l = c(`M`, o - i.titleInset), u = _9(l);
	return {
		lengths: i,
		meta: a,
		sectionWidth: o,
		padding: r(n.padding, `x`),
		font: s,
		drawIcons: e.units.id !== `cell`,
		iconSize: u,
		iconMinTitle: l?.width ?? i.minWrap,
		titleRoom: Math.max(0, i.titleRow - u),
		measure: c
	};
}
const g9 = (e, t, n) => ({
	x: t,
	y: n,
	width: e.width,
	height: e.height,
	text: e
}), _9 = (e) => e?.height ?? 0;
function v9(e, t, n, r) {
	if (!e.drawIcons || t.icon === void 0) {
		let i = e.measure(t.title, n, t.markdown, r);
		return {
			...i ? { title: i } : {},
			height: _9(i)
		};
	}
	let { iconGap: i } = e.lengths, a = e.iconSize + i, o = n >= a + e.iconMinTitle, s = o ? e.iconSize : Math.min(e.iconSize, n), c = e.measure(t.title, o ? n - a : n, t.markdown, r), l = s;
	return c && (l = o ? Math.max(c.height, s) : s + i + c.height), {
		...c ? { title: c } : {},
		icon: {
			size: s,
			reference: t.icon,
			beside: o
		},
		height: l
	};
}
function y9(e, t, n, r, i) {
	let a = (e) => i === `centre` ? t - e / 2 : t;
	if (!e.icon) return e.title ? { title: g9(e.title, a(e.title.width), n) } : {};
	let { size: o, reference: s, beside: c } = e.icon;
	if (!e.title) return { icon: {
		x: a(o),
		y: n,
		width: o,
		height: o,
		reference: s
	} };
	if (c) {
		let t = a(o + r + e.title.width);
		return {
			icon: {
				x: t,
				y: n,
				width: o,
				height: o,
				reference: s
			},
			title: g9(e.title, t + o + r, n)
		};
	}
	return {
		icon: {
			x: a(o),
			y: n,
			width: o,
			height: o,
			reference: s
		},
		title: g9(e.title, a(e.title.width), n + o + r)
	};
}
function b9(e, t, n, r, i, a) {
	let { lengths: o } = e, s = e.sectionWidth - o.wrapInset, c = v9(e, t, s, `node`), l = e.measure(t.ticket, s, void 0, `node`), u = e.measure(t.assigned, s, void 0, `node`), d = e.sectionWidth - o.cardInset, f = i - d / 2, p = l !== void 0 && u !== void 0 && l.width + u.width >= d - 2 * o.labelInset, m = p ? l9 : e.meta, h = p ? _9(l) + _9(u) : Math.max(_9(l), _9(u)), g = c.height + 2 * o.cardPadY + h * m.grow, _ = a + o.cardPadY - h * m.lift, v = _ + c.height, y = t.priority !== void 0 && T7(t.priority) ? {
		x: f + o.barInsetX,
		y1: a + o.barInsetY,
		y2: a + g - o.barInsetY,
		width: o.barWidth,
		priority: t.priority
	} : void 0;
	return {
		ast: t.ast,
		column: n,
		index: r,
		x: f,
		y: a,
		width: d,
		height: g,
		...y9(c, f + o.labelInset, _, o.iconGap, `left`),
		...l ? { ticket: g9(l, f + o.labelInset, v) } : {},
		...u ? { assignee: g9(u, f + d - o.labelInset - u.width, p ? v + _9(l) : v) } : {},
		...y ? { bar: y } : {}
	};
}
function x9(e, t) {
	let n = h9(t), { lengths: r, sectionWidth: i } = n, a = -1.5 * i, o = e.columns.map((e) => v9(n, e, i - r.titleInset, `group`)), s = Math.max(r.titleRow, ...o.map((e) => e.height + n.titleRoom)), c = [], l = [], u = 0;
	e.columns.forEach((e, t) => {
		u++;
		let d = i / 2 + t * (i + r.columnGap), f = d + i / 2, p = a + s, m = p;
		e.cards.forEach((e, i) => {
			let a = b9(n, e, t, i, f, m);
			l.push(a), m += a.height + r.cardGap;
		}), c.push({
			ast: e.ast,
			ordinal: u,
			x: d,
			y: a,
			width: i,
			height: Math.max(m - p + r.stackEnd, r.stackMin) + s - r.titleRow,
			...y9(o[t], f, a, r.iconGap, `centre`)
		});
	});
	let d = r.stroke, f = t.units.id === `cell` ? d : t.theme.number(`kanbanColumnStrokeWidth`);
	return {
		units: t.units.id,
		font: n.font,
		sectionWidth: i,
		titleRow: s,
		radius: r.radius,
		stroke: d,
		columnStroke: f,
		columns: c,
		cards: l,
		bounds: re(go(e9({
			columns: c,
			cards: l,
			stroke: d,
			columnStroke: f
		})), n.padding)
	};
}
const S9 = (e) => e.markdown ? {
	title: e.label,
	markdown: !0
} : { title: e.label }, C9 = (e) => {
	let t = e.icon?.trim();
	return t ? { icon: t } : {};
};
function w9(e) {
	return {
		ast: e.ast,
		...S9(e),
		...C9(e),
		...e.ticket === void 0 ? {} : { ticket: e.ticket },
		...e.assigned === void 0 ? {} : { assigned: e.assigned },
		...e.priority !== void 0 && e.priorityKind !== `other` ? { priority: e.priority } : {}
	};
}
function T9(e) {
	let t = [];
	for (let n of e.columns) {
		let r = e.items[n.item];
		if (!r) continue;
		let i = [];
		for (let t of n.cards) {
			let n = e.items[t];
			n && i.push(w9(n));
		}
		t.push({
			ast: r.ast,
			...S9(r),
			...C9(r),
			cards: i
		});
	}
	return { columns: t };
}
function E9(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = n.priority;
		if (e === void 0 || n.priorityKind !== `other` && E7(e)) continue;
		let r = t.get(e);
		r || t.set(e, r = []), r.push(n.ast);
	}
	return t.size === 0 ? void 0 : {
		code: `KANBAN_PRIORITY`,
		message: `Kanban priority ${[...t.keys()].map((e) => JSON.stringify(e.slice(0, 60))).join(`, `)} is not drawn: use Very High, High, Medium, Low or Very Low (case-sensitive).`,
		astIds: [...t.values()].flat()
	};
}
const eS = {
	"Very High": `!!`,
	High: `!`,
	Low: `-`,
	"Very Low": `--`
}, tS = /* @__PURE__ */ new Set([`Very High`, `High`]), nS = (e, t) => Math.floor(e - t + 1e-9);
function rS(e, t) {
	let n = nS(e.x, t.bounds.x), r = nS(e.y, t.bounds.y);
	return {
		x: n,
		y: r,
		width: nS(e.x + e.width, t.bounds.x) - n,
		height: nS(e.y + e.height, t.bounds.y) - r
	};
}
function iS(e, t, n, r, i, a) {
	let { text: o } = t;
	o.lines.forEach((t, s) => {
		let c = t.map((e) => e.text).join(``);
		i.name === `ascii` && o.left && (c = c.replace(/^(\s*)[•◦]/, `$1-`));
		let l = o.widths[s] ?? 0, u = n + (o.indents[s] ?? 0);
		!o.left && a === `right` ? u = n + o.width - l : !o.left && typeof a == `object` && (u = n + Math.floor((a.centre - l) / 2)), R(e, u, r + s, c);
		let d = e.ownership;
		d && ui(d.mark.bind(d), u, r + s, t);
	});
}
function aS(e, t, n, r) {
	let i = tS.has(r), a = n.y + n.height - 1, o = i ? t.thick.v : t.dotted.v;
	for (let t = n.y + 1; t < a; t++) e.set(n.x, t, o);
	if (i && t.name === `unicode` && (e.set(n.x, n.y, B(j(2, 2) | j(1, 1), t)), e.set(n.x, a, B(j(0, 2) | j(1, 1), t))), t.name !== `ascii`) return;
	let s = `[${eS[r]}]`, c = n.width - 2;
	c >= s.length + 2 ? R(e, n.x + 1 + 1, n.y, s) : c >= s.length && R(e, n.x + 1, n.y, s);
}
function oS(e, t, n) {
	let r = new O(0, 0, n), i = e.bounds.x, a = e.bounds.y;
	for (let n of e.columns) F(r, t, rS(n, e));
	for (let n of e.cards) {
		let i = rS(n, e);
		F(r, t, i), n.bar && aS(r, t, i, n.bar.priority);
	}
	for (let n of e.columns) {
		let { title: o } = n;
		if (!o) continue;
		let s = rS(n, e), c = nS(o.y, a), l = o.text.widths[0] ?? 0, u = o.text.left ? nS(o.x, i) : s.x + Math.floor((s.width - l) / 2);
		c === s.y && (r.set(u - 1, c, ` `), r.set(u + l, c, ` `)), o.text.left ? iS(r, o, u, c, t, `left`) : iS(r, o, s.x, c, t, { centre: s.width });
	}
	for (let n of e.cards) for (let [e, o] of [
		[n.title, `left`],
		[n.ticket, `left`],
		[n.assignee, `right`]
	]) e && iS(r, e, nS(e.x, i), nS(e.y, a), t, o);
	return rr(r, void 0);
}
function sS(e) {
	let t = [];
	for (let n of e.columns) for (let r of [n.item, ...n.cards]) {
		let n = e.items[r];
		n && t.push(n);
	}
	return t;
}
const cS = /<\/?(?:b|strong|i|em|u|ins|s|strike|del|sub|sup|br)(?:\s[^<>]*)?\/?>/gi;
function lS(e, t) {
	let n = t.config.kanban?.ticketBaseUrl, r = e?.replace(cS, ``);
	if (r && typeof n == `string` && n !== ``) return C(n.replace(`#TICKET#`, () => r), t);
}
const uS = {
	style: `classes (:::)`,
	emphasis: `support for some inline label styles`,
	link: `ticket links (kanban.ticketBaseUrl)`,
	icon: `icons (::icon() and @{ icon })`,
	accessibility: `accTitle and accDescr`
}, dS = { accessibility: [`AccTitle`, `AccDescr`] };
function fS(e, t, n, r, i = !1) {
	let a = e.accTitle.trim() !== `` || e.accDescr.trim() !== ``, o = En(uS, a ? dS : {});
	a && o.add(`accessibility`);
	let s = /* @__PURE__ */ new Map();
	for (let e of t.columns) s.set(e.ast, { labels: [e.title] });
	for (let e of t.cards) s.set(e.ast, {
		labels: [
			e.title,
			e.ticket,
			e.assignee
		],
		...e.ticket ? { ticket: e.ticket } : {}
	});
	let c = [], l = {
		...n,
		warn: (e) => void c.push(e)
	};
	for (let t of sS(e)) {
		let e = s.get(t.ast);
		e && (Ct(t.classes) !== `` && o.add(`style`, t.ast), e.labels.some((e) => ci(e?.text, i)) && o.add(`emphasis`, t.ast), e.ticket && lS(t.ticket, l) && o.add(`link`, t.ast), t.icon !== void 0 && t.icon.trim() !== `` && o.add(`icon`, t.ast));
	}
	return o.warnings(r);
}
var pS = e({ ascii: () => mS });
function mS(e, t, n) {
	let r = t.units === `cell` ? t : function(e, t) {
		let { padding: n } = M(t.config);
		return x9(T9(e), {
			...t,
			measurer: ft,
			units: y(n)
		});
	}(e, n), i = V(n.config), a = new Map(e.items.map((e) => [e.ast, e])), o = E9(r.cards.flatMap((e) => a.get(e.ast) ?? []));
	o && n.warn(o);
	for (let t of fS(e, r, n, n.ast, !!n.styleCells)) n.warn(t);
	return oS(r, i, n.styleCells);
}
function* hS(e, t, n, r = !1) {
	let i = n === `unicode`, a = i ? `│` : `|`, o = (i ? `─` : `-`).repeat(r ? 0 : 2), s = (i ? `├` : `|`) + o + ` `, c = (i ? `└` : "`") + o + ` `, l = ` `.repeat(s.length), u = a + l.slice(1), d = e.map((e) => ({
		node: e,
		prefix: ``,
		continuation: ``,
		above: ``
	})).reverse();
	for (; d.length;) {
		let e = d.pop();
		yield e;
		let n = t(e.node);
		for (let t = n.length - 1; t >= 0; t--) {
			let r = t === n.length - 1;
			d.push({
				node: n[t],
				prefix: e.continuation + (r ? c : s),
				continuation: e.continuation + (r ? l : u),
				above: e.continuation + a
			});
		}
	}
}
const $ = {
	padding: 10,
	maxNodeWidth: 200,
	maxNodeWidthRange: {
		min: 120,
		max: 1200
	},
	minWrap: 1,
	fontWeight: 400,
	boldFontWeight: 700,
	shapes: {
		default: {
			padScale: 1,
			grow: {
				x: 4,
				y: 1
			}
		},
		rounded: {
			pad: 15,
			padScale: 1,
			grow: {
				x: 2,
				y: 2
			}
		},
		rect: {
			pad: 10,
			padScale: 1,
			grow: {
				x: 2,
				y: 2
			},
			themed: {
				x: `nodePaddingX`,
				y: `nodePaddingY`
			}
		},
		circle: {
			padScale: 1,
			grow: {
				x: 0,
				y: 0
			},
			themed: {
				x: `circlePadding`,
				y: `circlePadding`
			}
		},
		cloud: {
			padScale: 1,
			grow: {
				x: 1,
				y: 1
			}
		},
		bang: {
			padScale: 1,
			grow: {
				x: 5,
				y: 4
			},
			minGrow: 20
		},
		hexagon: {
			padScale: 2,
			grow: {
				x: 1,
				y: 1
			},
			themed: {
				x: `hexagonPaddingX`,
				y: `hexagonPaddingY`
			},
			slant: 4
		}
	},
	icon: {
		slot: 50,
		minHeight: 60,
		glyph: 40
	},
	spacing: {
		node: 20,
		rank: 40
	}
};
function gS(e, t, n = e) {
	let r = .15 * n, i = r * .8;
	return rh(e, t, !1, [
		[
			r,
			r,
			1,
			e * .25,
			-t * .1
		],
		[
			r,
			r,
			1,
			e * .25,
			0
		],
		[
			r,
			r,
			1,
			e * .25,
			0
		],
		[
			r,
			r,
			1,
			e * .25,
			t * .1
		],
		[
			r,
			r,
			1,
			e * .15,
			t * .33
		],
		[
			i,
			i,
			1,
			0,
			t * .34
		],
		[
			r,
			r,
			1,
			-e * .15,
			t * .33
		],
		[
			r,
			r,
			1,
			-e * .25,
			t * .15
		],
		[
			r,
			r,
			1,
			-e * .25,
			0
		],
		[
			r,
			r,
			1,
			-e * .25,
			0
		],
		[
			r,
			r,
			1,
			-e * .25,
			-t * .15
		],
		[
			r,
			r,
			1,
			-e * .1,
			-t * .33
		],
		[
			i,
			i,
			1,
			0,
			-t * .34
		],
		[
			r,
			r,
			1,
			e * .1,
			-t * .33
		]
	]);
}
const _S = `MINDMAP_CONFIG_IGNORED`;
function vS(e, t, n, r, i) {
	let a = typeof t == `string` && ve.test(t) ? Number(t) : t;
	return typeof a == `number` && Number.isFinite(a) && (i ? a > 0 : a >= 0) ? a : (t !== void 0 && e.warn({
		code: _S,
		message: `Ignored ${r}: it is not a number ${i ? `above` : `of at least`} 0; using ${n}`,
		path: r
	}), n);
}
function yS(e, t) {
	if (t.slant === void 0) return;
	let n = e.ctx.theme.number(`hexagonSlant`);
	return Number.isFinite(n) && n > 0 ? n : t.slant;
}
function bS(e, t, n, r) {
	let i = $.shapes[t], a = (t) => function(e, t, n) {
		let r = t.pad ?? e.paddingPx * t.padScale, i = t.themed?.[n];
		return e.px(i === void 0 ? r : e.ctx.theme.padding(i, r), n);
	}(e, i, t), { slot: o, minHeight: s, glyph: c } = $.icon, l = e.px(o, `x`), u = e.px(o, `y`), d, f;
	if (t === `circle`) {
		let t = Math.hypot(n.width, n.height) + 2 * a(`x`);
		return r ? {
			width: t + l,
			arcWidth: t + l,
			height: t + u,
			labelAt: {
				x: 0,
				y: u / 2
			},
			icon: {
				at: {
					x: 0,
					y: -n.height / 2
				},
				slot: u,
				glyph: e.px(c, `y`),
				...r
			}
		} : {
			width: t,
			height: t,
			arcWidth: t,
			labelAt: {
				x: 0,
				y: 0
			}
		};
	}
	d = n.width + i.grow.x * a(`x`), f = n.height + i.grow.y * a(`y`);
	let p = d;
	i.minGrow !== void 0 && (d = Math.max(d, n.width + e.px(i.minGrow, `x`)), f = Math.max(f, n.height + e.px(i.minGrow, `y`)));
	let m = yS(e, i);
	return m !== void 0 && (d += 2 * f / m), r ? {
		width: d + l,
		arcWidth: p + l,
		height: Math.max(f, e.px(s, `y`)),
		labelAt: {
			x: l / 2,
			y: 0
		},
		icon: {
			at: {
				x: -n.width / 2,
				y: 0
			},
			slot: l,
			glyph: e.px(c, `x`),
			...r
		}
	} : {
		width: d,
		height: f,
		arcWidth: p,
		labelAt: {
			x: 0,
			y: 0
		}
	};
}
function xS(e, t) {
	let n = e.px($.icon.glyph, `x`), r = t.trim(), i = (t) => E(r, {
		...e.font,
		size: t
	}, 2 ** 53 - 1, e.ctx.measurer, { inline: to(e.ctx.inline) }), a = i(e.font.size), o = Math.min(1, n / Math.max(a.width, 1), n / Math.max(a.height, 1));
	if (o >= 1) return {
		text: a,
		size: e.font.size
	};
	let s = e.font.size * o;
	return {
		text: i(s),
		size: s
	};
}
function SS(e, t, n) {
	let r = t.nodes[n], i = W(r.label, { markdown: r.markdown === !0 }, e.ctx), a = r.section === void 0 ? e.rootFont : e.font, o = E(i.text, a, e.wrap, e.ctx.measurer, {
		...i,
		inline: e.ctx.inline,
		keepWords: e.ctx.units.id !== `cell`,
		role: `node`
	}), s = r.shape === "default" && e.rounded ? `rounded` : r.shape, c = bS(e, s, o, r.icon && xS(e, r.icon.text)), l = {
		id: r.ast,
		index: n,
		shape: s,
		label: o,
		labelAt: c.labelAt,
		...c.icon ? { icon: c.icon } : {}
	};
	if (s === `cloud` || s === `bang`) {
		let e = s === `cloud` ? ih(c.width, c.height) : gS(c.width, c.height, c.arcWidth), t = ch(e);
		return {
			...l,
			width: t.x1 - t.x0,
			height: t.y1 - t.y0,
			frame: {
				dx: -(t.x0 + t.x1) / 2,
				dy: -(t.y0 + t.y1) / 2,
				width: c.width,
				height: c.height
			},
			outline: e
		};
	}
	let u = yS(e, $.shapes[s]);
	return {
		...l,
		width: c.width,
		height: c.height,
		frame: {
			dx: 0,
			dy: 0,
			width: c.width,
			height: c.height
		},
		...u === void 0 ? {} : { point: c.height / u }
	};
}
function CS(e) {
	let t = e.value(`mindmapRootFontWeight`);
	if (t === `bold`) return $.boldFontWeight;
	let n = Number(t);
	return Number.isFinite(n) && n > 0 ? n : $.fontWeight;
}
function wS(e, t) {
	let n = t.units, r = t.config.mindmap ?? {}, i = (e, t) => T(n, e, t), a = vS(t, r.padding, $.padding, `mindmap.padding`, !1), o = function(e, t) {
		let n = `mindmap.maxNodeWidth`, r = vS(e, t, $.maxNodeWidth, n, !0), { min: i, max: a } = $.maxNodeWidthRange, o = Math.min(Math.max(r, i), a);
		return o !== r && e.warn({
			code: _S,
			message: `Adjusted ${n}: ${r} is outside ${i} to ${a}; using ${o}`,
			path: n
		}), o;
	}(t, r.maxNodeWidth), s = {
		family: t.theme.value(`fontFamily`),
		size: t.theme.number(`fontSize`),
		weight: $.fontWeight
	}, c = {
		ctx: t,
		font: s,
		rootFont: {
			...s,
			weight: CS(t.theme)
		},
		wrap: Math.max(i(o, `x`), $.minWrap),
		paddingPx: a,
		padding: {
			x: i(a, `x`),
			y: i(a, `y`)
		},
		rounded: t.theme.value(`mindmapRoundedNodes`) === `true`,
		px: i
	}, l = e.nodes.map((t, n) => SS(c, e, n)), u = [];
	e.nodes.forEach((e, t) => {
		if (e.parent === void 0) return;
		let n = l[e.parent].id, r = l[t].id;
		u.push({
			id: `edge:${r}`,
			source: n,
			target: r,
			child: t
		});
	});
	let d = {
		direction: `TB`,
		twoSided: !0,
		nodes: l.map((e) => ({
			id: e.id,
			width: e.width,
			height: e.height,
			shape: e.shape
		})),
		edges: u.map((e) => ({
			id: e.id,
			source: e.source,
			target: e.target,
			minLen: 1
		})),
		groups: [],
		spacing: {
			node: i($.spacing.node, `y`),
			rank: i($.spacing.rank, `x`),
			edge: n.builder.spacing.edge
		},
		diagramPadding: c.padding.x
	};
	return {
		graph: fc(So(d, t.config, (e) => t.warn(e), (e) => [`n:${e}`]), t.config, (t) => e.nodes.find((e) => e.ast === t)?.id),
		nodes: l,
		edges: u
	};
}
var TS = e({
	ascii: () => tC,
	layoutCells: () => ES
});
function ES(e, t) {
	let n = wS(e, t);
	return {
		...le(n.graph),
		mindmap: n
	};
}
function eC(e, t, n, r) {
	let i = En({
		style: `node classes`,
		icon: `node icons`,
		emphasis: `label formatting`
	}, {});
	ci(r, !!n.styleCells) && i.add(`emphasis`);
	let a = /* @__PURE__ */ new Set(), o = [];
	for (let [r, s] of e.nodes.entries()) s.shape !== "default" && (a.add(s.shape), o.push(s.ast)), s.classes.length && i.add(`style`, s.ast), s.icon?.text.trim() && i.add(`icon`, s.ast), ci(t.mindmap.nodes[r].label, !!n.styleCells) && i.add(`emphasis`, s.ast);
	for (let e of i.warnings(n.ast)) n.warn(e);
	o.length && n.warn({
		code: `ASCII_SHAPE`,
		astIds: o,
		shapes: [...a],
		message: `The outline omits node shapes: ${[...a].join(`, `)}.`
	});
}
function tC(e, t, n) {
	let { charset: r, padding: i, maxWidth: a } = M(n.config), o = e.nodes.length ? [0] : [], s = new de(n.limits.maxLayoutWork);
	function* c(n) {
		for (let a of hS(o, (t) => e.nodes[t].children, r, n)) {
			i === `roomy` && a.above && (yield {
				prefix: a.above,
				indent: 0,
				text: ``,
				runs: []
			});
			let e = t.mindmap.nodes[a.node].label;
			for (let t = 0; t < Math.max(1, e.lines.length); t++) {
				let n = t === 0 ? a.prefix : a.continuation, i = Math.trunc(e.indents[t] ?? 0), o = K(e, t);
				yield {
					prefix: n,
					indent: i,
					text: r === `ascii` && e.left ? o.replace(/^(\s*)[•◦]/u, `$1-`) : o,
					runs: e.lines[t] ?? []
				};
			}
		}
	}
	function l(e, t = 1 / 0) {
		let r = new de(n.limits.maxLayoutWork), i = 0;
		for (let n of c(e)) {
			let o = e || a === void 0 ? n.prefix.length : Math.ceil(n.prefix.length / 2), s = P(n.text);
			r.reserve(Math.max(1, o + n.indent + s));
			let c = n.text.trimEnd(), l = c ? n.prefix.length + n.indent + (c === n.text ? s : P(c)) : n.prefix.trimEnd().length;
			if ((i = Math.max(i, l)) > t) break;
		}
		return i;
	}
	let u = di(n.title, n);
	eC(e, t, n, u);
	let d = a !== void 0 || u ? l(!1, a) : 0, f = a !== void 0 && d > a, p = n.styleCells, m = u ? gt(u.lines.map((e, t) => K(u, t)).filter(Boolean), f ? l(!0) : d, a, co(p, u, 0), s) : [];
	for (let { prefix: e, indent: t, text: n, runs: r } of c(f)) s.reserve(Math.max(1, e.length + t + P(n))), p && (e.length && p(0, m.length, e.length, { role: `connector` }), ui(p, e.length + t, m.length, r)), m.push((e + ` `.repeat(t) + n).trimEnd());
	return m.join(`
`);
}
const nC = {
	useMaxWidth: !0,
	rowHeight: 32,
	bitWidth: 32,
	bitsPerRow: 32,
	showBits: !0,
	bitOrder: `ascending`,
	paddingX: 5,
	paddingY: 5
}, rC = (e, t) => ({
	start: e,
	end: t
});
function iC(e, t, n = !1) {
	let { start: r, end: i } = t;
	for (; r < i && /\s/.test(e[r]);) r++;
	for (; i > r && /\s/.test(e[i - 1]);) i--;
	return r < i || !n ? rC(r, i) : rC(t.start, t.end);
}
function aC(e) {
	let t = e.match(/`+/g) ?? [], n = "`".repeat(Math.max(0, ...t.map((e) => e.length)) + 1), r = e.startsWith("`") || e.endsWith("`") || e === `` ? ` ` : ``;
	return `${n}${r}${e}${r}${n}`;
}
const oC = {
	rowHeight: !0,
	bitWidth: !0,
	bitsPerRow: !0,
	showBits: !0,
	bitOrder: !0,
	paddingX: !0,
	paddingY: !0
}, { useMaxWidth: sC, ...cC } = nC;
if (!function(e) {
	return Object.keys(oC).every((t) => Reflect.get(e, t) !== void 0);
}(cC)) throw Error(`config.schema.yaml gives a PacketDiagramConfig key no default`);
const lC = Object.freeze(cC), uC = [
	[
		`rowHeight`,
		1,
		!1,
		`a number of 1 or more`
	],
	[
		`bitWidth`,
		1,
		!1,
		`a number of 1 or more`
	],
	[
		`bitsPerRow`,
		1,
		!0,
		`a whole number of 1 or more`
	],
	[
		`paddingX`,
		0,
		!1,
		`a number of 0 or more`
	],
	[
		`paddingY`,
		0,
		!1,
		`a number of 0 or more`
	]
];
function dC(e) {
	let t = e ?? {}, n = { ...lC }, r = [];
	for (let [e, i, a, o] of uC) {
		let s = t[e];
		if (s === void 0) continue;
		let c = ta(s);
		if (Number.isFinite(c) && c >= i && (!a || Number.isInteger(c))) {
			n[e] = c;
			continue;
		}
		let l = lC[e];
		r.push({
			key: e,
			message: `packet.${e} is ${pa(s)}, not ${o}; using the default ${l}.`
		});
	}
	return t.showBits !== void 0 && (n.showBits = !!t.showBits), t.bitOrder !== void 0 && (n.bitOrder = t.bitOrder === `descending` ? `descending` : `ascending`), {
		config: Object.freeze(n),
		problems: r
	};
}
function fC(e, t) {
	if (typeof e == `string`) return W(e, {}, t);
	let n = e.markdown === !0;
	return W(n ? e.label.slice(1, -1) : e.label, { markdown: n }, t);
}
const pC = {
	family: ``,
	size: 1,
	weight: 400
};
function mC(e) {
	return e.lines.map((e) => e.map((e) => e.text).join(``));
}
function hC(e, t, n) {
	let r = e.end - e.start + 1, [i, a] = n ? [e.end, e.start] : [e.start, e.end], o = t + 1, s = t + 2 * r - 1;
	if (r === 1) {
		let e = String(i);
		return [{
			x: Math.max(0, o - Math.floor((e.length - 1) / 2)),
			text: e
		}];
	}
	let c = String(a);
	return [{
		x: o,
		text: String(i)
	}, {
		x: s - c.length + 1,
		text: c
	}];
}
function gC(e, t, n, r, i, a) {
	let o = e.ownership;
	if (!o) return;
	let s = P(i);
	o.mark(t, n, s, { role: `label` }), ui(o.mark.bind(o), t, n, sr(r.lines, !1), s - Number(a));
}
function _C(e, t) {
	let { glyphs: n, showBits: r, descending: i } = t, { bitsPerRow: a } = e, o = n.name === `unicode` ? `…` : `~`, s = t.inline ? { inline: t.inline } : {}, c = {
		config: t.config,
		warn: t.warn,
		...t.inline ? { inline: t.inline } : {}
	}, l = (e) => {
		let t = fC(e, c);
		return E(t.text, pC, 1 / 0, ft, {
			...t,
			...s
		});
	}, u = e.fields.map(l), d = e.title ? l(e.title) : void 0, f = {
		fields: u.flatMap((e, n) => si(e, !!t.styleCells) ? [n] : []),
		title: d !== void 0 && si(d, !!t.styleCells)
	}, p = u.map((e) => mC(e).join(` `).trim()), m = +(t.padding === `roomy`), h = 3 + 2 * m, g = r ? h + 1 : h - 1, _ = +!!r, v = new O(0, 0, t.styleCells);
	return e.rows.forEach((e, t) => {
		let s = t * g + _, c = [];
		for (let t of e) {
			let e = t.end - t.start + 1, l = t.start % a, d = (i ? a - l - e : l) * 2, f = 2 * e + 1, g = {
				x: d,
				y: s,
				width: f,
				height: h
			};
			N(v, void 0, g), F(v, n, g);
			let _ = f - 2, y = cn(p[t.field], _, o);
			if (y !== ``) {
				let e = d + 1 + Math.floor((_ - P(y)) / 2), n = s + 1 + m;
				R(v, e, n, y), gC(v, e, n, u[t.field], y, y !== p[t.field]);
			}
			r && c.push(...hC(t, d, i));
		}
		v.ownership && (v.ownership.owner = { role: `axis` }), c.sort((e, t) => e.x - t.x);
		let l = 0;
		for (let e of c) e.x < l || (R(v, e.x, s - 1, e.text), l = e.x + e.text.length + 1);
	}), v.ownership?.finish(0, 0, []), {
		text: vC(v, d, t),
		emphasis: f
	};
}
function vC(e, t, n) {
	let r = e.toString(), i = r === `` ? [] : r.split(`
`);
	if (!t) return i.join(`
`);
	let a = Math.max(0, ...i.map(P)), o = gt(mC(t).map((e) => e.trim()), a, n.maxWidth, co(n.styleCells, t, i.length));
	return [...i, ...o].join(`
`);
}
const yC = {
	emphasis: `bold and italic text`,
	accessibility: `accTitle and accDescr`
};
function bC(e, t, n) {
	if (e) {
		t.includes(e.type) && n.push(e);
		for (let r of e.children ?? []) bC(r, t, n);
	}
}
function xC(e) {
	let t = [];
	bC(e, [`Title`], t);
	let n = t.at(-1);
	return n?.text ? n.id : void 0;
}
function SC(e, t, n) {
	let r = {};
	if (t.fields.length > 0 || t.title) {
		let i = t.title ? xC(n) : void 0;
		r.emphasis = [...t.fields.map((t) => e.fields[t].astId), ...i ? [i] : []];
	}
	let i = [];
	return bC(n, [`AccTitle`, `AccDescr`], i), (i.length > 0 || e.accTitle.trim() !== `` || e.accDescr.trim() !== ``) && (r.accessibility = i.map((e) => e.id)), Object.keys(yC).flatMap((e) => {
		let t = r[e];
		return t ? [it(e, t, yC[e])] : [];
	});
}
var CC = e({ ascii: () => wC });
function wC(e, t, n) {
	let { showBits: r, bitOrder: i } = dC(n.config.packet ?? {}).config, { charset: a, padding: o, maxWidth: s } = M(n.config), c = _C(e, {
		glyphs: a === `ascii` ? rt : ho,
		showBits: r,
		padding: o,
		descending: i === `descending`,
		...s === void 0 ? {} : { maxWidth: s },
		...n.inline ? { inline: n.inline } : {},
		...n.styleCells && { styleCells: n.styleCells },
		config: n.config,
		warn: n.warn
	});
	for (let t of SC(e, c.emphasis, n.ast)) n.warn(t);
	return c.text;
}
function TC(e) {
	let t = 0, n = 0;
	for (let r of e) t += r, r > n && (n = r);
	if (Number.isFinite(t)) return {
		unit: 1,
		sum: t
	};
	let r = 0;
	for (let t of e) r += t / n;
	return {
		unit: n,
		sum: r
	};
}
var EC = e({ ascii: () => ew });
function ew(e, t, n) {
	let r = new Su(n.styleCells, n.limits.maxLayoutWork), { maxWidth: i, charset: a } = M(n.config), o = t.legend.reduce((e, t) => Math.max(e, t.label.text.width), 0), s = Math.max(1, Math.min(20, (i ?? 1 / 0) - o - 8)), { unit: c, sum: l } = TC(e.sections.map((e) => e.value)), u = t.legend.reduce((e, t) => e + Math.max(1, t.label.text.lines.length), t.title?.text.lines.length ?? 0), d = Math.max(t.title?.text.width ?? 0, t.legend.length ? o + 2 + s + 2 + 2 : 0);
	_t(d * u, n.limits.maxLayoutWork);
	let f = new Ee(n), p = n.ast?.children?.filter((e) => e.type === `Title`), m = p?.[p.length - 1]?.id, h = t.title ? r.label(0, 0, t.title.text, void 0, f.theme(`pieTitleTextColor`, m)) : 0;
	for (let n of t.legend) {
		let t = e.sections[n.index], i = l === 0 ? 0 : t.value / c / l, u = (i * 100).toFixed(0) + `%`, d = f.theme(`pie${n.colour + 1}`, n.ast), p = r.label(0, h, n.label.text, n.index, n.label.text.width ? f.theme(`pieLegendTextColor`, n.ast) : void 0), m = Cu(i, s, a), g = o + 2;
		r.write(g, h, m, `series`, n.index, d ? { foreground: d } : void 0);
		let _ = f.theme(`pieSectionTextColor`, n.ast);
		r.write(g + s + 2, h, u, `label`, n.index, _ ? { foreground: _ } : void 0), h = Math.max(h + 1, p);
	}
	return f.finish(), tw(e, t, n), r.toString();
}
function tw(e, t, n) {
	vo(e, n);
	let r = new wu(n);
	r.title(t.title?.text);
	for (let e of t.legend) r.check(e.ast, e.label.text);
	r.finish();
}
function nw(e, t, n) {
	let r = n.solid.h.repeat(t.halfWidth), i = t.halfWidth + 1, a = i * 2;
	for (let r = t.top + 1; r < t.bottom; r++) for (let t of [
		0,
		i,
		a
	]) e.write(t, r, n.solid.v, `border`);
	e.write(0, t.top, n.solid.tl + r + n.tee.down + r + n.solid.tr, `border`), e.write(0, t.mid, n.tee.right + r + (n.name === `ascii` ? `+` : `┼`) + r + n.tee.left, `border`), e.write(0, t.bottom, n.solid.bl + r + n.tee.up + r + n.solid.br, `border`);
}
function rw(e, t, n) {
	return Math.round(t + (n - t) * e);
}
function iw(e, t, n) {
	let r = e.halfWidth + 1, i = Math.floor(e.halfWidth / e.digits), a = (t) => rw(t, 0, i - 1) * e.digits, o = r;
	if (t < .5 && (o = 1 + a(t * 2)), t > .5) {
		let n = Math.floor((e.halfWidth + 1 - e.digits) / e.digits);
		o = r + e.digits + rw(t * 2 - 1, 0, n - 1) * e.digits;
	}
	let s = e.mid;
	return n > .5 && (s = rw(2 - n * 2, e.top + 2, e.mid - 1)), n < .5 && (s = rw(1 - n * 2, e.mid + 2, e.bottom - 1)), {
		x: o,
		y: s
	};
}
var aw = e({ ascii: () => pw });
function ow(e, t, n = !1) {
	let { text: r, markdown: i, trailingArrow: a } = e.label, o = W(n && a ? r.slice(0, -1) + `-->` : r, { markdown: i }, t);
	return xu(E(o.text, {
		family: `monospace`,
		size: 1,
		weight: 400
	}, 1 / 0, t.measurer, {
		...o,
		...t.inline && { inline: t.inline }
	}));
}
function sw(e, t, n) {
	let r = new Map(e.points.map((e, t) => [e.ast, {
		source: e,
		index: t
	}])), i = /* @__PURE__ */ new Map();
	for (let e of t.points) {
		let t = r.get(e.ast), a = iw(n, Number(t.source.x), Number(t.source.y)), o = `${a.x},${a.y}`, s = i.get(o) ?? {
			...a,
			occupants: []
		};
		s.occupants.push({
			point: e,
			...t
		}), i.set(o, s);
	}
	return i.values();
}
function cw(e, t) {
	let { fill: n, ast: r } = e.point;
	return n === void 0 ? t.theme(`quadrantPointFill`, r) : t.literal(n, r);
}
function lw(e, t) {
	let n = e.source.styles, r = t.classes.get(e.source.className ?? ``)?.styles;
	return (n.radius ?? r?.radius) !== void 0 || e.point.stroke !== void 0 || e.point.strokeWidth > 0;
}
function uw(e, t, n, r, i, a) {
	let { start: o, y: s } = n, c = o;
	for (let n of t.occupants) {
		n !== t.occupants[0] && (e.write(c, s, ` / `, `label`), c += 3);
		let o = ow(n.point.text, i), l = `${o.text} (${n.source.x}, ${n.source.y})`, u = cw(n, a);
		e.write(c, s, {
			...o,
			text: l
		}, `label`, n.index, u ? { foreground: u } : void 0), c += P(l), lw(n, r) && a.lose(n.point.ast);
	}
}
function dw(e, t, n) {
	let r = e.halfWidth + 1;
	if (t.x !== r && t.y !== e.mid) return t.y < e.mid ? n[t.x > r ? 0 : 1] : n[t.x < r ? 2 : 3];
}
function fw(e, t, n, r, i, { ctx: a, colours: o, backgrounds: s }) {
	let c = i, l = 0;
	for (let i of sw(t, n, r)) {
		let n = String(++l), u = i.occupants[0], d = cw(u, o), f = d ? { foreground: d } : void 0, p = dw(r, i, s);
		e.write(i.x, i.y, n, `series`, u.index, {
			...f,
			...p && { background: p }
		}), e.write(0, c, n, `series`, u.index, f), uw(e, i, {
			start: n.length + 2,
			y: c
		}, t, a, o), c++;
	}
}
function pw(e, t, n) {
	vo(e, n);
	let r = new Su(n.styleCells, n.limits.maxLayoutWork), { charset: i, maxWidth: a = 65 } = M(n.config), o = new wu(n), s = new Ee(n), c = (e, t) => {
		let r = ow(e, n, i === `ascii`);
		return o.check(t, r.measured), r;
	}, l = new Set(e.points.map((e) => e.className));
	for (let [t, n] of e.classes) l.has(t) || s.lose(n.ast);
	let u = t.quadrants.map((e) => {
		let t = c(e.text, e.ast);
		return t.text ? t : { text: `Q` + e.quadrant };
	});
	for (let e of t.points) c(e.text, e.ast);
	let d = new Map(t.axisLabels.map((e) => [e.axis + `-` + e.end, c(e.text, e.ast)])), f = String(Math.max(1, t.points.length)).length, p = Math.max(f * 3, Math.min(Math.max(14, ...u.map((e) => P(e.text))), Math.floor((a - 3) / 2))), m = 0;
	t.title && r.write(0, m++, c(t.title, t.title.ast), `label`);
	let h = d.get(`y-end`);
	h?.text && r.write(0, m++, h, `axis`);
	let g = {
		top: m,
		mid: m + 6,
		bottom: m + 12,
		halfWidth: p,
		digits: f
	}, _ = [];
	nw(r, g, V(n.config));
	let v = mw(r, t, u, g, _, {
		ctx: n,
		colours: s
	});
	m = g.bottom + 1;
	let y = d.get(`y-start`);
	y?.text && r.write(0, m++, y, `axis`);
	let b = d.get(`x-start`) ?? { text: `` }, x = d.get(`x-end`) ?? { text: `` };
	(b.text || x.text) && (r.write(0, m, b, `axis`), r.write(Math.max(P(b.text) + 1, p * 2 + 3 - P(x.text)), m++, x, `axis`));
	for (let e of _) r.write(0, m, e.prefix, `label`), r.write(e.prefix.length, m++, e.value, `label`);
	return fw(r, e, t, g, m + 1, {
		ctx: n,
		colours: s,
		backgrounds: v
	}), s.finish(), o.finish(), r.toString();
}
function mw(e, t, n, r, i, { ctx: a, colours: o }) {
	let s = [];
	for (let c of t.quadrants) {
		let t = c.quadrant === 1 || c.quadrant === 4, l = c.quadrant >= 3, u = t ? r.halfWidth + 2 : 1, d = l ? r.mid + 1 : r.top + 1, f = n[c.quadrant - 1];
		P(f.text) > r.halfWidth && (i.push({
			prefix: `Q${c.quadrant}  `,
			value: f
		}), f = { text: `Q${c.quadrant}` });
		let p = o.theme(`quadrant${c.quadrant}Fill`, c.ast);
		s[c.quadrant - 1] = p;
		let m = o.theme(`quadrant${c.quadrant}TextFill`, c.ast);
		hw(a, u, d, r.halfWidth, p), e.write(u, d, f, `label`, void 0, {
			...m && { foreground: m },
			...p && { background: p }
		});
	}
	return s;
}
function hw(e, t, n, r, i) {
	if (i && e.styleCells) for (let a = n; a < n + 5; a++) e.styleCells(t, a, r, {
		role: `fill`,
		style: { background: i }
	});
}
function gw(e, t) {
	let n = e.length, r = (t) => e[(t + n) % n], i = [];
	for (let e = 0; e < n; e++) {
		let n = r(e - 1), a = r(e), o = r(e + 1), s = r(e + 2);
		i.push({
			c1: {
				x: a.x + (o.x - n.x) * t,
				y: a.y + (o.y - n.y) * t
			},
			c2: {
				x: o.x - (s.x - a.x) * t,
				y: o.y - (s.y - a.y) * t
			},
			to: o
		});
	}
	return i;
}
function _w(e, t, n, r) {
	if (!(n > t || n < t)) return 0;
	let i = Math.min(Math.max(e, t), n);
	if (i === n) return r;
	if (i === t) return 0;
	let a = (i - t) / (n - t);
	return Number.isFinite(a) ? r * a : 0;
}
var vw = e({ ascii: () => Cw });
function yw(e) {
	return e.lines.reduce((t, n, r) => {
		let i = n.map((e) => e.text).join(``);
		return Math.max(t, (e.indents[r] ?? 0) + P(i));
	}, 0);
}
const bw = (e, t) => Math.max(e.headerWidth, e.digits + 1 + t);
function xw(e, t, n) {
	if (n === void 0) return 10;
	for (let r = 10; r > 1; r--) if (e.reduce((e, t) => e + 2 + bw(t, r), t) <= n) return r;
	return 1;
}
function Sw(e, t, n, r) {
	let i = new Map(t.legend.map((e) => [e.index, e.label.text]));
	return t.curves.map((a) => {
		let o = e.curves[a.index], s = i.get(a.index);
		if (!s) {
			let e = o.markdown ? o.label.slice(1, -1) : o.label, r = W(e, { markdown: o.markdown }, n);
			s = E(r.text, t.fonts.legend, 1 / 0, n.measurer, {
				...r,
				...n.inline && { inline: n.inline }
			});
		}
		let c = o.entries.reduce((e, t) => Math.max(e, P(String(t.value))), 0);
		return {
			index: a.index,
			label: s,
			headerWidth: yw(s),
			digits: c,
			color: r.theme(`cScale${a.slot}`, o.astId)
		};
	});
}
function Cw(e, t, n) {
	vo(e, n);
	let r = new Su(n.styleCells, n.limits.maxLayoutWork), { maxWidth: i, charset: a } = M(n.config), o = new Ee(n), s = Sw(e, t, n, o), c = new wu(n);
	c.check(e.titleAstId, t.title?.text);
	for (let t of s) c.check(e.curves[t.index].astId, t.label);
	for (let e of t.spokes) c.check(e.ast, e.label.text);
	c.finish();
	let l = t.spokes.reduce((e, t) => Math.max(e, yw(t.label.text)), 4), u = xw(s, l, i), d = (e) => o.theme(`textColor`, e), f = t.title ? r.label(0, 0, t.title.text, void 0, d(e.titleAstId)) : 0;
	if (!t.spokes.length && !s.length) return o.finish(), r.toString();
	r.write(0, f, `Axis`, `axis`);
	let p = [], m = l + 2, h = f + 1;
	for (let t of s) p.push(m), h = Math.max(h, r.label(m, f, t.label, t.index, d(e.curves[t.index].astId))), m += bw(t, u) + 2;
	for (let n of t.spokes) {
		let i = d(n.ast), o = r.label(0, h, n.label.text, void 0, i);
		s.forEach((o, s) => {
			let c = e.curves[o.index].entries[n.index].value, l = _w(c, t.min, t.max, 1), d = p[s];
			r.write(d, h, String(c), `label`, o.index, i ? { foreground: i } : void 0), r.write(d + o.digits + 1, h, Cu(l, u, a), `series`, o.index, o.color ? { foreground: o.color } : void 0);
		}), h = Math.max(h + 1, o);
	}
	return o.finish(), r.toString();
}
const ww = {
	useMaxWidth: !0,
	compactMode: !1,
	padding: 10,
	verticalSeparation: 8,
	horizontalSeparation: 10,
	arcRadius: 10,
	strokeWidth: 2,
	showMarkers: !0,
	markerRadius: 5
}, Tw = [
	`padding`,
	`verticalSeparation`,
	`horizontalSeparation`,
	`arcRadius`,
	`markerRadius`,
	`strokeWidth`
], Ew = Object.freeze(Object.fromEntries(Tw.map((e) => [e, ww[e]])));
function eT(e) {
	let t = NaN;
	return typeof e == `number` ? t = e : typeof e == `string` && (t = Number.parseFloat(e)), Number.isFinite(t) && t >= 0 && t < 1e4 ? t : void 0;
}
function tT(e) {
	let t = e ?? {}, n = {};
	for (let e of Tw) n[e] = eT(t[e]) ?? Ew[e];
	return Object.freeze(n);
}
function nT(e) {
	let t = e ?? {}, n = function(e) {
		if (typeof e == `string` && e.trim() !== ``) return S([`font-family:${e.trim()}`]).text[`font-family`];
	}(t.fontFamily), r = eT(t.fontSize);
	return {
		...n === void 0 ? {} : { family: n },
		...r === void 0 ? {} : { size: r }
	};
}
const rT = {
	terminalFill: `railroadTerminalFill`,
	terminalStroke: `railroadTerminalStroke`,
	terminalTextColor: `railroadTerminalTextColor`,
	nonTerminalFill: `railroadNonTerminalFill`,
	nonTerminalStroke: `railroadNonTerminalStroke`,
	nonTerminalTextColor: `railroadNonTerminalTextColor`,
	lineColor: `railroadLineColor`,
	markerFill: `railroadMarkerFill`,
	specialFill: `railroadSpecialFill`,
	specialStroke: `railroadSpecialStroke`,
	ruleNameColor: `railroadRuleNameColor`
}, iT = (e) => typeof e == `string` ? JSON.stringify(e) : String(e);
function aT(e) {
	return e.config.railroad ?? {};
}
function oT(e) {
	let t = e ?? {}, n = [];
	for (let e of Tw) t[e] !== void 0 && eT(t[e]) === void 0 && n.push(`railroad.${e} ${iT(t[e])} (the default ${Ew[e]})`);
	let i = {};
	for (let e of Object.keys(rT)) {
		let a = t[e];
		if (a === void 0) continue;
		let o = typeof a == `string` ? r(a.trim()) : void 0;
		o ? i[e] = o : n.push(`railroad.${e} ${iT(a)} (the theme's)`);
	}
	let a = nT(t);
	return t.fontFamily !== void 0 && a.family === void 0 && n.push(`railroad.fontFamily ${iT(t.fontFamily)} (the theme's)`), t.fontSize !== void 0 && a.size === void 0 && n.push(`railroad.fontSize ${iT(t.fontSize)} (the theme's)`), {
		lengths: tT(t),
		font: a,
		colours: i,
		useMaxWidth: t.useMaxWidth !== !1,
		dropped: n
	};
}
var sT = class e {
	start;
	segments = [];
	constructor(e) {
		this.start = e;
	}
	static from(t, n) {
		return new e({
			x: t,
			y: n
		});
	}
	lineTo(e, t) {
		return this.segments.push({
			kind: `line`,
			x: e,
			y: t
		}), this;
	}
	arcTo(e, t, n, r) {
		return this.segments.push({
			kind: `arc`,
			radius: e,
			sweep: t,
			x: n,
			y: r
		}), this;
	}
	done() {
		return {
			start: this.start,
			segments: this.segments
		};
	}
};
function cT(e) {
	return [e.start, ...e.segments];
}
var lT = class {
	x0 = 1 / 0;
	y0 = 1 / 0;
	x1 = -1 / 0;
	y1 = -1 / 0;
	add(e) {
		return this.x0 = Math.min(this.x0, e.x), this.y0 = Math.min(this.y0, e.y), this.x1 = Math.max(this.x1, e.x + e.width), this.y1 = Math.max(this.y1, e.y + e.height), this;
	}
	get empty() {
		return this.x0 > this.x1;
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
function uT(e, t, n, r = 0) {
	return {
		x: e.x + t - r,
		y: e.y + n - r,
		width: e.width + 2 * r,
		height: e.height + 2 * r
	};
}
function dT(e) {
	let t = new lT();
	for (let n of cT(e)) t.add({
		x: n.x,
		y: n.y,
		width: 0,
		height: 0
	});
	return t.rect();
}
function fT(e, t) {
	let n = [[
		e.definition,
		e.origin.x + e.definition.x,
		e.origin.y + e.definition.y
	]];
	for (let e = n.pop(); e; e = n.pop()) {
		let [r, i, a] = e;
		t(r, i, a);
		for (let e = r.children.length - 1; e >= 0; e--) {
			let t = r.children[e];
			n.push([
				t,
				i + t.x,
				a + t.y
			]);
		}
	}
}
function pT(e, t) {
	let { x: n, y: r } = e.origin;
	t({
		part: `label`,
		rect: uT(e.label.box, n, r),
		stroked: !1
	});
	for (let i of [e.start, e.end]) t({
		part: `marker`,
		rect: uT({
			x: i.cx - i.r,
			y: i.cy - i.r,
			width: 2 * i.r,
			height: 2 * i.r
		}, n, r),
		stroked: !1
	});
	for (let i of [e.leadIn, e.leadOut]) t({
		part: `path`,
		rect: uT(dT(i), n, r),
		stroked: !0
	});
	fT(e, (e, n, r) => {
		for (let i of e.paths) t({
			part: `path`,
			rect: uT(dT(i), n, r),
			stroked: !0
		});
		e.box && t({
			part: `box`,
			rect: uT(e.box, n, r),
			stroked: !0
		}), e.text && t({
			part: `text`,
			rect: uT(e.text.box, n, r),
			stroked: !1
		});
	});
}
const mT = /[\t\n\r]/g, hT = /[\t\n\r]/, gT = (e) => e.replace(mT, ` `), _T = (e) => /^[ \t\n\r]*$/.test(e), vT = (e) => !_T(e) && (e.startsWith(` `) || e.endsWith(` `) || e.includes(`  `) || hT.test(e)), yT = (e) => e.replace(mT, ` `), bT = (e) => e.lines.length !== 1 || e.lines[0].some((e) => e.style !== 0 || e.attrs !== void 0), xT = (e) => e.lines.map((e) => e.map((e) => e.text).join(``)).join(` `), ST = {
	terminalCornerRadius: 10,
	specialDash: [5, 3],
	nameGap: 20,
	definitionGap: 20,
	endGap: 10,
	minBaseline: 20,
	minRuleHeight: 40,
	emptyWidth: 200,
	emptyHeight: 100
}, CT = {
	terminalCornerRadius: 1,
	specialDash: [1, 1],
	nameGap: 1,
	definitionGap: 2,
	endGap: 2,
	minBaseline: 0,
	minRuleHeight: 0,
	emptyWidth: 0,
	emptyHeight: 0
}, wT = {
	compact: {
		padding: 1,
		verticalSeparation: 1,
		horizontalSeparation: 2,
		arcRadius: 1,
		markerRadius: 0,
		strokeWidth: 0
	},
	roomy: {
		padding: 2,
		verticalSeparation: 1,
		horizontalSeparation: 2,
		arcRadius: 1,
		markerRadius: 0,
		strokeWidth: 0
	}
}, TT = {
	ascent: 0,
	descent: 0,
	lineHeight: 0
};
function ET(e, t, n) {
	let r = oT(aT(t)), i = n || t.units?.id === `cell` ? void 0 : function(e) {
		if (e.dropped.length !== 0) return {
			code: `RAILROAD_CONFIG_INVALID`,
			message: `Not usable, so drawn with what each names instead: ${e.dropped.join(`, `)}`,
			path: e.dropped[0].split(` `)[0]
		};
	}(r);
	i && t.warn?.(i);
	let a = n ? {
		...r,
		lengths: n.lengths
	} : r, o = a.lengths, s = n?.metrics ?? ST, c = n?.measurer ?? t.measurer, l = n ? `cell` : `px`, u = a.font, d = {
		family: u.family ?? t.theme.value(`fontFamily`),
		size: u.size ?? t.theme.number(`fontSize`),
		weight: 400
	}, f = {
		...d,
		weight: 700
	}, p = {
		text: d,
		ruleName: f
	};
	if (e.rules.length === 0) {
		let e = {
			x: 0,
			y: 0,
			width: s.emptyWidth,
			height: s.emptyHeight
		};
		return {
			...e,
			units: l,
			metrics: s,
			config: a,
			fonts: p,
			rules: [],
			bounds: e
		};
	}
	let m = new aE(o, s, c, d, f, {
		...n ?? { guard: iE },
		...t.inline ? { inline: t.inline } : {},
		labels: {
			config: t.config,
			warn: t.warn ?? eE,
			inline: t.inline
		}
	}), h = [], g = o.padding, _ = 0;
	for (let t of e.rules) {
		let e = m.rule(t, g);
		h.push(e), g += e.height + o.verticalSeparation, _ = Math.max(_, e.width);
	}
	let v = _ + 2 * o.padding, y = g + o.padding, b = new lT().add({
		x: 0,
		y: 0,
		width: v,
		height: y
	}), x = o.strokeWidth / 2;
	for (let e of h) pT(e, (e) => void b.add(e.stroked ? uT(e.rect, 0, 0, x) : e.rect));
	return {
		width: v,
		height: y,
		units: l,
		metrics: s,
		config: a,
		fonts: p,
		rules: h,
		bounds: b.rect()
	};
}
const eE = () => void 0, tE = (e, t, n) => ({
	...e,
	x: t,
	y: n
}), nE = (e) => e.up + e.down, rE = (e) => Math.abs(e) <= 1e-6 ? 0 : Math.sign(e), iE = (e, t, n, r, i) => {
	let a = 1 / 0, o = 1 / 0;
	e.forEach((e, i) => {
		let s = Math.abs(t[i] + e.up - r);
		n[i] < 0 ? a = Math.min(a, s) : n[i] > 0 && (o = Math.min(o, s));
	});
	let s = a < 2 * i ? 2 * i - a : 0, c = o < 2 * i ? 2 * i - o : 0, l = r + s;
	return e.forEach((e, r) => {
		n[r] === 0 ? t[r] = l - e.up : n[r] > 0 && (t[r] = t[r] + s + c);
	}), l;
};
var aE = class {
	o;
	m;
	measurer;
	font;
	ruleFont;
	cells;
	widths = /* @__PURE__ */ new Map();
	lineHeight;
	constructor(e, t, n, r, i, a) {
		this.o = e, this.m = t, this.measurer = n, this.font = r, this.ruleFont = i, this.cells = a, this.lineHeight = n.metrics(r).lineHeight;
	}
	width(e) {
		let t = this.widths.get(e);
		return t === void 0 && (t = this.measurer.width(e, this.font, 0), this.widths.set(e, t)), t;
	}
	rule(e, t) {
		let { padding: n, markerRadius: r } = this.o, i = `${e.name} =`, a = this.measurer.width(i, this.ruleFont, 0), o = a + this.m.nameGap, s = o + this.m.definitionGap, c = this.expression(e.definition), l = Math.max(this.m.minBaseline, c.up), u = l - c.up, d = s + c.width, f = d + this.m.endGap, { ascent: p, descent: m } = this.measurer.metrics(this.ruleFont), h = {
			text: i,
			font: this.ruleFont,
			x: 0,
			y: l,
			anchor: `start`,
			box: {
				x: 0,
				y: l - p,
				width: a,
				height: p + m
			}
		};
		return {
			name: e.name,
			ast: e.astId,
			origin: {
				x: 0,
				y: t
			},
			baseline: l,
			label: h,
			start: {
				cx: o,
				cy: l,
				r
			},
			end: {
				cx: f,
				cy: l,
				r
			},
			definition: tE(c, s, u),
			leadIn: sT.from(o + r, l).lineTo(s, l).done(),
			leadOut: sT.from(d, l).lineTo(f - r, l).done(),
			width: f + r,
			height: Math.max(this.m.minRuleHeight, u + nE(c) + (this.cells.ruleRoom ?? 2 * n))
		};
	}
	expression(e) {
		switch (e.type) {
			case `terminal`: return this.leaf(e, e.value, this.m.terminalCornerRadius);
			case `nonterminal`: return this.leaf(e, e.name, 0);
			case `special`: return this.special(e);
			case `sequence`: return this.sequence(e, e.elements.map((e) => this.expression(e)));
			case `choice`: return this.choice(e, e.alternatives.map((e) => this.expression(e)));
			case `optional`: return this.optional(e, this.expression(e.element));
			case `repetition`: return this.repetition(e, this.expression(e.element), e.min === 0);
		}
	}
	leaf(e, t, n, r, i) {
		let a = i?.text ?? t, o = i?.label, { padding: s } = this.o, [c, l] = o ? [o.width, o.height] : this.textSize(e, a), u = c + 2 * s, d = l + 2 * s;
		return {
			kind: e.type,
			ast: e.astId,
			width: u,
			up: d / 2,
			down: d / 2,
			children: [],
			paths: [],
			pathsAfter: [],
			box: {
				x: 0,
				y: 0,
				width: u,
				height: d,
				cornerRadius: n,
				...r ? { dash: r } : {}
			},
			text: {
				text: a,
				font: this.font,
				x: u / 2,
				y: d / 2,
				anchor: `middle`,
				box: {
					x: u / 2 - c / 2,
					y: d / 2 - l / 2,
					width: c,
					height: l
				},
				...o ? { label: o } : {}
			}
		};
	}
	textSize(e, t) {
		let n = e.type === `terminal` && this.cells.measurer === void 0;
		return n && _T(t) ? [0, 0] : [this.width(n ? gT(t) : t), this.lineHeight];
	}
	special(e) {
		if (e.literal) return this.leaf(e, `? ${yT(e.text)} ?`, 0, this.m.specialDash);
		let t = W(e.text, void 0, this.cells.labels), n = `? ${t.text} ?`, r = to(this.cells.inline), i = E(yT(n), this.font, 1 / 0, this.measurer, {
			...t,
			...r ? { inline: r } : {}
		}), a = this.m.specialDash, o = bT(i), s = !o && t.markup === `plain` && !t.text.includes(`<`) ? w(n) : xT(i), c = o && !this.cells.measurer ? {
			text: s,
			label: i
		} : { text: s };
		return this.leaf(e, n, 0, a, c);
	}
	sequence(e, t) {
		let n = this.o.horizontalSeparation, r = 0, i = 0, a = Math.max(0, t.length - 1) * n;
		for (let e of t) a += e.width, r = Math.max(r, e.up), i = Math.max(i, e.down);
		let o = [], s = [], c = 0;
		t.forEach((e, i) => {
			o.push(tE(e, c, r - e.up)), i < t.length - 1 && s.push(sT.from(c + e.width, r).lineTo(c + e.width + n, r).done()), c += e.width + n;
		});
		let l = t.map((e, n) => +(n < t.length - 1));
		return {
			kind: e.type,
			ast: e.astId,
			width: a,
			up: r,
			down: i,
			children: o,
			paths: s,
			pathsAfter: l
		};
	}
	choice(e, t) {
		let { verticalSeparation: n, arcRadius: r } = this.o, i = 0, a = Math.max(0, t.length - 1) * n;
		for (let e of t) i = Math.max(i, e.width), a += nE(e);
		let o = i + 4 * r, s = a / 2, c = [], l = 0;
		for (let e of t) c.push(l), l += nE(e) + n;
		let u = (e) => c[e] + t[e].up, d = t.map((e, t) => rE(u(t) - s));
		s = this.cells.guard(t, c, d, s, r);
		let f = 0;
		t.forEach((e, t) => void (f = Math.max(f, c[t] + nE(e))));
		let p = [], m = [];
		return t.forEach((e, t) => {
			let n = c[t], a = n + e.up, l = 2 * r + (i - e.width) / 2;
			p.push(tE(e, l, n));
			let u = l + e.width;
			if (d[t] === 0) {
				m.push(sT.from(0, s).lineTo(l, a).done()), m.push(sT.from(u, a).lineTo(o, s).done());
				return;
			}
			let f = d[t] > 0, h = f ? r : -r;
			m.push(sT.from(0, s).arcTo(r, f, r, s + h).lineTo(r, a - h).arcTo(r, !f, 2 * r, a).lineTo(l, a).done()), m.push(sT.from(u, a).lineTo(o - 2 * r, a).arcTo(r, !f, o - r, a - h).lineTo(o - r, s + h).arcTo(r, f, o, s).done());
		}), {
			kind: e.type,
			ast: e.astId,
			width: o,
			up: s,
			down: f - s,
			children: p,
			paths: m,
			pathsAfter: t.map(() => m.length / t.length)
		};
	}
	gap() {
		return Math.max(2 * this.o.arcRadius, this.o.verticalSeparation);
	}
	bypass(e, t) {
		let n = this.o.arcRadius;
		return sT.from(0, t).arcTo(n, !1, n, t - n).lineTo(n, n).arcTo(n, !0, 2 * n, 0).lineTo(e - 2 * n, 0).arcTo(n, !0, e - n, n).lineTo(e - n, t - n).arcTo(n, !1, e, t).done();
	}
	stubs(e, t, n) {
		let r = 2 * this.o.arcRadius;
		return [sT.from(0, n).lineTo(r, n).done(), sT.from(r + t.width, n).lineTo(e, n).done()];
	}
	optional(e, t) {
		let n = this.o.arcRadius, r = t.width + 4 * n, i = this.gap(), a = i + t.up;
		return {
			kind: e.type,
			ast: e.astId,
			width: r,
			up: a,
			down: t.down,
			children: [tE(t, 2 * n, i)],
			paths: [...this.stubs(r, t, a), this.bypass(r, a)],
			pathsAfter: [0]
		};
	}
	repetition(e, t, n) {
		let r = this.o.arcRadius, i = t.width + 4 * r, a = n ? this.gap() : 0, o = a + t.up, s = 2 * r, c = s + t.width, l = a + nE(t) + this.gap() - r, u = sT.from(c, o).arcTo(r, !0, c + r, o + r).lineTo(c + r, l).arcTo(r, !0, c, l + r).lineTo(s, l + r).arcTo(r, !0, r, l).lineTo(r, o + r).arcTo(r, !0, s, o).done();
		return {
			kind: e.type,
			ast: e.astId,
			width: i,
			up: o,
			down: l + r - o,
			children: [tE(t, s, a)],
			paths: [
				...this.stubs(i, t, o),
				u,
				...n ? [this.bypass(i, o)] : []
			],
			pathsAfter: [0]
		};
	}
};
function oE(e) {
	return e.replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/g, ` `);
}
const sE = (e, t, n, r) => {
	let i = n.includes(0) ? Math.round(r) : Math.ceil(r), a = -1 / 0;
	e.forEach((e, r) => {
		n[r] < 0 && (a = Math.max(a, t[r] + e.up + e.down));
	});
	let o = Math.max(0, a + 2 - i);
	i += o;
	let s = 1 / 0;
	e.forEach((e, r) => {
		n[r] === 0 ? t[r] = i - e.up : n[r] > 0 && (s = Math.min(s, t[r] = t[r] + o));
	});
	let c = Math.max(0, i + 2 - s);
	return e.forEach((e, r) => {
		n[r] > 0 && (t[r] = t[r] + c);
	}), i;
}, cE = [
	[j(1, 1) | j(2, 1), `tl`],
	[j(3, 1) | j(2, 1), `tr`],
	[j(0, 1) | j(1, 1), `bl`],
	[j(0, 1) | j(3, 1), `br`]
], lE = {
	tl: `/`,
	tr: `\\`,
	bl: `\\`,
	br: `/`
};
var uE = class {
	arms = /* @__PURE__ */ new Map();
	turns = /* @__PURE__ */ new Set();
	add(e, t, n) {
		let r = `${e},${t}`, i = this.arms.get(r);
		i ? i.arms |= j(n, 1) : this.arms.set(r, {
			x: e,
			y: t,
			arms: j(n, 1)
		});
	}
	turn(e, t) {
		this.turns.add(`${e},${t}`);
	}
	paint(e, t, n) {
		e.ownership && (e.ownership.owner = U(`connector`, n ? S([`stroke:` + n]) : void 0));
		for (let [n, { x: r, y: i, arms: a }] of this.arms) {
			let o = this.turns.has(n) ? cE.find(([e]) => e === a)?.[1] : void 0, s = o ? t.rounded[o] : B(a, t);
			s && e.draw(r, i, s);
		}
		e.ownership && (e.ownership.owner = e.ownership.defaultOwner);
	}
};
function dE(e, t, n, r, i) {
	if (t === r && n === i) return;
	let a = fn({
		x: t,
		y: n
	}, {
		x: r,
		y: i
	}), o = hi(a), s = Math.abs(r - t) + Math.abs(i - n), c = Math.sign(r - t), l = Math.sign(i - n);
	for (let r = 0; r <= s; r++) {
		let i = t + r * c, u = n + r * l;
		r < s && e.add(i, u, a), r > 0 && e.add(i, u, o);
	}
}
const fE = (e, t) => [Math.floor(e.x), Math.floor(e.y - t)];
function pE(e, t, n, r, i) {
	let a = (e) => (t.x - e.x) * (n.y - e.y) - (t.y - e.y) * (n.x - e.x), o = {
		x: t.x,
		y: n.y
	}, s = a(o) > 0 === r ? {
		x: n.x,
		y: t.y
	} : o, [c, l] = fE(t, i), [u, d] = fE(n, i), [f, p] = fE(s, i);
	dE(e, c, l, f, p), dE(e, f, p, u, d), e.turn(f, p);
}
function mE(e, t, n, r, i) {
	let a = {
		x: t.start.x + n,
		y: t.start.y + r
	};
	for (let o of t.segments) {
		let t = {
			x: o.x + n,
			y: o.y + r
		};
		o.kind === `arc` ? pE(e, a, t, o.sweep, i) : dE(e, ...fE(a, i), ...fE(t, i)), a = t;
	}
}
function hE(e, t, n, r, i, a) {
	let { x: o, y: s } = r, c = n.box, [l, u] = fE({
		x: o + c.x,
		y: s + c.y
	}, i), [d, f] = fE({
		x: o + c.x + c.width,
		y: s + c.y + c.height
	}, i), p = {
		x: l,
		y: u,
		width: d - l + 1,
		height: f - u + 1
	};
	if (e.ownership) {
		let t = function(e) {
			return e === `terminal` ? `terminal` : e === `nonterminal` ? `nonTerminal` : `special`;
		}(n.kind), r = a[`${t}Fill`], i = a[`${t}Stroke`], o = a[t === `terminal` ? `terminalTextColor` : `nonTerminalTextColor`], s = S([
			r && `fill:` + r,
			i && `stroke:` + i,
			o && `color:` + o
		].filter((e) => !!e));
		N(e, s, p), e.ownership.label = U(`label`, s);
	}
	if (n.kind === `special` ? vn(e, t.dotted, p) : n.kind === `nonterminal` || t.name === `unicode` ? F(e, t, p, { form: n.kind === `terminal` ? `rounded` : `square` }) : vn(e, {
		...t.solid,
		...lE
	}, p), !n.text) return;
	let m = oE(n.text.text), [, h] = fE({
		x: 0,
		y: s + n.text.y
	}, i), g = p.width - 2;
	R(e, l + 1 + Math.max(0, Math.floor((g - P(m)) / 2)), h, m);
}
function gE(e, t, n, r, i, a) {
	let { x: o, y: s } = r.origin, c = (r, o, s) => {
		r.box && hE(e, n, r, {
			x: o,
			y: s
		}, i, a);
		for (let e of r.paths) mE(t, e, o, s, i);
		for (let e of r.children) c(e, o + e.x, s + e.y);
	};
	c(r.definition, o + r.definition.x, s + r.definition.y), mE(t, r.leadIn, o, s, i), mE(t, r.leadOut, o, s, i);
}
function _E(e, t, n) {
	let r = new O(0, 0, n), i = new uE(), a = e.rules[0]?.origin.y ?? 0;
	for (let n of e.rules) gE(r, i, t, n, a, e.config.colours);
	let { lineColor: o, ruleNameColor: s, markerFill: c } = e.config.colours;
	i.paint(r, t, o), r.ownership && (r.ownership.label = U(`label`, s ? S([`color:` + s]) : void 0), r.ownership.owner = U(`connector`, c ? S([`stroke:` + c]) : void 0));
	for (let n of e.rules) {
		let { x: e, y: i } = n.origin, [o, s] = fE({
			x: e + n.label.x,
			y: i + n.label.y
		}, a);
		R(r, o, s, oE(n.label.text));
		for (let o of [n.start, n.end]) {
			let [n, s] = fE({
				x: e + o.cx,
				y: i + o.cy
			}, a);
			r.set(n, s, t.circle);
		}
	}
	return r.ownership?.finish(0, 0, []), r.toString();
}
const vE = {
	style: `colours or fonts`,
	lengths: `px lengths (text has its own)`,
	accessibility: `accTitle and accDescr`
};
function yE(e, t, n) {
	if (e) {
		t.includes(e.type) && n.push(e.id);
		for (let r of e.children ?? []) yE(r, t, n);
	}
}
function bE(e) {
	return {
		style: [
			...Object.keys(rT),
			`fontFamily`,
			`fontSize`
		].filter((t) => e[t] !== void 0),
		lengths: Object.keys(Ew).filter((t) => e[t] !== void 0 && eT(e[t]) !== Ew[t])
	};
}
function xE(e, t, n, r = !1) {
	let i = bE(t);
	r && (i.style = i.style.filter((e) => !(e in rT) || typeof t[e] != `string` || !d(t[e])));
	let a = [];
	yE(n, [`AccTitle`, `AccDescr`], a);
	let o = [];
	for (let e of [`style`, `lengths`]) {
		if (i[e].length === 0) continue;
		let t = i[e].map((e) => `railroad.${e}`).join(`, `);
		o.push({
			code: `ASCII_DROPPED`,
			feature: e,
			astIds: [],
			message: `Text output has no ${vE[e]}; ${t} dropped.`
		});
	}
	return (a.length > 0 || e.accTitle.trim() !== `` || e.accDescr.trim() !== ``) && o.push({
		code: `ASCII_DROPPED`,
		feature: `accessibility`,
		astIds: a,
		message: `Text output has no ${vE.accessibility}; dropped.`
	}), o;
}
var SE = e({ ascii: () => CE });
function CE(e, t, n) {
	let { charset: r, padding: i } = M(n.config), a = n.units.id === `cell` ? n.units : y(i), o = t?.units === `cell` ? t : function(e, t) {
		return ET(e, t, function(e, t) {
			return {
				lengths: wT[e === y(`roomy`) ? `roomy` : `compact`],
				metrics: CT,
				measurer: function(e) {
					return {
						id: `${e.id}+railroad`,
						width: (t, n, r) => e.width(oE(t), n, r) + (n.weight >= 700 ? 0 : 1),
						metrics: () => TT
					};
				}(t),
				guard: sE,
				ruleRoom: 1
			};
		}(t.units, t.measurer));
	}(e, {
		...n,
		measurer: ft,
		units: a
	});
	for (let t of xE(e, aT(n), n.ast, !!n.styleCells)) n.warn(t);
	return _E(o, r === `ascii` ? rt : ho, n.styleCells);
}
const wE = Object.freeze({
	padding: 20,
	gap: 20,
	bodyInset: 10,
	divider: 1,
	dividerLift: .01,
	stroke: 1.3,
	dash: Object.freeze([10, 7]),
	chevron: Object.freeze({
		length: 20,
		width: 20
	}),
	circle: Object.freeze({
		cx: 10,
		r: 9
	}),
	markerStroke: 1,
	maxMarkerStroke: 8,
	maxArrowScale: 2,
	spacing: Object.freeze({
		node: 50,
		rank: 50
	}),
	titleMargin: 25,
	viewBoxPadding: 8,
	maxFontSize: 1e3
}), TE = wE, EE = Object.freeze({
	value: 40,
	containsWidth: 3,
	rank: 6
});
Object.freeze({
	stroke: TE.markerStroke,
	arrowScale: 1
});
const eD = (e, t, n) => Number.isFinite(e) && e >= 0 ? Math.min(e, t) : n;
function tD(e, t) {
	if (e === `contains`) {
		let e = TE.circle.r + t.stroke / 2;
		return {
			length: TE.circle.cx + e,
			width: 2 * e
		};
	}
	let n = t.arrowScale, r = TE.chevron.length * n, i = TE.chevron.width * n, a = t.stroke * n, o = Math.hypot(r, i / 2);
	return {
		length: r + a / 2 * (i / 2) / o,
		width: i + a * r / o
	};
}
const nD = rn, rD = (e) => `&lt;&lt;${e}&gt;&gt;`;
function iD(e) {
	let [t, n] = e.is === `requirement` ? [e.box.kind, [
		[
			`id`,
			`ID`,
			e.box.requirementId,
			`requirementId`
		],
		[
			`text`,
			`Text`,
			e.box.text,
			`text`
		],
		[
			`risk`,
			`Risk`,
			e.box.risk
		],
		[
			`verification`,
			`Verification`,
			e.box.verifyMethod
		]
	]] : [`Element`, [[
		`type`,
		`Type`,
		e.box.type,
		`type`
	], [
		`docRef`,
		`Doc Ref`,
		e.box.docRef,
		`docRef`
	]]], r = e.box.markdown ?? [], i = (e, t) => t !== void 0 && r.includes(t) ? [e.slice(1, -1), !0] : [e, !1], a = n.filter(([, , e]) => e !== ``).map(([e, t, n, r]) => {
		let [a, o] = i(n, r);
		return [
			e,
			`${t}: ${a}`,
			o
		];
	});
	return {
		kind: rD(t),
		name: i(e.box.name, `name`),
		body: a
	};
}
function aD(e, { font: t, measure: n, styleOf: r }) {
	let { box: i } = e, a = r(i.styles), [o, s] = io(a, t), c = iD(e), l = [[`kind`, n(c.kind, o, s)], [`name`, n(c.name[0], o, s | v.Bold, c.name[1])]], u = c.body.map(([e, t, r]) => [e, n(t, o, s, r)]), d = 0;
	for (let [, e] of [...l, ...u]) d = Math.max(d, e.width);
	let f = d + wE.padding, p = Math.max(0, wE.padding - l[0][1].height / 2), m = [], h = p;
	for (let [e, t] of l) m.push({
		part: e,
		label: t,
		x: (f - t.width) / 2,
		y: h,
		align: `center`
	}), h += t.height;
	let g = h;
	u.length > 0 && (h += wE.gap);
	for (let [e, t] of u) m.push({
		part: e,
		label: t,
		x: wE.bodyInset,
		y: h,
		align: `start`
	}), h += t.height;
	return {
		...e,
		id: i.ast,
		style: a,
		classes: i.classes,
		slot: i.slot,
		width: f,
		height: h - p + wE.padding,
		lines: m,
		...u.length > 0 ? { divider: g + wE.gap - p } : {}
	};
}
function oD(e, { font: t, measure: n, styleOf: r }, i) {
	let { box: a } = e, o = i.builder.nodePad, s = r(a.styles), c = iD(e), l = [[`kind`, n(c.kind, t, 0)], [`name`, n(c.name[0], t, 0, c.name[1])]], u = c.body.map(([e, r, i]) => {
		let a = n(r, t, 0, i), o = r.indexOf(`: `) + 2;
		return [
			e,
			a,
			a.lines.map((e, t) => (t === 0 ? o : 0) + EE.value)
		];
	}), d = 0;
	for (let [, e] of l) d = Math.max(d, e.width);
	for (let [, e, t] of u) t.forEach((t, n) => d = Math.max(d, Math.min(e.widths[n] ?? 0, t)));
	let f = d + 2 * (o.x + 1), p = [], m = 1 + o.y;
	for (let [e, t] of l) {
		let n = 1 + o.x + Math.floor((d - t.width) / 2);
		p.push({
			part: e,
			label: t,
			x: n,
			y: m,
			align: `center`
		}), m += t.lines.length;
	}
	m += o.y;
	let h = m;
	u.length > 0 && (m += 1 + o.y);
	for (let [e, t, n] of u) p.push({
		part: e,
		label: t,
		x: 1 + o.x,
		y: m,
		align: `start`,
		cuts: n
	}), m += t.lines.length;
	return u.length > 0 && (m += o.y), {
		...e,
		id: a.ast,
		style: s,
		classes: a.classes,
		slot: a.slot,
		width: f,
		height: m + 1,
		lines: p,
		...u.length > 0 ? { divider: h } : {}
	};
}
function sD(e, t, n, r) {
	let i = (e) => r === void 0 ? {} : e.markerAt === `source` ? { startMarker: { ...r } } : { endMarker: { ...r } };
	return {
		nodes: e.map((e) => ({
			id: e.id,
			width: e.width,
			height: e.height,
			shape: `requirementBox`
		})),
		edges: t.map((e) => ({
			id: e.id,
			source: e.source,
			target: e.target,
			minLen: 1,
			label: {
				width: e.label.width + n.x,
				height: e.label.height + n.y
			},
			...i(e),
			...e.markerAt === `source` ? { heads: {
				source: !0,
				target: !1
			} } : {}
		}))
	};
}
function cD(e, t, n, r, i) {
	var a;
	let o = D.builder;
	return {
		direction: e.direction,
		...sD(t, n, o.labelPatch, i),
		groups: [],
		spacing: {
			node: wE.spacing.node,
			rank: wE.spacing.rank,
			edge: o.spacing.edge
		},
		diagramPadding: wE.viewBoxPadding,
		routing: on(r),
		headRoom: i.length,
		metrics: (a = D.engine, {
			...a,
			loop: Math.max(a.loop, i.length + a.loopGap),
			portPitch: Math.max(a.portPitch, i.width + a.minPitch)
		})
	};
}
function lD(e, t, n, r) {
	let i = r.builder, a = r.engine, o = e.direction === `LR` || e.direction === `RL`;
	return {
		direction: e.direction,
		...sD(t, n, i.labelPatch),
		groups: [],
		spacing: {
			node: i.spacing.node,
			rank: Math.max(i.spacing.rank, EE.rank),
			edge: i.spacing.edge
		},
		diagramPadding: i.diagramPadding,
		routing: `stepped`,
		headRoom: i.headRoom,
		metrics: {
			...a,
			loop: Math.max(a.loop, EE.containsWidth + a.loopGap),
			...o ? {} : { portPitch: Math.max(a.portPitch, EE.containsWidth + a.minPitch) }
		},
		grid: r.grid
	};
}
function uD(e, t) {
	var n, r;
	let { measurer: i, theme: a } = t, o = {
		family: a.value(`fontFamily`),
		size: a.number(`fontSize`),
		weight: 400
	}, s = (e, n, r, a, o = `node`) => {
		let s = a === void 0 ? {
			text: e,
			markup: `plain`
		} : W(e, { markdown: a }, t);
		return E(s.text, n, 1 / 0, i, {
			...s,
			style: r,
			inline: t.inline,
			role: o
		});
	}, c = /* @__PURE__ */ new Map(), l = {
		font: o,
		measure: s,
		styleOf: (e) => {
			let n = e.join(`;`), r = c.get(n);
			return r || c.set(n, r = S(e, (e) => t.warn(e))), r;
		}
	}, u = t.units?.grid === void 0 ? void 0 : t.units, d = (e) => u ? oD(e, l, u) : aD(e, l), f = [...e.requirements.map((e) => d({
		is: `requirement`,
		box: e
	})), ...e.elements.map((e) => d({
		is: `element`,
		box: e
	}))], p = [];
	e.relations.forEach((e, t) => {
		if (e.from === void 0 || e.to === void 0) return;
		let n = e.kind === `contains`;
		p.push({
			id: e.ast,
			dataId: `${e.src}-${e.dst}-${t}`,
			relation: e,
			source: e.from,
			target: e.to,
			label: s(rD(e.kind), o, 0, void 0, `edge`),
			marker: n ? `contains` : `arrow`,
			markerAt: n ? `source` : `target`,
			dashed: !n
		});
	});
	let m = an(t.config.curve, `rounded`, (e) => t.warn(e))(t.config.requirement?.curve), h, g;
	u ? h = lD(e, f, p, u) : (g = (n = a, r = n.number(`relationArrowScale`), {
		stroke: eD(n.number(`relationStrokeWidth`), TE.maxMarkerStroke, TE.markerStroke),
		arrowScale: r > 0 ? eD(r, TE.maxArrowScale, 1) : 1
	}), h = cD(e, f, p, m, function(e) {
		let t = tD(`arrow`, e), n = tD(`contains`, e), r = (e) => Math.ceil(Math.round(e * 1e9) / 1e9);
		return {
			length: r(Math.max(t.length, n.length)),
			width: r(Math.max(t.width, n.width))
		};
	}(g)));
	let _ = e.title?.trim(), v = u ? void 0 : to(t.inline);
	return {
		graph: fc(So(h, t.config, (e) => t.warn(e), (e) => [`requirement:${e}`, `element:${e}`]), t.config, (e) => e.slice(e.indexOf(`:`) + 1)),
		boxes: f,
		relations: p,
		curve: m,
		...g ? { markers: g } : {},
		..._ ? { title: E(_, o, 1 / 0, i, { inline: v }) } : {}
	};
}
function dD(e, n) {
	{
		let n = e.styleCopies;
		if (n) throw new t(`maxLayoutWork`, n.max, n.found, `The requirement diagram's \`style\`, \`class\` and \`classDef\` statements copy more than ${n.max} styles and classes onto its boxes (${n.found} when it stopped): each name in a \`class\` or \`style\` list copies every style of every class named. Shorten the repeated name lists, or the \`classDef\` style lists they apply.`);
	}
	let r = uD(e, n);
	return {
		...(n.layout ?? oe)(r.graph),
		requirement: r
	};
}
function fD(e, t, n, r, i, a) {
	let o = mt(r);
	if (o.length === 0) return;
	let s = n.dashed ? t.dotted : void 0, c = o.length - 1, l = {
		source: k[i.source],
		target: k[i.target]
	};
	xn(e, t, o, l.source, l.target, { dotted: s }), a.push({
		relation: n,
		cell: o[0],
		into: l.source,
		source: !0
	}), a.push({
		relation: n,
		cell: o[c],
		into: l.target,
		source: !1
	});
}
function pD(e, t, n) {
	let { x: r, y: i } = n.cell, a = P(t);
	if (a === 1) return void e.set(r, i, t);
	n.into === 0 || n.into === 2 ? R(e, r - Math.floor(a / 2), i, t) : R(e, n.into === 1 ? r - a + 1 : r, i, t);
}
function mD(e, t, n, r, i) {
	N(e, n.style, r), F(e, t, r), n.divider !== void 0 && wn(e, t, r, r.y + n.divider);
	for (let t of n.lines) t.align === `center` ? (To(e, t.label, r.x + 1, r.y + t.y, r.width - 2), wr(e, t.label, r.x + 1, r.y + t.y, r.width - 2, {
		style: n.style,
		centerLines: !0
	})) : t.label.lines.forEach((a, o) => {
		let s = K(t.label, o), c = t.cuts?.[o], l = c === void 0 ? s : cn(s, c, i), u = r.x + t.x, d = r.y + t.y + o;
		R(e, u, d, l);
		let f = e.ownership;
		f && ui(f.mark.bind(f), u, d, t.label.lines[o], P(l), { style: n.style });
	});
}
function hD(e, t, n, r, i) {
	let a = new O(0, 0, i.ctx?.styleCells), o = r.set;
	a.ownership && (a.ownership.owner = { role: `connector` });
	let s = [];
	for (let r of e.relations) {
		let e = t.edges.get(r.id), i = n.get(r.id);
		e && i && fD(a, o, r, i, e.ports, s);
	}
	gn(a, e.relations, t, (e, t, n, r, i) => {
		To(e, t, n, r, i), wr(e, t, n, r, i, { centerLines: !0 });
	});
	for (let n of e.boxes) {
		let e = t.nodes.get(n.id);
		e && mD(a, o, n, pt(e), r.ellipsis);
	}
	a.ownership && (a.ownership.owner = { role: `connector` });
	for (let e of s) e.source ? (no(a, r.set.tee, r.joins, e), e.relation.marker === `contains` && pD(a, r.contains, e)) : e.relation.marker === `arrow` && a.set(e.cell.x, e.cell.y, ma(o.head, e.into));
	return rr(a, i.title, i.maxWidth, i.ctx);
}
const gD = {
	style: `colours and styles (style, classDef, class)`,
	curve: `edge curves`,
	emphasis: `bold and italic text`,
	accessibility: `accTitle and accDescr`
}, _D = {
	style: [
		`Style`,
		`ClassDef`,
		`Class`
	],
	accessibility: [`AccTitle`, `AccDescr`]
}, vD = /* @__PURE__ */ new Set([
	`step`,
	`stepBefore`,
	`stepAfter`
]);
function yD(e, t, n, r) {
	let i = [], a = t ? vi : wa;
	for (let n of e.boxes) a(n.style, !1) && (r(`style`, n.id), i.push({
		id: n.box.name,
		classes: n.classes
	})), n.lines.some((e) => si(e.label, t)) && r(`emphasis`, n.id);
	t && Ca(i, !1, n).forEach((e) => r(`style`, e));
	for (let n of e.relations) si(n.label, t) && r(`emphasis`, n.id);
}
function bD(e, t, n, r, i = !1) {
	let a = En(i ? {
		...gD,
		emphasis: `label formatting`
	} : gD, i ? {
		..._D,
		style: []
	} : _D), { add: o } = a;
	return yD(t, i, n, o), r !== void 0 && !vD.has(nD(r)) && o(`curve`), (e.accTitle || e.accDescr) && o(`accessibility`), a.warnings(n);
}
var xD = e({
	ascii: () => ED,
	layoutAscii: () => TD
});
const SD = {
	set: ho,
	ellipsis: `…`,
	contains: `⊕`,
	joins: !0
}, CD = {
	set: rt,
	ellipsis: `~`,
	contains: `(+)`,
	joins: !1
}, wD = (e) => M(e.config).charset === `ascii` ? CD : SD;
function TD(e, t) {
	let { padding: n } = M(t.config);
	return dD(e, {
		...t,
		measurer: ft,
		units: y(n)
	});
}
function ED(e, t, n) {
	let r = t.requirement?.graph.grid === void 0 ? TD(e, n) : t, i = r.requirement, { routes: a, unresolved: o } = ra(i.graph, r), s = n.config.requirement?.curve ?? n.config.curve, c = bD(e, i, n.ast, s, !!n.styleCells), l = wi(n.title ?? e.title, n, c), u = at(o, `relations`);
	u && n.warn(u);
	let d = n.config.ascii?.maxWidth;
	return hD(i, r, a, wD(n), {
		...l === void 0 ? {} : { title: l },
		ctx: n,
		...d === void 0 ? {} : { maxWidth: d }
	});
}
const eO = (e) => (e.kind === `node` ? `N` : `L`) + String(e.index + 1);
function tO(e, t, n) {
	let r = eO(e);
	return !(e.kind === `link` && e.text.includes(`
`)) && (!t || r.length >= P(e.text)) ? e.text : (n.push(e), r);
}
function nO(e, t, n) {
	let r = [], i = e.nodes.map((e) => {
		let t = e.label.text.lines.map((e) => e.map((e) => e.text).join(``)).join(`
`);
		return tO({
			kind: `node`,
			index: e.index,
			text: t
		}, n, r).split(`
`);
	}), a = t.map((e, t) => tO({
		kind: `link`,
		index: t,
		text: e
	}, n, r)), o = i.map((e) => e.reduce((e, t) => Math.max(e, P(t)), 1)), s = o.map((e) => e + 1);
	for (let t of e.links) s[t.source] = Math.max(s[t.source], 5 + P(a[t.index]));
	let c = 0, l = 0, u = [], d = [...e.nodes].sort((e, t) => e.layer - t.layer || e.index - t.index).map((e) => {
		let t = i[e.index], n = {
			x: c,
			lines: t,
			lastLink: -1
		};
		return u[e.index] = n, l = c + o[e.index], c += s[e.index], n;
	});
	for (let t of e.links) u[t.source].lastLink = t.index, u[t.target].lastLink = t.index;
	let f = i.reduce((e, t) => Math.max(e, t.length), 0);
	return {
		stations: d,
		byIndex: u,
		quantities: a,
		legend: r,
		width: l,
		headingRows: f
	};
}
function rO(e, t, n) {
	let r = e.width * (e.headingRows + t) + +!!e.legend.length;
	_t(r, n);
	for (let t of e.legend) {
		let e = eO(t).length + 2;
		for (let i of t.text.split(`
`)) r += e + P(i), _t(r, n);
	}
}
function iO({ stations: e, headingRows: t }) {
	return Array.from({ length: t }, (n, r) => {
		let i = ``, a = 0;
		for (let n of e) {
			let e = n.lines[r - t + n.lines.length];
			e && (i += ` `.repeat(n.x - a) + e, a = n.x + P(e));
		}
		return i.trimEnd();
	});
}
function aO(e, t, n) {
	let { h: r, v: i, bl: a, br: o } = n.solid, s = n.name === `unicode` ? `╪` : `x`, c = e.byIndex[t.source], l = e.byIndex[t.target], u = e.quantities[t.index], d = l.lastLink === t.index ? o : n.tee.left, f = (c.lastLink === t.index ? a : n.tee.right) + r + u, p = 0, m = ``;
	for (let a of e.stations) {
		if (a.lastLink < t.index) continue;
		let e = a.x - p;
		if (p = a.x + 1, a === c) {
			m += ` `.repeat(e) + f, p += 1 + P(u);
			continue;
		}
		if (a === l) {
			m += r.repeat(e - 1) + n.head.right + d;
			continue;
		}
		let o = c.x < a.x && a.x < l.x;
		m += o ? r.repeat(e) + s : ` `.repeat(e) + i;
	}
	return m;
}
function oO(e) {
	return e && d(e) ? e : void 0;
}
function sO(e, t) {
	if (t === `source`) return oO(e.sourceFill);
	if (t === `target`) return oO(e.targetFill);
	if (t !== `gradient`) return oO(t);
}
function cO(e, t, n) {
	let r = t.nodeColors.get(e.id);
	return t.labelStyle === `outlined` || r !== void 0 && (!n || !oO(r));
}
function lO(e, t, n) {
	let r = En({
		style: `node and link colors or label outlines`,
		emphasis: `label formatting`
	}, {}), i = n.styleCells !== void 0, a = i ? v.Bold | v.Italic : 0;
	for (let n of e.nodes) cO(n, t, i) && r.add(`style`, n.ast), n.label.text.lines.some((e) => e.some((e) => (e.style & ~a) !== 0)) && r.add(`emphasis`, n.ast);
	if (function(e, t) {
		return e.linkColor !== `gradient` || t.config.sankey?.linkColor === `gradient` && gr(t.config, `linkColor`);
	}(e, n)) for (let t of e.links) i && sO(t, e.linkColor) || r.add(`style`, t.ast);
	for (let e of r.warnings(n.ast)) n.warn(e);
}
function uO(e, t, n, r, i) {
	for (let [a, o] of e.label.text.lines.entries()) {
		let e = n, s = da(o);
		for (let [n, c] of o.entries()) {
			let o = s[n], l = (c.style & v.Bold) !== 0, u = (c.style & v.Italic) !== 0, d = l || u ? {
				...t.style,
				...l && { bold: l },
				...u && { italic: u }
			} : t.style;
			i(e, r + a, o, {
				...t,
				...d && { style: d }
			}), e += o;
		}
	}
}
function dO(e, t, n, r, i) {
	let a = new Set(e.legend.filter((e) => e.kind === `node`).map((e) => e.index)), o = t.links.map((e) => function(e, t) {
		let n = sO(e, t);
		return {
			role: `label`,
			series: e.index,
			...n && { style: { foreground: n } }
		};
	}(e, t.linkColor)), s = t.nodes.map((e) => function(e, t) {
		let n = oO(t.nodeColors.get(e.id));
		return {
			role: `label`,
			series: e.index,
			...n && { style: { background: n } }
		};
	}(e, n));
	for (let n of t.nodes) {
		let t = e.byIndex[n.index];
		a.has(n.index) ? i(t.x, r - 1, P(t.lines[0]), s[n.index]) : uO(n, s[n.index], t.x, r - t.lines.length, i);
	}
	for (let n of t.links) {
		let t = r + n.index, a = e.byIndex[n.source].x, c = e.byIndex[n.target].x, l = o[n.index];
		i(a + 1, t, c - a - 1, {
			...l,
			role: `connector`
		}), i(a + 2, t, P(e.quantities[n.index]), l), e.byIndex.forEach((e, r) => {
			e.lastLink >= n.index && (e.x <= a || e.x >= c) && i(e.x, t, 1, {
				...s[r],
				role: `fill`
			});
		});
	}
	let c = r + t.links.length + 1;
	for (let n of e.legend) {
		let e = n.kind === `node` ? s[n.index] : o[n.index], r = eO(n).length + 2;
		i(0, c, r - 2, e), n.kind === `node` ? uO(t.nodes[n.index], e, r, c, i) : n.text.split(`
`).forEach((t, n) => i(r, c + n, P(t), e)), c += n.text.split(`
`).length;
	}
}
const fO = `SANKEY_CYCLE`, pO = `SANKEY_INVALID_VALUE`, mO = `SANKEY_VALUE_TRAILING_TEXT`, hO = {
	useMaxWidth: !0,
	width: 600,
	height: 400,
	linkColor: `gradient`,
	nodeAlignment: `justify`,
	showValues: !0,
	prefix: ``,
	suffix: ``,
	nodeWidth: 10,
	nodePadding: 12,
	labelStyle: `legacy`
}, gO = hO, _O = Object.keys({
	left: !0,
	right: !0,
	center: !0,
	justify: !0
}), vO = Object.keys({
	legacy: !0,
	outlined: !0
}), yO = /* @__PURE__ */ new Set([
	`gradient`,
	`source`,
	`target`
]), bO = (e) => {
	let t = NaN;
	return typeof e == `number` ? t = e : typeof e == `string` && e.trim() !== `` && (t = Number(e)), Number.isFinite(t) && t >= 0 ? t : void 0;
}, xO = (e) => (t) => typeof t == `string` && e.includes(t) ? t : void 0, SO = (e) => (t) => typeof t === e ? t : void 0, CO = [bO, `a number of 0 or more`], wO = {
	width: CO,
	height: CO,
	nodeWidth: CO,
	nodePadding: CO,
	nodeAlignment: [xO(_O), `one of ${_O.join(`, `)}`],
	showValues: [SO(`boolean`), `true or false`],
	prefix: [SO(`string`), `a string`],
	suffix: [SO(`string`), `a string`],
	labelStyle: [xO(vO), `one of ${vO.join(`, `)}`],
	useMaxWidth: [SO(`boolean`), `true or false`]
};
function TO(e) {
	let t = /* @__PURE__ */ new Map(), n = [];
	if (e === void 0) return {
		colours: t,
		dropped: n
	};
	if (typeof e == `object` && e && !Array.isArray(e)) {
		for (let [i, a] of Object.entries(e)) {
			let e = typeof a == `string` ? r(a) : void 0;
			e ? t.set(i, e) : n.push([`nodeColors.${i}`, pa(a)]);
		}
		return {
			colours: t,
			dropped: n
		};
	}
}
const EO = (e, t, n, r) => ({
	code: `SANKEY_CONFIG_INVALID`,
	message: `sankey.${e} is ${pa(t)}, not ${n}; using ${r}`,
	path: `sankey.${e}`
});
function ek(e, t) {
	let n = e ?? {}, i = {};
	for (let e of Object.keys(wO)) {
		let [r, a] = wO[e], o = n[e], s = o === void 0 ? void 0 : r(o);
		i[e] = s ?? gO[e], o !== void 0 && s === void 0 && t?.(EO(e, o, a, `the default ${pa(gO[e])}`));
	}
	let a = [], o = n.linkColor === void 0 ? void 0 : function(e) {
		if (typeof e == `string`) return yO.has(e) ? e : r(e);
	}(n.linkColor);
	n.linkColor !== void 0 && o === void 0 && a.push([`linkColor`, pa(n.linkColor)]);
	let s = TO(n.nodeColors);
	return s ? a.push(...s.dropped) : t?.(EO(`nodeColors`, n.nodeColors, `an object of node colours`, `none`)), a.length > 0 && t?.({
		code: `SANKEY_COLOR_INVALID`,
		message: `Not a colour, so the default is drawn instead: ${a.map(([e, t]) => `sankey.${e} ${t}`).join(`, `)}`,
		path: `sankey.${a[0][0]}`
	}), {
		...i,
		nodeColors: s?.colours ?? /* @__PURE__ */ new Map(),
		linkColor: o ?? gO.linkColor
	};
}
var tk = e({ ascii: () => nk });
function nk(e, t, n) {
	let r = ek(n.config.sankey), i = r.prefix.length + r.suffix.length;
	_t(i * t.links.length, n.limits.maxLayoutWork);
	let a = t.links.map((e) => `${r.prefix}${e.flow}${r.suffix}`), { maxWidth: o } = M(n.config), s = nO(t, a, !1);
	o !== void 0 && s.width > o && (s = nO(t, a, !0)), rO(s, t.links.length, n.limits.maxLayoutWork), lO(t, r, n);
	let c = V(n.config), l = iO(s);
	n.styleCells && dO(s, t, r, l.length, n.styleCells);
	for (let e of t.links) l.push(aO(s, e, c));
	s.legend.length && l.push(``);
	for (let e of s.legend) {
		let t = eO(e) + `  `;
		e.text.split(`
`).forEach((e, n) => l.push(((n === 0 ? t : ` `.repeat(t.length)) + e).trimEnd()));
	}
	return l.join(`
`);
}
const rk = (e, t) => e === void 0 ? t : Math.min(e, t), ik = (e, t) => e === void 0 ? t : Math.max(e, t);
var ak = class {
	margin;
	data = {};
	frames = [];
	y = 0;
	constructor(e) {
		this.margin = e;
	}
	insert(e, t, n, r) {
		let i = Math.min(e, n), a = Math.max(e, n), o = Math.min(t, r), s = Math.max(t, r), c = this.data;
		this.grow(c, i, o, a, s);
		let l = this.frames.length;
		this.frames.forEach((e, t) => {
			let n = (l - t) * this.margin.x, r = (l - t) * this.margin.y;
			this.grow(e, i - n, o - r, a + n, s + r), this.grow(c, i - n, o - r, a + n, s + r);
		});
	}
	bump(e) {
		this.y += e, this.data.stopy = ik(this.data.stopy, this.y);
	}
	open() {
		let e = { starty: this.y };
		return this.frames.push(e), e;
	}
	close() {
		return this.frames.pop();
	}
	grow(e, t, n, r, i) {
		e.startx = rk(e.startx, t), e.starty = rk(e.starty, n), e.stopx = ik(e.stopx, r), e.stopy = ik(e.stopy, i);
	}
};
const ok = [
	`participant`,
	`actor`,
	`boundary`,
	`control`,
	`entity`,
	`database`,
	`collections`,
	`queue`
], sk = {
	solid: { end: `arrow` },
	dotted: { end: `arrow` },
	solid_cross: { end: `cross` },
	dotted_cross: { end: `cross` },
	solid_open: {},
	dotted_open: {},
	solid_point: { end: `open` },
	dotted_point: { end: `open` },
	bidirectional_solid: {
		start: `arrow`,
		end: `arrow`
	},
	bidirectional_dotted: {
		start: `arrow`,
		end: `arrow`
	},
	solid_top: { end: `solidTop` },
	solid_bottom: { end: `solidBottom` },
	stick_top: { end: `stickTop` },
	stick_bottom: { end: `stickBottom` },
	solid_arrow_top_reverse: { start: `solidBottom` },
	solid_arrow_bottom_reverse: { start: `solidTop` },
	stick_arrow_top_reverse: { start: `stickBottom` },
	stick_arrow_bottom_reverse: { start: `stickTop` },
	solid_top_dotted: { end: `solidTop` },
	solid_bottom_dotted: { end: `solidBottom` },
	stick_top_dotted: { end: `stickTop` },
	stick_bottom_dotted: { end: `stickBottom` },
	solid_arrow_top_reverse_dotted: { start: `solidBottom` },
	solid_arrow_bottom_reverse_dotted: { start: `solidTop` },
	stick_arrow_top_reverse_dotted: { start: `stickBottom` },
	stick_arrow_bottom_reverse_dotted: { start: `stickTop` }
}, ck = (e, t) => ({
	x: e,
	y: t
}), lk = {
	defaults: {
		actorMargin: 50,
		width: 150,
		height: 65,
		boxMargin: ck(10, 10),
		boxTextMargin: ck(5, 5),
		noteMargin: ck(10, 10),
		activationWidth: 10,
		wrapPadding: 10,
		labelBoxWidth: 50,
		labelBoxHeight: 20,
		diagramMarginX: 50,
		diagramMarginY: 10,
		bottomMarginAdj: 1
	},
	min: {
		actorMargin: 0,
		width: 0,
		height: 0,
		boxMargin: ck(0, 0),
		boxTextMargin: ck(0, 0),
		noteMargin: ck(0, 0),
		activationWidth: 1,
		wrapPadding: 0,
		labelBoxWidth: 0,
		labelBoxHeight: 0,
		diagramMarginX: 0,
		diagramMarginY: 0,
		bottomMarginAdj: 0
	},
	fixed: {
		messageLead: 10,
		messageLeadLines: 1,
		messageRise: 10,
		selfLoopReach: 60,
		selfLoopDrop: 20,
		selfLoopSquareDrop: 25,
		selfLoopAdvance: 30,
		selfLoopReserve: 30,
		selfLoopRise: 10,
		lifelineHalf: 1,
		arrowGap: 3,
		centralOffset: 4,
		centralBidiOffset: 6,
		activationLead: 0,
		activationMin: 18,
		activationShortLead: 6,
		activationShortTail: 12,
		activationRise: 10,
		createGap: 3,
		symbolWidth: 36,
		glyphLifeline: {
			actor: 80,
			boundary: 80,
			control: 75,
			entity: 75
		},
		databaseTextMargins: 2,
		symbolLabelTop: {
			database: 35,
			actor: 35,
			control: 34,
			entity: 36,
			boundary: 36
		},
		figureLabelHeight: 65,
		numberRadius: 12,
		numberBaseline: 4,
		numberFontSizes: [
			12,
			9,
			7
		],
		numberLabelGap: 2,
		numberShift: 6,
		numberSelfShift: 10,
		numberCentralShift: 5,
		numberCentralFromShift: 7.5,
		numberCentralReverseShift: 15,
		centralRadius: 5,
		centralNumberOffset: 16.5,
		actorPadY: 0,
		titleBand: 40,
		boxLabelMargins: 8,
		frameLabelSlack: 0,
		frameMarginX: 0,
		wrapMinWidth: 0,
		stackOffset: 6,
		figureRadius: 22,
		glyphLabelGap: 6,
		labelLifelineGap: 6
	}
}, uk = {
	defaults: {
		actorMargin: 6,
		width: 5,
		height: 3,
		boxMargin: ck(1, 1),
		boxTextMargin: ck(1, 0),
		noteMargin: ck(2, 1),
		activationWidth: 2,
		wrapPadding: 2,
		labelBoxWidth: 6,
		labelBoxHeight: 1,
		diagramMarginX: 0,
		diagramMarginY: 0,
		bottomMarginAdj: 0
	},
	min: {
		actorMargin: 2,
		width: 5,
		height: 3,
		boxMargin: ck(1, 1),
		boxTextMargin: ck(1, 0),
		noteMargin: ck(2, 1),
		activationWidth: 2,
		wrapPadding: 2,
		labelBoxWidth: 4,
		labelBoxHeight: 1,
		diagramMarginX: 0,
		diagramMarginY: 0,
		bottomMarginAdj: 0
	},
	fixed: {
		messageLead: 1,
		messageLeadLines: 0,
		messageRise: 1,
		selfLoopReach: 3,
		selfLoopDrop: 1,
		selfLoopSquareDrop: 1,
		selfLoopAdvance: 2,
		selfLoopReserve: 0,
		selfLoopRise: 1,
		lifelineHalf: 1,
		arrowGap: 0,
		centralOffset: 1,
		centralBidiOffset: 1,
		activationLead: 0,
		activationMin: 1,
		activationShortLead: 0,
		activationShortTail: 1,
		activationRise: 1,
		createGap: 0,
		symbolWidth: 0,
		glyphLifeline: {},
		databaseTextMargins: 0,
		symbolLabelTop: {},
		figureLabelHeight: 0,
		numberRadius: 0,
		numberBaseline: 0,
		numberFontSizes: [
			1,
			1,
			1
		],
		numberLabelGap: 0,
		numberShift: 0,
		numberSelfShift: 0,
		numberCentralShift: 0,
		numberCentralFromShift: 0,
		numberCentralReverseShift: 0,
		centralRadius: 0,
		centralNumberOffset: 0,
		actorPadY: 1,
		titleBand: 2,
		boxLabelMargins: 2,
		frameLabelSlack: 4,
		frameMarginX: 2,
		wrapMinWidth: 19,
		stackOffset: 0,
		figureRadius: 0,
		glyphLabelGap: 0,
		labelLifelineGap: 0
	}
}, dk = {
	glyphBand: `actorGlyphBand`,
	messageEndGap: `messageEndGap`,
	labelBoxExtra: `labelBoxExtraHeight`,
	footerPadding: `actorFooterPadding`
}, fk = {
	glyphBand: 0,
	messageEndGap: 0,
	labelBoxExtra: 0,
	footerPadding: 0
};
function pk(e, t) {
	if (e.id === `cell` || !t) return fk;
	let n = { ...fk };
	for (let [e, r] of Object.entries(dk)) {
		let i = t.number(r);
		n[e] = Number.isFinite(i) && i > 0 ? Math.min(i, mk) : 0;
	}
	return n;
}
const mk = 1e4, hk = {
	actorMargin: `x`,
	width: `x`,
	height: `y`,
	activationWidth: `x`,
	wrapPadding: `x`,
	labelBoxWidth: `x`,
	labelBoxHeight: `y`,
	diagramMarginX: `x`,
	diagramMarginY: `y`,
	bottomMarginAdj: `y`
}, gk = [
	`boxMargin`,
	`boxTextMargin`,
	`noteMargin`
];
function _k(e, t, n) {
	let r = e.id === `cell` ? uk : lk, i = t ?? {}, a = {
		...r.fixed,
		...pk(e, n)
	}, o = (t, n, r, a) => {
		let o = en(i[t], 0, mk, !0);
		return o === void 0 ? r : T(e, o, n, a);
	};
	for (let [e, t] of Object.entries(hk)) {
		let n = e;
		a[e] = o(e, t, r.defaults[n], r.min[n]);
	}
	for (let e of gk) a[e] = ck(o(e, `x`, r.defaults[e].x, r.min[e].x), o(e, `y`, r.defaults[e].y, r.min[e].y));
	let s = e.id === `cell`;
	return a.cells = s, a.wrapWidth = Math.max(a.width, r.fixed.wrapMinWidth), a.half = s ? (e) => Math.floor(e / 2) : (e) => e / 2, a;
}
const vk = {
	normal: 400,
	bold: 700
}, yk = {
	code: `SEQUENCE_MATH`,
	message: `SEQUENCE_MATH is deprecated and goes in the next alpha: read MATH_NOT_RENDERED (or ASCII_DROPPED in text output). Math ($$…$$) is shown as written.`
}, bk = (e) => new Set(Object.keys(sk).filter((t) => e(sk[t]))), xk = (e) => e === `stickTop` || e === `stickBottom`, Sk = bk((e) => e.end === void 0 || xk(e.end)), Ck = bk((e) => e.start !== void 0 && !xk(e.start)), wk = bk((e) => e.start !== void 0 && e.end !== void 0), Tk = bk((e) => e.start !== void 0 && e.end === void 0);
function Ek(e, t) {
	let n = e.config.sequence ?? {}, r = e.theme.value(`fontFamily`), i = e.theme.number(`fontSize`), a = te(e.config.fontSize, i), o = a !== void 0 && a > 0 ? a : i, s = (e) => {
		let a = `${e}FontFamily`, s = n[a], c;
		typeof s == `string` && s.trim() !== `` && (c = S([`font-family:` + s]).text[`font-family`]) === void 0 && t?.({
			code: `STYLE_VALUE_DROPPED`,
			message: `Dropped sequence.${a} ${JSON.stringify(s)}: it is not a font family Mermaid allows`,
			path: `sequence.${a}`
		});
		let l = te(n[`${e}FontSize`], i);
		return {
			family: c ?? r,
			size: l !== void 0 && l > 0 ? l : o,
			weight: cr(n[`${e}FontWeight`], vk.bold, vk.normal)
		};
	};
	return {
		actor: s(`actor`),
		message: s(`message`),
		note: s(`note`),
		title: {
			family: r,
			size: i,
			weight: vk.normal
		}
	};
}
const eA = (e, t) => e === void 0 || e === 0 || Number.isNaN(e) ? t : e;
function tA(e, t) {
	let n = /* @__PURE__ */ new Map(), r = 1, i = 1, a = t.showSequenceNumbers === !0;
	for (let o of cA(e)) o.kind === `autonumber` ? (r = eA(o.start, r), i = eA(o.step ?? (o.start === void 0 ? void 0 : 1), i), a = o.visible || t.showSequenceNumbers === !0) : o.kind === `message` && (a && n.set(o, r), r = Math.round((r + i) * 100) / 100);
	return n;
}
const nA = (e) => e.wrap === !0 || e.sequence?.wrap === !0;
function rA(e, t) {
	let n = e.config.sequence ?? {}, { participants: r } = t, i = _k(e.units, n, e.theme), a = tA(t.statements, n), o = !1;
	return {
		m: i,
		fonts: Ek(e, (t) => e.warn(t)),
		seq: n,
		autoWrap: nA(e.config),
		mirror: n.mirrorActors !== !1,
		rightAngles: !i.cells && n.rightAngles === !0,
		numbers: a,
		messageFrame: (e) => {
			let t = i.cells ? a.get(e) : void 0;
			if (t !== void 0) return (e) => e === `` ? `${t}.` : `${t}. ${e}`;
		},
		order: r.map((e) => e.id),
		index: new Map(r.map((e, t) => [e.id, t])),
		warn: (t) => e.warn(t),
		measure: (t, n, r, i = !1, a) => {
			let s = W(t, void 0, e), c = a ? a(s.text) : s.text, l = E(c, n, r > 0 ? r : 1, e.measurer, {
				...s,
				inline: e.inline,
				keepWords: i
			});
			return !o && function(e) {
				let t = e.lines.map((e) => e.map((e) => e.kind === `box` ? `` : e.text).join(``)).join(`
`), n = t.indexOf(`$$`);
				return n >= 0 && t.includes(`$$`, n + 2);
			}(l) && e.inline?.notRendered(`math`) === !0 && (o = !0, e.warn({ ...yk })), l;
		}
	};
}
const iA = (e, t, n) => {
	let r = e.index.get(t);
	return r === void 0 ? void 0 : e.order[r + n];
}, aA = (e, t) => iA(e, t, -1), oA = (e, t) => iA(e, t, 1), sA = (e, t) => t.x + e.m.half(t.width);
function* cA(e) {
	for (let t of e) if (yield t, t.kind === `fragment`) for (let e of t.sections) yield* cA(e.statements);
	else t.kind === `rect` && (yield* cA(t.statements));
}
function lA(e, t, n, r, i) {
	let [a, o] = n;
	return t === `left` ? a + i : t === `right` ? o - i - r : a + e.m.half(o - a - r);
}
const uA = (e, t, n) => ({
	x: t,
	y: n,
	width: e.width,
	height: e.height,
	text: e
}), dA = (e, t) => e.glyphBand + e.glyphLabelGap + t + e.labelLifelineGap;
function fA(e, t) {
	let { m: n, fonts: r } = t, i = /* @__PURE__ */ new Map(), a = n.height;
	for (let o of e.participants) {
		let e = o.wrap ?? t.autoWrap, s = t.measure(o.label, r.actor, e ? n.wrapWidth - 2 * n.wrapPadding : 1 / 0), c = Math.max(n.width, s.width + 2 * n.wrapPadding), l = n.glyphBand > 0 ? dA(n, s.height) : 0, u = Math.max(n.height, s.height + 2 * n.actorPadY, l);
		a = Math.max(a, u), i.set(o.id, {
			p: o,
			label: s,
			width: c,
			height: u,
			margin: n.actorMargin,
			x: 0,
			top: 0,
			visible: !0
		});
	}
	for (let e of i.values()) e.height = a;
	if (t.seq.hideUnusedParticipants === !0) {
		let t = pA(e.statements);
		for (let e of i.values()) e.visible = t.has(e.p.id);
	}
	return i;
}
function pA(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of cA(e)) if (n.kind === `message`) t.add(n.from).add(n.to);
	else if (n.kind === `note`) for (let e of n.participants) t.add(e);
	else n.kind === `activation` && t.add(n.participant);
	return t;
}
const mA = (e, t) => e.cells ? t : e.half(t);
function hA(e, t, n) {
	let { m: r } = e, i = t.participants[0], a = t.participants[1] ?? i, o = aA(e, a), s = oA(e, a);
	return t.placement === `right` ? s === void 0 ? [] : [[i, n]] : t.placement === `left` ? o === void 0 ? [] : [[o, n]] : r.cells && i !== a ? function(e, t, n, r) {
		let [i, a] = (e.index.get(t) ?? 0) <= (e.index.get(n) ?? 0) ? [t, n] : [n, t];
		return oA(e, i) === a ? [[i, r - 2 * e.m.actorMargin]] : [];
	}(e, i, a, n) : s === void 0 ? [[o, r.half(n)]] : [[o, r.half(n)], [i, r.half(n)]];
}
function gA(e, t) {
	if (t.kind !== `message` && t.kind !== `note`) return [];
	let n = t.kind === `message` ? t.from : t.participants[0], r = t.kind === `message` ? t.to : t.participants[1] ?? n;
	if (!e.columns.has(n) || !e.columns.has(r)) return [];
	let { m: i } = e, a = t.wrap ?? e.autoWrap, o = t.kind === `note` ? e.fonts.note : e.fonts.message, s = a ? i.wrapWidth - 2 * i.wrapPadding : 1 / 0, c = t.kind === `message` ? e.messageFrame(t) : void 0, l = e.measure(t.text, o, s, !1, c).width + 2 * i.wrapPadding;
	return t.kind === `note` ? hA(e, t, l) : n === oA(e, r) ? [[r, l]] : n === aA(e, r) ? [[n, l]] : n === r ? [[n, mA(i, l)]] : [];
}
function _A(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of cA(e.statements)) for (let [e, i] of gA(t, r)) e !== void 0 && n.set(e, Math.max(n.get(e) ?? 0, i));
	let { m: r } = t;
	for (let [e, i] of n) {
		let n = t.columns.get(e);
		if (!n) continue;
		let a = t.columns.get(oA(t, e) ?? ``), o = i + r.actorMargin - r.half(n.width) - (a ? r.half(a.width) : 0);
		n.margin = Math.max(o, r.actorMargin);
	}
}
function vA(e, t) {
	return e.boxes.filter((e) => e.participants.some((e) => t.columns.get(e)?.visible === !0));
}
function yA(e, t) {
	let { m: n } = t, r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = 0;
	for (let o of vA(e, t)) {
		let e = 0;
		for (let n of o.participants) {
			let r = t.columns.get(n);
			r && (e += r.width + r.margin);
		}
		e += n.boxLabelMargins * n.boxMargin.x - 2 * n.boxTextMargin.x;
		let s = o.wrap ?? t.autoWrap ? e - 2 * n.wrapPadding : 1 / 0, c = t.measure(o.label, t.fonts.message, s);
		r.set(o, c), a = Math.max(a, c.height);
		let l = Math.max(e, c.width + 2 * n.wrapPadding + n.frameLabelSlack);
		i.set(o, n.boxTextMargin.x + Math.max(0, n.half(l - e)));
	}
	return {
		labels: r,
		margins: i,
		labelHeight: a
	};
}
function bA(e, t, n, r, i = /* @__PURE__ */ new Map()) {
	let { m: a } = t, o = [], s = /* @__PURE__ */ new Map(), c = (e) => n.margins.get(e.box) ?? 0, l = (e) => c(e) + (i.get(e.box)?.left ?? 0), u = (e) => c(e) + (i.get(e.box)?.right ?? 0), d = 0, f = 0, p;
	for (let n of t.columns.values()) {
		if (!n.visible) continue;
		let t = n.p.box, i = t === void 0 ? void 0 : e.boxes[t], c = t === void 0 ? void 0 : s.get(t);
		p && p !== c && (f += a.boxMargin.x + u(p)), i && t !== void 0 && !c ? (c = {
			box: i,
			x: d + f,
			width: 0
		}, s.set(t, c), o.push(c), f += l(c)) : c && c !== p && (f += l(c)), n.p.createdBy !== void 0 && (f += a.half(n.width)), n.x = d + f, n.top = r.y, r.insert(n.x, 0, n.x + n.width, n.height), d += n.width + f, c && (c.width = d + u(c) - c.x), f = n.margin, p = c;
	}
	return o;
}
function xA(e) {
	let t = 1 / 0, n = -1 / 0;
	for (let r of e.columns.values()) r.visible && (t = Math.min(t, r.x), n = Math.max(n, r.x + r.width));
	return t === 1 / 0 ? [0, e.m.labelBoxWidth] : [t, n];
}
const SA = (e, t, n) => sA(e, t) + e.m.half((n - 1) * e.m.activationWidth);
function CA(e, t, n, r, i) {
	let a = Math.max(e + 2, Math.min(n, r)), o = Math.min(t - 1, Math.max(n, r)), s = a, c = 0;
	for (let e of i) c = Math.max(c, Math.min(o, e - 1) - s), s = Math.max(a, e + 2);
	return Math.max(c, o - s);
}
var wA = class {
	env;
	borders;
	messages = /* @__PURE__ */ new Map();
	notes = /* @__PURE__ */ new Map();
	reach = /* @__PURE__ */ new Map();
	open = [];
	stack = [];
	constructor(e, t) {
		this.env = e, this.borders = t;
	}
	visit(e) {
		for (let t of e) if (t.kind === `fragment`) {
			let e = {
				from: 1 / 0,
				to: -1 / 0,
				width: 0
			};
			this.reach.set(t, e), this.stack.push(e);
			for (let e of t.sections) this.visit(e.statements);
			this.stack.pop();
		} else t.kind === `rect` ? this.visit(t.statements) : t.kind === `activation` ? t.active ? this.activate(t.participant) : this.deactivate(t.participant) : t.kind === `note` ? this.note(t) : t.kind === `message` && this.message(t);
	}
	activate(e) {
		let t = this.env.columns.get(e);
		if (!t) return;
		let n = this.open.filter((t) => t.actor === e).length, r = SA(this.env, t, n);
		this.open.push({
			actor: e,
			startx: r,
			stopx: r + this.env.m.activationWidth
		});
	}
	deactivate(e) {
		let t = this.open.map((e) => e.actor).lastIndexOf(e);
		t >= 0 && this.open.splice(t, 1);
	}
	barBounds(e) {
		let t = sA(this.env, e), n = t - this.env.m.lifelineHalf, r = t + this.env.m.lifelineHalf;
		for (let t of this.open) t.actor === e.p.id && (n = Math.min(n, t.startx), r = Math.max(r, t.stopx));
		return [n, r];
	}
	message(e) {
		let { env: t } = this, n = t.columns.get(e.from), r = t.columns.get(e.to);
		if (!n || !r) return;
		let i = this.messageX(e, n, r);
		this.messages.set(e, i);
		let { m: a } = t;
		for (let e of this.stack) i.startx === i.stopx ? (e.from = Math.min(n.x - a.half(i.width), n.x - a.half(n.width), e.from), e.to = Math.max(r.x + a.half(i.width), r.x + a.half(n.width), e.to), e.width = Math.max(e.width, Math.abs(e.to - e.from)) - a.labelBoxWidth) : (e.from = Math.min(i.startx, e.from), e.to = Math.max(i.stopx, e.to), e.width = Math.max(e.width, i.width) - a.labelBoxWidth);
		e.activation === `activate` ? this.activate(e.to) : e.activation === `deactivate` && this.deactivate(e.from);
	}
	neighbours(e, t) {
		let { env: n } = this, r = n.index.get(e.p.id) ?? 0, i = n.index.get(t.p.id) ?? 0;
		for (let e = Math.min(r, i) + 1; e < Math.max(r, i); e++) if (n.columns.get(n.order[e] ?? ``)?.visible === !0) return !1;
		return !0;
	}
	messageX(e, t, n) {
		let { m: r } = this.env, [i, a] = this.barBounds(t), [o, s] = this.barBounds(n), c = i <= o, l = c ? a : i, u = c ? o : s, d = (e) => c ? -e : e;
		if (e.arrow !== `solid_open` && (u += d(r.messageEndGap)), wk.has(e.arrow) && (l -= d(r.messageEndGap)), (e.central === `from` || e.central === `both`) && (l += r.centralOffset, wk.has(e.arrow) && !c && (l -= r.centralBidiOffset)), e.from === e.to) u = l;
		else {
			let t = Math.abs(o - s) > 2 * r.lifelineHalf;
			e.activation !== `activate` && e.central !== `to` && e.central !== `both` || t || (u += d(r.half(r.activationWidth) - r.lifelineHalf)), Sk.has(e.arrow) || (u += d(r.arrowGap)), Ck.has(e.arrow) && (l -= d(r.arrowGap));
		}
		let f = Math.abs(l - u), p = (e.wrap ?? this.env.autoWrap) && e.text !== ``, m = e.from !== e.to && (r.cells || this.neighbours(t, n)), { max: h, keep: g } = this.messageWrap(t, n, [l, u], p, m), _ = this.env.fonts.message, v = this.env.measure(e.text, _, h, g, this.env.messageFrame(e)), y = [
			i,
			a,
			o,
			s
		], b = p ? 0 : v.width + 2 * r.wrapPadding;
		return {
			startx: l,
			stopx: u,
			width: Math.max(b, f + 2 * r.wrapPadding, r.width),
			fromBounds: Math.min(...y),
			toBounds: Math.max(...y),
			label: v,
			inside: g && !r.cells
		};
	}
	messageWrap(e, t, [n, r], i, a) {
		let { m: o } = this.env;
		if (!i) return {
			max: 1 / 0,
			keep: !1
		};
		if (o.cells && a && this.borders.length > 0) {
			let i = sA(this.env, e), a = sA(this.env, t), [o, s] = i <= a ? [i, a] : [a, i], c = this.borders.filter((e) => e > o && e < s).sort((e, t) => e - t);
			if (c.length > 0) return {
				max: Math.max(CA(o, s, n, r, c), 1),
				keep: !0
			};
		}
		let s = Math.abs(n - r);
		return {
			max: a ? Math.max(s - 2 * o.wrapPadding, 1) : Math.max(s + 2 * o.wrapPadding, o.wrapWidth),
			keep: a && !o.cells
		};
	}
	note(e) {
		let t = this.env.columns.get(e.participants[0]), n = this.env.columns.get(e.participants[1] ?? e.participants[0]);
		if (!t || !n) return;
		let r = this.noteX(e, t, n);
		this.notes.set(e, r);
		for (let e of this.stack) e.from = Math.min(e.from, r.startx), e.to = Math.max(e.to, r.startx + r.width), e.width = Math.max(e.width, Math.abs(e.from - e.to)) - this.env.m.labelBoxWidth;
	}
	noteX(e, t, n) {
		let { env: r } = this, { m: i } = r, a = (e.wrap ?? r.autoWrap) && e.text !== ``, o = r.fonts.note, s = r.measure(e.text, o, a ? i.wrapWidth : 1 / 0), c = 2 * i.noteMargin.x, l = i.half(t.width) + i.half(n.width), u, d;
		if (e.placement === `right`) u = a ? Math.max(i.wrapWidth, s.width) : Math.max(l, s.width + c), d = t.x + i.half(t.width + i.actorMargin);
		else if (e.placement === `left`) u = Math.max(a ? i.wrapWidth : l, s.width + c), d = t.x - u + i.half(t.width - i.actorMargin);
		else if (t === n) {
			let n = Math.max(a ? i.wrapWidth : i.width, t.width);
			s = r.measure(e.text, o, a ? n : 1 / 0), u = a ? n : Math.max(n, s.width + c), d = t.x + i.half(t.width - u);
		} else {
			let e = sA(r, t), a = sA(r, n);
			u = Math.abs(e - a) + i.actorMargin, d = Math.min(e, a) - i.half(i.actorMargin), i.cells && s.width + c > u && (d -= i.half(s.width + c - u), u = s.width + c);
		}
		return a && (s = r.measure(e.text, o, u - 2 * i.wrapPadding)), {
			startx: d,
			width: u,
			label: s
		};
	}
};
function TA(e, t, n = []) {
	let r = new wA(t, n);
	return r.visit(e), r;
}
const EA = /* @__PURE__ */ new Set([
	`actor`,
	`control`,
	`entity`,
	`database`
]), ej = {
	loop: `loop`,
	alt: `alt`,
	opt: `opt`,
	par: `par`,
	par_over: `par`,
	critical: `critical`,
	break: `break`
};
function tj(e, t) {
	let { m: n } = e;
	return n.glyphBand > 0 ? t.height : t.p.kind === `database` ? t.height + n.databaseTextMargins * n.boxTextMargin.y : Math.max(t.height, n.glyphLifeline[t.p.kind] ?? 0);
}
function nj(e, t, n, r, i = []) {
	let a = (e) => i.every((t) => t < e - 1 || t > e + n), o = (t) => a(t) && e.every((e) => e < t - 1 || e > t + n);
	if (e.length === 0 || o(t)) return t;
	let s = [...e, ...i], c = Math.min(...s), l = Math.max(...s), u = Math.max(r[1] - t, t - r[0], t - (c - n - 1), l + 2 - t), d = (e) => e >= r[0] && e + n <= r[1];
	for (let [e, n] of [
		[!0, o],
		[!1, o],
		[!0, a]
	]) for (let r = 1; r <= u; r++) for (let i of [t - r, t + r]) if ((!e || d(i)) && n(i)) return i;
	return t;
}
var rj = class {
	env;
	geometry;
	b;
	borders;
	messages = [];
	notes = [];
	activations = [];
	barStarts = [];
	started = 0;
	fragments = [];
	rects = [];
	open = [];
	createdBy = /* @__PURE__ */ new Map();
	destroyedBy = /* @__PURE__ */ new Map();
	constructor(e, t, n, r = []) {
		this.env = e, this.geometry = t, this.b = n, this.borders = r;
		for (let t of e.columns.values()) t.p.createdBy !== void 0 && this.createdBy.set(t.p.createdBy, t), t.p.destroyedBy !== void 0 && this.destroyedBy.set(t.p.destroyedBy, t);
	}
	statements(e) {
		for (let t of e) switch (t.kind) {
			case `message`:
				this.message(t);
				break;
			case `note`:
				this.note(t);
				break;
			case `activation`:
				t.active ? this.activate(t.participant, t.ast) : this.deactivate(t.participant);
				break;
			case `fragment`:
				this.fragment(t);
				break;
			case `rect`: this.rect(t);
		}
	}
	activate(e, t, n) {
		let r = this.env.columns.get(e);
		if (!r) return;
		let i = this.open.filter((t) => t.actor === e).length, a = SA(this.env, r, i);
		this.open.push({
			actor: e,
			startx: a,
			stopx: a + this.env.m.activationWidth,
			y: this.b.y + this.env.m.activationLead,
			depth: i,
			...t === void 0 ? {} : { ast: t },
			...n === void 0 ? {} : { message: n },
			seq: this.started++
		});
	}
	deactivate(e) {
		let { m: t } = this.env, n = this.open.map((e) => e.actor).lastIndexOf(e);
		if (n < 0) return;
		let [r] = this.open.splice(n, 1), i = this.b.y;
		r.y + t.activationMin > i && (r.y = i - t.activationShortLead, i += t.activationShortTail);
		let a = this.barStarts.length;
		for (; a > 0 && this.barStarts[a - 1] > r.seq;) a--;
		this.barStarts.splice(a, 0, r.seq), this.activations.splice(a, 0, {
			participant: r.actor,
			...r.ast === void 0 ? {} : { ast: r.ast },
			...r.message === void 0 ? {} : { message: r.message },
			x: r.startx,
			y: r.y,
			width: r.stopx - r.startx,
			height: i - r.y,
			depth: r.depth
		}), this.b.insert(r.startx, i - t.activationRise, r.stopx, i);
	}
	boundMessage(e, t, n) {
		let { b: r } = this, { m: i } = this.env, a = e.label.height, o = e.label.lines.length > 0 ? e.label.lineHeight : 0, s = i.messageLeadLines * o + a + this.lineGap(t);
		s < n && r.bump(n - s);
		let c = r.y;
		r.bump(i.messageLead), r.bump(i.messageLeadLines * (e.label.lines.length > 0 ? e.label.lineHeight : 0));
		let l = a - i.messageLead, u;
		if (t) {
			this.env.rightAngles || (l += i.boxMargin.y), u = r.y + l, l += i.selfLoopAdvance;
			let t = Math.max(i.half(e.label.width), i.half(i.width)), n = r.y - i.selfLoopRise + l, a = Math.max(e.stopx + t, this.selfLoop(e, u).right);
			r.insert(e.startx - t, n, a, r.y + i.selfLoopReserve + l);
		} else l += i.boxMargin.y, u = r.y + l, r.insert(e.startx, u - i.messageRise, e.stopx, u);
		return r.bump(l), r.insert(e.fromBounds, c, e.toBounds, r.y), [c, u];
	}
	lineGap(e) {
		return !e || !this.env.rightAngles ? this.env.m.boxMargin.y : 0;
	}
	messageLabelY(e, t, n, r) {
		let { m: i, fonts: a } = this.env;
		if (i.cells) return n + i.messageLead;
		let o = e.lines.length, s = e.baselines?.[o - 1] ?? (o - 1) * e.lineHeight + e.baseline, c = a.message.size + this.lineGap(t) - i.messageLead - i.half(i.wrapPadding);
		return Math.min(r - c - s, r - e.height);
	}
	messageLabel(e, t, n, r, i) {
		let { m: a } = this.env, { label: o } = t, s = e.from === e.to, c = [Math.min(t.startx, t.stopx), Math.max(t.startx, t.stopx)], l = s && a.cells ? t.startx + a.lifelineHalf : nj(this.borders, this.labelX(t, c), o.width, c, this.lifelinesOf(e)), u = this.messageLabelY(o, s, n, r);
		return uA(o, l, i === void 0 ? u : this.clearOfNumber(o, l, u, i, r));
	}
	labelX(e, t) {
		let { m: n, seq: r } = this.env, i = e.label.width, a = lA(this.env, r.messageAlign, t, i, n.wrapPadding);
		if (!e.inside) return a;
		let [o, s] = t;
		return i > s - o ? o + n.half(s - o - i) : Math.min(Math.max(a, o), s - i);
	}
	clearOfNumber(e, t, n, r, i) {
		let { m: a } = this.env, o = a.numberRadius + a.numberLabelGap, s = Math.max(t - r, r - (t + e.width), 0);
		return s >= o ? n : Math.min(n, i - Math.sqrt(o * o - s * s) - e.height);
	}
	lifelinesOf(e) {
		if (!this.env.m.cells) return [];
		let t = this.env.columns.get(e.from), n = this.env.columns.get(e.to);
		if (!t || !n) return [];
		let r = sA(this.env, t), i = sA(this.env, n), [a, o] = r <= i ? [r, i] : [i, r], s = [];
		for (let e of this.env.columns.values()) {
			if (!e.visible) continue;
			let t = sA(this.env, e);
			(t <= a || t >= o) && s.push(t);
		}
		return s;
	}
	boxAt(e) {
		let t = this.createdBy.get(e.ast);
		if (t && t.p.id === e.to) return t;
		let n = this.destroyedBy.get(e.ast);
		if (this.env.mirror && n && (n.p.id === e.from || n.p.id === e.to)) return n;
	}
	lifecycle(e, t, n, r) {
		let { env: i, b: a } = this, { m: o } = i, s = i.columns.get(e.from), c = i.columns.get(e.to), l = a.y, u = (e) => l + o.half(e.height) + o.noteMargin.y, d = (e) => o.symbolWidth > 0 && EA.has(e.p.kind) ? o.half(o.symbolWidth) : o.half(e.width), f = (e, r) => {
			e.x < s.x ? a.insert(t.stopx - r, n, t.startx, u(e)) : a.insert(t.startx, n, t.stopx + r, u(e)), t.stopx += e.x < s.x ? r : -r;
		}, p = (e, r) => {
			e.x < c.x ? a.insert(t.startx - r, n, t.stopx, u(e)) : a.insert(t.stopx, n, t.startx + r, u(e)), t.startx += e.x < c.x ? r : -r;
		}, m = this.createdBy.get(e.ast), h = this.destroyedBy.get(e.ast);
		m && m.p.id === e.to ? (f(m, d(m) + o.createGap), m.top = r - o.half(m.height), a.bump(tj(i, m) - o.half(m.height))) : h && (h.p.id === e.from || h.p.id === e.to) && (i.mirror && (h.p.id === e.from ? p(h, d(h)) : f(h, d(h) + o.createGap)), h.stopy = r - o.half(h.height), a.bump(o.half(h.height)));
	}
	message(e) {
		let t = this.geometry.messages.get(e);
		if (!t) {
			this.unknown(e.ast, [e.from, e.to]);
			return;
		}
		let { m: n } = this.env, r = this.env.numbers.get(e), i = e.from === e.to, a = this.boxAt(e), o = t.label, s = r === void 0 ? void 0 : {
			value: r,
			x: this.numberX(e, t)
		}, c = s && o.lines.length > 0 ? n.numberRadius + n.numberLabelGap + o.height : 0, [l, u] = this.boundMessage(t, i, Math.max(a ? n.half(a.height) : 0, c));
		this.lifecycle(e, t, l, u);
		let d = {
			ast: e.ast,
			from: e.from,
			to: e.to,
			arrow: e.arrow,
			y: u,
			startX: t.startx,
			stopX: t.stopx,
			...o.lines.length > 0 ? { label: this.messageLabel(e, t, l, u, s?.x) } : {},
			...i ? { self: this.selfLoop(t, u) } : {},
			...s ? { number: s } : {},
			...e.central ? { central: e.central } : {}
		};
		if (this.messages.push(d), d.label) {
			let e = d.label;
			this.b.insert(e.x, e.y, e.x + e.width, e.y + e.height);
		}
		e.activation === `activate` ? this.activate(e.to, void 0, e.ast) : e.activation === `deactivate` && this.deactivate(e.from), (e.central === `to` || e.central === `both`) && this.activate(e.to, void 0, e.ast), (e.central === `from` || e.central === `both`) && this.activate(e.from, void 0, e.ast);
	}
	selfLoop(e, t) {
		let { m: n } = this.env;
		return this.env.rightAngles ? {
			right: e.startx + Math.max(n.half(n.width), n.half(e.label.width)),
			bottom: t + n.selfLoopSquareDrop
		} : {
			right: e.startx + n.selfLoopReach,
			bottom: t + n.selfLoopDrop
		};
	}
	numberX(e, t) {
		let n = e.from !== e.to && Tk.has(e.arrow) ? e.to : e.from, r = this.env.columns.get(n);
		return r ? sA(this.env, r) : t.fromBounds + this.env.m.lifelineHalf;
	}
	unknown(e, t) {
		let n = t.filter((e) => !this.env.columns.has(e));
		this.env.warn({
			code: `SEQUENCE_UNKNOWN_PARTICIPANT`,
			message: `Left out a statement that names an undeclared participant: ${n.join(`, `)}`,
			astIds: [e]
		});
	}
	note(e) {
		let t = this.geometry.notes.get(e);
		if (!t) {
			this.unknown(e.ast, e.participants);
			return;
		}
		let { b: n, env: r } = this, { m: i } = r;
		n.bump(i.boxMargin.y);
		let a = n.y, o = t.label.height + 2 * i.noteMargin.y, s = [t.startx, t.startx + t.width], c = lA(r, r.seq.noteAlign, s, t.label.width, i.noteMargin.x), { x: l, width: u } = this.noteClearOfBorders(t.startx, t.width, c, t.label.width);
		n.bump(o), n.insert(t.startx, a, t.startx + u, a + o), this.notes.push({
			ast: e.ast,
			placement: e.placement,
			participants: e.participants,
			x: t.startx,
			y: a,
			width: u,
			height: o,
			label: uA(t.label, l, a + i.half(o - t.label.height))
		});
	}
	noteClearOfBorders(e, t, n, r) {
		let i = e + t - 1, a = this.borders.filter((t) => t > e && t < i);
		if (a.length === 0) return {
			x: n,
			width: t
		};
		let o = this.env.m.noteMargin.x, s = (e) => a.every((t) => t < e - 1 || t > e + r);
		for (let a = 0; a <= t; a++) for (let c of [n - a, n + a]) if (c >= e + o && c + r <= i - o + 1 && s(c)) return {
			x: c,
			width: t
		};
		let c = Math.max(...a) + 2;
		return {
			x: c,
			width: Math.max(t, c + r + o - e)
		};
	}
	closeFrame(e, t, n) {
		let { b: r } = this;
		r.close();
		let i = e.startx === void 0 || e.stopx === void 0, [a, o] = i ? xA(this.env) : [e.startx, e.stopx], s = Math.max(o, a + t), c = e.starty, l = Math.max(e.stopy ?? r.y, r.y, n);
		return (i || s !== e.stopx || l !== e.stopy) && r.insert(a, c, s, l), r.bump(l - r.y), {
			x: a,
			y: c,
			width: s - a,
			height: l - c
		};
	}
	titleOf(e, t) {
		let n = this.geometry.reach.get(t);
		if (e === `` || !n) return;
		let { m: r } = this.env, i = r.cells ? 1 / 0 : Math.max(n.width - 2 * r.wrapPadding, r.labelBoxWidth);
		if (!this.env.measure(e, this.env.fonts.message, 1 / 0).lines.every((e) => e.every((e) => e.text.trim() === ``))) return this.env.measure(e, this.env.fonts.message, i, !1, (e) => `[${e}]`);
	}
	fragment(e) {
		let { b: t, env: n } = this, { m: r } = n, i = t.frames.length, a = (e) => e ? Math.max(e.height, r.labelBoxHeight) : 0;
		t.bump(r.boxMargin.y);
		let o = t.open(), s = this.titleOf(e.sections[0]?.label ?? ``, e);
		t.bump(r.boxMargin.y + r.boxTextMargin.y + a(s));
		let c = this.fragments.length;
		this.fragments.length++;
		let l = [];
		e.sections.forEach((n, i) => {
			if (i > 0) {
				t.bump(r.boxMargin.y + r.boxTextMargin.y);
				let i = this.titleOf(n.label, e);
				l.push({
					...n.ast === void 0 ? {} : { ast: n.ast },
					y: t.y,
					text: i
				}), t.bump(r.boxMargin.y + a(i));
			}
			this.statements(n.statements);
		});
		let u = n.measure(ej[e.fragment], n.fonts.message, 1 / 0), d = {
			width: Math.max(r.labelBoxWidth, u.width + 2 * r.boxTextMargin.x),
			height: Math.max(r.labelBoxHeight, u.height) + r.labelBoxExtra
		}, f = r.frameLabelSlack, p = r.cells ? r.labelBoxWidth : d.width, m = l.map((e) => e.text ? e.text.width + f : 0), h = Math.max(d.width, s ? s.width + p + f : 0, ...m), g = (e) => e + r.boxMargin.y + r.boxTextMargin.y, _ = Math.max(o.starty + d.height, s ? g(o.starty) + s.height : 0, ...l.map((e) => e.text ? g(e.y) + e.text.height : 0)), v = this.closeFrame(o, h, _), y = this.placeFrameLabels(v, p, s, l, g);
		this.fragments[c] = {
			ast: e.ast,
			kind: e.fragment,
			depth: i,
			...y.frame,
			tab: {
				x: y.frame.x,
				y: y.frame.y,
				...d,
				text: u
			},
			...y.title ? { title: y.title } : {},
			sections: y.sections
		};
	}
	placeFrameLabels(e, t, n, r, i) {
		let { m: a } = this.env, o = n ? this.placeFrameText(e, n, e.x + a.half(t) + a.half(e.width) - a.half(n.width), e.y, i) : void 0, s = r.map((t) => this.placeSectionLabel(e, t, i));
		return {
			frame: this.growFrameForLabels(e, [o, ...s.map((e) => e.label)]),
			...o ? { title: o } : {},
			sections: s
		};
	}
	placeFrameText(e, t, n, r, i) {
		return uA(t, this.inFrame(e, n, t.width), this.frameLabelY(t, r, i));
	}
	placeSectionLabel(e, t, n) {
		let { m: r } = this.env, i = t.text ? this.placeFrameText(e, t.text, e.x + r.half(e.width - t.text.width), t.y, n) : void 0;
		return {
			...t.ast === void 0 ? {} : { ast: t.ast },
			y: t.y,
			...i ? { label: i } : {}
		};
	}
	growFrameForLabels(e, t) {
		if (!this.env.m.cells || this.borders.length === 0) return e;
		let n = e.x, r = e.x + e.width;
		for (let i of t) i && (i.x < e.x + 1 && (n = Math.min(n, i.x - 2)), i.x + i.width > e.x + e.width && (r = Math.max(r, i.x + i.width + 1)));
		return n === e.x && r === e.x + e.width ? e : (this.b.insert(n, e.y, r, e.y + e.height), {
			...e,
			x: n,
			width: r - n
		});
	}
	frameLabelY(e, t, n) {
		let { m: r } = this.env, i = n(t);
		if (r.cells) return i;
		let a = e.baselines?.[0] ?? e.baseline;
		return Math.min(i, Math.max(t, i + r.half(r.boxTextMargin.y) - a));
	}
	inFrame(e, t, n) {
		return nj(this.borders, t, n, [e.x + 1, e.x + e.width]);
	}
	rect(e) {
		let { b: t } = this, { m: n } = this.env, r = t.frames.length;
		t.bump(n.boxMargin.y);
		let i = t.open();
		t.bump(n.boxMargin.y);
		let a = this.rects.length;
		this.rects.length++, this.statements(e.statements);
		let o = this.closeFrame(i, 0, i.starty);
		this.rects[a] = {
			ast: e.ast,
			color: e.color,
			depth: r,
			...o
		};
	}
};
function ij(e, t) {
	let n = uj(e, t);
	if (n.units !== `cell`) return n;
	let r = /* @__PURE__ */ new Map();
	for (let i = 0; i < aj; i++) {
		let i = cj(n);
		if (i.size === 0) break;
		for (let [e, t] of i) r.set(e, (r.get(e) ?? 0) + t);
		n = uj(e, t, void 0, r);
	}
	if (n.boxes.length === 0) return n;
	let i = lj(e, n);
	return i.size === 0 ? n : uj(e, t, i, r);
}
const aj = 2;
function oj(e) {
	let t = /* @__PURE__ */ new Map(), n = [];
	for (let r of e) {
		n.push(r.x, r.x + r.width - 1);
		for (let e of r.participants) t.set(e, r);
	}
	return {
		byParticipant: t,
		columns: n
	};
}
function sj(e, t, n, r, i, a) {
	let o = a.columns.filter((n) => n > e && n < t);
	if (o.length === 0) return t - e - 1;
	let s = i.get(n) ?? e, c = a.byParticipant.get(n), l = a.byParticipant.get(r), u = c && c !== l ? c.x + c.width - 1 : Math.max(e, ...o.filter((e) => e < s));
	return (l && l !== c ? l.x : t) - u - 1;
}
function cj(e) {
	let t = /* @__PURE__ */ new Map(), n = e.participants.map((e) => e.id), r = new Map(e.participants.map((e) => [e.id, e.lifeline.x])), i = oj(e.boxes);
	for (let a of e.messages) {
		if (!a.label || a.from === a.to) continue;
		let e = r.get(a.from), o = r.get(a.to);
		if (e === void 0 || o === void 0) continue;
		let [s, c, l] = e < o ? [
			e,
			o,
			a.to
		] : [
			o,
			e,
			a.from
		];
		if (a.label.x > s && a.label.x + a.label.width - 1 < c) continue;
		let u = n[n.indexOf(l) - 1];
		if (u === void 0) continue;
		let d = a.label.width + 4 - sj(s, c, u, l, r, i);
		d > 0 && t.set(u, Math.max(t.get(u) ?? 0, d));
	}
	return t;
}
function lj(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of t.boxes) {
		let i = new Set(r.participants), a = r.x + r.width - 1, o = r.x, s = a;
		for (let e of t.messages) {
			if (!e.self || !i.has(e.from)) continue;
			let t = e.label ? e.label.x + e.label.width - 1 : 0;
			s = Math.max(s, e.self.right + 2, t + 2);
		}
		for (let e of t.notes) e.participants.every((e) => i.has(e)) && (o = Math.min(o, e.x - 2), s = Math.max(s, e.x + e.width + 1));
		let c = e.boxes.find((e) => e.ast === r.ast);
		c && (o < r.x || s > a) && n.set(c, {
			left: r.x - o,
			right: s - a
		});
	}
	return n;
}
function uj(e, t, n, r) {
	let i = rA(t, e), a = {
		...i,
		columns: fA(e, i)
	}, { m: o } = a;
	_A(e, a);
	for (let [e, t] of r ?? []) {
		let n = a.columns.get(e);
		n && (n.margin += t);
	}
	let s = yA(e, a), c = new ak({
		x: o.boxMargin.x + o.frameMarginX,
		y: o.boxMargin.y
	}), l = vA(e, a);
	l.length > 0 && (c.bump(o.boxMargin.y), l.some((e) => e.label !== ``) && c.bump(s.labelHeight));
	let u = bA(e, a, s, c, n), d = [...a.columns.values()][0]?.height ?? o.height, f = [...a.columns.values()].filter((e) => e.visible && e.p.createdBy === void 0);
	c.bump(Math.max(d, ...f.map((e) => pj(a, e).labelY + o.half(e.label.height))));
	let p = 2 * o.boxMargin.x, m = o.cells ? u.flatMap((e) => [e.x - p, e.x + e.width + p - 1]) : [], h = new rj(a, TA(e.statements, a, m), c, m);
	h.statements(e.statements);
	let g = Math.max(c.y + 2 * o.boxMargin.y, ...h.activations.map((e) => e.y + e.height));
	a.mirror && (c.bump(g - c.y), c.bump(d + o.boxMargin.y));
	let _ = dj(a, g), v = mj(a, u, s, c);
	l.length > 0 && c.bump(o.boxMargin.y);
	let y = {
		units: t.units.id,
		participants: _,
		boxes: v,
		messages: h.messages,
		activations: h.activations,
		notes: h.notes,
		fragments: h.fragments,
		rects: h.rects
	}, b = hj(a, e.title, c), x = b ? {
		...y,
		title: b.label
	} : y;
	return {
		...x,
		bounds: _j(gj(a, c, b?.band ?? 0), x)
	};
}
function dj(e, t) {
	let { m: n } = e, r = [];
	for (let i of e.columns.values()) {
		if (!i.visible) continue;
		let a = i.stopy !== void 0, o = i.stopy ?? t, s = t;
		e.mirror ? s = o : a && (s = o + n.half(i.height)), r.push({
			id: i.p.id,
			ast: i.p.ast,
			kind: i.p.kind,
			label: i.label,
			x: i.x,
			width: i.width,
			height: i.height,
			...pj(e, i),
			top: i.top,
			...e.mirror ? { bottom: o } : {},
			lifeline: {
				x: sA(e, i),
				y1: i.top + tj(e, i),
				y2: s
			},
			created: i.p.createdBy !== void 0,
			destroyed: a
		});
	}
	return r;
}
const fj = /* @__PURE__ */ new Set([
	`actor`,
	`boundary`,
	`control`,
	`entity`,
	`database`
]);
function pj(e, t) {
	let { m: n } = e, r = n.glyphBand > 0;
	if (t.p.kind === `collections`) {
		let e = r ? n.stackOffset : 0;
		return {
			labelY: n.stackOffset + n.half(t.height - e),
			...r ? { stackInset: e } : {}
		};
	}
	if (!r) {
		let e = t.p.kind === `actor` && n.figureLabelHeight > 0 ? n.figureLabelHeight : t.height;
		return { labelY: (n.symbolLabelTop[t.p.kind] ?? 0) + n.half(e) };
	}
	if (!fj.has(t.p.kind)) return { labelY: n.half(t.height) };
	let i = t.label.height, a = {
		height: n.glyphBand,
		top: t.height - n.labelLifelineGap - i - n.glyphLabelGap,
		bottom: n.labelLifelineGap + n.glyphBand
	};
	return {
		labelY: t.height - n.labelLifelineGap - n.half(i),
		bottomLabelY: a.bottom + n.glyphLabelGap + n.half(i),
		band: a
	};
}
function mj(e, t, n, r) {
	let { m: i } = e;
	return t.map(({ box: e, x: t, width: a }) => {
		let o = r.y;
		r.insert(t, 0, t + a, o);
		let s = 2 * i.boxMargin.x, c = -i.half(i.boxMargin.y), l = n.labels.get(e), u = i.boxTextMargin.y + i.half(n.labelHeight);
		return {
			ast: e.ast,
			...e.color === void 0 ? {} : { color: e.color },
			participants: e.participants,
			x: t - s,
			y: c,
			width: a + 2 * s,
			height: o + i.boxMargin.y - c,
			...l && l.lines.length > 0 ? { label: uA(l, t + i.half(a - l.width), u - i.half(l.height)) } : {}
		};
	});
}
function hj(e, t, n) {
	if (t === void 0 || t === ``) return;
	let { m: r } = e, i = e.measure(t, e.fonts.title, 1 / 0), a = n.data.startx ?? 0, o = n.data.stopx ?? 0, s = (n.data.starty ?? 0) - r.diagramMarginY - r.titleBand;
	return {
		label: uA(i, a + r.half(o - a - i.width), s + r.half(r.titleBand - i.height)),
		band: r.titleBand
	};
}
function gj(e, t, n) {
	let { m: r } = e, i = t.data.startx ?? 0, a = t.data.stopx ?? 0, o = t.data.starty ?? 0, s = (t.data.stopy ?? 0) - o + 2 * r.diagramMarginY + n;
	return e.mirror && (s += r.bottomMarginAdj - r.boxMargin.y), e.order.length > 0 && (s += r.footerPadding), {
		x: i - r.diagramMarginX,
		y: o - r.diagramMarginY - n,
		width: a - i + 2 * r.diagramMarginX,
		height: s
	};
}
function _j(e, t) {
	let n = e.x, r = e.y, i = e.x + e.width, a = e.y + e.height, o = (e) => {
		e && (n = Math.min(n, e.x), r = Math.min(r, e.y), i = Math.max(i, e.x + e.width), a = Math.max(a, e.y + e.height));
	};
	for (let e of t.participants) {
		o({
			x: e.x,
			y: e.top,
			width: e.width,
			height: e.lifeline.y1 - e.top
		});
		let t = (t, n = e.labelY) => ({
			x: e.x,
			y: t + n - e.label.height / 2,
			width: e.width,
			height: e.label.height
		});
		o(t(e.top)), e.bottom !== void 0 && (o({
			x: e.x,
			y: e.bottom,
			width: e.width,
			height: e.height
		}), o(t(e.bottom, e.bottomLabelY))), o({
			x: e.lifeline.x,
			y: e.lifeline.y1,
			width: 0,
			height: e.lifeline.y2 - e.lifeline.y1
		});
	}
	for (let e of t.messages) {
		o(e.label);
		let t = Math.min(e.startX, e.stopX), n = Math.max(e.startX, e.stopX, e.self?.right ?? e.stopX);
		o({
			x: t,
			y: e.y,
			width: n - t,
			height: (e.self?.bottom ?? e.y) - e.y
		});
	}
	for (let e of [
		...t.boxes,
		...t.notes,
		...t.fragments,
		...t.rects,
		...t.activations
	]) o(e);
	for (let e of t.fragments) o(e.title);
	return o(t.title), {
		x: n,
		y: r,
		width: i - n,
		height: a - r
	};
}
const vj = {
	participant: {},
	actor: { form: `rounded` },
	database: { form: `caps` }
};
function yj(e) {
	return vj[e];
}
const bj = (e) => e === 3 ? `(` : `)`;
function xj(e, t, n, r) {
	let i = n.length - 1, [a, o] = i > 0 ? [fn(n[1], n[0]), fn(n[i - 1], n[i])] : [3, 1];
	xn(e, t, n, a, o, { dotted: r ? t.dotted : void 0 });
}
function Sj(e, t, n, r, i) {
	e.get(n, r) !== ` ` && e.draw(n, r, B(j(i, 1), t));
}
const Cj = (e, t, n) => {
	let r = [], i = t >= e ? 1 : -1;
	for (let a = e; a !== t + i; a += i) r.push({
		x: a,
		y: n
	});
	return r;
}, wj = (e, t, n) => {
	let r = [];
	for (let i = t; i <= n; i++) r.push({
		x: e,
		y: i
	});
	return r;
};
function Tj(e, t) {
	for (let n = t.y; n < t.y + t.height; n++) for (let r = t.x; r < t.x + t.width; r++) e.clear(r, n);
}
const Ej = {
	arrow: `arrow`,
	open: `open`,
	cross: `cross`,
	solidTop: `top`,
	stickTop: `top`,
	solidBottom: `bottom`,
	stickBottom: `bottom`
}, eM = (e) => e ? Ej[e] : void 0, tM = {
	top: {
		left: `↼`,
		right: `⇀`
	},
	bottom: {
		left: `↽`,
		right: `⇁`
	}
};
function nM(e, t, n) {
	let r = n === 3 ? `left` : `right`;
	switch (t) {
		case `arrow`: return ma(e.head, n);
		case `cross`: return e.cross;
		case `open`: return bj(n);
		case `top`:
		case `bottom`: return e.name === `unicode` ? tM[t][r] : ma(e.head, n);
	}
}
function rM(e, t, n, r, i, a = !1) {
	R(e, t, n, K(r, i)), e.ownership && ui(e.ownership.mark.bind(e.ownership), t, n, r.lines[i] ?? [], 1 / 0, { base: a ? v.Bold : 0 });
}
function iM(e, t, n = `center`, r = !1) {
	let { text: i } = t;
	i.lines.forEach((a, o) => {
		let s = K(i, o), c = t.width - P(s), l = t.x + Math.floor(c / 2);
		n === `left` ? l = t.x : n === `right` && (l = t.x + c), rM(e, l, t.y + o, i, o, r);
	});
}
function aM(e, t, n, r, i, a = !1) {
	t.lines.forEach((o, s) => {
		let c = K(t, s);
		rM(e, n + Math.floor((r - P(c)) / 2), i + s, t, s, a);
	});
}
function oM(e, t, n, r, i, a) {
	let o = 0;
	for (let s = n; s <= r; s++) if ((o = e.get(s, i) === t.solid.h ? o + 1 : 0) === a) return s - a + 1;
}
function sM(e, t, n, r, i, a) {
	t - 1 > i && e.set(t - 1, n, ` `);
	let o = R(e, t, n, r);
	o < a && e.set(o, n, ` `);
}
var cM = class {
	layout;
	glyphs;
	align;
	options;
	canvas;
	labels = [];
	columns;
	dx;
	dy;
	constructor(e, t, n, r) {
		this.layout = e, this.glyphs = t, this.align = n, this.options = r, this.canvas = new O(0, 0, r.styleCells), this.columns = new Map(e.participants.map((e) => [e.id, e])), this.dx = -e.bounds.x, this.dy = -e.bounds.y;
	}
	rect(e) {
		return {
			x: e.x + this.dx,
			y: e.y + this.dy,
			width: e.width,
			height: e.height
		};
	}
	at(e) {
		return {
			...e,
			x: e.x + this.dx,
			y: e.y + this.dy
		};
	}
	draw() {
		this.boxes(), this.highlights(), this.canvas.ownership && (this.canvas.ownership.owner = { role: `connector` }), this.lifelines(), this.canvas.ownership && (this.canvas.ownership.owner = { role: `border` }), this.fragments(), this.canvas.ownership && (this.canvas.ownership.owner = { role: `connector` }), this.activations();
		for (let e of this.layout.messages) this.message(e);
		this.canvas.ownership && (this.canvas.ownership.owner = { role: `border` }), this.notes(), this.participants();
		let { title: e } = this.layout;
		e && this.labels.push(() => iM(this.canvas, this.at(e)));
		for (let e of this.labels) e();
		return this.canvas;
	}
	highlights() {
		let e = this.canvas.ownership;
		if (e) for (let t of this.layout.rects) {
			if (!d(t.color)) continue;
			let n = this.rect(t);
			for (let r = n.y; r < n.y + n.height; r++) e.mark(n.x, r, n.width, {
				role: `fill`,
				style: { background: t.color }
			});
		}
	}
	boxes() {
		for (let e of this.layout.boxes) {
			let t = this.rect(e);
			if (this.canvas.ownership && N(this.canvas, e.color && d(e.color) ? S([`fill:` + e.color]) : void 0, t), F(this.canvas, this.glyphs, t), e.label) {
				let n = this.at(e.label), r = t.x + t.width - 1, i = K(n.text, 0), a = Math.max(t.x + 1, t.x + Math.floor((t.width - P(i)) / 2));
				this.labels.push(() => {
					sM(this.canvas, a, t.y, i, t.x, r), this.canvas.ownership && ui(this.canvas.ownership.mark.bind(this.canvas.ownership), a, t.y, n.text.lines[0] ?? []);
				});
				for (let e = 1; e < n.text.lines.length; e++) this.labels.push(() => rM(this.canvas, n.x, n.y + e, n.text, e));
			}
		}
	}
	lifelines() {
		let { canvas: e, glyphs: t } = this;
		for (let n of this.layout.participants) {
			let r = n.lifeline.x + this.dx;
			for (let i = n.lifeline.y1 + this.dy; i < n.lifeline.y2 + this.dy; i++) e.draw(r, i, t.dotted.v);
		}
	}
	activations() {
		let e = B(j(0, 2) | j(2, 2), this.glyphs);
		for (let t of this.layout.activations) {
			let n = t.x + t.width - 1 + this.dx;
			for (let r = t.y + this.dy; r <= t.y + t.height + this.dy; r++) {
				let t = this.canvas.get(n, r);
				(t === ` ` || t === this.glyphs.dotted.v || t === e) && this.canvas.set(n, r, e);
			}
		}
	}
	fragments() {
		let { canvas: e, glyphs: t } = this;
		for (let n of this.layout.fragments) {
			let r = {
				...this.rect(n),
				width: n.width + 1,
				height: n.height + 1
			};
			F(e, t, r);
			let i = r.x + r.width - 1;
			for (let a of n.sections) {
				let n = a.y + this.dy;
				if (r.width > 2 && xj(e, t, Cj(r.x + 1, i - 1, n), !0), Sj(e, t, r.x, n, 1), Sj(e, t, i, n, 3), a.label) {
					let t = this.at(a.label);
					this.labels.push(() => iM(e, t));
				}
			}
			let a = this.at(n.tab), o = K(a.text, 0);
			if (this.labels.push(() => {
				let n = (oM(e, t, r.x + 1, i - 1, r.y, P(o) + 2) ?? r.x + 1) + 1;
				sM(e, n, r.y, o, r.x, i), e.ownership?.mark(n, r.y, P(o), { role: `label` });
			}), n.title) {
				let t = this.at(n.title);
				this.labels.push(() => iM(e, t));
			}
		}
	}
	message(e) {
		if (e.self ? this.selfLoop(e, e.self) : this.line(e), e.label) {
			let t = this.at(e.label);
			this.labels.push(() => iM(this.canvas, t, this.align.message, this.options.weights?.message));
		}
	}
	selfLoop(e, t) {
		let { canvas: n, glyphs: r } = this, i = e.y + this.dy, a = e.startX + this.dx, o = eM(sk[e.arrow].end), s = eM(sk[e.arrow].start), c = t.right + this.dx, l = t.bottom + this.dy, u = (this.columns.get(e.from)?.lifeline.x ?? e.startX - 1) + this.dx, d = e.central ? u + 1 : a, f = [...Cj(d, c, i)];
		for (let e = i + 1; e <= l; e++) f.push({
			x: c,
			y: e
		});
		f.push(...Cj(c - 1, d, l)), xj(n, r, f, e.arrow.includes(`dotted`));
		let p = e.central === `from` || e.central === `both`, m = e.central === `to` || e.central === `both`;
		p ? n.set(u, i, r.circle) : Sj(n, r, d - 1, i, 1), m && n.set(u, l, r.circle), o && n.set(d, l, nM(r, o, 3)), s && n.set(d, i, nM(r, s, 3));
	}
	line(e) {
		let { canvas: t, glyphs: n } = this, r = e.y + this.dy, i = e.startX + this.dx, a = e.stopX + this.dx, o = e.arrow.includes(`dotted`), s = eM(sk[e.arrow].end), c = eM(sk[e.arrow].start), l = a >= i ? 1 : 3, u = l === 1 ? 1 : -1, d = this.columns.get(e.from), f = this.columns.get(e.to), p = e.central === `from` || e.central === `both`, m = e.central === `to` || e.central === `both`, h = p && d ? d.lifeline.x + this.dx + u : i;
		xj(t, n, Cj(h, a, r), o), p || Sj(t, n, h - u, r, l), s && t.set(a, r, nM(n, s, l)), c && t.set(h, r, nM(n, c, l === 1 ? 3 : 1)), p && d && t.set(d.lifeline.x + this.dx, r, n.circle), m && f && t.set(f.lifeline.x + this.dx, r, n.circle);
	}
	notes() {
		let { canvas: e, glyphs: t } = this;
		for (let n of this.layout.notes) {
			let r = this.rect(n);
			Tj(e, r), N(e, void 0, r), F(e, t, r);
			for (let n of this.layout.boxes) {
				let i = this.rect(n);
				for (let n of [i.x, i.x + i.width - 1]) n > r.x && n < r.x + r.width - 1 && xj(e, t, wj(n, r.y, r.y + r.height - 1), !1);
			}
			let i = this.at(n.label);
			this.labels.push(() => iM(e, i, this.align.note, this.options.weights?.note));
		}
	}
	participants() {
		let { canvas: e, glyphs: t } = this;
		for (let n of this.layout.participants) {
			let r = yj(n.kind) ?? {}, i = n.x + this.dx, a = n.lifeline.x + this.dx, o = (o, s) => {
				let c = {
					x: i,
					y: o,
					width: n.width,
					height: n.height
				};
				Tj(e, c), N(e, void 0, c), F(e, t, c, r);
				let l = s === 2 ? o + n.height - 1 : o, u = s === 2 ? l + 1 : l - 1;
				e.get(a, u) !== ` ` && e.draw(a, l, B(j(s, 1), t));
				let d = n.label.lines.length;
				aM(e, n.label, i, n.width, o + n.labelY - Math.floor(d / 2), this.options.weights?.actor);
			};
			o(n.top + this.dy, 2), n.bottom !== void 0 && o(n.bottom + this.dy, 0);
		}
	}
};
function lM(e, t, n = {}) {
	let r = new cM(e, t, {
		message: n.messageAlign ?? `center`,
		note: n.noteAlign ?? `center`
	}, n).draw(), i = mo(r), a = n.title, o = i.text === `` ? [] : i.text.split(`
`), s = [], c = a?.trim();
	if (c) {
		let e = Math.max(0, ...o.map(P)), t = new O();
		R(t, Math.max(0, Math.floor((e - P(c)) / 2)), 0, c), s.push(...t.toString().split(`
`), ``), o.unshift(...s);
	}
	return r.ownership?.finish(i.left, i.top, s), o.join(`
`);
}
const uM = {
	style: `colours (box colours, rect highlighting)`,
	emphasis: `support for some inline label styles`,
	link: `actor menus (links, properties, details)`,
	accessibility: `accTitle and accDescr`
};
function dM(e, t) {
	for (let n of e) if (n.kind === `rect`) t.push(n.ast), dM(n.statements, t);
	else if (n.kind === `fragment`) for (let e of n.sections) dM(e.statements, t);
}
const fM = {
	style: [],
	emphasis: [],
	link: [
		`Links`,
		`Link`,
		`Properties`,
		`Details`
	],
	accessibility: [`AccTitle`, `AccDescr`]
};
function pM(e, t) {
	if (e) {
		if (!fM.link.includes(e.type) || `menu` in e && e.menu) {
			let n = t.get(e.type);
			n ? n.push(e.id) : t.set(e.type, [e.id]);
		}
		for (let n of e.children ?? []) pM(n, t);
	}
}
const mM = [
	`actorFontWeight`,
	`messageFontWeight`,
	`noteFontWeight`
], hM = (e) => e === `bold` || e === `bolder` || Number(e) >= 600;
function gM(e, t) {
	let n = (e) => ci(e, t), r = [];
	for (let t of e.participants) n(t.label) && r.push(t.ast);
	for (let t of e.messages) n(t.label?.text) && r.push(t.ast);
	for (let t of e.notes) n(t.label.text) && r.push(t.ast);
	for (let t of e.fragments) (n(t.title?.text) || t.sections.some((e) => n(e.label?.text))) && r.push(t.ast);
	for (let t of e.boxes) n(t.label?.text) && r.push(t.ast);
	return r;
}
function _M(e, t, n) {
	let r = gM(e, !!t.styled);
	return ci(e.title?.text, !!t.styled) ? (n && r.push(n), r) : r.length || !t.styled && mM.some((e) => hM(t.config[e])) ? r : void 0;
}
const vM = (e) => e !== void 0 && Object.keys(e).length > 0;
function yM(e, t, n) {
	let r = new Set(t.participants.map((e) => e.id)), { ast: i } = n, a = {
		style: void 0,
		emphasis: void 0,
		link: void 0,
		accessibility: void 0
	}, o = (e, t) => {
		(a[e] ??= []).push(...t);
	}, s = function(e, t, n) {
		let r = e.boxes.filter((e) => e.color !== void 0 && (!n || !d(e.color))).map((e) => e.ast), i = [];
		return n ? i.push(...t.rects.filter((e) => e.color && !d(e.color)).map((e) => e.ast)) : dM(e.statements, i), [...r, ...i];
	}(e, t, !!n.styled);
	s.length && o(`style`, s);
	let c = e.participants.filter((e) => r.has(e.id) && (vM(e.links) || vM(e.properties)));
	c.length > 0 && o(`link`, c.map((e) => e.ast));
	let l = /* @__PURE__ */ new Map();
	pM(i, l);
	let u = _M(t, n, l.get(`Title`)?.at(-1));
	u && o(`emphasis`, u), (e.accTitle.trim() !== `` || e.accDescr.trim() !== ``) && o(`accessibility`, []);
	for (let e of Object.keys(fM)) {
		let t = fM[e].flatMap((e) => l.get(e) ?? []);
		t.length > 0 && o(e, t);
	}
	let f = [];
	for (let e of Object.keys(uM)) {
		let t = a[e];
		t && f.push(it(e, [...new Set(t)], uM[e]));
	}
	let p = [], m = [];
	for (let t of e.participants) r.has(t.id) && !yj(t.kind) && (p.includes(t.kind) || p.push(t.kind), m.push(t.ast));
	let h = t.messages.filter((e) => /_(?:top|bottom)/u.test(e.arrow)).map((e) => e.ast);
	return n.charset === `ascii` && h.length > 0 && (p.push(`half-arrowhead`), m.push(...h)), p.length > 0 && f.push({
		code: `ASCII_SHAPE`,
		shapes: p,
		astIds: m,
		message: `Text output draws these as plain boxes or full heads: ${p.join(`, `)}.`
	}), f;
}
var bM = e({
	ascii: () => SM,
	layoutAscii: () => xM
});
function xM(e, t) {
	let { padding: n } = M(t.config);
	return ij(e, {
		...t,
		measurer: ft,
		units: y(n)
	});
}
function SM(e, t, n) {
	let r = t.units === `cell` ? t : xM(e, n), i = V(n.config), a = n.config.sequence ?? {}, o = yM(e, r, {
		ast: n.ast,
		charset: i.name,
		config: a,
		styled: !!n.styleCells
	});
	for (let e of o) n.warn(e);
	let s = n.config.sequence ?? {}, c = (e) => e === `left` || e === `center` || e === `right` ? e : void 0;
	return lM(r, i, {
		...n.styleCells && {
			styleCells: n.styleCells,
			weights: {
				actor: hM(s.actorFontWeight),
				message: hM(s.messageFontWeight),
				note: hM(s.noteFontWeight)
			}
		},
		...r.title || n.title === void 0 ? {} : { title: n.title },
		...c(s.messageAlign) ? { messageAlign: c(s.messageAlign) } : {},
		...c(s.noteAlign) ? { noteAlign: c(s.noteAlign) } : {}
	});
}
function CM(e, t, n) {
	let r = {
		x: e.x - t.x,
		y: e.y - t.y
	}, i = uo(r, n);
	return {
		...e,
		x: e.x - i * r.x,
		y: e.y - i * r.y
	};
}
const wM = (e, t) => [[
	-e / 2,
	-t / 2,
	e / 2,
	-t / 2,
	e / 2,
	t / 2,
	-e / 2,
	t / 2
]];
function TM(e, t, n) {
	let r = !1, i = /* @__PURE__ */ new Map(), a = (t) => {
		let r = e.nodes.get(t), i = r && n(t, r);
		return r && i ? {
			at: r,
			polygons: i
		} : void 0;
	};
	for (let [n, o] of e.edges) {
		let e = t.get(n), [s, c] = [e && a(e.source), e && a(e.target)];
		if (!s && !c) {
			i.set(n, o);
			continue;
		}
		r = !0;
		let l = [...o.points];
		s && (l[0] = CM(l[0], s.at, s.polygons)), c && (l[l.length - 1] = CM(l.at(-1), c.at, c.polygons)), i.set(n, {
			...o,
			points: l
		});
	}
	return r ? {
		...e,
		edges: i
	} : e;
}
const EM = (e) => [nr(0, 0, e.w / 2, e.w / 2)], eN = (e, t) => {
	let n = [
		0,
		-e.w / 2,
		e.w / 2,
		0,
		0,
		e.w / 2,
		-e.w / 2,
		0
	];
	return [t > 0 ? la(n, t) : n];
}, tN = (e) => wM(e.w, e.h), nN = {
	start: EM,
	end: EM,
	choice: eN,
	fork: tN,
	join: tN
};
function rN(e, t, n, r = 0) {
	return TM(e, n, (e, n) => {
		let i = t.get(e), a = i && hr({
			width: i.w,
			height: i.h
		}, n);
		if (!a) return;
		let o = i.shape === `choice` && r > 0;
		return a.dx !== 0 || a.dy !== 0 || o ? nN[i.shape]?.(i, r) : void 0;
	});
}
const iN = {
	useMaxWidth: !0,
	theme: `default`,
	layout: `layered`,
	markdownAlwaysOn: !0,
	wrappingWidth: 120,
	minNodeWidth: 120,
	titleTopMargin: 25,
	dividerMargin: 10,
	sizeUnit: 5,
	padding: 8,
	textHeight: 10,
	titleShift: -15,
	noteMargin: 10,
	forkWidth: 70,
	forkHeight: 7,
	miniPadding: 2,
	fontSizeFactor: 5.02,
	fontSize: 24,
	labelHeight: 16,
	edgeLengthFactor: `20`,
	compositTitleSize: 35,
	radius: 5
}, aN = Object.freeze({
	statePad: Object.freeze({
		x: 8,
		y: 8
	}),
	descGap: 8,
	pseudo: 14,
	choice: 28,
	bar: Object.freeze({
		long: 70,
		short: 10
	}),
	notePad: Object.freeze({
		x: 15,
		y: 15
	})
}), oN = Object.freeze({
	statePad: Object.freeze({
		x: 1,
		y: 0
	}),
	descGap: 1,
	pseudo: 3,
	choice: 3,
	bar: Object.freeze({
		long: 9,
		short: 1
	}),
	notePad: Object.freeze({
		x: 1,
		y: 0
	})
});
function sN(e) {
	return e.id === `cell` ? oN : aN;
}
const cN = (e, t) => e.markdown?.includes(t) ? {
	text: e.descriptions[t],
	markdown: !0
} : { text: e.descriptions[t] ?? `` }, lN = (e) => e.descriptions.length === 2 ? cN(e, 1) : { text: e.descriptions.slice(1).join(`
`) }, uN = (e) => e.descriptions.length === 1 ? cN(e, 0) : { text: e.id };
function dN(e, t) {
	let n = t.units ?? D, r = n.builder, i = t.config.state ?? {}, a = Et(`state`, `STATE_CONFIG_IGNORED`, i, iN, (e) => t.warn(e)), o = {
		units: n,
		sm: sN(n),
		cells: n.id === `cell`,
		titleAt: n.id === `cell` ? () => void 0 : mr(t.config, {
			type: `state`,
			bottom: !1
		}, (e) => t.warn(e)),
		font: {
			family: t.theme.value(`fontFamily`),
			size: t.theme.number(`fontSize`),
			weight: 400
		},
		wrap: T(n, a(`wrappingWidth`) ?? iN.wrappingWidth, `x`),
		minWidth: T(n, a(`minNodeWidth`) ?? iN.minNodeWidth, `x`),
		label: (e, r, i, a = `node`, s) => {
			let { text: c, markdown: l } = typeof e == `string` ? { text: e } : e, u = l ? c.trim().slice(1, -1) : c, d = W(u, { markdown: l === !0 }, t), [f, p] = io(r, o.font);
			return E(d.text, f, i, t.measurer, {
				...d,
				style: p,
				inline: t.inline,
				keepWords: n.id !== `cell`,
				role: a,
				minWidth: s
			});
		},
		styleOf: Sa(new Map(e.classes.map((e) => [e.id, e.styles])), (e) => t.warn(e)),
		embed: t.embed,
		embedText: t.embedText,
		typeLabel: (e) => E(vf(e), {
			...o.font,
			size: 10
		}, 1 / 0, t.measurer),
		foldedType: t.foldedType
	}, { regionsOf: s, groupAst: c, groupDir: l, parentOf: u, flowOf: d, depthOf: f, notes: p, transitions: m } = fN(e), h = /* @__PURE__ */ new Map(), g = [], _ = [], v = o.label(``, o.styleOf([]), 0);
	for (let t of e.states) {
		let e = o.styleOf(t.classes, t.styles);
		if (t.kind === `composite`) {
			let n = {
				id: t.id,
				ast: t.ast,
				region: !1,
				label: o.label(uN(t), e, 1 / 0, `group`),
				parent: u(t.id),
				depth: f(t.id),
				flow: d(t.id),
				style: e,
				state: t
			};
			_.push(n), h.set(t.id, n);
			for (let n of s.get(t.id) ?? []) {
				let r = {
					id: n,
					ast: c.get(n),
					region: !0,
					label: v,
					parent: t.id,
					depth: f(n),
					flow: d(n),
					style: e
				};
				_.push(r), h.set(n, r);
			}
			continue;
		}
		let n = u(t.id), r = _N(t, e, n, d(n), o);
		g.push(r), h.set(t.id, r);
	}
	for (let { note: e } of p) {
		let t = u(e.ast), n = o.styleOf([]), i = o.label(e.text, n, r.wrapWidth), a = {
			id: e.ast,
			ast: e.ast,
			shape: `note`,
			label: i,
			...pN(i, o.sm.notePad, o),
			parent: t,
			flow: d(t),
			style: n,
			note: e
		};
		g.push(a), h.set(a.id, a);
	}
	_.sort((e, t) => e.depth - t.depth);
	let y = [...m.map((e) => ({
		id: e.id,
		ast: e.ast,
		source: e.from,
		target: e.to,
		label: o.label(e.label, o.styleOf([]), r.edgeWrap, `edge`),
		note: !1,
		transition: e
	})), ...p.map((e) => ({
		id: e.id,
		ast: e.note.ast,
		source: e.from,
		target: e.to,
		label: v,
		note: !0
	}))], b = an(t.config.curve, `rounded`, (e) => t.warn(e))(i.curve);
	return {
		graph: So(vN(e, {
			nodes: g,
			groups: _,
			edges: y,
			curve: b
		}, s, l, o, a), t.config, (e) => t.warn(e)),
		curve: b,
		nodes: g,
		groups: _,
		edges: y,
		views: h,
		regions: s
	};
}
function fN(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
	for (let t of e.states) t.kind === `composite` && (n.set(t.id, t.parent), r.set(t.id, t.dir ?? `TB`), i.set(t.id, t.ast));
	for (let a of e.regions) {
		if (!n.has(a.parent)) continue;
		n.set(a.id, a.parent), r.set(a.id, a.dir), i.set(a.id, a.ast);
		let e = t.get(a.parent);
		e || t.set(a.parent, e = []), e.push(a.id);
	}
	let a = (e) => e !== void 0 && n.has(e) ? e : void 0, o = /* @__PURE__ */ new Map();
	for (let t of e.states) t.kind !== `composite` && o.set(t.id, a(t.parent));
	let s = (e) => n.has(e) ? a(n.get(e)) : o.get(e), c = (e) => n.has(e) || o.has(e), l = [];
	for (let t of e.notes) {
		if (!c(t.target)) continue;
		o.set(t.ast, s(t.target));
		let [e, n] = t.side === `left` ? [t.ast, t.target] : [t.target, t.ast];
		l.push({
			note: t,
			id: `${e}-${n}`,
			from: e,
			to: n
		});
	}
	let u = e.transitions.filter((e) => c(e.from) && c(e.to)), d = (e) => {
		let t = /* @__PURE__ */ new Set();
		for (let n = s(e); n !== void 0 && !t.has(n); n = s(n)) t.add(n);
		return t;
	}, f = /* @__PURE__ */ new Set();
	for (let [e, t] of [...u.map((e) => [e.from, e.to]), ...l.map((e) => [e.from, e.to])]) {
		if (e === t) continue;
		let n = d(e), r = d(t);
		for (let e of n) r.has(e) || f.add(e);
		for (let e of r) n.has(e) || f.add(e);
	}
	let p = /* @__PURE__ */ new Map(), m = (t) => {
		let n = p.get(t);
		if (n) return n;
		let i = e.direction;
		if (t !== void 0) {
			let e = r.get(t);
			i = e && !f.has(t) ? e : m(s(t));
		}
		return p.set(t, i), i;
	};
	return {
		regionsOf: t,
		groupAst: i,
		groupDir: r,
		parentOf: s,
		flowOf: m,
		depthOf: (e) => d(e).size,
		notes: l,
		transitions: u
	};
}
function pN(e, t, n, r = 0) {
	return n.cells ? {
		w: e.width + 2 * (t.x + 1),
		h: e.lines.length + 2 * (t.y + 1)
	} : {
		w: Math.max(e.width, r) + 2 * t.x,
		h: e.height + 2 * t.y
	};
}
function mN(e, t, n, r) {
	let i = r.label(t.title || t.id, n, 1 / 0), a = r.foldedType?.(t.id) ?? ``, o = {
		type: a,
		label: r.typeLabel(a)
	}, s = r.units.builder.nodePad, { width: c, height: l } = r.cells ? xf({
		width: i.width,
		rows: i.lines.length
	}, o.label, s) : bf(i, o.label, a.length);
	return {
		...e,
		shape: `embed`,
		block: `folded`,
		label: i,
		fold: o,
		w: c,
		h: l
	};
}
const hN = (e) => e.cells || e.minWidth <= 0 ? void 0 : e.minWidth;
function gN(e, t, n, r) {
	if (t.folded) return mN(e, t, n, r);
	let i = r.label(t.title ?? ``, n, 1 / 0);
	if (r.cells) {
		let n = r.embedText?.(t.id), a = rp(n ?? {
			text: ``,
			columns: 0,
			rows: 0
		}, {
			width: i.width,
			rows: i.lines.length
		}, r.units.builder.nodePad);
		return {
			...e,
			shape: `embed`,
			block: `embed`,
			label: i,
			...a,
			...n && { embedText: n }
		};
	}
	let a = r.embed?.(t.id) ?? null, { width: o, height: s } = tp(a, i);
	return {
		...e,
		shape: `embed`,
		block: `embed`,
		label: i,
		embed: a,
		w: o,
		h: s
	};
}
function _N(e, t, n, r, i) {
	let a = {
		id: e.id,
		ast: e.ast,
		parent: n,
		flow: r,
		style: t,
		state: e
	}, { sm: o } = i;
	if (i.cells && (e.kind === `choice` || e.kind === `fork` || e.kind === `join`)) {
		let n = i.label(`${e.kind} ${e.id}`, t, i.wrap);
		return {
			...a,
			shape: e.kind,
			label: n,
			...pN(n, o.statePad, i, 0)
		};
	}
	switch (e.kind) {
		case `start`:
		case `end`: return {
			...a,
			shape: e.kind,
			label: i.label(``, t, 0),
			w: o.pseudo,
			h: o.pseudo
		};
		case `choice`: return {
			...a,
			shape: `choice`,
			label: i.label(``, t, 0),
			w: o.choice,
			h: o.choice
		};
		case `fork`:
		case `join`: {
			let [n, s] = ha(r) ? [o.bar.short, o.bar.long] : [o.bar.long, o.bar.short];
			return {
				...a,
				shape: e.kind,
				label: i.label(``, t, 0),
				w: n,
				h: s
			};
		}
		case `embed`: return gN(a, e, t, i);
	}
	if (e.descriptions.length > 1) {
		let n = i.label(cN(e, 0), t, 1 / 0), r = i.label(lN(e), t, 1 / 0), s = pN(n.width > r.width ? n : r, o.statePad, i, i.cells ? 0 : i.minWidth), c = (i.cells ? n.lines.length + r.lines.length : n.height + r.height) + o.descGap + (i.cells ? 2 * (o.statePad.y + 1) : 2 * o.statePad.y);
		return {
			...a,
			shape: `described`,
			label: n,
			rows: r,
			w: s.w,
			h: c
		};
	}
	let s = hN(i), c = i.label(uN(e), t, i.wrap, `node`, s);
	return {
		...a,
		shape: `state`,
		label: c,
		...pN(c, o.statePad, i, s)
	};
}
function vN(e, { nodes: t, groups: n, edges: r, curve: i }, a, o, s, c) {
	let { units: l } = s, u = l.builder, d = dr(l, e.direction, c), f = /* @__PURE__ */ new Set();
	for (let e of [...t, ...n.filter((e) => !e.region)]) e.parent !== void 0 && a.has(e.parent) && f.add(e.parent);
	let p = /* @__PURE__ */ new Map();
	for (let t of e.states) {
		p.set(t.id, p.size);
		for (let e of a.get(t.id) ?? []) p.set(e, p.size);
	}
	let m = {
		direction: e.direction,
		nodes: t.map((e) => {
			let t = Er(e, e.shape === `start` || e.shape === `end` || e.shape === `choice` ? 0 : void 0), n = p.get(e.id);
			return n !== void 0 && (t.order = n), t;
		}),
		groups: n.map((e) => {
			let t = yN(e, a, f, u, l.grid !== void 0), n = so({
				id: e.id,
				padding: t
			}, e.label, s.titleAt);
			e.parent !== void 0 && (n.parent = e.parent);
			let r = p.get(e.id);
			r !== void 0 && (n.order = r);
			let i = o.get(e.id);
			return i && (n.direction = i), n;
		}),
		edges: r.map((e) => Tr(u, e.id, e.source, e.target, e.label)),
		...d,
		diagramPadding: u.diagramPadding,
		routing: l.grid === void 0 ? on(i) : `stepped`,
		headRoom: u.headRoom,
		metrics: l.engine
	};
	return l.grid !== void 0 && (m.grid = l.grid), m;
}
function yN(e, t, n, r, i) {
	let a = !e.region && t.has(e.id) && !n.has(e.id), o = r.titlePad / 2, s = i ? r.titlePad : o + o / 2 + (a ? 0 : r.groupPad), c = e.label.height > 0 ? s : r.groupPad;
	return a ? {
		top: c,
		right: 0,
		bottom: 0,
		left: 0
	} : {
		top: c,
		right: r.groupPad,
		bottom: r.groupPad,
		left: r.groupPad
	};
}
function bN(e, t) {
	let n = dN(e, t), r = new Map(n.nodes.map((e) => [e.id, e])), i = new Map(n.edges.map((e) => [e.id, e])), a = (t.layout ?? oe)(n.graph), o = t.units?.grid === void 0 ? rN(a, r, i, t.theme.number(`stateChoiceRadius`)) : a, s = new Map(o.groups), c = t.units ?? D;
	c.grid === void 0 && SN(n, s, c.builder);
	let l = TN(n, s);
	return {
		...o,
		groups: s,
		dividers: l,
		state: n
	};
}
function xN(e, t, n) {
	if (t.state && t.dividers) return t;
	let r = t.state ?? dN(e, {
		...n,
		warn: () => void 0
	});
	if (t.dividers) return {
		...t,
		dividers: t.dividers,
		state: r
	};
	let i = new Map(t.groups), a = TN(r, i);
	return {
		...t,
		groups: i,
		dividers: a,
		state: r
	};
}
function SN(e, t, { titlePad: n, groupPad: r }) {
	for (let i of e.graph.groups) {
		let e = t.get(i.id);
		if (!i.title || !e) continue;
		let a = e.y - e.height / 2 + n / 2 + i.title.height / 2, o = Math.max(0, e.width / 2 - r - i.title.width / 2), s = Math.max(e.x - o, Math.min(e.x + o, e.title.x));
		t.set(i.id, {
			...e,
			title: {
				x: s,
				y: a
			}
		});
	}
}
const CN = (e, t) => t === `x` ? {
	lo: e.x - e.width / 2,
	hi: e.x + e.width / 2
} : {
	lo: e.y - e.height / 2,
	hi: e.y + e.height / 2
};
function wN(e, t) {
	let n = e.map((e) => CN(e, t)).sort((e, t) => e.lo - t.lo);
	for (let e = 1; e < n.length; e++) if (n[e].lo < n[e - 1].hi - 1e-6) return !1;
	return !0;
}
function TN(e, t) {
	let n = [], r = new Map(e.graph.groups.map((e) => [e.id, {
		...e.padding,
		top: e.padding.top + (e.title?.height ?? 0)
	}]));
	for (let [i, a] of e.regions) {
		let o = t.get(i), s = a.map((e) => t.get(e));
		if (!o || s.some((e) => !e)) continue;
		let c = r.get(i), l = {
			x: {
				lo: o.x - o.width / 2 + c.left,
				hi: o.x + o.width / 2 - c.right
			},
			y: {
				lo: o.y - o.height / 2 + c.top,
				hi: o.y + o.height / 2 - c.bottom
			}
		}, u = s, d = e.views.get(i), f = d && (d.flow === `LR` || d.flow === `RL`) ? [`y`, `x`] : [`x`, `y`], p = u.length === 1 ? void 0 : f.find((e) => wN(u, e));
		if (u.length > 1 && !p) continue;
		let m = p ? [p === `x` ? `y` : `x`] : [`x`, `y`];
		if (a.forEach((e, n) => {
			let r = { ...u[n] };
			for (let e of m) {
				let { lo: t, hi: n } = l[e];
				e === `x` ? (r.x = (t + n) / 2, r.width = n - t) : (r.y = (t + n) / 2, r.height = n - t);
			}
			t.set(e, r);
		}), !p) continue;
		let h = p === `x` ? `y` : `x`, g = a.map((e) => CN(t.get(e), p)).sort((e, t) => e.lo - t.lo);
		for (let e = 1; e < g.length; e++) {
			let t = (g[e - 1].hi + g[e].lo) / 2, { lo: r, hi: a } = l[h];
			n.push(p === `x` ? {
				composite: i,
				x1: t,
				y1: r,
				x2: t,
				y2: a
			} : {
				composite: i,
				x1: r,
				y1: t,
				x2: a,
				y2: t
			});
		}
	}
	return n;
}
function EN(e, t, n) {
	let r = ai(t);
	if (!n) return r;
	let i = new Map([...e.groups, ...e.nodes].flatMap((e) => [[e.label, e.style], ...`rows` in e && e.rows ? [[e.rows, e.style]] : []]));
	return (e, t, n, a, o, s = i.get(t)) => {
		r(e, t, n, a, o, s), wr(e, t, n, a, o, { style: s });
	};
}
function eP(e, t, n, r, i) {
	if (n.block === `folded`) return l0(e, t, n, r, i);
	if (n.embedText) return c0(e, t, n, r, i);
	if (n.shape === `note` ? vn(e, t.dotted, r) : F(e, t, r), n.shape === `start` || n.shape === `end`) {
		let i = n.shape === `start` ? [`●`, `*`] : [`◎`, `@`];
		L(e, r.x + Math.floor(r.width / 2), r.y + Math.floor(r.height / 2), i[+(t.name === `ascii`)], U(`label`, n.style));
	} else if (n.rows) {
		let a = r.y + Math.floor((r.height - n.label.lines.length - 1 - n.rows.lines.length) / 2);
		i(e, n.label, r.x + 1, a, r.width - 2);
		let o = a + n.label.lines.length;
		wn(e, t, r, o), i(e, n.rows, r.x + 1, o + 1, r.width - 2);
	} else wo(e, n.label, r, i);
}
function tP(e, t, n, r, i) {
	for (let a of n.nodes) {
		let n = r.nodes.get(a.id);
		if (!n) continue;
		let o = pt(n);
		N(e, a.style, o), eP(e, t, a, o, i);
	}
}
const nP = (e) => En({
	style: `state styles`,
	emphasis: `label formatting`,
	link: `click actions and tooltips`,
	accessibility: `accTitle and accDescr`
}, {
	accessibility: [`AccTitle`, `AccDescr`],
	style: e ? [] : [
		`ClassDef`,
		`Style`,
		`Class`
	]
});
function rP(e, t) {
	return ci(e.label, t) || `rows` in e && ci(e.rows, t);
}
function iP(e, t, n) {
	let r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = [...e.groups, ...e.nodes].filter((e) => !(`region` in e && e.region)), o = new Set(a.flatMap((e) => e.state?.classes ?? []));
	for (let e of a) {
		if (t ? vi(e.style, !1) : wa(e.style)) {
			n.add(`style`, e.ast), r.add(e.id);
			for (let t of e.state?.classes ?? []) i.add(t);
		}
		rP(e, t) && n.add(`emphasis`, e.ast);
	}
	return {
		classes: i,
		names: r,
		applied: o
	};
}
function aP(e, { classes: t, names: n, applied: r }, i) {
	function a(e) {
		let o = e.refs ?? [];
		e.type === `ClassDef` && o.some((e) => !r.has(e)) && i.add(`style`, e.id);
		let s = e.type === `ClassDef` ? t : n;
		[
			`ClassDef`,
			`Class`,
			`Style`
		].includes(e.type) && o.some((e) => s.has(e)) && i.add(`style`, e.id), e.children?.forEach(a);
	}
	a(e);
}
function oP(e, t, n) {
	let r = !!n.styleCells, i = nP(r), a = iP(t, r, i);
	for (let e of t.edges) ci(e.label, r) && i.add(`emphasis`, e.ast);
	for (let t of e.links) i.add(`link`, t.ast);
	return n.ast && r && aP(n.ast, a, i), i.warnings(n.ast);
}
var sP = e({ ascii: () => pP });
function cP({ canvas: e, glyphs: t, layout: n }) {
	for (let r of n.dividers) {
		let i = n.groups.get(r.composite);
		if (!i) continue;
		let a = pt(i);
		if (r.x1 === r.x2) {
			let n = Math.max(a.y + 1, Math.round(r.y1)), i = Math.min(a.y + a.height - 2, Math.round(r.y2));
			for (let a = n; a <= i; a++) e.draw(Math.round(r.x1), a, t.dotted.v);
		} else {
			let n = Math.max(a.x + 1, Math.round(r.x1)), i = Math.min(a.x + a.width - 2, Math.round(r.x2));
			for (let a = n; a <= i; a++) e.draw(a, Math.round(r.y1), t.dotted.h);
		}
	}
}
function lP({ canvas: e, glyphs: t, layout: n, write: r }) {
	let { state: i } = n, a = [];
	for (let o of i.groups) {
		if (o.region) continue;
		let i = n.groups.get(o.id);
		i && N(e, o.style, pt(i)), a.push(...yn(e, t, [o], n, r));
	}
	return a;
}
function uP(e) {
	let t = new Map(e.groups), n = new Map(e.state.groups.map((e) => [e.id, e.label]));
	for (let r of e.state.edges) {
		let i = t.get(r.source), a = e.edges.get(r.id), o = a?.points[0], s = n.get(r.source);
		if (!i || !s || !o || a.ports.source !== `top`) continue;
		let c = pt({
			...i.title,
			width: s.width,
			height: s.height
		});
		c.y === Math.round(o.y) + 1 && o.x >= c.x && o.x < c.x + c.width && t.set(r.source, {
			...i,
			title: {
				x: i.title.x,
				y: i.title.y + 1
			}
		});
	}
	return {
		...e,
		groups: t
	};
}
function dP(e, t) {
	let { state: n } = e, r = new Map(e.groups);
	for (let e of n.regions.values()) for (let t of e) r.delete(t);
	let { routes: i, unresolved: a } = ra(n.graph, {
		...e,
		groups: r
	}), o = at(a, `state transitions`);
	return o && t.warn(o), i;
}
function fP({ canvas: e, glyphs: t, layout: n }, r) {
	let { state: i } = n, a = e.ownership, o = [];
	a && (a.owner = { role: `connector` });
	for (let a of i.edges) {
		let i = n.edges.get(a.id), s = mt(r.get(a.id) ?? []);
		if (!i || !s.length) continue;
		let c = {
			at: a.source,
			cell: s[0],
			into: k[i.ports.source]
		}, l = {
			at: a.target,
			cell: s[s.length - 1],
			into: k[i.ports.target]
		};
		xn(e, t, s, c.into, l.into, a.note ? { dotted: t.dotted } : {}), o.push(c), a.note ? o.push(l) : e.set(l.cell.x, l.cell.y, ma(t.head, pi(n, l) ? hi(l.into) : l.into));
	}
	return o;
}
function pP(e, t, n) {
	let r = uP(xN(e, t, n)), { state: i } = r, a = new O(0, 0, n.styleCells, n.limits.maxLayoutWork), o = a.ownership, s = V(n.config), c = EN(i, s, !!o), l = {
		canvas: a,
		glyphs: s,
		layout: r,
		write: c
	}, u = lP(l);
	o && (o.owner = { role: `border` }), cP(l);
	let d = fP(l, dP(r, n));
	xt(a, s, u), gn(a, i.edges, r, c), tP(a, s, i, r, c), o && (o.owner = { role: `connector` });
	for (let e of d) pi(r, e) || no(a, s.tee, s.name === `unicode`, e);
	let f = wi(e.title, n, oP(e, i, n));
	return rr(a, f, n.config.ascii?.maxWidth, n);
}
const mP = {
	common: {
		originX: 50,
		originY: 50,
		heightEm: .55,
		fontSize: 16,
		titleBaseline: 20,
		titleFontSize: `4ex`,
		titleFontWeight: 700,
		titleReferenceFontSize: 16,
		minWrap: 1,
		axisWidth: 4,
		connectorWidth: 2,
		ruleWidth: 3,
		gradientWidth: 2,
		arrowBack: 5,
		arrowAhead: 1,
		arrowHalf: 2,
		leftMargin: 150,
		padding: 50
	},
	lr: {
		wrap: 150,
		padding: 20,
		floorExtra: 20,
		pitch: 200,
		sectionTrim: 50,
		sectionGap: 50,
		axisGap: 50,
		eventLead: 200,
		eventAxisGap: 50,
		eventMinHeight: 50,
		eventGap: 10,
		axisEndMargins: 3
	},
	td: {
		periodWrap: 200,
		eventWrap: 300,
		padding: 5,
		taskAxisGap: 20,
		eventAxisGap: 50,
		eventGap: 10,
		sectionTaskGap: 20,
		rowGap: 30,
		sectionMinWrap: 50,
		axisTopEm: 2,
		axisBottomEm: .5,
		axisBottomPad: 20
	}
}, hP = () => void 0;
function gP(e) {
	return e.value(`timelineScaleColors`) === `true`;
}
function _P(e) {
	let { ruleWidth: t, gradientWidth: n } = mP.common;
	return gP(e) ? e.gradient() ? {
		outline: n,
		rule: n
	} : {
		outline: 0,
		rule: t
	} : {
		outline: e.number(`strokeWidth`),
		rule: 0
	};
}
function vP(e) {
	let t = mP, n = e.config.timeline ?? {}, r = ni(`TIMELINE_CONFIG_IGNORED`, e.warn), i = e.theme.number(`fontSize`), a = r(e.config.fontSize, t.common.fontSize, `fontSize`), o = e.theme.value(`fontFamily`), s = {
		family: o,
		size: i,
		weight: cr(e.theme.value(`fontWeight`), 700, 400)
	}, c = te(t.common.titleFontSize, i), l = t.common.titleReferenceFontSize, u = te(t.common.titleFontSize, l), d = gP(e.theme) ? void 0 : e.theme.number(`strokeWidth`), f = {
		config: e.config,
		warn: e.warn ?? hP,
		...e.inline ? { inline: e.inline } : {}
	};
	return {
		m: t,
		fontSize: a,
		leftMargin: r(n.leftMargin, t.common.leftMargin, `timeline.leftMargin`),
		padding: r(n.padding, t.common.padding, `timeline.padding`),
		multicolor: n.disableMulticolor !== !0,
		axisWidth: d ?? t.common.axisWidth,
		connectorWidth: d ?? t.common.connectorWidth,
		strokes: _P(e.theme),
		font: s,
		titleFont: {
			family: o,
			size: c,
			weight: t.common.titleFontWeight
		},
		titleReferenceFont: {
			family: o,
			size: u,
			weight: t.common.titleFontWeight
		},
		measure: (n, r, i = s) => {
			let a = W(n, {}, f);
			return E(a.text, i, Math.max(r, t.common.minWrap), e.measurer, {
				...a,
				inline: e.inline,
				keepWords: !0
			});
		},
		boxHeight: (e, n) => e.height + a * t.common.heightEm + n
	};
}
function yP(e) {
	let t = /* @__PURE__ */ new Map();
	e.periods.forEach((e, n) => {
		let r = t.get(e.section) ?? [];
		r.push(n), t.set(e.section, r);
	});
	let n = [], r = t.get(void 0);
	return r && n.push({ periods: r }), e.sections.forEach((e, r) => n.push({
		section: r,
		periods: t.get(r) ?? []
	})), n;
}
function bP(e, t, n, r) {
	return t.sections.length > 0 ? n.section ?? 0 : e.multicolor ? r : 0;
}
function xP(e, t, n, r, i, a) {
	let { arrowBack: o, arrowAhead: s, arrowHalf: c } = e.m.common, l = Math.hypot(r - t, i - n), [u, d] = l > 0 ? [(r - t) / l, (i - n) / l] : [1, 0], f = (e, t) => ({
		x: r + u * e * a - d * t * a,
		y: i + d * e * a + u * t * a
	});
	return {
		tip: f(s, 0),
		left: f(-o, -c),
		right: f(-o, c)
	};
}
function SP(e, t, n, r, i, a) {
	return {
		x1: t,
		y1: n,
		x2: r,
		y2: i,
		width: a,
		arrow: xP(e, t, n, r, i, a)
	};
}
const CP = (e, t) => Math.max(0, e.width - t);
var wP = class extends xe {
	point(e, t) {
		return super.add({
			x: e,
			y: t,
			width: 0,
			height: 0
		}), this;
	}
	add(e) {
		return this.point(e.x, e.y).point(e.x + e.width, e.y + e.height);
	}
	segment(e) {
		return this.point(e.x1, e.y1).point(e.x2, e.y2);
	}
	stroke(e) {
		let t = e.width / 2;
		for (let [n, r] of [[e.x1, e.y1], [e.x2, e.y2]]) this.point(n - t, r - t).point(n + t, r + t);
		for (let t of [
			e.arrow.tip,
			e.arrow.left,
			e.arrow.right
		]) this.point(t.x, t.y);
		return this;
	}
	get empty() {
		return this.rect().width < 0;
	}
	box(e) {
		return this.empty ? {
			x: e.x,
			y: e.y,
			width: 0,
			height: 0
		} : this.rect();
	}
};
function TP(e, t) {
	if (t === void 0 || t.trim() === ``) return { shift: 0 };
	let n = e.measure(t, 1 / 0, e.titleFont), r = e.measure(t, 1 / 0, e.titleReferenceFont), i = -r.baseline + r.lineHeight, a = -n.baseline + n.height;
	return {
		label: n,
		shift: Math.max(0, a - i)
	};
}
function EP(e, t, n, r, i, a) {
	let o = new wP();
	for (let e of n) o.add(e);
	for (let e of r) {
		o.add(e);
		for (let t of e.events) o.add(t);
	}
	for (let e of i) o.segment(e);
	let s = o.box(a);
	return {
		content: o,
		box: s,
		title: function(e, t, n) {
			let r = t.label;
			if (r) return {
				x: n,
				y: e.m.common.titleBaseline - r.baseline,
				width: r.width,
				height: r.height,
				text: r
			};
		}(e, t, s.width / 2 - e.leftMargin)
	};
}
function eF(e) {
	let t = e.themeVariables, n = /* @__PURE__ */ new Set();
	if (typeof t != `object` || !t) return n;
	for (let [e, i] of Object.entries(t)) typeof i == `string` && r(i) !== void 0 && n.add(e);
	return n;
}
const tF = (e) => Math.round(Math.min(Math.max(e, 0), 255)).toString(16).padStart(2, `0`);
function nF(e, t) {
	if (!t) return e;
	let r = (e) => tF(Math.round(Math.min(Math.max(e, 0), 255)) * 1.2), i = t[3] >= 1 ? `` : tF(t[3] * 255), a = `#` + r(t[0]) + r(t[1]) + r(t[2]) + (i === `ff` ? `` : i);
	return n(a) ?? e;
}
function rF(e) {
	if (e === `bold` || e === `bolder`) return 700;
	let t = Number(e);
	return Number.isFinite(t) && t > 0 ? t : 400;
}
const iF = /^(cScale(?:Inv|Label)?)(0|[1-9]\d?)$/;
function aF(e) {
	let t = function(e) {
		return gP(e) ? [] : [`cScaleInv`];
	}(e.theme);
	if (t.length === 0) return;
	let n = [...eF(e.config)].filter((e) => {
		let n = iF.exec(e);
		return n !== null && t.includes(n[1]) && Number(n[2]) < 12;
	});
	if (n.length === 0) return;
	let r = n.length === 1 ? `it` : `them`;
	e.warn({
		code: `TIMELINE_PALETTE_IGNORED`,
		message: `The active theme's timeline draws no bottom rule, so it ignores ${n.join(`, `)}. Set theme: classic to use ${r}.`
	});
}
function oF(e) {
	let t = [], n = 0, r = 0, i = (n) => {
		let i = e.slice(r, n).trim();
		i !== `` && t.push(i), r = n + 1;
	};
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (r === `(`) n++;
		else if (r === `)` && --n < 0) return;
		else r === `,` && n === 0 && i(t);
	}
	if (n === 0) return i(e.length), t;
}
function sF(e, t) {
	let n = e.themeVariables;
	if (typeof n != `object` || !n || !Object.hasOwn(n, t)) return !1;
	let i = n[t], a;
	return Array.isArray(i) ? a = i : typeof i == `string` && (a = oF(i)), a !== void 0 && a.length > 0 && a.length <= 64 && a.every((e) => typeof e == `string` && r(e) !== void 0);
}
function cF(e) {
	let { theme: t, config: n } = e, r = eF(n), i = /* @__PURE__ */ new Map(), a = (e) => {
		let t = i.get(e);
		return t === void 0 && (t = sF(n, e), i.set(e, t)), t;
	}, o = (e, n) => t.palette(e).length > 0 && (a(e) || r.has(`${e}${n % 12}`));
	return {
		has: o,
		color: (e, n, r) => {
			if (!o(e, n)) return;
			let i = t.palette(e), a = n % 12 % i.length;
			return r ? nF(i[a], t.paletteRgba(e)[a]) : i[a];
		}
	};
}
const lF = (e) => e.value(`timelineTintedBoxes`) === `true` && e.gradient() === void 0 && e.palette(`borderColorArray`).length > 0;
function uF(e, t, r = []) {
	let { theme: i } = e, a = cF(e), o = i.autoDeclarations() !== void 0, s = /* @__PURE__ */ new Map(), c = (e, t) => {
		let n = s.get(e);
		return n === void 0 && s.set(e, n = i.color(e)), !t || o ? n : nF(n, i.rgba(e));
	}, l = (e, t, r) => {
		if (!o || !e) return c(t, r);
		let a = n(i.value(t));
		return a === void 0 ? c(t, r) : r ? nF(a, i.rgba(t)) : a;
	}, u = (e, t) => e % 12 % t, d = (e, t, n) => {
		let r = i.palette(e);
		if (r.length === 0) return;
		let a = u(t, r.length);
		return n ? nF(r[a], i.paletteRgba(e)[a]) : r[a];
	}, f = i.gradient() !== void 0, p = _P(i), m = rF(i.value(`fontWeight`)), h = { "font-weight": m === 400 ? void 0 : String(m) }, g, _, v;
	if (gP(i)) {
		let e = i.palette(`cScale`), t = i.palette(`cScaleInv`), n = i.palette(`cScaleLabel`);
		_ = d(`cScaleLabel`, 11, !1) ?? c(`nodeBorder`, !1), (f || e.length === 0) && c(`mainBkg`, !1), (f || t.length === 0 || n.length === 0) && c(`nodeBorder`, !1);
		let r = f ? i.outline(`nodeBorder`) : void 0;
		g = (e, t) => {
			let n = f ? a.color(`cScale`, e, t) : d(`cScale`, e, t), i = n !== void 0;
			return {
				fill: n ?? c(`mainBkg`, t),
				stroke: r,
				strokeWidth: f ? p.outline : void 0,
				text: d(`cScaleLabel`, e, t) ?? l(i, `nodeBorder`, t),
				rule: {
					stroke: f ? a.color(`cScaleInv`, e, t) ?? c(`nodeBorder`, t) : d(`cScaleInv`, e, t) ?? l(i, `nodeBorder`, t),
					width: p.rule
				}
			};
		};
	} else if (lF(i)) {
		let e = i.palette(`borderColorArray`).length;
		_ = c(`lineColor`, !1), v = i.value(`dropShadow`) === `none` ? void 0 : i.filter(`dropShadow`);
		let t = i.length(`strokeWidth`), n = c(`textColor`, !1), o = /* @__PURE__ */ new Map();
		g = (r) => {
			let i = r % 12, s = o.get(i);
			if (s === void 0) {
				let u = i % e, d = a.color(`cScale`, r, !1), f = a.color(`cScaleLabel`, r, !1);
				s = {
					fill: d ?? c(`timelineSlotFill${u}`, !1),
					stroke: d ?? c(`timelineSlotBorder${u}`, !1),
					strokeWidth: t,
					text: f ?? (d === void 0 ? n : l(!0, `textColor`, !1)),
					colorId: `color-${u}`
				}, o.set(i, s);
			}
			return s;
		};
		for (let e of r) g(e, !1);
	} else {
		let e = i.palette(`borderColorArray`), t = i.palette(`bkgColorArray`).length > 0;
		_ = c(`nodeBorder`, !1), v = i.value(`dropShadow`) === `none` ? void 0 : i.filter(`dropShadow`);
		let n = i.outline(`nodeBorder`), r = i.length(`strokeWidth`);
		t && e.length !== 0 || c(`mainBkg`, !1);
		let o = (e) => f ? n : c(`nodeBorder`, e);
		g = (n, i) => {
			let s = a.color(`cScale`, n, i), f = s ?? d(`borderColorArray`, n, i), p = s ?? (t ? f : void 0);
			return {
				fill: p ?? c(`mainBkg`, i),
				stroke: f ?? o(i),
				strokeWidth: r,
				text: a.color(`cScaleLabel`, n, i) ?? l(p !== void 0, `nodeBorder`, i),
				colorId: e.length > 0 ? `color-${u(n, e.length)}` : void 0
			};
		};
	}
	let y = i.number(`timelineRadius`), b = i.number(`timelineEventLabelShift`);
	return {
		box: (e) => g(e, !1),
		event: (e) => g(e, !0),
		line: _,
		title: t ? i.color(`textColor`) : `none`,
		radius: y,
		labelOffset: (e) => i.padding(`timelineLabelOffset`, e),
		eventLabelOffset: (e) => e * .5 + b,
		shadow: v,
		label: h
	};
}
function dF(e, t, n, r) {
	let i = e.palette(t).length;
	return i ? t + n % 12 % i : r;
}
function fF(e, t, n, r, i) {
	return t.has(n, r) ? dF(e, n, r, i) : void 0;
}
function pF(e, t, n) {
	let r = e.gradient() !== void 0;
	return {
		fill: r ? fF(e, t, `cScale`, n, `mainBkg`) ?? `mainBkg` : dF(e, `cScale`, n, `mainBkg`),
		text: dF(e, `cScaleLabel`, n, `nodeBorder`),
		rule: r ? fF(e, t, `cScaleInv`, n, `nodeBorder`) ?? `nodeBorder` : dF(e, `cScaleInv`, n, `nodeBorder`),
		connector: dF(e, `cScaleLabel`, 11, `nodeBorder`)
	};
}
function mF(e, t, n, r = `textColor`) {
	let i = t % 12 % e.palette(`borderColorArray`).length;
	return {
		fill: n ?? `timelineSlotFill` + i,
		text: r,
		rule: n ?? `timelineSlotBorder` + i,
		connector: `lineColor`
	};
}
function hF(e, t, n) {
	if (gP(e)) return pF(e, t, n);
	let r = fF(e, t, `cScale`, n, `mainBkg`), i = fF(e, t, `cScaleLabel`, n, `nodeBorder`);
	if (lF(e)) return mF(e, n, r, i);
	let a = dF(e, `borderColorArray`, n, `nodeBorder`), o = e.palette(`bkgColorArray`).length && e.palette(`borderColorArray`).length;
	return {
		fill: r ?? (o ? a : `mainBkg`),
		text: i ?? `nodeBorder`,
		rule: r ?? a,
		connector: `nodeBorder`
	};
}
function gF(e, t, n, r) {
	let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
	return {
		labels: i,
		branches: a,
		entry: (o, s) => {
			let c = hF(e, t, o.slot), l = s ? r.event(o.slot) : r.box(o.slot), u = n.variable(c.fill, l.fill), d = n.variable(c.text, l.text);
			if ((u || d) && i.set(o, {
				...u && { background: u },
				...d && { foreground: d }
			}), !s) {
				let e = n.variable(c.connector, r.line) ?? n.variable(c.rule, l.rule?.stroke ?? l.stroke);
				e && a.set(o.slot, { foreground: e });
			}
		}
	};
}
function _F(e, t) {
	if (!e.config.themeVariables) return {
		labels: /* @__PURE__ */ new Map(),
		branches: /* @__PURE__ */ new Map()
	};
	let n = new Ee(e);
	aF(e);
	let r = uF(e, !!t.title, t.periods.map((e) => e.slot)), { labels: i, branches: a, entry: o } = gF(e.theme, cF(e), n, r);
	for (let e of t.sections) o(e, !1);
	for (let e of t.periods) {
		o(e, !1);
		for (let t of e.events) o(t, !0);
	}
	let s = t.title && n.variable(`textColor`, r.title);
	return n.finish(), {
		labels: i,
		branches: a,
		title: s ? { foreground: s } : void 0
	};
}
var vF = e({ ascii: () => wF });
function yF(e, t, n, r, i) {
	return I(e, t.label, n, r, t.slot, i.labels.get(t));
}
function bF(e, t, n, r, i, a) {
	let o = r;
	for (let [r, s] of t.events.entries()) {
		let c = r === t.events.length - 1, l = (c ? i.solid.bl : i.tee.right) + i.solid.h + ` `;
		L(e, n, o, l, {
			role: `connector`,
			series: t.slot,
			style: a.branches.get(t.slot)
		});
		let u = yF(e, s, n + 3, o, a);
		if (!c) for (let r = 1; r < u; r++) L(e, n, o + r, i.solid.v, {
			role: `connector`,
			series: t.slot,
			style: a.branches.get(t.slot)
		});
		o += u;
	}
	return o;
}
function xF(e, t, n, r, i, a) {
	let o = n, s = 0, c = o;
	for (let n of t) {
		let t = n.events.reduce((e, t) => Math.max(e, t.label.width + 3), Math.max(1, n.label.width));
		s && s + t > i && (s = 0, o = c + 1);
		let l = yF(e, n, s, o, a), u = bF(e, n, s, o + l, r, a);
		c = Math.max(c, u), s += t + 2;
	}
	return c;
}
function SF(e, t, n, r, i, a) {
	let o = n, s = t.reduce((e, t) => Math.max(e, t.label.width), 0), c = t.reduce((e, t) => t.events.reduce((e, t) => Math.max(e, t.label.width), e), 0), l = s + 4 + c > i;
	for (let n of t) {
		let t = yF(e, n, 0, o, a), i = bF(e, n, l ? 0 : s + 1, l ? o + t : o, r, a);
		o = Math.max(o + t, i);
	}
	return o;
}
function CF(e, t) {
	let n = En({ accessibility: `accessibility metadata` }, { accessibility: [`AccTitle`, `AccDescr`] });
	_o(t, e.title?.text, [...e.sections, ...e.periods.flatMap((e) => [e, ...e.events])]);
	for (let e of n.warnings(t.ast)) t.warn(e);
}
function wF(e, t, n) {
	let r = new O(0, 0, n.styleCells, n.limits.maxLayoutWork), i = V(n.config), a = n.config.ascii?.maxWidth ?? 80, o = _F(n, t), s = t.title ? I(r, t.title.text, 0, 0, void 0, o.title) : 0, c = t.direction === `LR` ? xF : SF;
	for (let n of yP(e)) {
		let e = n.section === void 0 ? void 0 : t.sections[n.section];
		e && (s && s++, s += yF(r, e, 0, s, o)), s = c(r, n.periods.map((e) => t.periods[e]), s, i, a, o);
	}
	return CF(t, n), r.ownership?.finish(0, 0, []), r.toString();
}
const TF = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i, EF = [
	`y`,
	`z`,
	`a`,
	`f`,
	`p`,
	`n`,
	`µ`,
	`m`,
	``,
	`k`,
	`M`,
	`G`,
	`T`,
	`P`,
	`E`,
	`Z`,
	`Y`
], eI = {
	b: 2,
	o: 8,
	x: 16
}, tI = (e) => (t, n) => ({ text: e(t, n) });
function nI(e, t) {
	if (!Number.isFinite(e) || e === 0) return;
	let n = t ? e.toExponential(t - 1) : e.toExponential(), r = n.indexOf(`e`), i = n.slice(0, r);
	return [i.length > 1 ? i[0] + i.slice(2) : i, +n.slice(r + 1)];
}
function rI(e, t) {
	let n = nI(e, t);
	if (!n) return String(e);
	let [r, i] = n;
	return i < 0 ? `0.` + `0`.repeat(-i - 1) + r : r.length > i + 1 ? r.slice(0, i + 1) + `.` + r.slice(i + 1) : r + `0`.repeat(i - r.length + 1);
}
const iI = (e, t = !1) => (n) => {
	let r = Math.round(n).toString(e);
	return { text: t ? r.toUpperCase() : r };
}, aI = {
	"%": tI((e, t) => (e * 100).toFixed(t)),
	b: iI(eI.b),
	c: tI((e) => String(e)),
	d: tI(function(e) {
		let t = Math.round(e);
		return Math.abs(t) >= 1e21 ? t.toLocaleString(`en`).replace(/,/g, ``) : t.toString(10);
	}),
	e: tI((e, t) => e.toExponential(t)),
	f: tI((e, t) => e.toFixed(t)),
	g: tI((e, t) => e.toPrecision(t)),
	o: iI(eI.o),
	p: tI((e, t) => rI(e * 100, t)),
	r: tI(rI),
	s: function(e, t) {
		let n = nI(e, t);
		if (!n) return { text: e.toPrecision(t) };
		let [r, i] = n, a = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3, o = i - a + 1, s = r.length, c;
		return c = o === s ? r : o > s ? r + `0`.repeat(o - s) : o > 0 ? r.slice(0, o) + `.` + r.slice(o) : `0.` + `0`.repeat(-o) + nI(e, Math.max(0, t + o - 1))[0], {
			text: c,
			prefixExponent: a
		};
	},
	X: iI(eI.x, !0),
	x: iI(eI.x)
};
function oI(e) {
	let t = -1, n = 0;
	e: for (let r = 1; r < e.length; ++r) switch (e.charAt(r)) {
		case `.`:
			t = n = r;
			break;
		case `0`:
			t === 0 && (t = r), n = r;
			break;
		default:
			if (!+e.charAt(r)) break e;
			t > 0 && (t = 0);
	}
	return t > 0 ? e.slice(0, t) + e.slice(n + 1) : e;
}
function sI(e, t) {
	let n = e.length, r = [], i = 3, a = 0;
	for (; n > 0 && i > 0 && (a + i + 1 > t && (i = Math.max(1, t - a)), r.push(e.substring(n -= i, n + i)), !((a += i + 1) > t));) i = 3;
	return r.reverse().join(`,`);
}
function cI(e) {
	let t = TF.exec(e);
	if (!t) return;
	let n = {
		fill: t[1] ?? ` `,
		align: t[2] ?? `>`,
		sign: t[3] ?? `-`,
		symbol: t[4] ?? ``,
		zero: t[5] !== void 0,
		width: t[6] === void 0 ? void 0 : +t[6],
		comma: t[7] !== void 0,
		precision: t[8] === void 0 ? void 0 : +t[8].slice(1),
		trim: t[9] !== void 0,
		type: t[10] ?? ``
	};
	return n.type === `n` ? n = {
		...n,
		comma: !0,
		type: `g`
	} : aI[n.type] === void 0 && (n = {
		...n,
		precision: n.precision ?? 12,
		trim: !0,
		type: `g`
	}), (n.zero || n.fill === `0` && n.align === `=`) && (n = {
		...n,
		zero: !0,
		fill: `0`,
		align: `=`
	}), n;
}
function lI(e) {
	return e.symbol === `$` ? [`$`, ``] : [e.symbol === `#` && /[boxX]/.test(e.type) ? `0` + e.type.toLowerCase() : ``, /[%p]/.test(e.type) ? `%` : ``];
}
function uI(e) {
	return e.precision === void 0 ? 6 : /[gprs]/.test(e.type) ? Math.max(1, Math.min(21, e.precision)) : Math.max(0, Math.min(20, e.precision));
}
function dI(e, t) {
	let { spec: n, p: r, prefix: i, suffix: a, formatType: o, hasDecimal: s } = e, c = +t, l = c < 0 || 1 / c < 0, u = `NaN`, d;
	Number.isNaN(c) || ({text: u, prefixExponent: d} = o(Math.abs(c), r)), n.trim && (u = oI(u)), l && +u == 0 && n.sign !== `+` && (l = !1);
	let f = (n.type === `s` && !Number.isNaN(+u) && d !== void 0 ? EF[8 + d / 3] : ``) + a + (l && n.sign === `(` ? `)` : ``);
	if (s) for (let e = 0; e < u.length; e++) {
		let t = u.charCodeAt(e);
		if (t < 48 || t > 57) {
			f = (t === 46 ? `.` + u.slice(e + 1) : u.slice(e)) + f, u = u.slice(0, e);
			break;
		}
	}
	return [
		function(e, t) {
			return t ? e === `(` ? e : `−` : e === `-` || e === `(` ? `` : e;
		}(n.sign, l) + i,
		u,
		f
	];
}
function fI(e, [t, n, r]) {
	let { comma: i, zero: a, width: o, fill: s } = e, c = i && !a ? sI(n, 1 / 0) : n, l = t.length + c.length + r.length, u = o !== void 0 && l < o ? s.repeat(o - l) : ``;
	switch (i && a && (c = sI(u + c, u.length ? o - r.length : 1 / 0), u = ``), e.align) {
		case `<`: return t + c + r + u;
		case `=`: return t + u + c + r;
		case `^`: {
			let e = u.length >> 1;
			return u.slice(0, e) + t + c + r + u.slice(e);
		}
		default: return u + t + c + r;
	}
}
function pI(e) {
	let t = cI(e);
	if (!t) return;
	let n = uI(t), [r, i] = lI(t);
	if (t.type === `c`) return (e) => fI(t, [
		r,
		``,
		String(e) + i
	]);
	let a = {
		spec: t,
		p: n,
		prefix: r,
		suffix: i,
		formatType: aI[t.type],
		hasDecimal: /[defgprs%]/.test(t.type)
	};
	return (e) => fI(t, dI(a, e));
}
const mI = pI(`,`), hI = (e) => {
	if (Number.isInteger(e) && e >= 0 && e < 1e6) {
		if (e < 1e3) return String(e);
		let t = Math.floor(e / 1e3), n = e - t * 1e3, r = ``;
		return n < 10 ? r = `00` : n < 100 && (r = `0`), `${t},${r}${n}`;
	}
	return mI(e);
}, gI = (e) => (t) => `$` + e(t);
function _I(e) {
	if (typeof e != `string` || e === `` || e === `,`) return hI;
	if (e === `$0,0`) return gI(hI);
	if (e.startsWith(`$`)) {
		let t = pI(e.slice(1));
		return t ? gI(t) : hI;
	}
	return pI(e) ?? hI;
}
const vI = {
	canvasScale: 10,
	fallbackWidth: 960,
	fallbackHeight: 500,
	titleBand: 30,
	sectionHeader: 25,
	sectionPadding: 10,
	sectionLabelX: 6,
	sectionLabelSize: 12,
	sectionValueInset: 10,
	sectionValueSize: 10,
	sectionValueEstimate: 30,
	sectionLabelGap: 10,
	sectionLabelRightPad: 6,
	sectionLabelMinWidth: 15,
	leafValueBottomPad: 4,
	valueScale: .6,
	complexLeaves: 20,
	simple: {
		labelSize: 38,
		valueSize: 28,
		minLabelSize: 8,
		minValueSize: 6,
		padding: 4,
		minBox: 10,
		gap: 2
	},
	complex: {
		labelSize: 16,
		valueSize: 14,
		minLabelSize: 4,
		minValueSize: 4,
		padding: 2,
		minBox: 8,
		gap: 1
	},
	sectionStroke: 2,
	leafStroke: 3,
	sectionFillOpacity: .6,
	sectionStrokeOpacity: .4,
	leafFillOpacity: .3,
	headerFillOpacity: .6,
	headerStroke: .6
}, yI = (1 + Math.sqrt(5)) / 2, bI = 2 ** 500;
function xI(e) {
	if (e === void 0) return;
	let t = e.toLowerCase();
	if (t === `bold` || t === `bolder`) return 700;
	if (t === `normal` || t === `lighter`) return 400;
	let n = /^\d+$/.test(t) ? Number(t) : NaN;
	return n >= 1 && n <= 1e3 ? n : void 0;
}
function SI(e, t) {
	if (t < 0) return;
	let n = e.indexOf(`:`, t + 1);
	return (n < 0 ? e.slice(t + 1) : e.slice(t + 1, n)).trim();
}
function CI(e) {
	let t, n, r;
	for (let i of e) {
		let e = i.indexOf(`:`), a = (e < 0 ? i : i.slice(0, e)).trim();
		a === `font-size` ? n = SI(i, e) : a === `font-family` ? t = SI(i, e) || void 0 : a === `font-weight` && (r = xI(SI(i, e)));
	}
	return t !== void 0 || n !== void 0 || r !== void 0 ? {
		family: t,
		size: n,
		weight: r
	} : void 0;
}
function wI(e, t) {
	if (!e) return t;
	let n = te(e.size, t.size);
	return {
		family: e.family ?? t.family,
		size: n !== void 0 && n > 0 ? n : t.size,
		weight: e.weight ?? t.weight
	};
}
function TI(e, t, n) {
	return t === `` ? 0 : e.width(t, n, n.weight >= 700 ? v.Bold : 0);
}
const EI = /[\ud800-\udfff]/, eL = /[<&\n\r\t\u00ad\u200b]| {2}|[^\S ]/;
function tL(e, t, n, r, i, a) {
	let o = r - 1;
	if (o <= 1 || i <= n) return {
		lo: 0,
		hi: o,
		bestText: ``,
		bestWidth: 0
	};
	let s = Math.min(o, Math.max(1, Math.floor(r * n / i))), c = a(s), l = TI(e, c, t);
	if (l <= n) {
		if (s < o) {
			let r = a(s + 1), i = TI(e, r, t);
			return i > n ? {
				lo: s,
				hi: s,
				bestText: c,
				bestWidth: l,
				exact: {
					text: c,
					width: l
				}
			} : {
				lo: s + 1,
				hi: o,
				bestText: r,
				bestWidth: i
			};
		}
		return {
			lo: s,
			hi: o,
			bestText: c,
			bestWidth: l
		};
	}
	let u = s - 1;
	if (u >= 1) {
		let r = a(u), i = TI(e, r, t);
		return i <= n ? {
			lo: u,
			hi: u,
			bestText: r,
			bestWidth: i,
			exact: {
				text: r,
				width: i
			}
		} : {
			lo: 0,
			hi: u - 1,
			bestText: ``,
			bestWidth: 0
		};
	}
	return {
		lo: 0,
		hi: 0,
		bestText: ``,
		bestWidth: 0
	};
}
function nL(e, t, n, r, i) {
	let a = i ?? TI(e, t, n);
	if (a <= r) return {
		text: t,
		width: a
	};
	let o = EI.test(t) ? [...t] : void 0, s = o ? o.length : t.length, c = o ? (e) => o.slice(0, e).join(``) + `...` : (e) => t.slice(0, e) + `...`, l = ie(e) ? tL(e, n, r, s, a, c) : {
		lo: 0,
		hi: s - 1,
		bestText: ``,
		bestWidth: 0
	};
	if (l.exact) return l.exact;
	let { lo: u, hi: d, bestText: f, bestWidth: p } = l;
	for (; u < d;) {
		let t = u + d + 1 >> 1, i = c(t), a = TI(e, i, n);
		a <= r ? (u = t, f = i, p = a) : d = t - 1;
	}
	if (u > 0) return {
		text: f,
		width: p
	};
	let m = TI(e, `...`, n);
	return m <= r ? {
		text: `...`,
		width: m
	} : void 0;
}
const rL = (e) => e.weight >= 700 ? v.Bold : 0;
function iL(e, t, n, r, i) {
	let a = W(t ? e.slice(1, -1) : e, { markdown: t }, n), o = n.inline ? {
		source: a,
		inline: n.inline
	} : { source: a };
	if (a.markup !== `plain`) return o;
	if (!n.inline && !eL.test(e) && a.text.trim() === e.trim()) return {
		...o,
		line: e
	};
	let s = w(e), c = aL(o, r, i), { lines: l } = c, u = l.length === 1 && l[0].length === 1 ? l[0][0] : void 0;
	return (l.length === 0 ? s.trim() === `` : u !== void 0 && u.style === rL(r) && u.text === s.trim()) && !l.some((e) => e.some((e) => e.kind === `box`)) ? {
		...o,
		line: s
	} : {
		...o,
		initial: {
			font: r,
			measurer: i,
			block: c
		}
	};
}
function aL(e, t, n) {
	let { source: r, inline: i, initial: a } = e;
	return a && a.measurer === n && a.font.size === t.size && a.font.family === t.family && a.font.weight === t.weight ? a.block : E(r.text, t, 1 / 0, n, {
		...r,
		style: rL(t),
		...i ? { inline: i } : {}
	});
}
const oL = `mermaid-html-label-clip`, sL = (e) => e.kind === `box`, cL = (e) => e.node.tag === `g` && typeof e.node.attrs?.class == `string` && e.node.attrs.class.split(` `).includes(`mermaid-html-label`);
function lL(e, t) {
	let { node: n } = e, r = n.attrs?.class;
	if (typeof r != `string` || !n.children) return;
	let i = n.children.findIndex((e) => typeof e != `string` && e.tag === `rect`);
	if (i < 0) return;
	let a = Math.min(e.width, Math.floor(t));
	if (a < 1) return;
	let o = n.children[i], s = r.split(` `).includes(oL) ? r : `${r} ${oL}`, c = n.children.map((e, t) => t === i ? {
		...o,
		attrs: {
			...o.attrs,
			width: a
		}
	} : e);
	return {
		...e,
		width: a,
		node: {
			...n,
			attrs: {
				...n.attrs,
				class: s
			},
			children: c
		}
	};
}
function uL(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (sL(r)) t.push({
			kind: `box`,
			r: n
		});
		else for (let e of r.text) t.push({
			kind: `char`,
			c: e,
			r: n
		});
	}
	return t;
}
function dL(e, t, n, r) {
	let i = n[r];
	if (i.kind === `box`) {
		e.push(t[i.r]);
		return;
	}
	let a = e[e.length - 1], o = n[r - 1];
	a && !sL(a) && o?.kind === `char` && o.r === i.r ? e[e.length - 1] = {
		...a,
		text: a.text + i.c
	} : e.push({
		...t[i.r],
		text: i.c
	});
}
function fL(e, t, n, r, i) {
	let a = [];
	for (let r = 0; r < n; r++) dL(a, e, t, r);
	let o = a[a.length - 1];
	return o && !sL(o) ? a[a.length - 1] = {
		...o,
		text: o.text + `...`
	} : a.push({
		text: `...`,
		style: rL(r),
		width: 0
	}), a.map((e) => sL(e) ? e : {
		...e,
		width: i.width(e.text, r, e.style)
	});
}
const pL = (e) => e.reduce((e, t) => e + t.width, 0);
function mL(e, t, n, r, i) {
	if (r <= 0) return;
	let a = e.length === 1 ? e[0] : void 0;
	if (a && sL(a) && cL(a)) {
		let e = lL(a, r);
		return e ? [e] : void 0;
	}
	let o = uL(e), s = 0, c = i ? o.length : o.length - 1;
	for (; s < c;) {
		let i = s + c + 1 >> 1;
		pL(fL(e, o, i, t, n)) <= r ? s = i : c = i - 1;
	}
	let l = fL(e, o, s, t, n);
	return s > 0 || pL(l) <= r ? l : void 0;
}
function hL(e, t, n) {
	let r = t, i = n;
	for (let t of e) sL(t) && (r = Math.max(r, t.baseline), i = Math.max(i, t.height - t.baseline));
	return {
		above: r,
		below: i
	};
}
function gL(e, t, n) {
	let r = n - t, i = [], a = 0, o = !1;
	for (let n of e) {
		let { above: e, below: s } = hL(n, t, r);
		(e > t || s > r) && (o = !0), i.push(a + e), a += e + s;
	}
	return o ? {
		height: a,
		baselines: i
	} : { height: e.length * n };
}
function _L(e, t, n, r, i) {
	let a = i ? e.lines.slice(0, 1) : e.lines, o = a.length < e.lines.length;
	if (!o && e.width <= r) return e;
	let s = [], c = [];
	for (let i = 0; i < a.length; i++) {
		let l = a[i], u = o && i === a.length - 1, d = !u && e.widths[i] <= r, f = d ? l : mL(l, t, n, r, u);
		if (f === void 0) return;
		s.push(f), c.push(d ? e.widths[i] : pL(f));
	}
	return {
		lines: s,
		widths: c,
		indents: s.map(() => 0),
		width: Math.max(0, ...c),
		lineHeight: e.lineHeight,
		baseline: e.baseline,
		...gL(s, e.baseline, e.lineHeight)
	};
}
const vL = {
	start: 0,
	middle: .5,
	end: 1
};
function yL(e, t, n, r) {
	let i = vL[r.anchor] * t, a = r.baseline === `middle` ? r.y - n.size / 2 : r.y;
	return {
		text: e,
		font: n,
		...r,
		box: {
			x: r.x - i,
			y: a,
			width: t,
			height: n.size
		}
	};
}
function bL(e, t, n, r) {
	return yL(e, TI(n, e, t), t, r);
}
function xL(e, t, n) {
	let r = {
		x: n.x - vL[n.anchor] * e.width,
		y: n.y - e.height / 2,
		width: e.width,
		height: e.height
	};
	return {
		text: e.lines.map((e) => e.map((e) => e.text).join(``)).join(`
`),
		font: t,
		...n,
		box: r,
		block: n.anchor === `start` ? {
			...e,
			left: !0
		} : e
	};
}
const SL = {
	useMaxWidth: !0,
	padding: 10,
	diagramPadding: 8,
	showValues: !0,
	nodeWidth: 100,
	nodeHeight: 40,
	borderWidth: 1,
	valueFontSize: 12,
	labelFontSize: 14,
	valueFormat: `,`
}, CL = SL;
function wL(e, t) {
	let n = CL, r = e.valueFormat, i = n.valueFormat;
	return typeof r == `string` ? i = r === `` ? n.valueFormat : r : r !== void 0 && t?.(`valueFormat`, `a d3-format specifier`, n.valueFormat), {
		showValues: e.showValues === void 0 ? n.showValues : e.showValues !== !1,
		valueFormat: i
	};
}
var TL = e({ ascii: () => aR });
function EL(e, t, n) {
	let r = (e) => n.x + Math.round((e - t.x) / (t.width || 1) * n.width), i = (e) => n.y + Math.round((e - t.y) / (t.height || 1) * n.height);
	return {
		x: r(e.x),
		y: i(e.y),
		width: r(e.x + e.width) - r(e.x),
		height: i(e.y + e.height) - i(e.y)
	};
}
function eR(e, t, n, r) {
	let i = e.ownership;
	i && (i.owner = U(`label`, r.checked)), R(e, t, n, r.name + r.value), i && ui(i.mark.bind(i), t, n, r.runs, 1 / 0, { style: r.checked });
}
function tR(e, t, n, r) {
	let i = e.label(t), { width: a, height: o, x: s, y: c } = n, l = a >= 2 && o >= 3 && P(i.name + i.value) <= a - 2;
	if (a >= 2 && o >= 2 && (N(e.canvas, i.checked, n), F(e.canvas, e.glyphs, n)), (a < 2 || o < 2) && i.checked.shape.stroke && e.dropped.lose(t.node.astId), l) eR(e.canvas, s + 1, c + 1, i);
	else {
		let t = String(e.keys.length + 1);
		e.budget.reserve(t.length + 2 + r), e.keys.push({
			prefix: t + `  ` + e.path.join(``),
			label: i
		}), a >= t.length + 2 && o >= 3 && (e.canvas.ownership && (e.canvas.ownership.owner = U(`label`, i.checked)), R(e.canvas, s + 1, c + 1, t));
	}
	if (!t.node.children.length) return;
	let u = {
		x: s + 1,
		y: c + 2,
		width: Math.max(0, a - 2),
		height: Math.max(0, o - 3)
	};
	e.path.push(i.name, ` / `), nR(e, t.node.children, u, r + Math.max(i.name.length, P(i.name)) + 3), e.path.length -= 2;
}
function nR(e, t, n, r) {
	let i = t.map((t) => e.items.get(t)), a = go(i.map((e) => e.box));
	for (let t of i) tR(e, t, EL(t.box, a, n), r);
}
function rR(e, t, n, r) {
	let { valueFormat: i, showValues: a } = wL(t.config.treemap ?? {}), o = _I(i), s = new Map(e.classes.map((e) => [e.name, e.styles])), c = {
		family: `monospace`,
		size: 1,
		weight: 400
	};
	return (e) => {
		let i = e.node, l = s.get(i.classSelector ?? ``) ?? [], u = iR(e, l, t), d = u.shape.fill || u.shape.stroke || u.text.fill;
		(t.styleCells ? vi(u, !1) : l.length || d) && n.lose(i.astId);
		let f = aL(iL(i.name, !!i.markdown, t, c, t.measurer), c, t.measurer);
		r.check(i.astId, f);
		let p = f.lines.flatMap((e, t) => t === 0 ? [...e] : [{
			text: ` `,
			style: 0
		}, ...e]), m = /@\d+$/.exec(i.astId)?.[0];
		return m && p.push({
			text: m,
			style: 0
		}), {
			runs: p,
			name: p.map((e) => e.text).join(``),
			value: a && e.value && Number.isFinite(e.value) ? `  ` + o(e.value) : ``,
			checked: u
		};
	};
}
function iR(e, t, n) {
	let r = e.fill - 1, i = e.node.children.length > 0, a = ot(n, (i ? `treemapSectionFill` : `treemapLeafFill`) + r) ?? ot(n, `cScale` + r), o = ot(n, `cScalePeer` + r), s = i ? ot(n, `treemapSectionLabelColor`) ?? ot(n, `cScaleLabel` + e.labelColor) : ot(n, r < 0 ? `treemapLeafLabelColor` : `cScaleLeafLabel` + r), c = [
		a && `fill:` + a,
		o && `stroke:` + o,
		s && `color:` + s
	].filter((e) => !!e);
	return S([...c, ...t], (e) => n.warn(e));
}
function aR(e, t, n) {
	vo(e, n);
	let { charset: r, maxWidth: i = 54 } = M(n.config), a = new de(n.limits.maxLayoutWork), o = new O(0, 0, n.styleCells, a), s = [...t.sections, ...t.leaves], c = new Set(s.map((e) => e.node.classSelector)), l = new Ee(n);
	for (let t of e.classes) c.has(t.name) || l.lose(t.astId);
	let u = new wu(n), d = {
		canvas: o,
		budget: a,
		dropped: l,
		path: [],
		glyphs: r === `ascii` ? rt : ho,
		items: new Map(s.map((e) => [e.node, e])),
		label: rR(e, n, l, u),
		keys: []
	}, f = t.title?.text ?? ``, p = t.title && l.theme(`treemapTitleColor`, e.titleAstId), m = p ? { foreground: p } : void 0;
	o.ownership && (o.ownership.owner = {
		role: `label`,
		...m && { style: m }
	}), t.title?.block ? (u.check(e.titleAstId, t.title.block), I(o, t.title.block, 0, 0, void 0, m)) : R(o, 0, 0, f);
	let h = f ? f.split(`
`).length : 0, g = {
		x: 0,
		y: h,
		width: Math.max(4, Math.min(i, 54)),
		height: 16
	};
	nR(d, e.roots, g, 0);
	let _ = o.rows > h ? h + g.height : h;
	return d.keys.forEach(({ prefix: e, label: t }, n) => {
		o.ownership && (o.ownership.owner = { role: `label` });
		let r = _ + n;
		eR(o, R(o, 0, r, e), r, t);
	}), l.finish(), u.finish(), o.ownership?.finish(0, 0, []), o.toString();
}
function* oR(e, t, n) {
	let r = t ? RegExp(`<|\\\\` + _.source + "|`[^`\\r\\n]+`", `gu`) : /</gu, i = /<img(?=[\s/>])/iy, a = n?.link && {
		cfg: n.link,
		open: !1,
		used: !1
	}, o = () => void 0, s = {};
	for (let t = r.exec(e); t; t = r.exec(e)) {
		if (t[0] !== `<`) continue;
		let c = t.index, l = ne(e, c);
		i.lastIndex = c;
		let u = l ? c + l[0].length : se(e, c, s, a, o);
		!u && n?.image && i.test(e) && (u = ce(e, c, i.lastIndex, s)), u <= c || (r.lastIndex = u, yield {
			start: c,
			end: u
		});
	}
}
function sR(e) {
	return e?.cssClass === `highlight`;
}
const cR = (e) => e === 10 || e === 13;
function lR(e, t, n) {
	let r = n + 1, i = r;
	for (; r < t;) {
		let t = e.charCodeAt(r);
		if (c(t)) i = ++r;
		else if (t === 45) r++;
		else break;
	}
	return i;
}
var uR = class {
	src;
	kinds;
	verbatim;
	text;
	len;
	n;
	offsets;
	holes;
	hole;
	w;
	p;
	kind = -1;
	seenToken = !1;
	digitsFrom = -1;
	digitsTo = -1;
	stringFails0 = -1;
	stringFails1 = -1;
	braceFrom = -1;
	braceAt = -2;
	yamlFails = 1 / 0;
	directiveFails = 1 / 0;
	constructor(e, t, n, r, i = !1) {
		this.src = e, this.kinds = r, this.verbatim = i;
		let a = n.mask ? eo(n) : n.text;
		this.text = i ? a : a + `
`, this.len = a.length, this.n = this.text.length, this.offsets = n.runs && new we(n.runs), this.holes = n.holes, this.hole = ir(n, t), this.p = oi(n, t), this.w = new et(((this.len - this.p) / r.charsPerToken | 0) + 8);
	}
	lexAll() {
		let { text: e, n: t } = this;
		if (!this.verbatim && this.kinds.trim !== !1) for (; this.p < this.len && s(e.charCodeAt(this.p));) this.p++;
		let n = -1;
		for (; this.p < t;) {
			let t = this.p, r = this.scan(t);
			r < 0 ? (this.seenToken = !0, n < 0 && (n = t), this.p = wt(e, t)) : (n >= 0 && (this.emit(A.Error, n, t), n = -1), this.recordMatch(t, r), this.p = r);
		}
		this.trivia(this.src.length + 1);
	}
	run() {
		return this.lexAll(), this.w.finish(this.src);
	}
	match(e, t) {
		return this.kind = e, t;
	}
	recordMatch(e, t) {
		let n = this.kind;
		n !== -1 && this.emit(n, e, t), this.isLeadingTrivia(n) || (this.seenToken = !0);
	}
	isLeadingTrivia(e) {
		return e === -1 || e === A.Newline || this.kinds.trivia?.[e] === 1;
	}
	boundary(e) {
		let t = this.text.charCodeAt(e);
		return e >= this.n || s(t) || t === 37 && this.text.charCodeAt(e + 1) === 37;
	}
	keywordOrId(e, t, n) {
		for (let [r, i] of t) {
			if (!this.text.startsWith(r, e)) continue;
			let t = e + r.length, a = lR(this.text, this.n, e);
			return a > t ? this.match(n, a) : this.match(i, t);
		}
		return -1;
	}
	keyword(e, t, n) {
		if (!this.text.startsWith(e, t)) return -1;
		let r = t + e.length;
		return this.boundary(r) ? this.match(n, r) : -1;
	}
	accessibility(e) {
		return this.accessibilityAt(a(this.text.charCodeAt(e)) ? this.blanks(e) : e);
	}
	accessibilityAt(e) {
		let { text: t } = this;
		if (t.startsWith(`accDescr`, e)) {
			let t = this.accDescr(e + 8);
			if (t >= 0) return this.match(this.kinds.accDescr, t);
		}
		if (t.startsWith(`accTitle`, e)) {
			let n = this.blanks(e + 8);
			if (t.charCodeAt(n) === 58) return this.match(this.kinds.accTitle, this.lineTail(n + 1));
		}
		if (t.startsWith(`title`, e)) {
			let n = e + 5;
			return this.match(this.kinds.title, a(t.charCodeAt(n)) ? this.lineTail(n + 1) : n);
		}
		return -1;
	}
	accDescr(e) {
		let { text: t } = this, n = this.blanks(e);
		if (t.charCodeAt(n) === 58) return this.lineTail(n + 1);
		let r = this.spaces(e);
		if (t.charCodeAt(r) !== 123) return -1;
		let i = this.brace(r + 1);
		return i < 0 ? -1 : i + 1;
	}
	string(e, t) {
		let n = t === 34;
		if (e < (n ? this.stringFails0 : this.stringFails1)) return -1;
		let { text: r, n: i } = this, a = e + 1;
		for (; a < i;) {
			let e = r.charCodeAt(a);
			if (e === t) return this.match(this.kinds.string ?? -1, a + 1);
			if (e === 92) {
				if (a + 1 >= i || xr(r.charCodeAt(a + 1))) break;
				a += 2;
			} else a++;
		}
		return n ? this.stringFails0 = a : this.stringFails1 = a, -1;
	}
	yaml(e) {
		let { text: t, n } = this;
		if (!t.startsWith(`---`, e)) return -1;
		let r = this.blanks(e + 3), i = this.newline(r);
		if (i === 0) return -1;
		let a = r + i;
		if (a >= this.yamlFails) return -1;
		let o = this.kinds.yaml ?? -1;
		for (let e = a + 1; e < n; e++) {
			if (!cR(t.charCodeAt(e - 1)) || !t.startsWith(`---`, e)) continue;
			let n = this.closer(e + 3);
			if (n >= 0) return this.match(o, n);
		}
		let s = t.startsWith(`---`, a) ? this.closer(a + 3) : -1;
		return s >= 0 ? this.match(o, s) : (this.yamlFails = a, -1);
	}
	directive(e) {
		let { text: t } = this;
		if (t.charCodeAt(e + 2) !== 123) return -1;
		let n = e + 3;
		if (n >= this.directiveFails) return -1;
		for (let e = t.indexOf(`}%%`, n); e !== -1; e = t.indexOf(`}%%`, e + 1)) {
			let t = this.closer(e + 3);
			if (t >= 0) return this.match(A.Directive, t);
		}
		return this.directiveFails = n, -1;
	}
	directiveOrComment(e) {
		let t = this.directive(e);
		return t >= 0 ? t : this.match(A.Comment, this.lineEnd(e + 2));
	}
	closer(e) {
		let t = this.newline(e);
		return t > 0 ? e + t : e >= this.n || s(this.text.charCodeAt(e)) ? e : -1;
	}
	newline(e) {
		return u(this.text, e);
	}
	newlineInSource(e) {
		let t = u(this.text, e);
		return t === 2 && e + 1 === this.len ? 1 : t;
	}
	blanks(e) {
		return p(this.text, e, a);
	}
	spaces(e) {
		return p(this.text, e, s);
	}
	digits(e) {
		if (e >= this.digitsFrom && e < this.digitsTo) return this.digitsTo;
		let t = e;
		for (; t < this.n && o(this.text.charCodeAt(t));) t++;
		return this.digitsFrom = e, this.digitsTo = t, t;
	}
	lineEnd(e) {
		return l(this.text, e);
	}
	lineTail(e) {
		let { text: t, n } = this, r = e;
		for (; r < n;) {
			let e = t.charCodeAt(r);
			if (cR(e) || e === 37 && t.charCodeAt(r + 1) === 37) break;
			r++;
		}
		return r;
	}
	brace(e) {
		let t = this.braceAt;
		return t !== -2 && e >= this.braceFrom && (t === -1 || e <= t) ? t : (this.braceFrom = e, this.braceAt = this.text.indexOf(`}`, e), this.braceAt);
	}
	source(e) {
		return e >= this.len ? this.src.length : this.offsets ? this.offsets.source(e) : e;
	}
	trivia(e) {
		let t = this.holes;
		for (let n = t[this.hole]; n && n.start < e; n = t[++this.hole]) n.kind === `comment` ? this.w.push(A.Comment, n.start, n.end) : n.kind === `directive` && this.w.push(A.Directive, n.start, n.end);
	}
	emit(e, t, n) {
		let r = this.source(t), i = Math.min(n, this.len), a = i > t ? this.source(i - 1) + 1 : r;
		this.holes.length > 0 && (this.trivia(r), a > r && (a = Tn(this.holes, this.hole, a))), this.w.push(e, r, a);
	}
};
function dR(e, t, n, r) {
	return (i, o) => o === 10 || o === 13 ? t(A.Newline, i + u(e, i)) : a(o) ? t(-1, p(e, i, a)) : r && o === 45 ? r(i) : o === 37 && e.charCodeAt(i + 1) === 37 ? n(i) : -1;
}
const fR = {
	b: `\b`,
	f: `\f`,
	n: `
`,
	r: `\r`,
	t: `	`,
	v: `\v`,
	0: `\0`
};
function pR(e, t = fR, n = !1) {
	let r = e.slice(1, -1);
	if (!r.includes(`\\`)) return r;
	let i = ``;
	for (let e = 0; e < r.length; e++) {
		let a = r[e] ?? ``;
		if (a.charCodeAt(0) !== 92 || n && e + 1 >= r.length) {
			i += a;
			continue;
		}
		let o = r[++e] ?? ``;
		i += t[o] ?? o;
	}
	return i;
}
function mR(e) {
	return pR(e);
}
const hR = (e) => gR.test(e), gR = /^(["'])`[^`]*`\1$/;
function _R(e) {
	let t = e.trim();
	return /[\t ]{2}/.test(t) ? t.replace(/[\t ]{2,}/g, ` `) : t;
}
function vR(e) {
	return _R(e.slice(e.indexOf(`title`) + 5));
}
function yR(e) {
	return _R(e.slice(e.indexOf(`:`, e.indexOf(`accTitle`)) + 1));
}
function bR(e) {
	let t = e.indexOf(`accDescr`) + 8;
	for (; a(e.charCodeAt(t));) t++;
	return e[t] === `:` ? _R(e.slice(t + 1)) : SR(xR(e.slice(e.indexOf(`{`, t) + 1, e.lastIndexOf(`}`)))).replace(/[\t ]{2,}/g, ` `).replace(/[\n\r]{2,}/g, `
`);
}
function xR(e) {
	let t = ``, n = 0, r = e.length;
	for (;;) {
		for (; n < r && s(e.charCodeAt(n));) n++;
		let i = n;
		for (; n < r && !xr(e.charCodeAt(n));) n++;
		if (n >= r) return t + e.slice(i);
		t += e.slice(i, ++n);
	}
}
function SR(e) {
	let t = ``, n = 0, r = e.length;
	for (; n < r;) {
		let i = n;
		for (; n < r && !s(e.charCodeAt(n));) n++;
		t += e.slice(i, n);
		let a = n;
		for (; n < r && s(e.charCodeAt(n));) n++;
		if (n === r) break;
		t += e.slice(CR(e, a, n), n);
	}
	return t;
}
function CR(e, t, n) {
	for (let r = n - 1; r > t; r--) if (xr(e.charCodeAt(r))) return r;
	return t;
}
const wR = Object.freeze({
	type: `Title`,
	word: `title`
});
function TR(e, t, n) {
	return {
		[e]: wR,
		[t]: {
			type: `AccTitle`,
			word: `accTitle`
		},
		[n]: {
			type: `AccDescr`,
			word: `accDescr`
		}
	};
}
function ER(e, t) {
	return e === `Title` ? vR(t) : e === `AccTitle` ? yR(t) : bR(t);
}
function ez(e, t) {
	let { start: n } = t;
	for (; n < t.end && a(e.charCodeAt(n));) n++;
	return {
		start: n,
		end: t.end
	};
}
function tz(e) {
	return (t, n, r) => {
		for (let i = 0; i < n.length; i++) {
			let a = n.start[i] ?? 0, o = n.end[i] ?? 0;
			if (a >= r) break;
			let s = nz(e, t, n.kind[i] ?? A.EOF, a, o, r);
			if (s !== void 0) return s;
		}
		return `INITIAL`;
	};
}
function nz(e, t, n, r, i, a) {
	return i < a ? e.unclosedOnLine && function(e, t, n, r) {
		let i = e.charCodeAt(n);
		return t === A.Error && (i === 34 || i === 39) && !/[\n\r]/.test(e.slice(n, r));
	}(t, n, r, a) ? `string` : void 0 : rz(e, t, {
		kind: n,
		start: r,
		end: i
	}, a);
}
function rz(e, t, n, r) {
	if (e.string !== void 0 && iz(t, e.string, n, r)) return `string`;
	let i = e.other?.(t, n.kind, n.start, n.end, r);
	if (i !== void 0) return i;
	let a = e.texts[n.kind]?.word;
	if (a) return az(t, a, n, r, n.kind === e.accDescr) ? a : void 0;
}
function iz(e, t, n, r) {
	if (n.kind === t && r < n.end) return !0;
	let i = e.charCodeAt(n.start);
	return n.kind === A.Error && (i === 34 || i === 39);
}
function az(e, t, n, r, i) {
	let o = n.start;
	for (; a(e.charCodeAt(o));) o++;
	return o += t.length, r <= o ? !1 : r < n.end || !(i && /^\s*\{/.test(e.slice(o, n.end)));
}
function oz(e, t, n, r = `label`) {
	if (!t.startsWith(`"`) && !t.startsWith(`'`)) return !1;
	let i = t[0] ?? `"`;
	return e.error(`UNCLOSED_STRING`, `Unclosed ${r}: the \`${i}\` has no closing \`${i}\`. Add \`${i}\` after the ${r}.`, n, { expected: [`\`${i}\``] }), !0;
}
function sz(e, t, n) {
	let r = /^[\t ]*(accDescr|accTitle)/.exec(t)?.[1];
	return r === `accDescr` ? (e.error(`UNCLOSED_ACC_DESCR`, "Unclosed accessible description: the `accDescr {` has no closing `}`, and `accDescr` without `{` takes a `:`. Write `accDescr: …` or `accDescr { … }`.", n), !0) : r === `accTitle` && (e.error(`UNEXPECTED_CHARACTER`, "Expected `:` after `accTitle`; write it as `accTitle: …`.", n, { expected: ["`:`"] }), !0);
}
function cz(e, t, n, r) {
	t === `accDescr` && n ? e.error(`UNCLOSED_ACC_DESCR`, "Unclosed accessible description: the `accDescr {` has no closing `}`. Write `accDescr { … }` or `accDescr: …`.", r) : e.error(`UNEXPECTED`, `Expected \`:\` after \`${t}\`; write it as \`${t}: …\`${t === `accDescr` ? " or `accDescr { … }`" : ``}.`, r, { expected: ["`:`"] });
}
function lz(e, t) {
	let n = e.trim();
	return t !== void 0 && n === `` ? t : n.length > 24 ? `\`${n.slice(0, 24)}…\`` : `\`${n}\``;
}
function uz(e, t) {
	return {
		start: e.start[t] ?? 0,
		end: e.end[t] ?? 0
	};
}
function dz(e, t, n, r, i = 0) {
	e?.isAt(t, n, i) && e.tested(r, t.start[n] ?? 0);
}
function fz(e, t) {
	let n = (e.get(t) ?? 0) + 1;
	return e.set(t, n), n === 1 ? t : `${t}@${n}`;
}
function pz(e) {
	return e.diagnostics.list.filter((e) => e.severity === `warning`);
}
function mz(e, t, n, r, i, a) {
	let o = {
		id: `doc`,
		type: `Document`,
		range: {
			start: n.start,
			end: n.end
		},
		children: n.children
	};
	return e.result(t, o, r, i, a);
}
var hz = class {
	src;
	i = 0;
	constructor(e) {
		this.src = e;
	}
	kind(e = this.i) {
		return this.tokens.kind[e] ?? A.EOF;
	}
}, gz = class extends hz {
	start(e) {
		return this.tokens.start[e] ?? 0;
	}
	end(e) {
		return this.tokens.end[e] ?? 0;
	}
};
const _z = Cr(A.Newline, A.EOF), vz = Object.freeze([A.Newline, A.EOF]);
var yz = class extends hz {
	pre;
	view;
	full;
	tokens;
	t;
	st = new ye();
	probe;
	mentions = /* @__PURE__ */ new Map();
	boundary;
	grammar;
	constructor(e, t, n, r, i) {
		if (super(e), this.pre = t, n && this.st.diagnostics.list.push(...t.diagnostics), this.view = r.view ? r.view(e, t) : ya(e, t.bodyStart, t.directives.map((e) => e.range)), this.full = r.lex(e, t.bodyStart, this.view), this.tokens = this.t = (r.tokens ?? ga)(this.full, r.trivia), this.boundary = r.boundary ?? _z, this.grammar = r, i !== void 0) {
			let n = this.probe = new be(e, i, r.probeFollows);
			t.frontMatter && n.offset < t.bodyStart ? n.outside(`frontMatter`) : n.trivia(this.full), n.lexed(n.offset, n.offset, r.probeMode(e, this.full, n.offset));
		}
	}
	range(e = this.i) {
		return uz(this.t, e);
	}
	readToken(e, t) {
		let { start: n, end: r } = this.range(e);
		return t(this.src, n, r, this.view);
	}
	raw(e = this.i) {
		return this.readToken(e, tn);
	}
	tested(e, t = this.i) {
		dz(this.probe, this.t, t, e, this.pre.bodyStart);
	}
	expect(e, t) {
		return this.probe !== void 0 && this.tested([e]), this.kind() !== e && this.fail([e], t), this.i++;
	}
	id(e) {
		return fz(this.mentions, e);
	}
	found() {
		let e = this.kind();
		return lr(e, e === A.EOF || e === A.Newline ? `` : this.raw());
	}
	fail(e, t) {
		return this.unexpected(e, t);
	}
	unexpected(e, t, n = this.grammar.expected?.names(e) ?? [], r = this.range()) {
		throw this.kind() === A.Error && this.unmatched(r, e), this.st.diagnostics.unexpected(`UNEXPECTED`, r, n, this.found(), void 0, t ?? this.failHint(e)), Ce;
	}
	unmatched(e, t) {}
	unclosedString(e, t) {
		if (oz(this.st.diagnostics, this.raw(), e, t)) throw Ce;
	}
	unexpectedChar(e, t, n = ``) {
		let r = t.length > 24 ? `${t.slice(0, 24)}…` : t;
		throw this.st.diagnostics.error(`UNEXPECTED_CHARACTER`, `Unexpected character \`${r}\`${n}.`, e), Ce;
	}
	failHint(e) {}
	skipNewlines(e) {
		for (;;) {
			if (this.tested(e), this.kind() !== A.Newline) return;
			this.i++;
		}
	}
	eachLine(e, t) {
		for (;;) {
			this.tested(e);
			let n = this.kind();
			if (n === A.EOF) return;
			n === A.Newline ? this.i++ : this.statement(() => t(n));
		}
	}
	lineEnd() {
		this.tested(vz);
		let e = this.kind();
		if (e !== A.EOF) {
			if (e !== A.Newline) {
				let { statements: t, onePerLine: n } = this.grammar;
				this.fail(vz, t?.includes(e) ? n : void 0);
			}
			this.i++;
		}
	}
	textStatement(e, t, n) {
		let r = this.i++, { type: i, word: a } = e, o = ez(this.src, this.range(r)), s = t[a] = ER(i, this.raw(r));
		n.push({
			id: this.id(a),
			type: i,
			range: o,
			text: s
		}), this.st.statement(a, o), this.lineEnd();
	}
	recover() {
		this.probe?.freeze(), this.i = _a(this.t, this.i, this.boundary);
	}
	statement(e) {
		try {
			e();
		} catch (e) {
			if (e !== Ce) throw e;
			this.recover();
		}
	}
	finishModel(e, t, n) {
		return mz(this.st, e, {
			start: this.pre.bodyStart,
			end: this.src.length,
			children: t
		}, this.full, n, this.probe);
	}
	finish(e, t, n, r) {
		let { st: i, pre: a } = this, o = pz(i), s = t.title || a.frontMatter?.title, c = Object.freeze({
			...e,
			...s ? { title: s } : {},
			accTitle: t.accTitle,
			accDescr: t.accDescr,
			warnings: Object.freeze(o)
		});
		return this.finishModel(c, n, r);
	}
};
function bz(e) {
	let t = e.length;
	for (; t > 0 && a(e.charCodeAt(t - 1));) t--;
	return e.slice(0, t);
}
function xz(e) {
	return e.length;
}
function Sz(e) {
	return e.slice(1, -1);
}
function Cz(e) {
	return bz(e);
}
function wz(e) {
	return e.trim().slice(3).trim();
}
function Tz(e) {
	let t = e.trim();
	return t.substring(5, t.length - 1);
}
function Ez(e) {
	return e.trim().slice(2).trim();
}
function eB(e) {
	let t = e.endsWith(`/`);
	return {
		name: t ? e.slice(0, -1) : e,
		directory: t
	};
}
function tB(e) {
	return e.length >= 2 && /^`[^`]*`$/.test(e);
}
function nB(e, t) {
	return t ? `${e}/` : e;
}
function rB(e) {
	return e === `` ? `none` : e;
}
const iB = `title`, aB = `accTitle`, oB = `accDescr`;
function sB(e, t = Te) {
	let n = (e) => e === A.Newline || t[e] === 1, r = 0;
	for (let t = 0; t < e.length; t++) n(e.kind[t] ?? A.EOF) || r++;
	let i = new Uint16Array(r), a = new Uint32Array(r), o = new Uint32Array(r), s = new Uint32Array(r), c = new Uint8Array(r), l = 0, u = 1;
	for (let t = 0; t < e.length; t++) {
		let r = e.kind[t] ?? A.EOF;
		r === A.Newline && (u = 1), n(r) || (i[l] = r, a[l] = e.start[t] ?? 0, o[l] = e.end[t] ?? 0, s[l] = t, c[l] = u, u = 0, l++);
	}
	return {
		kind: i,
		start: a,
		end: o,
		index: s,
		lineStart: c,
		length: r
	};
}
function cB(e, t) {
	let n = t;
	for (; n < e.length && (e.kind[n] ?? A.EOF) !== A.EOF && e.lineStart[n] !== 1;) n++;
	return Math.min(n, Math.max(e.length - 1, 0));
}
function lB(e) {
	let t = e.split(`
`, 1)[0] ?? ``;
	return t.length > 24 || t !== e ? `${t.slice(0, 24)}…` : t;
}
function uB(e, t, n) {
	return `Expected ${i(e)}, got ${t}${n ? `; ${n}` : ``}.`;
}
function dB(e, t, n, r, i) {
	throw e.error(t, n, r, i), Ce;
}
function fB(e, t, n, r) {
	return {
		expected: e,
		...t ? {} : { related: [{
			message: `the next ${n}`,
			range: r
		}] }
	};
}
var pB = class {
	tokens;
	diagnostics;
	code;
	unit;
	found;
	active;
	seen = !1;
	constructor(e, t, n, r, i) {
		this.tokens = e, this.diagnostics = t, this.code = n, this.unit = r, this.found = i;
	}
	markItem() {
		this.seen = !0;
	}
	reset() {
		this.seen = !1, this.active = void 0;
	}
	check(e, t) {
		if (!(this.tokens.lineStart[t] !== 1 && (e < 0 || this.tokens.lineStart[e] !== 1))) {
			this.active = void 0;
			return;
		}
		if (!this.seen) return;
		let n = {
			start: this.tokens.start[t] ?? 0,
			end: this.tokens.end[t] ?? 0
		}, r = this.found(t);
		this.active ? (this.active.related ??= []).push({
			message: `${r} starts another ${this.unit}`,
			range: n
		}) : this.active = this.diagnostics.warning(this.code, `${r} starts a second ${this.unit} on this line. It is read as a ${this.unit} of its own, indented by the blanks before it, so it may nest under the ${this.unit} before it. Put each ${this.unit} on its own line.`, n);
	}
};
function mB(e) {
	return !e.includes(`ﬂ`) && !e.includes(`¶ß`) ? e : e.replace(/ﬂ°(?!°)(\w+)¶ß/g, (e, t) => ee(`&${t};`, 0) ? e : `#${t};`).replace(/ﬂ°°/g, `&#`).replace(/ﬂ°/g, `&`).replace(/¶ß/g, `;`);
}
const hB = (e) => e.includes(`#`) ? e.replace(/#(\w+);/g, (e, t) => {
	let n = /^\d+$/.test(t) ? `&#${t};` : `&${t};`;
	return n[1] === `#` || ee(n, 0) ? n : e;
}) : e;
function gB(e, t) {
	if (e.charCodeAt(t) !== 35) return -1;
	let n = t + 1;
	for (; n < e.length && c(e.charCodeAt(n));) n++;
	return n > t + 1 && e.charCodeAt(n) === 59 ? n + 1 : -1;
}
function _B(e, t, n) {
	return /^\d+$/.test(e.slice(t + 1, n - 1));
}
function vB(e, t, n) {
	let r = (e) => {
		let t = new e.constructor(n);
		return t.set(e.subarray(0, Math.min(e.length, n))), t;
	};
	return [r(e), r(t)];
}
const yB = `treeView`, bB = `treeView-beta`, xB = [bB, yB], SB = (e) => e === `treeView` || e === `treeView-beta`, CB = {
	TreeViewBeta: 16,
	AccDescr: 17,
	AccTitle: 18,
	Title: 19,
	ClassAnnotation: 20,
	IconAnnotation: 21,
	DescAnnotation: 22,
	Indentation: 23,
	QuotedName: 24,
	BareName: 25
}, wB = Cr(A.Comment, A.Directive);
CB.TreeViewBeta, CB.AccDescr, CB.AccTitle, CB.Title, CB.ClassAnnotation, CB.IconAnnotation, CB.DescAnnotation, CB.Indentation, CB.QuotedName, CB.BareName, A.Newline, A.Comment, A.Error;
const TB = (e) => e === 9472 || e === 9473, EB = (e) => e === 9474 || e === 9475, eV = (e) => e === 9492 || e === 9495 || e === 9500 || e === 9507, tV = (e) => TB(e) || EB(e) || eV(e), nV = /^\s*%%/, rV = /^\s*(title[\t ]|accTitle[\t ]*:|accDescr[\t ]*[:{])/, iV = { kind: `none` }, aV = {
	"empty-node": `Empty node — expected a filename or directory name after the box-drawing prefix`,
	indent: `Unexpected indentation without box-drawing characters. In box-drawing format, use ├── or └── prefixes for indented nodes.`
};
function oV(e, t) {
	let n = t;
	for (; n < e.length && !tV(e.charCodeAt(n));) n++;
	if (n >= e.length) return iV;
	let r = cV(e, t), i = (t) => e.slice(t.start, t.end), a = r.findIndex((e) => SB(i(e).trim()));
	if (a < 0) return iV;
	let o = sV(r.slice(a + 1).map(i));
	if (o === 0) return iV;
	let c = new mV(e, e.length - t), l, u = (e) => {
		l && c.lineBreak(l.end, l.next), l = e;
	}, d = [], f = (e, t, n, r) => {
		d.push({
			code: e,
			message: aV[e],
			line: t + 1,
			start: n.start,
			end: n.end,
			at: r
		});
	};
	for (let e = 0; e < r.length; e++) {
		let t = r[e], n = i(t);
		if (e <= a || lV(n)) {
			u(t), c.copy(t.start, t.end);
			continue;
		}
		if (uV(n)) continue;
		let l = fV(n);
		if (l) {
			let r = pV(n, l.index, t.start);
			if (!r) {
				f(`empty-node`, e, t, t.start + l.index);
				continue;
			}
			u(t);
			let i = Math.round(l.col / o) + 1;
			c.indent(4 * i, t.start, (r.map[0] ?? t.start + 1) - 1), c.mapped(r.text, r.map);
			continue;
		}
		let d = dV(n);
		d !== `only` && (d === `none` && s(n.charCodeAt(0)) ? f(`indent`, e, t, t.start) : (u(t), c.copy(t.start, t.end)));
	}
	let [p, ...m] = d;
	return p ? {
		kind: `error`,
		errors: [p, ...m],
		rewrite: c.finish()
	} : {
		kind: `rewrite`,
		rewrite: c.finish()
	};
}
function sV(e) {
	let t = !1, n = 0;
	for (let r of e) if (!(lV(r) || uV(r))) {
		if (t ||= dV(r) !== `none`, n === 0) {
			let e = fV(r)?.col ?? 0;
			e > 0 && (n = e);
		}
		if (t && n > 0) break;
	}
	return t ? n === 0 ? 4 : n : 0;
}
function cV(e, t) {
	let n = e.length, r = [];
	for (let i = t;;) {
		let t = l(e, i);
		if (t >= n) return r.push({
			start: i,
			end: n,
			next: n
		}, {
			start: n,
			end: n,
			next: n
		}), r;
		let a = t + u(e, t);
		r.push({
			start: i,
			end: t,
			next: a
		}), i = a;
	}
}
function lV(e) {
	return e.trim() === `` || nV.test(e) || rV.test(e);
}
function uV(e) {
	for (let t = 0; t < e.length; t++) {
		let n = e.charCodeAt(t);
		if (!s(n) && !EB(n)) return !1;
	}
	return e.length > 0;
}
function dV(e) {
	let t = !0, n = !1;
	for (let r = 0; r < e.length; r++) {
		let i = e.charCodeAt(r);
		tV(i) ? n = !0 : s(i) || (t = !1);
	}
	return n ? t ? `only` : `some` : `none`;
}
function fV(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e.charCodeAt(n);
		if (eV(r)) return {
			index: n,
			col: t
		};
		if (r === 9) {
			t += 4;
			continue;
		}
		let i = gB(e, n);
		if (i > 0) {
			let r = _B(e, n, i) ? 3 : 2;
			t += i - n + r, n = i - 1;
		} else t++;
	}
}
function pV(e, t, n) {
	let r = t + 1;
	for (; r < e.length && TB(e.charCodeAt(r));) r++;
	for (; r < e.length && (e.charCodeAt(r) === 32 || e.charCodeAt(r) === 9);) r++;
	let i = e.length;
	for (; i > r && s(e.charCodeAt(i - 1));) i--;
	if (i <= r) return;
	let a = ``, o = [];
	for (let t = r; t < i; t++) if (e.charCodeAt(t) === 9) {
		a += ` `.repeat(4);
		for (let e = 0; e < 4; e++) o.push(n + t);
	} else a += e[t], o.push(n + t);
	return {
		text: a,
		map: o
	};
}
var mV = class {
	input;
	parts = [];
	n = 0;
	first;
	last;
	constructor(e, t) {
		this.input = e;
		let n = Math.max(16, t + (t >> 1));
		this.first = new Uint32Array(n), this.last = new Uint32Array(n);
	}
	copy(e, t) {
		this.reserve(t - e);
		for (let n = e; n < t; n++) this.put(n, n);
		this.parts.push(this.input.slice(e, t));
	}
	indent(e, t, n) {
		this.reserve(e);
		for (let r = 0; r < e; r++) this.put(t, n);
		this.parts.push(` `.repeat(e));
	}
	mapped(e, t) {
		this.reserve(e.length);
		for (let e of t) this.put(e, e);
		this.parts.push(e);
	}
	lineBreak(e, t) {
		this.reserve(1), this.put(e, Math.max(e, t - 1)), this.parts.push(`
`);
	}
	finish() {
		return {
			text: this.parts.join(``),
			first: this.first.slice(0, this.n),
			last: this.last.slice(0, this.n)
		};
	}
	put(e, t) {
		this.first[this.n] = e, this.last[this.n] = t, this.n++;
	}
	reserve(e) {
		this.n + e <= this.first.length || ([this.first, this.last] = vB(this.first, this.last, Math.max(this.first.length * 2, this.n + e)));
	}
};
export { oB as ACC_DESCR, aB as ACC_TITLE, sk as ARROW_HEADS, wP as Bounds, wu as ChartEmphasis, Su as ChartGrid, il as ClassBuilder, Eu as DOMAIN_META, m2 as GANTT_METRICS, yI as GOLDEN_RATIO, yB as HEADER, xB as HEADERS, bB as HEADER_BETA, T3 as JSON_METRICS, y7 as KANBAN_DATA_EMPTY, v7 as KANBAN_DECORATION_BEFORE_ITEM, _7 as KANBAN_ITEM_WITHOUT_COLUMN, b7 as KANBAN_SHAPE, bI as MAX_TILE_WEIGHT, $ as MINDMAP_METRICS, gz as OffsetTokenParser, ok as PARTICIPANT_KINDS, cd as PX_END, rT as RAILROAD_COLOUR_KEYS, wE as REQUIREMENT_METRICS, Tk as REVERSE_ARROWS, uR as RuleLexer, yz as RuleParser, fO as SANKEY_CYCLE, pO as SANKEY_INVALID_VALUE, mO as SANKEY_VALUE_TRAILING_TEXT, pB as SameLineTracker, CB as T, mP as TIMELINE_METRICS, iB as TITLE, wR as TITLE_STATEMENT, CL as TREEMAP_DEFAULTS, vI as TREEMAP_METRICS, wB as TREEVIEW_TRIVIA, hz as TokenParser, ev as WEEKDAYS, dB as abortStatement, bR as accDescrValue, yR as accTitleValue, cz as accessibilityAsName, cv as add, ov as addDays, a5 as aliasEdgeId, hB as ampEntities, rD as angled, wI as applyClassFont, pp as arrowheads, TL as ascii_exports, vF as ascii_exports$1, CC as ascii_exports$10, TS as ascii_exports$11, pS as ascii_exports$12, f7 as ascii_exports$13, g3 as ascii_exports$14, p3 as ascii_exports$15, n3 as ascii_exports$16, S4 as ascii_exports$17, T2 as ascii_exports$18, C0 as ascii_exports$19, sP as ascii_exports$2, of as ascii_exports$20, tf as ascii_exports$21, ed as ascii_exports$22, _u as ascii_exports$23, uc as ascii_exports$24, bM as ascii_exports$3, tk as ascii_exports$4, xD as ascii_exports$5, SE as ascii_exports$6, vw as ascii_exports$7, aw as ascii_exports$8, EC as ascii_exports$9, eF as authoredColours, n2 as autoTicks, Cz as bareValue, aL as blockOf, oV as boxDrawing, o3 as causeCount, xu as chartLabel, ul as classTitle, wz as classValue, Tj as clear, gw as closedRoundCurve, aC as code, dR as commonTrivia, xN as completeLayout, _l as configDefaults, mB as decodePlaceholders, Ez as descValue, Tu as domainTitle, Sf as drawFolded, np as drawFramed, xj as drawRun, i5 as edgeId, TM as endsOnSymbols, vP as envOf, sd as erConfigDefaults, lB as excerpt, uB as expectedMessage, mz as finishDocument, wm as flowchartConfigDefaults, Ek as fontsOf, vv as format, yP as groupsOf, vB as grow, sR as highlighted, Tz as iconValue, lR as idEnd, xz as indentValue, T8 as indexPath, a2 as intervalTicks, sL as isBoxRun, cR as isBreak, hR as isMarkdownString, tv as isValid, f3 as ishikawaLabelSource, s3 as ishikawaLabels, e6 as jsonConfigDefaults, sS as kanbanBoardOrder, t9 as kanbanConfigDefaults, T9 as kanbanLayoutInput, vT as keepsSpaces, w8 as keyPath, oR as labelTagRanges, El as layoutClass, yd as layoutEr, c1 as layoutFlowchart, h5 as layoutJson, x9 as layoutKanban, ET as layoutRailroad, dD as layoutRequirement, ij as layoutSequence, bN as layoutState, SP as line, sB as lineTokens, iD as linesOf, tB as markdownName, _p as marker, cl as marker$1, hp as markerReach, mp as markerTrim, sl as markerTrim$1, ol as markers, el as memberLabel, fz as mentionId, cB as nextLineStart, rB as nodeIcon, eB as nodeName, ip as nodePaint, S8 as numberProblem, _R as oneLine, bj as openHead, sh as outlinePoints, hS as outlineRows, CP as overflow, dC as packetConfig, nC as packetConfigDefaults, fC as packetLabelSource, uF as paints, m4 as paints$1, w2 as paints$2, CI as parseClassFont, dy as parseDuration, cy as parseStrict, pz as parseWarnings, TC as pieSum, EP as placeTitle, bL as placed, xL as placedBlock, yL as placedWithWidth, c3 as plainLabel, ap as plainLine, l3 as plainTitle, yl as prepare, md as prepareEr, d5 as prepareJson, wS as prepareMindmap, uD as prepareRequirement, E9 as priorityWarning, dz as probeTested, lz as quoteFound, Sz as quotedValue, ww as railroadConfigDefaults, py as readEndDate, ax as readPath, fy as readStartDate, b8 as readString, iL as readTreemapLabel, wM as rectPolygon, _w as relativeRadius, y1 as renderFlowchart, CS as rootFontWeight, Cj as row, hO as sankeyConfigDefaults, ek as sankeyLayoutConfig, _k as sequenceMetrics, i3 as sideOf, bP as slotOf, rC as span, q as splitClassName, iN as stateConfigDefaults, sN as stateMetrics, h2 as stateOf, fB as strayBlankExtra, mR as stringValue, Sj as stub, eu as styleCache, au as styleSources, tz as textProbeMode, TR as textStatements, ER as textValue, TI as textWidth, lS as ticketUrl, u2 as timeFormat, TP as titleBlock, vR as titleValue, uz as tokenRange, SL as treemapConfigDefaults, _I as treemapValueFormat, wL as treemapValueOptions, iC as trimmed, _L as truncateBlock, nL as truncateWithWidth, fd as typeLabel, oz as unclosedLabel, pR as unquote, sz as unreadAccessibility, cA as walk, aF as warnUnreadPalettes, fc as withPlacementKeys, ez as withoutIndent, nB as writtenName };
