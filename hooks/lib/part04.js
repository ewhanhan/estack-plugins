import { __exportAll as e } from "./rolldown-runtime.js";
import { DEFAULT_LIMITS as t, LIMIT_CODES as n, LineIndex as r, checkColor as i, checkCssColor as a, checkDepth as o, checkLimit as s, checkPalette as c, composite as l, contrastRatio as u, diagramStart as d, formatExpected as f, isBlank as p, isDigit as m, isLetter as h, isSpace as g, isWord as _, isYamlMap as v, lineEnd as y, newlineAt as ee, parseColor as b, parseYaml as te, preprocess as x, resolveLimits as ne, rotate as re, scale as ie, scanWhile as ae, transforms as oe, translate as se, writeFragment as ce } from "./part00.js";
import { Style as S, V12_SPACING as le, cellProfile as ue, checkLinkTarget as de, checkStyle as fe, checkUrl as pe, decodeEntities as me, fontSizePx as he, fromPx as ge, labelSource as _e, layered as ve, layoutLabel as ye, pxProfile as be } from "./part01.js";
import { AGENTFLOW_METRICS as xe, ARCHITECTURE_ALIGN_MEMBER as Se, ARCHITECTURE_ALIGN_REPEAT as Ce, ARCHITECTURE_ALIGN_SHORT as we, ARCHITECTURE_ARROW_SHRUNK as Te, ARCHITECTURE_DUPLICATE_ID as Ee, ARCHITECTURE_EDGE_NOT_DRAWN as et, ARCHITECTURE_GROUP_EDGE_END as tt, ARCHITECTURE_GROUP_EDGE_SAME_GROUP as nt, ARCHITECTURE_GROUP_EDGE_UNGROUPED as rt, ARCHITECTURE_METRICS as it, ARCHITECTURE_PARENT_NOT_GROUP as at, ARCHITECTURE_SELF_PARENT as ot, ARCHITECTURE_UNKNOWN_ID as st, ARCHITECTURE_UNKNOWN_PARENT as ct, Canvas as lt, CellBudget as ut, DX as dt, DY as ft, ExpectedTable as pt, FLOW_STATE as mt, FlowBuilderBase as ht, FlowLexer as gt, FlowParser as _t, INTO as vt, Kind as C, ParseState as yt, Probe as bt, ProbeCursor as xt, STOP as w, SourceOffsets as St, StateLexer as Ct, Stop as wt, TextColours as Tt, TokenCursor as Et, TokenWriter as en, WARNING_NAMES as tn, WAVE as nn, agentflowConfigDefaults as rn, animateEdge as an, architectureConfigDefaults as on, architectureLayoutEngine as sn, armOf as cn, ascii as ln, asciiDropped as un, asciiOptions as dn, asciiRoute as fn, ascii_exports as pn, ascii_exports$1 as mn, ascii_exports$2 as hn, boxOwnership as gn, capRy as _n, cellLayout as vn, cellMeasurer as yn, cellRect as bn, cellWidth as xn, cellsOf as Sn, centreX as Cn, centreY as wn, checkCellWork as Tn, closingLine as En, cls as er, codePointEnd as tr, configNumber as nr, cook as rr, cornerRadius as ir, countChar as ar, curveResolver as or, curveRouting as sr, cylinderPath as cr, cylinderRim as lr, cylinderSize as ur, detectAgentflow as dr, drawBox as fr, drawEdgeRoute as pr, drawLabelLine as mr, drawLineCells as hr, drawMeasuredLabel as gr, drawOwnedText as _r, drawRule as vr, drawText as yr, dropAt as br, droppedFeatures as xr, edgeLabel as Sr, eofNote as Cr, finish as wr, firstHole as Tr, fixedPaint as Er, flowBuilderLimits as ei, flowChars as ti, flowKeywords as ni, flowLabelType as ri, flowTables as ii, fontWeightOf as ai, foundText as oi, glyphFor as si, glyphSetOf as ci, graphSpacing as li, groupPadding as ui, groupTitleRect as di, grownBox as fi, hasClass as pi, idEscaper as mi, inKindSet as T, isC4Beta as hi, isHex as gi, isLineEnd as _i, isNl as vi, isUnicodeLetter as yi, isValidShape as bi, keysOf as xi, kindSet as E, labelOwnership as Si, labelledEdge as Ci, layoutAgentflow as wi, layoutArchitecture as Ti, layoutForUnits as Ei, lines as ea, localOffset as ta, losesEmphasis as na, lowerCode as ra, markRuns as ia, numericValue as aa, openSvgRoot as oa, openerBrace as sa, ownerFor as ca, paletteSlots as la, parseAgentflow as ua, personHead as da, personNeck as fa, personSize as pa, placeTitle as ma, prepareTextTitle as ha, queuePath as ga, queueRim as _a, queueRx as va, rawConfigNumber as ya, readArchitectureLabel as ba, readLabel as xa, readPin as Sa, repairRoutes as Ca, routePath as wa, segments as Ta, shapeDataLabel as Ea, sharedShape as eo, shownValue as to, sideOf as no, significantTokens as ro, skipTo as io, sourceView as ao, styleCache as oo, styleColour as so, styled as co, stylesByTarget as lo, tagQuotes as uo, tee as fo, textElement as po, titledViewBox as mo, unicode as ho, unionRects as go, unquoteLabel as _o, useMaxWidth as vo, warnTextAccessibility as yo, wave as bo, withConfigPins as xo, writeLabel as So } from "./part02.js";
import { ACC_DESCR as Co, ACC_TITLE as wo, ChartEmphasis as To, ChartGrid as Eo, HEADER as es, HEADERS as ts, HEADER_BETA as ns, KANBAN_DATA_EMPTY as rs, KANBAN_DECORATION_BEFORE_ITEM as is, KANBAN_ITEM_WITHOUT_COLUMN as as, KANBAN_SHAPE as os, MINDMAP_METRICS as ss, OffsetTokenParser as cs, RuleLexer as ls, RuleParser as us, SameLineTracker as ds, T as D, TITLE as fs, TITLE_STATEMENT as ps, TREEVIEW_TRIVIA as ms, TokenParser as hs, abortStatement as gs, accDescrValue as _s, accTitleValue as vs, accessibilityAsName as ys, ampEntities as bs, arrowheads as xs, ascii_exports as Ss, ascii_exports$1 as Cs, ascii_exports$10 as ws, ascii_exports$11 as Ts, ascii_exports$12 as Es, ascii_exports$13 as ec, ascii_exports$14 as tc, ascii_exports$15 as nc, ascii_exports$16 as rc, ascii_exports$17 as ic, ascii_exports$18 as ac, ascii_exports$19 as oc, ascii_exports$2 as sc, ascii_exports$20 as cc, ascii_exports$21 as lc, ascii_exports$22 as uc, ascii_exports$23 as dc, ascii_exports$24 as fc, ascii_exports$3 as pc, ascii_exports$4 as mc, ascii_exports$5 as hc, ascii_exports$6 as gc, ascii_exports$7 as _c, ascii_exports$8 as vc, ascii_exports$9 as yc, bareValue as bc, boxDrawing as xc, chartLabel as Sc, classValue as Cc, clear as wc, decodePlaceholders as Tc, descValue as Ec, drawRun as el, endsOnSymbols as tl, excerpt as nl, expectedMessage as rl, flowchartConfigDefaults as il, grow as al, highlighted as ol, iconValue as sl, idEnd as cl, indentValue as ll, isBreak as ul, kanbanBoardOrder as dl, kanbanConfigDefaults as fl, kanbanLayoutInput as pl, labelTagRanges as ml, layoutFlowchart as hl, layoutKanban as gl, lineTokens as _l, markdownName as vl, marker as yl, markerTrim as bl, mentionId as xl, nextLineStart as Sl, nodeIcon as Cl, nodeName as wl, nodePaint as Tl, openHead as El, outlinePoints as eu, outlineRows as tu, plainLine as nu, prepareMindmap as ru, priorityWarning as iu, probeTested as au, quotedValue as ou, rectPolygon as su, renderFlowchart as cu, rootFontWeight as lu, row as uu, strayBlankExtra as du, stringValue as fu, stub as pu, styleSources as mu, textProbeMode as hu, textStatements as gu, textValue as _u, ticketUrl as vu, titleValue as yu, tokenRange as bu, withPlacementKeys as xu, withoutIndent as Su, writtenName as Cu } from "./part03.js";
const wu = `icon(`, Tu = {
	accDescr: D.AccDescr,
	accTitle: D.AccTitle,
	title: D.Title,
	trivia: ms,
	charsPerToken: 4,
	trim: !1
}, Eu = (e) => h(e) || e === 95, ed = (e) => _(e) || e === 45;
function td(e, t, n) {
	let r = n.mask ? uo(n) : n.text, i = ta(n, t);
	for (; i < r.length && g(r.charCodeAt(i));) i++;
	return new nd(e, t, n, xc(r, i), r, i).lexed();
}
var nd = class extends ls {
	from;
	view;
	box;
	rewrite;
	starts;
	ends;
	count = 0;
	constructor(e, t, n, r, i, a) {
		let o = r.kind === `none` ? void 0 : r.rewrite, s = o ? o.text.slice(0, -1) : i;
		super(e, t, {
			...n,
			text: s,
			mask: void 0
		}, Tu), this.from = t, this.view = n, this.box = r, this.rewrite = o, this.p = o ? 0 : a;
		let c = (this.len - this.p >> 2) + 8;
		this.starts = new Int32Array(c), this.ends = new Int32Array(c);
	}
	lexed() {
		this.lexAll();
		let e = this.w.finish(this.src);
		this.record(-1, -1);
		let { src: t, view: n, rewrite: r, starts: i, ends: a, len: o } = this, s = (e, t, n) => bs(e.text.slice(t, Math.min(n, o)));
		return {
			tokens: e,
			box: this.box,
			text: (o) => {
				let c = i[o] ?? -1;
				return r && c >= 0 ? s(r, c, a[o] ?? c) : rr(t, e.start[o] ?? 0, e.end[o] ?? 0, n);
			},
			before: (a) => r ? s(r, 0, Math.max(0, i[a] ?? 0)) : rr(t, this.from, e.start[a] ?? 0, n).trimStart(),
			source: (e) => this.offsets ? this.offsets.source(e) : e
		};
	}
	scan(e) {
		let { text: t } = this, n = t.charCodeAt(e), r = this.matchHeader(e);
		if (r >= 0) return r;
		let i = p(n), a = i ? this.blanks(e) : e, o = this.accessibilityAt(a);
		if (o < 0 && i && (o = this.annotation(a)), o < 0 && i && (o = this.match(D.Indentation, a)), o < 0 && (n === 34 || n === 39) && (o = this.quoted(e, n)), o < 0 && n === 37 && t.charCodeAt(e + 1) === 37 && (o = this.match(C.Comment, y(this.text, e + 2))), o < 0 && ul(n) && (o = this.match(C.Newline, e + ee(t, e))), o < 0) {
			let t = this.bareName(e);
			t > e && (o = this.match(D.BareName, t));
		}
		return o;
	}
	matchHeader(e) {
		let { text: t } = this, n;
		if (t.startsWith(`treeView-beta`, e) ? n = ns : !this.seenToken && t.startsWith(`treeView`, e) && (n = es), n === void 0) return -1;
		let r = e + n.length, i = t.charCodeAt(r);
		if (r >= this.n || g(i) || i === 37 && t.charCodeAt(r + 1) === 37) {
			let t = this.bareName(e);
			return t > r ? this.match(D.BareName, t) : this.match(D.TreeViewBeta, r);
		}
		return -1;
	}
	annotation(e) {
		let { text: t } = this, n = t.charCodeAt(e);
		if (n === 58 && t.startsWith(`:::`, e)) {
			let n = this.blanks(e + 3);
			return Eu(t.charCodeAt(n)) ? this.match(D.ClassAnnotation, this.nameChars(n + 1)) : -1;
		}
		if (t.startsWith(wu, e)) {
			let n = this.nameChars(e + 5);
			if (t.charCodeAt(n) === 58) {
				let e = this.nameChars(n + 1);
				e > n + 1 && (n = e);
			}
			return t.charCodeAt(n) === 41 ? this.match(D.IconAnnotation, n + 1) : -1;
		}
		return n === 35 && t.charCodeAt(e + 1) === 35 ? this.match(D.DescAnnotation, y(this.text, e + 2)) : -1;
	}
	quoted(e, t) {
		let n = this.text.indexOf(String.fromCharCode(t), e + 1);
		return n < 0 ? -1 : this.match(D.QuotedName, n + 1);
	}
	bareName(e) {
		let { text: t, n } = this, r = t.charCodeAt(e);
		if (e >= this.len || p(r) || ul(r) || r === 34 || r === 39 || this.annotationAt(e)) return e;
		let i = e + 1;
		for (; i < n;) {
			let e = t.charCodeAt(i);
			if (ul(e)) break;
			if (p(e)) {
				let e = this.blanks(i);
				if (this.annotationAt(e, !0)) break;
				i = e;
			} else i++;
		}
		return i;
	}
	annotationAt(e, t = !1) {
		let { text: n } = this, r = n.charCodeAt(e);
		return r === 58 && n.startsWith(`:::`, e) ? !t || Eu(n.charCodeAt(this.blanks(e + 3))) : r === 35 ? n.charCodeAt(e + 1) === 35 : n.startsWith(wu, e);
	}
	nameChars(e) {
		return ae(this.text, e, ed);
	}
	sourceStart(e) {
		if (e >= this.len) return this.src.length;
		let t = this.rewrite ? this.rewrite.first[e] ?? 0 : e;
		return this.offsets ? this.offsets.source(t) : t;
	}
	sourceLast(e) {
		let t = this.rewrite ? this.rewrite.last[e] ?? 0 : e;
		return this.offsets ? this.offsets.source(t) : t;
	}
	trivia(e) {
		let t = this.holes;
		for (let n = t[this.hole]; n && n.start < e; n = t[++this.hole]) n.kind === `comment` ? this.push(C.Comment, n.start, n.end, -1, -1) : n.kind === `directive` && this.push(C.Directive, n.start, n.end, -1, -1);
	}
	emit(e, t, n) {
		let r = this.sourceStart(t), i = Math.min(n, this.len), a = i > t ? this.sourceLast(i - 1) + 1 : r;
		a < r && (a = r), this.holes.length > 0 && (this.trivia(r), a > r && (a = br(this.holes, this.hole, a))), this.push(e, r, a, t, n);
	}
	push(e, t, n, r, i) {
		this.w.push(e, t, n), this.record(r, i);
	}
	record(e, t) {
		this.count === this.starts.length && ([this.starts, this.ends] = al(this.starts, this.ends, this.count * 2 + 8)), this.starts[this.count] = e, this.ends[this.count] = t, this.count++;
	}
};
const rd = mi(`%/@`);
function id(e) {
	let t = [], n = [], r = [], i = /* @__PURE__ */ new Map();
	for (let a of e) {
		for (; r.length > 0 && a.level <= (r[r.length - 1]?.level ?? -1);) r.pop();
		let e = r[r.length - 1], o = e ? `${e.path}/${rd(a.name)}` : rd(a.name), s = (i.get(o) ?? 0) + 1;
		i.set(o, s), a.id = s === 1 ? `node:${o}` : `node:${o}@${s}`, a.depth = r.length;
		let c = {
			name: a.name,
			directory: a.directory,
			depth: a.depth,
			level: a.level,
			children: [],
			astId: a.id,
			range: Object.freeze({ ...a.range })
		};
		a.markdown && (c.markdown = !0), a.icon !== void 0 && (c.icon = Cl(a.icon)), a.cssClass && (c.cssClass = a.cssClass), a.description && (c.description = a.description), (e ? e.m.children : t).push(c), n.push(c), r.push({
			m: c,
			level: a.level,
			path: o
		});
	}
	for (let e = n.length - 1; e >= 0; e--) {
		let t = n[e];
		Object.freeze(t.children), Object.freeze(t);
	}
	return {
		nodes: n,
		roots: t
	};
}
function ad(e) {
	let { nodes: t, roots: n } = id(e.nodes), r = {
		roots: Object.freeze(n),
		nodes: Object.freeze(t),
		accTitle: e.accTitle,
		accDescr: e.accDescr
	};
	return e.title === `` ? e.frontMatterTitle !== void 0 && e.frontMatterTitle !== `` && (r.title = e.frontMatterTitle) : (r.title = e.title, e.titleAstId !== void 0 && (r.titleAstId = e.titleAstId)), r;
}
const od = [
	D.Title,
	D.AccTitle,
	D.AccDescr
], sd = [D.QuotedName, D.BareName], cd = [
	D.ClassAnnotation,
	D.IconAnnotation,
	D.DescAnnotation
], ld = [
	...od,
	D.Indentation,
	...sd,
	C.EOF
], ud = [
	D.Indentation,
	...sd,
	C.EOF
], dd = [...sd, ...od], fd = E(D.Indentation, D.QuotedName, D.IconAnnotation), pd = {
	[D.Title]: {
		type: `Title`,
		word: fs,
		value: yu
	},
	[D.AccTitle]: {
		type: `AccTitle`,
		word: wo,
		value: vs
	},
	[D.AccDescr]: {
		type: `AccDescr`,
		word: Co,
		value: _s
	}
}, md = hu({
	texts: pd,
	accDescr: D.AccDescr,
	string: D.QuotedName,
	other: (e, t, n, r, i) => {
		if (t === D.DescAnnotation) return i >= e.indexOf(`##`, n) + 2 ? `description` : `INITIAL`;
	}
}), hd = new pt([
	["`treeView` (or `treeView-beta`)", [D.TreeViewBeta]],
	["a name (`index.js`, `src/` or `\"my file\"`)", sd],
	["`title`, `accTitle:` or `accDescr`", od],
	[`the end of the text`, [C.EOF]]
]), gd = [
	`:::`,
	`##`,
	`icon(`
], _d = {
	":::": `:::highlight`,
	"##": `## notes`,
	"icon(": `icon(file)`
}, vd = (e, t) => e.range.start - t.range.start;
function yd(e, t = {}) {
	return new bd(e, t).parse();
}
var bd = class extends hs {
	opts;
	pre;
	lexed;
	tokens;
	t;
	failedAt = 0;
	st = new yt();
	probe;
	children = [];
	mentions = /* @__PURE__ */ new Map();
	nodes = [];
	nodeSpans = [];
	started = !1;
	sameLine;
	texts = {
		Title: ``,
		AccTitle: ``,
		AccDescr: ``
	};
	titleAstId;
	constructor(e, t) {
		super(e), this.opts = t;
		let n = this.pre = t.preprocessed ?? x(e);
		t.preprocessed || this.st.diagnostics.list.push(...n.diagnostics);
		let r = ao(e, n.bodyStart, n.directives.map((e) => e.range));
		if (this.lexed = td(e, n.bodyStart, r), this.tokens = this.t = _l(this.lexed.tokens), this.sameLine = new ds(this.t, this.st.diagnostics, `TREEVIEW_NODES_ON_ONE_LINE`, `node`, (e) => this.found(e)), t.probe !== void 0) {
			let r = this.lexed.tokens, i = this.probe = new bt(e, t.probe, fd);
			n.frontMatter && i.offset < n.bodyStart ? i.outside(`frontMatter`) : i.trivia(r), i.lexed(i.offset, i.offset, md(e, r, i.offset));
		}
	}
	parse() {
		let { st: e, src: t, lexed: n } = this;
		if (n.box.kind === `error`) for (let e of n.box.errors) this.boxError(e);
		this.statement(() => this.header()), this.document();
		let r = this.model();
		this.foldSubtrees(r);
		let i = {
			id: `doc`,
			type: `Document`,
			range: {
				start: this.pre.bodyStart,
				end: t.length
			},
			children: this.children
		}, a = e.result(r, i, n.tokens, this.opts, this.probe);
		return {
			...a,
			diagnostics: [...a.diagnostics].sort(vd)
		};
	}
	range(e = this.i) {
		return bu(this.t, e);
	}
	trimmed(e) {
		let t = this.range(e);
		for (; t.start < t.end && p(this.src.charCodeAt(t.start));) t.start++;
		for (; t.end > t.start && p(this.src.charCodeAt(t.end - 1));) t.end--;
		return t;
	}
	startsLine(e = this.i) {
		return this.t.lineStart[e] === 1;
	}
	glued(e) {
		return e >= 0 && (this.t.end[e] ?? 0) === (this.t.start[e + 1] ?? -1);
	}
	text(e = this.i) {
		return this.lexed.text(this.t.index[e] ?? this.lexed.tokens.length - 1);
	}
	tested(e, t = this.i) {
		let n = this.probe;
		n !== void 0 && n.isAt(this.t, t, this.pre.bodyStart) && n.tested(e, this.t.start[t] ?? 0);
	}
	id(e) {
		return xl(this.mentions, e);
	}
	found(e = this.i) {
		let t = this.kind(e);
		return t === D.Indentation ? `a blank` : oi(t, this.text(e));
	}
	stop(e, t, n, r) {
		this.failedAt = this.i, gs(this.st.diagnostics, e, t, n, r);
	}
	fail(e, t) {
		this.kind() === C.Error && this.badCharacters();
		let n = hd.names(e);
		this.stop(`UNEXPECTED`, rl(n, this.found(), t), this.range(), { expected: n });
	}
	closedOnLine(e) {
		let { src: t } = this;
		for (let n = e; n < t.length; n++) {
			let e = t.charAt(n);
			if (e === `)`) return !0;
			if (e === `
` || e === `\r`) return !1;
		}
		return !1;
	}
	badCharacters() {
		let e = this.range(), { src: t } = this;
		if (t.charCodeAt(e.start) === 34 || t.startsWith(`'`, e.start)) {
			let n = t.charAt(e.start);
			this.stop(`UNCLOSED_STRING`, `Unclosed name: the \`${n}\` has no closing \`${n}\`. Add \`${n}\` after the name.`, e, { expected: [`\`${n}\``] });
		}
		let n = this.i - 1, r = this.startsLine() || this.kind(n) === D.Indentation && this.startsLine(n), i = gd.find((n) => t.startsWith(n, e.start)), a = `\`${nl(this.text())}\` is not part of a name or an annotation`;
		i !== void 0 && r ? a = `\`${i}\` annotates the name before it on its line, so a line cannot start with it: write the name first (\`index.js ${_d[i]}\`), or put a name that starts so in quotes` : i !== void 0 && this.kind(n) === D.QuotedName && this.glued(n) ? a = `\`${i}\` after a quoted name needs a blank before it, as in \`"my file" ${_d[i]}\`` : i === `icon(` && !this.closedOnLine(e.start) ? this.stop(`UNCLOSED_ICON`, "Unclosed icon: the `icon(` has no closing `)`. Add `)` after the icon name, as in `icon(logos:react)`.", e, { expected: ["`)`"] }) : i === `icon(` && (a = "`icon(` needs its `)`, and an icon name is letters, digits, `-` and `_`, with an optional `pack:` before it, as in `icon(logos:react)`"), this.stop(`UNEXPECTED_CHARACTER`, `Unexpected character: ${a}.`, e);
	}
	boxError(e) {
		let { src: t, lexed: n } = this, r = n.source(e.at), i = e.end > e.start ? n.source(e.end - 1) + 1 : r;
		if (e.code === `empty-node`) {
			this.st.diagnostics.error(`BOX_EMPTY_NODE`, `Empty node: this line has a box-drawing prefix and no name after it. Write a name after the prefix, or remove the line.`, {
				start: r,
				end: i
			}, { expected: hd.names(sd) });
			return;
		}
		let a = r;
		for (; a < i && g(t.charCodeAt(a));) a++;
		this.st.diagnostics.error(`BOX_UNEXPECTED_INDENT`, "Unexpected indentation: this line starts with blanks but has no `├──` or `└──` prefix, and the diagram is drawn with box-drawing lines. Write the prefix before its name, or remove the blanks.", {
			start: r,
			end: a
		});
	}
	recover(e) {
		this.probe?.freeze(), this.i = Sl(this.t, this.failedAt > e ? this.failedAt : e + 1), this.sameLine.reset();
	}
	statement(e) {
		let t = this.i;
		try {
			e();
		} catch (e) {
			if (e !== w) throw e;
			this.recover(t);
		}
	}
	header() {
		if (this.tested([D.TreeViewBeta]), this.kind() !== D.TreeViewBeta) {
			let e = this.text(), t = "a treeView starts with `treeView` (or `treeView-beta`), alone on its line", n = ts.find((t) => e.startsWith(t));
			this.kind() === D.BareName && n !== void 0 && (t = /^[\s%]/.test(e.slice(n.length)) ? `nothing may follow \`${n}\` on its line, not even blanks or a \`%%\` comment` : `\`${nl(e.trim())}\` is not a diagram type: write \`treeView\` or \`treeView-beta\``), this.fail([D.TreeViewBeta], t);
		}
		let e = this.range(this.i++);
		this.st.statement(`header`, e), this.children.push({
			id: `treeView`,
			type: `Header`,
			range: e
		});
	}
	document() {
		for (;;) {
			this.tested(this.started ? ud : ld);
			let e = this.kind();
			if (e === C.EOF) return;
			let t = pd[e];
			this.statement(() => {
				t ? this.textStatement(t) : this.node();
			});
		}
	}
	textStatement({ type: e, word: t, value: n }) {
		this.started && this.lateText(t);
		let r = this.i++, i = this.text(r), a = this.trimmed(r), o = n(i), s = this.id(t);
		this.texts[e] = o, e === `Title` && (this.titleAstId = s, i.trim() === `title` && this.titleTrap(r)), this.children.push({
			id: s,
			type: e,
			range: a,
			text: o
		}), this.st.statement(t, a), this.sameLine.reset();
	}
	lateText(e) {
		let t = this.i, n = this.kind(t + 1) === D.BareName && this.glued(t), r = n ? `${this.text(t).trim()}${bc(this.text(t + 1))}` : ``, i = n ? `the name \`${nl(r)}\` is read as \`${e}\`: put it in quotes, \`"${nl(r)}"\`` : "`title`, `accTitle` and `accDescr` go before the first node";
		this.fail(ud, i);
	}
	titleTrap(e) {
		if (this.kind(e + 1) !== D.BareName || !this.glued(e)) return;
		let t = bc(this.text(e + 1)), n = `${fs}${t}`;
		this.st.diagnostics.warning(`TREEVIEW_NAME_READ_AS_TITLE`, `\`${nl(n)}\` is read as an empty \`title\` and a node \`${nl(t)}\`. Put the name in quotes, \`"${nl(n)}"\`.`, {
			start: this.trimmed(e).start,
			end: this.trimmed(e + 1).end
		});
	}
	node() {
		let e = !this.started;
		this.started = !0;
		let t = this.kind() === D.Indentation ? this.i++ : -1, n = t < 0 ? e ? ld : ud : e ? dd : sd;
		t >= 0 && this.tested(n);
		let r = t >= 0 ? ll(this.text(t)) : 0, i = this.kind();
		i !== D.QuotedName && i !== D.BareName && this.notName(t, n);
		let a = this.i++;
		this.lineWarnings(t, a);
		let o = this.text(a), c = i === D.QuotedName, { name: l, directory: u } = wl(c ? ou(o) : bc(o)), d = this.trimmed(a);
		c && (d.end = this.range(a).end);
		let f = {
			id: ``,
			type: `Node`,
			range: {
				start: d.start,
				end: d.end
			},
			name: l,
			nameRange: d,
			directory: u,
			...c && vl(l) ? { markdown: !0 } : {},
			level: r,
			depth: 0
		};
		for (;;) {
			this.tested(cd);
			let e = this.kind();
			if (!cd.includes(e)) break;
			this.annotation(f, e);
		}
		this.nodes.push(f), this.children.push(f), s(this.st.diagnostics, `maxNodes`, this.nodes.length, this.opts.maxNodes, `nodes`, f.range), this.nodeSpans.push(this.st.statement(`node`, { ...f.range })), this.st.symbol(l, `node`, { ...d }, `def`), this.sameLine.markItem();
	}
	annotation(e, t) {
		let n = this.i++, r = this.text(n), i = this.trimmed(n);
		e.range.end = i.end, this.startsLine(n) && this.st.diagnostics.warning(`TREEVIEW_ANNOTATION_NEXT_LINE`, `\`${nl(r.trim())}\` starts a line, so it annotates \`${nl(e.name)}\`, the node before it. Write it after that name, on its line.`, i, { related: [{
			message: `the node it annotates`,
			range: { ...e.nameRange }
		}] }), t === D.ClassAnnotation ? (e.cssClass = Cc(r), e.classRange = i) : t === D.IconAnnotation ? (e.icon = sl(r), e.iconRange = i) : (e.description = Ec(r), e.descriptionRange = i);
	}
	notName(e, t) {
		let n = this.kind();
		e >= 0 && (n === D.Indentation || n === C.EOF) && this.strayBlank(e), n === D.TreeViewBeta && this.fail(t, "a treeView has one `treeView-beta`, at its start: write `\"treeView-beta\"` for a node of that name"), cd.includes(n) && this.fail(t, "an annotation follows the name it belongs to, as in `index.js :::highlight`"), this.fail(t);
	}
	blankAt(e) {
		let t = this.range(e);
		return this.startsLine(e) ? {
			own: !0,
			where: `this line holds only blanks`
		} : this.src.charCodeAt(t.end) === 37 ? {
			own: !1,
			where: "there is a blank before the `%%` comment"
		} : {
			own: !1,
			where: `there is a blank at the end of the line`
		};
	}
	strayBlank(e) {
		let { own: t, where: n } = this.blankAt(e), r = this.kind() === C.EOF, i = r ? `and no node follows it` : `and the next node has an indent of its own`;
		this.stop(`STRAY_BLANK`, `Unexpected blank: ${n}, which a treeView reads as the indent of the next node, ${i}. Remove ${t ? `the blanks` : `it`}.`, this.range(e), du(hd.names(sd), r, `node`, this.range()));
	}
	lineWarnings(e, t) {
		if (this.sameLine.check(e, t), e >= 0 && this.startsLine(t)) {
			let { own: n, where: r } = this.blankAt(e);
			this.st.diagnostics.warning(`TREEVIEW_TRAILING_BLANK`, `This node is indented by the blanks before it, and ${r}: a treeView reads the blanks before a name as its indent, wherever they are. Remove ${n ? `them` : `it`}.`, this.range(e), { related: [{
				message: `the node it indents`,
				range: this.range(t)
			}] });
		}
	}
	foldSubtrees(e) {
		let { nodes: t } = e, n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
		for (let e = t.length - 1; e >= 0; e--) {
			let i = t[e], a = i.children[i.children.length - 1], o = a === void 0 ? i.range.end : r.get(a) ?? i.range.end;
			r.set(i, o);
			let s = this.nodeSpans[e];
			s !== void 0 && a !== void 0 && (s.range.end = o, n.add(s));
		}
		let { statements: i } = this.st, a = i.splice(0), o = [];
		for (let e of a) {
			for (; o.length > 0 && e.range.start >= (o[o.length - 1]?.range.end ?? 0);) o.pop();
			let t = o[o.length - 1];
			t ? (t.children ??= []).push(e) : i.push(e), n.has(e) && o.push(e);
		}
	}
	model() {
		let { diagnostics: e } = this.st, t = ad({
			nodes: this.nodes,
			title: this.texts.Title,
			titleAstId: this.titleAstId,
			accTitle: this.texts.AccTitle,
			accDescr: this.texts.AccDescr,
			frontMatterTitle: this.pre.frontMatter?.title
		});
		o(this.st.diagnostics, this.nodes, this.opts.maxDepth);
		let n = e.list.filter((e) => e.severity === `warning`).sort(vd);
		return Object.freeze({
			...t,
			warnings: Object.freeze(n)
		});
	}
};
function xd(e, t, n, r, i = !1) {
	let { text: a, nodes: o, at: s } = function(e, t) {
		return t === `indented` ? {
			text: `treeView-beta
  x
  ${e}
  y
`,
			nodes: 3,
			at: 1
		} : t === `box-top` ? {
			text: `treeView-beta
${e}
└── x
`,
			nodes: 2,
			at: 0
		} : {
			text: `treeView-beta
├── ${e}
`,
			nodes: 1,
			at: 0
		};
	}(e, r), c = yd(a);
	if (c.diagnostics.length > 0 || c.model.nodes.length !== o) return !1;
	let l = c.model.nodes[s];
	return l !== void 0 && l.name === t && l.directory === n && l.markdown === !0 === i && l.depth === 0 && l.children.length === +(r === `box-top`) && l.icon === void 0 && l.cssClass === void 0 && l.description === void 0;
}
function Sd(e, t, n, r, i = !1) {
	if (n !== `` && e.includes(n)) return;
	let a = Cu(e, t);
	if (n === `` && !i && a !== `` && !/^\s|\s$|[^\S ]/u.test(a) && !/^(?:title|acc|treeView)/i.test(a) && !/:::|icon\(|["'#%&<─━│┃└┗├┣]/u.test(a)) return a;
	let o = `${n}${a}${n}`;
	return xd(o, e, t, r, i) ? o : void 0;
}
const Cd = (e) => e.replace(/[\p{Cc}\u2028\u2029]/gu, ` `), wd = [
	``,
	`"`,
	`'`
];
function Td(e, t) {
	let n = me(e.name), r = Cu(n, e.directory), i = Cd(r);
	if (i !== r) return i;
	let a = e.depth === 0 ? `box-top` : `box-branch`, o = e.markdown === !0, s = `${a}:${o ? `"` : ``}${r}`, c = t.get(s);
	if (c === void 0) {
		c = r;
		for (let t of wd) {
			let r = Sd(n, e.directory, t, a, o);
			if (r !== void 0) {
				c = r;
				break;
			}
		}
		t.set(s, c);
	}
	return c;
}
function Ed(e) {
	let t = e.length;
	for (; t > 0 && e.charAt(t - 1) === ` `;) t--;
	return e.slice(0, t);
}
function ef(e, t) {
	let n = new Uint8Array(e.length), r = 0;
	for (let i of t.runs.lines) for (let t of i) {
		let i = e.indexOf(t.text, r);
		i < 0 || (r = i + t.text.length, n.fill(t.style, i, r));
	}
	return n;
}
function tf(e, t, n) {
	let r = [], i = 0;
	for (; i < e.length;) {
		let a = t[n + i], o = i + 1;
		for (; o < e.length && t[n + o] === a;) o++;
		r.push({
			text: e.slice(i, o),
			style: a
		}), i = o;
	}
	return r;
}
function nf(e, t, n) {
	let r = [], i = 0;
	for (let { start: a, end: o } of ml(e, t, n)) a > i && r.push({
		text: e.slice(i, a),
		markup: !1
	}), r.push({
		text: e.slice(a, o),
		markup: !0
	}), i = o;
	return i < e.length && r.push({
		text: e.slice(i),
		markup: !1
	}), r;
}
function rf(e, t, n, r) {
	let i = 0;
	return nf(e, n, r).map((e) => {
		let n = Cd(me(e.text));
		if (e.markup && (!/^<\/?(?:a|img)\b/iu.test(e.text) || !t.text.startsWith(n, i))) return {
			text: n,
			markup: !0
		};
		for (let e of n) t.text.startsWith(e, i) && (i += e.length);
		return {
			text: n,
			markup: !1
		};
	});
}
function af(e, t, n, r) {
	let { node: i, ctx: a } = r, o = i.directory ? S.Bold : 0;
	if (e(r.x, r.y, xn(t), ca(`label`, void 0, o)), !n?.runs) return;
	let s = i.markdown ? i.name.slice(1, -1) : i.name, c = rf(s, n, _e(s, { markdown: i.markdown === !0 }, a.config).markup === `markdown`, a.inline), l = c.map((e) => e.text).join(``), u = t.indexOf(l);
	if (u < 0) return;
	let d = ef(c.filter((e) => !e.markup).map((e) => e.text).join(``), n), f = 0, p = c.flatMap(({ text: e, markup: t }) => {
		if (t) return [{
			text: e,
			style: 0
		}];
		let n = tf(e, d, f);
		return f += e.length, n;
	});
	ia(e, r.x + xn(t.slice(0, u)), r.y, p, 1 / 0, { base: o });
}
function of(e, t, n = `compact`, r, i) {
	let a = r?.styleCells, o = /* @__PURE__ */ new Map(), s = Array.from(tu(e.roots, (e) => e.children, t), (e) => ({
		...e,
		text: e.prefix + Td(e.node, o)
	})), c = t === `unicode` ? `▶` : `>`, l = s.some((e) => ol(e.node)) ? (e) => ol(e) ? c : ` ` : () => ``, u = s.map((e) => xn(e.text)), d = 0;
	for (let e of u) d = Math.max(d, e);
	d += 2;
	let f = n === `roomy`, p = f ? 2 : 1;
	return s.map((e, t) => {
		let n = f && t > 0 ? `${Ed(l() + e.above)}
` : ``, { description: o } = e.node, s = o === void 0 ? `` : ` `.repeat(d - u[t]) + Cd(me(o));
		if (a) {
			let n = t * p, c = l(e.node).length;
			ol(e.node) && a(0, n, c, {
				role: `series`,
				series: 0
			}), function(e, t, n, r, i) {
				r && e(t, n, r.length, { role: `connector` }), i && e(t, n - 1, i.length, { role: `connector` });
			}(a, c, n, e.prefix, f ? e.above : ``), af(a, e.text.slice(e.prefix.length), i?.rows[t + 1]?.label, {
				x: c + e.prefix.length,
				y: n,
				node: e.node,
				ctx: r
			}), s && a(c + d, n, xn(Cd(me(o))), ca(`label`, void 0, S.Italic));
		}
		return n + Ed(l(e.node) + e.text + s);
	}).join(`
`);
}
const sf = {
	useMaxWidth: !0,
	rowIndent: 10,
	paddingX: 5,
	paddingY: 5,
	lineThickness: 1,
	showIcons: !1,
	defaultIconPack: ``,
	filenameIcons: {},
	extensionIcons: {}
};
function cf(e) {
	let t = sf[e];
	if (t === void 0) throw Error(`treeView.${e} has no default: run pnpm gen:config`);
	return t;
}
const lf = {
	rowIndent: cf(`rowIndent`),
	paddingX: cf(`paddingX`),
	paddingY: cf(`paddingY`),
	lineThickness: cf(`lineThickness`)
}, uf = cf(`showIcons`), df = cf(`defaultIconPack`), ff = [
	`rowIndent`,
	`paddingX`,
	`paddingY`,
	`lineThickness`
], pf = [`filenameIcons`, `extensionIcons`];
function mf(e) {
	if (typeof e != `object` || !e || Array.isArray(e)) return;
	let t = {};
	for (let [n, r] of Object.entries(e)) typeof r == `string` && (t[n] = r);
	return t;
}
function hf(e, t) {
	let n = e ?? {}, r = (e, r, i) => t?.({
		code: `TREEVIEW_CONFIG_INVALID`,
		message: `treeView.${e} is ${to(n[e])}, not ${r}; using the default ${to(i)}`
	}), i = { ...lf };
	for (let e of ff) {
		if (n[e] === void 0) continue;
		let t = ya(n[e]);
		Number.isFinite(t) && t >= 0 ? i[e] = t : r(e, `a number of 0 or more`, lf[e]);
	}
	let a = df;
	typeof n.defaultIconPack == `string` ? a = n.defaultIconPack : n.defaultIconPack !== void 0 && r(`defaultIconPack`, `a string`, df);
	let o = {};
	for (let e of pf) {
		if (n[e] === void 0) continue;
		let t = mf(n[e]);
		t ? o[e] = t : r(e, `a map of names to icons`, {});
	}
	return {
		rowIndent: i.rowIndent,
		paddingX: i.paddingX,
		paddingY: i.paddingY,
		lineThickness: i.lineThickness,
		showIcons: n.showIcons === void 0 ? uf : !!n.showIcons,
		defaultIconPack: a,
		...o
	};
}
function gf(e) {
	return vo(e?.useMaxWidth, `truthy`);
}
const _f = `mermaid-treeview`, vf = [`file`, `folder`];
function yf(e) {
	return e === `mermaid-treeview:file` || e === `mermaid-treeview:folder`;
}
function bf(e, t) {
	return e !== void 0 && Object.hasOwn(e, t) ? e[t] : void 0;
}
function xf(e, t) {
	let n = bf(t?.filenameIcons, e);
	if (n) return n;
	let r = e.lastIndexOf(`.`);
	if (r <= 0) return;
	let i = e.slice(r).toLowerCase();
	return bf(t?.extensionIcons, i) ?? bf(t?.extensionIcons, i.slice(1));
}
function Sf(e, t) {
	return e.includes(`:`) ? e : vf.includes(e) || !t ? `${_f}:${e}` : `${t}:${e}`;
}
function Cf(e, t) {
	if (e.icon !== `none`) {
		if (e.icon) return Sf(e.icon, t.defaultIconPack);
		if (t.showIcons) {
			if (!e.directory) {
				let n = xf(e.name, t);
				if (n === `none`) return;
				if (n) return Sf(n, t.defaultIconPack);
			}
			return `${_f}:${e.directory ? `folder` : `file`}`;
		}
	}
}
const wf = {
	icon: `icons (names kept)`,
	style: `classes other than highlight (:::name)`,
	accessibility: `accTitle and accDescr`
};
function Tf(e, t, n) {
	let r = hf(t), i = {
		icon: [],
		style: [],
		accessibility: []
	};
	for (let t of e.nodes) Cf(t, r) !== void 0 && i.icon.push(t.astId), t.cssClass !== void 0 && !ol(t) && i.style.push(t.astId);
	for (let e of n?.children ?? []) (e.type === `AccTitle` || e.type === `AccDescr`) && i.accessibility.push(e.id);
	let a = e.accTitle.trim() !== `` || e.accDescr.trim() !== ``;
	return Object.keys(wf).flatMap((e) => {
		let t = i[e];
		return t.length === 0 && !(e === `accessibility` && a) ? [] : [un(e, t, wf[e])];
	});
}
var Ef = e({ ascii: () => ep });
function ep(e, t, n) {
	let { charset: r, padding: i } = dn(n.config), a = n.styleCells && typeof t == `object` && t && `rows` in t && Array.isArray(t.rows) ? t : void 0, o = of(e, r, i, n, a);
	for (let t of Tf(e, n.config.treeView, n.ast)) n.warn(t);
	if (n.styleCells && a) {
		let e = a.rows.flatMap((e) => e.node && na(e.label.runs, !0) ? [e.node.astId] : []);
		e.length && n.warn(un(`emphasis`, e, `label formatting`));
	}
	return o;
}
function tp(e, t, n) {
	let r = new Map(t.graph.nodes.map((e) => [e.id, e]));
	return tl(e, n, (e, n) => {
		let i = r.get(e);
		if (t.nodes.get(e)?.kind !== `actor` || !i) return;
		let a = fi(i, n);
		return a.dx === 0 && a.dy === 0 ? void 0 : su(i.width, i.height);
	});
}
function np(e) {
	return {
		cx: e.x,
		cy: e.y,
		rx: e.width / 2,
		ry: e.height / 2
	};
}
function rp(e, t) {
	let n = (t.x - e.cx) / e.rx, r = (t.y - e.cy) / e.ry;
	return n * n + r * r;
}
const ip = (e, t) => Math.abs(t.x - e.x) >= Math.abs(t.y - e.y) ? `h` : `v`, ap = (e, t) => e.x === t.x && e.y === t.y;
function op(e, t) {
	if (!(t.rx > 0 && t.ry > 0 && Number.isFinite(t.rx) && Number.isFinite(t.ry))) return;
	let n = e.length - 1;
	for (; n > 0 && ap(e[n - 1], e[n]);) n--;
	let r = n - 1;
	for (; r >= 0 && rp(t, e[r]) < 1;) r--;
	if (r < 0) return;
	let i = e[r], a = e[r + 1], o = (i.x - t.cx) / t.rx, s = (i.y - t.cy) / t.ry, c = (a.x - i.x) / t.rx, l = (a.y - i.y) / t.ry, u = c * c + l * l, d = 2 * (o * c + s * l), f = o * o + s * s - 1, p = d * d - 4 * u * f;
	if (p >= 0) {
		let e = (-d - Math.sqrt(p)) / (2 * u);
		if (e >= -1e-9) return e <= 1e-9 ? {
			keep: r + 1,
			stepped: !1
		} : {
			keep: r + 1,
			hit: {
				x: i.x + e * (a.x - i.x),
				y: i.y + e * (a.y - i.y)
			},
			stepped: !1
		};
	}
	let m = Math.sqrt(rp(t, a));
	if (m !== 0) return {
		keep: r + 2,
		hit: {
			x: t.cx + (a.x - t.cx) / m,
			y: t.cy + (a.y - t.cy) / m
		},
		stepped: !0
	};
}
function sp(e, t) {
	let n = op(e, t);
	if (!n) return e;
	let r = e.slice(0, n.keep);
	if (!n.hit) return r;
	let i = r[r.length - 1], a = n.stepped ? ip(i, n.hit) : e[n.keep].axis;
	return [...r, {
		...n.hit,
		axis: a
	}];
}
function cp(e, t) {
	let n = op([...e].reverse(), t);
	if (!n) return e;
	let r = e.length, i = e.slice(r - n.keep);
	if (n.stepped) {
		let [e, ...t] = i, r = ip(n.hit, e);
		return [
			{
				...n.hit,
				axis: r
			},
			{
				...e,
				axis: r
			},
			...t
		];
	}
	let a = r - n.keep;
	if (!n.hit) {
		let [e, ...t] = i;
		return [{
			...e,
			axis: t[0]?.axis ?? e.axis
		}, ...t];
	}
	let o = a === 1 ? e[0].axis : i[0].axis;
	return [{
		...n.hit,
		axis: o
	}, ...i];
}
function lp(e, t, n) {
	let r = e.points;
	return n && (r = sp(r, n)), t && (r = cp(r, t)), r === e.points ? e : {
		...e,
		points: [...r]
	};
}
function up(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let [i, a] of e.edges) {
		let o = t.get(i), s = o && n(o.source) ? e.nodes.get(o.source) : void 0, c = o && n(o.target) ? e.nodes.get(o.target) : void 0;
		r.set(i, lp(a, s && np(s), c && np(c)));
	}
	return {
		...e,
		edges: r
	};
}
function dp({ x: e, y: t }, { x: n, y: r }, { x0: i, y0: a, x1: o, y1: s }) {
	let c = 0, l = 1;
	for (let [u, d] of [
		[-n, e - i],
		[n, o - e],
		[-r, t - a],
		[r, s - t]
	]) if (u === 0) {
		if (d < 0) return;
	} else u < 0 ? c = Math.max(c, d / u) : l = Math.min(l, d / u);
	return c <= l ? [c, l] : void 0;
}
const fp = .5, pp = (e) => ({
	x0: e.x - e.width / 2,
	y0: e.y - e.height / 2,
	x1: e.x + e.width / 2,
	y1: e.y + e.height / 2
});
function mp(e, t, n) {
	return dp(e, {
		x: t.x - e.x,
		y: t.y - e.y
	}, {
		x0: n.x0 + fp,
		y0: n.y0 + fp,
		x1: n.x1 - fp,
		y1: n.y1 - fp
	}) !== void 0;
}
function hp(e, t) {
	let n = [], r = t.note.astId, i = t.source === r ? t.target : t.source, a = e.nodes.get(r), o = e.nodes.get(i);
	if (!a || !o) return n;
	let s = e.direction === `LR` || e.direction === `RL`, c = (e) => s ? [e.x0, e.x1] : [e.y0, e.y1], [l, u] = c(pp(a)), [d, f] = c(pp(o)), p = [Math.min(u, f), Math.max(l, d)];
	for (let [t, s] of e.nodes) {
		if (t === r || t === i) continue;
		let e = pp(s), [l, u] = c(e);
		p[0] < p[1] && l >= p[0] - .5 && u <= p[1] + .5 && n.push(`note '${r}' is a rank or more from its target: '${t}' lies between`), mp(a, o, e) && n.push(`note '${r}' has '${t}' between it and its target`);
	}
	return n;
}
function gp(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r of e.edges) r.kind === `note` && hp(t, r).length > 0 && n.add(r.id);
	return n;
}
function _p(e, t) {
	let n = t(e.graph), r = gp(e, n);
	if (r.size === 0) return {
		prepared: e,
		laid: n
	};
	let i = function(e, t) {
		let n = (e) => t.has(e.id) ? {
			...e,
			source: e.target,
			target: e.source
		} : e;
		return {
			...e,
			edges: e.edges.map((e) => n(e)),
			graph: {
				...e.graph,
				edges: e.graph.edges.map(n)
			}
		};
	}(e, r), a = t(i.graph);
	return gp(i, a).size < r.size ? {
		prepared: i,
		laid: a
	} : {
		prepared: e,
		laid: n
	};
}
const vp = `USECASE_CONFLICT`, yp = `USECASE_DUPLICATE_ID`, bp = `USECASE_UNRESOLVED`, xp = `USECASE_INVALID_METADATA`, Sp = `USECASE_INVALID_RELATION`, Cp = `USECASE_UNDECLARED_CLASS`, wp = `USECASE_INVALID_ELEMENT`, Tp = `USECASE_INVALID_NOTE`, Ep = `USECASE_INVALID_JSON`, em = `USECASE_UNCLOSED_STEREOTYPE`, tm = `USECASE_UNCLOSED_MARKDOWN`, nm = `USECASE_UNCLOSED_JSON`, rm = `USECASE_UNCLOSED_BOUNDARY`, im = `USECASE_UNCLOSED_ACC_DESCR`, am = {
	useMaxWidth: !0,
	theme: `default`,
	wrappingWidth: 120,
	minNodeWidth: 120,
	actorFontSize: 14,
	actorFontWeight: `normal`,
	usecaseFontSize: 12,
	usecaseFontWeight: `normal`,
	nodeSpacing: 50,
	rankSpacing: 50,
	diagramPadding: 20,
	colorScheme: `role`
}, om = Object.freeze({
	normal: 400,
	bold: 700
}), sm = am, cm = {
	wrappingWidth: 0,
	minNodeWidth: 0,
	nodeSpacing: 0,
	rankSpacing: 0,
	diagramPadding: 0,
	actorFontSize: 1,
	usecaseFontSize: 1
}, lm = /^(normal|bold|bolder|lighter|inherit|initial|revert|unset|[1-9][0-9]{0,3})$/;
function um(e) {
	if (e === `bold` || e === `bolder`) return om.bold;
	if (e === `normal` || e === `lighter`) return om.normal;
	let t = typeof e == `number` || typeof e == `string` ? Number(e) : NaN;
	return Number.isInteger(t) && t > 0 ? t : void 0;
}
function dm(e, t) {
	let n = e ?? {}, r = /* @__PURE__ */ new Set(), i = (e, n) => t?.({
		code: `USECASE_CONFIG_IGNORED`,
		message: `Ignored usecase.${e}: it is not a value the usecase layout can use; using ${n}`,
		path: `usecase.${e}`
	}), a = (e, t, a, o) => {
		let s = n[e];
		if (s === void 0) return t;
		let c = o(s);
		return c === void 0 ? (i(e, a), t) : (c !== t && r.add(e), c);
	}, o = (e) => a(e, sm[e], String(sm[e]), (t) => {
		let n = aa(t);
		return typeof n == `number` && Number.isFinite(n) && n >= cm[e] && n < 1e4 ? n : void 0;
	}), s = (e) => {
		let t = a(`${e}FontFamily`, void 0, `the theme's fontFamily`, (e) => {
			if (typeof e != `string` || e.trim() === ``) return;
			let t = fe([`font-family:${e}`]).text[`font-family`];
			return typeof t == `string` ? t : void 0;
		}), n = `${e}FontWeight`, r = um(sm[n]) ?? om.normal, i = a(n, r, sm[n], (e) => {
			let t = typeof e == `number` ? String(e) : e;
			return typeof t == `string` && lm.test(t) ? um(t) ?? r : void 0;
		});
		return {
			...t === void 0 ? {} : { family: t },
			size: o(`${e}FontSize`),
			weight: i
		};
	};
	return {
		wrappingWidth: o(`wrappingWidth`),
		minNodeWidth: o(`minNodeWidth`),
		nodeSpacing: o(`nodeSpacing`),
		rankSpacing: o(`rankSpacing`),
		diagramPadding: o(`diagramPadding`),
		actorFont: s(`actor`),
		usecaseFont: s(`usecase`),
		colorScheme: a(`colorScheme`, sm.colorScheme, sm.colorScheme, (e) => e === `role` || e === `rotate` ? e : void 0),
		useMaxWidth: a(`useMaxWidth`, sm.useMaxWidth, ``, (e) => e !== !1),
		set: r
	};
}
const O = Object.freeze({
	actor: Object.freeze({
		glyphWidth: 56,
		glyphHeight: 72,
		labelGap: 8,
		stereotypeGap: 2,
		pad: 10
	}),
	ellipse: Object.freeze({
		inset: 20,
		stereotypeGap: 2
	}),
	note: Object.freeze({ pad: 10 }),
	json: Object.freeze({
		cellPadX: 8,
		cellPadY: 4,
		border: 1,
		cellWrap: 200
	}),
	boundary: Object.freeze({
		pad: 20,
		tabPad: 10,
		tabWidthPad: 20,
		tabMin: 80,
		titleWrap: 200
	}),
	edgeFontSize: 10
}), fm = [`«`, `»`], pm = [`<<`, `>>`];
function mm(e, t = be) {
	let n = t.builder, r = {
		x: O.ellipse.inset,
		y: O.ellipse.inset
	}, i = {
		x: O.note.pad,
		y: O.note.pad
	};
	return {
		units: t,
		quotes: fm,
		wrap: e.wrappingWidth,
		minWidth: e.minNodeWidth,
		titleWrap: O.boundary.titleWrap,
		cellWrap: O.json.cellWrap,
		edgeWrap: n.edgeWrap,
		actor: O.actor,
		ovalPad: r,
		rectPad: n.nodePad,
		businessGap: O.ellipse.stereotypeGap,
		minBlockHeight: 0,
		notePad: i,
		json: {
			...O.json,
			rule: 0
		},
		tabs: !0,
		ovalSpan: !0,
		frame: {
			pad: O.boundary.pad,
			titledTop: O.boundary.pad
		}
	};
}
let hm;
function gm(e, t) {
	if (t.sizing) return t.sizing(e, t);
	let n = t.units ?? be;
	if (n.grid === void 0) return mm(e, n);
	if (!hm) throw Error(`A usecase layout in cells needs @mermaid-js/diagram-usecase/ascii loaded.`);
	return hm(e, t);
}
function _m(e) {
	return e?.kind === `usecase` && e.shape === `ellipse`;
}
const vm = {
	start: `none`,
	end: `none`
}, ym = {
	point: {
		start: `none`,
		end: `point`
	},
	reversedPoint: {
		start: `point`,
		end: `none`
	},
	line: vm,
	circle: {
		start: `none`,
		end: `circle`
	},
	cross: {
		start: `none`,
		end: `cross`
	},
	reversedCircle: {
		start: `circle`,
		end: `none`
	},
	reversedCross: {
		start: `cross`,
		end: `none`
	}
}, bm = (e) => `${e}-edge`, xm = (e) => e.kind === `relation` ? e.relationship.astId : e.note.astId, Sm = (e, [t, n] = fm) => `${t}${e}${n}`;
function Cm(e, t = fm) {
	if (e.type === `include` || e.type === `extend`) return Sm(e.type, t);
	if (e.type === `association` && e.label) return e.label;
}
const wm = (e) => e === `LR` || e === `RL`;
function Tm(e, t) {
	return {
		family: e.family ?? t,
		size: e.size,
		weight: e.weight
	};
}
const Em = (e) => e.text[`font-style`] === `italic` ? S.Italic : 0, eh = (e) => ({ markdown: e === `markdown` }), th = (e, t, n) => _e(e, eh(t), n), nh = (e) => e.replace(/&/g, `&amp;`).replace(/</g, `&lt;`).replace(/>/g, `&gt;`);
function rh(e, t) {
	let n = /* @__PURE__ */ new Set();
	return {
		font(e, r) {
			let i = r.text, a = um(i[`font-weight`]) ?? e.weight, o = i[`font-size`];
			if (o === void 0) return {
				...e,
				weight: a
			};
			let s = he(o, e.size);
			if (s !== void 0 && s > 0 && s < 1e4) return {
				...e,
				size: s,
				weight: a
			};
			let c = String(o);
			return n.has(c) || (n.add(c), t.warn({
				code: `USECASE_STYLE_IGNORED`,
				message: `Ignored font-size ${JSON.stringify(c)}: the usecase layout cannot measure it; using ${e.size}px`
			})), {
				...e,
				weight: a
			};
		},
		label(e, n, r, i, a, { role: o, minWidth: s } = {}) {
			let c = a ? xa(e, eh(a), t) : { text: nh(e) };
			return ye(c.text, n, r, t.measurer, {
				...c,
				style: Em(i),
				inline: t.inline,
				keepWords: t.units?.id !== `cell`,
				...o ? { role: o } : {},
				...s ? { minWidth: s } : {}
			});
		},
		styleOf: oo(new Map(e.classDefs.map((e) => [e.id, e.styles])), (e) => t.warn(e), [`default`])
	};
}
function ih(e, t) {
	let n = dm(t.config.usecase, (e) => t.warn(e)), r = or(t.config.curve, `curved`, (e) => t.warn(e))(t.config.usecase?.curve), i = t.theme.value(`fontFamily`), a = {
		family: i,
		size: t.theme.number(`fontSize`),
		weight: om.normal
	}, o = {
		fonts: {
			actor: Tm(n.actorFont, i),
			usecase: Tm(n.usecaseFont, i),
			base: a,
			edge: {
				...a,
				size: O.edgeFontSize
			}
		},
		measure: rh(e, t),
		sizing: gm(n, t)
	}, s = /* @__PURE__ */ new Map();
	for (let t of e.boundaries) s.set(t.id, t.astId);
	let c = (e) => e === void 0 ? void 0 : s.get(e), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
	for (let t of e.actors) {
		let e = oh(t, c(t.parentId), o);
		l.set(e.id, e), u.set(t.id, e.id);
	}
	for (let t of e.useCases) {
		let e = ch(t, c(t.parentId), o);
		l.set(e.id, e), u.set(t.id, e.id);
	}
	let d = [];
	for (let t of e.notes) {
		let e = u.get(t.target);
		if (e === void 0) continue;
		let n = uh(t, e, o);
		l.set(n.id, n), d.push(n);
	}
	for (let t of e.jsonTables) {
		let e = dh(t, o);
		l.set(e.id, e), u.set(t.id, e.id);
	}
	let f = e.boundaries.map((e) => fh(e, o)), p = [];
	for (let t of e.relationships) {
		let e = u.get(t.source), n = u.get(t.target);
		e !== void 0 && n !== void 0 && p.push(ph(t, e, n, o));
	}
	for (let e of d) p.push({
		id: bm(e.id),
		kind: `note`,
		note: e.note,
		source: e.id,
		target: e.target,
		dotted: !0,
		markers: vm,
		style: o.measure.styleOf([])
	});
	let m = new Map([...u].map(([e, t]) => [t, e]));
	for (let t of e.boundaries) m.set(t.astId, t.id);
	let h = xu(xo(mh({
		direction: e.direction,
		nodes: l,
		boundaries: f,
		edges: p
	}, n, o.sizing, r), t.config, (e) => t.warn(e), (e) => [u.get(e) ?? e]), t.config, (e) => m.get(e)), g = e.title?.trim(), _ = o.measure.styleOf([]), v = g ? o.measure.label(g, a, 1 / 0, _) : void 0;
	return {
		graph: h,
		nodes: l,
		layoutIds: u,
		boundaries: f,
		edges: p,
		config: n,
		curve: r,
		...v ? { title: v } : {}
	};
}
function ah(e, t) {
	return t === void 0 ? e : {
		...e,
		parent: t
	};
}
function oh(e, t, n) {
	let { measure: r, sizing: i } = n, a = i.actor, o = r.styleOf(e.classes, e.styles), s = r.font(n.fonts.actor, o), c = r.label(e.label, s, i.wrap, o, e.labelType, { role: `node` }), l = sh(e.stereotype, s, o, n), u = a.pad, d = u + a.glyphHeight + a.labelGap, f = d + (l ? l.height + a.stereotypeGap : 0);
	return ah({
		kind: `actor`,
		id: e.astId,
		actor: e,
		font: s,
		label: c,
		...l ? { stereotype: l } : {},
		style: o,
		width: Math.max(a.glyphWidth, c.width, l?.width ?? 0) + 2 * a.pad,
		height: f + c.height + a.pad,
		glyphTop: u,
		stereotypeTop: d,
		labelTop: f
	}, t);
}
function sh(e, t, n, { measure: r, sizing: i }) {
	if (e !== void 0) return r.label(Sm(e, i.quotes), t, i.wrap, n, void 0, { role: `node` });
}
function ch(e, t, n) {
	let { measure: r, sizing: i } = n, a = r.styleOf(e.classes, e.styles), o = r.font(n.fonts.usecase, a), { labelType: s } = e, c = r.label(e.label, o, i.wrap, a, s, {
		role: `node`,
		minWidth: lh(i)
	}), l = sh(e.stereotype, o, a, n), u = e.shape === `ellipse` && e.business, d = l && u ? i.businessGap : 0, f = c.height + (l ? l.height + d : 0), p = {
		width: Math.max(c.width, l?.width ?? 0, i.minWidth),
		height: Math.max(f, i.minBlockHeight)
	}, m = e.shape === `ellipse` ? i.ovalPad : i.rectPad;
	return ah({
		kind: `usecase`,
		id: e.astId,
		useCase: e,
		shape: e.shape,
		font: o,
		label: c,
		...l ? { stereotype: l } : {},
		stereotypeGap: d,
		block: p,
		style: a,
		width: p.width + 2 * m.x,
		height: p.height + 2 * m.y
	}, t);
}
const lh = (e) => e.minWidth > 0 ? e.minWidth : void 0;
function uh(e, t, n) {
	let { measure: r, sizing: i } = n, a = r.styleOf([]), o = r.font(n.fonts.base, a), s = r.label(e.label, o, i.wrap, a, e.labelType, {
		role: `node`,
		minWidth: lh(i)
	}), c = i.notePad;
	return {
		kind: `note`,
		id: e.astId,
		note: e,
		label: s,
		target: t,
		style: a,
		font: o,
		width: Math.max(s.width, i.minWidth) + 2 * c.x,
		height: s.height + 2 * c.y
	};
}
function dh(e, t) {
	let { measure: n, sizing: r } = t, i = r.json, a = n.styleOf(e.classes, e.styles), o = n.font(t.fonts.base, a), s = n.label(e.id, o, 1 / 0, a, void 0, { role: `node` }), c = e.rows.map((e) => ({
		row: e,
		key: n.label(e.key, o, r.cellWrap, a, void 0, { role: `node` }),
		value: n.label(e.value, o, r.cellWrap, a, void 0, { role: `node` })
	})), l = c.length > 0 ? i.rule : 0, u = 0, d = 0;
	for (let e of c) u = Math.max(u, e.key.width), d = Math.max(d, e.value.width);
	let f = u + 2 * i.cellPadX, p = Math.max(s.width, r.minWidth) + 2 * i.cellPadX, m = Math.max(p, f + i.rule + d + 2 * i.cellPadX), h = s.height + 2 * i.cellPadY, g = i.border + h + l, _ = c.map((e) => {
		let t = Math.max(e.key.height, e.value.height) + 2 * i.cellPadY, n = {
			...e,
			top: g,
			height: t
		};
		return g += t, n;
	});
	return {
		kind: `json`,
		id: e.astId,
		table: e,
		title: s,
		style: a,
		font: o,
		border: i.border,
		titleHeight: h,
		keyWidth: f,
		valueWidth: m - f - i.rule,
		rows: _,
		width: m + 2 * i.border,
		height: g + i.border
	};
}
function fh(e, t) {
	let n = O.boundary, { measure: r, sizing: i } = t, a = r.styleOf(e.classes, e.styles), o = r.font(t.fonts.base, a), s = r.label(e.label, o, i.titleWrap, a, e.labelType, { role: `group` }), c = {
		id: e.astId,
		boundary: e,
		label: s,
		style: a,
		font: o
	};
	return e.type !== `package` || !i.tabs ? c : {
		...c,
		tab: {
			width: Math.max(n.tabMin, s.width + n.tabWidthPad),
			height: s.height + n.tabPad
		}
	};
}
function ph(e, t, n, r) {
	let { measure: i, sizing: a } = r, o = Cm(e, a.quotes), s = i.styleOf(e.classes, e.styles), c = i.font(r.fonts.edge, s), l = e.type === `association` ? e.labelType ?? `text` : void 0, u = o === void 0 ? void 0 : i.label(o, c, a.edgeWrap, s, l, { role: `edge` });
	return {
		id: e.astId,
		kind: `relation`,
		relationship: e,
		source: t,
		target: n,
		dotted: e.type === `include` || e.type === `extend`,
		markers: e.type === `generalization` ? {
			start: `none`,
			end: `extension`
		} : e.type === `association` ? ym[e.arrowType] : {
			start: `none`,
			end: `point`
		},
		...u && !u.lines.every((e) => e.every((e) => e.kind !== `box` && !e.text.trim())) ? { label: u } : {},
		style: s,
		font: c
	};
}
function mh(e, t, n, r) {
	let i = n.units.builder, a = wm(e.direction), o = {
		direction: e.direction,
		nodes: [...e.nodes.values()].map((e) => {
			let t = {
				id: e.id,
				width: e.width,
				height: e.height,
				shape: e.kind
			};
			return e.parent !== void 0 && (t.parent = e.parent), _m(e) && n.ovalSpan && (t.span = (a ? e.height : e.width) / 2), t;
		}),
		groups: e.boundaries.map((e) => {
			let t = e.tab !== void 0 || e.label.height > 0, { pad: r, titledTop: i } = n.frame, a = {
				id: e.id,
				padding: {
					top: t ? i : r,
					right: r,
					bottom: r,
					left: r
				}
			};
			return e.tab ? a.title = { ...e.tab } : t && (a.title = {
				width: e.label.width,
				height: e.label.height
			}), a;
		}),
		edges: e.edges.map((e) => e.kind === `relation` ? Ci(i, e.id, e.source, e.target, e.label, e.relationship.minlen) : Ci(i, e.id, e.source, e.target, void 0)),
		spacing: {
			node: t.nodeSpacing,
			rank: t.rankSpacing,
			edge: i.spacing.edge
		},
		diagramPadding: t.diagramPadding,
		headRoom: i.headRoom,
		metrics: n.units.engine,
		routing: n.units.grid === void 0 ? sr(r) : `stepped`
	};
	return n.finish ? n.finish(o) : o;
}
function hh(e, t) {
	let { prepared: n, laid: r } = _p(ih(e, t), (e) => t.layout ? t.layout(e) : ve(e));
	if (n.graph.grid !== void 0) return {
		...r,
		usecase: n
	};
	let i = new Map(n.edges.map((e) => [e.id, e]));
	return {
		...tp(up(r, i, (e) => _m(n.nodes.get(e))), n, i),
		usecase: n
	};
}
function gh(e, t, n, r, i, a) {
	So(e, t, n, r, i, a), e instanceof ng && e.ownership && Si(e, t, n + e.dx, r + e.dy, i, { style: e.checked });
}
const _h = [
	` O `,
	`/|\\`,
	`/ \\`
], vh = {
	unicode: { triangle: {
		up: `△`,
		down: `▽`,
		left: `◁`,
		right: `▷`
	} },
	ascii: { bullet: `-` }
};
function yh(e, t, n, r, i, a) {
	let o = Sn(r);
	if (o.length === 0) return;
	let s = n.dotted ? t.dotted : void 0, c = o.length - 1, l = {
		source: vt[i.source],
		target: vt[i.target]
	};
	hr(e, t, o, l.source, l.target, { dotted: s });
	let u = (t, r, i, a, s) => {
		let c = o[t + 2 * r] ? o[t + r] : void 0;
		return {
			node: a,
			cell: o[t],
			into: i,
			marker: s,
			...e.ownership && { owner: e.ownership.owner },
			dotted: n.dotted,
			...c ? { before: c } : {}
		};
	};
	a.push(u(0, 1, l.source, n.source, n.markers.start)), a.push(u(c, -1, l.target, n.target, n.markers.end));
}
function bh(e, t) {
	switch (t.marker) {
		case `point`: return no(e.head, t.into);
		case `circle`: return e.circle;
		case `cross`: return e.cross;
		case `extension`: return no(vh[e.name].triangle ?? e.head, t.into);
	}
}
function xh(e, t, n) {
	let r = bh(t, n);
	if (!r) return;
	e.set(n.cell.x, n.cell.y, r);
	let i = n.before;
	n.marker === `extension` && !vh[t.name].triangle && i && i.x + dt[n.into] === n.cell.x && i.y + ft[n.into] === n.cell.y && e.set(i.x, i.y, n.into === 3 || n.into === 1 ? t.solid.v : t.solid.h);
}
function Sh(e, t, n) {
	let r = e.get(n.cell.x + dt[n.into], n.cell.y + ft[n.into]);
	`()[]`.includes(r) || fo(e, t.tee, t.name === `unicode`, n);
}
function Ch(e, t, n, r) {
	if (n.into !== 3 && n.into !== 1) return n;
	let { y: i } = n.cell, a = !0;
	for (let t = r.x; t < r.x + r.width && a; t++) a = e.get(t, i) === ` `;
	if (a) return n;
	let o = dt[n.into], s = n.dotted ? t.dotted.h : t.solid.h, c = n.cell, l = n.before;
	for (; e.get(c.x + o, i) === ` `;) l = c, c = {
		x: c.x + o,
		y: i
	}, e.set(c.x, i, s);
	return {
		...n,
		cell: c,
		...l ? { before: l } : {}
	};
}
const wh = (e, t) => ({
	x: e.x + Math.floor((e.width - t.width) / 2),
	y: e.y + Math.floor((e.height - t.height) / 2)
});
function Th(e, t, n, r) {
	let i = wh(r, n), a = r.x + Math.round((r.width - _h[0].length) / 2), o = e.ownership, s = o?.owner, c = o && ca(`fill`, n.style);
	_h.forEach((t, r) => {
		for (let l = 0; l < t.length; l++) {
			let u = t[l];
			o && s && c && (o.owner = u === ` ` ? c : s), e.set(a + l, i.y + n.glyphTop + r, u);
		}
	}), n.stereotype && gh(e, n.stereotype, r.x, i.y + n.stereotypeTop, r.width, vh[t.name].bullet), gh(e, n.label, r.x, i.y + n.labelTop, r.width, vh[t.name].bullet);
}
function Eh(e, t, n, r) {
	let i = n.shape === `rect`;
	fr(e, t, r, i ? {} : { form: `rounded` });
	let a = r.y + Math.floor((r.height - n.block.height) / 2), o = r.x + r.width - 1;
	for (let t = a; t < a + Math.max(n.block.height, 1); t++) e.set(r.x, t, i ? `[` : `(`), e.set(o, t, i ? `]` : `)`);
	let s = a;
	n.stereotype && (gh(e, n.stereotype, r.x + 1, s, r.width - 2, vh[t.name].bullet), s += n.stereotype.height + n.stereotypeGap), gh(e, n.label, r.x + 1, s, r.width - 2, vh[t.name].bullet);
}
function eg(e, t, n, r, i) {
	fr(e, t, r);
	let a = r.y + r.height - 1, o = r.y + Math.floor((r.height - n.height) / 2), s = o + n.border + Math.floor((n.titleHeight - n.title.height) / 2);
	if (gh(e, n.title, r.x + 1, s, r.width - 2, vh[t.name].bullet), n.rows.length === 0) return;
	let c = o + n.border + n.titleHeight;
	vr(e, t, r, c);
	let l = r.x + n.border + n.keyWidth;
	for (let n = c; n <= a; n++) {
		let r = (n > c ? cn(0, 1) : 0) | (n < a ? cn(2, 1) : 0);
		e.draw(l, n, si(r, t));
	}
	for (let t of n.rows) {
		let a = o + t.top + Math.floor((t.height - Math.max(t.key.height, 1)) / 2);
		t.key.lines.forEach((t, o) => yr(e, r.x + n.border + i, a + o, t.map((e) => e.text).join(``))), t.value.lines.forEach((t, n) => yr(e, l + 1 + i, a + n, t.map((e) => e.text).join(``)));
	}
}
function tg(e, t, n, r, i) {
	switch (n.kind) {
		case `actor`: return Th(e, t, n, r);
		case `usecase`: return Eh(e, t, n, r);
		case `json`: return eg(e, t, n, r, i);
		case `note`: {
			fr(e, t, r);
			let i = r.y + Math.floor((r.height - n.label.height) / 2);
			return gh(e, n.label, r.x + 1, i, r.width - 2, vh[t.name].bullet);
		}
	}
}
var ng = class extends lt {
	dx;
	dy;
	constructor(e, t, n) {
		super(0, 0, n.styleCells, n.limits.maxLayoutWork), this.dx = e, this.dy = t;
	}
	checked;
	box(e, t) {
		this.ownership && (this.checked = e, gn(this, e, {
			...t,
			x: t.x + this.dx,
			y: t.y + this.dy
		}), this.ownership.label = ca(`label`, e));
	}
	get(e, t) {
		return super.get(e + this.dx, t + this.dy);
	}
	set(e, t, n, r = 1, i) {
		super.set(e + this.dx, t + this.dy, n, r, i);
	}
};
function rg(e, t, n) {
	let r = 0, i = 0, a = (e) => {
		r = Math.min(r, e.x), i = Math.min(i, e.y);
	};
	for (let e of [...t.nodes.values(), ...t.groups.values()]) a(bn(e));
	for (let e of n.values()) for (let t of e) a({
		...t,
		width: 1,
		height: 1
	});
	for (let n of e.edges) {
		let e = t.edges.get(n.id)?.label;
		if (!e || n.kind !== `relation` || !n.label) continue;
		let r = bn({
			...e,
			width: n.label.width,
			height: Math.max(n.label.height, 1)
		});
		a({
			...r,
			x: r.x - 1
		});
	}
	return {
		x: -r,
		y: -i
	};
}
function ig(e, t, n, r) {
	for (let i of t.edges) {
		let t = n.edges.get(i.id)?.label, a = i.kind === `relation` ? i.label : void 0;
		if (!t || !a || a.width === 0) continue;
		let o = bn({
			...t,
			width: a.width,
			height: Math.max(a.height, 1)
		});
		e.ownership && i.kind === `relation` && (e.checked = i.style, e.ownership.label = ca(`label`, i.style));
		for (let t = o.y; t < o.y + o.height; t++) for (let n = o.x - 1; n <= o.x + o.width; n++) e.clear(n, t);
		gh(e, a, o.x, o.y, o.width, vh[r.name].bullet);
	}
}
function ag(e, t, n, r, i) {
	let a = rg(e, t, n), o = new ng(a.x, a.y, i.ctx), s = [];
	for (let n of e.boundaries) {
		let e = t.groups.get(n.id);
		if (!e || (o.box(n.style, bn(e)), fr(o, r, bn(e)), n.label.width === 0)) continue;
		let i = di(e.title, n.label);
		gh(o, n.label, i.x, i.y, i.width, vh[r.name].bullet), s.push({
			x: i.x - 1,
			y: i.y
		}, {
			x: i.x + i.width,
			y: i.y
		});
	}
	let c = [];
	for (let i of e.edges) {
		let e = t.edges.get(i.id), a = n.get(i.id);
		e && a && (o.ownership && (o.ownership.owner = ca(`connector`, i.kind === `relation` ? i.style : void 0)), yh(o, r, i, a, e.ports, c));
	}
	for (let { x: e, y: t } of s) o.get(e, t) === r.solid.h && o.clear(e, t);
	ig(o, e, t, r);
	for (let n of e.nodes.values()) {
		let e = t.nodes.get(n.id);
		if (!e) continue;
		let a = bn(e);
		o.box(n.style, a), tg(o, r, n, a, i.pad);
	}
	for (let n of c) {
		o.ownership && n.owner && (o.ownership.owner = n.owner);
		let i = t.nodes.get(n.node), a = e.nodes.get(n.node)?.kind === `actor`, s = a && i ? Ch(o, r, n, bn(i)) : n;
		s.marker === `none` ? a || Sh(o, r, s) : xh(o, r, s);
	}
	return wr(o, i.title, i.maxWidth, i.ctx);
}
const og = Object.freeze({
	actor: Object.freeze({
		glyphWidth: 3,
		glyphHeight: 3,
		labelGap: 0,
		stereotypeGap: 0,
		pad: 0
	}),
	side: 1,
	minBlockHeight: 1,
	leastWrap: 1
});
function sg(e, t, n) {
	let r = e.builder, i = {
		x: og.side + r.nodePad.x,
		y: og.side + r.nodePad.y
	}, { set: a } = n;
	return {
		units: e,
		quotes: t === `ascii` ? pm : fm,
		wrap: a.has(`wrappingWidth`) ? ge(e, n.wrappingWidth, `x`, og.leastWrap) : r.wrapWidth,
		minWidth: a.has(`minNodeWidth`) ? ge(e, n.minNodeWidth, `x`) : 0,
		titleWrap: 1 / 0,
		cellWrap: r.wrapWidth,
		edgeWrap: r.edgeWrap,
		actor: og.actor,
		ovalPad: i,
		rectPad: i,
		businessGap: 0,
		minBlockHeight: og.minBlockHeight,
		notePad: i,
		json: {
			cellPadX: r.nodePad.x,
			cellPadY: r.nodePad.y,
			border: og.side,
			rule: og.side
		},
		tabs: !1,
		ovalSpan: !1,
		frame: {
			pad: r.groupPad,
			titledTop: r.titlePad
		},
		finish: (t) => function(e, t, n) {
			let r = (e) => n.set.has(e) ? n[e] : void 0;
			return {
				...t,
				...li(e, t.direction, r),
				diagramPadding: e.builder.diagramPadding,
				grid: e.grid
			};
		}(e, t, n)
	};
}
const cg = {
	style: `colours and styles (style, classDef, class)`,
	emphasis: `bold and italic text`,
	glyph: `business marks, icons and the hollow and awesome actor figures`,
	animation: `edge animation`,
	curve: `edge curves`,
	config: `usecase fonts, colorScheme, useMaxWidth or diagramPadding`,
	accessibility: `accTitle and accDescr`
}, lg = {
	style: [
		`Style`,
		`ClassDef`,
		`Class`
	],
	accessibility: [`AccTitle`, `AccDescr`]
}, ug = [
	`actorFontSize`,
	`actorFontWeight`,
	`actorFontFamily`,
	`usecaseFontSize`,
	`usecaseFontWeight`,
	`usecaseFontFamily`,
	`colorScheme`,
	`useMaxWidth`,
	`diagramPadding`
];
function dg(e, t, n, r) {
	if (!n) return (e) => {
		co(e.style) && r(`style`, e.id);
	};
	let i = mu(t, `replace`), a = new Map([
		...e.actors,
		...e.useCases,
		...e.boundaries,
		...e.jsonTables,
		...e.relationships
	].map((e) => [e.astId, e]));
	return (e, t) => {
		let n = a.get(e.id), o = [`default`, ...n?.classes ?? []];
		for (let a of i(e.id, n?.id ?? e.id, o, e.style, t)) r(`style`, a);
	};
}
const fg = (e) => e.kind === `json` ? [e.title, ...e.rows.flatMap((e) => [e.key, e.value])] : [e.label, `stereotype` in e ? e.stereotype : void 0];
function pg(e) {
	return e.kind === `actor` ? e.actor.business || e.actor.type !== `normal` : e.kind === `usecase` && e.useCase.business;
}
function mg(e, t, n, r) {
	for (let i of e.edges) i.kind === `relation` && (n(i, !0), na(i.label, r) && t(`emphasis`, i.id), i.relationship.animate || i.relationship.animation) && t(`animation`, i.id);
}
function hg(e, t, n, r, i = !1) {
	let a = xr(i ? {
		...cg,
		emphasis: `subscript, superscript, strike or underline`
	} : cg, i ? { accessibility: lg.accessibility ?? [] } : lg), { add: o } = a, s = dg(e, n, i, o);
	(function(e, t, n, r) {
		for (let i of e.nodes.values()) n(i), fg(i).some((e) => na(e, r)) && t(`emphasis`, i.id), pg(i) && t(`glyph`, i.id);
	})(t, o, s, i), function(e, t, n, r) {
		for (let i of e.boundaries) n(i), na(i.label, r) && t(`emphasis`, i.id);
	}(t, o, s, i), mg(t, o, s, i), (r?.usecase?.curve ?? r?.curve) !== void 0 && o(`curve`);
	let c = function(e) {
		return ug.filter((t) => e.set.has(t));
	}(t.config);
	return c.length > 0 && o(`config`), (e.accTitle || e.accDescr) && o(`accessibility`), a.warnings(n, { config: ` (${c.join(`, `)})` });
}
var gg = e({
	ascii: () => bg,
	layoutAscii: () => yg
});
const _g = (e, t) => (n) => sg(e, t, n);
(function(e) {
	hm = e;
})((e, t) => sg(t.units, dn(t.config).charset, e));
function vg(e, t, n, r) {
	return hh(e, {
		...t,
		measurer: yn,
		units: n,
		sizing: _g(n, r),
		layout: ve
	});
}
function yg(e, t) {
	let { padding: n, charset: r } = dn(t.config);
	return vg(e, t, ue(n), r);
}
function bg(e, t, n) {
	let r = dn(n.config), i = t.usecase?.graph.grid !== void 0, a = n.units.id === `cell` ? n.units : ue(r.padding), o = i || !t.usecase && n.units.id === `cell` ? t : vg(e, n, a, r.charset), s = o.usecase ?? ih(e, {
		...n,
		warn: () => void 0,
		sizing: _g(n.units, r.charset)
	}), c = r.charset === `ascii` ? ln : ho, { routes: l, unresolved: u } = Ca(s.graph, o), d = hg(e, s, n.ast, n.config, !!n.styleCells), f = ha(n.title ?? e.title, n, d), p = new Map(s.edges.map((e) => [e.id, e])), m = fn(u, `relationships`, (e) => {
		let t = p.get(e);
		return t ? xm(t) : e;
	});
	return m && n.warn(m), ag(s, o, l, c, {
		title: f,
		ctx: n,
		pad: a.builder.nodePad.x,
		...r.maxWidth === void 0 ? {} : { maxWidth: r.maxWidth }
	});
}
const xg = (e) => JSON.stringify(e), Sg = () => Object.create(null), Cg = (e) => e.sets.length === 1 ? e.sets[0] : void 0;
function wg(e) {
	let t = /* @__PURE__ */ new Map();
	return e.forEach(({ sets: e }, n) => {
		if (!(e.length < 3)) for (let r of e) {
			let e = t.get(r);
			e || t.set(r, e = /* @__PURE__ */ new Set()), e.add(n);
		}
	}), {
		covers(e, n) {
			let r = t.get(e), i = t.get(n);
			if (!r || !i) return !1;
			let [a, o] = r.size < i.size ? [r, i] : [i, r];
			for (let e of a) if (o.has(e)) return !0;
			return !1;
		},
		added() {
			let t = new Set(e.map((e) => xg(e.sets))), n = [];
			for (let { sets: r } of e) {
				if (r.length < 3) continue;
				let e = [...r].sort();
				for (let r = 0; r < e.length - 1; r++) for (let i = r + 1; i < e.length; i++) {
					let a = [e[r], e[i]], o = xg(a);
					t.has(o) || (t.add(o), n.push(a));
				}
			}
			return n;
		}
	};
}
function Tg(e) {
	let t = /* @__PURE__ */ new Map();
	for (let { targets: n, properties: r } of e.styles) {
		let e = xg(n), i = t.get(e);
		i ? Object.assign(i, r) : t.set(e, Object.assign(Sg(), r));
	}
	return t;
}
const Eg = (e) => e < 0 || !Number.isFinite(e * e), e_ = (e) => Eg(e) ? 0 : e, t_ = (e) => String(Number.isInteger(e) ? e : Number(e.toPrecision(4)));
var n_ = e({ ascii: () => c_ });
function r_(e, t) {
	let n = e?.[t];
	return n && b(n) ? n : void 0;
}
function i_(e, t, n, r) {
	let i = xa(t ? e.slice(1, -1) : e, { markdown: !!t }, r);
	return ye(i.text, n, 1 / 0, r.measurer, {
		...i,
		...r.inline && { inline: r.inline }
	});
}
function a_(e, t, n, r, i, a) {
	let o = (e) => a.theme(`vennSetTextColor`, e), s = [], c = /* @__PURE__ */ new Map();
	for (let a of e.subsets) {
		let e = xg(a.sets), l = n?.get(e), u = {
			members: a.sets,
			label: i_(a.label ?? a.sets.join(` + `), a.markdown, t.fonts.label, r),
			ink: r_(l, `color`) ?? o(a.ast),
			fill: r_(l, `fill`),
			size: a.defaultSize ? t_(e_(a.size)) + ` (default)` : String(e_(a.size)),
			notes: []
		};
		i.check(a.ast, u.label), s.push(u), c.has(e) || c.set(e, u);
	}
	for (let a of e.textNodes) {
		let e = xg(a.sets), l = c.get(e);
		l || (l = {
			members: a.sets,
			label: i_(a.sets.join(` + `), !1, t.fonts.label, r),
			ink: o(a.ast),
			fill: void 0,
			size: ``,
			notes: []
		}, s.push(l), c.set(e, l));
		let u = {
			label: i_(a.label ?? a.id, a.markdown, t.fonts.text, r),
			ink: r_(n?.get(xg([a.id])), `color`) ?? o(a.ast)
		};
		i.check(a.ast, u.label), l.notes.push(u);
	}
	return s;
}
function o_(e, t, n, r, i, a) {
	let { sizeX: o, noteX: s } = r, c = i;
	for (let r of t) {
		let t = e.label(0, c, r.label, void 0, r.ink);
		for (let t of r.members) {
			let i = n.get(t);
			if (!i) continue;
			let o = {
				...i.ink && !(i.fillInk && r.fill) && { foreground: i.ink },
				...r.fill && { background: r.fill }
			};
			e.write(i.x, c, a, `series`, i.index, o);
		}
		e.write(o, c, r.size, `label`);
		let i = c;
		for (let t of r.notes) i = e.label(s, i, t.label, void 0, t.ink);
		t = Math.max(t, i), c = Math.max(c + 1, t);
	}
}
function s_(e, t, n) {
	let r = new Set(e.subsets.map((e) => xg(e.sets))), i = new Set(e.textNodes.map((e) => xg([e.id]))), a = e.styles.filter((e) => {
		if (!t.styleCells) return !0;
		let n = xg(e.targets), a = r.has(n);
		return Object.keys(e.properties).some((t) => r_(e.properties, t) ? t === `color` ? !a && !i.has(n) : t === `fill` ? !a : t !== `stroke` || !a || e.targets.length !== 1 : !0);
	});
	for (let e of a) n.lose(e.ast);
}
function c_(e, t, n) {
	let r = new Eo(n.styleCells, n.limits.maxLayoutWork), i = new Tt(n), a = n.ast?.children?.filter((e) => e.type === `Title`), o = t.title ? r.label(0, 0, t.title.text, void 0, i.theme(`vennTitleTextColor`, a?.at(-1)?.id)) : 0, s = n.styleCells ? Tg(e) : void 0, c = new To(n);
	c.title(t.title?.text);
	let l = a_(e, t, s, n, c, i);
	if (c.finish(), s_(e, n, i), !l.length) return i.finish(), r.toString();
	let u = /* @__PURE__ */ new Map();
	r.write(0, o, `Region`, `axis`);
	let d = l.reduce((e, t) => Math.max(e, t.label.width), 6) + 2, f = o + 1;
	for (let a of e.subsets) {
		let e = Cg(a);
		if (e === void 0 || u.has(e)) continue;
		let c = u.size, l = s?.get(xg([e])), p = r_(l, `stroke`), m = r_(l, `fill`);
		u.set(e, {
			fillInk: !p && !!m,
			x: d,
			index: c,
			ink: p ?? m ?? i.theme(`venn` + String(1 + c % 8), a.ast)
		});
		let h = i_(e, !a.label && a.markdown, t.fonts.label, n);
		f = Math.max(f, r.label(d, o, h, c, r_(l, `color`))), d += Math.max(1, h.width) + 2;
	}
	r.write(d, o, `Size`, `axis`);
	let p = d + l.reduce((e, t) => Math.max(e, xn(t.size)), 4) + 2;
	l.some((e) => e.notes.length) && r.write(p, o, `Text`, `axis`);
	let m = l.reduce((e, t) => e + Math.max(1, t.label.lines.length, t.notes.reduce((e, t) => e + t.label.lines.length, 0)), f);
	return Tn((d + 4) * m, n.limits.maxLayoutWork), o_(r, l, u, {
		sizeX: d,
		noteX: p
	}, f, dn(n.config).charset === `ascii` ? `x` : `●`), i.finish(), r.toString();
}
var l_ = class {
	start;
	mark;
	budget;
	rows = [];
	constructor(e, t, n) {
		this.start = e, this.mark = t, this.budget = n;
	}
	row(e) {
		let t = e - this.start, n = this.mark;
		return this.rows[t] ??= new lt(0, 1, n && ((t, r, i, a) => n(t, e, i, a)), this.budget);
	}
	label(e, t, n, r) {
		for (let [i, a] of n.lines.entries()) {
			let o = this.row(t + i), s = o.ownership;
			mr(o, e + (n.indents[i] ?? 0), 0, a, {
				mark: s?.mark.bind(s),
				style: r
			});
		}
		return Math.max(1, n.lines.length);
	}
	toString() {
		return this.rows.map((e) => (e.ownership?.finish(0, 0, []), e.toString())).join(`
`);
	}
};
function u_(e, t, n) {
	let r = xa(e.text, { markdown: e.markdown }, n);
	return ye(r.text, t.fonts.note, 1 / 0, n.measurer, {
		...r,
		...n.inline && { inline: n.inline }
	});
}
function d_(e, t, n) {
	let r = (e) => u_(e, t, n), i = e.nodes.map((e, n) => ({
		x: e.x,
		y: e.y,
		id: e.astId,
		label: t.nodes[n].label.label,
		kind: [
			e.className,
			e.sourceStrategy,
			e.inertia ? `inertia` : ``
		].filter(Boolean).join(`, `),
		style: `wardleyComponentStroke`
	}));
	e.trends.forEach((e) => i.push({
		x: e.targetX,
		y: e.targetY,
		id: e.astId,
		label: r({ text: e.nodeId }),
		kind: `evolution destination`,
		style: `wardleyEvolutionStroke`
	})), e.annotations.forEach((e) => i.push({
		...e,
		id: e.astId,
		label: r(e.drawn),
		kind: `annotation ` + e.number,
		style: `wardleyAnnotationStroke`
	})), e.notes.forEach((e) => i.push({
		...e,
		id: e.astId,
		label: r(e.drawn),
		kind: `note`,
		style: `wardleyAnnotationStroke`
	}));
	for (let [t, n] of [[`accelerator`, e.accelerators], [`deaccelerator`, e.deaccelerators]]) n.forEach((e) => i.push({
		...e,
		id: e.astId,
		label: r(e.drawn),
		kind: t,
		style: `wardleyEvolutionStroke`
	}));
	return i;
}
function f_(e, t, n, r) {
	let i = /* @__PURE__ */ new Map(), a = 1 + String(e.length).length, o = Math.max(1, Math.floor((t - a - 2) / a));
	for (let t of e) {
		let e = 2 + a * Math.round(o * t.x / 100), s = n + Math.round(r * (1 - t.y / 100)), c = e + `,` + s, l = i.get(c) ?? {
			x: e,
			y: s,
			key: String(i.size + 1),
			marks: []
		};
		l.marks.push(t), i.set(c, l);
	}
	let s = /* @__PURE__ */ new Map();
	for (let e of i.values()) e.marks.forEach((t, n) => {
		let r = e.marks.length === 1 ? e.key : e.key + `.` + String(n + 1);
		s.set(t.id, {
			group: e,
			key: r,
			mark: t
		});
	});
	return {
		groups: i,
		refs: s
	};
}
var p_ = e({ ascii: () => e1 });
function m_(e, t, n) {
	let r = e.color(t, n);
	return r ? { foreground: r } : void 0;
}
function h_(e, t, n, r, i, a) {
	let o = {
		...i && { role: i },
		...a && { style: a }
	};
	n >= e.legend.start ? _r(e.legend.row(n), t, 0, r, o) : _r(e.canvas, t, n, r, o);
}
function g_(e, t, n, r, i, a) {
	let o = m_(e, i, a);
	return n >= e.legend.start ? e.legend.label(t, n, r, o) : gr(e.canvas, r, t, n, void 0, o);
}
function __(e, t, n, r, i) {
	let a = e.glyph.name === `ascii` ? `x` : `╪`, o = e.canvas.get(t, n), s = i ? `v` : `h`;
	o === a || o === e.glyph.solid[s] || o === e.glyph.dotted[s] ? (e.canvas.set(t, n, a), o !== a && e.crossings.push({
		x: t,
		y: n
	})) : e.canvas.draw(t, n, r);
}
function v_(e, t, n, r, i) {
	let a = r ? e.glyph.dotted : e.glyph.solid, o = m_(e, i);
	e.canvas.ownership && (e.canvas.ownership.owner = {
		role: `connector`,
		...o && { style: o }
	});
	for (let r = Math.min(t.x, n.x) + 1; r < Math.max(t.x, n.x); r++) __(e, r, t.y, a.h, !0);
	for (let r = Math.min(t.y, n.y) + 1; r < Math.max(t.y, n.y); r++) __(e, n.x, r, a.v, !1);
	if (t.x !== n.x && t.y !== n.y) {
		let r = t.y < n.y ? {
			left: a.tl,
			right: a.tr
		} : {
			left: a.bl,
			right: a.br
		}, i = t.x < n.x ? r.right : r.left;
		e.canvas.draw(n.x, t.y, i);
	}
}
function y_(e, t, n, r, i) {
	let a = Math.sign(n.x - t.x), o = Math.sign(n.y - t.y);
	r && a ? h_(e, a > 0 ? n.x - 1 : n.x + n.key.length, n.y, a > 0 ? e.glyph.head.right : e.glyph.head.left, `connector`, m_(e, i)) : o && h_(e, n.x, n.y - o, o > 0 ? e.glyph.head.down : e.glyph.head.up, `connector`, m_(e, i));
}
function b_(e, t, n, r) {
	r !== `backward` && y_(e, t, n, t.y === n.y, `wardleyLinkStroke`), r && r !== `forward` && y_(e, n, t, t.x !== n.x, `wardleyLinkStroke`);
}
function x_(e) {
	return e.flow ? {
		forward: `+>`,
		backward: `+<`,
		bidirectional: `+<>`
	}[e.flow] : e.dashed ? `-.->` : `->`;
}
function S_(e, t, n, r, i) {
	let a = new Map(n.links.map((e) => [e.ast, e.label?.label])), o = new Map(t.pipelines.flatMap((e) => e.componentIds.map((t) => [t, e.nodeId])));
	for (let s of t.links) {
		if (!a.has(s.astId) && o.get(s.source) !== s.target) continue;
		let t = e.nodes.get(s.source), c = e.nodes.get(s.target);
		if (!t || !c) continue;
		v_(e, t.group, c.group, s.dashed, `wardleyLinkStroke`), b_(e, t.group, c.group, s.flow);
		let l = t.key + ` ` + x_(s) + ` ` + c.key;
		h_(e, 0, e.row, l, `connector`, m_(e, `wardleyLinkStroke`, s.astId));
		let u = a.get(s.astId) ?? (s.drawn && u_(s.drawn, n, r));
		i.check(s.astId, u), e.row += u ? g_(e, xn(l) + 2, e.row, u, `wardleyComponentLabelColor`, s.astId) : 1;
	}
}
function C_(e, t) {
	for (let n of t.trends) {
		let t = e.nodes.get(n.nodeId), r = e.refs.get(n.astId);
		t && r && (v_(e, t.group, r.group, !0, `wardleyEvolutionStroke`), y_(e, t.group, r.group, !0, `wardleyEvolutionStroke`), h_(e, 0, e.row++, `Evolve ` + t.key + ` -> ` + r.key, `connector`, m_(e, `wardleyEvolutionStroke`, n.astId)));
	}
}
function w_(e, t, n, r, i) {
	let a = e.glyph;
	g_(e, 0, r - 1, t.axes.yLabel.label, `wardleyAxisTextColor`);
	for (let t = r; t <= i; t++) h_(e, 0, t, a.solid.v, `axis`, m_(e, `wardleyAxisColor`));
	h_(e, 0, i + 1, a.solid.bl + a.solid.h.repeat(n - 2) + a.head.right, `axis`, m_(e, `wardleyAxisColor`)), e.row = i + 2, e.row += g_(e, 0, e.row, t.axes.xLabel.label, `wardleyAxisTextColor`);
	for (let n of t.stages) {
		let r = (e) => Math.round((e - t.chart.x) / t.chart.width * 1e4) / 100, i = r(n.start) + `%-` + r(n.end) + `%  `;
		h_(e, 0, e.row, i, `axis`, m_(e, `wardleyAxisColor`)), e.row += g_(e, i.length, e.row, n.label.label, `wardleyAxisTextColor`);
	}
}
function T_(e, t) {
	let n = t.mark, r = (e) => String(Number(e.toPrecision(15))), i = t.key + `  [` + r(n.y) + `, ` + r(n.x) + `]  `;
	h_(e, 0, e.row, i, `label`, m_(e, n.style, n.id));
	let a = n.style === `wardleyAnnotationStroke` ? `wardleyAnnotationTextColor` : `wardleyComponentLabelColor`, o = g_(e, i.length, e.row, n.label, a, n.id);
	h_(e, i.length + n.label.width + 2, e.row, `(` + n.kind + `)`, `label`), e.row += o;
}
function E_(e, t) {
	for (let n of t.pipelines) {
		let t = e.nodes.get(n.nodeId);
		if (!t) continue;
		let r = n.componentIds.flatMap((t) => {
			let n = e.nodes.get(t);
			return n ? [n.key + ` ` + Sc(n.mark.label).text] : [];
		});
		h_(e, 0, e.row++, `Pipeline ` + t.key + `  ` + r.join(`, `), `connector`);
	}
}
function e1(e, t, n) {
	yo(e, n);
	let { maxWidth: r = 52 } = dn(n.config), i = Math.max(8, Math.min(52, r)), a = (t.title?.label.lines.length ?? 0) + 1, { groups: o, refs: s } = f_(d_(e, t, n), i, a, 12), c = new ut(n.limits.maxLayoutWork), l = new Tt(n), u = {
		canvas: new lt(0, 0, n.styleCells, c),
		glyph: ci(n.config),
		legend: new l_(a + 12 + 2, n.styleCells, c),
		color: (e, t) => l.theme(e, t, `wardley`),
		refs: s,
		nodes: new Map(e.nodes.map((e) => [e.id, s.get(e.astId)])),
		row: 0,
		crossings: []
	};
	t.title && g_(u, 0, 0, t.title.label, `wardleyComponentLabelColor`, e.titleAstId), w_(u, t, i, a, a + 12);
	let d = new To(n);
	for (let e of s.values()) T_(u, e), d.check(e.mark.id, e.mark.label);
	for (let n of t.stages) d.check(e.evolution?.astId, n.label.label);
	d.check(e.titleAstId, t.title?.label), S_(u, e, t, n, d), d.finish(), C_(u, e), E_(u, e);
	for (let e of o.values()) h_(u, e.x, e.y, e.key, `series`, m_(u, e.marks[0].style, e.marks[0].id));
	let f = u.glyph.name === `ascii` ? `x` : `╪`;
	u.crossings.some(({ x: e, y: t }) => u.canvas.get(e, t) === f) && h_(u, 0, u.row++, f + `  Crossing (separate links)`, `connector`);
	let p = e.nodes.filter((e) => e.labelOffsetX !== void 0 || e.labelOffsetY !== void 0).map((e) => e.astId);
	return p.length && n.warn(un(`layout`, p, `pixel label offsets`)), l.finish(), u.canvas.ownership?.finish(0, 0, []), u.canvas.toString() + `
` + u.legend.toString();
}
const t1 = {
	barPadding: .05,
	maxOuterPadding: .2,
	barToTick: .7,
	legendMarker: .75,
	legendItemSpacing: .5,
	legendMarkerSpacing: .35,
	pointLabelFontSize: 12,
	pointLabelOffset: 10,
	lineStrokeWidth: 2,
	dataLabelCharWidth: .7,
	dataLabelMargin: 10,
	dataLabelStart: .7,
	dataLabelStep: 1,
	dataLabelMinSize: 8,
	labelClearance: 4,
	labelNudgeStep: 4,
	labelMaxNudgeSteps: 32,
	labelGridMinCell: 24,
	labelGridCellCap: 16,
	labelGridMaxSpan: 32,
	pointLabelStep: 12,
	tickCount: 10,
	initialAxisLength: 10,
	valueLimit: 1e300
}, n1 = /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/;
function r1(e, t, n, r = []) {
	let i = t ? { inline: t } : {}, a = new Set(r), o = (e) => {
		if (n1.test(e)) return {
			text: e,
			markup: `plain`
		};
		let t = a.has(e);
		return n(t ? e.slice(1, -1) : e, { markdown: t });
	};
	return {
		label(t, n) {
			let r = o(t), a = ye(r.text, n, 1 / 0, e, {
				...i,
				...r
			});
			return {
				text: t,
				font: n,
				width: a.width,
				height: a.height,
				lineHeight: a.lineHeight,
				baseline: a.baseline,
				label: a
			};
		},
		plain(t, n) {
			let { ascent: r, lineHeight: i } = e.metrics(n);
			return {
				text: t,
				font: n,
				width: e.width(t, n, 0),
				height: i,
				lineHeight: i,
				baseline: r
			};
		},
		max(t, n) {
			if (t.length === 0) return {
				width: 0,
				height: e.metrics(n).lineHeight
			};
			let r = 0, i = 0;
			for (let e of t) r = Math.max(r, e.width), i = Math.max(i, e.height);
			return {
				width: r,
				height: i
			};
		}
	};
}
const i1 = {
	start: 0,
	middle: .5,
	end: 1
};
function a1(e, t, n, r, i = 0) {
	let a = t.y;
	r === `middle` ? a -= e.height / 2 : r === `alphabetic` && (a -= e.baseline);
	let o = {
		x: t.x - i1[n] * e.width,
		y: a,
		width: e.width,
		height: e.height
	};
	return {
		x: t.x,
		y: t.y,
		text: e.text,
		anchor: n,
		baseline: r,
		rotation: i,
		font: e.font,
		box: o,
		...e.label ? { label: e.label } : {}
	};
}
function o1(e) {
	let { box: t } = e;
	if (e.rotation === 0) return t;
	let n = e.rotation * Math.PI / 180, r = Math.cos(n), i = Math.sin(n), a = 1 / 0, o = 1 / 0, s = -1 / 0, c = -1 / 0;
	for (let [n, l] of [
		[t.x, t.y],
		[t.x + t.width, t.y],
		[t.x, t.y + t.height],
		[t.x + t.width, t.y + t.height]
	]) {
		let t = n - e.x, u = l - e.y, d = e.x + t * r - u * i, f = e.y + t * i + u * r;
		a = Math.min(a, d), o = Math.min(o, f), s = Math.max(s, d), c = Math.max(c, f);
	}
	return {
		x: a,
		y: o,
		width: s - a,
		height: c - o
	};
}
const s1 = (e, t, n) => Math.min(Math.max(e, Math.min(t, n)), Math.max(t, n)), c1 = (e) => s1(e, -t1.valueLimit, t1.valueLimit), l1 = (e) => e !== void 0 && Math.min(e[0], e[1]) < 0 && Math.max(e[0], e[1]) >= 0;
function u1(e, t) {
	let n = (e, n) => {
		e && t.box(o1(e), n);
	}, r = (e, n, r) => {
		e && (t.dot({
			x: e.x1,
			y: e.y1
		}, n, r), t.dot({
			x: e.x2,
			y: e.y2
		}, n, r));
	};
	for (let [t, i] of [[`x`, e.xAxis], [`y`, e.yAxis]]) {
		r(i.line, i.lineWidth, `the ${t} axis line`);
		for (let e of i.ticks) r(e.line, i.tickWidth, `${t} tick ${String(e.value)}`), n(e.label, `${t} label ${String(e.value)}`);
		n(i.title, `the ${t} axis title`);
	}
	for (let r of e.plots) if (r.kind === `bar`) {
		for (let e of r.bars) t.box(e, `plot ${r.index}, bar ${e.datum}`);
		r.dataLabels.forEach((e, t) => n(e, `plot ${r.index}, data label ${t}`));
	} else r.runs.forEach((e, n) => e.forEach((e, i) => t.dot(e, r.strokeWidth, `plot ${r.index}, run ${n} point ${i}`))), r.pointLabels.forEach((e, t) => n(e, `plot ${r.index}, point label ${t}`));
	for (let i of e.legend?.rows ?? []) i.swatch && t.box(i.swatch, `legend row ${i.index}'s swatch`), r(i.stroke, i.strokeWidth ?? 0, `legend row ${i.index}'s stroke`), n(i.label, `legend row ${i.index}'s label`);
	n(e.title, `the title`);
}
const d1 = Math.sqrt(50), f1 = Math.sqrt(10), p1 = Math.sqrt(2);
function m1(e, t, n) {
	let r = (t - e) / Math.max(0, n), i = Math.floor(Math.log10(r)), a = r / 10 ** i, o = 1, s, c, l;
	return a >= d1 ? o = 10 : a >= f1 ? o = 5 : a >= p1 && (o = 2), i < 0 ? (l = 10 ** -i / o, s = Math.round(e * l), c = Math.round(t * l), s / l < e && ++s, c / l > t && --c, l = -l) : (l = 10 ** i * o, s = Math.round(e / l), c = Math.round(t / l), s * l < e && ++s, c * l > t && --c), c < s && .5 <= n && n < 2 ? m1(e, t, n * 2) : [
		s,
		c,
		l
	];
}
function h1(e, t, n) {
	if (!(n > 0)) return [];
	if (e === t) return [e];
	let r = t < e, [i, a, o] = r ? m1(t, e, n) : m1(e, t, n);
	if (!(a >= i)) return [];
	let s = a - i + 1, c = Array(s);
	for (let e = 0; e < s; ++e) {
		let t = r ? a - e : i + e;
		c[e] = o < 0 ? t / -o : t * o;
	}
	return c;
}
function g1(e, t) {
	let [n, r] = e, [i, a] = t;
	r < n && ([n, r] = [r, n], [i, a] = [a, i]);
	let o = r - n, s = o ? (e) => (e - n) / o : () => .5;
	return (e) => {
		let t = s(e);
		return i * (1 - t) + a * t;
	};
}
function _1(e, t) {
	let n = [...new Set(e)], r = n.length, [i, a] = t, o = a < i, s = o ? a : i, c = o ? i : a, l = (c - s) / Math.max(1, r - 1);
	s += (c - s - l * (r - 1)) * .5;
	let u = n.map((e, t) => s + l * t);
	o && u.reverse();
	let d = new Map(n.map((e, t) => [e, u[t]]));
	return (e) => d.get(e);
}
const v1 = (e) => Math.round(e * 1e3) / 1e3;
function y1(e) {
	let t = ``, n = 0, r = () => {
		n === 1 && (t += `Z`), n = 0;
	};
	for (let i of e) i === void 0 ? r() : (t += `${n === 0 ? `M` : `L`}${v1(i.x)},${v1(i.y)}`, n++);
	return r(), t;
}
const b1 = (e, t = ``) => Sc(e?.label, e?.text ?? t);
function x1(e, t) {
	let n = [0, t - 1], r = e.domain ? g1(e.domain, n) : void 0, i = _1(e.categories ?? [], n), a = (e) => {
		let n = r ? r(Number(e)) : i(String(e)) ?? 0;
		return Number.isFinite(n) ? Math.min(t - 1, Math.max(0, Math.round(n))) : 0;
	};
	return {
		cells: t,
		at: a,
		title: b1(e.title),
		ticks: e.ticks.filter((e) => e.label).map((e) => ({
			at: a(e.value),
			label: b1(e.label)
		}))
	};
}
function S1(e, t) {
	let n = e.orientation === `horizontal`, r = n ? e.xAxis : e.yAxis, i = n ? e.yAxis : e.xAxis, a = r.ticks.reduce((e, t) => Math.max(e, xn(b1(t.label).text)), 0) + 2, o = Math.max(3, Math.min(60, t === void 0 ? 32 : t - a - 2)), s = x1(r, Math.max(3, Math.min(20, r.ticks.length || 9))), c = x1(i, o), l = n ? c : s, u = n ? 0 : l.cells - 1, d = l1(e.yAxis.domain) ? l.at(0) : u;
	return {
		h: c,
		v: s,
		horizontal: n,
		x: n ? s : c,
		y: l,
		baseline: d,
		margin: a
	};
}
function C1(e, t, n, r) {
	let { h: i, v: a, margin: o } = t, s = [];
	a.title.text && e.write(0, n, a.title, `axis`);
	let c = n + +!!a.title.text;
	for (let t = 0; t < a.cells; t++) e.write(o - 1, c + t, r.solid.v, `axis`);
	let l = c + a.cells;
	e.write(o - 1, l, r.solid.bl + r.solid.h.repeat(i.cells), `axis`);
	let u = /* @__PURE__ */ new Set();
	for (let t of a.ticks) u.has(t.at) ? s.push({
		prefix: `row ${t.at + 1}  `,
		value: t.label
	}) : e.write(0, c + t.at, t.label, `axis`), u.add(t.at);
	let d = -1;
	for (let t of [...i.ticks].sort((e, t) => e.at - t.at)) t.at < d ? s.push({
		prefix: `column ${t.at + 1}  `,
		value: t.label
	}) : (e.write(o + t.at, l + 1, t.label, `axis`), d = t.at + xn(t.label.text) + 1);
	return i.title.text && e.write(o, l + 2, i.title, `axis`), s;
}
function w1(e, t, n, r, i) {
	let a = `${t.x},${t.y}`, o = e.get(a);
	o ? o.descriptions.add(i) : e.set(a, {
		...t,
		glyph: n,
		series: r,
		descriptions: /* @__PURE__ */ new Set([i])
	});
}
function T1(e, t, n) {
	let r = e.x.at(t.x), i = e.y.at(n);
	return e.horizontal ? {
		x: i,
		y: r
	} : {
		x: r,
		y: i
	};
}
function E1(e, t, n) {
	let r = Math.max(Math.abs(e.x - t.x), Math.abs(e.y - t.y));
	for (let i = 1; i < r; i++) n({
		x: Math.round(e.x + (t.x - e.x) * i / r),
		y: Math.round(e.y + (t.y - e.y) * i / r)
	});
}
function e0(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let i of t) {
		let t, a = ``;
		for (let o of i.plot.data) {
			if (o.y === void 0) {
				t = void 0;
				continue;
			}
			let s = c1(o.y), c = T1(e, o, s), l = `(${o.x}, ${s})`, u = `${i.name} ${l}`;
			if (i.plot.kind === `bar`) {
				let t = e.horizontal ? {
					...c,
					x: e.baseline
				} : {
					...c,
					y: e.baseline
				};
				w1(r, t, i.glyph, i, u), E1(t, c, (e) => w1(r, e, i.glyph, i, u));
			} else if (t) {
				let e = `${i.name} ${a} to ${l}`;
				E1(t, c, (t) => w1(r, t, n, i, e));
			}
			w1(r, c, i.glyph, i, u), t = c, a = l;
		}
	}
	return r;
}
function t0(e, t, n, r, i) {
	let a = [];
	for (let o of t.values()) if (o.descriptions.size > 1) e.write(n + o.x, r + o.y, i, `series`), a.push(`${i} [${o.x + 1},${o.y + 1}]  ${[...o.descriptions].join(` / `)}`);
	else {
		let t = o.series.color;
		e.write(n + o.x, r + o.y, o.glyph, `series`, o.series.plot.index, t ? { foreground: t } : void 0);
	}
	return a;
}
var n0 = e({ ascii: () => s0 });
function r0(e) {
	if (!e.config.themeVariables) return [];
	if (e.theme.authorColor) return e.theme.authorColor(`xyChartPlotColorPalette`) ? e.theme.palette(`xyChartPlotColorPalette`) : [];
	let t = e.config.themeVariables, n = t?.xyChart, r = t?.xyChartPlotColorPalette, i = r && (!Array.isArray(r) || r.length) ? r : n?.plotColorPalette;
	return !c(i)?.length && !c(t?.plotColorArray)?.length ? [] : e.theme.palette(`xyChartPlotColorPalette`);
}
function i0(e, t, n, r, i) {
	let a = r1(i.measurer, i.inline, (e, t) => xa(e, t, i), e.markdownStrings), o = (e) => Sc(a.label(e, {
		family: `monospace`,
		size: 1,
		weight: 400
	}).label, e), s = {
		bar: n ? `█▓▒▤` : `#%&=`,
		line: n ? `●◆▲■` : `o*^@`
	}, c = {
		bar: 0,
		line: 0
	};
	return a0(e.plots.map((e) => {
		let n = t.legend?.rows.find((t) => t.index === e.index)?.label, i = s[e.kind], a = c[e.kind]++, l = n ? b1(n) : o(e.name || `${e.kind} ${a + 1}`);
		return {
			plot: e,
			name: l.text,
			label: l,
			labels: (e.pointLabels ?? []).flatMap((t, n) => {
				let r = e.data[n];
				return t && r?.y !== void 0 ? [{
					category: o(String(r.x)),
					label: o(t)
				}] : [];
			}),
			glyph: i[a] ?? String.fromCharCode(65 + e.index % 26),
			color: r(e)
		};
	}));
}
function a0(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
	for (let { name: r } of e) t.has(r) && n.add(r), t.add(r);
	return e.map((e) => {
		if (!n.has(e.name)) return e;
		let r = ` [${e.plot.index + 1}]`, i = e.name + r;
		for (; t.has(i);) i += r;
		return {
			...e,
			name: i
		};
	});
}
function o0(e, t, n) {
	let r = n;
	for (let n of t) {
		e.write(0, r, n.glyph, `series`, n.plot.index, n.color ? { foreground: n.color } : void 0), e.write(2, r++, {
			...n.label,
			text: n.name
		}, `label`, n.plot.index);
		for (let { category: t, label: i } of n.labels) {
			if (!i.text) continue;
			e.write(2, r, t, `label`, n.plot.index);
			let a = 2 + xn(t.text);
			e.write(a, r, `: `, `label`, n.plot.index), e.write(a + 2, r++, i, `label`, n.plot.index);
		}
	}
	return r;
}
function s0(e, t, n) {
	yo(e, n);
	let r = new Eo(n.styleCells, n.limits.maxLayoutWork), i = ci(n.config), a = i.name === `unicode`, o = S1(t, dn(n.config).maxWidth), s = +!!t.title;
	t.title && r.write(0, 0, b1(t.title), `label`);
	let c = C1(r, o, s, i), l = r0(n), u = new Tt(n), d = i0(e, t, a, (e) => u.literal(l[e.index % l.length], e.ast), n), f = e0(o, d, a ? `·` : `.`), p = s + +!!o.v.title.text, m = t0(r, f, o.margin, p, a ? `×` : `X`), h = p + o.v.cells + 3 + +!!o.h.title.text;
	h = o0(r, d, h);
	for (let e of c) r.write(0, h, e.prefix, `label`), r.write(e.prefix.length, h++, e.value, `label`);
	for (let e of m) r.write(0, h++, e, `label`);
	u.finish();
	let g = t.plots.flatMap((e) => e.kind === `bar` && e.dataLabels.length ? [e.ast] : []);
	return g.length && n.warn(un(`data-label`, g, `numeric bar labels`)), c0(e, t, n, d), r.toString();
}
function c0(e, t, n, r) {
	let i = new To(n);
	i.check(e.titleAst, t.title?.label);
	for (let e of [t.xAxis, t.yAxis]) {
		i.check(e.ast, e.title?.label);
		for (let t of e.ticks) i.check(e.ast, t.label?.label);
	}
	for (let e of r) {
		i.check(e.plot.ast, e.label.measured);
		for (let t of e.labels) i.check(e.plot.ast, t.label.measured);
	}
	i.finish();
}
var l0 = e({ ascii: () => d0 }), u0 = class {
	laid;
	ctx;
	canvas;
	glyphs;
	participants;
	dropped = xr({
		style: `participant and group colors`,
		emphasis: `bold and italic label text`,
		accessibility: `accTitle and accDescr`
	}, { accessibility: [`ZenumlAccTitle`, `ZenumlAccDescr`] });
	constructor(e, t) {
		this.laid = e, this.ctx = t, this.canvas = new lt(0, 0, t.styleCells, t.limits.maxLayoutWork), this.glyphs = ci(t.config), this.participants = new Map(e.participants.map((e) => [e.id, e]));
	}
	x(e) {
		return Math.floor(e) - this.laid.bounds.x;
	}
	y(e) {
		return Math.floor(e) - this.laid.bounds.y;
	}
	rect(e) {
		return {
			...e,
			x: this.x(e.x),
			y: this.y(e.y)
		};
	}
	role(e) {
		this.canvas.ownership && (this.canvas.ownership.owner = { role: e });
	}
	color(e, t) {
		if (e) {
			if (this.ctx.styleCells && b(e)) return fe([`fill:` + e]);
			this.dropped.add(`style`, t);
		}
	}
	label(e, t, n, r, i) {
		let a = this.ctx.styleCells ? S.Bold | S.Italic | S.Mono : S.Mono;
		e.lines.some((e) => e.some((e) => e.style & ~a)) && this.dropped.add(`emphasis`, r);
		let o = this.x(t - e.width / 2), s = this.y(n - e.height / 2);
		So(this.canvas, e, o, s, e.width, this.glyphs.name === `ascii` ? `-` : void 0), Si(this.canvas, e, o, s, e.width, { style: i });
	}
	box(e, t, n = !1) {
		let r = this.rect(e);
		n && wc(this.canvas, r), gn(this.canvas, t, r), fr(this.canvas, this.glyphs, r);
	}
	groups() {
		for (let e of this.laid.groups) {
			let t = this.color(e.color, e.ast);
			this.box(e.rect, t), e.labelBox && this.label(e.labelBox, e.rect.x + e.rect.width / 2, e.rect.y + 1 + e.labelBox.height / 2, e.ast, t);
		}
	}
	lifelines() {
		this.role(`connector`);
		for (let e of this.laid.participants) {
			let t = this.x(e.centerX);
			for (let n = this.y(e.lifelineTopY); n < this.y(e.bottomY); n++) this.canvas.draw(t, n, this.glyphs.dotted.v);
		}
		let e = si(cn(0, 2) | cn(2, 2), this.glyphs);
		for (let t of this.laid.activations) {
			let n = this.participants.get(t.participant);
			for (let r = this.y(t.rect.y); r <= this.y(t.rect.y + t.rect.height); r++) this.canvas.set(this.x(n.centerX), r, e);
		}
	}
	participant(e, t, n) {
		if (e.isImplicitStarter) {
			this.role(`connector`), this.canvas.set(this.x(e.centerX), this.y(t + e.height - 1), this.glyphs.circle);
			return;
		}
		this.box({
			x: e.x,
			y: t,
			width: e.width,
			height: e.height
		}, n, !0);
		let r = [
			e.badgeBox,
			e.stereotypeBox,
			e.labelBox
		].filter((e) => e !== void 0), i = t + Math.floor((e.height - r.reduce((e, t) => e + t.height, 0)) / 2);
		for (let t of r) this.label(t, e.x + e.width / 2, i + t.height / 2, e.ast, n), i += t.height;
	}
	fragment(e) {
		this.role(`border`);
		let t = this.rect(e.rect);
		fr(this.canvas, this.glyphs, t), this.label(e.tabBox, e.tabRect.x + e.tabRect.width / 2, e.tabRect.y + e.tabRect.height / 2, e.ast), e.guardBox && this.label(e.guardBox, e.guardX, e.guardY, e.ast);
		for (let n of e.sections) {
			this.role(`border`);
			let e = this.y(n.y);
			el(this.canvas, this.glyphs, uu(t.x + 1, t.x + t.width - 2, e), !0), pu(this.canvas, this.glyphs, t.x, e, 1), pu(this.canvas, this.glyphs, t.x + t.width - 1, e, 3), n.labelBox && this.label(n.labelBox, n.labelX, n.labelY + .5, n.ast);
		}
	}
	message(e) {
		let t = this.participants.get(e.from), n = this.participants.get(e.to), r = this.x(t.centerX), i = this.y(e.y), a = t.centerX <= n.centerX, o = this.x(n.centerX);
		n.createdY !== void 0 && e.kind === `create` && e.y >= n.createdY && e.y < n.lifelineTopY && (o = this.x(a ? n.x : n.x + n.width - 1));
		let s = a ? 1 : -1, c = e.selfLoop || !a ? 3 : 1, l = e.kind === `async` ? El(c) : no(this.glyphs.head, c);
		if (this.role(`connector`), e.selfLoop) {
			let t = this.x(e.selfLoop.right), n = this.y(e.selfLoop.bottom);
			el(this.canvas, this.glyphs, Sn([
				{
					x: r + 1,
					y: i
				},
				{
					x: t,
					y: i
				},
				{
					x: t,
					y: n
				},
				{
					x: r + 1,
					y: n
				}
			]), e.dashed), this.canvas.set(r + 1, n, l);
		} else el(this.canvas, this.glyphs, uu(r + s, o - s, i), e.dashed), this.canvas.set(o - s, i, l);
		pu(this.canvas, this.glyphs, r, i, a ? 1 : 3), this.label(e.labelBox, e.labelX, e.labelY, e.ast);
	}
	annotations() {
		for (let e of this.laid.comments) this.box(e.rect, void 0, !0), this.label(e.labelBox, e.rect.x + e.rect.width / 2, e.rect.y + e.rect.height / 2, e.ast);
		for (let e of this.laid.refs) this.box(e.rect, void 0, !0), this.label(e.tabBox, e.tabRect.x + e.tabRect.width / 2, e.tabRect.y + e.tabRect.height / 2, e.ast), this.label(e.labelBox, e.rect.x + e.rect.width / 2, e.rect.y + e.tabRect.height + e.labelBox.height / 2, e.ast);
		for (let e of this.laid.dividers) this.role(`border`), el(this.canvas, this.glyphs, uu(this.x(e.x1), this.x(e.x2), this.y(e.y)), !1), this.label(e.labelBox, e.labelRect.x + e.labelRect.width / 2, e.labelRect.y + e.labelBox.height / 2, e.ast);
	}
	draw() {
		this.groups(), this.lifelines();
		for (let e of this.laid.fragments) this.fragment(e);
		this.annotations();
		for (let e of this.laid.messages) this.message(e);
		for (let e of this.laid.participants) {
			let t = this.color(e.color, e.ast);
			this.participant(e, e.topY, t), this.laid.mirrorActors && !e.isImplicitStarter && this.participant(e, e.bottomY, t);
		}
		let e = this.laid.title;
		e && this.label(e.box, e.x, e.y);
		for (let e of this.dropped.warnings(this.ctx.ast)) this.ctx.warn(e);
		return wr(this.canvas, e ? void 0 : this.ctx.title, dn(this.ctx.config).maxWidth, this.ctx);
	}
};
function d0(e, t, n) {
	return (t.title || t.participants.length || t.groups.length || e.statements.length) && Tn(Math.ceil(t.bounds.width) * Math.ceil(t.bounds.height), n.limits.maxLayoutWork), new u0(t, n).draw();
}
var f0 = e({ ASCII_LOADERS: () => p0 });
const p0 = {
	agentflow: () => Promise.resolve(hn).then((e) => e.ascii),
	architecture: () => Promise.resolve(mn).then((e) => e.ascii),
	block: () => Promise.resolve(pn).then((e) => e.ascii),
	c4: () => Promise.resolve(fc).then((e) => e.ascii),
	class: () => Promise.resolve(dc).then((e) => e.ascii),
	cynefin: () => Promise.resolve(uc).then((e) => e.ascii),
	er: () => Promise.resolve(lc).then((e) => e.ascii),
	eventmodeling: () => Promise.resolve(cc).then((e) => e.ascii),
	flowchart: () => Promise.resolve(oc).then((e) => e.ascii),
	gantt: () => Promise.resolve(ac).then((e) => e.ascii),
	gitGraph: () => Promise.resolve(ic).then((e) => e.ascii),
	info: () => Promise.resolve(rc).then((e) => e.ascii),
	ishikawa: () => Promise.resolve(nc).then((e) => e.ascii),
	journey: () => Promise.resolve(tc).then((e) => e.ascii),
	json: () => Promise.resolve(ec).then((e) => e.ascii),
	kanban: () => Promise.resolve(Es).then((e) => e.ascii),
	mindmap: () => Promise.resolve(Ts).then((e) => e.ascii),
	packet: () => Promise.resolve(ws).then((e) => e.ascii),
	pie: () => Promise.resolve(yc).then((e) => e.ascii),
	quadrantChart: () => Promise.resolve(vc).then((e) => e.ascii),
	radar: () => Promise.resolve(_c).then((e) => e.ascii),
	railroad: () => Promise.resolve(gc).then((e) => e.ascii),
	requirement: () => Promise.resolve(hc).then((e) => e.ascii),
	sankey: () => Promise.resolve(mc).then((e) => e.ascii),
	sequence: () => Promise.resolve(pc).then((e) => e.ascii),
	state: () => Promise.resolve(sc).then((e) => e.ascii),
	timeline: () => Promise.resolve(Cs).then((e) => e.ascii),
	treemap: () => Promise.resolve(Ss).then((e) => e.ascii),
	treeView: () => Promise.resolve(Ef).then((e) => e.ascii),
	usecase: () => Promise.resolve(gg).then((e) => e.ascii),
	venn: () => Promise.resolve(n_).then((e) => e.ascii),
	wardley: () => Promise.resolve(p_).then((e) => e.ascii),
	xychart: () => Promise.resolve(n0).then((e) => e.ascii),
	zenuml: () => Promise.resolve(l0).then((e) => e.ascii)
}, m0 = /^swimlane(?:-beta\b|(?![\w-]))/;
function h0(e, t = x(e)) {
	let n = d(e, t);
	if (e.startsWith(`flowchart-elk`, n)) return `flowchart-elk`;
	if (m0.test(e.slice(n))) return `swimlane`;
	if (e.startsWith(`graph`, n) || e.startsWith(`flowchart`, n)) return `flowchart-v2`;
}
const k = Object.fromEntries(`AccTitle AccTitleValue AccDescr AccDescrValue AccDescrMultilineValue ShapeData CallbackName CallbackArgs MdStr Str Style Default LinkStyle Interpolate ClassDef Class Href Click Graph Subgraph End LinkTarget NoDir Dir DirectionTB DirectionBT DirectionRL DirectionLR DirectionTD LinkId Num Brkt StyleSeparator Colon Amp Semi Comma Mult Link StartLink EdgeText EllipseEnd Text EllipseStart StadiumEnd StadiumStart SubroutineEnd SubroutineStart VertexWithPropsStart TagEnd CylinderEnd CylinderStart DoubleCircleEnd DoubleCircleStart TrapEnd InvTrapEnd TrapStart InvTrapStart TagStart Up Sep Down NodeString Minus UnicodeText Pipe PE PS SQE SQS DiamondStop DiamondStart Space Eof ShapeDataEnd ClickKeyword Embed EmbedOpen EmbedBody EmbedEnd`.split(` `).map((e, t) => [e, 16 + t])), g0 = /\s*[xo<]?--+[-xo>]\s*/y, _0 = /\s*[xo<]?==+[=xo>]\s*/y, v0 = /\s*[xo<]?==\s*/y, y0 = /\s*[xo<]?-?\.+-[xo>]?\s*/y, b0 = /\s*[xo<]?-\.\s*/y, x0 = /\s*~~~+\s*/y, S0 = ni([
	[`style`, k.Style],
	[
		`swimlane-beta`,
		k.Graph,
		`graph`
	],
	[`subgraph`, k.Subgraph],
	[`default`, k.Default],
	[`linkStyle`, k.LinkStyle],
	[`interpolate`, k.Interpolate],
	[
		`flowchart-elk`,
		k.Graph,
		`graph`
	],
	[
		`flowchart`,
		k.Graph,
		`graph`
	],
	[
		`graph`,
		k.Graph,
		`graph`
	],
	[
		`end`,
		k.End,
		`spaces`
	]
]), C0 = {
	kinds: k,
	chars: ti(!1, !0, S0),
	keywords: S0,
	charsPerToken: 4,
	trim: !0
};
var w0 = class extends gt {
	from;
	embedBrace = -1;
	constructor(e, t, n, r) {
		super(e, t, n, r, C0), this.from = this.p;
	}
	initial(e) {
		if (this.embedBrace >= 0 && this.p >= this.embedBrace) {
			if (this.p === this.embedBrace) return this.embedBody();
			this.embedBrace = -1;
		}
		return this.firstGraph && /^swimlane(?=[\s;<>^]|$)/.test(this.text.slice(this.p, this.p + 9)) ? this.graph(8) : e === 109 && this.embedOpener() ? !0 : super.initial(e);
	}
	embedOpener() {
		let e = this.p, { text: t } = this, n = e - 1;
		for (; n >= this.from && p(t.charCodeAt(n));) n--;
		if (n >= this.from && !vi(t.charCodeAt(n)) && t.charCodeAt(n) !== 59) return !1;
		let r = e;
		for (; r < this.n && !vi(t.charCodeAt(r));) r++;
		let i = sa(t, e, r);
		return i < 0 ? !1 : (this.embedBrace = i, this.token(k.Embed, 7));
	}
	embedBody() {
		let { text: e } = this, t = this.p;
		this.embedBrace = -1, this.emit(k.EmbedOpen, t, t + 1);
		let n = t + 1;
		for (; n < this.len && !vi(e.charCodeAt(n));) n++;
		e.charCodeAt(n) === 13 && e.charCodeAt(n + 1) === 10 && n++, n = Math.min(n + 1, this.len);
		let r = En(e, n, this.len);
		if (this.emit(k.EmbedBody, n, r < 0 ? this.len : r), r < 0) return !0;
		let i = ae(e, r, p);
		return this.emit(k.EmbedEnd, i, i + 1), !0;
	}
	linkChar(e) {
		let t = this.skipWs(e), n = this.text.charCodeAt(t);
		return n === 120 || n === 111 || n === 60 ? this.text.charCodeAt(t + 1) : n;
	}
	invisAhead(e) {
		return this.text.charCodeAt(this.skipWs(e)) === 126;
	}
	invisLink() {
		if (!this.invisAhead(this.p)) return !1;
		let e = this.reAt(x0, this.p);
		return e < 0 ? !1 : (this.emit(k.Link, this.p, e), !0);
	}
	dashLink(e, t) {
		let { text: n, n: r } = this, i = t + 1;
		for (; i < r && n.charCodeAt(i) === 45;) i++;
		let a = i - t, o;
		if (a >= 2) {
			let t = n.charCodeAt(i);
			return t === 62 || t === 120 || t === 111 ? this.linkToken(e, this.skipWs(i + 1)) : a >= 3 ? this.linkToken(e, this.skipWs(i)) : this.startLink(mt.edgeText, e, this.skipWs(i));
		}
		return (o = this.reAt(y0, e)) >= 0 ? this.linkToken(e, o) : (o = this.reAt(b0, e)) >= 0 && this.startLink(mt.dottedEdgeText, e, o);
	}
	link(e) {
		let t = this.p, { text: n } = this, r = this.skipWs(t), i = n.charCodeAt(r);
		(i === 120 || i === 111 || i === 60) && r++;
		let a = n.charCodeAt(r), o;
		if (a === 45) return this.dashLink(t, r);
		if (a === 61) {
			if ((o = this.reAt(_0, t)) >= 0) return this.linkToken(t, o);
			if ((o = this.reAt(v0, t)) >= 0) return this.startLink(mt.thickEdgeText, t, o);
		} else if (a === 46 && (o = this.reAt(y0, t)) >= 0) return this.linkToken(t, o);
		return i === 126 && e !== 45 && e !== 61 && e !== 46 && this.invisLink();
	}
	linkToken(e, t) {
		return this.emit(k.Link, e, t), !0;
	}
	startLink(e, t, n) {
		return this.pushState(e), this.emit(k.StartLink, t, n), !0;
	}
	blankRule(e) {
		if (!g(e)) return !1;
		if (this.text.charCodeAt(this.p - 1) === 125 && this.p > this.from) {
			let t = -1;
			for (let e = this.p; e < this.n && g(this.text.charCodeAt(e)); e++) vi(this.text.charCodeAt(e)) && (t = e);
			t > this.p && (this.text.charCodeAt(t) === 10 && this.text.charCodeAt(t - 1) === 13 && t--, this.p = t, this.wsFrom = this.wsTo = -1, e = this.text.charCodeAt(t));
		}
		if (this.link(e)) return !0;
		let t;
		if ((t = this.newlineEnd(this.p)) >= 0) return this.emit(C.Newline, this.p, t), !0;
		for (t = this.p + 1; t < this.n;) {
			let e = this.text.charCodeAt(t);
			if (!g(e) || vi(e)) break;
			t++;
		}
		return this.emit(k.Space, this.p, t), !0;
	}
	labelToken(e) {
		return (e === 126 || g(e)) && this.invisLink() ? !0 : void 0;
	}
	ellipseRun(e) {
		let { text: t, n, chars: r } = this;
		for (; e < n;) {
			let n = t.charCodeAt(e);
			if (pi(r, n, 4) || n === 34 && this.isQuote(e) || (n === 45 || n === 47) && t.charCodeAt(e + 1) === 41 || (n === 126 || g(n)) && this.invisAhead(e) && this.reAt(x0, e) >= 0) break;
			g(n) && (e = this.blankRunEnd(e)), e++;
		}
		return e;
	}
	edgeText(e) {
		switch (this.state) {
			case mt.thickEdgeText: return this.edgeTextOf(e, _0, 61, -1);
			case mt.dottedEdgeText: return this.edgeTextOf(e, y0, 46, 45);
			default: return this.edgeTextOf(e, g0, 45, -1);
		}
	}
	edgeTextOf(e, t, n, r) {
		let i = this.p;
		if (e === 34 && this.isQuote(i)) return this.quote(), !0;
		let a = this.linkChar(i);
		if (a === n || a === r) {
			let e = this.reAt(t, i);
			if (e >= 0) return this.popState(), this.linkToken(i, e);
		}
		if (e === n && (n !== 45 || this.text.charCodeAt(i + 1) === 45)) return !1;
		let o = i + 1;
		for (; o < this.n;) {
			let e = this.text.charCodeAt(o);
			if (e === 34 && this.isQuote(o)) break;
			if (e === n) {
				if (n !== 45 || this.text.charCodeAt(o + 1) === 45) break;
			} else if (e === 120 || e === 111 || e === 60 || e === r || g(e)) {
				let i = this.linkChar(o);
				if ((i === n || i === r) && this.reAt(t, o) >= 0) break;
				g(e) && (o = this.blankRunEnd(o));
			}
			o++;
		}
		return this.emit(k.EdgeText, i, o), !0;
	}
};
const T0 = {
	"<": `arrow_point`,
	x: `arrow_cross`,
	o: `arrow_circle`
}, E0 = /* @__PURE__ */ new Map([
	[`x`, `x`],
	[`>`, `<`],
	[`o`, `o`]
]);
function ev(e) {
	let t = e.trim(), n = `arrow_open`, r = t[0];
	(r === `<` || r === `x` || r === `o`) && (n = T0[r], t = t.slice(1));
	let i = `normal`;
	return t.includes(`=`) && (i = `thick`), t.includes(`.`) && (i = `dotted`), {
		type: n,
		stroke: i
	};
}
function tv(e) {
	let t = e.trim(), n = t.slice(0, -1), r = `arrow_open`, i = t.slice(-1), a = E0.get(i);
	a && (r = T0[a], t.startsWith(a) && (r = `double_` + r, n = n.slice(1)));
	let o = `normal`, s = n.length - 1;
	n.startsWith(`=`) && (o = `thick`), n.startsWith(`~`) && (o = `invisible`);
	let c = ar(`.`, n);
	return c && (o = `dotted`, s = c), {
		type: r,
		stroke: o,
		length: s
	};
}
const nv = [
	`laneRole`,
	`laneIndex`,
	`drawnExtent`
];
var rv = class extends ht {
	subgraphs = [];
	embeds = [];
	blockAt = /* @__PURE__ */ new Map();
	shapedAt = /* @__PURE__ */ new Map();
	foldIds = /* @__PURE__ */ new Set();
	subgraphById = /* @__PURE__ */ new Map();
	members = /* @__PURE__ */ new Map();
	subCount = 0;
	unknownStyles = [];
	edgeOf(e) {
		return e;
	}
	container(e) {
		return this.subgraphById.get(e);
	}
	noEdgeAt(e) {
		let t = this.edges.length;
		return t === 0 ? `linkStyle ${e} refers to a link, but there are no links above it.` : `linkStyle ${e} refers to a link that does not exist: there ${t === 1 ? `is 1 link above it, number 0` : `are ${t} links above it, numbered from 0 to ${t - 1}`}.`;
	}
	addVertex(e, t, n, r = {}) {
		if (!e || e.trim().length === 0) return;
		let { data: i } = r, a;
		if (i !== void 0 && v(i)) {
			a = { ...i };
			for (let e of nv) delete a[e];
		}
		let o = this.subgraphById.get(e);
		if (o && a) {
			Object.keys(a).length > 0 && (o.metadata = {
				...o.metadata,
				...a
			});
			return;
		}
		let s = this.edgeNamed(e);
		if (s) {
			this.edgeTarget(s, a, n);
			return;
		}
		a?.view === `collapsed` && this.foldIds.add(e);
		let c = this.vertexOf(e, t, n, r);
		c !== void 0 && (this.applyParts(c, n, r), a !== void 0 && (c.metadata = {
			...c.metadata,
			...a
		}, this.vertexShape(c, a, n), iv(c, a), this.vertexPin(c, a, n)));
	}
	vertexPin(e, t, n) {
		let { values: r, problem: i } = Sa(t);
		r ? e.pin = r : i && this.options.warn(`PIN_INVALID`, `Node "${e.id}": ${i}; this block does not pin it.`, n);
	}
	vertexOf(e, t, n, r) {
		let i = this.vertices.get(e);
		if (i !== void 0) return i;
		let { label: a, type: o, styles: s } = r;
		if (a === void 0 && o === void 0 && s !== void 0 && this.unknownStyles.push({
			id: e,
			at: n
		}), this.atNodeLimit(n)) return;
		let c = {
			id: e,
			ast: t,
			text: e,
			labelType: `text`,
			styles: [],
			classes: [],
			props: Object.create(null)
		};
		return this.vertices.set(e, c), c;
	}
	applyParts(e, t, n) {
		let { label: r, type: i, styles: a, props: o } = n;
		if ((r !== void 0 || i !== void 0) && this.noteShaped(e.id, i, t), r !== void 0 && (e.labelType = r.type, e.text = _o(r.text.trim())), i !== void 0 && (e.type = i), a && e.styles.push(...a), o) for (let [t, n] of Object.entries(o)) e.props[t] = n;
	}
	noteShaped(e, t, n) {
		t !== `embed` && !this.shapedAt.has(e) && this.shapedAt.set(e, n);
	}
	edgeTarget(e, t, n) {
		if (t && this.edgeData(e, t, n), t?.step !== void 0) {
			let n = t.step;
			typeof n == `number` && Number.isSafeInteger(n) && n > 0 && (e.step = n);
		}
	}
	vertexShape(e, t, n) {
		if (!t.shape) return;
		let r = t.shape;
		typeof r == `string` ? r !== r.toLowerCase() || r.includes(`_`) ? this.options.error(`UNKNOWN_SHAPE`, `No such shape: ${r}. Shape names should be lowercase.`, n) : bi(r) ? e.type = r : this.options.error(`UNKNOWN_SHAPE`, `No such shape: ${r}.`, n) : this.options.error(`UNKNOWN_SHAPE`, `No such shape: ${String(r)}.`, n);
	}
	addSubGraph(e, t, n, r) {
		let i = e?.text.trim();
		e !== void 0 && e === n && /\s/.test(n.text) && (i = void 0);
		let { nodeList: a, dir: o } = this.listed(t), s = new Set(a);
		i ??= `subGraph` + this.subCount, this.subCount++;
		let c = this.members, l = {
			id: i,
			ast: r(i),
			title: (n?.text ?? ``).trim(),
			labelType: ri(n?.type),
			nodes: a.filter((e) => !c.has(e) && e !== i),
			classes: []
		};
		o !== void 0 && (l.dir = o);
		for (let e of l.nodes) c.set(e, i);
		let u = this.subgraphById.get(i), d = (e) => {
			for (let t = /* @__PURE__ */ new Set(); e !== void 0 && !t.has(e); e = c.get(e)) {
				if (e === i || s.has(e)) return !0;
				t.add(e);
			}
			return !1;
		};
		return a.some((e) => e !== i && !d(c.get(e))) && ((u ?? l).listed ??= []).push(...a), u ? u.nodes.push(...l.nodes) : this.subgraphs.push(l), this.subgraphById.set(i, u ?? l), i;
	}
	subgraph(e) {
		return this.subgraphById.get(e);
	}
	addEmbed(e, t) {
		this.blockAt.has(e.id) ? this.options.error(`EMBED_DUPLICATE_ID`, `Duplicate block id \`${e.id}\`: another \`mermaid ${e.id}\` block has it. Give each block its own id.`, t) : (this.blockAt.set(e.id, t), this.embeds.push(e));
	}
	finish() {
		this.embeds.forEach((e, t) => {
			if (!this.foldIds.has(e.id)) return;
			this.embeds[t] = {
				...e,
				folded: !0
			};
			let n = this.vertices.get(e.id);
			n && (n.folded = !0);
		});
		for (let [e, t] of this.blockAt) {
			this.subgraphById.has(e) && this.options.error(`EMBED_DUPLICATE_ID`, `Duplicate id \`${e}\`: a subgraph has the id of the \`mermaid ${e}\` block. Give the block its own id.`, t);
			let n = this.shapedAt.get(e);
			n && this.options.error(`EMBED_DUPLICATE_ID`, `Duplicate id \`${e}\`: it names the \`mermaid ${e}\` block, so it cannot also be a node with its own shape or label. Rename the node, or drop its shape and label to connect to the block.`, n);
		}
		for (let { id: e, at: t } of this.unknownStyles) this.subgraphById.has(e) || this.options.warn(`STYLE_UNKNOWN_NODE`, `Style applied to unknown node "${e}". This may indicate a typo. The node will be created automatically.`, t);
	}
	model(e) {
		let t = {
			direction: this.direction,
			vertices: [...this.vertices.values()],
			edges: this.edges,
			classes: [...this.classes.values()],
			subgraphs: this.subgraphs,
			tooltips: [...this.tooltips],
			links: this.links,
			callbacks: this.callbacks,
			accTitle: this.accTitle,
			accDescr: this.accDescr,
			warnings: e
		};
		return this.defaultInterpolate !== void 0 && (t.defaultInterpolate = this.defaultInterpolate), this.defaultStyle !== void 0 && (t.defaultStyle = this.defaultStyle), t;
	}
};
function iv(e, t) {
	av(e, t), t.form && (e.form = String(t.form)), t.pos && (e.pos = String(t.pos)), t.constraint && (e.constraint = String(t.constraint)), function(e, t) {
		let n = Number(t.w), r = Number(t.h);
		t.w && Number.isFinite(n) && (e.assetWidth = n), t.h && Number.isFinite(r) && (e.assetHeight = r);
	}(e, t);
}
function av(e, t) {
	let n = typeof t.label == `string` ? t.label : void 0;
	if (t.label) {
		let n = Ea(String(t.label), t.labelType);
		e.text = n.text, e.labelType = n.labelType;
	}
	for (let r of [`icon`, `img`]) t[r] && (e[r] = String(t[r]), !n?.trim() && e.text === e.id && (e.text = ``));
}
const ov = ii(k, {
	keywords: [k.Subgraph],
	separators: [],
	starts: [k.Embed],
	expected: [["`{` at the end of the line", [k.EmbedOpen]], ["`}` on its own line, closing the block", [k.EmbedEnd]]],
	names: {
		separator: "a line break or `;`",
		header: "`graph` or `flowchart`",
		statement: "a statement such as `style`, `classDef`, `class`, `click` or `subgraph`",
		data: `shape data`
	},
	hints: {},
	linkHint: "links are written like `-->`, `---`, `-.->`, `==>` or `~~~`"
}), { LINE_END: sv } = ov, cv = [k.SQS, ...sv], lv = [k.Space], uv = [k.SQS], dv = [k.EmbedEnd];
ov.READ_PAST;
const fv = {
	kinds: k,
	tables: ov,
	view: (e, t) => function(e, t, n) {
		return ao(e, t, n, { braceNewline: !0 });
	}(e, t.bodyStart, t.directives.map((e) => e.range)),
	lex: function(e, t, n, r = !0, i) {
		return new w0(e, t, n, r).run(i);
	},
	builder: (e, t) => new rv({
		...ei(e),
		error: (e, n, r) => {
			t.error(e, n, r);
		},
		warn: (e, n, r) => {
			t.warning(e, n, r);
		}
	}),
	destructLink: function(e, t) {
		let n = tv(e);
		if (!t) return n;
		let r = ev(t);
		if (r.stroke !== n.stroke) return {
			type: `INVALID`,
			stroke: `INVALID`
		};
		if (r.type === `arrow_open`) r.type = n.type;
		else {
			if (r.type !== n.type) return {
				type: `INVALID`,
				stroke: `INVALID`
			};
			r.type = `double_` + r.type;
		}
		return r.type === `double_arrow` && (r.type = `double_arrow_point`), r.length = n.length, r;
	},
	dataBlanks: !0
};
function pv(e, t = {}) {
	return new mv(e, t).parse();
}
var mv = class extends _t {
	constructor(e, t) {
		super(e, t, fv);
	}
	parse() {
		let { st: e, db: t } = this;
		this.header("a flowchart starts with `flowchart` or `graph` and a direction"), this.document(), t.finish();
		let n = e.diagnostics.list.filter((e) => e.severity === `warning`), r = this.result(t.model(n)), i = this.pre.frontMatter?.title;
		return i && (r.model.title = i), h0(this.src, this.pre) === `swimlane` && (r.model.swimlane = !0), t.embeds.length > 0 && (r.embeds = t.embeds), r.edgeCount = r.model.edges.length, r;
	}
	tokEnd(e) {
		return this.kind(e) === k.End ? this.start(e) + 3 : super.tokEnd(e);
	}
	shapeData() {
		let e = this.dataBlock(), { whole: t } = e, n = this.readData(e, e.opener.start + 1);
		if (this.reportData(n.diagnostics, e.inPlace, t), n.diagnostics.some((e) => e.severity === `error`)) return {
			value: null,
			range: t
		};
		let r = n.value;
		return {
			value: v(r) ? r : null,
			range: t
		};
	}
	ownStatement(e, t) {
		return e === k.Embed ? this.embedStatement(t) : void 0;
	}
	embedStatement(e) {
		let { db: t, st: n } = this, r = this.i;
		this.hint = "write it as `mermaid <id>[\"Title\"] {`, then the diagram, then `}` on its own line", this.i++, this.expect(k.Space);
		let [i, a] = this.idString(), o;
		for (this.nodeSymbol(i, a), this.tested(uv), this.kind() === k.SQS && (this.open(`block title`, "`]`"), o = this.text(), this.closer(k.SQE)), this.tested(lv); this.kind() === k.Space;) this.i++;
		let s = this.range(r, this.i);
		this.expect(k.EmbedOpen);
		let c = this.expect(k.EmbedBody), l = {
			start: this.start(c),
			end: this.end(c)
		};
		if (this.tested(dv), this.kind() !== k.EmbedEnd) throw n.diagnostics.error(`UNCLOSED`, `Unclosed block: the \`mermaid ${i}\` block has no closing \`}\`. Add \`}\` on its own line to close it.`, s, Cr(this.src)), w;
		this.i++;
		let u = o && {
			text: o.text,
			type: o.type
		};
		t.addVertex(i, this.nodeAst(i), a, {
			type: `embed`,
			label: u ?? {
				text: ``,
				type: `text`
			}
		});
		let d = o ? t.vertices.get(i)?.text ?? `` : void 0;
		t.addEmbed({
			id: i,
			...d ? { title: d } : {},
			text: this.src.slice(l.start, l.end),
			offset: l.start
		}, a);
		let f = this.span(r);
		n.statement(`embed`, f);
		let p = {
			id: this.nodeMention(i),
			type: `Embed`,
			range: f,
			name: i,
			nameRange: a,
			bodyRange: l
		};
		return o && (p.title = o), e.push(p), this.separator(), [i];
	}
	block(e) {
		return e === k.Subgraph && (this.hint = "write a subgraph as `subgraph id`, or `subgraph id [title]`, on its own line", this.subgraphHeader(), !0);
	}
	subgraphHeader() {
		let e = this.i, t = this.range(e);
		this.i++;
		let r, i, a = !1;
		try {
			this.tested(ov.BLOCK_HEADER);
			let e = this.kind();
			if (e === C.Newline || e === k.Semi || e === k.Eof) this.i++;
			else {
				this.expect(k.Space, ...sv), i = r = this.textNoTags(), this.tested(cv), this.kind() === k.SQS && (this.open(`subgraph title`, "`]`"), i = this.text(), this.closer(k.SQE)), this.tested(sv);
				let e = this.kind();
				e !== C.Newline && e !== k.Semi && e !== k.Eof && this.fail([...sv, k.SQS]), this.i++;
			}
		} catch (e) {
			if (e !== w) throw e;
			a = !0;
		}
		let { frames: o, maxDepth: s } = this, c = this.start(e), l = {
			id: r,
			title: i,
			list: this.list,
			collect: this.collect,
			start: c,
			opener: t,
			span: this.st.beginStatement(`subgraph`, c),
			children: [],
			outer: this.body
		};
		if (o.push(l), this.list = [], this.collect = !0, this.body = l.children, o.length === s + 1 && this.st.diagnostics.error(n.maxDepth, `Subgraphs are nested ${o.length} deep here, over the limit of ${s}. The limit is set by the page or app that renders the diagram.`, t), a) throw w;
	}
	closeSubgraph(e, t) {
		let { db: n, st: r, ids: i } = this, a, o = n.addSubGraph(e.id, this.list, e.title, (e) => a = i.subgraph(e));
		if (e.id) {
			let t = e.id === e.title && /\s/.test(e.title.text) ? void 0 : e.id;
			if (t) {
				let e = this.src.slice(t.range.start, t.range.end), n = t.range.start + (e.length - e.trimStart().length);
				r.symbol(o, `subgraph`, {
					start: n,
					end: n + e.trim().length
				}, `def`);
			}
		}
		r.endStatement(e.span, t);
		let s = n.subgraph(o), c = {
			id: a ?? s?.ast ?? i.subgraph(o),
			type: `Subgraph`,
			range: {
				start: e.start,
				end: t
			},
			name: o,
			children: e.children
		};
		e.title && (c.title = e.title), e.outer.push(c), this.body = e.outer, this.list = e.list, this.collect = e.collect, this.collect && this.list.push(o);
	}
	closeOpenBlocks() {
		let { frames: e, st: t, src: n } = this;
		for (; e.length > 0;) {
			let r = e[e.length - 1];
			t.diagnostics.error(`UNCLOSED_SUBGRAPH`, "Unclosed subgraph: this subgraph has no `end`. Add `end` to close it.", r.opener, Cr(n)), e.pop(), this.closeSubgraph(r, n.length);
		}
	}
	closeEnd() {
		let e = this.frames.pop();
		if (e !== void 0) {
			this.i++, this.closeSubgraph(e, this.tokEnd(this.i - 1));
			return;
		}
		let t = this.start(this.i);
		this.st.diagnostics.error(`UNEXPECTED_END`, "Unexpected `end`: there is no open subgraph to close. Remove it, or add a `subgraph` above.", {
			start: t,
			end: t + 3
		}), this.i++;
	}
};
const hv = {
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
	}(`flowchartEdgeLabelBackground feb color - flowchartEdgeLabelColor fel color - flowchartSymbolColor fsy color - flowchartEmbedFrameBkg fef color -`),
	rules: { light: {
		flowchartEdgeLabelBackground: `edgeLabelBackground`,
		flowchartEdgeLabelColor: `contrast(flowchartEdgeLabelBackground, textColor, contrast(flowchartEdgeLabelBackground, #000000, #ffffff))`
	} },
	families: { indigo: { rules: {
		flowchartSymbolColor: `lineColor`,
		flowchartEmbedFrameBkg: `embedBkg`
	} } }
}, gv = (e) => e.limits ?? ne(e.config), _v = {
	id: `flowchart`,
	aliases: [
		`graph`,
		`flowchart-v2`,
		`flowchart-elk`,
		`swimlane`
	],
	formats: [`svg`, `ascii`],
	layoutKind: `graph`,
	layoutParts: /* @__PURE__ */ new Map([[`swimlane`, `flowchartLanes`]]),
	configDefaults: il,
	detector: (e) => h0(e) !== void 0,
	parse: (e, t) => {
		let n = gv(t);
		return pv(e, {
			preprocessed: t.preprocessed,
			maxEdges: n.maxEdges,
			maxNodes: n.maxNodes,
			maxDepth: n.maxDepth,
			inheritDir: t.config.flowchart?.inheritDir,
			claims: t.claims
		});
	},
	labels: function(e) {
		return [
			...e.vertices.map((e) => e.text),
			...e.edges.map((e) => e.text),
			...e.subgraphs.map((e) => e.title)
		];
	},
	icons: function(e) {
		return e.vertices.flatMap((e) => e.icon === void 0 ? [] : [e.icon]);
	},
	theme: hv,
	layout: (e, t) => hl(e, t),
	render: (e, t, n, r) => cu(e, t, n, r)
};
var vv = e({
	default: () => _v,
	flowchart: () => _v
});
const yv = {
	useMaxWidth: !0,
	markdownAlwaysOn: !0,
	colorBy: `branch`,
	padding: 10,
	maxNodeWidth: 200,
	layoutAlgorithm: `cose-bilkent`
}, bv = /^[^\s:]+:[^\s:]+$/, xv = /^(\S+)[ \t]+([^\s-]+)-(\S+)$/, Sv = /^fa[bdklrs]?$/;
function Cv(e) {
	let t = e.trim();
	if (bv.test(t)) return t;
	let n = xv.exec(t);
	if (!n) return;
	let [, r = ``, i, a = ``] = n;
	return i === r || i === `fa` && Sv.test(r) ? `${r}:${a}` : void 0;
}
function wv(e) {
	return `${e.slice(0, 8).map((e) => JSON.stringify(e.trim().slice(0, 60))).join(`, `)}${e.length > 8 ? ` and ${String(e.length - 8)} more` : ``}`;
}
function Tv(e, t, n, r) {
	let i = {
		code: t,
		message: r(wv(e))
	};
	n.inline ? n.inline.warn(i) : n.warn(i);
}
const Ev = Cv;
function ey(e, t) {
	let n = ru(e, t);
	return {
		...t.layout(n.graph),
		mindmap: n
	};
}
const ty = {
	SpaceLine: 17,
	SpaceList: 18,
	NodeId: 19,
	NodeDStart: 20,
	NodeDescr: 21,
	NodeDEnd: 22,
	IconStart: 23,
	Icon: 24,
	IconEnd: 25,
	ClassStart: 26,
	Class: 27,
	ClassEnd: 28,
	StringStart: 29,
	StringEnd: 30,
	MdStringStart: 31,
	MdStringEnd: 32
}, ny = Object.freeze({
	[ty.SpaceLine]: `SPACELINE`,
	[ty.SpaceList]: `SPACELIST`,
	[ty.NodeId]: `NODE_ID`,
	[ty.NodeDStart]: `NODE_DSTART`,
	[ty.NodeDescr]: `NODE_DESCR`,
	[ty.NodeDEnd]: `NODE_DEND`,
	[ty.Icon]: `ICON`,
	[ty.Class]: `CLASS`,
	[C.Newline]: `NL`,
	[C.Error]: `LEXICAL_ERROR`
});
function ry(e) {
	let t = e.AccTitle !== void 0 && e.AccDescr !== void 0;
	return {
		Keyword: e.Keyword,
		SpaceLine: e.SpaceLine,
		SpaceList: e.SpaceList,
		NodeId: e.NodeId,
		NodeDStart: e.NodeDStart,
		NodeDescr: e.NodeDescr,
		NodeDEnd: e.NodeDEnd,
		IconStart: e.IconStart,
		Icon: e.Icon,
		IconEnd: e.IconEnd,
		ClassStart: e.ClassStart,
		Class: e.Class,
		ClassEnd: e.ClassEnd,
		StringStart: e.StringStart,
		StringEnd: e.StringEnd,
		MdStringStart: e.MdStringStart,
		MdStringEnd: e.MdStringEnd,
		Eof: e.Eof,
		ShapeDataStart: e.ShapeDataStart ?? -1,
		ShapeData: e.ShapeData ?? -1,
		ShapeDataQuote: e.ShapeDataQuote ?? -1,
		ShapeDataStr: e.ShapeDataStr ?? -1,
		ShapeDataEnd: e.ShapeDataEnd ?? -1,
		AccTitle: t ? e.AccTitle ?? -1 : -1,
		AccDescr: t ? e.AccDescr ?? -1 : -1,
		data: e.ShapeDataStart !== void 0,
		acc: t
	};
}
const A = {
	INITIAL: 0,
	NODE: 1,
	NSTR: 2,
	NSTR2: 3,
	ICON: 4,
	CLASS: 5,
	SHAPE_DATA: 6,
	SHAPE_DATA_STR: 7
}, iy = Object.keys(A), ay = {
	charsPerToken: 6,
	crlf: `fold`,
	dropSpace: !0
};
function oy(e, t, n, r, i, a) {
	let o = new sy(e, t, n, r, i);
	return {
		tokens: o.run(a),
		openRun: o.openRun
	};
}
var sy = class extends Ct {
	k;
	word;
	openRun = -1;
	wordStart;
	constructor(e, t, n, r, i) {
		super(e, t, n, ay), this.k = r, this.word = i, this.wordStart = i.charCodeAt(0);
	}
	viewText(e) {
		return e.mask ? uo(e) : e.text;
	}
	run(e) {
		return this.trim(), this.loop(e, iy), this.state === A.INITIAL && this.emit(this.k.Eof, this.len, this.len), this.trivia(this.src.length + 1), this.w.finish(this.src);
	}
	pair(e, t, n) {
		return this.text.charCodeAt(e) === t && this.text.charCodeAt(e + 1) === n;
	}
	step(e) {
		switch (this.state) {
			case A.INITIAL:
				this.initial(e);
				return;
			case A.NODE:
				this.node(e);
				return;
			case A.NSTR:
				this.nstr(e);
				return;
			case A.NSTR2:
				this.nstr2(e);
				return;
			case A.ICON:
				this.icon(e);
				return;
			case A.CLASS:
				this.classState(e);
				return;
			case A.SHAPE_DATA:
				this.shapeData(e);
				return;
			default: this.shapeDataStr(e);
		}
	}
	initial(e) {
		let { text: t, p: n, k: r } = this;
		if (r.data && e === 64 && t.charCodeAt(n + 1) === 123) {
			this.begin(r.ShapeDataStart, n + 2, A.SHAPE_DATA);
			return;
		}
		let i = g(e) ? this.spaces(n) : n;
		if (this.pair(i, 37, 37)) {
			this.emit(r.SpaceLine, n, this.dotEnd(i + 2));
			return;
		}
		if (ra(e) === this.wordStart && this.keyword() || e === 58 && this.colons()) return;
		if (g(e)) {
			this.blankRun(e, i);
			return;
		}
		let a = fy(e, t.charCodeAt(n + 1));
		a > 0 ? this.begin(r.NodeDStart, n + a, A.NODE) : this.idOrAccessibility(e);
	}
	idOrAccessibility(e) {
		let { p: t, k: n } = this;
		if (n.acc && ra(e) === 97 && this.accessibility()) return;
		let r = this.idEnd(t);
		r > t ? this.emit(n.NodeId, t, r) : this.emit(C.Error, t, t + 1);
	}
	keyword() {
		let { p: e } = this, t = e + this.word.length;
		return !this.literal(this.word, e) || _(this.text.charCodeAt(t)) ? !1 : (this.emit(this.k.Keyword, e, t), !0);
	}
	accessibility() {
		let { text: e, p: t } = this, n = this.literal(`acctitle`, t);
		if (!n && !this.literal(`accdescr`, t) || !this.atLineStart(t)) return !1;
		let r = this.blanks(t + 8), i = e.charCodeAt(r);
		if (i === 58) this.emit(n ? this.k.AccTitle : this.k.AccDescr, t, this.dotEnd(r + 1));
		else if (!n && i === 123) this.emit(this.k.AccDescr, t, this.braceEnd(r + 1));
		else return !1;
		return !0;
	}
	atLineStart(e) {
		let t = e;
		for (; t > 0 && p(this.text.charCodeAt(t - 1));) t--;
		return t === 0 || this.text.charCodeAt(t - 1) === 10;
	}
	braceEnd(e) {
		let t = this.text.indexOf(`}`, e);
		return t === -1 ? this.n : t + 1;
	}
	colons() {
		let { p: e } = this;
		return this.pair(e + 1, 58, 58) ? (this.begin(this.k.ClassStart, e + 3, A.CLASS), !0) : this.literal(`::icon(`, e) ? (this.begin(this.k.IconStart, e + 7, A.ICON), !0) : !1;
	}
	blankRun(e, t) {
		let { text: n, p: r } = this, i = t - 1;
		for (; i > r && n.charCodeAt(i) !== 10;) i--;
		if (i > r) this.emit(this.k.SpaceLine, r, i + 1);
		else if (e === 10) {
			let e = r + 1;
			for (; n.charCodeAt(e) === 10;) e++;
			this.emit(C.Newline, r, e);
		} else this.emit(this.k.SpaceList, r, t);
	}
	idEnd(e) {
		let { text: t, n } = this, r = e;
		if (this.k.data) for (; r < n && !ly(t.charCodeAt(r));) r++;
		else for (; r < n && !cy(t.charCodeAt(r));) r++;
		return r;
	}
	node(e) {
		let { text: t, p: n } = this, r = t.charCodeAt(n + 1);
		if (e === 34) {
			r === 96 ? this.begin(this.k.MdStringStart, n + 2, A.NSTR2) : this.begin(this.k.StringStart, n + 1, A.NSTR);
			return;
		}
		let i = py(e, r);
		if (i > 0) this.pop(this.k.NodeDEnd, n + i);
		else if (e !== 125) {
			let e = n + 1;
			for (; e < this.n && !dy(t.charCodeAt(e));) e++;
			this.emit(this.k.NodeDescr, n, e);
		} else this.emit(this.k.NodeDescr, n, this.dotEnd(n));
	}
	nstr(e) {
		if (e === 34) {
			this.pop(this.k.StringEnd, this.p + 1);
			return;
		}
		let t = this.text.indexOf(`"`, this.p);
		this.emit(this.k.NodeDescr, this.p, t === -1 ? this.n : t);
	}
	nstr2(e) {
		let { text: t, p: n } = this;
		if (e !== 96 && e !== 34) {
			let e = n + 1;
			for (; e < this.n && t.charCodeAt(e) !== 96 && t.charCodeAt(e) !== 34;) e++;
			this.emit(this.k.NodeDescr, n, e);
		} else this.pair(n, 96, 34) ? this.pop(this.k.MdStringEnd, n + 2) : this.emit(C.Error, n, n + 1);
	}
	icon(e) {
		if (e === 41) {
			this.pop(this.k.IconEnd, this.p + 1);
			return;
		}
		let t = this.text.indexOf(`)`, this.p);
		this.emit(this.k.Icon, this.p, t === -1 ? this.n : t);
	}
	shapeData(e) {
		let { text: t, p: n } = this;
		if (e === 34) {
			this.begin(this.k.ShapeDataQuote, n + 1, A.SHAPE_DATA_STR);
			return;
		}
		if (e === 125) {
			this.pop(this.k.ShapeDataEnd, n + 1);
			return;
		}
		if (e === 94) {
			this.emit(C.Error, n, n + 1);
			return;
		}
		let r = n + 1;
		for (; r < this.n && !uy(t.charCodeAt(r));) r++;
		this.emit(this.k.ShapeData, n, r);
	}
	shapeDataStr(e) {
		if (e === 34) {
			this.pop(this.k.ShapeDataQuote, this.p + 1);
			return;
		}
		let t = this.text.indexOf(`"`, this.p);
		t === -1 && (this.openRun = this.source(this.p)), this.emit(this.k.ShapeDataStr, this.p, t === -1 ? this.n : t);
	}
	classState(e) {
		_i(e) ? e === 10 ? this.pop(this.k.ClassEnd, this.p + 1) : this.emit(C.Error, this.p, this.p + 1) : this.pop(this.k.Class, this.dotEnd(this.p));
	}
};
const cy = (e) => e === 40 || e === 91 || e === 10 || e === 41 || e === 123 || e === 125, ly = (e) => cy(e) || e === 64, uy = (e) => e === 125 || e === 94 || e === 34, dy = (e) => e === 41 || e === 93 || e === 40 || e === 125;
function fy(e, t) {
	switch (e) {
		case 45: return t === 41 ? 2 : 0;
		case 40: return t === 45 || t === 40 ? 2 : 1;
		case 41: return t === 41 ? 2 : 1;
		case 123: return t === 123 ? 2 : 0;
		case 91: return 1;
		default: return 0;
	}
}
function py(e, t) {
	switch (e) {
		case 41: return t === 41 ? 2 : 1;
		case 93: return 1;
		case 125: return t === 125 ? 2 : 0;
		case 40: return t === 45 || t === 40 ? 2 : 1;
		case 45: return t === 41 ? 2 : 0;
		default: return 0;
	}
}
function my(e) {
	let t = e.kinds, n = t.acc ? [t.AccTitle, t.AccDescr] : [];
	return {
		...e,
		statementKinds: [
			t.SpaceList,
			t.NodeId,
			t.NodeDStart,
			t.Icon,
			t.Class,
			t.SpaceLine,
			...n
		],
		afterIndentKinds: [
			t.NodeId,
			t.NodeDStart,
			t.Icon,
			t.Class,
			...n
		],
		stopKinds: [
			C.Newline,
			t.Eof,
			t.SpaceLine
		]
	};
}
const hy = Object.freeze({
	"[": `]`,
	"(": `)`,
	"((": `))`,
	")": `(`,
	"))": `((`,
	"{{": `}}`,
	"-)": `(-`,
	"(-": `-)`
});
function gy(e, t) {
	let { holes: n } = e, r = Tr(e, t.start), i = r;
	for (; i < n.length && (n[i]?.start ?? 0) < t.end;) i++;
	return n.slice(r, i);
}
const _y = /^[^\n\r\u2028\u2029]*/, vy = () => [`a line break`], yy = "a bare `:::` takes the line break after it";
var by = class {
	src;
	pre;
	grammar;
	view;
	st = new yt();
	lexed;
	c;
	probe;
	k;
	afterBlank = !1;
	lineEnded = !1;
	headerSeen = !1;
	lines;
	constructor(e, t, n, r, i) {
		if (this.src = e, this.pre = t, this.grammar = r, n && this.st.diagnostics.list.push(...t.diagnostics), this.k = r.kinds, this.view = ao(e, t.bodyStart, t.directives.map((e) => e.range)), i === void 0) {
			this.lexed = r.lex(e, t.bodyStart, this.view), this.c = new Et(this.lexed.tokens, r.skipped);
			return;
		}
		let a = this.probe = new bt(e, i, r.probeFollows);
		t.frontMatter && a.offset < t.bodyStart && a.outside(`frontMatter`), this.lexed = r.lex(e, t.bodyStart, this.view, a), this.c = new xt(this.lexed.tokens, a, r.skipped);
	}
	finish(e, t, n) {
		let { st: r, pre: i, src: a } = this, o = {
			...e,
			warnings: r.diagnostics.list.filter((e) => e.severity === `warning`)
		}, s = {
			id: `doc`,
			type: `Document`,
			range: {
				start: i.bodyStart,
				end: a.length
			},
			children: t
		};
		return r.result(o, s, this.c.tokens, n, this.probe);
	}
	range(e) {
		let t = this.c.tokens;
		return {
			start: t.start[e] ?? 0,
			end: t.end[e] ?? 0
		};
	}
	exact(e, t, n = 0, r = t.length) {
		let i = this.range(e);
		return this.src.slice(i.start, i.end) === t ? {
			start: i.start + n,
			end: i.start + r
		} : i;
	}
	idSymbol(e, t) {
		let n = e.trim();
		if (n === ``) return;
		let r = e.length - e.trimStart().length;
		this.st.symbol(n, `node`, this.exact(t, e, r, r + n.length), `def`);
	}
	beside(e, t, n) {
		let r = this.c.tokens;
		for (let i = e + t; i >= 0 && i < r.length; i += t) {
			let e = r.kind[i];
			if (e === n) return i;
			if (e !== C.Comment && e !== C.Directive) return -1;
		}
		return -1;
	}
	decorationRange(e) {
		let { k: t } = this, n = this.c.tokens.kind[e] === t.Icon, r = this.range(e), i = this.beside(e, -1, n ? t.IconStart : t.ClassStart), a = n ? this.beside(e, 1, t.IconEnd) : -1;
		return {
			start: i < 0 ? r.start : this.range(i).start,
			end: a < 0 ? r.end : this.range(a).end
		};
	}
	afterIndent() {
		let { c: e } = this;
		return e.kind === this.k.SpaceList ? this.c.tokens.kind[this.nextSignificant(e.pos)] ?? C.EOF : e.kind;
	}
	nextSignificant(e) {
		let t = this.c.tokens, { skipped: n } = this.grammar, r = e + 1;
		for (; r < t.length - 1 && T(n, t.kind[r] ?? 0);) r++;
		return r;
	}
	onlySeparatorsFrom(e) {
		let t = this.c.tokens, { k: n } = this;
		for (let r = e; r < t.length; r = this.nextSignificant(r)) {
			let e = t.kind[r] ?? C.EOF;
			if (e === C.EOF) return !0;
			if (e !== C.Newline && e !== n.Eof && (e !== n.SpaceLine || this.raw(r).includes(`%%`))) return !1;
			if (r === t.length - 1) return !0;
		}
		return !0;
	}
	isStop(e) {
		return e === C.Newline || e === this.k.Eof || e === this.k.SpaceLine;
	}
	isNodeStart(e) {
		return e === this.k.NodeId || e === this.k.NodeDStart;
	}
	lineOf(e) {
		return (this.lines ??= new r(this.src)).position(e).line + 1;
	}
	namedToken() {
		let { c: e } = this, t = e.pos;
		if (e.kind === this.k.SpaceList) {
			let n = this.nextSignificant(t), r = e.tokens.kind[n] ?? C.EOF;
			!this.isStop(r) && r !== C.EOF && (t = n);
		}
		return t;
	}
	runText(e, t) {}
	namedRange(e) {
		return this.c.range;
	}
	found(e) {
		let { c: t, k: n } = this, r = t.tokens.kind[e] ?? C.EOF;
		if (r === C.EOF || r === n.Eof || this.onlySeparatorsFrom(e)) return `the end of the text`;
		if (r === C.Newline) return `a line break`;
		let i = this.raw(e).trim();
		if (r === n.Icon || r === n.Class) {
			let t = this.decorationRange(e);
			i = this.src.slice(t.start, t.end).trim();
		} else i = this.runText(e, r)?.trim() ?? i;
		if (r === n.SpaceLine) return i.includes(`%%`) ? `a comment` : `a blank line`;
		if (i === ``) return `blanks`;
		let a = _y.exec(i)?.[0] ?? ``, o = a.length > 24 ? a.slice(0, 24) : a;
		return o.length < i.length ? `\`${o}…\`` : `\`${i}\``;
	}
	fail(e, t, n) {
		throw this.report(e, t, n), w;
	}
	report(e, t, n) {
		let r = this.namedToken(), i = n ?? this.namedRange(r);
		this.st.diagnostics.unexpected(`UNEXPECTED`, i, e, this.found(r), void 0, t);
	}
	recover() {
		let { c: e } = this;
		for (e.recovering(); e.kind !== C.EOF && !this.isStop(e.kind);) e.next();
		this.separator();
	}
	guarded(e) {
		try {
			e();
		} catch (e) {
			if (e !== w) throw e;
			this.recover();
		}
	}
	start() {
		let { c: e, k: t } = this;
		if (e.kind === t.SpaceLine) for (e.next(); e.kind === t.SpaceLine || e.kind === C.Newline;) e.next();
		e.tested(t.Keyword), e.kind === t.Keyword ? this.header() : this.report(this.grammar.header, this.grammar.headerHint);
	}
	header() {
		let { c: e } = this;
		this.headerSeen = !0, this.st.statement(`header`, e.range), e.next(), e.eat(C.Newline);
	}
	document() {
		let { c: e } = this;
		for (; this.headerSeen && e.tested(this.grammar.statementKinds), e.kind !== C.EOF;) !this.headerSeen && e.kind === this.k.Keyword ? this.header() : !this.headerSeen && this.isStop(e.kind) ? this.separator() : this.guarded(() => {
			this.statement(), this.stop();
		});
	}
	stop() {
		let { c: e, k: t } = this;
		if (this.lineEnded) {
			this.lineEnded = !1;
			return;
		}
		if (e.tested(this.grammar.stopKinds), this.isStop(e.kind)) {
			this.separator();
			return;
		}
		e.kind === C.EOF && this.endsOpen();
		let n = e.kind, r = this.beside(e.pos, -1, t.ClassEnd) >= 0;
		if (this.afterBlank || r) {
			this.report(vy(), this.afterBlank ? this.grammar.afterBlankHint : yy), this.probePassed();
			return;
		}
		let i = this.hintFor(n), a = this.afterIndent();
		a === t.Icon || a === t.Class ? i = this.grammar.decorationHint : this.isNodeStart(a) && (i = this.grammar.oneNodeHint), this.fail(vy(), i);
	}
	separator() {
		let { c: e } = this;
		if (e.kind !== C.EOF) for (e.next(); e.kind === C.Newline || e.kind === this.k.Eof;) this.headerSeen && e.tested(this.grammar.statementKinds), e.next();
	}
	probePassed() {
		let { probe: e, c: t } = this;
		if (!e) return;
		let n = t.pos;
		for (; n < t.tokens.length - 1 && !this.isStop(t.tokens.kind[n] ?? C.EOF);) n++;
		e.targetIn(t.tokens, 0, this.grammar.skipped) <= n && e.freeze(!0);
	}
	endsOpen() {
		let e = this.c.tokens, { k: t } = this;
		for (let n = e.length - 1; n >= 0; n--) {
			let r = e.kind[n] ?? 0;
			if (r === t.IconStart) return this.unclosed(`UNCLOSED_ICON`, `icon`, `::icon(`, `)`, n);
			if (r === t.StringStart) return this.unclosed(`UNCLOSED_STRING`, `string`, `"`, `"`, n);
			if (r === t.MdStringStart) return this.unclosed(`UNCLOSED_STRING`, `string`, "\"`", "`\"", n);
			if (r === t.ShapeDataStart) return this.unclosed(`UNCLOSED_SHAPE_DATA`, `shape data`, `@{`, `}`, n);
			if (r === t.NodeDStart) {
				let e = this.raw(n);
				return this.unclosed(`UNCLOSED_SHAPE`, `shape`, e, hy[e] ?? `)`, n);
			}
			if (this.closes(r)) break;
		}
		this.fail(vy());
	}
	closes(e) {
		let { k: t } = this;
		return e === t.IconEnd || e === t.StringEnd || e === t.MdStringEnd || e === t.NodeDEnd || e === t.ShapeDataEnd;
	}
	unclosed(e, t, n, r, i) {
		let a = this.range(i);
		throw this.st.diagnostics.error(e, `Unclosed ${t}: the \`${n}\` has no closing \`${r}\`. Add \`${r}\` after its text.`, a, Cr(this.src, this.c.range)), w;
	}
	statement() {
		let { c: e, k: t } = this;
		e.tested(this.grammar.statementKinds);
		let n = e.kind;
		if (this.afterBlank = !1, n === t.SpaceList) {
			let n = e.next(), r = this.raw(n).length;
			e.tested(this.grammar.afterIndentKinds);
			let i = e.kind;
			if (this.content(i, r)) return;
			i === t.SpaceList && this.beside(e.pos, -1, t.ClassEnd) >= 0 ? (this.report(vy(), yy), this.lineEnded = !0) : !this.isStop(i) && i !== C.EOF && this.badStatement();
		} else n === t.SpaceLine ? (e.next(), this.afterBlank = !0) : this.content(n, 0) || this.badStatement();
	}
	content(e, t) {
		let { k: n } = this;
		if (this.isNodeStart(e)) this.node(t);
		else if (e === n.Icon || e === n.Class) this.decoration();
		else if (e === n.AccTitle || e === n.AccDescr) this.accessibility();
		else return !1;
		return !0;
	}
	accessibility() {
		this.c.next();
	}
	badStatement() {
		this.fail(this.grammar.statement, this.hintFor(this.c.kind));
	}
	nodeId(e) {
		let { c: t } = this;
		if (t.kind !== this.k.NodeId) return;
		let n = t.next(), r = this.raw(n);
		return this.idSymbol(r, n), t.tested(e), r;
	}
	shapeOpen(e) {
		let { c: t } = this, n = t.next(), r = this.raw(n);
		e.range = {
			start: e.range.start,
			end: this.range(n).end
		}, t.tested(this.k.NodeDescr), t.kind !== this.k.NodeDescr && (t.kind === C.EOF && this.endsOpen(), this.fail(this.grammar.shapeText));
		let i = t.next();
		return e.range = {
			start: e.range.start,
			end: this.range(i).end
		}, {
			opener: r,
			text: i
		};
	}
	shapeClose(e, t, n) {
		let { c: r } = this;
		if (r.tested(this.k.NodeDEnd), r.kind !== this.k.NodeDEnd) {
			let e = `\`${hy[t] ?? `)`}\``;
			this.unclosedShape(e, n), r.kind === C.EOF && this.endsOpen(), this.fail([e]);
		}
		let i = r.next();
		return e.range = {
			start: e.range.start,
			end: this.range(i).end
		}, i;
	}
	unclosedShape(e, t) {}
};
const j = {
	Mindmap: 16,
	...ty,
	Eof: 33
};
({ ...ny }), j.Mindmap, j.Eof;
const xy = ry({
	...j,
	Keyword: j.Mindmap
});
function Sy(e, t) {
	let n = [], r = -1;
	for (let i of e) i.parent === void 0 ? n.push(void 0) : t === `depth` ? n.push((i.depth - 1) % 11) : i.depth === 1 ? n.push(++r % 11) : n.push(n[i.parent]);
	return n;
}
const Cy = E(C.Comment, C.Directive, C.Space, j.IconStart, j.IconEnd, j.ClassStart, j.ClassEnd, j.StringStart, j.StringEnd, j.MdStringStart, j.MdStringEnd), wy = E(j.SpaceList, j.SpaceLine, j.NodeDStart, j.NodeDescr, j.NodeDEnd), Ty = /[^\t\n\f\r ]+/g, Ey = /[\t\n\f\r ]/, e2 = my({
	lex: (e, t, n, r) => ({ tokens: function(e, t, n, r) {
		return oy(e, t, n, xy, `mindmap`, r).tokens;
	}(e, t, n, r) }),
	kinds: xy,
	skipped: Cy,
	probeFollows: wy,
	header: ["`mindmap`"],
	headerHint: "a mindmap starts with `mindmap`",
	statement: ["a node such as `root` or `id[text]`", "a `::icon(…)` or `:::class` line"],
	shapeText: [`the text of the node`],
	decorationHint: "an `::icon(…)` or `:::class` goes on a line of its own, after its node",
	oneNodeHint: `each node goes on a line of its own`,
	afterBlankHint: "remove a blank or comment line above it: a line may not follow two of them in a row, or one right after `mindmap`"
});
function t2(e, t = {}) {
	return new n2(e, t).parse();
}
var n2 = class extends by {
	options;
	children = [];
	nodes = [];
	open = [];
	base = 0;
	last;
	lastAst;
	lastEnd = 0;
	maxNodes;
	maxDepth;
	tooDeep = !1;
	constructor(e, n) {
		let r = n.preprocessed;
		super(e, r ?? x(e), !r, e2, n.probe), this.options = n, this.maxNodes = n.maxNodes ?? t.maxNodes, this.maxDepth = n.maxDepth ?? t.maxDepth;
	}
	parse() {
		this.start(), this.document(), this.closeOpen(0, this.lastEnd);
		let e = this.options.colorBy ?? `branch`, t = Sy(this.nodes, e);
		this.nodes.forEach((e, n) => {
			let r = t[n];
			r !== void 0 && (e.section = r);
		});
		let n = {
			nodes: this.nodes,
			colorBy: e
		};
		return this.finish(n, this.children, this.options);
	}
	raw(e = this.c.pos) {
		let t = this.c.tokens;
		return rr(this.src, t.start[e] ?? 0, t.end[e] ?? 0, this.view);
	}
	classSymbols(e, t) {
		let n = this.range(t), r = this.sourceWords(n), i = [...e.matchAll(Ty)], a = r.length === i.length;
		i.forEach((e, t) => {
			let i = e[0], o = a ? r[t] : void 0, s = o !== void 0 && this.src.slice(o.start, o.end) === i;
			this.st.symbol(i, `class`, s ? o : n, `ref`);
		});
	}
	sourceWords(e) {
		let { src: t } = this, n = gy(this.view, e), r = [], i = 0, a = -1, o = -1;
		for (let s = e.start; s < e.end;) {
			let e = n[i];
			e && s >= e.start ? (s = Math.max(s, e.end), i++) : (Ey.test(t.charAt(s)) ? (a >= 0 && r.push({
				start: a,
				end: o
			}), a = -1) : (a < 0 && (a = s), o = s + 1), s++);
		}
		return a >= 0 && r.push({
			start: a,
			end: o
		}), r;
	}
	hintFor(e) {
		return e === j.Mindmap ? "`mindmap` starts the diagram and comes only once" : e === C.Error ? "a hexagon is written `{{text}}`" : void 0;
	}
	node(e) {
		let { c: t } = this, n = t.pos, r = this.nodeId(j.NodeDStart), i = {
			nodeId: r,
			label: r ?? ``,
			shape: `default`,
			indent: e,
			range: this.range(n)
		}, a = !1;
		if (t.kind === j.NodeDStart) try {
			this.shape(i);
		} catch (e) {
			if (e !== w) throw e;
			a = !0;
		}
		if (this.addNode(i), a) throw w;
	}
	shape(e) {
		e.shape = r2(this.raw(), ``);
		let { opener: t, text: n } = this.shapeOpen(e);
		e.label = this.raw(n), this.c.tokens.kind[n - 1] === j.MdStringStart && (e.markdown = !0);
		let r = this.shapeClose(e, t, n);
		e.shape = r2(t, this.raw(r));
	}
	addNode(e) {
		let { nodeId: t, label: n, shape: r, indent: i, range: a, markdown: o } = e, s = t ?? n, c = {
			id: this.st.ids.node(s.trim()),
			type: `Node`,
			range: a,
			label: n,
			shape: r,
			indent: i,
			decorations: []
		};
		t !== void 0 && (c.nodeId = t), this.children.push(c), this.lastAst = c;
		let l = this.nodes.length === 0;
		l && (this.base = i);
		let u = l ? 0 : i - this.base;
		if (!l && u <= 0) {
			this.last = void 0, this.st.diagnostics.error(`MINDMAP_SECOND_ROOT`, `There can be only one root. No parent could be found for ("${n}"). Indent it deeper than the first node, the root.`, a);
			return;
		}
		let d = this.lastEnd;
		this.lastEnd = a.end;
		let { open: f } = this, p = f.length;
		for (; p > 0 && (f[p - 1]?.level ?? 0) >= u;) p--;
		let m = f[p - 1];
		this.closeOpen(p, d);
		let h = this.nodes.length, g = m ? this.nodes[m.index] : void 0, _ = {
			ast: c.id,
			id: s,
			label: n,
			shape: r,
			level: u,
			depth: g ? g.depth + 1 : 0,
			children: [],
			classes: []
		};
		o && (_.markdown = !0), g && m && (_.parent = m.index, g.children.push(h)), this.nodes.push(_), this.last = _;
		let v = this.st.beginStatement(`node`, a.start);
		v.range.end = a.end, f.push({
			index: h,
			level: u,
			span: v
		}), this.checkLimits(_, a);
	}
	checkLimits(e, t) {
		let { maxNodes: r, maxDepth: i } = this;
		s(this.st.diagnostics, `maxNodes`, this.nodes.length, r, `nodes`, t), e.depth > i && !this.tooDeep && (this.tooDeep = !0, this.st.diagnostics.error(n.maxDepth, `Nodes are nested ${e.depth} deep here, over the limit of ${i}. The limit is set by the page or app that renders the diagram.`, t));
	}
	closeOpen(e, t) {
		let { open: n } = this;
		if (e >= n.length) return;
		let r = this.commentsAfter(t), i = 0, a = t;
		for (let t = n.length - 1; t >= e; t--) {
			let e = n[t];
			for (let t = r[i]; t && t.level > e.level; t = r[++i]) a = t.end;
			this.st.endStatement(e.span, a);
		}
		n.length = e;
	}
	commentsAfter(e) {
		let { src: t } = this, n = t.length, r = (e) => {
			let r = e;
			for (; r < n && t.charCodeAt(r) !== 10 && t.charCodeAt(r) !== 13;) r++;
			return r;
		}, i = [];
		for (let a = r(e); a < n;) {
			a += t.charCodeAt(a) === 13 && t.charCodeAt(a + 1) === 10 ? 2 : 1;
			let e = a;
			for (; e < n && (t.charCodeAt(e) === 32 || t.charCodeAt(e) === 9);) e++;
			let o = r(e);
			if (e < o && t.startsWith(`%%`, e) && !t.startsWith(`%%{`, e)) {
				let n = o;
				for (; n > e && g(t.charCodeAt(n - 1));) n--;
				i.push({
					level: e - a - this.base,
					end: n
				});
			} else if (e < o) break;
			a = o;
		}
		return i;
	}
	decoration() {
		let { c: e } = this, t = e.kind === j.Icon, n = e.next(), r = this.raw(n), i = this.range(n), a = this.decorationRange(n), { end: o } = a;
		t || this.classSymbols(r, n);
		let s = this.lastAst;
		if (!s) {
			this.st.diagnostics.error(`MINDMAP_DECORATION_BEFORE_NODE`, `${t ? "An `::icon(…)`" : "A `:::class`"} line decorates the node before it, and there is none here. Write it on the line after its node.`, a);
			return;
		}
		let c = {
			type: t ? `Icon` : `Class`,
			text: r,
			range: a
		};
		s.decorations.push(c);
		let l = this.last;
		l && (this.st.statement(t ? `icon` : `class`, a), this.lastEnd = o, t ? l.icon = {
			text: r,
			range: i
		} : l.classes = r.split(/[\t\n\f\r ]+/).filter((e) => e !== ``));
	}
};
function r2(e, t) {
	switch (e) {
		case `[`: return `rect`;
		case `(`: return t === `)` ? `rounded` : `cloud`;
		case `((`: return `circle`;
		case `)`: return `cloud`;
		case `))`: return `bang`;
		case `{{`: return `hexagon`;
		default: return `default`;
	}
}
function i2(e, t = x(e)) {
	return e.startsWith(`mindmap`, d(e, t));
}
function a2(e, t, n, r, i, a) {
	let o = Ev(n), s = o === void 0 ? void 0 : t.icon?.(o, r.glyph, {
		paint: a,
		pending: !0
	});
	if (s === `pending`) return !1;
	if (s) {
		let t = r.glyph / 2;
		return e.open(`g`, {
			class: `mindmap-icon`,
			transform: se(i.x - t, i.y - t)
		}), ce(e, s), e.close(), !1;
	}
	return e.label(r.text, i.x, i.y, {
		class: `mindmap-icon`,
		fill: a,
		"font-size": r.size
	}), s !== null;
}
const o2 = (e) => e === `left` || e === `right`;
function s2(e, t) {
	let [n, r] = t;
	e.moveTo(n.x, n.y).lineTo((5 * n.x + r.x) / 6, (5 * n.y + r.y) / 6);
	for (let n = 2; n <= t.length; n++) {
		let r = t[n - 2], i = t[n - 1], a = t[Math.min(n, t.length - 1)];
		e.curveTo((2 * r.x + i.x) / 3, (2 * r.y + i.y) / 3, (r.x + 2 * i.x) / 3, (r.y + 2 * i.y) / 3, (r.x + 4 * i.x + a.x) / 6, (r.y + 4 * i.y + a.y) / 6);
	}
	let i = t[t.length - 1];
	e.lineTo(i.x, i.y);
}
function c2(e, t) {
	let n = t.points;
	if (t.curve) return wa(e, n, t.curve, 0, 0, t.radius).d;
	let r = e.path();
	if (n.length > 2) return s2(r, n), r.done();
	let i = n[0], a = n[n.length - 1], o = (i.x + a.x) / 2, s = (i.y + a.y) / 2, [c, l] = o2(t.ports.source) ? [o, i.y] : [i.x, s], [u, d] = o2(t.ports.target) ? [o, a.y] : [a.x, s];
	return r.moveTo(i.x, i.y).curveTo(c, l, u, d, a.x, a.y).done();
}
function l2(e, t, n) {
	e.outline(`edge`, `path`, {
		d: c2(e, t),
		fill: `none`,
		...n
	});
}
function u2(e, t, n) {
	let r = eu(e, 48), i = 1 / 0;
	for (let e = 0, a = r.length - 2; e < r.length; a = e, e += 2) {
		let [o, s] = [r[e] - r[a], r[e + 1] - r[a + 1]], [c, l] = [r[a] - t.x, r[a + 1] - t.y], u = n.x * s - n.y * o;
		if (u === 0) continue;
		let d = (c * s - l * o) / u, f = (c * n.y - l * n.x) / u;
		d >= 0 && f >= 0 && f <= 1 && d < i && (i = d);
	}
	return i === 1 / 0 ? void 0 : {
		x: t.x + i * n.x,
		y: t.y + i * n.y
	};
}
function d2(e, t, n, r) {
	let i = Math.hypot(t.x - e.x, t.y - e.y);
	if (i === 0 || !n.outline) return e;
	let a = {
		x: (e.x - t.x) / i,
		y: (e.y - t.y) / i
	}, o = {
		x: r.x + n.frame.dx,
		y: r.y + n.frame.dy
	}, s = u2(n.outline, {
		x: e.x - o.x,
		y: e.y - o.y
	}, a);
	return s ? {
		...e,
		x: s.x + o.x,
		y: s.y + o.y
	} : e;
}
function f2(e, t, n) {
	let r = [...e.points], i = r.length - 1;
	return t && (r[0] = d2(r[0], r[1], t.view, t.box)), n && (r[i] = d2(r[i], r[i - 1], n.view, n.box)), {
		...e,
		points: r
	};
}
function p2(e, t) {
	if (t > 10) return 3;
	let n = e ? Math.max(10 - 2 * t, 2) : 14 - 3 * t;
	return n > 0 ? n : 3;
}
const m2 = (e) => e === void 0 ? 0 : (e % 11 + 1) % 12;
function h2(e, t = []) {
	let n = (t) => e.value(t) === `true`, r = n(`mindmapRoundedNodes`), i = n(`mindmapOutlinedNodes`), a = i && n(`mindmapBorderEdges`), o = e.gradient() !== void 0, s = i && r && e.palette(`borderColorArray`).length === 0, c = i && r && !s && !o && n(`mindmapTintedNodes`), l = lu(e) === ss.fontWeight ? void 0 : e.font(`mindmapRootFontWeight`), u = /* @__PURE__ */ new Map(), d = (t) => {
		let n = u.get(t);
		return n === void 0 && u.set(t, n = e.color(t)), n;
	}, f = /* @__PURE__ */ new Map(), p = (t, n, r) => {
		let i = f.get(t);
		return i === void 0 && f.set(t, i = e.palette(t)), i.length > 0 ? i[n % i.length] : d(r);
	}, m = i && o ? e.outline(`nodeBorder`) : void 0, h = i ? e.length(`strokeWidth`) : void 0, g = i && e.value(`dropShadow`) !== `none` ? e.filter(`dropShadow`) : void 0, _ = (e) => ({
		rule: o ? void 0 : p(`cScaleInv`, e, `nodeBorder`),
		ruleWidth: 3,
		fontWeight: e === 0 ? l : void 0
	}), v = (e) => p(`cScale`, e, `mainBkg`), y = (e) => p(`cScaleLabel`, e, `nodeBorder`), ee = (e) => ({
		fill: e === 0 ? p(`git`, 0, `mainBkg`) : v(e),
		text: e === 0 ? p(`gitBranchLabel`, 0, `nodeBorder`) : y(e),
		..._(e)
	}), b = (t) => ({
		fill: d(t === 0 ? `mainBkg` : `mindmapSectionFill${t}`),
		stroke: d(t === 0 ? `lineColor` : `mindmapSectionBorder${t}`),
		strokeWidth: t === 0 ? e.length(`mindmapRootStrokeWidth`) : h,
		filter: g,
		text: d(`textColor`),
		..._(t)
	}), te = (e) => {
		let t = e === 0 ? r : s, n;
		return n = o || t ? d(`mainBkg`) : e === 0 ? p(`git`, 0, `mainBkg`) : v(e), {
			fill: n,
			stroke: m ?? (s ? d(`nodeBorder`) : v(e)),
			strokeWidth: h,
			filter: g,
			text: t ? d(`nodeBorder`) : y(e),
			..._(e)
		};
	}, x = (e) => i ? c ? b(e) : te(e) : ee(e), ne = new Set(t.map(m2)), re = Array.from({ length: 12 }, (e, t) => !c || t === 0 || ne.has(t) ? x(t) : void 0), ie = (e) => c ? d(`lineColor`) : a ? d(`nodeBorder`) : p(`cScale`, e, `mainBkg`), ae = Array.from({ length: 12 }, (e, t) => ie(t));
	return {
		node: (e) => re[m2(e)] ?? x(m2(e)),
		edge: (e, t) => ({
			stroke: ae[m2(e)],
			width: p2(i, t)
		}),
		radius: e.number(`radius`),
		flat: i
	};
}
function g2(e, t, n, r, i, a) {
	let o = Math.max(0, Math.min(5, (r - t) / 2, (i - n) / 2)), s = e.path().moveTo(t, i - o).lineTo(t, n + o).quadTo(t, n, t + o, n).lineTo(r - o, n).quadTo(r, n, r, n + o);
	return a ? s.lineTo(r, i).lineTo(t, i) : s.lineTo(r, i - o).quadTo(r, i, r - o, i).lineTo(t + o, i).quadTo(t, i, t, i - o), s.close().done();
}
function _2(e, t, n, r) {
	let i = t.outline, a = e.path().moveTo(n + i.start.x, r + i.start.y);
	for (let e of i.arcs) a.arcTo(e.rx, e.ry, e.rotation, e.large, e.sweep, n + e.x, r + e.y);
	return a.close().done();
}
function v2(e, t, n, r, i, a) {
	let { width: o, height: s } = t.frame, c = n - o / 2, l = r - s / 2;
	switch (t.shape) {
		case `circle`:
			e.outline(`node`, `circle`, {
				cx: n,
				cy: r,
				r: o / 2,
				...i
			});
			return;
		case `rect`:
			e.outline(`node`, `rect`, {
				x: c,
				y: l,
				width: o,
				height: s,
				...i
			});
			return;
		case `rounded`:
			e.outline(`node`, `rect`, {
				x: c,
				y: l,
				width: o,
				height: s,
				rx: a.radius,
				...i
			});
			return;
		case `hexagon`: {
			let n = t.point ?? 0, a = c + o, u = l + s, d = [
				c + n,
				l,
				a - n,
				l,
				a,
				r,
				a - n,
				u,
				c + n,
				u,
				c,
				r
			];
			e.outline(`node`, `polygon`, {
				points: d,
				...i
			});
			return;
		}
		case `cloud`:
		case `bang`:
			e.outline(`node`, `path`, {
				d: _2(e, t, n, r),
				...i
			});
			return;
		case `default`: e.outline(`node`, `path`, {
			d: g2(e, c, l, c + o, l + s, a.flat),
			...i
		});
	}
}
function y2({ w: e, layout: t, ctx: n }) {
	let { theme: r, config: i } = n, a = r.font(), o = r.length(`fontSize`);
	oa(e, n, {
		name: `mindmap`,
		viewBox: {
			width: t.width,
			height: t.height
		},
		maxWidth: i.mindmap?.useMaxWidth !== !1,
		attrs: {
			"font-family": a,
			"font-size": o
		}
	});
}
function b2(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.mindmap.nodes) {
		let r = e.nodes.get(n.id), i = r && n.outline ? S2(n, r) : void 0;
		r && i && i !== n && t.set(n.id, {
			view: i,
			box: r
		});
	}
	return t;
}
function x2({ w: e, model: t, layout: n, paint: r }) {
	let { edges: i } = n.mindmap;
	if (i.length === 0) return;
	let a = b2(n);
	e.open(`g`, { class: `mindmap-edges` });
	for (let o of i) {
		let i = n.edges.get(o.id);
		if (!i || i.points.length < 2) continue;
		let s = a.size === 0 ? i : f2(i, a.get(o.source), a.get(o.target)), c = t.nodes[o.child], l = c.section ?? 0, u = t.nodes[c.parent].level + 1, { stroke: d, width: f } = r.edge(l, u);
		l2(e, s, {
			class: `edge section-edge-${l} edge-depth-${u}`,
			"data-id": o.id,
			stroke: d,
			"stroke-width": f
		});
	}
	e.close();
}
function S2(e, t) {
	let n = fi({
		width: e.width,
		height: e.height
	}, t);
	if (n.width === e.width && n.height === e.height) return e;
	let [r, i] = [n.width / e.width, n.height / e.height], [a, o] = e.outline?.arcs.some((e) => e.rotation !== 0) ?? !1 ? [Math.min(r, i), Math.min(r, i)] : [r, i];
	return {
		...e,
		width: n.width,
		height: n.height,
		frame: {
			dx: e.frame.dx * r,
			dy: e.frame.dy * i,
			width: e.frame.width * r,
			height: e.frame.height * i
		},
		...e.outline && { outline: {
			start: {
				x: e.outline.start.x * a,
				y: e.outline.start.y * o
			},
			arcs: e.outline.arcs.map((e) => ({
				...e,
				rx: e.rx * a,
				ry: e.ry * o,
				x: e.x * a,
				y: e.y * o
			}))
		} }
	};
}
function C2(e) {
	let { w: t, layout: n } = e, r = [];
	t.open(`g`, { class: `mindmap-nodes` });
	for (let t of n.mindmap.nodes) {
		let i = n.nodes.get(t.id);
		if (!i) continue;
		let a = S2(t, i), o = w2(e, a, i.x + a.frame.dx, i.y + a.frame.dy);
		o !== void 0 && r.push(o);
	}
	t.close(), r.length > 0 && function(e, t) {
		Tv(t, `ICON_NOT_RENDERED`, e, (t) => e.icon ? `Icons not rendered: ${t}. Mindmap ::icon() references no icons extension draws, or not written as pack:name or "<pack> <pack>-<name>", are shown as written.` : `Icons are not rendered without an icons extension: mindmap ::icon() references are shown as written.`);
	}(e.ctx, r);
}
function w2(e, t, n, r) {
	let { w: i, model: a, paint: o, ctx: s } = e, c = a.nodes[t.index], l = c.section ?? -1, u = o.node(c.section), d;
	if (i.open(`g`, {
		class: `mindmap-node ${c.section === void 0 ? `section-root ` : ``}section-${l}${er(c.classes)}`,
		"data-id": t.id,
		"data-ast": c.ast
	}), v2(i, t, n, r, {
		class: `node-bkg node-${t.shape}`,
		fill: u.fill,
		stroke: u.stroke,
		"stroke-width": u.strokeWidth,
		filter: u.filter
	}, o), t.shape === "default" && u.rule) {
		let e = r + t.frame.height / 2;
		i.outline(`divider`, `line`, {
			class: `node-line-${l}`,
			x1: n - t.frame.width / 2,
			y1: e,
			x2: n + t.frame.width / 2,
			y2: e,
			stroke: u.rule,
			"stroke-width": u.ruleWidth
		});
	}
	if (t.icon && c.icon) {
		let e = {
			x: n + t.icon.at.x,
			y: r + t.icon.at.y
		};
		a2(i, s, c.icon.text, t.icon, e, u.text) && (d = c.icon.text);
	}
	return i.label(t.label, n + t.labelAt.x, r + t.labelAt.y, {
		class: `mindmap-node-label`,
		fill: u.text,
		"font-weight": u.fontWeight
	}), i.close(), d;
}
const T2 = (e, t = 16) => `slot(bkgColorArray, ${e}, mix(background, borderColorArray${e}, ${t}%))`, E2 = (e) => `slot(borderColorArray, ${e}, nodeBorder)`, e4 = function(e) {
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
}(`mindmapRoundedNodes mmr flag - mindmapOutlinedNodes mmo flag - mindmapBorderEdges mme flag - mindmapTintedNodes mmt flag - mindmapRootStrokeWidth mmw length - mindmapRootFontWeight mmg weight - mindmapSectionFill1 mmf1 color - mindmapSectionFill2 mmf2 color - mindmapSectionFill3 mmf3 color - mindmapSectionFill4 mmf4 color - mindmapSectionFill5 mmf5 color - mindmapSectionFill6 mmf6 color - mindmapSectionFill7 mmf7 color - mindmapSectionFill8 mmf8 color - mindmapSectionFill9 mmf9 color - mindmapSectionFill10 mmf10 color - mindmapSectionFill11 mmf11 color - mindmapSectionBorder1 mmb1 color - mindmapSectionBorder2 mmb2 color - mindmapSectionBorder3 mmb3 color - mindmapSectionBorder4 mmb4 color - mindmapSectionBorder5 mmb5 color - mindmapSectionBorder6 mmb6 color - mindmapSectionBorder7 mmb7 color - mindmapSectionBorder8 mmb8 color - mindmapSectionBorder9 mmb9 color - mindmapSectionBorder10 mmb10 color - mindmapSectionBorder11 mmb11 color -`), t4 = Array.from({ length: 11 }, (e, t) => t + 1), n4 = (e, t) => Object.fromEntries(t4.flatMap((n) => [[`mindmapSectionFill${n}`, e(n)], [`mindmapSectionBorder${n}`, t(n)]])), r4 = (e) => `cScale${e}`, i4 = n4((e) => `ifSet(cScale${e}, ${T2(e)})`, (e) => `ifSet(cScale${e}, ${E2(e)})`), a4 = {
	mindmapTintedNodes: !1,
	mindmapRootFontWeight: 400
}, o4 = {
	vars: e4,
	rules: { light: n4(r4, r4) },
	families: {
		classic: { tokens: {
			mindmapRoundedNodes: !1,
			mindmapOutlinedNodes: !1,
			mindmapBorderEdges: !1,
			...a4,
			mindmapRootStrokeWidth: 1
		} },
		redux: { tokens: {
			mindmapRoundedNodes: !0,
			mindmapOutlinedNodes: !0,
			mindmapBorderEdges: !0,
			...a4,
			mindmapRootStrokeWidth: 2
		} },
		indigo: {
			fallback: `redux`,
			tokens: {
				mindmapTintedNodes: !0,
				mindmapRootStrokeWidth: 3,
				mindmapRootFontWeight: 600
			},
			rules: i4
		},
		neo: {
			tokens: {
				mindmapRoundedNodes: !1,
				mindmapOutlinedNodes: !0,
				mindmapBorderEdges: !1,
				...a4,
				mindmapRootStrokeWidth: 2
			},
			dark: { tokens: { mindmapBorderEdges: !0 } }
		}
	}
}, s4 = {
	id: `mindmap`,
	formats: [`svg`, `ascii`],
	layoutKind: `graph`,
	[vn]: () => Promise.resolve(Ts).then((e) => e.layoutCells),
	layoutEngine: {
		default: `tree`,
		aliases: { "cose-bilkent": `tree` }
	},
	configDefaults: yv,
	detector: (e) => i2(e),
	parse: (e, t) => {
		let n = t.limits ?? ne(t.config);
		return t2(e, {
			preprocessed: t.preprocessed,
			colorBy: t.config.mindmap?.colorBy === `depth` ? `depth` : `branch`,
			maxNodes: n.maxNodes,
			maxDepth: n.maxDepth
		});
	},
	labels: (e) => e.nodes.map((e) => e.label),
	icons: function(e) {
		return e.nodes.flatMap((e) => {
			let t = e.icon && Ev(e.icon.text);
			return t ? [t] : [];
		});
	},
	layout: (e, t) => Ei(e, t, ey),
	render: (e, t, n, r) => function(e, t, n, r) {
		let i = {
			w: r,
			model: e,
			layout: t,
			ctx: n,
			paint: h2(n.theme, e.nodes.map((e) => e.section))
		};
		y2(i), x2(i), C2(i), r.close();
	}(e, t, n, r),
	theme: o4
};
var c4 = e({
	default: () => s4,
	mindmap: () => s4
});
function l4(e, t, n, r, i) {
	let a = [...e.text], o = (e) => a.slice(0, e).join(``).trimEnd() + `…`, s = (t) => i.width(o(t), r, e.style), c = 0, l = a.length;
	for (; c < l;) {
		let e = Math.ceil((c + l) / 2);
		t + s(e) <= n ? c = e : l = e - 1;
	}
	return {
		...e,
		text: o(c),
		width: s(c)
	};
}
function u4(e, t, n, r, i = {}) {
	let a = [...e], o = a.reduce((e, t) => e + t.width, 0);
	for (; a.length > 0;) {
		let e = a.pop(), i = o - e.width, s = r.width(`…`, n, e.style);
		if (e.kind !== `box` && i + s <= t) {
			let o = l4(e, i, t, n, r);
			return a.push(o), [a, i + o.width];
		}
		o = i;
	}
	let s = r.width(`…`, n, 0);
	return i.allowEmpty && !(s <= t) ? [[], 0] : [[{
		text: `…`,
		style: 0,
		width: s
	}], s];
}
function d4() {
	let e = {
		fill: i(`#fff`),
		...fe([`font-family: ArialMT, Arial`, `font-size: 67.75px`]).text
	};
	return {
		tag: `g`,
		attrs: {},
		children: [{
			tag: `rect`,
			attrs: {
				width: 80,
				height: 80,
				fill: i(`#087ebf`),
				"stroke-width": 0
			}
		}, {
			tag: `text`,
			attrs: {
				x: 21.16,
				y: 64.67,
				...e
			},
			children: [`?`]
		}]
	};
}
function f4(e) {
	let t = d4();
	return {
		...t,
		attrs: {
			...t.attrs,
			transform: oe(ie(e / 80))
		}
	};
}
const p4 = `mermaid-architecture`, m4 = i(`#087ebf`), h4 = i(`#fff`), g4 = (e) => e, _4 = {
	fill: `none`,
	stroke: h4,
	"stroke-miterlimit": 10,
	"stroke-width": 2
}, v4 = {
	fill: `none`,
	stroke: h4,
	"stroke-miterlimit": 10
}, y4 = {
	fill: h4,
	"stroke-width": 0
}, b4 = {
	fill: h4,
	stroke: h4,
	"stroke-miterlimit": 10
}, x4 = (e, t, n) => n ? {
	tag: e,
	attrs: t,
	children: n
} : {
	tag: e,
	attrs: t
}, S4 = (e, t) => x4(`path`, {
	d: g4(e),
	...t
}), C4 = (e, t, n, r) => x4(`line`, {
	x1: e,
	y1: t,
	x2: n,
	y2: r,
	..._4
}), w4 = (e, t, n, r, i = _4) => x4(`ellipse`, {
	cx: e,
	cy: t,
	rx: n,
	ry: r,
	...i
}), T4 = (e) => x4(`g`, {}, [x4(`rect`, {
	width: 80,
	height: 80,
	fill: m4,
	"stroke-width": 0
}), ...e]), E4 = (e) => S4(`m20,${e}c0,3.94,8.95,7.14,20,7.14s20-3.2,20-7.14`, _4), e3 = (e) => {
	let t = `m56.25,${e}c0,.27-.45.5-1,.5h-10.5c-.55,0-1-.23-1-.5s.45-.5,1-.5h10.5c.55,0,1,.23,1,.5Z`;
	return x4(`g`, {}, [S4(t, y4), S4(t, v4)]);
}, t3 = (e) => x4(`g`, {}, [
	32.5,
	27.5,
	22.5
].map((t) => x4(`circle`, {
	cx: t,
	cy: e,
	r: .75,
	...b4
})));
let n3;
function r3() {
	return n3 ||= /* @__PURE__ */ new Map([
		[`database`, T4([
			E4(`57.86`),
			E4(`45.95`),
			E4(`34.05`),
			w4(40, 22.14, 20, 7.14),
			C4(20, 57.86, 20, 22.14),
			C4(60, 57.86, 60, 22.14)
		])],
		[`server`, T4([
			x4(`rect`, {
				x: 17.5,
				y: 17.5,
				width: 45,
				height: 45,
				rx: 2,
				ry: 2,
				..._4
			}),
			C4(17.5, 32.5, 62.5, 32.5),
			C4(17.5, 47.5, 62.5, 47.5),
			e3(25),
			e3(40),
			e3(55),
			t3(25),
			t3(40),
			t3(55)
		])],
		[`disk`, T4([
			x4(`rect`, {
				x: 20,
				y: 15,
				width: 40,
				height: 50,
				rx: 1,
				ry: 1,
				..._4
			}),
			w4(24, 19.17, .8, .83),
			w4(56, 19.17, .8, .83),
			w4(24, 60.83, .8, .83),
			w4(56, 60.83, .8, .83),
			w4(40, 33.75, 14, 14.58),
			w4(40, 33.75, 4, 4.17, {
				...b4,
				"stroke-width": 2
			}),
			S4(`m37.51,42.52l-4.83,13.22c-.26.71-1.1,1.02-1.76.64l-4.18-2.42c-.66-.38-.81-1.26-.33-1.84l9.01-10.8c.88-1.05,2.56-.08,2.09,1.2Z`, y4)
		])],
		[`internet`, T4([
			x4(`circle`, {
				cx: 40,
				cy: 40,
				r: 22.5,
				..._4
			}),
			C4(40, 17.5, 40, 62.5),
			C4(17.5, 40, 62.5, 40),
			S4(`m39.99,17.51c-15.28,11.1-15.28,33.88,0,44.98`, _4),
			S4(`m40.01,17.51c15.28,11.1,15.28,33.88,0,44.98`, _4),
			C4(19.75, 30.1, 60.25, 30.1),
			C4(19.75, 49.9, 60.25, 49.9)
		])],
		[`cloud`, T4([S4(`m65,47.5c0,2.76-2.24,5-5,5H20c-2.76,0-5-2.24-5-5,0-1.87,1.03-3.51,2.56-4.36-.04-.21-.06-.42-.06-.64,0-2.6,2.48-4.74,5.65-4.97,1.65-4.51,6.34-7.76,11.85-7.76.86,0,1.69.08,2.5.23,2.09-1.57,4.69-2.5,7.5-2.5,6.1,0,11.19,4.38,12.28,10.17,2.14.56,3.72,2.51,3.72,4.83,0,.03,0,.07-.01.1,2.29.46,4.01,2.48,4.01,4.9Z`, _4)])],
		[`unknown`, d4()],
		[`blank`, T4([])]
	]);
}
const { listed: i3, longest: a3 } = tn;
function o3(e) {
	let t = r3(), n = e.startsWith(`mermaid-architecture:`) ? e.slice(21) : e;
	return t.get(n);
}
function s3(e) {
	return o3(e) !== void 0;
}
function c3(e, t, n, r) {
	let i = n / 80, a = [];
	(r.x !== 0 || r.y !== 0) && a.push(se(r.x, r.y)), i !== 1 && a.push(ie(i)), ce(e, a.length === 0 ? t : {
		...t,
		attrs: {
			...t.attrs,
			transform: oe(...a)
		}
	});
}
const l3 = (e, t, n, r) => c3(e, r3().get(t), n, r);
function u3(e, t, n, r, i) {
	let a = o3(n);
	if (a) return c3(e, a, r, i), !1;
	let o = t.icon?.(n, r, {
		fallbackPrefix: p4,
		pending: !0
	});
	return o === `pending` ? !1 : o ? (e.open(`g`, { transform: se(i.x, i.y) }), ce(e, o), e.close(), !1) : (l3(e, `unknown`, r, i), o !== null);
}
function d3(e) {
	let t = e.slice(0, i3).map((e) => JSON.stringify(e.slice(0, a3))).join(`, `);
	return e.length > i3 ? `${t} and ${String(e.length - i3)} more` : t;
}
function f3(e) {
	let { baselines: t, baseline: n, lineHeight: r } = e;
	return e.lines.map((e, i) => {
		if (!t) return (i + 1) * r;
		let a = r - n;
		for (let t of e) t.kind === `box` && (a = Math.max(a, t.height - t.baseline));
		return t[i] + a;
	});
}
function p3(e, t, n, r, i) {
	let a = n.iconSize - 2 * n.iconTextMargin;
	if (!(a > 0)) return;
	let o = ba(e, t, i), s = ye(o.text, r, a, i.measurer, {
		...o,
		inline: i.inline,
		role: `node`
	}), c = f3(s), l = 0;
	for (; l < c.length && c[l] <= a;) l++;
	if (l < 1) return;
	let u = s.lines.length > l;
	if (!u && s.width <= a) return s;
	let d = [], f = [], p = [];
	for (let e = 0; e < l; e++) {
		let t = s.lines[e], n = s.widths[e];
		(n > a || u && e === l - 1) && ([t, n] = u4(t, a, r, i.measurer, { allowEmpty: !1 })), d.push(t), f.push(n), p.push(s.indents[e] ?? 0);
	}
	return {
		...s,
		lines: d,
		widths: f,
		indents: p,
		width: Math.max(0, ...f),
		height: c[l - 1],
		...s.baselines ? { baselines: s.baselines.slice(0, l) } : {}
	};
}
const M = {
	ArchitectureBeta: 16,
	Junction: 17,
	Service: 18,
	Column: 19,
	Group: 20,
	Align: 21,
	Row: 22,
	DashDash: 23,
	In: 24,
	Colon: 25,
	Dash: 26,
	Direction: 27,
	ArrowGroup: 28,
	ArrowInto: 29,
	AccDescr: 30,
	AccTitle: 31,
	Title: 32,
	String: 33,
	Id: 34,
	Yaml: 35,
	Icon: 36,
	Label: 37,
	Architecture: 38
}, m3 = [
	[`architecture-beta`, M.ArchitectureBeta],
	[`architecture`, M.Architecture],
	[`junction`, M.Junction],
	[`service`, M.Service],
	[`column`, M.Column],
	[`group`, M.Group],
	[`align`, M.Align],
	[`row`, M.Row],
	[`in`, M.In]
], h3 = E(C.Comment, C.Directive, C.Space, M.Yaml);
M.ArchitectureBeta, M.Architecture, M.Junction, M.Service, M.Column, M.Group, M.Align, M.Row, M.DashDash, M.In, M.Colon, M.Dash, M.Direction, M.ArrowGroup, M.ArrowInto, M.AccDescr, M.AccTitle, M.Title, M.String, M.Id, C.Newline, M.Yaml, C.Directive, C.Comment, M.Icon, M.Label, C.Error;
const g3 = gu(M.Title, M.AccTitle, M.AccDescr), _3 = (e) => e === 76 || e === 82 || e === 84 || e === 66, v3 = (e) => _(e) || e === 45 || e === 58, y3 = {
	accDescr: M.AccDescr,
	accTitle: M.AccTitle,
	title: M.Title,
	string: M.String,
	yaml: M.Yaml,
	charsPerToken: 4
};
var b3 = class extends ls {
	started = !1;
	scan(e) {
		let t = this.text.charCodeAt(e), n = this.keywords(e, t);
		return n < 0 && _3(t) && (n = this.match(M.Direction, e + 1)), n < 0 && t === 123 && this.text.startsWith(`{group}`, e) && (n = this.match(M.ArrowGroup, e + 7)), n < 0 && (t === 60 || t === 62) && (n = this.match(M.ArrowInto, e + 1)), n < 0 && (n = this.accessibility(e)), n < 0 && (n = this.common(e, t)), n < 0 && t === 40 && (n = this.icon(e)), n < 0 && t === 91 && (n = this.label(e)), (n < 0 || !this.blank()) && (this.started = !0), n;
	}
	blank() {
		let e = this.kind;
		return e === -1 || e === C.Newline || h3[e] === 1;
	}
	common(e, t) {
		let n = -1;
		return (t === 34 || t === 39) && (n = this.string(e, t)), n < 0 && _(t) && (n = this.match(M.Id, cl(this.text, this.n, e))), n < 0 && ul(t) && (n = this.match(C.Newline, e + this.newline(e))), n < 0 && p(t) && (n = this.match(-1, this.blanks(e))), n < 0 && t === 37 && this.text.charCodeAt(e + 1) === 37 && (n = this.directiveOrComment(e)), n;
	}
	keywords(e, t) {
		if (t === 45) {
			let t = this.yaml(e);
			return t >= 0 ? t : this.text.charCodeAt(e + 1) === 45 ? this.match(M.DashDash, e + 2) : this.match(M.Dash, e + 1);
		}
		if (t === 58) return this.match(M.Colon, e + 1);
		let n = this.keywordOrId(e, m3, M.Id);
		return n >= 0 && this.kind === M.Architecture && this.started ? this.match(M.Id, n) : n;
	}
	icon(e) {
		let { text: t, n } = this, r = e + 1;
		for (; r < n && v3(t.charCodeAt(r));) r++;
		return r > e + 1 && t.charCodeAt(r) === 41 ? this.match(M.Icon, r + 1) : -1;
	}
	label(e) {
		let { text: t, n } = this, r = e + 1, i = t.charCodeAt(r);
		if (i === 34 || i === 39) {
			let e = this.string(r, i);
			if (e >= 0 && t.charCodeAt(e) === 93) return this.match(M.Label, e + 1);
		}
		let a = r;
		for (; a < n;) {
			let e = t.charCodeAt(a);
			if (e === 91 || e === 93 || ul(e)) break;
			a++;
		}
		return a > r && t.charCodeAt(a) === 93 ? this.match(M.Label, a + 1) : -1;
	}
	newline(e) {
		return this.newlineInSource(e);
	}
};
function x3(e) {
	return e.slice(1, -1);
}
function S3(e) {
	let t = e.slice(1, -1).trim();
	return (t.startsWith(`"`) && t.endsWith(`"`) || t.startsWith(`'`) && t.endsWith(`'`)) && (t = t.slice(1, -1).replace(/\\"/g, `"`).replace(/\\'/g, `'`)), t.trim();
}
const C3 = /^"`[^`]*`"$/, w3 = (e) => C3.test(e.trim()) || C3.test(e.slice(1, -1).trim());
function T3(e, t, n, r) {
	let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), c = (e) => {
		let t = e.in === void 0 ? 0 : (i.get(e.in) ?? 0) + 1;
		return a.set(e.astId, t), t;
	};
	for (let e of t.groups) i.set(e.id, c(e));
	for (let e of [...t.services, ...t.junctions]) c(e);
	let l = new Set(t.edges.map((e) => e.astId)), u = [], d = 0, f = 0;
	for (let t of e) {
		let e = a.get(t.id);
		e === void 0 ? l.has(t.id) && s(r, `maxEdges`, ++f, n.maxEdges, `edges`, t.range) : (u.push({
			depth: e,
			range: t.range
		}), s(r, `maxNodes`, ++d, n.maxNodes, `groups, services and junctions`, t.range));
	}
	o(r, u, n.maxDepth);
}
var E3 = class {
	ids = /* @__PURE__ */ new Map();
	parents = /* @__PURE__ */ new Map();
	add(e, t, n) {
		let r = this.ids.get(t);
		if (r !== void 0) return {
			problem: e6(Ee, `The ${e} id [${t}] is already in use by another ${r}`, `id`),
			added: !1,
			parent: void 0
		};
		let i = n === void 0 ? void 0 : this.parentProblem(e, t, n), a = i ? void 0 : n;
		return this.ids.set(t, e === `group` ? `group` : `node`), e !== `group` && this.parents.set(t, a), i ? {
			problem: i,
			added: !0,
			parent: a
		} : {
			added: !0,
			parent: a
		};
	}
	parentProblem(e, t, n) {
		if (t === n) return e6(ot, `The ${e} [${t}] cannot be placed within itself`, `parent`);
		let r = this.ids.get(n);
		if (r === void 0) return e6(ct, `The ${e} [${t}]'s parent does not exist. Please make sure the parent is created before this ${e}`, `parent`);
		if (r === `node`) return e6(at, `The ${e} [${t}]'s parent is not a group`, `parent`);
	}
	has(e) {
		return this.ids.has(e);
	}
	groupOf(e) {
		return this.parents.get(e);
	}
	edge(e, t, n, r) {
		for (let [n, r] of [[`left`, e], [`right`, t]]) if (!this.ids.has(r)) return e6(st, `The ${n}-hand id [${r}] does not yet exist. Please create the service/group before declaring an edge to it.`, n === `left` ? `lhs` : `rhs`);
		for (let [n, r] of [[`left`, e], [`right`, t]]) if (this.ids.get(r) === `group`) return e6(tt, `The ${n}-hand id [${r}] is a group. Add {group} to a service inside it instead.`, n === `left` ? `lhs` : `rhs`);
		let i = this.parents.get(e), a = this.parents.get(t);
		if (i !== void 0 && i === a) {
			for (let [i, a, o] of [[
				`left`,
				e,
				n
			], [
				`right`,
				t,
				r
			]]) if (o) return e6(nt, `The ${i}-hand id [${a}] is modified to traverse the group boundary, but the edge does not pass through two groups.`, i === `left` ? `lhs` : `rhs`);
		}
	}
	align(e, t) {
		return t.length < 2 ? e6(we, `An align directive requires at least two members; got ${t.length}`, 0) : this.members(e, t);
	}
	members(e, t) {
		let n = /* @__PURE__ */ new Set();
		for (let r = 0; r < t.length; r++) {
			let i = t[r] ?? ``;
			if (this.ids.get(i) !== `node`) return e6(Se, `align ${e} references [${i}], which is not a service or junction`, r);
			if (n.has(i)) return e6(Ce, `align ${e} lists [${i}] more than once`, r);
			n.add(i);
		}
	}
};
const e6 = (e, t, n) => ({
	code: e,
	message: t,
	at: n
});
function t6(e, t) {
	return new n6(e, t).run();
}
var n6 = class {
	parts;
	diagnostics;
	db = new E3();
	registered = /* @__PURE__ */ new Map();
	parentDropped = /* @__PURE__ */ new Set();
	ungrouped = [];
	constructor(e, t) {
		this.parts = e, this.diagnostics = t;
	}
	run() {
		let { parts: e } = this, t = this.groups(), n = this.services(), r = this.junctions(), i = [];
		for (let t of e.edges) {
			let e = this.edge(t);
			e && i.push(e);
		}
		let a = this.alignments();
		this.flushUngrouped();
		let o = e.title || e.frontMatterTitle;
		return {
			model: {
				groups: i6(t),
				services: i6(n),
				junctions: i6(r),
				edges: i6(i),
				alignments: i6(a),
				...o ? { title: o } : {},
				...e.title && e.titleAstId !== void 0 ? { titleAstId: e.titleAstId } : {},
				accTitle: e.accTitle,
				accDescr: e.accDescr
			},
			registered: this.registered
		};
	}
	groups() {
		let e = [];
		for (let t of this.parts.groups) {
			let n = this.declare(`group`, t);
			n !== null && e.push(i6({
				id: t.name.value,
				...t.icon && { icon: t.icon.value },
				...t.label && r6(t.label),
				...n !== void 0 && { in: n },
				astId: t.id
			}));
		}
		return e;
	}
	services() {
		let e = [];
		for (let t of this.parts.services) {
			let n = this.declare(`service`, t);
			n !== null && e.push(i6({
				id: t.name.value,
				...t.icon && { icon: t.icon.value },
				...t.iconText && {
					iconText: t.iconText.value,
					...t.iconText.markdown && { iconTextMarkdown: !0 }
				},
				...t.label && r6(t.label),
				...n !== void 0 && { in: n },
				astId: t.id
			}));
		}
		return e;
	}
	junctions() {
		let e = [];
		for (let t of this.parts.junctions) {
			let n = this.declare(`junction`, t);
			n !== null && e.push(i6({
				id: t.name.value,
				...n !== void 0 && { in: n },
				astId: t.id
			}));
		}
		return e;
	}
	alignments() {
		let e = [];
		for (let t of this.parts.alignments) {
			let n = t.members.filter((e) => !this.isBroken(e.value)), r = n.length < t.members.length, i = n.map((e) => e.value), a = r ? this.db.members(t.direction, i) : this.db.align(t.direction, i);
			if (a) {
				let e = typeof a.at == `number` ? n[a.at] : void 0;
				this.error(a, e?.range ?? t.range);
			}
			a || r || e.push(i6({
				direction: t.direction,
				members: i6(i),
				astId: t.id
			}));
		}
		return e;
	}
	isBroken(e) {
		return this.parts.broken.has(e) && !this.db.has(e);
	}
	declare(e, t) {
		let n = t.name.value, { problem: r, added: i, parent: a } = this.db.add(e, n, t.parent?.value);
		if (r?.at === `parent` && this.parentDropped.add(n), r) {
			let e = t.parent;
			r.code === `ARCHITECTURE_UNKNOWN_PARENT` && e !== void 0 && this.parts.broken.has(e.value) || this.error(r, r.at === `parent` && e ? e.range : t.name.range);
		}
		return i ? (this.registered.set(n, {
			kind: e,
			astId: t.id
		}), a) : null;
	}
	edge(e) {
		let { lhs: t, rhs: n } = e;
		if (this.isBroken(t.name.value) || this.isBroken(n.name.value)) {
			let e = this.isBroken(t.name.value) ? n : t;
			if (!this.isBroken(e.name.value) && !this.db.has(e.name.value)) {
				let n = e === t ? `left` : `right`;
				this.diagnostics.error(st, `The ${n}-hand id [${e.name.value}] does not yet exist. Please create the service/group before declaring an edge to it.`, e.name.range);
			}
			return;
		}
		let r = this.db.edge(t.name.value, n.name.value, t.group !== void 0, n.group !== void 0);
		if (r) this.error(r, (r.at === `lhs` ? t : n).name.range);
		else return i6({
			lhsId: t.name.value,
			lhsDir: t.side,
			lhsInto: t.into,
			lhsGroup: this.groupFlag(t, e.id),
			rhsId: n.name.value,
			rhsDir: n.side,
			rhsInto: n.into,
			rhsGroup: this.groupFlag(n, e.id),
			...e.label && r6(e.label),
			astId: e.id
		});
	}
	groupFlag(e, t) {
		return e.group === void 0 ? !1 : this.db.groupOf(e.name.value) !== void 0 || (this.parentDropped.has(e.name.value) || this.ungrouped.push({
			range: e.group,
			id: e.name.value,
			astId: t
		}), !1);
	}
	flushUngrouped() {
		let [e, ...t] = this.ungrouped;
		if (!e) return;
		let n = (e) => `\`{group}\` after \`${e}\` is ignored: \`${e}\` is in no group, so the edge has no group border to meet`, r = t.map((e) => ({
			message: n(e.id),
			range: e.range
		})), i = this.diagnostics.warning(rt, `${n(e.id)}. Put \`${e.id}\` in a group with \`in\`, or drop the \`{group}\`.`, e.range, r.length > 0 ? { related: r } : void 0);
		Object.assign(i, { astIds: [...new Set(this.ungrouped.map((e) => e.astId))] });
	}
	error(e, t) {
		this.diagnostics.error(e.code, e.message, t);
	}
};
const r6 = (e) => e.markdown ? {
	title: e.value,
	titleMarkdown: !0
} : { title: e.value };
function i6(e) {
	return Object.freeze(e);
}
const a6 = -100, o6 = [
	M.Title,
	M.AccTitle,
	M.AccDescr
], s6 = [
	M.Service,
	M.Group,
	M.Junction,
	M.Align
], c6 = [
	...s6,
	M.Id,
	...o6,
	C.Newline,
	C.EOF
], l6 = [
	...s6,
	a6,
	...o6,
	C.Newline,
	C.EOF
], u6 = [
	M.Architecture,
	M.ArchitectureBeta,
	C.Newline
], N = [C.Newline, C.EOF], d6 = [
	M.Icon,
	M.Label,
	M.In,
	...N
], f6 = [
	M.String,
	M.Icon,
	M.Label,
	M.In,
	...N
], p6 = [
	M.Label,
	M.In,
	...N
], m6 = [M.In, ...N], h6 = [M.ArrowGroup, M.Colon], g6 = [
	M.ArrowInto,
	M.DashDash,
	M.Dash
], _6 = [M.ArrowInto, M.Direction], v6 = [M.ArrowGroup, ...N], y6 = [M.Id, ...N], b6 = "a diagram has one `architecture` (or `architecture-beta`), at its start", x6 = /* @__PURE__ */ new Set([
	`L`,
	`R`,
	`T`,
	`B`
]), S6 = E(M.ArchitectureBeta, M.Junction, M.Service, M.Column, M.Group, M.Align, M.Row, M.In), C6 = E(M.Colon, M.ArrowGroup, M.ArrowInto, M.DashDash, M.Dash, M.Icon, M.Label, M.String), w6 = new pt([
	["`architecture` or `architecture-beta`", [M.Architecture, M.ArchitectureBeta]],
	["`service`, `group`, `junction` or `align`", s6],
	["an edge such as `a:R -- L:b`", [a6]],
	["`title`, `accTitle:` or `accDescr`", o6],
	["an id such as `db`", [M.Id]],
	["an icon such as `(database)`", [M.Icon]],
	["a text icon such as `\"API\"`", [M.String]],
	["a label such as `[Database]`", [M.Label]],
	["`in` and a group", [M.In]],
	["`row` or `column`", [M.Row, M.Column]],
	["`{group}`", [M.ArrowGroup]],
	["`:`", [M.Colon]],
	["a side, `L`, `R`, `T` or `B`", [M.Direction]],
	["an arrowhead, `<` or `>`", [M.ArrowInto]],
	["`--` or a label such as `-[label]-`", [M.DashDash]],
	["`-`", [M.Dash]],
	[`a line break`, [C.Newline]],
	[`the end of the text`, [C.EOF]]
]);
function T6(e, t, n, r) {
	let i = t;
	for (; /[\t ]/.test(e.charAt(i));) i++;
	for (i += r.length; i < n && /\s/.test(e.charAt(i));) i++;
	return {
		from: i + 1,
		block: e.charAt(i) === `{`
	};
}
const E6 = {
	lex: function(e, t, n) {
		return new b3(e, t, n, y3).run();
	},
	trivia: h3,
	probeFollows: C6,
	probeMode: hu({
		texts: g3,
		accDescr: M.AccDescr,
		string: M.String,
		other(e, t, n, r, i) {
			if (t === M.Label && i < r || t === C.Error && e.charCodeAt(n) === 91) return `string`;
			if (t === M.AccTitle || t === M.AccDescr) {
				let a = g3[t]?.word ?? ``, { from: o, block: s } = T6(e, n, r, a);
				return i >= o && (i < r || !s) ? a : `INITIAL`;
			}
		}
	})
};
function eb(e, t = {}) {
	return new tb(e, t).parse();
}
var tb = class extends us {
	opts;
	children = [];
	groups = [];
	services = [];
	junctions = [];
	edges = [];
	alignments = [];
	ids = [];
	declaring;
	statementStart = 0;
	statementKind = C.EOF;
	broken = /* @__PURE__ */ new Set();
	texts = {
		title: ``,
		accTitle: ``,
		accDescr: ``
	};
	titleAstId;
	constructor(e, t) {
		let n = t.preprocessed;
		super(e, n ?? x(e), !n, E6, t.probe), this.opts = t;
	}
	parse() {
		return this.statement(() => this.header()), this.document(), this.finishModel(this.model(), this.children, this.opts);
	}
	accept(e, t) {
		return this.tested(t), this.kind() === e ? this.i++ : void 0;
	}
	expectOf(e, t) {
		return this.tested(t), this.kind() !== e && this.fail(t), this.i++;
	}
	fail(e, t) {
		let { st: n } = this, r = this.range();
		this.kind() === C.Error && this.badCharacters(r), this.kind() === M.Id && this.i === this.statementStart && this.accessibilityName(r);
		let i = w6.names(e === c6 ? l6 : e), a = t ?? this.explain(e), o = `Expected ${f(i)}, got ${this.found()}${a ? `; ${a}` : ``}.`;
		throw n.diagnostics.error(`UNEXPECTED`, o, r, { expected: i }), w;
	}
	badCharacters(e) {
		let { st: t, src: n } = this, r = this.raw(), i = r[0] ?? ``;
		if (i === `"` || i === `'`) throw t.diagnostics.error(`UNCLOSED_STRING`, `Unclosed text icon: the \`${i}\` has no closing \`${i}\`. Add \`${i}\` after the text.`, e, { expected: [`\`${i}\``] }), w;
		if (i === `[`) {
			let r = n.slice(e.start + 1).split(/[\n\r]/, 1)[0] ?? ``, i = r.indexOf(`]`), a = r.indexOf(`[`);
			if (i === 0) throw t.diagnostics.error(`UNEXPECTED_CHARACTER`, "Unexpected `[]`; a label has text between its brackets, such as `[Database]`.", e), w;
			if (i < 0) throw t.diagnostics.error(`UNCLOSED_LABEL`, "Unclosed label: the `[` has no closing `]` on its line. Add `]` after the label.", e, { expected: ["`]`"] }), w;
			if (a >= 0 && a < i) throw t.diagnostics.error(`UNEXPECTED_CHARACTER`, "Unexpected `[`; a label cannot hold `[` or `]` unless it is quoted, such as `[\"a [b] c\"]`.", e), w;
		}
		let a = r.length > 24 ? `${r.slice(0, 24)}…` : r, o = ``;
		throw i === `(` ? o = "; an icon is a name in parentheses, with no blanks, such as `(database)` or `(logos:aws)`" : i === `{` ? o = "; `{group}` is written as is, in lower case and with no blanks" : i === `;` ? o = "; `;` does not end a statement in an architecture diagram: start a new line" : i === `]` || i === `)` ? o = `; \`${i}\` closes a label or an icon that was not opened` : (r.charCodeAt(0) > 127 || i === `.`) && (o = "; an id is ASCII letters, digits, `_` and `-`: put other text in a label, such as `[Café]`"), t.diagnostics.error(`UNEXPECTED_CHARACTER`, `Unexpected character \`${a}\`${o}.`, e), w;
	}
	accessibilityName(e) {
		let t = this.raw();
		if (t !== `accDescr` && t !== `accTitle`) return;
		let n = t === `accDescr` && /^\s*\{/.test(this.src.slice(e.end));
		throw ys(this.st.diagnostics, t, n, e), w;
	}
	explain(e) {
		let t = this.kind();
		return t === M.ArchitectureBeta ? b6 : e === c6 ? t === M.Direction ? this.notAnId() : void 0 : (e.includes(M.Id) ? this.notAnId() : void 0) ?? this.explainEdge(e) ?? this.explainDeclaration(e);
	}
	explainEdge(e) {
		let t = this.kind(), n = this.kind(this.i - 1);
		if (e.includes(M.Direction) && t === M.Id) return this.notASide(this.raw());
		if (t === M.Id && n === M.Direction && this.glued(this.i - 1)) return this.notASide(this.raw(this.i - 1) + this.raw());
		if (e === h6) return "a line that starts with an id is an edge, such as `a:R -- L:b`; other statements start with `service`, `group`, `junction` or `align`";
		if (e.includes(M.Dash) || (e.includes(M.Direction) || e.includes(M.Label)) && n === M.Dash) return "an edge is `--` with optional arrowheads (`-->`, `<--`, `<-->`), or `-[label]-`";
		if (t === M.Id && e === v6) return `an edge joins two ids: write each edge on its own line`;
	}
	explainDeclaration(e) {
		let t = this.kind(), n = this.statementKind;
		if (n === M.Junction && (t === M.Label || t === M.Icon || t === M.String)) return `a junction has no icon or label: it is drawn as nothing`;
		if (n === M.Group && t === M.String) return "a group's icon is a name in parentheses, such as `(cloud)`";
		if (t === M.Id && this.kind(this.i - 1) === M.Id && this.kind(this.i - 2) === M.In) return `a service, junction or group is in one group`;
		if (t === M.Label && e.includes(M.In)) return "the label comes before `in`";
		if (t === M.Icon && e.includes(M.Label)) return `a service has one icon or text icon`;
		if ((t === M.Icon || t === M.String) && e.includes(M.In)) return "the icon comes before the label and `in`";
		if (t === M.Id && e.includes(M.In)) return `to put it in a group, write \`in ${this.raw()}\``;
	}
	notAnId() {
		let e = this.kind(), t = this.raw().trim();
		if (e === M.Direction) {
			let e = this.kind(this.i + 1) === M.Id && this.glued(this.i) ? t + this.raw(this.i + 1) : t;
			return e === t ? `\`${t}\` is a side, and an id cannot be one: rename it` : `an id cannot start with a capital \`L\`, \`R\`, \`T\` or \`B\`, which reads as a side: rename \`${e}\`, such as \`${e.toLowerCase()}\``;
		}
		if (S6[e] === 1) return `\`${t}\` is a keyword, and an id cannot be one: rename it, such as \`${t}1\``;
		if (e === M.Title) return `an id cannot start with \`title\`, which starts a title: rename \`title${this.glued(this.i) && this.kind(this.i + 1) === M.Id ? this.raw(this.i + 1) : ``}\``;
	}
	notASide(e) {
		return e.length === 1 && x6.has(e.toUpperCase()) ? `sides are capitals: write \`${e.toUpperCase()}\`` : "a side is one capital letter, `L`, `R`, `T` or `B`, followed by `:` and the id";
	}
	endsLine(e) {
		let t = this.kind(e);
		return t === C.Newline || t === C.EOF;
	}
	glued(e) {
		return (this.t.end[e] ?? 0) === (this.t.start[e + 1] ?? -1);
	}
	recover() {
		let e = this.declaring;
		e !== void 0 && this.broken.add(e), super.recover();
	}
	statement(e) {
		this.begin(), super.statement(e);
	}
	begin() {
		this.declaring = void 0, this.statementKind = this.kind(), this.statementStart = this.i;
	}
	header() {
		this.skipNewlines(u6), this.kind() !== M.Architecture && this.kind() !== M.ArchitectureBeta && this.fail([M.Architecture, M.ArchitectureBeta], "an architecture diagram starts with `architecture` or `architecture-beta`");
		let e = this.range(this.i++);
		this.st.statement(`header`, e), this.children.push({
			id: `architecture`,
			type: `Header`,
			range: e
		});
	}
	document() {
		this.eachLine(c6, (e) => {
			if (o6.includes(e)) this.text(e);
			else switch (e) {
				case M.Group:
					this.group();
					break;
				case M.Service:
					this.service();
					break;
				case M.Junction:
					this.junction();
					break;
				case M.Align:
					this.alignment();
					break;
				case M.Id:
					this.raw() === `architecture` && this.endsLine(this.i + 1) && this.fail(c6, b6), this.edge();
					break;
				default: this.fail(c6);
			}
		});
	}
	eol(e = N) {
		this.tested(e);
		let t = this.kind();
		t !== C.EOF && (t !== C.Newline && this.fail(e), this.i++);
	}
	name() {
		let e = this.expect(M.Id);
		return {
			value: this.raw(e),
			range: this.range(e)
		};
	}
	declared() {
		let e = this.name();
		return this.declaring = e.value, e;
	}
	optional(e, t, n) {
		let r = this.accept(e, t);
		return r === void 0 ? void 0 : this.converted(r, n);
	}
	converted(e, t) {
		let n = this.raw(e), r = {
			value: t(n),
			range: this.range(e)
		};
		return t !== x3 && w3(n) && (r.markdown = !0), r;
	}
	parent(e) {
		if (this.accept(M.In, e) !== void 0) return this.name();
	}
	span(e) {
		return {
			start: e,
			end: this.range(this.i - 1).end
		};
	}
	group() {
		let e = this.range(this.i++).start, t = this.declared(), n = d6, r = this.optional(M.Icon, n, x3);
		r && (n = p6);
		let i = this.optional(M.Label, n, S3);
		i && (n = m6);
		let a = this.parent(n);
		a && (n = N);
		let o = this.span(e);
		this.eol(n);
		let s = {
			id: this.id(`group:${t.value}`),
			type: `Group`,
			range: o,
			name: t
		};
		r && (s.icon = r), i && (s.label = i), a && (s.parent = a), this.declare(s, `group`), this.groups.push(s);
	}
	service() {
		let e = this.range(this.i++).start, t = this.declared(), n = f6, r = this.optional(M.String, n, fu), i = r ? void 0 : this.optional(M.Icon, n, x3);
		(r || i) && (n = p6);
		let a = this.optional(M.Label, n, S3);
		a && (n = m6);
		let o = this.parent(n);
		o && (n = N);
		let s = this.span(e);
		this.eol(n);
		let c = {
			id: this.id(`service:${t.value}`),
			type: `Service`,
			range: s,
			name: t
		};
		r && (c.iconText = r), i && (c.icon = i), a && (c.label = a), o && (c.parent = o), this.declare(c, `service`), this.services.push(c);
	}
	junction() {
		let e = this.range(this.i++).start, t = this.declared(), n = [M.In, ...N], r = this.parent(n), i = this.span(e);
		this.eol(r ? N : n);
		let a = {
			id: this.id(`junction:${t.value}`),
			type: `Junction`,
			range: i,
			name: t
		};
		r && (a.parent = r), this.declare(a, `junction`), this.junctions.push(a);
	}
	declare(e, t) {
		this.children.push(e), this.st.statement(t, e.range), this.ids.push({
			name: e.name,
			declaredBy: e.id
		}), e.parent && this.ids.push({ name: e.parent });
	}
	edge() {
		let e = this.kind(this.i + 1);
		e !== M.ArrowGroup && e !== M.Colon && this.accessibilityName(this.range());
		let t = this.name(), n = this.groupMark(h6);
		this.expectOf(M.Colon, n ? [M.Colon] : h6);
		let r = this.side(), i = this.accept(M.ArrowInto, g6) !== void 0, a;
		if (this.accept(M.DashDash, i ? [M.DashDash, M.Dash] : g6) === void 0) {
			this.expectOf(M.Dash, i ? [M.DashDash, M.Dash] : g6);
			let e = this.expect(M.Label);
			a = this.converted(e, S3), this.expect(M.Dash);
		}
		let o = this.accept(M.ArrowInto, _6) !== void 0, s = this.side(o ? [M.Direction] : _6);
		this.expect(M.Colon);
		let c = this.name(), l = this.groupMark(v6), u = this.span(t.range.start);
		this.eol(l ? N : v6);
		let d = (e, t, n, r) => {
			let i = {
				name: e,
				side: t[0],
				sideRange: t[1],
				into: n
			};
			return r && (i.group = r), i;
		}, f = {
			id: this.id(`edge:${t.value}->${c.value}`),
			type: `Edge`,
			range: u,
			lhs: d(t, r, i, n),
			rhs: d(c, s, o, l)
		};
		a && (f.label = a), this.ids.push({ name: t }, { name: c }), this.children.push(f), this.edges.push(f), this.st.statement(`edge`, u);
	}
	groupMark(e) {
		let t = this.accept(M.ArrowGroup, e);
		return t === void 0 ? void 0 : this.range(t);
	}
	side(e = [M.Direction]) {
		let t = this.expectOf(M.Direction, e);
		return [this.raw(t), this.range(t)];
	}
	alignment() {
		let e = this.range(this.i++).start;
		this.tested([M.Row, M.Column]);
		let t = this.kind();
		t !== M.Row && t !== M.Column && this.fail([M.Row, M.Column]), this.i++;
		let n = [this.name(), this.name()];
		for (; this.tested(y6), this.kind() === M.Id;) n.push(this.name());
		let r = this.span(e);
		this.eol(y6);
		let i = {
			id: this.st.ids.statement(`align`),
			type: `Alignment`,
			range: r,
			direction: t === M.Row ? `row` : `column`,
			members: n
		};
		for (let e of n) this.ids.push({ name: e });
		this.children.push(i), this.alignments.push(i), this.st.statement(`align`, r);
	}
	text(e) {
		let t = this.i++, n = this.raw(t), { type: r, word: i } = g3[e] ?? ps, a = Su(this.src, this.range(t));
		this.eol();
		let o = this.texts[i] = _u(r, n), s = this.id(i);
		r === `Title` && (this.titleAstId = s), this.children.push({
			id: s,
			type: r,
			range: a,
			text: o
		}), this.st.statement(i, a);
	}
	model() {
		let { diagnostics: e } = this.st, { model: t, registered: n } = t6({
			groups: this.groups,
			services: this.services,
			junctions: this.junctions,
			edges: this.edges,
			alignments: this.alignments,
			broken: this.broken,
			title: this.texts.title,
			titleAstId: this.titleAstId,
			accTitle: this.texts.accTitle,
			accDescr: this.texts.accDescr,
			frontMatterTitle: this.pre.frontMatter?.title
		}, e);
		this.symbols(n), T3(this.children, t, this.opts, e), e.list.sort((e, t) => e.range.start - t.range.start);
		let r = e.list.filter((e) => e.severity === `warning`);
		return Object.freeze({
			...t,
			warnings: Object.freeze(r)
		});
	}
	symbols(e) {
		for (let t of this.ids) {
			let n = e.get(t.name.value);
			if (!n) continue;
			let r = t.declaredBy !== void 0 && t.declaredBy === n.astId ? `def` : `ref`;
			this.st.symbol(t.name.value, n.kind, t.name.range, r);
		}
		this.st.symbols.sort((e, t) => e.range.start - t.range.start);
	}
};
function nb(e, t = x(e)) {
	let n = d(e, t), r = ``;
	for (let { range: i } of t.directives) if (!(i.end <= n)) {
		if (r.length + i.start - n >= 12) break;
		r += e.slice(n, i.start), n = i.end;
	}
	return (r += e.slice(n, n + 12)).startsWith(`architecture`);
}
const rb = {
	left: `L`,
	right: `R`,
	top: `T`,
	bottom: `B`
}, ib = (e) => e === `L` || e === `R`;
function ab(e, t, n, r = it.arrowTip) {
	let i = n / 2, a, o, s;
	switch (e) {
		case `L`:
			[a, o] = [t.x - n + r, t.y - i], s = [
				n,
				i,
				0,
				n,
				0,
				0
			];
			break;
		case `R`:
			[a, o] = [t.x - r, t.y - i], s = [
				0,
				i,
				n,
				0,
				n,
				n
			];
			break;
		case `T`:
			[a, o] = [t.x - i, t.y - n + r], s = [
				0,
				0,
				n,
				0,
				i,
				n
			];
			break;
		case `B`: [a, o] = [t.x - i, t.y - r], s = [
			i,
			0,
			n,
			n,
			0,
			n
		];
	}
	return s.map((e, t) => e + (t % 2 == 0 ? a : o));
}
function ob(e, t, n, r, i) {
	if (n || !r) return e;
	let { box: a } = r;
	if (r.junction) return ib(t) ? {
		x: a.x,
		y: e.y
	} : {
		x: e.x,
		y: a.y
	};
	if (ib(t) && a.width > i.iconSize) {
		let n = i.iconSize / 2;
		return {
			x: t === `L` ? a.x - n : a.x + n,
			y: e.y
		};
	}
	return e;
}
function sb(e) {
	let t = [];
	for (let n of e) {
		let e = t[t.length - 1];
		if (e && e.x === n.x && e.y === n.y) continue;
		let r = t[t.length - 2];
		r && e && (r.x === e.x && e.x === n.x || r.y === e.y && e.y === n.y) && t.pop(), t.push(n);
	}
	return t;
}
const cb = (e) => {
	let t = 0;
	for (let n = 1; n < e.length; n++) t += Math.hypot(e[n].x - e[n - 1].x, e[n].y - e[n - 1].y);
	return t;
};
function lb(e, t, n, r) {
	let i = r * Math.PI / 180, a = Math.abs(Math.cos(i)), o = Math.abs(Math.sin(i)), s = (t * a + n * o) / 2, c = (t * o + n * a) / 2;
	return {
		x0: e.x - s,
		y0: e.y - c,
		x1: e.x + s,
		y1: e.y + c
	};
}
const ub = (e, t) => Math.hypot(t.x - e.x, t.y - e.y);
function db(e, t, n) {
	let r = t.length, i = ub(t[0], t[1]), a = ub(t[r - 2], t[r - 1]), o = r === 2 && e.lhsInto && e.rhsInto, s = (e) => Math.max(0, Math.min(n.arrow, (o ? e / 2 : e) + n.arrowTip));
	return [s(i), s(a)];
}
function fb({ edge: e, route: t, source: n, target: r, label: i }, a, o, s) {
	let c = t.points, [l, u] = function(e, t) {
		let n = t.ports;
		return [n?.source ? rb[n.source] : e.lhsDir, n?.target ? rb[n.target] : e.rhsDir];
	}(e, t), d = ob(c[0], l, e.lhsGroup, n, a), f = ob(c[c.length - 1], u, e.rhsGroup, r, a), p = sb([
		d,
		...c.slice(1, -1),
		f
	]), m = p.length > 1 ? p : [d, f], [h, g] = db(e, m, a), _ = [];
	e.lhsInto && _.push(ab(l, d, h, a.arrowTip)), e.rhsInto && _.push(ab(u, f, g, a.arrowTip));
	let v = e.lhsInto && h < a.arrow || e.rhsInto && g < a.arrow, y = i && pb({
		edge: e,
		route: t,
		label: i,
		lhs: l,
		rhs: u
	}, m, o, s);
	return {
		ast: e.astId,
		points: m,
		heads: _,
		shrunk: v,
		...y ? { label: y } : {}
	};
}
function pb({ edge: e, route: t, label: n, lhs: r, rhs: i }, a, o, s) {
	let c = t.points, l = a.length - 2;
	if (l > 1) {
		let e = t.label ?? mb(a);
		return {
			box: n,
			at: e,
			angle: 0,
			about: e,
			extent: lb(e, n.width, n.height, 0)
		};
	}
	let u = a[0], d = a[a.length - 1], f = l === 1 ? a[1] : t.label ?? {
		x: (c[0].x + c[c.length - 1].x) / 2,
		y: (c[0].y + c[c.length - 1].y) / 2
	}, p = Math.abs(u.x - d.x), m = Math.abs(u.y - d.y), h = function(e, t) {
		return ib(e) === ib(t) ? ib(e) ? `X` : `Y` : `XY`;
	}(r, i), g = function(e, t, n) {
		return e === `X` ? t : e === `Y` ? n / it.verticalLabelWrap : t / 2;
	}(h, p, m), _ = ba(e.title, e.titleMarkdown, s), v = ye(_.text, o, g > 0 ? g : 1 / 0, s.measurer, {
		..._,
		inline: s.inline,
		role: `edge`
	});
	if (v.lines.length === 0) return;
	if (h === `XY`) {
		let [e, t] = function(e, t) {
			let n = /* @__PURE__ */ new Set([e, t]);
			return n.has(`L`) ? n.has(`T`) ? [1, 1] : [1, -1] : n.has(`B`) ? [-1, -1] : [-1, 1];
		}(r, i), n = -e * t * it.bendLabelTurn, a = (v.width + v.height) / Math.SQRT2, o = {
			x: f.x + e * a / 2,
			y: f.y + t * a / 2
		};
		return {
			box: v,
			at: o,
			angle: n,
			about: o,
			extent: lb(o, v.width, v.height, n)
		};
	}
	let y = o.size + (v.height - v.lineHeight) / 2, ee = {
		x: f.x,
		y: f.y + y
	};
	if (h === `X`) return {
		box: v,
		at: ee,
		angle: 0,
		about: f,
		extent: lb(ee, v.width, v.height, 0)
	};
	let b = {
		x: f.x + y,
		y: f.y
	};
	return {
		box: v,
		at: ee,
		angle: it.verticalLabelTurn,
		about: f,
		extent: lb(b, v.width, v.height, it.verticalLabelTurn)
	};
}
function mb(e) {
	let t = cb(e) / 2, n = 0;
	for (let r = 1; r < e.length; r++) {
		let i = e[r - 1], a = e[r], o = Math.hypot(a.x - i.x, a.y - i.y);
		if (n + o >= t && o > 0) {
			let e = (t - n) / o;
			return {
				x: i.x + (a.x - i.x) * e,
				y: i.y + (a.y - i.y) * e
			};
		}
		n += o;
	}
	return e[0];
}
function hb(e, t, n, r) {
	let { sizes: i, font: a } = t.architecture, o = function(e, t) {
		return {
			edge: e.color(`archEdgeColor`),
			edgeWidth: e.length(`archEdgeWidth`),
			arrow: e.color(`archEdgeArrowColor`),
			border: e.color(`archGroupBorderColor`),
			borderWidth: e.length(`archGroupBorderWidth`),
			dash: String(t),
			text: e.color(`textColor`)
		};
	}(n.theme, i.groupDash), s = gb(e, t, n), c = {
		w: r,
		model: e,
		layout: t,
		ctx: n,
		paint: o,
		sizes: i,
		font: a,
		edges: s,
		bounds: _b(t, s),
		unresolved: []
	};
	vb(c), bb(c), xb(c), wb(c), r.close(), c.unresolved.length > 0 && function(e, t) {
		let n = {
			code: `ICON_NOT_RENDERED`,
			message: `Icons not rendered: ${d3([...new Set(t)])}. Architecture draws database, server, disk, internet, cloud, blank and unknown itself; any other icon needs an icons extension with its pack (logos:aws or logos-aws). Each is drawn as a "?" square.`
		};
		e.inline ? e.inline.warn(n) : e.warn(n);
	}(n, c.unresolved);
	let l = s.filter((e) => e.points.length < 2).map((e) => e.ast);
	l.length > 0 && n.warn({
		code: et,
		message: `The layout engine routed no line for ${d3(l)}; ${l.length === 1 ? `it is` : `they are`} left out of the drawing.`
	});
	let u = s.filter((e) => e.shrunk).length;
	u > 0 && n.warn({
		code: Te,
		message: `The arrowheads of ${String(u)} edge${u === 1 ? `` : `s`} were shrunk to fit their line: at architecture.iconSize ${String(i.iconSize)} they are longer than the line's end.`
	});
}
function gb(e, t, n) {
	let { sizes: r, font: i, edges: a } = t.architecture, o = new Set(e.junctions.map((e) => e.id)), s = (e) => {
		let n = t.nodes.get(e);
		return n && {
			box: n,
			junction: o.has(e)
		};
	};
	return a.map((a) => {
		let o = e.edges[a.index], c = t.edges.get(a.id);
		if (!c || c.points.length < 2) return {
			ast: o.astId,
			points: [],
			heads: [],
			shrunk: !1
		};
		let l = s(o.lhsId), u = s(o.rhsId);
		return fb({
			edge: o,
			route: c,
			...l ? { source: l } : {},
			...u ? { target: u } : {},
			...a.label ? { label: a.label } : {}
		}, r, i, n);
	});
}
function _b(e, t) {
	let n = 0, r = 0, i = e.width, a = e.height, o = (e, t) => {
		n = Math.min(n, e), r = Math.min(r, t), i = Math.max(i, e), a = Math.max(a, t);
	};
	for (let e of t) {
		for (let t of e.heads) for (let e = 0; e + 1 < t.length; e += 2) o(t[e], t[e + 1]);
		e.label && (o(e.label.extent.x0, e.label.extent.y0), o(e.label.extent.x1, e.label.extent.y1));
	}
	return {
		x0: Math.floor(n),
		y0: Math.floor(r),
		x1: Math.ceil(i),
		y1: Math.ceil(a)
	};
}
function vb({ w: e, model: t, ctx: n, bounds: r }) {
	let { theme: i, config: a } = n, o = a.architecture ?? {}, s = {
		"font-family": i.font(),
		"font-size": i.length(`fontSize`)
	};
	oa(e, n, {
		name: `architecture`,
		viewBox: [
			r.x0,
			r.y0,
			Math.max(1, r.x1 - r.x0),
			Math.max(1, r.y1 - r.y0)
		],
		maxWidth: o.useMaxWidth !== !1,
		title: t.accTitle,
		desc: t.accDescr,
		attrs: s
	});
}
function yb({ w: e, paint: t }, n, r, i, a, o) {
	e.open(`g`, {
		class: `architecture-service-label`,
		"data-id": n,
		transform: o && o.angle !== 0 ? re(o.angle, o.about.x, o.about.y) : void 0
	}), e.label(r, i, a, { fill: t.text }), e.close();
}
function bb(e) {
	let { w: t, paint: n, edges: r } = e;
	t.open(`g`, { class: `architecture-edges` });
	for (let i of r) {
		let { ast: r } = i;
		if (t.open(`g`), i.points.length < 2) {
			t.leaf(`path`, {
				class: `edge`,
				"data-id": r,
				"data-ast": r
			}), t.close();
			continue;
		}
		let a = t.path();
		i.points.forEach((e, t) => t === 0 ? a.moveTo(e.x, e.y) : a.lineTo(e.x, e.y)), t.plainEdge({
			class: `edge`,
			"data-id": r,
			"data-ast": r,
			d: a.done(),
			fill: `none`,
			stroke: n.edge,
			"stroke-width": n.edgeWidth
		});
		for (let e of i.heads) t.leaf(`polygon`, {
			class: `arrow`,
			"data-id": r,
			points: e,
			fill: n.arrow
		});
		i.label && yb(e, r, i.label.box, i.label.at.x, i.label.at.y, i.label), t.close();
	}
	t.close();
}
function xb(e) {
	let { w: t, layout: n } = e, r = n.architecture.nodes;
	t.open(`g`, { class: `architecture-services` });
	for (let t of r) t.kind === `service` && Sb(e, t);
	for (let t of r) t.kind === `junction` && Cb(e, t);
	t.close();
}
function Sb(e, t) {
	let { w: n, model: r, layout: i, ctx: a, paint: o, sizes: s, font: c } = e, l = i.nodes.get(t.id);
	if (!l) return;
	let u = r.services[t.index], d = s.iconSize;
	n.open(`g`, {
		class: `architecture-service`,
		"data-id": u.astId,
		"data-ast": u.astId,
		transform: se(l.x - d / 2, l.y - l.height / 2)
	}), t.label && yb(e, u.astId, t.label, s.labelAt.x, s.labelAt.y + t.label.height / 2);
	let f = {
		x: 0,
		y: 0
	};
	if (u.icon !== void 0) u3(n, a, u.icon, d, f) && e.unresolved.push(u.icon);
	else if (u.iconText) (function(e, t, n, r) {
		l3(e, `blank`, n, r), t && e.label(t, r.x + n / 2, r.y + n / 2, {
			class: `node-icon-text`,
			fill: h4
		});
	})(n, p3(u.iconText, u.iconTextMarkdown, s, c, a), d, f);
	else {
		let e = s.serviceCorner, t = n.path().moveTo(0, d).lineTo(0, e).quadTo(0, 0, e, 0).lineTo(d - e, 0).quadTo(d, 0, d, e).lineTo(d, d).close().done();
		n.leaf(`path`, {
			class: `node-bkg`,
			d: t,
			fill: `none`,
			stroke: o.border,
			"stroke-width": o.borderWidth,
			"stroke-dasharray": o.dash
		});
	}
	n.close();
}
function Cb({ w: e, model: t, layout: n, sizes: r }, i) {
	let a = n.nodes.get(i.id);
	if (!a) return;
	let o = t.junctions[i.index], s = r.iconSize;
	e.open(`g`, {
		class: `architecture-junction`,
		"data-id": o.astId,
		"data-ast": o.astId,
		transform: se(a.x - s / 2, a.y - s / 2)
	}), e.leaf(`rect`, {
		width: s,
		height: s,
		"fill-opacity": 0
	}), e.close();
}
function wb(e) {
	let { w: t, model: n, layout: r, ctx: i, paint: a, sizes: o } = e;
	t.open(`g`, { class: `architecture-groups` });
	for (let s of r.architecture.groups) {
		let c = r.groups.get(s.id);
		if (!c) continue;
		let l = n.groups[s.index];
		if (t.open(`g`, {
			class: `architecture-group`,
			"data-id": l.astId,
			"data-ast": l.astId
		}), t.leaf(`rect`, {
			class: `node-bkg`,
			x: c.x - c.width / 2,
			y: c.y - c.height / 2,
			width: c.width,
			height: c.height,
			fill: `none`,
			stroke: a.border,
			"stroke-width": a.borderWidth,
			"stroke-dasharray": a.dash
		}), s.title) {
			let n = c.title.x - s.title.width / 2, r = c.title.y, a = l.icon === void 0 ? 0 : o.groupIcon;
			if (l.icon !== void 0) {
				let o = {
					x: n,
					y: r - a / 2
				};
				u3(t, i, l.icon, a, o) && e.unresolved.push(l.icon);
			}
			if (s.label) {
				let t = n + a + o.groupLabelGap;
				yb(e, l.astId, Tb(s.label), t + s.label.width / 2, r);
			}
		}
		t.close();
	}
	t.close();
}
function Tb(e) {
	return e.left ? e : {
		...e,
		left: !0
	};
}
const Eb = function(e) {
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
}(`archEdgeColor aec color - archEdgeArrowColor aea color - archEdgeWidth aew length - archGroupBorderColor agc color - archGroupBorderWidth agw length -`), e8 = { tokens: {
	archEdgeWidth: 3,
	archGroupBorderWidth: 2
} }, t8 = {
	vars: Eb,
	rules: { light: {
		archEdgeColor: `lineColor`,
		archEdgeArrowColor: `archEdgeColor`,
		archGroupBorderColor: `inline(calloutBorder, primaryBorderColor)`
	} },
	families: {
		classic: {
			...e8,
			rules: {
				archEdgeColor: `defaultLinkColor`,
				archEdgeArrowColor: `archEdgeColor`
			}
		},
		redux: e8,
		indigo: { fallback: `redux` },
		neo: { fallback: `redux` }
	}
}, n8 = {
	id: `architecture`,
	formats: [`svg`, `ascii`],
	[vn]: () => Promise.resolve(mn).then((e) => e.layoutCells),
	layoutKind: `graph`,
	layoutEngine: sn,
	configDefaults: on,
	detector: (e) => nb(e),
	parse: (e, t) => {
		let { maxNodes: n, maxEdges: r, maxDepth: i } = t.limits ?? ne(t.config);
		return eb(e, {
			preprocessed: t.preprocessed,
			maxNodes: n,
			maxEdges: r,
			maxDepth: i
		});
	},
	labels: function(e) {
		let t = [];
		for (let n of e.groups) n.title !== void 0 && t.push(n.title);
		for (let n of e.services) n.title !== void 0 && t.push(n.title), n.iconText && t.push(n.iconText);
		for (let n of e.edges) n.title !== void 0 && t.push(n.title);
		return t;
	},
	icons: function(e) {
		let t = /* @__PURE__ */ new Set();
		for (let n of [...e.groups, ...e.services]) n.icon !== void 0 && !s3(n.icon) && t.add(n.icon);
		return [...t].map((e) => ({
			name: e,
			fallbackPrefix: p4
		}));
	},
	layout: (e, t) => Ei(e, t, Ti),
	render: (e, t, n, r) => hb(e, t, n, r),
	theme: t8
};
var r8 = e({
	architecture: () => n8,
	default: () => n8
});
const i8 = {
	dash: `3, 3`,
	lineWidth: .75,
	dotOpacity: .5
}, a8 = (e) => (t, n, r, i, a, o) => eo(e).draw(t, n, r, i, a, o.pads), o8 = {
	rounded: (e, t, n, r, i, a) => function(e, t, n, r, i) {
		e.outline(`node`, `rect`, {
			x: -t / 2,
			y: -n / 2,
			width: t,
			height: n,
			rx: i > 0 ? i : void 0,
			...r
		});
	}(e, t, n, r, ir(`rounded`, t, n, a)),
	"fr-rect": a8(`fr-rect`),
	"lean-r": a8(`lean-r`),
	diam: a8(`diam`),
	"lin-doc": (e, t, n, r, i) => {
		let a = t / 2, o = n / 2 - nn.depth, s = nn.control;
		bo(e, t, n, r);
		let c = -a + 8, l = a > 0 ? Math.max(0, a - 8) / a : 0;
		ea(e, [
			c,
			-n / 2,
			c,
			o + 2 * s * l * (1 - l)
		], i);
	},
	hex: a8(`hex`),
	collapsedGroup: (e, t, n, r, i, a) => e.outline(`node`, `rect`, {
		class: `flow-collapsed`,
		x: -t / 2,
		y: -n / 2,
		width: t,
		height: n,
		rx: ir(`collapsedGroup`, t, n, a),
		...r
	})
};
function s8(e, t, n, r, i) {
	let a = xe.card, o = n / 2 - a.pad - a.row;
	e.outline(`divider`, `line`, {
		class: `collapsed-separator`,
		x1: -t / 2 + a.inset,
		y1: o,
		x2: t / 2 - a.inset,
		y2: o,
		"stroke-width": i8.lineWidth,
		"stroke-dasharray": i8.dash,
		...r
	});
	for (let t = -1; t <= 1; t++) e.outline(`mark`, `circle`, {
		class: `collapsed-indicator`,
		cx: t * a.dotGap,
		cy: o + a.row / 2,
		r: a.dot,
		opacity: i8.dotOpacity,
		...i
	});
}
const c8 = (e) => o8[e], l8 = (e) => eo(e).plain === !0;
function u8(e, t, n) {
	let r = xs(e), i = Tl(e, () => t.nodes.some((e) => l8(e.shape))), a = t.groups.length > 0 ? {
		stroke: e.outline(`nodeBorder`),
		text: e.color(`titleColor`)
	} : void 0, o = t.nodes.some((e) => e.shape === `collapsedGroup`) ? {
		separator: e.color(`flowContainerStroke`),
		dots: e.color(`nodeBorder`)
	} : void 0, s = e.palette(`borderColorArray`);
	return {
		heads: r,
		node: i,
		frame: a,
		card: o,
		palette: s.length > 0 ? {
			size: s.length,
			slotOf: la(e)
		} : void 0,
		edgeLabel: t.edges.some((e) => e.label.width > 0) ? {
			fill: e.color(`agentflowEdgeLabelBackground`),
			text: e.color(`agentflowEdgeLabelColor`)
		} : void 0,
		title: n ? e.color(`textColor`) : void 0
	};
}
const d8 = {
	tool: 0,
	task: 1,
	decision: 2,
	input: 3,
	refdoc: 4,
	connector: 5,
	action: 6
}, f8 = (e, t) => e.slotOf(d8[t]), p8 = (e, t) => e.slotOf((7 + t % Math.max(1, e.size - 7)) % e.size);
function m8(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.flows) {
		if (n.parent === void 0) continue;
		let e = t.get(n.parent);
		e || t.set(n.parent, e = []), e.push(n.id);
	}
	let n = /* @__PURE__ */ new Map();
	for (let r of e.flows) {
		if (r.parent !== void 0) continue;
		let e = [r.id];
		for (; e.length > 0;) {
			let r = e.pop();
			if (n.has(r)) continue;
			n.set(r, n.size);
			let i = t.get(r);
			if (i) for (let t = i.length - 1; t >= 0; t--) e.push(i[t]);
		}
	}
	for (let t of e.flows) n.has(t.id) || n.set(t.id, n.size);
	return n;
}
function h8(e, t, n, r) {
	let i = t.agentflow, a = function(e, t, n) {
		return ma(e.title, t.width, t.agentflow.titleTopMargin, n, 18);
	}(e, t, n), o = {
		w: r,
		layout: t,
		prepared: i,
		ctx: n,
		paint: u8(n.theme, i, a !== void 0),
		order: m8(e)
	};
	g8(o, e, a);
	let { frame: s, edgeLabel: c, title: l } = o.paint;
	s && v8(o, s), r.open(`g`, {
		class: `edgePaths`,
		fill: `none`,
		stroke: o.paint.node.line,
		"stroke-width": o.paint.node.strokeWidth,
		"stroke-linecap": `round`
	});
	for (let e of i.edges) x8(o, e);
	if (r.close(), r.open(`g`, { class: `edgeLabels` }), c) for (let e of i.edges) S8(o, e, c);
	r.close();
	let u = new Map(e.tooltips);
	r.open(`g`, {
		class: `nodes`,
		fill: o.paint.node.text
	});
	for (let e of i.nodes) E8(o, e, u.get(e.id));
	r.close(), a && l && function(e, t, n) {
		e.label(t.label, t.x, t.y, {
			class: `agentflowTitleText`,
			fill: n,
			"font-size": 18
		});
	}(r, a, l), r.close();
}
function g8({ w: e, layout: t, ctx: n, paint: r }, i, a) {
	oa(e, n, {
		name: `agentflow`,
		viewBox: mo(t, a, t.agentflow.graph.diagramPadding ?? 0),
		maxWidth: n.config.agentflow?.useMaxWidth !== !1,
		title: i.accTitle,
		desc: i.accDescr,
		attrs: {
			"font-family": r.node.font,
			"font-size": r.node.fontSize
		}
	});
}
function _8({ paint: e, order: t }, n) {
	let r = t.get(n);
	return e.palette && r !== void 0 ? p8(e.palette, r) : void 0;
}
function v8(e, t) {
	let { w: n, layout: r, prepared: i, ctx: a, paint: o } = e, s = (a.units ?? be).builder.titlePad;
	n.open(`g`, { class: `clusters` });
	for (let a of i.groups) {
		let c = r.groups.get(a.id);
		if (!c) continue;
		let l = _8(e, a.id), u = c.y - c.height / 2;
		n.open(`g`, {
			class: `cluster flow-cluster` + er(a.classes),
			"data-id": a.id,
			"data-ast": a.ast,
			"data-color-id": l?.id
		}), n.outline(`group`, `rect`, {
			x: c.x - c.width / 2,
			y: u,
			width: c.width,
			height: c.height,
			rx: xe.flowRadius,
			fill: l?.fill ?? `none`,
			stroke: l?.stroke ?? t.stroke,
			"stroke-width": .75,
			filter: o.node.shadow,
			...a.style.shape
		}), y8(e, a, t, c.title.x, u + i.titleMargin.top + s / 2), n.close();
	}
	n.close();
}
function y8({ w: e, ctx: t }, n, r, i, a) {
	let o = n.style.shape.fill;
	e.label(n.label, i, a + n.label.height / 2, {
		class: `cluster-label`,
		fill: o && t.theme.ink(o) || r.text,
		...n.style.text
	});
}
function b8(e, t, n) {
	let r = e.edge.stroke === `dotted`;
	return {
		class: function(e, t) {
			let n = e.edge;
			return `flowchart-link edge-thickness-normal edge-pattern-${n.stroke === `dotted` ? `dotted` : `solid`}${t ? ` edge-animation-${n.animation ?? `fast`}` : ``}${er(n.classes)}`;
		}(e, n),
		"data-id": e.edge.id,
		"data-ast": e.edge.ast,
		d: t,
		"stroke-dasharray": r ? `2` : void 0,
		"stroke-linecap": r && !n ? `butt` : void 0,
		...e.style.shape,
		...n && {
			"stroke-dasharray": `9,5`,
			"stroke-dashoffset": void 0
		},
		fill: `none`
	};
}
function x8({ w: e, layout: t, paint: n }, r) {
	let i = t.edges.get(r.id);
	if (!i || i.points.length < 2) return;
	let a = r.edge, o = pr(e, i, r, bl(r.start, n.heads), bl(r.end, n.heads)), s = a.animate === !0 || a.animation !== void 0;
	s && (e.open(`g`), an(e, a)), e.outline(`edge`, `path`, b8(r, o.d, s));
	let c = {
		fill: r.style.shape.stroke ?? n.node.arrow,
		opacity: r.style.shape.opacity,
		"fill-opacity": r.style.shape[`stroke-opacity`]
	}, l = {
		x: o.sx,
		y: o.sy,
		dx: o.sdx,
		dy: o.sdy
	};
	yl(e, r.start, l, c, n.heads, !0);
	let u = {
		x: o.ex,
		y: o.ey,
		dx: o.edx,
		dy: o.edy
	};
	yl(e, r.end, u, c, n.heads, !0), s && e.close();
}
function S8({ w: e, layout: t, ctx: n, paint: { node: r } }, i, a) {
	let o = t.edges.get(i.id)?.label;
	o && i.label.width !== 0 && Sr(e, i.label, o, i.edge.id, {
		fill: a.fill,
		stroke: i.style.shape.stroke ?? r.line,
		text: {
			fill: a.text,
			...i.style.text
		},
		patch: (n.units ?? be).builder.labelPatch
	});
}
function C8(e, t) {
	if (t.shape === `collapsedGroup`) return _8(e, t.id);
	let n = e.paint.palette;
	return n && t.vertex ? f8(n, t.vertex.kind) : void 0;
}
function w8({ paint: e }, t, n) {
	return {
		fill: n?.fill ?? e.node.fill,
		stroke: n?.stroke ?? e.node.stroke,
		"stroke-width": e.node.strokeWidth,
		filter: e.node.shadow,
		...t.style.shape
	};
}
function T8({ paint: e }, t, n) {
	let r = {
		stroke: n.stroke,
		"stroke-width": n[`stroke-width`]
	};
	return nu(e.node, r, l8(t.shape));
}
function E8(e, t, n) {
	let { w: r, layout: i, prepared: a, ctx: o, paint: s } = e, c = i.nodes.get(t.id);
	if (!c) return;
	let l = t.vertex, u = t.shape === `collapsedGroup`, d = C8(e, t);
	r.open(`g`, {
		class: (u ? `node` : `node default af-kind-${l?.kind ?? `task`}`) + er(t.classes),
		"data-id": t.id,
		"data-ast": t.ast,
		"data-color-id": u ? d?.id : void 0,
		transform: se(c.x, c.y)
	}), n && po(r, `title`, n);
	let f = function(e, t) {
		let n = t.vertex?.link;
		if (n !== void 0) return pe(n, {
			securityLevel: e.securityLevel,
			linkSchemes: e.linkSchemes,
			warn: (t) => e.warn(t)
		});
	}(o, t);
	f && r.open(`a`, {
		href: f,
		target: de(l?.linkTarget, (e) => o.warn(e))
	});
	let p = w8(e, t, d), m = T8(e, t, p), h = fi({
		width: t.w,
		height: t.h
	}, c);
	if (c8(t.shape)(r, h.width, h.height, p, m, a.geometry), u && s.card) {
		let e = { stroke: s.card.separator }, t = {
			fill: s.card.dots,
			filter: s.node.shadow
		};
		s8(r, h.width, h.height, e, t);
	}
	let g = t.style.shape.fill;
	r.label(t.label, 0, t.dy, {
		fill: g ? o.theme.ink(g) : void 0,
		...t.style.text
	}), f && r.close(), r.close();
}
const ex = {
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
	}(`flowContainerStroke afc color - agentflowEdgeLabelBackground aeb color - agentflowEdgeLabelColor ael color -`),
	rules: { light: {
		flowContainerStroke: `secondaryBorderColor`,
		agentflowEdgeLabelBackground: `edgeLabelBackground`,
		agentflowEdgeLabelColor: `contrast(agentflowEdgeLabelBackground, textColor, contrast(agentflowEdgeLabelBackground, #000000, #ffffff))`
	} }
}, tx = (e) => e.limits ?? ne(e.config), nx = {
	id: `agentflow`,
	formats: [`svg`, `ascii`],
	layoutKind: `graph`,
	configDefaults: rn,
	theme: ex,
	detector: dr,
	parse: (e, t) => {
		let n = tx(t), r = t.config.maxTextSize;
		return ua(e, {
			preprocessed: t.preprocessed,
			maxEdges: n.maxEdges,
			maxNodes: n.maxNodes,
			maxDepth: n.maxDepth,
			inheritDir: t.config.flowchart?.inheritDir === !0,
			...typeof r == `number` ? { maxTextSize: r } : {},
			claims: t.claims
		});
	},
	labels: function(e) {
		return [
			...e.vertices.map((e) => e.text),
			...e.edges.map((e) => e.text),
			...e.flows.map((e) => e.title)
		];
	},
	layout: (e, t) => wi(e, t),
	render: (e, t, n, r) => h8(e, t, n, r)
};
var rx = e({
	agentflow: () => nx,
	default: () => nx
});
const ix = /^c4-beta(?![\w-])/;
function ax(e, t = x(e)) {
	let n = d(e, t);
	return ix.test(e.slice(n, n + 8));
}
const ox = `C4_UNKNOWN_END`, sx = `C4_COLOR_INVALID`, cx = {
	useMaxWidth: !0,
	diagramMarginX: 50,
	diagramMarginY: 10,
	c4ShapeMargin: 50,
	c4ShapePadding: 20,
	width: 216,
	height: 60,
	boxMargin: 10,
	c4ShapeInRow: 4,
	nextLinePaddingX: 0,
	c4BoundaryInRow: 2,
	personFontSize: 14,
	personFontWeight: `normal`,
	external_personFontSize: 14,
	external_personFontWeight: `normal`,
	systemFontSize: 14,
	systemFontWeight: `normal`,
	external_systemFontSize: 14,
	external_systemFontWeight: `normal`,
	system_dbFontSize: 14,
	system_dbFontWeight: `normal`,
	external_system_dbFontSize: 14,
	external_system_dbFontWeight: `normal`,
	system_queueFontSize: 14,
	system_queueFontWeight: `normal`,
	external_system_queueFontSize: 14,
	external_system_queueFontWeight: `normal`,
	boundaryFontSize: 14,
	boundaryFontWeight: `normal`,
	messageFontSize: 12,
	messageFontWeight: `normal`,
	containerFontSize: 14,
	containerFontWeight: `normal`,
	external_containerFontSize: 14,
	external_containerFontWeight: `normal`,
	container_dbFontSize: 14,
	container_dbFontWeight: `normal`,
	external_container_dbFontSize: 14,
	external_container_dbFontWeight: `normal`,
	container_queueFontSize: 14,
	container_queueFontWeight: `normal`,
	external_container_queueFontSize: 14,
	external_container_queueFontWeight: `normal`,
	componentFontSize: 14,
	componentFontWeight: `normal`,
	external_componentFontSize: 14,
	external_componentFontWeight: `normal`,
	component_dbFontSize: 14,
	component_dbFontWeight: `normal`,
	external_component_dbFontSize: 14,
	external_component_dbFontWeight: `normal`,
	component_queueFontSize: 14,
	component_queueFontWeight: `normal`,
	external_component_queueFontSize: 14,
	external_component_queueFontWeight: `normal`,
	wrap: !0,
	wrapPadding: 10,
	person_bg_color: `#08427B`,
	person_border_color: `#073B6F`,
	external_person_bg_color: `#686868`,
	external_person_border_color: `#8A8A8A`,
	system_bg_color: `#1168BD`,
	system_border_color: `#3C7FC0`,
	system_db_bg_color: `#1168BD`,
	system_db_border_color: `#3C7FC0`,
	system_queue_bg_color: `#1168BD`,
	system_queue_border_color: `#3C7FC0`,
	external_system_bg_color: `#999999`,
	external_system_border_color: `#8A8A8A`,
	external_system_db_bg_color: `#999999`,
	external_system_db_border_color: `#8A8A8A`,
	external_system_queue_bg_color: `#999999`,
	external_system_queue_border_color: `#8A8A8A`,
	container_bg_color: `#438DD5`,
	container_border_color: `#3C7FC0`,
	container_db_bg_color: `#438DD5`,
	container_db_border_color: `#3C7FC0`,
	container_queue_bg_color: `#438DD5`,
	container_queue_border_color: `#3C7FC0`,
	external_container_bg_color: `#B3B3B3`,
	external_container_border_color: `#A6A6A6`,
	external_container_db_bg_color: `#B3B3B3`,
	external_container_db_border_color: `#A6A6A6`,
	external_container_queue_bg_color: `#B3B3B3`,
	external_container_queue_border_color: `#A6A6A6`,
	component_bg_color: `#85BBF0`,
	component_border_color: `#78A8D8`,
	component_db_bg_color: `#85BBF0`,
	component_db_border_color: `#78A8D8`,
	component_queue_bg_color: `#85BBF0`,
	component_queue_border_color: `#78A8D8`,
	external_component_bg_color: `#CCCCCC`,
	external_component_border_color: `#BFBFBF`,
	external_component_db_bg_color: `#CCCCCC`,
	external_component_db_border_color: `#BFBFBF`,
	external_component_queue_bg_color: `#CCCCCC`,
	external_component_queue_border_color: `#BFBFBF`
}, lx = {
	useMaxWidth: !0,
	diagramPadding: 10,
	showStereotypes: !0
}, P = {
	sectionGap: 3,
	minWrapWidth: 32,
	typeScale: .75,
	descrScale: .82,
	boundaryLabelTop: 8,
	boundaryTypeGap: 5,
	boundaryDescrGap: 20,
	boundaryLabelGrow: 2,
	boundaryDescrShrink: 2,
	minFontSize: 1,
	boundaryHeadPadX: 16,
	boundaryRadius: 2.5,
	titleRow: 60,
	titleFontSize: 16,
	shapeRadius: 12,
	personHead: 26,
	personHeadRadius: 13,
	personHeadCentre: 14,
	frameInset: 8,
	loop: 28,
	loopLabelGap: 4,
	loopRoom: 64,
	loopSpread: 10,
	loopSpreadInset: 4,
	lane: 20,
	laneStep: 7,
	corner: 8,
	lean: 30,
	narrow: 88,
	wide: 160,
	textLabelPad: 8,
	near: 6,
	frameNear: 3,
	portStep: 12,
	portInset: 8,
	pairShift: 7,
	labelEdge: 8,
	tagClear: 6,
	tagSlack: 1,
	onLineTolerance: 1e-6,
	arrow: 10,
	maxOffset: 2e3,
	slide: [
		.5,
		.4,
		.6,
		.3,
		.7,
		.2,
		.8
	],
	fineSlide: [
		.5,
		.45,
		.55,
		.4,
		.6,
		.35,
		.65,
		.3,
		.7,
		.25,
		.75,
		.2,
		.8
	],
	besideGap: 2,
	leanSlack: 14,
	besideSteps: 8,
	fineSplit: 2,
	tagSplit: 4,
	lineCover: .5,
	besideStepCost: .5,
	careBudget: 2e6,
	laneTries: 4,
	portCandidates: 4,
	portTries: 9,
	acrossTries: 9,
	laneSplit: 4,
	elbowCrossingCost: 1e6,
	detourCrossingCost: 8,
	channelBend: 100,
	channelCrossing: 50
}, ux = {
	normal: 400,
	bold: 700
}, dx = [
	`person`,
	`system`,
	`system_db`,
	`system_queue`,
	`container`,
	`container_db`,
	`container_queue`,
	`component`,
	`component_db`,
	`component_queue`
].flatMap((e) => [e, `external_${e}`]), fx = [
	`node`,
	`nodeL`,
	`nodeR`
], px = [
	`rel`,
	`birel`,
	`rel_u`,
	`rel_d`,
	`rel_l`,
	`rel_r`,
	`rel_b`
], mx = (e) => e.startsWith(`external_`), hx = (e) => mx(e) ? e.slice(9) : e;
function gx(e) {
	let [t, n] = hx(e).split(`_`);
	return n ? {
		family: t,
		store: n
	} : { family: t };
}
const _x = /^`[^`]*`$/, vx = (e) => _x.test(e);
function yx(e) {
	let t = cx[e];
	if (t === void 0) throw Error(`The c4 config section has no default for ${e}`);
	return t;
}
const bx = /_(?:bg|border)_color$/, xx = Object.fromEntries(Object.entries(cx).filter(([e]) => !bx.test(e))), Sx = {
	diagramMarginX: yx(`diagramMarginX`),
	diagramMarginY: yx(`diagramMarginY`),
	c4ShapeMargin: yx(`c4ShapeMargin`),
	c4ShapePadding: yx(`c4ShapePadding`),
	width: yx(`width`),
	nextLinePaddingX: yx(`nextLinePaddingX`),
	c4ShapeInRow: yx(`c4ShapeInRow`),
	c4BoundaryInRow: yx(`c4BoundaryInRow`),
	wrap: yx(`wrap`)
}, Cx = [
	`diagramMarginX`,
	`diagramMarginY`,
	`c4ShapeMargin`,
	`c4ShapePadding`,
	`width`
];
function wx(e) {
	let t = e.c4;
	return typeof t == `object` && t ? t : {};
}
function Tx(e) {
	let t = e.c4beta;
	return typeof t == `object` && t ? t : {};
}
function Ex(e) {
	let t = lx.diagramPadding;
	if (t === void 0) throw Error(`The c4beta config section has no diagramPadding`);
	return nr(Tx(e).diagramPadding, 0) ?? t;
}
function e5(e) {
	let t = wx(e), n = { ...Sx };
	for (let e of Cx) {
		let r = nr(t[e]);
		r !== void 0 && r >= 0 && (n[e] = r);
	}
	let r = nr(t.nextLinePaddingX);
	r !== void 0 && (n.nextLinePaddingX = r);
	for (let e of [`c4ShapeInRow`, `c4BoundaryInRow`]) {
		let r = nr(t[e]);
		r !== void 0 && Number.isInteger(r) && r >= 1 && (n[e] = r);
	}
	let i = e.wrap, a = typeof t.wrap == `boolean` ? t.wrap : Sx.wrap, o = typeof i == `boolean` ? i : a;
	return {
		...n,
		wrap: o,
		wrapAll: i === !0
	};
}
function t5(e, t, n) {
	let r = wx(e), i = (e) => {
		let i = Number(yx(`${e}FontSize`)), a = `${e}FontFamily`, o = r[a], s;
		typeof o == `string` && o.trim() !== `` && (s = fe([`font-family:` + o]).text[`font-family`]) === void 0 && n({
			code: `STYLE_VALUE_DROPPED`,
			message: `Dropped c4.${a} ${JSON.stringify(o)}: it is not a font family Mermaid allows`,
			path: `c4.${a}`
		});
		let c = he(r[`${e}FontSize`], i);
		return {
			family: s ?? t,
			size: c !== void 0 && c > 0 ? c : i,
			weight: ai(r[`${e}FontWeight`], ux.bold, ux.normal)
		};
	}, a = new Map(dx.map((e) => [e, i(e)]));
	return {
		element: (e) => a.get(e) ?? a.get(`person`),
		boundary: i(`boundary`),
		message: i(`message`)
	};
}
const n5 = {
	c4ShapePadding: {
		x: 2,
		y: 1
	},
	c4ShapeMargin: {
		x: 2,
		y: 2
	}
};
function r5(e, t) {
	let n = {
		ascent: t.y,
		descent: 0,
		lineHeight: t.y
	};
	return {
		id: `c4-cells-${e.id}`,
		width: (n, r, i) => e.width(n, r, i) * t.x,
		metrics: () => n
	};
}
function i5(e, t, n) {
	let r = t.pxPerUnit, i = {
		c4ShapePadding: e.c4ShapePadding,
		c4ShapeMargin: e.c4ShapeMargin
	}, a = {
		...e,
		c4ShapePadding: i.c4ShapePadding + t.builder.nodePad.y * r.y
	};
	for (let e of [`c4ShapePadding`, `c4ShapeMargin`]) {
		let t = Math.max(n5[e].x * r.x, n5[e].y * r.y);
		a[e] >= t || (n({
			code: `C4_CONFIG_IGNORED`,
			path: `c4.${e}`,
			message: `c4.${e} ${i[e]} leaves too little room in text output; ${t} is used.`
		}), a[e] = t);
	}
	return a;
}
function a5(e, t) {
	let n = 2 * n5.c4ShapePadding.x * t.x, r = 2 * n5.c4ShapePadding.y * t.y, i = (e) => ({
		x: Math.max(e.x, n),
		y: Math.max(e.y, r)
	});
	return {
		...e,
		figure: !1,
		cylinder: i(e.cylinder),
		queue: i(e.queue),
		subroutine: i(e.subroutine)
	};
}
function o5(e) {
	let { builder: t, pxPerUnit: n } = e ?? be;
	return {
		x: t.labelPatch.x * n.x,
		y: t.labelPatch.y * n.y
	};
}
const s5 = /* @__PURE__ */ new Map([
	[`person`, `person`],
	[`box`, `rounded`],
	[`rounded`, `rounded`],
	[`cylinder`, `cyl`],
	[`database`, `cyl`],
	[`db`, `cyl`],
	[`queue`, `h-cyl`],
	[`pipe`, `h-cyl`],
	[`component`, `fr-rect`]
]), c5 = (e) => e === void 0 ? void 0 : s5.get(e.toLowerCase());
function l5(e) {
	let t = c5(e.shape) ?? c5(e.sprite);
	if (t) return t;
	for (let t of e.tags?.split(`,`) ?? []) {
		let e = c5(t.trim());
		if (e) return e;
	}
	let { family: n, store: r } = gx(e.kind);
	return n === `person` ? `person` : r === `db` ? `cyl` : r === `queue` ? `h-cyl` : `rounded`;
}
function u5({ x: e, y: t, width: n, height: r }, i = !0) {
	if (!i) return {
		head: {
			cx: e + n / 2,
			cy: t + P.personHeadCentre,
			r: P.personHeadRadius
		},
		body: {
			x: e,
			y: t + P.personHead,
			width: n,
			height: r - P.personHead
		}
	};
	let a = da(n), o = fa(a);
	return {
		head: {
			cx: e + n / 2,
			cy: t + a,
			r: a
		},
		body: {
			x: e,
			y: t + o,
			width: n,
			height: r - o
		}
	};
}
function d5(e) {
	if (e.form !== `person`) return [e];
	let { head: t, body: n } = u5(e);
	return [{
		x: t.cx - t.r,
		y: t.cy - t.r,
		width: 2 * t.r,
		height: 2 * t.r
	}, n];
}
function f5(e) {
	return e.form === `person` ? {
		...u5(e).body,
		form: `rounded`
	} : e;
}
function p5(e, t, n, { pad: r, least: i, figure: a, cylinder: o, queue: s, subroutine: c }) {
	let l = Math.max(i, t + 2 * r), u = n + 2 * r;
	switch (e) {
		case `person`: return a ? {
			w: l,
			...pa(l, u),
			dx: 0
		} : {
			w: l,
			h: u + P.personHead,
			dx: 0,
			dy: P.personHead / 2
		};
		case `cyl`: return {
			...ur(t, n, o, 0, i),
			dx: 0
		};
		case `h-cyl`: {
			let e = n + s.y, r = va(e);
			return {
				w: Math.max(i, t + s.x + 2 * r),
				h: e,
				dx: -r / 2,
				dy: 0
			};
		}
		case `fr-rect`: return {
			w: Math.max(i, t + c.x + 2 * P.frameInset),
			h: n + c.y,
			dx: 0,
			dy: 0
		};
		case `rounded`: return {
			w: l,
			h: u,
			dx: 0,
			dy: 0
		};
	}
}
const m5 = (e, t, n, r) => ({
	kind: `rect`,
	x0: e,
	y0: t,
	x1: n,
	y1: r
}), h5 = (e, t, n, r) => ({
	kind: `ellipse`,
	cx: e,
	cy: t,
	rx: n,
	ry: r
});
function g5({ x: e, y: t, width: n, height: r }, i) {
	let a = Math.min(i, n / 2, r / 2);
	return a > 0 ? [
		m5(e + a, t, e + n - a, t + r),
		m5(e, t + a, e + n, t + r - a),
		h5(e + a, t + a, a, a),
		h5(e + n - a, t + a, a, a),
		h5(e + a, t + r - a, a, a),
		h5(e + n - a, t + r - a, a, a)
	] : [m5(e, t, e + n, t + r)];
}
const _5 = (e, t) => t && e === `person` ? `person-box` : e;
function v5(e) {
	let { x: t, y: n, width: r, height: i } = e;
	switch (e.form) {
		case `person`:
		case `person-box`: {
			let { head: t, body: n } = u5(e, e.form === `person`);
			return [...g5(n, P.shapeRadius), h5(t.cx, t.cy, t.r, t.r)];
		}
		case `cyl`: {
			let e = _n(r);
			return [
				m5(t, n + e, t + r, n + i - e),
				h5(t + r / 2, n + e, r / 2, e),
				h5(t + r / 2, n + i - e, r / 2, e)
			];
		}
		case `h-cyl`: {
			let e = va(i);
			return [
				m5(t + e, n, t + r - e, n + i),
				h5(t + e, n + i / 2, e, i / 2),
				h5(t + r - e, n + i / 2, e, i / 2)
			];
		}
		case `frame`: return g5(e, P.boundaryRadius);
		case `header`:
		case `fr-rect`: return [m5(t, n, t + r, n + i)];
		case `rounded`: return g5(e, P.shapeRadius);
	}
}
const y5 = (e) => ({
	x0: e.x,
	y0: e.y,
	x1: e.x + e.width,
	y1: e.y + e.height
}), b5 = (e, t, n) => dp(t, n, e)?.[0] ?? 1 / 0;
function x5(e, { x: t, y: n }, { x: r, y: i }) {
	let a = r / e.rx, o = i / e.ry, s = (t - e.cx) / e.rx, c = (n - e.cy) / e.ry, l = a * a + o * o, u = 2 * (a * s + o * c), d = s * s + c * c - 1, f = u * u - 4 * l * d;
	if (l === 0 || f < 0) return 1 / 0;
	let p = (-u - Math.sqrt(f)) / (2 * l);
	return p >= 0 && p <= 1 ? p : d <= 0 ? 0 : 1 / 0;
}
function F(e, t, n) {
	let r = {
		x: n.x - t.x,
		y: n.y - t.y
	}, i = 1 / 0;
	for (let n of v5(e)) {
		let e = n.kind === `rect` ? b5(n, t, r) : x5(n, t, r);
		e < i && (i = e);
	}
	return i;
}
function S5(e, t, n, r) {
	if (r === 0) return n >= e && n <= t ? [-1 / 0, 1 / 0] : void 0;
	let i = (e - n) / r, a = (t - n) / r;
	return [Math.min(i, a), Math.max(i, a)];
}
function C5(e, t, n) {
	if (e.kind === `rect`) {
		let r = S5(e.x0, e.x1, t.x, n.x), i = S5(e.y0, e.y1, t.y, n.y);
		if (!r || !i) return;
		let a = Math.max(r[0], i[0]), o = Math.min(r[1], i[1]);
		return a <= o ? [a, o] : void 0;
	}
	let [r, i] = [n.x / e.rx, n.y / e.ry], [a, o] = [(t.x - e.cx) / e.rx, (t.y - e.cy) / e.ry], s = r * r + i * i, c = 2 * (r * a + i * o), l = c * c - 4 * s * (a * a + o * o - 1);
	if (!(s === 0 || l < 0)) return [(-c - Math.sqrt(l)) / (2 * s), (-c + Math.sqrt(l)) / (2 * s)];
}
function w5(e) {
	let t = 0;
	for (let n = !0; n;) {
		n = !1;
		for (let [r, i] of e) r <= t && i > t && (t = i, n = !0);
	}
	return t;
}
function T5(e, t, n) {
	let r = v5(e).flatMap((e) => {
		let r = C5(e, t, n);
		return r ? [r] : [];
	});
	return [w5(r.map(([e, t]) => [-t, -e])), w5(r)];
}
function E5(e, t) {
	let n = new Map(e.map((e) => [e.index, e]));
	for (let r of e) {
		let e = r.boundary?.direction ?? (r.index < 0 ? t : n.get(r.parent)?.direction);
		e && (r.direction = e);
	}
}
function e7(e) {
	let t = e.boundaries.length, n = e.boundaries.map((e) => e.parent >= 0 && e.parent < t ? e.parent : -1), r = Array(t).fill(0), i = [];
	for (let e = 0; e < t; e++) {
		if (r[e] !== 0) continue;
		let t = [], a = e;
		for (; a >= 0 && r[a] === 0;) r[a] = 1, t.push(a), a = n[a];
		if (a >= 0 && r[a] === 1) {
			let e = t.slice(t.indexOf(a)), r = Math.min(...e);
			n[r] = -1, i.push(r);
		}
		for (let e of t) r[e] = 2;
	}
	return {
		parents: n,
		moved: i
	};
}
const t7 = {
	TB: {
		columns: !1,
		reversed: !1
	},
	BT: {
		columns: !1,
		reversed: !0
	},
	LR: {
		columns: !0,
		reversed: !1
	},
	RL: {
		columns: !0,
		reversed: !0
	}
}, n7 = (e) => t7[e.direction ?? `TB`];
function r7(e, t, n) {
	if (!n.columns) return o7(e, t, n.reversed);
	let r = function(e, t) {
		let n = e.map((e) => ({
			x: e.y,
			y: e.x,
			w: e.h,
			h: e.w
		})), [r, i] = o7(n, {
			...t,
			gapX: t.gapY,
			gapY: t.gapX
		});
		return e.forEach((e, t) => {
			e.x = n[t].y, e.y = n[t].x;
		}), [i, r];
	}(e, t);
	return n.reversed && l7(e, r), r;
}
const i7 = (e) => e.portMiddle ?? e.h / 2;
function a7(e, t, n) {
	let r = e.slice(t, n), i = r.some((e) => e.portMiddle !== void 0) ? Math.max(...r.map(i7)) : void 0;
	return {
		from: t,
		to: n,
		middle: i,
		h: Math.max(0, ...r.map((e) => (i === void 0 ? 0 : i - i7(e)) + e.h))
	};
}
function o7(e, { perRow: t, gapX: n, gapY: r, indent: i }, a = !1) {
	let o = e.length > t ? Math.min(0, i) : 0, s = [], c = 0;
	for (let r = 0; r < e.length; r += t) {
		let a = Math.min(e.length, r + t);
		c = Math.max(c, s7(e, r, a, (r === 0 ? 0 : i) - o, n)), s.push(a7(e, r, a));
	}
	let l = 0;
	for (let t of a ? [...s].reverse() : s) {
		for (let n = t.from; n < t.to; n++) e[n].y = l + c7(t, e[n], a);
		l += t.h + r;
	}
	return [c, e.length > 0 ? l - r : 0];
}
function s7(e, t, n, r, i) {
	let a = r;
	for (let r = t; r < n; r++) {
		let t = e[r];
		t.x = a, a += t.w + (r + 1 < n ? Math.max(i, t.gapAfter ?? 0) : 0);
	}
	return a;
}
function c7(e, t, n) {
	return e.middle === void 0 ? n ? e.h - t.h : 0 : e.middle - i7(t);
}
function l7(e, [t]) {
	for (let n of e) n.x = t - n.x - n.w;
}
function u7(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let i = e.length - 1; i >= 0; i--) d7(e[i], t, n, r);
	for (let n of e) {
		let e = n.index < 0, i = n.x + (e ? 0 : t.pad), a = n.y + (e ? 0 : n.head + t.pad), o = r.get(n);
		for (let e of n.nodes) e.x += i + o.nodesX, e.y += a + o.nodesY;
		for (let e of n.kids) e.x += i + o.kidsX, e.y += a + o.kidsY, e.depth = n.depth + 1;
	}
}
function d7(e, t, n, r) {
	let i = n7(e), [a, o] = r7(e.nodes, {
		perRow: t.shapeInRow,
		gapX: t.shapeGapX,
		gapY: t.shapeGapY,
		indent: t.nextLinePaddingX
	}, i), [s, c] = r7(e.kids, {
		perRow: t.boundaryInRow,
		gapX: t.groupGapX,
		gapY: t.groupGapY,
		indent: 0
	}, i), l = i.columns ? t.groupGapX : t.groupGapY, u = i.columns ? a : o, d = i.columns ? s : c, f = u > 0 && d > 0 ? l : 0;
	r.set(e, function(e, t, n) {
		let [r, i] = e.reversed ? [n, 0] : [0, t];
		return e.columns ? {
			nodesX: r,
			nodesY: 0,
			kidsX: i,
			kidsY: 0
		} : {
			nodesX: 0,
			nodesY: r,
			kidsX: 0,
			kidsY: i
		};
	}(i, u + f, d + f));
	let p = i.columns ? a + f + s : Math.max(a, s);
	e.index < 0 ? (e.w = p, e.h = i.columns ? Math.max(o, c) : o + f + c) : (n(e, p), e.w = Math.max(p + 2 * t.pad, e.headW + 2 * t.headPadX), e.h = i.columns ? e.head + t.pad + Math.max(o, c) + t.pad : e.head + t.pad + o + f + c + t.pad);
}
const f7 = [
	[1, 0],
	[-1, 0],
	[0, 1],
	[0, -1]
], p7 = (e, t) => f7.findIndex(([n, r]) => n === e && r === t);
function m7(e, t) {
	let n = [...new Set(e)].sort((e, t) => e - t), r = new Set(t);
	n.length && (r.add(n[0] - P.lane), r.add(n[n.length - 1] + P.lane));
	for (let e = 1; e < n.length; e++) r.add((n[e - 1] + n[e]) / 2);
	return [...r].sort((e, t) => e - t);
}
function h7(e, t, n = !1) {
	let r = 0, i = e.length;
	for (; r < i;) {
		let a = r + i >> 1;
		e[a] < t || n && e[a] === t ? r = a + 1 : i = a;
	}
	return r;
}
var g7 = class {
	items = [];
	seq = 0;
	get size() {
		return this.items.length;
	}
	push(e, t) {
		let n = this.items;
		n.push([
			e,
			this.seq++,
			t
		]);
		let r = n.length - 1;
		for (; r > 0;) {
			let e = r - 1 >> 1;
			if (!_7(n[r], n[e])) break;
			[n[r], n[e]] = [n[e], n[r]], r = e;
		}
	}
	pop() {
		let e = this.items, t = e[0], n = e.pop();
		if (e.length) {
			e[0] = n;
			let t = 0;
			for (;;) {
				let n = 2 * t + 1, r = n + 1, i = t;
				if (n < e.length && _7(e[n], e[i]) && (i = n), r < e.length && _7(e[r], e[i]) && (i = r), i === t) break;
				[e[t], e[i]] = [e[i], e[t]], t = i;
			}
		}
		return [t[0], t[2]];
	}
};
const _7 = (e, t) => e[0] < t[0] || e[0] === t[0] && e[1] < t[1];
function v7(e, t, [n, r], i, a) {
	a.charge(t.length / 3);
	for (let a = 0; a < t.length; a += 3) {
		let o = h7(r, t[a]) - 1;
		if (o < 0 || o + 1 >= r.length) continue;
		let s = h7(n, t[a + 2]);
		for (let r = h7(n, t[a + 1], !0); r < s; r++) e[i(r, o)]++;
	}
}
function y7({ starts: e, ends: t, blocks: n, taken: r }, i) {
	let a = [...e, ...t], o = m7(n.flatMap((e) => [e.x, e.x + e.width]), a.map((e) => e.x)), s = m7(n.flatMap((e) => [e.y, e.y + e.height]), a.map((e) => e.y));
	if (i.charge(o.length * s.length + n.length), i.done) return;
	let c = new Uint8Array(o.length * s.length);
	for (let e of n) {
		let t = h7(o, e.x + e.width, !0), n = h7(s, e.y), r = h7(s, e.y + e.height, !0);
		for (let i = h7(o, e.x); i < t; i++) for (let e = n; e < r; e++) c[i * s.length + e] = 1;
	}
	for (let e of a) c[h7(o, e.x) * s.length + h7(s, e.y)] = 0;
	let l = s.length, u = new Uint16Array(c.length), d = new Uint16Array(c.length);
	return v7(u, r.level, [o, s], (e, t) => e * l + t, i), v7(d, r.upright, [s, o], (e, t) => t * l + e, i), {
		xs: o,
		ys: s,
		blocked: c,
		down: u,
		across: d
	};
}
function b7(e, t) {
	let n = [];
	for (let r = e; r >= 0; r = t[r]) n.push(r >> 2);
	return n.reverse();
}
function x7(e, { xs: t, ys: n }) {
	let r = e.map((e) => [t[Math.floor(e / n.length)], n[e % n.length]]), i = [];
	return r.forEach(([e, t], n) => {
		let a = r[n - 1], o = r[n + 1];
		a && o && (a[0] === e && e === o[0] || a[1] === t && t === o[1]) || i.push(e, t);
	}), i;
}
function S7({ grid: e, best: t, from: n, heap: r }, i, a) {
	let { xs: o, ys: s, blocked: c, down: l, across: u } = e, d = s.length, f = i >> 2, p = i & 3, m = Math.floor(f / d), h = f % d;
	f7.forEach(([e, f], g) => {
		let _ = m + e, v = h + f;
		if (g === (p ^ 1) || _ < 0 || v < 0 || _ >= o.length || v >= d) return;
		let y = _ * d + v;
		if (c[y]) return;
		let ee = g === p ? 0 : P.channelBend, b = e ? u[Math.min(m, _) * d + h] : l[m * d + Math.min(h, v)], te = a + Math.abs(o[_] - o[m]) + Math.abs(s[v] - s[h]) + ee + b * P.channelCrossing, x = y * 4 + g;
		te < t[x] && (t[x] = te, n[x] = i, r.push(te, x));
	});
}
function C7(e, t) {
	let { starts: n, ends: r } = e, i = y7(e, t);
	if (!i) return;
	let a = i.ys.length, o = (e) => h7(i.xs, e.x) * a + h7(i.ys, e.y), s = new Float64Array(i.xs.length * a * 4).fill(1 / 0), c = {
		grid: i,
		best: s,
		from: new Int32Array(s.length).fill(-1),
		heap: new g7()
	};
	for (let e of n) {
		let t = o(e) * 4 + p7(e.dx, e.dy);
		s[t] = 0, c.heap.push(0, t);
	}
	let l = /* @__PURE__ */ new Map();
	for (r.forEach((e, t) => l.set(o(e) * 4 + p7(-e.dx, -e.dy), t)); c.heap.size;) {
		if (t.charge(1), t.done) return;
		let [e, r] = c.heap.pop();
		if (e > s[r]) continue;
		let a = l.get(r);
		if (a === void 0) {
			S7(c, r, e);
			continue;
		}
		let u = b7(r, c.from), d = n.findIndex((e) => o(e) === u[0]);
		return {
			points: x7(u, i),
			start: d,
			end: a
		};
	}
}
function w7(e, t) {
	for (let n = 2; n < e.length; n += 2) {
		let r = e[n - 2], i = e[n - 1];
		if (b5(t, {
			x: r,
			y: i
		}, {
			x: e[n] - r,
			y: e[n + 1] - i
		}) <= 1) return !0;
	}
	return !1;
}
function T7(e, t) {
	return !t || t.length < 4 ? [...e] : [
		e[0],
		e[1],
		...t,
		e[2],
		e[3]
	];
}
function E7(e, t) {
	return e.x <= t.x && e.y <= t.y && e.x + e.width >= t.x + t.width && e.y + e.height >= t.y + t.height;
}
const I = (e) => e.x + e.width / 2, L = (e) => e.y + e.height / 2;
function e9(e, t) {
	let n = t.x - e.x, r = e.x + e.width - t.x - t.width, i = t.y - e.y, a = e.y + e.height - t.y - t.height, o = Math.min(n, r, i, a);
	return o === n || o === r ? [o === n ? e.x : e.x + e.width, L(t)] : [I(t), o === a ? e.y + e.height : e.y];
}
function t9([e, t, n, r]) {
	let i = Math.hypot(n - e, r - t) || 1;
	return {
		x: -(r - t) / i,
		y: (n - e) / i
	};
}
function n9(e, t, n, r) {
	let [i, a] = e9(e, t), o = t9([
		i,
		a,
		I(t),
		L(t)
	]), s = n ? r : -r, [c, l] = [i + o.x * s, a + o.y * s], [u, d] = [I(t) + o.x * s, L(t) + o.y * s], f = Math.min(F(t, {
		x: c,
		y: l
	}, {
		x: u,
		y: d
	}), 1), p = c + (u - c) * f, m = l + (d - l) * f;
	return n ? [
		c,
		l,
		p,
		m
	] : [
		p,
		m,
		c,
		l
	];
}
function r9(e, t) {
	let n = f5(e), r = f5(t), i = Math.max(n.x, r.x), a = Math.min(n.x + n.width, r.x + r.width), o = Math.max(n.y, r.y), s = Math.min(n.y + n.height, r.y + r.height);
	return i < a ? [
		(i + a) / 2,
		L(n),
		(i + a) / 2,
		L(r)
	] : o < s ? [
		I(n),
		(o + s) / 2,
		I(r),
		(o + s) / 2
	] : [
		I(n),
		L(n),
		I(r),
		L(r)
	];
}
function i9(e, t, n) {
	let [r, i, a, o] = r9(e, t), s = Math.hypot(a - r, o - i) || 1, c = -(o - i) / s * n, l = (a - r) / s * n, u = F(e, {
		x: a + c,
		y: o + l
	}, {
		x: r + c,
		y: i + l
	}), d = F(t, {
		x: r + c,
		y: i + l
	}, {
		x: a + c,
		y: o + l
	});
	return u <= 1 && d <= 1 ? (r += c, i += l, a += c, o += l) : ([r, i, a, o] = [
		I(e),
		L(e),
		I(t),
		L(t)
	], u = Math.min(F(e, {
		x: a,
		y: o
	}, {
		x: r,
		y: i
	}), 1), d = Math.min(F(t, {
		x: r,
		y: i
	}, {
		x: a,
		y: o
	}), 1)), [
		a + (r - a) * u,
		o + (i - o) * u,
		r + (a - r) * d,
		i + (o - i) * d
	];
}
function a9(e, t, n) {
	let r = E7(e, t);
	return r || E7(t, e) ? n9(r ? e : t, r ? t : e, r, n) : i9(e, t, n);
}
function o9(e, t) {
	let n = E7(e, t);
	if (n || E7(t, e)) {
		let r = n ? t : e, i = {
			x: I(r),
			y: L(r)
		}, [a, o] = e9(n ? e : t, r), s = t9([
			a,
			o,
			i.x,
			i.y
		]);
		return Math.max(0, Math.min(...T5(r, i, s)) - P.portInset);
	}
	let r = r9(e, t), i = t9(r), a = Math.min(...T5(f5(e), {
		x: r[0],
		y: r[1]
	}, i), ...T5(f5(t), {
		x: r[2],
		y: r[3]
	}, i));
	return Math.max(0, a - P.portInset);
}
const R = {
	left: 0,
	right: 1,
	top: 2,
	bottom: 3
};
var s9 = class {
	budget;
	spent = 0;
	constructor(e) {
		this.budget = e;
	}
	charge(e) {
		this.spent += e;
	}
	get done() {
		return this.spent >= this.budget;
	}
}, c9 = class e {
	work;
	upright = [];
	level = [];
	frames = [[], []];
	taken = /* @__PURE__ */ new Map();
	constructor(e) {
		this.work = e;
	}
	mark(e) {
		return {
			upright: this.upright.length,
			level: this.level.length,
			claims: e.map((e) => [e, this.taken.get(e)?.length ?? 0])
		};
	}
	fork({ upright: t, level: n, claims: r }) {
		let i = new e(this.work);
		i.upright = this.upright.slice(0, t), i.level = this.level.slice(0, n), i.frames = this.frames, i.taken = new Map(this.taken);
		for (let [e, t] of r) i.taken.set(e, this.taken.get(e)?.slice(0, t) ?? []);
		return this.work.charge((t + n) / 3 + this.taken.size), i;
	}
	adopt(e) {
		this.upright = e.upright, this.level = e.level, this.taken = e.taken;
	}
	free(e, t, n, r) {
		let i = Math.min(n, r), a = Math.max(n, r), o = (e, n) => {
			this.work.charge(e.length / 3);
			for (let r = 0; r < e.length; r += 3) if (Math.abs(e[r] - t) < n && e[r + 1] < a && e[r + 2] > i) return !0;
			return !1;
		};
		return !o(e ? this.upright : this.level, P.near) && !o(this.frames[+!e], P.frameNear);
	}
	freePath(e) {
		for (let t = 2; t < e.length; t += 2) {
			let [n, r, i, a] = [
				e[t - 2],
				e[t - 1],
				e[t],
				e[t + 1]
			];
			if (!(n === i ? this.free(!0, n, r, a) : r !== a || this.free(!1, r, n, i))) return !1;
		}
		return !0;
	}
	crossings(e) {
		let t = 0;
		for (let n = 2; n < e.length; n += 2) {
			let r = e[n] === e[n - 2], i = r ? e[n] : e[n + 1], a = Math.min(r ? e[n - 1] : e[n - 2], r ? e[n + 1] : e[n]), o = Math.max(r ? e[n - 1] : e[n - 2], r ? e[n + 1] : e[n]), s = r ? this.level : this.upright;
			this.work.charge(s.length / 3);
			for (let e = 0; e < s.length; e += 3) s[e] > a && s[e] < o && s[e + 1] < i && s[e + 2] > i && t++;
		}
		return t;
	}
	frame(e) {
		let { x: t, y: n, width: r, height: i } = e;
		this.frames[0].push(t, n, n + i, t + r, n, n + i), this.frames[1].push(n, t, t + r, n + i, t, t + r);
	}
	take(e) {
		for (let t = 2; t < e.length; t += 2) e[t] === e[t - 2] ? this.upright.push(e[t], Math.min(e[t - 1], e[t + 1]), Math.max(e[t - 1], e[t + 1])) : e[t + 1] === e[t - 1] && this.level.push(e[t + 1], Math.min(e[t - 2], e[t]), Math.max(e[t - 2], e[t]));
	}
	ports(e, t, n, [r, i]) {
		let a = this.taken.get(e) ?? [], o = [];
		for (let e = 0; e < P.portTries && o.length < P.portCandidates; e++) {
			let s = n + (e & 1 ? 1 : -1) * Math.ceil(e / 2) * P.portStep;
			if (s < r || s > i) continue;
			let c = !0;
			for (let e = 0; e < a.length; e += 2) a[e] === t && Math.abs(a[e + 1] - s) < P.portStep && (c = !1);
			c && o.push(s);
		}
		return o.length ? o : [n];
	}
	get stretches() {
		return {
			upright: this.upright,
			level: this.level
		};
	}
	claim(e, t, n) {
		let r = this.taken.get(e);
		r ? r.push(t, n) : this.taken.set(e, [t, n]);
	}
};
function l9(e, t, [n, r], i) {
	i.charge(t.length);
	for (let i of t) if (i !== n && i !== r && w7(e, y5(i))) return !1;
	return !0;
}
function u9(e) {
	let t = 0;
	for (let n = 2; n < e.length; n += 2) t += Math.abs(e[n] - e[n - 2]) + Math.abs(e[n + 1] - e[n - 1]);
	return t;
}
function d9(e, t, n) {
	return n.charge(t.length), t.every((t) => {
		let { x0: n, y0: r, x1: i, y1: a } = y5(t);
		for (let t = 2; t < e.length; t += 2) {
			let [o, s, c, l] = [
				e[t - 2],
				e[t - 1],
				e[t],
				e[t + 1]
			], u = Math.max(n - Math.max(o, c), 0, Math.min(o, c) - i), d = Math.max(r - Math.max(s, l), 0, Math.min(s, l) - a);
			if (Math.hypot(u, d) < P.near) return !1;
		}
		return !0;
	});
}
function f9(e, t, n) {
	let r = e.length;
	return {
		kind: `bent`,
		points: e,
		sdx: -Math.sign(e[2] - e[0]),
		sdy: -Math.sign(e[3] - e[1]),
		edx: Math.sign(e[r - 2] - e[r - 4]),
		edy: Math.sign(e[r - 1] - e[r - 3]),
		x0: e[t],
		y0: e[t + 1],
		x1: e[t + 2],
		y1: e[t + 3],
		nx: 0,
		ny: 0,
		lean: 0,
		room: P.wide,
		...n
	};
}
function p9(e, t) {
	let n = [], r = (e + t) / 2, i = Math.max(P.laneStep, (t - e) / P.laneSplit);
	for (let a = 0; a < P.acrossTries; a++) {
		let o = r + (a & 1 ? 1 : -1) * Math.ceil(a / 2) * i;
		o >= e + P.near && o <= t - P.near && n.push(o);
	}
	return n;
}
function m9(e, t, n, r) {
	let i = n === R.left || n === R.right, a = i ? f5(t) : t, o = i ? a.y + P.portInset : a.x + P.portInset, s = i ? a.y + a.height - P.portInset : a.x + a.width - P.portInset;
	return e.ports(t, n, Math.min(s, Math.max(o, r)), [o, s]);
}
function h9(e, t, n, r) {
	let i = I(e), a = L(e), o = I(t), s = L(t), c, l = n.filter((n) => n !== e && n !== t), u = !0, d = (i, a, o) => {
		if (r.work.done || !l9(i, n, [e, t], r.work) || !r.freePath(i) || u && !d9(i, l, r.work)) return;
		let s = r.crossings(i) * P.elbowCrossingCost + u9(i);
		(!c || s < c.cost) && (c = {
			points: i,
			cost: s,
			upright: a,
			sides: o
		});
	}, f = (e, t, n, r) => {
		for (let i of e) for (let e of t) {
			let t = c;
			for (let a of n) if (r(i, e, a), c !== t) return;
		}
	}, p = () => {
		let n = o > i, c = Math.sign(s - a), l = n ? [R.right, R.left] : [R.left, R.right];
		f(m9(r, e, l[0], a + c * e.height / 4), m9(r, t, l[1], s - c * t.height / 4), p9(n ? e.x + e.width : t.x + t.width, n ? t.x : e.x), (n, r, a) => {
			let s = a + (i - a) * Math.min(F(e, {
				x: a,
				y: n
			}, {
				x: i,
				y: n
			}), 1), c = a + (o - a) * Math.min(F(t, {
				x: a,
				y: r
			}, {
				x: o,
				y: r
			}), 1);
			d([
				s,
				n,
				a,
				n,
				a,
				r,
				c,
				r
			], !0, l);
		});
	}, m = () => {
		let n = s > a, c = Math.sign(o - i), l = n ? [R.bottom, R.top] : [R.top, R.bottom];
		f(m9(r, e, l[0], i + c * e.width / 4), m9(r, t, l[1], o - c * t.width / 4), p9(n ? e.y + e.height : t.y + t.height, n ? t.y : e.y), (n, r, i) => {
			let o = i + (a - i) * Math.min(F(e, {
				x: n,
				y: i
			}, {
				x: n,
				y: a
			}), 1), c = i + (s - i) * Math.min(F(t, {
				x: r,
				y: i
			}, {
				x: r,
				y: s
			}), 1);
			d([
				n,
				o,
				n,
				i,
				r,
				i,
				r,
				c
			], !1, l);
		});
	}, h = () => {
		(e.x + e.width <= t.x || t.x + t.width <= e.x) && p(), (e.y + e.height <= t.y || t.y + t.height <= e.y) && m();
	};
	if (h(), c || (u = !1, h()), !c) return;
	let { points: g, upright: _, sides: v } = c;
	return r.take(g), r.claim(e, v[0], _ ? g[1] : g[0]), r.claim(t, v[1], _ ? g[7] : g[6]), f9(g, 2, { room: _ ? P.narrow : P.wide });
}
const g9 = {
	nth: 0,
	count: 1
};
function _9(e, t) {
	if (t === 1) return [L(e), Math.max(0, e.height / 2 - P.loopSpreadInset)];
	let [n, r] = T5(e, {
		x: e.x + e.width - P.shapeRadius,
		y: L(e)
	}, {
		x: 0,
		y: 1
	});
	return [L(e) + (r - n) / 2, Math.max(0, (n + r) / 2 - P.loopSpreadInset)];
}
function v9(e, { nth: t, count: n }) {
	let [r, i] = _9(e, n), a = Math.min(i / (2 * n - 1), P.loopSpread), o = e.x + e.width, s = r + (4 * t - 2 * (n - 1)) * a, c = o + P.loop, l = (t) => c + (I(e) - c) * Math.min(F(e, {
		x: c,
		y: t
	}, {
		x: I(e),
		y: t
	}), 1), u = l(s - a), d = l(s + a), f = Math.hypot(P.loop, a) || 1, p = P.loop / f, m = a / f;
	return {
		kind: `loop`,
		points: [
			u,
			s - a,
			d,
			s + a
		],
		controls: [
			c,
			s - a * 2,
			c,
			s + a * 2
		],
		sdx: -p,
		sdy: m,
		edx: -p,
		edy: -m,
		x0: c + P.loopLabelGap,
		y0: s,
		x1: c + P.loopLabelGap,
		y1: s,
		nx: 1,
		ny: 0,
		lean: 0,
		room: P.loopRoom
	};
}
function y9(e, t, n) {
	let { shift: r, others: i, headers: a = [], lanes: o } = n;
	if (e === t) return v9(e, n.loop ?? g9);
	let s = (n, i) => {
		let a = a9(e, t, r);
		return (n && C9({
			a: e,
			b: t,
			others: n,
			lanes: i,
			line: a,
			shift: r
		})) ?? w9(a, r, i);
	}, c = o.mark([e, t]), l = s(i, o);
	if (!i || o.work.done || l9(l.points, a, [e, t], o.work)) return l;
	let u = o.fork(c), d = s([...i, ...a], u);
	return b9(d, [e, t], [i, a], o.work) ? (o.adopt(u), d) : l;
}
function b9({ kind: e, points: t }, n, [r, i], a) {
	if (!l9(t, i, n, a) || !l9(t, r, n, a)) return !1;
	let o = r.filter((e) => !n.includes(e));
	return e === `line` || d9(t, o, a);
}
function x9({ a: e, b: t, others: n, lanes: r, shift: i }, a) {
	if (i !== 0 || n.some((e) => e.form !== `header` && a(e))) return;
	let o = o9(e, t), s = n.filter((n) => n !== e && n !== t);
	for (let n = 1; !r.work.done && Math.ceil(n / 2) * P.laneStep <= o; n++) {
		let i = a9(e, t, (n & 1 ? 1 : -1) * Math.ceil(n / 2) * P.laneStep);
		if (r.work.charge(s.length), s.every((e) => !w7(i, S9(e, P.near))) && r.freePath(i)) return i;
	}
}
function S9(e, t) {
	let { x0: n, y0: r, x1: i, y1: a } = y5(e);
	return {
		x0: n - t,
		y0: r - t,
		x1: i + t,
		y1: a + t
	};
}
function C9({ a: e, b: t, others: n, lanes: r, line: i, shift: a }) {
	let [o, s, c, l] = i, u = (n) => n !== e && n !== t && b5(y5(n), {
		x: o,
		y: s
	}, {
		x: c - o,
		y: l - s
	}) <= 1;
	if (r.work.charge(n.length), E7(e, t) || E7(t, e) || !n.some(u)) return;
	let d = x9({
		a: e,
		b: t,
		others: n,
		lanes: r,
		line: i,
		shift: a
	}, u);
	if (d) return w9(d, 0, r);
	let f = o === c;
	return f || s === l ? T9({
		a: e,
		b: t,
		others: n,
		lanes: r,
		upright: f,
		line: i,
		inTheWay: u
	}) : h9(e, t, n, r) ?? nS(e, t, n, r);
}
function w9(e, t, n) {
	let [r, i, a, o] = e, s = Math.hypot(a - r, o - i) || 1, c = (a - r) / s, l = (o - i) / s;
	return (r === a || i === o) && n.take([
		r,
		i,
		a,
		o
	]), {
		kind: `line`,
		points: [
			r,
			i,
			a,
			o
		],
		sdx: -c,
		sdy: -l,
		edx: c,
		edy: l,
		x0: r,
		y0: i,
		x1: a,
		y1: o,
		nx: Math.sign(t) * -l,
		ny: Math.sign(t) * c,
		lean: 0,
		room: Math.abs(c) > Math.abs(l) ? P.narrow : P.wide
	};
}
function T9({ a: e, b: t, others: n, lanes: r, upright: i, line: a, inTheWay: o }) {
	let [s, c, l, u] = a, d = (a) => {
		let s = a ? -1 / 0 : 1 / 0, c = (e) => {
			let t = i ? e.x : e.y;
			s = a ? Math.max(s, t + (i ? e.width : e.height)) : Math.min(s, t);
		};
		c(e), c(t), r.work.charge(n.length);
		for (let e of n) o(e) && c(e);
		return s;
	}, f = i ? Math.min(e.y, t.y) : Math.min(e.x, t.x), p = i ? Math.max(e.y + e.height, t.y + t.height) : Math.max(e.x + e.width, t.x + t.width), m = (a, o) => {
		r.work.charge(n.length);
		for (let r of n) {
			if (r === e || r === t) continue;
			let n = i ? r.y < p && r.y + r.height > f : r.x < p && r.x + r.width > f, s = i ? r.x : r.y, c = s + (i ? r.width : r.height);
			if (n && (a ? c > o : s < o)) return !1;
		}
		return !0;
	}, h = I(e), g = L(e), _ = I(t), v = L(t), y = Math.sign(i ? v - g : _ - h), ee = (a) => {
		let o = d(a), s = a ? 1 : -1, c = function(e, t) {
			return e ? t ? R.right : R.left : t ? R.bottom : R.top;
		}(i, a), l = i ? m9(r, e, c, g + y * e.height / 4)[0] : m9(r, e, c, h + y * e.width / 4)[0], u = i ? m9(r, t, c, v - y * t.height / 4)[0] : m9(r, t, c, _ - y * t.width / 4)[0], f = (n) => {
			if (i) {
				let r = n + (h - n) * Math.min(F(e, {
					x: n,
					y: l
				}, {
					x: h,
					y: l
				}), 1), i = n + (_ - n) * Math.min(F(t, {
					x: n,
					y: u
				}, {
					x: _,
					y: u
				}), 1);
				return [
					r,
					l,
					n,
					l,
					n,
					u,
					i,
					u
				];
			}
			let r = n + (g - n) * Math.min(F(e, {
				x: l,
				y: n
			}, {
				x: l,
				y: g
			}), 1), a = n + (v - n) * Math.min(F(t, {
				x: u,
				y: n
			}, {
				x: u,
				y: v
			}), 1);
			return [
				l,
				r,
				l,
				n,
				u,
				n,
				u,
				a
			];
		}, p = f(o + s * P.lane);
		for (let a = 0; a <= P.laneTries; a++) {
			let d = o + s * (P.lane + a * P.laneStep), m = f(d);
			if (l9(m, n, [e, t], r.work) && (p = m, r.free(i, d, l, u))) return {
				points: p,
				side: c,
				p0: l,
				p1: u,
				step: a
			};
		}
		return {
			points: p,
			side: c,
			p0: l,
			p1: u,
			step: P.laneTries + 1
		};
	}, b = i ? u > c : l < s, te = m(b, d(b)), x = m(!b, d(!b)), ne = ee(b), re = te === x ? ee(!b) : void 0, ie = (e) => r.crossings(e.points) * P.detourCrossingCost + e.step, ae = b;
	(x && !te || re && ie(re) < ie(ne)) && (ae = !b);
	let { points: oe, side: se, p0: ce, p1: S } = ae === b ? ne : re ?? ee(!b), le = ae ? 1 : -1;
	return r.take(oe), r.claim(e, se, ce), r.claim(t, se, S), f9(oe, 2, i ? {
		nx: le,
		lean: P.lean,
		room: P.narrow
	} : { room: P.wide });
}
function E9(e, t, n, r) {
	let i = m9(e, t, n, n === R.left || n === R.right ? L(t) + Math.sign(L(r) - L(t)) * t.height / 4 : I(t) + Math.sign(I(r) - I(t)) * t.width / 4)[0];
	return n === R.left ? {
		x: t.x,
		y: i,
		dx: -1,
		dy: 0,
		at: i
	} : n === R.right ? {
		x: t.x + t.width,
		y: i,
		dx: 1,
		dy: 0,
		at: i
	} : n === R.top ? {
		x: i,
		y: t.y,
		dx: 0,
		dy: -1,
		at: i
	} : {
		x: i,
		y: t.y + t.height,
		dx: 0,
		dy: 1,
		at: i
	};
}
function eS(e, t, n, r) {
	let i = e;
	for (let e = 2; e + 4 < i.length; e += 2) {
		let a = i[e] === i[e + 2], o = +!a, s = i[e + o], [c, l] = [i[e + 1 - o], i[e + 3 - o]];
		if (!r.free(a, s, c, l)) for (let u = 1; u <= 2 * P.laneTries; u++) {
			let d = s + (u & 1 ? 1 : -1) * Math.ceil(u / 2) * P.laneStep, f = [...i];
			if (f[e + o] = d, f[e + 2 + o] = d, l9(f, t, n, r.work) && r.free(a, d, c, l)) {
				i = f;
				break;
			}
		}
	}
	return i;
}
function tS(e, t, n, r) {
	let i = t.dx ? I(e) : n, a = t.dx ? r : L(e), o = Math.min(F(e, {
		x: n,
		y: r
	}, {
		x: i,
		y: a
	}), 1);
	return [n + (i - n) * o, r + (a - r) * o];
}
function nS(e, t, n, r) {
	let i = [
		R.left,
		R.right,
		R.top,
		R.bottom
	], a = i.map((n) => E9(r, e, n, t)), o = i.map((n) => E9(r, t, n, e)), s = C7({
		starts: a,
		ends: o,
		blocks: [...n, ...[e, t].filter((e) => !n.includes(e))],
		taken: r.stretches
	}, r.work);
	if (!s) return;
	let c = eS(s.points, n, [e, t], r), l = c.length, u = a[s.start], d = o[s.end];
	if ([c[0], c[1]] = tS(e, u, c[2], c[3]), [c[l - 2], c[l - 1]] = tS(t, d, c[l - 4], c[l - 3]), !l9(c, n, [e, t], r.work)) return;
	r.take(c), r.claim(e, i[s.start], u.at), r.claim(t, i[s.end], d.at);
	let f = l > 6 ? 2 : 0, p = (e) => Math.abs(c[e + 2] - c[e]) + Math.abs(c[e + 3] - c[e + 1]);
	for (let e = f; e + (l > 6 ? 6 : 4) <= l; e += 2) p(e) > p(f) && (f = e);
	return f9(c, f, { room: c[f] === c[f + 2] ? P.narrow : P.wide });
}
function rS(e) {
	let t = [];
	for (let n = 0; n + 1 < e.length; n += 2) t.push({
		x: e[n],
		y: e[n + 1]
	});
	return t;
}
function iS(e) {
	let t = /* @__PURE__ */ new Map(), n = e.map(({ a: e, b: n, tagStep: r = 0 }) => {
		let i = t.get(e)?.get(n) ?? t.get(n)?.get(e);
		if (!i) {
			i = {
				a: e,
				b: n,
				count: 0,
				tagStep: 0
			};
			let r = t.get(e);
			r || t.set(e, r = /* @__PURE__ */ new Map()), r.set(n, i);
		}
		return i.tagStep = Math.max(i.tagStep, r), [i, i.count++];
	});
	return e.map(({ a: e }, t) => {
		let [r, i] = n[t];
		return r.a === r.b ? {
			shift: 0,
			loop: {
				nth: i,
				count: r.count
			}
		} : r.count < 2 ? { shift: 0 } : aS(r, i, e);
	});
}
function aS(e, t, n) {
	let r = e.tagStep > 0 && cS(e.a, e.b);
	e.step ??= Math.min(Math.max(2 * P.pairShift, r ? e.tagStep : 0), 2 * o9(e.a, e.b) / (e.count - 1));
	let i = ((e.count - 1) / 2 - t) * e.step, a = n === e.a ? i : -i;
	return r ? {
		shift: a,
		...oS(e, t, n)
	} : { shift: a };
}
function oS(e, t, n) {
	let r = e.step;
	return r < e.tagStep / 2 ? { tagged: !0 } : r >= e.tagStep ? {
		tagged: !0,
		spaced: !0
	} : {
		tagged: !0,
		spaced: !0,
		stagger: t % 2 == 0 == (n === e.a) ? `start` : `end`
	};
}
const sS = (e, t) => e.x <= t.x && e.y <= t.y && e.x + e.width >= t.x + t.width && e.y + e.height >= t.y + t.height;
function cS(e, t) {
	if (sS(e, t) || sS(t, e)) return !1;
	let n = t.x + t.width / 2 - (e.x + e.width / 2), r = t.y + t.height / 2 - (e.y + e.height / 2);
	return Math.abs(n) > Math.abs(r);
}
function z(e, t, n) {
	if (n !== void 0) return e.markdown?.includes(t) ? {
		text: n.slice(1, -1),
		markdown: !0
	} : { text: n };
}
const lS = (e) => ({ line: e }), uS = (e) => ({ line: [e] }), dS = (e) => `line` in e ? e.line.map((e) => typeof e == `string` ? e : e.text).join(``) : e.text, fS = /[*_`\\]/g, pS = {
	"*": `&#42;`,
	_: `&#95;`,
	"`": `&#96;`,
	"\\": `&#92;`
}, mS = (e) => e.replace(fS, (e) => pS[e] ?? e);
function hS(e, t) {
	let n = (`line` in e ? e.line : [e]).map((e) => typeof e == `string` ? e : t(e)), r = n.some((e) => typeof e != `string` && e.markup === `markdown`), i = ``;
	for (let e of n) i += typeof e == `string` ? r ? mS(e) : e : r && e.markup !== `markdown` ? mS(e.text) : e.text;
	return {
		text: i,
		markup: r ? `markdown` : `plain`
	};
}
function gS(e, t, n) {
	let r = z(t, `label`, t.label) ?? { text: `` };
	return e.c4Type === `C4Dynamic` ? lS([`${n + 1}: `, r]) : r;
}
function _S(e) {
	let t = z(e, `techn`, e.techn);
	return t?.text ? lS([
		`[`,
		t,
		`]`
	]) : void 0;
}
var vS = class {
	work;
	boxes = [];
	constructor(e) {
		this.work = e;
	}
	add(e, t, n, r) {
		this.boxes.push(e, t, n, r);
	}
	around(e, t, n) {
		this.add(e - n, t - n, e + n, t + n);
	}
	border({ x: e, y: t, width: n, height: r }, i) {
		let [a, o] = [e + n, t + r];
		this.add(e - i, t - i, a + i, t + i), this.add(e - i, o - i, a + i, o + i), this.add(e - i, t + i, e + i, o - i), this.add(a - i, t + i, a + i, o - i);
	}
	covered(e, t, n, r) {
		let i = this.boxes;
		this.work.charge(i.length / 4);
		let a = 0;
		for (let o = 0; o < i.length; o += 4) {
			let s = Math.min(n, i[o + 2]) - Math.max(e, i[o]);
			if (s <= 0) continue;
			let c = Math.min(r, i[o + 3]) - Math.max(t, i[o + 1]);
			c > 0 && (a += s * c);
		}
		return a;
	}
}, yS = class {
	work;
	runs = [];
	owners = [];
	constructor(e) {
		this.work = e;
	}
	add(e, t) {
		for (let n = 2; n < t.length; n += 2) this.runs.push(t[n - 2], t[n - 1], t[n], t[n + 1]), this.owners.push(e);
	}
	through(e, t, n, r, i) {
		let a = this.runs;
		this.work.charge(this.owners.length);
		let o = {
			x0: t,
			y0: n,
			x1: r,
			y1: i
		}, s = 0;
		for (let t = 0; t < this.owners.length; t++) {
			if (this.owners[t] === e) continue;
			let n = 4 * t, r = {
				x: a[n],
				y: a[n + 1]
			};
			b5(o, r, {
				x: a[n + 2] - r.x,
				y: a[n + 3] - r.y
			}) <= 1 && s++;
		}
		return s;
	}
};
const bS = (e) => e ? Math.max(-P.maxOffset, Math.min(P.maxOffset, e)) : 0;
function xS(e, { x0: t, y0: n, x1: r, y1: i }) {
	e && (e.taken.add(t, n, r, i), e.tags && e.blocked.add(t, n, r, i));
}
function SS(e, { x0: t, y0: n, x1: r, y1: i }) {
	let a = e.borders?.covered(t, n, r, i) ?? 0, o = e.blocked.covered(t, n, r, i), s = e.heads;
	e.work.charge(s.length / 2);
	for (let e = 0; e < s.length; e += 2) {
		let a = Math.min(r, s[e] + P.arrow) - Math.max(t, s[e] - P.arrow), c = Math.min(i, s[e + 1] + P.arrow) - Math.max(n, s[e + 1] - P.arrow);
		a > 0 && c > 0 && (o += a * c);
	}
	return [o, a];
}
const CS = (e) => e?.text.width ?? 0, wS = (e) => e?.text.height ?? 0;
function TS({ model: e, config: t, fonts: n, measure: r, labelRoom: i }, a, o, s) {
	let c = t.wrapAll ? s : 1 / 0, l = r(gS(e, a, o), n.message, c, 0, `edge`), u = r(_S(a), n.message, c, S.Italic, `edge`);
	if (l || u) return {
		label: l,
		techn: u,
		lw: Math.max(CS(l), CS(u)) + i.x,
		lh: wS(l) + wS(u) + i.y
	};
}
function ES({ rel: e, index: t, r: n, input: r, keep: i, place: a }) {
	let o = TS(r, e, t, n.room);
	if (!o) return {
		cx: n.x0,
		top: n.y0,
		lw: 0,
		lh: 0
	};
	let { label: s, techn: c, lw: l, lh: u } = o, { at: d, dx: f, dy: p, crowded: m } = eC({
		rel: e,
		r: n,
		lw: l,
		lh: u,
		keep: i,
		place: a,
		tags: r.tags
	}), h = n.x0 + (n.x1 - n.x0) * d + f, g = n.y0 + (n.y1 - n.y0) * d + p - u / 2;
	return xS(i, {
		x0: h - l / 2,
		y0: g,
		x1: h + l / 2,
		y1: g + u
	}), {
		...s ? { label: s } : {},
		...c ? { techn: c } : {},
		cx: h,
		top: g,
		lw: l,
		lh: u,
		...m ? { crowded: !0 } : {}
	};
}
function eC({ rel: e, r: t, lw: n, lh: r, keep: i, place: a, tags: o }) {
	let s = Math.abs(t.nx) * (n / 2) + Math.abs(t.ny) * (r / 2) + P.besideGap, c = t.lean ? Math.max(0, Math.min(t.lean, s - P.leanSlack)) : s, l = [t.nx * c, t.ny * c], u = [l[0] + bS(e.offsetX), l[1] + bS(e.offsetY)];
	if (!i) return {
		at: P.slide[0],
		dx: u[0],
		dy: u[1],
		crowded: !1
	};
	let d = mC(t, n, r, i, iC(e, a)) ?? tC({
		r: t,
		lw: n,
		lh: r,
		given: u,
		online: l,
		keep: i
	});
	return cC(e, a, t, hC(t, d, n, r), o) ? {
		...d,
		crowded: !0
	} : d;
}
function tC(e) {
	let [t, n] = function(e) {
		let t = new SC(e);
		return t.run(), t.results();
	}(e), r = Math.min(e.lw, e.lh) / 2, i = rC(e, t);
	if (!n || !t.crowded && i <= r || n.crowded || nC(t, n)) return t;
	let a = i > rC(e, n) + r;
	return t.crowded || a ? {
		...n,
		crowded: !0
	} : t;
}
const nC = (e, t) => e.at === t.at && e.dx === t.dx && e.dy === t.dy;
function rC({ r: e, lw: t, lh: n }, r) {
	let i = hC(e, r, t, n);
	return lC(e, (i.x0 + i.x1) / 2, (i.y0 + i.y1) / 2);
}
const iC = (e, t) => sC(e) ? void 0 : t?.stagger, aC = (e, t, n) => e?.tagged === !0 && !_C(t, n), oC = (e, t) => _C(e, t) && lC(e, (t.x0 + t.x1) / 2, (t.y0 + t.y1) / 2) > P.onLineTolerance, sC = (e) => !!e.offsetX || !!e.offsetY, cC = (e, t, n, r, i) => i && !sC(e) && (aC(t, n, r) || oC(n, r));
function lC(e, t, n) {
	let r = T7(e.points, e.controls), i = 1 / 0;
	for (let e = 2; e < r.length; e += 2) i = Math.min(i, uC(t, n, r.slice(e - 2, e + 2)));
	return i;
}
function uC(e, t, [n, r, i, a]) {
	let [o, s] = [i - n, a - r], c = o * o + s * s, l = c > 0 ? Math.max(0, Math.min(1, ((e - n) * o + (t - r) * s) / c)) : 0;
	return Math.hypot(e - (n + l * o), t - (r + l * s));
}
const dC = () => P.arrow + P.tagClear + P.tagSlack;
function fC({ measure: e, fonts: t, labelRoom: n }) {
	let r = e(uS(`X`), t.message, 1 / 0);
	return r ? r.text.height + n.y + 2 * P.besideGap : 0;
}
const pC = (e, t) => Math.max(e, (t?.lh ?? 0) + 2 * P.besideGap);
function mC(e, t, n, r, i) {
	if (!i) return;
	let [a, o] = [e.x1 - e.x0, e.y1 - e.y0], s = Math.hypot(a, o), c = (dC() + (Math.abs(a) * t + Math.abs(o) * n) / s / 2) / s;
	if (!(c <= .5)) return;
	let l = {
		at: i === `start` ? c : 1 - c,
		dx: 0,
		dy: 0,
		crowded: !1
	};
	return gC(r, hC(e, l, t, n)) ? l : void 0;
}
function hC(e, { at: t, dx: n, dy: r }, i, a) {
	let o = e.x0 + (e.x1 - e.x0) * t + n, s = e.y0 + (e.y1 - e.y0) * t + r;
	return {
		x0: o - i / 2,
		y0: s - a / 2,
		x1: o + i / 2,
		y1: s + a / 2
	};
}
function gC(e, t) {
	return function(e, t) {
		let [n, r] = SS(e, t);
		return n + r;
	}(e, t) === 0 && e.taken.covered(t.x0, t.y0, t.x1, t.y1) === 0 && e.lines.through(e.own, t.x0, t.y0, t.x1, t.y1) === 0;
}
const _C = (e, t) => w7(T7(e.points, e.controls), t), vC = (e, t) => e[0] === t[0] && e[1] === t[1];
function yC(e, t, n) {
	let r = vC(e, t) ? [e] : [e, t];
	return n && !r.some((e) => vC(e, [0, 0])) && r.push([0, 0]), r;
}
function bC({ r: e, lw: t, lh: n, given: r, online: i }) {
	let a = Math.hypot(e.x1 - e.x0, e.y1 - e.y0), [o, s] = a > 0 ? [-(e.y1 - e.y0) / a, (e.x1 - e.x0) / a] : [0, 1];
	return {
		nx: o,
		ny: s,
		half: t / 2 * Math.abs(o) + n / 2 * Math.abs(s) + P.besideGap,
		depth: Math.abs(o) * t + Math.abs(s) * n,
		ax: r[0] - i[0],
		ay: r[1] - i[1]
	};
}
var xC = class {
	borders;
	best;
	least = 1 / 0;
	worst = 1 / 0;
	crossed = 0;
	clear = !1;
	open = !0;
	constructor(e, t) {
		this.borders = e, this.best = t;
	}
	get taking() {
		return this.open && !this.clear;
	}
	worse(e) {
		return e > this.worst || e === this.worst && e > 0;
	}
	offer(e, t, n, r) {
		(t < this.worst || r < this.least) && ([this.worst, this.least, this.crossed] = [
			t,
			r,
			n
		], this.best = e), t === 0 && r === 0 && (this.clear = !0);
	}
	worthStepping(e, t, n) {
		return e < P.besideSteps * t && (this.worst > 0 || e * n < this.least);
	}
	result() {
		return {
			...this.best,
			crowded: this.worst > 0 || this.crossed > 0
		};
	}
}, SC = class {
	input;
	judges;
	perLine;
	ons;
	frame;
	constructor(e) {
		this.input = e;
		let { lw: t, lh: n, given: r, keep: i } = e, a = {
			at: P.slide[0],
			dx: r[0],
			dy: r[1]
		};
		this.judges = i.borders ? [new xC(!0, a), new xC(!1, a)] : [new xC(!0, a)], this.perLine = P.lineCover * t * n, this.ons = yC(r, e.online, i.tags), this.frame = bC(e);
	}
	run() {
		let { tags: e } = this.input.keep;
		this.pass(P.slide, 1);
		for (let t of this.judges) t.open = t.worst > 0 || t.crossed > 0 || e;
		this.judges.some((e) => e.taking) && this.pass(P.fineSlide, e ? P.tagSplit : P.fineSplit);
	}
	results() {
		return [this.judges[0].result(), this.judges[1]?.result()];
	}
	settled() {
		return !this.judges.some((e) => e.taking);
	}
	pass(e, t) {
		let n = this.input.keep.tags && e !== P.fineSlide;
		this.onLine(e) || n && this.onLine(P.fineSlide) || this.beside(e, t);
	}
	onLine(e) {
		return this.ons.some(([t, n]) => this.tryAt(e, t, n, 0));
	}
	beside(e, t) {
		let { nx: n, ny: r, half: i, depth: a, ax: o, ay: s } = this.frame, c = P.besideStepCost * this.perLine / t;
		for (let l = 0; this.stepOut(l, t, c); l++) for (let c of [1, -1]) {
			let u = c * (i + l * a / t);
			if (this.tryAt(e, o + n * u, s + r * u, l / t)) return;
		}
	}
	stepOut(e, t, n) {
		for (let r of this.judges) r.taking && !r.worthStepping(e, t, n) && (r.open = !1);
		return !this.settled();
	}
	tryAt(e, t, n, r) {
		return e.some((e) => this.tryOne(e, t, n, r));
	}
	tryOne(e, t, n, r) {
		let i = this.boxAt(e, t, n), [a, o] = SS(this.input.keep, i), s = this.judges.map((e) => e.taking && !e.worse(a + (e.borders ? o : 0)) ? a + (e.borders ? o : 0) : -1);
		if (s.every((e) => e < 0)) return !1;
		let [c, l] = s.includes(0) ? this.costOf(i, r) : [0, 1 / 0], u = {
			at: e,
			dx: t,
			dy: n
		};
		for (let [e, t] of s.entries()) t > 0 ? this.judges[e].offer(u, t, 0, 1 / 0) : t === 0 && this.judges[e].offer(u, 0, c, l);
		return this.settled();
	}
	boxAt(e, t, n) {
		let { r, lw: i, lh: a } = this.input, [o, s] = [r.x0 + (r.x1 - r.x0) * e + t, r.y0 + (r.y1 - r.y0) * e + n];
		return {
			x0: o - i / 2,
			y0: s - a / 2,
			x1: o + i / 2,
			y1: s + a / 2
		};
	}
	costOf(e, t) {
		let { keep: n } = this.input, r = n.lines.through(n.own, e.x0, e.y0, e.x1, e.y1);
		return [r, n.taken.covered(e.x0, e.y0, e.x1, e.y1) + (r + t * P.besideStepCost) * this.perLine];
	}
};
function CC(e, t, n) {
	let r = EC(n, t);
	for (let t of e) {
		let e = t.nodes;
		for (let t = 0; t + 1 < e.length; t++) {
			let n = r.get(e[t])?.get(e[t + 1]);
			n && (e[t].gapAfter = TC(n, wC(e[t], e[t + 1])));
		}
	}
}
function wC(e, t) {
	let n = (e) => f5({
		x: 0,
		y: 0,
		width: e.w,
		height: e.h,
		form: e.form
	}).height;
	return Math.max(0, Math.min(n(e), n(t)) / 2 - P.portInset);
}
function TC(e, t) {
	let n = (t) => Math.max(0, ...e.filter((e, n) => n % 2 === t).map((e) => e.w)), r = Math.max(n(0), n(1));
	if (r === 0) return 0;
	let i = Math.max(...e.map((e) => e.step));
	return (function(e, t, n) {
		let r = Math.max(0, e - 1) * n;
		return r <= 2 * t ? `column` : r / 2 <= 2 * t ? `stagger` : `squeezed`;
	}(e.length, t, i) === `stagger` ? n(0) + n(1) + P.tagClear : r) + 2 * dC();
}
function EC(e, t) {
	let n = ew(t), r = /* @__PURE__ */ new Map(), i = (e) => {
		let t = r.get(e);
		return t || r.set(e, t = /* @__PURE__ */ new Map()), t;
	}, a = (e, t) => {
		let n = r.get(e)?.get(t);
		if (n) return n;
		let a = [];
		return i(e).set(t, a), i(t).set(e, a), a;
	}, o = fC(e);
	return e.model.relations.forEach((t, r) => {
		let i = n.get(t.from), s = n.get(t.to);
		if (!i || !s || i === s) return;
		let c = TS(e, t, r, P.narrow);
		a(i, s).push({
			w: c?.lw ?? 0,
			step: pC(o, c)
		});
	}), r;
}
function ew(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) t.has(n.element.alias) || t.set(n.element.alias, n);
	return t;
}
const tw = () => void 0, nw = {
	person: `Person`,
	system: `Software System`,
	container: `Container`,
	component: `Component`
};
function rw(e) {
	let t = nw[gx(e.kind).family], n = z(e, `techn`, e.techn);
	return n?.text ? lS([
		`[${t}: `,
		n,
		`]`
	]) : uS(`[${t}]`);
}
function iw(e) {
	let t = z(e, `type`, e.type);
	return t?.text ? lS([
		`[`,
		t,
		`]`
	]) : void 0;
}
const aw = (e) => z(e, `label`, e.label), ow = (e) => z(e, `descr`, e.descr);
function sw(e, t, n) {
	return {
		x: t,
		y: n,
		width: e.text.width,
		height: e.text.height,
		text: e.text,
		font: e.font,
		...e.style & S.Bold ? { bold: !0 } : {},
		...e.style & S.Italic ? { italic: !0 } : {}
	};
}
function cw(e, t) {
	let n = t.inline ? { inline: t.inline } : {}, r = (e) => xa(e.text, { markdown: e.markdown === !0 }, t);
	return (t, i, a, o = 0, s) => {
		if (t === void 0) return;
		let c = hS(typeof t == `string` ? { text: t } : t, r);
		if (c.text.trim() !== ``) return {
			text: ye(c.text, i, a, e, {
				...n,
				...c,
				keepWords: !0,
				style: o,
				...s ? { role: s } : {}
			}),
			font: i,
			style: o
		};
	};
}
const lw = (e, t) => ({
	x: e.x,
	y: e.y,
	width: e.w,
	height: e.h,
	form: t
});
function uw(e) {
	let t = e.warn ?? tw, n = e.units?.id === `cell` ? e.units : void 0, r = n ? i5(e5(e.config), n, t) : e5(e.config), i = n ? r5(e.measurer, n.pxPerUnit) : e.measurer, a = e.theme.value(`fontFamily`);
	return {
		warn: t,
		units: n,
		config: r,
		family: a,
		room: n ? a5(hw(r, e.theme), n.pxPerUnit) : hw(r, e.theme),
		fonts: t5(e.config, a, t),
		measure: cw(i, {
			config: e.config,
			inline: e.inline,
			warn: t
		})
	};
}
function dw(e, t) {
	var n;
	let r = uw(t), { units: i, config: a, fonts: o, measure: s } = r, c = e.elements.map((e, t) => vw(e, t, r, r.room)), l = fw(e, c, r.warn), u = function(e, t) {
		return {
			shapeGapX: 2 * t.c4ShapeMargin,
			shapeGapY: 2 * t.c4ShapeMargin,
			groupGapX: t.diagramMarginX,
			groupGapY: t.c4ShapeMargin + t.diagramMarginY,
			pad: t.c4ShapeMargin,
			nextLinePaddingX: t.nextLinePaddingX,
			headPadX: P.boundaryHeadPadX,
			shapeInRow: e.shapeInRow ?? t.c4ShapeInRow,
			boundaryInRow: e.boundaryInRow ?? t.c4BoundaryInRow
		};
	}(e, a), d = (n = t.units)?.id === `cell` ? {
		x: P.textLabelPad,
		y: 0
	} : o5(n);
	i || CC(l, c, {
		...r,
		model: e,
		labelRoom: d,
		tags: !0
	}), u7(l, u, (e, t) => yw(e, t, {
		config: a,
		fonts: o,
		measure: s
	}));
	let { endOf: f, shapes: p, frames: m } = pw(c, l, i !== void 0), h = bw({
		model: e,
		budget: Math.min(P.careBudget, t.limits?.maxLayoutWork ?? 1 / 0),
		endOf: f,
		shapes: p,
		frames: m,
		order: l,
		config: a,
		fonts: o,
		measure: s,
		labelRoom: d,
		tags: i === void 0
	}), g = s(e.title, {
		family: r.family,
		size: P.titleFontSize,
		weight: ux.normal
	}, 1 / 0), _ = i ? { cell: i.pxPerUnit } : {};
	return iT({
		nodes: c,
		order: l,
		relations: h,
		...g ? { title: g } : {},
		config: a,
		..._
	});
}
function fw(e, t, n) {
	let { parents: r, moved: i } = e7(e);
	for (let t of i) {
		let r = e.boundaries[t];
		n({
			code: `C4_BOUNDARY_CYCLE`,
			message: `C4 boundary "${r.alias}" is inside itself; it is drawn at the top level`,
			astIds: [r.ast]
		});
	}
	let a = mw(-1, void 0, -1), o = e.boundaries.map((e, t) => mw(t, e, r[t])), s = (e) => e >= 0 ? o[e] : a;
	for (let e of o) s(e.parent).kids.push(e);
	for (let e of t) s(e.element.parent < o.length ? e.element.parent : -1).nodes.push(e);
	let c = [a];
	for (let e of c) for (let t of e.kids) c.push(t);
	return E5(c, e.direction), c;
}
function pw(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = [];
	for (let t of e) {
		let e = lw(t, _5(t.form, n));
		i.push(e), r.has(t.element.alias) || r.set(t.element.alias, e);
	}
	let a = /* @__PURE__ */ new Map(), o = [];
	for (let e of t) {
		if (e.index < 0) continue;
		let t = lw(e, `frame`);
		o.push(t), a.has(e.boundary.alias) || a.set(e.boundary.alias, t);
	}
	return {
		endOf: (e) => r.get(e) ?? a.get(e),
		shapes: i,
		frames: o
	};
}
function mw(e, t, n) {
	return {
		index: e,
		...t ? { boundary: t } : {},
		parent: n,
		depth: -1,
		kids: [],
		nodes: [],
		head: 0,
		headW: 0,
		header: [],
		x: 0,
		y: 0,
		w: 0,
		h: 0
	};
}
function hw(e, t) {
	let n = 2 * e.c4ShapePadding, r = (e, r = n) => t.padding(e, r);
	return {
		pad: e.c4ShapePadding,
		least: e.width,
		figure: !0,
		cylinder: {
			x: r(`cylinderPaddingX`),
			y: r(`cylinderPaddingY`)
		},
		queue: {
			x: r(`cylinderPaddingX`, 2 * n) / 2,
			y: r(`cylinderPaddingY`, 2 * n) / 2
		},
		subroutine: {
			x: r(`subroutinePaddingX`),
			y: r(`subroutinePaddingY`)
		}
	};
}
function gw(e, { font: t, config: n, measure: r, wrapWidth: i }) {
	let a = n.wrap ? Math.max(i ?? n.width - 2 * n.c4ShapePadding, P.minWrapWidth) : 1 / 0, o = (e) => ({
		...t,
		size: t.size * e
	});
	return [
		r(e.name, t, a, S.Bold, `node`),
		r(e.type, o(P.typeScale), a, 0, `node`),
		r(e.descr, o(P.descrScale), a, 0, `node`)
	];
}
function _w(e, t, n) {
	let r = n;
	return e.map((e) => {
		if (!e) return;
		let n = sw(e, t - e.text.width / 2, r);
		return r += e.text.height + P.sectionGap, n;
	});
}
function vw(e, t, { config: n, fonts: r, measure: i }, a) {
	let o = gw({
		name: aw(e),
		type: rw(e),
		descr: ow(e)
	}, {
		font: r.element(e.kind),
		config: n,
		measure: i
	}), s = 0, c = 0, l = 0;
	for (let e of o) e && (s = Math.max(s, e.text.width), c += e.text.height, l++);
	c += Math.max(0, l - 1) * P.sectionGap;
	let u = l5(e), d = p5(u, s, c, a), f = a.figure && u === `person` ? function(e, t, n) {
		let r = f5({
			x: 0,
			y: 0,
			width: t,
			height: n,
			form: e
		});
		return r.y + r.height / 2;
	}(u, d.w, d.h) : void 0;
	return {
		...f === void 0 ? {} : { portMiddle: f },
		index: t,
		element: e,
		form: u,
		sections: o,
		textH: c,
		dx: d.dx,
		dy: d.dy,
		x: 0,
		y: 0,
		w: d.w,
		h: d.h
	};
}
function yw(e, t, { config: n, fonts: r, measure: i }) {
	let a = e.boundary, o = r.boundary, s = n.wrapAll ? Math.max(t, n.width) : 1 / 0, c = i(aw(a), {
		...o,
		size: o.size + P.boundaryLabelGrow
	}, s, S.Bold, `group`), l = i(iw(a), o, s, 0, `group`), u = i(ow(a), {
		...o,
		size: Math.max(P.minFontSize, o.size - P.boundaryDescrShrink)
	}, s, 0, `group`), d = P.boundaryLabelTop + (c?.text.height ?? 0);
	l && (d += P.boundaryTypeGap + l.text.height), u && (d += P.boundaryDescrGap + u.text.height), e.header = [
		c,
		l,
		u
	], e.head = d, e.headW = Math.max(c?.text.width ?? 0, l?.text.width ?? 0, u?.text.width ?? 0);
}
function bw(e) {
	let { model: t, endOf: n, shapes: r, frames: i, order: a } = e, o = e.tags ? fC(e) : 0, s = [];
	t.relations.forEach((t, r) => {
		let i = n(t.from), a = n(t.to), c = o && pC(o, TS(e, t, r, P.narrow));
		i && a && s.push({
			rel: t,
			index: r,
			a: i,
			b: a,
			tagStep: c
		});
	});
	let c = iS(s), l = new s9(e.budget), u = !0, d = new vS(l), f = new vS(l);
	Sw(r, e.tags, d, f);
	let p = e.tags ? a.flatMap((e) => {
		let t = ww(e);
		return t ? [{
			...t,
			form: `header`
		}] : [];
	}) : [], m = new vS(l);
	for (let t of i) m.border(t, e.tags ? P.tagClear : P.besideGap);
	let h = new c9(l);
	for (let e of i) h.frame(e);
	let g = s.map((e, t) => {
		l.done && (u = !1);
		let n = c[t] ?? { shift: 0 }, i = y9(e.a, e.b, {
			...n,
			...l.done ? {} : {
				others: r,
				headers: p
			},
			lanes: h
		}), a = n.spaced && i.kind === `line` ? {
			...i,
			nx: 0,
			ny: 0
		} : i;
		return xw(e.rel, a, d);
	}), _ = new yS(l);
	return g.forEach(({ r: e }, t) => _.add(t, T7(e.points, e.controls))), Cw(a, d, f), {
		list: s.map(({ rel: t, index: n }, r) => {
			let { r: i, startArrow: a, endArrow: o, heads: s } = g[r];
			return l.done && (u = !1), {
				rel: t,
				index: n,
				route: i,
				startArrow: a,
				endArrow: o,
				...ES({
					rel: t,
					index: n,
					r: i,
					input: e,
					keep: l.done ? void 0 : {
						taken: d,
						blocked: f,
						borders: m,
						heads: s,
						lines: _,
						own: r,
						work: l,
						tags: e.tags
					},
					place: c[r]
				})
			};
		}),
		careful: u
	};
}
function xw(e, t, n) {
	let r = e.kind === `birel` || e.kind === `rel_b`, i = e.kind !== `rel_b`, a = t.points, o = a.length, s = [];
	r && s.push(a[0], a[1]), i && s.push(a[o - 2], a[o - 1]);
	for (let e = 0; e < s.length; e += 2) n.around(s[e], s[e + 1], P.arrow);
	return {
		r: t,
		startArrow: r,
		endArrow: i,
		heads: s
	};
}
function Sw(e, t, n, r) {
	let i = e.flatMap(d5), a = t ? P.tagClear : 0;
	for (let e of i) r.add(e.x - a, e.y - a, e.x + e.width + a, e.y + e.height + a);
	for (let e of i) n.add(e.x + P.labelEdge, e.y + P.labelEdge, e.x + e.width - P.labelEdge, e.y + e.height - P.labelEdge);
}
function Cw(e, t, n) {
	for (let r of e) {
		let e = ww(r);
		e && (t.add(e.x, e.y, e.x + e.width, e.y + e.height), n.add(e.x, e.y, e.x + e.width, e.y + e.height));
	}
}
function ww(e) {
	if (e.index < 0) return;
	let [t, n, r] = e.header;
	if (!t && !n && !r) return;
	let i = e.y + P.boundaryLabelTop;
	return {
		x: e.x + (e.w - e.headW) / 2,
		y: i,
		width: e.headW,
		height: e.y + e.head - i
	};
}
function Tw(e) {
	let t = 1 / 0, n = 1 / 0, r = -1 / 0, i = -1 / 0, a = (e, a, o = 0, s = 0) => {
		t = Math.min(t, e), n = Math.min(n, a), r = Math.max(r, e + o), i = Math.max(i, a + s);
	};
	for (let t of e.order) t.index >= 0 && a(t.x, t.y, t.w, t.h);
	for (let t of e.nodes) a(t.x, t.y, t.w, t.h);
	for (let t of e.relations.list) {
		let e = [...t.route.points, ...t.route.controls ?? []];
		for (let t = 0; t < e.length; t += 2) a(e[t], e[t + 1]);
		(t.label || t.techn) && a(t.cx - t.lw / 2, t.top, t.lw, t.lh);
	}
	return t === 1 / 0 ? [
		0,
		0,
		0,
		0
	] : [
		t,
		n,
		r,
		i
	];
}
const Ew = ({ ox: e, oy: t }, n) => ({
	x: n.x + e,
	y: n.y + t,
	width: n.w,
	height: n.h
});
function eT(e, t) {
	let n = e.x + t.ox + e.w / 2 + e.dx, r = e.y + t.oy + e.h / 2 + e.dy - e.textH / 2, [i, a, o] = _w(e.sections, n, r);
	return {
		ast: e.element.ast,
		alias: e.element.alias,
		kind: e.element.kind,
		index: e.index,
		shape: e.form,
		box: Ew(t, e),
		...i ? { name: i } : {},
		type: a,
		...o ? { descr: o } : {}
	};
}
function tT(e, t) {
	let n = e.boundary, r = e.x + t.ox + e.w / 2, i = e.y + t.oy + P.boundaryLabelTop, a = [
		0,
		P.boundaryTypeGap,
		P.boundaryDescrGap
	], [o, s, c] = e.header.map((e, t) => {
		if (!e) return;
		i += a[t];
		let n = sw(e, r - e.text.width / 2, i);
		return i += e.text.height, n;
	});
	return {
		ast: n.ast,
		alias: n.alias,
		...n.nodeKind ? { nodeKind: n.nodeKind } : {},
		index: e.index,
		parent: e.parent,
		depth: e.depth,
		box: Ew(t, e),
		...o ? { label: o } : {},
		...s ? { type: s } : {},
		...c ? { descr: c } : {},
		head: e.head
	};
}
function nT(e, t, n) {
	let { label: r, techn: i, lw: a, lh: o } = e;
	if (!r && !i) return {};
	let s = r?.text.height ?? 0, c = n + (o - s - (i?.text.height ?? 0)) / 2, l = (e, n) => sw(e, t - e.text.width / 2, n);
	return {
		...r ? { label: l(r, c) } : {},
		...i ? { techn: l(i, c + s) } : {},
		labelBox: {
			x: t - a / 2,
			y: n,
			width: a,
			height: o
		}
	};
}
function rT(e, { ox: t, oy: n }) {
	let r = (e) => ({
		x: e.x + t,
		y: e.y + n
	}), i = rS(e.route.points).map(r), a = e.route.controls ? rS(e.route.controls).map(r) : [], o = i[0], s = i[i.length - 1];
	return {
		ast: e.rel.ast,
		index: e.index,
		kind: e.rel.kind,
		from: e.rel.from,
		to: e.rel.to,
		route: e.route.kind,
		points: i,
		...a.length === 2 ? { controls: [a[0], a[1]] } : {},
		start: {
			...o,
			dx: e.route.sdx,
			dy: e.route.sdy
		},
		end: {
			...s,
			dx: e.route.edx,
			dy: e.route.edy
		},
		startArrow: e.startArrow,
		endArrow: e.endArrow,
		...nT(e, e.cx + t, e.top + n),
		...e.crowded ? { crowded: !0 } : {}
	};
}
function iT(e) {
	let [t, n, r, i] = Tw(e), { diagramMarginX: a, diagramMarginY: o } = e.config, s = Math.max(r - t, e.title?.text.width ?? 0), c = i - n, l = e.title ? P.titleRow : 0, u = {
		ox: a - t + (s - (r - t)) / 2,
		oy: o + l - n
	}, d = e.title && sw(e.title, a + (s - e.title.text.width) / 2, o + (l - e.title.text.height) / 2), f = {
		x: a,
		y: o + l,
		width: s,
		height: c
	};
	return {
		width: s + 2 * a,
		height: l + c + 2 * o,
		...d ? { title: d } : {},
		boundaries: e.order.filter((e) => e.index >= 0).map((e) => tT(e, u)),
		elements: e.nodes.map((e) => eT(e, u)),
		relations: e.relations.list.map((e) => rT(e, u)),
		bounds: d ? go([f, d]) : f,
		careful: e.relations.careful,
		...e.config.wrapAll ? { labelsWrap: !0 } : {},
		...e.cell ? { cell: e.cell } : {}
	};
}
const B = {
	nodeSpacing: 80,
	rankSpacing: 60,
	edgeSpacing: le.edgeSpacing,
	arrowGap: 2,
	headGap: 16,
	headClear: 4,
	legendGap: 24,
	legendSwatch: 12,
	legendSwatchGap: 6,
	legendRowGap: 6,
	cellTitleRows: 3
};
function aT(e, t) {
	let { x: n, y: r } = t.pxPerUnit, i = t.builder, a = new Map(e.model.elements.map((e) => [e.id, e.parent])), o = (e) => {
		let t = a.get(e);
		return t === void 0 ? {} : { parent: t };
	}, s = [...e.leaves].map(([e, t]) => ({
		id: e,
		...o(e),
		width: Math.round(t.w / n),
		height: Math.round(t.h / r)
	})), c = [...e.frames].map(([e, t]) => {
		let [r, ...a] = t.header, s = a.reduce((e, t) => e + (t?.text.lines.length ?? 0), 0), c = Math.max(0, ...t.header.map((e) => e?.text.width ?? 0));
		return {
			id: e,
			...o(e),
			padding: ui(i, !0, s),
			title: {
				width: Math.round(c / n),
				height: +!!r
			}
		};
	}), l = e.edges.map(({ id: e, from: t, to: a, block: o }) => {
		let s = o && {
			width: Math.round(o.width / n),
			height: Math.round(o.height / r)
		};
		return Ci(i, e, t, a, s, 1);
	}), u = (e) => B[e], d = e.availableWidth;
	return {
		direction: e.model.direction,
		nodes: s,
		groups: c,
		edges: l,
		...li(t, e.model.direction, u),
		routing: `stepped`,
		headRoom: i.headRoom,
		diagramPadding: i.diagramPadding,
		metrics: t.engine,
		...t.grid === void 0 ? {} : { grid: t.grid },
		...d !== void 0 && Number.isFinite(d) && d > 0 ? { availableWidth: d } : {}
	};
}
function oT(e, t) {
	let { x: n, y: r } = t, i = (e) => ({
		...e,
		x: (e.x + .5) * n,
		y: (e.y + .5) * r,
		width: e.width * n,
		height: e.height * r
	}), a = (e) => ({
		...e,
		points: e.points.map((e) => ({
			...e,
			x: e.x * n,
			y: e.y * r
		})),
		...e.label ? { label: {
			x: (e.label.x + .5) * n,
			y: (e.label.y + .5) * r
		} } : {}
	});
	return {
		...e,
		width: e.width * n,
		height: e.height * r,
		nodes: new Map([...e.nodes].map(([e, t]) => [e, i(t)])),
		groups: new Map([...e.groups].map(([e, t]) => [e, {
			...i(t),
			title: {
				x: (t.title.x + .5) * n,
				y: (t.title.y + .5) * r
			}
		}])),
		edges: new Map([...e.edges].map(([e, t]) => [e, a(t)]))
	};
}
function sT(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let i of e.elements) {
		if (i.boundary) continue;
		let e = t(i), a = n(i.kind), o = mx(e) ? `External ${a}` : a;
		r.has(o) || r.set(o, {
			label: o,
			kind: e,
			of: i.kind
		});
	}
	return [...r.values()];
}
function cT(e) {
	let t = /* @__PURE__ */ new Set([...e.elements.flatMap((e) => e.tags), ...e.relations.flatMap((e) => e.tags)]), n = /* @__PURE__ */ new Map();
	for (let r of e.styles) {
		if (!t.has(r.target)) continue;
		let e = n.get(r.target) ?? {
			name: r.target,
			ast: r.ast
		};
		for (let { key: t, value: n } of r.entries) (t === `fill` || t === `stroke`) && (e[t] = n);
		n.set(r.target, e);
	}
	return [...n].map(([e, t]) => [e, function(e) {
		let { fill: t, stroke: n, ...r } = e;
		return {
			...r,
			...t !== void 0 && so(t) ? { fill: t } : {},
			...n !== void 0 && so(n) ? { stroke: n } : {}
		};
	}(t)]).filter(([, e]) => e.fill !== void 0 || e.stroke !== void 0).map(([e, t]) => ({
		label: e,
		tag: t
	}));
}
const lT = (e) => e && {
	...e,
	text: {
		...e.text,
		left: !0
	}
}, uT = (e) => Math.max(B.legendSwatch, e.text.height);
function dT(e, t, n) {
	let r = lT(n(uS(`Legend`), t.boundary, 1 / 0, S.Bold)), i = e.flatMap((e) => {
		let r = lT(n(uS(e.label), t.message, 1 / 0));
		return r ? [{
			entry: e,
			label: r
		}] : [];
	});
	if (!r || i.length === 0) return;
	let a = Math.max(...i.map((e) => e.label.text.width)), o = i.reduce((e, t) => e + B.legendRowGap + uT(t.label), r.text.height);
	return {
		title: r,
		rows: i,
		width: Math.max(r.text.width, B.legendSwatch + B.legendSwatchGap + a),
		height: o
	};
}
function fT(e, t, n) {
	let r = n + e.title.text.height, i = e.rows.map(({ entry: e, label: n }) => {
		r += B.legendRowGap;
		let i = uT(n), a = {
			swatch: {
				x: t,
				y: r + (i - B.legendSwatch) / 2,
				width: B.legendSwatch,
				height: B.legendSwatch
			},
			label: sw(n, t + B.legendSwatch + B.legendSwatchGap, r + (i - n.text.height) / 2),
			...e.kind ? { kind: e.kind } : {},
			...e.of ? { of: e.of } : {},
			...e.tag ? { tag: e.tag } : {}
		};
		return r += i, a;
	});
	return {
		box: {
			x: t,
			y: n,
			width: e.width,
			height: e.height
		},
		title: sw(e.title, t, n),
		rows: i
	};
}
const pT = {
	person: `Person`,
	softwareSystem: `Software System`,
	container: `Container`,
	component: `Component`,
	infrastructureNode: `Infrastructure Node`,
	group: `Group`,
	deploymentNode: `Deployment Node`
}, mT = (e) => pT[e];
function hT(e) {
	let t = _T[e.kind];
	return e.tags.includes(gT) ? `external_${t}` : t;
}
const gT = `external`, _T = {
	person: `person`,
	softwareSystem: `system`,
	container: `container`,
	component: `component`,
	infrastructureNode: `container`,
	group: `container`,
	deploymentNode: `container`
};
function vT(e, t = !0) {
	let n = t ? pT[e.kind] : void 0, r = yT(e);
	return n === void 0 ? r ? lS([
		`[`,
		r,
		`]`
	]) : uS(``) : r ? lS([
		`[${n}: `,
		r,
		`]`
	]) : uS(`[${n}]`);
}
function yT(e) {
	let t = z(e, `technology`, e.technology);
	return t?.text ? t : void 0;
}
function bT(e, t) {
	let n = t.kind === `person` ? `person` : `rounded`;
	for (let r of e.styles) if (r.target === t.kind || t.tags.includes(r.target)) for (let e of r.entries) e.key === `shape` && e.value === `cylinder` && (n = `cyl`);
	return n;
}
function xT(e, t, n) {
	let { config: r, fonts: i, measure: a } = n, o = gw({
		name: z(t, `name`, t.name),
		type: vT(t, n.stereotypeShown(t.kind)),
		descr: z(t, `description`, t.description)
	}, {
		font: i.element(hT(t)),
		config: r,
		measure: a,
		...t.kind === `person` && n.personWrapWidth !== void 0 ? { wrapWidth: n.personWrapWidth } : {}
	}), s = o.filter((e) => e !== void 0), c = Math.max(0, ...s.map((e) => e.text.width)), l = s.reduce((e, t) => e + t.text.height, 0) + Math.max(0, s.length - 1) * P.sectionGap, u = bT(e, t), d = p5(u, c, l, n.room);
	return {
		element: t,
		form: u,
		sections: o,
		textH: l,
		dx: d.dx,
		dy: d.dy,
		w: d.w,
		h: d.h
	};
}
function ST(e, { config: t, fonts: n, measure: r }) {
	let i = n.boundary, a = t.wrapAll ? t.width : 1 / 0, o = r(z(e, `name`, e.name), {
		...i,
		size: i.size + P.boundaryLabelGrow
	}, a, S.Bold, `group`), s = r(function(e) {
		let t = yT(e), n = z(e, `instances`, e.instances), r = t ? [
			`[`,
			t,
			`]`
		] : [];
		return n?.text && r.push(...t ? [` x`] : [`x`], n), r.length > 0 ? lS(r) : void 0;
	}(e), i, a, 0, `group`), c = r(z(e, `description`, e.description), {
		...i,
		size: Math.max(P.minFontSize, i.size - P.boundaryDescrShrink)
	}, a, 0, `group`), l = o?.text.height ?? 0;
	return s && (l += P.boundaryTypeGap + s.text.height), c && (l += P.boundaryDescrGap + c.text.height), {
		element: e,
		header: [
			o,
			s,
			c
		],
		head: P.boundaryLabelTop + l + B.headGap
	};
}
function CT(e) {
	let t = z(e, `description`, e.description) ?? { text: `` };
	return e.step === void 0 ? t : lS([`${e.step}. `, t]);
}
function wT(e, t, n) {
	let { config: r, fonts: i, measure: a } = n, o = r.wrapAll ? P.wide : 1 / 0, s = a(CT(e), i.message, o, S.Bold, `edge`), c = yT(e), l = a(c ? lS([
		`[`,
		c,
		`]`
	]) : void 0, i.message, o, S.Italic, `edge`);
	return {
		index: t,
		id: `rel:${t}`,
		relation: e,
		...s ? { label: s } : {},
		...l ? { techn: l } : {}
	};
}
const TT = {
	x: 0,
	y: 0
};
function ET(e, t = TT) {
	if (e.label || e.techn) return {
		width: Math.max(e.label?.text.width ?? 0, e.techn?.text.width ?? 0) + t.x,
		height: (e.label?.text.height ?? 0) + (e.techn?.text.height ?? 0) + t.y
	};
}
const eE = () => void 0;
function tE(e, { leaves: t, frames: n, edges: r }, i, { diagramPadding: a, available: o }) {
	let s = [], c = [], l = i.c4ShapeMargin;
	for (let r of e.elements) {
		let e = r.parent === void 0 ? {} : { parent: r.parent }, i = n.get(r.id), a = t.get(r.id);
		i ? c.push({
			id: r.id,
			...e,
			padding: {
				top: P.boundaryLabelTop,
				right: l,
				bottom: l,
				left: l
			},
			title: {
				width: Math.max(0, ...i.header.map((e) => e?.text.width ?? 0)),
				height: i.head - P.boundaryLabelTop
			}
		}) : a && s.push({
			id: r.id,
			...e,
			width: a.w,
			height: a.h
		});
	}
	return {
		direction: e.direction,
		nodes: s,
		groups: c,
		edges: r.map((e) => {
			let t = Ci(be.builder, e.id, e.relation.from, e.relation.to, ET(e), 1), { start: n, end: r } = e.relation;
			return (n === `arrow` || r === `none`) && (t.heads = {
				source: n === `arrow`,
				target: r === `arrow`
			}), t;
		}),
		spacing: {
			node: B.nodeSpacing,
			rank: B.rankSpacing,
			edge: B.edgeSpacing
		},
		routing: `stepped`,
		headRoom: P.arrow + B.arrowGap,
		diagramPadding: a,
		...o !== void 0 && Number.isFinite(o) && o > 0 ? { availableWidth: o } : {}
	};
}
function nE(e, t) {
	let n = t?.pxPerUnit, r = e.warn ?? eE, i = t ? i5(e5(e.config), t, r) : e5(e.config), a = e.theme.value(`fontFamily`), o = t5(e.config, a, r), s = hw(i, e.theme);
	return {
		measuring: {
			config: i,
			fonts: o,
			measure: cw(n ? r5(e.measurer, n) : e.measurer, {
				config: e.config,
				inline: e.inline,
				warn: r
			}),
			room: n ? a5(s, n) : s,
			stereotypeShown: function(e) {
				let { showStereotypes: t, hideStereotypes: n } = Tx(e), r = Array.isArray(n) ? n : [];
				return (e) => t !== !1 && !r.includes(e);
			}(e.config),
			personWrapWidth: function(e) {
				return nr(Tx(e).personWrappingWidth, 0);
			}(e.config)
		},
		fonts: o,
		family: a
	};
}
function rE(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	for (let i of e.elements) i.boundary ? r.set(i.id, ST(i, t)) : n.set(i.id, xT(e, i, t));
	let i = new Set(e.elements.map((e) => e.id));
	return {
		leaves: n,
		frames: r,
		edges: e.relations.flatMap((e, n) => i.has(e.from) && i.has(e.to) ? [wT(e, n, t)] : [])
	};
}
function iE(e, t, n, r, i) {
	if (r === void 0) return tE(e, t, i, {
		diagramPadding: Ex(n.config),
		available: n.availableWidth
	});
	let a = t.edges.map((e) => ({
		id: e.id,
		from: e.relation.from,
		to: e.relation.to,
		block: ET(e)
	})), { availableWidth: o } = n;
	return aT({
		model: e,
		...t,
		edges: a,
		...o === void 0 ? {} : { availableWidth: o }
	}, r);
}
function aE(e, t) {
	let n = t.units?.id === `cell` ? t.units : void 0, { measuring: r, fonts: i, family: a } = nE(t, n), o = rE(e, r), s = iE(e, o, t, n, r.config), c = r.measure(e.title, oE(a), 1 / 0), l = function(e, t, n) {
		return e.legend ? [...sT(e, t, n), ...cT(e)] : [];
	}(e, hT, mT), u = n ? void 0 : dT(l, i, r.measure);
	return {
		model: e,
		graph: s,
		...o,
		...c ? { title: c } : {},
		...u ? { legend: u } : {},
		diagramPadding: s.diagramPadding ?? Ex(t.config),
		config: r.config,
		labelRoom: o5(n),
		...n ? { cell: n.pxPerUnit } : {},
		...n && l.length > 0 ? { legendDropped: !0 } : {}
	};
}
const oE = (e) => ({
	family: e,
	size: P.titleFontSize,
	weight: ux.normal
});
function sE(e, t, n, r) {
	if (e.y === t.y) return e.y >= n && e.y <= r ? [Math.min(e.x, t.x), Math.max(e.x, t.x)] : void 0;
	let i = (n - e.y) / (t.y - e.y), a = (r - e.y) / (t.y - e.y), o = Math.max(0, Math.min(i, a)), s = Math.min(1, Math.max(i, a));
	if (o > s) return;
	let c = e.x + (t.x - e.x) * o, l = e.x + (t.x - e.x) * s;
	return [Math.min(c, l), Math.max(c, l)];
}
function cE(e, t, n) {
	let [r, i] = n, a = [];
	for (let t of e) for (let e = 1; e < t.length; e++) {
		let n = sE(t[e - 1], t[e], r, i);
		n && a.push(n);
	}
	for (let e of t) e.y < i && e.y + e.height > r && a.push([e.x, e.x + e.width]);
	return a.map(([e, t]) => [e - B.headClear, t + B.headClear]);
}
function lE(e, t, n, r) {
	let [i, a] = e, o = [...n].sort((e, t) => e[0] - t[0]), s = [], c = i, l;
	for (let [e, t] of o) e > c && s.push([c, Math.min(e, a)]), c = Math.max(c, t);
	c < a && s.push([c, a]);
	for (let [e, n] of s) {
		if (n - e < t) continue;
		let i = Math.min(Math.max(r, e + t / 2), n - t / 2);
		(l === void 0 || Math.abs(i - r) < Math.abs(l - r)) && (l = i);
	}
	return l ?? r;
}
const uE = (e) => e.cell ? B.cellTitleRows * e.cell.y : P.titleRow, dE = (e) => ({
	x: e.x - e.width / 2,
	y: e.y - e.height / 2,
	width: e.width,
	height: e.height
}), fE = (e, { ox: t, oy: n }) => ({
	...e,
	x: e.x + t,
	y: e.y + n
});
function pE(e, t) {
	let n = [...t.groups.values(), ...t.nodes.values()].map(dE), r = [];
	for (let i of e.edges) {
		let a = t.edges.get(i.id);
		if (!a) continue;
		r.push(...a.points);
		let o = ET(i, e.labelRoom);
		a.label && o && n.push(dE({
			...a.label,
			...o
		}));
	}
	if (n.length + r.length === 0) return [
		0,
		0,
		0,
		0
	];
	let i = [...n.flatMap((e) => [e.x, e.x + e.width]), ...r.map((e) => e.x)], a = [...n.flatMap((e) => [e.y, e.y + e.height]), ...r.map((e) => e.y)];
	return [
		Math.min(...i),
		Math.min(...a),
		Math.max(...i),
		Math.max(...a)
	];
}
function mE(e, t, n) {
	return e.model.elements.flatMap((r, i) => {
		let a = e.leaves.get(r.id), o = t.nodes.get(r.id);
		if (!a || !o) return [];
		let s = fE(dE(o), n), c = s.x + s.width / 2 + a.dx, l = s.y + s.height / 2 + a.dy - a.textH / 2, [u, d, f] = _w(a.sections, c, l);
		return [{
			ast: r.ast,
			alias: r.id,
			kind: hT(r),
			index: i,
			shape: a.form,
			box: s,
			...u ? { name: u } : {},
			...d ? { type: d } : {},
			...f ? { descr: f } : {}
		}];
	});
}
function hE(e, t, n, r) {
	let i = r.map((e) => e.points), a = r.flatMap((e) => e.labelBox ? [e.labelBox] : []), o = e.model.elements.filter((e) => e.boundary), s = new Map(o.map((e, t) => [e.id, t])), c = /* @__PURE__ */ new Map();
	return o.flatMap((r, l) => {
		let u = e.frames.get(r.id), d = t.groups.get(r.id);
		if (!u || !d) return [];
		let f = r.parent === void 0 ? -1 : s.get(r.parent) ?? -1, p = f < 0 ? 0 : c.get(o[f].id) + 1;
		c.set(r.id, p);
		let m = fE(dE(d), n), h = m.y + P.boundaryLabelTop, g = Math.max(0, ...u.header.map((e) => e?.text.width ?? 0)), _ = lE([m.x + P.boundaryHeadPadX, m.x + m.width - P.boundaryHeadPadX], g, cE(i, a, [h, m.y + u.head - B.headGap]), m.x + m.width / 2), v = h, y = [
			0,
			P.boundaryTypeGap,
			P.boundaryDescrGap
		], [ee, b, te] = u.header.map((e, t) => {
			if (!e) return;
			v += y[t];
			let n = sw(e, _ - e.text.width / 2, v);
			return v += e.text.height, n;
		});
		return [{
			ast: r.ast,
			alias: r.id,
			index: l,
			parent: f,
			depth: p,
			box: m,
			...ee ? { label: ee } : {},
			...b ? { type: b } : {},
			...te ? { descr: te } : {},
			head: u.head
		}];
	});
}
const gE = (e, t) => {
	let n = function(e, t) {
		let n = Math.hypot(t.x - e.x, t.y - e.y);
		return n === 0 ? {
			x: 0,
			y: 0
		} : {
			x: (t.x - e.x) / n,
			y: (t.y - e.y) / n
		};
	}(t, e);
	return {
		x: e.x,
		y: e.y,
		dx: n.x,
		dy: n.y
	};
};
function _E(e, t, n, r) {
	let i = t.edges.get(e.id);
	if (!i || i.points.length < 2) return;
	let a = function(e) {
		return e.filter((t, n) => {
			let r = e[n - 1], i = e[n + 1];
			return !r || !i || (t.x - r.x) * (i.y - t.y) - (t.y - r.y) * (i.x - t.x) !== 0;
		});
	}(i.points.map((e) => ({
		x: e.x + n.ox,
		y: e.y + n.oy
	}))), o = a.length, { relation: s } = e, c = s.start === `arrow`, l = s.end === `arrow`, u = ET(e, r);
	return {
		ast: s.ast,
		index: e.index,
		kind: function(e, t) {
			return e ? t ? `birel` : `rel_b` : `rel`;
		}(c, l),
		from: s.from,
		to: s.to,
		route: o === 2 ? `line` : `bent`,
		points: a,
		start: gE(a[0], a[1]),
		end: gE(a[o - 1], a[o - 2]),
		startArrow: c,
		endArrow: l,
		...i.label && u ? (() => {
			let t = fE(dE({
				...i.label,
				...u
			}), n), a = (e, n) => e && sw(e, t.x + (t.width - e.text.width) / 2, n), o = t.y + r.y / 2, s = a(e.label, o), c = a(e.techn, o + (e.label?.text.height ?? 0));
			return {
				...s ? { label: s } : {},
				...c ? { techn: c } : {},
				labelBox: t
			};
		})() : {}
	};
}
function vE(e, t) {
	let [n, r, i, a] = pE(e, t), o = e.diagramPadding, s = Math.max(i - n, e.title?.text.width ?? 0, e.legend?.width ?? 0), c = e.title ? uE(e) : 0, l = {
		ox: o - n + (s - (i - n)) / 2,
		oy: o + c - r
	}, u = e.title && sw(e.title, o + (s - e.title.text.width) / 2, o + (c - e.title.text.height) / 2), d = {
		x: o,
		y: o + c,
		width: s,
		height: a - r
	}, f = e.legend && fT(e.legend, o, d.y + d.height + B.legendGap), p = f ? B.legendGap + f.box.height : 0, m = go([d, ...[u, f?.box].filter((e) => e !== void 0)]), h = e.edges.flatMap((n) => _E(n, t, l, e.labelRoom) ?? []);
	return {
		width: s + 2 * o,
		height: c + (a - r) + p + 2 * o,
		...u ? { title: u } : {},
		boundaries: hE(e, t, l, h),
		elements: mE(e, t, l),
		relations: h,
		...f ? { legend: f } : {},
		bounds: m,
		careful: !0,
		...e.config.wrapAll ? { labelsWrap: !0 } : {},
		...e.cell ? { cell: e.cell } : {},
		...e.legendDropped ? { legendDropped: !0 } : {}
	};
}
const yE = /* @__PURE__ */ new Set([
	void 0,
	`layered`,
	`dagre`
]);
function bE({ config: e, warn: t }) {
	let n = e.layout;
	yE.has(n) || t?.({
		code: `C4BETA_LAYOUT_IGNORED`,
		message: `c4-beta is laid out with "layered"; layout "${String(n)}" is ignored.`,
		path: `layout`
	});
}
const xE = (...e) => function(e, t) {
	bE(t);
	let n = aE(e, t), r = ve(n.graph);
	return {
		prepared: n,
		laid: r,
		scene: vE(n, n.cell ? oT(r, n.cell) : r)
	};
}(...e).scene;
var SE = class {
	seen = /* @__PURE__ */ new Map();
	next(e) {
		let t = (this.seen.get(e) ?? 0) + 1;
		return this.seen.set(e, t), t === 1 ? e : `${e}@${t}`;
	}
};
const CE = {
	fill: void 0,
	stroke: void 0,
	color: void 0,
	line: [
		`solid`,
		`dashed`,
		`dotted`
	],
	shape: [`cylinder`]
}, wE = "a colour is a CSS colour name, `currentColor`, `#` and 3, 4, 6 or 8 hex digits, or `rgb(…)`, `rgba(…)`, `hsl(…)` or `hsla(…)`", TE = (e, t) => {
	let n = e.map((e) => `\`${e}\``);
	return n.length < 2 ? n.join(``) : `${n.slice(0, -1).join(`, `)} ${t} ${n.at(-1)}`;
};
function EE() {
	let e = Object.entries(CE), t = e.filter(([, e]) => !e).map(([e]) => e), n = e.flatMap(([e, t]) => t ? [`\`${e}\` takes ${TE(t, `or`)}`] : []);
	return [`${TE(t, `and`)} take a colour`, ...n].join(`; `);
}
const eD = /* @__PURE__ */ new Set([`person`, `softwareSystem`]);
function tD(e, t, n = []) {
	return new nD(e, t, n).build();
}
var nD = class {
	doc;
	diagnostics;
	unreadable;
	kind = `context`;
	direction = `TB`;
	legend = !0;
	title;
	accTitle = ``;
	accDescr = ``;
	elements = [];
	byId = /* @__PURE__ */ new Map();
	styles = [];
	dropped = {
		technology: [],
		instances: [],
		step: [],
		style: []
	};
	constructor(e, t, n) {
		this.doc = e, this.diagnostics = t, this.unreadable = n;
	}
	build() {
		let e = [], t = [];
		for (let n of this.doc.children) n.type === `Element` ? t.push(n) : n.type === `Relation` ? e.push(n) : this.statement(n);
		this.addElements(t);
		let n = e.flatMap((e) => this.relation(e));
		return this.warn(`C4BETA_TECHNOLOGY_DROPPED`, `A person and a software system have no technology; it is not drawn`, this.dropped.technology), this.warn(`C4BETA_INSTANCES_DROPPED`, "`instances` belongs to a deployment node; it is not drawn", this.dropped.instances), this.warn(`C4BETA_STEP_IGNORED`, "A step number counts in a `dynamic` diagram; it is not drawn", this.dropped.step), this.warn(`C4BETA_STYLE_IGNORED`, `These style entries are ignored (${EE()})`, this.dropped.style), this.warn(sx, `These style lines are not drawn, as a value is not a colour (${wE})`, this.unreadable), {
			kind: this.kind,
			direction: this.direction,
			legend: this.legend,
			...this.title === void 0 ? {} : { title: this.title },
			accTitle: this.accTitle,
			accDescr: this.accDescr,
			elements: this.elements,
			relations: n,
			styles: this.styles
		};
	}
	statement(e) {
		e.type === `Header` && e.kind ? this.kind = e.kind : e.type === `Title` ? this.title = e.text : e.type === `AccTitle` ? this.accTitle = e.text : e.type === `AccDescr` ? this.accDescr = e.text : e.type === `Direction` ? this.direction = e.direction : e.type === `Legend` ? this.legend = e.on : e.type === `Style` && this.style(e);
	}
	style(e) {
		let t = e.entries.filter((e) => {
			let t = CE[e.key], n = Object.hasOwn(CE, e.key) && (!t || t.includes(e.value));
			return n || this.dropped.style.push({
				range: e.range,
				what: `\`${e.key}:${e.value}\``
			}), n;
		}).map(({ key: e, value: t }) => ({
			key: e,
			value: t
		}));
		this.styles.push({
			target: e.target,
			entries: t,
			ast: e.id
		});
	}
	addElements(e) {
		let t = e.map((e) => ({
			node: e,
			parent: void 0
		})).reverse();
		for (let e = t.pop(); e; e = t.pop()) {
			let { node: n } = e, r = this.byId.get(n.name);
			r ? this.duplicate(n, r.node) : this.add(n, e.parent);
			let i = r?.element.id ?? n.name;
			for (let e = n.children.length - 1; e >= 0; e--) {
				let r = n.children[e];
				r && t.push({
					node: r,
					parent: i
				});
			}
		}
	}
	duplicate(e, t) {
		this.diagnostics.error(`C4BETA_DUPLICATE_ID`, `The id \`${e.name}\` is already declared. Every element needs its own id.`, e.idRange, { related: [{
			message: `First declared here.`,
			range: t.idRange
		}] });
	}
	add(e, t) {
		let n = e.technology ?? ``;
		n && eD.has(e.kind) && this.dropped.technology.push({
			range: e.range,
			what: `\`${e.name}\``
		});
		let r = e.kind === `deploymentNode`;
		e.instances !== void 0 && !r && this.dropped.instances.push({
			range: e.range,
			what: `\`${e.name}\``
		});
		let i = {
			id: e.name,
			kind: e.kind,
			name: e.label,
			description: e.description ?? ``,
			technology: eD.has(e.kind) ? `` : n,
			...r && e.instances !== void 0 ? { instances: e.instances } : {},
			...e.markdown ? { markdown: e.markdown.map((e) => e === `label` ? `name` : e) } : {},
			tags: e.tags,
			...t === void 0 ? {} : { parent: t },
			boundary: e.children.length > 0 || e.kind === `group` || r,
			ast: e.id
		};
		this.elements.push(i), this.byId.set(e.name, {
			element: i,
			node: e
		});
	}
	relation(e) {
		let t = [[e.from, e.fromRange], [e.to, e.toRange]].filter(([e]) => !this.byId.has(e));
		for (let [n, r] of t) this.diagnostics.error(ox, `The relation \`${e.from} --> ${e.to}\` names \`${n}\`, which is no element. Declare it with a statement such as \`person ${n} "Name"\`.`, r);
		if (t.length > 0) return [];
		let n = this.kind === `dynamic`;
		return e.step !== void 0 && !n && this.dropped.step.push({
			range: e.range,
			what: `\`${e.step}:\``
		}), [{
			from: e.from,
			to: e.to,
			start: e.start,
			end: e.end,
			description: e.description ?? ``,
			technology: e.technology ?? ``,
			...e.step !== void 0 && n ? { step: e.step } : {},
			...e.markdown ? { markdown: [...e.markdown] } : {},
			tags: e.tags,
			ast: e.id
		}];
	}
	warn(e, t, n) {
		let [r, ...i] = n;
		if (!r) return;
		let a = n.map((e) => e.what), o = i.map((e) => ({
			message: `Also here: ${e.what}.`,
			range: e.range
		}));
		this.diagnostics.warning(e, `${t}: ${a.join(`, `)}.`, r.range, o.length > 0 ? { related: o } : void 0);
	}
};
const V = {
	Header: 96,
	Context: 97,
	Container: 98,
	Component: 99,
	Dynamic: 100,
	Deployment: 101,
	Person: 102,
	SoftwareSystem: 103,
	Group: 104,
	DeploymentNode: 105,
	InfrastructureNode: 106,
	Instances: 107,
	On: 108,
	Off: 109,
	Tb: 110,
	Bt: 111,
	Lr: 112,
	Rl: 113,
	Direction: 114,
	Legend: 115,
	Style: 116,
	Title: 117,
	AccTitle: 118,
	AccDescr: 119,
	ArrowRight: 120,
	ArrowLeft: 121,
	ArrowBoth: 122,
	ArrowUndirected: 123,
	Tag: 124,
	Colon: 125,
	Comma: 126,
	Lbrace: 127,
	Rbrace: 128,
	Step: 129,
	Hex: 130,
	String: 131,
	Id: 132,
	ColorFunction: 133
}, rD = E(C.Comment, C.Directive, C.Space), iD = /* @__PURE__ */ new Map([
	[`c4-beta`, V.Header],
	[`context`, V.Context],
	[`container`, V.Container],
	[`component`, V.Component],
	[`dynamic`, V.Dynamic],
	[`deployment`, V.Deployment],
	[`person`, V.Person],
	[`softwareSystem`, V.SoftwareSystem],
	[`group`, V.Group],
	[`deploymentNode`, V.DeploymentNode],
	[`infrastructureNode`, V.InfrastructureNode],
	[`instances`, V.Instances],
	[`on`, V.On],
	[`off`, V.Off],
	[`TB`, V.Tb],
	[`BT`, V.Bt],
	[`LR`, V.Lr],
	[`RL`, V.Rl],
	[`direction`, V.Direction],
	[`legend`, V.Legend],
	[`style`, V.Style]
]), aD = E(V.Id, V.Header, V.Context, V.Container, V.Component, V.Dynamic, V.Deployment, V.Person, V.SoftwareSystem, V.Group, V.DeploymentNode, V.InfrastructureNode, V.Instances, V.On, V.Off, V.Tb, V.Bt, V.Lr, V.Rl), oD = E(V.Person, V.SoftwareSystem, V.Container, V.Component, V.Group, V.DeploymentNode, V.InfrastructureNode), sD = E(V.Context, V.Container, V.Component, V.Dynamic, V.Deployment), cD = [
	[`<-->`, V.ArrowBoth],
	[`-->`, V.ArrowRight],
	[`<--`, V.ArrowLeft]
], lD = /* @__PURE__ */ new Map([
	[44, V.Comma],
	[123, V.Lbrace],
	[125, V.Rbrace]
]), uD = /* @__PURE__ */ new Map([
	[34, `string`],
	[39, `string`],
	[58, `colon`],
	[35, `hex`],
	[45, `arrow`],
	[60, `arrow`],
	[37, `percent`],
	[44, `single`],
	[123, `single`],
	[125, `single`]
]), dD = /* @__PURE__ */ new Set([
	3,
	4,
	6,
	8
]), fD = /* @__PURE__ */ new Set([
	`rgb`,
	`rgba`,
	`hsl`,
	`hsla`
]);
function pD(e, t, n) {
	return new mD(e, t, n).run();
}
var mD = class {
	src;
	directives;
	w;
	p;
	lineStart = !0;
	nextDirective = 0;
	noBraceFrom = 1 / 0;
	leading = !0;
	constructor(e, t, n) {
		this.src = e, this.directives = n, this.p = t, this.w = new en(Math.max(16, e.length >> 2));
	}
	run() {
		let { src: e } = this;
		for (; this.p < e.length;) {
			let t = e.charCodeAt(this.p);
			this.blank(t) ? this.p++ : this.directive() || (t === 10 || t === 13 ? this.newline(t) : this.token(t));
		}
		return this.w.finish(e);
	}
	blank(e) {
		return p(e) || this.leading && g(e) && e !== 10 && e !== 13;
	}
	emit(e, t) {
		this.w.push(e, this.p, t), this.p = t, this.lineStart = !1, this.leading = !1;
	}
	directive() {
		let { directives: e } = this;
		for (; (e[this.nextDirective]?.start ?? this.p) < this.p;) this.nextDirective++;
		let t = e[this.nextDirective];
		return !t || t.start !== this.p ? !1 : (this.w.push(C.Directive, t.start, t.end), this.p = t.end, this.nextDirective++, !0);
	}
	newline(e) {
		let t = e === 13 && this.src.charCodeAt(this.p + 1) === 10;
		this.w.push(C.Newline, this.p, this.p + (t ? 2 : 1)), this.p += t ? 2 : 1, this.lineStart = !0;
	}
	token(e) {
		let t = uD.get(e);
		t ? this[t](e) : _(e) ? this.word() : this.emit(C.Error, tr(this.src, this.p));
	}
	single(e) {
		this.emit(lD.get(e) ?? C.Error, this.p + 1);
	}
	percent() {
		this.src.charCodeAt(this.p + 1) === 37 ? this.comment() : this.emit(C.Error, this.p + 1);
	}
	colon() {
		let e = this.tagAt();
		this.emit(e > 0 ? V.Tag : V.Colon, e > 0 ? e : this.p + 1);
	}
	comment() {
		let e = this.lineEnd(this.p);
		this.w.push(C.Comment, this.p, e), this.p = e;
	}
	lineEnd(e) {
		let t = e;
		for (; t < this.src.length;) {
			let e = this.src.charCodeAt(t);
			if (e === 10 || e === 13) break;
			t++;
		}
		return t;
	}
	textEnd(e) {
		let { src: t } = this, n = e;
		for (; n < t.length;) {
			let e = t.charCodeAt(n);
			if (e === 10 || e === 13 || e === 37 && t.charCodeAt(n + 1) === 37) break;
			n++;
		}
		return n;
	}
	string(e) {
		let { src: t } = this, n = this.p + 1;
		for (; n < t.length; n++) {
			let r = t.charCodeAt(n);
			if (r === e || r === 10 || r === 13 || r === 92 && _i(t.charCodeAt(n + 1))) break;
			r === 92 && n++;
		}
		t.charCodeAt(n) === e ? this.emit(V.String, n + 1) : this.emit(C.Error, n);
	}
	tagAt() {
		let { src: e, p: t } = this;
		return e.charCodeAt(t + 1) !== 58 || e.charCodeAt(t + 2) !== 58 ? 0 : _(e.charCodeAt(t + 3)) ? this.wordEnd(t + 3) : 0;
	}
	hex() {
		let { src: e, p: t } = this, n = t + 1;
		for (; gi(e.charCodeAt(n));) n++;
		let r = dD.has(n - t - 1) && !_(e.charCodeAt(n));
		this.emit(r ? V.Hex : C.Error, r ? n : t + 1);
	}
	colorFunctionEnd(e) {
		let { src: t } = this;
		if (t.charCodeAt(e) !== 40) return 0;
		for (let n = e + 1; n < t.length; n++) {
			let e = t.charCodeAt(n);
			if (e === 41) return n + 1;
			if (e === 40 || e === 10 || e === 13 || e === 37 && t.charCodeAt(n + 1) === 37) return 0;
		}
		return 0;
	}
	arrow() {
		let { src: e, p: t } = this, n = e.charCodeAt(t + 3), r = e.startsWith(`---`, t) && n !== 45 && n !== 62 ? [`---`, V.ArrowUndirected] : cD.find(([n]) => e.startsWith(n, t));
		this.emit(r ? r[1] : C.Error, this.p + (r ? r[0].length : 1));
	}
	wordEnd(e) {
		let { src: t } = this, n = e;
		for (;;) {
			for (; _(t.charCodeAt(n));) n++;
			if (t.charCodeAt(n) === 45 && _(t.charCodeAt(n + 1))) n++;
			else return n;
		}
	}
	word() {
		let { src: e, p: t } = this;
		if (this.lineStart && m(e.charCodeAt(t)) && this.step()) return;
		let n = this.wordEnd(t), r = e.slice(t, n), i = iD.get(r), a = fD.has(r) ? this.colorFunctionEnd(n) : 0;
		a > 0 ? this.emit(V.ColorFunction, a) : r === `title` ? this.emit(V.Title, this.textEnd(n)) : r === `accTitle` ? this.accTitle(n) : r === `accDescr` ? this.accDescr(n) : this.emit(i ?? V.Id, n);
	}
	step() {
		let { src: e, p: t } = this, n = t;
		for (; m(e.charCodeAt(n));) n++;
		let r = n;
		for (; p(e.charCodeAt(r));) r++;
		return e.charCodeAt(r) === 58 && (this.emit(V.Step, n), !0);
	}
	blanksEnd(e, t) {
		let n = e;
		for (; n < this.src.length && t(this.src.charCodeAt(n));) n++;
		return n;
	}
	accTitle(e) {
		let t = this.blanksEnd(e, p);
		this.src.charCodeAt(t) === 58 ? this.emit(V.AccTitle, this.textEnd(t + 1)) : this.emit(C.Error, e);
	}
	accDescr(e) {
		let { src: t } = this, n = this.blanksEnd(e, p);
		if (t.charCodeAt(n) === 58) {
			this.emit(V.AccDescr, this.textEnd(n + 1));
			return;
		}
		let r = this.blanksEnd(e, g);
		if (t.charCodeAt(r) !== 123) this.emit(C.Error, e);
		else {
			let e = r >= this.noBraceFrom ? -1 : t.indexOf(`}`, r);
			e < 0 && (this.noBraceFrom = Math.min(this.noBraceFrom, r)), this.emit(e < 0 ? C.Error : V.AccDescr, e < 0 ? this.lineEnd(r) : e + 1);
		}
	}
};
const hD = [C.Newline, C.EOF], gD = [
	V.Person,
	V.SoftwareSystem,
	V.Container,
	V.Component,
	V.Group,
	V.DeploymentNode,
	V.InfrastructureNode
], _D = [V.Id], vD = [V.Header], yD = [
	V.Context,
	V.Container,
	V.Component,
	V.Dynamic,
	V.Deployment,
	...hD
], bD = [
	...gD,
	V.Title,
	V.AccTitle,
	V.AccDescr,
	V.Direction,
	V.Legend,
	V.Style,
	V.Id,
	V.Step
], xD = [...gD, V.Rbrace], SD = [
	V.String,
	V.Instances,
	V.Tag,
	V.Lbrace,
	...hD
], CD = [
	V.Instances,
	V.Tag,
	V.Lbrace,
	...hD
], wD = [
	V.Tag,
	V.Lbrace,
	...hD
], TD = [
	V.ArrowRight,
	V.ArrowLeft,
	V.ArrowBoth,
	V.ArrowUndirected
], ED = [
	V.Colon,
	V.Tag,
	...hD
], eO = [
	V.String,
	V.Tag,
	...hD
], tO = [V.Tag, ...hD], nO = [
	V.Tb,
	V.Bt,
	V.Lr,
	V.Rl
], rO = [V.On, V.Off], iO = [
	V.Hex,
	V.ColorFunction,
	V.Id
], aO = [V.Comma, ...hD], oO = E(V.Colon, V.Comma, V.Lbrace, V.Rbrace, V.String, ...TD), sO = {
	[V.Title]: `title`,
	[V.AccTitle]: `accTitle`,
	[V.AccDescr]: `accDescr`
};
function cO(e, t, n, r, i) {
	let a = sO[t];
	if (a === void 0) return;
	let o = n + (/^[\t ]*/.exec(e.slice(n, r))?.[0].length ?? 0) + a.length, s = t === V.AccDescr && /^\s*\{/.test(e.slice(o, r));
	return i > o && (i < r || !s) ? a : void 0;
}
function lO(e, t, n) {
	let r = -1;
	for (let e = 0; e < t.length && (t.start[e] ?? 0) < n; e++) r = e;
	let i = t.start[r] ?? 0, a = t.end[r] ?? 0;
	if (r < 0 || a < n) return `INITIAL`;
	let o = t.kind[r] ?? C.EOF, s = e.charCodeAt(i);
	return o === V.String && n < a || o === C.Error && (s === 34 || s === 39) ? `string` : cO(e, o, i, a, n) ?? `INITIAL`;
}
const uO = /* @__PURE__ */ new Map([
	[V.Context, `context`],
	[V.Container, `container`],
	[V.Component, `component`],
	[V.Dynamic, `dynamic`],
	[V.Deployment, `deployment`]
]), dO = /* @__PURE__ */ new Map([
	[V.Person, `person`],
	[V.SoftwareSystem, `softwareSystem`],
	[V.Container, `container`],
	[V.Component, `component`],
	[V.Group, `group`],
	[V.DeploymentNode, `deploymentNode`],
	[V.InfrastructureNode, `infrastructureNode`]
]), fO = /* @__PURE__ */ new Map([
	[V.Tb, `TB`],
	[V.Bt, `BT`],
	[V.Lr, `LR`],
	[V.Rl, `RL`]
]), pO = /* @__PURE__ */ new Map([
	[V.Title, `Title`],
	[V.AccTitle, `AccTitle`],
	[V.AccDescr, `AccDescr`]
]), mO = E(V.Title, V.AccTitle, V.AccDescr, V.Direction, V.Legend, V.Style), hO = E(V.ArrowRight, V.ArrowLeft, V.ArrowBoth, V.ArrowUndirected), gO = E(C.Newline, C.EOF), _O = new pt([
	["`c4-beta`", [V.Header]],
	["an element such as `person`", [V.Person, V.SoftwareSystem]],
	[`an id`, [V.Id]],
	["a name in quotes, as in `\"Payments\"`", [V.String]],
	["an arrow such as `-->`", [
		V.ArrowRight,
		V.ArrowLeft,
		V.ArrowBoth,
		V.ArrowUndirected
	]],
	["`:` and a label", [V.Colon]],
	["`:` after a step number", [V.Step]],
	["a direction such as `LR`", [
		V.Tb,
		V.Bt,
		V.Lr,
		V.Rl
	]],
	["`on` or `off`", [V.On, V.Off]],
	["`title`, `direction`, `legend` or `style`", [
		V.Title,
		V.Direction,
		V.Legend,
		V.Style
	]],
	["`}`", [V.Rbrace]],
	[`a line break`, [C.Newline]],
	[`the end of the text`, [C.EOF]]
]), vO = [
	V.Person,
	V.Title,
	V.Direction,
	V.Legend,
	V.Style,
	V.Id,
	V.Step,
	C.EOF
], yO = [V.Person, V.Rbrace], bO = new wt();
function xO(e, t = {}) {
	return new SO(e, t).parse();
}
var SO = class extends cs {
	options;
	pre;
	full;
	tokens;
	t;
	state = new yt();
	children = [];
	open = [];
	ids = new SE();
	probe;
	depths = [];
	elementCount = 0;
	relationCount = 0;
	styleCount = 0;
	unreadable = [];
	constructor(e, t) {
		super(e), this.options = t;
		let n = this.pre = t.preprocessed ?? x(e);
		if (t.preprocessed || this.state.diagnostics.list.push(...n.diagnostics), this.full = pD(e, n.bodyStart, n.directives.map((e) => e.range)), this.tokens = this.t = ro(this.full, rD), t.probe !== void 0) {
			let r = this.probe = new bt(e, t.probe, oO);
			n.frontMatter && r.offset < n.bodyStart ? r.outside(`frontMatter`) : r.trivia(this.full), r.lexed(r.offset, r.offset, lO(e, this.full, r.offset));
		}
	}
	parse() {
		let { state: e, src: t } = this;
		this.statement(() => this.header()), this.document(), this.unclosed(), o(e.diagnostics, this.depths, this.options.maxDepth);
		let n = {
			id: `doc`,
			type: `Document`,
			range: {
				start: this.pre.bodyStart,
				end: t.length
			},
			children: this.children
		}, r = tD(n, e.diagnostics, this.unreadable);
		e.diagnostics.list.sort((e, t) => e.range.start - t.range.start);
		let i = e.diagnostics.list.filter((e) => e.severity === `warning`);
		return e.result({
			...r,
			warnings: i
		}, n, this.full, this.options, this.probe);
	}
	range(e = this.i) {
		return bu(this.t, e);
	}
	raw(e = this.i) {
		return this.src.slice(this.start(e), this.end(e));
	}
	tested(e, t = this.i) {
		au(this.probe, this.t, t, e, this.pre.bodyStart);
	}
	found() {
		return oi(this.kind(), this.raw());
	}
	fail(e, t) {
		if (this.tested(e), this.kind() === C.Error) throw this.badCharacters(this.i), w;
		let n = this.state.diagnostics.unexpected(`UNEXPECTED`, this.range(), _O.names(e), this.found());
		throw t && (n.message = `${n.message.slice(0, -1)}; ${t}.`), w;
	}
	reject(e, t) {
		throw this.state.diagnostics.error(e, t, this.range()), w;
	}
	badCharacters(e) {
		let t = this.range(e), n = this.raw(e), { diagnostics: r } = this.state, i = n.charAt(0);
		if (i === `"` || i === `'`) r.error(`UNCLOSED_STRING`, `Unclosed text: the \`${i}\` has no closing \`${i}\`. Add \`${i}\` after the text.`, t, { expected: [`\`${i}\``] });
		else if (n.startsWith(`accDescr`)) r.error(`UNCLOSED_ACC_DESCR`, "Unclosed accessible description: `accDescr` needs a `:` and a line, or a `{` and a closing `}`.", t);
		else if (n.startsWith(`accTitle`)) r.error(`UNEXPECTED_CHARACTER`, "Expected `:` after `accTitle`.", t);
		else {
			let e = /^[-<]/.test(n) ? "; an arrow is `-->`, `<--` or `<-->`" : ``;
			r.error(`UNEXPECTED_CHARACTER`, `Unexpected character \`${n}\`${e}.`, t);
		}
	}
	recover(e) {
		let t = io(this.t, this.i, gO);
		this.freezeProbe(t);
		let n = this.kind() === C.Error ? this.t.end[this.i] : -1;
		for (let e = this.i + 1; e < t; e++) this.kind(e) === C.Error && (this.t.start[e] !== n && this.badCharacters(e), n = this.t.end[e]);
		this.open.length === e && t > this.i && this.kind(t - 1) === V.Lbrace && this.open.push({ list: this.open[this.open.length - 1]?.list ?? this.children }), this.i = t;
	}
	freezeProbe(e) {
		let t = this.probe;
		if (t) {
			t.freeze();
			for (let n = this.i; n <= e; n++) t.isAt(this.t, n, this.pre.bodyStart) && t.freeze(!0);
		}
	}
	statement(e) {
		let t = this.open.length;
		try {
			e();
		} catch (e) {
			if (e !== w && e !== bO) throw e;
			e === bO ? this.skipLine() : this.recover(t);
		}
	}
	skipLine() {
		let e = io(this.t, this.i, gO);
		this.freezeProbe(e), this.i = e;
	}
	expect(e, t) {
		return this.tested([e]), this.kind() !== e && this.fail([e], t), this.i++;
	}
	idToken() {
		if (this.tested(_D), aD[this.kind()] === 1) return this.i++;
		let e = mO[this.kind()] === 1 ? `\`${this.raw().split(/[\s:]/, 1)[0]}\`` : ``;
		return this.fail([V.Id], e ? `${e} starts a statement, so it cannot be an id` : void 0);
	}
	eol(e = `put each statement on a line of its own`) {
		let t = this.kind();
		t !== C.EOF && (t !== C.Newline && this.fail([C.Newline, C.EOF], e), this.i++);
	}
	unquote(e) {
		return this.raw(e).slice(1, -1).replace(/\\(.)/g, (e, t) => t === `n` ? `
` : t);
	}
	quoted(e) {
		return this.unquote(this.expect(V.String, e));
	}
	place(e) {
		let t = this.open[this.open.length - 1];
		(t ? t.list : this.children).push(e);
	}
	header() {
		for (; this.kind() === C.Newline;) this.i++;
		this.tested(vD), this.kind() !== V.Header && this.fail(vD);
		let e = this.range(this.i++);
		this.tested(yD);
		let t = this.kind(), n = uO.get(t);
		sD[t] !== 1 && aD[t] === 1 && this.reject(`C4BETA_UNKNOWN_DIAGRAM_KIND`, `Unknown diagram kind \`${this.raw()}\`: use \`context\`, \`container\`, \`component\`, \`dynamic\` or \`deployment\`.`);
		let r = {
			start: e.start,
			end: n ? this.range(this.i++).end : e.end
		};
		this.children.push({
			id: `header`,
			type: `Header`,
			range: r,
			...n ? { kind: n } : {}
		}), this.state.statement(`header`, r), this.eol();
	}
	document() {
		for (;;) {
			let e = this.kind();
			if (this.testedAtLineStart(e), e === C.EOF) return;
			e === C.Newline ? this.i++ : this.statement(() => this.open.length > 0 ? this.inBody(e) : this.top(e));
		}
	}
	testedAtLineStart(e) {
		(e !== C.EOF || this.kind(this.i - 1) === C.Newline) && this.tested(this.open.length > 0 ? xD : bD);
	}
	top(e) {
		aD[e] === 1 && hO[this.kind(this.i + 1)] === 1 || e === V.Step ? this.relation() : oD[e] === 1 ? this.element() : pO.has(e) ? this.text(e) : this.topOther(e);
	}
	topOther(e) {
		e === V.Direction ? this.direction() : e === V.Legend ? this.legend() : e === V.Style ? this.style() : e === V.Rbrace ? this.fail([], "no `{` is open to close") : e === V.Lbrace ? this.fail(vO, "a body starts with `{` at the end of its element line") : aD[e] === 1 && aD[this.kind(this.i + 1)] === 1 ? this.reject(`C4BETA_UNKNOWN_ELEMENT_KIND`, `Unknown element kind \`${this.raw()}\`: use \`person\`, \`softwareSystem\`, \`container\`, \`component\`, \`group\`, \`deploymentNode\` or \`infrastructureNode\`.`) : aD[e] === 1 ? (this.i++, this.fail(TD, "a relation is `a --> b`")) : this.fail(vO);
	}
	inBody(e) {
		e === V.Rbrace ? this.close() : oD[e] === 1 && hO[this.kind(this.i + 1)] !== 1 ? this.element() : this.fail(yO, `a body holds elements only; relations, styles and the rest go outside`);
	}
	close() {
		let e = this.open.pop();
		e?.node && (e.node.range.end = this.range().end), e?.span && this.state.endStatement(e.span, this.range().end), this.i++, this.eol("put the `}` on a line of its own, with nothing after it");
	}
	unclosed() {
		for (let { node: e } of this.open) e && this.state.diagnostics.error(`UNCLOSED_BLOCK`, `Unclosed body: the \`{\` of \`${e.name}\` has no closing \`}\`.`, e.idRange, Cr(this.src));
	}
	element() {
		let e = dO.get(this.kind()) ?? `person`, t = this.range(this.i++), n = this.idToken(), r = this.raw(n), i = this.quoted(`an element has a name in quotes, as in \`${e} ${r} "Name"\``), a = {
			id: this.ids.next(`element:${r}`),
			type: `Element`,
			range: { ...t },
			kind: e,
			name: r,
			idRange: this.range(n),
			label: i,
			tags: [],
			children: []
		};
		CO(a, `label`, i), this.fields(a), a.range.end = this.range(this.i - 1).end, this.counted(a), this.body(a);
	}
	fields(e) {
		for (this.tested(SD), this.kind() === V.String && (e.description = CO(e, `description`, this.unquote(this.i++)), this.tested(SD)), e.description !== void 0 && this.kind() === V.String && (e.technology = CO(e, `technology`, this.unquote(this.i++)), this.tested(CD)), this.kind() === V.Instances && (this.i++, e.instances = CO(e, `instances`, this.quoted("`instances` takes a number in quotes, as in `instances \"3\"`")), this.tested(wD)); this.kind() === V.Tag;) e.tags.push(this.raw(this.i++).slice(3)), this.tested(wD);
	}
	counted(e) {
		let { diagnostics: t } = this.state;
		this.place(e), this.state.symbol(e.name, `element`, e.idRange, `def`), s(t, `maxNodes`, ++this.elementCount, this.options.maxNodes, `elements`, e.range), this.open.length > 0 && this.depths.push({
			depth: this.open.length,
			range: e.idRange
		});
	}
	body(e) {
		if (this.kind() !== V.Lbrace) return this.state.statement(`element`, e.range), this.eol("an element is `kind id \"name\" \"description\" \"technology\" instances \"n\" :::tag`");
		if (this.i++, this.kind() === V.Rbrace) return e.range.end = this.range(this.i++).end, this.state.statement(`element`, e.range), this.eol();
		this.kind() !== C.EOF && this.expect(C.Newline, `start the body on the next line`);
		let t = this.state.beginStatement(`element`, e.range.start);
		this.open.push({
			list: e.children,
			node: e,
			span: t
		});
	}
	relation() {
		let e = this.range(), t;
		this.kind() === V.Step && (t = Number(this.raw(this.i++)), this.expect(V.Colon));
		let n = this.idToken(), r = this.kind();
		hO[r] !== 1 && this.fail(TD, "a relation is `a --> b`"), this.tested(TD), this.i++;
		let i = this.idToken();
		this.tested(ED);
		let [a, o] = r === V.ArrowLeft ? [i, n] : [n, i], c = {
			id: this.ids.next(`rel:${this.raw(a)}->${this.raw(o)}`),
			type: `Relation`,
			range: { ...e },
			from: this.raw(a),
			fromRange: this.range(a),
			to: this.raw(o),
			toRange: this.range(o),
			start: r === V.ArrowBoth ? `arrow` : `none`,
			end: r === V.ArrowUndirected ? `none` : `arrow`,
			tags: [],
			...t === void 0 ? {} : { step: t }
		};
		this.labels(c), c.range.end = this.range(this.i - 1).end, this.place(c), this.state.symbol(c.from, `element`, c.fromRange, `ref`), this.state.symbol(c.to, `element`, c.toRange, `ref`), this.state.statement(`relation`, c.range), s(this.state.diagnostics, `maxEdges`, ++this.relationCount, this.options.maxEdges, `relations`, c.range), this.eol();
	}
	labels(e) {
		for (this.kind() === V.Colon && (this.i++, e.description = CO(e, `description`, this.quoted("a relation label is quoted, as in `a --> b : \"Uses\"`")), this.tested(eO), this.kind() === V.String && (e.technology = CO(e, `technology`, this.unquote(this.i++)), this.tested(tO))); this.kind() === V.Tag;) e.tags.push(this.raw(this.i++).slice(3)), this.tested(tO);
	}
	text(e) {
		let t = this.i++, n = pO.get(e) ?? `Title`, r = this.range(t), i = wO(n, this.raw(t)), a = n.charAt(0).toLowerCase() + n.slice(1);
		this.children.push({
			id: this.ids.next(a),
			type: n,
			range: r,
			text: i
		}), this.state.statement(a, r), this.eol();
	}
	direction() {
		let e = this.range(this.i++);
		this.tested(nO);
		let t = fO.get(this.kind());
		t || this.fail([V.Tb], "write `direction TB`, `BT`, `LR` or `RL`");
		let n = {
			start: e.start,
			end: this.range(this.i++).end
		};
		this.children.push({
			id: this.ids.next(`direction`),
			type: `Direction`,
			range: n,
			direction: t
		}), this.state.statement(`direction`, n), this.eol();
	}
	legend() {
		let e = this.range(this.i++);
		this.tested(rO), this.kind() !== V.On && this.kind() !== V.Off && this.fail([V.On], "write `legend on` or `legend off`");
		let t = this.kind() === V.On, n = {
			start: e.start,
			end: this.range(this.i++).end
		};
		this.children.push({
			id: this.ids.next(`legend`),
			type: `Legend`,
			range: n,
			on: t
		}), this.state.statement(`legend`, n), this.eol();
	}
	style() {
		let e = this.range(this.i++), t = this.raw(this.idToken()), n = [this.entry()];
		for (; this.kind() === V.Comma;) this.i++, n.push(this.entry());
		let r = {
			start: e.start,
			end: this.range(this.i - 1).end
		};
		this.children.push({
			id: `style:${++this.styleCount}`,
			type: `Style`,
			range: r,
			target: t,
			entries: n
		}), this.state.statement(`style`, r), this.eol();
	}
	entry() {
		let e = this.idToken();
		this.expect(V.Colon, "a style entry is `key:value`, as in `fill:#1f2937`"), this.tested(iO);
		let t = this.kind();
		this.unreadableValue() && this.dropStyle(e);
		let n = t === V.Hex || t === V.ColorFunction ? this.i++ : this.idToken();
		return this.tested(aO), {
			key: this.raw(e),
			value: this.raw(n),
			range: {
				start: this.range(e).start,
				end: this.range(n).end
			}
		};
	}
	unreadableValue() {
		let e = aD[this.kind()] === 1 && this.t.start[this.i + 1] === this.t.end[this.i];
		return this.strayAt(this.i) || e && this.strayAt(this.i + 1);
	}
	strayAt(e) {
		let t = this.src.charCodeAt(this.t.start[e] ?? 0);
		return this.kind(e) === C.Error && t !== 34 && t !== 39;
	}
	dropStyle(e) {
		let t = this.range(e).start, n = this.valueEnd(this.range().start), r = this.src.slice(t, n), i = r.length > 24 ? `${r.slice(0, 24)}…` : r;
		throw this.unreadable.push({
			range: {
				start: t,
				end: n
			},
			what: `\`${i}\``
		}), bO;
	}
	valueEnd(e) {
		let { src: t } = this, n = 0, r = e;
		for (; r < t.length; r++) {
			let e = t.charCodeAt(r);
			if (e === 10 || e === 13 || e === 37 && t.charCodeAt(r + 1) === 37) break;
			if (e === 40) n++;
			else if (e === 41) n--;
			else if (n <= 0 && (p(e) || e === 44)) break;
		}
		return r;
	}
};
function CO(e, t, n) {
	return vx(n) && (e.markdown ??= []).push(t), n;
}
function wO(e, t) {
	if (e === `Title`) return t.slice(5).trim();
	let n = t.slice(t.search(/[:{]/));
	return n.startsWith(`{`) ? n.slice(1, -1).split(/\r\n|\r|\n/).map((e) => e.trim()).join(`
`).trim() : n.slice(1).trim();
}
const TO = {
	elementStroke: 2,
	boundaryStroke: 1,
	relationStroke: 1,
	boundaryDash: `7 7`,
	relationDashed: `3`,
	relationDotted: `2`,
	arrowLength: P.arrow,
	arrowWidth: P.arrow
}, EO = {
	bg: `BgColor`,
	border: `BorderColor`
};
function ek(e, t) {
	return `c4${e.replace(/_(?:db|queue)$/, ``).split(`_`).map((e) => e.charAt(0).toUpperCase() + e.slice(1)).join(``)}${EO[t]}`;
}
var tk = class {
	ctx;
	dropped = [];
	read = /* @__PURE__ */ new Map();
	constructor(e) {
		this.ctx = e;
	}
	theme(e) {
		let t = this.read.get(e);
		return t === void 0 && this.read.set(e, t = this.ctx.theme.color(e)), t;
	}
	themeRgba(e) {
		return b(this.ctx.theme.value(e));
	}
	checked(e, t, n) {
		if (e === void 0 || e === ``) return;
		let r = typeof e == `string` ? a(e) : void 0, i = JSON.stringify(e);
		return r === void 0 && !this.dropped.some((e) => e.where === t && e.value === i) && this.dropped.push({
			where: t,
			value: i,
			...n ? { ast: n } : {}
		}), r;
	}
};
function nk(e, t, n) {
	let r = rk(e, t);
	return r === void 0 || r(n) >= 4.5 ? e.theme(n) : e.theme(r(`background`) >= r(`textColor`) ? `background` : `textColor`);
}
function rk(e, t) {
	let n = t === void 0 ? void 0 : b(String(t)), r = n && n[3] < 1 ? e.themeRgba(`background`) : void 0, i = n && r ? l(n, r) : n;
	if (i !== void 0) return (t) => {
		let n = e.themeRgba(t);
		return n ? u(n, i) : 1 / 0;
	};
}
function ik(e, t) {
	let n = rk(e, t), r = `c4ElementTextColor`, i = `c4ElementAltTextColor`;
	return n === void 0 || n(r) >= 4.5 || n(r) >= n(i) ? e.theme(r) : e.theme(i);
}
const ak = (e, t) => `$${e} of ${t}`;
function ok(e, t, n) {
	var r, i, a;
	let o = new tk(n), s = sk(e, t, o), c = lk(e, t, n, o), l = uk(e, t, o), u = t.title ? o.theme(`c4TitleColor`) : void 0;
	return o.dropped.length > 0 && n.warn((r = o.dropped, i = [...new Set(r.flatMap((e) => e.ast ? [e.ast] : []))], a = r.find((e) => e.ast === void 0), {
		code: sx,
		message: `Not a colour, so the default is drawn instead: ${r.map((e) => `${e.where} ${e.value}`).join(`, `)}`,
		...a ? { path: a.where } : {},
		...i.length > 0 ? { astIds: i } : {}
	})), {
		elements: c,
		boundaries: s,
		relations: l,
		...u ? { title: u } : {}
	};
}
function sk(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let i of t.boundaries) {
		let { alias: t, ast: a, bgColor: o, borderColor: s } = e.boundaries[i.index], c = n.checked(o, ak(`bgColor`, t), a), l = c ?? `none`, u = n.checked(s, ak(`borderColor`, t), a) ?? n.theme(`c4BoundaryColor`), d = i.label ?? i.type ?? i.descr;
		r.set(i.index, {
			fill: l,
			stroke: u,
			...d ? { text: nk(n, c, `c4BoundaryColor`) } : {}
		});
	}
	return r;
}
function ck(e, t) {
	let n = wx(e.config), r = /* @__PURE__ */ new Map();
	return (e) => {
		let i = r.get(e);
		if (!i) {
			let a = (r) => t.checked(n[`${e}_${r}_color`], `c4.${e}_${r}_color`), o = a(`bg`);
			i = {
				bg: o ?? t.theme(ek(e, `bg`)),
				border: a(`border`) ?? t.theme(ek(e, `border`)),
				...o ? { chosenBg: o } : {}
			}, r.set(e, i);
		}
		return i;
	};
}
function lk(e, t, n, r) {
	let i = ck(n, r), a = /* @__PURE__ */ new Map();
	for (let n of t.elements) {
		let { alias: t, ast: o, bgColor: s, borderColor: c, fontColor: l } = e.elements[n.index], { bg: u, border: d, chosenBg: f } = i(n.kind), p = r.checked(s, ak(`bgColor`, t), o);
		a.set(n.index, {
			fill: p ?? u,
			stroke: r.checked(c, ak(`borderColor`, t), o) ?? d,
			text: r.checked(l, ak(`fontColor`, t), o) ?? ik(r, p ?? f)
		});
	}
	return a;
}
function uk(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let i of t.relations) {
		let { from: t, to: a, ast: o, lineColor: s, textColor: c } = e.relations[i.index], l = `${t} -> ${a}`, u = n.checked(s, ak(`lineColor`, l), o) ?? n.theme(`c4RelationColor`), d = n.checked(c, ak(`textColor`, l), o), f = i.label || i.techn ? d ?? n.theme(`c4EdgeLabelColor`) : void 0, p = n.theme(`textColor`);
		r.set(i.index, {
			stroke: u,
			head: p,
			...f ? {
				text: f,
				labelBkg: n.theme(`c4EdgeLabelBackground`)
			} : {}
		});
	}
	return r;
}
function dk(e, t = 0, n = 0) {
	let r = e.points, i = r[0], a = r[r.length - 1], o = {
		x: i.x - e.start.dx * t,
		y: i.y - e.start.dy * t
	}, s = {
		x: a.x - e.end.dx * n,
		y: a.y - e.end.dy * n
	};
	if (e.route === `loop` && e.controls) {
		let [t, n] = e.controls;
		return [{
			op: `M`,
			...o
		}, {
			op: `C`,
			x1: t.x,
			y1: t.y,
			x2: n.x,
			y2: n.y,
			...s
		}];
	}
	let c = [{
		op: `M`,
		...o
	}];
	for (let e = 1; e < r.length - 1; e++) {
		let t = r[e - 1], n = r[e], i = r[e + 1], a = Math.sign(n.x - t.x), o = Math.sign(n.y - t.y), s = Math.sign(i.x - n.x), l = Math.sign(i.y - n.y), u = Math.min(P.corner, Math.abs(n.x - t.x + n.y - t.y) / 2, Math.abs(i.x - n.x + i.y - n.y) / 2);
		c.push({
			op: `L`,
			x: n.x - a * u,
			y: n.y - o * u
		}), c.push({
			op: `Q`,
			x1: n.x,
			y1: n.y,
			x: n.x + s * u,
			y: n.y + l * u
		});
	}
	return c.push({
		op: `L`,
		...s
	}), c;
}
function fk(e, t) {
	let { font: n } = t, r = n.family === e.family ? void 0 : fe([`font-family:` + n.family]).text[`font-family`], i;
	return n.weight >= ux.bold ? i = `bold` : n.weight !== ux.normal && (i = String(n.weight)), {
		"font-family": r,
		"font-size": n.size,
		"font-weight": i
	};
}
function pk(e, { label: t, cls: n, fill: r, dataId: i }) {
	e.w.label(t.text, t.x + t.width / 2, t.y + t.height / 2, {
		class: n,
		"data-id": i,
		fill: r,
		...fk(e, t)
	});
}
const mk = new Set(px), hk = (e) => mk.has(e) ? e : `rel`;
function gk(e, t) {
	let { w: n, view: r, paint: i } = e, a = i.relations.get(t.index), o = `${t.from}->${t.to}`;
	n.open(`g`, {
		class: `c4-relation`,
		"data-id": o
	});
	let s = r.relationTitle(t.index);
	s && (n.open(`title`), n.text(s), n.close()), n.plainEdge({
		class: `c4-rel c4-rel-${hk(t.kind)}`,
		"data-id": o,
		"data-ast": t.ast,
		d: vk(n, t),
		fill: `none`,
		stroke: a.stroke,
		"stroke-width": TO.relationStroke,
		"stroke-dasharray": a.dash
	}), t.startArrow && yk(n, t.start, a.head), t.endArrow && yk(n, t.end, a.head);
	let c = [t.label, t.techn].filter((e) => e !== void 0), l = t.labelBox;
	a.text && a.labelBkg && l && c.length > 0 && Sr(n, _k(c), {
		x: l.x + l.width / 2,
		y: l.y + l.height / 2
	}, o, {
		fill: a.labelBkg,
		stroke: a.stroke,
		text: {
			fill: a.text,
			...fk(e, c[0])
		},
		patch: o5(e.ctx.units)
	}), n.close();
}
function _k(e) {
	let t = e[0].text, n = [], r = 0;
	for (let { text: t } of e) t.lines.forEach((e, i) => n.push(r + (t.baselines?.[i] ?? i * t.lineHeight + t.baseline))), r += t.height;
	return {
		lines: e.flatMap((e) => e.text.lines),
		lineHeight: t.lineHeight,
		baseline: t.baseline,
		height: r,
		width: Math.max(...e.map((e) => e.text.width)),
		...e.some((e) => e.text.baselines) ? { baselines: n } : {}
	};
}
function vk(e, t) {
	let n = e.path(), r = (e) => e ? TO.arrowLength : 0;
	for (let e of dk(t, r(t.startArrow), r(t.endArrow))) e.op === `Q` ? n.quadTo(e.x1, e.y1, e.x, e.y) : e.op === `C` ? n.curveTo(e.x1, e.y1, e.x2, e.y2, e.x, e.y) : e.op === `M` ? n.moveTo(e.x, e.y) : n.lineTo(e.x, e.y);
	return n.done();
}
function yk(e, t, n) {
	let r = TO.arrowWidth / 2, i = t.x - t.dx * TO.arrowLength, a = t.y - t.dy * TO.arrowLength, o = e.path().moveTo(t.x, t.y).lineTo(i - t.dy * r, a + t.dx * r).lineTo(i + t.dy * r, a - t.dx * r).close().done();
	e.leaf(`path`, {
		class: `marker`,
		d: o,
		fill: n,
		stroke: `none`
	});
}
function bk(e, { shape: t, box: n, paint: r, line: i }) {
	let { x: a, y: o, width: s, height: c } = n, l = {
		class: `label-container`,
		...r
	}, u = {
		...i,
		fill: `none`
	};
	switch (t) {
		case `rounded`:
			e.outline(`node`, `rect`, {
				...l,
				x: a,
				y: o,
				width: s,
				height: c,
				rx: P.shapeRadius
			});
			return;
		case `person`: {
			let { head: t, body: r } = u5(n);
			e.outline(`node`, `rect`, {
				...l,
				...r,
				rx: P.shapeRadius
			}), e.outline(`node`, `circle`, {
				...l,
				cx: t.cx,
				cy: t.cy,
				r: t.r
			});
			return;
		}
		case `cyl`: {
			let t = s / 2, n = Math.min(_n(s), c / 2), r = {
				left: a,
				right: a + s,
				top: o + n,
				bottom: o + c - n,
				rx: t,
				ry: n
			};
			e.outline(`node`, `path`, {
				...l,
				d: cr(e, r)
			}), e.outline(`divider`, `path`, {
				...u,
				d: lr(e, r)
			});
			return;
		}
		case `h-cyl`: {
			let t = c / 2, n = Math.min(va(c), s / 2), r = {
				left: a + n,
				right: a + s - n,
				top: o,
				bottom: o + c,
				rx: n,
				ry: t
			};
			e.outline(`node`, `path`, {
				...l,
				d: ga(e, r)
			}), e.outline(`divider`, `path`, {
				...u,
				d: _a(e, r)
			});
			return;
		}
		case `fr-rect`: {
			e.outline(`node`, `rect`, {
				...l,
				x: a,
				y: o,
				width: s,
				height: c
			});
			let t = a + P.frameInset, n = a + s - P.frameInset, r = Ta(e, [
				t,
				o,
				t,
				o + c,
				n,
				o,
				n,
				o + c
			]);
			e.outline(`divider`, `path`, {
				...u,
				d: r
			});
		}
	}
}
function xk(e, t, n, r) {
	Sk({
		name: `c4`,
		maxWidth: wx(n.config).useMaxWidth,
		accTitle: e.accTitle.trim(),
		accDescr: e.accDescr.trim(),
		relationTitle: (t) => e.relations[t].descr?.trim()
	}, t, ok(e, t, n), n, r);
}
function Sk(e, t, n, r, i) {
	let a = {
		w: i,
		ctx: r,
		view: e,
		layout: t,
		paint: n,
		family: r.theme.value(`fontFamily`)
	};
	if (wk(a), t.title && a.paint.title && pk(a, {
		label: t.title,
		cls: `c4-title`,
		fill: a.paint.title
	}), t.boundaries.length > 0) {
		i.open(`g`, { class: `c4-boundaries` });
		for (let e of t.boundaries) Tk(a, e);
		i.close();
	}
	if (t.elements.length > 0) {
		i.open(`g`, { class: `c4-elements` });
		for (let e of t.elements) eA(a, e);
		i.close();
	}
	if (t.relations.length > 0) {
		i.open(`g`, { class: `c4-relations` });
		for (let e of t.relations) gk(a, e);
		i.close();
	}
	Ck(a), i.close();
}
function Ck(e) {
	let { w: t, layout: n, paint: r } = e;
	if (!n.legend || !r.legend) return;
	let { text: i, rows: a } = r.legend;
	t.open(`g`, { class: `c4-legend` }), pk(e, {
		label: n.legend.title,
		cls: `c4-legend-title`,
		fill: i
	}), n.legend.rows.forEach((n, r) => {
		let { fill: o, stroke: s } = a[r], { x: c, y: l, width: u, height: d } = n.swatch;
		t.leaf(`rect`, {
			class: `c4-legend-swatch`,
			x: c,
			y: l,
			width: u,
			height: d,
			fill: o,
			stroke: s,
			"stroke-width": TO.elementStroke
		}), pk(e, {
			label: n.label,
			cls: `c4-legend-label`,
			fill: i
		});
	}), t.close();
}
function wk({ w: e, ctx: t, view: n, layout: r }) {
	let i = t.theme.font();
	oa(e, t, {
		name: n.name,
		viewBox: {
			width: r.width,
			height: r.height
		},
		maxWidth: n.maxWidth !== !1,
		title: n.accTitle,
		desc: n.accDescr,
		attrs: { "font-family": i }
	});
}
function Tk(e, t) {
	let { w: n, paint: r } = e, i = r.boundaries.get(t.index), a = t.nodeKind ? {
		cls: `c4-boundary c4-deployment-node`,
		dash: void 0
	} : {
		cls: `c4-boundary`,
		dash: TO.boundaryDash
	};
	n.open(`g`, {
		class: a.cls,
		"data-id": t.alias,
		"data-ast": t.ast
	}), n.leaf(`rect`, {
		x: t.box.x,
		y: t.box.y,
		width: t.box.width,
		height: t.box.height,
		rx: P.boundaryRadius,
		fill: i.fill,
		stroke: i.stroke,
		"stroke-width": TO.boundaryStroke,
		"stroke-dasharray": a.dash
	});
	let o = i.text;
	if (o) {
		let n = t.alias;
		t.label && pk(e, {
			label: t.label,
			cls: `c4-boundary-label`,
			fill: o,
			dataId: n
		}), t.type && pk(e, {
			label: t.type,
			cls: `c4-boundary-type`,
			fill: o,
			dataId: n
		}), t.descr && pk(e, {
			label: t.descr,
			cls: `c4-boundary-descr`,
			fill: o,
			dataId: n
		});
	}
	n.close();
}
const Ek = (e) => `node c4-shape c4-${e}${mx(e) ? ` c4-external` : ``}`;
function eA(e, t) {
	let { w: n, paint: r } = e, i = r.elements.get(t.index);
	n.open(`g`, {
		class: Ek(t.kind),
		"data-id": t.alias,
		"data-ast": t.ast
	});
	let a = {
		stroke: i.stroke,
		"stroke-width": TO.elementStroke
	};
	bk(n, {
		shape: t.shape,
		box: t.box,
		paint: {
			...a,
			fill: i.fill
		},
		line: a
	}), n.open(`g`, {
		class: `label`,
		"data-id": t.alias
	});
	let o = i.text;
	t.name && pk(e, {
		label: t.name,
		cls: `c4-name`,
		fill: o
	}), t.type && pk(e, {
		label: t.type,
		cls: `c4-type`,
		fill: o
	}), t.descr && pk(e, {
		label: t.descr,
		cls: `c4-descr`,
		fill: o
	}), n.close(), n.close();
}
const tA = {
	dashed: TO.relationDashed,
	dotted: TO.relationDotted
};
var nA = class {
	dropped = [];
	check(e) {
		if (!e) return;
		let t = so(e.value);
		return t === void 0 && !this.dropped.some((t) => t.ast === e.ast && t.key === e.key && t.value === e.value) && this.dropped.push(e), t;
	}
};
function rA(e, t) {
	let n = (n) => t.check(e[n]), r = n(`fill`), i = n(`stroke`) ?? r, a = n(`color`);
	return {
		...r ? { fill: r } : {},
		...i ? { stroke: i } : {},
		...a ? { color: a } : {}
	};
}
const iA = {
	color: `c4PersonColor`,
	border: `c4PersonBorder`
}, aA = {
	color: `c4SoftwareSystemColor`,
	border: `c4SoftwareSystemBorder`
}, oA = {
	color: `c4ContainerColor`,
	border: `c4ContainerBorder`
}, sA = {
	color: `c4ComponentColor`,
	border: `c4ComponentBorder`
}, cA = {
	color: `c4InfrastructureNodeColor`,
	border: `c4InfrastructureNodeBorder`
}, lA = {
	color: `c4ExternalColor`,
	border: `c4ExternalBorder`
}, uA = {
	person: iA,
	softwareSystem: aA,
	container: oA,
	component: sA,
	infrastructureNode: cA,
	group: oA,
	deploymentNode: oA
};
function dA(e, t, n) {
	let r = n ? lA : uA[t];
	return {
		color: r.color,
		text: e.theme(r.color),
		stroke: e.theme(r.border)
	};
}
function fA(e, t) {
	let n = e.elementAt.get(t);
	return rA(xi(e.styles, n ? [n.kind, ...n.tags] : []), e.checker);
}
function pA(e, t) {
	let { colours: n } = e, r = n.theme(`c4RelationColor`), i = xi(e.styles, e.relationAt.get(t.ast)?.tags ?? []), a = rA(i, e.checker);
	return {
		stroke: a.stroke ?? r,
		head: a.stroke ?? n.theme(`textColor`),
		...function(e, t, n) {
			return !t.label && !t.techn ? {} : {
				text: n ?? e.theme(`c4EdgeLabelColor`),
				labelBkg: e.theme(`c4EdgeLabelBackground`)
			};
		}(n, t, a.color),
		...function(e) {
			let t = tA[e.line?.value ?? ``];
			return t ? { dash: t } : {};
		}(i)
	};
}
function mA(e, t, n) {
	let r = new tk(n), i = {
		elementAt: new Map(e.elements.map((e) => [e.ast, e])),
		relationAt: new Map(e.relations.map((e) => [e.ast, e])),
		styles: lo(e),
		colours: r,
		checker: new nA()
	}, a = function(e, t) {
		return new Map(t.boundaries.map((t) => [t.index, function(e, t) {
			let n = fA(e, t.ast), r = e.colours.theme(`c4BoundaryColor`), i = t.label ?? t.type ?? t.descr;
			return {
				fill: n.fill ?? `none`,
				stroke: n.stroke ?? r,
				...i ? { text: n.color ?? nk(e.colours, n.fill, `c4BoundaryColor`) } : {}
			};
		}(e, t)]));
	}(i, t), o = function(e, t) {
		return new Map(t.elements.map((t) => {
			let n = e.elementAt.get(t.ast), r = dA(e.colours, n.kind, mx(hT(n))), i = fA(e, t.ast);
			return [t.index, {
				fill: i.fill ?? e.colours.theme(`background`),
				stroke: i.stroke ?? r.stroke,
				text: i.color ?? nk(e.colours, i.fill, r.color)
			}];
		}));
	}(i, t), s = function(e, t) {
		return new Map(t.relations.map((t) => [t.index, pA(e, t)]));
	}(i, t), c = t.title ? r.theme(`c4TitleColor`) : void 0, l = t.legend && function(e, t) {
		let n = t.colours.theme(`textColor`);
		return {
			text: n,
			rows: e.rows.map((e) => e.kind ? function(e, t) {
				let n = e.of, r = dA(t.colours, n, mx(e.kind)), i = rA(xi(t.styles, [n]), t.checker);
				return {
					fill: i.fill ?? t.colours.theme(`background`),
					stroke: i.stroke ?? r.stroke
				};
			}(e, t) : function(e, t, n) {
				let r = t.checker.check(hA(t, e, `fill`)), i = t.checker.check(hA(t, e, `stroke`));
				return {
					fill: r ?? `none`,
					stroke: i ?? r ?? n
				};
			}(e.tag, t, n))
		};
	}(t.legend, i);
	return i.checker.dropped.length > 0 && n.warn(function(e) {
		let t = e.map((e) => `\`${e.key}:${e.value}\` in \`style ${e.target}\``);
		return {
			code: sx,
			message: `Not a colour, so the theme colour is drawn instead (${wE}): ${t.join(`, `)}.`,
			astIds: [...new Set(e.map((e) => e.ast))]
		};
	}(i.checker.dropped)), {
		elements: o,
		boundaries: a,
		relations: s,
		...c ? { title: c } : {},
		...l ? { legend: l } : {}
	};
}
function hA(e, t, n) {
	let r = t[n];
	if (r === void 0) return;
	let i = xi(e.styles, [t.name])[n]?.ast ?? t.ast;
	return {
		key: n,
		value: r,
		target: t.name,
		ast: i
	};
}
const H = {
	DirectionTB: 16,
	DirectionBT: 17,
	DirectionRL: 18,
	DirectionLR: 19,
	Title: 20,
	AccDescription: 21,
	AccTitle: 22,
	AccTitleValue: 23,
	AccDescr: 24,
	AccDescrValue: 25,
	AccDescrBlockStart: 26,
	AccDescrBlockValue: 27,
	AccDescrBlockEnd: 28,
	C4Context: 29,
	C4Container: 30,
	C4Component: 31,
	C4Dynamic: 32,
	C4Deployment: 33,
	PersonExt: 34,
	Person: 35,
	SystemQueueExt: 36,
	SystemDbExt: 37,
	SystemExt: 38,
	SystemQueue: 39,
	SystemDb: 40,
	System: 41,
	Boundary: 42,
	EnterpriseBoundary: 43,
	SystemBoundary: 44,
	ContainerQueueExt: 45,
	ContainerDbExt: 46,
	ContainerExt: 47,
	ContainerQueue: 48,
	ContainerDb: 49,
	Container: 50,
	ContainerBoundary: 51,
	ComponentQueueExt: 52,
	ComponentDbExt: 53,
	ComponentExt: 54,
	ComponentQueue: 55,
	ComponentDb: 56,
	Component: 57,
	Node: 58,
	NodeL: 59,
	NodeR: 60,
	Rel: 61,
	BiRel: 62,
	RelU: 63,
	RelD: 64,
	RelL: 65,
	RelR: 66,
	RelB: 67,
	RelIndex: 68,
	UpdateElementStyle: 69,
	UpdateRelStyle: 70,
	UpdateLayoutConfig: 71,
	EofInStruct: 72,
	AttributeEmpty: 73,
	Str: 74,
	StrKey: 75,
	StrValue: 76,
	LBrace: 77,
	RBrace: 78,
	Eof: 79,
	ArgsOpen: 80,
	ArgsClose: 81,
	Comma: 82,
	QuoteOpen: 83,
	QuoteClose: 84,
	KeyStart: 85,
	KeyEquals: 86,
	ValueClose: 87
}, gA = /* @__PURE__ */ new Map([
	[`C4Context`, H.C4Context],
	[`C4Container`, H.C4Container],
	[`C4Component`, H.C4Component],
	[`C4Dynamic`, H.C4Dynamic],
	[`C4Deployment`, H.C4Deployment],
	[`Person_Ext`, H.PersonExt],
	[`Person`, H.Person],
	[`SystemQueue_Ext`, H.SystemQueueExt],
	[`SystemDb_Ext`, H.SystemDbExt],
	[`System_Ext`, H.SystemExt],
	[`SystemQueue`, H.SystemQueue],
	[`SystemDb`, H.SystemDb],
	[`System`, H.System],
	[`Boundary`, H.Boundary],
	[`Enterprise_Boundary`, H.EnterpriseBoundary],
	[`System_Boundary`, H.SystemBoundary],
	[`ContainerQueue_Ext`, H.ContainerQueueExt],
	[`ContainerDb_Ext`, H.ContainerDbExt],
	[`Container_Ext`, H.ContainerExt],
	[`ContainerQueue`, H.ContainerQueue],
	[`ContainerDb`, H.ContainerDb],
	[`Container`, H.Container],
	[`Container_Boundary`, H.ContainerBoundary],
	[`ComponentQueue_Ext`, H.ComponentQueueExt],
	[`ComponentDb_Ext`, H.ComponentDbExt],
	[`Component_Ext`, H.ComponentExt],
	[`ComponentQueue`, H.ComponentQueue],
	[`ComponentDb`, H.ComponentDb],
	[`Component`, H.Component],
	[`Deployment_Node`, H.Node],
	[`Node`, H.Node],
	[`Node_L`, H.NodeL],
	[`Node_R`, H.NodeR],
	[`Rel`, H.Rel],
	[`BiRel`, H.BiRel],
	[`Rel_Up`, H.RelU],
	[`Rel_U`, H.RelU],
	[`Rel_Down`, H.RelD],
	[`Rel_D`, H.RelD],
	[`Rel_Left`, H.RelL],
	[`Rel_L`, H.RelL],
	[`Rel_Right`, H.RelR],
	[`Rel_R`, H.RelR],
	[`Rel_Back`, H.RelB],
	[`RelIndex`, H.RelIndex],
	[`UpdateElementStyle`, H.UpdateElementStyle],
	[`UpdateRelStyle`, H.UpdateRelStyle],
	[`UpdateLayoutConfig`, H.UpdateLayoutConfig]
]), _A = /* @__PURE__ */ new Set([
	H.C4Context,
	H.C4Container,
	H.C4Component,
	H.C4Dynamic,
	H.C4Deployment
]), vA = Math.max(...[...gA.keys()].map((e) => e.length));
H.DirectionTB, H.DirectionBT, H.DirectionRL, H.DirectionLR, H.Title, H.AccDescription, H.AccTitle, H.AccTitleValue, H.AccDescr, H.AccDescrValue, H.AccDescrBlockValue, H.C4Context, H.C4Container, H.C4Component, H.C4Dynamic, H.C4Deployment, H.PersonExt, H.Person, H.SystemQueueExt, H.SystemDbExt, H.SystemExt, H.SystemQueue, H.SystemDb, H.System, H.Boundary, H.EnterpriseBoundary, H.SystemBoundary, H.ContainerQueueExt, H.ContainerDbExt, H.ContainerExt, H.ContainerQueue, H.ContainerDb, H.Container, H.ContainerBoundary, H.ComponentQueueExt, H.ComponentDbExt, H.ComponentExt, H.ComponentQueue, H.ComponentDb, H.Component, H.Node, H.NodeL, H.NodeR, H.Rel, H.BiRel, H.RelU, H.RelD, H.RelL, H.RelR, H.RelB, H.RelIndex, H.UpdateElementStyle, H.UpdateRelStyle, H.UpdateLayoutConfig, H.EofInStruct, H.AttributeEmpty, H.Str, H.StrKey, H.StrValue, H.LBrace, H.RBrace, H.Eof, C.Newline, C.Error;
const U = {
	INITIAL: 0,
	MACRO: 1,
	ATTRIBUTE: 2,
	STRING: 3,
	STRING_KV: 4,
	STRING_KV_KEY: 5,
	STRING_KV_VALUE: 6,
	ACC_TITLE: 7,
	ACC_DESCR: 8,
	ACC_DESCR_MULTILINE: 9
}, yA = (() => {
	let e = [];
	for (let [t, n] of Object.entries(U)) e[n] = t === `INITIAL` ? t : t.toLowerCase();
	return e;
})(), bA = [
	[`TB`, H.DirectionTB],
	[`BT`, H.DirectionBT],
	[`RL`, H.DirectionRL],
	[`LR`, H.DirectionLR]
], xA = [[`title`, H.Title], [`accDescription`, H.AccDescription]], SA = {
	[U.INITIAL]: H.Eof,
	[U.MACRO]: H.EofInStruct,
	[U.STRING]: H.Str,
	[U.ACC_TITLE]: H.AccTitleValue,
	[U.ACC_DESCR]: H.AccDescrValue,
	[U.ACC_DESCR_MULTILINE]: H.AccDescrBlockValue
}, CA = {
	charsPerToken: 5,
	crlf: `fold`,
	dropSpace: !0
};
function wA(e, t, n, r) {
	return new EA(e, t, n, CA).run(r);
}
function TA(e, t) {
	let { text: n, mask: r } = e, i = n.includes(`#`) ? n.replace(/#(\w+);/g, (e, t) => `ﬂ${t}¶`) : n;
	return r && i.includes(`"`) && (i = i.replace(/"/g, (e, n) => (r[t ? t.source(n) : n] ?? 0) & 1 ? `'` : e)), i;
}
var EA = class extends Ct {
	viewText(e) {
		return TA(e, this.offsets);
	}
	run(e) {
		let t = this.p;
		return this.trim(), this.p > t && this.emit(C.Space, t, this.p), e && e.lexed(this.source(t), this.source(this.p), yA[U.INITIAL] ?? ``), this.loop(e, yA), this.end(), this.trivia(this.src.length + 1), this.w.finish(this.src);
	}
	end() {
		let e = SA[this.state];
		e !== void 0 && this.emit(e, this.len, this.len);
	}
	spaceRun(e) {
		let t = e;
		for (; this.text.charCodeAt(t) === 32;) t++;
		return t;
	}
	stringEnd(e, t) {
		for (let n = this.text.indexOf(`
`, e); n !== -1 && n < t; n = this.text.indexOf(`
`, n + 1)) if (this.startsMacro(n + 1)) return n;
		return t;
	}
	startsMacro(e) {
		let { text: t } = this, n = this.blanks(e), r = n;
		for (; r <= n + vA && _(t.charCodeAt(r));) r++;
		let i = gA.get(t.slice(n, r));
		return i !== void 0 && !_A.has(i) && t.charCodeAt(r) === 40;
	}
	find(e, t) {
		let n = this.text.indexOf(e, t);
		return n === -1 ? this.n : n;
	}
	directionToken(e, t) {
		if (e !== 100 || !this.startsWith(`direction`, t)) return !1;
		let n = this.blanks(t + 9);
		if (n === t + 9 || _(this.text.charCodeAt(n + 2))) return !1;
		let r = this.text.slice(n, n + 2), i = bA.find(([e]) => e === r);
		return i ? (this.emit(i[1], t, n + 2), !0) : !1;
	}
	startsWith(e, t) {
		return this.text.startsWith(e, t);
	}
	titleText(e) {
		let t = e;
		for (let e = this.text.charCodeAt(t); t < this.n && e !== 10 && e !== 59; e = this.text.charCodeAt(++t));
		return t;
	}
	step(e) {
		switch (this.state) {
			case U.INITIAL:
				this.initial(e);
				return;
			case U.MACRO:
				this.macro(e);
				return;
			case U.ATTRIBUTE:
				this.attribute(e);
				return;
			case U.STRING:
				this.string(e);
				return;
			case U.STRING_KV:
				this.begin(H.StrKey, this.find(`=`, this.p), U.STRING_KV_KEY);
				return;
			case U.STRING_KV_KEY:
				this.stringKvKey(e);
				return;
			case U.STRING_KV_VALUE:
				this.stringKvValue(e);
				return;
			case U.ACC_TITLE:
				this.pop(H.AccTitleValue, this.lineEnd(this.p));
				return;
			case U.ACC_DESCR:
				this.pop(H.AccDescrValue, this.lineEnd(this.p));
				return;
			default: this.accDescrMultiline(e);
		}
	}
	initial(e) {
		let { text: t, p: n } = this;
		if (!this.directionToken(e, n) && (e !== 116 && e !== 97 || !this.title(n)) && !(this.startsWith(`acc`, n) && this.accessibility(n))) {
			if (e === 37 && t.charCodeAt(n + 1) === 37) this.emit(C.Comment, n, this.lineEnd(n + 2));
			else if (g(e)) {
				let e = this.spaces(n), r = e - 1;
				for (; r >= n && t.charCodeAt(r) !== 10;) r--;
				r >= n ? this.emit(C.Newline, n, r + 1) : this.emit(C.Space, n, e);
			} else {
				if (_(e)) {
					let e = n + 1;
					for (; e < this.n && e <= n + vA && _(t.charCodeAt(e));) e++;
					let r = gA.get(t.slice(n, e));
					if (r !== void 0) {
						_A.has(r) ? this.emit(r, n, e) : this.begin(r, e, U.MACRO);
						return;
					}
				}
				e === 123 ? this.emit(H.LBrace, n, n + 1) : e === 125 ? this.emit(H.RBrace, n, n + 1) : this.emit(C.Error, n, n + 1);
			}
		}
	}
	title(e) {
		for (let [t, n] of xA) {
			let r = e + t.length;
			if (n === H.Title && this.text.charCodeAt(r) === 10 && this.startsWith(t, e)) return this.emit(n, e, r), !0;
			if (this.startsWith(t, e) && g(this.text.charCodeAt(r))) {
				let t = this.titleText(r + 1);
				if (t > r + 1) return this.emit(n, e, t), !0;
			}
		}
		return !1;
	}
	accessibility(e) {
		let { text: t } = this, n = this.startsWith(`accTitle`, e);
		if (!n && !this.startsWith(`accDescr`, e)) return !1;
		let r = this.spaces(e + 8), i = t.charCodeAt(r);
		return i === 58 ? (n ? this.begin(H.AccTitle, this.spaces(r + 1), U.ACC_TITLE) : this.begin(H.AccDescr, this.spaces(r + 1), U.ACC_DESCR), !0) : i === 123 && !n && (this.begin(H.AccDescrBlockStart, this.spaces(r + 1), U.ACC_DESCR_MULTILINE), !0);
	}
	macro(e) {
		let { p: t } = this;
		if (e === 40) {
			let e = this.spaceRun(t + 1);
			this.text.charCodeAt(e) === 44 ? this.begin(H.AttributeEmpty, e + 1, U.ATTRIBUTE) : this.begin(H.ArgsOpen, t + 1, U.ATTRIBUTE);
		} else e === 41 ? this.close() : this.error(e);
	}
	error(e) {
		let { p: t } = this;
		e === 10 ? (this.emit(C.Error, t, t), this.stack.length = 0, this.state = U.INITIAL) : this.emit(C.Error, t, t + 1);
	}
	close() {
		this.pop(H.ArgsClose, this.p + 1), this.popState();
	}
	attribute(e) {
		let { text: t, p: n } = this;
		if (e === 41) {
			this.close();
			return;
		}
		if (e === 44) {
			t.charCodeAt(n + 1) === 44 ? this.emit(H.AttributeEmpty, n, n + 2) : this.emit(H.Comma, n, n + 1);
			return;
		}
		let r = this.blanks(n);
		if (t.charCodeAt(r) === 34) {
			t.charCodeAt(r + 1) === 34 ? this.emit(H.AttributeEmpty, n, r + 2) : this.begin(H.QuoteOpen, r + 1, U.STRING);
			return;
		}
		let i = this.spaceRun(n);
		t.charCodeAt(i) === 36 ? this.begin(H.KeyStart, i + 1, U.STRING_KV) : e === 10 ? this.leaveArguments() : this.emit(H.Str, n, this.unquoted(n));
	}
	unquoted(e) {
		let { text: t } = this, n = e + 1;
		for (let e = t.charCodeAt(n); n < this.n && e !== 44 && e !== 41 && e !== 10; e = t.charCodeAt(++n));
		return n;
	}
	string(e) {
		if (e === 34) {
			this.pop(H.QuoteClose, this.p + 1);
			return;
		}
		let t = this.stringEnd(this.p, this.find(`"`, this.p));
		t > this.p && this.emit(H.Str, this.p, t), this.text.charCodeAt(t) === 10 && this.leaveArguments();
	}
	leaveArguments() {
		this.stack.length = 0, this.state = U.INITIAL;
	}
	stringKvKey(e) {
		let { p: t } = this, n = e === 61 ? this.spaceRun(t + 1) : t;
		e === 61 && this.text.charCodeAt(n) === 34 ? (this.emit(H.KeyEquals, t, n + 1), this.state = U.STRING_KV_VALUE) : this.error(e);
	}
	stringKvValue(e) {
		if (e === 34) this.pop(H.ValueClose, this.p + 1), this.popState();
		else {
			let e = this.stringEnd(this.p, this.find(`"`, this.p));
			e > this.p && this.emit(H.StrValue, this.p, e), this.text.charCodeAt(e) === 10 && this.leaveArguments();
		}
	}
	accDescrMultiline(e) {
		e === 125 ? this.pop(H.AccDescrBlockEnd, this.p + 1) : this.emit(H.AccDescrBlockValue, this.p, this.find(`}`, this.p));
	}
};
function ej(e) {
	let { start: t } = e.range;
	return {
		start: t,
		end: e.args[e.args.length - 1]?.range.end ?? t + e.macro.length
	};
}
function tj(e, t, n, r) {
	let i = new Set([...t.elements, ...t.boundaries].map((e) => e.ast)), a = new Set(t.relations.map((e) => e.ast)), c = [], l = 0, u = 0, d = [{
		list: e,
		next: 0
	}];
	for (let e = d[0]; e; e = d[d.length - 1]) {
		let t = e.list[e.next++];
		if (!t) {
			d.pop();
			continue;
		}
		let o = t.type === `Boundary` ? ej(t) : t.range;
		i.has(t.id) ? (c.push({
			depth: d.length - 1,
			range: o
		}), s(r, `maxNodes`, ++l, n.maxNodes, `elements and boundaries`, o)) : a.has(t.id) && s(r, `maxEdges`, ++u, n.maxEdges, `relations`, t.range), t.type === `Boundary` && d.push({
			list: t.children,
			next: 0
		});
	}
	o(r, c, n.maxDepth);
}
const nj = /* @__PURE__ */ new Set([
	`label`,
	`descr`,
	`techn`,
	`type`,
	`sprite`,
	`tags`,
	`link`,
	`bgColor`,
	`fontColor`,
	`borderColor`,
	`shadowing`,
	`shape`,
	`legendText`,
	`legendSprite`
]), rj = /* @__PURE__ */ new Set([
	`label`,
	`descr`,
	`techn`,
	`sprite`,
	`tags`,
	`link`,
	`textColor`,
	`lineColor`
]), ij = /* @__PURE__ */ new Set([`offsetX`, `offsetY`]), aj = {
	element: /* @__PURE__ */ new Set([
		`alias`,
		`parentBoundary`,
		`typeC4Shape`,
		`wrap`
	]),
	boundary: /* @__PURE__ */ new Set([
		`alias`,
		`parentBoundary`,
		`nodeType`,
		`wrap`
	]),
	relation: /* @__PURE__ */ new Set([
		`type`,
		`from`,
		`to`,
		`wrap`
	])
};
function oj(e, t, n) {
	return e === `relation` && ij.has(t) ? `offset` : aj[e].has(t) ? n.has(t) ? `again` : `structure` : (e === `relation` ? rj : nj).has(t) ? `field` : `extra`;
}
const W = (e, t = `text`) => ({
	name: e,
	role: t
}), sj = (e) => ({
	name: e,
	role: `text`,
	blank: !0
}), cj = W(`alias`, `alias`), lj = W(`label`), uj = W(`from`, `reference`), dj = W(`to`, `reference`), fj = [
	W(`sprite`),
	W(`tags`),
	W(`link`)
], pj = /* @__PURE__ */ new Set(), mj = /* @__PURE__ */ new Set([
	`typeC4Shape`,
	`parentBoundary`,
	`wrap`
]), hj = /* @__PURE__ */ new Set([`parentBoundary`, `wrap`]), gj = /* @__PURE__ */ new Set([
	`parentBoundary`,
	`wrap`,
	`nodeType`
]), _j = /* @__PURE__ */ new Set([`wrap`]), vj = (e, t, n, r = pj) => ({
	slots: t,
	required: n,
	setAfter: r,
	names: e
}), yj = vj(`element`, [
	cj,
	lj,
	sj(`descr`),
	...fj
], 2, mj), bj = vj(`element`, [
	cj,
	lj,
	sj(`techn`),
	sj(`descr`),
	...fj
], 2, mj), xj = vj(`boundary`, [
	cj,
	lj,
	W(`type`),
	W(`tags`),
	W(`link`)
], 2, hj), Sj = vj(`boundary`, xj.slots.filter((e) => e.name !== `type`), 2, hj), Cj = vj(`boundary`, [
	cj,
	lj,
	W(`type`),
	sj(`descr`),
	{
		...W(`sprite`),
		dropped: !0
	},
	...fj.slice(1)
], 2, gj), wj = vj(`relation`, [
	uj,
	dj,
	lj,
	sj(`techn`),
	sj(`descr`),
	...fj
], 3, _j), Tj = vj(`relation`, [W(`index`), ...wj.slots], 4, _j), Ej = vj(`styled`, [
	W(`elementName`, `reference`),
	W(`bgColor`),
	W(`fontColor`),
	W(`borderColor`),
	W(`shadowing`),
	W(`shape`),
	W(`sprite`),
	W(`techn`),
	W(`legendText`),
	W(`legendSprite`)
], 1), eM = vj(`relation`, [
	uj,
	dj,
	W(`textColor`),
	W(`lineColor`),
	W(`offsetX`),
	W(`offsetY`)
], 2), tM = vj(`none`, [W(`c4ShapeInRow`), W(`c4BoundaryInRow`)], 0), nM = /* @__PURE__ */ new Map([
	[H.Person, yj],
	[H.PersonExt, yj],
	[H.System, yj],
	[H.SystemDb, yj],
	[H.SystemQueue, yj],
	[H.SystemExt, yj],
	[H.SystemDbExt, yj],
	[H.SystemQueueExt, yj],
	[H.Container, bj],
	[H.ContainerDb, bj],
	[H.ContainerQueue, bj],
	[H.ContainerExt, bj],
	[H.ContainerDbExt, bj],
	[H.ContainerQueueExt, bj],
	[H.Component, bj],
	[H.ComponentDb, bj],
	[H.ComponentQueue, bj],
	[H.ComponentExt, bj],
	[H.ComponentDbExt, bj],
	[H.ComponentQueueExt, bj],
	[H.Boundary, xj],
	[H.EnterpriseBoundary, Sj],
	[H.SystemBoundary, Sj],
	[H.ContainerBoundary, Sj],
	[H.Node, Cj],
	[H.NodeL, Cj],
	[H.NodeR, Cj],
	[H.Rel, wj],
	[H.BiRel, wj],
	[H.RelU, wj],
	[H.RelD, wj],
	[H.RelL, wj],
	[H.RelR, wj],
	[H.RelB, wj],
	[H.RelIndex, Tj],
	[H.UpdateElementStyle, Ej],
	[H.UpdateRelStyle, eM],
	[H.UpdateLayoutConfig, tM]
]), rM = new Set(dx), iM = new Set(fx), aM = (e) => parseInt(e), oM = mi();
var sM = class {
	src;
	st;
	ids = new SE();
	styles = 0;
	elements = [];
	boundaries = [];
	relations = [];
	shapeInRow;
	boundaryInRow;
	topDirection;
	relationAt = [];
	elementIndex = /* @__PURE__ */ new Map();
	boundaryIndex = /* @__PURE__ */ new Map();
	relationIndex = /* @__PURE__ */ new Map();
	refs = [];
	extraIndex = /* @__PURE__ */ new Map();
	held = [];
	constructor(e, t) {
		this.src = e, this.st = t;
	}
	set(e) {
		let { item: t, name: n, value: r } = e;
		n === `__proto__` && this.st.diagnostics.warning(`C4_NAME_RESERVED`, "`$__proto__` sets no field; it is kept as an unknown name (mermaid@12 failed on it).", e.at);
		let i = oj(t.type, n, e.last);
		if (i === `again`) return;
		if (i === `structure`) return this.structure(e);
		if (i === `field`) {
			t.bag[n] = r, this.mark(t.bag, n, e.arg);
			return;
		}
		let a = t.bag.extra, o = this.extraIndex.get(t.bag);
		o || this.extraIndex.set(t.bag, o = /* @__PURE__ */ new Map());
		let s = o.get(n);
		s === void 0 ? (o.set(n, a.length), a.push({
			name: n,
			value: r
		})) : a[s] = {
			name: n,
			value: r
		};
	}
	structure(e) {
		let { item: t, name: n, value: r } = e;
		if (n === `wrap`) this.kept(e, `changes nothing`, "wrapping follows the `c4.wrap` config");
		else if (t.type === `relation`) n === `type` ? t.bag.kind = r : (this.namedRef(e, `end`), this.relationEnds(t.index, n === `from` ? r : t.bag.from, n === `to` ? r : t.bag.to));
		else if (n === `alias`) {
			let n = (t.type === `element` ? this.elementIndex : this.boundaryIndex).get(r);
			this.namedRef(e, t.type, n === void 0 ? `def` : `ref`), this.rename(t, r, e);
		} else if (n === `parentBoundary`) {
			r !== `global` && this.namedRef(e, `boundary`);
			let n = this.boundaryIndex.get(r) ?? (r === `global` ? -1 : void 0);
			n === void 0 ? this.kept(e, `changes nothing`, `no boundary has the alias \`${r}\``) : this.setParent(t.bag, n);
		} else t.type === `element` ? rM.has(r) ? t.bag.kind = r : this.kept(e, `changes nothing`, `\`${r}\` is not an element kind`) : iM.has(r) ? t.bag.nodeKind = r : this.kept(e, `changes nothing`, `\`${r}\` is not a deployment node kind (\`node\`, \`nodeL\`, \`nodeR\`)`);
	}
	kept(e, t, n) {
		this.st.diagnostics.warning(`C4_STRUCTURE_KEPT`, `\`$${e.name}="${e.value}"\` ${t}: ${n}.`, e.at);
	}
	rename(e, t, n) {
		let r = e.type === `element` ? this.elementIndex : this.boundaryIndex;
		r.get(e.bag.alias) === e.index && r.delete(e.bag.alias);
		let i = r.get(t);
		(i === void 0 || i > e.index) && r.set(t, e.index), e.bag.alias = t, e.type === `boundary` && (n.last !== pj || (this.held[e.index] ?? 0) > 0) && this.kept(n, `renames the boundary, and its statements stay in it`, `mermaid@12 left them outside the diagram`);
	}
	setParent(e, t) {
		e.parent >= 0 && (this.held[e.parent] = (this.held[e.parent] ?? 1) - 1), t >= 0 && (this.held[t] = (this.held[t] ?? 0) + 1), e.parent = t;
	}
	between(e, t) {
		let n = this.relationIndex.get(e);
		n || this.relationIndex.set(e, n = /* @__PURE__ */ new Map());
		let r = n.get(t);
		return r || n.set(t, r = []), r;
	}
	relationEnds(e, t, n) {
		let r = this.relations[e], i = this.between(r.from, r.to), a = i.indexOf(e);
		a !== -1 && i.splice(a, 1), r.from = t, r.to = n;
		let o = this.between(t, n), s = o.findIndex((t) => t > e);
		o.splice(s === -1 ? o.length : s, 0, e);
	}
	named(e, t, n) {
		let r = t.name ?? ``;
		oj(e.type, r, n) === `offset` && e.type === `relation` ? this.offset(e.bag, r, t.value, t.range) : this.set({
			item: e,
			name: r,
			value: t.value,
			at: t.range,
			arg: t,
			last: n
		});
	}
	offset(e, t, n, r) {
		let i = aM(n);
		Number.isNaN(i) && this.st.diagnostics.warning(`C4_OFFSET_INVALID`, `\`${t}\` takes a whole number of pixels; \`${n}\` counts as 0.`, r), e[t === `offsetX` ? `offsetX` : `offsetY`] = Number.isNaN(i) ? 0 : i;
	}
	moved(e, t) {
		let n = e.name ?? ``;
		this.st.diagnostics.warning(`C4_NAMED_ARGUMENT_MOVED`, `\`$${n}\` is written where the ${t} belongs: it sets \`${n}\`, and the ${t} is empty.`, e.range);
	}
	label(e, t, n) {
		e.bag.label = ``, this.mark(e.bag, `label`, void 0), t !== void 0 && (t.name === void 0 ? (e.bag.label = t.value, this.mark(e.bag, `label`, t)) : (this.moved(t, `label`), this.named(e, t, n)));
	}
	text(e, t, n, r) {
		n === void 0 ? e.bag[t] ??= `` : this.slot(e, t, n, r);
	}
	slot(e, t, n, r) {
		n !== void 0 && (n.name === void 0 ? (e.bag[t] = n.value, this.mark(e.bag, t, n)) : this.named(e, n, r));
	}
	mark(e, t, n) {
		let r = e.markdown;
		if (r === void 0 && !n?.markdown) return;
		let i = (r ?? []).filter((e) => e !== t);
		n?.markdown && i.push(t), i.length > 0 ? e.markdown = i : delete e.markdown;
	}
	alias(e, t) {
		if (e === void 0) return ``;
		if (e.name === void 0) return e.value;
		this.moved(e, t);
	}
	definition(e, t, n, r) {
		t !== void 0 && t.name === void 0 && e !== `` && this.st.symbol(e, n, t.range, r ? `def` : `ref`);
	}
	ref(e, t) {
		t !== void 0 && t.name === void 0 && e !== `` && this.refs.push({
			name: e,
			range: t.range
		});
	}
	valueRange(e) {
		let { start: t, end: n } = e.range, r = this.src.slice(t, n), i = r.indexOf(`"`);
		if (i < 0 || !r.endsWith(`"`)) return e.range;
		let a = t + i + 1, o = n - 1;
		for (; a < o && /\s/.test(this.src.charAt(a));) a++;
		for (; o > a && /\s/.test(this.src.charAt(o - 1));) o--;
		return this.src.slice(a, o) === e.value ? {
			start: a,
			end: o
		} : e.range;
	}
	namedRef(e, t, n = `ref`) {
		if (e.value === `` || e.arg === void 0) return;
		let r = this.valueRange(e.arg);
		t === `end` ? this.refs.push({
			name: e.value,
			range: r
		}) : this.st.symbol(e.value, t, r, n);
	}
	renames(e, t) {
		return e.some((e) => e.name === `alias` && e.value !== t);
	}
	rest(e, t, { table: n, from: r, to: i }) {
		let { slots: a, setAfter: o } = n;
		for (let n = r; n < (i ?? a.length); n++) {
			let r = a[n];
			r && !r.dropped && (r.blank ? this.text(e, r.name, t[n], o) : this.slot(e, r.name, t[n], o));
		}
	}
	element(e) {
		let { kind: t, args: n } = e, r = this.alias(n[0], `alias`), i = r ?? ``, a = r === void 0 ? void 0 : this.elementIndex.get(i), o = a === void 0;
		a === void 0 && (a = this.elements.length, this.elements.push({
			ast: ``,
			alias: i,
			kind: t,
			label: ``,
			parent: -1,
			extra: []
		}), r !== void 0 && this.elementIndex.set(i, a));
		let s = {
			type: `element`,
			bag: this.elements[a],
			index: a
		}, c = this.ids.next(`element:${oM(i)}`);
		o && (s.bag.ast = c);
		let { table: l } = e;
		return r === void 0 && n[0] && this.named(s, n[0], l.setAfter), o && this.renames(n, i) || this.definition(i, n[0], `element`, o), this.label(s, n[1], l.setAfter), this.rest(s, n, {
			table: l,
			from: 2
		}), s.bag.kind = t, this.setParent(s.bag, e.parent), {
			ast: c,
			alias: i
		};
	}
	boundary(e) {
		let { macro: t } = e, n = [...e.args];
		t.splice !== void 0 && n.splice(2, 0, {
			value: t.splice,
			range: {
				start: e.end,
				end: e.end
			}
		});
		let r = t.nodeKind === void 0 ? xj : Cj, i = r.setAfter, a = this.alias(n[0], `alias`), o = a ?? ``, s = a === void 0 ? void 0 : this.boundaryIndex.get(o), c = s === void 0;
		s === void 0 && (s = this.boundaries.length, this.boundaries.push({
			ast: ``,
			alias: o,
			label: ``,
			parent: -1,
			extra: []
		}), a !== void 0 && this.boundaryIndex.set(o, s));
		let l = {
			type: `boundary`,
			bag: this.boundaries[s],
			index: s
		}, u = this.ids.next(`boundary:${oM(o)}`);
		return c && (l.bag.ast = u), a === void 0 && n[0] && this.named(l, n[0], i), c && this.renames(n, o) || this.definition(o, n[0], `boundary`, c), this.label(l, n[1], i), n[2] === void 0 && (l.bag.type = t.type, this.mark(l.bag, `type`, void 0)), this.rest(l, n, {
			table: r,
			from: 2
		}), t.nodeKind !== void 0 && (l.bag.nodeKind = t.nodeKind), this.setParent(l.bag, e.parent), {
			ast: u,
			alias: l.bag.alias,
			index: s
		};
	}
	relation(e) {
		let { args: t } = e;
		if (t[0] === void 0 || t[1] === void 0 || t[2] === void 0) return;
		let n = this.alias(t[0], `start of the relation`), r = this.alias(t[1], `end of the relation`), i = n ?? ``, a = r ?? ``, o = n !== void 0 && r !== void 0, s = this.relations.length, c = this.ids.next(`rel:${oM(i)}->${oM(a)}`);
		this.relations.push({
			ast: c,
			kind: e.kind,
			from: i,
			to: a,
			label: ``,
			extra: []
		}), this.relationAt.push(e.at), o && this.between(i, a).push(s);
		let l = {
			type: `relation`,
			bag: this.relations[s],
			index: s
		};
		return n === void 0 && this.named(l, t[0], wj.setAfter), r === void 0 && this.named(l, t[1], wj.setAfter), this.ref(i, t[0]), this.ref(a, t[1]), this.label(l, t[2], wj.setAfter), this.rest(l, t, {
			table: wj,
			from: 3
		}), {
			ast: c,
			alias: i,
			from: i,
			to: a
		};
	}
	styleId() {
		return `style:${++this.styles}`;
	}
	elementStyle(e) {
		let t = e[0];
		if (!t || t.name !== void 0) return;
		this.ref(t.value, t);
		let n = this.elementIndex.get(t.value), r = n === void 0 ? this.boundaryIndex.get(t.value) : void 0, i;
		n === void 0 ? r !== void 0 && (i = {
			type: `boundary`,
			bag: this.boundaries[r],
			index: r
		}) : i = {
			type: `element`,
			bag: this.elements[n],
			index: n
		}, i && this.rest(i, e, {
			table: Ej,
			from: 1
		});
	}
	relStyle(e) {
		let [t, n] = e;
		if (t && n && t.name === void 0 && n.name === void 0) {
			this.ref(t.value, t), this.ref(n.value, n);
			for (let r of [...this.relationIndex.get(t.value)?.get(n.value) ?? []]) {
				let t = {
					type: `relation`,
					bag: this.relations[r],
					index: r
				};
				this.rest(t, e, {
					table: eM,
					from: 2,
					to: 4
				}), this.relStyleOffsets(t, e);
			}
		}
	}
	relStyleOffsets(e, t) {
		for (let n = 4; n < eM.slots.length; n++) {
			let r = t[n];
			r !== void 0 && (r.name !== void 0 && !ij.has(r.name) ? this.named(e, r, eM.setAfter) : this.offset(e.bag, r.name ?? eM.slots[n]?.name ?? ``, r.value, r.range));
		}
	}
	layout(e) {
		let t = (e) => e === void 0 || e.name === `__proto__` ? NaN : aM(e.value), n = t(e[0]), r = t(e[1]);
		n >= 1 && (this.shapeInRow = n), r >= 1 && (this.boundaryInRow = r);
	}
	finish(e) {
		let t = (t) => this.elementIndex.has(t) || this.boundaryIndex.has(t) || e(t);
		this.relations.forEach((e, n) => {
			t(e.from) && t(e.to) || this.st.diagnostics.error(ox, `C4 rel "${e.from}" -> "${e.to}" references an unknown shape or boundary`, this.relationAt[n] ?? {
				start: 0,
				end: 0
			});
		});
		for (let { name: e, range: t } of this.refs) {
			let n = this.elementIndex.has(e) || !this.boundaryIndex.has(e);
			this.st.symbol(e, n ? `element` : `boundary`, t, `ref`);
		}
	}
	direction(e, t) {
		e === -1 ? this.topDirection = t : this.boundaries[e] && (this.boundaries[e].direction = t);
	}
	model() {
		return {
			elements: this.elements,
			boundaries: this.boundaries,
			relations: this.relations,
			...this.shapeInRow !== void 0 && { shapeInRow: this.shapeInRow },
			...this.boundaryInRow !== void 0 && { boundaryInRow: this.boundaryInRow },
			...this.topDirection !== void 0 && { direction: this.topDirection }
		};
	}
};
const cM = (e) => vx(e) ? { markdown: !0 } : {};
function lM(e, t = {}) {
	return new iN(e, t).parse();
}
const uM = E(C.Comment, C.Directive, C.Space, H.Comma, H.AccDescrBlockStart, H.AccDescrBlockEnd), G = (e, t) => {
	let n = nM.get(e);
	if (!n) throw Error(`no slot table for the element keyword ${e}`);
	return [e, {
		role: `element`,
		kind: t,
		table: n
	}];
}, dM = (e) => ({
	role: `relation`,
	kind: e
}), fM = (e) => ({
	role: `boundary`,
	boundary: {
		type: `node`,
		nodeKind: e
	}
}), pM = new Map([
	G(H.Person, `person`),
	G(H.PersonExt, `external_person`),
	G(H.System, `system`),
	G(H.SystemDb, `system_db`),
	G(H.SystemQueue, `system_queue`),
	G(H.SystemExt, `external_system`),
	G(H.SystemDbExt, `external_system_db`),
	G(H.SystemQueueExt, `external_system_queue`),
	G(H.Container, `container`),
	G(H.ContainerDb, `container_db`),
	G(H.ContainerQueue, `container_queue`),
	G(H.ContainerExt, `external_container`),
	G(H.ContainerDbExt, `external_container_db`),
	G(H.ContainerQueueExt, `external_container_queue`),
	G(H.Component, `component`),
	G(H.ComponentDb, `component_db`),
	G(H.ComponentQueue, `component_queue`),
	G(H.ComponentExt, `external_component`),
	G(H.ComponentDbExt, `external_component_db`),
	G(H.ComponentQueueExt, `external_component_queue`),
	[H.Boundary, {
		role: `boundary`,
		boundary: { type: `system` }
	}],
	[H.EnterpriseBoundary, {
		role: `boundary`,
		boundary: {
			type: `system`,
			splice: `ENTERPRISE`
		}
	}],
	[H.SystemBoundary, {
		role: `boundary`,
		boundary: {
			type: `system`,
			splice: `SYSTEM`
		}
	}],
	[H.ContainerBoundary, {
		role: `boundary`,
		boundary: {
			type: `container`,
			splice: `CONTAINER`
		}
	}],
	[H.Node, fM(`node`)],
	[H.NodeL, fM(`nodeL`)],
	[H.NodeR, fM(`nodeR`)],
	[H.Rel, dM(`rel`)],
	[H.BiRel, dM(`birel`)],
	[H.RelU, dM(`rel_u`)],
	[H.RelD, dM(`rel_d`)],
	[H.RelL, dM(`rel_l`)],
	[H.RelR, dM(`rel_r`)],
	[H.RelB, dM(`rel_b`)],
	[H.RelIndex, {
		role: `relation`,
		kind: `rel`,
		index: !0
	}],
	[H.UpdateElementStyle, { role: `elementStyle` }],
	[H.UpdateRelStyle, { role: `relStyle` }],
	[H.UpdateLayoutConfig, { role: `layout` }]
]), mM = E(H.Title, H.AccDescription, H.AccTitle, H.AccDescr, H.AccDescrBlockValue), hM = [
	H.DirectionTB,
	H.DirectionBT,
	H.DirectionRL,
	H.DirectionLR
], gM = E(...hM), _M = /* @__PURE__ */ new Map([
	[H.DirectionTB, `TB`],
	[H.DirectionBT, `BT`],
	[H.DirectionRL, `RL`],
	[H.DirectionLR, `LR`]
]), vM = E(H.Eof, C.EOF), yM = [..._A], bM = [
	...pM.keys(),
	...hM,
	H.Title,
	H.AccDescription,
	H.AccTitle,
	H.AccDescr,
	H.AccDescrBlockStart
], xM = [...bM, H.RBrace], SM = [
	...pM.keys(),
	...hM,
	H.RBrace
], CM = [
	H.ArgsClose,
	H.Str,
	H.AttributeEmpty,
	H.QuoteOpen,
	H.KeyStart
], wM = E(H.ArgsOpen, H.ArgsClose, H.Comma, H.AttributeEmpty, H.QuoteOpen, H.QuoteClose, H.KeyStart, H.KeyEquals, H.ValueClose, H.LBrace, H.RBrace, H.AccTitle, H.AccDescr, H.AccDescrBlockStart, H.AccDescrBlockEnd), TM = ["`C4Context`, `C4Container`, `C4Component`, `C4Dynamic` or `C4Deployment`"], EM = [
	"an element such as `Person(alias, \"Label\")`",
	"a relation such as `Rel(from, to, \"Label\")`",
	"a boundary such as `Boundary(alias, \"Label\") {`",
	"a `title`, `accTitle:` or `accDescr` line"
], eN = [`a line break`], tN = `each statement goes on a line of its own`, nN = "a named argument is written `$name=\"value\"`", rN = (e) => e.replace(/\n\s+/g, `
`);
var iN = class {
	src;
	options;
	pre;
	view;
	st = new yt();
	cursor;
	probe;
	builder;
	doc;
	c4Type;
	title;
	accTitle = ``;
	accDescr = ``;
	frames = [];
	failed = [];
	constructor(e, t) {
		this.src = e, this.options = t;
		let n = this.pre = t.preprocessed ?? x(e);
		if (t.preprocessed || this.st.diagnostics.list.push(...n.diagnostics), this.view = ao(e, n.bodyStart, n.directives.map((e) => e.range)), t.probe === void 0) this.cursor = new Et(wA(e, n.bodyStart, this.view), uM);
		else {
			let r = this.probe = new bt(e, t.probe, wM);
			n.frontMatter && r.offset < n.bodyStart && r.outside(`frontMatter`), this.cursor = new xt(wA(e, n.bodyStart, this.view, r), r, uM);
		}
		this.builder = new sM(e, this.st), this.doc = {
			id: `doc`,
			type: `Document`,
			range: {
				start: n.bodyStart,
				end: e.length
			},
			children: []
		};
	}
	parse() {
		this.guarded(() => this.header()), this.body(), this.endChecks();
		let { st: e } = this, t = this.builder.model();
		tj(this.doc.children, t, this.options, e.diagnostics), e.diagnostics.list.sort((e, t) => e.range.start - t.range.start);
		let n = this.title ?? this.pre.frontMatter?.title, r = {
			...this.c4Type !== void 0 && { c4Type: this.c4Type },
			...t,
			...n !== void 0 && { title: n },
			accTitle: this.accTitle,
			accDescr: this.accDescr,
			warnings: e.diagnostics.list.filter((e) => e.severity === `warning`)
		};
		return e.result(r, this.doc, this.cursor.tokens, this.options, this.probe);
	}
	range(e) {
		let t = this.cursor.tokens;
		return {
			start: t.start[e] ?? 0,
			end: t.end[e] ?? 0
		};
	}
	text(e) {
		let t = this.range(e);
		return rr(this.src, t.start, t.end, this.view);
	}
	rawNext(e) {
		let t = this.cursor.tokens;
		for (let n = e + 1; n < t.length; n++) {
			let e = t.kind[n] ?? C.EOF;
			if (e !== C.Comment && e !== C.Directive) return e;
		}
		return C.EOF;
	}
	trimmed(e) {
		let { start: t, end: n } = e;
		for (; t < n && /\s/.test(this.src.charAt(t));) t++;
		for (; n > t && /\s/.test(this.src.charAt(n - 1));) n--;
		return {
			start: t,
			end: n
		};
	}
	lineBreaks() {
		let { cursor: e } = this;
		if (e.kind !== C.Newline) return !1;
		let t = e.next();
		for (; e.at(C.Newline) && this.commentBetween(t, e.pos);) t = e.next();
		return !0;
	}
	commentBetween(e, t) {
		let n = this.cursor.tokens, r = !1;
		for (let i = e + 1; i < t; i++) {
			let e = n.kind[i];
			if (e === C.Comment) r = !0;
			else if (e !== C.Space && e !== C.Directive) return !1;
		}
		return r;
	}
	found() {
		let { cursor: e } = this;
		if (T(vM, e.kind)) return `the end of the text`;
		if (e.kind === C.Newline || e.start === e.end) return `a line break`;
		let t = this.src.slice(e.start, e.end).split(`
`)[0] ?? ``;
		return `\`${t.length > 40 ? `${t.slice(0, 40)}…` : t}\``;
	}
	fail(e, t) {
		let { cursor: n } = this, r = t === void 0 ? `` : `; ${t}`, i = `Expected ${f(e)}, got ${this.found()}${r}.`;
		throw this.st.diagnostics.error(`UNEXPECTED`, i, n.range, { expected: e }), w;
	}
	hint() {
		let { cursor: e } = this;
		if (e.kind !== C.Error) return;
		let t = this.src.charAt(e.start);
		if (t === `;`) return "C4 has no `;`: each statement goes on a line of its own";
		if (e.start === e.end) return "write the `(` on the line of the macro name";
		if (/\s/.test(t)) return "write the `(` right after the macro name, with no blank";
		if (this.src.startsWith(`direction`, e.start)) return "write `direction TB`, `BT`, `LR` or `RL`, alone on a line";
	}
	unclosed(e, t, n, r) {
		throw this.st.diagnostics.error(e, `Unclosed ${t}: this ${t} has no closing \`${r}\`. Add \`${r}\` after it.`, n), w;
	}
	recover(e) {
		let { cursor: t } = this;
		t.recovering();
		let n = pM.get(t.tokens.kind[e.pos] ?? 0)?.role, r = n === `boundary` && this.frames.length === e.frames, i = n !== void 0 && this.zeroWidthAfter(e.pos);
		for (; !T(vM, t.kind) && t.kind !== C.Newline;) t.kind === H.LBrace ? (this.openFrame(-1, void 0, t.range), r = !1) : t.kind === H.RBrace && this.frames.length > 0 && this.closeFrame(t.range), t.next();
		if (r && /\{\s*$/.test(this.src.slice(e.start, t.start)) && (this.openFrame(-1, void 0, {
			start: t.start,
			end: t.start
		}), r = !1), this.lineBreaks(), i && t.kind === C.Error && this.src.charAt(t.start) === `(`) {
			for (; !T(vM, t.kind) && !t.at(C.Newline);) t.next();
			this.lineBreaks();
		}
		r && t.kind === H.LBrace && (this.openFrame(-1, void 0, t.range), t.next(), this.lineBreaks());
	}
	zeroWidthAfter(e) {
		let t = this.cursor.tokens;
		for (let n = e + 1; n < t.length; n++) {
			let e = t.kind[n] ?? C.EOF;
			if (!T(uM, e)) return e === C.Error && t.start[n] === t.end[n];
		}
		return !1;
	}
	guarded(e) {
		let { cursor: t } = this, n = {
			pos: t.pos,
			start: t.start,
			frames: this.frames.length
		};
		try {
			return e(), !0;
		} catch (e) {
			if (e !== w) throw e;
			return this.recover(n), !1;
		}
	}
	header() {
		let { cursor: e } = this;
		for (e.tested(yM); e.kind === C.Newline;) e.next(), e.tested(yM);
		let t = e.kind;
		_A.has(t) ? (this.c4Type = this.text(e.pos), this.st.statement(`header`, e.range), e.next(), this.lineBreaks() || this.fail(eN, tN)) : this.fail(TM);
	}
	body() {
		let { cursor: e } = this;
		for (T(vM, e.kind) && !this.st.diagnostics.hasErrors && this.st.diagnostics.unexpected(`UNEXPECTED`, e.range, EM, this.found()); !T(vM, e.kind);) {
			let t = e.start;
			this.guarded(() => this.separator(this.statement())) || this.failed.push({
				start: t,
				end: e.start
			});
		}
		this.c4Type !== void 0 && e.tested(this.statementKinds()), e.kind === C.EOF && !this.st.diagnostics.hasErrors && this.st.diagnostics.unexpected(`UNEXPECTED`, e.range, eN, this.found());
	}
	separator(e) {
		let { cursor: t } = this, n = t.kind;
		e === 2 || this.lineBreaks() || T(vM, n) || n === H.RBrace && this.frames.length > 0 || e === 1 && pM.has(n) || this.fail(eN, pM.has(n) || T(mM, n) ? tN : this.hint());
	}
	statementKinds() {
		let e = this.frames[this.frames.length - 1];
		return e ? e.count === 0 ? SM : xM : bM;
	}
	statement() {
		let { cursor: e } = this;
		e.tested(this.statementKinds());
		let t = e.kind, n = this.frames[this.frames.length - 1];
		if (t === H.RBrace && n) return n.count === 0 && this.st.diagnostics.error(`UNEXPECTED`, `Empty boundary: a boundary holds at least one element, relation or style.`, e.range), this.closeFrame(e.range), e.next(), 0;
		if (T(gM, t)) return this.direction();
		if (n && n.count++, T(mM, t)) return n?.count === 1 && this.st.diagnostics.error(`UNEXPECTED`, `A boundary starts with an element, a relation or a style; move this line below one.`, e.range), this.other(), 1;
		let r = pM.get(t);
		if (r) return this.macro(r);
		if (_A.has(t) && this.fail(EM, "the `C4…` header comes once, on the first line"), t === H.LBrace) {
			let t = e.range;
			return this.st.diagnostics.unexpected(`UNEXPECTED`, t, EM, this.found()), this.openFrame(-1, void 0, t), e.next(), this.lineBreaks() ? 2 : 0;
		}
		this.fail(EM, t === H.RBrace ? "this `}` closes no boundary" : this.hint());
	}
	direction() {
		let { cursor: e } = this, t = this.frames[this.frames.length - 1];
		return (!t || t.boundary >= 0) && this.builder.direction(t ? t.boundary : -1, _M.get(e.kind) ?? `TB`), this.st.statement(`direction`, e.range), e.next(), 0;
	}
	other() {
		let { cursor: e } = this, t = e.pos, n = e.kind, r = e.start;
		if (n === H.Title) {
			this.title = this.text(t).substring(6).trim(), this.st.statement(`title`, e.range), e.next();
			return;
		}
		if (n === H.AccDescription) {
			this.accDescr = rN(this.text(t).substring(15)), this.st.statement(`accDescr`, e.range), e.next();
			return;
		}
		if (n === H.AccDescrBlockValue) {
			let n = this.blockStart(t);
			this.rawNext(t) !== H.AccDescrBlockEnd && this.unclosed(`UNCLOSED_ACC_DESCR`, "`accDescr {`", n, `}`), this.accDescr = rN(this.text(t).trim()), this.st.statement(`accDescr`, {
				start: n.start,
				end: e.end + 1
			}), e.next();
			return;
		}
		e.next();
		let i = n === H.AccTitle ? H.AccTitleValue : H.AccDescrValue;
		(e.kind !== i || this.rawNext(e.pos) === C.EOF) && this.fail([`the text of the line`]);
		let a = this.text(e.pos).trim();
		n === H.AccTitle ? this.accTitle = a : this.accDescr = rN(a), this.st.statement(n === H.AccTitle ? `accTitle` : `accDescr`, {
			start: r,
			end: e.end
		}), e.next();
	}
	blockStart(e) {
		let t = this.cursor.tokens;
		for (let n = e - 1; n >= 0; n--) if (t.kind[n] === H.AccDescrBlockStart) return this.range(n);
		return this.range(e);
	}
	macro(e) {
		let { cursor: t, builder: n } = this, r = this.src.slice(t.start, t.end), i = t.start;
		t.next();
		let a = this.args(r), o = {
			start: i,
			end: this.lastEnd()
		}, s = [...a];
		switch (e.role) {
			case `element`: {
				let { kind: t, table: i } = e, { ast: c, alias: l } = n.element({
					kind: t,
					table: i,
					args: a,
					parent: this.current()
				});
				return this.place({
					id: c,
					type: `Element`,
					range: o,
					macro: r,
					alias: l,
					args: s
				}), this.st.statement(`element`, o), 0;
			}
			case `boundary`: return this.boundary({
				macro: e.boundary,
				name: r,
				args: a,
				at: o
			}), 2;
			case `relation`: return this.relation({
				kind: e.kind,
				index: e.index === !0,
				name: r,
				args: a,
				at: o
			}), 0;
			case `elementStyle`:
			case `relStyle`:
			case `layout`: {
				let t = {
					id: n.styleId(),
					type: `Style`,
					range: o,
					macro: r,
					args: s
				};
				return this.place(t), this.st.statement(`style`, o), e.role === `elementStyle` ? n.elementStyle(a) : e.role === `relStyle` ? n.relStyle(a) : n.layout(a), 0;
			}
		}
	}
	lastEnd() {
		let e = this.cursor.tokens;
		for (let t = this.cursor.pos - 1; t >= 0; t--) if (!T(uM, e.kind[t] ?? 0)) return e.end[t] ?? 0;
		return 0;
	}
	args(e) {
		let { cursor: t } = this, n = [], r = t.range;
		for (t.kind === H.AttributeEmpty ? (n.push({
			value: ``,
			range: {
				start: t.end - 1,
				end: t.end - 1
			}
		}), t.next()) : t.kind === H.ArgsOpen ? t.next() : this.fail(["`(`"], this.hint() ?? `\`${e}\` takes its arguments in \`( )\``);;) {
			t.tested(CM);
			let i = t.kind;
			if (i === H.ArgsClose) return n.length === 0 && this.fail([`an argument`], `\`${e}()\` needs at least an alias`), t.next(), n;
			i === H.Str ? (n.push(this.unquoted()), t.next()) : i === H.AttributeEmpty ? (n.push({
				value: ``,
				range: this.trimmed(t.range)
			}), t.next()) : i === H.QuoteOpen ? n.push(this.quoted()) : i === H.KeyStart ? n.push(this.named()) : i === C.Newline || T(vM, i) ? this.unclosed(`UNCLOSED_ARGUMENTS`, `\`${e}(\``, r, `)`) : this.fail([`an argument`, "`)`"], this.hint());
		}
	}
	unquoted() {
		let { cursor: e } = this, t = {
			value: this.text(e.pos).trim(),
			range: this.trimmed(e.range)
		};
		return t.value.includes(`"`) && this.quoteInArgument(t.range), t;
	}
	quoteInArgument(e) {
		this.st.diagnostics.warning(`C4_QUOTE_IN_ARGUMENT`, "This argument holds a `\"`, which does not escape a quote: a quoted text ends at the next `\"`. Write `'` or `#quot;` for a quote inside the text.", e);
	}
	quoted() {
		let { cursor: e } = this, t = e.range, n = e.end - 1;
		e.next();
		let r = ``;
		e.kind === H.Str && (r = this.text(e.pos).trim(), e.next()), e.kind !== H.QuoteClose && this.unclosed(`UNCLOSED_STRING`, `string`, t, `"`);
		let i = e.end;
		return e.next(), {
			value: r,
			range: {
				start: n,
				end: i
			},
			...cM(r)
		};
	}
	named() {
		let { cursor: e } = this, t = e.range, n = e.end - 1;
		e.next(), e.kind !== H.StrKey && this.fail([`a name`], nN);
		let r = this.text(e.pos).trim();
		e.next(), e.kind !== H.KeyEquals && this.fail(["`=\"`"], nN), e.next(), e.kind === H.ValueClose && this.fail([`a value`], `a named argument takes a value that is not empty`), e.kind !== H.StrValue && this.unclosed(`UNCLOSED_STRING`, `named argument`, t, `"`);
		let i = this.text(e.pos).trim();
		e.next(), e.kind !== H.ValueClose && this.unclosed(`UNCLOSED_STRING`, `named argument`, t, `"`);
		let a = e.end;
		return e.next(), {
			name: r,
			value: i,
			range: {
				start: n,
				end: a
			},
			...cM(i)
		};
	}
	current() {
		return this.frames[this.frames.length - 1]?.current ?? -1;
	}
	place(e) {
		(this.frames[this.frames.length - 1]?.children ?? this.doc.children).push(e);
	}
	boundary(e) {
		let { cursor: t } = this, { macro: n, name: r, args: i, at: a } = e, o = this.current(), { ast: s, alias: c, index: l } = this.builder.boundary({
			macro: n,
			args: i,
			end: a.end,
			parent: o
		}), u = {
			id: s,
			type: `Boundary`,
			range: { ...a },
			macro: r,
			alias: c,
			args: [...i],
			children: []
		};
		if (this.place(u), t.kind === H.LBrace) {
			let e = t.range;
			t.next(), this.openFrame(l, u, e, a.start), this.lineBreaks() || this.fail(eN, "a boundary's `{` ends its line; its statements go on the lines after it");
		} else if (t.kind === C.Newline && t.peek() === H.LBrace) {
			t.next();
			let e = t.range;
			t.next(), this.openFrame(l, u, e, a.start), this.lineBreaks();
		} else this.fail(["`{`"], "a boundary's statements go between `{` and `}`");
	}
	openFrame(e, t, n, r = n.start) {
		let i = this.st.beginStatement(`boundary`, r), a = this.frames[this.frames.length - 1]?.children ?? this.doc.children, o = t?.children ?? a, s = e >= 0 ? e : this.current();
		this.frames.push({
			boundary: e,
			current: s,
			node: t,
			children: o,
			span: i,
			open: n,
			count: 0
		});
	}
	closeFrame(e) {
		let t = this.frames.pop();
		t && (this.st.endStatement(t.span, e.end), t.node && (t.node.range = {
			start: t.node.range.start,
			end: e.end
		}));
	}
	relation(e) {
		let { name: t, args: n, at: r } = e;
		this.st.statement(`relation`, r);
		let i = this.builder.relation({
			kind: e.kind,
			args: e.index ? n.slice(1) : n,
			at: r
		});
		if (!i) return;
		let a = {
			id: i.ast,
			type: `Relation`,
			range: r,
			macro: t,
			from: i.from,
			to: i.to,
			args: [...n]
		};
		this.place(a);
	}
	endChecks() {
		for (let e = this.frames.length - 1; e >= 0; e--) {
			let t = this.frames[e];
			t && this.st.diagnostics.error(`UNCLOSED_BLOCK`, "Unclosed boundary: the `{` has no closing `}`. Add `}` on a line after its statements.", t.open, Cr(this.src));
		}
		for (; this.frames.length > 0;) this.closeFrame({
			start: this.src.length,
			end: this.src.length
		});
		let e = /* @__PURE__ */ new Set();
		for (let t of this.failed) for (let n of this.src.slice(t.start, t.end).split(/[\s,()"{}$=]+/)) e.add(n);
		this.builder.finish((t) => t !== `` && e.has(t));
	}
};
const aN = /^C4(?:Context|Container|Component|Dynamic|Deployment)\b/;
function oN(e, t = x(e)) {
	let n = d(e, t);
	return aN.test(e.slice(n, n + 13));
}
const sN = function(e) {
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
}(`c4RelationColor c4r color - c4BoundaryColor c4b color - c4TitleColor c4t color - c4EdgeLabelBackground c4elb color - c4EdgeLabelColor c4elc color - c4PersonColor c4pec color - c4PersonBorder c4peb color - c4SoftwareSystemColor c4ssc color - c4SoftwareSystemBorder c4ssb color - c4ContainerColor c4coc color - c4ContainerBorder c4cob color - c4ComponentColor c4cmc color - c4ComponentBorder c4cmb color - c4InfrastructureNodeColor c4inc color - c4InfrastructureNodeBorder c4inb color - c4ExternalColor c4exc color - c4ExternalBorder c4exb color - c4PersonBgColor c4pbg color - c4PersonBorderColor c4pbd color - c4ExternalPersonBgColor c4xpbg color - c4ExternalPersonBorderColor c4xpbd color - c4SystemBgColor c4sbg color - c4SystemBorderColor c4sbd color - c4ExternalSystemBgColor c4xsbg color - c4ExternalSystemBorderColor c4xsbd color - c4ContainerBgColor c4cbg color - c4ContainerBorderColor c4cbd color - c4ExternalContainerBgColor c4xcbg color - c4ExternalContainerBorderColor c4xcbd color - c4ComponentBgColor c4mbg color - c4ComponentBorderColor c4mbd color - c4ExternalComponentBgColor c4xmbg color - c4ExternalComponentBorderColor c4xmbd color - c4ElementTextColor c4etx color - c4ElementAltTextColor c4eta color -`), cN = {
	c4PersonColor: `#08427b`,
	c4PersonBorder: `#073b6f`,
	c4SoftwareSystemColor: `#1168bd`,
	c4SoftwareSystemBorder: `#3c7fc0`,
	c4ContainerColor: `#296eb8`,
	c4ContainerBorder: `#3c7fc0`,
	c4ComponentColor: `#216ec8`,
	c4ComponentBorder: `#5591ce`,
	c4InfrastructureNodeColor: `#6b6b6b`,
	c4InfrastructureNodeBorder: `#5a5a5a`,
	c4ExternalColor: `#6c6c6c`,
	c4ExternalBorder: `#8a8a8a`
}, lN = {
	c4PersonColor: `#449ff4`,
	c4PersonBorder: `#0a7fe5`,
	c4SoftwareSystemColor: `#51a0ec`,
	c4SoftwareSystemBorder: `#3d84c7`,
	c4ContainerColor: `#60a0dc`,
	c4ContainerBorder: `#62a3e0`,
	c4ComponentColor: `#6eaeed`,
	c4ComponentBorder: `#96c7f7`,
	c4InfrastructureNodeColor: `#9e9e9e`,
	c4InfrastructureNodeBorder: `#8d8d8d`,
	c4ExternalColor: `#bfbfbf`,
	c4ExternalBorder: `#b0b0b0`
}, uN = {
	c4PersonBgColor: `#08427B`,
	c4PersonBorderColor: `#073B6F`,
	c4ExternalPersonBgColor: `#686868`,
	c4ExternalPersonBorderColor: `#8A8A8A`,
	c4SystemBgColor: `#1168BD`,
	c4SystemBorderColor: `#3C7FC0`,
	c4ExternalSystemBgColor: `#999999`,
	c4ExternalSystemBorderColor: `#8A8A8A`,
	c4ContainerBgColor: `#438DD5`,
	c4ContainerBorderColor: `#3C7FC0`,
	c4ExternalContainerBgColor: `#B3B3B3`,
	c4ExternalContainerBorderColor: `#A6A6A6`,
	c4ComponentBgColor: `#85BBF0`,
	c4ComponentBorderColor: `#78A8D8`,
	c4ExternalComponentBgColor: `#CCCCCC`,
	c4ExternalComponentBorderColor: `#BFBFBF`,
	c4ElementTextColor: `#FFFFFF`,
	c4ElementAltTextColor: `#FFFFFF`
}, dN = [
	`Person`,
	`System`,
	`Container`,
	`Component`
], fN = (e, t, n) => Object.fromEntries(dN.map((r) => [`c4${e ? `External` : ``}${r}${t}`, n])), pN = {
	Person: 24,
	System: 12,
	Container: 0,
	Component: -1
}, mN = (e, t, n) => Object.fromEntries(dN.map((r) => {
	let i = pN[r], a = i < 0 ? `mix(${t}, background, 50%)` : `mix(${t}, ${n}, ${i}%)`;
	return [`c4${e ? `External` : ``}${r}BgColor`, i === 0 ? t : a];
})), hN = {
	...mN(!1, `mainBkg`, `nodeBorder`),
	...fN(!1, `BorderColor`, `nodeBorder`),
	...mN(!0, `#f5f5f7`, `#8b8d9c`),
	...fN(!0, `BorderColor`, `#8b8d9c`),
	c4ElementTextColor: `textColor`,
	c4ElementAltTextColor: `background`,
	c4BoundaryColor: `#5b5e78`
}, gN = {
	...mN(!0, `#1d1e2b`, `#7d7f92`),
	...fN(!0, `BorderColor`, `#7d7f92`),
	c4BoundaryColor: `#b9bbd0`
}, _N = {
	vars: sN,
	rules: {
		light: {
			c4RelationColor: `textColor`,
			c4BoundaryColor: `#444444`,
			c4TitleColor: `textColor`,
			c4EdgeLabelBackground: `edgeLabelBackground`,
			c4EdgeLabelColor: `contrast(c4EdgeLabelBackground, textColor, contrast(c4EdgeLabelBackground, #000000, #ffffff))`,
			...cN,
			...uN
		},
		dark: {
			c4BoundaryColor: `nodeBorder`,
			c4TitleColor: `textColor`,
			...lN
		}
	},
	families: { indigo: {
		rules: hN,
		dark: { rules: gN }
	} }
};
function vN(e) {
	let t = [];
	for (let n of e.elements) t.push(aw(n), rw(n), ow(n));
	for (let n of e.boundaries) t.push(aw(n), iw(n), ow(n));
	return e.relations.forEach((n, r) => t.push(gS(e, n, r), _S(n))), t.push(e.title), bN(t);
}
function yN(e) {
	let t = [];
	for (let n of e.elements) t.push(z(n, `name`, n.name), z(n, `description`, n.description)), t.push(vT(n), z(n, `instances`, n.instances));
	for (let n of e.relations) t.push(CT(n), z(n, `technology`, n.technology));
	return t.push(e.title), bN(t);
}
const bN = (e) => e.map((e) => typeof e == `string` || e === void 0 ? e : dS(e)).filter((e) => e !== void 0 && e.trim() !== ``), xN = {
	id: `c4`,
	aliases: [`c4beta`],
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	theme: _N,
	configDefaults: xx,
	detector: (e) => oN(e) || ax(e),
	parse: (e, t) => {
		let { maxNodes: n, maxEdges: r, maxDepth: i } = t.limits ?? ne(t.config), a = {
			preprocessed: t.preprocessed,
			maxNodes: n,
			maxEdges: r,
			maxDepth: i
		};
		return ax(e, t.preprocessed) ? xO(e, a) : lM(e, a);
	},
	labels: (e) => hi(e) ? yN(e) : vN(e),
	layout: (e, t) => hi(e) ? xE(e, t) : dw(e, t),
	render: (e, t, n, r) => hi(e) ? function(e, t, n, r) {
		Sk({
			name: `c4beta`,
			maxWidth: Tx(n.config).useMaxWidth,
			accTitle: e.accTitle.trim(),
			accDescr: e.accDescr.trim(),
			relationTitle: () => void 0
		}, t, mA(e, t, n), n, r);
	}(e, t, n, r) : xk(e, t, n, r)
};
var SN = e({
	c4: () => xN,
	default: () => xN
});
const CN = Cv, K = {
	Kanban: 16,
	...ty,
	ShapeDataStart: 33,
	ShapeData: 34,
	ShapeDataQuote: 35,
	ShapeDataStr: 36,
	ShapeDataEnd: 37,
	Eof: 38,
	AccTitle: 39,
	AccDescr: 40
};
({ ...ny }), K.Kanban, K.ShapeDataStart, K.ShapeData, K.ShapeDataQuote, K.ShapeDataStr, K.Eof, K.AccTitle, K.AccDescr;
const wN = ry({
	...K,
	Keyword: K.Kanban
});
function TN(e, t, n, r) {
	s({ error: (t, n, r) => e.diagnostics.error(t, n.replace(`The diagram has`, `The board has`), r) }, `maxNodes`, t, n, `items (columns and cards)`, r);
}
const EN = /[\t\n\f\r ]/, eP = /[^\t\n\f\r ]+/g;
function tP(e) {
	return [...e.matchAll(eP)].map((e) => ({
		word: e[0],
		at: e.index
	}));
}
const nP = /^[^\n\r\u2028\u2029]*/, rP = (e) => e === 10 || e === 13 || e === 8232 || e === 8233, iP = (e) => /[\n\r]/.test(e);
function aP(e, t, n, r, i) {
	let a = e.slice(r.start, r.end), o = (t, n) => t === (n < 0 ? r.start : r.end) || EN.test(e.charAt(n < 0 ? t - 1 : t)) || i.some((e) => (n < 0 ? e.end : e.start) === t);
	for (let e = a.indexOf(t, n - r.start); e >= 0; e = a.indexOf(t, e + 1)) {
		let n = r.start + e, a = n + t.length;
		if (!i.some((e) => e.start < a && n < e.end) && o(n, -1) && o(a, 1)) return n;
	}
	return -1;
}
function oP(e, t, n, r, i) {
	let a = 0, o = t;
	for (; a < i;) {
		if (o >= n) return -1;
		let t = r.charCodeAt(a), i = e.charCodeAt(o);
		if (t === i) a++, o++;
		else if (i === 13 && t === 10) e.charCodeAt(o + 1) === 10 || a++, o++;
		else return -1;
	}
	return o;
}
const sP = E(C.Comment, C.Directive, C.Space, K.IconStart, K.IconEnd, K.ClassStart, K.ClassEnd, K.StringStart, K.StringEnd, K.MdStringStart, K.MdStringEnd, K.ShapeDataEnd), cP = [K.NodeDStart, K.ShapeDataStart], lP = E(K.SpaceList, K.SpaceLine, K.NodeDStart, K.NodeDescr, K.NodeDEnd, K.ShapeDataStart), uP = E(K.ShapeDataStart, K.ShapeData, K.ShapeDataQuote, K.ShapeDataStr), dP = my({
	lex: function(e, t, n, r) {
		let { tokens: i, openRun: a } = oy(e, t, n, wN, `kanban`, r);
		return {
			tokens: i,
			text(t) {
				let r = i.kind[t];
				if (r === K.ShapeDataStart) return ``;
				let o = i.start[t] ?? 0, s = rr(e, o, i.end[t] ?? 0, n);
				return r === K.ShapeDataStr ? (o === a ? s + `
` : s).replace(/\n\s*/g, `<br/>`) : s;
			}
		};
	},
	kinds: wN,
	skipped: sP,
	probeFollows: lP,
	header: ["`kanban`"],
	headerHint: "a kanban board starts with `kanban`",
	statement: ["an item such as `todo` or `id[text]`", "a `::icon(…)` or `:::class` line"],
	shapeText: [`the text of the item`],
	decorationHint: "an `::icon(…)` or `:::class` goes on a line of its own, after its item",
	oneNodeHint: `each item goes on a line of its own`,
	afterBlankHint: "remove a blank or comment line above it: a line may not follow two of them in a row, or one right after `kanban`"
}), fP = /&(#?)(\w+);/g, pP = /ﬂ°°|ﬂ°|¶ß/g, mP = {
	"ﬂ°°": `&#`,
	"ﬂ°": `&`,
	"¶ß": `;`
};
function hP(e, t = {}) {
	return new gP(e, t).parse();
}
var gP = class extends by {
	options;
	assignees = /* @__PURE__ */ new Map();
	children = [];
	accTitle = ``;
	accDescr = ``;
	items = [];
	columns = [];
	columnsById = /* @__PURE__ */ new Map();
	activeColumn = -1;
	nodeCount = 0;
	pendingId;
	columnSpan;
	shallow = [];
	base = 0;
	last;
	lastAst;
	constructor(e, t) {
		let n = t.preprocessed;
		super(e, n ?? x(e), !n, dP, t.probe), this.options = t;
	}
	parse() {
		this.start(), this.document(), this.columnSpan && this.st.endStatement(this.columnSpan, this.src.length), this.st.diagnostics.list.sort((e, t) => e.range.start - t.range.start);
		let e = {
			items: this.items,
			columns: this.columns,
			accTitle: this.accTitle,
			accDescr: this.accDescr
		};
		return this.finish(e, this.children, this.options);
	}
	raw(e = this.c.pos) {
		return this.lexed.text(e);
	}
	classSymbols(e, t) {
		let n = this.range(t), r = this.src.slice(n.start, n.end) === e, i = r ? [] : gy(this.view, n), a = n.start;
		for (let { word: t, at: o } of tP(e)) {
			let e = n;
			if (r) e = {
				start: n.start + o,
				end: n.start + o + t.length
			};
			else if (a >= 0) {
				let r = aP(this.src, t, a, n, i);
				r >= 0 ? e = {
					start: r,
					end: a = r + t.length
				} : a = -1;
			}
			this.st.symbol(t, `class`, e, `ref`);
		}
	}
	assigneeSymbol(e, t, n) {
		let { root: r, read: i } = t, a = (r?.kind === `map` ? r.pairs.find((e) => e.key === `assigned`) : void 0)?.value?.range, o = (a && this.sourceRangeOf(i, a)) ?? n, s = (this.assignees.get(e) ?? 0) + 1;
		this.assignees.set(e, s), this.st.symbol(e, `assignee`, o, s === 1 ? `def` : `ref`);
	}
	sourceRangeOf(e, t) {
		if (e.inPlace) return t;
		if (e.placed || t.start < e.shift || t.end <= t.start) return;
		let { src: n } = this, { data: r, inner: i } = e, a = oP(n, i.start, i.end, r, t.start - e.shift), o = oP(n, i.start, i.end, r, t.end - e.shift - 1);
		return a < 0 || o < 0 ? void 0 : {
			start: a,
			end: o + 1
		};
	}
	isData(e) {
		return T(uP, e);
	}
	namedRange(e) {
		let t = this.c.tokens.kind[e] ?? C.EOF;
		return t === K.Icon || t === K.Class ? this.decorationRange(e) : this.isData(t) ? {
			start: this.range(e).start,
			end: this.dataEnd(e)
		} : this.range(e);
	}
	runText(e, t) {
		if (this.isData(t)) return this.src.slice(this.range(e).start, this.dataEnd(e));
	}
	dataEnd(e) {
		let t = this.c.tokens, n = this.range(e).end;
		for (let r = e; r < t.length; r++) {
			let e = t.kind[r] ?? C.EOF;
			if (!this.isData(e) && e !== K.ShapeDataEnd && e !== C.Comment && e !== C.Directive) break;
			n = t.end[r] ?? n;
		}
		return n;
	}
	hintFor(e) {
		if (e === K.Kanban) return "`kanban` starts the diagram and comes only once";
		if (this.isData(e)) return "shape data goes right after an item, as in `id@{ ticket: T-1 }`";
		if (e === C.Error) return this.src.charAt(this.c.start) === `@` ? "an `@` starts shape data only as `@{ … }`" : "a `{` starts a shape only as `{{text}}`, and shape data as `@{ … }`";
	}
	idSymbol(e, t) {
		this.pendingId = {
			id: e,
			j: t
		};
	}
	emitIdSymbol(e, t) {
		let n = this.pendingId;
		if (this.pendingId = void 0, !n) return;
		let r = n.id.trim();
		if (r === ``) return;
		let i = n.id.length - n.id.trimStart().length, a = this.exact(n.j, n.id, i, i + r.length);
		this.st.symbol(r, e ? `column` : `node`, a, e && t ? `ref` : `def`);
	}
	node(e) {
		let { c: t } = this, n = t.pos;
		this.pendingId = void 0;
		let r = this.nodeId(cP), i = {
			nodeId: r,
			text: r ?? ``,
			indent: e,
			range: this.range(n)
		}, a = !1;
		try {
			t.kind === K.NodeDStart && (this.shape(i), t.tested(K.ShapeDataStart)), this.isData(t.kind) && this.shapeData(i);
		} catch (e) {
			if (e !== w) throw e;
			a = !0;
		}
		if (this.addItem(i), a) throw w;
	}
	shape(e) {
		let { opener: t, text: n } = this.shapeOpen(e);
		e.hasShape = !0, e.text = this.raw(n), this.c.tokens.kind[n - 1] === K.MdStringStart && (e.markdown = !0), this.shapeClose(e, t, n);
	}
	unclosedShape(e, t) {
		let { c: n } = this;
		this.raw(t).startsWith(`}`) && this.swallowed(e, t), n.kind === K.NodeDescr && this.raw(n.pos).startsWith(`}`) && this.swallowed(e, n.pos);
	}
	swallowed(e, t) {
		let n = this.c.tokens, r = t;
		for (let e = this.nextSignificant(t); n.kind[e] === K.NodeDescr; e = this.nextSignificant(e)) r = e;
		let i = {
			start: this.range(t).start,
			end: this.range(r).end
		}, a = this.lineOf(i.end) > this.lineOf(i.start), o = this.nextSignificant(r), s = a && n.kind[o] === K.NodeDEnd, c = `the end of its line`;
		a && (c = s ? `a later closer, taking in the items before it` : `the end of the board, taking in every item after it`);
		let l = nP.exec(this.src.slice(i.start, i.end))?.[0] ?? ``, u = l.length > 24 ? `${l.slice(0, 24)}…` : l;
		throw this.st.diagnostics.error(`UNEXPECTED`, `Expected ${e}, got \`${u}\`: a \`}\` in an item's text takes the rest of its line into the text, as in mermaid@12, so the shape is not closed and its text runs on to ${c}. Write the text in quotes, as \`["a}b"]\`, or close the shape before the \`}\`.`, i, {
			expected: [e],
			...s && { related: [{
				message: `the closer that ends the text`,
				range: this.range(o)
			}] }
		}), w;
	}
	shapeData(e) {
		let { c: t } = this, n = this.range(t.pos), r = ``, i = n.end, a = !1;
		for (; this.isData(t.kind);) {
			r += this.raw(t.pos), i = t.end, t.next();
			let e = this.beside(t.pos, -1, K.ShapeDataEnd);
			(a = e >= 0) && (i = this.range(e).end);
		}
		let o = {
			start: n.start,
			end: i
		};
		e.data = {
			text: r,
			range: o
		}, e.range = {
			start: e.range.start,
			end: i
		}, a || (t.kind === C.EOF && this.endsOpen(), this.fail(["`}`"])), e.value = this.readData(r, o);
	}
	readData(e, t) {
		let n = this.yamlInput(e, t), r = te(n.text, {
			...n.options,
			tree: !0
		}), i = r.diagnostics.some((e) => e.severity === `error`) ? te(n.text, n.options) : r;
		if (this.yamlErrors(i, n, t)) return;
		let a = n.placed ? SP(i.value) : i.value;
		if (a === null) this.st.diagnostics.error(rs, "The `@{ … }` data is empty or `null`. Write `key: value` pairs in it, such as `ticket: T-1`, or remove it.", t);
		else if (v(a) && this.shapeOk(a.shape, t)) return {
			value: a,
			read: n,
			root: r.root
		};
	}
	yamlInput(e, t) {
		let { src: n } = this, r = {
			start: t.start + 2,
			end: t.end - 1
		}, i = iP(e);
		if (n.slice(r.start, r.end) === e && !e.includes(`#`)) return {
			text: n,
			options: i ? r : {
				start: t.start + 1,
				end: t.end
			},
			inPlace: !0,
			placed: !1,
			data: e,
			inner: r,
			shift: 0
		};
		let a = /#\w+;/.test(n.slice(t.start, t.end)), o = a ? e.replace(fP, (e, t, n) => t ? `ﬂ°°${n}¶ß` : `ﬂ°${n}¶ß`) : e;
		return {
			text: i ? o + `
` : `{
${o}
}`,
			options: {},
			inPlace: !1,
			placed: a,
			data: e,
			inner: r,
			shift: i ? 0 : 2
		};
	}
	yamlErrors(e, t, n) {
		let r = !1;
		for (let i of e.diagnostics) {
			let e = t.inPlace ? i.range : n;
			i.severity === `error` ? (this.st.diagnostics.error(`SHAPE_DATA`, i.message, e), r = !0) : this.st.diagnostics.warning(i.code, i.message, e);
		}
		return r;
	}
	shapeOk(e, t) {
		return e === void 0 || !_P(e) || typeof e == `string` && e === e.toLowerCase() && !e.includes(`_`) || (this.st.diagnostics.error(os, `No such shape: ${vP(e)}. Shape names are lower case, with no \`_\`; a card's shape is ignored, so the \`shape\` key can be removed.`, t), !1);
	}
	priorityText({ read: e, root: t }) {
		let n = (t?.kind === `map` ? t.pairs.find((e) => e.key === `priority`) : void 0)?.value?.range;
		if (!n) return ``;
		let r = bP(e.text, n.start, n.end);
		return e.placed ? xP(r) : r;
	}
	addItem(e) {
		let { nodeId: t, text: n, indent: r, range: i, data: a, value: o, markdown: s } = e, c = t ?? n, l = {
			id: this.st.ids.node(c.trim()),
			type: `Item`,
			range: i,
			text: n,
			indent: r,
			decorations: []
		};
		t !== void 0 && (l.nodeId = t), a && (l.data = a), this.children.push(l), this.lastAst = l;
		let u = this.nodeCount === 0;
		u && (this.base = r);
		for (let e of this.shallow.splice(0)) this.st.diagnostics.error(as, `Items without section detected, found section ("${e.label}"): it is indented less than the first column. Indent it as deep as the columns, or deeper for a card.`, e.range, { related: [{
			message: `mermaid@12 rejects the board from this item on`,
			range: i
		}] });
		TN(this.st, ++this.nodeCount, this.options.maxNodes, i);
		let d = u || r === this.base, f = d ? this.columnsById.get(c) : void 0;
		if (this.emitIdSymbol(d, f !== void 0), f !== void 0) {
			this.mergeColumn(f, e);
			return;
		}
		let p = d ? this.columns.length : this.activeColumn, m = {
			ast: l.id,
			id: c,
			label: n,
			level: r,
			isColumn: d,
			column: p,
			classes: []
		};
		s && (m.markdown = !0), this.applyItemData(m, o, a), r < this.base && this.shallow.push({
			label: m.label,
			range: i
		});
		let h = this.items.length;
		if (this.items.push(m), this.last = m, d) {
			this.columnsById.set(c, p), this.columns.push({
				item: h,
				cards: []
			}), this.openColumn(p, i);
			return;
		}
		let g = this.columns[p];
		g && (m.parentId = this.items[g.item]?.id, g.cards.push(h)), this.st.statement(`card`, i);
	}
	applyItemData(e, t, n) {
		t && (yP(e, t.value, () => this.priorityText(t)), _P(t.value.assigned) && n && this.assigneeSymbol(vP(t.value.assigned), t, n.range));
	}
	mergeColumn(e, t) {
		let n = this.items[this.columns[e].item];
		t.hasShape && (n.label = t.text, t.markdown ? n.markdown = !0 : delete n.markdown), this.applyItemData(n, t.value, t.data), this.last = n, this.openColumn(e, t.range);
	}
	openColumn(e, t) {
		this.columnSpan && this.endColumn(this.columnSpan, t.start), this.activeColumn = e;
		let n = this.columnSpan = this.st.beginStatement(`column`, t.start);
		n.range.end = t.end;
	}
	endColumn(e, t) {
		let n = t;
		for (; n > e.range.end && !rP(this.src.charCodeAt(n - 1));) n--;
		this.st.endStatement(e, Math.max(n, e.range.end));
	}
	accessibility() {
		let { c: e } = this, t = e.kind === K.AccTitle, n = e.next(), r = t ? `accTitle` : `accDescr`, i = r + this.raw(n).slice(r.length), a = this.range(n);
		if (!t && !i.endsWith(`}`) && /^accDescr[\t ]*\{/.test(i)) throw this.st.diagnostics.error(`UNCLOSED_DESCRIPTION`, "Unclosed description: the `accDescr {` has no closing `}`. Add `}` after the description.", {
			start: a.start,
			end: a.start + 8
		}), w;
		let o = t ? vs(i) : _s(i);
		this.children.push({
			id: this.st.ids.statement(r),
			type: t ? `AccTitle` : `AccDescr`,
			range: a,
			text: o
		}), this.st.lean || this.st.statements.push({
			kind: r,
			range: a
		}), t ? this.accTitle = o : this.accDescr = o;
	}
	decoration() {
		let { c: e } = this, t = e.kind === K.Icon, n = e.next(), r = this.raw(n), i = this.decorationRange(n);
		t || this.classSymbols(r, n);
		let a = this.lastAst, o = this.last;
		if (!a || !o) {
			this.st.diagnostics.error(is, `${t ? "An `::icon(…)`" : "A `:::class`"} line decorates the item before it, and there is none here. Write it on the line after its item.`, i);
			return;
		}
		let s = {
			type: t ? `Icon` : `Class`,
			text: r,
			range: i
		};
		a.decorations.push(s), this.st.statement(t ? `icon` : `class`, i), t ? o.icon = r : o.classes = tP(r).map((e) => e.word);
	}
};
const _P = (e) => e != null && e !== !1 && e !== 0 && e !== `` && !Number.isNaN(e);
function vP(e) {
	return Array.isArray(e) ? e.map((e) => e === null ? `` : vP(e)).join(`,`) : typeof e == `object` && e ? `[object Object]` : String(e);
}
function yP(e, t, n) {
	_P(t.label) && (e.label = vP(t.label ?? ``), delete e.markdown), _P(t.icon) && (e.icon = vP(t.icon ?? ``)), _P(t.assigned) && (e.assigned = vP(t.assigned ?? ``)), _P(t.ticket) && (e.ticket = vP(t.ticket ?? ``));
	let r = t.priority;
	if (r === void 0 || !_P(r)) return;
	let i = typeof r == `string`;
	e.priority = i ? r : n(), e.priorityKind = i ? `text` : `other`;
}
function bP(e, t, n) {
	let r = t - (e.lastIndexOf(`
`, t - 1) + 1), i = (` `.repeat(r) + e.slice(t, n)).split(`
`), a = i.filter((e) => e.trim() !== ``).map((e) => e.length - e.trimStart().length), o = Math.min(...a);
	return i.map((e) => e.slice(o)).join(`
`);
}
const xP = (e) => e.replace(pP, (e) => mP[e] ?? e);
function SP(e) {
	if (typeof e == `string`) return xP(e);
	if (Array.isArray(e)) return e.map(SP);
	if (typeof e != `object` || !e) return e;
	let t = {};
	for (let [n, r] of Object.entries(e)) t[xP(n)] = SP(r);
	return t;
}
function CP(e, t, n, r) {
	let i = CN(n.reference), a = i === void 0 ? void 0 : t.icon?.(i, n.width, {
		paint: r,
		pending: !0
	});
	return a !== `pending` && (e.open(`g`, {
		class: `kanban-icon`,
		transform: se(n.x, n.y)
	}), a ? ce(e, a) : ce(e, f4(n.width)), e.close(), a === void 0);
}
const wP = (e) => `kanbanColumn${e}`, TP = (e) => (e + 1) % 12, EP = (e) => `kanbanColumnLabel${e}`, eF = (e) => `kanbanColumnStroke${e}`;
function tF(e, t = wP) {
	let n = {};
	for (let r = 0; r < 12; r++) n[t(r)] = e(r);
	return n;
}
const nF = {
	"Very High": Er(`red`),
	High: Er(`orange`),
	Low: Er(`blue`),
	"Very Low": Er(`lightblue`)
};
function rF(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = e.value(`kanbanColumnOutlined`) === `true`;
	for (let o of t.columns) {
		let t = TP(o.ordinal);
		if (!n.has(t)) {
			let r = e.color(wP(t));
			n.set(t, r), i.set(t, a ? e.color(eF(t)) : r);
		}
		(o.title || o.icon) && !r.has(t) && r.set(t, e.color(EP(t)));
	}
	let o = t.cards.some((e) => e.bar?.priority === `Low`) && e.value(`kanbanLowPriorityColor`) !== `currentColor` ? e.color(`kanbanLowPriorityColor`) : void 0, s = e.color(`textColor`), c = t.cards.length > 0 ? {
		fill: e.color(`background`),
		stroke: e.color(`nodeBorder`)
	} : void 0;
	return {
		priority: (e) => e === `Low` && o || nF[e],
		column: (e) => n.get(TP(e)),
		columnStroke: (e) => i.get(TP(e)),
		columnLabel: (e) => r.get(TP(e)),
		text: s,
		...c ? { card: c } : {}
	};
}
function iF(e, t) {
	let n = e.get(t);
	if (!n) throw Error(`kanban: no item for ${t}`);
	return n;
}
function aF(e, t, n, r) {
	let i = /* @__PURE__ */ new Map();
	for (let t of e.items) i.set(t.ast, t);
	let a = {
		w: r,
		layout: t,
		ctx: n,
		paint: rF(n.theme, t),
		items: i,
		unwarnedIcons: []
	};
	oF(a, e), lF(a), mF(a), r.close();
	let o = t.cards.map((e) => iF(i, e.ast)), s = iu(o);
	s && n.warn(s), a.unwarnedIcons.length > 0 && function(e, t) {
		Tv(t, `ICON_NOT_RENDERED`, e, (t) => e.icon ? `Icons not rendered: ${t}. Kanban icons no icons extension draws, or not written as pack:name or "<pack> <pack>-<name>", are drawn as a "?" square.` : `Icons are not rendered without an icons extension: ${t}. Kanban icons are drawn as a "?" square.`);
	}(n, a.unwarnedIcons);
}
function oF({ w: e, layout: t, ctx: n }, r) {
	let { theme: i, config: a } = n, o = sF(t.font, i);
	oa(e, n, {
		name: `kanban`,
		viewBox: t.bounds,
		maxWidth: a.kanban?.useMaxWidth !== !1,
		title: r.accTitle,
		desc: r.accDescr,
		attrs: { ...o }
	});
}
function sF(e, t) {
	return {
		"font-family": e.family === t.value(`fontFamily`) ? t.font() : fe([`font-family:` + e.family]).text[`font-family`],
		"font-size": e.size === t.number(`fontSize`) ? t.length(`fontSize`) : e.size
	};
}
function cF(e, t, n, r, i) {
	e.open(`g`, {
		class: n,
		fill: r
	}), e.label(i ? {
		...t.text,
		left: !0
	} : t.text, Cn(t), wn(t)), e.close();
}
function lF(e) {
	let { w: t, layout: n } = e;
	if (n.columns.length !== 0) {
		t.open(`g`, { class: `sections` });
		for (let t of n.columns) uF(e, t);
		t.close();
	}
}
function uF({ w: e, layout: t, ctx: n, paint: r, items: i, unwarnedIcons: a }, o) {
	let s = iF(i, o.ast);
	e.open(`g`, {
		class: `cluster section-${o.ordinal}${er(s.classes)}`,
		"data-id": o.ast,
		"data-ast": o.ast
	});
	let c = r.column(o.ordinal);
	e.outline(`group`, `rect`, {
		x: o.x,
		y: o.y,
		width: o.width,
		height: o.height,
		rx: t.radius,
		ry: t.radius,
		fill: c,
		stroke: r.columnStroke(o.ordinal),
		"stroke-width": t.columnStroke
	});
	let l = r.columnLabel(o.ordinal);
	o.icon && CP(e, n, o.icon, l) && a.push(o.icon.reference), o.title && cF(e, o.title, `cluster-label`, l, !1), e.close();
}
function dF({ w: e, paint: t }, n) {
	cF(e, n, `label`, t.text, !0);
}
const fF = (e) => e.kind !== `box` && !e.bold && !e.italic && !e.underline && !e.strike && !e.attrs;
function pF(e, t) {
	let { w: n, paint: r } = e, i = t.text;
	if (i.left || !i.lines.every((e) => e.every(fF))) {
		dF(e, t);
		return;
	}
	let a = t.x + t.width, o = (e) => t.y + e * i.lineHeight + i.baseline, s = (e) => i.lines[e].map((e) => e.text).join(``) || ` `;
	if (n.open(`g`, {
		class: `label`,
		fill: r.text
	}), i.lines.length === 1) n.open(`text`, {
		x: a,
		y: o(0),
		"text-anchor": `end`
	}), n.text(s(0));
	else {
		n.open(`text`, {
			"text-anchor": `end`,
			"xml:space": `preserve`
		});
		for (let e = 0; e < i.lines.length; e++) n.open(`tspan`, {
			x: a,
			y: o(e)
		}), n.text(s(e)), n.close();
	}
	n.close(), n.close();
}
function mF(e) {
	let { w: t, layout: n, paint: r } = e;
	if (r.card) {
		t.open(`g`, { class: `items` });
		for (let t of n.cards) hF(e, t, r.card);
		t.close();
	}
}
function hF(e, t, n) {
	let { w: r, layout: i, ctx: a, paint: o, items: s, unwarnedIcons: c } = e, l = iF(s, t.ast);
	if (r.open(`g`, {
		class: `node${er(l.classes)}`,
		"data-id": t.ast,
		"data-ast": t.ast
	}), r.outline(`node`, `rect`, {
		class: `basic label-container`,
		x: t.x,
		y: t.y,
		width: t.width,
		height: t.height,
		rx: i.radius,
		ry: i.radius,
		fill: n.fill,
		stroke: n.stroke,
		"stroke-width": i.stroke
	}), t.bar && r.leaf(`line`, {
		class: `kanban-priority`,
		x1: t.bar.x,
		y1: t.bar.y1,
		x2: t.bar.x,
		y2: t.bar.y2,
		stroke: o.priority(t.bar.priority),
		"stroke-width": t.bar.width
	}), t.icon && CP(r, a, t.icon, o.text) && c.push(t.icon.reference), t.title && dF(e, t.title), t.ticket) {
		let n = vu(l.ticket, a);
		n ? (r.open(`a`, {
			class: `kanban-ticket-link`,
			href: n,
			target: `_blank`,
			"text-decoration": `underline`
		}), dF(e, t.ticket), r.close()) : dF(e, t.ticket);
	}
	t.assignee && pF(e, t.assignee), r.close();
}
const gF = function(e) {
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
}(`kanbanColumn0 kbc0 color - kanbanColumn1 kbc1 color - kanbanColumn2 kbc2 color - kanbanColumn3 kbc3 color - kanbanColumn4 kbc4 color - kanbanColumn5 kbc5 color - kanbanColumn6 kbc6 color - kanbanColumn7 kbc7 color - kanbanColumn8 kbc8 color - kanbanColumn9 kbc9 color - kanbanColumn10 kbc10 color - kanbanColumn11 kbc11 color - kanbanColumnLabel0 kbl0 color - kanbanColumnLabel1 kbl1 color - kanbanColumnLabel2 kbl2 color - kanbanColumnLabel3 kbl3 color - kanbanColumnLabel4 kbl4 color - kanbanColumnLabel5 kbl5 color - kanbanColumnLabel6 kbl6 color - kanbanColumnLabel7 kbl7 color - kanbanColumnLabel8 kbl8 color - kanbanColumnLabel9 kbl9 color - kanbanColumnLabel10 kbl10 color - kanbanColumnLabel11 kbl11 color - kanbanColumnOutlined kbo flag - kanbanColumnStrokeWidth kbw length - kanbanLowPriorityColor kbl color - kanbanColumnStroke0 kbs0 color - kanbanColumnStroke1 kbs1 color - kanbanColumnStroke2 kbs2 color - kanbanColumnStroke3 kbs3 color - kanbanColumnStroke4 kbs4 color - kanbanColumnStroke5 kbs5 color - kanbanColumnStroke6 kbs6 color - kanbanColumnStroke7 kbs7 color - kanbanColumnStroke8 kbs8 color - kanbanColumnStroke9 kbs9 color - kanbanColumnStroke10 kbs10 color - kanbanColumnStroke11 kbs11 color -`), _F = tF((e) => `contrast(kanbanColumn${e}, textColor, contrast(kanbanColumn${e}, #000000, #ffffff))`, EP), vF = tF(wP, eF), yF = {
	...tF((e) => `lightenHsl(cScale${e}, 10%)`),
	..._F,
	...vF
}, bF = { tokens: {
	kanbanColumnOutlined: !1,
	kanbanColumnStrokeWidth: 1
} }, xF = {
	...tF((e) => `ifSet(cScale${e}, ${T2(e)})`),
	...tF((e) => `ifSet(${wP(e)}, ifSet(cScale${e}, ${E2(e)}))`, eF)
}, SF = {
	vars: gF,
	rules: {
		light: yF,
		dark: {
			...tF((e) => `darkenHsl(cScale${e}, 10%)`),
			..._F
		}
	},
	families: {
		classic: {
			...bF,
			dark: { rules: yF }
		},
		redux: bF,
		neo: { fallback: `redux` },
		indigo: {
			fallback: `redux`,
			tokens: {
				kanbanColumnOutlined: !0,
				kanbanColumnStrokeWidth: 1.5
			},
			rules: {
				...xF,
				kanbanLowPriorityColor: `#60a5fa`
			}
		}
	}
}, CF = /^\s*kanban/, wF = {
	id: `kanban`,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	configDefaults: fl,
	theme: SF,
	detector: (e) => CF.test(e),
	parse: (e, t) => hP(e, {
		preprocessed: t.preprocessed,
		maxNodes: (t.limits ?? ne(t.config)).maxNodes
	}),
	labels: function(e) {
		let t = [];
		for (let n of pl(e).columns) {
			t.push(n.title);
			for (let e of n.cards) t.push(e.title), e.ticket !== void 0 && t.push(e.ticket), e.assigned !== void 0 && t.push(e.assigned);
		}
		return t;
	},
	icons: function(e) {
		let t = [];
		for (let n of dl(e)) {
			let e = n.icon === void 0 ? void 0 : CN(n.icon);
			e && t.push(e);
		}
		return t;
	},
	layout: (e, t) => gl(pl(e), t),
	render: (e, t, n, r) => aF(e, t, n, r)
};
var TF = e({
	default: () => wF,
	kanban: () => wF
}), EF = class {
	parts = [];
	starts;
	ends;
	n = 0;
	constructor(e) {
		this.starts = new Uint32Array(e + 1), this.ends = new Uint32Array(e + 1);
	}
	push(e, t, n) {
		this.n === this.starts.length && this.grow(), this.parts.push(e), this.starts[this.n] = t, this.ends[this.n] = n, this.n++;
	}
	keep(e, t) {
		this.push(e.text[t] ?? ``, e.starts[t] ?? 0, e.ends[t] ?? 0);
	}
	done() {
		return {
			text: this.parts.join(``),
			starts: this.starts.subarray(0, this.n),
			ends: this.ends.subarray(0, this.n)
		};
	}
	grow() {
		let e = new Uint32Array(this.starts.length * 2);
		e.set(this.starts), this.starts = e;
		let t = new Uint32Array(this.ends.length * 2);
		t.set(this.ends), this.ends = t;
	}
};
function eI(e, t, n, r = !1) {
	let i = ao(e, t, n), a = i.holes.filter((e) => e.kind !== `drop` && e.start >= t);
	if (i.holes.length === 0 && i.mask === void 0 && function(e, t) {
		return !e.includes(`\r`, t) && !e.includes(`#`, t) && !g(e.charCodeAt(t));
	}(e, t)) {
		let n = e.slice(t) + `
`;
		return {
			text: n,
			length: n.length - 1,
			starts: void 0,
			ends: void 0,
			from: t,
			holes: a
		};
	}
	let o = aI(nI(i, t), r);
	return {
		text: o.text + `
`,
		length: o.text.length,
		starts: rI(o.starts, e.length),
		ends: rI(o.ends, e.length),
		from: 0,
		holes: a
	};
}
function tI(e, t) {
	return e ? e.source(t) : t;
}
function nI(e, t) {
	let { text: n, mask: r } = e, i = e.runs ? new St(e.runs) : void 0, a = new EF(n.length), o = ta(e, t);
	for (; o < n.length && g(n.charCodeAt(o));) o++;
	for (; o < n.length;) {
		let e = tI(i, o);
		if (n.charCodeAt(o) === 13) {
			let t = n.charCodeAt(o + 1) === 10 && tI(i, o + 1) === e + 1 ? 2 : 1;
			a.push(`
`, e, e + t), o += t;
		} else a.push((r?.[e] ?? 0) & 1 ? `'` : n[o] ?? ``, e, e + 1), o++;
	}
	return a.done();
}
function rI(e, t) {
	let n = new Uint32Array(e.length + 1);
	return n.set(e), n[e.length] = t, n;
}
function iI(e, t, n, r, i) {
	for (let a = 0; a < t.length; a++) e.push(t[a] ?? ``, i || a === 0 ? n : r, r);
}
function aI(e, t) {
	let n = e.text;
	if (!n.includes(`#`)) return e;
	let r = new EF(n.length + 8);
	for (let i = 0; i < n.length; i++) {
		let a = n.charCodeAt(i) === 35 ? oI(n, i) : -1;
		if (a < 0) r.keep(e, i);
		else {
			iI(r, sI(n, i + 1, a) ? `ﬂ°°` : `ﬂ°`, e.starts[i] ?? 0, e.ends[i] ?? 0, t);
			for (let t = i + 1; t < a; t++) r.keep(e, t);
			iI(r, `¶ß`, e.starts[a] ?? 0, e.ends[a] ?? 0, t), i = a;
		}
	}
	return r.done();
}
function oI(e, t) {
	let n = t + 1;
	for (; n < e.length && _(e.charCodeAt(n));) n++;
	return n > t + 1 && e.charCodeAt(n) === 59 ? n : -1;
}
function sI(e, t, n) {
	for (let r = t; r < n; r++) if (!m(e.charCodeAt(r))) return !1;
	return !0;
}
function cI(e, t) {
	let n = e.textStart[t] ?? -1;
	return n < 0 ? e.tokens.source.slice(e.tokens.start[t] ?? 0, e.tokens.end[t] ?? 0) : e.v12.text.slice(n, Math.min(e.textEnd[t] ?? n, e.v12.length));
}
const lI = (e, t) => Tc(cI(e, t)), q = {
	DirectionTB: 16,
	DirectionBT: 17,
	DirectionRL: 18,
	DirectionLR: 19,
	AccTitle: 20,
	AccTitleValue: 21,
	AccDescr: 22,
	AccDescrValue: 23,
	AccDescrMultilineValue: 24,
	ClassDiagram: 25,
	EdgeState: 26,
	CallbackName: 27,
	CallbackArgs: 28,
	Str: 29,
	Style: 30,
	ClassDef: 31,
	Namespace: 32,
	StructStart: 33,
	StructStop: 34,
	EofInStruct: 35,
	Class: 36,
	OpenInStruct: 37,
	Member: 38,
	CssClass: 39,
	Callback: 40,
	Link: 41,
	Click: 42,
	NoteFor: 43,
	Note: 44,
	AnnotationStart: 45,
	AnnotationEnd: 46,
	Href: 47,
	GenericType: 48,
	BquoteStr: 49,
	LinkTarget: 50,
	Extension: 51,
	Dependency: 52,
	Composition: 53,
	Aggregation: 54,
	Lollipop: 55,
	Line: 56,
	DottedLine: 57,
	Label: 58,
	StyleSeparator: 59,
	Minus: 60,
	Dot: 61,
	Plus: 62,
	Colon: 63,
	Comma: 64,
	Brkt: 65,
	Pct: 66,
	Equals: 67,
	Alpha: 68,
	SQS: 69,
	SQE: 70,
	Punctuation: 71,
	Num: 72,
	UnicodeText: 73,
	Space: 74,
	Eof: 75
}, J = {
	INITIAL: 0,
	string: 1,
	bqstring: 2,
	generic: 3,
	callback_name: 4,
	callback_args: 5,
	acc_title: 6,
	acc_descr: 7,
	acc_descr_multiline: 8,
	class: 9,
	classBody: 10,
	namespace: 11,
	namespaceBody: 12
}, Y = {
	none: 0,
	begin: 1,
	pop: 2,
	pop2: 3,
	popLess: 4,
	popBegin: 5
}, uI = (e) => e === 10 || e === 8232 || e === 8233, dI = /* @__PURE__ */ new WeakMap(), fI = (e, t, n = !1) => (dI.set(e, {
	chars: t,
	blank: n
}), e), X = (e) => fI((t, n) => {
	if (!t.text.startsWith(e, n)) return -1;
	let r = n + e.length;
	return _(e.charCodeAt(e.length - 1)) && _(t.text.charCodeAt(r)) ? -1 : r;
}, e.charAt(0)), Z = (e) => fI((t, n) => t.text.charCodeAt(n) === e ? n + 1 : -1, String.fromCharCode(e)), pI = (e, t = 0) => (n, r) => {
	let i = n.text.indexOf(e, r), a = i < 0 ? n.text.length : i;
	return a - r >= t ? a : -1;
}, mI = (e) => fI((t, n) => {
	let r = n;
	for (; g(t.text.charCodeAt(r));) r++;
	return e(t, r);
}, dI.get(e)?.chars, !0), hI = (e, t) => {
	let n = -1;
	for (let r = t; g(e.text.charCodeAt(r)); r++) e.text.charCodeAt(r) === 10 && (n = r + 1);
	return n;
}, gI = (e, t) => {
	let n = t;
	for (; g(e.text.charCodeAt(n));) n++;
	return n > t ? n : -1;
}, _I = (e, t) => fI((n, r) => {
	if (!n.text.startsWith(e, r)) return -1;
	let i = r + e.length;
	for (; g(n.text.charCodeAt(i));) i++;
	if (n.text.charCodeAt(i) !== t) return -1;
	for (i++; g(n.text.charCodeAt(i));) i++;
	return i;
}, e.charAt(0)), vI = (e, t) => t >= e.text.length ? t : -1;
function yI(e, t) {
	if (e.lineEndAt >= t) return e.lineEndAt;
	let n = t, r = e.text;
	for (; n < r.length && !uI(r.charCodeAt(n));) n++;
	return e.lineEndAt = n, n;
}
const bI = [
	`TB`,
	`BT`,
	`RL`,
	`LR`
], xI = `direction`, SI = (e) => (t, n) => {
	let r = t.text, i = yI(t, n);
	if (t.dirFailed[e] === i) return -1;
	t.dirNext !== -1 && t.dirNext < n && (t.dirNext = r.indexOf(xI, n));
	let a = bI[e] ?? ``;
	if (t.dirNext !== -1 && t.dirNext < i) for (let e = r.lastIndexOf(xI, i - 1); e >= n; e = e > 0 ? r.lastIndexOf(xI, e - 1) : -1) {
		if (e + 9 > i) continue;
		let t = e + 9;
		if (!g(r.charCodeAt(t))) continue;
		for (; g(r.charCodeAt(t));) t++;
		if (!r.startsWith(a, t)) continue;
		let n = r.indexOf(`
`, t + 2);
		return n < 0 ? r.length : n;
	}
	return t.dirFailed[e] = i, -1;
}, CI = (e, t) => {
	let n = e.text;
	if (n.charCodeAt(t) !== 58) return -1;
	let r = t + 1;
	for (let e = n.charCodeAt(r); r < n.length && e !== 58 && e !== 10 && e !== 59;) e = n.charCodeAt(++r);
	return r > t + 1 ? r : -1;
}, wI = (e, t) => {
	let n = e.text, r = t;
	for (let e = n.charCodeAt(r); r < n.length && e !== 123 && e !== 125 && e !== 10;) e = n.charCodeAt(++r);
	return r;
}, TI = (e, t) => {
	let n = t;
	for (; _(e.text.charCodeAt(n));) n++;
	return n > t ? n : -1;
}, EI = (e, t) => {
	let n = t;
	for (; m(e.text.charCodeAt(n));) n++;
	return n > t ? n : -1;
}, eL = (e, t) => `!"#$%&'*+,-.\`?\\/`.includes(e.text[t] ?? `\0`) ? t + 1 : -1, tL = (e, t) => yi(e.text.charCodeAt(t)) ? t + 1 : -1, nL = (e, t) => g(e.text.charCodeAt(t)) ? t + 1 : -1, rL = mI((e, t) => e.text.charCodeAt(t) === 111 && !_(e.text.charCodeAt(t + 1)) ? t + 1 : -1), iL = (e, t) => fI((n, r) => n.text.charCodeAt(r) === e && n.text.charCodeAt(r + 1) === t ? r + 2 : -1, String.fromCharCode(e)), aL = (e, t) => {
	if (e.text.charCodeAt(t) !== 40) return -1;
	let n = t + 1;
	for (; g(e.text.charCodeAt(n));) n++;
	return e.text.charCodeAt(n) === 41 ? n + 1 : -1;
}, oL = (e, t) => e.text.startsWith(`call`, t) ? gI(e, t + 4) : -1, sL = (e, t) => {
	if (e.text.charCodeAt(t) !== 37 || e.text.charCodeAt(t + 1) !== 37) return -1;
	let n = e.text.indexOf(`
`, t);
	if (n < 0) return e.text.length;
	for (; e.text.charCodeAt(n) === 10;) n++;
	return n;
}, Q = (e, t = -1, n = Y.none, r = 0) => ({
	match: e,
	kind: t,
	action: n,
	state: r
}), cL = [
	Q(SI(0), q.DirectionTB),
	Q(SI(1), q.DirectionBT),
	Q(SI(2), q.DirectionRL),
	Q(SI(3), q.DirectionLR),
	Q(sL, C.Comment),
	Q(sL, C.Comment),
	Q(_I(`accTitle`, 58), q.AccTitle, Y.begin, J.acc_title),
	Q(pI(`
`), q.AccTitleValue, Y.pop),
	Q(_I(`accDescr`, 58), q.AccDescr, Y.begin, J.acc_descr),
	Q(pI(`
`), q.AccDescrValue, Y.pop),
	Q(_I(`accDescr`, 123), -1, Y.begin, J.acc_descr_multiline),
	Q(Z(125), -1, Y.pop),
	Q(pI(`}`), q.AccDescrMultilineValue),
	Q(hI, C.Newline),
	Q(gI),
	Q(X(`classDiagram-v2`), q.ClassDiagram),
	Q(X(`classDiagram`), q.ClassDiagram),
	Q(X(`[*]`), q.EdgeState),
	Q(oL, -1, Y.begin, J.callback_name),
	Q(aL, -1, Y.pop),
	Q(Z(40), -1, Y.popBegin, J.callback_args),
	Q(pI(`(`), q.CallbackName),
	Q(Z(41), -1, Y.pop),
	Q(pI(`)`), q.CallbackArgs),
	Q(Z(34), -1, Y.pop),
	Q(pI(`"`), q.Str),
	Q(Z(34), -1, Y.begin, J.string),
	Q(X(`style`), q.Style),
	Q(X(`classDef`), q.ClassDef),
	Q(X(`namespace`), q.Namespace, Y.begin, J.namespace),
	Q(hI, C.Newline, Y.pop),
	Q(gI),
	Q(Z(123), q.StructStart, Y.begin, J.namespaceBody),
	Q(Z(125), -1, Y.popLess),
	Q(Z(125), q.StructStop, Y.pop),
	Q(vI, q.EofInStruct),
	Q(hI, C.Newline),
	Q(gI),
	Q(X(`[*]`), q.EdgeState),
	Q(X(`class`), q.Class, Y.begin, J.class),
	Q(hI, C.Newline, Y.pop),
	Q(gI),
	Q(Z(125), q.StructStop, Y.pop2),
	Q(Z(123), q.StructStart, Y.begin, J.classBody),
	Q(Z(125), q.StructStop, Y.pop),
	Q(vI, q.EofInStruct),
	Q(X(`[*]`), q.EdgeState),
	Q(Z(123), q.OpenInStruct),
	Q(Z(10)),
	Q(wI, q.Member),
	Q(X(`cssClass`), q.CssClass),
	Q(X(`callback`), q.Callback),
	Q(X(`link`), q.Link),
	Q(X(`click`), q.Click),
	Q(X(`note for`), q.NoteFor),
	Q(X(`note`), q.Note),
	Q(iL(60, 60), q.AnnotationStart),
	Q(iL(62, 62), q.AnnotationEnd),
	Q(X(`href`), q.Href),
	Q(Z(126), -1, Y.pop),
	Q(pI(`~`), q.GenericType),
	Q(Z(126), -1, Y.begin, J.generic),
	Q(Z(96), -1, Y.pop),
	Q(pI("`", 1), q.BquoteStr),
	Q(Z(96), -1, Y.begin, J.bqstring),
	Q(X(`_self`), q.LinkTarget),
	Q(X(`_blank`), q.LinkTarget),
	Q(X(`_parent`), q.LinkTarget),
	Q(X(`_top`), q.LinkTarget),
	Q(mI(iL(60, 124)), q.Extension),
	Q(mI(iL(124, 62)), q.Extension),
	Q(mI(Z(62)), q.Dependency),
	Q(mI(Z(60)), q.Dependency),
	Q(mI(Z(42)), q.Composition),
	Q(rL, q.Aggregation),
	Q(mI(iL(40, 41)), q.Lollipop),
	Q(iL(45, 45), q.Line),
	Q(iL(46, 46), q.DottedLine),
	Q(CI, q.Label),
	Q(X(`:::`), q.StyleSeparator),
	Q(Z(45), q.Minus),
	Q(Z(46), q.Dot),
	Q(Z(43), q.Plus),
	Q(Z(58), q.Colon),
	Q(Z(44), q.Comma),
	Q(Z(35), q.Brkt),
	Q(Z(35), q.Brkt),
	Q(Z(37), q.Pct),
	Q(Z(61), q.Equals),
	Q(Z(61), q.Equals),
	Q(TI, q.Alpha),
	Q(Z(91), q.SQS),
	Q(Z(93), q.SQE),
	Q(eL, q.Punctuation),
	Q(EI, q.Num),
	Q(tL, q.UnicodeText),
	Q(nL, q.Space),
	Q(nL, q.Space),
	Q(vI, q.Eof)
], lL = (e, t) => Array.from({ length: t - e + 1 }, (t, n) => e + n), uL = [
	26,
	...lL(50, 58),
	61,
	...lL(64, 82),
	...lL(87, 96),
	98
], $ = (e) => [.../* @__PURE__ */ new Set([...e, ...uL])].sort((e, t) => e - t), dL = [
	$([
		...lL(0, 6),
		8,
		10,
		13,
		14,
		15,
		16,
		17,
		18,
		27,
		28,
		29,
		39,
		...lL(83, 86),
		97
	]),
	$([24, 25]),
	$([62, 63]),
	$([59, 60]),
	$([
		19,
		20,
		21
	]),
	$([22, 23]),
	$([7]),
	$([9]),
	$([11, 12]),
	$([
		40,
		41,
		42,
		43
	]),
	$([
		44,
		45,
		46,
		47,
		48,
		49
	]),
	$([
		29,
		30,
		31,
		32,
		33
	]),
	$([
		29,
		34,
		35,
		36,
		37,
		38,
		39
	])
], fL = dL.map(() => []);
function pL(e, t) {
	let n = dL[e] ?? [];
	if (Number.isNaN(t)) return n;
	let r = t < 128 ? t : 128;
	return (fL[e] ??= [])[r] ??= n.filter((e) => function(e, t) {
		let n = dI.get(e.match);
		return n?.chars === void 0 ? !0 : t === 128 ? n.blank : n.chars.includes(String.fromCharCode(t)) || n.blank && g(t);
	}(cL[e], r));
}
const mL = {
	classBody: `class-body`,
	namespaceBody: `namespace-body`
}, hL = Object.keys(J).map((e) => mL[e] ?? e);
function gL(e, t, n, r, i = 0, a = []) {
	return new _L(e, t, t.holes, n).run(i, r, a);
}
var _L = class {
	src;
	v12;
	holes;
	onRule;
	scan;
	w;
	starts = [];
	ends = [];
	stack = [J.INITIAL];
	hole = 0;
	constructor(e, t, n, r) {
		this.src = e, this.v12 = t, this.holes = n, this.onRule = r, this.scan = {
			text: t.text,
			dirFailed: (/* @__PURE__ */ new Int32Array(4)).fill(-1),
			dirNext: -2,
			lineEndAt: -1
		}, this.w = new en((t.text.length >> 2) + 8);
	}
	run(e, t, n) {
		let r = this.v12.text.length;
		this.stack.push(...n);
		let i = e > 0 ? this.textIndex(e) : 0;
		for (; (this.holes[this.hole]?.start ?? 1 / 0) < e;) this.hole++;
		for (let e = !1; !e;) {
			i >= r && (e = !0);
			let n = i, a = t ? hL[this.stack[this.stack.length - 1] ?? 0] ?? `` : ``, o = this.step(i);
			if (o >= 0) i = o;
			else if (i < r) {
				let e = tr(this.v12.text, i);
				this.emit(C.Error, i, e), this.stack.length = 1, this.stack[0] = J.INITIAL, i = e;
			}
			t?.lexed(this.sourceStart(n), this.sourceStart(i), a);
		}
		t?.lexed(this.src.length, this.src.length, hL[this.stack[this.stack.length - 1] ?? 0] ?? ``), this.trivia(this.src.length + 1);
		let a = this.w.finish(this.src);
		return this.starts.push(this.v12.length), this.ends.push(this.v12.length), {
			tokens: a,
			textStart: Int32Array.from(this.starts),
			textEnd: Int32Array.from(this.ends),
			v12: this.v12
		};
	}
	step(e) {
		let t = this.stack[this.stack.length - 1] ?? J.INITIAL;
		for (let n of pL(t, this.scan.text.charCodeAt(e))) {
			let t = cL[n], r = t.match(this.scan, e);
			if (!(r < 0)) return this.onRule?.(n), this.act(t), t.action === Y.popLess ? e : (t.kind >= 0 && this.emit(t.kind, e, r), r);
		}
		return -1;
	}
	act(e) {
		let t = this.stack, n = () => {
			t.length > 1 && t.pop();
		};
		switch (e.action) {
			case Y.begin:
				t.push(e.state);
				break;
			case Y.pop:
			case Y.popLess:
				n();
				break;
			case Y.pop2:
				n(), n();
				break;
			case Y.popBegin: n(), t.push(e.state);
		}
	}
	textIndex(e) {
		let t = this.v12;
		if (!t.starts) return Math.max(0, Math.min(e - t.from, t.length));
		let n = 0, r = t.length;
		for (; n < r;) {
			let i = n + r >> 1;
			(t.starts[i] ?? 0) < e ? n = i + 1 : r = i;
		}
		return n;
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
		for (let n = t[this.hole]; n && n.start < e; n = t[++this.hole]) this.w.push(n.kind === `comment` ? C.Comment : C.Directive, n.start, n.end), this.starts.push(-1), this.ends.push(-1);
	}
	emit(e, t, n) {
		let r = this.sourceStart(t), i = n > t ? this.sourceEnd(n - 1) : r;
		this.trivia(r), this.w.push(e, r, i), this.starts.push(t), this.ends.push(n);
	}
};
function vL(e, t = x(e)) {
	return e.startsWith(`classDiagram`, d(e, t)) ? `classDiagram` : void 0;
}
export { fm as ANGLE_QUOTES, pm as ASCII_QUOTES, _f as BUILTIN_ICON_PACK, om as FONT_WEIGHT, O as PX, J as S, q as T, vp as USECASE_CONFLICT, yp as USECASE_DUPLICATE_ID, wp as USECASE_INVALID_ELEMENT, Ep as USECASE_INVALID_JSON, xp as USECASE_INVALID_METADATA, Tp as USECASE_INVALID_NOTE, Sp as USECASE_INVALID_RELATION, im as USECASE_UNCLOSED_ACC_DESCR, rm as USECASE_UNCLOSED_BOUNDARY, nm as USECASE_UNCLOSED_JSON, tm as USECASE_UNCLOSED_MARKDOWN, em as USECASE_UNCLOSED_STEREOTYPE, Cp as USECASE_UNDECLARED_CLASS, bp as USECASE_UNRESOLVED, t1 as XYCHART_METRICS, _1 as bandScale, s1 as clamp, dp as clipSegment, vL as detectClass, TF as dist_exports, SN as dist_exports$1, rx as dist_exports$2, r8 as dist_exports$3, c4 as dist_exports$4, vv as dist_exports$5, c1 as finiteValue, xg as idsKey, Eg as invalidSize, yf as isBuiltinIcon, e_ as laidOutSize, hh as layoutUsecase, gL as lex, y1 as linePath, g1 as linearScale, f0 as loaders_exports, bm as noteEdgeId, Sg as nullRecord, wg as pairwiseRule, yd as parseTreeView, a1 as place, ih as prepareUsecase, Cm as relationText, Cf as resolveIcon, f4 as scaledUnknownIcon, Cg as setIdOf, E2 as slotOutline, T2 as slotTint, l1 as spansZero, Sm as stereotypeText, r1 as textMeasure, h1 as ticks, cI as tokenText, lI as tokenValue, sf as treeViewConfigDefaults, hf as treeViewOptions, gf as treeViewUseMaxWidth, u4 as truncateLineWithEllipsis, am as usecaseConfigDefaults, th as usecaseLabelSource, eI as v12Text, Tg as vennStyles, u1 as visitDrawn, Tv as warnIconsNotRendered };
