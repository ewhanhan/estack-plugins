import { __exportAll as e } from "./rolldown-runtime.js";
import { DEFAULT_LIMITS as t, LIMIT_CODES as n, checkColor as r, checkCssColor as i, checkDepth as a, checkLimit as o, diagramStart as s, formatExpected as c, formatList as l, isBlank as u, isDigit as d, isLetter as f, isSpace as p, isWord as m, newlineAt as h, pathBuilder as g, preprocess as _, resolveLimits as v, rotate as y, scanWhile as b, styleText as x, transforms as S, translate as C, writeFragment as ee } from "./part00.js";
import { Style as w, checkStyle as T, decodeEntities as te, growRect as E, isMonotoneMeasurer as D, layoutLabel as ne, layoutLiteralLine as re, pxProfile as ie } from "./part01.js";
import { DEFAULT_CURVE as ae, ExpectedTable as oe, ID_CONTROL as se, ID_RESERVED as ce, Kind as O, NON_NEGATIVE as le, ParseState as ue, Probe as de, ProbeCursor as fe, RectUnion as pe, STOP as k, SourceOffsets as me, StateLexer as he, TokenCursor as ge, TokenWriter as _e, blockArrowPolygon as ve, blockArrowReach as ye, blockArrowSize as be, blockLabelSource as xe, blockLabels as Se, blockStyles as Ce, capRy as we, centreX as Te, centreY as Ee, charTable as et, circle as tt, codePointEnd as nt, configNumber as rt, configRanges as it, cook as at, curveResolver as ot, cylinder as st, cylinderPath as ct, cylinderRim as lt, diamond as ut, doubleCircle as dt, drawPoly as ft, dropAt as pt, edgeLabel as mt, eofNote as ht, firstHole as gt, fixedPaint as _t, foundText as vt, frameLines as yt, framedRect as bt, hexagon as xt, idEscaper as St, isComposite as Ct, isLineEnd as wt, kindSet as A, leanLeft as Tt, leanRight as Et, localOffset as en, lowerCode as tn, nodeId as nn, odd as rn, openSvgRoot as an, paletteSlots as on, placeGrid as sn, readLabel as cn, rect as ln, ring as un, roundedPolygon as dn, routePath as fn, shownValue as pn, sizeGrid as mn, skipTo as hn, sourceView as gn, stadium as _n, swimlaneInLayers as vn, syncTo as yn, tagsOnly as bn, textStyle as xn, themePads as Sn, trapezoidBottom as Cn, trapezoidTop as wn, unionRects as Tn, useMaxWidth as En } from "./part02.js";
import { GOLDEN_RATIO as er, MAX_TILE_WEIGHT as tr, OffsetTokenParser as nr, RuleLexer as rr, RuleParser as ir, SANKEY_CYCLE as ar, SANKEY_INVALID_VALUE as or, SANKEY_VALUE_TRAILING_TEXT as sr, TITLE_STATEMENT as cr, TREEMAP_DEFAULTS as lr, TREEMAP_METRICS as j, accDescrValue as ur, accTitleValue as dr, accessibilityAsName as fr, applyClassFont as pr, arrowheads as mr, blockOf as hr, causeCount as gr, closedRoundCurve as _r, commonTrivia as vr, decodePlaceholders as yr, finishDocument as br, highlighted as xr, idEnd as Sr, isBoxRun as Cr, isBreak as wr, isMarkdownString as Tr, ishikawaLabelSource as Er, ishikawaLabels as ei, marker as ti, markerReach as ni, markerTrim as ri, packetConfig as ii, packetConfigDefaults as ai, packetLabelSource as oi, parseClassFont as si, parseWarnings as ci, placed as li, placedBlock as ui, placedWithWidth as di, plainLabel as fi, plainTitle as pi, quoteFound as mi, readTreemapLabel as hi, relativeRadius as gi, sankeyConfigDefaults as _i, sankeyLayoutConfig as vi, sideOf as yi, span as bi, stringValue as xi, textProbeMode as Si, textStatements as Ci, textValue as wi, textWidth as Ti, titleValue as Ei, tokenRange as ea, treemapValueFormat as ta, treemapValueOptions as na, trimmed as ra, truncateBlock as ia, truncateWithWidth as aa, unclosedLabel as oa, unreadAccessibility as sa, withoutIndent as ca } from "./part03.js";
import { XYCHART_METRICS as la, bandScale as ua, clamp as da, clipSegment as fa, finiteValue as pa, isBuiltinIcon as ma, linePath as ha, linearScale as ga, parseTreeView as _a, place as M, resolveIcon as va, scaledUnknownIcon as ya, slotOutline as ba, slotTint as xa, spansZero as Sa, textMeasure as Ca, ticks as wa, tokenText as Ta, tokenValue as Ea, treeViewConfigDefaults as eo, treeViewOptions as to, treeViewUseMaxWidth as no, truncateLineWithEllipsis as ro, v12Text as io, visitDrawn as ao, warnIconsNotRendered as oo } from "./part04.js";
import { FONT_WEIGHT as so, KeepTextLexer as co, SCORE as lo, TableParser as uo, bodySourceView as fo, drawnRects as po, drawnScore as mo, envOf as ho, faceOf as go, fontsOf as _o, journeyConfigDefaults as vo, journeyLabels as yo, journeyMetrics as bo, lineEnd as xo, parsePreamble as So, tokenCursor as Co } from "./part05.js";
function wo(e, t) {
	if (e.lines.length !== 0) return {
		x: t.x + (t.width - e.width) / 2,
		y: t.y + (t.height - e.height) / 2,
		width: e.width,
		height: e.height,
		text: e
	};
}
function To(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.actors) n !== `` && !t.has(n) && t.set(n, t.size);
	return t;
}
function Eo(e, t) {
	let { m: n } = e, r = [], i = 0, a = n.legendTop;
	for (let [o, s] of t) {
		let t = e.measure(o, e.fonts.legend, n.maxLabelWidth);
		r.push({
			actor: o,
			dot: {
				actor: o,
				slot: s,
				cx: n.legendDotX,
				cy: a,
				r: n.dotRadius
			},
			label: {
				x: n.legendTextX + 2 * n.boxTextMargin,
				y: a + n.legendBaseline - t.baseline,
				width: t.width,
				height: t.height,
				text: t
			}
		}), i = Math.max(i, t.width);
		let c = Math.min(-n.dotRadius, n.legendBaseline - t.baseline), l = Math.max(n.dotRadius, n.legendBaseline - t.baseline + t.height);
		a += Math.max(n.legendRow, l - c);
	}
	return {
		legend: r,
		widest: i
	};
}
const es = (e) => Number.isNaN(e) || e < lo.min || e > lo.max;
function ts(e, t) {
	let n = t.filter((e) => es(e.score));
	if (n.length === 0) return;
	let r = n.slice(0, 5).map((e) => `${JSON.stringify(e.name.trim())} (${e.score})`).join(`, `), i = n.length > 5 ? ` and ${n.length - 5} more` : ``;
	e.warn({
		code: `JOURNEY_SCORE`,
		message: `Journey scores are drawn from ${lo.min} to ${lo.max}: ${r}${i}. A score that is not a number is drawn at ${lo.mid}, others at the nearest end.`
	});
}
function ns(e, t) {
	if (t.sectionIndex !== void 0 && e.sections[t.sectionIndex]) return t.sectionIndex;
	for (let n = e.sections.length - 1; n >= 0; n--) if (e.sections[n].name === t.section) return n;
}
function rs(e, t) {
	let { m: n } = t, r = e.tasks, i = r.map((e) => t.measure(e.name, t.fonts.task, n.width, !0)), a = i.map((e) => Math.max(n.width, e.width)), o = /* @__PURE__ */ new Map(), s = ``;
	return r.forEach((e, i) => {
		if (e.section === s) return;
		s = e.section;
		let c = i + 1;
		for (; r[c]?.section === e.section;) c++;
		let l = (c - i - 1) * n.taskMargin;
		for (let e = i; e < c; e++) l += a[e];
		let u = t.measure(e.section, t.fonts.task, l, !0), d = (u.width - l) / (c - i);
		if (d > 0) for (let e = i; e < c; e++) a[e] = a[e] + d;
		o.set(i, u);
	}), {
		names: i,
		widths: a,
		runs: o
	};
}
const is = (e, t) => {
	let n = 0;
	for (let r of e) n = Math.max(n, r.height - t);
	return n;
};
function as(e, t, n, r) {
	let { m: i } = t, a = e.tasks, { names: o, widths: s, runs: c } = rs(e, t), l = is(c.values(), i.height), u = {
		tasks: l,
		faces: l + is(o, i.height)
	}, d = i.taskRows * i.height + i.diagramMarginY + u.tasks, f = [], p = [], m, h = 0, g = n;
	return a.forEach((t, n) => {
		let l = c.get(n);
		if (l) {
			let r = 1;
			for (; a[n + r]?.section === t.section;) r++;
			let o = ns(e, t);
			m = f.length, h = m % 8;
			let c = (r - 1) * i.taskMargin;
			for (let e = n; e < n + r; e++) c += s[e];
			let u = {
				x: g,
				y: i.bandTop,
				width: c,
				height: Math.max(i.height, l.height)
			}, d = wo(l, u);
			f.push({
				...u,
				ast: o === void 0 ? `s:${t.section}` : e.sections[o].ast,
				...o === void 0 ? {} : { section: o },
				name: t.section,
				slot: h,
				...d ? { label: d } : {}
			});
		}
		let _ = o[n], v = s[n], y = {
			x: g,
			y: d,
			width: v,
			height: Math.max(i.height, _.height)
		}, b = g + v / 2, x = wo(_, y), S = [];
		for (let e of t.people) {
			let n = r.get(e);
			if (n === void 0) continue;
			let a = t.mentions?.[S.length];
			S.push({
				actor: e,
				...a === void 0 ? {} : { ast: a },
				slot: n,
				cx: g + i.dotStart + S.length * i.dotStep,
				cy: d,
				r: i.dotRadius
			});
		}
		p.push({
			...y,
			ast: t.ast,
			index: n,
			slot: h,
			...m === void 0 ? {} : { band: m },
			...x ? { label: x } : {},
			drawnScore: mo(t.score),
			line: {
				x: b,
				y1: d,
				y2: Math.max(xo(i) + u.faces, d)
			},
			face: go(i, b, t.score, u.faces),
			dots: S
		}), g += v + i.taskMargin;
	}), {
		bands: f,
		tasks: p,
		drops: u
	};
}
function os(e, t, n, r) {
	let { m: i } = e, a = n.at(-1), o = a ? a.x + a.width : t, s = i.activityStroke, c = o + i.taskMargin, l = c - i.headReach * s, u = i.activityRows * i.height + r, d = l - i.headBack * s;
	return {
		y: u,
		x1: t,
		x2: l,
		strokeWidth: s,
		head: g().moveTo(d, u - i.headHalf * s).lineTo(d, u + i.headHalf * s).lineTo(c, u).close().done()
	};
}
function ss(e, t, n) {
	if (e.title === void 0) return;
	let r = t.measure(e.title, t.fonts.title, 1 / 0), i = r.lines.length - 1;
	if (i < 0) return;
	let a = (e) => r.baselines?.[e] ?? e * r.lineHeight + r.baseline;
	return {
		x: n,
		y: t.m.titleBaseline - r.baseline - (a(i) - a(0)),
		width: r.width,
		height: r.height,
		text: r
	};
}
function cs(e, t) {
	let n = ho(t), { m: r } = n;
	ts(n, e.tasks);
	let i = To(e), { legend: a, widest: o } = Eo(n, i), s = 2 * r.boxTextMargin, c = i.size === 0 ? r.leftMargin : Math.max(r.leftMargin, r.legendTextX + s + o + s), { bands: l, tasks: u, drops: d } = as(e, n, c, i), f = os(n, c, u, d.faces), p = ss(e, n, c), m = {
		legend: a,
		bands: l,
		tasks: u,
		activity: f,
		left: c,
		...p ? { title: p } : {}
	}, h = Tn(po(r, m));
	return {
		units: `px`,
		...m,
		bounds: {
			x: h.x - r.diagramMarginX,
			y: h.y - r.diagramMarginY,
			width: h.width + 2 * r.diagramMarginX,
			height: h.height + 2 * r.diagramMarginY
		}
	};
}
const N = {
	Journey: 16,
	Title: 17,
	AccTitle: 18,
	AccTitleValue: 19,
	AccDescr: 20,
	AccDescrValue: 21,
	AccDescrMultiline: 22,
	AccDescrMultilineValue: 23,
	AccDescrMultilineEnd: 24,
	Section: 25,
	TaskName: 26,
	TaskData: 27,
	Colon: 28,
	Eof: 29,
	Invalid: 30
};
N.Journey, N.Title, N.AccTitle, N.AccTitleValue, N.AccDescr, N.AccDescrValue, N.AccDescrMultilineValue, N.Section, N.TaskName, N.TaskData, N.Colon, N.Eof, N.Invalid, O.Newline, O.Error;
const ls = {
	INITIAL: 0,
	acc_title: 1,
	acc_descr: 2,
	acc_descr_multiline: 3
}, us = [
	`INITIAL`,
	`acc_title`,
	`acc_descr`,
	`acc_descr_multiline`
], ds = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 90 || e >= 97 && e <= 122 || e === 95, fs = (e) => e === 35 || e === 10 || e === 59, ps = (e) => fs(e) || e === 58, ms = {
	charsPerToken: 8,
	crlf: `keep`,
	dropSpace: !1
};
function hs(e, t, n, r) {
	return new gs(e, t, n, ms).run(r, us, N.Eof);
}
var gs = class extends co {
	endKind() {
		switch (this.state) {
			case ls.acc_title: return N.AccTitleValue;
			case ls.acc_descr: return N.AccDescrValue;
			case ls.acc_descr_multiline: return N.AccDescrMultilineValue;
			default: return N.Eof;
		}
	}
	emit(e, t, n, r = n) {
		return super.emit(e, t, n, r), !0;
	}
	runOf(e, t) {
		let n = e;
		for (; n < this.n && !t(this.text.charCodeAt(n));) n++;
		return n;
	}
	oneChar(e) {
		return e + (this.raw.charCodeAt(e) === 13 && this.raw.charCodeAt(e + 1) === 10 ? 2 : 1);
	}
	step(e) {
		switch (this.state) {
			case ls.INITIAL:
				this.initial(e);
				return;
			case ls.acc_title:
			case ls.acc_descr:
				this.accValue();
				return;
			default: this.accDescrMultiline(e);
		}
	}
	initial(e) {
		let { text: t, p: n } = this;
		if (e === 37 && t.charCodeAt(n + 1) !== 123) return this.emit(O.Comment, n, this.lineEnd(n));
		if (e !== 125) {
			let e = this.oneChar(n);
			if (t.charCodeAt(e) === 37 && t.charCodeAt(e + 1) === 37) return this.emit(O.Comment, n, this.lineEnd(e));
		}
		if (e === 10) {
			let e = n + 1;
			for (; t.charCodeAt(e) === 10;) e++;
			return this.emit(O.Newline, n, e);
		}
		if (p(e)) return this.p = this.spaces(n), !0;
		if (e === 35) return this.emit(O.Comment, n, this.lineEnd(n));
		let r = tn(e);
		if (r === 106 && this.literal(`journey`, n) && !ds(t.charCodeAt(n + 7))) return this.emit(N.Journey, n, n + 7);
		if (r === 116 && this.keywordLine(`title`, N.Title, fs) || r === 97 && this.acc() || r === 115 && this.keywordLine(`section`, N.Section, ps)) return !0;
		if (!ps(e)) return this.emit(N.TaskName, n, this.runOf(n, ps));
		if (e === 58) {
			let e = this.runOf(n + 1, fs);
			return e > n + 1 ? this.emit(N.TaskData, n, e) : this.emit(N.Colon, n, n + 1);
		}
		return this.emit(N.Invalid, n, n + 1);
	}
	keywordLine(e, t, n) {
		let { p: r } = this, i = r + e.length;
		if (!this.literal(e, r) || !p(this.text.charCodeAt(i))) return !1;
		let a = this.oneChar(i), o = this.runOf(a, n);
		return o !== a && this.emit(t, r, o);
	}
	acc() {
		let { text: e, p: t } = this, n = this.literal(`acctitle`, t);
		if (!n && !this.literal(`accdescr`, t)) return !1;
		let r = this.spaces(t + 8), i = e.charCodeAt(r);
		return i === 58 ? (this.emit(n ? N.AccTitle : N.AccDescr, t, this.spaces(r + 1)), this.pushState(n ? ls.acc_title : ls.acc_descr), !0) : n || i !== 123 ? !1 : (this.emit(N.AccDescrMultiline, t, r + 1, this.spaces(r + 1)), this.pushState(ls.acc_descr_multiline), !0);
	}
	accValue() {
		let e = this.state === ls.acc_title ? N.AccTitleValue : N.AccDescrValue;
		this.popState(), this.emit(e, this.p, this.lineEnd(this.p));
	}
	accDescrMultiline(e) {
		let { text: t, p: n } = this;
		if (e === 125) {
			this.popState(), this.emit(N.AccDescrMultilineEnd, n, n + 1);
			return;
		}
		let r = t.indexOf(`}`, n);
		this.emit(N.AccDescrMultilineValue, n, r === -1 ? this.n : r);
	}
};
const _s = A(O.Comment, O.Directive, N.AccDescrMultiline, N.AccDescrMultilineEnd), vs = A(O.Comment, O.Directive), ys = A(O.EOF, O.Newline, N.Eof), bs = [
	N.Title,
	N.AccTitle,
	N.AccDescr,
	N.Section,
	N.TaskName,
	O.Newline,
	O.EOF
], xs = ["`journey`"], Ss = ["a statement such as `title`, `section` or `accTitle:`", "a task such as `Make tea: 5: Me`"], Cs = ["`:` and a score, e.g. `Make tea: 5`"];
function ws(e, t = {}) {
	return new Ts(e, t).parse();
}
var Ts = class extends nr {
	options;
	pre;
	view;
	tokens;
	st = new ue();
	c;
	probe;
	children = [];
	mentions = /* @__PURE__ */ new Map();
	items = 0;
	constructor(e, t) {
		super(e), this.options = t;
		let n = this.pre = t.preprocessed ?? _(e);
		if (t.preprocessed || this.st.diagnostics.list.push(...n.diagnostics), this.view = gn(e, n.bodyStart, n.directives.map((e) => e.range)), t.probe === void 0) {
			this.tokens = hs(e, n.bodyStart, this.view), this.c = new ge(this.tokens, _s);
			return;
		}
		let r = this.probe = new de(e, t.probe);
		n.frontMatter && r.offset < n.bodyStart && r.outside(`frontMatter`), this.tokens = hs(e, n.bodyStart, this.view, r), this.c = new fe(this.tokens, r, _s);
	}
	parse() {
		this.header(), this.document();
		let e = this.st.diagnostics.list.filter((e) => e.severity === `warning`), t = Es(this.children, e, this.pre.frontMatter?.title), n = {
			id: `doc`,
			type: `Document`,
			range: {
				start: this.pre.bodyStart,
				end: this.src.length
			},
			children: this.children
		};
		return this.st.result(t, n, this.tokens, this.options, this.probe);
	}
	raw(e) {
		return at(this.src, this.start(e), this.end(e), this.view);
	}
	span(e, t = e) {
		return ra(this.src, bi(this.start(e), this.end(t)), !0);
	}
	neighbour(e, t) {
		let { kind: n, length: r } = this.tokens;
		for (let i = e + t; i >= 0 && i < r; i += t) if (vs[n[i] ?? 0] !== 1) return i;
		return -1;
	}
	found() {
		let { c: e } = this, t = e.kind;
		return t === O.EOF || t === N.Eof ? `the end of the text` : t === O.Newline ? `a line break` : mi(this.raw(e.pos), `nothing`);
	}
	fail(e, t) {
		let { c: n } = this, r = n.kind, i = r === O.Newline || r === N.Eof || r === O.EOF ? {
			start: n.start,
			end: n.start
		} : this.span(n.pos);
		throw this.st.diagnostics.unexpected(`UNEXPECTED`, i, e, this.found(), void 0, t), k;
	}
	statement(e) {
		try {
			e();
		} catch (e) {
			if (e !== k) throw e;
			yn(this.c, ys);
		}
	}
	add(e, t) {
		this.st.statement(t, e.range), this.children.push(e);
	}
	counted(e) {
		o(this.st.diagnostics, `maxNodes`, ++this.items, this.options.maxNodes, `sections and tasks`, e);
	}
	header() {
		this.statement(() => {
			let { c: e } = this;
			e.at(N.Journey) || this.fail(xs, "a user journey starts with `journey`");
			let t = this.span(e.next());
			this.add({
				id: this.st.ids.statement(`st`),
				type: `Header`,
				range: t
			}, `header`);
		});
	}
	document() {
		let { c: e } = this;
		for (;;) {
			e.tested(bs);
			let t = e.kind;
			if (t === O.EOF) break;
			t === O.Newline || t === N.Eof ? e.next() : this.statement(() => this.line());
		}
	}
	line() {
		let e = this.c.kind;
		if (e === N.Title) return this.title();
		if (e === N.AccTitle || e === N.AccDescr) return this.accessibility(e);
		if (e === N.AccDescrMultilineValue) return this.multilineDescription();
		if (e === N.Section) return this.section();
		if (e === N.TaskName) return this.task();
		this.fail(Ss, this.explain());
	}
	explain() {
		let { c: e } = this, t = e.kind;
		if (t === N.Journey) return "`journey` starts the diagram and comes only once";
		if (t === N.Invalid) return "`;` does not end a statement in a user journey: put each statement on its own line";
		if (t === N.TaskData || t === N.Colon) return this.tokens.kind[this.neighbour(e.pos, -1)] === N.Section ? "a section name cannot hold `:`" : "a task needs a name before its `:`, e.g. `Make tea: 5`";
	}
	title() {
		let e = this.c.next();
		this.text(`Title`, this.span(e), this.raw(e).slice(6), `title`);
	}
	text(e, t, n, r) {
		this.add({
			id: this.st.ids.statement(`st`),
			type: e,
			range: t,
			text: n
		}, r);
	}
	accessibility(e) {
		let { c: t } = this, n = t.next(), r = t.next(), i = e === N.AccTitle;
		if (this.start(r) === this.end(r)) throw this.st.diagnostics.error(i ? `MISSING_ACC_TITLE` : `MISSING_ACC_DESCR`, i ? "The text ends after `accTitle:` without a title. Write the accessible title after it, e.g. `accTitle: My working day`." : "The text ends after `accDescr:` without a description. Write the accessible description after it, e.g. `accDescr: How a day at work feels`.", this.span(n)), k;
		let a = this.raw(r).trim();
		this.text(i ? `AccTitle` : `AccDescr`, this.span(n, r), i ? a : a.replace(/\n\s+/g, `
`), i ? `accTitle` : `accDescr`);
	}
	multilineDescription() {
		let e = this.c.pos, t = this.neighbour(e, -1), n = t >= 0 && this.tokens.kind[t] === N.AccDescrMultiline ? t : e, r = this.neighbour(e, 1);
		if (r < 0 || this.tokens.kind[r] !== N.AccDescrMultilineEnd) throw this.st.diagnostics.error(`UNCLOSED_DESCRIPTION`, "Unclosed description: the `accDescr {` has no closing `}`. Add `}` after the description.", this.span(n)), k;
		this.c.next();
		let i = this.raw(e).trim().replace(/\n\s+/g, `
`);
		this.text(`AccDescr`, this.span(n, r), i, `accDescr`);
	}
	section() {
		let e = this.c.next(), t = this.raw(e).slice(8), n = {
			id: this.st.ids.subgraph(t),
			type: `Section`,
			range: this.span(e),
			name: t
		};
		this.add(n, `section`), this.counted(n.range);
	}
	task() {
		let { c: e } = this, t = e.next(), n = this.raw(t);
		e.at(N.TaskData) || this.fail(Cs, this.explainTask(t, n));
		let r = e.next(), i = this.raw(r), a = i.slice(1).split(`:`), o = a.length === 1 ? [] : (a[1] ?? ``).split(`,`).map((e) => e.trim()), s = {
			id: this.st.ids.statement(`t`),
			type: `Task`,
			range: this.span(t, r),
			name: n,
			score: Number(a[0]),
			data: i,
			people: o,
			children: this.actors(r, o)
		};
		this.add(s, `task`), this.counted(s.range);
	}
	explainTask(e, t) {
		let { kind: n } = this.tokens;
		for (let t = e + 1; t < this.c.pos; t++) if (n[t] === O.Comment) return "the rest of the line is a comment (`%%` or `#`), so the task has no `:` and score";
		let r = t.trim().toLowerCase();
		return r === `title` ? "write the title after `title`, e.g. `title My working day`" : r === `section` ? "write the name after `section`, e.g. `section Go to work`" : this.c.kind === N.Colon ? "write the score after the `:`, e.g. `Make tea: 5`" : "a task is written `<name>: <score>: <actors>`, e.g. `Make tea: 5: Me`";
	}
	actors(e, t) {
		let n = this.start(e), r = this.end(e), i = this.view.holes[gt(this.view, n)], a = !i || i.start >= r, o = this.src.slice(n, r), s = o.indexOf(`:`, 1) + 1, c = o.indexOf(`:`, s), l = c < 0 ? o.length : c, u = [];
		for (let e of t) {
			let t = o.indexOf(`,`, s), i = t < 0 || t > l ? l : t, c = o.slice(s, i), d = c.length - c.trimStart().length, f = a ? {
				start: n + s + d,
				end: n + s + d + c.trim().length
			} : {
				start: n,
				end: r
			};
			if (s = i + 1, e === ``) continue;
			let p = (this.mentions.get(e) ?? 0) + 1;
			this.mentions.set(e, p);
			let m = `a:${nn(e).slice(2)}${p === 1 ? `` : `@${p}`}`;
			this.st.symbol(e, `actor`, f, p === 1 ? `def` : `ref`), u.push({
				id: m,
				type: `Actor`,
				range: f,
				name: e
			});
		}
		return u;
	}
};
function Es(e, t, n) {
	let r, i = ``, a = ``, o = [], s = [], c = /* @__PURE__ */ new Set();
	for (let t of e) if (t.type === `Title`) r = t.text;
	else if (t.type === `AccTitle`) i = t.text;
	else if (t.type === `AccDescr`) a = t.text;
	else if (t.type === `Section`) o.push({
		ast: t.id,
		name: t.name
	});
	else if (t.type === `Task`) {
		let e = o.length - 1;
		for (let e of t.people) c.add(e);
		s.push({
			ast: t.id,
			name: t.name,
			score: t.score,
			people: t.people,
			mentions: t.children.map((e) => e.id),
			section: e < 0 ? `` : o[e].name,
			...e < 0 ? {} : { sectionIndex: e }
		});
	}
	return r ??= n, {
		sections: o,
		tasks: s,
		actors: [...c].sort(),
		...r === void 0 ? {} : { title: r },
		accTitle: i,
		accDescr: a,
		warnings: t
	};
}
const ec = {
	box: _t(`#666`),
	feature: _t(`#666`),
	face: _t(`#999`),
	dot: _t(`#000`)
}, tc = [
	`#8FBC8F`,
	`#7CFC00`,
	`#00FFFF`,
	`#20B2AA`,
	`#B0E0E6`,
	`#FFFFE0`
], P = (e) => e, nc = [
	P(`fillType0`),
	P(`fillType1`),
	P(`fillType2`),
	P(`fillType3`),
	P(`fillType4`),
	P(`fillType5`),
	P(`fillType6`),
	P(`fillType7`)
], rc = [
	P(`actor0`),
	P(`actor1`),
	P(`actor2`),
	P(`actor3`),
	P(`actor4`),
	P(`actor5`)
];
function ic(e, t) {
	let n = rc[t];
	if (n !== void 0 && e.value(n) !== `currentColor`) return e.color(n);
}
function ac(e, t, n) {
	return {
		"font-family": e.family === t ? void 0 : T([`font-family:` + e.family]).text[`font-family`],
		"font-size": e.size === n ? void 0 : e.size,
		"font-weight": e.weight === so.normal ? void 0 : String(e.weight)
	};
}
function oc(e, t, n) {
	e({
		code: `STYLE_VALUE_DROPPED`,
		message: `Dropped journey.${t} value ${JSON.stringify(String(n).slice(0, 60))}: it is not a CSS colour Mermaid allows`,
		path: `journey.${t}`
	});
}
function sc(e, t) {
	let n = e.config.journey?.[t];
	return Array.isArray(n) ? n.map((n) => {
		let r = typeof n == `string` ? i(n) : void 0;
		return r || oc(e.warn, t, n), r;
	}) : [];
}
function cc(e, t) {
	let { theme: n } = e, r = e.config.journey ?? {}, a = n.color(`textColor`), o = /* @__PURE__ */ new Map();
	for (let e of [...t.bands.map((e) => e.slot), ...t.tasks.map((e) => e.slot)]) o.has(e) || o.set(e, n.color(nc[e % 8]));
	let s = sc(e, `sectionColours`), c = sc(e, `actorColours`), l = (e) => c[e % c.length] ?? _t(tc[e % tc.length]), u = /* @__PURE__ */ new Map();
	for (let e of [...t.legend.map((e) => e.dot), ...t.tasks.flatMap((e) => e.dots)]) u.has(e.slot) || u.set(e.slot, ic(n, e.slot) ?? l(e.slot));
	let d = a, f = r.titleColor;
	if (t.title && typeof f == `string` && f.trim() !== ``) {
		let t = i(f);
		t ? d = t : oc(e.warn, `titleColor`, f);
	}
	let p = n.value(`fontFamily`), m = n.number(`fontSize`), h = _o(e);
	return {
		text: a,
		fillOf: (e) => o.get(e),
		labelOf: (e) => (e === void 0 ? void 0 : s[e % s.length]) ?? a,
		face: t.tasks.length > 0 ? n.color(`faceColor`) : a,
		actorOf: (e) => u.get(e),
		title: d,
		fonts: {
			task: ac(h.task, p, m),
			legend: ac(h.legend, p, m),
			title: ac(h.title, p, m)
		}
	};
}
function lc(e, t, n, r) {
	let i = {
		w: r,
		model: e,
		layout: t,
		ctx: n,
		paint: cc(n, t),
		m: bo(n.config.journey ?? {})
	};
	dc(i), t.legend.length > 0 && fc(i), mc(i), t.tasks.length > 0 && _c(i), t.title && xc(i, t.title), Sc(i), r.close();
}
const uc = (e) => ({
	...e,
	left: !0
});
function dc({ w: e, layout: t, ctx: n, model: r }) {
	let { theme: i, config: a } = n, o = i.font(), s = i.length(`fontSize`);
	an(e, n, {
		name: `journey`,
		viewBox: t.bounds,
		maxWidth: a.journey?.useMaxWidth !== !1,
		title: r.accTitle,
		desc: r.accDescr,
		attrs: {
			"font-family": o,
			"font-size": s
		}
	});
}
function fc(e) {
	let { w: t, layout: n, paint: r } = e;
	t.open(`g`, {
		class: `legend-entries`,
		...r.fonts.legend
	});
	for (let t of n.legend) pc(e, t);
	t.close();
}
function pc({ w: e, paint: t, m: n }, r) {
	let i = `a:${r.actor}`;
	e.open(`g`, {
		class: `legend-entry`,
		"data-id": i
	}), e.leaf(`circle`, {
		class: `actor-${r.dot.slot}`,
		cx: r.dot.cx,
		cy: r.dot.cy,
		r: r.dot.r,
		fill: t.actorOf(r.dot.slot),
		stroke: ec.dot,
		"stroke-width": n.dotStroke
	}), e.label(uc(r.label.text), Te(r.label), Ee(r.label), {
		class: `legend`,
		"data-id": i,
		fill: t.text
	}), e.close();
}
function mc(e) {
	let { w: t, layout: n, model: r, paint: i } = e, a = new Set(n.bands.map((e) => e.section)), o = r.sections.filter((e, t) => !a.has(t));
	if (n.bands.length !== 0 || o.length !== 0) {
		t.open(`g`, {
			class: `sections`,
			...i.fonts.task
		}), n.bands.forEach((t, n) => hc(e, t, n));
		for (let e of o) t.leaf(`g`, {
			class: `journey-section empty`,
			"data-id": e.ast,
			"data-ast": e.ast
		});
		t.close();
	}
}
function hc({ w: e, paint: t, m: n }, r, i) {
	let a = `journey-section section-type-${r.slot}`, o = r.section === void 0 ? void 0 : r.ast;
	e.open(`g`, {
		class: a,
		"data-id": r.ast,
		"data-ast": o
	}), e.leaf(`rect`, {
		x: r.x,
		y: r.y,
		width: r.width,
		height: r.height,
		rx: n.cornerRadius,
		ry: n.cornerRadius,
		fill: t.fillOf(r.slot),
		stroke: ec.box,
		"stroke-width": n.boxStroke
	}), r.label && gc(e, r.label, r.ast, `section-label`, t.labelOf(i)), e.close();
}
function gc(e, t, n, r, i) {
	e.label(t.text, Te(t), Ee(t), {
		class: r,
		"data-id": n,
		fill: i
	});
}
function _c(e) {
	let { w: t, layout: n, paint: r } = e, i = new Map(n.legend.map((e) => [e.actor, vc(e.label.text)]));
	t.open(`g`, {
		class: `tasks`,
		...r.fonts.task
	});
	for (let t of n.tasks) yc(e, t, i);
	t.close();
}
const vc = (e) => e.lines.map((e) => e.map((e) => e.text).join(``)).join(` `);
function yc(e, t, n) {
	let { w: r, paint: i, m: a } = e;
	r.open(`g`, {
		class: `task task-type-${t.slot}`,
		"data-id": t.ast,
		"data-ast": t.ast
	}), r.leaf(`line`, {
		class: `task-line`,
		x1: t.line.x,
		y1: t.line.y1,
		x2: t.line.x,
		y2: t.line.y2,
		stroke: i.text,
		"stroke-width": a.taskLineStroke,
		"stroke-dasharray": `${a.taskDash} ${a.taskGap}`
	}), bc(e, t), r.leaf(`rect`, {
		x: t.x,
		y: t.y,
		width: t.width,
		height: t.height,
		rx: a.cornerRadius,
		ry: a.cornerRadius,
		fill: i.fillOf(t.slot),
		stroke: ec.box,
		"stroke-width": a.boxStroke
	});
	for (let e of t.dots) r.open(`circle`, {
		class: `actor-${e.slot}`,
		"data-id": `a:${e.actor}`,
		"data-ast": e.ast,
		cx: e.cx,
		cy: e.cy,
		r: e.r,
		fill: i.actorOf(e.slot),
		stroke: ec.dot,
		"stroke-width": a.dotStroke
	}), r.open(`title`), r.text(n.get(e.actor) ?? e.actor), r.close(), r.close();
	t.label && gc(r, t.label, t.ast, `task-label`, i.labelOf(t.band)), r.close();
}
function bc({ w: e, paint: t, m: n }, r) {
	let { face: i } = r;
	e.leaf(`circle`, {
		class: `face`,
		cx: i.cx,
		cy: i.cy,
		r: i.r,
		fill: t.face,
		stroke: ec.face,
		"stroke-width": n.faceStroke
	});
	for (let t of i.eyes) e.leaf(`circle`, {
		class: `eye`,
		cx: t.cx,
		cy: t.cy,
		r: t.r,
		fill: ec.feature,
		stroke: ec.feature,
		"stroke-width": n.eyeStroke
	});
	e.leaf(`path`, {
		class: `mouth mouth-${i.mouth}`,
		d: i.mouthPath,
		fill: i.mouth === `flat` ? `none` : ec.feature,
		stroke: ec.feature,
		"stroke-width": n.mouthStroke
	});
}
function xc({ w: e, paint: t }, n) {
	e.label(uc(n.text), Te(n), Ee(n), {
		class: `journey-title`,
		fill: t.title,
		...t.fonts.title
	});
}
function Sc({ w: e, layout: t, paint: n }) {
	let r = t.activity;
	e.open(`g`, { class: `activity` }), e.leaf(`line`, {
		class: `activity-line`,
		x1: r.x1,
		y1: r.y,
		x2: r.x2,
		y2: r.y,
		stroke: n.text,
		"stroke-width": r.strokeWidth
	}), e.leaf(`path`, {
		class: `arrowhead`,
		d: r.head,
		fill: n.text
	}), e.close();
}
const Cc = {
	vars: function(e) {
		let t = e.split(` `), n = {};
		for (let e = 0; e < t.length; e += 4) {
			let r = t[e + 1], i = t[e + 2], a = t[e + 3];
			n[t[e]] = a === `-` ? {
				alias: r,
				kind: i
			} : {
				alias: r,
				kind: i,
				nested: a
			};
		}
		return n;
	}(`fillType0 jf0 color - fillType1 jf1 color - fillType2 jf2 color - fillType3 jf3 color - fillType4 jf4 color - fillType5 jf5 color - fillType6 jf6 color - fillType7 jf7 color - faceColor jfc color - actor0 ja0 color - actor1 ja1 color - actor2 ja2 color - actor3 ja3 color - actor4 ja4 color - actor5 ja5 color -`),
	rules: { light: {
		...Object.fromEntries(Array.from({ length: 8 }, (e, t) => [`fillType${t}`, `seriesColorArray${12 + t}`])),
		faceColor: `#fff8dc`
	} }
}, wc = /^\s*journey/, Tc = {
	id: `journey`,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	configDefaults: vo,
	detector: (e) => wc.test(e),
	parse: (e, t) => ws(e, {
		preprocessed: t.preprocessed,
		maxNodes: (t.limits ?? v(t.config)).maxNodes
	}),
	labels: yo,
	theme: Cc,
	layout: (e, t) => cs(e, t),
	render: (e, t, n, r) => lc(e, t, n, r)
};
var Ec = e({
	default: () => Tc,
	journey: () => Tc
});
const el = {
	useMaxWidth: !0,
	chartWidth: 500,
	chartHeight: 500,
	titleFontSize: 20,
	titlePadding: 10,
	quadrantPadding: 5,
	xAxisLabelPadding: 5,
	yAxisLabelPadding: 5,
	xAxisLabelFontSize: 16,
	yAxisLabelFontSize: 16,
	quadrantLabelFontSize: 16,
	quadrantTextTopPadding: 5,
	pointTextPadding: 5,
	pointLabelFontSize: 12,
	pointRadius: 5,
	xAxisPosition: `top`,
	yAxisPosition: `left`,
	quadrantInternalBorderStrokeWidth: 1,
	quadrantExternalBorderStrokeWidth: 2
}, tl = {
	text: ``,
	markdown: !1
}, nl = .9;
function rl(e, t, n, r, i) {
	let a = n ? e.xAxisLabelPadding * 2 + e.xAxisLabelFontSize : 0, o = r ? e.yAxisLabelPadding * 2 + e.yAxisLabelFontSize : 0, s = t === `top` ? a : 0, c = t === `bottom` ? a : 0, l = e.yAxisPosition === `left` ? o : 0, u = e.yAxisPosition === `right` ? o : 0, d = i ? e.titleFontSize + e.titlePadding * 2 : 0;
	return {
		left: e.quadrantPadding + l,
		top: e.quadrantPadding + s + d,
		width: Math.max(0, e.chartWidth - e.quadrantPadding * 2 - l - u),
		height: Math.max(0, e.chartHeight - e.quadrantPadding * 2 - s - c - d),
		titleSpace: d
	};
}
function il(e, t, n, r) {
	let i = n.width / 2, a = n.height / 2;
	return [
		[n.left + i, n.top],
		[n.left, n.top],
		[n.left, n.top + a],
		[n.left + i, n.top + a]
	].map(([n, o], s) => {
		let c = e.quadrants[s];
		return {
			quadrant: s + 1,
			...c ? { ast: c.ast } : {},
			x: n,
			y: o,
			width: i,
			height: a,
			text: {
				label: c ? {
					text: c.text,
					markdown: c.markdown
				} : tl,
				x: n + i / 2,
				y: r ? o + t.quadrantTextTopPadding : o + a / 2,
				fontSize: t.quadrantLabelFontSize,
				anchor: `middle`,
				baseline: r ? `hanging` : `middle`,
				rotation: 0,
				wrapWidth: i * nl
			}
		};
	});
}
function al(e, t) {
	let n = e.quadrantExternalBorderStrokeWidth / 2, r = t.left + t.width, i = t.top + t.height, a = t.left + t.width / 2, o = t.top + t.height / 2, s = (t, n, r, i) => ({
		kind: `external`,
		x1: t,
		y1: n,
		x2: r,
		y2: i,
		strokeWidth: e.quadrantExternalBorderStrokeWidth
	}), c = (t, n, r, i) => ({
		kind: `internal`,
		x1: t,
		y1: n,
		x2: r,
		y2: i,
		strokeWidth: e.quadrantInternalBorderStrokeWidth
	});
	return [
		s(t.left - n, t.top, r + n, t.top),
		s(r, t.top + n, r, i - n),
		s(t.left - n, i, r + n, i),
		s(t.left, t.top + n, t.left, i - n),
		c(a, t.top + n, a, i - n),
		c(t.left + n, o, r - n, o)
	];
}
const ol = (e) => !!e?.text;
function sl(e, t, n, r, i) {
	let a = n.width / 2, o = ol(e.end), s = (o ? a : n.width) * nl, c = r === `top` ? t.xAxisLabelPadding + n.titleSpace : t.xAxisLabelPadding + n.top + n.height + t.quadrantPadding, l = (n, i, l) => ({
		axis: `x`,
		end: i,
		side: r,
		ast: i === `end` ? `${e.ast}/end` : e.ast,
		text: {
			label: n,
			x: l + (o ? a / 2 : 0),
			y: c,
			fontSize: t.xAxisLabelFontSize,
			anchor: o ? `middle` : `start`,
			baseline: `hanging`,
			rotation: 0,
			wrapWidth: s
		}
	});
	ol(e.start) && i.push(l(e.start, `start`, n.left)), ol(e.end) && i.push(l(e.end, `end`, n.left + a));
}
function cl(e, t, n, r) {
	let i = n.height / 2, a = ol(e.end), o = (a ? i : n.height) * nl, s = t.yAxisPosition === `left` ? t.yAxisLabelPadding : t.yAxisLabelPadding + n.left + n.width + t.quadrantPadding, c = (n, r, c) => ({
		axis: `y`,
		end: r,
		side: t.yAxisPosition,
		ast: r === `end` ? `${e.ast}/end` : e.ast,
		text: {
			label: n,
			x: s,
			y: c - (a ? i / 2 : 0),
			fontSize: t.yAxisLabelFontSize,
			anchor: a ? `middle` : `start`,
			baseline: `hanging`,
			rotation: -90,
			wrapWidth: o
		}
	});
	ol(e.start) && r.push(c(e.start, `start`, n.top + n.height)), ol(e.end) && r.push(c(e.end, `end`, n.top + i));
}
function ll(e) {
	let t = e.trim() === `` ? NaN : Number(e);
	return t >= 0 && t <= 1 ? t : NaN;
}
const ul = (e, t, n) => e * (1 - n) + t * n, dl = (e) => e.startsWith(`#`) ? e : `#${e}`;
function fl(e, t, n, r) {
	let i = [];
	for (let a of e.points) {
		let o = ll(a.x), s = ll(a.y);
		if (Number.isNaN(o) || Number.isNaN(s)) {
			r?.(pl(a));
			continue;
		}
		let c = {
			...a.className === void 0 ? void 0 : e.classes.get(a.className)?.styles,
			...a.styles
		}, l = ul(n.left, n.left + n.width, o), u = ul(n.top + n.height, n.top, s);
		i.push({
			ast: a.ast,
			cx: l,
			cy: u,
			radius: c.radius ?? t.pointRadius,
			...c.color === void 0 ? {} : { fill: dl(c.color) },
			...c.strokeColor === void 0 ? {} : { stroke: dl(c.strokeColor) },
			strokeWidth: c.strokeWidth ?? 0,
			text: {
				label: a.label,
				x: l,
				y: u + t.pointTextPadding,
				fontSize: t.pointLabelFontSize,
				anchor: `middle`,
				baseline: `hanging`,
				rotation: 0
			}
		});
	}
	return i;
}
const pl = (e) => ({
	code: `QUADRANT_POINT_INVALID`,
	message: `Left out point "${e.label.text}": its coordinates [${e.x}, ${e.y}] are not numbers from 0 to 1`,
	astIds: [e.ast]
});
function ml(e, t, n) {
	let r = e.points.length > 0, i = ol(e.xAxis?.start) || ol(e.xAxis?.end), a = ol(e.yAxis?.start) || ol(e.yAxis?.end), o = e.title ?? ``, s = o !== ``, c = r ? `bottom` : t.xAxisPosition, l = rl(t, c, i, a, s);
	return {
		width: t.chartWidth,
		height: t.chartHeight,
		quadrants: il(e, t, l, r),
		borders: al(t, l),
		axisLabels: function(e, t, n, r) {
			let i = [];
			return e.xAxis && sl(e.xAxis, t, n, r, i), e.yAxis && cl(e.yAxis, t, n, i), i;
		}(e, t, l, c),
		points: fl(e, t, l, n),
		...s ? { title: {
			...e.titleAst === void 0 ? {} : { ast: e.titleAst },
			label: {
				text: o,
				markdown: !1
			},
			x: t.chartWidth / 2,
			y: t.titlePadding,
			fontSize: t.titleFontSize,
			anchor: `middle`,
			baseline: `hanging`,
			rotation: 0
		} } : {}
	};
}
const hl = [
	`chartWidth`,
	`chartHeight`,
	`titleFontSize`,
	`titlePadding`,
	`quadrantPadding`,
	`xAxisLabelPadding`,
	`yAxisLabelPadding`,
	`xAxisLabelFontSize`,
	`yAxisLabelFontSize`,
	`quadrantLabelFontSize`,
	`quadrantTextTopPadding`,
	`pointTextPadding`,
	`pointLabelFontSize`,
	`pointRadius`,
	`quadrantInternalBorderStrokeWidth`,
	`quadrantExternalBorderStrokeWidth`
], gl = {
	xAxisPosition: [`top`, `bottom`],
	yAxisPosition: [`left`, `right`]
}, _l = el, vl = (e, t, n, r) => ({
	code: `QUADRANT_CONFIG_INVALID`,
	message: `quadrantChart.${e} is ${pn(t)}, not ${n}; using the default ${pn(r)}`
});
function yl(e, t) {
	let n = { ..._l }, r = e ?? {}, i = (e) => Object.hasOwn(r, e) && r[e] !== void 0, a = it(`quadrantChart`, `QUADRANT_CONFIG_INVALID`, r, t);
	for (let e of hl) n[e] = a(e, _l[e], le);
	for (let [e, a] of Object.entries(gl)) {
		if (!i(e)) continue;
		let o = r[e];
		typeof o == `string` && a.includes(o) ? n[e] = o : t(vl(e, o, a.map((e) => `"${e}"`).join(` or `), n[e]));
	}
	return n;
}
const F = {
	none: 0,
	begin: 1,
	pop: 2,
	popBegin: 3
}, I = (e, t, n = F.none, r = 0, i) => ({
	match: e,
	kind: t,
	action: n,
	state: r,
	lead: i
}), L = (e, t) => e.text.charCodeAt(t), bl = (e) => e >= 65 && e <= 90 ? e + 32 : e;
function xl(e, t, n) {
	if (n + t.length > e.n) return -1;
	for (let r = 0; r < t.length; r++) if (bl(e.text.charCodeAt(n + r)) !== t.charCodeAt(r)) return -1;
	return n + t.length;
}
function Sl(e, t) {
	return b(e.text, t, p);
}
function Cl(e, t) {
	let n = e.text.indexOf(`
`, t);
	return n === -1 ? e.n : n;
}
function wl(e, t, n) {
	let r = e.text.indexOf(t, n);
	return r === -1 ? e.n : r;
}
const Tl = (e, t) => Object.assign(t, { first: e }), El = (e) => {
	let t = e.charCodeAt(0);
	return (e) => bl(e) === t;
}, eu = (e) => Tl(El(e), (t, n) => {
	let r = xl(t, e, n);
	return r < 0 || m(L(t, r)) ? -1 : r;
}), tu = (e) => Tl(El(e), (t, n) => xl(t, e, n)), nu = (e, t) => Tl(El(e), (n, r) => {
	let i = xl(n, e, r);
	if (i < 0) return -1;
	let a = Sl(n, i);
	return L(n, a) === t ? Sl(n, a + 1) : -1;
}), R = (e) => Tl((t) => t === e, (t, n) => L(t, n) === e ? n + 1 : -1), ru = (e) => Tl(e, (t, n) => {
	let r = n;
	for (; r < t.n && e(t.text.charCodeAt(r));) r++;
	return r > n ? r : -1;
}), iu = (e) => e === 37, au = Tl(iu, (e, t) => L(e, t) !== 37 || L(e, t + 1) !== 37 || L(e, t + 2) === 123 ? -1 : Cl(e, t + 2)), ou = Tl((e) => e !== 125, (e, t) => t >= e.n || L(e, t) === 125 || L(e, t + 1) !== 37 || L(e, t + 2) !== 37 ? -1 : Cl(e, t + 3)), su = Tl(iu, (e, t) => L(e, t) === 37 && L(e, t + 1) === 37 ? Cl(e, t + 2) : -1);
function cu(e, t, n, r) {
	return {
		rules: e,
		conditions: t,
		dispatch: t.map((t) => Array.from({ length: 128 }, (n, r) => t.filter((t) => {
			let n = e[t]?.match.first;
			return n === void 0 || n(r);
		}))),
		states: n,
		words: A(...r)
	};
}
function lu(e, t, n, r, i) {
	return new uu(e, t, n, r).run(i);
}
var uu = class {
	src;
	v12;
	g;
	onRule;
	scan;
	w;
	starts = [];
	ends = [];
	stack = [];
	state = 0;
	hole = 0;
	holes;
	failedTo;
	matchEnd = 0;
	constructor(e, t, n, r) {
		this.src = e, this.v12 = t, this.g = n, this.onRule = r, this.scan = {
			text: t.text,
			n: t.text.length
		}, this.holes = t.holes, this.failedTo = new Int32Array(n.rules.length).fill(-1), this.w = new _e((t.text.length / 3 | 0) + 8);
	}
	run(e) {
		e === void 0 ? this.lex() : this.lexProbed(e), this.trivia(this.src.length + 1);
		let t = this.w.finish(this.src);
		return this.starts.push(this.v12.length), this.ends.push(this.v12.length), {
			tokens: t,
			textStart: Int32Array.from(this.starts),
			textEnd: Int32Array.from(this.ends),
			v12: this.v12
		};
	}
	lex() {
		let { n: e } = this.scan, t = 0;
		for (let n = !1; !n;) t >= e && (n = !0), t = this.advance(t, this.step(t));
	}
	lexProbed(e) {
		let { n: t } = this.scan, { states: n } = this.g, r = 0;
		for (let i = !1; !i;) {
			r >= t && (i = !0);
			let a = r, o = n[this.state] ?? ``, s = this.step(r);
			r = this.advance(r, s);
			let c = this.sourceStart(a);
			e.lexed(c, r > a ? this.stepEnd(r, s) : c, o);
		}
		e.lexed(this.src.length, this.src.length, n[this.state] ?? ``);
	}
	stepEnd(e, t) {
		let n = this.sourceEnd(e - 1);
		return t >= 0 && this.g.words[this.g.rules[t].kind] === 1 ? n + 1 : n;
	}
	advance(e, t) {
		if (t >= 0) return this.matchEnd;
		if (e >= this.scan.n) return e;
		let n = this.scan.text.charCodeAt(e) === 10 ? e : nt(this.scan.text, e);
		return this.emit(O.Error, e, n), this.stack.length = 0, this.state = 0, n;
	}
	step(e) {
		let { scan: t, g: n, failedTo: r } = this, i = e < t.n ? t.text.charCodeAt(e) : -1, a = i >= 0 && i < 128 ? n.dispatch[this.state]?.[i] : n.conditions[this.state];
		if (a === void 0) return -1;
		for (let i of a) {
			let a = n.rules[i], o = a.lead;
			if (o !== void 0 && e < (r[i] ?? -1)) continue;
			let s = a.match(t, e);
			if (s < 0) o !== void 0 && (r[i] = o(t, e));
			else return this.apply(i, a, e, s), i;
		}
		return -1;
	}
	apply(e, t, n, r) {
		this.onRule?.(e), t.action === F.begin ? (this.stack.push(this.state), this.state = t.state) : t.action === F.pop ? this.state = this.stack.pop() ?? 0 : t.action === F.popBegin && (this.state = t.state), this.emit(t.kind, n, r), this.matchEnd = r;
	}
	sourceStart(e) {
		let t = this.v12;
		return e >= t.length ? this.src.length : t.starts ? t.starts[e] ?? 0 : t.from + e;
	}
	sourceEnd(e) {
		let t = this.v12;
		return e >= t.length ? this.src.length : t.ends ? t.ends[e] ?? 0 : t.from + e + 1;
	}
	trivia(e) {
		let t = this.holes;
		for (let n = t[this.hole]; n && n.start < e; n = t[++this.hole]) this.w.push(n.kind === `comment` ? O.Comment : O.Directive, n.start, n.end), this.starts.push(-1), this.ends.push(-1);
	}
	emit(e, t, n) {
		let r = this.sourceStart(t), i = Math.min(n, this.v12.length), a = i > t ? Math.max(r, this.sourceEnd(i - 1)) : r;
		this.trivia(r), this.w.push(e, r, a), this.starts.push(t), this.ends.push(n);
	}
};
const du = A(O.Comment, O.Directive);
function fu(e, t, n, r) {
	let { kind: i, length: a } = e.tokens, o = new pu(e);
	for (let e = 0; e < a; e++) {
		let a = i[e] ?? 0;
		du[a] !== 1 && (t[a] === 1 ? o.open(e) : n[a] === 1 ? o.close(e) : r[a] !== 1 && o.token(e));
	}
	return [o.os, o.oe];
}
var pu = class {
	l;
	os;
	oe;
	pending = -1;
	prev = -1;
	constructor(e) {
		this.l = e, this.os = Uint32Array.from(e.tokens.start), this.oe = Uint32Array.from(e.tokens.end);
	}
	open(e) {
		this.pending < 0 && (this.pending = this.l.tokens.start[e] ?? 0);
	}
	close(e) {
		let { l: t, prev: n } = this;
		n >= 0 && t.textEnd[n] === t.textStart[e] && this.pending < 0 && (this.oe[n] = t.tokens.end[e] ?? 0), this.pending = -1;
	}
	token(e) {
		this.pending >= 0 && (this.os[e] = this.pending), this.pending = -1, this.prev = e;
	}
};
const z = {
	Quadrant: 16,
	Title: 17,
	TitleValue: 18,
	AccTitle: 19,
	AccTitleValue: 20,
	AccDescr: 21,
	AccDescrValue: 22,
	AccDescrMultiline: 23,
	AccDescrMultilineValue: 24,
	AccDescrMultilineEnd: 25,
	XAxis: 26,
	YAxis: 27,
	AxisTextDelimiter: 28,
	Quadrant1: 29,
	Quadrant2: 30,
	Quadrant3: 31,
	Quadrant4: 32,
	ClassDef: 33,
	MdStringStart: 34,
	MdStr: 35,
	MdStringEnd: 36,
	StringStart: 37,
	Str: 38,
	StringEnd: 39,
	ClassMarker: 40,
	ClassName: 41,
	PointStart: 42,
	PointX: 43,
	PointComma: 44,
	PointY: 45,
	PointEnd: 46,
	Alpha: 47,
	UnicodeText: 48,
	Colon: 49,
	Plus: 50,
	Comma: 51,
	Equals: 52,
	Mult: 53,
	Brkt: 54,
	Underscore: 55,
	Dot: 56,
	Amp: 57,
	Minus: 58,
	Num: 59,
	Space: 60,
	Semi: 61,
	Punctuation: 62,
	Eof: 63
};
z.Quadrant, z.Title, z.TitleValue, z.AccTitle, z.AccTitleValue, z.AccDescr, z.AccDescrValue, z.AccDescrMultilineValue, z.XAxis, z.YAxis, z.AxisTextDelimiter, z.Quadrant1, z.Quadrant2, z.Quadrant3, z.Quadrant4, z.ClassDef, z.MdStr, z.Str, z.ClassName, z.PointStart, z.PointX, z.PointY, z.Alpha, z.UnicodeText, z.Colon, z.Plus, z.Comma, z.Equals, z.Mult, z.Brkt, z.Underscore, z.Dot, z.Amp, z.Minus, z.Num, z.Space, z.Semi, z.Punctuation, z.Eof, O.Newline, O.Error;
const B = {
	INITIAL: 0,
	title: 1,
	acc_title: 2,
	acc_descr: 3,
	acc_descr_multiline: 4,
	md_string: 5,
	string: 6,
	class_name: 7,
	point_start: 8,
	point_x: 9,
	point_y: 10
}, mu = Object.keys(B), hu = [
	z.Title,
	z.ClassDef,
	z.Alpha,
	z.Num,
	z.UnicodeText,
	z.ClassName
];
function gu(e, t) {
	let n = t;
	for (; n < e.n && e.text.charCodeAt(n) === 32;) n++;
	return n;
}
const _u = (e) => (t, n) => {
	let r = xl(t, e, gu(t, n));
	return r < 0 ? -1 : gu(t, r);
}, vu = (e, t) => (n, r) => L(n, r) === e && L(n, r + 1) === t ? r + 2 : -1, yu = (e) => e !== 10 && e !== 13 && e !== 8232 && e !== 8233;
function bu(e, t) {
	let n = L(e, t);
	if (n === 49) return t + 1;
	if (n !== 48) return -1;
	if (t + 1 < e.n && yu(L(e, t + 1)) && d(L(e, t + 2))) {
		let n = t + 3;
		for (; n < e.n && d(L(e, n));) n++;
		return n;
	}
	return t + 1;
}
const xu = (e, t) => (n, r) => {
	let i = Sl(n, r);
	return L(n, i) === e ? t(n, i + 1) : -1;
};
function Su(e) {
	return e === 33 || e === 34 || e === 35 || e === 36 || e === 37 || e === 38 || e === 39 || e === 42 || e === 43 || e === 44 || e === 45 || e === 46 || e === 96 || e === 63 || e === 92 || e === 95 || e === 47;
}
const Cu = cu([
	I(au, O.Comment),
	I(ou, O.Comment),
	I(ru((e) => e === 10 || e === 13), O.Newline),
	I(su, O.Comment),
	I(eu(`title`), z.Title, F.begin, B.title),
	I(Cl, z.TitleValue, F.pop),
	I(nu(`acctitle`, 58), z.AccTitle, F.begin, B.acc_title),
	I(Cl, z.AccTitleValue, F.pop),
	I(nu(`accdescr`, 58), z.AccDescr, F.begin, B.acc_descr),
	I(Cl, z.AccDescrValue, F.pop),
	I(nu(`accdescr`, 123), z.AccDescrMultiline, F.begin, B.acc_descr_multiline),
	I(R(125), z.AccDescrMultilineEnd, F.pop),
	I((e, t) => wl(e, `}`, t), z.AccDescrMultilineValue),
	I(_u(`x-axis`), z.XAxis, F.none, B.INITIAL, gu),
	I(_u(`y-axis`), z.YAxis, F.none, B.INITIAL, gu),
	I(function(e, t) {
		let n = gu(e, t), r = n;
		for (; r < e.n && L(e, r) === 45;) r++;
		return r - n < 2 || L(e, r) !== 62 ? -1 : gu(e, r + 1);
	}, z.AxisTextDelimiter, F.none, B.INITIAL, function(e, t) {
		let n = gu(e, t);
		for (; n < e.n && L(e, n) === 45;) n++;
		return n;
	}),
	I(_u(`quadrant-1`), z.Quadrant1, F.none, B.INITIAL, gu),
	I(_u(`quadrant-2`), z.Quadrant2, F.none, B.INITIAL, gu),
	I(_u(`quadrant-3`), z.Quadrant3, F.none, B.INITIAL, gu),
	I(_u(`quadrant-4`), z.Quadrant4, F.none, B.INITIAL, gu),
	I(eu(`classdef`), z.ClassDef),
	I(vu(34, 96), z.MdStringStart, F.begin, B.md_string),
	I(ru((e) => e !== 96 && e !== 34), z.MdStr),
	I(vu(96, 34), z.MdStringEnd, F.pop),
	I(R(34), z.StringStart, F.begin, B.string),
	I(R(34), z.StringEnd, F.pop),
	I((e, t) => wl(e, `"`, t), z.Str),
	I((e, t) => L(e, t) === 58 && L(e, t + 1) === 58 && L(e, t + 2) === 58 ? t + 3 : -1, z.ClassMarker, F.begin, B.class_name),
	I(ru(m), z.ClassName, F.pop),
	I(function(e, t) {
		let n = Sl(e, t);
		if (L(e, n) !== 58) return -1;
		let r = Sl(e, n + 1);
		return L(e, r) === 91 ? Sl(e, r + 1) : -1;
	}, z.PointStart, F.begin, B.point_start, Sl),
	I(bu, z.PointX, F.begin, B.point_x),
	I(xu(93, gu), z.PointEnd, F.pop),
	I(xu(44, Sl), z.PointComma, F.popBegin, B.point_y),
	I(bu, z.PointY, F.pop),
	I(_u(`quadrantchart`), z.Quadrant, F.none, B.INITIAL, gu),
	I(ru((e) => e >= 65 && e <= 90 || e >= 97 && e <= 122), z.Alpha),
	I(ru((e) => e > 127), z.UnicodeText),
	I(R(58), z.Colon),
	I(R(43), z.Plus),
	I(R(44), z.Comma),
	I(R(61), z.Equals),
	I(R(61), z.Equals),
	I(R(42), z.Mult),
	I(R(35), z.Brkt),
	I(R(95), z.Underscore),
	I(R(46), z.Dot),
	I(R(38), z.Amp),
	I(R(45), z.Minus),
	I(ru(d), z.Num),
	I((e, t) => t < e.n && p(L(e, t)) ? t + 1 : -1, z.Space),
	I(R(59), z.Semi),
	I((e, t) => Su(L(e, t)) ? t + 1 : -1, z.Punctuation),
	I((e, t) => t === e.n ? t : -1, z.Eof)
], [
	[
		0,
		1,
		2,
		3,
		4,
		6,
		8,
		10,
		13,
		14,
		15,
		16,
		17,
		18,
		19,
		20,
		21,
		24,
		27,
		29,
		34,
		35,
		36,
		37,
		38,
		39,
		40,
		41,
		42,
		43,
		44,
		45,
		46,
		47,
		48,
		49,
		50,
		51,
		52
	],
	[5],
	[7],
	[9],
	[11, 12],
	[22, 23],
	[25, 26],
	[28],
	[30, 31],
	[32],
	[33]
], mu, hu), wu = /^\d+$/, Tu = /^#?([\dA-Fa-f]{6}|[\dA-Fa-f]{3})$/, Eu = /* @__PURE__ */ new Map([
	[`radius`, {
		ok: wu,
		example: "a whole number, e.g. `radius: 10`"
	}],
	[`color`, {
		ok: Tu,
		example: "a hex colour, e.g. `color: #ff0000` or `color: #f00`"
	}],
	[`stroke-color`, {
		ok: Tu,
		example: "a hex colour, e.g. `stroke-color: #ff0000`"
	}],
	[`stroke-width`, {
		ok: /^\d+px$/,
		example: "a size in pixels, e.g. `stroke-width: 2px`"
	}]
]);
function ed(e, t) {
	let [n = ``, r = ``] = e.trim().split(/\s*:\s*/), i = Eu.get(n);
	if (i === void 0) return {
		code: `QUADRANT_STYLE_UNKNOWN`,
		message: n === `` ? "Empty point style: write styles as `radius: 10, color: #ff0000`, separated by `,`." : `\`${n}\` is not a point style: use \`radius\`, \`color\`, \`stroke-color\` or \`stroke-width\`.`
	};
	let { ok: a, example: o } = i;
	if (!a.test(r)) return {
		code: `QUADRANT_STYLE_VALUE`,
		message: `\`${n}\` takes ${o}; ${r === `` ? `it has no value` : `\`${r}\` is not valid`}.`
	};
	n === `radius` ? t.radius = Number.parseInt(r, 10) : n === `color` ? t.color = r : n === `stroke-color` ? t.strokeColor = r : t.strokeWidth = Number.parseInt(r, 10);
}
const td = [
	z.Punctuation,
	z.Amp,
	z.Num,
	z.Alpha,
	z.Comma,
	z.Plus,
	z.Equals,
	z.Mult,
	z.Dot,
	z.Brkt,
	z.Underscore,
	z.UnicodeText
], nd = [
	...td,
	z.Str,
	z.MdStr
], rd = [
	...td,
	z.Space,
	z.Minus
], id = [
	z.Alpha,
	z.Num,
	z.Minus,
	z.Comma,
	z.Colon,
	z.Amp,
	z.Brkt,
	z.Mult,
	z.UnicodeText
], ad = [
	z.Alpha,
	z.Num,
	z.Colon,
	z.Space,
	z.Brkt,
	z.Minus
], od = [
	O.Newline,
	z.Semi,
	z.Eof
], sd = [z.Comma, ...od], cd = [
	z.Quadrant1,
	z.Quadrant2,
	z.Quadrant3,
	z.Quadrant4
], ld = [
	z.Title,
	z.AccTitle,
	z.AccDescr,
	z.XAxis,
	z.YAxis,
	...cd,
	z.ClassDef,
	...nd
], ud = [
	z.StringStart,
	z.StringEnd,
	z.MdStringStart,
	z.MdStringEnd,
	z.AccDescrMultiline,
	z.AccDescrMultilineEnd,
	z.ClassMarker,
	z.PointComma,
	z.PointEnd
], dd = A(O.Comment, O.Directive, ...ud), fd = A(z.StringStart, z.MdStringStart, z.AccDescrMultiline), pd = A(z.StringEnd, z.MdStringEnd, z.AccDescrMultilineEnd, z.PointEnd), md = A(O.Comment, O.Directive), hd = A(z.Space, z.Colon, z.Comma, z.Semi, z.AxisTextDelimiter, z.ClassMarker, z.PointStart, z.PointComma, z.PointEnd), gd = {
	[z.Title]: [`Title`, `title`],
	[z.AccTitle]: [`AccTitle`, `accTitle`],
	[z.AccDescr]: [`AccDescr`, `accDescr`]
}, _d = {
	skipped: dd,
	comments: md,
	probeFollows: hd,
	resume: A(O.EOF, ...od, z.Str, z.MdStr),
	end: A(O.EOF),
	eofKind: z.Eof,
	spaceKind: z.Space,
	strKinds: [z.Str, z.MdStr],
	lex: (e, t, n) => function(e, t, n, r) {
		return lu(e, t, Cu, n, r);
	}(e, io(e, t.bodyStart, t.directives.map((e) => e.range)), void 0, n),
	ranges: (e) => fu(e, fd, pd, dd),
	value: Ea
}, vd = ["a line break or `;`"], yd = [`a label`], bd = ["`: [x, y]`"], xd = [`a coordinate from 0 to 1`], Sd = ["a style such as `radius: 10`"], Cd = ["a statement such as `title`, `x-axis`, `quadrant-1` or `classDef`", "a point such as `Name: [0.5, 0.5]`"], wd = "styles are `radius: 10`, `color: #ff0000`, `stroke-color: #ff0000` and `stroke-width: 2px`, separated by `,`";
function Td(e, t = {}) {
	return new Ed(e, t).parse();
}
var Ed = class extends uo {
	options;
	points = 0;
	constructor(e, t) {
		super(e, t, _d), this.options = t;
	}
	parse() {
		this.header(), this.document(), this.classSymbols();
		let e = of(this.children, this.st, this.pre.frontMatter?.title);
		return br(this.st, e, {
			start: this.pre.bodyStart,
			end: this.src.length,
			children: this.children
		}, this.lexed.tokens, this.options, this.probe);
	}
	classSymbols() {
		let { kind: e, start: t, end: n, length: r } = this.lexed.tokens;
		for (let i = 0; i < r; i++) {
			if (e[i] !== z.ClassName) continue;
			let r = ra(this.src, bi(t[i] ?? 0, n[i] ?? 0), !0);
			this.st.symbol(Ea(this.lexed, i), `class`, r, `ref`);
		}
		let i = this.st.symbols.sort((e, t) => e.range.start - t.range.start), a = /* @__PURE__ */ new Map();
		for (let e of i) e.role === `def` && a.set(e.name, e);
		for (let e of i) e.role === `def` && a.get(e.name) !== e && (e.role = `ref`);
	}
	explain() {
		let e = this.c.kind;
		if (e === z.Colon) return "`:` can only be in a quoted label, e.g. `\"Q: x\"`";
		if (e === z.Quadrant) return "`quadrantChart` starts the chart and comes only once";
	}
	explainCharacter(e) {
		if (`()<>[]{}@^~|`.includes(e)) return "quote the label to use it, e.g. `\"a (b)\"`";
	}
	header() {
		let { c: e } = this;
		for (; e.kind === z.Space || od.includes(e.kind);) e.tested([z.Quadrant]), e.next();
		if (!this.in([z.Quadrant])) {
			let t = this.lexed.tokens.kind.indexOf(z.Quadrant, e.pos);
			try {
				this.fail(["`quadrantChart`"]);
			} catch (e) {
				if (e !== k) throw e;
			}
			if (t < 0) return this.recover();
			for (e.recovering(); e.pos < t;) e.next();
		}
		let t = e.pos;
		this.take(), this.add({
			id: ``,
			type: `Header`,
			range: this.span(t)
		}, `header`);
	}
	document() {
		let { c: e } = this, t = !0;
		for (;;) {
			let n = e.kind;
			if (t && e.tested(ld), n === O.EOF) break;
			n === z.Space || od.includes(n) ? (n !== z.Space && (t = !0), e.next()) : (this.statement(() => this.stmt()), t = !1);
		}
	}
	eol(e = []) {
		this.in(od) || this.fail([...e, ...vd]);
	}
	stmt() {
		let e = this.c.kind, t = gd[e];
		if (t) return this.textStatement(t);
		if (e === z.AccDescrMultilineValue) return this.multilineDescription();
		if (e === z.XAxis || e === z.YAxis) return this.axis(e);
		if (cd.includes(e)) return this.quadrant(e);
		if (e === z.ClassDef) return this.classDef();
		if (this.in(nd)) return this.point();
		this.fail(Cd);
	}
	textStatement([e, t]) {
		let n = this.c.pos;
		this.take();
		let r = this.take().trim(), i = {
			id: ``,
			type: e,
			range: this.span(n),
			text: r
		};
		this.eol(), this.add(i, t);
	}
	multilineDescription() {
		let e = this.c.pos, t = this.take().trim();
		if (this.kindAfter(e) !== z.AccDescrMultilineEnd) {
			let t = this.outerStart[e] ?? 0;
			throw this.st.diagnostics.error(`UNCLOSED_DESCRIPTION`, "Unclosed description: the `accDescr {` has no closing `}`. Add `}` after the description.", {
				start: t,
				end: Math.min(this.src.length, t + 8)
			}), k;
		}
		let n = {
			id: ``,
			type: `AccDescr`,
			range: this.span(e),
			text: t
		};
		this.eol(), this.add(n, `accDescr`);
	}
	axis(e) {
		let t = this.c.pos;
		this.hint = "write an axis as `x-axis <start> --> <end>`, e.g. `x-axis Low --> High`", this.take();
		let n = this.text(), r, i = !1;
		if (this.in([z.AxisTextDelimiter])) {
			if (i = !0, this.take(), this.in(nd)) {
				let e = this.text();
				r = {
					id: ``,
					type: `AxisEnd`,
					range: e.range,
					label: e
				};
			}
			this.eol(r ? [] : yd);
		} else this.eol(["`-->` and an end label"]);
		let a = {
			id: ``,
			type: `Axis`,
			range: this.span(t),
			axis: e === z.XAxis ? `x` : `y`,
			label: n,
			arrow: i
		};
		r && (a.children = [r]), this.add(a, `axis`);
	}
	quadrant(e) {
		let t = this.c.pos;
		this.hint = "write a quadrant label as `quadrant-1 <label>`, e.g. `quadrant-1 Expand`", this.take();
		let n = this.text();
		this.eol();
		let r = cd.indexOf(e) + 1, i = {
			id: ``,
			type: `Quadrant`,
			range: this.span(t),
			quadrant: r,
			label: n
		};
		this.add(i, `quadrant`);
	}
	point() {
		let e = this.c.pos, t = this.text(), n, r;
		this.hint = "write a point as `Name: [x, y]`, e.g. `Campaign A: [0.3, 0.6]`", this.in([z.ClassName]) && (r = this.here(), n = this.take()), this.expect([z.PointStart], bd), this.hint = "a coordinate is `0`, `1` or `0.` and digits, e.g. `0.25`; write a point as `Name: [0.25, 0.75]`";
		let i = this.expect([z.PointX], xd), a = this.expect([z.PointY], xd);
		this.hint = wd;
		let s = this.in(ad) ? this.styles() : [];
		this.eol(s.length > 0 ? ["`,` and a style"] : Sd);
		let c = {
			id: ``,
			type: `Point`,
			range: this.span(e),
			name: t.text.trim(),
			label: t,
			x: i,
			y: a,
			styles: s
		};
		n !== void 0 && r !== void 0 && (c.className = n, c.classRange = r), o(this.st.diagnostics, `maxNodes`, ++this.points, this.options.maxNodes, `points`, c.range), this.add(c, `point`);
	}
	classDef() {
		let e = this.c.pos;
		this.hint = "write it as `classDef <name> <styles>` with one blank after `classDef`, e.g. `classDef hot radius: 10, color: #ff0000`", this.take(), this.expect([z.Space], [`a blank and a class name`]);
		let t = this.c.pos, n = this.expect(id, [`a class name`]);
		for (; this.in(id);) n += this.take();
		let r = this.span(t);
		this.c.kind === z.Underscore && (this.hint = "a class name defined with `classDef` cannot hold `_`"), this.expect([z.Space], [`a blank and styles`]), this.hint = wd;
		let i = this.styles();
		this.eol(["`,` and a style"]), this.st.symbol(n, `class`, r, `def`);
		let a = {
			id: ``,
			type: `ClassDef`,
			range: this.span(e),
			name: n,
			nameRange: r,
			styles: i
		};
		this.add(a, `classDef`);
	}
	styles() {
		let e = [this.style()];
		for (; this.in([z.Comma]);) this.take(), e.push(this.style());
		return e;
	}
	style() {
		let e = this.c.pos, t = this.expect(ad, Sd);
		for (; this.in(ad);) t += this.take();
		let n = this.span(e), r = t.trim(), i = this.in(sd) ? ed(r, {}) : void 0;
		return i && this.st.diagnostics.error(i.code, i.message, n), {
			text: r,
			range: n
		};
	}
	text() {
		let e = this.c.pos, t = this.c.kind;
		this.in(nd) || this.fail(yd), (t === z.Str || t === z.MdStr) && this.closed(t);
		let n = this.raw();
		for (; this.in(rd);) n += this.raw();
		return {
			text: yr(n),
			markdown: t === z.MdStr,
			range: this.span(e)
		};
	}
	raw() {
		let e = Ta(this.lexed, this.c.pos);
		return this.last = this.c.next(), e;
	}
	unclosed(e) {
		let t = this.c.pos, n = e === z.Str ? z.StringEnd : z.MdStringEnd;
		if (this.kindAfter(t) === n) return !1;
		if (t === this.reported) return !0;
		this.reported = t;
		let r = this.outerStart[t] ?? this.c.start, i = e === z.Str ? `"` : "\"`", a = {
			start: r,
			end: r + i.length
		};
		return this.st.diagnostics.error(`UNCLOSED_STRING`, `Unclosed string: the \`${i}\` has no closing \`${e === z.Str ? `"` : "`\""}\`. Add it after the text.`, a), !0;
	}
};
const ef = St(), tf = (e, t = !1) => ({
	text: (t ? e.text + ` ⟶` : e.text).trim(),
	...t && { trailingArrow: !0 },
	markdown: e.markdown
});
function nf(e) {
	let t = {};
	for (let n of e) ed(n.text, t);
	return t;
}
function rf(e) {
	let t = {
		quadrants: [],
		axes: {},
		ends: {},
		classes: /* @__PURE__ */ new Map()
	};
	for (let n of e) if (n.type === `Quadrant`) t.quadrants[n.quadrant] = n;
	else if (n.type === `Axis`) {
		t.axes[n.axis] = n;
		let e = n.children?.[0];
		e && (t.ends[n.axis] = e);
	} else n.type === `ClassDef` && t.classes.set(n.name, n);
	return t;
}
function af(e, t) {
	let n = rf(e), r = () => t.ids.statement(`st`), i = /* @__PURE__ */ new Map();
	for (let t of e) if (t.type === `Quadrant`) t.id = n.quadrants[t.quadrant] === t ? `q:${t.quadrant}` : r();
	else if (t.type === `Axis`) {
		t.id = n.axes[t.axis] === t ? `ax:${t.axis}` : r();
		let e = t.children?.[0];
		e && (e.id = n.ends[t.axis] === e ? `ax:${t.axis}/end` : r());
	} else if (t.type === `Point`) {
		let e = (i.get(t.name) ?? 0) + 1;
		i.set(t.name, e), t.id = e === 1 ? `pt:${ef(t.name)}` : `pt:${ef(t.name)}@${e}`;
	} else t.id = t.type === `ClassDef` && n.classes.get(t.name) === t ? `c:${ef(t.name)}` : r();
}
function of(e, t, n) {
	af(e, t);
	let r, i = ``, a = ``, o = [
		void 0,
		void 0,
		void 0,
		void 0
	], s = {}, c = [], l = /* @__PURE__ */ new Map();
	for (let t of e) if (t.type === `Title`) r = t;
	else if (t.type === `AccTitle`) i = t.text;
	else if (t.type === `AccDescr`) a = t.text.replace(/\n\s+/g, `
`);
	else if (t.type === `Quadrant`) t.id.startsWith(`q:`) && (o[t.quadrant - 1] = {
		ast: t.id,
		...tf(t.label)
	});
	else if (t.type === `Axis`) {
		let e = t.children?.[0], n = s[t.axis] ??= { ast: `ax:${t.axis}` };
		n.start = tf(t.label, t.arrow && !e), e && (n.end = tf(e.label));
	} else t.type === `Point` ? c.push(sf(t)) : t.type === `ClassDef` && l.set(t.name, {
		ast: `c:${ef(t.name)}`,
		styles: nf(t.styles)
	});
	let u = ci(t), d = {
		accTitle: i,
		accDescr: a,
		quadrants: o,
		points: c,
		classes: l,
		warnings: u
	};
	return r ? (d.title = r.text, d.titleAst = r.id) : n !== void 0 && (d.title = n), s.x && (d.xAxis = s.x), s.y && (d.yAxis = s.y), d;
}
function sf(e) {
	let t = {
		ast: e.id,
		label: tf(e.label),
		x: e.x,
		y: e.y,
		styles: nf(e.styles)
	};
	return e.className && (t.className = e.className), t;
}
const cf = [
	{
		fill: `quadrant1Fill`,
		text: `quadrant1TextFill`
	},
	{
		fill: `quadrant2Fill`,
		text: `quadrant2TextFill`
	},
	{
		fill: `quadrant3Fill`,
		text: `quadrant3TextFill`
	},
	{
		fill: `quadrant4Fill`,
		text: `quadrant4TextFill`
	}
];
function lf(e, t) {
	let n = t.quadrants.map((t) => {
		let n = cf[t.quadrant - 1];
		return {
			fill: e.color(n.fill),
			...t.text.label.text ? { text: e.color(n.text) } : {}
		};
	}), i = e.color(`quadrantExternalBorderStrokeFill`), a = e.color(`quadrantInternalBorderStrokeFill`), o, s = () => o ??= e.color(`quadrantPointFill`), c = (e) => e === void 0 ? void 0 : r(e), l = t.points.map((e) => {
		let t = c(e.stroke);
		return {
			fill: c(e.fill) ?? s(),
			...t ? { stroke: t } : {}
		};
	}), u = (e) => t.axisLabels.some((t) => t.axis === e);
	return {
		quadrants: n,
		externalBorder: i,
		internalBorder: a,
		points: l,
		...t.points.some((e) => e.text.label.text) ? { pointText: e.color(`quadrantPointTextFill`) } : {},
		...u(`x`) ? { xAxisText: e.color(`quadrantXAxisTextFill`) } : {},
		...u(`y`) ? { yAxisText: e.color(`quadrantYAxisTextFill`) } : {},
		...t.title ? { title: e.color(`quadrantTitleFill`) } : {}
	};
}
function uf(e, t, n, r) {
	let i = n.theme.value(`fontFamily`), a = /* @__PURE__ */ new Map(), o = (e) => {
		let t = a.get(e);
		if (!t) {
			let r = {
				family: i,
				size: e.fontSize,
				weight: 400
			}, o = cn(e.label.text, { markdown: e.label.markdown }, n), s = ne(o.text, r, e.wrapWidth ?? 1 / 0, n.measurer, {
				...o,
				...n.inline ? { inline: n.inline } : {}
			});
			a.set(e, t = {
				at: e,
				label: s
			});
		}
		return t;
	}, s = {
		w: r,
		model: e,
		layout: t,
		ctx: n,
		paint: lf(n.theme, t),
		measure: o,
		lift: df(t, o)
	};
	mf(s, pf(s)), r.open(`g`, { class: `main` }), _f(s), vf(s), yf(s), bf(s), function(e) {
		let { w: t, layout: n, paint: r } = e, i = n.title;
		t.open(`g`, {
			class: `title`,
			"data-id": i ? `title` : void 0,
			"data-ast": i?.ast
		}), i && gf(e, i, r.title), t.close();
	}(s), r.close(), r.close();
}
function df(e, t) {
	let n = /* @__PURE__ */ new Map(), r = (e) => {
		let { label: n } = t(e);
		return n.lines.length > 1 ? n.height - n.lineHeight : 0;
	}, i = 0;
	for (let t of e.axisLabels) {
		if (t.side !== `top` && t.side !== `left`) continue;
		let e = r(t.text);
		n.set(t.text, e), t.side === `top` && (i = Math.max(i, e));
	}
	return e.title && n.set(e.title, r(e.title) + i), n;
}
function ff(e) {
	return [
		...e.quadrants.map((e) => e.text),
		...e.points.map((e) => e.text),
		...e.axisLabels.map((e) => e.text),
		...e.title ? [e.title] : []
	].filter((e) => e.label.text !== ``);
}
function pf(e) {
	let { layout: t } = e, n = {
		minX: 0,
		minY: 0,
		maxX: t.width,
		maxY: t.height
	}, r = (e, t) => {
		n.minX = Math.min(n.minX, e), n.minY = Math.min(n.minY, t), n.maxX = Math.max(n.maxX, e), n.maxY = Math.max(n.maxY, t);
	};
	t.points.forEach((t, n) => {
		let i = t.radius + (e.paint.points[n].stroke ? t.strokeWidth / 2 : 0);
		r(t.cx - i, t.cy - i), r(t.cx + i, t.cy + i);
	});
	for (let n of ff(t)) {
		let { label: t } = e.measure(n);
		if (t.lines.length === 0) continue;
		let i = n.anchor === `start` ? 0 : -t.width / 2, a = (n.baseline === `hanging` ? 0 : -t.height / 2) - (e.lift.get(n) ?? 0), o = n.rotation * Math.PI / 180, s = Math.round(Math.cos(o) * 1e9) / 1e9, c = Math.round(Math.sin(o) * 1e9) / 1e9;
		for (let [e, o] of [
			[i, a],
			[i + t.width, a],
			[i, a + t.height],
			[i + t.width, a + t.height]
		]) r(n.x + e * s - o * c, n.y + e * c + o * s);
	}
	return {
		minX: Math.floor(n.minX),
		minY: Math.floor(n.minY),
		maxX: Math.ceil(n.maxX),
		maxY: Math.ceil(n.maxY)
	};
}
function mf({ w: e, ctx: t, model: n }, r) {
	let { theme: i, config: a } = t, o = Math.max(1, r.maxX - r.minX), s = Math.max(1, r.maxY - r.minY), c = i.font(), l = i.length(`fontSize`);
	an(e, t, {
		name: `quadrant`,
		roleDescription: `quadrantChart`,
		viewBox: [
			r.minX,
			r.minY,
			o,
			s
		],
		maxWidth: a.quadrantChart?.useMaxWidth !== !1,
		title: n.accTitle,
		desc: n.accDescr,
		attrs: {
			"font-family": c,
			"font-size": l
		}
	});
}
function hf(e) {
	if (e.lines.length !== 1) return;
	let t = e.lines[0];
	if (t.length !== 1) return;
	let n = t[0];
	return n.kind === `box` || n.bold === !0 || n.italic === !0 || n.underline === !0 || n.strike === !0 || n.attrs !== void 0 ? void 0 : n.text;
}
function gf(e, t, n) {
	let { w: r } = e, { label: i } = e.measure(t);
	if (i.lines.length === 0) return;
	let a = S(C(t.x, t.y), y(t.rotation)), o = e.lift.get(t) ?? 0, s = hf(i);
	if (s !== void 0) {
		r.open(`text`, {
			x: 0,
			y: 0 - o,
			fill: n,
			"font-size": t.fontSize,
			"dominant-baseline": t.baseline,
			"text-anchor": t.anchor,
			transform: a
		}), r.text(s), r.close();
		return;
	}
	let c = {
		fill: n,
		"font-size": t.fontSize,
		transform: a
	}, l = t.anchor === `start`;
	r.label(l ? {
		...i,
		left: !0
	} : i, l ? i.width / 2 : 0, (t.baseline === `hanging` ? i.height / 2 : 0) - o, c);
}
function _f(e) {
	let { w: t, layout: n, paint: r } = e;
	t.open(`g`, { class: `quadrants` });
	for (let i of n.quadrants) {
		let n = r.quadrants[i.quadrant - 1];
		t.open(`g`, {
			class: `quadrant`,
			"data-id": `quadrant-${i.quadrant}`,
			"data-ast": i.ast
		}), t.leaf(`rect`, {
			x: i.x,
			y: i.y,
			width: i.width,
			height: i.height,
			fill: n.fill
		}), gf(e, i.text, n.text), t.close();
	}
	t.close();
}
function vf({ w: e, layout: t, paint: n }) {
	e.open(`g`, { class: `border` });
	for (let r of t.borders) e.leaf(`line`, {
		x1: r.x1,
		y1: r.y1,
		x2: r.x2,
		y2: r.y2,
		stroke: r.kind === `external` ? n.externalBorder : n.internalBorder,
		"stroke-width": r.strokeWidth
	});
	e.close();
}
function yf(e) {
	let { w: t, layout: n, model: r, paint: i } = e, a = new Map(r.points.map((e) => [e.ast, e.label.text]));
	t.open(`g`, { class: `data-points` });
	for (let r = n.points.length - 1; r >= 0; r--) {
		let o = n.points[r], s = i.points[r];
		t.open(`g`, {
			class: `data-point`,
			"data-id": a.get(o.ast),
			"data-ast": o.ast
		}), t.leaf(`circle`, {
			cx: o.cx,
			cy: o.cy,
			r: o.radius,
			fill: s.fill,
			stroke: s.stroke,
			"stroke-width": o.strokeWidth
		}), gf(e, o.text, i.pointText), t.close();
	}
	t.close();
}
function bf(e) {
	let { w: t, layout: n, paint: r } = e;
	t.open(`g`, { class: `labels` });
	for (let i of n.axisLabels) t.open(`g`, {
		class: `label`,
		"data-id": `${i.axis}-axis-${i.end}`,
		"data-ast": i.ast
	}), gf(e, i.text, i.axis === `x` ? r.xAxisText : r.yAxisText), t.close();
	t.close();
}
const xf = function(e) {
	let t = e.split(` `), n = {};
	for (let e = 0; e < t.length; e += 4) {
		let r = t[e + 1], i = t[e + 2], a = t[e + 3];
		n[t[e]] = a === `-` ? {
			alias: r,
			kind: i
		} : {
			alias: r,
			kind: i,
			nested: a
		};
	}
	return n;
}(`quadrant1Fill q1f color - quadrant2Fill q2f color - quadrant3Fill q3f color - quadrant4Fill q4f color - quadrant1TextFill q1t color - quadrant2TextFill q2t color - quadrant3TextFill q3t color - quadrant4TextFill q4t color - quadrantPointFill qpf color - quadrantPointTextFill qpt color - quadrantXAxisTextFill qxt color - quadrantYAxisTextFill qyt color - quadrantInternalBorderStrokeFill qib color - quadrantExternalBorderStrokeFill qeb color - quadrantTitleFill qtf color -`), Sf = (e) => ({
	quadrant1Fill: e,
	quadrant2Fill: `adjust(${e}, 5, 5, 5)`,
	quadrant3Fill: `adjust(${e}, 10, 10, 10)`,
	quadrant4Fill: `adjust(${e}, 15, 15, 15)`
}), Cf = {
	id: `quadrantChart`,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	configDefaults: el,
	detector: (e) => function(e) {
		return /^\s*quadrantChart/.test(e);
	}(e),
	parse: (e, t) => Td(e, {
		preprocessed: t.preprocessed,
		maxNodes: (t.limits ?? v(t.config)).maxNodes
	}),
	labels: function(e) {
		let t = [];
		e.title && t.push(e.title);
		for (let n of e.quadrants) n?.text && t.push(n.text);
		for (let n of [e.xAxis, e.yAxis]) for (let e of [n?.start, n?.end]) e?.text && t.push(e.text);
		for (let n of e.points) n.label.text && t.push(n.label.text);
		return t;
	},
	theme: {
		vars: xf,
		rules: { light: {
			...Sf(`canvasItemBkg`),
			quadrant1TextFill: `canvasTextColor`,
			quadrant2TextFill: `adjust(canvasTextColor, -5, -5, -5)`,
			quadrant3TextFill: `adjust(canvasTextColor, -10, -10, -10)`,
			quadrant4TextFill: `adjust(canvasTextColor, -15, -15, -15)`,
			quadrantPointFill: `textColor`,
			quadrantPointTextFill: `canvasTextColor`,
			quadrantXAxisTextFill: `canvasTextColor`,
			quadrantYAxisTextFill: `canvasTextColor`,
			quadrantInternalBorderStrokeFill: `primaryBorderColor`,
			quadrantExternalBorderStrokeFill: `primaryBorderColor`,
			quadrantTitleFill: `canvasTextColor`
		} },
		families: {
			redux: {
				rules: Sf(`#ececfe`),
				dark: { rules: Sf(`primaryColor`) }
			},
			indigo: { fallback: `redux` },
			neo: { fallback: `redux` }
		}
	},
	layout: (e, t) => {
		let n = (e) => t.warn(e);
		return ml(e, yl(t.config.quadrantChart, n), n);
	},
	render: (e, t, n, r) => uf(e, t, n, r)
};
var wf = e({
	default: () => Cf,
	quadrant: () => Cf
});
function Tf(e, t) {
	let n = 0;
	for (let r of e) {
		let e = +t(r);
		e && (n += e);
	}
	return n;
}
function Ef(e, t) {
	let n;
	for (let r of e) {
		let e = t(r);
		e >= e && (n === void 0 || n > e) && (n = e);
	}
	return n;
}
function ep(e, t) {
	let n;
	for (let r of e) {
		let e = t(r);
		e >= e && (n === void 0 || n < e) && (n = e);
	}
	return n;
}
const tp = (e) => e.value, np = {
	left: (e) => e.depth,
	right: (e, t) => t - 1 - e.height,
	justify: (e, t) => e.sourceLinks.length ? e.depth : t - 1,
	center: (e) => e.targetLinks.length ? e.depth : e.sourceLinks.length ? Ef(e.sourceLinks, (e) => e.target.depth) - 1 : 0
};
function rp(e, t) {
	return e.y0 - t.y0;
}
function ip(e, t) {
	return rp(e.source, t.source) || e.index - t.index;
}
function ap(e, t) {
	return rp(e.target, t.target) || e.index - t.index;
}
function op(e) {
	let t = 0;
	for (let n of e) n > t && (t = n);
	return !(t > 0) || !Number.isFinite(t) ? 1 : 2 ** -Math.min(1023, Math.max(-1022, Math.floor(Math.log2(t))));
}
function sp(e, t, n) {
	let r = [];
	for (let t = 0; t < e; t++) r.push({
		index: t,
		sourceLinks: [],
		targetLinks: [],
		value: 0,
		depth: 0,
		height: 0,
		layer: 0,
		x0: 0,
		x1: 0,
		y0: 0,
		y1: 0
	});
	return {
		nodes: r,
		links: t.map((e, t) => {
			let i = r[e.source], a = r[e.target], o = {
				index: t,
				source: i,
				target: a,
				value: e.flow * n,
				width: 0,
				y0: 0,
				y1: 0
			};
			return i.sourceLinks.push(o), a.targetLinks.push(o), o;
		})
	};
}
function cp(e, t, n) {
	let r = e.map(n), i = e.map(() => 0);
	for (let e of r) for (let t of e) i[t.index]++;
	let a = e.map(() => 0), o = e.filter((e) => i[e.index] === 0);
	for (let e of o) for (let t of r[e.index]) a[t.index] = Math.max(a[t.index], a[e.index] + 1), --i[t.index] === 0 && o.push(t);
	if (o.length < e.length) throw Error(`circular link`);
	for (let n of e) t(n, a[n.index]);
}
function lp(e, t) {
	let n = np[t.align], r = ep(e, (e) => e.depth) + 1, i = r > 1 ? (t.x1 - t.x0 - t.nodeWidth) / (r - 1) : 0, a = Array.from({ length: r }, () => []);
	for (let o of e) {
		let e = Math.max(0, Math.min(r - 1, Math.floor(n(o, r))));
		o.layer = e, o.x0 = t.x0 + e * i, o.x1 = o.x0 + t.nodeWidth, a[e].push(o);
	}
	return a;
}
function up(e) {
	for (let { sourceLinks: t, targetLinks: n } of e) t.sort(ap), n.sort(ip);
}
function dp({ sourceLinks: e, targetLinks: t }) {
	for (let e of t) e.source.sourceLinks.sort(ap);
	for (let t of e) t.target.targetLinks.sort(ip);
}
function fp(e, t) {
	let { py: n, y0: r, y1: i } = t, a = Ef(e, (e) => (i - r - (e.length - 1) * n) / Tf(e, tp)), o = a !== void 0 && a < 1 / 0 ? a : 0;
	for (let t of e) {
		let e = r;
		for (let r of t) {
			r.y0 = e, r.y1 = e + r.value * o, e = r.y1 + n;
			for (let e of r.sourceLinks) e.width = e.value * o;
		}
		e = (i - e + n) / (t.length + 1);
		for (let n = 0; n < t.length; ++n) {
			let r = t[n];
			r.y0 += e * (n + 1), r.y1 += e * (n + 1);
		}
		up(t);
	}
}
function pp(e, t, n) {
	let r = e.y0 - (e.sourceLinks.length - 1) * n / 2;
	for (let { target: i, width: a } of e.sourceLinks) {
		if (i === t) break;
		r += a + n;
	}
	for (let { source: n, width: i } of t.targetLinks) {
		if (n === e) break;
		r -= i;
	}
	return r;
}
function mp(e, t, n) {
	let r = t.y0 - (t.targetLinks.length - 1) * n / 2;
	for (let { source: i, width: a } of t.targetLinks) {
		if (i === e) break;
		r += a + n;
	}
	for (let { target: n, width: i } of e.sourceLinks) {
		if (n === t) break;
		r -= i;
	}
	return r;
}
function hp(e, t, n, r, i) {
	let a = t;
	for (let t = n; t < e.length; ++t) {
		let n = e[t], o = (a - n.y0) * r;
		o > i.collision && (n.y0 += o, n.y1 += o), a = n.y1 + i.py;
	}
}
function gp(e, t, n, r, i) {
	let a = t;
	for (let t = n; t >= 0; --t) {
		let n = e[t], o = (n.y1 - a) * r;
		o > i.collision && (n.y0 -= o, n.y1 -= o), a = n.y0 - i.py;
	}
}
function _p(e, t, n) {
	e.sort(rp);
	let r = e.length >> 1, i = e[r];
	gp(e, i.y0 - n.py, r - 1, t, n), hp(e, i.y1 + n.py, r + 1, t, n), gp(e, n.y1, e.length - 1, t, n), hp(e, n.y0, 0, t, n);
}
function vp(e, t, n, r) {
	if (!(n > 0)) return;
	let i = (t / n - e.y0) * r;
	e.y0 += i, e.y1 += i, dp(e);
}
function yp(e, t, n, r) {
	for (let i = 1, a = e.length; i < a; ++i) {
		let a = e[i];
		for (let e of a) {
			let n = 0, i = 0;
			for (let { source: t, value: a } of e.targetLinks) {
				let o = a * (e.layer - t.layer);
				n += pp(t, e, r.py) * o, i += o;
			}
			vp(e, n, i, t);
		}
		_p(a, n, r);
	}
}
function bp(e, t, n, r) {
	for (let i = e.length - 2; i >= 0; --i) {
		let a = e[i];
		for (let e of a) {
			let n = 0, i = 0;
			for (let { target: t, value: a } of e.sourceLinks) {
				let o = a * (t.layer - e.layer);
				n += mp(e, t, r.py) * o, i += o;
			}
			vp(e, n, i, t);
		}
		_p(a, n, r);
	}
}
function xp(e) {
	for (let t of e) {
		let e = t.y0, n = e;
		for (let n of t.sourceLinks) n.y0 = e + n.width / 2, e += n.width;
		for (let e of t.targetLinks) e.y1 = n + e.width / 2, n += e.width;
	}
}
function Sp(e, t, n) {
	let r = op(t.map((e) => e.flow)), i = sp(e, t, r), { nodes: a } = i;
	if (a.length === 0) return {
		...i,
		scale: r,
		padding: n.nodePadding
	};
	for (let e of a) e.value = Math.max(Tf(e.sourceLinks, tp), Tf(e.targetLinks, tp));
	cp(a, (e, t) => e.depth = t, (e) => e.sourceLinks.map((e) => e.target)), cp(a, (e, t) => e.height = t, (e) => e.targetLinks.map((e) => e.source));
	let o = lp(a, n), { y0: s, y1: c, nodePadding: l, iterations: u } = n, d = Math.min(l, (c - s) / (ep(o, (e) => e.length) - 1)), f = {
		py: Number.isNaN(d) ? l : d,
		y0: s,
		y1: c,
		collision: n.collision
	};
	fp(o, f);
	for (let e = 0; e < u; ++e) {
		let t = n.decay ** +e, r = Math.max(1 - t, (e + 1) / u);
		bp(o, t, r, f), yp(o, t, r, f);
	}
	return xp(a), {
		...i,
		scale: r,
		padding: f.py
	};
}
const Cp = {
	valuePadding: 15,
	labelGap: 6,
	fontSize: 14,
	labelShiftEm: .35,
	outlineWidth: 4,
	outlineJoin: `round`,
	minLinkWidth: 1,
	linkOpacity: .5
}, wp = {
	iterations: 6,
	decay: .99,
	collision: 1e-6
}, Tp = [
	`#4e79a7`,
	`#f28e2c`,
	`#e15759`,
	`#76b7b2`,
	`#59a14f`,
	`#edc949`,
	`#af7aa1`,
	`#ff9da7`,
	`#9c755f`,
	`#bab0ab`
], Ep = () => void 0, em = /[&<*_`\\~$]/g, tm = (e) => e.replace(em, (e) => `&#${e.charCodeAt(0)};`);
function nm(e) {
	let t = 0, n = 0;
	for (let r of e) r.value > t && (t = r.value, n = r.layer);
	return n;
}
function rm(e) {
	if (e.length === 0) return {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
	let t = 1 / 0, n = 1 / 0, r = -1 / 0, i = -1 / 0;
	for (let a of e) t = Math.min(t, a.x), n = Math.min(n, a.y), r = Math.max(r, a.x + a.width), i = Math.max(i, a.y + a.height);
	return {
		x: t,
		y: n,
		width: r - t,
		height: i - n
	};
}
function im(e, t) {
	let n = vi(t.config.sankey, t.warn), r = Cp, i = {
		family: t.theme.value(`fontFamily`),
		size: r.fontSize,
		weight: 400
	}, a = new Map(e.nodes.map((e, t) => [e.id, t])), o = e.links.map((e) => ({
		source: a.get(e.source),
		target: a.get(e.target),
		flow: e.flow
	})), s = n.nodePadding + (n.showValues ? r.valuePadding : 0), c = Sp(e.nodes.length, o, {
		nodeWidth: n.nodeWidth,
		nodePadding: s,
		align: n.nodeAlignment,
		x0: 0,
		y0: 0,
		x1: n.width,
		y1: n.height,
		...wp
	}), l = {
		config: t.config,
		warn: t.warn ?? Ep,
		inline: t.inline
	}, u = c.nodes.map((r, a) => function(e, t, n, r, i) {
		let a = e.markdown ? e.id.slice(1, -1) : e.id, o = cn(a, { markdown: e.markdown }, i), s = r.inline ? { inline: r.inline } : {};
		return ne(o.text + tm(t), n, 1 / 0, r.measurer, {
			...o,
			...s
		});
	}(e.nodes[a], function(e, t) {
		return t.showValues ? ` ${t.prefix}${Math.round(e * 100) / 100}${t.suffix}` : ``;
	}(r.value / c.scale, n), i, t, l)), { ascent: d, descent: f } = t.measurer.metrics(i), p = nm(c.nodes), m = n.showValues ? 0 : r.labelShiftEm * r.fontSize, h = 0, g = c.nodes.map((t, i) => {
		let a = e.nodes[i], o = n.nodeColors.get(a.id), s = n.labelStyle === `outlined` ? t.layer < p : !(t.x0 < n.width / 2), l = s ? t.x0 - r.labelGap : t.x1 + r.labelGap, g = (t.y1 + t.y0) / 2, _ = u[i], { width: v } = _, y = _.lines.length > 1 ? {
			y: g - _.height / 2,
			height: _.height
		} : {
			y: g + m - d,
			height: d + f
		}, b = function(e) {
			let t = e.lines.length === 1 ? e.lines[0] : void 0, n = t?.length === 1 ? t[0] : void 0;
			if (!(!n || n.kind || n.bold || n.italic || n.underline || n.strike || n.attrs)) return n.text;
		}(_), x = {
			text: _,
			...b === void 0 ? {} : { line: b },
			x: l,
			y: g,
			dy: m,
			anchor: s ? `end` : `start`,
			box: {
				x: s ? l - v : l,
				width: v,
				...y
			}
		};
		return {
			index: i,
			id: a.id,
			ast: a.ast,
			x0: t.x0,
			x1: t.x1,
			y0: t.y0,
			y1: t.y1,
			value: t.value / c.scale,
			layer: t.layer,
			fill: o ?? Tp[h++ % Tp.length],
			label: x
		};
	}), _ = c.links.map((t, n) => {
		let i = o[n], a = t.source.x1, s = t.target.x0, c = (a + s) / 2;
		return {
			index: n,
			ast: e.links[n].ast,
			source: i.source,
			target: i.target,
			flow: i.flow,
			width: t.width,
			strokeWidth: Math.max(r.minLinkWidth, t.width),
			y0: t.y0,
			y1: t.y1,
			path: {
				from: {
					x: a,
					y: t.y0
				},
				c1: {
					x: c,
					y: t.y0
				},
				c2: {
					x: c,
					y: t.y1
				},
				to: {
					x: s,
					y: t.y1
				}
			},
			sourceFill: g[i.source].fill,
			targetFill: g[i.target].fill
		};
	}), v = n.labelStyle === `outlined` ? r.outlineWidth / 2 : 0, y = [];
	for (let e of g) {
		y.push({
			x: e.x0,
			y: e.y0,
			width: e.x1 - e.x0,
			height: e.y1 - e.y0
		});
		let t = e.label.box;
		y.push({
			x: t.x - v,
			y: t.y - v,
			width: t.width + 2 * v,
			height: t.height + 2 * v
		});
	}
	for (let e of _) {
		let { from: t, to: n } = e.path, r = e.strokeWidth / 2, i = Math.min(t.y, n.y) - r;
		y.push({
			x: Math.min(t.x, n.x),
			y: i,
			width: Math.abs(n.x - t.x),
			height: Math.max(t.y, n.y) + r - i
		});
	}
	return {
		width: n.width,
		height: n.height,
		padding: c.padding,
		nodes: g,
		links: _,
		labelStyle: n.labelStyle,
		linkColor: n.linkColor,
		useMaxWidth: n.useMaxWidth,
		font: i,
		bounds: rm(y)
	};
}
const V = {
	Sankey: 16,
	Comma: 17,
	OpenQuote: 18,
	CloseQuote: 19,
	Text: 20,
	EscapedText: 21,
	Eof: 22
};
V.Sankey, V.Comma, V.OpenQuote, V.CloseQuote, V.Text, V.EscapedText, V.Eof, O.Newline, O.Error;
const am = {
	INITIAL: 0,
	CSV: 1,
	ESCAPED_TEXT: 2
}, om = Object.entries(am).sort((e, t) => e[1] - t[1]).map(([e]) => e), sm = (e) => e >= 65 && e <= 90 ? e + 32 : e, cm = (e) => e >= 32 && e <= 126 && e !== 34 && e !== 44, lm = (e) => (e < 32 || e > 126) && e !== 10;
function um(e, t, n, r) {
	return new hm(e, t, n).run(r);
}
function dm(e, t) {
	return mm(fm(e, t));
}
function fm(e, t) {
	let n = t.text, r = en(t, e), i = t.runs ? new me(t.runs, r) : void 0, a = (e) => i ? i.source(e) : e, o = n.length - r, s = new Uint32Array(o), c = new Uint32Array(o), l = [], u = r, d = 0, f = (e, t, r) => {
		l.push(n.slice(u, e), r), u = t;
	};
	for (let e = r; e < n.length; e++) {
		let r = n.charCodeAt(e), i = a(e);
		if (s[d] = i, c[d] = i + 1, d++, r === 13) {
			let t = n.charCodeAt(e + 1) === 10 && a(e + 1) === i + 1;
			c[d - 1] = i + (t ? 2 : 1), f(e, t ? e + 2 : e + 1, `
`), t && e++;
		} else if (r === 34 && (t.mask?.[i] ?? 0) & 1) f(e, e + 1, `'`);
		else if (r === 35) {
			let t = pm(n, e);
			if (t === e) continue;
			c[d - 1] = a(t) + 1, f(e, t + 1, `¶`), e = t;
		}
	}
	return l.push(n.slice(u)), {
		text: l.join(``),
		start: s.subarray(0, d),
		end: c.subarray(0, d)
	};
}
function pm(e, t) {
	let n = t + 1;
	for (; n < e.length && m(e.charCodeAt(n));) n++;
	return n > t + 1 && e.charCodeAt(n) === 59 ? n : t;
}
function mm({ text: e, start: t, end: n }) {
	let r = 0, i = e.length;
	for (; r < i && p(e.charCodeAt(r));) r++;
	for (; i > r && p(e.charCodeAt(i - 1));) i--;
	let a = [], o = r, s = 0;
	for (let c = r; c < i; c++) c > r && e.charCodeAt(c) === 10 && e.charCodeAt(c - 1) === 10 ? (n[s - 1] = n[c] ?? 0, o < c && a.push(e.slice(o, c)), o = c + 1) : (t[s] = t[c] ?? 0, n[s] = n[c] ?? 0, s++);
	return a.push(e.slice(o, i)), {
		text: a.join(``),
		start: t.subarray(0, s),
		end: n.subarray(0, s)
	};
}
var hm = class {
	src;
	v12;
	text;
	len;
	holes;
	hole;
	covered = 0;
	writer;
	vStart = [];
	vEnd = [];
	stack = [];
	state = am.INITIAL;
	p = 0;
	constructor(e, t, n) {
		this.src = e, this.holes = n.holes, this.hole = gt(n, t), this.v12 = dm(t, n), this.text = this.v12.text, this.len = this.text.length, this.writer = new _e((this.len / 5 | 0) + 8);
	}
	run(e) {
		for (e !== void 0 && this.probed(e); this.p < this.len;) this.step(this.text.charCodeAt(this.p));
		this.emit(this.state === am.ESCAPED_TEXT ? V.EscapedText : V.Eof, this.len, this.len), this.trivia(this.src.length + 1);
		let t = this.writer.finish(this.src), { vStart: n, vEnd: r, text: i, src: a } = this;
		return {
			tokens: t,
			text: (e) => {
				let o = n[e] ?? -1;
				return o >= 0 && t.kind[e] !== O.Error ? i.slice(o, r[e]) : a.slice(t.start[e], t.end[e]);
			}
		};
	}
	probed(e) {
		let t = e.offset;
		for (; this.p < this.len;) {
			let n = this.source(this.p), r = this.state;
			this.step(this.text.charCodeAt(this.p));
			let i = this.source(this.p);
			if (e.lexed(n, i, om[r] ?? ``), n >= t || i > t) return;
		}
		e.lexed(this.src.length, this.src.length, om[this.state] ?? ``);
	}
	push(e, t, n) {
		this.writer.push(e, t, n), this.vStart.push(-1), this.vEnd.push(-1);
	}
	trivia(e) {
		let t = this.holes;
		for (let n = t[this.hole]; n && n.start < e; n = t[++this.hole]) n.kind === `comment` ? this.push(O.Comment, n.start, n.end) : n.kind === `directive` ? this.push(O.Directive, n.start, n.end) : n.start >= this.covered && this.push(O.Space, n.start, n.end);
	}
	source(e) {
		return e < this.len ? this.v12.start[e] ?? 0 : this.len > 0 ? this.v12.end[this.len - 1] ?? 0 : this.src.length;
	}
	emit(e, t, n) {
		let r = this.source(t), i = n > t ? this.v12.end[n - 1] ?? r : r;
		this.holes.length > 0 && (this.trivia(r), i > r && (i = pt(this.holes, this.hole, i))), this.writer.push(e, r, i), this.vStart.push(t), this.vEnd.push(n), i > this.covered && (this.covered = i), this.p = n;
	}
	keyword(e, t) {
		let { text: n } = this;
		if (t + e.length > this.len) return !1;
		for (let r = 0; r < e.length; r++) if (sm(n.charCodeAt(t + r)) !== e.charCodeAt(r)) return !1;
		return !m(n.charCodeAt(t + e.length));
	}
	span(e, t) {
		let n = e;
		for (; n < this.len && t(this.text.charCodeAt(n));) n++;
		return n;
	}
	escaped(e) {
		let { text: t } = this, n = e;
		for (; n < this.len;) {
			let e = t.charCodeAt(n);
			if (e === 34) {
				if (t.charCodeAt(n + 1) !== 34) break;
				n += 2;
			} else if (cm(e) || e === 44 || e === 10) n++;
			else break;
		}
		return n;
	}
	step(e) {
		let { p: t } = this;
		if (this.state === am.ESCAPED_TEXT) {
			if (e === 34 && this.text.charCodeAt(t + 1) !== 34) {
				this.emit(V.CloseQuote, t, t + 1), this.state = this.stack.pop() ?? am.INITIAL;
				return;
			}
			let n = this.escaped(t);
			n > t ? this.emit(V.EscapedText, t, n) : this.emit(O.Error, t, this.span(t, lm));
		} else {
			if (this.state === am.INITIAL) {
				let e = this.keyword(`sankey-beta`, t) ? 11 : 0;
				if (e === 0 && this.keyword(`sankey`, t) && (e = 6), e > 0) {
					this.emit(V.Sankey, t, t + e), this.stack.push(this.state), this.state = am.CSV;
					return;
				}
			}
			if (e === 10) this.emit(O.Newline, t, t + 1);
			else if (e === 44) this.emit(V.Comma, t, t + 1);
			else if (e === 34) this.emit(V.OpenQuote, t, t + 1), this.stack.push(this.state), this.state = am.ESCAPED_TEXT;
			else {
				let e = this.span(t, cm);
				e > t ? this.emit(V.Text, t, e) : this.emit(O.Error, t, this.span(t, lm));
			}
		}
	}
};
function gm(e, t) {
	let n = new Int32Array(e + 1);
	for (let e of t) n[e.from + 1] = (n[e.from + 1] ?? 0) + 1;
	for (let t = 0; t < e; t++) n[t + 1] = (n[t + 1] ?? 0) + (n[t] ?? 0);
	let r = new Int32Array(t.length), i = n.slice(0, e);
	return t.forEach((e, t) => {
		let n = i[e.from] ?? 0;
		r[n] = t, i[e.from] = n + 1;
	}), {
		head: n,
		out: r
	};
}
function _m(e, t) {
	let { head: n, out: r } = gm(e, t), i = new Int32Array(e).fill(-1), a = new Int32Array(e), o = new Int32Array(e).fill(-1), s = new Uint8Array(e), c = [], l = [], u = [], d = 0, f = 0, p = (e) => {
		i[e] = a[e] = d++, c.push(e), s[e] = 1, l.push(e), u.push(n[e] ?? 0);
	}, m = (e) => {
		let t = l[l.length - 1], n;
		if (t !== void 0 && (a[t] = Math.min(a[t] ?? 0, a[e] ?? 0)), a[e] === i[e]) {
			do
				n = c.pop() ?? e, s[n] = 0, o[n] = f;
			while (n !== e);
			f++;
		}
	};
	for (let o = 0; o < e; o++) if (i[o] === -1) for (p(o); l.length > 0;) {
		let e = l[l.length - 1] ?? 0, o = u[u.length - 1] ?? 0;
		if (o < (n[e + 1] ?? 0)) {
			u[u.length - 1] = o + 1;
			let n = t[r[o] ?? 0]?.to ?? 0;
			i[n] === -1 ? p(n) : s[n] && (a[e] = Math.min(a[e] ?? 0, i[n] ?? 0));
		} else l.pop(), u.pop(), m(e);
	}
	return {
		component: o,
		count: f
	};
}
function vm(e, t) {
	let { component: n, count: r } = _m(e, t), i = new Int32Array(r).fill(-1);
	return t.forEach((e, t) => {
		let r = n[e.from] ?? -1;
		r >= 0 && r === n[e.to] && i[r] === -1 && (i[r] = t);
	}), [...i].filter((e) => e >= 0).sort((e, t) => e - t);
}
const ym = St(), bm = (e) => `node:${ym(e)}`;
var xm = class {
	seen = [];
	next(e, t, n, r) {
		let i = this.seen[n] ??= /* @__PURE__ */ new Map(), a = (i.get(r) ?? 0) + 1;
		i.set(r, a);
		let o = `link:${ym(e)}->${ym(t)}`;
		return a === 1 ? o : `${o}@${a}`;
	}
};
function Sm(e) {
	let t = e.trim();
	return t.includes(`""`) ? t.replaceAll(`""`, `"`) : t;
}
const Cm = (e) => e === 43 || e === 45;
function wm(e, t) {
	let n = t;
	for (; d(e.charCodeAt(n));) n++;
	return n;
}
function Tm(e) {
	let t = +!!Cm(e.charCodeAt(0));
	if (e.startsWith(`Infinity`, t)) return t + 8;
	let n = wm(e, t), r = n - t;
	if (e.charCodeAt(n) === 46) {
		let t = wm(e, n + 1);
		(r += t - n - 1) > 0 && (n = t);
	}
	if (r === 0) return 0;
	let i = e.charCodeAt(n);
	if (i !== 101 && i !== 69) return n;
	let a = Cm(e.charCodeAt(n + 1)) ? n + 2 : n + 1, o = wm(e, a);
	return o > a ? o : n;
}
function Em(e) {
	let t = parseFloat(e), n = Tm(e);
	return n === 0 || n === e.length ? { value: t } : {
		value: t,
		rest: e.slice(n).trimStart()
	};
}
const eh = (e, { value: t, rest: n = `` }) => `Only the number at the start of the value "${e}" is read (${String(t)}): the text "${n}" after it is ignored.`, th = (e) => e >= 0 && e !== 1 / 0;
function nh(e) {
	if (Number.isNaN(e)) return `is not a number`;
	if (e === 1 / 0) return `is not a finite number`;
	if (e < 0) return `is negative`;
}
const rh = [V.Text, V.OpenQuote], ih = A(V.Comma, V.OpenQuote, V.CloseQuote), ah = A(O.Newline, O.Comment, O.Directive, O.Space, V.Eof, O.EOF), oh = ["`sankey`"], sh = ["a row such as `Coal,Electricity,12.5`"], ch = {
	source: sh,
	target: [`a target name`],
	value: ["a value such as `12.5`"]
}, lh = [`a comma`], uh = [`a line break`], dh = [`the text of the quoted field`], fh = ["the closing `\"`"], ph = `a row has three fields: source, target and value`, mh = "only a comma or a line break may follow the closing `\"` of a quoted field", hh = /^#\w+;/, gh = /^(?:title|acctitle|accdescr)\b/i, _h = /^`[^`]*`$/, vh = /^sankey(?:-beta)?$/i;
function yh(e, t = {}) {
	return new bh(e, t).parse();
}
var bh = class {
	src;
	options;
	pre;
	lexed;
	st = new ue();
	c;
	probe;
	body;
	ids = new xm();
	nodes = [];
	byName = /* @__PURE__ */ new Map();
	links = [];
	children = [];
	headerSeen = !1;
	constructor(e, t) {
		this.src = e, this.options = t;
		let { pre: n, probe: r } = So(e, t, this.st, ih);
		this.pre = n, this.probe = r, this.lexed = um(e, n.bodyStart, fo(e, n), r), this.c = Co(this.lexed.tokens, r);
	}
	parse() {
		this.start(), this.rows(), this.endBody(), this.cycles(), this.values();
		let { st: e, pre: t, src: n } = this;
		e.diagnostics.list.sort((e, t) => e.range.start - t.range.start);
		let r = t.frontMatter?.title, i = {
			nodes: this.nodes,
			links: this.links.map(({ source: e, target: t, value: n, flow: r, ast: i, range: a }) => ({
				source: e,
				target: t,
				value: n,
				flow: r,
				ast: i,
				range: a
			})),
			...r === void 0 ? {} : { title: r },
			warnings: ci(e)
		};
		return br(e, i, {
			start: t.bodyStart,
			end: n.length,
			children: this.children
		}, this.c.tokens, this.options, this.probe);
	}
	raw(e) {
		return this.lexed.text(e);
	}
	range(e) {
		return ea(this.c.tokens, e);
	}
	exact(e, t, n, r) {
		let i = this.range(e);
		return this.src.slice(i.start, i.end) === t ? {
			start: i.start + n,
			end: i.start + r
		} : i;
	}
	atRowEnd() {
		let e = this.c.kind;
		return e === O.Newline || e === V.Eof || e === O.EOF;
	}
	found() {
		let { c: e } = this, t = e.kind;
		if (t === O.EOF || t === V.Eof) return `the end of the text`;
		if (t === O.Newline) return `a line break`;
		if (t === O.Error) return wh(this.src.slice(e.start, e.end));
		let n = this.raw(e.pos);
		return n.trim() === `` ? n === `` ? `the end of the text` : `blanks` : vt(t, n);
	}
	hint(e) {
		let { c: t } = this;
		return t.kind === O.Error ? hh.test(this.src.slice(t.start, t.end)) ? "sankey text takes printable ASCII characters only, and no `#…;` entities" : `sankey text takes printable ASCII characters only` : t.kind === V.OpenQuote ? "a `\"` may only start a field; inside a quoted field write it as `\"\"`" : e;
	}
	fail(e, t, n) {
		let { c: r } = this, i = r.kind === O.EOF || r.kind === V.Eof ? {
			start: r.start,
			end: r.start
		} : r.range;
		throw this.st.diagnostics.unexpected(`UNEXPECTED`, n?.range ?? i, e, n?.found ?? this.found(), void 0, this.hint(t)), k;
	}
	recover() {
		let { c: e } = this;
		for (e.recovering(); e.kind !== O.EOF && e.kind !== O.Newline;) e.next();
		e.eat(O.Newline);
	}
	guarded(e) {
		try {
			e();
		} catch (e) {
			if (e !== k) throw e;
			this.recover();
		}
	}
	unclosed(e) {
		let t = this.range(e);
		throw this.st.diagnostics.error(`UNCLOSED_STRING`, "Unclosed quote: the `\"` has no closing `\"`. Add `\"` after the field's text.", t), k;
	}
	start() {
		this.guarded(() => {
			this.c.at(V.Sankey) || this.fail(oh, "a sankey diagram starts with `sankey` on a line of its own"), this.header();
		});
	}
	header() {
		let { c: e } = this;
		if (this.headerSeen = !0, this.body = this.st.beginStatement(`sankey`, e.start), e.next(), e.eat(O.Newline)) return;
		let t = e.kind === V.Text && this.raw(e.pos).trim() === ``;
		this.fail(uh, t ? "remove the blanks after `sankey`" : "rows such as `Coal,Electricity,12.5` follow `sankey`, one per line");
	}
	rows() {
		let { c: e } = this;
		for (; e.kind !== O.EOF;) e.kind === V.Eof && this.children.length > 0 ? e.next() : !this.headerSeen && e.kind === V.Sankey ? this.guarded(() => this.header()) : this.guarded(this.line);
		this.probe && this.probeEnd();
	}
	probeEnd() {
		let { c: e } = this, t = e.pos - 1;
		for (; t >= 0 && ah[e.tokens.kind[t] ?? 0] === 1;) t--;
		let n = t >= 0 ? e.tokens.end[t] ?? 0 : 0;
		(/[\n\r]/.test(this.src.slice(n, e.start)) || e.tokens.kind[t] === V.Comma) && e.tested(rh);
	}
	endBody() {
		let { body: e, c: t } = this;
		if (!e) return;
		let n = t.tokens, r = n.length - 1;
		for (; r >= 0 && ah[n.kind[r] ?? 0] === 1;) r--;
		this.st.endStatement(e, Math.max(e.range.start, n.end[r] ?? 0));
	}
	line = () => {
		let { c: e } = this;
		this.row(), e.at(O.Newline) ? e.next() : e.kind !== V.Eof && e.kind !== O.EOF && this.fail(uh, this.afterValueHint());
	};
	row() {
		let e = this.field(`source`);
		this.comma(e);
		let t = this.field(`target`);
		this.comma(t);
		let n = this.field(`value`);
		this.addLink(e, t, n);
	}
	comma(e) {
		let { c: t } = this, n;
		t.eat(V.Comma) || (e.quoted && t.kind === V.Text ? n = mh : this.atRowEnd() && (!e.quoted && e.raw.trim() === `` && this.fail(sh, `a line of blanks may not come between rows: remove the blanks, or the line`, {
			range: e.whole,
			found: `a line of blanks`
		}), n = vh.test(e.text) ? "`sankey` comes only once, on the first line" : gh.test(e.text) ? "sankey has no `title`, `accTitle` or `accDescr` statements: set `title` in the front matter" : ph), this.fail(lh, n));
	}
	afterValueHint() {
		let e = this.c.kind;
		if (e === V.Comma) return ph;
		if (e === V.Text) return mh;
	}
	field(e) {
		let { c: t } = this;
		if (t.at(V.Text)) {
			let n = t.next(), r = this.raw(n), i = r.length - r.trimStart().length, a = this.exact(n, r, i, i + r.trim().length);
			return this.read(e, n, !1, a, this.range(n));
		}
		if (!t.at(V.OpenQuote)) {
			let n;
			t.kind === V.Comma ? n = `a field may not be empty` : e !== `source` && this.atRowEnd() && (n = ph), this.fail(ch[e], n);
		}
		let n = t.next();
		t.at(V.CloseQuote) && this.fail(dh, `a quoted field may not be empty`), t.at(V.EscapedText) || this.fail(dh);
		let r = t.next();
		if (t.at(V.CloseQuote)) {
			let i = {
				start: this.range(n).start,
				end: this.range(t.next()).end
			};
			return this.read(e, r, !0, i, i);
		}
		(t.kind === V.EscapedText || t.kind === O.EOF) && this.unclosed(n), this.fail(fh);
	}
	read(e, t, n, r, i) {
		let a = this.raw(t);
		return {
			raw: a,
			text: e === `value` ? a.trim() : Sm(a),
			quoted: n,
			range: r,
			whole: i
		};
	}
	node(e, t) {
		let n = e.text, r = this.byName.get(n);
		if (this.st.symbol(n, `node`, e.range, r === void 0 ? `def` : `ref`), r !== void 0) return r;
		let i = bm(n);
		return this.byName.set(n, this.nodes.length), this.nodes.push({
			id: n,
			ast: i,
			range: e.range,
			...e.quoted && _h.test(n) ? { markdown: !0 } : {}
		}), o(this.st.diagnostics, `maxNodes`, this.nodes.length, this.options.maxNodes ?? 1 / 0, `nodes`, e.range), t.push({
			id: i,
			type: `Node`,
			range: e.range,
			name: n
		}), this.nodes.length - 1;
	}
	addLink(e, t, n) {
		let r = [], i = this.node(e, r), a = this.node(t, r), s = Em(n.text), c = s.value, l = {
			start: e.range.start,
			end: n.range.end
		}, u = this.ids.next(e.text, t.text, i, a);
		this.links.push({
			source: e.text,
			target: t.text,
			value: c,
			flow: th(c) ? c : 0,
			ast: u,
			range: l,
			from: i,
			to: a,
			valueField: n
		}), o(this.st.diagnostics, `maxEdges`, this.links.length, this.options.maxEdges ?? 1 / 0, `links`, l);
		let d = {
			id: u,
			type: `Link`,
			range: l,
			source: xh(e),
			target: xh(t),
			value: xh(n)
		};
		r.length > 0 && (d.children = r), this.children.push(d), this.trailingText(n, s);
	}
	trailingText(e, t) {
		t.rest !== void 0 && this.st.diagnostics.warning(sr, eh(e.text, t), this.restRange(e, t.rest));
	}
	restRange(e, t) {
		let n = e.range, r = this.src.slice(n.start, n.end), i = e.quoted ? r.indexOf(e.text) : 0;
		if (i < 0 || r.slice(i, i + e.text.length) !== e.text) return n;
		let a = n.start + i + e.text.length;
		return {
			start: a - t.length,
			end: a
		};
	}
	cycles() {
		for (let e of vm(this.nodes.length, this.links)) {
			let t = this.links[e];
			t && this.st.diagnostics.error(ar, `Sankey diagrams cannot have circular links, and "${t.source}" is part of one.`, t.range);
		}
	}
	values() {
		let e = this.links.filter((e) => !th(e.value)), t = e[0];
		if (!t) return;
		let n = e.length === 1 ? `${Sh(Ch(t))} ${nh(t.value) ?? ``}, so the link counts as 0.` : `${e.length} links have a value that is not a finite number of 0 or more (the first is ${Ch(t)}), so each counts as 0.`, r = {
			severity: `warning`,
			code: or,
			message: n,
			range: t.valueField.range,
			related: e.map((e) => ({
				message: `${Sh(Ch(e))} ${nh(e.value) ?? ``}: it counts as 0.`,
				range: e.valueField.range
			})),
			astIds: e.map((e) => e.ast)
		};
		this.st.diagnostics.list.push(r);
	}
};
const xh = ({ text: e, quoted: t, range: n }) => ({
	text: e,
	quoted: t,
	range: n
}), Sh = (e) => e.charAt(0).toUpperCase() + e.slice(1), Ch = (e) => `the value "${e.valueField.text}" of the link from "${e.source}" to "${e.target}"`;
function wh(e) {
	let t = hh.exec(e);
	if (t) return `\`${t[0]}\``;
	let n = String.fromCodePoint(e.codePointAt(0) ?? 0);
	return n === `	` ? `a tab` : /\s/.test(n) ? `a blank other than a space` : /\p{Cc}|\p{Cf}/u.test(n) ? `a control character` : `\`${n}\``;
}
const Th = x({ "mix-blend-mode": `multiply` });
function Eh(e, { w: t, layout: n }, r) {
	let { theme: i } = r, a = i.font();
	an(t, r, {
		name: `sankey`,
		viewBox: n.bounds,
		maxWidth: n.useMaxWidth,
		title: e.title,
		attrs: { "font-family": a }
	});
}
function eg({ w: e, layout: t }) {
	e.open(`g`, { class: `nodes` });
	for (let n of t.nodes) e.open(`g`, {
		class: `node`,
		"data-id": n.ast,
		"data-ast": n.ast,
		transform: C(n.x0, n.y0)
	}), e.leaf(`rect`, {
		width: n.x1 - n.x0,
		height: n.y1 - n.y0,
		fill: n.fill
	}), e.close();
	e.close();
}
function tg({ w: e, layout: t, paint: n }) {
	let r = Cp;
	if (e.open(`g`, {
		class: `node-labels`,
		"font-size": t.font.size,
		fill: n.text
	}), n.halo) {
		let i = {
			class: `sankey-label-bg`,
			stroke: n.halo,
			"stroke-width": r.outlineWidth,
			"stroke-linejoin": r.outlineJoin
		};
		for (let n of t.nodes) ng(e, n.ast, n.label, i);
		for (let n of t.nodes) ng(e, n.ast, n.label, { class: `sankey-label-fg` });
	} else for (let n of t.nodes) ng(e, n.ast, n.label, {});
	e.close();
}
function ng(e, t, n, r) {
	if (n.line === void 0) {
		let { box: i, text: a } = n;
		e.label({
			...a,
			left: !0
		}, i.x + i.width / 2, i.y + a.height / 2, {
			...r,
			"data-id": t
		});
	} else e.open(`text`, {
		...r,
		"data-id": t,
		x: n.x,
		y: n.y,
		dy: n.dy,
		"text-anchor": n.anchor
	}), e.text(n.line), e.close();
}
function rg(e) {
	let { w: t, layout: n } = e;
	t.open(`g`, {
		class: `links`,
		fill: `none`,
		"stroke-opacity": Cp.linkOpacity
	});
	for (let r of n.links) {
		t.open(`g`, {
			class: `link`,
			"data-id": r.ast,
			"data-ast": r.ast,
			style: Th
		});
		let { from: n, c1: i, c2: a, to: o } = r.path;
		t.leaf(`path`, {
			d: t.path().moveTo(n.x, n.y).curveTo(i.x, i.y, a.x, a.y, o.x, o.y).done(),
			stroke: ig(e, r),
			"stroke-width": r.strokeWidth
		}), t.close();
	}
	t.close();
}
function ig({ w: e, layout: t }, n) {
	let r = n.sourceFill, i = n.targetFill;
	switch (t.linkColor) {
		case `source`: return r;
		case `target`: return i;
		case `gradient`: return e.linearGradient({
			x1: n.path.from.x,
			x2: n.path.to.x,
			from: r,
			to: i
		});
		default: return t.linkColor;
	}
}
const ag = /^\s*sankey/, og = {
	id: `sankey`,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	configDefaults: _i,
	detector: (e) => ag.test(e),
	parse: (e, t) => {
		let { maxNodes: n, maxEdges: r } = t.limits ?? v(t.config);
		return yh(e, {
			preprocessed: t.preprocessed,
			maxNodes: n,
			maxEdges: r
		});
	},
	layout: (e, t) => im(e, t),
	render: (e, t, n, r) => function(e, t, n, r) {
		let i = {
			w: r,
			layout: t,
			paint: function(e, t) {
				return {
					text: e.color(`textColor`),
					...t === `outlined` ? { halo: e.color(`mainBkg`) } : {}
				};
			}(n.theme, t.labelStyle)
		};
		Eh(e, i, n), eg(i), tg(i), rg(i), r.close();
	}(e, t, n, r)
};
var sg = e({
	default: () => og,
	sankey: () => og
});
const cg = {
	margin: 1,
	bitsPadding: 10,
	bitNumberGap: 2,
	bitNumberSpace: 2
};
function lg(e, t) {
	let n = {
		...ii(t.config.packet ?? {}).config,
		bitsPerRow: e.bitsPerRow
	}, { rowHeight: r, bitWidth: i, bitsPerRow: a, paddingX: o, showBits: s } = n, c = n.bitOrder === `descending`, l = n.paddingY + (s ? cg.bitsPadding : 0), u = r + l, d = t.theme.value(`fontFamily`), f = (e) => ({
		family: d,
		size: e,
		weight: 400
	}), p = {
		label: f(t.theme.number(`packetLabelFontSize`)),
		byte: f(t.theme.number(`packetByteFontSize`)),
		title: f(t.theme.number(`packetTitleFontSize`))
	}, m = t.theme.number(`packetBlockStrokeWidth`), h = t.inline ? { inline: t.inline } : {}, g = (e, n) => ne(e.text, n, 1 / 0, t.measurer, {
		...e,
		...h
	}), _ = e.fields.map((e) => oi(e, t)), { ascent: v, descent: y } = t.measurer.metrics(p.byte), b = (e, n) => {
		let r = p.label, i = g(e, r), a = Math.min(p.label.size, p.byte.size);
		for (let t = 1; i.width > n && r.size > a; t++) {
			let o = r.size * (Math.max(n, 0) / i.width);
			r = f(t < 4 ? Math.max(a, o) : a), i = g(e, r);
		}
		return i.width <= n ? {
			text: i,
			font: r
		} : {
			text: fg(i, n, r, t.measurer),
			font: r,
			fullText: i.lines.map((e) => e.map((e) => e.text).join(``)).join(`
`)
		};
	}, x = (e, n, r, i, a) => {
		let o = String(e), s = t.measurer.width(o, p.byte, 0);
		return {
			text: o,
			bit: e,
			role: n,
			x: r,
			y: i,
			anchor: a,
			box: {
				x: r - s * pg[a],
				y: i - v,
				width: s,
				height: v + y
			}
		};
	}, S = /* @__PURE__ */ new Set(), C = (e) => Math.max(0, (e.end - e.start + 1) * i - o), ee = (t, n, r, o) => {
		let l = e.fields[t.field], u = t.end - t.start + 1, d = t.start % a, f = (c ? a - d - u : d) * i + cg.margin, p = C(t), m = {
			x: f,
			y: n,
			width: p,
			height: r
		}, h = f + p / 2, g = n + r / 2, _ = {
			x: h - o.text.width / 2,
			y: g - o.text.height / 2,
			width: o.text.width,
			height: o.text.height,
			...o
		}, v = [];
		if (s) {
			let e = n - cg.bitNumberGap, [r, i] = c ? [t.end, t.start] : [t.start, t.end];
			u === 1 ? v.push(x(r, `start`, h, e, `middle`)) : (v.push(x(r, `start`, f, e, `start`)), v.push(x(i, `end`, f + p, e, `end`)));
		}
		let y = !S.has(t.field);
		return S.add(t.field), {
			field: t.field,
			ast: l.astId,
			first: y,
			start: t.start,
			end: t.end,
			bits: u,
			box: m,
			label: _,
			bitNumbers: v
		};
	}, w = 0, T = e.rows.map((e, t) => {
		let n = t * u + l + w, i = e.map((e) => b(_[e.field], C(e))), a = i.reduce((e, t) => Math.max(e, t.text.height), r);
		return w += a - r, {
			y: n,
			height: a,
			pieces: dg(e.map((e, t) => ee(e, n, a, i[t])))
		};
	}), te = i * a + 2 * cg.margin, E = u * (T.length + 1) - (e.title ? 0 : r) + w, D;
	if (e.title) {
		let n = g(oi(e.title, t), p.title), r = T[T.length - 1], i = r ? r.y + r.height : -1 / 0, a = Math.max(E - u / 2 - n.lineHeight / 2, i);
		D = {
			x: te / 2 - n.width / 2,
			y: a,
			width: n.width,
			height: n.height,
			text: n,
			font: p.title
		};
	}
	let re = new mg();
	re.add({
		x: 0,
		y: 0,
		width: te,
		height: E
	});
	let ie = m / 2;
	for (let e of T) for (let t of e.pieces) {
		let e = t.box;
		re.add({
			x: e.x - ie,
			y: e.y - ie,
			width: e.width + m,
			height: e.height + m
		}), re.add(t.label);
		for (let e of t.bitNumbers) re.add(e.box);
	}
	return D && re.add(D), {
		width: te,
		height: E,
		options: n,
		paddingY: l,
		rows: T,
		...D ? { title: D } : {},
		strokeWidth: m,
		fonts: p,
		bounds: re.rect()
	};
}
function ug(e, t) {
	if (e.role === `end`) return e;
	if (t.role === `end`) return t;
	let n = (e) => e.anchor === `middle`;
	return n(e) && !n(t) ? e : t;
}
function dg(e) {
	let t = e.flatMap((e) => e.bitNumbers).sort((e, t) => e.box.x - t.box.x), n = /* @__PURE__ */ new Set();
	return t.forEach((e, r) => {
		let i = e.box.x + e.box.width + cg.bitNumberSpace;
		for (let a = r + 1; a < t.length && t[a].box.x < i; a++) {
			let r = t[a];
			if (n.has(e)) return;
			n.has(r) || n.add(ug(e, r));
		}
	}), n.size === 0 ? e : e.map((e) => {
		let t = e.bitNumbers.filter((e) => n.has(e));
		return t.length === 0 ? e : {
			...e,
			bitNumbers: e.bitNumbers.filter((e) => !n.has(e)),
			droppedBitNumbers: t
		};
	});
}
function fg(e, t, n, r) {
	let i = [], a = [], o = [];
	for (let s = 0; s < e.lines.length; s++) {
		let c = e.indents[s] ?? 0, l = e.widths[s];
		if (l <= t) {
			i.push(e.lines[s]), a.push(l), o.push(c);
			continue;
		}
		let [u, d] = ro(e.lines[s], t - c, n, r, { allowEmpty: !0 });
		i.push(u), u.length === 0 ? (a.push(0), o.push(0)) : (a.push(c + d), o.push(c));
	}
	return i.every((e) => e.length === 0) ? {
		lines: [],
		indents: [],
		widths: [],
		width: 0,
		height: 0,
		lineHeight: e.lineHeight,
		baseline: e.baseline
	} : {
		...e,
		lines: i,
		indents: o,
		widths: a,
		width: Math.max(0, ...a)
	};
}
const pg = {
	start: 0,
	middle: .5,
	end: 1
}, mg = pe, H = {
	PacketBeta: 16,
	Packet: 17,
	Dash: 18,
	Plus: 19,
	Colon: 20,
	AccDescr: 21,
	AccTitle: 22,
	Title: 23,
	Int: 24,
	String: 25,
	Yaml: 26
}, hg = A(O.Comment, O.Directive, O.Space, H.Yaml), gg = {
	accDescr: H.AccDescr,
	accTitle: H.AccTitle,
	title: H.Title,
	string: H.String,
	yaml: H.Yaml,
	charsPerToken: 6
};
var _g = class extends rr {
	tail = vr(this.text, this.match.bind(this), this.directiveOrComment.bind(this));
	scan(e) {
		let { text: t } = this, n = t.charCodeAt(e), r = t.startsWith(`packet-beta`, e) ? this.match(H.PacketBeta, e + 11) : -1;
		return r < 0 && (r = this.keyword(`packet`, e, H.Packet)), r < 0 && n === 45 && (r = this.yaml(e)) < 0 && (r = this.match(H.Dash, e + 1)), r < 0 && n === 43 ? this.match(H.Plus, e + 1) : r < 0 && n === 58 ? this.match(H.Colon, e + 1) : r < 0 && d(n) ? this.int(e) : r < 0 && (n === 34 || n === 39) ? this.string(e, n) : (r < 0 && (r = this.accessibility(e)), r < 0 ? this.tail(e, n) : r);
	}
	int(e) {
		let { text: t } = this;
		if (t.charCodeAt(e) === 48) return this.match(H.Int, e + 1);
		let n = e + 1;
		for (; n < this.n && d(t.charCodeAt(n));) n++;
		return t.charCodeAt(n) === 46 ? n - e >= 2 ? this.match(H.Int, n - 1) : -1 : this.match(H.Int, n);
	}
}, vg = class {
	bitsPerRow;
	fields = [];
	done = [];
	word = [];
	row = 1;
	capped = !1;
	constructor(e) {
		this.bitsPerRow = e;
	}
	add(e) {
		let t = this.fields.length, n = this.bitsPerRow, r = e.start, i = !1, a;
		for (;;) {
			if (this.done.length >= 1e4) {
				this.capped || (a = r), this.capped = !0;
				break;
			}
			let o = this.row * n - 1, s = Math.min(e.end, o);
			if (this.word.push(Object.freeze({
				field: t,
				start: r,
				end: s
			})), i = !0, s === o && (this.done.push(Object.freeze(this.word)), this.word = [], this.row++), s === e.end) break;
			r = s + 1;
		}
		return i && this.fields.push(Object.freeze(e)), a;
	}
	rows() {
		return this.word.length > 0 && this.done.push(Object.freeze(this.word)), this.word = [], this.done;
	}
};
const yg = [H.Packet, H.PacketBeta], bg = [
	H.Title,
	H.AccTitle,
	H.AccDescr
], xg = [H.Int, H.Plus], Sg = [...xg, ...bg], Cg = [
	...Sg,
	O.Newline,
	O.EOF
], wg = [...yg, O.Newline], Tg = [H.Dash, H.Colon], Eg = A(H.Colon, H.Plus, H.Dash, H.String), e_ = Ci(H.Title, H.AccTitle, H.AccDescr), t_ = new oe([
	["`packet`", yg],
	["a bit number such as `16`", [H.Int]],
	["`-` and the last bit", [H.Dash]],
	["`+` and a number of bits", [H.Plus]],
	["`:` and a label", [H.Colon]],
	["a label in quotes, such as `\"Source Port\"`", [H.String]],
	["`title`, `accTitle:` or `accDescr`", bg],
	[`a line break`, [O.Newline]],
	[`the end of the text`, [O.EOF]]
]), n_ = new oe([
	["`packet`", yg],
	["a field such as `0-15: \"Source Port\"` or `+16: \"Data\"`", xg],
	["`title`, `accTitle:` or `accDescr`", bg],
	[`a line break`, [O.Newline]],
	[`the end of the text`, [O.EOF]]
]), r_ = `put each field and statement on a line of its own`, i_ = "write a field as `0-15: \"label\"`, `16: \"label\"` or `+8: \"label\"`";
function a_(e, t = {}) {
	return new s_(e, t).parse();
}
const o_ = {
	lex: function(e, t, n) {
		return new _g(e, t, n, gg).run();
	},
	trivia: hg,
	probeFollows: Eg,
	probeMode: Si({
		texts: e_,
		accDescr: H.AccDescr,
		string: H.String
	}),
	expected: t_,
	statements: Sg,
	onePerLine: r_
};
var s_ = class extends ir {
	options;
	children = [];
	bitsPerRow;
	lastBit = -1;
	rows;
	texts = {
		title: ``,
		accTitle: ``,
		accDescr: ``
	};
	constructor(e, t) {
		let n = t.preprocessed;
		super(e, n ?? _(e), !n, o_, t.probe), this.options = t;
		let { config: r, problems: i } = ii(t.config);
		this.bitsPerRow = r.bitsPerRow, this.rows = new vg(r.bitsPerRow);
		let a = {
			start: this.pre.bodyStart,
			end: this.pre.bodyStart
		};
		for (let e of i) this.st.diagnostics.warning(`PACKET_CONFIG_INVALID`, e.message, a);
	}
	fieldCount = 0;
	parse() {
		this.statement(() => this.header()), this.document();
		let e = {
			fields: Object.freeze(this.rows.fields),
			rows: Object.freeze(this.rows.rows()),
			bitsPerRow: this.bitsPerRow
		};
		return this.finish(e, this.texts, this.children, this.options);
	}
	span(e, t) {
		return {
			start: this.range(e).start,
			end: this.range(t).end
		};
	}
	unmatched(e, t) {
		let { st: n } = this, r = this.raw();
		if (oa(n.diagnostics, r, e) || sa(n.diagnostics, r, e)) throw k;
		let i = r.length > 24 ? `${r.slice(0, 24)}…` : r, a = ``;
		throw t.includes(H.String) ? a = "; a label goes in quotes, such as `\"Source Port\"`" : t.includes(H.Colon) ? a = `; ${i_}` : t.includes(H.Packet) ? a = "; a diagram starts with `packet` or `packet-beta`" : r === `;` ? a = `; \`;\` does not end a statement in a packet diagram: ${r_}` : /^[0-9]/.test(r) && (a = "; a bit number is a whole number such as `16`"), n.diagnostics.error(`UNEXPECTED_CHARACTER`, `Unexpected character \`${i}\`${a}.`, e), k;
	}
	failHint() {
		let e = this.kind();
		if (yg.includes(e)) return "a diagram has one `packet`, at its start";
		if (Sg.includes(e)) return r_;
		if (e === H.String || e === H.Colon || e === H.Dash) return i_;
	}
	header() {
		for (; this.tested(wg), this.kind() === O.Newline;) this.i++;
		let e = this.kind();
		yg.includes(e) || this.fail(yg);
		let t = this.range(this.i++);
		this.st.statement(`header`, t), this.children.push({
			id: `packet`,
			type: `Header`,
			range: t,
			beta: e === H.PacketBeta
		});
	}
	document() {
		let e = !1;
		for (;;) {
			this.tested(Cg);
			let t = this.kind();
			if (t === O.EOF) return;
			if (t === O.Newline) {
				this.i++;
				continue;
			}
			if (xg.includes(t) || this.startsLikeBits()) {
				e = this.fieldStatement(e);
				continue;
			}
			let n = e_[t];
			this.statement(() => {
				n ? this.textStatement(n, this.texts, this.children) : this.unexpected(Cg, void 0, n_.names(Cg));
			});
		}
	}
	startsLikeBits() {
		return this.kind() === O.Error && /^[0-9]/.test(this.raw());
	}
	fieldStatement(e) {
		let t = !1;
		try {
			this.kind() === O.Error && this.fail(xg);
			let n = this.bits();
			t = !0, this.field(n, e);
		} catch (e) {
			if (e !== k) throw e;
			this.recover();
		}
		return !t;
	}
	bits() {
		let e = this.i;
		if (this.kind() === H.Plus) {
			this.i++;
			let t = this.expect(H.Int, i_);
			return {
				bits: Number(this.raw(t)),
				range: this.span(e, t)
			};
		}
		let t = this.i++, n = Number(this.raw(t));
		if (this.tested(Tg), this.kind() === H.Int && this.fail(Tg, "a bit number has no leading zeros, and a range is written `0-15`"), this.kind() !== H.Dash) return {
			start: n,
			range: this.range(t)
		};
		this.i++;
		let r = this.expect(H.Int, i_);
		return {
			start: n,
			end: Number(this.raw(r)),
			range: this.span(e, r)
		};
	}
	field(e, t) {
		let { start: n, end: r, error: i } = this.resolve(e, t);
		this.expect(H.Colon, i_);
		let a = this.expect(H.String), s = this.range(a), c = this.raw(a), l = xi(c), u = {
			start: e.range.start,
			end: s.end
		}, d = this.id(`field:${n}-${r}`), f = {
			start: n,
			end: r,
			bits: r - n + 1,
			label: l,
			astId: d,
			...Tr(c) ? { markdown: !0 } : {}
		}, p = i;
		!p && !this.place(f, u) && (p = { reason: `rowCap` }), this.children.push({
			id: d,
			type: `Field`,
			range: u,
			start: n,
			end: r,
			label: l,
			labelRange: s,
			bitsRange: e.range,
			...p ? { dropped: p } : {}
		}), this.st.statement(`field`, u), o(this.st.diagnostics, `maxNodes`, ++this.fieldCount, this.options.maxNodes, `fields`, u), this.st.symbol(l, `field`, s, `def`), this.lineEnd();
	}
	resolve(e, t) {
		let n = e.range, { start: r, end: i } = e, a = (e, t) => (this.st.diagnostics.error(e, t, n), {
			reason: `error`,
			code: e,
			message: t
		});
		if (r !== void 0 && i !== void 0 && i < r) {
			let e = a(`PACKET_END_BEFORE_START`, `Packet block ${r} - ${i} is invalid. End must be greater than start.`);
			return this.lastBit = r, {
				start: r,
				end: i,
				error: e
			};
		}
		let o = t && r !== void 0 ? r : this.lastBit + 1, s = r ?? o, c = i ?? s + (e.bits ?? 1) - 1;
		return e.bits === 0 ? {
			start: s,
			end: c,
			error: a(`PACKET_ZERO_BITS`, `Packet block ${s} is invalid. Cannot have a zero bit field.`)
		} : (this.lastBit = c, s === o ? {
			start: s,
			end: c
		} : {
			start: s,
			end: c,
			error: a(`PACKET_NOT_CONTIGUOUS`, `Packet block ${s} - ${i ?? s} is not contiguous. It should start from ${o}.`)
		});
	}
	place(e, t) {
		let n = this.rows.fields.length, r = this.rows.add(e);
		return r !== void 0 && this.st.diagnostics.warning(`PACKET_TRUNCATED`, `The packet has more than 10000 rows: bit ${r} and the bits after it are not drawn.`, t), this.rows.fields.length > n;
	}
};
function c_(e, t = _(e)) {
	return e.startsWith(`packet`, s(e, t));
}
const l_ = (e) => `packetBlockFill${e}`, u_ = (e) => `packetBlockStroke${e}`;
function d_(e, t) {
	let n = {};
	for (let r = 0; r < 12; r++) n[e(r)] = t(r);
	return n;
}
function f_(e, t, n) {
	let r = e.value(`packetSlotColors`) === `true` ? Math.min(t, 12) : 0, i = (t, n) => {
		if (r === 0) {
			let n = e.color(t);
			return () => n;
		}
		let i = Array.from({ length: r }, (t, r) => e.color(n(r)));
		return (e) => i[e % 12];
	};
	return {
		blockFill: i(`packetBlockFillColor`, l_),
		blockStroke: i(`packetBlockStrokeColor`, u_),
		label: e.color(`packetLabelColor`),
		startByte: e.color(`packetStartByteColor`),
		endByte: e.color(`packetEndByteColor`),
		...n ? { title: e.color(`packetTitleColor`) } : {}
	};
}
function p_(e, t, n, r) {
	let i = t.title, a = f_(n.theme, e.fields.length, i !== void 0);
	(function(e, t, n, r, i) {
		let { theme: a, config: o } = n, s = a.font();
		an(i, n, {
			name: `packet`,
			viewBox: t.bounds,
			maxWidth: o.packet?.useMaxWidth !== !1,
			title: e.accTitle,
			desc: e.accDescr,
			attrs: {
				"font-family": s,
				fill: r.label,
				"font-size": t.fonts.byte.size,
				"stroke-width": t.strokeWidth
			}
		});
	})(e, t, n, a, r);
	let o = {
		model: e,
		paint: a,
		w: r
	};
	for (let e of t.rows) {
		r.open(`g`);
		for (let t of e.pieces) m_(o, t);
		r.close();
	}
	i && r.label(i.text, Te(i), Ee(i), {
		class: `packetTitle`,
		fill: a.title,
		"font-size": i.font.size
	}), r.close();
}
function m_({ model: e, paint: t, w: n }, r) {
	let i = e.fields[r.field], a = {
		class: `packetBlock`,
		"data-id": `${i.start}-${i.end}`,
		"data-ast": r.first ? r.ast : void 0,
		...r.box,
		fill: t.blockFill(r.field),
		stroke: t.blockStroke(r.field)
	}, o = r.label.fullText;
	o === void 0 ? n.leaf(`rect`, a) : (n.open(`rect`, a), n.open(`title`), n.text(o), n.close(), n.close()), n.label(r.label.text, Te(r.label), Ee(r.label), {
		class: `packetLabel`,
		"font-size": r.label.font.size,
		...o === void 0 ? {} : { "pointer-events": `none` }
	});
	for (let e of r.bitNumbers) n.open(`text`, {
		class: `packetByte ${e.role}`,
		x: e.x,
		y: e.y,
		"text-anchor": e.anchor,
		fill: e.role === `start` ? t.startByte : t.endByte
	}), n.text(e.text), n.close();
}
const h_ = function(e) {
	let t = e.split(` `), n = {};
	for (let e = 0; e < t.length; e += 4) {
		let r = t[e + 1], i = t[e + 2], a = t[e + 3];
		n[t[e]] = a === `-` ? {
			alias: r,
			kind: i
		} : {
			alias: r,
			kind: i,
			nested: a
		};
	}
	return n;
}(`packetStartByteColor pks color startByteColor packetEndByteColor pke color endByteColor packetLabelColor pkl color labelColor packetTitleColor pkt color titleColor packetBlockStrokeColor pkb color blockStrokeColor packetBlockFillColor pkf color blockFillColor packetByteFontSize pkbz length byteFontSize packetLabelFontSize pklz length labelFontSize packetTitleFontSize pktz length titleFontSize packetBlockStrokeWidth pkbw length blockStrokeWidth packetSlotColors pkn flag - packetBlockFill0 pkf0 color - packetBlockFill1 pkf1 color - packetBlockFill2 pkf2 color - packetBlockFill3 pkf3 color - packetBlockFill4 pkf4 color - packetBlockFill5 pkf5 color - packetBlockFill6 pkf6 color - packetBlockFill7 pkf7 color - packetBlockFill8 pkf8 color - packetBlockFill9 pkf9 color - packetBlockFill10 pkf10 color - packetBlockFill11 pkf11 color - packetBlockStroke0 pkb0 color - packetBlockStroke1 pkb1 color - packetBlockStroke2 pkb2 color - packetBlockStroke3 pkb3 color - packetBlockStroke4 pkb4 color - packetBlockStroke5 pkb5 color - packetBlockStroke6 pkb6 color - packetBlockStroke7 pkb7 color - packetBlockStroke8 pkb8 color - packetBlockStroke9 pkb9 color - packetBlockStroke10 pkb10 color - packetBlockStroke11 pkb11 color -`), g_ = {
	packetStartByteColor: `black`,
	packetEndByteColor: `black`,
	packetLabelColor: `black`,
	packetTitleColor: `black`,
	packetBlockStrokeColor: `black`,
	packetBlockFillColor: `#efefef`,
	...d_(l_, () => `packetBlockFillColor`),
	...d_(u_, () => `packetBlockStrokeColor`)
}, __ = {
	tokens: {
		packetSlotColors: !1,
		packetByteFontSize: 10,
		packetLabelFontSize: 12,
		packetTitleFontSize: 14,
		packetBlockStrokeWidth: 1
	},
	dark: { rules: {
		packetStartByteColor: `primaryTextColor`,
		packetEndByteColor: `primaryTextColor`,
		packetLabelColor: `primaryTextColor`,
		packetTitleColor: `primaryTextColor`,
		packetBlockStrokeColor: `primaryTextColor`,
		packetBlockFillColor: `background`
	} }
}, v_ = `textColor`, y_ = {
	fallback: `redux`,
	tokens: {
		packetSlotColors: !0,
		packetBlockStrokeWidth: 1.5
	},
	rules: {
		packetStartByteColor: v_,
		packetEndByteColor: v_,
		packetLabelColor: v_,
		packetTitleColor: v_,
		...d_(l_, (e) => `ifSet(packetBlockFillColor, ${xa(e)})`),
		...d_(u_, (e) => `ifSet(packetBlockStrokeColor, ${ba(e)})`)
	}
}, b_ = {
	section: `packet`,
	vars: h_,
	rules: { light: g_ },
	families: {
		classic: __,
		redux: __,
		indigo: y_,
		neo: { fallback: `redux` }
	}
}, x_ = {
	id: `packet`,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	configDefaults: { ...ai },
	theme: b_,
	detector: (e) => c_(e),
	parse: (e, t) => a_(e, {
		preprocessed: t.preprocessed,
		config: t.config.packet,
		maxNodes: (t.limits ?? v(t.config)).maxNodes
	}),
	labels: function(e) {
		return [...e.title === void 0 ? [] : [e.title], ...e.fields.map((e) => e.label)];
	},
	layout: (e, t) => lg(e, t),
	render: (e, t, n, r) => p_(e, t, n, r)
};
var S_ = e({
	default: () => x_,
	packet: () => x_
});
const C_ = {
	useMaxWidth: !0,
	width: 700,
	height: 500,
	titleFontSize: 20,
	titlePadding: 10,
	showDataLabel: !1,
	showDataLabelOutsideBar: !1,
	showTitle: !0,
	showLegend: !0,
	legendFontSize: 14,
	legendPadding: 10,
	xAxis: {
		showLabel: !0,
		labelFontSize: 14,
		labelPadding: 5,
		showTitle: !0,
		titleFontSize: 16,
		titlePadding: 5,
		showTick: !0,
		tickLength: 5,
		tickWidth: 2,
		showAxisLine: !0,
		axisLineWidth: 2,
		labelRotation: 0
	},
	yAxis: {
		showLabel: !0,
		labelFontSize: 14,
		labelPadding: 5,
		showTitle: !0,
		titleFontSize: 16,
		titlePadding: 5,
		showTick: !0,
		tickLength: 5,
		tickWidth: 2,
		showAxisLine: !0,
		axisLineWidth: 2,
		labelRotation: 0
	},
	chartOrientation: `vertical`,
	plotReservedSpacePercent: 50
}, w_ = `XYCHART_CONFIG_INVALID`, T_ = `xyChart`, { xAxis: E_, yAxis: e1, chartOrientation: t1, ...n1 } = C_, r1 = n1, i1 = {
	xAxis: E_,
	yAxis: e1
}, a1 = (e) => typeof e == `string` ? `"${e}"` : String(JSON.stringify(e));
function o1(e, t, n, r, i) {
	e({
		code: w_,
		message: `${t} is ${a1(n)}, not ${r}; using ${i}`,
		path: t
	});
}
function s1(e, t, n, r) {
	let i = { ...e };
	if (!t || typeof t != `object`) return i;
	let a = t, o = it(n, w_, a, r, !0);
	for (let [t, s] of Object.entries(e)) {
		let e = a[t];
		e !== void 0 && (typeof s == `number` ? i[t] = o(t, s) : typeof s == `boolean` && typeof e == `boolean` ? i[t] = e : o1(r, `${n}.${t}`, e, `a ${typeof s}`, `the default ${String(s)}`));
	}
	return i;
}
const c1 = (e) => e >= -90 && e <= 90 ? e : 0, l1 = () => void 0;
function u1(e, t = l1) {
	let n = (n) => {
		let r = e?.[n], i = `${T_}.${n}`;
		r === void 0 || typeof r == `object` && r || o1(t, i, r, `an object`, `the defaults`);
		let a = s1(i1[n], r, i, t);
		return {
			...a,
			labelRotation: c1(a.labelRotation)
		};
	};
	return {
		...s1(r1, e, T_, t),
		chartOrientation: function(e, t) {
			return e !== void 0 && e !== `vertical` && e !== `horizontal` && o1(t, `${T_}.chartOrientation`, e, `"vertical" or "horizontal"`, `"vertical"`), e === `horizontal` ? `horizontal` : `vertical`;
		}(e?.chartOrientation, t),
		xAxis: n(`xAxis`),
		yAxis: n(`yAxis`)
	};
}
const { maxOuterPadding: d1, barToTick: f1, tickCount: p1, initialAxisLength: m1 } = la;
var h1 = class {
	input;
	position = `left`;
	range = [0, m1];
	box = {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
	showTitle = !1;
	showLabel = !1;
	showTick = !1;
	showLine = !1;
	padding = 0;
	titleHeight = 0;
	rotation;
	labelFont;
	titleFont;
	values;
	labels;
	labelSize;
	titleText;
	scaleOf = () => 0;
	constructor(e) {
		this.input = e;
		let { options: t, family: n, weight: r, texts: i, data: a } = e;
		this.rotation = t.labelRotation * Math.PI / 180, this.labelFont = {
			family: n,
			size: t.labelFontSize,
			weight: r
		}, this.titleFont = {
			family: n,
			size: t.titleFontSize,
			weight: r
		}, this.values = a.kind === `band` ? a.categories : wa(a.domain[0], a.domain[1], p1), this.labels = this.values.map((e) => a.kind === `band` ? i.label(String(e), this.labelFont) : i.plain(String(e), this.labelFont)), this.labelSize = i.max(this.labels, this.labelFont), this.titleText = e.title ? i.label(e.title, this.titleFont) : void 0, this.rescale();
	}
	setPosition(e) {
		this.position = e, this.setRange(this.range);
	}
	setRange(e) {
		this.range = e, this.position === `left` ? this.box.height = e[1] - e[0] : this.box.width = e[1] - e[0], this.rescale();
	}
	setOrigin(e, t) {
		this.box.x = e, this.box.y = t;
	}
	paddedRange() {
		return [this.range[0] + this.padding, this.range[1] - this.padding];
	}
	tickDistance() {
		let [e, t] = this.paddedRange();
		return Math.abs(e - t) / Math.max(1, this.tickValues().length);
	}
	outerPadding() {
		return this.padding;
	}
	padForBars() {
		f1 * this.tickDistance() > this.padding * 2 && (this.padding = Math.floor(f1 * this.tickDistance() / 2)), this.rescale();
	}
	scale(e) {
		return this.scaleOf(e);
	}
	rescale() {
		let e = this.paddedRange(), { data: t } = this.input;
		if (t.kind === `band`) {
			let n = ua(t.categories, e);
			this.scaleOf = (t) => n(String(t)) ?? e[0];
		} else {
			let t = ga(this.domain(), e);
			this.scaleOf = (n) => {
				let r = Number(n);
				return Number.isFinite(r) ? t(r) : e[0];
			};
		}
	}
	domain() {
		let { data: e } = this.input;
		if (e.kind === `band`) return [0, 0];
		let [t, n] = e.domain;
		return this.position === `left` ? [n, t] : [t, n];
	}
	tickValues() {
		return this.input.data.kind === `linear` && this.position === `left` ? [...this.values].reverse() : this.values;
	}
	tickLabels() {
		return this.input.data.kind === `linear` && this.position === `left` ? [...this.labels].reverse() : this.labels;
	}
	calculateSpace(e) {
		let t = this.input.options, n = this.position === `left`, r = n ? `width` : `height`, i = n ? `height` : `width`, a = e[r];
		if (t.showAxisLine && a > t.axisLineWidth && (a -= t.axisLineWidth, this.showLine = !0), t.showLabel) {
			let n = this.labelSize;
			this.padding = Math.min(n[i] / 2, d1 * e[i]);
			let r = this.labelDepth() + t.labelPadding * 2;
			r <= a && (a -= r, this.showLabel = !0);
		}
		if (t.showTick && a >= t.tickLength && (this.showTick = !0, a -= t.tickLength), t.showTitle && this.titleText) {
			let e = this.titleText.height + t.titlePadding * 2;
			this.titleHeight = this.titleText.height, e <= a && (a -= e, this.showTitle = !0);
		}
		return this.box[r] = e[r] - a, this.box[i] = e[i], this.rescale(), {
			width: this.box.width,
			height: this.box.height
		};
	}
	labelDepth() {
		let e = this.labelSize;
		return this.position === `left` ? e.width : this.position !== `bottom` || this.rotation === 0 ? e.height : Math.max(e.height, Math.abs(Math.sin(this.rotation) * e.width) + Math.abs(Math.cos(this.rotation) * e.height));
	}
	rotationOffset(e) {
		return this.rotation === 0 ? 0 : Math.sin(this.rotation) * this.labelSize[e] / 2;
	}
	result() {
		let e = this.input.options, { data: t, ast: n } = this.input, r = { ...this.box }, i = e.axisLineWidth, a = e.tickLength, o = this.showLine ? i : 0, s = this.tickValues(), c = this.tickLabels(), l, u, d = (e) => {
			if (this.position === `left`) {
				let t = r.x + r.width - o;
				return {
					x1: t,
					y1: e,
					x2: t - a,
					y2: e
				};
			}
			if (this.position === `bottom`) {
				let t = r.y + o;
				return {
					x1: e,
					y1: t,
					x2: e,
					y2: t + a
				};
			}
			let t = r.y + r.height - o;
			return {
				x1: e,
				y1: t,
				x2: e,
				y2: t - a
			};
		}, f = (t, n) => {
			if (this.position === `left`) {
				let i = r.x + r.width - e.labelPadding - (this.showTick ? a : 0) - o;
				return M(n, {
					x: i,
					y: t
				}, `end`, `middle`);
			}
			if (this.position === `bottom`) {
				let i = r.y + e.labelPadding + (this.showTick ? a : 0) + o + Math.abs(this.rotationOffset(`width`)), s = t + this.rotationOffset(`height`);
				return M(n, {
					x: s,
					y: i
				}, `middle`, `top`, this.rotation * 180 / Math.PI);
			}
			let i = r.y + (this.showTitle ? this.titleHeight + e.titlePadding * 2 : 0) + e.labelPadding;
			return M(n, {
				x: t,
				y: i
			}, `middle`, `top`);
		};
		if (this.position === `left`) {
			if (this.showLine) {
				let e = r.x + r.width - i / 2;
				l = {
					x1: e,
					y1: r.y,
					x2: e,
					y2: r.y + r.height
				};
			}
			if (this.showTitle && this.titleText) {
				let t = {
					x: r.x + e.titlePadding,
					y: r.y + r.height / 2
				};
				u = M(this.titleText, t, `middle`, `top`, 270);
			}
		} else if (this.position === `bottom`) {
			if (this.showLine) {
				let e = r.y + i / 2;
				l = {
					x1: r.x,
					y1: e,
					x2: r.x + r.width,
					y2: e
				};
			}
			if (this.showTitle && this.titleText) {
				let t = {
					x: this.range[0] + (this.range[1] - this.range[0]) / 2,
					y: r.y + r.height - e.titlePadding - this.titleHeight
				};
				u = M(this.titleText, t, `middle`, `top`);
			}
		} else {
			if (this.showLine) {
				let e = r.y + r.height - i / 2;
				l = {
					x1: r.x,
					y1: e,
					x2: r.x + r.width,
					y2: e
				};
			}
			if (this.showTitle && this.titleText) {
				let t = {
					x: r.x + r.width / 2,
					y: r.y + e.titlePadding
				};
				u = M(this.titleText, t, `middle`, `top`);
			}
		}
		let p = s.map((e, t) => {
			let n = this.scale(e);
			return {
				value: e,
				at: n,
				...this.showTick ? { line: d(n) } : {},
				...this.showLabel ? { label: f(n, c[t]) } : {}
			};
		});
		return {
			kind: t.kind,
			position: this.position,
			...n === void 0 ? {} : { ast: n },
			box: r,
			range: this.paddedRange(),
			outerPadding: this.padding,
			...t.kind === `linear` ? { domain: this.domain() } : { categories: t.categories },
			ticks: p,
			tickWidth: e.tickWidth,
			...l ? { line: l } : {},
			lineWidth: i,
			...u ? { title: u } : {}
		};
	}
};
const { dataLabelMargin: g1, labelClearance: _1, labelNudgeStep: v1, labelMaxNudgeSteps: y1, labelGridMinCell: b1, labelGridCellCap: x1, labelGridMaxSpan: S1, pointLabelOffset: C1, pointLabelStep: w1 } = la;
function T1(e, t) {
	let n = t / 2, r = [];
	for (let t of e) if (t.length === 1) {
		let e = t[0];
		r.push({
			segment: {
				x1: e.x,
				y1: e.y,
				x2: e.x,
				y2: e.y
			},
			halfStroke: n,
			a: e,
			b: e
		});
	} else for (let e = 0; e + 1 < t.length; e++) {
		let i = t[e], a = t[e + 1];
		r.push({
			segment: {
				x1: i.x,
				y1: i.y,
				x2: a.x,
				y2: a.y
			},
			halfStroke: n,
			a: i,
			b: a
		});
	}
	return r;
}
function E1(e, t, n) {
	return e.x - n < t.x + t.width && e.x + e.width + n > t.x && e.y - n < t.y + t.height && e.y + e.height + n > t.y;
}
const e0 = (e, t) => e.x >= t.x && e.x + e.width <= t.x + t.width && e.y >= t.y && e.y + e.height <= t.y + t.height;
function t0(e, t, n) {
	return fa({
		x: e.x1,
		y: e.y1
	}, {
		x: e.x2 - e.x1,
		y: e.y2 - e.y1
	}, {
		x0: t.x - n,
		y0: t.y - n,
		x1: t.x + t.width + n,
		y1: t.y + t.height + n
	}) !== void 0;
}
const n0 = (e, t) => e.x === t.x && e.y === t.y;
function r0(e) {
	let t = e.halfStroke + _1, n = Math.min(e.segment.x1, e.segment.x2) - t, r = Math.min(e.segment.y1, e.segment.y2) - t, i = Math.max(e.segment.x1, e.segment.x2) + t, a = Math.max(e.segment.y1, e.segment.y2) + t;
	return {
		x: n,
		y: r,
		width: i - n,
		height: a - r
	};
}
var i0 = class {
	horizontal;
	start;
	cell;
	buckets = /* @__PURE__ */ new Map();
	overflow = [];
	constructor(e, t, n) {
		this.horizontal = t;
		let r = t ? e.height : e.width;
		this.start = t ? e.y : e.x, this.cell = Math.max(b1, r / Math.max(1, n));
	}
	range(e, t) {
		let n = this.horizontal ? e.y : e.x, r = this.horizontal ? e.height : e.width;
		return [Math.floor((n - t - this.start) / this.cell), Math.floor((n + r + t - this.start) / this.cell)];
	}
	add(e, t) {
		let [n, r] = this.range(t, 0);
		if (r - n + 1 > S1) this.overflow.length < x1 && this.overflow.push(e);
		else for (let t = n; t <= r; t++) {
			let n = this.buckets.get(t);
			n || (n = [], this.buckets.set(t, n)), n.length < x1 && n.push(e);
		}
	}
	query(e, t) {
		let n = /* @__PURE__ */ new Set();
		for (let e of this.overflow) n.add(e);
		let [r, i] = this.range(e, t), a = Math.min(i, r + S1);
		for (let e = r; e <= a; e++) {
			let t = this.buckets.get(e);
			if (t) for (let e of t) n.add(e);
		}
		return [...n];
	}
}, a0 = class {
	lines;
	boxes;
	hasLines;
	hasBoxes = !1;
	constructor(e, t, n, r) {
		this.lines = new i0(e, t, n.length), this.boxes = new i0(e, t, r), this.hasLines = n.length > 0;
		for (let e of n) this.lines.add(e, r0(e));
	}
	addBox(e) {
		this.boxes.add(e, e), this.hasBoxes = !0;
	}
};
function o0(e, t, n) {
	if (!e.hasLines) return {
		primary: 0,
		incident: 0
	};
	let r = 0, i = 0;
	for (let a of e.lines.query(t, _1)) {
		let e = n !== void 0 && (n0(a.a, n) || n0(a.b, n)), o = e ? a.halfStroke : a.halfStroke + _1;
		t0(a.segment, t, o) && (e ? i++ : r++);
	}
	return {
		primary: r,
		incident: i
	};
}
function s0(e, t) {
	if (!e.hasBoxes) return 0;
	let n = 0;
	for (let r of e.boxes.query(t, _1)) E1(t, r, _1) && n++;
	return n;
}
function c0(e, t, n) {
	let r = o0(e, t, n);
	return {
		primary: r.primary + s0(e, t),
		incident: r.incident
	};
}
function l0(e, t, n, r, i) {
	let a = t.y + t.height / 2, o = i ? 1 : -1;
	return n ? M(e, {
		x: t.x - o * r,
		y: a
	}, i ? `end` : `start`, `middle`) : M(e, {
		x: t.x + t.width + o * r,
		y: a
	}, i ? `start` : `end`, `middle`);
}
function u0(e, t, n, r, i) {
	let a = t.x + t.width / 2, o = i ? 1 : -1;
	if (n) {
		let n = t.y + t.height + o * r;
		return M(e, {
			x: a,
			y: n
		}, `middle`, i ? `hanging` : `alphabetic`);
	}
	let s = t.y - o * r;
	return M(e, {
		x: a,
		y: s
	}, `middle`, i ? `alphabetic` : `hanging`);
}
function d0(e, t, n, r) {
	let i = e.horizontal ? l0(e.measured, e.bar, e.tipReversed, t, n) : u0(e.measured, e.bar, e.tipReversed, t, n);
	return r === void 0 ? i : {
		...i,
		outside: r
	};
}
function f0(e, t, n) {
	let r = e.horizontal ? e.bar.width : e.bar.height, i = Math.max(v1, (r - t) / y1), a = [];
	for (let o = t; o <= r; o += i) {
		let t = d0(e, o, !1, n);
		e0(t.box, e.bar) && a.push(t);
	}
	return a;
}
function p0(e, t, n) {
	let r = [], i = [
		t,
		t + v1,
		t + 2 * v1
	];
	for (let t of i) {
		let i = d0(e, t, !0, n);
		e0(i.box, e.plot) && r.push(i);
	}
	return r;
}
function m0(e, t) {
	return t ? t.query(e, 0).some((t) => E1(e, t, 0)) : !1;
}
function h0(e, t, n, r, i) {
	let a, o = r, s = i;
	for (let r of e) {
		let e = c0(t, r.box).primary;
		if (e === 0) {
			if (!m0(r.box, n)) return {
				clear: r,
				coveredClear: a,
				best: o,
				bestScore: s
			};
			a ??= r;
		} else e < s && (o = r, s = e);
	}
	return {
		clear: void 0,
		coveredClear: a,
		best: o,
		bestScore: s
	};
}
function g0(e, t) {
	let { plot: n, horizontal: r, tipReversed: i } = t;
	return r ? i ? e.x >= n.x : e.x + e.width <= n.x + n.width : i ? e.y + e.height <= n.y + n.height : e.y >= n.y;
}
function _0(e) {
	let { index: t, laterBars: n } = e, r = d0(e, g1, !1, !1), i = c0(t, r.box).primary;
	if (i === 0) return r;
	let a = h0(f0(e, g1 + v1, !1), t, n, r, i);
	return a.clear ?? a.coveredClear ?? a.best;
}
function v0(e) {
	let { index: t, laterBars: n } = e, r = d0(e, g1, !0, !0), i = c0(t, r.box).primary;
	if (i === 0) return r;
	let a = h0(p0(e, g1 + v1, !0), t, n, r, i);
	return a.clear ?? a.coveredClear ?? a.best;
}
function y0(e) {
	if (e.forceOutside) return v0(e);
	let { preferOutside: t, index: n, laterBars: r } = e, i = d0(e, g1, t);
	if (t && !g0(i.box, e)) return _0(e);
	let a = c0(n, i.box).primary;
	if (a === 0) return i;
	let o = h0(t ? p0(e, g1 + v1) : f0(e, g1 + v1), n, r, i, a);
	if (o.clear) return o.clear;
	let s = h0(t ? f0(e, g1, !1) : p0(e, g1, !0), n, r, o.best, o.bestScore);
	return s.clear ? s.clear : o.coveredClear ?? s.best;
}
function b0(e, t, n) {
	return n ? M(t, {
		x: e.x + C1,
		y: e.y
	}, `start`, `middle`) : M(t, {
		x: e.x,
		y: e.y - C1
	}, `middle`, `middle`);
}
function x0(e, t, n) {
	let r = C1 + w1, i = C1 + 2 * w1;
	return n ? [
		M(t, {
			x: e.x - C1,
			y: e.y
		}, `end`, `middle`),
		M(t, {
			x: e.x,
			y: e.y - C1
		}, `middle`, `middle`),
		M(t, {
			x: e.x,
			y: e.y + C1
		}, `middle`, `middle`),
		M(t, {
			x: e.x + r,
			y: e.y
		}, `start`, `middle`),
		M(t, {
			x: e.x - r,
			y: e.y
		}, `end`, `middle`),
		M(t, {
			x: e.x,
			y: e.y - r
		}, `middle`, `middle`),
		M(t, {
			x: e.x,
			y: e.y + r
		}, `middle`, `middle`)
	] : [
		M(t, {
			x: e.x,
			y: e.y + C1
		}, `middle`, `middle`),
		M(t, {
			x: e.x,
			y: e.y - r
		}, `middle`, `middle`),
		M(t, {
			x: e.x,
			y: e.y + r
		}, `middle`, `middle`),
		M(t, {
			x: e.x + C1,
			y: e.y
		}, `start`, `middle`),
		M(t, {
			x: e.x - C1,
			y: e.y
		}, `end`, `middle`),
		M(t, {
			x: e.x,
			y: e.y - i
		}, `middle`, `middle`),
		M(t, {
			x: e.x,
			y: e.y + i
		}, `middle`, `middle`)
	];
}
const S0 = (e, t) => e.primary < t.primary || e.primary === t.primary && e.incident < t.incident;
function C0(e) {
	let { pending: t, horizontal: n, index: r } = e, i = [];
	for (let { point: a, measured: o } of t) {
		let t = b0(a, o, n), s = c0(r, t.box, a), c = s.primary === 0 ? t : w0(t, s, x0(a, o, n), a, e);
		i.push(c), r.addBox(c.box);
	}
	return i;
}
function w0(e, t, n, r, i) {
	let { plot: a, canvas: o, index: s } = i, c = e, l = t, u;
	for (let e of n) {
		if (!e0(e.box, o)) continue;
		let t = c0(s, e.box, r);
		if (t.primary === 0 && t.incident === 0) {
			if (e0(e.box, a)) return e;
			u ??= e;
		}
		S0(t, l) && (c = e, l = t);
	}
	return u ?? c;
}
const { legendMarker: T0, legendItemSpacing: E0, legendMarkerSpacing: ev } = la, tv = (e) => Math.max(0, e.height - e.lineHeight);
var nv = class {
	options;
	font;
	texts;
	lineWidth;
	rows = [];
	box = {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
	marker;
	markerSpacing;
	itemSpacing;
	named;
	constructor(e, t, n, r, i) {
		this.options = t, this.font = n, this.texts = r, this.lineWidth = i;
		let a = t.legendFontSize;
		this.marker = a * T0, this.markerSpacing = a * ev, this.itemSpacing = a * E0, this.named = t.showLegend ? e.plots.filter((e) => e.name).map((e) => ({
			plot: e,
			text: r.label(e.name, n)
		})) : [];
	}
	calculateSpace(e) {
		let t = this.named.length;
		if (t === 0) return {
			width: 0,
			height: 0
		};
		let n = this.texts.max(this.named.map((e) => e.text), this.font), r = this.options.legendPadding, i = r * 2 + this.marker + this.markerSpacing + n.width, a = 0;
		for (let e of this.named) a += tv(e.text);
		let o = r * 2 + t * this.options.legendFontSize + a + (t - 1) * this.itemSpacing;
		return i <= e.width && o <= e.height && (this.box.width = i, this.box.height = o, this.rows = this.named), {
			width: this.box.width,
			height: this.box.height
		};
	}
	setOrigin(e, t) {
		this.box.x = e, this.box.y = t;
	}
	result() {
		if (this.rows.length === 0) return;
		let e = this.options.legendPadding, t = this.box.x + e, n = this.box.y + e, r = this.rows.map(({ plot: e, text: r }) => {
			let i = n + this.marker / 2, a = {
				x: t + this.marker + this.markerSpacing,
				y: i + tv(r) / 2
			}, o = e.kind === `bar` ? { swatch: {
				x: t,
				y: n,
				width: this.marker,
				height: this.marker
			} } : {
				stroke: {
					x1: t,
					y1: i,
					x2: t + this.marker,
					y2: i
				},
				strokeWidth: this.lineWidth
			}, s = {
				index: e.index,
				ast: e.ast,
				kind: e.kind,
				...o,
				label: M(r, a, `start`, `middle`)
			};
			return n += this.options.legendFontSize + tv(r) + this.itemSpacing, s;
		});
		return { legend: {
			box: { ...this.box },
			rows: r
		} };
	}
};
const { barPadding: rv, pointLabelFontSize: iv, dataLabelCharWidth: av, dataLabelMargin: ov, dataLabelStart: sv, dataLabelStep: cv, dataLabelMinSize: lv } = la;
function uv(e, t) {
	let n = u1(t.config[T_], t.warn), r = dv(t.warn ?? l1), i = t.theme.value(`fontFamily`), a = {
		config: t.config,
		warn: (e) => r(e.code, e.message, []),
		inline: t.inline
	}, o = Ca(t.measurer, t.inline, (e, t) => cn(e, t, a), e.markdownStrings), s = e.orientation ?? n.chartOrientation, c = s === `horizontal`, l = e.xAxis, u = l.kind === `band` ? {
		kind: `band`,
		categories: l.categories
	} : {
		kind: `linear`,
		domain: [pa(l.min), pa(l.max)]
	}, d = {
		kind: `linear`,
		domain: [pa(e.yAxis.min), pa(e.yAxis.max)]
	}, f = [...u.kind === `linear` && u.domain[0] === u.domain[1] ? [l.ast] : [], ...d.domain[0] === d.domain[1] ? [e.yAxis.ast] : []];
	f.length > 0 && r(`XYCHART_EMPTY_RANGE`, `An axis range is empty (min = max): its values are drawn at the axis middle`, f);
	let p = (e) => ({
		family: i,
		size: e,
		weight: 400
	}), m = (e, t, r, a) => new h1({
		data: e,
		title: t,
		...r === void 0 ? {} : { ast: r },
		options: n[a],
		family: i,
		weight: 400,
		texts: o
	}), h = m(u, l.title, l.ast, `xAxis`), g = m(d, e.yAxis.title, e.yAxis.ast, `yAxis`), _ = t.theme.number(`xyChartLineWidth`), v = new nv(e, n, p(n.legendFontSize), o, _), y = new fv(e.title ? o.label(e.title, p(n.titleFontSize)) : void 0, n), b = pv(n, c, {
		title: y,
		xAxis: h,
		yAxis: g,
		legend: v
	});
	e.plots.some((e) => e.kind === `bar`) && h.padForBars();
	let x = /* @__PURE__ */ new Set(), S = Ev(e.plots, {
		plot: b,
		axes: {
			xAxis: h,
			yAxis: g
		},
		options: n,
		horizontal: c,
		fromZero: Sa(d.domain),
		yInverted: d.domain[0] > d.domain[1],
		family: i,
		texts: o,
		missing: x,
		lineWidth: _
	});
	x.size > 0 && r(`XYCHART_MISSING_VALUE`, `A plot has fewer values than categories: those points are not drawn`, [...x]);
	let C = S.filter((e) => e.kind === `bar` && e.bars.length > 0);
	n.showDataLabel && C.length > 0 && C.every((e) => !e.dataLabels.length) && r(`XYCHART_LABEL_TOO_SMALL`, `No bar has room for a data label: none are drawn`, C.map((e) => e.ast));
	let ee = {
		orientation: s,
		useMaxWidth: n.useMaxWidth,
		width: n.width,
		height: n.height,
		plot: b,
		xAxis: h.result(),
		yAxis: g.result(),
		plots: S,
		...v.result() ?? {},
		...y.result() ?? {}
	};
	return {
		...ee,
		bounds: iy(ee)
	};
}
function dv(e) {
	let t = /* @__PURE__ */ new Set();
	return (n, r, i) => {
		if (t.has(n)) return;
		t.add(n);
		let a = i.filter((e) => e !== void 0);
		e({
			code: n,
			message: r,
			...a.length > 0 ? { astIds: a } : {}
		});
	};
}
var fv = class {
	text;
	options;
	shown = !1;
	box = {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
	titleWidth = 0;
	constructor(e, t) {
		this.text = e, this.options = t;
	}
	calculateSpace(e) {
		let t = this.text;
		if (t) {
			let n = Math.max(t.width, e.width), r = t.height + 2 * this.options.titlePadding;
			r <= e.height && this.options.showTitle && (this.box.width = n, this.box.height = r, this.titleWidth = t.width, this.shown = !0);
		}
		return {
			width: this.box.width,
			height: this.box.height
		};
	}
	alignTo(e, t) {
		let n = Math.min(this.titleWidth, this.options.width) / 2, r = Math.min(Math.max((e + t) / 2, n), this.options.width - n);
		this.box.x = r - n, this.box.width = n * 2;
	}
	result() {
		if (!this.shown || !this.text) return;
		let e = {
			x: this.box.x + this.box.width / 2,
			y: this.box.y + this.box.height / 2
		};
		return { title: M(this.text, e, `middle`, `middle`) };
	}
};
function pv(e, t, n) {
	let { title: r, xAxis: i, yAxis: a, legend: o } = n, s = e.width, c = e.height, l = Math.floor(s * e.plotReservedSpacePercent / 100), u = Math.floor(c * e.plotReservedSpacePercent / 100);
	s -= l, c -= u;
	let d = r.calculateSpace({
		width: e.width,
		height: c
	}).height, f, p;
	if (c -= d, t) {
		i.setPosition(`left`), f = i.calculateSpace({
			width: s,
			height: c
		}).width, s -= f, a.setPosition(`top`);
		let e = a.calculateSpace({
			width: s,
			height: c
		}).height;
		c -= e, p = d + e;
	} else p = d, i.setPosition(`bottom`), c -= i.calculateSpace({
		width: s,
		height: c
	}).height, a.setPosition(`left`), f = a.calculateSpace({
		width: s,
		height: c
	}).width, s -= f;
	let m = o.calculateSpace({
		width: s,
		height: u
	});
	return (s -= m.width) > 0 && (l += s), c > 0 && (u += c), r.alignTo(f, f + l), o.setOrigin(f + l, p + Math.max((u - m.height) / 2, 0)), t ? (a.setRange([f, f + l]), a.setOrigin(f, d), i.setRange([p, p + u]), i.setOrigin(0, p)) : (i.setRange([f, f + l]), i.setOrigin(f, p + u), a.setRange([p, p + u]), a.setOrigin(0, p)), {
		x: f,
		y: p,
		width: l,
		height: u
	};
}
function mv(e, t, { xAxis: n, yAxis: r }, i, a, o) {
	let s = Math.min(n.outerPadding() * 2, n.tickDistance()) * (1 - rv), c = t.x + t.width, l = t.y + t.height, u = i ? t.x : l, d = a ? da(r.scale(0), i ? t.x : t.y, i ? c : l) : u, f = [];
	return e.data.forEach((a, u) => {
		if (a.y === void 0) {
			o.add(e.ast);
			return;
		}
		let p = pa(a.y), m = n.scale(a.x) - s / 2;
		if (i) {
			let e = da(r.scale(p), t.x, c), [n, i] = hv(m, s, t.y, l);
			f.push({
				datum: u,
				value: p,
				x: Math.min(d, e),
				y: n,
				width: Math.abs(e - d),
				height: i
			});
		} else {
			let e = da(r.scale(p), t.y, l), [n, i] = hv(m, s, t.x, c);
			f.push({
				datum: u,
				value: p,
				x: n,
				y: Math.min(d, e),
				width: i,
				height: Math.abs(d - e)
			});
		}
	}), {
		kind: `bar`,
		index: e.index,
		ast: e.ast,
		bars: f,
		dataLabels: []
	};
}
function hv(e, t, n, r) {
	if (e >= n && e + t <= r) return [e, t];
	let i = da(e, n, r);
	return [i, da(e + t, n, r) - i];
}
const gv = (e, t) => e.x >= t.x0 && e.x <= t.x1 && e.y >= t.y0 && e.y <= t.y1, _v = (e, t, n) => e.x < n.x0 && t.x < n.x0 || e.x > n.x1 && t.x > n.x1 || e.y < n.y0 && t.y < n.y0 || e.y > n.y1 && t.y > n.y1;
function vv(e, t, n, r, i) {
	if (t === r || e === n) return t;
	let a = Math.abs(i - n) < Math.abs(i - e), o = a ? (i / 2 - n / 2) / (e / 2 - n / 2) : (i / 2 - e / 2) / (n / 2 - e / 2), s = a ? r + (t - r) * o : t + (r - t) * o;
	return da(s, t, r);
}
function yv(e, t, n) {
	return e.x < n.x0 ? {
		x: n.x0,
		y: vv(e.x, e.y, t.x, t.y, n.x0)
	} : e.x > n.x1 ? {
		x: n.x1,
		y: vv(e.x, e.y, t.x, t.y, n.x1)
	} : e;
}
function bv(e, t, n) {
	return e.y < n.y0 ? {
		x: vv(e.y, e.x, t.y, t.x, n.y0),
		y: n.y0
	} : e.y > n.y1 ? {
		x: vv(e.y, e.x, t.y, t.x, n.y1),
		y: n.y1
	} : e;
}
function xv(e, t, n) {
	let r = yv(e, t, n);
	if (_v(r, t, n)) return;
	let i = bv(r, t, n);
	if (!_v(i, t, n)) return i;
}
function Sv(e, t, n) {
	if (gv(e, n) && gv(t, n)) return {
		start: e,
		end: t,
		joined: !0,
		open: !0
	};
	if (_v(e, t, n)) return;
	let r = xv(e, t, n);
	if (!r) return;
	let i = xv(t, e, n);
	if (i && (r.x !== i.x || r.y !== i.y)) return {
		start: r,
		end: i,
		joined: r === e,
		open: i === t
	};
}
function Cv(e, t, n) {
	if (e.length === 1) {
		gv(e[0], t) && n.push([e[0]]);
		return;
	}
	let r;
	for (let i = 0; i + 1 < e.length; i++) {
		let a = Sv(e[i], e[i + 1], t);
		a ? (a.joined && r ? r.push(a.end) : (r = [a.start, a.end], n.push(r)), a.open || (r = void 0)) : r = void 0;
	}
}
function wv(e, t) {
	let n = [], r = [];
	for (let i of e) i ? r.push(i) : r.length > 0 && (Cv(r, t, n), r = []);
	return r.length > 0 && Cv(r, t, n), n;
}
function Tv(e, t, { xAxis: n, yAxis: r }, i, a, o) {
	let s = {
		x0: t.x,
		y0: t.y,
		x1: t.x + t.width,
		y1: t.y + t.height
	}, c = e.data.map((t, a) => {
		if (t.y === void 0) {
			o.add(e.ast);
			return;
		}
		let s = n.scale(t.x), c = r.scale(pa(t.y));
		return i ? {
			datum: a,
			x: c,
			y: s
		} : {
			datum: a,
			x: s,
			y: c
		};
	}), l = c.filter((e) => e !== void 0), u = wv(c, s), d = [];
	for (let t of l) {
		if (!gv(t, s)) continue;
		let n = e.pointLabels?.[t.datum];
		n && d.push({
			point: t,
			measured: a.texts.label(n, a.font)
		});
	}
	return {
		plot: {
			kind: `line`,
			index: e.index,
			ast: e.ast,
			points: l,
			runs: u,
			path: u.map(ha).join(``),
			strokeWidth: a.lineWidth,
			pointLabels: []
		},
		obstacles: T1(u, a.lineWidth),
		pendingLabels: d
	};
}
function Ev(e, t) {
	let { plot: n, axes: r, options: i, horizontal: a, fromZero: o, yInverted: s, family: c, texts: l, missing: u } = t, d = {
		font: {
			family: c,
			size: iv,
			weight: 400
		},
		texts: l,
		lineWidth: t.lineWidth
	}, f = [], p = /* @__PURE__ */ new Map(), m = [], h = e.map((e, t) => {
		if (e.kind === `bar`) return mv(e, n, r, a, o, u);
		let i = Tv(e, n, r, a, d, u);
		if (f.push(...i.obstacles), i.pendingLabels.length > 0) {
			p.set(t, i.pendingLabels);
			for (let e of i.pendingLabels) m.push(b0(e.point, e.measured, a).box);
		}
		return i.plot;
	}), g = i.showDataLabel ? ty(h, {
		options: i,
		horizontal: a,
		fromZero: o,
		yInverted: s,
		plot: n,
		lines: f,
		initialPointBoxes: m,
		family: c,
		texts: l
	}) : h;
	return p.size > 0 ? ey(g, {
		pendingPoints: p,
		initialPointBoxes: m,
		lines: f,
		plot: n,
		options: i,
		horizontal: a
	}) : g;
}
function ey(e, t) {
	let { pendingPoints: n, initialPointBoxes: r, lines: i, plot: a, options: o, horizontal: s } = t, c = e.flatMap((e) => e.kind === `bar` ? e.dataLabels.map((e) => e.box) : []);
	if (c.length === 0) return e.map((e, t) => {
		let r = n.get(t);
		return e.kind !== `line` || !r ? e : {
			...e,
			pointLabels: r.map((e) => b0(e.point, e.measured, s))
		};
	});
	let l = new a0(a, s, i, c.length + r.length);
	for (let e of c) l.addBox(e);
	let u = {
		x: 0,
		y: 0,
		width: o.width,
		height: o.height
	};
	return e.map((e, t) => {
		let r = n.get(t);
		return e.kind !== `line` || !r ? e : {
			...e,
			pointLabels: C0({
				pending: r,
				horizontal: s,
				plot: a,
				canvas: u,
				index: l
			})
		};
	});
}
function ty(e, t) {
	let { options: n, horizontal: r, fromZero: i, yInverted: a, plot: o, lines: s, initialPointBoxes: c, family: l, texts: u } = t, d = e.map((e) => e.kind === `bar` ? ny(e, r) : []), f = d.flat();
	if (f.length === 0) return [...e];
	let p = f.filter((e) => e.size >= lv || e.crossSize < lv), m = (p.length > 0 ? p : f).reduce((e, t) => Math.min(e, t.size), 1 / 0), h = Math.max(1, Math.floor(n.yAxis.labelFontSize)), g = Math.min(m, h), _ = {
		family: l,
		size: g,
		weight: 400
	}, v = n.showDataLabelOutsideBar, y = new a0(o, r, s, f.length + c.length);
	for (let e of c) y.addBox(e);
	return e.map((t, n) => {
		let s = d[n];
		if (t.kind !== `bar` || s.length === 0) return t;
		let c = e.slice(n + 1).flatMap((e) => e.kind === `bar` ? e.bars : []), l;
		if (c.length > 0) {
			l = new i0(o, r, c.length);
			for (let e of c) l.add(e, e);
		}
		let f = s.map(({ bar: e, text: t, size: n }) => {
			let s = y0({
				measured: u.plain(t, _),
				bar: e,
				horizontal: r,
				tipReversed: i && (a ? e.value > 0 : e.value < 0),
				preferOutside: v,
				forceOutside: !v && n < g,
				plot: o,
				index: y,
				laterBars: l
			});
			return y.addBox(s.box), s;
		});
		return v ? {
			...t,
			dataLabels: f,
			dataLabelsOutside: !0
		} : {
			...t,
			dataLabels: f
		};
	});
}
function ny(e, t) {
	let n = av, r = ov;
	return e.bars.filter((e) => e.width > 0 && e.height > 0).map((e) => {
		let i = String(e.value), a = i.length, o = t ? e.height * sv : e.width / (a * n), s = t ? ry(o, (t) => t * a * n <= e.width - r) : ry(o, (t) => {
			let i = t * a * n, o = e.x + e.width / 2;
			return o - i / 2 >= e.x && o + i / 2 <= e.x + e.width && e.y + r + t <= e.y + e.height;
		});
		return {
			bar: e,
			text: i,
			size: Math.floor(s),
			crossSize: Math.floor(o)
		};
	}).filter((e) => e.size > 0);
}
function ry(e, t) {
	let n = e, r = Math.floor(n / 2);
	for (; r >= cv;) t(n - r) || (n -= r), r = Math.floor(r / 2);
	for (; !t(n) && n > 0 && n - cv !== n;) n -= cv;
	return n;
}
function iy(e) {
	let t = new pe();
	return t.add({
		x: 0,
		y: 0,
		width: e.width,
		height: e.height
	}), ao(e, {
		box: (e) => t.add(e),
		dot: (e, n) => t.add({
			x: e.x - n / 2,
			y: e.y - n / 2,
			width: n,
			height: n
		})
	}), t.rect();
}
const U = {
	XyChart: 16,
	ChartOrientation: 17,
	Title: 18,
	XAxis: 19,
	YAxis: 20,
	Line: 21,
	Bar: 22,
	AccTitle: 23,
	AccTitleValue: 24,
	AccDescr: 25,
	AccDescrValue: 26,
	AccDescrMultiline: 27,
	AccDescrMultilineValue: 28,
	AccDescrMultilineEnd: 29,
	SquareBracesStart: 30,
	SquareBracesEnd: 31,
	ArrowDelimiter: 32,
	NumberWithDecimal: 33,
	DeadMdRule: 34,
	StringStart: 35,
	Str: 36,
	StringEnd: 37,
	Alpha: 38,
	Colon: 39,
	Plus: 40,
	Comma: 41,
	Equals: 42,
	Mult: 43,
	Brkt: 44,
	Underscore: 45,
	Dot: 46,
	Amp: 47,
	Minus: 48,
	Num: 49,
	Blanks: 50,
	Semi: 51,
	Eof: 52
};
U.XyChart, U.ChartOrientation, U.Title, U.XAxis, U.YAxis, U.Line, U.Bar, U.AccTitle, U.AccTitleValue, U.AccDescr, U.AccDescrValue, U.AccDescrMultilineValue, U.SquareBracesStart, U.SquareBracesEnd, U.ArrowDelimiter, U.NumberWithDecimal, U.Str, U.Alpha, U.Colon, U.Plus, U.Comma, U.Equals, U.Mult, U.Brkt, U.Underscore, U.Dot, U.Amp, U.Minus, U.Num, U.Semi, U.Eof, O.Newline, O.Error;
const ay = {
	INITIAL: 0,
	title: 1,
	acc_title: 2,
	acc_descr: 3,
	acc_descr_multiline: 4,
	md_string: 5,
	string: 6,
	axis_data: 7,
	axis_band_data: 8,
	data: 9,
	data_inner: 10
}, oy = Object.keys(ay), sy = [
	U.XyChart,
	U.ChartOrientation,
	U.Title,
	U.XAxis,
	U.YAxis,
	U.Line,
	U.Bar,
	U.Alpha,
	U.Num,
	U.NumberWithDecimal
], cy = (e) => e === 10 || e === 13, ly = Tl(cy, (e, t) => {
	let n = L(e, t) === 13 ? t + 1 : t;
	return L(e, n) === 10 ? n + 1 : -1;
});
function uy(e, t) {
	let n = t;
	for (; n < e.n && d(L(e, n));) n++;
	return n;
}
const dy = ("`)" + ` `.repeat(36) + `{ this.pushState(md_string); }
<md_string>(?:(?!\`").)+` + ` `.repeat(18) + `{ return MD_STR; }
<md_string>(?:\``).toLowerCase(), fy = [
	I(au, O.Comment),
	I(ou, O.Comment),
	I(ly, O.Newline, F.pop),
	I(ly, O.Newline, F.pop),
	I(ru(cy), O.Newline),
	I(su, O.Comment),
	I(eu(`title`), U.Title),
	I(nu(`acctitle`, 58), U.AccTitle, F.begin, ay.acc_title),
	I(Cl, U.AccTitleValue, F.pop),
	I(nu(`accdescr`, 58), U.AccDescr, F.begin, ay.acc_descr),
	I(Cl, U.AccDescrValue, F.pop),
	I(nu(`accdescr`, 123), U.AccDescrMultiline, F.begin, ay.acc_descr_multiline),
	I(R(125), U.AccDescrMultilineEnd, F.pop),
	I((e, t) => wl(e, `}`, t), U.AccDescrMultilineValue),
	I(eu(`xychart-beta`), U.XyChart),
	I(eu(`xychart`), U.XyChart),
	I(Tl((e) => bl(e) === 118 || bl(e) === 104, function(e, t) {
		let n = xl(e, `vertical`, t);
		return n >= 0 ? n : xl(e, `horizontal`, t);
	}), U.ChartOrientation),
	I(eu(`x-axis`), U.XAxis, F.begin, ay.axis_data),
	I(eu(`y-axis`), U.YAxis, F.begin, ay.axis_data),
	I(R(91), U.SquareBracesStart, F.begin, ay.axis_band_data),
	I(Tl((e) => e === 45, function(e, t) {
		return L(e, t) === 45 && L(e, t + 1) === 45 && L(e, t + 2) === 62 ? t + 3 : -1;
	}), U.ArrowDelimiter),
	I(eu(`line`), U.Line, F.begin, ay.data),
	I(eu(`bar`), U.Bar, F.begin, ay.data),
	I(R(91), U.SquareBracesStart, F.begin, ay.data_inner),
	I(Tl((e) => e === 43 || e === 45 || e === 46 || d(e), function(e, t) {
		let n = L(e, t), r = n === 43 || n === 45 ? t + 1 : t, i = uy(e, r);
		if (i > r) {
			if (L(e, i) !== 46) return i;
			let t = uy(e, i + 1);
			return t > i + 1 ? t : i;
		}
		if (L(e, r) !== 46) return -1;
		let a = uy(e, r + 1);
		return a > r + 1 ? a : -1;
	}), U.NumberWithDecimal),
	I(R(93), U.SquareBracesEnd, F.pop),
	I(tu(dy), U.DeadMdRule, F.pop),
	I(R(34), U.StringStart, F.begin, ay.string),
	I(R(34), U.StringEnd, F.pop),
	I((e, t) => wl(e, `"`, t), U.Str),
	I(R(91), U.SquareBracesStart),
	I(R(93), U.SquareBracesEnd),
	I(ru(f), U.Alpha),
	I(R(58), U.Colon),
	I(R(43), U.Plus),
	I(R(44), U.Comma),
	I(R(61), U.Equals),
	I(R(42), U.Mult),
	I(R(35), U.Brkt),
	I(R(95), U.Underscore),
	I(R(46), U.Dot),
	I(R(38), U.Amp),
	I(R(45), U.Minus),
	I(ru(d), U.Num),
	I(ru(p), U.Blanks),
	I(R(59), U.Semi),
	I(Tl(() => !1, (e, t) => t === e.n ? t : -1), U.Eof)
], py = [0, 1], my = [
	4,
	5,
	6,
	7,
	9,
	11,
	14,
	15,
	16,
	17,
	18
], hy = [21, 22], gy = [
	26,
	27,
	30,
	31,
	32,
	33,
	34,
	35,
	36,
	37,
	38,
	39,
	40,
	41,
	42,
	43,
	44,
	45,
	46
], _y = cu(fy, [
	[
		...py,
		...my,
		...hy,
		...gy
	],
	[],
	[8],
	[10],
	[12, 13],
	[],
	[28, 29],
	[
		...py,
		2,
		...my,
		19,
		20,
		...hy,
		24,
		...gy
	],
	[
		...py,
		...my,
		...hy,
		25,
		...gy
	],
	[
		...py,
		3,
		...my,
		...hy,
		23,
		...gy
	],
	[
		...py,
		...my,
		...hy,
		24,
		25,
		...gy
	]
], oy, sy);
function vy(e, t) {
	let n = [];
	for (let r = e.indexOf(`%%{`, t); r !== -1;) {
		let t = b(e, r + 3, p), i = b(e, t, m);
		if (i === t) {
			r = e.indexOf(`%%{`, r + 1);
			continue;
		}
		let a = b(e, i, p), o = b(e, e.charCodeAt(a) === 58 ? a + 1 : i, p), s = b(e, o, m);
		if (s > o) o = s;
		else for (let t = e.charCodeAt(o); o < e.length && !(t === 8232 || t === 8233 || t === 125 && e.startsWith(`%%`, o + 1)); t = e.charCodeAt(++o));
		o = b(e, o, p), e.charCodeAt(o) === 125 && e.startsWith(`%%`, o + 1) && (o += 3), n.push({
			start: r,
			end: o
		}), r = e.indexOf(`%%{`, o);
	}
	return n;
}
const yy = (e) => `plot:${e + 1}`;
function by(e, t) {
	return e.kind === `linear` ? t.kind === `linear` && e.min === t.min && e.max === t.max : t.kind === `linear` || e.categories.length !== t.categories.length ? !1 : e.categories.every((e, n) => e === t.categories[n]);
}
var xy = class {
	x = {
		kind: `band`,
		title: ``,
		categories: []
	};
	y = {
		kind: `linear`,
		title: ``,
		min: 1 / 0,
		max: -1 / 0
	};
	hasX = !1;
	hasY = !1;
	seen = [];
	plots = [];
	setXAxisTitle(e) {
		this.x = {
			...this.x,
			title: e.trim()
		};
	}
	setXAxisRange(e, t) {
		this.x = {
			kind: `linear`,
			title: this.x.title,
			min: e,
			max: t
		}, this.hasX = !0;
	}
	setXAxisBand(e) {
		this.x = {
			kind: `band`,
			title: this.x.title,
			categories: e.map((e) => e.trim())
		}, this.hasX = !0;
	}
	setYAxisTitle(e) {
		this.y.title = e.trim();
	}
	setYAxisRange(e, t) {
		this.y = {
			kind: `linear`,
			title: this.y.title,
			min: e,
			max: t
		}, this.hasY = !0;
	}
	addPlot(e, t, n) {
		let r = n.map((e) => e.value), i = this.plots.length, a = {
			ast: yy(i),
			kind: e,
			name: t.trim(),
			index: i,
			values: r,
			data: this.transform(r)
		};
		if (e === `line`) {
			let e = n.map((e) => e.label ? e.label.trim() : ``);
			e.some((e) => e !== ``) && (a.pointLabels = e);
		}
		return this.seen.push(this.x), this.plots.push(a), a;
	}
	plotsOffAxis() {
		let e = [], t = /* @__PURE__ */ new Map();
		return this.seen.forEach((n, r) => {
			let i = t.get(n);
			i === void 0 && t.set(n, i = !by(n, this.x)), i && e.push(r);
		}), e;
	}
	xAxis(e) {
		return e === void 0 ? { ...this.x } : {
			...this.x,
			ast: e
		};
	}
	yAxis(e) {
		let t = this.y.min > this.y.max && !this.hasY, n = {
			...this.y,
			...t ? {
				min: 0,
				max: 0
			} : {},
			explicit: this.hasY
		};
		return e !== void 0 && (n.ast = e), n;
	}
	transform(e) {
		if (e.length === 0) return [];
		if (!this.hasX) {
			let t = this.x.kind === `linear` ? this.x : {
				min: 1 / 0,
				max: -1 / 0
			};
			this.setXAxisRange(Math.min(t.min, 1), Math.max(t.max, e.length));
		}
		let t = this.x, n = t.kind === `band` && e.length > t.categories.length ? e.slice(0, t.categories.length) : e;
		if (this.hasY || this.widenY(n), t.kind === `band`) return t.categories.map((e, t) => {
			let r = n[t];
			return r === void 0 ? { x: e } : {
				x: e,
				y: r
			};
		});
		let { min: r, max: i } = t;
		if (n.length === 1) return [{
			x: `${r}`,
			y: n[0]
		}];
		let a = (i - r) / (n.length - 1);
		return n.map((e, t) => ({
			x: `${r + t * a}`,
			y: e
		}));
	}
	widenY(e) {
		let t = this.y.min, n = this.y.max;
		for (let r of e) t = Math.min(t, r), n = Math.max(n, r);
		this.y.min = t, this.y.max = n;
	}
};
const Sy = [
	U.Amp,
	U.Num,
	U.Alpha,
	U.Plus,
	U.Equals,
	U.Mult,
	U.Dot,
	U.Brkt,
	U.Minus,
	U.Underscore
], Cy = [...Sy, U.Str], wy = [
	O.Newline,
	U.Semi,
	U.Eof
], Ty = [
	U.Title,
	U.XAxis,
	U.YAxis,
	U.Line,
	U.Bar,
	U.AccTitle,
	U.AccDescr,
	U.AccDescrMultilineValue
], Ey = [
	...wy,
	...Ty,
	O.EOF
], e2 = [
	U.StringStart,
	U.StringEnd,
	U.AccDescrMultiline,
	U.AccDescrMultilineEnd,
	U.DeadMdRule,
	U.Blanks
], t2 = A(O.Comment, O.Directive, ...e2), n2 = A(U.StringStart, U.AccDescrMultiline), r2 = A(U.StringEnd, U.AccDescrMultilineEnd), i2 = {
	skipped: t2,
	comments: A(O.Comment, O.Directive),
	probeFollows: A(U.Blanks, U.Colon, U.Comma, U.Semi, U.ArrowDelimiter, U.SquareBracesStart, U.SquareBracesEnd, U.StringEnd, U.AccDescrMultilineEnd),
	resume: A(O.EOF, ...wy, U.Str),
	end: A(O.EOF),
	eofKind: U.Eof,
	strKinds: [U.Str],
	quoteBacktick: !0,
	lex: (e, t, n) => function(e, t, n, r) {
		return lu(e, t, _y, n, r);
	}(e, function(e, t) {
		return io(e, t, vy(e, t));
	}(e, t.bodyStart), void 0, n),
	ranges: (e) => fu(e, n2, r2, t2),
	value: Ea
}, a2 = ["a statement such as `title`, `x-axis`, `y-axis`, `bar`, `line`, `accTitle:` or `accDescr`"], o2 = ["a title such as `Sales` or `\"Sales 2024\"`"], s2 = "a range such as `0 --> 100`", c2 = ["a category such as `jan` or `\"Q1 2024\"`"], l2 = ["a number such as `12`, `-3.5` or `.25`"], u2 = ["`-->` and the end of the range"], d2 = "`[` and the values, such as `[1, 2, 3]`", f2 = "`,` and a value";
function p2(e, t = {}) {
	return new m2(e, t).parse();
}
var m2 = class extends uo {
	options;
	unclosedDescription = !1;
	constructor(e, t) {
		super(e, t, i2), this.options = t;
	}
	points = 0;
	parse() {
		this.header(), this.document();
		let e = y2(this.children, this.st, this.pre.frontMatter?.title), t = [...this.pre.diagnostics, ...this.st.diagnostics.list];
		if (e.plots.length === 0 && !t.some((e) => e.severity === `error`)) {
			let e = this.children.find((e) => e.type === `Header`), t = e ? {
				start: e.range.end,
				end: e.range.end
			} : {
				start: this.pre.bodyStart,
				end: this.src.length
			};
			this.st.diagnostics.error(`XYCHART_NO_PLOT`, `No Plot to render, please provide a plot with some data`, t);
		}
		return this.st.diagnostics.list.sort((e, t) => e.range.start - t.range.start), br(this.st, e, {
			start: this.pre.bodyStart,
			end: this.src.length,
			children: this.children
		}, this.lexed.tokens, this.options, this.probe);
	}
	explain() {
		let e = this.c.kind;
		if (this.gluedComment()) return "a `%%` comment right after a character takes that character with it: put a blank before `%%`";
		if (e === U.Colon) return "`:` can only be in a quoted text, e.g. `\"Q1: sales\"`";
		if (e === U.XyChart) return "`xychart` starts the chart, before its statements";
		if (e === U.ChartOrientation) return "`vertical` or `horizontal` goes right after `xychart`";
	}
	explainCharacter(e) {
		return h2(e);
	}
	gluedComment() {
		let { kind: e, start: t } = this.lexed.tokens, n = this.c.pos - 1;
		for (; n >= 0 && t2[e[n] ?? 0] === 1 && e[n] !== O.Comment;) n--;
		if (n < 0 || e[n] !== O.Comment) return !1;
		let r = t[n] ?? 0;
		return this.src.charCodeAt(r) !== 37 && this.src.startsWith(`%%`, r + 1);
	}
	header() {
		let { c: e } = this;
		for (;;) if (e.tested([U.XyChart, ...Ty]), this.in(wy)) e.next();
		else if (this.in([U.XyChart])) {
			let t = e.pos;
			this.take();
			let n = {
				id: ``,
				type: `Header`,
				range: this.span(t)
			};
			this.in([U.ChartOrientation]) ? (n.orientation = this.take(), n.range = this.span(t)) : !this.in(Ey) && !this.in([U.XyChart]) && this.statement(() => this.fail(["`vertical` or `horizontal`", ...a2])), this.add(n, `header`);
		} else return;
	}
	document() {
		let { c: e } = this;
		for (;;) {
			if (e.tested(Ty), e.kind === O.EOF) return;
			this.in(wy) ? e.next() : this.statement(() => this.stmt());
		}
	}
	end(e = []) {
		this.in(Ey) || this.fail([...e, "a line break or `;`"]);
	}
	stmt() {
		let e = this.c.kind;
		if (e === U.Title) return this.title();
		if (e === U.XAxis || e === U.YAxis) return this.axis(e);
		if (e === U.Line || e === U.Bar) return this.plot(e);
		if (e === U.AccTitle || e === U.AccDescr) return this.accessible(e);
		if (e === U.AccDescrMultilineValue) return this.multilineDescription();
		this.fail(a2);
	}
	title() {
		let e = this.c.pos;
		this.take();
		let t = this.text(o2), n = {
			id: ``,
			type: `Title`,
			range: this.span(e),
			text: t.text.trim()
		};
		this.end(), this.add(n, `title`);
	}
	accessible(e) {
		let t = this.c.pos;
		this.take();
		let n = this.take().trim(), r = {
			id: ``,
			type: e === U.AccTitle ? `AccTitle` : `AccDescr`,
			range: this.span(t),
			text: n
		};
		this.end(), this.add(r, e === U.AccTitle ? `accTitle` : `accDescr`);
	}
	multilineDescription() {
		let e = this.c.pos, t = this.take().trim(), n = {
			id: ``,
			type: `AccDescr`,
			range: this.span(e),
			text: t
		};
		if (this.kindAfter(e) !== U.AccDescrMultilineEnd && (n.unclosed = !0, !this.unclosedDescription)) {
			this.unclosedDescription = !0;
			let t = this.outerStart[e] ?? 0;
			this.st.diagnostics.warning(`XYCHART_UNCLOSED_DESCRIPTION`, "Unclosed description: the `accDescr {` has no closing `}`, so the chart has no description. Add `}` after the description.", {
				start: t,
				end: Math.min(this.src.length, t + 8)
			});
		}
		this.end(), this.add(n, `accDescr`);
	}
	axis(e) {
		let t = this.c.pos, n = e === U.XAxis;
		this.hint = n ? "write an axis as `x-axis <title> [a, b, c]` or `x-axis <title> <min> --> <max>`, e.g. `x-axis Month [jan, feb]`" : "write the y axis as `y-axis <title> <min> --> <max>`, e.g. `y-axis Revenue 0 --> 100`; it takes no categories", this.take();
		let r = {
			id: ``,
			type: `Axis`,
			range: this.c.range,
			axis: n ? `x` : `y`
		}, i = n ? ["categories such as `[jan, feb, mar]`", s2] : [s2];
		this.in(Cy) && (r.title = this.text([])), n && this.in([U.SquareBracesStart]) ? this.band(r) : this.in([U.NumberWithDecimal]) ? (r.title && !r.title.quoted && (this.hint = "after `x-axis` and `y-axis`, digits start a range: quote a title with digits, e.g. `\"Year 2024\"`"), r.data = this.range()) : r.title || this.fail(["an axis title such as `Month` or `\"Month of year\"`", ...i]), r.range = this.span(t), this.end(r.categories || r.data ? [] : i), this.add(r, `axis`);
	}
	band(e) {
		let t = this.c.pos;
		this.take();
		let n = [this.text(c2)];
		for (; this.in([U.Comma]);) this.take(), n.push(this.text(c2));
		this.expect([U.SquareBracesEnd], ["`,` and a category", "`]`"]), e.categories = n, e.bandRange = this.span(t);
		for (let e of n) this.st.symbol(e.text.trim(), `category`, e.range, `def`);
	}
	range() {
		let e = this.c.pos, t = this.take();
		return this.expect([U.ArrowDelimiter], u2), this.hint = void 0, {
			min: t,
			max: this.expect([U.NumberWithDecimal], l2),
			range: this.span(e)
		};
	}
	plot(e) {
		let t = this.c.pos, n;
		this.hint = "write a plot as `bar <name> [1, 2, 3]` or `line <name> [1, 2, 3]`", this.take(), this.in(Cy) && (n = this.text([])), this.expect([U.SquareBracesStart], n ? [d2] : ["a plot name such as `Sales` or `\"Sales 2024\"`", d2]), this.hint = "a value is a plain number such as `12`, `-3.5` or `.25` (no exponent), with an optional quoted label after it";
		let r = [this.point()];
		for (; this.in([U.Comma]);) this.take(), r.push(this.point());
		let i = r[r.length - 1]?.label !== void 0;
		this.expect([U.SquareBracesEnd], i ? [f2, "`]`"] : [
			"a point label such as `\"peak\"`",
			f2,
			"`]`"
		]);
		let a = {
			id: ``,
			type: `Plot`,
			range: this.span(t),
			kind: e === U.Line ? `line` : `bar`,
			points: r
		};
		n && (a.name = n, this.st.symbol(n.text.trim(), `plot`, n.range, `def`)), this.end(), this.add(a, `plot`);
	}
	point() {
		let e = this.c.pos, t = {
			value: this.expect([U.NumberWithDecimal], l2),
			range: this.span(e)
		};
		this.in([U.Str]) && (this.closed(U.Str), t.label = this.take(), t.range = this.span(e));
		let n = this.options.maxNodes;
		return o(this.st.diagnostics, `maxNodes`, ++this.points, n, `data points`, t.range), t;
	}
	text(e) {
		let t = this.c.pos;
		if (this.in(Cy) || this.fail(e), this.c.kind === U.Str) return this.closed(U.Str), {
			text: this.take(),
			quoted: !0,
			range: this.span(t)
		};
		let n = this.take();
		for (; this.in(Sy);) {
			let e = this.blanksBefore(this.c.pos);
			n += (e ? ` ` : ``) + this.take();
		}
		return {
			text: n,
			quoted: !1,
			range: this.span(t)
		};
	}
	blanksBefore(e) {
		let { kind: t } = this.lexed.tokens;
		for (let n = this.last + 1; n < e; n++) if (t[n] === U.Blanks) return !0;
		return !1;
	}
	unclosed() {
		let e = this.c.pos;
		if (this.kindAfter(e) === U.StringEnd) return !1;
		if (e === this.reported) return !0;
		this.reported = e;
		let t = this.outerStart[e] ?? this.c.start;
		return this.st.diagnostics.error(`UNCLOSED_STRING`, "Unclosed string: the `\"` has no closing `\"`. Add it after the text.", {
			start: t,
			end: t + 1
		}), !0;
	}
};
function h2(e) {
	return e === "`" ? `a backtick can only be in a quoted text; markdown strings are not read` : "quote the text to use it, e.g. `\"a (b)\"`";
}
function g2(e) {
	return e.type === `Header` ? `header` : e.type === `Title` ? `title` : e.type === `Axis` ? e.axis === `x` ? `x-axis` : `y-axis` : e.type === `AccTitle` ? `accTitle` : `accDescr`;
}
function _2(e) {
	let t = /* @__PURE__ */ new Map(), n = 0;
	for (let r of e) {
		if (r.type === `Plot`) {
			r.id = yy(n++);
			continue;
		}
		let e = g2(r), i = (t.get(e) ?? 0) + 1;
		t.set(e, i), r.id = i === 1 ? e : `${e}@${i}`;
	}
}
const v2 = (e) => e === `horizontal` ? `horizontal` : `vertical`;
function y2(e, t, n) {
	_2(e);
	let r = new xy(), i, a, o = ``, s = ``, c, l, u = [], d;
	for (let t of e) {
		if (t.type === `Header`) t.orientation !== void 0 && (i = v2(t.orientation));
		else if (t.type === `Title`) a = t;
		else if (t.type === `AccTitle`) o = t.text;
		else if (t.type === `AccDescr`) s = t.text.replace(/\n\s+/g, `
`);
		else if (t.type === `Axis`) S2(r, t);
		else {
			let e = t.points.map((e) => ({
				value: Number(e.value),
				label: e.label ?? ``
			}));
			r.addPlot(t.kind, t.name?.text ?? ``, e), u.push(t);
		}
		t.type === `Axis` && t.axis === `x` ? (c = t.id, (t.categories || t.data) && (d = t)) : t.type === `Axis` && (l = t.id);
	}
	let f = r.plotsOffAxis();
	d && f.length > 0 && t.diagnostics.warning(`XYCHART_PLOT_BEFORE_AXIS`, "Plots before this `x-axis` keep the x positions they had without it (on categories they are drawn at the start of the axis); put the `x-axis` before the plots.", d.range, { related: f.map((e) => ({
		message: `Plot ${e + 1} comes before the \`x-axis\`.`,
		range: u[e]?.range ?? d.range
	})) });
	let p = {
		accTitle: o,
		accDescr: s,
		xAxis: r.xAxis(c),
		yAxis: r.yAxis(l),
		plots: r.plots,
		warnings: t.diagnostics.list.filter((e) => e.severity === `warning`).sort((e, t) => e.range.start - t.range.start)
	};
	return i && (p.orientation = i), function(e, t, n) {
		t ? (e.title = t.text, e.titleAst = t.id) : n !== void 0 && (e.title = n);
		let r = x2(e, t?.text);
		return r.length > 0 && (e.markdownStrings = r), e;
	}(p, a, n);
}
const b2 = /^`[^`]*`$/;
function x2(e, t = ``) {
	let { xAxis: n, yAxis: r } = e, i = [
		t,
		n.title,
		r.title
	];
	n.kind === `band` && i.push(...n.categories);
	for (let t of e.plots) i.push(t.name, ...t.pointLabels ?? []);
	return [...new Set(i.filter((e) => b2.test(e)))];
}
function S2(e, t) {
	let n = t.title?.text ?? ``;
	t.axis === `x` ? (t.categories ? e.setXAxisBand(t.categories.map((e) => e.text)) : t.data && e.setXAxisRange(Number(t.data.min), Number(t.data.max)), e.setXAxisTitle(n)) : (t.data && e.setYAxisRange(Number(t.data.min), Number(t.data.max)), e.setYAxisTitle(n));
}
const C2 = {
	title: `xyChartXAxisTitleColor`,
	label: `xyChartXAxisLabelColor`,
	tick: `xyChartXAxisTickColor`,
	line: `xyChartXAxisLineColor`
}, w2 = {
	title: `xyChartYAxisTitleColor`,
	label: `xyChartYAxisLabelColor`,
	tick: `xyChartYAxisTickColor`,
	line: `xyChartYAxisLineColor`
}, T2 = `currentColor`;
function E2(e, t, n) {
	let r = {
		title: t.title !== void 0,
		label: t.ticks.some((e) => e.label !== void 0),
		tick: t.ticks.some((e) => e.line !== void 0),
		line: t.line !== void 0
	}, i = (t) => r[t] ? e.color(n[t]) : T2;
	return {
		title: i(`title`),
		label: i(`label`),
		tick: i(`tick`),
		line: i(`line`)
	};
}
const e4 = (e, t) => e.outside ?? t.dataLabelsOutside === !0;
function t4(e, t) {
	let n = e.palette(`xyChartPlotColorPalette`), r = (e) => t.plots.some((t) => t.kind === `bar` && t.dataLabels.some((n) => e4(n, t) === e)), i = t.plots.some((e) => e.kind === `bar`) ? e.number(`xyChartBarStrokeWidth`) : 0;
	return {
		...i > 0 ? { barStroke: {
			stroke: e.color(`xyChartBarStrokeColor`),
			"stroke-width": i
		} } : {},
		background: e.color(`xyChartBackgroundColor`),
		title: t.title ? e.color(`xyChartTitleColor`) : T2,
		dataLabel: r(!1) ? e.color(`xyChartDataLabelColor`) : T2,
		dataLabelOutside: r(!0) ? e.color(`xyChartDataLabelOutsideColor`) : T2,
		legendText: t.legend ? e.color(`xyChartLegendTextColor`) : T2,
		xAxis: E2(e, t.xAxis, C2),
		yAxis: E2(e, t.yAxis, w2),
		plot: (e) => n[e % n.length] ?? T2
	};
}
function n4(e, t, n, r) {
	let i = t4(n.theme, t);
	(function(e, t, n, r) {
		let { theme: i } = n, a = i.font();
		an(r, n, {
			name: `xychart`,
			viewBox: t.bounds,
			maxWidth: t.useMaxWidth,
			title: e.accTitle,
			desc: e.accDescr,
			attrs: { "font-family": a }
		});
	})(e, t, n, r), r.open(`g`, { class: `main` }), r.leaf(`rect`, {
		width: t.width,
		height: t.height,
		class: `background`,
		fill: i.background
	}), t.title && (r.open(`g`, {
		class: `chart-title`,
		"data-ast": e.titleAst
	}), a4(r, t.title, { fill: i.title }), r.close()), s4(t, i, r), t.legend && u4(t.legend, i, r), d4(t.xAxis, i.xAxis, r), d4(t.yAxis, i.yAxis, r), r.close(), r.close();
}
const r4 = {
	top: `text-before-edge`,
	hanging: `hanging`,
	middle: `middle`,
	alphabetic: `auto`
};
function i4(e) {
	if (e.lines.length === 0) return ``;
	if (e.lines.length !== 1) return;
	let t = e.lines[0];
	if (t.length === 0) return ``;
	if (t.length !== 1) return;
	let n = t[0];
	return n.kind === `box` || n.bold === !0 || n.italic === !0 || n.underline === !0 || n.strike === !0 || n.attrs !== void 0 ? void 0 : n.text;
}
function a4(e, t, n) {
	let r = S(C(t.x, t.y), y(t.rotation)), i = t.font.size, a = t.label, o = a ? i4(a) : t.text;
	if (o !== void 0) e.open(`text`, {
		x: 0,
		y: 0,
		...n,
		"font-size": i,
		"dominant-baseline": r4[t.baseline],
		"text-anchor": t.anchor,
		transform: r
	}), e.text(o), e.close();
	else if (a) {
		let { box: o } = t, s = o.x - t.x + o.width / 2, c = o.y - t.y + o.height / 2;
		e.label(t.anchor === `start` ? {
			...a,
			left: !0
		} : a, s, c, {
			...n,
			"font-size": i,
			transform: r
		});
	}
}
function o4(e, t) {
	return e.path().moveTo(t.x1, t.y1).lineTo(t.x2, t.y2).done();
}
function s4(e, t, n) {
	if (e.plots.length !== 0) {
		n.open(`g`, { class: `plot` });
		for (let r of e.plots) r.kind === `bar` ? c4(r, t, n) : l4(r, t, n);
		n.close();
	}
}
function c4(e, t, n) {
	let r = t.plot(e.index), i = e.ast;
	n.open(`g`, {
		class: `bar-plot-${e.index}`,
		"data-ast": i
	});
	for (let a of e.bars) n.leaf(`rect`, {
		x: a.x,
		y: a.y,
		width: a.width,
		height: a.height,
		fill: r,
		stroke: r,
		"stroke-width": 0,
		...t.barStroke,
		"data-id": i
	});
	for (let r of e.dataLabels) a4(n, r, {
		fill: e4(r, e) ? t.dataLabelOutside : t.dataLabel,
		"data-id": i
	});
	n.close();
}
function l4(e, t, n) {
	let r = t.plot(e.index), i = e.ast;
	if (n.open(`g`, {
		class: `line-plot-${e.index}`,
		"data-ast": i
	}), e.path !== `` && n.leaf(`path`, {
		d: e.path,
		fill: `none`,
		stroke: r,
		"stroke-width": e.strokeWidth,
		"data-id": i
	}), e.pointLabels.length > 0) {
		n.open(`g`, { class: `labels` });
		for (let t of e.pointLabels) a4(n, t, {
			fill: r,
			"data-id": i
		});
		n.close();
	}
	n.close();
}
function u4(e, t, n) {
	n.open(`g`, { class: `legend` }), n.open(`g`, { class: `markers` });
	for (let r of e.rows) {
		if (!r.swatch) continue;
		let e = t.plot(r.index);
		n.leaf(`rect`, {
			...r.swatch,
			fill: e,
			stroke: e,
			"stroke-width": 0,
			...t.barStroke,
			"data-id": r.ast
		});
	}
	for (let r of e.rows) r.stroke && n.leaf(`path`, {
		d: o4(n, r.stroke),
		fill: `none`,
		stroke: t.plot(r.index),
		"stroke-width": r.strokeWidth,
		"data-id": r.ast
	});
	n.close(), n.open(`g`, { class: `label` });
	for (let r of e.rows) a4(n, r.label, {
		fill: t.legendText,
		"data-id": r.ast
	});
	n.close(), n.close();
}
function d4(e, t, n) {
	let r = e.ticks.flatMap((e) => e.label ? [e.label] : []), i = e.ticks.flatMap((e) => e.line ? [e.line] : []);
	if (e.line || r.length !== 0 || i.length !== 0 || e.title) {
		if (n.open(`g`, {
			class: `${e.position}-axis`,
			"data-ast": e.ast
		}), e.line && (n.open(`g`, { class: e.position === `left` ? `axisl-line` : `axis-line` }), n.leaf(`path`, {
			d: o4(n, e.line),
			fill: `none`,
			stroke: t.line,
			"stroke-width": e.lineWidth
		}), n.close()), r.length > 0) {
			n.open(`g`, { class: `label` });
			for (let e of r) a4(n, e, { fill: t.label });
			n.close();
		}
		if (i.length > 0) {
			n.open(`g`, { class: `ticks` });
			for (let r of i) n.leaf(`path`, {
				d: o4(n, r),
				fill: `none`,
				stroke: t.tick,
				"stroke-width": e.tickWidth
			});
			n.close();
		}
		e.title && (n.open(`g`, { class: `title` }), a4(n, e.title, { fill: t.title }), n.close()), n.close();
	}
}
const f4 = function(e) {
	let t = e.split(` `), n = {};
	for (let e = 0; e < t.length; e += 4) {
		let r = t[e + 1], i = t[e + 2], a = t[e + 3];
		n[t[e]] = a === `-` ? {
			alias: r,
			kind: i
		} : {
			alias: r,
			kind: i,
			nested: a
		};
	}
	return n;
}(`xyChartBackgroundColor xyb color backgroundColor xyChartTitleColor xyt color titleColor xyChartDataLabelColor xyd color dataLabelColor xyChartDataLabelOutsideColor xdo color dataLabelOutsideColor xyChartLegendTextColor xyl color legendTextColor xyChartXAxisTitleColor xat color xAxisTitleColor xyChartXAxisLabelColor xal color xAxisLabelColor xyChartXAxisTickColor xak color xAxisTickColor xyChartXAxisLineColor xan color xAxisLineColor xyChartYAxisTitleColor yat color yAxisTitleColor xyChartYAxisLabelColor yal color yAxisLabelColor xyChartYAxisTickColor yak color yAxisTickColor xyChartYAxisLineColor yan color yAxisLineColor xyChartPlotColorPalette xyp palette plotColorPalette xyChartBarStrokeColor xbs color - xyChartBarStrokeWidth xbw length - xyChartLineWidth xlw length -`), p4 = `contrast(slot(xyChartPlotColorPalette, 0, plotColorArray0), canvasTextColor, #131300)`, m4 = {
	xyChartBarStrokeWidth: 0,
	xyChartLineWidth: 2
}, h4 = {
	id: `xychart`,
	configSection: T_,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	configDefaults: C_,
	detector: (e) => function(e) {
		return /^\s*xychart/.test(e);
	}(e),
	parse: (e, t) => p2(e, {
		preprocessed: t.preprocessed,
		maxNodes: (t.limits ?? v(t.config)).maxNodes
	}),
	labels: function(e) {
		let t = [];
		e.title && t.push(e.title);
		let { xAxis: n, yAxis: r } = e;
		n.title && t.push(n.title), n.kind === `band` && t.push(...n.categories), r.title && t.push(r.title);
		for (let n of e.plots) {
			n.name && t.push(n.name);
			for (let e of n.pointLabels ?? []) e && t.push(e);
		}
		return t;
	},
	layout: (e, t) => uv(e, t),
	render: (e, t, n, r) => n4(e, t, n, r),
	theme: {
		section: T_,
		vars: f4,
		rules: { light: {
			xyChartBackgroundColor: `canvasBkg`,
			xyChartTitleColor: `canvasTextColor`,
			xyChartDataLabelColor: `canvasTextColor`,
			xyChartDataLabelOutsideColor: `ifSet(xyChartDataLabelColor, canvasTextColor)`,
			xyChartLegendTextColor: `canvasTextColor`,
			xyChartXAxisTitleColor: `canvasTextColor`,
			xyChartXAxisLabelColor: `canvasTextColor`,
			xyChartXAxisTickColor: `canvasTextColor`,
			xyChartXAxisLineColor: `canvasTextColor`,
			xyChartYAxisTitleColor: `canvasTextColor`,
			xyChartYAxisLabelColor: `canvasTextColor`,
			xyChartYAxisTickColor: `canvasTextColor`,
			xyChartYAxisLineColor: `canvasTextColor`,
			xyChartPlotColorPalette: `plotColorArray`,
			xyChartBarStrokeColor: `primaryBorderColor`
		} },
		families: {
			classic: { tokens: m4 },
			redux: {
				tokens: m4,
				dark: { rules: { xyChartDataLabelColor: p4 } }
			},
			indigo: {
				fallback: `redux`,
				tokens: {
					xyChartBarStrokeWidth: 1,
					xyChartLineWidth: 2.5
				}
			},
			neo: {
				tokens: m4,
				dark: { rules: { xyChartDataLabelColor: p4 } }
			}
		}
	}
};
var g4 = e({
	default: () => h4,
	xychart: () => h4
});
const _4 = {
	useMaxWidth: !0,
	padding: 8
};
function v4(e, t, n, r) {
	let i = n === 0 ? 1 / 0 : e / Math.abs(n), a = r === 0 ? 1 / 0 : t / Math.abs(r);
	return Math.min(i, a);
}
function y4(e) {
	if (e.rounded) return e.rounded;
	if (!(e.r && e.r > 0) || e.points.length < 3) return e.points;
	let t = [];
	for (let n of e.points) t.push(n.x, n.y);
	let n = dn(t, e.r), r = [];
	for (let e = 0; e + 1 < n.length; e += 2) r.push({
		x: n[e],
		y: n[e + 1]
	});
	return r;
}
function b4(e) {
	switch (e.kind) {
		case `rect`:
		case `cylinder`: return [
			-e.width / 2,
			-e.height / 2,
			e.width / 2,
			e.height / 2
		];
		case `ellipse`: return [
			-e.rx,
			-e.ry,
			e.rx,
			e.ry
		];
		case `polygon`: {
			let [t, n, r, i] = [
				1 / 0,
				1 / 0,
				-1 / 0,
				-1 / 0
			];
			for (let a of e.points) t = Math.min(t, a.x), n = Math.min(n, a.y), r = Math.max(r, a.x), i = Math.max(i, a.y);
			return e.points.length > 0 ? [
				t,
				n,
				r,
				i
			] : [
				0,
				0,
				0,
				0
			];
		}
	}
}
function x4(e, t, n, r, i) {
	if (e <= 0 || t <= 0) return 0;
	let a = (r / e) ** 2 + (i / t) ** 2, o = -2 * i * n / (t * t), s = (n / t) ** 2 - 1, c = o * o - 4 * a * s;
	return c < 0 ? 0 : Math.max(0, (-o + Math.sqrt(c)) / (2 * a));
}
function S4(e, t, n) {
	let r = 0;
	for (let i = 0; i < e.length; i++) {
		let a = e[i], o = e[(i + 1) % e.length], s = o.x - a.x, c = o.y - a.y, l = t * c - n * s;
		if (l === 0) continue;
		let u = (a.x * c - a.y * s) / l, d = (a.x * n - a.y * t) / l;
		u > r && d >= 0 && d <= 1 && (r = u);
	}
	return r;
}
function C4(e, t, n, r, i) {
	let a = e / 2, o = t / 2, s = v4(a, o, r, i), c = Math.min(n, a, o);
	if (c <= 0) return s;
	let l = Math.abs(s * r), u = Math.abs(s * i);
	if (l <= a - c || u <= o - c) return s;
	let d = a - c, f = o - c, p = Math.abs(r), m = Math.abs(i), h = -2 * (p * d + m * f), g = d * d + f * f - c * c, _ = h * h - 4 * g;
	return _ < 0 ? s : (-h + Math.sqrt(_)) / 2;
}
function w4(e, t, n) {
	let r = Math.hypot(t, n);
	if (!(r > 0)) return {
		x: 0,
		y: 0
	};
	let i = t / r, a = n / r, o;
	switch (e.kind) {
		case `rect`:
			o = C4(e.width, e.height, e.rx, i, a);
			break;
		case `ellipse`:
			o = x4(e.rx, e.ry, 0, i, a);
			break;
		case `polygon`: {
			let t = y4(e);
			o = t.length >= 3 ? S4(t, i, a) : 0;
			break;
		}
		case `cylinder`: {
			let t = Math.min(e.ry, e.height / 2), n = v4(e.width / 2, e.height / 2 - t, i, a), r = e.height / 2 - t;
			o = Math.max(n, x4(e.width / 2, t, -r, i, a), x4(e.width / 2, t, r, i, a));
		}
	}
	return Number.isFinite(o) ? {
		x: o * i,
		y: o * a
	} : {
		x: 0,
		y: 0
	};
}
function T4(e, t, n) {
	let r = !1;
	for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
		let o = n[i], s = n[a];
		o.y > t != s.y > t && e < (s.x - o.x) * (t - o.y) / (s.y - o.y) + o.x && (r = !r);
	}
	return r;
}
function E4(e, t, n, r, i, a) {
	return Math.max(e.x, t.x) < n || Math.min(e.x, t.x) > i || Math.max(e.y, t.y) < r || Math.min(e.y, t.y) > a;
}
const e3 = (e, t, n, r) => t > 0 ? (n - e) / t : (r - e) / t, t3 = (e, t, n, r) => t > 0 ? (r - e) / t : (n - e) / t, n3 = (e, t, n, r) => t !== 0 || e > n && e < r;
function r3(e, t, n, r, i, a) {
	if (E4(e, t, n, r, i, a)) return 0;
	let o = t.x - e.x, s = t.y - e.y, c = Math.max(0, o === 0 ? 0 : e3(e.x, o, n, i), s === 0 ? 0 : e3(e.y, s, r, a)), l = Math.min(1, o === 0 ? 1 : t3(e.x, o, n, i), s === 0 ? 1 : t3(e.y, s, r, a));
	return c > l ? 0 : c < l && n3(e.x, o, n, i) && n3(e.y, s, r, a) ? 2 : 1;
}
function i3(e, t) {
	return e > 0 ? e : t < 0 ? -t : 0;
}
const a3 = (e, t, n, r) => e.x === 0 && n.x === 0 && t.y === 0 && r.y === 0 && e.y === -n.y && t.x === -r.x, W = 1e-6;
function o3(e, t, n, r, i) {
	if (e.length !== 4) return;
	let a = e[0], o = e[1], s = e[2], c = e[3], l = 0, u = 0;
	if (a3(a, o, s, c)) l = Math.abs(o.x), u = Math.abs(a.y);
	else if (a3(o, s, c, a)) l = Math.abs(s.x), u = Math.abs(o.y);
	else return;
	if (!(l > 0 && u > 0)) return `out`;
	let d = 1 - W * Math.hypot(1 / l, 1 / u), f = Math.max(Math.abs(t), Math.abs(r)), p = Math.max(Math.abs(n), Math.abs(i));
	return f / l + p / u < d ? `in` : i3(t, r) / l + i3(n, i) / u >= d ? `out` : `cross`;
}
function s3(e, t, n, r, i) {
	if (e.length < 3) return `out`;
	let a = o3(e, t, n, r, i);
	if (a !== void 0) return a;
	let o = t + W, s = n + W, c = r - W, l = i - W, u = o < c && s < l, d = !1;
	for (let a = 0, f = e.length - 1; a < e.length; f = a++) {
		let p = e[f], m = e[a], h = r3(p, m, t, n, r, i);
		if (h !== 0 && (d = !0, h === 2 && (!u || r3(p, m, o, s, c, l) === 2))) return `cross`;
	}
	return T4((t + r) / 2, (n + i) / 2, e) ? d ? `cross` : `in` : `out`;
}
function c3(e, t, n, r, i) {
	let a = e.width / 2, o = e.height / 2, s = Math.max(Math.abs(t), Math.abs(r)), c = Math.max(Math.abs(n), Math.abs(i)), l = a - W, u = o - W;
	if (i3(t, r) >= l || i3(n, i) >= u) return `out`;
	if (e.rx <= 0) return s < l && c < u ? `in` : `cross`;
	let d = Math.min(e.rx, a, o);
	if (d <= W) return s < l && c < u ? `in` : `cross`;
	let f = a - d, p = o - d, m = (d - W) * (d - W), h = Math.max(0, s - f), g = Math.max(0, c - p);
	if (h * h + g * g < m) return `in`;
	let _ = Math.max(0, i3(t, r) - f), v = Math.max(0, i3(n, i) - p);
	return _ * _ + v * v >= m ? `out` : `cross`;
}
function l3(e, t, n, r, i) {
	let a = e.rx - W, o = e.ry - W;
	if (a <= 0 || o <= 0) return `out`;
	let s = Math.max(Math.abs(t), Math.abs(r)) / a, c = Math.max(Math.abs(n), Math.abs(i)) / o;
	if (s * s + c * c < 1) return `in`;
	let l = i3(t, r) / a, u = i3(n, i) / o;
	return l * l + u * u >= 1 ? `out` : `cross`;
}
function u3(e, t, n, r, i) {
	let a = e.width / 2, o = e.height / 2, s = a - W;
	if (s <= 0 || o <= W) return `out`;
	let c = Math.max(Math.abs(t), Math.abs(r)), l = Math.max(Math.abs(n), Math.abs(i)), u = Math.min(e.ry, o), d = o - u, f = u - W;
	if (f <= 0) return c < s && l < o - W ? `in` : `cross`;
	let p = c / s, m = Math.max(0, l - d) / f;
	if (p * p + m * m < 1) return `in`;
	let h = i3(t, r) / s, g = Math.max(0, i3(n, i) - d) / f;
	return h * h + g * g >= 1 ? `out` : `cross`;
}
function d3(e, t, n, r, i) {
	switch (e.kind) {
		case `rect`: return c3(e, t, n, r, i);
		case `ellipse`: return l3(e, t, n, r, i);
		case `cylinder`: return u3(e, t, n, r, i);
		case `polygon`: return s3(y4(e), t, n, r, i);
	}
}
const G = {
	padding: 8,
	roundRadius: 5,
	margin: 5,
	loopAngle: 30,
	loopReach: 24,
	maxSizings: 16,
	maxPadding: 1e3,
	labelClearance: 2,
	labelRimStep: 1,
	labelSlideStride: 4
}, f3 = {
	end: 1 / 8,
	control: 3 / 8
}, p3 = {
	minBlocks: 32,
	maxDim: 64,
	overflowCells: 16
}, m3 = 1e-6;
function h3(e, t, n, r, i) {
	let { outline: a, box: o } = e;
	if (!a) return `out`;
	let s = o.x, c = o.y, l = s + o.width, u = c + o.height;
	return t < l - m3 && s < r - m3 && n < u - m3 && c < i - m3 ? s >= t && c >= n && l <= r && u <= i ? `cross` : d3(a, t - e.centre.x, n - e.centre.y, r - e.centre.x, i - e.centre.y) : `out`;
}
function g3(e, t, n, r, i) {
	let { blocks: a, homes: o } = i;
	for (let i of a) {
		let a = h3(i, e, t, n, r);
		if (a === `cross` || a === `in` && !o.has(i)) return !1;
	}
	return !0;
}
function _3(e, t, n, r, i, a) {
	if (!(a.back > 0)) return;
	let o = Math.abs(t), s = Math.abs(n), c = a.back / 2;
	return {
		cx: e.x + t * c,
		cy: e.y + n * c,
		limX: r + o * c + s * a.side,
		limY: i + s * c + o * a.side,
		limU: c + r * o + i * s,
		limV: a.side + r * s + i * o
	};
}
function v3(e, t, n, r, i) {
	let a = e - i.cx, o = t - i.cy;
	return Math.abs(a) < i.limX && Math.abs(o) < i.limY && Math.abs(a * n + o * r) < i.limU && Math.abs(o * n - a * r) < i.limV;
}
function y3(e, t) {
	if (!e.hiPending && e.lIdx < 0 && e.rIdx > e.maxIdx) return !1;
	let n = e.lIdx >= 0 ? Math.abs(e.lo + e.lIdx * e.step - e.home) : 1 / 0, r = e.rIdx <= e.maxIdx ? Math.abs(e.lo + e.rIdx * e.step - e.home) : 1 / 0, i = n <= r, a = i ? n : r;
	return e.hiPending && e.dHi <= a ? (e.spot = e.hi, e.dist = e.dHi, e.hiPending = !1) : i ? (e.spot = e.lo + e.lIdx * e.step, e.dist = n, e.lIdx -= t) : (e.spot = e.lo + e.rIdx * e.step, e.dist = r, e.rIdx += t), !0;
}
function b3(e, t, n) {
	let { lo: r, home: i, left: a } = e, o = n < 0 ? a : Math.max(-1, Math.min(a, Math.floor((i - r - n) / t)));
	for (; o >= 0 && Math.abs(r + o * t - i) <= n;) o--;
	for (; o < a && Math.abs(r + (o + 1) * t - i) > n;) o++;
	return o;
}
function x3(e, t, n) {
	let { lo: r, home: i, right: a, maxIdx: o } = e, s = n < 0 ? a : Math.min(o + 1, Math.max(a, Math.ceil((i + n - r) / t)));
	for (; s <= o && Math.abs(r + s * t - i) <= n;) s++;
	for (; s > a && Math.abs(r + (s - 1) * t - i) > n;) s--;
	return s;
}
function S3(e, t, n) {
	let r = G.labelRimStep, i = G.labelSlideStride, a = {
		lo: e.lo,
		hi: e.hi,
		home: e.home,
		step: r,
		maxIdx: e.maxIdx,
		dHi: Math.abs(e.hi - e.home),
		hiPending: !0,
		lIdx: e.left >= 0 ? e.left - e.left % i : -1,
		rIdx: e.right <= e.maxIdx ? Math.ceil(e.right / i) * i : e.maxIdx + 1,
		spot: 0,
		dist: 0
	};
	for (; y3(a, i);) {
		if (a.dist >= n) return;
		if (t(a.spot)) return {
			spot: a.spot,
			dist: a.dist
		};
	}
}
function C3(e, t, n, r, i) {
	let a = G.labelRimStep, o = n - G.labelSlideStride * a, s = Math.abs(e.hi - e.home), c = {
		lo: e.lo,
		hi: e.hi,
		home: e.home,
		step: a,
		maxIdx: e.maxIdx,
		dHi: s,
		hiPending: s > o && s <= n,
		lIdx: b3(e, a, o),
		rIdx: x3(e, a, o),
		spot: 0,
		dist: 0
	};
	for (; y3(c, 1);) {
		if (c.dist >= i) return;
		if (c.spot === t || r(c.spot)) return c.spot;
	}
}
function w3(e, t, n, r, i = 1 / 0) {
	let a = G.labelRimStep;
	if (!(e < t)) return Math.abs(t - n) < i && r(t) ? t : void 0;
	let o = Math.floor((t - e) / a);
	for (; o >= 0 && e + o * a >= t;) o--;
	for (; e + (o + 1) * a < t;) o++;
	let s = Math.floor((n - e) / a), c = {
		lo: e,
		hi: t,
		home: n,
		maxIdx: o,
		left: Math.min(o, s),
		right: Math.max(0, s + 1)
	}, l = S3(c, r, i + G.labelSlideStride * a);
	if (l) return C3(c, l.spot, l.dist, r, i);
}
function T3(e, t, n, r, i = 0, a = 1 / 0) {
	let { s: o, t: s, headStart: c, headEnd: l } = t, u = Math.hypot(s.x - o.x, s.y - o.y);
	if (!(u > 0)) return {
		placed: void 0,
		blockedByHead: !1
	};
	let d = (s.x - o.x) / u, f = (s.y - o.y) / u, p = Math.abs(d), m = Math.abs(f), h = e.width / 2, g = e.height / 2, _ = h + n, v = g + n, y = i === 0 ? Math.min(p > 0 ? _ / p : 1 / 0, m > 0 ? v / m : 1 / 0) : 0, b = i === 0 ? y + c : 0, x = i === 0 ? u - y - l : u;
	if (b > x) return {
		placed: void 0,
		blockedByHead: !1
	};
	let S = (e.x + h - o.x) * d + (e.y + g - o.y) * f, C = i * (_ * m + v * p), ee = _3(o, d, f, _, v, t.reachStart), w = _3(s, -d, -f, _, v, t.reachEnd), T = !1, te = w3(b, x, S, (t) => {
		let i = o.x + d * t - f * C - h, a = o.y + f * t + d * C - g, s = i + h, c = a + g;
		return ee && v3(s, c, d, f, ee) || w && v3(s, c, d, f, w) ? (T = !0, !1) : g3(i - n, a - n, i + e.width + n, a + e.height + n, r);
	}, a);
	return te === void 0 ? {
		placed: void 0,
		blockedByHead: T
	} : {
		placed: {
			...e,
			x: o.x + d * te - f * C - h,
			y: o.y + f * te + d * C - g
		},
		blockedByHead: T
	};
}
const E3 = (e, t) => (e.x + e.width / 2 - t.x - t.width / 2) ** 2 + (e.y + e.height / 2 - t.y - t.height / 2) ** 2;
function e6(e, t, n) {
	let r = G.labelClearance, i = T3(e, t, r, n, -1).placed;
	if (!i) return T3(e, t, r, n, 1).placed;
	let { s: a, t: o } = t, s = Math.hypot(o.x - a.x, o.y - a.y);
	if (!(s > 0)) return i;
	let c = (o.x - a.x) / s, l = (o.y - a.y) / s, u = (e.width / 2 + r) * Math.abs(l) + (e.height / 2 + r) * Math.abs(c), d = -(e.x + e.width / 2 - a.x) * l + (e.y + e.height / 2 - a.y) * c, f = E3(i, e) - (u - d) * (u - d);
	if (!(f > 0)) return i;
	let p = T3(e, t, r, n, 1, Math.sqrt(f) + 1e-6).placed;
	return p && E3(p, e) < E3(i, e) ? p : i;
}
const t6 = {
	back: 0,
	side: 0
};
function n6(e, t, n) {
	if (g3(e.x, e.y, e.x + e.width, e.y + e.height, n)) return e;
	let r = G.labelClearance, i = T3(e, t, r, n);
	if (i.placed) return i.placed;
	let a = T3(e, t, 0, n);
	if (a.placed) return a.placed;
	let o = e6(e, t, n);
	if (o) return o;
	if (!i.blockedByHead && !a.blockedByHead) return e;
	let s = {
		...t,
		reachStart: t6,
		reachEnd: t6
	};
	if (i.blockedByHead) {
		let t = T3(e, s, r, n).placed;
		if (t) return t;
	}
	if (a.blockedByHead) {
		let t = T3(e, s, 0, n).placed;
		if (t) return t;
	}
	return e;
}
function r6(e, t, n) {
	let r = /* @__PURE__ */ new Set(), i = n.get(e.start), a = n.get(e.end), o = i === void 0 ? void 0 : t[i], s = a === void 0 ? void 0 : t[a];
	if (o && r.add(o), s && r.add(s), !o || !s || o.parent === void 0 && s.parent === void 0) return r;
	let c = /* @__PURE__ */ new Set();
	for (let e = i; e !== void 0 && t[e]; e = t[e].parent) c.add(t[e]);
	for (let e = a; e !== void 0 && t[e]; e = t[e].parent) {
		let n = t[e];
		c.has(n) && r.add(n);
	}
	return r;
}
const i6 = (e, t) => t.x0 < e.x + e.width && e.x < t.x1 && t.y0 < e.y + e.height && e.y < t.y1, a6 = (e, t, n, r) => Math.max(0, Math.min(r, Math.floor((e - t) * n)));
function o6(e) {
	let t = 1 / 0, n = 1 / 0, r = -1 / 0, i = -1 / 0, a = 0, o = 0, s = 0;
	for (let c of e) {
		if (!c.outline) continue;
		let { x: e, y: l, width: u, height: d } = c.box;
		t = Math.min(t, e), n = Math.min(n, l), r = Math.max(r, e + u), i = Math.max(i, l + d), a += u, o += d, s++;
	}
	return {
		minX: t,
		minY: n,
		maxX: r,
		maxY: i,
		sumW: a,
		sumH: o,
		count: s
	};
}
function s6(e, t, n) {
	let { x: r, y: i, width: a, height: o } = n.box, s = a6(r, e.originX, e.invCellW, e.cols - 1), c = a6(r + a, e.originX, e.invCellW, e.cols - 1), l = a6(i, e.originY, e.invCellH, e.rows - 1), u = a6(i + o, e.originY, e.invCellH, e.rows - 1);
	if ((c - s + 1) * (u - l + 1) > p3.overflowCells) e.large.push(n);
	else for (let n = l; n <= u; n++) {
		let r = n * e.cols;
		for (let n = s; n <= c; n++) {
			let i = r + n, a = e.buckets[i];
			a || (e.buckets[i] = a = []), a.push(t);
		}
	}
}
function c6(e) {
	let { minX: t, minY: n, maxX: r, maxY: i, sumW: a, sumH: o, count: s } = o6(e);
	if (s === 0) return;
	let c = r - t, l = i - n, u = Math.max(1, a / s * 2), d = Math.max(1, o / s * 2), f = Math.max(1, Math.min(p3.maxDim, Math.ceil(c / u))), p = Math.max(1, Math.min(p3.maxDim, Math.ceil(l / d))), m = {
		blocks: e,
		originX: t,
		originY: n,
		maxX: r,
		maxY: i,
		cols: f,
		rows: p,
		invCellW: c > 0 ? f / c : 0,
		invCellH: l > 0 ? p / l : 0,
		buckets: Array(f * p),
		large: [],
		seen: new Int32Array(e.length),
		queryId: 0
	};
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		n.outline && s6(m, t, n);
	}
	return m;
}
function l6(e, t, n, r) {
	let i = e.queryId;
	for (let a of t) {
		if (e.seen[a] === i) continue;
		e.seen[a] = i;
		let t = e.blocks[a];
		i6(t.box, n) && r.push(t);
	}
}
function u6(e, t, n) {
	if (n.length = 0, t.x1 <= e.originX || t.x0 >= e.maxX || t.y1 <= e.originY || t.y0 >= e.maxY) return;
	e.queryId++;
	let r = a6(t.x0, e.originX, e.invCellW, e.cols - 1), i = a6(t.x1, e.originX, e.invCellW, e.cols - 1), a = a6(t.y0, e.originY, e.invCellH, e.rows - 1), o = a6(t.y1, e.originY, e.invCellH, e.rows - 1);
	for (let s = a; s <= o; s++) {
		let a = s * e.cols;
		for (let o = r; o <= i; o++) {
			let r = e.buckets[a + o];
			r && l6(e, r, t, n);
		}
	}
	for (let r of e.large) i6(r.box, t) && n.push(r);
}
function d6(e, t, n) {
	let r = Math.hypot(n.x - t.x, n.y - t.y);
	if (!(r > 0)) return {
		x0: e.x,
		y0: e.y,
		x1: e.x + e.width,
		y1: e.y + e.height
	};
	let i = G.labelClearance, a = e.width / 2 + i, o = e.height / 2 + i, s = Math.abs(n.x - t.x) / r, c = Math.abs(n.y - t.y) / r, l = a * c + o * s, u = a + c * l, d = o + s * l;
	return {
		x0: Math.min(e.x, Math.min(t.x, n.x) - u),
		y0: Math.min(e.y, Math.min(t.y, n.y) - d),
		x1: Math.max(e.x + e.width, Math.max(t.x, n.x) + u),
		y1: Math.max(e.y + e.height, Math.max(t.y, n.y) + d)
	};
}
function f6(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n = 0; n < e.length; n++) {
		let r = e[n].id;
		t.has(r) || t.set(r, n);
	}
	return t;
}
function p6(e, t, n, r, i, a) {
	if (e.kind !== `line` || !e.label) return e;
	let o = e.points[0], s = e.points[e.points.length - 1], c = d6(e.label, o, s);
	i ? u6(i, c, a) : function(e, t, n) {
		n.length = 0;
		for (let r of e) r.outline && i6(r.box, t) && n.push(r);
	}(t, c, a);
	let l = {
		s: o,
		t: s,
		headStart: ri(e.arrowTypeStart, n),
		headEnd: ri(e.arrowTypeEnd, n),
		reachStart: ni(e.arrowTypeStart, n),
		reachEnd: ni(e.arrowTypeEnd, n)
	}, u = n6(e.label, l, {
		blocks: a,
		homes: r6(e, t, r)
	});
	return u === e.label ? e : {
		...e,
		label: u
	};
}
function m6(e, t, n, r) {
	let i = 0;
	for (let t of e) t.kind === `line` && t.label && i++;
	if (i === 0) return e;
	let a = typeof n == `function` ? n() : n, o = r ?? f6(t), s = i > 1 && t.length > p3.minBlocks ? c6(t) : void 0, c = [], l = Array(e.length);
	for (let n = 0; n < e.length; n++) l[n] = p6(e[n], t, a, o, s, c);
	return l;
}
const h6 = (e) => (t, n, r, i) => ({
	kind: `rect`,
	width: t,
	height: n,
	rx: e(t, n, i)
}), g6 = h6(() => 0), _6 = (e) => ({
	kind: `ellipse`,
	rx: e / 2,
	ry: e / 2
}), v6 = (e) => {
	let t = [];
	for (let n = 0; n + 1 < e.length; n += 2) t.push({
		x: e[n],
		y: e[n + 1]
	});
	return t;
}, y6 = (e, t) => ({
	shape: e,
	outline: (n, r, i) => {
		let a = e.points(n, r, i), o = v6(a), s = t?.(i);
		return s && s > 0 ? {
			kind: `polygon`,
			points: o,
			r: s,
			rounded: v6(dn(a, s))
		} : {
			kind: `polygon`,
			points: o
		};
	}
}), b6 = {
	rect: {
		shape: ln,
		outline: h6((e, t, n) => Math.min(n, e / 2, t / 2))
	},
	stadium: {
		shape: _n,
		outline: h6((e, t) => Math.min(t / 2, e / 2))
	},
	"fr-rect": {
		shape: bt,
		outline: g6
	},
	cyl: {
		shape: st,
		outline: (e, t) => ({
			kind: `cylinder`,
			width: e,
			height: t,
			ry: we(e)
		})
	},
	circle: {
		shape: tt,
		keepsSize: !0,
		outline: _6
	},
	"dbl-circ": {
		shape: dt,
		keepsSize: !0,
		outline: _6
	},
	diam: {
		...y6(ut, (e) => e.diamondR),
		keepsSize: !0
	},
	hex: y6(xt),
	odd: y6(rn),
	"lean-r": y6(Et),
	"lean-l": y6(Tt),
	"trap-b": y6(Cn),
	"trap-t": y6(wn)
}, x6 = (e, t, n, r) => b6[e].shape.size(t, n, r), S6 = (e) => b6[e].keepsSize === !0, C6 = ({ shape: e, width: t, height: n, pads: r, rx: i }) => b6[e].outline(t, n, r, i), w6 = {
	na: `rect`,
	square: `rect`,
	round: `rect`,
	circle: `circle`,
	doublecircle: `dbl-circ`,
	diamond: `diam`,
	hexagon: `hex`,
	stadium: `stadium`,
	subroutine: `fr-rect`,
	cylinder: `cyl`,
	rect_left_inv_arrow: `odd`,
	lean_right: `lean-r`,
	lean_left: `lean-l`,
	trapezoid: `trap-b`,
	inv_trapezoid: `trap-t`,
	block_arrow: `block-arrow`,
	composite: `composite`,
	space: `space`
}, T6 = {
	w: 0,
	h: 0,
	dy: 0,
	band: 0
}, E6 = {
	x: 0,
	y: 0
}, eb = (e) => e.label ?? T6, tb = {
	composite: {
		natural: ({ label: e, padding: t }) => {
			if (!e) return T6;
			let n = t + e.h;
			return {
				w: e.w,
				h: n + t,
				dy: 0,
				band: n
			};
		},
		draw: ({ cell: e, label: t, padding: n }) => ({
			outline: {
				kind: `rect`,
				width: e.w,
				height: e.h,
				rx: 0
			},
			label: t ? {
				x: 0,
				y: -e.h / 2 + n + t.h / 2
			} : E6
		})
	},
	"block-arrow": {
		natural: (e) => {
			let { w: t, h: n } = be({
				width: eb(e).w,
				height: eb(e).h
			}, e.padding, e.directions);
			return {
				w: t,
				h: n,
				dy: 0,
				band: 0
			};
		},
		draw: (e) => {
			let { span: t, cell: n, natural: r, directions: i, padding: a } = e, o = {
				width: eb(e).w,
				height: eb(e).h
			}, s = 2 * ye(i, o, a).x, c = t > 1 && n.w > r.w ? n.w - s : r.w - s;
			return {
				outline: {
					kind: `polygon`,
					points: ve({
						directions: i,
						label: o,
						padding: a,
						width: c
					})
				},
				label: E6
			};
		}
	},
	leaf: {
		natural: (e) => {
			let { w: t, h: n, dy: r } = x6(nb(e.type), eb(e).w, eb(e).h, e.pads);
			return {
				w: t,
				h: n,
				dy: r,
				band: 0
			};
		},
		draw: ({ type: e, cell: t, natural: n, pads: r }) => {
			let i = nb(e), a = S6(i);
			return {
				outline: C6({
					shape: i,
					width: a ? n.w : Math.max(n.w, t.w),
					height: a ? n.h : Math.max(n.h, t.h),
					pads: r,
					rx: e === `round` ? G.roundRadius : 0
				}),
				label: {
					x: 0,
					y: n.dy
				}
			};
		}
	}
}, nb = (e) => w6[e];
function rb(e) {
	return Ct({ type: e }) ? tb.composite : w6[e] === `block-arrow` ? tb[`block-arrow`] : tb.leaf;
}
function ib(e, t) {
	let n = e.block?.padding;
	if (n === void 0) return G.padding;
	let r = (e) => ({
		code: `BLOCK_CONFIG_INVALID`,
		message: e,
		path: `block.padding`
	});
	return typeof n != `number` || !Number.isFinite(n) || n < 0 ? (t?.(r(`block.padding is ${pn(n)}, not a finite number of 0 or more; using ${G.padding}`)), G.padding) : n > G.maxPadding ? (t?.(r(`block.padding is ${n}, over ${G.maxPadding}; using ${G.maxPadding}`)), G.maxPadding) : n;
}
const ab = Object.freeze([]), ob = Object.freeze([]), sb = Object.freeze({
	w: 0,
	h: 0,
	dy: 0,
	band: 0
});
function cb(e, t) {
	let n = {
		family: t.theme.value(`fontFamily`),
		size: t.theme.number(`fontSize`),
		weight: 400
	}, r = [n, 0], i;
	if (e.classDefs.length > 0) {
		i = /* @__PURE__ */ new Map();
		for (let t of e.classDefs) i.set(t.id, [...t.styles, ...t.textStyles]);
	}
	let a;
	return {
		base: n,
		fontOf: (e) => {
			if (e.classes.length === 0 && e.styles.length === 0) return r;
			let t = [];
			if (i) for (let n of e.classes) {
				let e = i.get(n);
				if (e) for (let n of e) t.push(n);
			}
			for (let n of e.styles) t.push(n);
			if (t.length === 0) return r;
			a ??= /* @__PURE__ */ new Map();
			let o = t.join(`;`), s = a.get(o);
			return s || (s = xn(T(t), n), a.set(o, s)), s;
		}
	};
}
function lb(e, t) {
	let n = ib(t.config, t.warn), r = Sn(t.theme, n), i = cb(e, t), a = t.inline ? { inline: t.inline } : {}, o = (e, n, r, i) => {
		let o = xe(e, t), s = ne(o.text, n, 1 / 0, t.measurer, {
			...o,
			...a,
			style: r,
			role: i
		});
		return {
			text: s,
			font: n,
			width: s.width,
			height: s.height
		};
	}, { root: s, items: c } = pb(e, (e) => {
		let [t, n] = i.fontOf(e);
		return o(e, t, n, Ct(e) ? `group` : `node`);
	}, n, r);
	return {
		root: s,
		items: c,
		padding: n,
		pads: r,
		base: i.base,
		measure: o
	};
}
function ub(e, t) {
	let { root: n, items: r, padding: i, pads: a, base: o, measure: s } = lb(e, t);
	mn(n, i, G.maxSizings), sn(n, i);
	let c = Array(r.length), l = /* @__PURE__ */ new Map();
	for (let e = 0; e < r.length; e++) {
		let t = gb(r[e], i, a);
		c[e] = t, t.shape !== `space` && !l.has(t.id) && l.set(t.id, e);
	}
	let u = m6(xb(e.edges, c, l, (e) => s(e, o, 0, `edge`)), c, () => mr(t.theme), l);
	return {
		columns: e.columns,
		blocks: c,
		edges: u,
		padding: i,
		bounds: Tb(c, u)
	};
}
function db(e, t, n, r) {
	let i = e.cells ?? 1;
	for (let a = 0; a < i; a++) {
		let i = {
			space: !0,
			span: 1,
			band: 0,
			children: ob,
			w: 0,
			h: 0,
			x: 0,
			y: 0
		};
		t.push(i);
		let o = {
			grid: i,
			block: e,
			id: `${e.id}-${a}`,
			shape: `space`,
			natural: sb
		};
		r !== void 0 && (o.parent = r), n.push(o);
	}
}
function fb(e, t, n, r, i) {
	let a = e.type, o = Ct(e) && e.label === `` ? void 0 : t(e), s = rb(a).natural(o ? {
		type: a,
		span: e.span,
		directions: e.directions ?? ab,
		label: {
			w: o.width,
			h: o.height
		},
		padding: n,
		pads: r
	} : {
		type: a,
		span: e.span,
		directions: e.directions ?? ab,
		padding: n,
		pads: r
	}), c = [], l = e.columns === void 0 ? {
		space: !1,
		span: e.span,
		band: s.band,
		children: c,
		w: s.w,
		h: s.h,
		x: 0,
		y: 0
	} : {
		space: !1,
		span: e.span,
		columns: e.columns,
		band: s.band,
		children: c,
		w: s.w,
		h: s.h,
		x: 0,
		y: 0
	}, u = {
		grid: l,
		block: e,
		id: e.id,
		shape: w6[a],
		natural: s
	};
	return i !== void 0 && (u.parent = i), o && (u.label = o), {
		grid: l,
		children: c,
		item: u
	};
}
function pb(e, t, n, r) {
	let i = [], a = [], o = {
		space: !1,
		span: 1,
		columns: e.columns,
		band: 0,
		children: a,
		w: 0,
		h: 0,
		x: 0,
		y: 0
	}, s = [], c = (e, t, n) => {
		for (let r = e.length - 1; r >= 0; r--) s.push({
			block: e[r],
			into: t,
			parent: n
		});
	};
	for (c(e.blocks, a); s.length > 0;) {
		let { block: e, into: a, parent: o } = s.pop();
		if (e.type === `space`) {
			db(e, a, i, o);
			continue;
		}
		let { grid: l, children: u, item: d } = fb(e, t, n, r, o);
		a.push(l);
		let f = i.length;
		i.push(d), e.children.length > 0 && c(e.children, u, f);
	}
	return {
		root: o,
		items: i
	};
}
const mb = (e, t, n, r) => ({
	x: e - n / 2,
	y: t - r / 2,
	width: n,
	height: r
});
function hb(e, t, n, r, i, a) {
	if (e.kind === `rect` || e.kind === `cylinder`) return e.width === r && e.height === i ? a : mb(t, n, e.width, e.height);
	if (e.kind === `ellipse`) return mb(t, n, 2 * e.rx, 2 * e.ry);
	let [o, s, c, l] = b4(e);
	return {
		x: t + o,
		y: n + s,
		width: c - o,
		height: l - s
	};
}
function gb(e, t, n) {
	let { grid: r, block: i, natural: a } = e, o = mb(r.x, r.y, r.w, r.h), s = {
		x: r.x,
		y: r.y
	}, c = {
		id: e.id,
		ast: i.ast,
		type: i.type,
		shape: e.shape,
		span: r.span,
		cell: o,
		centre: s,
		box: o
	};
	if (e.parent !== void 0 && (c.parent = e.parent), r.children.length > 0 && r.columns !== void 0 && (c.columns = r.columns), i.colorIndex !== void 0 && Ct(i) && (c.colorIndex = i.colorIndex), i.type === `space`) return c;
	let { outline: l, label: u } = rb(i.type).draw(e.label ? {
		type: i.type,
		span: i.span,
		directions: i.directions ?? ab,
		label: {
			w: e.label.width,
			h: e.label.height
		},
		padding: t,
		pads: n,
		natural: a,
		cell: {
			w: r.w,
			h: r.h
		}
	} : {
		type: i.type,
		span: i.span,
		directions: i.directions ?? ab,
		padding: t,
		pads: n,
		natural: a,
		cell: {
			w: r.w,
			h: r.h
		}
	});
	return c.outline = l, c.box = hb(l, r.x, r.y, r.w, r.h, o), e.label && (c.label = {
		text: e.label.text,
		font: e.label.font,
		width: e.label.width,
		height: e.label.height,
		x: r.x + u.x - e.label.width / 2,
		y: r.y + u.y - e.label.height / 2
	}), c;
}
const _b = (e, t) => ({
	x: e.x + t.x,
	y: e.y + t.y
});
function vb(e, t, n) {
	return e.outline ? _b(e.centre, w4(e.outline, t, n)) : e.centre;
}
function yb(e, t, n) {
	let r = Math.sin(t), i = -Math.cos(t), a = Math.cos(t), o = -Math.sin(t), s = vb(e, r, i), c = vb(e, a, o), l = {
		x: s.x + n * r,
		y: s.y + n * i
	}, u = {
		x: c.x + n * a,
		y: c.y + n * o
	}, { end: d, control: f } = f3, p = {
		x: d * (s.x + c.x) + f * (l.x + u.x),
		y: d * (s.y + c.y) + f * (l.y + u.y)
	};
	return {
		points: [
			s,
			l,
			u,
			c
		],
		middle: p
	};
}
function bb(e, t) {
	let n = t.centre.x - e.centre.x, r = t.centre.y - e.centre.y, i = n === 0 && r === 0;
	i && (n = 0, r = 1);
	let a = vb(e, n, r), o = i ? vb(t, n, r) : vb(t, -n, -r), s = e.centre.x, c = e.centre.y, l = {
		x: (s + t.centre.x) / 2,
		y: (c + t.centre.y) / 2
	}, u = (a.x - s) * n + (a.y - c) * r, d = (l.x - s) * n + (l.y - c) * r, f = (o.x - s) * n + (o.y - c) * r;
	return Math.min(u, f) <= d && d <= Math.max(u, f) || (l = {
		x: (a.x + o.x) / 2,
		y: (a.y + o.y) / 2
	}), {
		points: [
			a,
			l,
			o
		],
		middle: l
	};
}
function xb(e, t, n, r) {
	let { loopAngle: i, loopReach: a } = G, o = i * Math.PI / 180, s = [];
	for (let i of e) {
		let e = n.get(i.start), c = n.get(i.end);
		if (e === void 0 || c === void 0) continue;
		let l = t[e], u = t[c], d = l === u ? `loop` : `line`, { points: f, middle: p } = l === u ? yb(l, o, a) : bb(l, u), m = Sb(i, p, r), h = {
			id: i.id,
			ast: i.ast,
			start: i.start,
			end: i.end,
			kind: d,
			points: f,
			arrowTypeStart: i.arrowTypeStart,
			arrowTypeEnd: i.arrowTypeEnd,
			thickness: i.thickness,
			pattern: i.pattern
		};
		m && (h.label = m), s.push(h);
	}
	return s;
}
function Sb(e, t, n) {
	if (e.label === ``) return;
	let r = n(e);
	if (r.text.lines.every((e) => e.every((e) => e.kind !== `box` && !e.text.trim()))) return;
	let i = ie.builder.labelPatch, a = r.width + i.x, o = r.height + i.y;
	return {
		text: r.text,
		font: r.font,
		width: a,
		height: o,
		x: t.x - a / 2,
		y: t.y - o / 2
	};
}
function Cb(e, t) {
	let n = t.x + t.width, r = t.y + t.height;
	t.x < e.x0 && (e.x0 = t.x), t.y < e.y0 && (e.y0 = t.y), n > e.x1 && (e.x1 = n), r > e.y1 && (e.y1 = r);
}
function wb(e, t) {
	t.x < e.x0 && (e.x0 = t.x), t.y < e.y0 && (e.y0 = t.y), t.x > e.x1 && (e.x1 = t.x), t.y > e.y1 && (e.y1 = t.y);
}
function Tb(e, t) {
	let n = {
		x0: 1 / 0,
		y0: 1 / 0,
		x1: -1 / 0,
		y1: -1 / 0
	};
	for (let t of e) t.outline && (Cb(n, t.box), t.label && Cb(n, t.label));
	for (let e of t) {
		for (let t of e.points) wb(n, t);
		e.label && Cb(n, e.label);
	}
	let r = n.x0 > n.x1, i = r ? 0 : n.x0, a = r ? 0 : n.y0, o = r ? 0 : n.x1, s = r ? 0 : n.y1, { margin: c } = G;
	return {
		x: i - c,
		y: a - c,
		width: o - i + 2 * c,
		height: s - a + 2 * c
	};
}
const K = {
	Block: 16,
	IdBlock: 17,
	Columns: 18,
	SpaceBlock: 19,
	Default: 20,
	LinkStyle: 21,
	Interpolate: 22,
	ClassDef: 23,
	DefaultClassDefId: 24,
	ClassDefId: 25,
	ClassDefStyleOpts: 26,
	Class: 27,
	ClassEntityIds: 28,
	StyleClass: 29,
	Style: 30,
	StyleEntityIds: 31,
	StyleDefinitionData: 32,
	AccTitle: 33,
	AccTitleValue: 34,
	AccDescr: 35,
	AccDescrValue: 36,
	AccDescrMultiline: 37,
	AccDescrMultilineValue: 38,
	AccDescrMultilineEnd: 39,
	End: 40,
	NodeDStart: 41,
	NodeDEnd: 42,
	BlockArrowStart: 43,
	ArrowDirStart: 44,
	Dir: 45,
	BlockArrowEnd: 46,
	NodeId: 47,
	Eof: 48,
	StringStart: 49,
	Str: 50,
	StringEnd: 51,
	MdStringStart: 52,
	MdStr: 53,
	MdStringEnd: 54,
	Link: 55,
	StartLink: 56,
	LinkLabel: 57,
	Size: 58
};
K.Block, K.IdBlock, K.Columns, K.SpaceBlock, K.Default, K.LinkStyle, K.Interpolate, K.ClassDef, K.DefaultClassDefId, K.ClassDefId, K.ClassDefStyleOpts, K.Class, K.ClassEntityIds, K.StyleClass, K.Style, K.StyleEntityIds, K.StyleDefinitionData, K.AccTitle, K.AccTitleValue, K.AccDescr, K.AccDescrValue, K.AccDescrMultilineValue, K.End, K.NodeDStart, K.NodeDEnd, K.BlockArrowStart, K.Dir, K.BlockArrowEnd, K.NodeId, K.Eof, K.Str, K.MdStr, K.Link, K.StartLink, K.LinkLabel, K.Size, O.Error;
const q = {
	INITIAL: 0,
	string: 1,
	md_string: 2,
	NODE: 3,
	BLOCK_ARROW: 4,
	ARROW_DIR: 5,
	LLABEL: 6,
	CLASSDEF: 7,
	CLASSDEFID: 8,
	CLASS: 9,
	CLASS_STYLE: 10,
	STYLE_STMNT: 11,
	STYLE_DEFINITION: 12,
	acc_title: 13,
	acc_descr: 14,
	acc_descr_multiline: 15
}, Eb = Object.keys(q), e8 = `space`, t8 = `accTitle`, n8 = `accDescr`, r8 = et([1, ` 	
\v\f\r`], [2, ` 	
\v\f\r([-){}<>:=`], [4, `-()>{[<`], [8, `csdliae`]), i8 = (e) => e <= 127 ? !!(r8[e] & 1) : p(e), a8 = (e) => e <= 127 ? !!(r8[e] & 2) : p(e), o8 = {
	[q.CLASSDEFID]: [K.ClassDefStyleOpts, !1],
	[q.CLASS_STYLE]: [K.StyleClass, !1],
	[q.STYLE_DEFINITION]: [K.StyleDefinitionData, !1],
	[q.acc_title]: [K.AccTitleValue, !1],
	[q.acc_descr]: [K.AccDescrValue, !1],
	[q.acc_descr_multiline]: [K.AccDescrMultilineValue, !0]
};
function s8(e, t) {
	switch (e) {
		case K.Columns: {
			let e = 7;
			for (; e < t.length && p(t.charCodeAt(e));) e++;
			let n = t.slice(e);
			return n === `auto` ? `-1` : n;
		}
		case K.SpaceBlock: return t === e8 ? `1` : t.slice(6);
		case K.Size: return t.slice(1);
		case K.Dir: {
			if (t.charCodeAt(0) !== 44) return t;
			let e = 1;
			for (; e < t.length && p(t.charCodeAt(e));) e++;
			return t.slice(e);
		}
		case K.BlockArrowEnd: return `]>`;
		default: return t;
	}
}
const c8 = {
	charsPerToken: 3,
	crlf: `fold`,
	dropSpace: !0
};
function l8(e, t, n, r, i = !1) {
	let a = new u8(e, t, n, c8, i).run(r);
	return {
		tokens: a,
		text: (t) => {
			let r = a.kind[t] ?? 0;
			return r === K.BlockArrowEnd ? `]>` : s8(r, at(e, a.start[t] ?? 0, a.end[t] ?? 0, n));
		}
	};
}
var u8 = class extends he {
	skipDelimiters;
	spaceFrom = -1;
	spaceTo = -1;
	dotFrom = -1;
	dotTo = -1;
	wordFrom = -1;
	wordTo = -1;
	constructor(e, t, n, r, i) {
		super(e, t, n, r), this.skipDelimiters = i;
	}
	prepare(e, { mask: t }) {
		if (!t || !e.includes(`"`)) return e;
		let n = [], r = 0;
		for (let i = e.indexOf(`"`); i !== -1; i = e.indexOf(`"`, i + 1)) (t[this.source(i)] ?? 0) & 1 && (n.push(e.slice(r, i), `'`), r = i + 1);
		return n.push(e.slice(r)), n.join(``);
	}
	run(e) {
		return this.loop(e, Eb), this.atEnd(), this.skipDelimiters || this.trivia(this.src.length + 1), this.w.finish(this.src);
	}
	atEnd() {
		let { len: e, state: t } = this;
		if (t === q.INITIAL) this.emit(K.Eof, e, e);
		else if (t === q.string) this.emit(K.Str, e, e);
		else {
			let n = o8[t];
			n && this.emit(n[0], e, e);
		}
	}
	beginSkipped(e, t, n) {
		this.skipDelimiters ? (this.p = t, this.stack.push(this.state), this.state = n) : this.begin(e, t, n);
	}
	popSkipped(e, t) {
		this.skipDelimiters ? (this.p = t, this.state = this.stack.pop() ?? 0) : this.pop(e, t);
	}
	swap(e, t, n) {
		this.emit(e, this.p, t), this.state = n;
	}
	error() {
		this.emit(O.Error, this.p, nt(this.text, this.p));
	}
	spaces(e) {
		if (e >= this.spaceFrom && e <= this.spaceTo) return this.spaceTo;
		let { text: t, n } = this, r = e;
		for (; r < n && i8(t.charCodeAt(r));) r++;
		return this.spaceFrom = e, this.spaceTo = r, r;
	}
	dots(e) {
		if (e >= this.dotFrom && e <= this.dotTo) return this.dotTo;
		let t = e;
		for (; this.text.charCodeAt(t) === 46;) t++;
		return this.dotFrom = e, this.dotTo = t, t;
	}
	word(e) {
		if (e >= this.wordFrom && e <= this.wordTo) return this.wordTo;
		let t = e;
		for (; m(this.text.charCodeAt(t));) t++;
		return this.wordFrom = e, this.wordTo = t, t;
	}
	digits(e) {
		let t = e;
		for (; d(this.text.charCodeAt(t));) t++;
		return t;
	}
	find(e, t) {
		let n = this.text.indexOf(e, t);
		return n === -1 ? this.n : n;
	}
	exact(e, t) {
		return this.text.startsWith(e, t);
	}
	keyword(e, t) {
		return this.exact(e, t) && !m(this.text.charCodeAt(t + e.length));
	}
	keywordBlanks(e) {
		let { p: t } = this;
		if (!this.exact(e, t)) return -1;
		let n = this.spaces(t + e.length);
		return n > t + e.length ? n : -1;
	}
	step(e) {
		switch (this.state) {
			case q.INITIAL:
				this.initial(e);
				return;
			case q.string:
				this.string(e);
				return;
			case q.md_string:
				this.mdString(e);
				return;
			case q.NODE:
				this.node(e);
				return;
			case q.BLOCK_ARROW:
				this.blockArrow(e);
				return;
			case q.ARROW_DIR:
				this.arrowDir(e);
				return;
			case q.LLABEL:
				this.linkLabel(e);
				return;
			case q.CLASSDEF:
				this.classDefId();
				return;
			case q.CLASS:
				this.entityIds(K.ClassEntityIds, q.CLASS_STYLE);
				return;
			case q.STYLE_STMNT:
				this.entityIds(K.StyleEntityIds, q.STYLE_DEFINITION);
				return;
			default: this.rest(e);
		}
	}
	initial(e) {
		if (e === 98 && this.keywords()) return;
		let { p: t } = this;
		if (i8(e)) return this.skipSpaces(t + 1);
		if (e === 34) return void this.quote(e);
		let n = e <= 127 ? r8[e] : 0;
		if (!(n & 8 && this.statements(e)) && !(n & 4 && this.startOpener(e, t))) {
			if (!(n & 2)) return this.nodeId(t);
			this.initialPunctuation(e, t);
		}
	}
	skipSpaces(e) {
		let { text: t, n } = this, r = e;
		for (; r < n && i8(t.charCodeAt(r));) r++;
		this.p = r;
	}
	startOpener(e, t) {
		let { text: n } = this, r = n.charCodeAt(t + 1);
		if (e === 60) return r === 91 && (this.begin(K.BlockArrowStart, t + 2, q.BLOCK_ARROW), !0);
		let i = m8(e, r, n.charCodeAt(t + 2));
		return i !== 0 && (this.begin(K.NodeDStart, t + i, q.NODE), !0);
	}
	nodeId(e) {
		let { text: t, n } = this, r = e + 1;
		for (; r < n && !a8(t.charCodeAt(r));) r++;
		this.emit(K.NodeId, e, r);
	}
	initialPunctuation(e, t) {
		this.link(!0) || e === 58 && this.sizeToken(t) || this.error();
	}
	sizeToken(e) {
		let t = this.digits(e + 1);
		return t <= e + 1 ? !1 : (this.emit(K.Size, e, t), !0);
	}
	keywords() {
		let { p: e } = this;
		if (!this.exact(`block`, e)) return !1;
		let t = e + 5;
		if (this.keyword(`block-beta`, e)) this.emit(K.Block, e, e + 10);
		else if (this.text.charCodeAt(t) === 58) this.emit(K.IdBlock, e, t + 1);
		else if (!m(this.text.charCodeAt(t))) this.emit(K.Block, e, t);
		else return !1;
		return !0;
	}
	statements(e) {
		let { p: t } = this;
		switch (e) {
			case 99: return this.columns() || this.statement(`classDef`, K.ClassDef, q.CLASSDEF) || this.statement(`class`, K.Class, q.CLASS);
			case 115: return this.space() || this.statement(`style`, K.Style, q.STYLE_STMNT);
			case 100: return this.keywordToken(`default`, K.Default);
			case 108: return this.keywordToken(`linkStyle`, K.LinkStyle);
			case 105: return this.keywordToken(`interpolate`, K.Interpolate);
			case 97: return this.accessibility();
			case 101: return this.keyword(`end`, t) ? (this.emit(K.End, t, this.spaces(t + 3)), !0) : !1;
			default: return !1;
		}
	}
	columns() {
		let { p: e } = this, t = this.keywordBlanks(`columns`);
		if (t < 0) return !1;
		if (this.keyword(`auto`, t)) return this.emit(K.Columns, e, t + 4), !0;
		let n = this.digits(t);
		return n !== t && (this.emit(K.Columns, e, n), !0);
	}
	space() {
		let { p: e } = this;
		if (!this.exact(e8, e)) return !1;
		if (this.exact(`space:`, e)) {
			let t = e + 6, n = this.digits(t);
			if (n > t) return this.emit(K.SpaceBlock, e, n), !0;
		}
		return this.keywordToken(e8, K.SpaceBlock);
	}
	statement(e, t, n) {
		let r = this.keywordBlanks(e);
		return r < 0 ? !1 : (this.begin(t, r, n), !0);
	}
	accessibility() {
		let { text: e, p: t } = this, n = this.exact(t8, t);
		if (!n && !this.exact(n8, t)) return !1;
		let r = this.spaces(t + (n ? t8 : n8).length), i = e.charCodeAt(r);
		return i === 58 ? (this.begin(n ? K.AccTitle : K.AccDescr, this.spaces(r + 1), n ? q.acc_title : q.acc_descr), !0) : n || i !== 123 ? !1 : (this.beginSkipped(K.AccDescrMultiline, this.spaces(r + 1), q.acc_descr_multiline), !0);
	}
	keywordToken(e, t) {
		return this.keyword(e, this.p) ? (this.emit(t, this.p, this.p + e.length), !0) : !1;
	}
	spacesAfter(e) {
		return i8(this.text.charCodeAt(e)) ? this.spaces(e) : e;
	}
	startLink(e) {
		let { text: t } = this, n = t.charCodeAt(e), r = t.charCodeAt(e + 1);
		return n === 45 && (r === 45 || r === 46) || n === 61 && r === 61 ? (this.begin(K.StartLink, this.spacesAfter(e + 2), q.LLABEL), !0) : !1;
	}
	link(e) {
		let { text: t, p: n } = this, r = e ? n : this.spacesAfter(n), i = t.charCodeAt(r), a = i === 120 || i === 111 || i === 60 ? r + 1 : r, o = this.linkEnd(a);
		if (o > 0) {
			let t = this.spacesAfter(o);
			return e ? this.emit(K.Link, n, t) : this.pop(K.Link, t), !0;
		}
		return e && this.startLink(a);
	}
	dashOrEqualsEnd(e, t) {
		let { text: n } = this, r = e + 1;
		for (; n.charCodeAt(r) === t;) r++;
		return r - e < 2 ? -1 : d8(n.charCodeAt(r), t) ? r + 1 : r - e >= 3 ? r : -1;
	}
	linkEnd(e) {
		let { text: t } = this, n = t.charCodeAt(e);
		if (n === 45 || n === 61) {
			let t = this.dashOrEqualsEnd(e, n);
			if (t > 0) return t;
			if (n === 61) return -1;
		}
		let r = n === 45 ? e + 1 : e;
		if (t.charCodeAt(r) !== 46) return -1;
		let i = this.dots(r);
		return t.charCodeAt(i) === 45 ? d8(t.charCodeAt(i + 1), 62) ? i + 2 : i + 1 : -1;
	}
	string(e) {
		e === 34 ? this.popSkipped(K.StringEnd, this.p + 1) : this.emit(K.Str, this.p, this.find(`"`, this.p));
	}
	mdString(e) {
		let { text: t, p: n } = this;
		if (e !== 96 && e !== 34) {
			let e = n + 1;
			for (; e < this.n && t.charCodeAt(e) !== 96 && t.charCodeAt(e) !== 34;) e++;
			this.emit(K.MdStr, n, e);
		} else e === 96 && t.charCodeAt(n + 1) === 34 ? this.popSkipped(K.MdStringEnd, n + 2) : this.error();
	}
	node(e) {
		let { text: t, p: n } = this, r = g8(e, t.charCodeAt(n + 1), t.charCodeAt(n + 2));
		r > 0 ? this.pop(K.NodeDEnd, n + r) : this.quote(e) || this.error();
	}
	quote(e, t = K.StringStart) {
		if (e !== 34) return !1;
		let { p: n } = this;
		return this.text.charCodeAt(n + 1) === 96 ? this.beginSkipped(K.MdStringStart, n + 2, q.md_string) : t === K.StringStart ? this.beginSkipped(K.StringStart, n + 1, q.string) : this.begin(t, n + 1, q.string), !0;
	}
	blockArrow(e) {
		if (this.quote(e)) return;
		let { text: t, p: n } = this;
		if (e === 93 && t.charCodeAt(n + 1) === 62) {
			let e = this.spaces(n + 2);
			if (t.charCodeAt(e) === 40) {
				this.beginSkipped(K.ArrowDirStart, e + 1, q.ARROW_DIR);
				return;
			}
		}
		this.error();
	}
	dirLen(e) {
		switch (this.text.charCodeAt(e)) {
			case 114: return this.exact(`right`, e) ? 5 : 0;
			case 108: return this.exact(`left`, e) ? 4 : 0;
			case 120:
			case 121: return 1;
			case 117: return this.exact(`up`, e) ? 2 : 0;
			case 100: return this.exact(`down`, e) ? 4 : 0;
			default: return 0;
		}
	}
	arrowDir(e) {
		let { p: t } = this, n = this.spaces(e === 44 ? t + 1 : t), r = this.dirLen(n);
		r > 0 ? this.emit(K.Dir, t, this.spaces(n + r)) : e === 41 ? (this.pop(K.BlockArrowEnd, this.spaces(t + 1)), this.state = this.stack.pop() ?? q.INITIAL) : this.error();
	}
	linkLabel(e) {
		!this.quote(e, K.LinkLabel) && !this.link(!1) && this.error();
	}
	classDefId() {
		let { p: e } = this, t = this.keywordBlanks(`DEFAULT`);
		if (t > 0) {
			this.swap(K.DefaultClassDefId, t, q.CLASSDEFID);
			return;
		}
		let n = this.word(e), r = n > e ? this.spaces(n) : n;
		r > n ? this.swap(K.ClassDefId, r, q.CLASSDEFID) : this.error();
	}
	entityIds(e, t) {
		let { text: n, p: r } = this, i = this.word(r);
		if (i === r) this.error();
		else {
			for (; n.charCodeAt(i) === 44;) {
				let e = this.spaces(i + 1), t = this.word(e);
				if (t === e) break;
				i = t;
			}
			this.swap(e, i, t);
		}
	}
	rest(e) {
		let t = o8[this.state];
		if (!t) throw Error(`block lexer: no rule for start condition ${this.state}`);
		let [n, r] = t;
		r ? e === 125 ? this.popSkipped(K.AccDescrMultilineEnd, this.p + 1) : this.emit(n, this.p, this.find(`}`, this.p)) : this.pop(n, this.find(`
`, this.p));
	}
};
const d8 = (e, t) => e === t || e === 120 || e === 111 || e === 62;
function f8(e, t) {
	return e === 40 ? t === 40 ? 3 : 2 : e === 45 || e === 91 ? 2 : 1;
}
function p8(e) {
	return e === 91 || e === 124 || e === 40 || e === 92 || e === 47 ? 2 : 1;
}
function m8(e, t, n) {
	switch (e) {
		case 45: return t === 41 ? 2 : 0;
		case 40: return f8(t, n);
		case 41:
		case 123: return t === e ? 2 : 1;
		case 62: return 1;
		case 91: return p8(t);
		default: return 0;
	}
}
function h8(e, t, n) {
	return t === e ? n === e ? 3 : 2 : (e === 40 ? t === 45 : t === 93) ? 2 : 1;
}
function g8(e, t, n) {
	switch (e) {
		case 40:
		case 41: return h8(e, t, n);
		case 125: return t === 125 ? 2 : 1;
		case 45: return t === 41 ? 2 : 0;
		case 93: return t === 93 || t === 41 || t === 62 ? 2 : 1;
		case 92:
		case 47: return t === 93 ? 2 : 0;
		default: return 0;
	}
}
const _8 = {
	"[": `]`,
	"(": `)`,
	"((": `))`,
	"(((": `)))`,
	"([": `])`,
	"[[": `]]`,
	"[(": `)]`,
	"[/": `/]`,
	"[\\": `\\]`,
	"{": `}`,
	"{{": `}}`,
	">": `]`,
	")": `(`,
	"))": `((`,
	"-)": `(-`,
	"(-": `-)`,
	"[|": `]`
}, v8 = ["`block-beta` or `block`"], y8 = [
	"a block such as `a` or `a[\"text\"]`",
	"a composite `block:id … end`",
	"`columns` or `space`",
	"`classDef`, `class` or `style`"
], b8 = [...y8.slice(0, 3), "`end`"], x8 = ["a block such as `b` or `b[\"text\"]`"], S8 = ["a quoted text such as `\"text\"`"], C8 = ["a direction: `right`, `left`, `up`, `down`, `x` or `y`"], w8 = [...C8, "`)`"], T8 = ["a quoted edge label, as in `a -- \"text\" --> b`"], E8 = ["the rest of the edge, such as `-->`"], ex = [`a class name`], tx = [`the class's styles`], nx = [`the styles`], rx = ["block ids such as `a` or `a, b`"], ix = ["the composite's id, as in `block:id`"], ax = (e) => [`\`${_8[e] ?? `]`}\``], ox = `the end of the text`, sx = "`end`";
function cx(e) {
	let t = /^[^\n\r\u2028\u2029]*/.exec(e)?.[0] ?? ``, n = t.length > 24 ? t.slice(0, 24) : t;
	return n.length < e.length ? `\`${n}…\`` : `\`${e}\``;
}
const lx = (e, t) => `${e.slice(0, -1)}; ${t}.`;
function ux(e) {
	switch (e) {
		case K.NodeDStart:
		case K.BlockArrowStart: return "a shape goes right after a block id, as in `a[\"text\"]`";
		case K.Size: return "a span such as `:2` goes right after the first block of a statement or of a composite header";
		case K.Link:
		case K.StartLink:
		case K.LinkLabel: return "an edge goes between two blocks, as in `a --> b`";
		case K.Str:
		case K.MdStr: return "a quoted text goes inside a shape, as in `a[\"text\"]`";
		case K.AccTitle:
		case K.AccTitleValue:
		case K.AccDescr:
		case K.AccDescrValue:
		case K.AccDescrMultilineValue: return "block diagrams have no `accTitle` or `accDescr`";
		case K.Default:
		case K.LinkStyle:
		case K.Interpolate: return `this word is reserved and starts no statement`;
	}
}
const dx = {
	code: `UNCLOSED_STRING`,
	what: `string`,
	open: `"`,
	close: `"`
}, fx = {
	code: `UNCLOSED_STRING`,
	what: `string`,
	open: "\"`",
	close: "`\""
}, px = {
	code: `UNCLOSED_SHAPE`,
	what: `block arrow`,
	open: `<[`,
	close: `]>(…)`
}, mx = (e) => ({
	code: `UNCLOSED_SHAPE`,
	what: `shape`,
	open: e,
	close: _8[e] ?? `]`
}), hx = ({ what: e, open: t, close: n }) => `Unclosed ${e}: the \`${t}\` has no closing \`${n}\`. Add \`${n}\` after its text.`, gx = (e) => `Unfinished edge: the \`${e}\` takes a quoted label and a closing link, as in \`a -- "text" --> b\`.`, _x = (e) => `Composites nest more than ${e} deep, the limit. The limit is set by the page or app that renders the diagram.`;
function vx(e) {
	let t = e.length === 1;
	return `\`style\` names ${t ? `a block` : `blocks`} the diagram does not have: ${l(e.map((e) => `\`${e}\``))}. Declare ${t ? `it` : `them`}, or check the spelling.`;
}
const yx = (e) => `\`${e}\` is styled here`, bx = (e, t) => `A span is at most ${e} columns and a \`space\` at most ${t} cells; larger ones are cut to that.`, xx = {
	"[]": `square`,
	"()": `round`,
	"(())": `circle`,
	">]": `rect_left_inv_arrow`,
	"{}": `diamond`,
	"{{}}": `hexagon`,
	"([])": `stadium`,
	"[[]]": `subroutine`,
	"[()]": `cylinder`,
	"((()))": `doublecircle`,
	"[//]": `lean_right`,
	"[\\\\]": `lean_left`,
	"[/\\]": `trapezoid`,
	"[\\/]": `inv_trapezoid`,
	"<[]>": `block_arrow`
}, Sx = (e) => (e !== void 0 && Object.hasOwn(xx, e) ? xx[e] : void 0) ?? `na`, Cx = {
	arrowTypeStart: `arrow_open`,
	arrowTypeEnd: `arrow_point`,
	thickness: `normal`,
	pattern: `solid`
};
function wx(e, t, n) {
	let r = 0;
	for (let i = t; i < n - 1; i++) {
		let t = e.charCodeAt(i), n = e.charCodeAt(i + 1);
		t === 61 && n === 61 ? r |= 1 : t === 46 && n === 45 && (r |= 2);
	}
	return r;
}
function Tx(e) {
	var t, n;
	let r = 0, i = e.length;
	for (; r < i && p(e.charCodeAt(r));) r++;
	for (; i > r && p(e.charCodeAt(i - 1));) i--;
	if (function(e, t, n) {
		return n - t === 3 && e.charCodeAt(t) === 45 && e.charCodeAt(t + 1) === 45 && e.charCodeAt(t + 2) === 62;
	}(e, r, i)) return Cx;
	let a = wx(e, r, i);
	return {
		arrowTypeStart: r < i ? (t = e.charCodeAt(r)) === 60 ? `arrow_point` : t === 120 ? `arrow_cross` : t === 111 ? `arrow_circle` : `arrow_open` : `arrow_open`,
		arrowTypeEnd: r < i ? (n = e.charCodeAt(i - 1)) === 62 ? `arrow_point` : n === 120 ? `arrow_cross` : n === 111 ? `arrow_circle` : `` : ``,
		thickness: a & 1 ? `thick` : `normal`,
		pattern: a & 2 ? `dotted` : `solid`
	};
}
function Ex(e) {
	let t = [], n = [];
	for (let r of e.split(`,`)) {
		let e = r.indexOf(`;`), i = (e === -1 ? r : r.slice(0, e) + r.slice(e + 1)).trim();
		r.includes(`color`) && n.push(i.replace(`fill`, `bgFill`).replace(`color`, `fill`)), t.push(i);
	}
	return {
		styles: t,
		textStyles: n
	};
}
const e5 = St(`${ce}${se}`), t5 = (e) => e === 37 || e === 62 || e === 64 || e === 35;
function n5(e) {
	return e >= 32 && e < 127 ? t5(e) : e < 32 ? e !== 9 && e !== 10 && e !== 13 : e === 127 || e >= 55296 && e <= 57343 || e >= 65534;
}
function r5(e) {
	for (let t = 0; t < e.length; t++) if (n5(e.charCodeAt(t))) return !0;
	return !1;
}
function i5(e) {
	return r5(e) ? e5(e) : e;
}
const a5 = 1e3, o5 = 1e5;
function s5(e) {
	let t = Array(e.length);
	for (let n = 0; n < e.length; n++) t[n] = e[n].trim();
	return t;
}
var c5 = class {
	st;
	limits;
	trimEnd;
	top = [];
	byId = /* @__PURE__ */ new Map();
	pendingClasses = /* @__PURE__ */ new Map();
	classDefs = /* @__PURE__ */ new Map();
	styles = [];
	edges = [];
	sizeInvalid = [];
	truncated = [];
	columns = -1;
	generated = 0;
	nextColor = 0;
	nodes = 0;
	constructor(e, t, n) {
		this.st = e, this.limits = t, this.trimEnd = n;
	}
	get(e) {
		return this.byId.get(e);
	}
	has(e) {
		return this.byId.has(e);
	}
	nextId() {
		return `id-${++this.generated}`;
	}
	span(e, t, n) {
		return e === 0 ? (this.sizeInvalid.push({
			start: t,
			end: n
		}), 1) : e > 1e3 ? (this.truncated.push({
			start: t,
			end: n
		}), a5) : e;
	}
	mergeMention(e, t, n) {
		let r = n.label === void 0 || n.label === `` ? n.name : n.label;
		this.merge(e, t, r, n.markdown);
	}
	createMention(e, t, n, r, i) {
		let a = n.label === void 0 || n.label === `` ? n.name : n.label, o = {
			ast: e,
			id: n.name,
			type: t,
			label: a,
			span: r ?? 1,
			classes: this.takeClasses(n.name),
			styles: [],
			children: []
		};
		return n.directions && (o.directions = s5(n.directions)), n.markdown && (o.markdown = !0), this.register(o, i, n.start, n.end);
	}
	mergeComposite(e, t) {
		return this.merge(e, `composite`, t.label ?? ``, t.markdown), e.colorIndex ??= this.nextColor++, e;
	}
	createComposite(e, t, n, r) {
		let i = {
			ast: e,
			id: t.name,
			type: `composite`,
			label: t.label ?? ``,
			span: n ?? 1,
			classes: this.takeClasses(t.name),
			styles: [],
			children: [],
			colorIndex: this.nextColor++
		};
		return t.directions && (i.directions = s5(t.directions)), t.markdown && (i.markdown = !0), this.register(i, r, t.start, t.end);
	}
	anonymous(e, t, n, r, i) {
		let a = {
			ast: e,
			id: t,
			type: `composite`,
			label: ``,
			span: 1,
			classes: this.takeClasses(t),
			styles: [],
			children: [],
			colorIndex: this.nextColor++,
			anonymous: !0
		};
		return this.register(a, n, r, i);
	}
	space(e, t, n, r, i, a) {
		let o = n;
		o > 1e5 && (this.truncated.push({
			start: i,
			end: a
		}), o = o5);
		let s = {
			ast: e,
			id: t,
			type: `space`,
			label: ``,
			span: 1,
			classes: this.takeClasses(t),
			styles: [],
			children: [],
			cells: o
		};
		this.register(s, r, i, a);
	}
	merge(e, t, n, r) {
		t !== `na` && (e.type = t), n !== e.id && (e.label = n, r ? e.markdown = !0 : e.markdown &&= void 0);
	}
	takeClasses(e) {
		if (this.pendingClasses.size === 0) return [];
		let t = this.pendingClasses.get(e);
		return t ? (this.pendingClasses.delete(e), t) : [];
	}
	register(e, t, n, r) {
		return t.push(e), this.byId.set(e.id, e), ++this.nodes > this.limits.maxNodes && o(this.st.diagnostics, `maxNodes`, this.nodes, this.limits.maxNodes, `blocks`, {
			start: n,
			end: this.trimEnd ? this.trimEnd(n, r) : r
		}), e;
	}
	edge(e, t, n, r, i) {
		let a = Tx(i.link), s = {
			ast: e,
			id: `${t}-${n}-${r}`,
			start: n,
			end: r,
			label: i.label ?? ``,
			arrowTypeStart: a.arrowTypeStart,
			arrowTypeEnd: a.arrowTypeEnd,
			thickness: a.thickness,
			pattern: a.pattern
		};
		i.markdown && (s.markdown = !0), this.edges.push(s), this.edges.length > this.limits.maxEdges && o(this.st.diagnostics, `maxEdges`, this.edges.length, this.limits.maxEdges, `edges`, {
			start: i.start,
			end: this.trimEnd ? this.trimEnd(i.start, i.end) : i.end
		});
	}
	setColumns(e, t, n, r, i) {
		let a = e;
		a === 0 && (this.sizeInvalid.push({
			start: t,
			end: n
		}), a = -1), r ? r.columns = a : i && (this.columns = a);
	}
	classDef(e, t) {
		let n = Ex(t), r = this.classDefs.get(e);
		r ? (r.styles.push(...n.styles), r.textStyles.push(...n.textStyles)) : this.classDefs.set(e, {
			id: e,
			styles: n.styles,
			textStyles: n.textStyles
		});
	}
	addClass(e, t) {
		let n = this.byId.get(e);
		if (n) n.classes.push(t);
		else {
			let n = this.pendingClasses.get(e);
			n ? n.push(t) : this.pendingClasses.set(e, [t]);
		}
	}
	classes(e, t) {
		for (let n of e) this.addClass(n.name, t);
	}
	style(e, t) {
		this.styles.push({
			targets: e,
			styles: t
		});
	}
	finish() {
		this.styles.length > 0 && this.applyStyles(), this.sizeInvalid.length > 0 && this.warnOnce(`BLOCK_SIZE_INVALID`, this.sizeInvalid, "`columns 0` reads as `columns auto` and a span `:0` as `:1`, as mermaid@12 could not draw them."), this.truncated.length > 0 && this.warnOnce(`BLOCK_TRUNCATED`, this.truncated, bx(a5, o5));
	}
	applyStyles() {
		let e, t;
		for (let { targets: n, styles: r } of this.styles) {
			let i = r === `` ? void 0 : r.split(`,`);
			for (let r of n) {
				let n = this.byId.get(r.name);
				n ? i !== void 0 && (n.styles = i) : ((e ??= []).push(r), (t ??= /* @__PURE__ */ new Set()).add(r.name));
			}
		}
		if (e && e.length > 0) {
			let [n, ...r] = e, i = r.map((e) => ({
				message: yx(e.name),
				range: e.range
			}));
			this.st.diagnostics.warning(`BLOCK_STYLE_UNKNOWN`, vx([...t]), n.range, i.length > 0 ? { related: i } : void 0);
		}
	}
	warnOnce(e, t, n) {
		let [r, ...i] = t;
		if (!r) return;
		let a = i.map((e) => ({
			message: `also here`,
			range: e
		}));
		this.st.diagnostics.warning(e, n, r, a.length > 0 ? { related: a } : void 0);
	}
	model(e) {
		return {
			blocks: this.top,
			columns: this.columns,
			edges: this.edges,
			classDefs: [...this.classDefs.values()],
			warnings: e
		};
	}
};
const l5 = [
	K.NodeId,
	K.Columns,
	K.SpaceBlock,
	K.IdBlock,
	K.Block,
	K.ClassDef,
	K.Class,
	K.Style
], u5 = [...l5, K.End], d5 = [K.NodeDStart, K.BlockArrowStart], f5 = [K.Size], p5 = [K.Link, K.StartLink], m5 = [K.Str, K.MdStr], h5 = [K.LinkLabel, K.MdStr], g5 = [K.Dir], _5 = [K.Dir, K.BlockArrowEnd], v5 = A(K.NodeDStart, K.NodeDEnd, K.BlockArrowStart, K.ArrowDirStart, K.BlockArrowEnd, K.Link, K.StartLink, K.LinkLabel, K.StringStart, K.StringEnd, K.MdStringStart, K.MdStringEnd, K.IdBlock), y5 = A(O.Comment, O.Directive, O.Space, K.StringStart, K.StringEnd, K.MdStringStart, K.MdStringEnd, K.ArrowDirStart, K.AccDescrMultiline, K.AccDescrMultilineEnd), b5 = A(K.NodeId, K.Columns, K.SpaceBlock, K.IdBlock, K.Block, K.ClassDef, K.Class, K.Style, K.End, K.Eof), x5 = A(O.Error, O.Comment, O.Directive, O.Space, K.Str, K.MdStr, K.Dir, K.StringStart, K.StringEnd, K.MdStringStart, K.MdStringEnd, K.ArrowDirStart, K.LinkLabel);
var S5 = class {
	src;
	pre;
	view;
	st;
	lean;
	astIds;
	keepTokens;
	skippedDelimiters;
	tokens;
	kinds;
	starts;
	ends;
	last;
	hasSkipped;
	pos;
	curKind;
	probe;
	probeTarget;
	maxDepth;
	builder;
	blockMentions = /* @__PURE__ */ new Map();
	classDefMentions = /* @__PURE__ */ new Map();
	edgeCounts = /* @__PURE__ */ new Map();
	plainLo = 0;
	plainHi = 0;
	nextHole = 0;
	nextCr = -2;
	nextHash = -2;
	insideFrom;
	constructor(e, n) {
		this.src = e;
		let r = n.lean === !0, i = `astIds` in n ? n.astIds : void 0, a = `keepTokens` in n && n.keepTokens === !0, o = `probe` in n ? n.probe : void 0;
		this.st = new ue({
			lean: r,
			astIds: i
		}), this.lean = this.st.lean, this.astIds = this.st.astIds, this.keepTokens = a;
		let { pre: s, probe: c } = So(e, {
			preprocessed: n.preprocessed,
			probe: o
		}, this.st, v5);
		this.pre = s, this.probe = c;
		let l = this.view = fo(e, s), u = this.lean && !c && !a;
		this.skippedDelimiters = u;
		let d = this.tokens = l8(e, s.bodyStart, l, c, u).tokens;
		this.kinds = d.kind, this.starts = d.start, this.ends = d.end, this.last = d.length - 1, this.hasSkipped = !u || l.holes.length > 0, this.pos = this.firstSignificant(), this.curKind = this.kinds[this.pos] ?? O.EOF, this.probeTarget = this.initProbe(c, d), this.maxDepth = n.maxDepth ?? t.maxDepth, this.builder = new c5(this.st, {
			maxNodes: n.maxNodes ?? t.maxNodes,
			maxEdges: n.maxEdges ?? t.maxEdges
		}, this.lean ? (e, t) => this.trimEnd(e, t) : void 0);
	}
	firstSignificant() {
		let e = 0;
		if (this.hasSkipped) for (; e < this.last && y5[this.kinds[e]] === 1;) e++;
		return e;
	}
	initProbe(e, t) {
		return e === void 0 ? -1 : (e.trivia(t), e.targetIn(t, 0, y5));
	}
	tested(e) {
		this.probe !== void 0 && this.pos === this.probeTarget && this.probe.tested(e, this.starts[this.pos] ?? 0);
	}
	next() {
		let e = this.pos, t = e + 1, { kinds: n, last: r } = this;
		if (this.hasSkipped) for (; t < r && y5[n[t]] === 1;) t++;
		return this.pos = t < r ? t : r, this.curKind = n[this.pos] ?? O.EOF, e;
	}
	advancePlain(e) {
		let { src: t, view: n } = this, r = n.holes, i = this.nextHole;
		for (; i < r.length && r[i].end <= e;) i++;
		this.nextHole = i;
		let a = i < r.length ? r[i].start : t.length;
		a <= e ? (this.plainLo = e, this.plainHi = e) : (this.nextCr !== -1 && this.nextCr < e && (this.nextCr = t.indexOf(`\r`, e)), this.nextCr !== -1 && this.nextCr < a && (a = this.nextCr), this.nextHash !== -1 && this.nextHash < e && (this.nextHash = t.indexOf(`#`, e)), this.nextHash !== -1 && this.nextHash < a && (a = this.nextHash), this.plainLo = e, this.plainHi = a);
	}
	raw(e = this.pos) {
		let t = this.kinds[e] ?? 0;
		if (t === K.BlockArrowEnd) return `]>`;
		let n = this.starts[e] ?? 0, r = this.ends[e] ?? 0, i;
		return this.view.mask ? i = at(this.src, n, r, this.view) : (n >= this.plainHi && this.advancePlain(n), i = n >= this.plainLo && r <= this.plainHi ? this.src.slice(n, r) : at(this.src, n, r, this.view)), t === K.Columns || t === K.SpaceBlock || t === K.Size || t === K.Dir ? s8(t, i) : i;
	}
	range(e) {
		return {
			start: this.starts[e] ?? 0,
			end: this.ends[e] ?? 0
		};
	}
	curRange() {
		return {
			start: this.starts[this.pos] ?? 0,
			end: this.ends[this.pos] ?? 0
		};
	}
	sourceOf(e, t) {
		let n = this.range(e);
		return {
			range: n,
			exact: this.src.slice(n.start, n.end) === t
		};
	}
	static rangeIn(e, t, n) {
		return e.exact ? {
			start: e.range.start + t,
			end: e.range.start + t + n
		} : e.range;
	}
	tightEnd(e) {
		return this.trimEnd(this.starts[e] ?? 0, this.ends[e] ?? 0);
	}
	trimEnd(e, t) {
		let n = t, { src: r } = this, i = this.view.holes.length > 0;
		for (; n > e;) {
			if (p(r.charCodeAt(n - 1))) {
				n--;
				continue;
			}
			if (!i) break;
			let e = this.holeAt(n - 1);
			if (!e || e.kind === `drop`) break;
			n = e.start;
		}
		return n;
	}
	holeAt(e) {
		let t = this.view.holes[gt(this.view, e)];
		return t && t.start <= e ? t : void 0;
	}
	static trimmed(e) {
		let t = e.trim();
		return [t, t === `` ? 0 : e.indexOf(t)];
	}
	nextBlockMention(e, t) {
		let n = (this.blockMentions.get(e) ?? 1) + 1;
		return this.blockMentions.set(e, n), `${t}@${n}`;
	}
	nextClassDefId(e) {
		let t = (this.classDefMentions.get(e) ?? 0) + 1;
		this.classDefMentions.set(e, t);
		let n = `classDef:${i5(e)}`;
		return {
			id: t === 1 ? n : `${n}@${t}`,
			n: t
		};
	}
	countEdge(e, t) {
		let n = this.edgeCounts.get(e);
		if (n === void 0) return this.edgeCounts.set(e, t), 1;
		if (typeof n == `string`) {
			let r = /* @__PURE__ */ new Map();
			return n === t ? (r.set(t, 2), this.edgeCounts.set(e, r), 2) : (r.set(n, 1), r.set(t, 1), this.edgeCounts.set(e, r), 1);
		}
		let r = (n.get(t) ?? 0) + 1;
		return n.set(t, r), r;
	}
	found(e) {
		let t = this.kinds[e] ?? O.EOF;
		if (t === O.EOF || t === K.Eof) return ox;
		let n = this.src.slice(this.starts[e] ?? 0, this.ends[e] ?? 0), r = n.trim();
		return r === `` ? /[\n\r\u2028\u2029]/.test(n) ? `a line break` : `blanks` : cx(r);
	}
	fail(e, t) {
		this.endedInside(this.pos) && this.endsOpen(e);
		let n = this.st.diagnostics.unexpected(`UNEXPECTED`, this.curRange(), e, this.found(this.pos));
		throw t && (n.message = lx(n.message, t)), k;
	}
	endedInside(e) {
		if (this.insideFrom === void 0) {
			let { kinds: e } = this, t = this.last;
			for (; t > 0 && x5[e[t - 1] ?? 0] === 1;) t--;
			this.insideFrom = t;
		}
		return e >= this.insideFrom;
	}
	reportOpener(e, t, n) {
		if (t === K.NodeDStart && this.unclosed(e, mx(this.tokenText(e, n)), n), t === K.BlockArrowStart && this.unclosed(e, px, n), t === K.StartLink) {
			let t = {
				start: e.start[n] ?? 0,
				end: e.end[n] ?? 0
			}, r = gx(this.tokenText(e, n).trim());
			throw this.st.diagnostics.error(`UNCLOSED_LABEL`, r, t, ht(this.src)), k;
		}
	}
	endsOpen(e) {
		let t = this.skippedDelimiters ? l8(this.src, this.pre.bodyStart, this.view, void 0, !1).tokens : this.tokens, n = t.kind, r = 0;
		for (let e = t.length - 2; e >= 0; e--) {
			let i = n[e] ?? 0, a = this.checkOpenString(t, i, e, r);
			if (a !== void 0) r = a;
			else if (this.reportOpener(t, i, e), !x5[i]) break;
		}
		let i = {
			start: this.src.length,
			end: this.src.length
		};
		throw this.st.diagnostics.unexpected(`UNEXPECTED`, i, e, ox), k;
	}
	checkOpenString(e, t, n, r) {
		if (t === K.StringEnd || t === K.MdStringEnd) return r + 1;
		if (t === K.StringStart || t === K.MdStringStart || t === K.LinkLabel) return r === 0 && this.unclosed(e, t === K.MdStringStart ? fx : dx, n), r - 1;
	}
	tokenText(e, t) {
		return e === this.tokens ? this.raw(t) : s8(e.kind[t] ?? 0, at(this.src, e.start[t] ?? 0, e.end[t] ?? 0, this.view));
	}
	unclosed(e, t, n) {
		let r = {
			start: e.start[n] ?? 0,
			end: e.end[n] ?? 0
		};
		throw this.st.diagnostics.error(t.code, hx(t), r, ht(this.src)), k;
	}
	recover(e) {
		let { src: t } = this;
		this.probe?.freeze();
		let n = /[\n\r\u2028\u2029]/g;
		n.lastIndex = e;
		let r = n.exec(t)?.index ?? t.length;
		for (; this.curKind !== O.EOF;) {
			if (this.curKind === K.Eof || (this.starts[this.pos] ?? 0) > r && b5[this.curKind] === 1) return;
			this.next();
		}
	}
	recoverEndsOpen() {
		let e = this.starts[this.pos] ?? 0;
		try {
			this.endsOpen(y8);
		} catch (t) {
			if (t !== k) throw t;
			this.recover(Math.max(e, this.lastError()));
		}
	}
	lastError() {
		let e = this.st.diagnostics.list;
		for (let t = e.length - 1; t >= 0; t--) {
			let n = e[t];
			if (n?.severity === `error`) return n.range.start;
		}
		return 0;
	}
};
function C5(e, t = {}) {
	return new w5(e, t).parse();
}
var w5 = class e extends S5 {
	doc = [];
	frames;
	topFrame;
	depthReported = !1;
	sawEof = !1;
	constructor(e, t) {
		super(e, t);
		let n = {
			block: void 0,
			into: this.builder.top,
			ast: this.doc,
			node: void 0,
			span: void 0,
			openerStart: -1,
			openerEnd: -1,
			statements: 0
		};
		this.frames = [n], this.topFrame = n;
	}
	parse() {
		this.start(), this.document(), this.builder.finish();
		let { st: e, pre: t, src: n } = this;
		e.diagnostics.list.length > 1 && e.diagnostics.list.sort((e, t) => e.range.start - t.range.start);
		let r = e.diagnostics.list.length === 0 ? [] : ci(e), i = this.builder.model(r);
		return this.lean ? e.leanResult(i) : br(e, i, {
			start: t.bodyStart,
			end: n.length,
			children: this.doc
		}, this.tokens, this.keepTokens ? { keepTokens: !0 } : {}, this.probe);
	}
	start() {
		if (this.tested(K.Block), this.curKind === K.Block) {
			this.lean || this.st.statement(`header`, this.curRange()), this.next();
			return;
		}
		let e = this.starts[this.pos] ?? 0;
		try {
			this.fail(v8, "a block diagram starts with `block-beta` or `block`");
		} catch (t) {
			if (t !== k) throw t;
			this.recover(Math.max(e, this.lastError()));
		}
	}
	document() {
		for (;;) {
			this.tested(this.frames.length > 1 && this.topFrame.statements > 0 ? u5 : l5);
			let e = this.curKind;
			if (e === O.EOF) {
				!this.sawEof && !this.st.diagnostics.hasErrors && this.recoverEndsOpen();
				return;
			}
			e === K.Eof ? (this.sawEof = !0, this.atEnd(), this.next()) : e === K.End ? this.close() : (this.topFrame.statements++, this.runStatement());
		}
	}
	runStatement() {
		let e = this.starts[this.pos] ?? 0;
		try {
			this.statement();
		} catch (t) {
			if (t !== k) throw t;
			this.recover(Math.max(e, this.lastError()));
		}
	}
	failEmptyDiagram(e) {
		try {
			this.fail(y8, `write at least one block in the diagram`);
		} catch (t) {
			if (t !== k) throw t;
			this.recover(Math.max(e, this.lastError()));
		}
	}
	closeUnclosed(e, t) {
		let n = e.openerStart >= 0 ? {
			start: e.openerStart,
			end: e.openerEnd
		} : this.curRange();
		this.st.diagnostics.error(`UNCLOSED_BLOCK`, "Unclosed composite: the `block` has no `end`. Add `end` after its last statement.", n, ht(this.src)), this.lean || (e.span && this.st.endStatement(e.span, t), e.node && (e.node.range = {
			start: e.node.range.start,
			end: t
		}));
	}
	atEnd() {
		let { frames: e } = this, t = this.starts[this.pos] ?? 0;
		for (e.length === 1 && e[0]?.statements === 0 && this.failEmptyDiagram(t); e.length > 1;) {
			let n = e.pop();
			this.topFrame = e[e.length - 1], this.closeUnclosed(n, t);
		}
	}
	close() {
		let { frames: e } = this, t = this.next(), n = this.topFrame;
		if (e.length === 1) {
			let e = this.st.diagnostics.unexpected(`UNEXPECTED`, this.range(t), y8, sx);
			e.message = lx(e.message, "an `end` closes a `block`, and none is open");
		} else {
			if (n.statements === 0) {
				let e = this.st.diagnostics.unexpected(`UNEXPECTED`, this.range(t), y8, sx);
				e.message = lx(e.message, `a composite holds at least one statement: write at least one block in it`);
			}
			if (e.pop(), this.topFrame = e[e.length - 1], !this.lean) {
				let e = this.tightEnd(t);
				n.span && this.st.endStatement(n.span, e), n.node && (n.node.range = {
					start: n.node.range.start,
					end: e
				});
			}
		}
	}
	statement() {
		switch (this.curKind) {
			case K.NodeId:
				this.nodeStatement();
				return;
			case K.Columns:
				this.columnsStatement();
				return;
			case K.SpaceBlock:
				this.spaceStatement();
				return;
			case K.IdBlock:
				this.composite(!0);
				return;
			case K.Block:
				this.composite(!1);
				return;
			case K.ClassDef:
				this.classDef();
				return;
			case K.Class:
				this.classStatement();
				return;
			case K.Style:
				this.styleStatement();
				return;
			default: this.fail(this.frames.length > 1 ? b8 : y8, ux(this.curKind));
		}
	}
	nodeStatement() {
		let e = this.topFrame, t = this.chain();
		if (this.applyChain(t, e), t.failed) throw k;
	}
	chain() {
		let e = this.nodeId(), t = {
			first: e,
			spanValue: void 0,
			spanStart: 0,
			spanEnd: 0,
			links: void 0,
			failed: !1
		};
		try {
			if (this.withShape(e), this.tested(f5), this.curKind === K.Size) {
				let n = this.next(), r = this.ends[n] ?? 0;
				t.spanValue = parseInt(this.raw(n), 10), t.spanStart = this.starts[n] ?? 0, t.spanEnd = r, e.end = r;
			}
			for (; this.tested(p5), this.curKind === K.Link || this.curKind === K.StartLink;) {
				let e = this.link();
				this.tested(K.NodeId), this.curKind !== K.NodeId && this.fail(x8);
				let n = this.nodeId();
				(t.links ??= []).push([e, n]), this.withShape(n);
			}
		} catch (e) {
			if (e !== k) throw e;
			t.failed = !0;
		}
		return t;
	}
	nodeId() {
		let e = this.next();
		return {
			name: this.raw(e),
			nameAt: e,
			start: this.starts[e] ?? 0,
			end: this.ends[e] ?? 0,
			typeStr: void 0,
			label: void 0,
			markdown: void 0,
			directions: void 0
		};
	}
	withShape(e) {
		this.tested(d5), this.curKind === K.NodeDStart ? this.readShape(e) : this.curKind === K.BlockArrowStart && this.readBlockArrow(e);
	}
	readLabelToken() {
		this.tested(m5);
		let e = this.curKind;
		return e !== K.Str && e !== K.MdStr && this.fail(S8, "a label is written in quotes, as in `a[\"text\"]`"), this.next();
	}
	readShape(e) {
		let t = this.raw(this.next()), n = this.readLabelToken();
		this.tested(K.NodeDEnd), this.curKind !== K.NodeDEnd && this.fail(ax(t));
		let r = this.next();
		this.kinds[n] === K.MdStr && (e.markdown = !0), e.label = this.raw(n), e.typeStr = t + this.raw(r), e.end = this.ends[r] ?? 0;
	}
	readBlockArrow(e) {
		this.next();
		let t = this.readLabelToken();
		this.tested(g5), this.curKind !== K.Dir && this.fail(C8);
		let n = [];
		for (; n.push(this.raw(this.next())), this.tested(_5), this.curKind === K.Dir;);
		this.curKind !== K.BlockArrowEnd && this.fail(w8);
		let r = this.next();
		this.kinds[t] === K.MdStr && (e.markdown = !0), e.label = this.raw(t), e.typeStr = `<[]>`, e.directions = n, e.end = this.lean ? this.ends[r] ?? 0 : this.tightEnd(r);
	}
	link() {
		let e = this.next(), t = this.starts[e] ?? 0;
		if (this.kinds[e] === K.Link) return {
			link: this.raw(e),
			label: void 0,
			markdown: void 0,
			start: t,
			end: this.lean ? this.ends[e] ?? 0 : this.tightEnd(e)
		};
		this.tested(h5);
		let n = this.curKind === K.MdStr || void 0;
		n || (this.curKind !== K.LinkLabel && this.fail(T8), this.next(), this.tested(K.Str), this.curKind !== K.Str && this.fail(T8));
		let r = this.raw(this.next());
		this.tested(K.Link), this.curKind !== K.Link && this.fail(E8);
		let i = this.next();
		return {
			link: this.raw(i),
			label: r,
			markdown: n,
			start: t,
			end: this.lean ? this.ends[i] ?? 0 : this.tightEnd(i)
		};
	}
	applyChain(e, t) {
		let { first: n, spanValue: r, links: i } = e, a = r === void 0 ? void 0 : this.builder.span(r, e.spanStart, e.spanEnd);
		this.mention(n, t, i === void 0 ? a : void 0, r), i !== void 0 && this.links(n, i, t);
	}
	links(e, t, n) {
		let r = e;
		for (let [e, i] of t) this.edge(r.name, i.name, e, n), this.mention(i, n, void 0, void 0), r = i;
	}
	recordBlockMention(e, t, n) {
		let r = this.range(t);
		return this.st.symbol(e, `block`, r, n ? `ref` : `def`), {
			id: n ? this.nextBlockMention(e, n.ast) : `block:${i5(e)}`,
			nameRange: r
		};
	}
	mention(e, t, n, r) {
		let { name: i } = e, a = this.builder.get(i), o = Sx(e.typeStr);
		if (this.lean) {
			if (a) this.builder.mergeMention(a, o, e);
			else {
				let r = this.astIds ? `block:${i5(i)}` : ``;
				this.builder.createMention(r, o, e, n, t.into);
			}
			return;
		}
		let { id: s, nameRange: c } = this.recordBlockMention(i, e.nameAt, a), l = {
			id: s,
			type: `Block`,
			range: {
				start: e.start,
				end: e.end
			},
			name: i,
			nameRange: c
		};
		e.typeStr !== void 0 && (l.shape = e.typeStr), e.label !== void 0 && (l.label = e.label), r !== void 0 && (l.span = r), e.directions && (l.directions = e.directions), t.ast.push(l), a ? this.builder.mergeMention(a, o, e) : this.builder.createMention(s, o, e, n, t.into);
	}
	edge(e, t, n, r) {
		let i = this.countEdge(e, t), a;
		if (this.astIds) {
			let n = `edge:${i5(e)}->${i5(t)}`;
			a = i === 1 ? n : `${n}@${i}`;
		} else a = ``;
		if (!this.lean) {
			let i = {
				id: a,
				type: `Edge`,
				range: {
					start: n.start,
					end: n.end
				},
				start: e,
				end: t,
				link: n.link.trim()
			};
			n.label !== void 0 && (i.label = n.label), r.ast.push(i);
		}
		this.builder.edge(a, i, e, t, n);
	}
	columnsStatement() {
		let e = this.next(), t = this.starts[e] ?? 0, n = this.ends[e] ?? 0, r = parseInt(this.raw(e), 10), i = this.topFrame;
		this.lean || i.ast.push({
			id: this.st.ids.statement(`columns`),
			type: `Columns`,
			range: {
				start: t,
				end: n
			},
			columns: r
		}), this.builder.setColumns(r, t, n, i.block, this.frames.length === 1);
	}
	spaceStatement() {
		let e = this.next(), t = this.builder.nextId(), n = this.astIds ? `block:${t}` : ``, r = parseInt(this.raw(e), 10), i = this.starts[e] ?? 0, a = this.ends[e] ?? 0;
		this.lean || this.topFrame.ast.push({
			id: n,
			type: `Space`,
			range: {
				start: i,
				end: a
			},
			cells: r
		}), this.builder.space(n, t, r, this.topFrame.into, i, a);
	}
	composite(e) {
		let t = this.topFrame, n = this.next(), r = this.starts[n] ?? 0, i = this.ends[n] ?? 0, a = this.lean ? void 0 : this.st.beginStatement(`composite`, r);
		if (!e) {
			let e = this.builder.nextId(), n = this.astIds ? `block:${e}` : ``, o;
			this.lean || (o = {
				id: n,
				type: `Composite`,
				range: {
					start: r,
					end: i
				},
				children: []
			}, t.ast.push(o));
			let s = this.builder.anonymous(n, e, t.into, r, i);
			this.open({
				block: s,
				into: s.children,
				ast: o ? o.children : t.ast,
				node: o,
				span: a,
				openerStart: r,
				openerEnd: i,
				statements: 0
			});
			return;
		}
		this.tested(K.NodeId), this.curKind !== K.NodeId && (this.open({
			block: void 0,
			into: t.into,
			ast: t.ast,
			node: void 0,
			span: a,
			openerStart: r,
			openerEnd: i,
			statements: 1
		}), this.fail(ix));
		let o = this.chain();
		if (this.header(o, t, r, i, a), o.failed) throw k;
	}
	headerNode(e, t, n) {
		let { first: r } = e, { id: i, nameRange: a } = this.recordBlockMention(r.name, r.nameAt, t), o = {
			id: i,
			type: `Composite`,
			range: {
				start: n,
				end: r.end
			},
			name: r.name,
			nameRange: a,
			children: []
		};
		return r.typeStr !== void 0 && (o.shape = r.typeStr), r.label !== void 0 && (o.label = r.label), e.spanValue !== void 0 && (o.span = e.spanValue), o;
	}
	header(e, t, n, r, i) {
		let { first: a, links: o } = e, s = this.builder.get(a.name), c = e.spanValue !== void 0 && !s ? this.builder.span(e.spanValue, e.spanStart, e.spanEnd) : void 0, l = this.lean ? void 0 : this.headerNode(e, s, n), u;
		l && t.ast.push(l), u = l ? l.id : !s && this.astIds ? `block:${i5(a.name)}` : ``;
		let d = s ? this.builder.mergeComposite(s, a) : this.builder.createComposite(u, a, o === void 0 ? c : void 0, t.into);
		o !== void 0 && this.links(a, o, t), this.open({
			block: d,
			into: d.children,
			ast: l ? l.children : t.ast,
			node: l,
			span: i,
			openerStart: n,
			openerEnd: r,
			statements: 0
		});
	}
	open(e) {
		if (this.frames.push(e), this.topFrame = e, this.frames.length - 1 > this.maxDepth && !this.depthReported) {
			this.depthReported = !0;
			let t = _x(this.maxDepth), r = e.openerStart >= 0 ? {
				start: e.openerStart,
				end: e.openerEnd
			} : this.curRange();
			this.st.diagnostics.error(n.maxDepth, t, r);
		}
	}
	classDef() {
		let t = this.next();
		this.tested(K.ClassDefId), this.curKind === K.DefaultClassDefId && this.fail(ex, "block diagrams have no `DEFAULT` class: use another name"), this.curKind !== K.ClassDefId && this.fail(ex);
		let n = this.next(), r = this.raw(n);
		this.tested(K.ClassDefStyleOpts), this.curKind !== K.ClassDefStyleOpts && this.fail(tx);
		let i = this.next(), a = this.raw(i).trim();
		if (this.lean) {
			this.builder.classDef(r.trim(), a);
			return;
		}
		let [o, s] = e.trimmed(r), c = e.rangeIn(this.sourceOf(n, r), s, o.length), { id: l, n: u } = this.nextClassDefId(o);
		this.st.symbol(o, `class`, c, u === 1 ? `def` : `ref`);
		let d = {
			start: this.starts[t] ?? 0,
			end: this.ends[i] ?? 0
		};
		this.topFrame.ast.push({
			id: l,
			type: `ClassDef`,
			range: d,
			name: o,
			nameRange: c,
			css: a
		}), this.builder.classDef(o, a);
	}
	targets(t) {
		let n = this.raw(t), r = this.sourceOf(t, n), i = [], a = 0;
		for (let t of n.split(`,`)) {
			let [n, o] = e.trimmed(t);
			n !== `` && i.push({
				name: n,
				range: e.rangeIn(r, a + o, n.length)
			}), a += t.length + 1;
		}
		return i;
	}
	classStatement() {
		let t = this.next();
		this.tested(K.ClassEntityIds), this.curKind !== K.ClassEntityIds && this.fail(rx);
		let n = this.next();
		this.tested(K.StyleClass), this.curKind !== K.StyleClass && this.fail(ex);
		let r = this.next(), i = this.raw(r), a = i.trim();
		if (this.lean) {
			for (let e of this.raw(n).split(`,`)) {
				let t = e.trim();
				t !== `` && this.builder.addClass(t, a);
			}
			return;
		}
		let o = this.targets(n), s = {
			start: this.starts[t] ?? 0,
			end: this.ends[r] ?? 0
		}, c = this.st.ids.statement(`class`);
		this.topFrame.ast.push({
			id: c,
			type: `Class`,
			range: s,
			targets: o,
			className: a
		});
		for (let e of o) this.st.symbol(e.name, `block`, e.range, `ref`);
		let l = this.sourceOf(r, i);
		for (let t of i.matchAll(/\S+/g)) this.st.symbol(t[0], `class`, e.rangeIn(l, t.index, t[0].length), `ref`);
		this.builder.classes(o, a);
	}
	styleStatement() {
		let e = this.next();
		this.tested(K.StyleEntityIds), this.curKind !== K.StyleEntityIds && this.fail(rx);
		let t = this.next();
		this.tested(K.StyleDefinitionData), this.curKind !== K.StyleDefinitionData && this.fail(nx);
		let n = this.next(), r = this.raw(n).trim(), i = this.targets(t);
		if (!this.lean) {
			let t = {
				start: this.starts[e] ?? 0,
				end: this.ends[n] ?? 0
			}, a = this.st.ids.statement(`style`);
			this.topFrame.ast.push({
				id: a,
				type: `Style`,
				range: t,
				targets: i,
				styles: r
			});
			for (let e of i) this.st.symbol(e.name, `block`, e.range, `ref`);
		}
		this.builder.style(i, r);
	}
};
const T5 = `label-container`, E5 = (e) => ({
	stroke: e.stroke,
	"stroke-width": e[`stroke-width`]
});
function e7(e) {
	let t = e.length, n = Array(t * 2);
	for (let r = 0; r < t; r++) {
		let t = e[r];
		n[r * 2] = t.x, n[r * 2 + 1] = t.y;
	}
	return n;
}
function t7(e) {
	let t = e.width / 2, n = Math.min(e.ry, e.height / 2);
	return {
		left: -t,
		right: t,
		top: -e.height / 2 + n,
		bottom: e.height / 2 - n,
		rx: t,
		ry: n
	};
}
function n7(e, t, n, r, i) {
	if (i && t.r && t.r > 0) {
		ft(e, `node`, e7(t.points), t.r, {
			class: n,
			...r
		});
		return;
	}
	let a = {
		class: n,
		points: e7(t.points),
		...r
	};
	i ? e.outline(`node`, `polygon`, a) : e.leaf(`polygon`, a);
}
function r7(e, t, n, r, i) {
	switch (t.kind) {
		case `rect`: {
			let a = {
				class: n,
				x: -t.width / 2,
				y: -t.height / 2,
				width: t.width,
				height: t.height,
				rx: t.rx > 0 ? t.rx : void 0,
				...r
			};
			i ? e.outline(`node`, `rect`, a) : e.leaf(`rect`, a);
			return;
		}
		case `polygon`:
			n7(e, t, n, r, i);
			return;
		case `ellipse`: {
			let a = {
				class: n,
				r: t.rx,
				...r
			};
			i ? e.outline(`node`, `circle`, a) : e.leaf(`circle`, a);
			return;
		}
		case `cylinder`: {
			let a = {
				class: n,
				d: ct(e, t7(t)),
				...r
			};
			i ? e.outline(`node`, `path`, a) : e.leaf(`path`, a);
		}
	}
}
function i7(e, t, n) {
	if (t.kind !== `cylinder`) {
		r7(e, t, T5, n, !0);
		return;
	}
	let r = t7(t);
	e.outline(`node`, `path`, {
		class: T5,
		d: ct(e, r),
		...n
	}), e.outline(`divider`, `path`, {
		d: lt(e, r),
		stroke: n.stroke,
		"stroke-width": n[`stroke-width`],
		fill: `none`
	});
}
function a7(e, t, n, r, i) {
	t === `composite` ? r7(e, n, `basic cluster composite label-container`, r, !1) : t === `block-arrow` ? r7(e, n, `label-container block-arrow`, r, !1) : t === `cyl` ? i7(e, n, r) : (r7(e, n, T5, r, !0), t === `fr-rect` && n.kind === `rect` ? yt(e, n.width, n.height, E5(r)) : t === `dbl-circ` && n.kind === `ellipse` && un(e, Math.max(0, n.rx - i), E5(r)));
}
const o7 = {
	thickEdge: 3.5,
	dottedEdge: `2`,
	compositeFillOpacity: .5,
	compositeStrokeOpacity: .2
}, s7 = (e) => e === `arrow_point` || e === `arrow_circle` || e === `arrow_cross`;
function c7(e, t) {
	let n = t.x - e.x, r = t.y - e.y, i = Math.hypot(n, r);
	return i > 0 ? {
		x: n / i,
		y: r / i
	} : {
		x: 0,
		y: 1
	};
}
function l7(e, t, n, r, i, a) {
	let o = t.points, s = o[0], c = o[o.length - 1];
	if (t.kind === `loop` && o.length === 4) {
		let t = o[1], l = o[2], u = c7(s, t), d = c7(l, c);
		return {
			d: e.path().moveTo(s.x + u.x * n, s.y + u.y * n).curveTo(t.x + u.x * n, t.y + u.y * n, l.x + d.x * -r, l.y + d.y * -r, c.x + d.x * -r, c.y + d.y * -r).done(),
			start: i ? {
				x: s.x,
				y: s.y,
				dx: -u.x,
				dy: -u.y
			} : void 0,
			end: a ? {
				x: c.x,
				y: c.y,
				dx: d.x,
				dy: d.y
			} : void 0
		};
	}
	let l = c.x - s.x, u = c.y - s.y, d = Math.hypot(l, u), f = d > 0 ? l / d : 0, p = d > 0 ? u / d : 1, m = n + r, h = m > d ? d / m : 1;
	return {
		d: e.path().moveTo(s.x + n * h * f, s.y + n * h * p).lineTo(c.x + f * (-r * h), c.y + p * (-r * h)).done(),
		start: i ? {
			x: s.x,
			y: s.y,
			dx: -f,
			dy: -p
		} : void 0,
		end: a ? {
			x: c.x,
			y: c.y,
			dx: f,
			dy: p
		} : void 0
	};
}
const u7 = (e) => e.thickness === `normal` && e.pattern === `solid` ? `edge-thickness-normal edge-pattern-solid flowchart-link` : `edge-thickness-${e.thickness} edge-pattern-${e.pattern} flowchart-link`;
function d7(e, t, n) {
	let { heads: r } = t, i = s7(n.arrowTypeStart), a = s7(n.arrowTypeEnd), o = l7(e, n, i ? ri(n.arrowTypeStart, r) : 0, a ? ri(n.arrowTypeEnd, r) : 0, i, a), s = n.pattern === `dotted`;
	e.plainEdge({
		class: u7(n),
		"data-id": n.id,
		"data-ast": n.ast,
		d: o.d,
		fill: `none`,
		stroke: t.line,
		"stroke-width": n.thickness === `thick` ? t.thickWidth : t.width,
		"stroke-dasharray": s ? o7.dottedEdge : void 0,
		"stroke-linecap": s ? `butt` : `round`
	}), o.start && ti(e, n.arrowTypeStart, o.start, t.head, r), o.end && ti(e, n.arrowTypeEnd, o.end, t.head, r);
}
function f7(e, t, n, r) {
	let i = {
		x: r.x + r.width / 2,
		y: r.y + r.height / 2
	};
	mt(e, r.text, i, n.id, {
		fill: t.labelFill,
		stroke: t.line,
		text: t.labelText,
		patch: ie.builder.labelPatch
	});
}
function p7(e, t, n, r) {
	let i = e.font(), a = e.length(`fontSize`), o = {
		fill: e.color(`mainBkg`),
		stroke: e.outline(`nodeBorder`),
		strokeWidth: e.length(`strokeWidth`),
		text: e.color(`nodeTextColor`),
		shadow: e.value(`dropShadow`) === `none` ? void 0 : e.filter(`dropShadow`),
		ringGap: r.hasDoubleCircle ? e.number(`doubleCircleGap`) : 0
	}, s = r.hasEdges ? {
		line: e.color(`lineColor`),
		width: o.strokeWidth,
		thickWidth: o7.thickEdge,
		head: { fill: e.color(`arrowheadColor`) },
		heads: mr(e),
		labelFill: r.hasEdgeLabel ? e.color(`blockEdgeLabelBackground`) : void 0,
		labelText: r.hasEdgeLabel ? { fill: e.color(`blockEdgeLabelColor`) } : void 0
	} : void 0, c = r.hasComposite ? on(e, `slot`) : void 0, l = r.hasComposite && c?.(0) === void 0 ? function(e) {
		if (e.value(`blockCompositeClusterPaint`) === `true`) return {
			fill: e.color(`clusterBkg`),
			fillOpacity: o7.compositeFillOpacity,
			stroke: e.outline(`clusterBorder`),
			strokeOpacity: e.gradient() ? void 0 : o7.compositeStrokeOpacity
		};
	}(e) : void 0;
	return {
		font: i,
		fontSize: a,
		node: o,
		edge: s,
		defaultOutline: {
			fill: o.fill,
			stroke: o.stroke,
			"stroke-width": o.strokeWidth,
			filter: o.shadow
		},
		compositeOutline: l ? {
			fill: l.fill,
			"fill-opacity": l.fillOpacity,
			stroke: l.stroke,
			"stroke-opacity": l.strokeOpacity,
			"stroke-width": o.strokeWidth,
			filter: o.shadow
		} : void 0,
		defaultLabel: { fill: o.text },
		slotOf: (e) => e === void 0 || !c ? void 0 : c(e),
		composite: l,
		styleOf: Ce(t, n)
	};
}
function m7(e) {
	let t = !1, n = !1;
	for (let r of e.blocks) r.shape === `composite` ? t = !0 : r.shape === `dbl-circ` && (n = !0);
	let r = !1;
	for (let t of e.edges) if (t.label) {
		r = !0;
		break;
	}
	return {
		hasComposite: t,
		hasDoubleCircle: n,
		hasEdges: e.edges.length > 0,
		hasEdgeLabel: r
	};
}
function h7(e, t, n, r) {
	let i = m7(t), a = p7(n.theme, e, n.warn, i), o = {
		w: r,
		ctx: n,
		layout: t,
		paint: a
	}, s = g7(e);
	_7(o), r.open(`g`, { class: `block` });
	for (let e of t.blocks) {
		let t = s.get(e.id);
		t && b7(o, e, t);
	}
	if (a.edge) {
		for (let e of t.edges) d7(r, a.edge, e);
		if (i.hasEdgeLabel) for (let e of t.edges) e.label && f7(r, a.edge, e, e.label);
	}
	r.close(), r.close();
}
function g7(e) {
	let t = /* @__PURE__ */ new Map(), n = [];
	for (let r of e.blocks) t.has(r.id) || t.set(r.id, r), r.children.length > 0 && n.push(r);
	for (; n.length > 0;) {
		let e = n.pop();
		for (let r of e.children) t.has(r.id) || t.set(r.id, r), r.children.length > 0 && n.push(r);
	}
	return t;
}
function _7({ w: e, ctx: t, layout: n, paint: r }) {
	an(e, t, {
		name: `block`,
		viewBox: n.bounds,
		maxWidth: t.config.block?.useMaxWidth !== !1,
		attrs: {
			"font-family": r.font,
			"font-size": r.fontSize
		}
	});
}
function v7(e) {
	if (e.classes.length === 0) return `node default flowchart-label`;
	let t = `node`, n = !1;
	for (let r of e.classes) for (let e of r.split(/\s+/)) {
		let r = e.replace(/[^\w-]/g, ``);
		r && (t += ` ` + r, n = !0);
	}
	return t + (n ? `` : ` default`) + ` flowchart-label`;
}
function y7(e, t, n, r) {
	if (n) return {
		fill: n.fill ?? e.node.fill,
		stroke: n.stroke
	};
	if (r && e.composite) {
		let { fill: n, fillOpacity: r, stroke: i, strokeOpacity: a } = e.composite;
		return {
			fill: n,
			"fill-opacity": t?.fill === void 0 ? r : void 0,
			stroke: i,
			"stroke-opacity": t?.stroke === void 0 ? a : void 0
		};
	}
	return {
		fill: e.node.fill,
		stroke: e.node.stroke
	};
}
function b7({ w: e, ctx: t, paint: n }, r, i) {
	let { shape: a, outline: o } = r;
	if (a === `space` || !o) return;
	let s = n.styleOf(i), c = a === `composite`, l = c ? n.slotOf(r.colorIndex) : void 0;
	if (e.open(`g`, {
		class: v7(i),
		"data-id": r.id,
		"data-ast": r.ast,
		"data-color-id": l?.id,
		transform: C(r.centre.x, r.centre.y)
	}), a7(e, a, o, function(e, t, n, r) {
		return !t && !n ? r ? e.compositeOutline ?? e.defaultOutline : e.defaultOutline : {
			...y7(e, t?.shape, n, r),
			"stroke-width": e.node.strokeWidth,
			filter: e.node.shadow,
			...t?.shape
		};
	}(n, s, l, c), n.node.ringGap), r.label) {
		let i = s?.shape.fill, a = !s || i === void 0 && function(e) {
			for (let t in e) return !1;
			return !0;
		}(s.text) ? n.defaultLabel : {
			fill: i && t.theme.ink(i) || n.node.text,
			...s.text
		};
		x7(e, r.label, r, a);
	}
	e.close();
}
function x7(e, t, n, r) {
	e.open(`g`, {
		class: `label`,
		"data-id": n.id
	}), e.label(t.text, t.x + t.width / 2 - n.centre.x, t.y + t.height / 2 - n.centre.y, r), e.close();
}
const S7 = {
	vars: function(e) {
		let t = e.split(` `), n = {};
		for (let e = 0; e < t.length; e += 4) {
			let r = t[e + 1], i = t[e + 2], a = t[e + 3];
			n[t[e]] = a === `-` ? {
				alias: r,
				kind: i
			} : {
				alias: r,
				kind: i,
				nested: a
			};
		}
		return n;
	}(`blockCompositeClusterPaint bcp flag - blockEdgeLabelBackground beb color - blockEdgeLabelColor bel color -`),
	rules: { light: {
		blockEdgeLabelBackground: `edgeLabelBackground`,
		blockEdgeLabelColor: `contrast(blockEdgeLabelBackground, textColor, contrast(blockEdgeLabelBackground, #000000, #ffffff))`
	} },
	families: {
		classic: { tokens: { blockCompositeClusterPaint: !0 } },
		redux: { tokens: { blockCompositeClusterPaint: !1 } },
		indigo: { fallback: `redux` },
		neo: { fallback: `redux` }
	}
}, C7 = () => void 0, w7 = /^\s*block(-beta)?/, T7 = {
	id: `block`,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	configDefaults: _4,
	theme: S7,
	detector: (e) => w7.test(e),
	parse: function(e, t) {
		return C5(e, {
			preprocessed: t.preprocessed,
			lean: t.lean,
			astIds: t.astIds,
			...t.limits ? {
				maxNodes: t.limits.maxNodes,
				maxEdges: t.limits.maxEdges,
				maxDepth: t.limits.maxDepth
			} : {}
		});
	},
	labels: Se,
	layout: (e, t) => ub(e, t.units.id === `cell` ? {
		...t,
		warn: C7
	} : t),
	render: (e, t, n, r) => h7(e, t, n, r)
};
var E7 = e({
	block: () => T7,
	default: () => T7
});
const e9 = {
	useMaxWidth: !0,
	padding: 30,
	rowHeight: 32
}, J = {
	laneMinHeight: 70,
	lanePadding: 15,
	laneGap: 10,
	boxPadding: 10,
	boxOverlap: 90,
	boxMinWidth: 80,
	boxMaxWidth: 450,
	boxMinHeight: 80,
	boxMaxHeight: 750,
	contentStartX: 250,
	textWrap: 430,
	boxTextPadding: 10,
	laneLabelX: 30,
	laneLabelY: 30,
	headLength: 10,
	headWidth: 7,
	selfLoopDepth: 25,
	selfLoopWidth: 20,
	selfLoopInset: 10,
	underDrop: 25,
	underStep: 10,
	relationGap: 5,
	detourClearance: 10,
	detourStep: 8,
	detourRunStep: 3,
	detourRunMargin: 2,
	detourReach: 100
}, t9 = [2, 3], n9 = [1, 3], r9 = (e, [t, n]) => e * t / n, i9 = (e, t, n) => t === 0 ? r9(e, t9) : r9(e, t9) + r9(e, n9) * t / (n + 1);
function a9(e, t, n) {
	let r = e.x - t * J.headLength, i = e.y - n * J.headLength, a = J.headWidth / 2;
	return [
		{
			x: r - n * a,
			y: i + t * a
		},
		e,
		{
			x: r + n * a,
			y: i - t * a
		}
	];
}
function o9(e, t, n) {
	let r = [];
	for (let t of e) r.push(t, t.label);
	for (let e of t) r.push(e, e.name), e.data && r.push(e.data);
	for (let e of n) for (let t of [...e.points, ...e.head]) r.push({
		x: t.x,
		y: t.y,
		width: 0,
		height: 0
	});
	return r;
}
const s9 = `EVENTMODELING_CONFIG_INVALID`;
function c9(e, t) {
	let n = e9.padding, r = e?.padding;
	if (r === void 0) return { padding: n };
	let i = NaN;
	return typeof r == `number` ? i = r : typeof r == `string` && r.trim() !== `` && (i = Number(r)), i >= 0 && Number.isFinite(i * 4) ? { padding: i } : (t({
		code: s9,
		message: `Ignored eventmodeling.padding: ${JSON.stringify(r)} is not a number of 0 or more that keeps the diagram finite; using ${n}`,
		path: `eventmodeling.padding`
	}), { padding: n });
}
function l9(e) {
	let t = /* @__PURE__ */ new Map();
	for (let [n, r] of e.entries()) t.has(r.id) || t.set(r.id, n);
	return t;
}
const u9 = {
	trigger: [
		0,
		`UI/Automation`,
		`UI/A: `
	],
	state: [
		100,
		`Command/Read Model`,
		`C/RM: `
	],
	stream: [
		200,
		`Events`,
		`Stream: `
	]
}, d9 = {
	ui: `trigger`,
	pcr: `trigger`,
	cmd: `state`,
	rmo: `state`,
	evt: `stream`
};
function f9(e) {
	let { frames: t } = e, n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = [], a = /* @__PURE__ */ new Map();
	for (let t of e.dataBlocks) a.has(t.name) || a.set(t.name, t.data.text);
	let o = [];
	for (let [e, s] of t.entries()) {
		let t = d9[s.kind], c = s.name.split(`.`), l = c.length === 2 ? c[0] : void 0, u = l === void 0 ? t : `${t} ${l}`, d = n.get(u);
		if (!d) {
			let [e, i, a] = u9[t];
			if (l === void 0) d = {
				index: e,
				label: i,
				band: t
			};
			else {
				let n = r.get(t) ?? e + 1;
				r.set(t, n + 1), d = {
					index: n,
					label: a + l,
					band: t,
					namespace: l
				};
			}
			n.set(u, d);
		}
		i.push(d), o.push({
			frame: e,
			lane: d,
			name: c.length === 2 ? c[1] ?? `` : s.name,
			...p9(s, a)
		});
	}
	let s = [...n.values()].sort((e, t) => e.index - t.index), c = new Map(s.map((e, t) => [e, t]));
	return {
		lanes: s,
		boxes: o.map((e) => ({
			...e,
			lane: c.get(e.lane) ?? 0
		})),
		relations: m9(t, i)
	};
}
function p9(e, t) {
	let n = e.dataRef === void 0 ? void 0 : t.get(e.dataRef);
	return n === void 0 ? e.data ? { data: e.data.text } : {} : { data: n };
}
function m9(e, t) {
	let n = [], r = l9(e), i = [];
	for (let [a, o] of e.entries()) {
		if (i.push(a > 0 && t[a - 1] === t[a] ? i[a - 1] ?? 0 : a), o.sources.length > 0) {
			let t = /* @__PURE__ */ new Map();
			for (let [e, n] of o.sources.entries()) t.has(n) || t.set(n, o.sourceAstIds[e] ?? h9(n, o.id));
			let i = [...t.keys()].map((e) => r.get(e)).filter((e) => e !== void 0 && e <= a).sort((e, t) => e - t);
			for (let r of i) {
				let i = t.get(e[r]?.id ?? ``) ?? ``;
				n.push({
					source: r,
					target: a,
					inferred: !1,
					id: i,
					astId: i
				});
			}
			continue;
		}
		if (a === 0 || o.reset) continue;
		let s = a - 1, c = t[s] === t[a] ? (i[s] ?? 0) - 1 : s;
		c >= 0 && n.push({
			source: c,
			target: a,
			inferred: !0
		});
	}
	let a = new Set(n.flatMap((e) => e.id === void 0 ? [] : [e.id]));
	return n.map((t) => {
		if (t.id !== void 0) return {
			...t,
			id: t.id
		};
		let n = h9(e[t.source]?.id ?? ``, e[t.target]?.id ?? ``), r = n;
		for (let e = 2; a.has(r); e++) r = `${n}@${e}`;
		return a.add(r), {
			...t,
			id: r
		};
	});
}
function h9(e, t) {
	return `relation:${e}->${t}`;
}
function g9(e) {
	if (!e.includes(`	`)) return e;
	let t = ``;
	for (let n of e.split(``)) t += n === `	` ? ` `.repeat(4 - t.length % 4) : n;
	return t;
}
function _9(e) {
	let t = new pe();
	for (let n of e) t.add({
		x: n.x,
		y: n.y,
		width: 0,
		height: 0
	});
	return t.rect();
}
function v9(e, t, n, r, i = 0) {
	let a = {
		x0: n.x + r,
		y0: n.y + r,
		x1: n.x + n.width - r,
		y1: n.y + n.height - r
	}, o = fa(e, {
		x: t.x - e.x,
		y: t.y - e.y
	}, a);
	return o !== void 0 && o[1] - o[0] > i;
}
function y9([e, t], [n, r], i) {
	let a = t.x - e.x, o = t.y - e.y, s = Math.hypot(a, o);
	if (s <= i) return !1;
	let c = (t) => Math.abs(a * (t.y - e.y) - o * (t.x - e.x)) / s;
	if (c(n) > i || c(r) > i) return !1;
	let l = (t) => (a * (t.x - e.x) + o * (t.y - e.y)) / s, u = Math.max(0, Math.min(l(n), l(r)));
	return Math.min(s, Math.max(l(n), l(r))) - u > i;
}
function b9(e, t, n) {
	let r = n.map(() => []), i = n.map(() => [1 / 0, -1 / 0]);
	for (let [e, n] of t.entries()) {
		r[n.lane]?.push(e);
		let t = i[n.lane];
		t[0] = Math.min(t[0], n.y), t[1] = Math.max(t[1], n.y + n.height);
	}
	let a = /* @__PURE__ */ new Map();
	for (let t of e) t.route === `self` && a.set(t.source, _9(t.points));
	let o = {
		boxes: t,
		lanes: n,
		rows: r,
		bands: i,
		loops: a,
		taken: {
			runs: /* @__PURE__ */ new Map(),
			columns: /* @__PURE__ */ new Map(),
			ends: /* @__PURE__ */ new Map(),
			arrivals: /* @__PURE__ */ new Map()
		}
	};
	for (let t of e) T9(o, t.source, t.points[0]), T9(o, t.target, t.points[t.points.length - 1]);
	for (let t of e) (t.route === `up` || t.route === `down`) && S9(o, t, t.points);
	return e.map((e) => (e.route === `up` || e.route === `down`) && eS(o, e) ? function(e, t) {
		let n = ((e.taken.arrivals.get(x9(t))?.size ?? 0) > 1 ? C9(e, t) : void 0) ?? rS(e, t);
		return n ? (S9(e, t, n), { points: n }) : {
			points: [...t.points],
			noDetour: !0
		};
	}(o, e) : { points: [...e.points] });
}
const x9 = (e) => 2 * e.target + +(e.route === `up`);
function S9(e, t, n) {
	let r = x9(t), i = e.taken.arrivals.get(r) ?? /* @__PURE__ */ new Map();
	i.set(t, [n[n.length - 2], n[n.length - 1]]), e.taken.arrivals.set(r, i);
}
function C9(e, t) {
	let n = e.boxes[t.source], r = e.boxes[t.target];
	if (Math.abs(n.lane - r.lane) !== 1) return;
	let [i, a] = t.points, o = Math.sign(a.y - i.y) * J.detourClearance;
	if (Math.abs(a.y - i.y) <= J.detourClearance) return;
	let s = {
		x: i.x,
		y: i.y + o
	}, c = [
		i,
		s,
		a
	];
	if (hS(e, c, [i.x]) && !eS(e, {
		...t,
		points: [s, a]
	})) {
		for (let [n, r] of e.taken.arrivals.get(x9(t)) ?? []) if (n !== t && y9([s, a], r, J.relationGap)) return;
		return SS(e, t, [], c), c;
	}
}
function w9(e, t, n) {
	let r = e.boxes[t], i = r && function(e, t) {
		return t === e.y ? 0 : t === e.y + e.height ? 1 : void 0;
	}(r, n);
	if (i === void 0) return;
	let a = 2 * t + i, o = e.taken.ends.get(a);
	return o || (o = [], e.taken.ends.set(a, o)), o;
}
function T9(e, t, n) {
	n && w9(e, t, n.y)?.push(n.x);
}
function E9(e, t, [n, r], i, a) {
	let o = e.rows[t] ?? [], s = (t) => {
		let n = e.boxes[t];
		return n.x + n.width + i;
	}, c = 0, l = o.length;
	for (; c < l;) {
		let e = c + l >> 1;
		s(o[e]) < n ? c = e + 1 : l = e;
	}
	for (let t = c; t < o.length; t++) {
		let n = o[t];
		if (e.boxes[n].x - i > r) return !1;
		if (a(n)) return !0;
	}
	return !1;
}
function eS(e, { source: t, target: n, points: r }) {
	let [i, a] = r, o = e.boxes[t], s = e.boxes[n], c = J.relationGap;
	for (let r = Math.min(o.lane, s.lane); r <= Math.max(o.lane, s.lane); r++) {
		let [o, s] = e.bands[r], l = tS(i, a, [o - c, s + c]);
		if (l && E9(e, r, l, c, (r) => r !== t && r !== n && v9(i, a, e.boxes[r], -c))) return !0;
	}
	return !1;
}
function tS(e, t, [n, r]) {
	let i = t.y - e.y;
	if (i === 0) return e.y < n || e.y > r ? void 0 : [Math.min(e.x, t.x), Math.max(e.x, t.x)];
	let a = Math.max(0, Math.min((n - e.y) / i, (r - e.y) / i)), o = Math.min(1, Math.max((n - e.y) / i, (r - e.y) / i));
	if (a > o) return;
	let s = e.x + (t.x - e.x) * a, c = e.x + (t.x - e.x) * o;
	return [Math.min(s, c), Math.max(s, c)];
}
const nS = [
	`column`,
	`jogAtTarget`,
	`jogAtSource`,
	`jogs`
];
function rS(e, t) {
	let n = e.boxes[t.source], r = e.boxes[t.target], [i, a] = t.points, o = [Math.min(i.y, a.y), Math.max(i.y, a.y)], s = function(e, t) {
		let n = (e) => [e.x - J.detourReach, e.x + e.width + J.detourReach], [r, i] = [n(e), n(t)].sort((e, t) => e[0] - t[0]);
		return r[1] >= i[0] ? [[r[0], Math.max(r[1], i[1])]] : [r, i];
	}(n, r).flatMap((t) => cS(e, n, r, t, o));
	for (let o of sS(s, iS(n), iS(r), i.x, a.x)) {
		let n = pS(e, t, o);
		if (n) return n;
	}
}
const iS = (e) => [e.x + J.detourClearance, e.x + e.width - J.detourClearance], aS = (e, t) => {
	if (!e) return;
	let n = Math.max(e[0], t[0]), r = Math.min(e[1], t[1]);
	return n <= r ? [n, r] : void 0;
}, oS = (e, [t, n]) => Math.max(t, Math.min(n, e));
function sS(e, t, n, r, i) {
	let a = (r + i) / 2, o = [];
	for (let s of e) {
		let e = {
			column: [aS(aS(s, t), n), a],
			jogAtTarget: [aS(s, t), i],
			jogAtSource: [aS(s, n), r],
			jogs: [s, a]
		};
		for (let t of nS) {
			let [n, a] = e[t];
			if (!n) continue;
			let s = oS(a, n);
			o.push({
				shape: t,
				x: s,
				cost: Math.abs(s - r) + Math.abs(s - i)
			});
		}
	}
	let s = (e) => nS.indexOf(e.shape);
	return o.sort((e, t) => s(e) - s(t) || e.cost - t.cost);
}
function cS(e, t, n, r, i) {
	let a = [], o = J.detourClearance, s = (e) => a.push([e.x - o, e.x + e.width + o]);
	for (let i = Math.min(t.lane, n.lane) + 1; i < Math.max(t.lane, n.lane); i++) E9(e, i, r, o, (t) => (s(e.boxes[t]), !1)), s(e.lanes[i].label);
	let c = J.detourStep;
	for (let t of dS(e, [r[0] - c, r[1] + c])) t.span[0] < i[1] && i[0] < t.span[1] && a.push([t.x - c, t.x + c]);
	return lS(a, r);
}
function lS(e, [t, n]) {
	e.sort((e, t) => e[0] - t[0]);
	let r = [], i = t;
	for (let [t, a] of e) if (t > i && r.push([i, Math.min(t, n)]), (i = Math.max(i, a)) > n) return r;
	return r.push([i, n]), r;
}
const uS = (e) => Math.floor(e / J.boxMinWidth);
function dS(e, [t, n]) {
	let r = [];
	for (let i = uS(t); i <= uS(n); i++) r.push(...e.taken.columns.get(i) ?? []);
	return r;
}
function fS(e, t, n) {
	let r = t.lane > n.lane;
	return {
		source: r ? t.lane - 1 : t.lane,
		target: r ? n.lane : n.lane - 1,
		middle: (t) => {
			let n = e.lanes[t];
			return n.y + n.height + J.laneGap / 2;
		},
		away: r ? 1 : -1
	};
}
function pS(e, t, n) {
	let r = e.boxes[t.source], i = e.boxes[t.target], [a, o] = t.points, s = n.shape === `column` || n.shape === `jogAtTarget` ? n.x : bS(e, t.source, a, n.x), c = n.shape === `column` || n.shape === `jogAtSource` ? n.x : bS(e, t.target, o, n.x);
	if (!xS(e, t.source, a, s) || !xS(e, t.target, o, c)) return;
	let l = fS(e, r, i), u = [], d = [{
		x: s,
		y: a.y
	}];
	for (let [t, r, i] of [[
		l.source,
		s,
		n.x
	], [
		l.target,
		n.x,
		c
	]]) {
		if (r === i) continue;
		let n = vS(e, t, [Math.min(r, i), Math.max(r, i)], u);
		if (!n) return;
		u.push(n);
		let a = l.middle(t) + l.away * n.level * J.detourRunStep;
		d.push({
			x: r,
			y: a
		}, {
			x: i,
			y: a
		});
	}
	if (d.push({
		x: c,
		y: o.y
	}), hS(e, d, [a.x, o.x])) return SS(e, t, u, d), d;
}
function mS(e) {
	let t = [];
	for (let n = 1; n < e.length; n++) {
		let r = e[n - 1], i = e[n];
		r.x === i.x && r.y !== i.y && t.push({
			x: r.x,
			span: [Math.min(r.y, i.y), Math.max(r.y, i.y)]
		});
	}
	return t;
}
function hS(e, t, n) {
	return mS(t).every(({ x: t, span: r }) => {
		let i = (e) => n.includes(t) ? e.x !== t : Math.abs(e.x - t) >= J.detourStep;
		return dS(e, [t - J.detourStep, t + J.detourStep]).every((e) => i(e) || e.span[1] <= r[0] || r[1] <= e.span[0]);
	});
}
const gS = [
	0,
	1,
	-1
].filter((e) => Math.abs(e) * J.detourRunStep <= J.laneGap / 2 - J.detourRunMargin), _S = (e, t) => `${e}|${t}`;
function vS(e, t, n, r) {
	let i = (e) => e.span[1] + J.detourStep <= n[0] || n[1] + J.detourStep <= e.span[0];
	for (let a of gS) {
		if (r.some((e) => e.gap === t && e.level === a && !i(e))) continue;
		let o = e.taken.runs.get(_S(t, a)) ?? [], s = yS(o, n[0]), c = o[s - 1], l = o[s];
		if ((!c || i(c)) && (!l || i(l))) return {
			gap: t,
			level: a,
			span: n
		};
	}
}
function yS(e, t) {
	let n = 0, r = e.length;
	for (; n < r;) {
		let i = n + r >> 1;
		e[i].span[0] < t ? n = i + 1 : r = i;
	}
	return n;
}
function bS(e, t, n, r) {
	let i = oS(r, iS(e.boxes[t]));
	return xS(e, t, n, i) ? i : n.x;
}
function xS(e, t, n, r) {
	if (r === n.x) return !0;
	if (function(e, t, n, r) {
		let i = e.loops.get(t);
		return !i || n !== i.y ? !1 : r > i.x - J.detourStep && r < i.x + i.width + J.detourStep;
	}(e, t, n.y, r)) return !1;
	let i = w9(e, t, n.y) ?? [], a = !1;
	for (let e of i) if (!a && e === n.x) a = !0;
	else if (Math.abs(e - r) < J.detourStep) return !1;
	return !0;
}
function SS(e, t, n, r) {
	for (let t of n) {
		let n = _S(t.gap, t.level), r = e.taken.runs.get(n) ?? [];
		r.splice(yS(r, t.span[0]), 0, t), e.taken.runs.set(n, r);
	}
	for (let t of mS(r)) {
		let n = uS(t.x), r = e.taken.columns.get(n) ?? [];
		r.push(t), e.taken.columns.set(n, r);
	}
	CS(e, t.source, t.points[0], r[0]), CS(e, t.target, t.points[1], r[r.length - 1]);
}
function CS(e, t, n, r) {
	let i = w9(e, t, n.y), a = i ? i.indexOf(n.x) : -1;
	i && a >= 0 && i.splice(a, 1, r.x);
}
function wS(e, t, n) {
	return fa(e, {
		x: t.x - e.x,
		y: t.y - e.y
	}, {
		x0: n.x,
		y0: n.y,
		x1: n.x + n.width,
		y1: n.y + n.height
	}) !== void 0;
}
function TS(e, t, n) {
	let r = t[e.source], i = t[e.target];
	if (r.lane !== i.lane) return (n[r.lane]?.y ?? 0) > (n[i.lane]?.y ?? 0);
}
function ES(e, t, n, r) {
	let { tops: i, bottoms: a, looped: o } = tC(e, t, n), s = nC(i, a, o, t), c = rC(e, t, n, o, s), l = /* @__PURE__ */ new Map();
	for (let e of o) {
		let n = sC(t[e], eC(a.get(e) ?? []), c.get(e) ?? [], r.has(e));
		l.set(e, n.legs);
		for (let e of n.placed) s.set(e.k, e.fromX);
	}
	return {
		departures: s,
		loops: l
	};
}
const eC = (e) => [...e].sort((e, t) => e.targetX - t.targetX || e.k - t.k);
function tC(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
	for (let [o, s] of e.entries()) {
		if (s.source === s.target) {
			a.add(s.source);
			continue;
		}
		let e = TS(s, t, n);
		if (e === void 0) continue;
		let c = t[s.target], l = e ? r : i, u = l.get(s.source) ?? [];
		u.push({
			k: o,
			targetX: c.x + r9(c.width, n9),
			targetY: e ? c.y + c.height : c.y
		}), l.set(s.source, u);
	}
	return {
		tops: r,
		bottoms: i,
		looped: a
	};
}
function nC(e, t, n, r) {
	let i = /* @__PURE__ */ new Map(), a = (e, t) => {
		let n = r[e], a = eC(t);
		for (let [e, { k: t }] of a.entries()) i.set(t, n.x + i9(n.width, e, a.length));
	};
	for (let [t, n] of e.entries()) a(t, n);
	for (let [e, r] of t.entries()) n.has(e) || a(e, r);
	return i;
}
function rC(e, t, n, r, i) {
	let a = /* @__PURE__ */ new Map();
	for (let [o, s] of e.entries()) {
		if (!r.has(s.target) || TS(s, t, n) !== !0) continue;
		let e = i.get(o);
		if (e === void 0) continue;
		let c = a.get(s.target) ?? [];
		c.push({
			fromX: e,
			fromY: t[s.source].y
		}), a.set(s.target, c);
	}
	return a;
}
function iC(e, t) {
	if (t === `right`) {
		let t = e.x + e.width - J.selfLoopInset;
		return [t - J.selfLoopWidth, t];
	}
	if (t === `left`) {
		let t = e.x + J.selfLoopInset;
		return [t + J.selfLoopWidth, t];
	}
	let n = e.x + (e.width - J.selfLoopWidth) / 2;
	return [n, n + J.selfLoopWidth];
}
function aC(e, [t, n], r = 0) {
	let i = Math.min(t, n) - r, a = Math.max(t, n) + r;
	return {
		x: i,
		y: e.y + e.height,
		width: a - i,
		height: J.selfLoopDepth
	};
}
function oC(e, t, n) {
	let r = aC(e, t, J.headWidth / 2), i = {
		x: e.x + r9(e.width, n9),
		y: e.y + e.height
	};
	return n.every((e) => !wS({
		x: e.fromX,
		y: e.fromY
	}, i, r));
}
function sC(e, t, n, r) {
	let i = iC(e, `right`), a = t.map((n, r) => ({
		...n,
		fromX: e.x + function(e, t, n) {
			let r = e - J.selfLoopInset - J.selfLoopWidth, i = r9(e, t9);
			return (i < r ? i : r - J.detourStep) - r9(e, n9) * (n - 1 - t) / (n + 1);
		}(e.width, r, t.length)
	}));
	if (function(e, t, n) {
		let r = aC(e, t), i = e.y + e.height;
		return n.every((e) => !wS({
			x: e.fromX,
			y: i
		}, {
			x: e.targetX,
			y: e.targetY
		}, r));
	}(e, i, a)) return {
		legs: i,
		placed: a
	};
	let o = t.map((n, r) => ({
		...n,
		fromX: e.x + i9(e.width, r, t.length)
	})), s = iC(e, `left`);
	if (r || oC(e, s, n)) return {
		legs: s,
		placed: o
	};
	let c = iC(e, `center`);
	return {
		legs: oC(e, c, n) ? c : s,
		placed: o
	};
}
const cC = (e) => `lane${e}`, lC = (e) => `box${e}`, uC = (e) => `relation${e}`;
function dC({ structure: e, sized: t, laneLabel: n }) {
	let r = J.lanePadding;
	return {
		direction: `LR`,
		groups: e.lanes.map((e, t) => {
			let i = n(e.label);
			return {
				id: cC(t),
				padding: {
					top: r,
					right: r,
					bottom: r,
					left: r
				},
				title: {
					width: i.width,
					height: i.height
				}
			};
		}),
		nodes: t.map((e, t) => ({
			id: lC(t),
			width: e.width,
			height: e.height,
			parent: cC(e.lane)
		})),
		edges: e.relations.map((e, t) => ({
			id: uC(t),
			source: lC(e.source),
			target: lC(e.target),
			minLen: 1
		})),
		spacing: {
			node: 2 * J.boxPadding + J.laneGap,
			rank: 2 * (J.boxPadding + J.lanePadding),
			edge: J.boxPadding
		}
	};
}
const fC = (e) => ({
	x: e.x - e.width / 2,
	y: e.y - e.height / 2,
	width: e.width,
	height: e.height
});
function pC(e, t) {
	return e.structure.lanes.map((n, r) => {
		let i = t.groups.get(cC(r)), a = e.laneLabel(n.label), o = {
			x: i.title.x,
			y: i.title.y
		};
		return {
			index: n.index,
			band: n.band,
			...n.namespace === void 0 ? {} : { namespace: n.namespace },
			id: `lane:${n.index}`,
			...fC(i),
			labelAt: o,
			label: {
				x: o.x - a.height / 2,
				y: o.y - a.width / 2,
				width: a.height,
				height: a.width,
				text: a
			},
			turned: !0
		};
	});
}
function mC(e) {
	let t = {}, n = /* @__PURE__ */ new Map(), r = 0;
	for (let [i, a] of e.entries()) {
		let e = Math.max(r, n.get(a.lane) ?? 0);
		t[lC(i)] = e, n.set(a.lane, e + 1), r = e;
	}
	return t;
}
function hC(e) {
	let { structure: t, sized: n, config: r, font: i, look: a, padding: o } = e, s = vn(dC(e), mC(n), { config: r }), c = pC(e, s), l = n.map((t, n) => {
		let r = fC(s.nodes.get(lC(n)));
		return {
			...t,
			...r,
			...e.placeText(n, r)
		};
	}), u = t.relations.map((e, t) => {
		let r = s.edges.get(uC(t)).points.map(({ x: e, y: t }) => ({
			x: e,
			y: t
		}));
		return {
			source: e.source,
			target: e.target,
			inferred: e.inferred,
			id: e.id,
			...e.astId === void 0 ? {} : { astId: e.astId },
			route: function(e, t, n) {
				return n ? `self` : e.lane === t.lane ? `along` : e.lane < t.lane ? `down` : `up`;
			}(n[e.source], n[e.target], e.source === e.target),
			points: r,
			head: function(e) {
				let t = e[e.length - 1], n = e[e.length - 2] ?? t, r = Math.hypot(t.x - n.x, t.y - n.y);
				return r > 0 ? a9(t, (t.x - n.x) / r, (t.y - n.y) / r) : a9(t, 0, 1);
			}(r)
		};
	});
	return {
		font: i,
		...a,
		lanes: c,
		boxes: l,
		relations: u,
		padding: o,
		bounds: E(Tn(o9(c, l, u)), o)
	};
}
const gC = (e) => J.lanePadding + e.height;
function _C(e, t, n) {
	let r = Array.from({ length: n }, () => []), i = [];
	for (let [e, n] of t.entries()) {
		let t = r[n.lane];
		i.push(t.length), t.push(e);
	}
	let a = r.map(() => 0), o = /* @__PURE__ */ new Set();
	for (let { source: n, target: r } of e) {
		let e = t[n];
		n === r && e && (o.add(n), a[e.lane] = Math.max(a[e.lane] ?? 0, gC(e) + J.selfLoopDepth));
	}
	let s = vC(e, t, i), c = r.map((e) => e.map(() => 0));
	for (let e of s) e.depth = yC(e, r[e.lane], c[e.lane], t, o), a[e.lane] = Math.max(a[e.lane] ?? 0, e.depth);
	bC(s, r, t);
	let l = /* @__PURE__ */ new Map();
	for (let e of s) l.set(e.index, {
		from: e.forward ? e.left : e.right,
		to: e.forward ? e.right : e.left,
		depth: e.depth
	});
	return {
		routes: l,
		depth: a
	};
}
function vC(e, t, n) {
	let r = [];
	for (let [i, { source: a, target: o }] of e.entries()) {
		let e = t[a], s = t[o];
		if (!e || !s || e.lane !== s.lane) continue;
		let c = n[a] ?? 0, l = n[o] ?? 0, u = Math.min(c, l), d = Math.max(c, l);
		d - u > 1 && r.push({
			index: i,
			lane: e.lane,
			a: u,
			b: d,
			forward: c < l,
			depth: 0,
			left: 0,
			right: 0
		});
	}
	return r.sort((e, t) => e.b - e.a - (t.b - t.a) || e.a - t.a);
}
function yC(e, t, n, r, i) {
	let a = 0;
	for (let n = e.a; n <= e.b; n++) {
		let e = t[n], o = r[e];
		a = Math.max(a, gC(o) + J.underDrop), i.has(e) && (a = Math.max(a, gC(o) + J.selfLoopDepth + J.underStep));
	}
	for (let t = e.a; t < e.b; t++) {
		let e = n[t] ?? 0;
		e > 0 && (a = Math.max(a, e + J.underStep));
	}
	for (let t = e.a; t < e.b; t++) n[t] = Math.max(n[t] ?? 0, a);
	return a;
}
function bC(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = (e, t) => {
		let n = r.get(e);
		n ? n.push(t) : r.set(e, [t]);
	};
	for (let n of e) {
		let e = t[n.lane];
		i(e[n.a], {
			arc: n,
			right: !0
		}), i(e[n.b], {
			arc: n,
			right: !1
		});
	}
	let a = (e) => e.right ? -e.arc.depth : e.arc.depth;
	for (let [e, t] of r) {
		let r = n[e];
		t.sort((e, t) => Number(e.right) - Number(t.right) || a(e) - a(t));
		let i = r9(r.width, n9), o = r9(r.width, t9) - i;
		for (let [e, { arc: n, right: a }] of t.entries()) {
			let s = r.x + i + o * (e + 1) / (t.length + 1);
			a ? n.left = s : n.right = s;
		}
	}
}
function xC(e) {
	if (e === `bold`) return {
		style: w.Bold,
		weight: 400
	};
	let t = Number(e);
	return {
		style: 0,
		weight: Number.isFinite(t) ? t : 400
	};
}
function SC(e, t) {
	if (t === 0) return e;
	let n = e.widths.map((n, r) => {
		let i = 0;
		for (let t of e.lines[r] ?? []) i += [...t.text].length;
		return n + t * i;
	});
	return {
		...e,
		widths: n,
		width: Math.max(0, ...n)
	};
}
function CC(e, { measurer: t, inline: n, theme: r, units: i, config: a }) {
	let o = { inline: bn(n) }, s = (e, n, r, i, a) => ne(e, r, n, t, {
		...o,
		style: i,
		role: a
	}), c = xC(r.value(`emNameFontWeight`)), l = {
		...e,
		weight: c.weight
	}, u = xC(r.value(`emSwimlaneLabelFontWeight`)), d = {
		family: e.family,
		size: r.number(`emSwimlaneLabelFontSize`),
		weight: u.weight
	}, f = r.number(`emSwimlaneLabelLetterSpacing`);
	return {
		data: i?.id === `cell` && a.ascii?.charset === `ascii` ? (n, r) => re(n, e, r, t, w.Mono) : (t, n) => s(sw(t), n, e, w.Mono, `node`),
		name: (e, t) => s(e, t, l, c.style, `node`),
		laneLabel: (e) => SC(s(e, 1 / 0, d, u.style, `group`), f),
		monoWidth: (n) => t.width(n, e, w.Mono),
		look: {
			radius: r.number(`emBoxRadius`),
			laneRadius: r.number(`emSwimlaneRadius`),
			...c.weight === 400 ? {} : { nameWeight: c.weight },
			laneFont: d,
			laneSpacing: f
		}
	};
}
function wC(e, t, n) {
	let r = t.lanes.map(() => void 0), i = t.lanes.map(() => 0), a = [], o = [], s;
	for (let c of t.boxes) {
		let t = e.frames[c.frame], l = rw(n, c.name, c.data), u = tw(l.width + 2 * J.boxTextPadding, J.boxMinWidth, J.boxMaxWidth), d = tw(l.height + 2 * J.boxTextPadding, J.boxMinHeight, J.boxMaxHeight), f = u + 2 * J.boxPadding, p = d + 2 * J.boxPadding, m = r[c.lane], h = J.contentStartX;
		if (s) {
			let e = s.x + s.width + 2 * J.boxPadding - J.boxOverlap;
			h = m === void 0 ? e : Math.max(e, m + J.boxPadding);
		}
		r[c.lane] = h + f, i[c.lane] = Math.max(i[c.lane] ?? 0, p), s = {
			x: h,
			width: f
		}, o.push(l), a.push({
			frame: c.frame,
			ast: t.astId,
			kind: t.kind,
			lane: c.lane,
			x: h,
			width: f,
			height: p,
			...l.clipped ? { clipped: !0 } : {}
		});
	}
	return {
		sized: a,
		texts: o,
		laneTallest: i
	};
}
function TC(e, t) {
	let n = {
		family: t.theme.value(`fontFamily`),
		size: t.theme.number(`fontSize`),
		weight: 400
	}, r = CC(n, t), { padding: i } = c9(t.config.eventmodeling, t.warn ?? EC), a = f9(e), { sized: o, texts: s, laneTallest: c } = wC(e, a, r);
	if (t.config.layout === `swimlane`) return hC({
		structure: a,
		sized: o,
		laneLabel: (e) => r.laneLabel(e),
		placeText: (e, t) => dw(s[e], t),
		config: t.config,
		font: n,
		look: r.look,
		padding: i
	});
	let l = 0;
	for (let e of o) l = Math.max(l, e.x + e.width + J.boxPadding);
	let u = _C(a.relations, o, a.lanes.length), d = [], f = 0;
	for (let [e, t] of a.lanes.entries()) {
		let n = Math.max(J.laneMinHeight, c[e] ?? 0) + 2 * J.lanePadding, i = Math.max(n, u.depth[e] + J.lanePadding), a = r.laneLabel(t.label), o = {
			x: J.laneLabelX,
			y: f + J.laneLabelY
		};
		d.push({
			index: t.index,
			band: t.band,
			...t.namespace === void 0 ? {} : { namespace: t.namespace },
			id: `lane:${t.index}`,
			x: 0,
			y: f,
			width: l + J.lanePadding,
			height: i,
			labelAt: o,
			label: nw(a, o.x, o.y - a.baseline)
		}), f += i + J.laneGap;
	}
	let p = o.map((e, t) => {
		let n = (d[e.lane]?.y ?? 0) + J.lanePadding;
		return {
			...e,
			y: n,
			...dw(s[t], {
				...e,
				y: n
			})
		};
	}), { departures: m, loops: h } = ES(a.relations, p, d, ew(u.routes, a.relations)), g = a.relations.map((e, t) => fw(e, p, d, u.routes.get(t), m.get(t), h.get(e.source))), _ = b9(g, p, d), v = g.map((e, t) => {
		let { points: n, noDetour: r } = _[t];
		return {
			...e,
			points: n,
			head: function(e) {
				let t = e[e.length - 1], n = e[e.length - 2] ?? t, r = t.x - n.x, i = t.y - n.y, a = Math.hypot(r, i);
				return a9(t, a > 0 ? r / a : 0, a > 0 ? i / a : 1);
			}(n),
			...r ? { noDetour: r } : {}
		};
	});
	return {
		font: n,
		...r.look,
		lanes: d,
		boxes: p,
		relations: v,
		padding: i,
		bounds: E(gw(o9(d, p, v)), i)
	};
}
const EC = () => void 0;
function ew(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r of e.keys()) {
		let e = t[r];
		n.add(e.source), n.add(e.target);
	}
	return n;
}
const tw = (e, t, n) => Math.max(t, Math.min(n, e)), nw = (e, t, n) => ({
	x: t,
	y: n,
	width: e.width,
	height: e.height,
	text: e
});
function rw(e, t, n) {
	let r = J.boxMaxHeight - 2 * J.boxTextPadding, i = e.name(t, J.textWrap), a = uw(i, r), o = a.lineHeight, s = n === void 0 || n === `` ? void 0 : cw(e, n), c = s === void 0 ? void 0 : uw(s, r - a.height - o), l = c && c.lines.length > 0 ? c : void 0, u = a.lines.length < i.lines.length || s !== void 0 && (l?.lines.length ?? 0) < s.lines.length;
	return {
		name: a,
		...l ? { data: l } : {},
		gap: o,
		width: Math.max(a.width, l?.width ?? 0),
		height: u ? r : a.height + (l ? o + l.height : 0),
		clipped: u
	};
}
const iw = {
	"&": `&amp;`,
	"<": `&lt;`,
	"\\": `&#92;`
}, aw = /[&<\\]/g, ow = /[ \t]/g, sw = (e) => e.replace(aw, (e) => iw[e] ?? e).replace(ow, `\xA0`);
function cw(e, t) {
	let n = [], r = [], i = [], a = 0, o = 0;
	for (let s of t.split(`
`)) {
		let t = g9(s), c = t.trimStart(), l = t.slice(0, t.length - c.length), u = l === `` ? 0 : Math.min(e.monoWidth(l), J.textWrap / 2), d = e.data(c, J.textWrap - u);
		if (a = d.lineHeight, o = d.baseline, d.lines.length === 0) n.push([]), r.push(0), i.push(0);
		else for (let [e, t] of d.lines.entries()) n.push(t), r.push(u + (d.indents[e] ?? 0)), i.push(u + (d.widths[e] ?? 0));
	}
	return lw({
		lines: n,
		indents: r,
		widths: i,
		lineHeight: a,
		baseline: o,
		left: !0
	});
}
function lw({ lines: e, indents: t, widths: n, lineHeight: r, baseline: i, left: a }) {
	let o = 0;
	for (let e of n) o = Math.max(o, e);
	return {
		lines: e,
		indents: t,
		widths: n,
		width: o,
		height: e.length * r,
		lineHeight: r,
		baseline: i,
		...a ? { left: a } : {}
	};
}
function uw(e, t) {
	if (e.height <= t) return e;
	let n = e.lineHeight > 0 ? Math.max(0, Math.floor(t / e.lineHeight)) : 0;
	return lw({
		lines: e.lines.slice(0, n),
		indents: e.indents.slice(0, n),
		widths: e.widths.slice(0, n),
		lineHeight: e.lineHeight,
		baseline: e.baseline,
		left: e.left === !0
	});
}
function dw(e, { x: t, y: n, width: r, height: i }) {
	let a = J.boxPadding + J.boxTextPadding, o = n + (i - e.height) / 2, s = nw(e.name, t + (r - e.name.width) / 2, o);
	return e.data ? {
		name: s,
		data: nw(e.data, t + a, o + e.name.height + e.gap)
	} : { name: s };
}
function fw(e, t, n, r, i, a) {
	let o = t[e.source], s = t[e.target], [c, l] = pw(e, o, s, n[o.lane]?.y ?? 0, r, a) ?? mw(o, s, TS(e, t, n), i);
	return {
		source: e.source,
		target: e.target,
		inferred: e.inferred,
		id: e.id,
		...e.astId === void 0 ? {} : { astId: e.astId },
		route: c,
		points: l
	};
}
function pw(e, t, n, r, i, a) {
	if (e.source === e.target) {
		let [e, n] = a;
		return [`self`, hw(t, t, e, n, t.y + t.height + J.selfLoopDepth)];
	}
	if (i) return [`under`, hw(t, n, i.from, i.to, r + i.depth)];
}
function mw(e, t, n, r) {
	return n === void 0 ? [`along`, [{
		x: e.x + e.width,
		y: e.y + e.height / 2
	}, {
		x: t.x,
		y: t.y + t.height / 2
	}]] : [n ? `up` : `down`, [{
		x: r ?? e.x + r9(e.width, t9),
		y: n ? e.y : e.y + e.height
	}, {
		x: t.x + r9(t.width, n9),
		y: n ? t.y + t.height : t.y
	}]];
}
function hw(e, t, n, r, i) {
	return [
		{
			x: n,
			y: e.y + e.height
		},
		{
			x: n,
			y: i
		},
		{
			x: r,
			y: i
		},
		{
			x: r,
			y: t.y + t.height
		}
	];
}
const gw = Tn, Y = {
	Header: 16,
	Resetframe: 17,
	Readmodel: 18,
	Processor: 19,
	Timeframe: 20,
	Command: 21,
	Entity: 22,
	Event: 23,
	Jsobj: 24,
	Figma: 25,
	Given: 26,
	Json: 27,
	Salt: 28,
	Html: 29,
	Text: 30,
	Data: 31,
	Note: 32,
	When: 33,
	Then: 34,
	Rmo: 35,
	Cmd: 36,
	Evt: 37,
	Pcr: 38,
	Uri: 39,
	Arrow: 40,
	Gwt: 41,
	Ui: 42,
	Md: 43,
	Tf: 44,
	OpenRef: 45,
	CloseRef: 46,
	Rf: 47,
	Backtick: 48,
	Dot: 49,
	Id: 50,
	FrameId: 51,
	DataInline: 52,
	DataBlock: 53,
	AccDescr: 54,
	AccTitle: 55,
	Title: 56,
	Yaml: 57,
	BlockComment: 58,
	LineComment: 59
}, _w = /* @__PURE__ */ new Map([
	[`resetframe`, Y.Resetframe],
	[`readmodel`, Y.Readmodel],
	[`processor`, Y.Processor],
	[`timeframe`, Y.Timeframe],
	[`command`, Y.Command],
	[`entity`, Y.Entity],
	[`event`, Y.Event],
	[`jsobj`, Y.Jsobj],
	[`figma`, Y.Figma],
	[`given`, Y.Given],
	[`json`, Y.Json],
	[`salt`, Y.Salt],
	[`html`, Y.Html],
	[`text`, Y.Text],
	[`data`, Y.Data],
	[`note`, Y.Note],
	[`when`, Y.When],
	[`then`, Y.Then],
	[`rmo`, Y.Rmo],
	[`cmd`, Y.Cmd],
	[`evt`, Y.Evt],
	[`pcr`, Y.Pcr],
	[`uri`, Y.Uri],
	[`gwt`, Y.Gwt],
	[`ui`, Y.Ui],
	[`md`, Y.Md],
	[`tf`, Y.Tf],
	[`rf`, Y.Rf]
]), vw = {
	[Y.Ui]: `ui`,
	[Y.Pcr]: `pcr`,
	[Y.Processor]: `pcr`,
	[Y.Cmd]: `cmd`,
	[Y.Command]: `cmd`,
	[Y.Rmo]: `rmo`,
	[Y.Readmodel]: `rmo`,
	[Y.Evt]: `evt`,
	[Y.Event]: `evt`
}, yw = [
	Y.Ui,
	Y.Pcr,
	Y.Processor,
	Y.Cmd,
	Y.Command,
	Y.Rmo,
	Y.Readmodel,
	Y.Evt,
	Y.Event
], bw = [
	Y.Json,
	Y.Jsobj,
	Y.Figma,
	Y.Salt,
	Y.Uri,
	Y.Md,
	Y.Html,
	Y.Text
], xw = {
	[Y.Title]: `title`,
	[Y.AccTitle]: `accTitle`,
	[Y.AccDescr]: `accDescr`
}, Sw = A(O.Comment, O.Directive, Y.Yaml, Y.BlockComment, Y.LineComment);
Y.Header, { ...Object.fromEntries([..._w].map(([e, t]) => [t, e])) }, Y.Arrow, Y.OpenRef, Y.CloseRef, Y.Backtick, Y.Dot, Y.Id, Y.FrameId, Y.DataInline, Y.DataBlock, Y.AccDescr, Y.AccTitle, Y.Title, Y.Yaml, O.Directive, O.Comment, Y.BlockComment, Y.LineComment, O.Error;
const Cw = [
	123,
	34,
	39
], ww = [
	125,
	34,
	39
], Tw = {
	accDescr: Y.AccDescr,
	accTitle: Y.AccTitle,
	title: Y.Title,
	yaml: Y.Yaml,
	charsPerToken: 4,
	trim: !1
};
var Ew = class extends rr {
	lineEnds = {
		from: -1,
		at: -2
	};
	lastOnLine = [
		0,
		1,
		2
	].map(() => ({
		end: -1,
		from: -1,
		last: -1
	}));
	blockClosers = {
		from: -1,
		at: -2
	};
	commentEnds = {
		from: -1,
		at: -2
	};
	scan(e) {
		let t = this.text.charCodeAt(e);
		if (f(t) || t === 95) return this.word(e);
		let n = this.symbol(e, t);
		if (n !== -2) return n;
		if (p(t)) {
			let n = u(t) ? this.accessibility(e) : -1;
			return n >= 0 ? n : this.match(-1, this.spaces(e));
		}
		return this.hidden(e, t);
	}
	symbol(e, t) {
		let { text: n } = this;
		if (t === 45) return n.startsWith(`->>`, e) ? this.match(Y.Arrow, e + 3) : this.yaml(e);
		if (t === 91 || t === 93) return n.charCodeAt(e + 1) === t ? this.match(t === 91 ? Y.OpenRef : Y.CloseRef, e + 2) : -1;
		if (t === 96) return this.match(Y.Backtick, e + 1);
		if (t === 46) return this.match(Y.Dot, e + 1);
		if (d(t)) {
			let t = e + 1;
			for (; t < e + 3 && d(n.charCodeAt(t));) t++;
			return this.match(Y.FrameId, t);
		}
		let r = Cw.indexOf(t);
		if (r < 0) return -2;
		let i = this.inline(e, r);
		return i >= 0 || t !== 123 ? i : this.block(e);
	}
	hidden(e, t) {
		let n = this.text.charCodeAt(e + 1);
		if (t === 37 && n === 37) {
			let t = this.directive(e);
			return t >= 0 ? t : this.match(O.Comment, this.lineEnd(e + 2));
		}
		return t === 47 ? n === 42 ? this.blockComment(e) : n === 47 ? this.match(Y.LineComment, this.lineEnd(e + 2)) : -1 : -1;
	}
	word(e) {
		let { text: t } = this, n = e + 1;
		for (; m(t.charCodeAt(n));) n++;
		let r = t.slice(e, n);
		if (r === `eventmodeling`) {
			let e = t.charCodeAt(n), r = n >= this.n || p(e) || e === 37 && t.charCodeAt(n + 1) === 37;
			return this.match(r ? Y.Header : Y.Id, n);
		}
		return this.match(_w.get(r) ?? Y.Id, n);
	}
	inline(e, t) {
		let n = this.lineEndOf(e + 1), r = this.lastOnLine[t];
		if (!r) return -1;
		if (r.end !== n || e < r.from) {
			let i = ww[t], a = -1;
			for (let t = n - 1; t > e; t--) if (this.text.charCodeAt(t) === i) {
				a = t;
				break;
			}
			r.end = n, r.from = e, r.last = a;
		}
		return r.last > e ? this.match(Y.DataInline, r.last + 1) : -1;
	}
	block(e) {
		let t = this.blanks(e + 1), n = this.newline(t);
		if (n === 0) return -1;
		let r = t + n, i = this.blockCloser(r + 1);
		if (i >= 0) return this.match(Y.DataBlock, this.closer(i + 1));
		if (this.text.charCodeAt(r) !== 125) return -1;
		let a = this.closer(r + 1);
		return a < 0 ? -1 : this.match(Y.DataBlock, a);
	}
	blockCloser(e) {
		return this.search(this.blockClosers, e, (e) => {
			let { text: t } = this;
			for (let n = t.indexOf(`}`, e); n !== -1; n = t.indexOf(`}`, n + 1)) if (wr(t.charCodeAt(n - 1)) && this.closer(n + 1) >= 0) return n;
			return -1;
		});
	}
	blockComment(e) {
		let t = this.search(this.commentEnds, e + 2, (e) => this.text.indexOf(`*/`, e));
		return t < 0 ? -1 : this.match(Y.BlockComment, t + 2);
	}
	search(e, t, n) {
		let { at: r } = e;
		return r !== -2 && t >= e.from && (r === -1 || t <= r) ? r : (e.from = t, e.at = n(t), e.at);
	}
	lineEndOf(e) {
		return this.search(this.lineEnds, e, (e) => {
			let t = e;
			for (; t < this.n && !wt(this.text.charCodeAt(t));) t++;
			return t;
		});
	}
	newline(e) {
		return this.newlineInSource(e);
	}
};
function eT(e, t = _(e)) {
	let n = t.directives.map((e) => e.range).sort((e, t) => e.start - t.start), r = e, i = gn(r, t.bodyStart, n);
	for (; i.holes.some((e) => e.kind === `comment`);) {
		let e = tT(r, i.holes, n);
		if (e === r) break;
		r = e, i = gn(r, t.bodyStart, n);
	}
	return r === e ? {
		bodyStart: t.bodyStart,
		view: i
	} : {
		bodyStart: t.bodyStart,
		view: {
			...i,
			text: nT(e, i)
		}
	};
}
function tT(e, t, n) {
	let r = [], i = 0, a = 0;
	for (let o of t) if (o.kind === `comment`) for (let t = e.indexOf(`%`, Math.max(o.start, i)); t !== -1 && t < o.end;) {
		for (; a < n.length && (n[a]?.end ?? 0) <= t;) a++;
		let o = n[a];
		o && o.start <= t ? t = e.indexOf(`%`, o.end) : (r.push(e.slice(i, t), `_`), i = t + 1, t = e.indexOf(`%`, i));
	}
	return i === 0 ? e : r.join(``) + e.slice(i);
}
function nT(e, t) {
	let { runs: n } = t;
	if (!n) return e;
	let r = [];
	for (let i = 0; i < n.length; i += 2) {
		let a = n[i + 1] ?? 0, o = (n[i + 2] ?? t.text.length) - (n[i] ?? 0);
		r.push(e.slice(a, a + o));
	}
	return r.join(``);
}
function rT(e, t, n, r, i = (e) => e) {
	if (!iT(e, t, n, 35)) return i(at(e, t, n, r));
	let a = ``, o = t;
	for (let i = t; i < n; i++) e.charCodeAt(i) === 38 && (a += at(e, o, i, r) + at(e, i, i + 1, r).replace(`&`, `﷐`), o = i + 1);
	return a += at(e, o, n, r), te(i(a)).replaceAll(`﷐`, `&`);
}
function iT(e, t, n, r) {
	for (let i = t; i < n; i++) if (e.charCodeAt(i) === r) return !0;
	return !1;
}
function aT(e) {
	let t = (e.charCodeAt(0) === 123 ? e.slice(1, e.lastIndexOf(`}`)) : e.slice(1, -1)).split(`
`).map(g9), n = 0, r = t.length - 1;
	for (; n <= r && (t[n] ?? ``).trim() === ``;) n++;
	for (; r >= n && (t[r] ?? ``).trim() === ``;) r--;
	let i = 1 / 0;
	for (let e = n; e <= r; e++) {
		let n = t[e] ?? ``, r = n.trimStart();
		r !== `` && (i = Math.min(i, n.length - r.length));
	}
	let a = [];
	for (let e = n; e <= r; e++) {
		let n = t[e] ?? ``;
		a.push(n.slice(Math.min(i, n.length)).trimEnd());
	}
	return a.join(`
`);
}
const oT = {
	cmd: [
		[`ui`, `pcr`],
		`command`,
		`ui or processor`
	],
	evt: [
		[`cmd`],
		`event`,
		`command`
	],
	rmo: [
		[`evt`],
		`read model`,
		`event`
	],
	pcr: [
		[`rmo`],
		`processor`,
		`read model`
	],
	ui: [
		[`rmo`],
		`ui`,
		`read model`
	]
};
function sT(e, t) {
	let [, n, r] = oT[e];
	return `A ${n} can only receive input from a ${r}, not from '${t}'.`;
}
function cT(e, t) {
	return oT[e][0].includes(t);
}
var lT = class {
	list = [];
	add(e, t) {
		this.list.push({
			message: e,
			range: t
		});
	}
	report(e, t) {
		let [n, ...r] = this.list;
		n && e.diagnostics.warning(t, n.message, n.range, r.length ? { related: r } : {});
	}
};
function uT(e) {
	return e.type ? {
		text: e.text,
		type: e.type.value
	} : { text: e.text };
}
function dT(e, t, n) {
	let r = [], i = [], a = [], o = [], s = [], c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set();
	for (let { node: t, kind: n } of e.frames) {
		let e = {
			id: t.frame.value,
			reset: t.reset,
			kind: n,
			keyword: t.kind.value,
			name: t.name.value,
			sources: t.children.map((e) => e.frame.value),
			sourceAstIds: t.children.map((e) => e.id),
			...t.dataRef && { dataRef: t.dataRef.value },
			...t.data && { data: uT(t.data) },
			astId: t.id
		};
		r.push(e);
	}
	for (let t of e.children) if (t.type === `Entity`) l.add(t.name.value), i.push({
		name: t.name.value,
		astId: t.id
	});
	else if (t.type === `Data`) c.add(t.name.value), a.push({
		name: t.name.value,
		data: uT(t.data),
		astId: t.id
	});
	else if (t.type === `Note`) o.push({
		frame: t.frame.value,
		data: uT(t.data),
		astId: t.id
	});
	else if (t.type === `Gwt`) {
		let n = (t) => t.map((t) => ({
			kind: e.stepKinds.get(t) ?? `evt`,
			keyword: t.kind.value,
			name: t.name.value
		}));
		s.push({
			frame: t.frame.value,
			given: n(t.given),
			when: n(t.when),
			then: n(t.then),
			astId: t.id
		});
	}
	let u = l9(r);
	return fT(e, t, u, c, l), pT(e, t, r, u, c), {
		frames: r,
		entities: i,
		dataBlocks: a,
		notes: o,
		gwts: s,
		...function(e, t, n) {
			return e ? {
				title: e,
				titleAstId: t
			} : n ? { title: n } : {};
		}(e.title?.text ?? ``, e.title?.id, n),
		accTitle: e.accTitle?.text ?? ``,
		accDescr: e.accDescr?.text ?? ``,
		warnings: t.diagnostics.list.filter((e) => e.severity === `warning` && e.code.startsWith(`EVENTMODELING_`))
	};
}
function fT(e, t, n, r, i) {
	let a = /* @__PURE__ */ new Set(), o = (e, n) => {
		let r = `${e}:${n.value}`;
		t.symbol(n.value, e, n.range, a.has(r) ? `ref` : `def`), a.add(r);
	}, s = (e, n, r) => {
		r && t.symbol(n.value, e, n.range, `ref`);
	};
	for (let t of e.children) if (t.type === `Frame`) {
		o(`frame`, t.frame);
		for (let e of t.children) s(`frame`, e.frame, n.has(e.frame.value));
		t.dataRef && s(`data`, t.dataRef, r.has(t.dataRef.value));
	} else if (t.type === `Entity`) o(`entity`, t.name);
	else if (t.type === `Data`) o(`data`, t.name);
	else if (t.type === `Note`) s(`frame`, t.frame, n.has(t.frame.value));
	else if (t.type === `Gwt`) {
		s(`frame`, t.frame, n.has(t.frame.value));
		for (let e of [
			...t.given,
			...t.when,
			...t.then
		]) s(`entity`, e.name, i.has(e.name.value));
	}
}
function pT(e, t, n, r, i) {
	let a = new lT(), o = new lT(), s = new lT(), c = new lT();
	e.frames.forEach(({ node: t, kind: c }, l) => {
		for (let i of t.children) {
			let s = i.frame.value, u = r.get(s), d = u === void 0 ? void 0 : n[u];
			if (d && u !== void 0 && u <= l && !cT(c, d.kind) && a.add(sT(c, d.keyword), i.frame.range), u === void 0) {
				if (e.failedIds.has(s)) continue;
				o.add(`Frame ${t.frame.value} names the source frame ${s}, which no frame has, so no relation is drawn from it.`, i.frame.range);
			} else u > l && o.add(`Frame ${t.frame.value} names the source frame ${s}, which comes after it, so no relation is drawn from it: a source must come first.`, i.frame.range);
		}
		t.dataRef && !i.has(t.dataRef.value) && s.add(`Frame ${t.frame.value} refers to the data \`${t.dataRef.value}\`, which no \`data\` block defines, so it shows no data from it.`, t.dataRef.range);
	});
	for (let t of e.children) {
		if (t.type !== `Note` && t.type !== `Gwt`) continue;
		let n = t.frame.value;
		if (!r.has(n) && !e.failedIds.has(n)) {
			let e = t.type === `Note` ? `This note` : "This `gwt`";
			c.add(`${e} is on frame ${t.frame.value}, which no frame has.`, t.frame.range);
		}
	}
	a.report(t, `EVENTMODELING_INVALID_SOURCE`), o.report(t, `EVENTMODELING_UNKNOWN_SOURCE`), s.report(t, `EVENTMODELING_UNKNOWN_DATA`), c.report(t, `EVENTMODELING_UNKNOWN_FRAME`);
}
const mT = A(...bw), hT = [
	Y.Tf,
	Y.Timeframe,
	Y.Rf,
	Y.Resetframe
], gT = [
	Y.Title,
	Y.AccTitle,
	Y.AccDescr
], _T = [
	...hT,
	Y.Entity,
	Y.Data,
	Y.Note,
	Y.Gwt,
	...gT
], vT = A(..._T), yT = [..._T, O.EOF], bT = [
	...yw,
	Y.When,
	Y.Then
], xT = [...yw, Y.Then], ST = [Y.Header], CT = [Y.Dot], wT = [Y.Arrow], TT = [Y.OpenRef], ET = [Y.Backtick], eE = [Y.Backtick, Y.DataInline], tE = new oe([
	["a statement such as `tf 01 evt Name`", _T],
	["`eventmodeling`", [Y.Header]],
	["a frame id such as `01`", [Y.FrameId]],
	["a kind (`ui`, `pcr`, `cmd`, `rmo` or `evt`)", yw],
	[`a name`, [Y.Id]],
	["`.` and a name", [Y.Dot]],
	["`->>` and a source frame id", [Y.Arrow]],
	["`[[data name]]`", [Y.OpenRef]],
	["`]]`", [Y.CloseRef]],
	["a data type such as `json`", bw],
	["inline data such as `{ … }` or `\"…\"`", [Y.DataInline]],
	["a data block: `{`, its lines, then `}` on a line of its own", [Y.DataBlock]],
	["`` ` ``", [Y.Backtick]],
	["`given`", [Y.Given]],
	["`when`", [Y.When]],
	["`then`", [Y.Then]],
	[`the end of the text`, [O.EOF]]
]), nE = {
	view: (e, t) => eT(e, t).view,
	lex: function(e, t, n) {
		return new Ew(e, t, n, Tw).run();
	},
	trivia: Sw,
	probeFollows: A(Y.Arrow, Y.OpenRef, Y.CloseRef, Y.Backtick, Y.Dot, Y.DataInline, Y.DataBlock),
	probeMode: Si({
		texts: Ci(Y.Title, Y.AccTitle, Y.AccDescr),
		accDescr: Y.AccDescr,
		other: function(e, t, n, r, i) {
			if (t === Y.LineComment) return `comment`;
			if (t === Y.BlockComment) return i < r ? `comment` : void 0;
			if (t === Y.Yaml) return i < n + e.slice(n, r).lastIndexOf(`---`) + 3 ? `yaml` : void 0;
			if (t === Y.DataInline || t === Y.DataBlock) return i < function(e, t, n, r) {
				return r === Y.DataBlock ? t + e.slice(t, n).lastIndexOf(`}`) + 1 : n;
			}(e, n, r, t) ? `data` : void 0;
		}
	})
}, rE = Object.values(xw);
function iE(e, t = {}) {
	return new aE(e, t).parse();
}
var aE = class extends ir {
	opts;
	children = [];
	frames = [];
	relations = 0;
	stepKinds = /* @__PURE__ */ new Map();
	from = 0;
	frameIds = /* @__PURE__ */ new Map();
	failedIds = /* @__PURE__ */ new Set();
	pending;
	title;
	accTitle;
	accDescr;
	constructor(e, t) {
		let n = t.preprocessed;
		super(e, n ?? _(e), !n, nE, t.probe), this.opts = t;
		let r = this.probe;
		r && (r.mode === `comment` || r.mode === `yaml`) && r.outside(r.mode);
	}
	parse() {
		this.statement(() => this.header()), this.document();
		let e = dT({
			children: this.children,
			frames: this.frames,
			stepKinds: this.stepKinds,
			title: this.title,
			accTitle: this.accTitle,
			accDescr: this.accDescr,
			failedIds: this.failedIds
		}, this.st, this.pre.frontMatter?.title);
		return this.finishModel(e, this.children, this.opts);
	}
	displayed(e = this.i) {
		return this.readToken(e, rT);
	}
	expectText(e, t) {
		let n = this.expect(e, t);
		return {
			value: this.displayed(n),
			range: this.range(n)
		};
	}
	text() {
		let e = this.range(), t = this.displayed();
		return this.i++, {
			value: t,
			range: e
		};
	}
	end() {
		return this.t.end[this.i - 1] ?? 0;
	}
	found(e = this.i) {
		if (this.kind(e) === O.EOF) return `the end of the text`;
		let t = this.displayed(e).trim(), n = t.split(`
`, 1)[0] ?? ``;
		return n.length > 24 || n !== t ? `\`${n.slice(0, 24)}…\`` : `\`${n}\``;
	}
	fail(e, t) {
		this.kind() === O.Error && this.badCharacters();
		let n = tE.names(e), r = t ?? this.explain(e), i = `Expected ${c(n)}, got ${this.found()}${r ? `; ${r}` : ``}.`;
		throw this.st.diagnostics.error(`UNEXPECTED`, i, this.range(), { expected: n }), k;
	}
	badCharacters() {
		let e = this.range(), t = this.displayed(), n = t.charAt(0);
		if (n === `"` || n === `'`) throw this.st.diagnostics.error(`UNCLOSED_STRING`, `Unclosed quote: the \`${n}\` has no closing \`${n}\` on its line. Inline data in quotes ends on the line it starts.`, e, { expected: [`\`${n}\``] }), k;
		if (n === `{`) throw this.st.diagnostics.error(`UNCLOSED_DATA`, "Unclosed data: the `{` is not closed. Inline data ends with `}` on its line; a data block starts a new line after `{` and ends with `}` on a line of its own.", e, { expected: ["`}`"] }), k;
		let r = t.length > 24 ? `${t.slice(0, 24)}…` : t, i = /^[\w.]*$/.test(t) ? `` : "; names are ASCII letters, digits and `_`, and start with a letter or `_`";
		throw this.st.diagnostics.error(`UNEXPECTED_CHARACTER`, `Unexpected character \`${r}\`${i}.`, e), k;
	}
	explain(e) {
		let t = this.kind(), n = t === O.EOF ? `` : this.displayed();
		if (e.includes(Y.Tf)) return this.explainStatement(t, n);
		if (e.includes(Y.Id) && _w.has(n)) return `\`${n}\` is a keyword and cannot be a name`;
		if (e.includes(Y.Id) && t === Y.FrameId) return "a name starts with a letter or `_`";
		if (t === Y.FrameId && e.includes(Y.Ui)) return `a frame id has one to three digits`;
		if (t === Y.DataBlock && e.includes(Y.DataInline)) return "inline data stays on one line; write a multi-line block as `data Name { … }` and refer to it with `[[Name]]`";
		if (t === Y.DataInline && e.includes(Y.DataBlock)) return "a block starts a new line after `{`, and its `}` stands on a line of its own";
		if (t === Y.Dot && e.includes(Y.Then)) return "a `gwt` step names an entity without a `.`";
	}
	explainStatement(e, t) {
		if (e === Y.Id) {
			let e = rE.find((e) => t === e);
			if (e) return `\`${e}\` is read only after another statement on the same line, as in \`eventmodeling ${e}${e === `title` ? ` My model` : `: …`}\``;
			if (_w.has(t.toLowerCase())) return `keywords are written in lower case`;
		}
		if (e === Y.Header) return "an event model has one `eventmodeling`, at its start";
		if (e === Y.DataBlock) return "inline data after a frame stays on one line; write a multi-line block as `data Name { … }` and refer to it with `[[Name]]`";
		if (e === Y.Arrow || e === Y.OpenRef || e === Y.DataInline) return "a frame takes its parts in this order: `->>` sources, then `[[data]]`, then inline data";
		if (e === Y.Backtick) return "a data type goes right before its data, as in `` `json` { … } ``";
	}
	statement(e) {
		this.from = this.i, super.statement(e);
	}
	recover() {
		let { from: e } = this;
		this.probe?.freeze(), this.pending !== void 0 && this.failedIds.add(this.pending), this.pending = void 0;
		let t = this.i > e && this.startsStatement(this.i);
		this.i = hn(this.t, t ? this.i : Math.max(this.i + 1, e + 1), vT);
	}
	startsStatement(e) {
		let t = this.kind(e);
		if (vT[t] !== 1) return !1;
		let n = this.kind(e + 1);
		return t === Y.Data || t === Y.Entity ? n === Y.Id : t === Y.Title || t === Y.AccTitle || t === Y.AccDescr || n === Y.FrameId;
	}
	header() {
		if (this.tested(ST), this.kind() !== Y.Header) {
			let e = (this.kind() === O.EOF ? `` : this.displayed()).toLowerCase().startsWith(`eventmodeling`) ? "an event model starts with `eventmodeling`, in lower case and followed by a blank or a line break" : "an event model starts with `eventmodeling`";
			this.fail([Y.Header], e);
		}
		let e = this.range(this.i++);
		this.st.statement(`header`, e), this.children.push({
			id: `eventmodeling`,
			type: `Header`,
			range: e
		});
	}
	document() {
		for (;;) {
			this.tested(yT);
			let e = this.kind();
			if (e === O.EOF) return;
			this.statement(() => this.dispatch(e));
		}
	}
	dispatch(e) {
		e === Y.Tf || e === Y.Timeframe || e === Y.Rf || e === Y.Resetframe ? this.frame() : e === Y.Entity ? this.entity() : e === Y.Data ? this.dataBlock() : e === Y.Note ? this.note() : e === Y.Gwt ? this.gwt() : e === Y.Title || e === Y.AccTitle || e === Y.AccDescr ? this.textLine(e) : this.fail(yT);
	}
	done(e, t) {
		this.children.push(e), this.st.statement(t, e.range);
	}
	kindOf() {
		this.tested(yw);
		let e = vw[this.kind()];
		return e === void 0 && this.fail(yw), {
			text: this.text(),
			kind: e
		};
	}
	qualifiedName() {
		let e = this.expectText(Y.Id), t = e.value;
		for (; this.tested(CT), this.kind() === Y.Dot;) this.i++, t += `.${this.expectText(Y.Id, "a name goes after each `.`").value}`;
		return {
			value: t,
			range: {
				start: e.range.start,
				end: this.end()
			}
		};
	}
	data(e) {
		let t;
		this.tested(ET), this.kind() === Y.Backtick && (this.i++, this.tested(bw), mT[this.kind()] !== 1 && this.fail(bw), t = this.text(), this.expect(Y.Backtick));
		let n = this.expectText(e), r = {
			text: aT(n.value),
			range: n.range
		};
		return t && (r.type = t), r;
	}
	frame() {
		let e = this.kind(), t = this.text(), n = this.expectText(Y.FrameId);
		this.pending = n.value, this.duplicate(n);
		let { text: r, kind: i } = this.kindOf(), a = this.qualifiedName(), s = {
			id: ``,
			type: `Frame`,
			range: {
				start: t.range.start,
				end: 0
			},
			keyword: t,
			reset: e === Y.Rf || e === Y.Resetframe,
			frame: n,
			kind: r,
			name: a,
			children: []
		};
		for (; this.tested(wT), this.kind() === Y.Arrow;) {
			let e = this.range(this.i++).start, t = this.expectText(Y.FrameId);
			s.children.push({
				id: ``,
				type: `Source`,
				range: {
					start: e,
					end: t.range.end
				},
				frame: t
			});
			let n = {
				start: e,
				end: t.range.end
			};
			o(this.st.diagnostics, `maxEdges`, ++this.relations, this.opts.maxEdges, `relations`, n);
		}
		this.tested(TT), this.kind() === Y.OpenRef && (this.i++, s.dataRef = this.expectText(Y.Id), this.expect(Y.CloseRef)), this.tested(eE), (this.kind() === Y.Backtick || this.kind() === Y.DataInline) && (s.data = this.data(Y.DataInline)), s.range.end = this.end(), s.id = this.id(`frame:${n.value}`);
		for (let e of s.children) e.id = this.id(`relation:${e.frame.value}->${n.value}`);
		this.frameIds.has(n.value) || this.frameIds.set(n.value, n.range), this.pending = void 0, this.frames.push({
			node: s,
			kind: i
		}), o(this.st.diagnostics, `maxNodes`, this.frames.length, this.opts.maxNodes, `frames`, s.range), this.done(s, `frame`);
	}
	duplicate(e) {
		let t = this.frameIds.get(e.value);
		t && this.st.diagnostics.error(`EVENTMODELING_DUPLICATE_FRAME`, `Duplicate event modeling frame ID "${e.value}". Give each frame its own id.`, e.range, { related: [{
			message: `First declared here.`,
			range: t
		}] });
	}
	entity() {
		let e = this.range(this.i++).start, t = this.qualifiedName(), n = {
			start: e,
			end: this.end()
		};
		this.done({
			id: this.id(`entity:${t.value}`),
			type: `Entity`,
			range: n,
			name: t
		}, `entity`);
	}
	dataBlock() {
		let e = this.range(this.i++).start, t = this.expectText(Y.Id), n = this.data(Y.DataBlock), r = {
			start: e,
			end: this.end()
		};
		this.done({
			id: this.id(`data:${t.value}`),
			type: `Data`,
			range: r,
			name: t,
			data: n
		}, `data`);
	}
	note() {
		let e = this.range(this.i++).start, t = this.expectText(Y.FrameId), n = this.data(Y.DataBlock), r = {
			start: e,
			end: this.end()
		};
		this.done({
			id: this.id(`note:${t.value}`),
			type: `Note`,
			range: r,
			frame: t,
			data: n
		}, `note`);
	}
	gwt() {
		let e = this.range(this.i++).start, t = this.expectText(Y.FrameId);
		this.expect(Y.Given);
		let n = this.steps(), r = [];
		this.tested(bT), this.kind() === Y.When ? (this.i++, r = this.steps()) : this.kind() !== Y.Then && this.fail(bT), this.tested(xT), this.kind() !== Y.Then && this.fail(xT), this.i++;
		let i = this.steps(), a = {
			start: e,
			end: this.end()
		}, o = {
			id: this.id(`gwt:${t.value}`),
			type: `Gwt`,
			range: a,
			frame: t
		};
		this.done({
			...o,
			given: n,
			when: r,
			then: i
		}, `gwt`);
	}
	steps() {
		let e = [];
		do {
			let { text: t, kind: n } = this.kindOf(), r = {
				kind: t,
				name: this.expectText(Y.Id)
			};
			this.stepKinds.set(r, n), e.push(r), this.tested(yw);
		} while (vw[this.kind()] !== void 0);
		return e;
	}
	textLine(e) {
		let t = this.text(), n = t.value.length - t.value.trimStart().length, r = {
			start: t.range.start + n,
			end: t.range.end
		};
		if (e === Y.Title) {
			let e = {
				id: this.id(`title`),
				type: `Title`,
				range: r,
				text: Ei(t.value)
			};
			this.title = e, this.done(e, `title`);
		} else if (e === Y.AccTitle) {
			let e = {
				id: this.id(`accTitle`),
				type: `AccTitle`,
				range: r,
				text: dr(t.value)
			};
			this.accTitle = e, this.done(e, `accTitle`);
		} else {
			let e = {
				id: this.id(`accDescr`),
				type: `AccDescr`,
				range: r,
				text: ur(t.value)
			};
			this.accDescr = e, this.done(e, `accDescr`);
		}
	}
};
function oE(e, t = _(e)) {
	return e.startsWith(`eventmodeling`, s(e, t));
}
const sE = (e) => e.route === `self`;
function cE(e, t = !1) {
	let n = e.number(`emBoxStrokeWidth`), r = {
		...t ? { laneSlot: on(e) } : {},
		kind: {
			ui: {
				fill: e.color(`emUiFill`),
				stroke: e.color(`emUiStroke`)
			},
			pcr: {
				fill: e.color(`emProcessorFill`),
				stroke: e.color(`emProcessorStroke`)
			},
			rmo: {
				fill: e.color(`emReadModelFill`),
				stroke: e.color(`emReadModelStroke`)
			},
			cmd: {
				fill: e.color(`emCommandFill`),
				stroke: e.color(`emCommandStroke`)
			},
			evt: {
				fill: e.color(`emEventFill`),
				stroke: e.color(`emEventStroke`)
			}
		},
		laneFill: e.color(`emSwimlaneBackgroundOdd`),
		laneStroke: e.color(`emSwimlaneBackgroundStroke`),
		relation: e.color(`emRelationStroke`),
		arrowhead: e.color(`emArrowhead`),
		text: e.color(`emTextColor`)
	};
	return {
		...r,
		laneText: e.value(`emSwimlaneLabelColor`) === e.value(`emTextColor`) ? r.text : e.color(`emSwimlaneLabelColor`),
		boxStrokeWidth: n === 1 ? void 0 : n,
		relationStrokeWidth: e.number(`emRelationStrokeWidth`)
	};
}
function lE(e, t, n, r) {
	let i = cE(n.theme, t.lanes.some((e) => e.turned)), a = fE(t, n.theme), o = dE(t.nameWeight, n.theme, `emNameFontWeight`);
	(function(e, t, n, r) {
		let { theme: i, config: a } = n, o = i.font();
		an(r, n, {
			name: `eventmodeling`,
			viewBox: t.bounds,
			maxWidth: function(e, t) {
				return En(e?.useMaxWidth, `boolean`, !0, (e) => t({
					code: s9,
					message: `Ignored eventmodeling.useMaxWidth: ${JSON.stringify(e)} is not true or false; using true`,
					path: `eventmodeling.useMaxWidth`
				}));
			}(a.eventmodeling, n.warn),
			title: e.accTitle,
			desc: e.accDescr,
			attrs: { "font-family": o }
		});
	})(e, t, n, r);
	let s = { "font-size": t.font.size };
	for (let [e, n] of t.lanes.entries()) pE(n, t.laneRadius, i.laneSlot?.(e), i, a, r);
	for (let e of t.boxes) mE(e, t.radius, o, i, s, r);
	let c = function(e, t) {
		let n = e.eventmodeling?.curve;
		if (n !== void 0 || e.curve !== void 0) return ot(e.curve, ae, t)(n);
	}(n.config, n.warn);
	for (let e of t.relations) hE(e, i, r, c);
	r.close();
}
function uE(e, t, n) {
	e.label(t.text, t.x + t.width / 2, t.y + t.height / 2, n);
}
const dE = (e, t, n) => e === void 0 || e === 400 ? void 0 : t.font(n);
function fE({ laneFont: e, laneSpacing: t }, n) {
	return {
		"font-size": e.size,
		"font-weight": dE(e.weight, n, `emSwimlaneLabelFontWeight`),
		"letter-spacing": t === 0 ? void 0 : t
	};
}
function pE(e, t, n, r, i, a) {
	let o = e.id;
	a.open(`g`, {
		class: `em-swimlane`,
		"data-id": o,
		"data-color-id": n?.id
	}), a.outline(`group`, `rect`, {
		"data-id": o,
		x: e.x,
		y: e.y,
		rx: t,
		width: e.width,
		height: e.height,
		fill: n?.fill ?? r.laneFill,
		stroke: n?.stroke ?? r.laneStroke
	});
	let s = e.label.text;
	if (e.turned) {
		let { x: t, y: n } = e.labelAt;
		a.label(s, t, n, {
			"data-id": o,
			fill: r.laneText,
			transform: y(-90, t, n),
			...i
		}), a.close();
	} else a.label({
		...s,
		left: !0
	}, e.labelAt.x + s.width / 2, e.label.y + s.height / 2, {
		"data-id": o,
		fill: r.laneText,
		...i
	}), a.close();
}
function mE(e, t, n, r, i, a) {
	let o = e.ast, s = r.kind[e.kind];
	a.open(`g`, {
		class: `em-box`,
		"data-id": o,
		"data-ast": o
	}), a.outline(`node`, `rect`, {
		"data-id": o,
		x: e.x,
		y: e.y,
		rx: t,
		width: e.width,
		height: e.height,
		fill: s.fill,
		stroke: s.stroke,
		"stroke-width": r.boxStrokeWidth
	});
	let c = {
		"data-id": o,
		fill: r.text,
		...i
	};
	uE(a, e.name, {
		...c,
		"font-weight": n
	}), e.data && uE(a, e.data, c), a.close();
}
function hE(e, t, n, r) {
	let i = r !== void 0 && !sE(e) ? function(e, t, n) {
		return fn(e, function(e) {
			return e.points.map((t, n) => ({
				x: t.x,
				y: t.y,
				axis: e.route === `along` || e.route === `under` && n === 2 ? `h` : `v`
			}));
		}(t), n, 0, J.headLength);
	}(n, e, r) : void 0;
	n.outline(`edge`, `path`, {
		class: `em-relation`,
		"data-id": e.id,
		"data-ast": e.astId,
		d: i?.d ?? gE(e, n),
		fill: `none`,
		stroke: t.relation,
		"stroke-width": t.relationStrokeWidth
	});
	let a = i ? a9({
		x: i.ex,
		y: i.ey
	}, i.edx, i.edy) : e.head;
	n.leaf(`polygon`, {
		"data-id": e.id,
		points: a.flatMap((e) => [e.x, e.y]),
		fill: t.arrowhead
	});
}
function gE(e, t) {
	let n = t.path();
	for (let [t, r] of e.points.entries()) t === 0 ? n.moveTo(r.x, r.y) : n.lineTo(r.x, r.y);
	return n.done();
}
const _E = function(e) {
	let t = e.split(` `), n = {};
	for (let e = 0; e < t.length; e += 4) {
		let r = t[e + 1], i = t[e + 2], a = t[e + 3];
		n[t[e]] = a === `-` ? {
			alias: r,
			kind: i
		} : {
			alias: r,
			kind: i,
			nested: a
		};
	}
	return n;
}(`emUiFill euf color - emUiStroke eus color - emProcessorFill epf color - emProcessorStroke eps color - emReadModelFill erf color - emReadModelStroke ers color - emCommandFill ecf color - emCommandStroke ecs color - emEventFill eef color - emEventStroke ees color - emSwimlaneBackgroundOdd elb color - emSwimlaneBackgroundStroke els color - emRelationStroke erl color - emArrowhead eah color - emTextColor etx color - emBoxRadius ebr length - emBoxStrokeWidth ebw length - emNameFontWeight enw weight - emRelationStrokeWidth erw length - emSwimlaneRadius elr length - emSwimlaneLabelColor elc color - emSwimlaneLabelFontSize elz length - emSwimlaneLabelFontWeight elw weight - emSwimlaneLabelLetterSpacing elp length -`), vE = {
	emBoxRadius: 3,
	emSwimlaneRadius: 3,
	emBoxStrokeWidth: 1,
	emRelationStrokeWidth: 1,
	emNameFontWeight: `bold`,
	emSwimlaneLabelFontWeight: `bold`,
	emSwimlaneLabelLetterSpacing: 0
}, yE = {
	fallback: `redux`,
	rules: {
		emUiFill: `mainBkg`,
		emUiStroke: `nodeBorder`,
		emProcessorFill: `mainBkg`,
		emProcessorStroke: `nodeBorder`,
		emCommandFill: xa(10),
		emCommandStroke: ba(10),
		emEventFill: xa(2),
		emEventStroke: ba(2),
		emReadModelFill: xa(4),
		emReadModelStroke: ba(4),
		emSwimlaneBackgroundOdd: `#fafafc`,
		emSwimlaneBackgroundStroke: `#e9eaf4`,
		emSwimlaneLabelColor: `#5b5e78`
	},
	tokens: {
		emBoxRadius: 8,
		emBoxStrokeWidth: 1.5,
		emRelationStrokeWidth: 1.5,
		emNameFontWeight: `normal`,
		emSwimlaneLabelFontSize: 12,
		emSwimlaneLabelFontWeight: 600,
		emSwimlaneLabelLetterSpacing: .4
	},
	dark: { rules: {
		emSwimlaneBackgroundOdd: `#191a28`,
		emSwimlaneBackgroundStroke: `#2a2c45`,
		emSwimlaneLabelColor: `#a9acd0`
	} }
}, bE = {
	id: `eventmodeling`,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	configDefaults: e9,
	labels: () => [],
	detector: (e) => oE(e),
	parse: (e, t) => {
		let { maxNodes: n, maxEdges: r } = t.limits ?? v(t.config);
		return iE(e, {
			preprocessed: t.preprocessed,
			maxNodes: n,
			maxEdges: r
		});
	},
	layout: (e, t) => TC(e, t),
	render: (e, t, n, r) => lE(e, t, n, r),
	theme: {
		vars: _E,
		rules: { light: {
			emUiFill: `#ffffff`,
			emUiStroke: `#dbdada`,
			emProcessorFill: `#edb3f6`,
			emProcessorStroke: `#b88cbf`,
			emReadModelFill: `#d3f1a2`,
			emReadModelStroke: `#a3b732`,
			emCommandFill: `#bcd6fe`,
			emCommandStroke: `#679ac3`,
			emEventFill: `#ffb778`,
			emEventStroke: `#c19a0f`,
			emSwimlaneBackgroundOdd: `#fafafa`,
			emSwimlaneBackgroundStroke: `#f0f0f0`,
			emRelationStroke: `canvasLineColor`,
			emArrowhead: `emRelationStroke`,
			emTextColor: `textColor`,
			emSwimlaneLabelColor: `emTextColor`,
			emSwimlaneLabelFontSize: `fontSize`
		} },
		families: {
			classic: {
				tokens: vE,
				dark: { rules: {
					emUiFill: `#2d2d2d`,
					emUiStroke: `#555555`,
					emProcessorFill: `#78517b`,
					emProcessorStroke: `#8a6d8c`,
					emReadModelFill: `#547c3e`,
					emReadModelStroke: `#6d8c5c`,
					emCommandFill: `#3e547c`,
					emCommandStroke: `#5c6d8c`,
					emEventFill: `#7c5f3e`,
					emEventStroke: `#8c755c`,
					emSwimlaneBackgroundOdd: `lightenHsl(background, 5%)`,
					emSwimlaneBackgroundStroke: `lightenHsl(background, 12%)`
				} }
			},
			redux: { fallback: `classic` },
			indigo: yE,
			neo: { fallback: `classic` }
		}
	}
};
var xE = e({
	default: () => bE,
	eventmodeling: () => bE
});
const SE = {
	icon: 14,
	iconGap: 4,
	descriptionGap: 16,
	highlightInset: 1,
	highlightRadius: 3,
	highlightOverhang: 8,
	highlightSlack: 2,
	highlightStroke: 1
};
function CE(e) {
	return {
		x: e.x,
		y: e.y - e.height / 2,
		width: e.width,
		height: e.height
	};
}
function wE(e, t) {
	let n = t / 2, r = Math.min(e.x1, e.x2), i = Math.min(e.y1, e.y2);
	return e.y1 === e.y2 ? {
		x: r,
		y: i - n,
		width: Math.abs(e.x2 - e.x1),
		height: t
	} : {
		x: r - n,
		y: i,
		width: t,
		height: Math.abs(e.y2 - e.y1)
	};
}
function TE(e) {
	let t = [CE(e.label)];
	return e.icon && t.push(e.icon.box), e.description && t.push(CE(e.description)), e.highlight && t.push(E(e.highlight.box, SE.highlightStroke / 2)), t;
}
const EE = () => void 0, eD = /[<\\\n\r]/, tD = /^(?!\s*[-+*]\s)[^<\\\n\r*_`]*$/, nD = (e) => tD.test(e) && !e.includes(`](`), rD = {
	name: `/`,
	directory: !0
};
function iD(e, t) {
	let n = aD(t), { rows: r, parents: i } = sD(e, n), a = cD(r, i, n.config), o = 0;
	for (let e of r) o = Math.max(o, e.box.x + e.box.width);
	o = lD(r, n, o), o = uD(r, o);
	let s = r[r.length - 1].box, c = s.y + s.height, { lineThickness: l } = n.config;
	return {
		rows: r,
		lines: a,
		lineThickness: l,
		width: o,
		height: c,
		bounds: dD(r, a, l, o, c)
	};
}
function aD(e) {
	let t = {
		family: e.theme.value(`fontFamily`),
		size: e.theme.number(`treeViewLabelFontSize`),
		weight: 400
	}, { ascent: n, descent: r } = e.measurer.metrics(t), i = n + r, a = (t, n, r) => {
		let a = te(t);
		return {
			text: a,
			font: n,
			style: r,
			x: 0,
			y: 0,
			width: a === `` ? 0 : e.measurer.width(a, n, r),
			height: a === `` ? 0 : i
		};
	}, o = {
		...t,
		weight: 700
	}, s = {
		config: e.config,
		warn: e.warn ?? EE,
		...e.inline ? { inline: e.inline } : {}
	};
	return {
		config: to(e.config.treeView, e.warn),
		measure: a,
		label: (n, r, c) => {
			let l = r ? o : t, u = r ? w.Bold : 0;
			if (!c && nD(n)) return a(n, l, u);
			let d = cn(c ? n.slice(1, -1) : n, { markdown: c }, s);
			if (d.markup === `plain` && !eD.test(n)) return a(n, l, u);
			let f = ne(d.text, l, 1 / 0, e.measurer, {
				...d,
				style: u,
				inline: e.inline
			}), p = te(n), m = oD(f, p, u);
			return m === void 0 ? function(e, t, n, r) {
				let i = e.lines.length, a = e.baselines ? e.height : r + (i - 1) * e.lineHeight;
				return {
					text: e.lines.map((e) => e.map((e) => e.text).join(``)).join(`
`),
					font: t,
					style: n,
					x: 0,
					y: 0,
					width: e.width,
					height: i === 0 ? 0 : a,
					runs: e
				};
			}(f, l, u, i) : m.text === p && p !== `` ? {
				text: p,
				font: l,
				style: u,
				x: 0,
				y: 0,
				width: m.width,
				height: i
			} : a(n, l, u);
		},
		font: t,
		bold: o
	};
}
function oD(e, t, n) {
	if (e.lines.length > 1) return;
	let r = e.lines[0] ?? [];
	if (r.length > 1) return;
	let i = r[0] ?? {
		text: ``,
		width: 0,
		style: n
	};
	if (!(i.style !== n || i.kind === `box` || i.link)) return i.text === t.replace(/[ \t]+/g, ` `).trim() ? i : void 0;
}
function sD(e, t) {
	let { config: n } = t, { rowIndent: r, paddingX: i, paddingY: a } = n, o = [], s = [], c = [[void 0, -1]], l = 0;
	for (; c.length > 0;) {
		let [u, d] = c.pop(), { name: f, directory: p } = u ?? rD, m = d < 0 ? 0 : o[d].depth + 1, h = m * (r + i), g = va(u ?? rD, n), _ = g === void 0 ? 0 : SE.icon + SE.iconGap, v = t.label(f, p, u?.markdown === !0), y = v.height + 2 * a, b = o.length;
		o.push({
			...u ? { node: u } : {},
			depth: m,
			text: f,
			directory: p,
			box: {
				x: h,
				y: l,
				width: v.width + 2 * i + _,
				height: y
			},
			label: {
				...v,
				x: h + i + _,
				y: l + y / 2
			},
			...g === void 0 ? {} : { icon: {
				name: g,
				box: {
					x: h + i,
					y: l + a,
					width: SE.icon,
					height: SE.icon
				}
			} }
		}), s.push(d), l += y;
		let x = u ? u.children : e.roots;
		for (let e = x.length - 1; e >= 0; e--) c.push([x[e], b]);
	}
	return {
		rows: o,
		parents: s
	};
}
function cD(e, t, n) {
	let { rowIndent: r, paddingX: i, lineThickness: a } = n, o = /* @__PURE__ */ new Map();
	t.forEach((e, t) => {
		e >= 0 && o.set(e, t);
	});
	let s = [], c = (t) => {
		let n = o.get(t);
		if (n === void 0) return;
		let r = e[t].box, c = e[n].box, l = r.x + i, u = c.y + c.height / 2 + a / 2;
		s.push({
			kind: `stem`,
			row: t,
			x1: l,
			y1: r.y + r.height,
			x2: l,
			y2: u
		});
	}, l = [];
	for (e.forEach((e, n) => {
		for (; l.length > 0 && l[l.length - 1] !== t[n];) c(l.pop());
		if (l.push(n), n === 0) return;
		let i = e.box.y + e.box.height / 2;
		s.push({
			kind: `branch`,
			row: n,
			x1: e.box.x - r,
			y1: i,
			x2: e.box.x,
			y2: i
		});
	}); l.length > 0;) c(l.pop());
	return s;
}
function lD(e, t, n) {
	if (!e.some((e) => e.node?.description !== void 0)) return n;
	let r = -1 / 0;
	for (let t of e) r = Math.max(r, t.label.x + t.label.width);
	let i = r + SE.descriptionGap, a = n;
	return e.forEach((n, r) => {
		let o = n.node?.description;
		if (o === void 0) return;
		let s = t.measure(o, t.font, w.Italic);
		e[r] = {
			...n,
			description: {
				...s,
				x: i,
				y: n.label.y
			}
		}, a = Math.max(a, i + s.width + t.config.paddingX);
	}), a;
}
function uD(e, t) {
	let n = t;
	return e.forEach((t, r) => {
		if (!xr(t.node)) return;
		let i = n - t.box.x + SE.highlightOverhang, a = {
			x: t.box.x,
			y: t.box.y + SE.highlightInset,
			width: i,
			height: Math.max(0, t.box.height - 2 * SE.highlightInset)
		};
		e[r] = {
			...t,
			highlight: {
				box: a,
				radius: SE.highlightRadius
			}
		}, n = Math.max(n, a.x + i + SE.highlightSlack);
	}), n;
}
function dD(e, t, n, r, i) {
	let a = new pe();
	a.add({
		x: 0 - n / 2,
		y: 0,
		width: r,
		height: i
	});
	for (let t of e) for (let e of TE(t)) a.add(e);
	for (let e of t) a.add(wE(e, n));
	return a.rect();
}
const fD = /[\w-]/;
function pD(e, t = _(e)) {
	let n = s(e, t);
	return e.startsWith(`treeView-beta`, n) ? !0 : e.startsWith(`treeView`, n) && !fD.test(e.charAt(n + 8));
}
const mD = [
	[
		`M`,
		10.59,
		4.59
	],
	[
		`A`,
		2,
		2,
		0,
		0,
		0,
		9.17,
		4
	],
	[
		`L`,
		4,
		4
	],
	[
		`A`,
		2,
		2,
		0,
		0,
		0,
		2,
		6
	],
	[
		`L`,
		2,
		18
	],
	[
		`A`,
		2,
		2,
		0,
		0,
		0,
		4,
		20
	],
	[
		`L`,
		20,
		20
	],
	[
		`A`,
		2,
		2,
		0,
		0,
		0,
		22,
		18
	],
	[
		`L`,
		22,
		8
	],
	[
		`A`,
		2,
		2,
		0,
		0,
		0,
		20,
		6
	],
	[
		`L`,
		12.83,
		6
	],
	[`Z`]
], hD = [
	[
		`M`,
		6,
		2
	],
	[
		`A`,
		2,
		2,
		0,
		0,
		0,
		4,
		4
	],
	[
		`L`,
		4,
		20
	],
	[
		`A`,
		2,
		2,
		0,
		0,
		0,
		6,
		22
	],
	[
		`L`,
		18,
		22
	],
	[
		`A`,
		2,
		2,
		0,
		0,
		0,
		20,
		20
	],
	[
		`L`,
		20,
		8.83
	],
	[
		`A`,
		2,
		2,
		0,
		0,
		0,
		19.41,
		7.41
	],
	[
		`L`,
		14.59,
		2.59
	],
	[
		`A`,
		2,
		2,
		0,
		0,
		0,
		13.17,
		2
	],
	[
		`L`,
		6,
		2
	],
	[`Z`],
	[
		`M`,
		13.5,
		3.9
	],
	[
		`L`,
		18.1,
		8.5
	],
	[
		`L`,
		14.5,
		8.5
	],
	[
		`A`,
		1,
		1,
		0,
		0,
		1,
		13.5,
		7.5
	],
	[
		`L`,
		13.5,
		3.9
	],
	[`Z`]
];
function gD(e, t) {
	let n = t / 24, r = g();
	for (let t of e) t[0] === `Z` ? r.close() : t[0] === `A` ? r.arcTo(t[1] * n, t[2] * n, t[3], t[4] === 1, t[5] === 1, t[6] * n, t[7] * n) : t[0] === `M` ? r.moveTo(t[1] * n, t[2] * n) : r.lineTo(t[1] * n, t[2] * n);
	return r.done();
}
function _D(e, t, n, r, i) {
	let { box: a, name: o } = n, s = function(e, t) {
		if (ma(e)) return e === `mermaid-treeview:folder` ? {
			d: gD(mD, t),
			fill: `currentColor`
		} : {
			d: gD(hD, t),
			fill: `currentColor`,
			"fill-rule": `evenodd`,
			"clip-rule": `evenodd`
		};
	}(o, a.width), c = s ? void 0 : t.icon?.(o, a.width, {
		paint: i,
		pending: !0
	});
	return c === `pending` || (e.open(`g`, {
		class: `treeView-node-icon`,
		"data-id": r,
		transform: C(a.x, a.y),
		color: i
	}), s ? e.leaf(`path`, s) : c ? ee(e, c) : ee(e, ya(a.width)), e.close(), s !== void 0 || c !== void 0);
}
const vD = `currentColor`;
function yD(e, t) {
	let n = (e) => t.rows.some(e), r = n((e) => e.highlight), i = {
		label: e.color(`treeViewLabelColor`),
		line: t.lines.length > 0 ? e.color(`treeViewLineColor`) : vD,
		icon: n((e) => e.icon) ? e.color(`treeViewIconColor`) : vD,
		description: n((e) => e.description) ? e.color(`treeViewDescriptionColor`) : vD,
		highlightBg: r ? e.color(`treeViewHighlightBg`) : vD,
		highlightStroke: r ? e.color(`treeViewHighlightStroke`) : vD
	}, a = n((e) => e.directory) && e.value(`treeViewDirLabelColor`) !== e.value(`treeViewLabelColor`);
	return {
		...i,
		dirLabel: a ? e.color(`treeViewDirLabelColor`) : i.label
	};
}
function bD(e, t, n, r) {
	let i = yD(n.theme, t);
	(function(e, t, n, r) {
		let { theme: i, config: a } = n, { x: o, y: s, width: c, height: l } = t.bounds, u = i.font();
		an(r, n, {
			name: `treeView`,
			viewBox: [
				o,
				s,
				c,
				l
			],
			maxWidth: no(a.treeView),
			title: e.accTitle,
			desc: e.accDescr,
			attrs: { "font-family": u }
		});
	})(e, t, n, r), r.open(`g`, { class: `tree-view` });
	let a = [], { lines: o } = t, s = 0;
	t.rows.forEach((e, c) => {
		for (SD(e, i, n, r, a); s < o.length && xD(o[s], c + 1);) wD(o[s++], t, i, r);
	}), r.close(), r.close(), a.length > 0 && function(e, t) {
		oo(t, `ICON_NOT_RENDERED`, e, (t) => e.icon ? `Icons not rendered: ${t}. No icons extension draws them; treeView draws only its own file and folder icons, and a "?" square in their place.` : `Icons are not rendered without an icons extension: ${t}. TreeView draws only its own file and folder icons, and a "?" square in their place.`);
	}(n, [...new Set(a)]);
}
function xD(e, t) {
	return e.kind === `stem` || e.row < t;
}
function SD(e, t, n, r, i) {
	let a = e.node?.astId;
	r.open(`g`, {
		"data-id": a,
		"data-ast": a
	}), e.highlight && r.leaf(`rect`, {
		class: `treeView-highlight-bg`,
		"data-id": a,
		...e.highlight.box,
		rx: e.highlight.radius,
		fill: t.highlightBg,
		stroke: t.highlightStroke,
		"stroke-width": SE.highlightStroke
	}), e.icon && !_D(r, n, e.icon, a, t.icon) && i.push(e.icon.name);
	let o = e.node?.cssClass;
	CD(r, e.label, {
		class: `treeView-node-label${e.directory ? ` treeView-node-dir` : ``}${o ? ` ${o}` : ``}`,
		"data-id": a,
		fill: e.directory ? t.dirLabel : t.label
	}), e.description && CD(r, e.description, {
		class: `treeView-node-description`,
		"data-id": a,
		fill: t.description
	}), r.close();
}
function CD(e, t, n) {
	if (t.runs) {
		let r = {
			...t.runs,
			height: t.height,
			left: !0
		};
		e.label(r, t.x + t.width / 2, t.y, {
			...n,
			"font-size": t.font.size,
			"font-weight": t.style & w.Bold ? `bold` : void 0
		});
	} else e.open(`text`, {
		...n,
		x: t.x,
		y: t.y,
		"dominant-baseline": `middle`,
		"font-size": t.font.size,
		"font-weight": t.style & w.Bold ? `bold` : void 0,
		"font-style": t.style & w.Italic ? `italic` : void 0,
		"xml:space": `preserve`
	}), e.text(t.text), e.close();
}
function wD(e, t, n, r) {
	r.leaf(`line`, {
		class: `treeView-node-line`,
		"data-id": t.rows[e.row].node?.astId,
		x1: e.x1,
		y1: e.y1,
		x2: e.x2,
		y2: e.y2,
		stroke: n.line,
		"stroke-width": t.lineThickness
	});
}
const TD = function(e) {
	let t = e.split(` `), n = {};
	for (let e = 0; e < t.length; e += 4) {
		let r = t[e + 1], i = t[e + 2], a = t[e + 3];
		n[t[e]] = a === `-` ? {
			alias: r,
			kind: i
		} : {
			alias: r,
			kind: i,
			nested: a
		};
	}
	return n;
}(`treeViewLabelFontSize tvf length labelFontSize treeViewLabelColor tvl color labelColor treeViewDirLabelColor tvr color dirLabelColor treeViewLineColor tvn color lineColor treeViewIconColor tvi color iconColor treeViewDescriptionColor tvd color descriptionColor treeViewHighlightBg tvh color highlightBg treeViewHighlightStroke tvk color highlightStroke`), ED = {
	treeViewLabelColor: `black`,
	treeViewDirLabelColor: `treeViewLabelColor`,
	treeViewLineColor: `black`,
	treeViewIconColor: `#546e7a`,
	treeViewDescriptionColor: `#6a9955`,
	treeViewHighlightStroke: `#ffc107`
}, eO = {
	tokens: { treeViewLabelFontSize: 16 },
	values: { treeViewHighlightBg: `rgba(255, 193, 7, 0.15)` },
	dark: {
		rules: {
			treeViewLabelColor: `textColor`,
			treeViewLineColor: `lineColor`
		},
		values: { treeViewIconColor: `#90a4ae` }
	}
};
function tO(e, t) {
	let n = to(t), r = /* @__PURE__ */ new Set();
	for (let t of e.nodes) {
		let e = va(t, n);
		e !== void 0 && !ma(e) && r.add(e);
	}
	return Object.freeze([...r]);
}
const nO = {
	id: `treeView`,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	configDefaults: eo,
	detector: (e) => pD(e),
	parse: (e, t) => {
		let { maxNodes: n, maxDepth: r } = t.limits ?? v(t.config), i = _a(e, {
			preprocessed: t.preprocessed,
			maxNodes: n,
			maxDepth: r
		}), a = tO(i.model, t.config.treeView);
		return {
			...i,
			model: Object.freeze({
				...i.model,
				glyphIcons: a
			})
		};
	},
	icons: (e) => e.glyphIcons ?? tO(e, void 0),
	layout: (e, t) => iD(e, t),
	render: (e, t, n, r) => bD(e, t, n, r),
	theme: {
		section: `treeView`,
		vars: TD,
		rules: { light: ED },
		families: {
			classic: eO,
			redux: eO,
			indigo: {
				fallback: `redux`,
				rules: {
					treeViewLabelColor: `textColor`,
					treeViewLineColor: `nodeBorder`,
					treeViewDirLabelColor: `ifSet(treeViewLabelColor, #2f3391)`
				},
				dark: { rules: { treeViewDirLabelColor: `ifSet(treeViewLabelColor, #b9bcff)` } }
			},
			neo: { fallback: `redux` }
		}
	}
};
var rO = e({
	default: () => nO,
	treeView: () => nO
});
function iO(e) {
	let t = -1 / 0;
	for (let n of e) for (let e of n.entries) e.value > t && (t = e.value);
	return t === -1 / 0 ? 0 : t;
}
const aO = {
	useMaxWidth: !0,
	width: 600,
	height: 600,
	marginTop: 50,
	marginRight: 50,
	marginBottom: 50,
	marginLeft: 50,
	axisScaleFactor: 1,
	axisLabelFactor: 1.05,
	curveTension: .17
}, oO = {
	min: 1,
	wants: `a number of 1 or more`
}, sO = {
	width: oO,
	height: oO,
	marginTop: le,
	marginRight: le,
	marginBottom: le,
	marginLeft: le,
	axisScaleFactor: le,
	axisLabelFactor: le,
	curveTension: {
		min: 0,
		max: 1,
		wants: `a number from 0 to 1`
	}
}, cO = aO;
function lO(e, t) {
	let n = { ...cO }, r = it(`radar`, `RADAR_CONFIG_INVALID`, e, t);
	for (let e of Object.keys(sO)) n[e] = r(e, cO[e], sO[e]);
	return n;
}
const uO = {
	labelPad: 4,
	anchorThreshold: .01,
	legendRow: 20,
	legendTextGap: 4,
	legendFactor: .75,
	legendLabelGap: 4,
	titleLabelGap: 4
}, dO = 2 * Math.PI, fO = () => void 0;
function pO(e, t) {
	let n = {
		x: e.marginLeft + e.width / 2,
		y: e.marginTop + e.height / 2
	};
	return {
		center: n,
		radius: Math.min(e.width, e.height) / 2,
		n: t,
		angle: (e) => dO * e / t - Math.PI / 2,
		toward: (e, t) => ({
			x: n.x + t * Math.cos(e),
			y: n.y + t * Math.sin(e)
		})
	};
}
function mO(e, t) {
	var n;
	let r = lO(t.config.radar, t.warn ?? fO), { theme: i } = t, a = i.value(`fontFamily`), o = (e) => ({
		family: a,
		size: e,
		weight: 400
	}), s = {
		axis: o(i.number(`radarAxisLabelFontSize`)),
		legend: o(i.number(`radarLegendFontSize`)),
		title: o(i.number(`fontSize`))
	}, c = {
		axis: i.number(`radarAxisStrokeWidth`),
		curve: i.number(`radarCurveStrokeWidth`),
		graticule: i.number(`radarGraticuleStrokeWidth`)
	}, l = t.inline ? { inline: t.inline } : {}, u = {
		config: t.config,
		warn: t.warn ?? fO,
		...l
	}, d = (e, n, r = !1) => {
		let i = r ? e.slice(1, -1) : e, a = cn(i, { markdown: r }, u);
		return ne(a.text, n, 1 / 0, t.measurer, {
			...l,
			...a
		});
	}, f = e.axes.map((e) => d(e.label, s.axis, e.markdown)), p = e.options.showLegend ? e.curves.map((e) => d(e.label, s.legend, e.markdown)) : [], m = e.title === void 0 ? void 0 : d(e.title, s.title), h = pO(r, e.axes.length), { center: g, radius: _ } = h, { graticule: v } = e.options, y = (n = e.options.ticks, Number.isFinite(n) && n > 0 ? n : 0), b = hO(v, y, h), x = _ * r.axisScaleFactor, S = _ * r.axisLabelFactor + uO.labelPad, C = e.axes.map((e, t) => {
		let n = h.angle(t), r = bO(Math.cos(n), `start`, `end`, `middle`), i = bO(Math.sin(n), `hanging`, `auto`, `central`), a = h.toward(n, S);
		return {
			index: t,
			ast: e.astId,
			angle: n,
			end: h.toward(n, x),
			anchor: a,
			textAnchor: r,
			baseline: i,
			label: SO(f[t], a, r, i)
		};
	}), { min: ee } = e.options, w = e.options.max ?? iO(e.curves), T = [];
	e.curves.forEach((e, t) => {
		if (h.n === 0 || e.entries.length !== h.n) return;
		let n = e.entries.map((e, t) => h.toward(h.angle(t), gi(e.value, ee, w, _)));
		T.push({
			index: t,
			ast: e.astId,
			slot: t % 12,
			points: n,
			segments: v === `circle` ? _r(n, r.curveTension) : []
		});
	});
	let te = gO({
		model: e,
		labels: p,
		config: r,
		center: g,
		swatchSize: i.number(`radarLegendBoxSize`),
		axisLabels: C.map((e) => e.label)
	}), E = m && vO(m, g, C.map((e) => e.label)), D = new wO();
	D.add({
		x: 0,
		y: 0,
		width: r.width + r.marginLeft + r.marginRight,
		height: r.height + r.marginTop + r.marginBottom
	});
	let re = c.graticule / 2;
	for (let e of b) if (e.points.length === 0) D.addDisc(g, e.radius + re);
	else for (let t of e.points) D.addDisc(t, re);
	for (let e of C) D.addDisc(g, c.axis / 2), D.addDisc(e.end, c.axis / 2), D.add(e.label);
	for (let e of T) {
		for (let t of e.points) D.addDisc(t, c.curve / 2);
		for (let t of e.segments) D.addDisc(t.c1, c.curve / 2), D.addDisc(t.c2, c.curve / 2);
	}
	for (let e of te) D.add(e.swatch), D.add(e.label);
	return E && D.add(E), {
		center: g,
		radius: _,
		axisLength: x,
		labelRadius: S,
		graticule: v,
		ticks: y,
		min: ee,
		max: w,
		rings: b,
		spokes: C,
		curves: T,
		legend: te,
		...E ? { title: E } : {},
		strokes: c,
		fonts: s,
		bounds: D.rect()
	};
}
function hO(e, t, n) {
	if (e === `polygon` && n.n === 0) return [];
	let r = [];
	for (let i = 1; i <= Math.ceil(t); i++) {
		let a = n.radius * i / t, o = e === `circle` ? [] : Array.from({ length: n.n }, (e, t) => n.toward(n.angle(t), a));
		r.push({
			radius: a,
			points: o
		});
	}
	return r;
}
function gO(e) {
	let { config: t, center: n, axisLabels: r } = e, i = n.x + uO.legendFactor * (t.width / 2 + t.marginRight);
	for (;;) {
		let t = _O(e, i), n = -1 / 0;
		for (let e of t) for (let t of r) (yO(e.swatch, t) || yO(e.label, t)) && (n = Math.max(n, t.x + t.width));
		if (n === -1 / 0) return t;
		i = n + uO.legendLabelGap;
	}
}
function _O(e, t) {
	let { model: n, labels: r, config: i, center: a, swatchSize: o } = e, { legendFactor: s, legendTextGap: c, legendRow: l } = uO, u = a.y - s * (i.height / 2 + i.marginTop);
	return r.map((e, r) => {
		let i = {
			index: r,
			ast: n.curves[r].astId,
			slot: r % 12,
			swatch: {
				x: t,
				y: u,
				width: o,
				height: o
			},
			label: {
				x: t + o + c,
				y: u,
				width: e.width,
				height: e.height,
				text: e
			}
		};
		return u += l + CO(e), i;
	});
}
function vO(e, t, n) {
	let r = SO(e, {
		x: t.x,
		y: 0
	}, `middle`, `hanging`);
	for (;;) {
		let e = n.find((e) => yO(r, e));
		if (!e) return r;
		r = {
			...r,
			y: e.y - uO.titleLabelGap - r.height
		};
	}
}
function yO(e, t) {
	return e.x < t.x + t.width && t.x < e.x + e.width && e.y < t.y + t.height && t.y < e.y + e.height;
}
function bO(e, t, n, r) {
	return e > uO.anchorThreshold ? t : e < -uO.anchorThreshold ? n : r;
}
const xO = {
	start: 0,
	middle: .5,
	end: 1
};
function SO(e, t, n, r) {
	let i = t.x - xO[n] * e.width, a = t.y - e.height / 2;
	return r === `hanging` ? a = t.y : r === `auto` && (a = t.y - e.baseline - CO(e)), {
		x: i,
		y: a,
		width: e.width,
		height: e.height,
		text: e
	};
}
function CO(e) {
	return Math.max(0, e.height - e.lineHeight);
}
var wO = class extends pe {
	addDisc(e, t) {
		this.add({
			x: e.x - t,
			y: e.y - t,
			width: 2 * t,
			height: 2 * t
		});
	}
};
const X = {
	RadarBetaColon: 16,
	RadarBeta: 17,
	ShowLegend: 18,
	Graticule: 19,
	Curve: 20,
	Ticks: 21,
	Axis: 22,
	Max: 23,
	Min: 24,
	Colon: 25,
	Comma: 26,
	LBracket: 27,
	RBracket: 28,
	LBrace: 29,
	RBrace: 30,
	GraticuleValue: 31,
	Boolean: 32,
	AccDescr: 33,
	AccTitle: 34,
	Title: 35,
	Number: 36,
	String: 37,
	Id: 38,
	Yaml: 39,
	Radar: 40
}, TO = [
	{
		kind: X.GraticuleValue,
		words: [`circle`, `polygon`]
	},
	{
		kind: X.Boolean,
		words: [`true`, `false`]
	},
	{
		kind: X.Title,
		words: [`title`]
	}
], EO = Ci(X.Title, X.AccTitle, X.AccDescr), ek = A(O.Comment, O.Directive, O.Space, X.Yaml);
X.RadarBetaColon, X.RadarBeta, X.Radar, X.ShowLegend, X.Graticule, X.Curve, X.Ticks, X.Axis, X.Max, X.Min, X.Colon, X.Comma, X.LBracket, X.RBracket, X.LBrace, X.RBrace, X.GraticuleValue, X.Boolean, X.AccDescr, X.AccTitle, X.Title, X.Number, X.String, X.Id, O.Newline, X.Yaml, O.Directive, O.Comment, O.Error;
const tk = [
	[`showLegend`, X.ShowLegend],
	[`graticule`, X.Graticule],
	[`curve`, X.Curve],
	[`ticks`, X.Ticks],
	[`axis`, X.Axis],
	[`max`, X.Max],
	[`min`, X.Min]
], nk = /* @__PURE__ */ new Map([
	[58, X.Colon],
	[44, X.Comma],
	[91, X.LBracket],
	[93, X.RBracket],
	[123, X.LBrace],
	[125, X.RBrace]
]), rk = TO.filter((e) => e.kind !== X.Title).flatMap((e) => e.words.map((t) => [t, e.kind])), ik = {
	accDescr: X.AccDescr,
	accTitle: X.AccTitle,
	title: X.Title,
	string: X.String,
	yaml: X.Yaml,
	trivia: ek,
	charsPerToken: 4
};
var ak = class extends rr {
	scan(e) {
		let t = this.text.charCodeAt(e), n = this.keywords(e);
		if (n < 0) {
			let r = nk.get(t);
			r !== void 0 && (n = this.match(r, e + 1));
		}
		return n < 0 && (n = this.terminal(e)), n < 0 && (n = this.accessibility(e)), n < 0 && d(t) && (n = this.number(e)), n < 0 && (t === 34 || t === 39) && (n = this.string(e, t)), n < 0 && m(t) && (n = this.match(X.Id, Sr(this.text, this.n, e))), n < 0 && (n = this.tail(e, t)), n;
	}
	keywords(e) {
		let { text: t } = this;
		if (t.startsWith(`radar-beta`, e)) {
			let n = e + 10, r = t.charCodeAt(n);
			return r === 58 ? this.match(X.RadarBetaColon, n + 1) : n >= this.n || p(r) || r === 37 && t.charCodeAt(n + 1) === 37 ? this.match(X.RadarBeta, n) : -1;
		}
		if (!this.seenToken && t.startsWith(`radar`, e)) {
			let n = e + 5, r = t.charCodeAt(n);
			if (n >= this.n || r === 58 || p(r) || r === 37 && t.charCodeAt(n + 1) === 37) return this.match(X.Radar, n);
		}
		return this.keywordOrId(e, tk, X.Id);
	}
	tail = vr(this.text, this.match.bind(this), this.directiveOrComment.bind(this), this.yaml.bind(this));
	terminal(e) {
		for (let [t, n] of rk) if (this.text.startsWith(t, e)) return this.match(n, e + t.length);
		return -1;
	}
	number(e) {
		let { text: t } = this, n = this.digits(e);
		if (t.charCodeAt(n) === 46 && d(t.charCodeAt(n + 1))) {
			let e = this.digits(n + 1);
			if (t.charCodeAt(e) !== 46) return this.match(X.Number, e);
			if (e - (n + 1) >= 2) return this.match(X.Number, e - 1);
		}
		return t.charCodeAt(e) === 48 ? this.match(X.Number, e + 1) : t.charCodeAt(n) === 46 ? n - e >= 2 ? this.match(X.Number, n - 1) : -1 : this.match(X.Number, n);
	}
};
const ok = {
	showLegend: !0,
	ticks: 5,
	max: null,
	min: 0,
	graticule: `circle`
};
function sk(e, t) {
	let n = e.axes.map((e) => Object.freeze({
		name: e.name,
		label: e.label ?? e.name,
		...e.markdown ? { markdown: e.markdown } : {},
		astId: e.id
	})), r = [], i = e.curves.map((e) => ck(e, n, r, t));
	n.length > 0 && lk(r, t);
	let a = mk(e, t);
	fk(e, i, a, t);
	let o = e.title || e.frontMatterTitle, s = e.title ? e.titleAstId : void 0;
	return {
		axes: Object.freeze(n),
		curves: Object.freeze(i),
		options: a,
		...o ? { title: o } : {},
		...s ? { titleAstId: s } : {},
		accTitle: e.accTitle,
		accDescr: e.accDescr
	};
}
function ck(e, t, n, r) {
	let i = (e) => Object.freeze({
		value: e.value,
		astId: e.id
	}), a = (t) => Object.freeze({
		name: e.name,
		label: e.label ?? e.name,
		...e.markdown ? { markdown: e.markdown } : {},
		entries: Object.freeze(t),
		astId: e.id
	}), o = e.children;
	if (o[0]?.axis === void 0) return a(o.map(i));
	if (t.length === 0) return r.error(`RADAR_NO_AXES`, `Axes must be populated before curves for reference entries`, e.range), a([]);
	let s = new Set(t.map((e) => e.name));
	for (let t of o) s.has(t.axis ?? ``) || n.push({
		entry: t,
		curve: e
	});
	let c = /* @__PURE__ */ new Map();
	for (let e of o) e.axis !== void 0 && !c.has(e.axis) && c.set(e.axis, e);
	let l = [], u;
	for (let e of t) {
		let t = c.get(e.name);
		t ? l.push(i(t)) : u ??= e;
	}
	return u && r.error(`RADAR_MISSING_ENTRY`, `Missing entry for axis ${u.label}`, e.range), a(l);
}
function lk(e, t) {
	let n = (e) => `\`${e.entry.axis ?? ``}\` in curve \`${e.curve.name}\` names no axis`, r = (e) => e.entry.axisRange ?? e.entry.range, [i, ...a] = e;
	if (!i) return;
	let o = a.length, s = o === 0 ? `` : ` (and ${o} more ${o === 1 ? `entry` : `entries`})`, c = [{
		message: `The curve \`${i.curve.name}\`.`,
		range: i.curve.range
	}, ...a.map((e) => ({
		message: `${n(e)}.`,
		range: r(e)
	}))];
	t.warning(`RADAR_UNKNOWN_AXIS`, `${n(i)}${s}: the value is ignored. Declare the axis with \`axis\`, or use the name of one.`, r(i), { related: c });
}
const uk = (e, t = ``) => ({
	message: `The curve \`${e.name}\`${t}.`,
	range: e.range
}), dk = (e) => `${e} ${e === 1 ? `value` : `values`}`;
function fk(e, t, n, r) {
	let i = e.axes.length, a = [], o = [];
	e.curves.forEach((e, n) => {
		i > 0 && t[n].entries.length === i ? a.push(e) : e.children[0]?.axis === void 0 && o.push(e);
	});
	let [s, ...c] = o;
	if (s) {
		let t = c.length, n = t === 0 ? `` : ` (and ${t} more ${t === 1 ? `curve` : `curves`})`, a = dk(s.children.length), o = e.axes[0];
		r.warning(`RADAR_CURVE_SKIPPED`, o ? `The curve \`${s.name}\` has ${a} for ${i} ${i === 1 ? `axis` : `axes`}${n}: it is not drawn. Give it one value per axis.` : `The curve \`${s.name}\` has ${a} and there is no axis${n}: it is not drawn. Declare the axes with \`axis\`.`, s.range, { related: [...c.map((e) => uk(e, `, with ${dk(e.children.length)}`)), ...o ? [{
			message: `The first of the ${i} axes.`,
			range: o.range
		}] : []] });
	}
	let l = n.max ?? iO(t);
	a.length !== 0 && l === n.min && pk(e, a, r);
}
function pk(e, t, n) {
	let r = e.options.get(`max`), i = e.options.get(`min`), a = (t) => `\`${t.name} ${e.src.slice(t.valueRange.start, t.valueRange.end)}\``, o = `every curve is drawn at the centre.`, s = `Every value is 0, so the chart has no range: ${o}`;
	r && i ? s = `${a(r)} and ${a(i)} are the same value: ${o}` : r ? s = `${a(r)} gives the chart no range, as values start at 0: ${o}` : i && (s = `${a(i)} is the largest value too, so the chart has no range: ${o}`);
	let c = r ?? i, l = [...r && i ? [{
		message: "The `min` option.",
		range: i.range
	}] : [], ...(c ? t : t.slice(1)).map((e) => uk(e, `, drawn at the centre`))];
	n.warning(`RADAR_EMPTY_RANGE`, s, (c ?? t[0]).range, { related: l });
}
function mk(e, t) {
	let n = (t, n) => e.options.get(t)?.value ?? n, r = n(`ticks`, ok.ticks), i = e.options.get(`ticks`);
	if (i && r > 32) {
		let n = e.src.slice(i.valueRange.start, i.valueRange.end);
		t.warning(`RADAR_TICKS_CLAMPED`, `\`ticks ${n}\` is more than 32: the chart draws 32 rings.`, i.valueRange, { related: [{
			message: "The `ticks` option that sets it.",
			range: i.range
		}] }), r = 32;
	}
	return Object.freeze({
		showLegend: n(`showLegend`, ok.showLegend),
		ticks: r,
		max: n(`max`, ok.max),
		min: n(`min`, ok.min),
		graticule: n(`graticule`, ok.graticule)
	});
}
const hk = [
	X.Title,
	X.AccTitle,
	X.AccDescr
], gk = [
	X.ShowLegend,
	X.Ticks,
	X.Max,
	X.Min,
	X.Graticule
], _k = [
	...hk,
	X.Axis,
	X.Curve,
	...gk
], vk = [
	..._k,
	O.Newline,
	O.EOF
], yk = [
	X.Radar,
	X.RadarBeta,
	X.RadarBetaColon,
	O.Newline
], bk = [O.Newline, O.EOF], xk = A(..._k), Sk = [
	O.Newline,
	X.Number,
	X.Id
], Ck = [O.Newline, X.Id], wk = [O.Newline, X.Number], Tk = [O.Newline, X.RBrace], Ek = A(...TO.map((e) => e.kind)), eA = (e) => c(e.map((e) => `\`${e}\``)), tA = (e) => eA(TO.find((t) => t.kind === e)?.words ?? []), nA = eA(TO.flatMap((e) => e.words)), rA = A(X.Colon, X.Comma, X.LBracket, X.RBracket, X.LBrace, X.RBrace, X.String), iA = {
	[X.ShowLegend]: {
		name: `showLegend`,
		value: X.Boolean
	},
	[X.Ticks]: {
		name: `ticks`,
		value: X.Number
	},
	[X.Max]: {
		name: `max`,
		value: X.Number
	},
	[X.Min]: {
		name: `min`,
		value: X.Number
	},
	[X.Graticule]: {
		name: `graticule`,
		value: X.GraticuleValue
	}
}, aA = new oe([
	["`radar` (or `radar-beta`)", [
		X.Radar,
		X.RadarBeta,
		X.RadarBetaColon
	]],
	["a statement such as `axis A, B` or `curve c{1, 2}`", [X.Axis, X.Curve]],
	["an option such as `ticks 5` or `showLegend false`", gk],
	["`title`, `accTitle:` or `accDescr`", hk],
	["a name such as `A`", [X.Id]],
	["a label such as `[\"Label\"]`", [X.LBracket]],
	["a label in quotes, such as `\"Label\"`", [X.String]],
	["`]`", [X.RBracket]],
	["`{` and the values", [X.LBrace]],
	["a value such as `42` or `3.5`", [X.Number]],
	["`:`", [X.Colon]],
	["`,`", [X.Comma]],
	["`}`", [X.RBrace]],
	[tA(X.Boolean), [X.Boolean]],
	[tA(X.GraticuleValue), [X.GraticuleValue]],
	[`a line break`, [O.Newline]],
	[`the end of the text`, [O.EOF]]
]);
function oA(e, t = {}) {
	return new cA(e, t).parse();
}
const sA = {
	lex: function(e, t, n) {
		return new ak(e, t, n, ik).run();
	},
	trivia: ek,
	probeFollows: rA,
	probeMode: Si({
		texts: EO,
		accDescr: X.AccDescr,
		string: X.String
	}),
	expected: aA
};
var cA = class extends ir {
	opts;
	inBraces = !1;
	children = [];
	axes = [];
	curves = [];
	options = /* @__PURE__ */ new Map();
	texts = {
		title: ``,
		accTitle: ``,
		accDescr: ``
	};
	titleAstId;
	constructor(e, t) {
		let n = t.preprocessed;
		super(e, n ?? _(e), !n, sA, t.probe), this.opts = t;
	}
	parse() {
		return this.statement(() => this.header()), this.document(), this.unresolved(), this.finishModel(this.model(), this.children, this.opts);
	}
	fail(e, t) {
		return this.kind() === X.Id && this.accessibilityName(this.range()), this.unexpected(e, t);
	}
	unmatched(e) {
		this.unclosedString(e);
		let t = this.raw(), n = ``;
		t === `;` ? n = "; `;` does not end a statement in a radar chart: start a new line" : t === `-` && /[0-9]/.test(this.src.charAt(e.end)) ? n = `; a radar chart has no negative values` : /^[0-9.]/.test(t) ? n = "; a value is a number such as `42` or `3.5`, with digits on both sides of a `.`" : t.charCodeAt(0) > 127 && (n = "; a name is ASCII letters, digits, `_` and `-`"), this.unexpectedChar(e, t, n);
	}
	accessibilityName(e) {
		let t = this.raw();
		if (t !== `accDescr` && t !== `accTitle`) return;
		let n = this.i + 1;
		for (; this.kind(n) === O.Newline;) n++;
		throw fr(this.st.diagnostics, t, this.kind(n) === X.LBrace, e), k;
	}
	failHint(e = []) {
		let t = this.kind(), n = this.kind(this.i - 1);
		if (e.includes(X.Id) && Ek[t] === 1) return this.keywordName(this.i);
		if (t === X.Id && Ek[n] === 1 && this.glued(this.i - 1)) return this.keywordName(this.i - 1);
		if (t === O.Newline && n === X.Comma && !this.inBraces) return "a list goes on after its `,` on the same line";
		if (t === O.Newline && (e.includes(X.LBrace) || e.includes(X.RBracket))) return "a curve's label and `{` go on the line of its name";
		if (t === X.Id && e.includes(X.Number) && /^[0-9]/.test(this.raw())) return "a value is a number such as `42` or `3.5`, with digits on both sides of a `.`";
		if (this.inBraces) return this.explainEntries(e);
		if (this.isHeaderToken(t)) return "a chart has one `radar` (or `radar-beta`), at its start";
	}
	isHeaderToken(e) {
		return e === X.Radar || e === X.RadarBeta || e === X.RadarBetaColon || e === X.Id && this.raw() === `radar`;
	}
	explainEntries(e) {
		let t = this.kind(), n = this.kind(this.i - 1);
		if (xk[t] === 1 && n === O.Newline) return "the curve's `{` has no `}`";
		if (t === X.Comma && n === O.Newline) return "a line break inside `{ }` may follow a `,`, not come before it";
		if (t === X.Number && e.includes(X.Id) || t === X.Id && e.includes(X.Number)) return "a curve has all positional values (`{1, 2}`) or all `axis: value` pairs (`{A: 1, B: 2}`)";
		if (t === X.Number || t === X.Id) return "separate the values with `,`";
		if (t === X.RBrace) return `a curve has at least one value`;
	}
	glued(e) {
		return (this.t.end[e] ?? 0) === (this.t.start[e + 1] ?? -1);
	}
	keywordName(e) {
		let t = this.raw(e).trim(), n = this.glued(e) && this.kind(e + 1) === X.Id ? t + this.raw(e + 1) : t;
		return `${n === t ? `\`${t}\` is a keyword` : `\`${n}\` starts with the keyword \`${t}\``}, and a name cannot be or start with ${nA}: rename it`;
	}
	recover() {
		this.probe?.freeze();
		let e = +!!this.inBraces, t = !this.inBraces && this.kind() === O.Newline;
		for (this.inBraces = !1;;) {
			let n = this.kind();
			if (n === O.EOF || e > 0 && xk[n] === 1 && this.kind(this.i - 1) === O.Newline) return;
			if (n === X.LBrace) e++;
			else if (n === X.RBrace) e = Math.max(0, e - 1);
			else if (n === O.Newline) {
				let n = this.i;
				for (; this.kind(n) === O.Newline;) n++;
				let r = xk[this.kind(n)] === 1;
				if (e === 0 && !t || r) return;
				t = !1, this.i = n;
				continue;
			}
			this.i++;
		}
	}
	header() {
		this.skipNewlines(yk);
		let e = this.kind();
		e !== X.Radar && e !== X.RadarBeta && e !== X.RadarBetaColon && this.fail([X.Radar], "a radar chart starts with `radar` or `radar-beta`");
		let t = this.range(this.i++);
		(e === X.Radar || e === X.RadarBeta) && (this.tested([X.Colon]), this.kind() === X.Colon && (t.end = this.range(this.i++).end)), this.st.statement(`header`, t), this.children.push({
			id: `radar`,
			type: `Header`,
			range: t
		});
	}
	document() {
		this.eachLine(vk, (e) => {
			hk.includes(e) ? this.text(e) : e === X.Axis ? this.list(`axis`, () => this.axis(), !0) : e === X.Curve ? this.list(`curve`, () => this.curve(), !0) : gk.includes(e) ? this.list(`option`, () => this.option(), !1) : this.fail(vk);
		});
	}
	list(e, t, n) {
		let r = this.range().start;
		n && this.i++;
		let i = t().end;
		for (; this.tested([X.Comma]), this.kind() === X.Comma;) this.i++, i = t().end;
		this.st.statement(e, {
			start: r,
			end: i
		});
	}
	eol() {
		this.tested(bk);
		let e = this.kind();
		e !== O.EOF && (e !== O.Newline && this.fail(bk, "`title`, `accTitle` and `accDescr` end their line"), this.i++);
	}
	label() {
		if (this.tested([X.LBracket]), this.kind() !== X.LBracket) return {};
		this.i++;
		let e = this.raw(this.expect(X.String));
		return this.expect(X.RBracket), Tr(e) ? {
			label: xi(e),
			markdown: !0
		} : { label: xi(e) };
	}
	counted(e) {
		let t = this.axes.length + this.curves.length;
		o(this.st.diagnostics, `maxNodes`, t, this.opts.maxNodes, `axes and curves`, e);
	}
	axis() {
		let e = this.expect(X.Id), t = this.range(e), n = this.raw(e), r = this.label(), i = {
			start: t.start,
			end: this.range(this.i - 1).end
		}, a = `axis:${n}`, o = this.id(a), s = {
			id: o,
			type: `Axis`,
			range: i,
			name: n,
			nameRange: t,
			...r
		};
		return this.children.push(s), this.axes.push(s), this.counted(i), this.st.symbol(n, `axis`, t, o === a ? `def` : `ref`), i;
	}
	curve() {
		let e = this.expect(X.Id), t = this.range(e), n = this.raw(e), r = this.label();
		this.expect(X.LBrace), this.inBraces = !0;
		let i = this.id(`curve:${n}`), a = this.entries(i);
		this.expect(X.RBrace), this.inBraces = !1;
		let o = {
			start: t.start,
			end: this.range(this.i - 1).end
		}, s = {
			id: i,
			type: `Curve`,
			range: o,
			name: n,
			nameRange: t,
			...r,
			children: a
		};
		return this.children.push(s), this.curves.push(s), this.counted(o), this.st.symbol(n, `curve`, t, `def`), o;
	}
	entries(e) {
		this.skipNewlines(Sk), this.tested([X.Number, X.Id]);
		let t = this.kind();
		t !== X.Number && t !== X.Id && this.fail([X.Number, X.Id]);
		let n = t === X.Id, r = [], i = /* @__PURE__ */ new Map();
		for (; r.push(n ? this.detailedEntry(e, i) : this.numberEntry(e, r.length)), this.tested([
			X.Comma,
			O.Newline,
			X.RBrace
		]), this.kind() === X.Comma;) this.i++, this.skipNewlines(n ? Ck : wk);
		return this.skipNewlines(Tk), r;
	}
	numberEntry(e, t) {
		let n = this.expect(X.Number), r = this.range(n);
		return {
			id: `${e}#${t}`,
			type: `Entry`,
			range: { ...r },
			value: Number(this.raw(n)),
			valueRange: r
		};
	}
	detailedEntry(e, t) {
		let n = this.expect(X.Id), r = this.range(n), i = this.raw(n);
		this.tested([X.Colon, X.Number]), this.kind() === X.Colon && this.i++;
		let a = this.expect(X.Number), o = this.range(a), s = (t.get(i) ?? 0) + 1;
		return t.set(i, s), this.st.symbol(i, `axis`, r, `ref`), {
			id: `${e}>${i}${s === 1 ? `` : `@${s}`}`,
			type: `Entry`,
			range: {
				start: r.start,
				end: o.end
			},
			axis: i,
			axisRange: r,
			value: Number(this.raw(a)),
			valueRange: o
		};
	}
	option() {
		this.tested(gk);
		let e = iA[this.kind()];
		e || this.fail(gk);
		let { name: t, value: n } = e, r = this.range(this.i++).start, i = this.expect(n), a = this.range(i), o = this.raw(i), s = o;
		n === X.Number ? s = Number(o) : n === X.Boolean && (s = o === `true`);
		let c = {
			start: r,
			end: a.end
		}, l = {
			id: this.id(`opt:${t}`),
			type: `Option`,
			range: c,
			name: t,
			value: s,
			valueRange: a
		};
		return this.children.push(l), this.options.set(t, l), c;
	}
	text(e) {
		let t = this.i++, { type: n, word: r } = EO[e] ?? cr, i = ca(this.src, this.range(t)), a = this.texts[r] = wi(n, this.raw(t)), o = this.id(r);
		n === `Title` && (this.titleAstId = o), this.children.push({
			id: o,
			type: n,
			range: i,
			text: a
		}), this.st.statement(r, i), this.eol();
	}
	unresolved() {
		let e = new Set(this.axes.map((e) => e.name)), { symbols: t } = this.st, n = 0;
		for (let r of t) (r.kind !== `axis` || e.has(r.name)) && (t[n++] = r);
		t.length = n;
	}
	model() {
		let { diagnostics: e } = this.st, t = sk({
			src: this.src,
			axes: this.axes,
			curves: this.curves,
			options: this.options,
			title: this.texts.title,
			titleAstId: this.titleAstId,
			accTitle: this.texts.accTitle,
			accDescr: this.texts.accDescr,
			frontMatterTitle: this.pre.frontMatter?.title
		}, e);
		e.list.sort((e, t) => e.range.start - t.range.start);
		let n = e.list.filter((e) => e.severity === `warning`);
		return Object.freeze({
			...t,
			warnings: Object.freeze(n)
		});
	}
};
const lA = /[\w-]/;
function uA(e, t = _(e)) {
	let n = s(e, t);
	return e.startsWith(`radar-beta`, n) ? !0 : e.startsWith(`radar`, n) && !lA.test(e.charAt(n + 5));
}
const dA = `currentColor`;
function fA(e, t) {
	let n = e.palette(`cScale`), r = t.title !== void 0 || t.spokes.length > 0 || t.legend.length > 0;
	return {
		slot: (e) => n[e] ?? dA,
		axis: t.spokes.length > 0 ? e.color(`radarAxisColor`) : dA,
		graticule: t.rings.length > 0 ? e.color(`radarGraticuleColor`) : dA,
		curveOpacity: e.number(`radarCurveOpacity`),
		graticuleOpacity: e.number(`radarGraticuleOpacity`),
		text: r ? e.color(`textColor`) : dA
	};
}
function pA(e, t, n, r) {
	let i = fA(n.theme, t);
	if (function(e, t, n, r) {
		let { theme: i, config: a } = n, o = i.font();
		an(r, n, {
			name: `radar`,
			viewBox: t.bounds,
			maxWidth: function(e) {
				return En(e?.useMaxWidth);
			}(a.radar),
			title: e.accTitle,
			desc: e.accDescr,
			attrs: { "font-family": o }
		});
	}(e, t, n, r), function(e, t, n) {
		let { center: r } = e, i = {
			class: `radarGraticule`,
			fill: t.graticule,
			"fill-opacity": t.graticuleOpacity,
			stroke: t.graticule,
			"stroke-width": e.strokes.graticule
		};
		for (let t of e.rings) t.points.length === 0 ? n.leaf(`circle`, {
			...i,
			cx: r.x,
			cy: r.y,
			r: t.radius
		}) : n.leaf(`polygon`, {
			...i,
			points: mA(t.points)
		});
	}(t, i, r), hA(t, i, r), _A(t, i, r), vA(t, i, r), t.title) {
		let n = e.titleAstId;
		r.label(t.title.text, Te(t.title), Ee(t.title), {
			class: `radarTitle`,
			"data-id": n,
			"data-ast": n,
			fill: i.text,
			"font-size": t.fonts.title.size
		});
	}
	r.close();
}
const mA = (e) => e.flatMap((e) => [e.x, e.y]);
function hA(e, t, n) {
	let { center: r } = e;
	for (let i of e.spokes) n.open(`g`, {
		"data-id": i.ast,
		"data-ast": i.ast
	}), n.leaf(`line`, {
		class: `radarAxisLine`,
		x1: r.x,
		y1: r.y,
		x2: i.end.x,
		y2: i.end.y,
		stroke: t.axis,
		"stroke-width": e.strokes.axis
	}), n.label(i.label.text, Te(i.label), Ee(i.label), {
		class: `radarAxisLabel`,
		fill: t.text,
		"font-size": e.fonts.axis.size
	}), n.close();
}
function gA(e, t, n) {
	let r = e[0];
	n.moveTo(r.x, r.y);
	for (let { c1: e, c2: r, to: i } of t) n.curveTo(e.x, e.y, r.x, r.y, i.x, i.y);
	return n.close().done();
}
function _A(e, t, n) {
	for (let r of e.curves) {
		let i = t.slot(r.slot), a = {
			class: `radarCurve-${r.slot}`,
			"data-id": r.ast,
			"data-ast": r.ast,
			fill: i,
			"fill-opacity": t.curveOpacity,
			stroke: i,
			"stroke-width": e.strokes.curve
		};
		e.graticule === `circle` ? n.leaf(`path`, {
			...a,
			d: gA(r.points, r.segments, n.path())
		}) : n.leaf(`polygon`, {
			...a,
			points: mA(r.points)
		});
	}
}
function vA(e, t, n) {
	for (let r of e.legend) {
		let i = t.slot(r.slot);
		n.open(`g`, { "data-id": r.ast }), n.leaf(`rect`, {
			class: `radarLegendBox-${r.slot}`,
			"data-id": r.ast,
			...r.swatch,
			fill: i,
			"fill-opacity": t.curveOpacity,
			stroke: i
		}), n.label({
			...r.label.text,
			left: !0
		}, Te(r.label), Ee(r.label), {
			class: `radarLegendText`,
			fill: t.text,
			"font-size": e.fonts.legend.size
		}), n.close();
	}
}
const yA = function(e) {
	let t = e.split(` `), n = {};
	for (let e = 0; e < t.length; e += 4) {
		let r = t[e + 1], i = t[e + 2], a = t[e + 3];
		n[t[e]] = a === `-` ? {
			alias: r,
			kind: i
		} : {
			alias: r,
			kind: i,
			nested: a
		};
	}
	return n;
}(`radarAxisColor rda color axisColor radarAxisStrokeWidth raw length axisStrokeWidth radarAxisLabelFontSize ral length axisLabelFontSize radarCurveOpacity rco opacity curveOpacity radarCurveStrokeWidth rcw length curveStrokeWidth radarGraticuleColor rgc color graticuleColor radarGraticuleOpacity rgo opacity graticuleOpacity radarGraticuleStrokeWidth rgw length graticuleStrokeWidth radarLegendBoxSize rlb length legendBoxSize radarLegendFontSize rlf length legendFontSize`), bA = {
	values: { radarGraticuleColor: `#DEDEDE` },
	tokens: {
		radarAxisStrokeWidth: 2,
		radarAxisLabelFontSize: 12,
		radarCurveOpacity: .5,
		radarCurveStrokeWidth: 2,
		radarGraticuleOpacity: .3,
		radarGraticuleStrokeWidth: 1,
		radarLegendBoxSize: 12,
		radarLegendFontSize: 12
	}
}, xA = {
	id: `radar`,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	configDefaults: aO,
	detector: (e) => uA(e),
	parse: (e, t) => oA(e, {
		preprocessed: t.preprocessed,
		maxNodes: (t.limits ?? v(t.config)).maxNodes
	}),
	labels: function(e) {
		return [
			...e.title === void 0 ? [] : [e.title],
			...e.axes.map((e) => e.label),
			...e.options.showLegend ? e.curves.map((e) => e.label) : []
		];
	},
	layout: (e, t) => mO(e, t),
	render: (e, t, n, r) => pA(e, t, n, r),
	theme: {
		section: `radar`,
		vars: yA,
		rules: { light: { radarAxisColor: `lineColor` } },
		families: {
			classic: bA,
			redux: bA,
			neo: bA,
			indigo: { fallback: `redux` }
		}
	}
};
var SA = e({
	default: () => xA,
	radar: () => xA
});
const CA = {
	useMaxWidth: !0,
	diagramPadding: 20
}, wA = CA;
function TA(e) {
	let t = 1 / 0, n = 1 / 0, r = -1 / 0, i = -1 / 0;
	for (let a of e) t = Math.min(t, a.x), n = Math.min(n, a.y), r = Math.max(r, a.x), i = Math.max(i, a.y);
	return {
		x: t,
		y: n,
		width: r - t,
		height: i - n
	};
}
function EA(e) {
	return e.length === 0 ? {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	} : TA(e.flatMap(rj));
}
const ej = (e) => TA(nj(e));
function tj(e, t, n) {
	let r = [e, n];
	for (let i of [`x`, `y`]) {
		let a = e[i] - 2 * t[i] + n[i];
		if (a === 0) continue;
		let o = (e[i] - t[i]) / a;
		if (o > 0 && o < 1) {
			let i = (e, t, n) => (1 - o) * (1 - o) * e + 2 * o * (1 - o) * t + o * o * n;
			r.push({
				x: i(e.x, t.x, n.x),
				y: i(e.y, t.y, n.y)
			});
		}
	}
	return TA(r);
}
const nj = (e) => [{
	x: e.x1,
	y: e.y1
}, {
	x: e.x2,
	y: e.y2
}], rj = (e) => [{
	x: e.x,
	y: e.y
}, {
	x: e.x + e.width,
	y: e.y + e.height
}], Z = {
	spineBase: 250,
	sidePool: 500,
	sideMin: 75,
	slotFactor: 2,
	leafFactor: .2,
	angle: 82 * Math.PI / 180,
	boneStub: 30,
	boneBase: 60,
	bonePerChild: 5,
	firstPairX: -20,
	labelOffset: 11,
	boxPadX: 20,
	boxPadY: 2,
	headMinWidth: 60,
	headMinHeight: 40,
	headPadX: 6,
	headPadY: 40,
	headLines: 2,
	headControl: 2.4,
	headTextNudge: 3,
	headFontSize: 14,
	headWeight: 600,
	labelWeight: 400,
	effectWrap: 110,
	subCauseWrap: 144,
	wrapReferenceSize: 16,
	arrowSize: 6,
	boneStroke: 2,
	subBoneStroke: 1,
	outlineStroke: 2
}, ij = (e) => e === `upper` ? -1 : 1, aj = (e) => e % 2 == 0, oj = () => void 0, sj = Math.cos(Z.angle), cj = Math.sin(Z.angle);
function lj(e, t, n) {
	let { diagramPadding: r } = function(e) {
		let t = rt(e?.diagramPadding);
		return { diagramPadding: t !== void 0 && t >= 0 ? t : wA.diagramPadding };
	}(t.config.ishikawa), i = t.theme.value(`fontFamily`), a = t.theme.number(`fontSize`), o = {
		head: {
			family: i,
			size: Z.headFontSize,
			weight: Z.headWeight
		},
		label: {
			family: i,
			size: a,
			weight: Z.labelWeight
		}
	}, s = t.inline ? { inline: t.inline } : {}, c = {
		config: t.config,
		warn: t.warn ?? oj,
		...s
	}, l = (e, n, r) => {
		let i = Er(e, c);
		return ne(i.text, n, r, t.measurer, {
			...s,
			...i,
			keepWords: !0,
			role: `node`
		});
	}, { effect: u, causes: d } = e;
	if (u === void 0) return {
		spineY: Z.spineBase,
		pairs: [],
		sides: {
			upper: Z.spineBase,
			lower: Z.spineBase
		},
		fonts: o,
		padding: r,
		bounds: E(EA([]), r)
	};
	let f = uj(d, a), p = Math.max(f.upper, Z.spineBase), m = Z.effectWrap * Z.headFontSize / Z.wrapReferenceSize, h = dj(u.ast, l(u.text, o.head, m), p), g = {
		font: o.label,
		wrap: Z.subCauseWrap * a / Z.wrapReferenceSize,
		measure: l
	}, _ = [], v = d.length > 0 ? Z.firstPairX : 0;
	for (let e = 0; e * 2 < d.length; e++) {
		let t = [e * 2, e * 2 + 1].flatMap((e) => {
			let t = d[e];
			if (t === void 0) return [];
			let r = yi(e), i = l(t.text, o.label, 1 / 0), a = {
				x: v,
				y: p
			};
			return [{
				cause: t,
				index: e,
				side: r,
				...hj(t, r, f[r], i, a, n)
			}];
		}), r = n ? gj(t, h) : 0, i = t.map((e) => yj(_j(e, -r), g));
		v -= r, _.push({
			x: v,
			causes: i
		});
		let a = 1 / 0;
		for (let e of i) {
			a = Math.min(a, e.label.x);
			for (let t of e.subCauses) a = Math.min(a, t.label.x);
		}
		v = a;
	}
	let y = {
		spine: {
			x1: v,
			y1: p,
			x2: 0,
			y2: p,
			stroke: Z.boneStroke
		},
		head: h,
		pairs: _
	};
	return {
		spineY: p,
		...y,
		sides: f,
		fonts: o,
		padding: r,
		bounds: E(EA(xj(y)), r)
	};
}
function uj(e, t) {
	let n = {
		upper: {
			total: 0,
			max: 0
		},
		lower: {
			total: 0,
			max: 0
		}
	};
	e.forEach((e, t) => {
		let r = n[yi(t)], i = gr(e.causes);
		r.total += i, r.max = Math.max(r.max, i);
	});
	let r = n.upper.total + n.lower.total, i = (e) => r > 0 ? Math.max(Z.sideMin, Z.sidePool * (e / r)) : Z.spineBase, a = Z.slotFactor * t;
	return {
		upper: Math.max(i(n.upper.total), n.upper.max * a),
		lower: Math.max(i(n.lower.total), n.lower.max * a)
	};
}
function dj(e, t, n) {
	let r = Math.max(Z.headMinWidth, t.width + Z.headPadX), i = Math.max(Z.headMinHeight, t.height * Z.headLines + Z.headPadY);
	return {
		ast: e,
		x: 0,
		y: n,
		width: r,
		height: i,
		top: {
			x: 0,
			y: n - i / 2
		},
		bottom: {
			x: 0,
			y: n + i / 2
		},
		control: {
			x: r * Z.headControl,
			y: n
		},
		stroke: Z.outlineStroke,
		label: {
			x: (r - t.width) / 2 + Z.headTextNudge,
			y: n - t.height / 2,
			width: t.width,
			height: t.height,
			text: t,
			anchor: {
				x: r / 2 + Z.headTextNudge,
				y: n
			}
		}
	};
}
function fj(e, t, n) {
	let { width: r, height: i } = e, a = Math.max(0, i - e.lineHeight) / 2, o = n.x - r, s = n.y - i / 2;
	return t === `cause` ? o = n.x - r / 2 : t === `up` ? s = n.y - a - e.baseline : t === `down` && (s = n.y - a), {
		x: o,
		y: s,
		width: r,
		height: i,
		text: e,
		anchor: n
	};
}
function pj(e, t) {
	let n = {
		x: e.x1,
		y: e.y1
	}, r = Math.hypot(e.x2 - e.x1, e.y2 - e.y1);
	if (r === 0) return {
		tip: n,
		left: n,
		right: n
	};
	let i = Z.arrowSize * t, a = (e.x2 - e.x1) / r, o = (e.y2 - e.y1) / r, s = {
		x: n.x + a * i,
		y: n.y + o * i
	}, c = -o * i / 2, l = a * i / 2;
	return {
		tip: n,
		left: {
			x: s.x + c,
			y: s.y + l
		},
		right: {
			x: s.x - c,
			y: s.y - l
		}
	};
}
function mj(e, t, n, r) {
	return {
		...e,
		depth: t,
		side: n,
		stroke: r,
		arrow: pj(e, r)
	};
}
function hj(e, t, n, r, i, a) {
	let o = ij(t), s = n * (e.causes.length > 0 ? 1 : Z.leafFactor), c = (r.height / 2 + Z.boxPadY - Z.labelOffset) / cj, l = a ? Math.max(s, c) : s, u = cj * l * o, d = {
		x1: i.x,
		y1: i.y,
		x2: i.x - sj * l,
		y2: i.y + u
	}, f = fj(r, `cause`, {
		x: d.x2,
		y: d.y2 + Z.labelOffset * o
	});
	return {
		seg: d,
		dy: u,
		label: f,
		box: {
			x: f.x - Z.boxPadX,
			y: f.y - Z.boxPadY,
			width: f.width + 2 * Z.boxPadX,
			height: f.height + 2 * Z.boxPadY
		}
	};
}
function gj(e, t) {
	let n = 0;
	for (let { box: r } of e) r.y < t.bottom.y && r.y + r.height > t.top.y && (n = Math.max(n, r.x + r.width - t.x));
	return n;
}
function _j(e, t) {
	if (t === 0) return e;
	let { seg: n, label: r, box: i } = e;
	return {
		...e,
		seg: {
			...n,
			x1: n.x1 + t,
			x2: n.x2 + t
		},
		label: {
			...r,
			x: r.x + t,
			anchor: {
				...r.anchor,
				x: r.anchor.x + t
			}
		},
		box: {
			...i,
			x: i.x + t
		}
	};
}
function vj(e, t) {
	let n = [], r = [], i = 0, a = (e) => t === `upper` ? [...e].reverse() : e, o = [{
		nodes: a(e.causes),
		at: 0,
		owner: void 0,
		ownerAst: e.ast,
		depth: 2
	}];
	for (; o.length > 0;) {
		let e = o[o.length - 1], t = e.nodes[e.at++];
		if (t === void 0) {
			o.pop(), aj(e.depth) && e.owner !== void 0 && (r[e.owner] = i++);
			continue;
		}
		let s = n.length;
		n.push({
			cause: t,
			depth: e.depth,
			parent: e.owner,
			parentAst: e.ownerAst
		});
		let c = aj(e.depth);
		c && (r[s] = i++), t.causes.length > 0 ? o.push({
			nodes: a(t.causes),
			at: 0,
			owner: s,
			ownerAst: t.ast,
			depth: e.depth + 1
		}) : c || (r[s] = i++);
	}
	return {
		entries: n,
		slots: r
	};
}
function yj(e, t) {
	let { cause: n, index: r, side: i, seg: a, dy: o, label: s, box: c } = e, l = ij(i), { entries: u, slots: d } = vj(n, i), f = (e) => a.y1 + o * ((e + 1) / (u.length + 1)), p = {
		seg: a,
		childCount: n.causes.length,
		placed: 0
	}, m = /* @__PURE__ */ new Map(), h = i === `upper` ? `up` : `down`, g = u.map((e, n) => {
		let r = d[n], a = f(r), o = e.parent === void 0 ? p : m.get(e.parent), s = o.seg, c = e.cause.causes.length, u, g;
		if (aj(e.depth)) {
			let e = s.y2 - s.y1, t = bj(s.x1, s.x2, e === 0 ? .5 : (a - s.y1) / e);
			u = {
				x1: t,
				y1: a,
				x2: t - (c > 0 ? Z.boneBase + c * Z.bonePerChild : Z.boneStub),
				y2: a
			}, g = `align`;
		} else {
			let e = o.placed++, t = bj(s.x1, s.x2, (o.childCount - e) / (o.childCount + 1));
			u = {
				x1: t,
				y1: s.y1,
				x2: t - sj * ((a - s.y1) / (cj * l)),
				y2: a
			}, g = h;
		}
		c > 0 && m.set(n, {
			seg: u,
			childCount: c,
			placed: 0
		});
		let _ = t.measure(e.cause.text, t.font, t.wrap);
		return {
			ast: e.cause.ast,
			parent: e.parentAst,
			depth: e.depth,
			kind: g,
			slot: r,
			bone: mj(u, e.depth, i, Z.subBoneStroke),
			label: fj(_, g, {
				x: u.x2,
				y: a
			})
		};
	});
	return {
		ast: n.ast,
		index: r,
		side: i,
		bone: mj(a, 1, i, Z.boneStroke),
		label: s,
		box: c,
		boxStroke: Z.outlineStroke,
		subCauses: g
	};
}
const bj = (e, t, n) => e + (t - e) * n;
function xj(e) {
	let { spine: t, head: n, pairs: r } = e, i = [E(ej(t), t.stroke / 2)];
	i.push(E(tj(n.bottom, n.control, n.top), n.stroke / 2), n.label);
	let a = (e) => [E(ej(e), e.stroke / 2), TA([
		e.arrow.tip,
		e.arrow.left,
		e.arrow.right
	])];
	for (let e of r) for (let t of e.causes) {
		i.push(...a(t.bone), E(t.box, t.boxStroke / 2), t.label);
		for (let e of t.subCauses) i.push(...a(e.bone), e.label);
	}
	return i;
}
const Sj = [`ishikawa`, `ishikawa-beta`], Cj = [...Sj].sort((e, t) => t.length - e.length), wj = (e) => e >= 65 && e <= 90 ? e + 32 : e;
function Tj(e, t, n = e.length) {
	for (let r of Cj) {
		let i = t + r.length;
		if (i > n || m(e.charCodeAt(i))) continue;
		let a = 0;
		for (; a < r.length && wj(e.charCodeAt(t + a)) === r.charCodeAt(a);) a++;
		if (a === r.length) return r.length;
	}
	return 0;
}
const Q = {
	Ishikawa: 16,
	CommentLine: 17,
	SpaceLine: 18,
	SpaceList: 19,
	Text: 20,
	Eof: 21
};
Q.Ishikawa, Q.CommentLine, Q.SpaceLine, Q.SpaceList, Q.Text, Q.Eof, O.Newline;
const Ej = {
	charsPerToken: 8,
	crlf: `fold`,
	dropSpace: !0
};
function eM(e, t, n) {
	let r = new tM(e, t, n, Ej).run();
	return {
		tokens: r,
		text: (t) => at(e, r.start[t] ?? 0, r.end[t] ?? 0, n)
	};
}
var tM = class extends he {
	nextLf = -2;
	run() {
		let { text: e, n: t } = this, n = this.len;
		for (this.trim(); this.p < t;) this.step(e.charCodeAt(this.p));
		return this.emit(Q.Eof, n, n), this.trivia(this.src.length + 1), this.w.finish(this.src);
	}
	lineEnd(e) {
		return this.nextLf < e && (this.nextLf = this.text.indexOf(`
`, e)), this.nextLf;
	}
	step(e) {
		let { text: t, p: n } = this, r = p(e) ? this.spaces(n) : n;
		if (t.charCodeAt(r) === 37 && t.charCodeAt(r + 1) === 37) {
			this.emit(Q.CommentLine, n, this.dotEnd(r + 2));
			return;
		}
		let i = wj(e) === 105 ? Tj(t, n, this.n) : 0;
		if (i > 0) this.emit(Q.Ishikawa, n, n + i);
		else if (r > n) {
			let i = r - 1;
			for (; i > n && t.charCodeAt(i) !== 10;) i--;
			if (i > n) {
				this.emit(Q.SpaceLine, n, i + 1);
				return;
			}
			if (e === 10) {
				this.emit(O.Newline, n, n + 1);
				return;
			}
			this.emit(Q.SpaceList, n, r);
		} else this.emit(Q.Text, n, this.lineEnd(n));
	}
};
const nM = `ISHIKAWA_INDENT_CLAMPED`, rM = `effect`, iM = (e, t) => e === `effect` ? `cause:${t}` : `${e}.${t}`, aM = [Q.SpaceLine, Q.CommentLine], oM = A(...aM), sM = [
	Q.SpaceList,
	Q.Text,
	...aM
], cM = [
	O.Newline,
	Q.Eof,
	...aM
], lM = A(...cM), uM = A(Q.Text, Q.Ishikawa), dM = A(Q.SpaceList, Q.SpaceLine), fM = Sj.map((e) => `\`${e}\``), pM = [`a line of text: the effect or a cause`], mM = [`a line break`], hM = "a line may not start with the keyword: `ishikawa` starts the diagram and comes only once; reword the line, as in `The ishikawa way`", gM = (e) => e.length > 24 ? `\`${e.slice(0, 24)}…\`` : `\`${e}\``;
function _M(e, t = {}) {
	return new vM(e, t).parse();
}
var vM = class {
	src;
	options;
	pre;
	lexed;
	st = new ue();
	c;
	probe;
	children = [];
	headerRange;
	effect;
	causes = [];
	stack = [];
	baseline;
	clamped = [];
	depths = [];
	lastEnd = 0;
	constructor(e, t) {
		this.src = e, this.options = t;
		let { pre: n, probe: r } = So(e, t, this.st, dM);
		this.pre = n, this.probe = r, r?.lexed(r.offset, r.offset, `INITIAL`), this.lexed = eM(e, n.bodyStart, fo(e, n)), this.c = Co(this.lexed.tokens, r);
	}
	parse() {
		this.start(), this.document();
		let e = this.stack[1];
		e?.span && this.st.endStatement(e.span, this.lastEnd), this.warnings();
		let { st: t, pre: n, src: r } = this;
		a(t.diagnostics, this.depths, this.options.maxDepth), t.diagnostics.list.sort((e, t) => e.range.start - t.range.start);
		let i = n.frontMatter?.title, o = {
			...this.effect ? { effect: this.effect } : {},
			causes: this.causes,
			...i ? { title: i } : {},
			warnings: ci(t)
		};
		return br(t, o, {
			start: n.bodyStart,
			end: r.length,
			children: this.children
		}, this.lexed.tokens, this.options, this.probe);
	}
	raw(e = this.c.pos) {
		return this.lexed.text(e);
	}
	trimmed(e) {
		let { start: t, end: n } = ea(this.c.tokens, e), { src: r } = this;
		for (; t < n && /\s/.test(r.charAt(t));) t++;
		for (; n > t && /\s/.test(r.charAt(n - 1));) n--;
		return {
			start: t,
			end: n
		};
	}
	namedKind() {
		let { c: e } = this;
		return e.kind === Q.SpaceList && uM[e.peek()] ? e.peek() : e.kind;
	}
	named() {
		let { c: e } = this, t = e.pos;
		e.kind === Q.SpaceList && uM[e.peek()] && e.next();
		let n = {
			range: e.range,
			found: this.found(e.pos)
		};
		return e.pos = t, n;
	}
	found(e) {
		let t = this.c.tokens.kind[e] ?? O.EOF, n = ea(this.c.tokens, e);
		if (t === O.EOF || t === Q.Eof || n.start === n.end) return `the end of the text`;
		if (t === O.Newline) return `a line break`;
		if (t === Q.CommentLine) return `a comment`;
		if (t === Q.SpaceLine) return `a blank line`;
		let r = this.raw(e).trim();
		return r === `` ? `blanks` : gM(r);
	}
	report(e, t) {
		let { range: n, found: r } = this.named();
		this.st.diagnostics.unexpected(`UNEXPECTED`, n, e, r, void 0, t);
	}
	fail(e, t) {
		throw this.report(e, t), k;
	}
	recover() {
		yn(this.c, lM), this.separator();
	}
	start() {
		let { c: e } = this;
		if (e.tested(aM), oM[e.kind]) for (e.next(); oM[e.kind] || e.kind === O.Newline;) e.next();
		if (e.at(Q.Ishikawa)) this.headerRange = e.range, this.st.statement(`header`, e.range), e.next(), e.eat(O.Newline);
		else for (this.report(fM, "an Ishikawa diagram starts with `ishikawa` or `ishikawa-beta`"); e.kind === O.Newline || e.kind === Q.Eof;) e.next();
	}
	document() {
		let { c: e } = this, t = this.headerRange !== void 0;
		for (; t || e.kind !== O.EOF;) {
			t = !1;
			try {
				this.stop(this.statement());
			} catch (e) {
				if (e !== k) throw e;
				this.recover();
			}
		}
	}
	statement() {
		let { c: e } = this;
		e.tested(sM);
		let t = e.kind;
		if (t === Q.SpaceList) {
			let t = this.raw(e.next()).length;
			return e.at(Q.Text) ? (this.line(t), `line`) : `indent`;
		}
		if (t === Q.Text) return this.line(0), `line`;
		if (oM[t]) return e.next(), t === Q.CommentLine ? `comment` : `blank`;
		t === Q.Ishikawa && this.fail(pM, hM), this.fail(pM, this.headerRange ? `end the header line with a line break, then write the effect` : void 0);
	}
	stop(e) {
		let { c: t } = this;
		t.tested(cM), lM[t.kind] ? this.separator() : (this.namedKind() === Q.Ishikawa && this.fail(pM, hM), e === `blank` || e === `comment` ? (this.report(mM, e === `comment` ? `a comment ends at a line separator (U+2028 or U+2029), and the text after it may not follow on that line; start it on a line of its own` : `remove a blank or comment line above it, or add one: mermaid@12 reads the blank and comment lines between two lines in pairs (blank lines in a row count as one), and rejects a line here`), this.probe?.freeze()) : this.fail(mM));
	}
	separator() {
		let { c: e } = this;
		if (e.kind !== O.EOF) for (e.next(); e.kind === O.Newline || e.kind === Q.Eof;) e.next();
	}
	line(e) {
		let t = this.c.next(), n = this.raw(t).trim(), r = this.trimmed(t), i = this.lastEnd;
		if (this.lastEnd = r.end, !this.effect) {
			this.effect = {
				ast: rM,
				text: n,
				range: r
			}, this.children.push({
				id: rM,
				type: `Effect`,
				range: r,
				text: n,
				indent: e
			}), this.st.statement(`effect`, r), this.stack.push({
				level: 0,
				causes: this.causes,
				ast: rM,
				span: void 0
			});
			return;
		}
		this.baseline ??= e;
		let a = Math.max(1, e - this.baseline + 1), { stack: s, st: c } = this;
		for (let e = s[s.length - 1]; s.length > 1 && e && e.level >= a;) s.pop(), e.span && c.endStatement(e.span, i), e = s[s.length - 1];
		let l = s[s.length - 1], u = iM(l.ast, l.causes.length + 1), d = {
			ast: u,
			text: n,
			level: a,
			range: r,
			causes: []
		};
		l.causes.push(d), e < this.baseline && this.clamped.push(d), this.children.push({
			id: u,
			type: `Cause`,
			range: r,
			text: n,
			indent: e,
			level: a
		}), this.depths.push({
			depth: s.length,
			range: r
		}), o(c.diagnostics, `maxNodes`, this.depths.length, this.options.maxNodes, `causes`, r), c.symbol(n, `cause`, r, `def`);
		let f = c.beginStatement(`cause`, r.start);
		s.push({
			level: a,
			causes: d.causes,
			ast: u,
			span: f
		});
	}
	warnings() {
		let e = this.st.diagnostics, t = this.headerRange;
		if (!this.effect && !e.hasErrors) {
			let n = t ?? {
				start: this.pre.bodyStart,
				end: this.pre.bodyStart
			}, r = t ? this.src.slice(t.start, t.end) : `ishikawa-beta`;
			e.warning(`ISHIKAWA_EMPTY`, `The diagram has no effect, so nothing is drawn. Write the effect on the line after \`${r}\`.`, n);
		}
		let { clamped: n } = this, r = n[0], i = this.causes[0];
		if (!r || !i) return;
		let a = (e) => gM(e.text), o = {
			message: `First cause (${a(i)}) sets the baseline indentation.`,
			range: i.range
		};
		if (this.options.clampPerCause) {
			for (let t of n) e.add(`info`, nM, `Indented less than the first cause (${a(i)}), so read as a top-level cause. Indent it at least as deep as the first cause to nest it.`, t.range, { related: [o] });
			return;
		}
		let s = n.slice(0, 10).map(a), c = n.length - s.length, l = s.join(`, `) + (c > 0 ? `, and ${c} more` : ``), u = n.length === 1 ? `A cause is indented less than the first cause (${a(i)}), so it is read as a top-level cause: ${l}. Indent it at least as deep as the first cause to nest it.` : `${n.length} causes are indented less than the first cause (${a(i)}), so they are read as top-level causes: ${l}. Indent them at least as deep as the first cause to nest them.`, d = [...n.map((e) => ({
			message: `${a(e)} is indented less than the first cause, so it is a top-level cause.`,
			range: e.range
		})), o];
		e.warning(nM, u, r.range, { related: d });
	}
};
const yM = /^ishikawa(?:-beta)?\b/i;
function bM(e, t = _(e)) {
	let n = s(e, t);
	return yM.test(e.slice(n, n + 14));
}
function xM(e, t, n, r) {
	var i;
	let a = {
		w: r,
		layout: t,
		paint: (i = n.theme, {
			line: i.color(`lineColor`),
			fill: i.color(`mainBkg`),
			text: i.color(`textColor`)
		})
	};
	if (nN(e, a, n), t.head) {
		r.open(`g`, { class: `ishikawa` }), t.spine && function(e, t, n) {
			SM(e, t, `ishikawa-spine`, n.ast);
		}(a, t.spine, t.head), CM(a, t.head);
		for (let e of t.pairs) wM(a, e);
		r.close();
	}
	r.close();
}
function SM({ w: e, paint: t }, n, r, i) {
	e.outline(`edge`, `line`, {
		class: r,
		"data-id": i,
		x1: n.x1,
		y1: n.y1,
		x2: n.x2,
		y2: n.y2,
		fill: `none`,
		stroke: t.line,
		"stroke-width": n.stroke
	});
}
function CM({ w: e, layout: t, paint: n }, r) {
	e.open(`g`, {
		class: `ishikawa-head-group`,
		"data-ast": r.ast
	});
	let { top: i, bottom: a, control: o } = r;
	e.outline(`node`, `path`, {
		class: `ishikawa-head`,
		d: e.path().moveTo(i.x, i.y).lineTo(a.x, a.y).quadTo(o.x, o.y, i.x, i.y).close().done(),
		fill: n.fill,
		stroke: n.line,
		"stroke-width": r.stroke
	}), tN(e, r.label, {
		class: `ishikawa-head-label`,
		"data-id": r.ast,
		fill: n.text,
		"font-size": t.fonts.head.size,
		"font-weight": String(t.fonts.head.weight)
	}), e.close();
}
function wM(e, t) {
	e.w.open(`g`, { class: `ishikawa-pair` });
	for (let n of t.causes) TM(e, n);
	e.w.close();
}
function TM(e, t) {
	let { w: n, layout: r, paint: i } = e;
	eN(e, t.bone, `ishikawa-branch`, t.ast), n.open(`g`, {
		class: `ishikawa-label-group`,
		"data-ast": t.ast
	}), n.outline(`node`, `rect`, {
		class: `ishikawa-label-box`,
		x: t.box.x,
		y: t.box.y,
		width: t.box.width,
		height: t.box.height,
		fill: i.fill,
		stroke: i.line,
		"stroke-width": t.boxStroke
	}), tN(n, t.label, {
		class: `ishikawa-label cause`,
		"data-id": t.ast,
		fill: i.text,
		"font-size": r.fonts.label.size
	}), n.close();
	for (let n of t.subCauses) EM(e, n);
}
function EM(e, t) {
	let { w: n, layout: r, paint: i } = e;
	n.open(`g`, {
		class: `ishikawa-sub-group`,
		"data-ast": t.ast
	}), eN(e, t.bone, `ishikawa-sub-branch`, t.ast), tN(n, t.label, {
		class: `ishikawa-label ${t.kind}`,
		"data-id": t.ast,
		fill: i.text,
		"font-size": r.fonts.label.size
	}, function(e) {
		return {
			...e,
			left: !0,
			indents: e.widths.map((t, n) => (e.indents[n] ?? 0) + e.width - t)
		};
	}(t.label.text)), n.close();
}
function eN(e, t, n, r) {
	let { w: i, paint: a } = e;
	SM(e, t, n, r);
	let { tip: o, left: s, right: c } = t.arrow;
	(o.x !== s.x || o.y !== s.y) && i.leaf(`path`, {
		class: `ishikawa-arrow`,
		"data-id": r,
		d: i.path().moveTo(o.x, o.y).lineTo(s.x, s.y).lineTo(c.x, c.y).close().done(),
		fill: a.line
	});
}
function tN(e, t, n, r = t.text) {
	e.label(r, t.x + t.width / 2, t.y + t.height / 2, n);
}
function nN(e, { w: t, layout: n }, r) {
	let { theme: i, config: a } = r, o = function(e) {
		return En(e?.useMaxWidth, `boolean`, wA.useMaxWidth);
	}(a.ishikawa), s = pi(e.title) ?? (n.head && fi(n.head.label.text.lines)), c = i.font();
	an(t, r, {
		name: `ishikawa`,
		viewBox: n.bounds,
		maxWidth: o,
		title: s,
		attrs: { "font-family": c }
	});
}
const rN = {
	id: `ishikawa`,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	configDefaults: CA,
	detector: (e) => bM(e),
	parse: (e, t) => {
		let { maxNodes: n, maxDepth: r } = t.limits ?? v(t.config);
		return _M(e, {
			preprocessed: t.preprocessed,
			maxNodes: n,
			maxDepth: r
		});
	},
	labels: ei,
	layout: (e, t) => function(e, t) {
		return lj(e, t, !0);
	}(e, t),
	render: (e, t, n, r) => xM(e, t, n, r)
};
var iN = e({
	default: () => rN,
	ishikawa: () => rN
});
const aN = `TREEMAP_CONFIG_INVALID`, oN = [
	`nodeWidth`,
	`nodeHeight`,
	`padding`,
	`diagramPadding`
];
function sN(e, t) {
	let n = e ?? {}, r = lr, i = {
		nodeWidth: r.nodeWidth,
		nodeHeight: r.nodeHeight,
		padding: r.padding,
		diagramPadding: r.diagramPadding
	}, a = (e, r, i) => t({
		code: aN,
		message: `treemap.${e} is ${pn(n[e])}, not ${r}; using the default ${pn(i)}`
	}), o = it(`treemap`, aN, n, t);
	for (let e of oN) i[e] = o(e, r[e], le);
	return {
		...i,
		...na(n, a)
	};
}
function cN(e) {
	return En(e?.useMaxWidth, `truthy`);
}
function lN(e, t, n) {
	let r = +(e ?? 0) || 0;
	if (t) for (let e = t.length - 1; e >= 0; e--) r += n(t[e]);
	return r;
}
function uN(e, t) {
	let n = fN(e), r = pN(n);
	_N(r);
	for (let e of r) e.children?.sort((e, t) => t.value - e.value);
	let i = pN(n);
	bN(i, t);
	let a = [];
	for (let e of i) e.children === void 0 && a.push(e);
	return {
		root: n,
		branches: mN(n),
		leaves: a
	};
}
function dN(e, t, n) {
	return {
		node: e,
		depth: t,
		parent: n,
		children: void 0,
		value: 0,
		weight: 0,
		x0: 0,
		y0: 0,
		x1: 0,
		y1: 0
	};
}
function fN(e) {
	let t = dN(void 0, 0, void 0);
	if (e.length === 0) return t;
	let n = [[t, e]];
	for (let e = n.pop(); e; e = n.pop()) {
		let [t, r] = e, i = t.depth + 1, a = [];
		for (let e of r) {
			let r = dN(e, i, t);
			e.children.length > 0 && n.push([r, e.children]), a.push(r);
		}
		t.children = a;
	}
	return t;
}
function pN(e) {
	let t = [], n = [e];
	for (let e = n.pop(); e; e = n.pop()) {
		t.push(e);
		let r = e.children;
		if (r) for (let e = r.length - 1; e >= 0; e--) n.push(r[e]);
	}
	return t;
}
function mN(e) {
	if (!e.children) return [];
	let t = [e];
	for (let e of t) for (let n of e.children) n.children && t.push(n);
	return t;
}
const hN = (e) => e.value, gN = (e) => Number.isFinite(e) && e > 0 ? e : 0;
function _N(e) {
	let t = 0, n = 0;
	for (let r = e.length - 1; r >= 0; r--) {
		let i = e[r], a = i.children, o = lN(i.node?.value, a, hN), s = 0;
		if (a) for (let e = a.length - 1; e >= 0; e--) s += a[e].weight;
		else s = gN(o), n = Math.max(n, s), t++;
		i.value = o, i.weight = s;
	}
	if (e[0].weight <= tr) return;
	let r = 2 ** (Math.log2(tr) - Math.ceil(Math.log2(n)) - Math.ceil(Math.log2(t)));
	for (let t = e.length - 1; t >= 0; t--) {
		let n = e[t];
		n.weight = n.children ? n.children.reduce((e, t) => e + t.weight, 0) : n.weight * r;
	}
}
const vN = j.sectionPadding, yN = j.sectionHeader + j.sectionPadding;
function bN(e, t) {
	let n = e[0];
	n.x0 = n.y0 = 0, n.x1 = t.width, n.y1 = t.height;
	let r = t.padding / 2;
	for (let t of e) {
		let e = t.depth === 0 ? 0 : r, n = t.x0 + e, i = t.y0 + e, a = t.x1 - e, o = t.y1 - e;
		if (a < n && (n = a = (n + a) / 2), o < i && (i = o = (i + o) / 2), t.x0 = n, t.y0 = i, t.x1 = a, t.y1 = o, t.children) {
			let e = {
				x0: n + (vN - r),
				y0: i + (yN - r),
				x1: a - (vN - r),
				y1: o - (vN - r)
			};
			e.x1 < e.x0 && (e.x0 = e.x1 = (e.x0 + e.x1) / 2), e.y1 < e.y0 && (e.y0 = e.y1 = (e.y0 + e.y1) / 2), xN(t, e);
		}
	}
	for (let t of e) t.x0 = Math.round(t.x0), t.y0 = Math.round(t.y0), t.x1 = Math.round(t.x1), t.y1 = Math.round(t.y1);
}
function xN(e, t) {
	let n = e.children, r = n.length, i = e.weight, a = 0, o = 0;
	for (; a < r;) {
		let e = t.x1 - t.x0, s = t.y1 - t.y0, c;
		do
			c = n[o++].weight;
		while (!c && o < r);
		let l = c, u = c, d = Math.max(s / e, e / s) / (i * er), f = c * c * d, p = Math.max(u / f, f / l);
		for (; o < r; ++o) {
			let e = n[o].weight;
			c += e, e < l && (l = e), e > u && (u = e), f = c * c * d;
			let t = Math.max(u / f, f / l);
			if (t > p) {
				c -= e;
				break;
			}
			p = t;
		}
		let m = {
			nodes: n,
			i0: a,
			i1: o,
			value: c
		};
		if (e < s) {
			let e = i ? t.y0 + s * c / i : t.y1;
			SN(m, {
				...t,
				y1: e
			}), i && (t.y0 = e);
		} else {
			let n = i ? t.x0 + e * c / i : t.x1;
			CN(m, {
				...t,
				x1: n
			}), i && (t.x0 = n);
		}
		i -= c, a = o;
	}
}
function SN(e, t) {
	let n = e.value && (t.x1 - t.x0) / e.value, r = t.x0;
	for (let i = e.i0; i < e.i1; i++) {
		let a = e.nodes[i];
		a.y0 = t.y0, a.y1 = t.y1, a.x0 = r, a.x1 = r += a.weight * n;
	}
}
function CN(e, t) {
	let n = e.value && (t.y1 - t.y0) / e.value, r = t.y0;
	for (let i = e.i0; i < e.i1; i++) {
		let a = e.nodes[i];
		a.x0 = t.x0, a.x1 = t.x1, a.y0 = r, a.y1 = r += a.weight * n;
	}
}
const wN = () => void 0;
function TN(e, t, n) {
	return t !== void 0 && e.classFonts ? pr(e.classFonts.get(t), n) : n;
}
function EN(e) {
	let t;
	for (let n of e.classes) {
		let e = si(n.styles);
		e && (t ??= /* @__PURE__ */ new Map()).set(n.name, e);
	}
	return t;
}
function eP(e, t, n, r) {
	let i = new wP();
	for (let t of e) i.add(E(t.box, r.strokes.section / 2)), i.add(t.header), t.label && i.add(t.label.box), t.valueText && i.add(t.valueText.box);
	for (let e of t) i.add(E(e.box, r.strokes.leaf / 2)), e.label && i.add(e.label.box), e.valueText && i.add(e.valueText.box);
	return e.length === 0 && t.length === 0 && i.add({
		x: 0,
		y: 0,
		width: r.width,
		height: r.height + r.band
	}), n && i.add(n.box), E(i.rect(), r.pad);
}
function tP(e, t) {
	let n = sN(t.config.treemap, t.warn ?? wN), r = n.nodeWidth ? n.nodeWidth * j.canvasScale : j.fallbackWidth, i = n.nodeHeight ? n.nodeHeight * j.canvasScale : j.fallbackHeight, a = t.theme.value(`fontFamily`), o = {
		family: a,
		size: t.theme.number(`treemapTitleFontSize`),
		weight: 400
	}, s = function(e) {
		let t = e.warn ?? wN;
		return e.inline ? {
			config: e.config,
			warn: t,
			inline: e.inline
		} : {
			config: e.config,
			warn: t
		};
	}(t), c = nP(e.title, o, s, t.measurer), { band: l } = c, u = {
		measurer: t.measurer,
		family: a,
		config: n,
		format: ta(n.valueFormat),
		model: e,
		classFonts: EN(e),
		sectionLabelFont: {
			family: a,
			size: j.sectionLabelSize,
			weight: 700
		},
		sectionValueFont: {
			family: a,
			size: j.sectionValueSize,
			weight: 400
		},
		leafFont: function(e) {
			let t = Array(j.simple.labelSize + 1);
			return (n) => !Number.isInteger(n) || n < 0 || n > j.simple.labelSize ? {
				family: e,
				size: n,
				weight: 400
			} : t[n] ??= {
				family: e,
				size: n,
				weight: 400
			};
		}(a),
		labels: s,
		band: l,
		titleSize: o.size
	}, d = uN(e.roots, {
		width: r,
		height: i,
		padding: n.padding
	}), f = d.leaves.length > j.complexLeaves, p = f ? j.complex : j.simple, m = new CP(13, 1), h = new CP(12);
	for (let e of d.branches) m.slot(e.node?.name ?? ``);
	for (let e of d.branches) e.node && h.slot(e.node.name);
	for (let e of d.leaves) e.node && h.slot(e.node.name);
	let g = [];
	d.branches.forEach((e, t) => {
		e.node && g.push(oP(e, t, u, m, h));
	});
	let _ = [];
	d.leaves.forEach((e, t) => {
		e.node && _.push(function(e, t, n, r, i, a) {
			let o = e.node, s = iP(e, n.band), c = e.parent?.node?.name ?? ``, l = SP(e, s, n, r);
			return {
				index: t,
				node: o,
				depth: e.depth,
				value: e.value,
				box: s,
				colorKey: c,
				fill: i.slot(c),
				labelColor: a.slot(o.name),
				...l
			};
		}(e, t, u, p, m, h));
	});
	let v = c.text && function(e, t, n, r) {
		let i = {
			family: r.family,
			size: r.titleSize,
			weight: 400
		}, a = {
			x: n / 2,
			y: r.band / 2,
			anchor: `middle`,
			baseline: `middle`
		};
		return t ? ui(t, i, a) : li(e.line, i, r.measurer, a);
	}(c.text, c.block, r, u), y = {
		section: t.theme.number(`treemapSectionStrokeWidth`),
		leaf: t.theme.number(`treemapLeafStrokeWidth`)
	}, b = eP(g, _, v, {
		width: r,
		height: i,
		band: l,
		pad: n.diagramPadding,
		strokes: y
	});
	return {
		width: r,
		height: i,
		titleBand: l,
		padding: n.padding,
		complex: f,
		sections: g,
		leaves: _,
		...v ? { title: v } : {},
		strokes: y,
		bounds: b
	};
}
function nP(e, t, n, r) {
	if (!e) return { band: 0 };
	let i = hi(e, !1, n, t, r);
	if (i.line !== void 0) return {
		text: i,
		band: j.titleBand
	};
	let a = hr(i, t, r);
	return {
		text: i,
		block: a,
		band: j.titleBand + Math.max(0, a.lines.length - 1) * a.lineHeight
	};
}
function rP(e, t) {
	return e.config.showValues && t !== 0 && Number.isFinite(t);
}
function iP(e, t) {
	return {
		x: e.x0,
		y: e.y0 + t,
		width: e.x1 - e.x0,
		height: e.y1 - e.y0
	};
}
function aP(e, t) {
	return e.x >= t.x && e.y >= t.y && e.x + e.width <= t.x + t.width && e.y + e.height <= t.y + t.height;
}
function oP(e, t, n, r, i) {
	let a = e.node, o = iP(e, n.band), s = o.y + j.sectionHeader / 2, c = rP(n, e.value), l = TN(n, a.classSelector, n.sectionLabelFont), u = c ? o.width - j.sectionValueInset - j.sectionValueEstimate - j.sectionLabelGap - j.sectionLabelX : o.width - j.sectionLabelX - j.sectionLabelRightPad, d = sP(a.name, a.markdown === !0, n, l, {
		space: Math.max(j.sectionLabelMinWidth, u),
		at: {
			x: o.x + j.sectionLabelX,
			y: s,
			anchor: `start`,
			baseline: `middle`
		}
	}), f = c ? li(n.format(e.value), TN(n, a.classSelector, n.sectionValueFont), n.measurer, {
		x: o.x + o.width - j.sectionValueInset,
		y: s,
		anchor: `end`,
		baseline: `middle`
	}) : void 0;
	return {
		index: t,
		node: a,
		depth: e.depth,
		value: e.value,
		box: o,
		header: {
			x: o.x,
			y: o.y,
			width: o.width,
			height: j.sectionHeader
		},
		colorKey: a.name,
		fill: r.slot(a.name),
		labelColor: i.slot(a.name),
		...d && aP(d.box, o) ? { label: d } : {},
		...f && aP(f.box, o) ? { valueText: f } : {}
	};
}
function sP(e, t, n, r, { space: i, at: a }) {
	let { measurer: o } = n, s = hi(e, t, n.labels, r, o);
	if (s.line !== void 0) {
		let e = aa(o, s.line, r, i);
		return e && e.text !== `` ? di(e.text, e.width, r, a) : void 0;
	}
	let c = ia(hr(s, r, o), r, o, i, !0);
	return c && c.lines.length > 0 ? ui(c, r, a) : void 0;
}
const cP = (e, t) => Math.max(t.minValueSize, Math.min(t.valueSize, Math.round(e * j.valueScale)));
function lP(e, t, n, r, i) {
	let { measurer: a } = e.frame, o = n, s = r, c = i;
	for (; o < c;) {
		let n = o + Math.ceil((c - o) / 2), r = Ti(a, t, e.fontAt(n));
		r <= e.availableWidth ? (o = n, s = r) : c = n - 1;
	}
	return {
		size: o,
		width: s
	};
}
function uP(e, t) {
	let { measurer: n } = e.frame, { fontAt: r, availableWidth: i, availableHeight: a, fit: o } = e, s = o.minLabelSize, c = e.startSize, l = Ti(n, t, r(c));
	for (; l > i && c > s;) c--, l = Ti(n, t, r(c));
	let u = c;
	for (; c + o.gap + cP(c, o) > a && c > s;) c--;
	return c !== u && (l = Ti(n, t, r(c))), {
		size: c,
		width: l
	};
}
function dP(e, t, n, r) {
	let { measurer: i } = e.frame, { fontAt: a, availableWidth: o } = e, s = Ti(i, t, a(n));
	if (s <= o) {
		if (n === r) return {
			size: n,
			width: s
		};
		let c = Ti(i, t, a(n + 1));
		return c > o ? {
			size: n,
			width: s
		} : lP(e, t, n + 1, c, r);
	}
	let c = n - 1;
	if (c < e.fit.minLabelSize) return c;
	let l = Ti(i, t, a(c));
	return l <= o ? {
		size: c,
		width: l
	} : c - 1;
}
function fP(e, t, n) {
	let { measurer: r } = e.frame, { fontAt: i, availableWidth: a } = e, o = e.fit.minLabelSize, s = Ti(r, t, i(n));
	if (s <= a || n <= o) return {
		size: n,
		width: s
	};
	let c = n - 1, l = Math.floor(n * a / s);
	if (l > o) {
		let n = dP(e, t, Math.min(c, l), c);
		if (typeof n != `number`) return n;
		c = n;
	}
	let u = Ti(r, t, i(o));
	return u > a ? {
		size: o,
		width: u
	} : lP(e, t, o, u, c);
}
function pP(e, t, n, r, i) {
	let { tile: a, box: o, frame: s, fit: c, fontAt: l, availableWidth: u } = e;
	if (!rP(s, a.value)) return { label: t };
	let d = cP(r, c), f = o.height / 2 + n / 2 + c.gap;
	if (f + d > o.height - j.leafValueBottomPad || d < c.minValueSize) return { label: t };
	let p = li(s.format(a.value), l(d), s.measurer, {
		x: i,
		y: o.y + f,
		anchor: `middle`,
		baseline: `hanging`
	});
	return p.box.width <= u ? {
		label: t,
		valueText: p
	} : { label: t };
}
function mP(e) {
	return {
		x: e.x + e.width / 2,
		y: e.y + e.height / 2,
		anchor: `middle`,
		baseline: `middle`
	};
}
function hP(e, t, n, r) {
	let { fit: i, fontAt: a, availableWidth: o, availableHeight: s } = e;
	if (i === j.complex) {
		if (n.width <= o) return di(t, n.width, a(n.size), r);
		let i = aa(e.frame.measurer, t, a(n.size), o, n.width);
		return i ? di(i.text, i.width, a(n.size), r) : void 0;
	}
	if (!(n.width > o || s < n.size)) return di(t, n.width, a(n.size), r);
}
function gP(e, t) {
	let { box: n, fit: r, availableHeight: i } = e, a;
	if (e.startSize < r.minLabelSize || r === j.complex && i < r.minLabelSize) return {};
	if (D(e.frame.measurer)) {
		let n = Math.max(r.minLabelSize, Math.min(e.startSize, Math.floor(i - r.gap - r.minValueSize)));
		for (; n > r.minLabelSize && n + r.gap + cP(n, r) > i;) n--;
		a = fP(e, t, n);
	} else a = uP(e, t);
	let o = mP(n), s = hP(e, t, a, o);
	return s ? pP(e, s, a.size, a.size, o.x) : {};
}
function _P(e, t, n, r) {
	let { fit: i, fontAt: a, availableWidth: o, availableHeight: s } = e;
	if (i === j.complex) {
		if (s < i.minLabelSize) return;
		let c = ia(t, a(n), e.frame.measurer, o, !1), l = c && c.lines.length > 0 ? ui(c, a(n), r) : void 0;
		return l && (!l.block || l.box.height <= s) ? l : void 0;
	}
	if (!(t.width > o || s < t.height || t.lines.length === 0)) return ui(t, a(n), r);
}
function vP(e, t, n, r, i, a) {
	if (n || t <= e) return t;
	if (!a) {
		let n = t - 1;
		for (; n > e && !r(n);) n--;
		return n;
	}
	let o = e, s = t - 1, c = (e) => {
		let t = Math.min(s, Math.max(o + 1, e)), n = r(t);
		return n ? o = t : s = t - 1, n;
	};
	for (o < s && c(Math.floor(i)) && o < s ? c(o + 1) : o < s && c(s); o < s;) c(o + Math.ceil((s - o) / 2));
	return o;
}
const yP = (e) => e.lines.some((e) => e.some((e) => Cr(e) && !e.monotone));
function bP(e, t, n, r, i) {
	let a = r(t);
	return vP(e, t, a <= n, (e) => r(e) <= n, t * n / a, i);
}
function xP(e, t) {
	let { box: n, frame: r, fit: i, fontAt: a, availableWidth: o, availableHeight: s } = e, c = /* @__PURE__ */ new Map(), l = { nonMonotone: !1 }, u = (e) => {
		let n = c.get(e);
		return n === void 0 && (c.set(e, n = hr(t, a(e), r.measurer)), l.nonMonotone ||= yP(n)), n;
	}, d = i.minLabelSize, f = rP(r, e.tile.value), p = Math.min(s, n.height - 2 * j.leafValueBottomPad), m = (e) => u(e).height + i.gap + cP(e, i), h = (e) => u(e).height + 2 * (i.gap + cP(e, i)), g = (t, n) => {
		let r = u(e.startSize).width, i = vP(d, e.startSize, r <= o, (e) => u(e).width <= o, e.startSize * o / r, t);
		if (n) {
			let e = bP(d, i, p, h, t);
			if (h(e) <= p) return e;
		}
		return bP(d, i, s, m, t);
	}, _ = D(r.measurer) && !yP(u(e.startSize)), v = (e) => {
		let t = g(_, e);
		return _ && l.nonMonotone ? g(!1, e) : t;
	}, y = v(f);
	if (y < d) return {};
	let b = mP(n), x = u(y), S = _P(e, x, y, b);
	return !S && f && (y = v(!1)) >= d && (x = u(y), S = _P(e, x, y, b)), S ? pP(e, S, x.height, y, b.x) : {};
}
function SP(e, t, n, r) {
	let i = t.width - 2 * r.padding, a = t.height - 2 * r.padding;
	if (i < r.minBox || a < r.minBox) return {};
	let o = e.node, s = n.leafFont(r.labelSize), c = TN(n, o.classSelector, s), l = c !== s && (c.family !== n.family || c.weight !== 400) ? (e) => ({
		...c,
		size: e
	}) : n.leafFont, u = hi(o.name, o.markdown === !0, n.labels, c, n.measurer), d = {
		tile: e,
		box: t,
		frame: n,
		fit: r,
		startSize: Math.trunc(c.size),
		fontAt: l,
		availableWidth: i,
		availableHeight: a
	};
	return u.line === void 0 ? xP(d, u) : gP(d, u.line);
}
var CP = class {
	n;
	reserved;
	index = /* @__PURE__ */ new Map();
	constructor(e, t = 0) {
		this.n = e, this.reserved = t;
	}
	slot(e) {
		let t = this.index.get(e);
		t === void 0 && (t = this.index.size, this.index.set(e, t));
		let n = this.reserved;
		return t < n ? t : n + (t - n) % (this.n - n);
	}
};
const wP = pe, $ = {
	AccDescr: 16,
	AccTitle: 17,
	Title: 18,
	TreemapKeyword: 19,
	ClassDef: 20,
	StyleSeparator: 21,
	Separator: 22,
	Comma: 23,
	Indentation: 24,
	Id: 25,
	Number: 26,
	String: 27
};
O.Comment, O.Directive, O.Space, $.AccDescr, $.AccTitle, $.Title, $.TreemapKeyword, $.ClassDef, $.StyleSeparator, $.Separator, $.Comma, $.Indentation, $.Id, $.Number, $.String, O.Newline, O.Comment, O.Error;
const TP = `treemap`, EP = `treemap-beta`, eF = (e) => f(e) || e === 95, tF = (e) => d(e) || e === 95 || e === 46 || e === 44, nF = {
	accDescr: $.AccDescr,
	accTitle: $.AccTitle,
	title: $.Title,
	charsPerToken: 4
};
function rF(e, t, n) {
	return new iF(e, t, n, nF).run();
}
var iF = class extends rr {
	scan(e) {
		let { text: t } = this, n = t.charCodeAt(e);
		return n === 34 || n === 39 ? this.string2(e, n) : u(n) ? this.blankOrAccessibility(e) : n === 58 || n === 44 ? this.punctuation(e, n) : wr(n) ? this.match(O.Newline, e + h(t, e)) : d(n) || n === 46 ? this.match($.Number, this.number(e)) : n === 37 ? t.charCodeAt(e + 1) === 37 ? this.match(O.Comment, this.lineEnd(e + 2)) : -1 : eF(n) ? this.keywordOrIdAt(e, n) : -1;
	}
	blankOrAccessibility(e) {
		let t = this.blanks(e), n = this.text.charCodeAt(t);
		if (n === 97 || n === 116) {
			let e = this.accessibilityAt(t);
			if (e >= 0) return e;
		}
		return this.match($.Indentation, t);
	}
	keywordOrIdAt(e, t) {
		if (t === 97 || t === 116) {
			let n = this.accessibilityAt(e);
			if (n >= 0) return n;
			if (t === 116 && this.text.startsWith(TP, e)) {
				let t = this.text.startsWith(EP, e);
				return this.match($.TreemapKeyword, e + (t ? EP : TP).length);
			}
		} else if (t === 99 && this.text.startsWith(`classDef`, e)) {
			let t = this.classDef(e + 8);
			if (t >= 0) return t;
		}
		return this.match($.Id, this.id(e));
	}
	punctuation(e, t) {
		if (t === 44) return this.match($.Comma, e + 1);
		let { text: n } = this;
		return n.charCodeAt(e + 1) === 58 && n.charCodeAt(e + 2) === 58 ? this.match($.StyleSeparator, e + 3) : this.match($.Separator, e + 1);
	}
	classDef(e) {
		let { text: t } = this, n = this.spaces(e);
		if (n === e || !eF(t.charCodeAt(n)) || !m(t.charCodeAt(n + 1))) return -1;
		let r = n + 2;
		for (; m(t.charCodeAt(r));) r++;
		let i = this.spaces(r);
		if (i > r) for (r = i; r < this.n;) {
			let e = t.charCodeAt(r);
			if (e === 59 || wr(e)) break;
			r++;
		}
		return t.charCodeAt(r) === 59 && r++, this.match($.ClassDef, r);
	}
	id(e) {
		let t = e + 1;
		for (; m(this.text.charCodeAt(t));) t++;
		return t;
	}
	number(e) {
		let t = e + 1;
		for (; tF(this.text.charCodeAt(t));) t++;
		return t;
	}
	string2(e, t) {
		let n = this.text.indexOf(t === 34 ? `"` : `'`, e + 1);
		return n < 0 ? -1 : this.match($.String, n + 1);
	}
};
function aF(e) {
	return e.slice(1, -1);
}
function oF(e) {
	let t = e.length;
	return t >= 4 && e.charCodeAt(0) === 34 && e.charCodeAt(1) === 96 && e.charCodeAt(t - 1) === 34 && e.charCodeAt(t - 2) === 96 && e.indexOf("`", 2) === t - 2;
}
function sF(e) {
	return parseFloat(e.includes(`,`) ? e.replaceAll(`,`, ``) : e);
}
function cF(e) {
	let t = e.length, n = 0, r = 0, i = -1;
	for (; n < t; n++) {
		let t = e.charCodeAt(n);
		if (d(t)) r++, i >= 0 && i++;
		else {
			if (t !== 44) break;
			if (r === 0 || (i < 0 ? r > 3 : i !== 3)) return !1;
			i = 0;
		}
	}
	if (i === 0 && n === t) return r > 0;
	if (i >= 0 && i !== 3) return !1;
	if (n < t && e.charCodeAt(n) === 46) {
		n++;
		let i = 0;
		for (; n < t && d(e.charCodeAt(n));) n++, i++;
		if (r + i === 0) return !1;
	} else if (r === 0) return !1;
	return n === t;
}
function lF(e) {
	let t = e.length, n = 8;
	for (; n < t && p(e.charCodeAt(n));) n++;
	let r = n;
	for (; n < t && m(e.charCodeAt(n));) n++;
	let i = e.slice(r, n), a = n;
	for (; n < t && p(e.charCodeAt(n));) n++;
	if (n === a) return {
		name: i,
		nameAt: r
	};
	let o = n;
	for (; n < t;) {
		let t = e.charCodeAt(n);
		if (t === 59 || t === 10 || t === 13) break;
		n++;
	}
	let s = e.slice(o, n);
	return s === `` ? {
		name: i,
		nameAt: r
	} : {
		name: i,
		nameAt: r,
		styleText: s,
		stylesAt: o
	};
}
const uF = /* @__PURE__ */ new Set([
	`color`,
	`font-size`,
	`font-family`,
	`font-weight`,
	`font-style`,
	`text-decoration`,
	`text-align`,
	`text-transform`,
	`line-height`,
	`letter-spacing`,
	`word-spacing`,
	`text-shadow`,
	`text-overflow`,
	`white-space`,
	`word-wrap`,
	`word-break`,
	`overflow-wrap`,
	`hyphens`
]);
function dF(e) {
	let t = [], n = ``, r = e.length;
	for (let i = 0; i < r; i++) {
		let a = e.charCodeAt(i);
		if (a === 35) {
			let t = i + 1;
			for (; t < r && m(e.charCodeAt(t));) t++;
			if (t > i + 1 && e.charCodeAt(t) === 59) {
				let r = e.slice(i + 1, t);
				n += /^\d+$/.test(r) ? `&#${r};` : `&${r};`, i = t;
				continue;
			}
		}
		a === 92 && e.charCodeAt(i + 1) === 44 ? (n += `,`, i++) : a === 44 || a === 59 ? (t.push(n), n = ``) : n += e[i];
	}
	return t.push(n), {
		styles: t,
		textStyles: t.filter((e) => uF.has(e))
	};
}
function fF(e) {
	return e.replace(/#(\w+);/g, (e, t) => /^\d+$/.test(t) ? `&#${t};` : `&${t};`);
}
export { $ as T, lF as classDefParts, rT as displayText, iN as dist_exports, SA as dist_exports$1, rO as dist_exports$2, xE as dist_exports$3, E7 as dist_exports$4, g4 as dist_exports$5, S_ as dist_exports$6, sg as dist_exports$7, wf as dist_exports$8, Ec as dist_exports$9, cF as isPlainNumber, tP as layoutTreemap, rF as lex, oF as markdownName, aF as nameValue, sF as numberValue, dF as splitStyles, cN as treemapUseMaxWidth, fF as v12StyleEntities };
