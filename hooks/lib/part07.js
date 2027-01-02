import { __exportAll as e } from "./rolldown-runtime.js";
import { DEFAULT_LIMITS as t, Diagnostics as n, LIMIT_CODES as r, LimitError as i, YamlReader as a, checkColor as o, checkDepth as s, checkLimit as c, diagramStart as l, firstPartyDetects as u, formatColor as d, formatExpected as f, formatList as p, hslToRgb as m, isBlank as h, isDigit as g, isLetter as _, isSeqItem as v, isSpace as y, isSpaceOrBreak as b, isWord as x, leading as ee, lineEnd as S, luminance as te, newlineAt as C, num as ne, parseColor as re, pathBuilder as ie, preprocess as w, resolveLimits as ae, rgbToHsl as oe, rotate as se, scanWhile as T, shiftHsl as ce, splitKey as le, stripComment as ue, translate as E, trimBlanks as de, writeFragment as fe } from "./part00.js";
import { Style as pe, checkStyle as me, entityAt as he, fromPx as ge, growRect as _e, layoutLabel as ve, pxProfile as ye } from "./part01.js";
import { AstIds as be, ExpectedTable as xe, ID_CONTROL as Se, ID_RESERVED as Ce, Kind as D, NON_NEGATIVE as we, ParseState as Te, Probe as Ee, ProbeCursor as et, RectUnion as tt, STOP as O, STOP$1 as nt, SourceOffsets as rt, StateLexer as it, TRIVIA as at, TokenCursor as ot, TokenWriter as st, animateEdge as ct, cellLayout as lt, cls as ut, codePointEnd as dt, configNumber as ft, configRanges as pt, cook as mt, dropAt as ht, edgeLabel as gt, eofRelated as _t, firstHole as vt, fixedPaint as yt, foundText as bt, idEscaper as xt, isHex as St, isUnicodeLetter as Ct, kindSet as k, layoutForUnits as wt, localOffset as Tt, lowerCode as Et, openSvgRoot as en, paletteSlots as tn, readLabel as nn, routePath as rn, significantTokens as an, skipTo as on, sourceView as sn, useMaxWidth as cn } from "./part02.js";
import { DOMAIN_META as ln, JSON_METRICS as A, RAILROAD_COLOUR_KEYS as un, RuleLexer as dn, RuleParser as fn, SameLineTracker as pn, TITLE_STATEMENT as mn, TREEMAP_METRICS as hn, abortStatement as gn, accDescrValue as _n, accTitleValue as vn, accessibilityAsName as yn, aliasEdgeId as bn, ascii_exports$13 as xn, authoredColours as Sn, code as Cn, commonTrivia as wn, domainTitle as Tn, edgeId as En, excerpt as er, expectedMessage as tr, finishDocument as nr, idEnd as rr, indexPath as ir, isBreak as ar, isMarkdownString as or, jsonConfigDefaults as sr, keepsSpaces as cr, keyPath as lr, layoutJson as ur, layoutRailroad as dr, lineTokens as fr, mentionId as pr, nextLineStart as mr, numberProblem as hr, oneLine as gr, parseWarnings as _r, prepareJson as vr, probeTested as yr, railroadConfigDefaults as br, readPath as xr, readString as Sr, strayBlankExtra as Cr, stringValue as wr, textProbeMode as Tr, textStatements as Er, textValue as ei, treemapConfigDefaults as ti, unclosedLabel as ni, unquote as ri, unreadAccessibility as ii, withoutIndent as ai } from "./part03.js";
import { ANGLE_QUOTES as oi, ASCII_QUOTES as si, FONT_WEIGHT as ci, PX as li, USECASE_CONFLICT as ui, USECASE_DUPLICATE_ID as di, USECASE_INVALID_ELEMENT as fi, USECASE_INVALID_JSON as pi, USECASE_INVALID_METADATA as mi, USECASE_INVALID_NOTE as hi, USECASE_INVALID_RELATION as gi, USECASE_UNCLOSED_ACC_DESCR as _i, USECASE_UNCLOSED_BOUNDARY as vi, USECASE_UNCLOSED_JSON as yi, USECASE_UNCLOSED_MARKDOWN as bi, USECASE_UNCLOSED_STEREOTYPE as xi, USECASE_UNDECLARED_CLASS as Si, USECASE_UNRESOLVED as Ci, idsKey as wi, invalidSize as Ti, laidOutSize as Ei, layoutUsecase as ea, noteEdgeId as ta, nullRecord as na, pairwiseRule as ra, prepareUsecase as ia, relationText as aa, setIdOf as oa, slotOutline as sa, slotTint as ca, stereotypeText as la, usecaseConfigDefaults as ua, usecaseLabelSource as da, vennStyles as fa } from "./part04.js";
import { bodySourceView as pa, foldView as ma, parsePreamble as ha, quotedEntities as ga } from "./part05.js";
import { T as j, classDefParts as _a, displayText as va, isPlainNumber as ya, layoutTreemap as ba, lex as xa, markdownName as Sa, nameValue as Ca, numberValue as wa, splitStyles as Ta, treemapUseMaxWidth as Ea, v12StyleEntities as eo } from "./part06.js";
const to = xt(`%/@`), no = (e) => e.includes(`%`) || e.includes(`/`) || e.includes(`@`) ? to(e) : e;
function ro(e) {
	let t = [], n = [], r = /* @__PURE__ */ new Map();
	for (let i of e) {
		for (; n.length > 0 && (n[n.length - 1]?.indent ?? 0) >= i.indent;) n.pop();
		let e = n[n.length - 1], a = no(i.name), o = e ? `${e.path}/${a}` : a, s = r.get(o), c = s === void 0 ? 1 : s + 1;
		r.set(o, c);
		let l = c === 1 ? `node:${o}` : `node:${o}@${c}`;
		i.id = l, i.depth = n.length;
		let u = {
			type: i.type,
			name: i.name,
			depth: n.length,
			children: [],
			astId: l
		};
		i.markdown && (u.markdown = !0), i.type === `Leaf` && (u.value = i.value), i.classSelector !== void 0 && (u.classSelector = i.classSelector), (e ? e.node.children : t).push(u), i.type === `Section` && n.push({
			node: u,
			indent: i.indent,
			path: o
		});
	}
	return t;
}
function io(e) {
	for (let t of e.children) io(t);
	return Object.freeze(e.children), Object.freeze(e);
}
function ao(e, t) {
	if (e.length === 0) return [];
	let n = /* @__PURE__ */ new Map();
	for (let { node: t, styles: r, textStyles: i } of e) {
		let e = n.get(t.name);
		e || (e = {
			name: t.name,
			styles: [],
			textStyles: [],
			astId: t.id
		}, n.set(t.name, e)), e.styles.push(...r), e.textStyles.push(...i);
	}
	let r = [...n.values()];
	return t ? r.map((e) => (Object.freeze(e.styles), Object.freeze(e.textStyles), Object.freeze(e))) : r;
}
const oo = (e) => Number.isNaN(e) ? `not a number` : String(e);
function so(e, t) {
	let n;
	for (let t of e) t.type === `Leaf` && !ya(t.valueText) && (n ??= []).push(t);
	if (!n) return;
	let [r, ...i] = n;
	if (!r) return;
	let a = n.slice(0, 5).map((e) => `\`${e.valueText}\` (read as ${oo(e.value)})`);
	n.length > 5 && a.push(`${n.length - 5} more`);
	let o = i.map((e) => ({
		message: `\`${e.valueText}\` is read as ${oo(e.value)}`,
		range: e.valueRange
	}));
	t.warning(`TREEMAP_INVALID_VALUE`, `Some values are not plain numbers: ${a.join(`, `)}. Write digits, with \`.\` before the decimals and \`,\` only between groups of three; a value that is not a number takes no area.`, r.valueRange, o.length > 0 ? { related: o } : void 0);
}
function co(e, t, n = !0) {
	let r = ro(e.rows), i = n ? Object.freeze(r.map(io)) : r, a = ao(e.classDefs, n);
	so(e.rows, t);
	let o = e.title === `` ? e.frontMatterTitle || void 0 : e.title;
	return {
		roots: i,
		classes: n ? Object.freeze(a) : a,
		accTitle: e.accTitle,
		accDescr: e.accDescr,
		...o === void 0 ? {} : { title: o },
		...e.title !== `` && e.titleAstId !== void 0 ? { titleAstId: e.titleAstId } : {}
	};
}
const lo = [
	j.Title,
	j.AccTitle,
	j.AccDescr
], uo = [j.String, j.ClassDef], fo = [
	...lo,
	j.Indentation,
	j.String,
	j.ClassDef,
	D.EOF
], po = [...uo, ...lo], mo = [
	j.Indentation,
	j.Separator,
	j.Comma,
	j.StyleSeparator
], ho = [j.Separator, j.Comma], go = [j.Indentation, j.Number], _o = [j.StyleSeparator], vo = k(j.StyleSeparator, j.Separator, j.Comma, j.Indentation, j.String), yo = Er(j.Title, j.AccTitle, j.AccDescr), bo = Tr({
	texts: yo,
	accDescr: j.AccDescr,
	string: j.String,
	other(e, t, n, r, i) {
		if (t !== j.ClassDef) return;
		let a = e.charCodeAt(r - 1) === 59;
		return i > n + 8 && (i < r || !a) ? `classDef` : void 0;
	}
}), xo = {
	lex: xa,
	trivia: at,
	tokens: fr,
	probeFollows: vo,
	probeMode: bo
}, So = new xe([
	["`treemap`", [j.TreemapKeyword]],
	["a name in quotes (`\"Root\"`)", [j.String]],
	["`classDef`", [j.ClassDef]],
	["`title`, `accTitle:` or `accDescr`", lo],
	["`:` and a value", [j.Separator, j.Comma]],
	["a value such as `42` or `3.5`", [j.Number]],
	["`:::` and a class name", [j.StyleSeparator]],
	["a class name such as `important`", [j.Id]],
	[`the end of the text`, [D.EOF]]
]);
function Co(e, t = {}) {
	return new To(e, t, !1).parse();
}
function wo(e, t = {}) {
	return new To(e, t, !0).parseLean();
}
var To = class extends fn {
	opts;
	lean;
	from = 0;
	failedAt = 0;
	children = [];
	rows = [];
	rowSpans = [];
	classDefs = [];
	sameLine;
	texts = {
		title: ``,
		accTitle: ``,
		accDescr: ``
	};
	titleAstId;
	noHoles;
	constructor(e, t, n) {
		let r = t.preprocessed;
		super(e, r ?? w(e), !r, xo, n ? void 0 : t.probe), this.opts = t, this.lean = n, this.noHoles = this.view.holes.length === 0, this.sameLine = new pn(this.t, this.st.diagnostics, `TREEMAP_ROWS_ON_ONE_LINE`, `row`, (e) => this.found(e));
	}
	parse() {
		this.statement(() => this.header()), this.document();
		let e = this.model(!0);
		return this.foldSections(), this.finishModel(e, this.children, this.opts);
	}
	parseLean() {
		return this.statement(() => this.header()), this.document(), {
			lean: !0,
			model: this.model(!1),
			diagnostics: this.st.diagnostics.list
		};
	}
	startsLine(e = this.i) {
		return this.t.lineStart[e] === 1;
	}
	v12Text(e) {
		let { start: t, end: n } = this.range(e), { view: r } = this;
		return r.text.slice(Tt(r, t), Tt(r, n)).replace(/\r\n?/g, `
`);
	}
	found(e = this.i) {
		let t = this.kind(e);
		return t === j.Indentation ? `a blank` : bt(t, t === D.EOF ? `` : this.raw(e));
	}
	stop(e, t, n, r) {
		this.failedAt = this.i, gn(this.st.diagnostics, e, t, n, r ? { expected: r } : void 0);
	}
	fail(e, t) {
		let n = this.range(), r = this.kind();
		r === D.Error && this.badCharacters(n), r === j.Id && this.accessibilityName(n);
		let i = So.names(e), a = t ?? this.explain(e), o = tr(i, this.found(), a);
		this.stop(`UNEXPECTED`, o, n, i);
	}
	badCharacters(e) {
		let t = this.raw();
		if (t.startsWith(`"`) || t.startsWith(`'`)) {
			let n = t[0] ?? `"`;
			this.stop(`UNCLOSED_STRING`, `Unclosed name: the \`${n}\` has no closing \`${n}\`. Add \`${n}\` after the name.`, e, [`\`${n}\``]);
		}
		let n = er(t), r = ``, i = this.src.charAt(e.end);
		t === `-` && /[0-9.]/.test(i) ? r = `; a treemap has no negative values` : t.startsWith(`;`) ? r = "; `;` ends only a `classDef`: start a new line for each row" : t.startsWith(`{`) ? r = "; `{` opens only `accDescr { … }`" : t.charCodeAt(0) > 127 && this.kind(this.i - 1) === j.StyleSeparator && (r = "; a class name is ASCII letters, digits and `_`"), this.stop(`UNEXPECTED_CHARACTER`, `Unexpected character \`${n}\`${r}.`, e);
	}
	accessibilityName(e) {
		let t = this.raw();
		if (t !== `accDescr` && t !== `accTitle`) return;
		let n = this.i + 1;
		this.kind(n) === j.Indentation && n++, t === `accDescr` && this.kind(n) === D.Error && this.raw(n).startsWith(`{`) && this.stop(`UNCLOSED_ACC_DESCR`, "Unclosed accessible description: the `accDescr {` has no closing `}`. Write `accDescr { … }` or `accDescr: …`.", e), this.stop(`UNEXPECTED`, `Expected \`:\` after \`${t}\`; write it as \`${t}: …\`${t === `accDescr` ? " or `accDescr { … }`" : ``}.`, e, ["`:`"]);
	}
	explain(e) {
		let t = this.kind(), n = this.kind(this.i - 1), r = this.glued(this.i - 1);
		if (t === j.StyleSeparator && n === j.Indentation) return "`:::` and the class name go right after the name or the value, with no blank before them";
		if (t === j.Indentation && n === j.StyleSeparator) return "the class name goes right after `:::`, with no blank";
		if (t === j.Id && n === j.Number && r) return "a value is digits, with `.` before the decimals, and has no exponent or unit";
		if (t === j.Id && n === j.TreemapKeyword && r) return `\`${this.raw(this.i - 1)}${this.raw()}\` is not a diagram type: write \`treemap\` or \`treemap-beta\``;
		if (t === j.TreemapKeyword) return "a treemap has one `treemap` header, at its start";
		if (e.includes(j.String)) {
			if (t === j.Id) return `a name is written in quotes: \`"${this.raw()}"\``;
			if (t === j.Number) return "a value follows a name and `:`, such as `\"Apples\": 10`";
			if (t === j.Separator || t === j.Comma) return "a leaf is a name, `:` and a value, such as `\"Apples\": 10`";
		}
	}
	classDefName() {
		let e = this.i + 1;
		this.kind(e) === j.Indentation && !this.startsLine(e) && e++;
		let t = So.names([j.Id]);
		if (this.kind(e) !== D.EOF && !this.startsLine(e)) {
			let n = this.kind(e) === j.Id ? this.raw(e) : ``, r = n.length === 1 ? `class names need two characters or more, and \`${n}\` has one: rename the class` : "a class name is ASCII letters, digits and `_`, two characters or more";
			this.stop(`UNEXPECTED`, `Expected a class name after \`classDef\`, got ${this.found(e)}; ${r}.`, this.range(e), t);
		}
		let { src: n } = this, r = this.range(e - 1).end;
		for (; r < n.length && n[r] !== `
` && n[r] !== `\r`;) r++;
		let i = n.startsWith(`\r
`, r) ? 2 : Number(r < n.length);
		this.stop(`UNEXPECTED`, "Expected a class name after `classDef`, got the end of the line; `classDef` takes a class name of two characters or more, then its styles.", {
			start: r,
			end: r + i
		}, t);
	}
	glued(e) {
		return e >= 0 && (this.t.end[e] ?? 0) === (this.t.start[e + 1] ?? -1);
	}
	recover() {
		let { from: e } = this;
		this.probe?.freeze();
		let t = this.failedAt > e ? this.failedAt : e + 1, n = t - 1;
		n > e && this.kind(n) === j.Indentation && this.startsLine(n) && (t = n), this.i = mr(this.t, t), this.sameLine.reset();
	}
	statement(e) {
		this.from = this.i, super.statement(e);
	}
	header() {
		if (this.expect(j.TreemapKeyword, "a treemap starts with `treemap` or `treemap-beta`"), this.lean) return;
		let e = this.range(this.i - 1);
		this.st.statement(`header`, e), this.children.push({
			id: `treemap`,
			type: `Header`,
			range: e
		});
	}
	document() {
		for (;;) {
			this.probe && this.tested(fo);
			let e = this.kind();
			if (e === D.EOF) return;
			this.statement(() => {
				e === j.Title || e === j.AccTitle || e === j.AccDescr ? this.text(e) : this.row();
			});
		}
	}
	text(e) {
		let t = this.i++, { type: n, word: r } = yo[e] ?? mn, i = this.texts[r] = ei(n, this.raw(t)), a = this.id(r);
		if (n === `Title` && (this.titleAstId = a), !this.lean) {
			let e = ai(this.src, this.range(t));
			this.children.push({
				id: a,
				type: n,
				range: e,
				text: i
			}), this.st.statement(r, e);
		}
		this.sameLine.reset();
	}
	indentWidth(e) {
		return this.noHoles ? this.t.end[e] - this.t.start[e] : this.raw(e).length;
	}
	row() {
		let e = 0, t = this.kind() === j.Indentation ? this.i : -1;
		t >= 0 && (e = this.indentWidth(t), this.i++, this.tested(po));
		let n = this.kind();
		n !== j.String && n !== j.ClassDef && (t >= 0 && this.startsLine() && this.strayBlank(t), n === j.Id && this.raw() === `classDef` && this.classDefName(), this.fail(uo)), this.lineWarnings(t, this.i), n === j.ClassDef ? this.classDef() : this.item(e), this.sameLine.markItem();
	}
	strayBlank(e) {
		let t = this.range(e), n = this.src.charCodeAt(t.end) === 37, r = this.startsLine(e), i = `there is a blank at the end of the line`;
		r ? i = `this line holds only blanks` : n && (i = "there is a blank before the `%%` comment");
		let a = this.kind() === D.EOF, o = a ? `and no row follows it` : `and ${this.kind() === j.Indentation ? `the next row has an indent of its own` : `${this.found()} is not a row`}`;
		this.failedAt = this.i, gn(this.st.diagnostics, `STRAY_BLANK`, `Unexpected blank: ${i}, which a treemap reads as the indent of the next row, ${o}. Remove ${r ? `the blanks` : `it`}.`, t, Cr(So.names(uo), a, `row`, this.range()));
	}
	lineWarnings(e, t) {
		if (this.sameLine.check(e, t), e >= 0 && !this.startsLine(e) && this.startsLine(t)) {
			let n = this.range(e), r = this.src.charCodeAt(n.end) === 37 ? "the blank before the `%%` comment" : `the blank at the end of the line`;
			this.st.diagnostics.warning(`TREEMAP_TRAILING_BLANK`, `This row is indented by ${r}: a treemap reads the blanks before a name as its indent, wherever they are. Remove the blank.`, n, { related: [{
				message: `the row it indents`,
				range: this.range(t)
			}] });
		}
	}
	item(e) {
		let t = this.i++, n = this.range(t), r = this.raw(t), i = Ca(r), a = this.i;
		this.tested(mo), this.kind(a) === j.Indentation && this.tested(ho, ++a);
		let o = this.kind(a) === j.Separator || this.kind(a) === j.Comma, s = o ? this.readLeaf(a, i, n, e) : {
			id: ``,
			type: `Section`,
			range: {
				start: n.start,
				end: n.end
			},
			name: i,
			nameRange: n,
			indent: e,
			depth: 0
		};
		Sa(r) && (s.markdown = !0), this.readClassSelector(s), this.recordRow(s, o, i, n);
	}
	readLeaf(e, t, n, r) {
		this.i = e + 1, this.tested(go), this.kind() === j.Indentation && this.i++;
		let i = this.expect(j.Number, this.valueHint()), a = this.raw(i), o = this.range(i);
		return {
			id: ``,
			type: `Leaf`,
			range: {
				start: n.start,
				end: o.end
			},
			name: t,
			nameRange: n,
			indent: r,
			depth: 0,
			value: wa(a),
			valueText: a,
			valueRange: o
		};
	}
	readClassSelector(e) {
		if (this.tested(_o), this.kind() !== j.StyleSeparator) return;
		this.i++;
		let t = this.expect(j.Id), n = this.range(t);
		e.classSelector = this.raw(t), e.classRange = n, e.range.end = n.end, this.lean || this.st.symbol(e.classSelector, `class`, n, `ref`);
	}
	recordRow(e, t, n, r) {
		this.rows.push(e), c(this.st.diagnostics, `maxNodes`, this.rows.length, this.opts.maxNodes, `sections and leaves`, e.range), this.lean || (this.children.push(e), this.rowSpans.push(this.st.statement(t ? `leaf` : `section`, { ...e.range })), this.st.symbol(n, `node`, r, `def`));
	}
	valueHint() {
		let e = this.kind();
		if (e !== D.Error || this.raw() !== `-`) {
			if (e === j.String || e === D.EOF || this.startsLine()) return "a leaf has a value after its `:` or `,`, such as `\"Apples\": 10`";
			if (e === j.Id) return "a value is digits, such as `42` or `3.5`";
		}
	}
	classDef() {
		let e = this.i++, t = this.range(e), n = this.v12Text(e), r = _a(n), i = this.classNameRange(t.start, r.name.length), a = this.id(`classDef:${r.name}`), o = {
			id: a,
			type: `ClassDef`,
			range: t,
			name: r.name,
			nameRange: i
		};
		r.styleText !== void 0 && (o.styleText = eo(r.styleText)), this.classDefs.push({
			node: o,
			...Ta(r.styleText ?? ``)
		}), this.lean || (this.children.push(o), this.st.statement(`classDef`, t), this.st.symbol(r.name, `class`, i, a.includes(`@`) ? `ref` : `def`));
		let s = n.slice(r.nameAt + r.name.length, r.stylesAt ?? 0);
		if (r.styleText !== void 0 && /[\n\r]/.test(s)) {
			let e = er(o.styleText ?? ``);
			this.st.diagnostics.warning(`TREEMAP_CLASSDEF_NEXT_LINE`, `\`classDef ${r.name}\` has no styles on its line, so it takes the next line (\`${e}\`) as its styles. Write the styles after the class name, on its line.`, t);
		}
	}
	classNameRange(e, t) {
		let { src: n } = this, r = e + 8;
		for (;;) if (y(n.charCodeAt(r))) r++;
		else if (n.startsWith(`%%`, r)) for (; r < n.length && n[r] !== `
` && n[r] !== `\r`;) r++;
		else break;
		return {
			start: r,
			end: r + t
		};
	}
	foldSections() {
		let e = [], t = 0;
		this.rows.forEach((n, r) => {
			for (; (e[e.length - 1]?.indent ?? -1) >= n.indent;) {
				let n = e.pop();
				n && (n.span.range.end = t);
			}
			let i = this.rowSpans[r];
			i && n.type === `Section` && e.push({
				indent: n.indent,
				span: i
			}), t = n.range.end;
		});
		for (let n of e) n.span.range.end = t;
		let { statements: n } = this.st, r = n.splice(0), i = [];
		for (let e of r) {
			for (; i.length > 0 && e.range.start >= (i[i.length - 1]?.range.end ?? 0);) i.pop();
			let t = i[i.length - 1];
			t ? (t.children ??= []).push(e) : n.push(e), e.kind === `section` && i.push(e);
		}
	}
	model(e) {
		let { diagnostics: t } = this.st, n = co({
			rows: this.rows,
			classDefs: this.classDefs,
			title: this.texts.title,
			titleAstId: this.titleAstId,
			accTitle: this.texts.accTitle,
			accDescr: this.texts.accDescr,
			frontMatterTitle: this.pre.frontMatter?.title
		}, t, e);
		s(this.st.diagnostics, this.rows, this.opts.maxDepth), t.list.length > 1 && t.list.sort((e, t) => e.range.start - t.range.start);
		let r = t.list.length > 0 ? t.list.filter((e) => e.severity === `warning`) : [];
		return e ? Object.freeze({
			...n,
			warnings: Object.freeze(r)
		}) : {
			...n,
			warnings: r
		};
	}
};
function Eo(e, t = w(e)) {
	return e.startsWith(`treemap`, l(e, t));
}
const es = [], ts = o(`transparent`), ns = `currentColor`, rs = (e) => e === 1 ? void 0 : e;
function is(e, t, n, r = /* @__PURE__ */ new Map()) {
	for (let { fill: i } of t) i > 0 && !r.has(i) && r.set(i, e.color(`${n}${i - 1}`));
	return r;
}
const as = (e) => (t) => t === 0 ? ts : e.get(t) ?? ns;
function os(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of t) (r.label || r.valueText) && !n.has(r.fill) && n.set(r.fill, r.fill === 0 ? e.color(`treemapLeafLabelColor`) : e.color(`cScaleLeafLabel${r.fill - 1}`));
	return n;
}
function ss(e, t) {
	let n = e.value(`treemapTinted`) === `true`, r = is(e, t.sections, `cScalePeer`), i = n ? void 0 : function(e) {
		let t = e.palette(`cScale`), n = t.length < 12 ? Array.from({ length: 12 }, (n, r) => t[r] ?? o(e.value(`cScale${r}`)) ?? ns) : t;
		return (e) => e === 0 ? ts : n[e - 1] ?? ns;
	}(e), a = i ? {
		fill: i,
		leafFill: i,
		leafStroke: i
	} : {
		fill: as(is(e, t.sections, `treemapSectionFill`)),
		leafFill: as(is(e, t.leaves, `treemapLeafFill`)),
		leafStroke: as(is(e, t.leaves, `cScalePeer`, r))
	}, s = n ? void 0 : e.palette(`cScaleLabel`), c = n && t.sections.some((e) => e.label !== void 0 || e.valueText !== void 0) ? e.color(`treemapSectionLabelColor`) : void 0, l = os(e, t.leaves);
	return {
		...a,
		peer: as(r),
		strokes: t.strokes,
		sectionFillOpacity: rs(e.number(`treemapSectionFillOpacity`)),
		sectionStrokeOpacity: rs(e.number(`treemapSectionStrokeOpacity`)),
		leafFillOpacity: rs(e.number(`treemapLeafFillOpacity`)),
		label: (e) => c ?? s?.[e] ?? ns,
		leafLabel: (e) => l.get(e) ?? ns,
		title: t.title ? e.color(`treemapTitleColor`) : ns
	};
}
const cs = Object.freeze({}), ls = Object.freeze({
	shape: cs,
	text: cs,
	hasShape: !1,
	hasText: !1,
	fontWeight: void 0,
	fontStyle: void 0
});
function us(e, t, n, r) {
	let i = ss(n.theme, t), a = fs(e, n);
	if (function(e, t, n, r) {
		let { theme: i, config: a } = n, o = i.font();
		en(r, n, {
			name: `treemap`,
			viewBox: t.bounds,
			maxWidth: Ea(a.treemap),
			title: e.accTitle,
			desc: e.accDescr,
			attrs: { "font-family": o }
		});
	}(e, t, n, r), t.title) {
		let n = e.titleAstId;
		ps(r, t.title, {
			class: `treemapTitle`,
			"data-id": n,
			"data-ast": n,
			fill: i.title
		});
	}
	if (t.sections.length + t.leaves.length > 0) {
		r.open(`g`, { class: `treemapContainer` });
		for (let e of t.sections) gs(e, i, a(e.node.classSelector), r);
		for (let e of t.leaves) vs(e, i, a(e.node.classSelector), r);
		r.close();
	}
	r.close();
}
function ds(e, t) {
	if (e.length === 0) return ls;
	let n = me(e, t.warn), { opacity: r, "font-size": i, ...a } = n.text, o = a;
	return {
		shape: n.shape,
		text: o,
		hasShape: Object.keys(n.shape).length > 0,
		hasText: Object.keys(o).length > 0,
		fontWeight: n.text[`font-weight`],
		fontStyle: n.text[`font-style`]
	};
}
function fs(e, t) {
	if (e.classes.length === 0) return () => ls;
	let n = /* @__PURE__ */ new Map();
	return (r) => {
		if (r === void 0) return ls;
		let i = n.get(r);
		return i === void 0 && (i = ds(function(e, t) {
			return t === void 0 || e.classes.length === 0 ? es : e.classes.find((e) => e.name === t)?.styles ?? es;
		}(e, r), t), n.set(r, i)), i;
	};
}
function ps(e, t, n) {
	if (t.block) {
		let { box: r } = t;
		e.label(t.block, r.x + r.width / 2, r.y + r.height / 2, {
			...n,
			"font-size": t.font.size
		});
	} else e.open(`text`, {
		...n,
		x: t.x,
		y: t.y,
		"text-anchor": t.anchor,
		"dominant-baseline": t.baseline,
		"font-size": t.font.size
	}), e.text(t.text), e.close();
}
function ms(e, t, n, r, i) {
	e.open(`text`, {
		class: i ? `treemapSectionLabel` : `treemapSectionValue`,
		"data-id": n,
		fill: r,
		"font-weight": i ? `bold` : void 0,
		"font-style": i ? void 0 : `italic`,
		x: t.x,
		y: t.y,
		"text-anchor": t.anchor,
		"dominant-baseline": t.baseline,
		"font-size": t.font.size
	}), e.text(t.text), e.close();
}
function hs(e, t, n, r, i) {
	e.label && (!r.hasText && !e.label.block ? ms(i, e.label, t, n, !0) : ps(i, e.label, {
		class: `treemapSectionLabel`,
		"data-id": t,
		fill: n,
		...r.text,
		"font-weight": r.fontWeight ?? `bold`
	})), e.valueText && (!r.hasText && !e.valueText.block ? ms(i, e.valueText, t, n, !1) : ps(i, e.valueText, {
		class: `treemapSectionValue`,
		"data-id": t,
		fill: n,
		...r.text,
		"font-style": r.fontStyle ?? `italic`
	}));
}
function gs(e, t, n, r) {
	let i = e.node.astId, { header: a, box: o } = e;
	r.open(`g`, {
		class: `treemapSection`,
		"data-id": i,
		"data-ast": i
	}), r.leaf(`rect`, {
		class: `treemapSectionHeader`,
		"data-id": i,
		x: a.x,
		y: a.y,
		width: a.width,
		height: a.height,
		fill: `none`,
		"fill-opacity": hn.headerFillOpacity,
		"stroke-width": hn.headerStroke
	});
	let s = {
		class: `treemapSection section${e.index}`,
		"data-id": i,
		x: o.x,
		y: o.y,
		width: o.width,
		height: o.height,
		fill: t.fill(e.fill),
		"fill-opacity": t.sectionFillOpacity,
		stroke: t.peer(e.fill),
		"stroke-width": t.strokes.section,
		"stroke-opacity": t.sectionStrokeOpacity
	};
	r.leaf(`rect`, n.hasShape ? {
		...s,
		...n.shape
	} : s), (e.label || e.valueText) && hs(e, i, t.label(e.labelColor), n, r), r.close();
}
function _s(e, t, n, r, i, a) {
	!i.hasText && !e.block ? function(e, t, n, r, i) {
		e.open(`text`, {
			class: n,
			"data-id": r,
			fill: i,
			x: t.x,
			y: t.y,
			"text-anchor": t.anchor,
			"dominant-baseline": t.baseline,
			"font-size": t.font.size
		}), e.text(t.text), e.close();
	}(a, e, t, n, r) : ps(a, e, {
		class: t,
		"data-id": n,
		fill: r,
		...i.text
	});
}
function vs(e, t, n, r) {
	let i = e.node.astId, a = e.node.classSelector, { box: o } = e;
	r.open(`g`, {
		class: `treemapNode treemapLeafGroup leaf${e.index}${a ? ` ${a}` : ``}`,
		"data-id": i,
		"data-ast": i
	});
	let s = {
		class: `treemapLeaf`,
		"data-id": i,
		x: o.x,
		y: o.y,
		width: o.width,
		height: o.height,
		fill: t.leafFill(e.fill),
		"fill-opacity": t.leafFillOpacity,
		stroke: t.leafStroke(e.fill),
		"stroke-width": t.strokes.leaf
	};
	if (r.leaf(`rect`, n.hasShape ? {
		...s,
		...n.shape
	} : s), e.label || e.valueText) {
		let a = t.leafLabel(e.fill);
		e.label && _s(e.label, `treemapLabel`, i, a, n, r), e.valueText && _s(e.valueText, `treemapValue`, i, a, n, r);
	}
	r.close();
}
const ys = function(e) {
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
}(`cScalePeer0 tmp0 color - cScalePeer1 tmp1 color - cScalePeer2 tmp2 color - cScalePeer3 tmp3 color - cScalePeer4 tmp4 color - cScalePeer5 tmp5 color - cScalePeer6 tmp6 color - cScalePeer7 tmp7 color - cScalePeer8 tmp8 color - cScalePeer9 tmp9 color - cScalePeer10 tmp10 color - cScalePeer11 tmp11 color - cScaleLeafLabel0 tmi0 color - cScaleLeafLabel1 tmi1 color - cScaleLeafLabel2 tmi2 color - cScaleLeafLabel3 tmi3 color - cScaleLeafLabel4 tmi4 color - cScaleLeafLabel5 tmi5 color - cScaleLeafLabel6 tmi6 color - cScaleLeafLabel7 tmi7 color - cScaleLeafLabel8 tmi8 color - cScaleLeafLabel9 tmi9 color - cScaleLeafLabel10 tmi10 color - cScaleLeafLabel11 tmi11 color - treemapTitleColor tmc color titleColor treemapTitleFontSize tms length titleFontSize treemapLeafLabelColor tml color leafLabelColor treemapTinted tmt flag - treemapSectionLabelColor tmsl color - treemapSectionStrokeWidth tmsw length - treemapLeafStrokeWidth tmlw length - treemapSectionFillOpacity tmso opacity - treemapSectionStrokeOpacity tmsp opacity - treemapLeafFillOpacity tmlo opacity - treemapSectionFill0 tmf0 color - treemapSectionFill1 tmf1 color - treemapSectionFill2 tmf2 color - treemapSectionFill3 tmf3 color - treemapSectionFill4 tmf4 color - treemapSectionFill5 tmf5 color - treemapSectionFill6 tmf6 color - treemapSectionFill7 tmf7 color - treemapSectionFill8 tmf8 color - treemapSectionFill9 tmf9 color - treemapSectionFill10 tmf10 color - treemapSectionFill11 tmf11 color - treemapLeafFill0 tme0 color - treemapLeafFill1 tme1 color - treemapLeafFill2 tme2 color - treemapLeafFill3 tme3 color - treemapLeafFill4 tme4 color - treemapLeafFill5 tme5 color - treemapLeafFill6 tme6 color - treemapLeafFill7 tme7 color - treemapLeafFill8 tme8 color - treemapLeafFill9 tme9 color - treemapLeafFill10 tme10 color - treemapLeafFill11 tme11 color -`), bs = (e, t) => Object.fromEntries(Array.from({ length: 12 }, (n, r) => [`${e}${r}`, t(r)])), xs = (e) => bs(`cScalePeer`, (t) => `${e}(cScale${t}, 10%)`), Ss = Math.round((1 - (1 - hn.sectionFillOpacity) * (1 - hn.leafFillOpacity)) * 100), Cs = () => bs(`cScaleLeafLabel`, (e) => {
	let t = `mix(background, cScale${e}, ${Ss}%)`;
	return `ifSet(treemapLeafLabelColor, contrast(${t}, scaleLabelColor, contrast(${t}, #000000, #ffffff)))`;
}), ws = { tokens: {
	treemapTitleFontSize: 14,
	treemapTinted: !1,
	treemapSectionStrokeWidth: hn.sectionStroke,
	treemapLeafStrokeWidth: hn.leafStroke,
	treemapSectionFillOpacity: hn.sectionFillOpacity,
	treemapSectionStrokeOpacity: hn.sectionStrokeOpacity,
	treemapLeafFillOpacity: hn.leafFillOpacity
} }, Ts = (e) => bs(`treemapLeafFill`, (t) => `mix(background, ifSet(cScale${t}, ${sa(t)}), ${e}%)`), Es = `ifSet(scaleLabelColor, textColor)`, ec = {
	fallback: `redux`,
	tokens: {
		treemapTinted: !0,
		treemapSectionStrokeWidth: 1.5,
		treemapLeafStrokeWidth: 1.5,
		treemapSectionFillOpacity: 1,
		treemapSectionStrokeOpacity: 1,
		treemapLeafFillOpacity: 1
	},
	rules: {
		...bs(`cScalePeer`, (e) => `ifSet(cScale${e}, ${sa(e)})`),
		...bs(`treemapSectionFill`, (e) => `ifSet(cScale${e}, ${ca(e, 12)})`),
		...Ts(26),
		treemapLeafLabelColor: Es,
		treemapSectionLabelColor: Es,
		...bs(`cScaleLeafLabel`, () => `treemapLeafLabelColor`)
	},
	dark: { rules: Ts(34) }
}, tc = {
	section: `treemap`,
	vars: ys,
	rules: {
		light: {
			...xs(`darkenHsl`),
			treemapTitleColor: `titleColor`,
			treemapLeafLabelColor: `scaleLabelColor`,
			...Cs(),
			...bs(`treemapSectionFill`, (e) => `cScale${e}`),
			...bs(`treemapLeafFill`, (e) => `cScale${e}`),
			treemapSectionLabelColor: `scaleLabelColor`
		},
		dark: xs(`lightenHsl`)
	},
	families: {
		classic: ws,
		redux: ws,
		indigo: ec,
		neo: { fallback: `redux` }
	}
}, nc = {
	id: `treemap`,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	configDefaults: ti,
	detector: (e) => Eo(e),
	parse: (e, t) => {
		let { maxNodes: n, maxDepth: r } = t.limits ?? ae(t.config), i = {
			preprocessed: t.preprocessed,
			maxNodes: n,
			maxDepth: r
		};
		return t.lean ? wo(e, i) : Co(e, i);
	},
	layout: (e, t) => ba(e, t),
	render: (e, t, n, r) => us(e, t, n, r),
	theme: tc
};
var rc = e({
	default: () => nc,
	treemap: () => nc
});
const M = {
	Header: 16,
	Title: 17,
	AccTitle: 18,
	AccDescr: 19,
	Id: 20,
	String: 21,
	Equals: 22,
	Semi: 23,
	LParen: 24,
	RParen: 25,
	Comma: 26,
	KwNonterminal: 27,
	KwZeroOrMore: 28,
	KwOneOrMore: 29,
	KwSequence: 30,
	KwOptional: 31,
	KwTerminal: 32,
	KwSpecial: 33,
	KwChoice: 34,
	Define: 35,
	Pipe: 36,
	LBracket: 37,
	RBracket: 38,
	LBrace: 39,
	RBrace: 40,
	Question: 41,
	Star: 42,
	Plus: 43,
	Minus: 44,
	Special: 45,
	Slash: 46,
	NumVal: 47,
	Repeat: 48,
	ExactRepeat: 49,
	Arrow: 50,
	Amp: 51,
	Bang: 52,
	Dot: 53,
	Yaml: 54,
	BlockComment: 55,
	IsoComment: 56,
	SemiComment: 57,
	HashComment: 58
}, ic = k(D.Comment, D.Directive, D.Space, M.Yaml, M.BlockComment, M.IsoComment, M.SemiComment, M.HashComment);
M.Header, M.KwNonterminal, M.KwZeroOrMore, M.KwOneOrMore, M.KwSequence, M.KwOptional, M.KwTerminal, M.KwSpecial, M.KwChoice, M.Equals, M.Semi, M.LParen, M.Comma, M.RParen, M.Title, M.AccTitle, M.AccDescr, M.Id, M.String, M.Yaml, M.BlockComment, M.Header, M.Define, M.Equals, M.Semi, M.Pipe, M.Comma, M.IsoComment, M.LParen, M.RParen, M.LBracket, M.RBracket, M.LBrace, M.RBrace, M.Special, M.Question, M.Star, M.Plus, M.Yaml, M.Minus, M.Title, M.AccTitle, M.AccDescr, M.Id, M.String, M.BlockComment, M.Header, M.Equals, M.SemiComment, M.Semi, M.Slash, M.LParen, M.RParen, M.LBracket, M.RBracket, M.Title, M.AccTitle, M.AccDescr, M.Id, M.String, M.NumVal, M.Repeat, M.ExactRepeat, M.Yaml, M.Header, M.Arrow, M.Semi, M.Slash, M.Amp, M.Bang, M.Question, M.Star, M.Plus, M.LParen, M.RParen, M.Dot, M.Title, M.AccTitle, M.AccDescr, M.Id, M.String, M.Yaml, M.HashComment;
const ac = {
	accDescr: M.AccDescr,
	accTitle: M.AccTitle,
	title: M.Title,
	string: M.String,
	yaml: M.Yaml,
	trivia: ic,
	charsPerToken: 4
}, oc = (e) => e === 32 || e === 9 || e === 10 || e === 13, sc = (e) => _(e) || e === 95, cc = (e) => x(e) || e === 45;
var lc = class extends dn {
	commentFails = [1 / 0, 1 / 0];
	constructor(e, t, n) {
		super(e, t, {
			...n,
			text: uc(n.text)
		}, ac);
	}
	header(e, t) {
		let n = this.headerWord(`${e}-beta`, t);
		return n >= 0 ? n : this.seenToken ? -1 : this.headerWord(e, t);
	}
	headerWord(e, t) {
		if (!this.text.startsWith(e, t)) return -1;
		let n = t + e.length, r = this.text.charCodeAt(n);
		return n >= this.n || y(r) || r === 37 && this.isPercent(n + 1) ? this.match(M.Header, n) : -1;
	}
	idEnd(e) {
		let t = e + 1;
		for (; t < this.n && cc(this.text.charCodeAt(t));) t++;
		return t;
	}
	static isQuote(e) {
		return e === 34 || e === 39;
	}
	hidden(e, t, n) {
		if (oc(t)) {
			let t = e + 1;
			for (; t < this.n && oc(this.text.charCodeAt(t));) t++;
			return this.match(-1, t);
		}
		if (n && t === 45) {
			let t = this.yaml(e);
			if (t >= 0) return t;
		}
		if (t === 37 && this.isPercent(e + 1)) {
			let t = this.directive(e);
			return t >= 0 ? t : this.match(D.Comment, this.lineEnd(e + 2));
		}
		return -1;
	}
	comment(e, t, n) {
		let { text: r } = this;
		if (r.charCodeAt(e) !== t || r.charCodeAt(e + 1) !== 42) return -1;
		let i = t === 47 ? 0 : 1, a = e + 2;
		if (a >= (this.commentFails[i] ?? 1 / 0)) return -1;
		let o = r.indexOf(t === 47 ? `*/` : `*)`, a);
		return o >= 0 ? this.match(n, o + 2) : (this.commentFails[i] = a, -1);
	}
	isPercent(e) {
		return this.text.charCodeAt(e) === 37;
	}
};
function uc(e) {
	return e.includes(`#`) ? e.replace(/#(\w+);/g, (e, t) => `ﬂ${t}¶`) : e;
}
const dc = {
	61: M.Equals,
	47: M.Slash,
	40: M.LParen,
	41: M.RParen,
	91: M.LBracket,
	93: M.RBracket
}, fc = (e) => _(e) || g(e) || e === 45, pc = (e) => {
	let t = e | 32;
	return t === 120 || t === 100 || t === 98;
};
var mc = class extends lc {
	scan(e, t = this.text.charCodeAt(e)) {
		if (_(t)) {
			let t = this.header(`railroad-abnf`, e);
			if (t >= 0) return t;
		}
		if (t === 59) {
			let t = this.lineEnd(e + 1);
			return t > e + 1 ? this.match(M.SemiComment, t) : this.match(M.Semi, e + 1);
		}
		let n = dc[t];
		if (n !== void 0) return this.match(n, e + 1);
		if (_(t)) {
			let t = this.accessibility(e);
			if (t >= 0) return t;
			let n = e + 1;
			for (; n < this.n && fc(this.text.charCodeAt(n));) n++;
			return this.match(M.Id, n);
		}
		if (t === 34) {
			let t = this.text.indexOf(`"`, e + 1);
			if (t >= 0) return this.match(M.String, t + 1);
		}
		if (t === 37) {
			let t = this.numVal(e);
			if (t >= 0) return t;
		}
		return g(t) || t === 42 ? this.repeat(e) : this.hidden(e, t, !0);
	}
	numVal(e) {
		let { text: t } = this;
		if (!pc(t.charCodeAt(e + 1))) return -1;
		let n = this.hex(e + 2);
		if (n === e + 2) return -1;
		for (;;) {
			let e = t.charCodeAt(n);
			if (e !== 45 && e !== 46) break;
			let r = this.hex(n + 1);
			if (r === n + 1) break;
			n = r;
		}
		return this.match(M.NumVal, n);
	}
	hex(e) {
		let t = e;
		for (; t < this.n && St(this.text.charCodeAt(t));) t++;
		return t;
	}
	repeat(e) {
		let { text: t, n } = this, r = e;
		for (; r < n && g(t.charCodeAt(r));) r++;
		if (t.charCodeAt(r) !== 42) return this.match(M.ExactRepeat, r);
		for (r++; r < n && g(t.charCodeAt(r));) r++;
		return this.match(M.Repeat, r);
	}
};
const hc = {
	61: M.Equals,
	59: M.Semi,
	124: M.Pipe,
	44: M.Comma,
	41: M.RParen,
	91: M.LBracket,
	93: M.RBracket,
	123: M.LBrace,
	125: M.RBrace,
	42: M.Star,
	43: M.Plus
};
var gc = class extends lc {
	scan(e, t = this.text.charCodeAt(e)) {
		if (sc(t)) {
			let t = this.header(`railroad-ebnf`, e);
			if (t >= 0) return t;
		}
		if (t === 58 && this.text.startsWith(`::=`, e)) return this.match(M.Define, e + 3);
		if (t === 40) {
			let t = this.comment(e, 40, M.IsoComment);
			return t >= 0 ? t : this.match(M.LParen, e + 1);
		}
		if (t === 63) {
			let t = this.special(e);
			return t >= 0 ? t : this.match(M.Question, e + 1);
		}
		if (t === 45) {
			let t = this.yaml(e);
			return t >= 0 ? t : this.match(M.Minus, e + 1);
		}
		let n = hc[t];
		if (n !== void 0) return this.match(n, e + 1);
		if (sc(t)) {
			let t = this.accessibility(e);
			return t >= 0 ? t : this.match(M.Id, this.idEnd(e));
		}
		if (lc.isQuote(t)) {
			let n = this.string(e, t);
			if (n >= 0) return n;
		}
		let r = this.hidden(e, t, !1);
		return r >= 0 ? r : this.comment(e, 47, M.BlockComment);
	}
	special(e) {
		let { text: t, n } = this, r = !1;
		for (let i = e + 1; i < n; i++) {
			let e = t.charCodeAt(i);
			if (e === 59) return -1;
			if (e === 63) return r ? this.match(M.Special, i + 1) : -1;
			!r && !y(e) && (r = !0);
		}
		return -1;
	}
};
const _c = [
	[`nonterminal`, M.KwNonterminal],
	[`zeroOrMore`, M.KwZeroOrMore],
	[`oneOrMore`, M.KwOneOrMore],
	[`sequence`, M.KwSequence],
	[`optional`, M.KwOptional],
	[`terminal`, M.KwTerminal],
	[`special`, M.KwSpecial],
	[`choice`, M.KwChoice]
];
var vc = class extends lc {
	scan(e, t = this.text.charCodeAt(e)) {
		if (sc(t)) {
			let t = this.header(`railroad`, e);
			if (t >= 0) return t;
			for (let [t, n] of _c) {
				if (!this.text.startsWith(t, e)) continue;
				let r = this.idEnd(e);
				return r > e + t.length ? this.match(M.Id, r) : this.match(n, e + t.length);
			}
		}
		if (t === 61) return this.match(M.Equals, e + 1);
		if (t === 59) return this.match(M.Semi, e + 1);
		if (t === 40) return this.match(M.LParen, e + 1);
		if (t === 44) return this.match(M.Comma, e + 1);
		if (t === 41) return this.match(M.RParen, e + 1);
		if (sc(t)) {
			let t = this.accessibility(e);
			return t >= 0 ? t : this.match(M.Id, this.idEnd(e));
		}
		if (lc.isQuote(t)) {
			let n = this.string(e, t);
			if (n >= 0) return n;
		}
		let n = this.hidden(e, t, !0);
		return n >= 0 ? n : this.comment(e, 47, M.BlockComment);
	}
};
const yc = {
	59: M.Semi,
	47: M.Slash,
	38: M.Amp,
	33: M.Bang,
	63: M.Question,
	42: M.Star,
	43: M.Plus,
	40: M.LParen,
	41: M.RParen,
	46: M.Dot
};
var bc = class extends lc {
	scan(e, t = this.text.charCodeAt(e)) {
		if (sc(t)) {
			let t = this.header(`railroad-peg`, e);
			if (t >= 0) return t;
		}
		if (t === 60 && this.text.charCodeAt(e + 1) === 45) return this.match(M.Arrow, e + 2);
		let n = yc[t];
		if (n !== void 0) return this.match(n, e + 1);
		if (sc(t)) {
			let t = this.accessibility(e);
			return t >= 0 ? t : this.match(M.Id, this.idEnd(e));
		}
		if (lc.isQuote(t)) {
			let n = this.string(e, t);
			if (n >= 0) return n;
		}
		let r = this.hidden(e, t, !0);
		return r >= 0 ? r : t === 35 ? this.match(M.HashComment, this.lineEnd(e + 1)) : -1;
	}
};
const xc = {
	railroad: function(e, t, n) {
		return new vc(e, t, n).run();
	},
	railroadEbnf: function(e, t, n) {
		return new gc(e, t, n).run();
	},
	railroadAbnf: function(e, t, n) {
		return new mc(e, t, n).run();
	},
	railroadPeg: function(e, t, n) {
		return new bc(e, t, n).run();
	}
}, Sc = {
	n: `
`,
	r: `\r`,
	t: `	`
};
function Cc(e, t) {
	return e === `railroadAbnf` ? t.slice(1, -1) : function(e) {
		return ri(e, Sc, !0);
	}(t);
}
function wc(e) {
	return e.slice(1, -1).trim();
}
function Tc(e, t) {
	let n = gr(t.slice(t.indexOf(`title`) + 5));
	return function(e) {
		let t = e[0];
		return (t === `"` || t === `'`) && e.endsWith(t);
	}(n) ? Cc(e, n) : n;
}
function Ec(e) {
	let t = e.indexOf(`*`);
	if (t < 0) {
		let t = Number.parseInt(e, 10);
		return {
			min: t,
			max: t
		};
	}
	let n = e.slice(0, t), r = e.slice(t + 1);
	return {
		min: n ? Number.parseInt(n, 10) : 0,
		max: r ? Number.parseInt(r, 10) : 1 / 0
	};
}
const el = [
	[`railroad`, `railroad`],
	[`railroadEbnf`, `railroad-ebnf`],
	[`railroadAbnf`, `railroad-abnf`],
	[`railroadPeg`, `railroad-peg`]
], tl = /[\w-]/;
function nl(e, t) {
	for (let n = 0; n < t.length; n++) {
		let r = e.charCodeAt(n), i = t.charCodeAt(n);
		if (r !== i && !(i >= 97 && i <= 122 && r === i - 32)) return !1;
	}
	return !0;
}
function rl(e, t) {
	return nl(e, `${t}-beta`) ? !0 : nl(e, t) && !tl.test(e.charAt(t.length)) && !(t === `railroad` && e.startsWith(`%%{`, t.length));
}
function il(e, t = w(e)) {
	let n = u(e, l(e, t), t);
	for (let [e, t] of el) if (n((e) => rl(e, t))) return e;
}
function al(e, t) {
	return {
		...ol(`special`, e, t),
		literal: !0
	};
}
function ol(e, t, n) {
	return {
		type: e,
		range: n,
		text: t,
		min: 0,
		max: 0,
		children: [],
		height: 1
	};
}
const sl = (e) => 1 + e.reduce((e, t) => Math.max(e, t.height), 0), cl = (e) => ({
	start: e[0]?.range.start ?? 0,
	end: e[e.length - 1]?.range.end ?? 0
});
function ll(e, t = cl(e)) {
	return e.length === 1 && e[0] ? e[0] : {
		type: `sequence`,
		range: t,
		text: ``,
		min: 0,
		max: 0,
		children: e,
		height: sl(e)
	};
}
function ul(e, t = cl(e)) {
	return e.length === 1 && e[0] ? e[0] : {
		type: `choice`,
		range: t,
		text: ``,
		min: 0,
		max: 0,
		children: e,
		height: sl(e)
	};
}
function dl(e, t) {
	return {
		type: `optional`,
		range: t,
		text: ``,
		min: 0,
		max: 0,
		children: [e],
		height: e.height + 1
	};
}
function fl(e, t, n, r) {
	return {
		type: `repetition`,
		range: r,
		text: ``,
		min: t,
		max: n,
		children: [e],
		height: e.height + 1
	};
}
function pl(e, t) {
	let n = e.children.map((e, n) => pl(e, `${t}/${n}`)), r = {
		id: t,
		type: e.type,
		range: e.range
	};
	n.length > 0 && (r.children = n.map((e) => e[1]));
	let i = n.map((e) => e[0]), a = i[0], o;
	switch (e.type) {
		case `terminal`:
			o = {
				type: `terminal`,
				astId: t,
				value: e.text
			};
			break;
		case `nonterminal`:
			o = {
				type: `nonterminal`,
				astId: t,
				name: e.text
			};
			break;
		case `special`:
			o = {
				type: `special`,
				astId: t,
				text: e.text,
				...e.literal ? { literal: !0 } : {}
			};
			break;
		case `sequence`:
			o = {
				type: `sequence`,
				astId: t,
				elements: i
			};
			break;
		case `choice`:
			o = {
				type: `choice`,
				astId: t,
				alternatives: i
			};
			break;
		case `optional`:
			o = {
				type: `optional`,
				astId: t,
				element: a
			};
			break;
		case `repetition`: o = {
			type: `repetition`,
			astId: t,
			element: a,
			min: e.min,
			max: e.max
		};
	}
	return [o, r];
}
const ml = `rule`, hl = [
	M.Title,
	M.AccTitle,
	M.AccDescr
], gl = [
	M.Pipe,
	M.Slash,
	M.Semi,
	M.RParen,
	M.RBracket,
	M.RBrace
], _l = {
	[M.Minus]: "`-` needs an element after it",
	[M.Comma]: "`,` needs an element after it",
	[M.Repeat]: `a repeat needs an element after it`,
	[M.ExactRepeat]: `a repeat needs an element after it`,
	[M.Amp]: "`&` needs an element after it",
	[M.Bang]: "`!` needs an element after it"
}, vl = Er(M.Title, M.AccTitle, M.AccDescr), yl = k(M.Equals, M.Semi, M.LParen, M.RParen, M.Comma, M.Define, M.Pipe, M.LBracket, M.RBracket, M.LBrace, M.RBrace, M.Question, M.Star, M.Plus, M.Minus, M.Slash, M.Arrow, M.Amp, M.Bang, M.Dot, M.String, M.Special), bl = Tr({
	texts: vl,
	accDescr: M.AccDescr,
	string: M.String
});
function xl(e) {
	return {
		lex: xc[e],
		trivia: ic,
		probeFollows: yl,
		probeMode: bl
	};
}
var Sl = class extends fn {
	notation;
	options;
	children = [];
	rules = [];
	named = /* @__PURE__ */ new Map();
	maxDepth;
	nest = 0;
	defined = !1;
	skipNames = !1;
	texts = {
		title: ``,
		accTitle: ``,
		accDescr: ``
	};
	headerWord;
	constructor(e, n, r, i) {
		super(e, r.preprocessed ?? i ?? w(e), !r.preprocessed, xl(n), r.probe), this.notation = n, this.options = r, this.headerWord = el.find(([e]) => e === n)?.[1] ?? `railroad`, this.maxDepth = r.maxDepth ?? t.maxDepth;
	}
	parse() {
		return this.statement(() => this.header()), this.headerStatements(), this.ruleList(), this.finish({
			notation: this.notation,
			rules: Object.freeze(this.rules)
		}, this.texts, this.children, this.options);
	}
	span(e, t) {
		return {
			start: this.range(e).start,
			end: this.range(t).end
		};
	}
	written(e = this.i, t) {
		let { start: n, end: r } = this.range(e);
		return va(this.src, n, r, this.view, t);
	}
	startsRule(e = this.i) {
		return this.kind(e) === M.Id && this.defines.includes(this.kind(e + 1));
	}
	deep(e) {
		if (e.height <= this.maxDepth) return e;
		throw this.st.diagnostics.error(r.maxDepth, `Expressions are nested ${e.height} deep here, over the limit of ${this.maxDepth}. The limit is set by the page or app that renders the diagram.`, e.range), O;
	}
	nested(e, t) {
		this.nest++;
		try {
			let n = Math.max(this.maxDepth, 500);
			if (this.nest > n) throw this.st.diagnostics.error(r.maxDepth, `Groups are nested more than ${n} deep here, more than the parser reads.`, e), O;
			return t();
		} finally {
			this.nest--;
		}
	}
	startElement(e) {
		this.tested(e), (this.startsRule() || this.kind() === D.EOF) && this.fail(e, void 0, this.gap());
	}
	gap() {
		let e = this.range(this.i - 1).end;
		return {
			start: e,
			end: e
		};
	}
	reference(e, t) {
		this.st.symbol(e, ml, t, `ref`);
	}
	fail(e, t, n = this.range()) {
		this.kind() === D.Error && this.badCharacters(this.range());
		let r = this.st.diagnostics.unexpected(`UNEXPECTED`, n, this.expected.names(e), this.found()), i = t ?? this.explain(e);
		throw i && (r.message = `${r.message.slice(0, -1)}; ${i}.`), O;
	}
	explain(e) {
		let t = this.kind();
		if (e.includes(M.Semi) && this.startsRule()) return "every rule ends with `;`";
		if (t === M.Title && this.kind(this.i + 1) === M.Id && this.range(this.i + 1).start === this.range().end) return `a name that starts with \`title\` reads as a \`title\` line, so \`${this.raw()}${this.raw(this.i + 1)}\` cannot be a name; rename it`;
		if (e.includes(M.String) && e.includes(M.Id)) {
			let e = this.kind(this.i - 1), n = _l[e];
			if (n) return n;
			if (this.defines.includes(e)) return `a rule needs a definition after \`${this.raw(this.i - 1)}\``;
			if (gl.includes(t) || this.startsRule()) return `an alternative cannot be empty`;
		}
		if (hl.includes(t)) return `\`${vl[t]?.word ?? `title`}\` goes on its own line after \`${this.headerWord}\`, before the rules`;
		if (t === M.Header) return `a diagram has one \`${this.headerWord}\`, at its start`;
	}
	badCharacters(e) {
		let { st: t } = this, n = this.raw(), r = n[0];
		if (r === `"` || r === `'` && this.notation !== `railroadAbnf`) throw t.diagnostics.error(`UNCLOSED_STRING`, `Unclosed string: the \`${r}\` has no closing \`${r}\`. Add \`${r}\` after the text.`, e, { expected: [`\`${r}\``] }), O;
		if (this.src.slice(e.start, e.start + 2) === `/*`) throw t.diagnostics.error(`UNCLOSED_COMMENT`, "Unclosed comment: the `/*` has no closing `*/`.", e, { expected: ["`*/`"] }), O;
		let i = n.length > 24 ? `${n.slice(0, 24)}…` : n;
		throw t.diagnostics.error(`UNEXPECTED_CHARACTER`, `Unexpected character \`${i}\`${this.characterHint(n)}.`, e), O;
	}
	characterHint(e) {
		return ``;
	}
	recover() {
		this.probe?.freeze();
		let e = this.skipNames;
		for (this.skipNames = !1;;) {
			let t = this.kind();
			if (t === D.EOF || this.startsRule() || (e && this.skippedName(), this.i++, t === M.Semi)) return;
		}
	}
	skippedName() {
		let e = this.kind(), t = this.range();
		this.notation === `railroad` ? e === M.String ? this.kind(this.i - 1) === M.LParen && this.kind(this.i - 2) === M.KwNonterminal && this.reference(this.written(this.i, (e) => Cc(`railroad`, e)), {
			start: t.start + 1,
			end: Math.max(t.start + 1, t.end - 1)
		}) : e === M.Id && this.reference(this.written(), {
			start: Math.max(0, t.start - 1),
			end: t.end
		}) : e === M.Id && this.reference(this.written(), t);
	}
	header() {
		this.tested([M.Header]);
		let e = this.kind();
		if (e === M.Header) {
			let e = this.range(this.i++);
			this.st.statement(`header`, e), this.children.push({
				id: `railroad`,
				type: `Header`,
				range: e
			});
			return;
		}
		let t = this.headerWord, n = this.raw(), r = this.found(), i = this.range(), a = n.toLowerCase();
		if (e === D.EOF || !this.startsRule() && a.startsWith(t)) {
			e !== D.EOF && this.i++;
			let o = `put a blank or a line break after \`${t}\``;
			this.isWrongCaseHeader(n, a, t) ? o = `mermaid@12 detects the diagram whatever the case, then its parser reads the keyword in lower case only: write \`${t}\`` : e === D.EOF && (o = `a diagram starts with \`${t}\``), this.st.diagnostics.error(`UNEXPECTED`, `Expected \`${t}\`, got ${r}; ${o}.`, i, { expected: [`\`${t}\``] });
		} else !this.startsRule() && !hl.includes(e) && this.i++, this.st.diagnostics.error(`UNEXPECTED`, `Expected \`${t}\`, got ${r}; a diagram starts with \`${t}\`.`, i, { expected: [`\`${t}\``] });
	}
	isWrongCaseHeader(e, t, n) {
		let r = `${n}-beta`;
		return e !== n && e !== r && (t === n || t === r);
	}
	headerStatements() {
		for (;;) {
			this.tested(hl);
			let e = this.kind();
			if (!hl.includes(e)) return;
			this.text(e);
		}
	}
	text(e) {
		let t = this.i++, n = this.raw(t), r = vl[e]?.type ?? `Title`, i = this.range(t), a;
		a = r === `Title` ? this.texts.title = Tc(this.notation, n) : r === `AccTitle` ? this.texts.accTitle = vn(n) : this.texts.accDescr = _n(n);
		let o = vl[e]?.word ?? `title`, s = {
			id: this.id(o),
			type: r,
			range: i,
			text: a
		};
		this.children.push(s), this.st.statement(o, i);
	}
	ruleList() {
		for (;;) {
			this.tested([M.Id, D.EOF]);
			let e = this.kind();
			if (e === D.EOF) return;
			let t = this.i;
			this.statement(() => {
				e !== M.Id && this.fail([-1, D.EOF]), this.rule();
			}), this.i === t && this.kind() !== D.EOF && this.i++;
		}
	}
	rule() {
		let e = this.st.symbols.length;
		this.defined = !1;
		try {
			this.ruleBody();
		} catch (t) {
			throw this.options.keepFailedRules && this.ruleDefined() ? this.skipNames = !0 : this.st.symbols.length = e, t;
		}
	}
	ruleDefined() {
		return this.defined;
	}
	ruleBody() {
		let e = this.i++, t = this.written(e), n = this.range(e);
		this.st.symbol(t, ml, n, `def`), this.tested(this.defines), this.defines.includes(this.kind()) || this.fail(this.defines), this.i++, this.defined = !0;
		let r = this.definition();
		this.tested([M.Semi]), this.kind() !== M.Semi && (this.startsRule() || this.kind() === D.EOF) && this.fail([M.Semi], void 0, this.gap());
		let i = this.expect(M.Semi), a = this.span(e, i);
		this.st.statement(`rule`, a);
		let o = this.named.get(t), s = (o?.count ?? 0) + 1;
		this.named.set(t, {
			count: s,
			range: o?.range ?? n
		}), o && this.st.diagnostics.warning(`RAILROAD_DUPLICATE_RULE`, `The rule \`${t}\` is already defined: both definitions are drawn.`, n, { related: [{
			message: `First defined here.`,
			range: o.range
		}] });
		let c = s === 1 ? `rule:${t}` : `rule:${t}@${s}`, [l, u] = pl(r, `${c}/0`);
		this.rules.push(Object.freeze({
			name: t,
			astId: c,
			definition: l,
			range: a
		})), this.children.push({
			id: c,
			type: `Rule`,
			range: a,
			name: t,
			nameRange: n,
			children: [u]
		});
	}
};
const Cl = {
	[M.LParen]: M.RParen,
	[M.LBracket]: M.RBracket,
	[M.LBrace]: M.RBrace
};
var wl = class extends Sl {
	primaryAtom(e, t, n) {
		this.startElement(e);
		let r = this.kind(), i = this.i, a = this.range();
		if (r === M.String) return this.i++, ol(`terminal`, this.written(i, (e) => Cc(this.notation, e)), a);
		if (r === M.Id) {
			this.i++;
			let e = this.written(i);
			return this.reference(e, a), ol(`nonterminal`, e, a);
		}
		let o = n?.(r, i, a);
		if (o) return o;
		let s = Cl[r];
		s !== void 0 && e.includes(r) || this.fail(e), this.i++;
		let c = this.nested(a, t), l = this.expect(s);
		if (r === M.LParen) return c;
		let u = this.span(i, l);
		return this.deep(r === M.LBracket ? dl(c, u) : fl(c, 0, 1 / 0, u));
	}
	quantified(e, t, n) {
		return t === M.Question ? this.deep(dl(e, n)) : this.deep(fl(e, +(t === M.Plus), 1 / 0, n));
	}
};
const Tl = [M.Repeat, M.ExactRepeat], El = [
	M.String,
	M.NumVal,
	M.Id,
	M.LParen,
	M.LBracket
], eu = [...Tl, ...El], tu = [...eu, M.Slash], nu = new xe([
	["`railroad-abnf` (or `railroad-abnf-beta`)", [M.Header]],
	["a rule such as `name = \"a\" ;`", [-1]],
	["`=`", [M.Equals]],
	["a string in quotes, such as `\"a\"`, a value such as `%x41`, or a rule name", [
		M.String,
		M.NumVal,
		M.Id
	]],
	["a repeat such as `1*` or `2*4`", Tl],
	["a group in `( )` or `[ ]`", [M.LParen, M.LBracket]],
	["`/` and another alternative", [M.Slash]],
	["`)`", [M.RParen]],
	["`]`", [M.RBracket]],
	["`;` at the end of the rule", [M.Semi]],
	[`the end of the text`, [D.EOF]]
]);
var ru = class extends wl {
	defines = [M.Equals];
	expected = nu;
	constructor(e, t, n) {
		super(e, `railroadAbnf`, t, n);
	}
	definition() {
		return this.alternation();
	}
	alternation() {
		let e = [this.concatenation()];
		for (; this.kind() === M.Slash;) this.i++, e.push(this.concatenation());
		return this.deep(ul(e));
	}
	concatenation() {
		let e = [this.element()];
		for (; this.tested(tu), eu.includes(this.kind()) && !this.startsRule();) e.push(this.element());
		return this.deep(ll(e));
	}
	element() {
		if (this.startElement(eu), !Tl.includes(this.kind())) return this.primary();
		let e = this.i++, t = this.primary(), { min: n, max: r } = Ec(this.raw(e)), i = this.span(e, this.i - 1);
		return n === 0 && r === 1 ? this.deep(dl(t, i)) : this.deep(fl(t, n, r, i));
	}
	primary() {
		return this.primaryAtom(El, () => this.alternation(), (e, t, n) => {
			if (e === M.NumVal) return this.i++, ol(`terminal`, this.written(t), n);
		});
	}
	explain(e) {
		return e.includes(M.Semi) && this.commentBefore() ? "in ABNF a `;` followed by more text on its line starts a comment, so end each rule with `;` at the end of its line" : super.explain(e);
	}
	commentBefore() {
		let e = this.range().start, { full: t } = this, n = 0, r = t.length;
		for (; n < r;) {
			let i = n + r >>> 1;
			(t.start[i] ?? 0) < e ? n = i + 1 : r = i;
		}
		return n > 0 && t.kind[n - 1] === M.SemiComment;
	}
	characterHint(e) {
		return e.startsWith(`_`) ? "; an ABNF rule name has letters, digits and `-` only" : e.startsWith(`'`) ? `; ABNF strings are written in double quotes` : e.startsWith(`<`) ? "; ABNF prose values (`<…>`) are not supported" : ``;
	}
};
const iu = [
	M.LParen,
	M.LBracket,
	M.LBrace
], au = [
	M.String,
	M.Id,
	M.Special,
	...iu
], ou = [
	M.Question,
	M.Star,
	M.Plus,
	M.Minus
], su = [
	...ou,
	M.Comma,
	...au,
	M.Pipe
], cu = new xe([
	["`railroad-ebnf` (or `railroad-ebnf-beta`)", [M.Header]],
	["a rule such as `name = \"a\" ;`", [-1]],
	["`=` or `::=`", [M.Equals, M.Define]],
	["a string in quotes, such as `\"a\"`, or a rule name", [M.String, M.Id]],
	["a special sequence such as `? any character ?`", [M.Special]],
	["a group in `( )`, `[ ]` or `{ }`", iu],
	["`?`, `*`, `+` or `-` after an element", ou],
	["`,` and another element", [M.Comma]],
	["`|` and another alternative", [M.Pipe]],
	["`)`", [M.RParen]],
	["`]`", [M.RBracket]],
	["`}`", [M.RBrace]],
	["`;` at the end of the rule", [M.Semi]],
	[`the end of the text`, [D.EOF]]
]);
var lu = class extends wl {
	defines = [M.Equals, M.Define];
	expected = cu;
	constructor(e, t, n) {
		super(e, `railroadEbnf`, t, n);
	}
	definition() {
		return this.choice();
	}
	choice() {
		let e = [this.sequence()];
		for (; this.kind() === M.Pipe;) this.i++, e.push(this.sequence());
		return this.deep(ul(e));
	}
	sequence() {
		let e = [this.term()];
		for (;;) {
			this.tested(su);
			let t = this.kind();
			if (t === M.Comma) this.i++, e.push(this.term());
			else if (au.includes(t) && !this.startsRule()) e.push(this.term());
			else break;
		}
		return this.deep(ll(e));
	}
	term() {
		let e = this.range().start, t = this.primary();
		for (;;) {
			this.tested(ou);
			let n = this.kind();
			if (!ou.includes(n)) return t;
			let r = this.range(this.i++);
			if (n === M.Minus) {
				let n = this.primary(), i = {
					start: e,
					end: this.range(this.i - 1).end
				};
				t = this.deep(ll([
					t,
					ol(`terminal`, `-`, r),
					n
				], i));
			} else t = this.quantified(t, n, {
				start: e,
				end: r.end
			});
		}
	}
	primary() {
		return this.primaryAtom(au, () => this.choice(), (e, t, n) => {
			if (e === M.Special) return this.i++, ol(`special`, wc(this.raw(t)), n);
		});
	}
	characterHint(e) {
		return e.startsWith(`#`) ? "; EBNF has no `#` comments: write `(* … *)`" : ``;
	}
};
const uu = [M.KwSequence, M.KwChoice], du = [
	M.KwOptional,
	M.KwOneOrMore,
	M.KwZeroOrMore
], fu = [
	M.KwTerminal,
	M.KwNonterminal,
	M.KwSpecial
], pu = [
	...uu,
	...du,
	...fu
], mu = [M.Comma, M.RParen], hu = {
	[M.KwTerminal]: `terminal`,
	[M.KwNonterminal]: `nonterminal`,
	[M.KwSpecial]: `special`
}, gu = {
	[M.KwSequence]: `sequence`,
	[M.KwChoice]: `choice`,
	[M.KwOptional]: `optional`,
	[M.KwOneOrMore]: `oneOrMore`,
	[M.KwZeroOrMore]: `zeroOrMore`,
	[M.KwTerminal]: `terminal`,
	[M.KwNonterminal]: `nonterminal`,
	[M.KwSpecial]: `special`
}, _u = new xe([
	["`railroad` (or `railroad-beta`)", [M.Header]],
	["a rule such as `name = terminal(\"a\") ;`", [-1]],
	["`=`", [M.Equals]],
	["an expression such as `terminal(\"a\")`, `nonterminal(\"b\")` or `sequence(…)`", pu],
	["a string in quotes, such as `\"a\"`", [M.String]],
	["`(`", [M.LParen]],
	["`,` and another expression", [M.Comma]],
	["`)`", [M.RParen]],
	["`;` at the end of the rule", [M.Semi]],
	[`the end of the text`, [D.EOF]]
]);
var vu = class extends Sl {
	defines = [M.Equals];
	expected = _u;
	constructor(e, t, n) {
		super(e, `railroad`, t, n);
	}
	definition() {
		return this.expression();
	}
	expression() {
		this.startElement(pu);
		let e = this.kind();
		pu.includes(e) || this.fail(pu);
		let t = this.i++;
		this.expect(M.LParen);
		let n = this.range(t);
		if (fu.includes(e)) {
			let n = this.expect(M.String), r = this.expect(M.RParen), i = hu[e] ?? `terminal`, a = (e) => Cc(`railroad`, e), o = i === `special` ? a(this.raw(n)) : this.written(n, a);
			return i === `nonterminal` && this.reference(o, yu(this.range(n))), ol(i, o, this.span(t, r));
		}
		if (du.includes(e)) {
			let r = this.nested(n, () => this.expression()), i = this.expect(M.RParen), a = this.span(t, i);
			return e === M.KwOptional ? this.deep(dl(r, a)) : this.deep(fl(r, +(e === M.KwOneOrMore), 1 / 0, a));
		}
		let r = this.nested(n, () => this.list()), i = this.expect(M.RParen), a = this.span(t, i);
		return this.deep(e === M.KwSequence ? ll(r, a) : ul(r, a));
	}
	list() {
		let e = [this.expression()];
		for (;;) {
			if (this.tested(mu), this.kind() !== M.Comma) return e;
			this.i++, e.push(this.expression());
		}
	}
	explain(e) {
		let t = this.kind(), n = gu[t];
		return n && e.includes(-1) ? `\`${n}\` is a keyword in this notation and cannot name a rule; rename the rule` : t === M.Id && e.some((e) => pu.includes(e)) ? `a rule is referred to as \`nonterminal("${this.raw()}")\`, and text as \`terminal("…")\`` : t === M.String && e.some((e) => pu.includes(e)) ? "write text as `terminal(\"…\")`" : t === M.RParen && e.some((e) => pu.includes(e)) ? this.kind(this.i - 1) === M.Comma ? "a `,` needs an expression after it" : `a call needs an expression between its parentheses` : super.explain(e);
	}
};
function yu(e) {
	return {
		start: e.start + 1,
		end: Math.max(e.start + 1, e.end - 1)
	};
}
const bu = [
	M.String,
	M.Id,
	M.LParen,
	M.Dot
], xu = [M.Amp, M.Bang], Su = [...xu, ...bu], Cu = [...Su, M.Slash], wu = [
	M.Question,
	M.Star,
	M.Plus
], Tu = new xe([
	["`railroad-peg` (or `railroad-peg-beta`)", [M.Header]],
	["a rule such as `Name <- \"a\" ;`", [-1]],
	["`<-`", [M.Arrow]],
	["a string in quotes, such as `\"a\"`, a rule name or `.`", [
		M.String,
		M.Id,
		M.Dot
	]],
	["a group in `( )`", [M.LParen]],
	["`&` or `!` before an element", xu],
	["`?`, `*` or `+` after an element", wu],
	["`/` and another alternative", [M.Slash]],
	["`)`", [M.RParen]],
	["`;` at the end of the rule", [M.Semi]],
	[`the end of the text`, [D.EOF]]
]);
function Eu(e) {
	return e.type === `terminal` ? `"${e.text}"` : e.type === `nonterminal` || e.type === `special` ? e.text : `(...)`;
}
const ed = {
	railroad: vu,
	railroadEbnf: lu,
	railroadAbnf: ru,
	railroadPeg: class extends wl {
		defines = [M.Arrow];
		expected = Tu;
		constructor(e, t, n) {
			super(e, `railroadPeg`, t, n);
		}
		definition() {
			return this.orderedChoice();
		}
		orderedChoice() {
			let e = [this.sequence()];
			for (; this.kind() === M.Slash;) this.i++, e.push(this.sequence());
			return this.deep(ul(e));
		}
		sequence() {
			let e = [this.prefix()];
			for (; this.tested(Cu), Su.includes(this.kind()) && !this.startsRule();) e.push(this.prefix());
			return this.deep(ll(e));
		}
		prefix() {
			this.startElement(Su);
			let e = this.kind();
			if (!xu.includes(e)) return this.suffix();
			let t = this.range(this.i++), n = this.suffix();
			return al((e === M.Amp ? `&` : `!`) + Eu(n), {
				start: t.start,
				end: this.range(this.i - 1).end
			});
		}
		suffix() {
			let e = this.range().start, t = this.primary();
			this.tested(wu);
			let n = this.kind();
			return wu.includes(n) ? this.quantified(t, n, {
				start: e,
				end: this.range(this.i++).end
			}) : t;
		}
		primary() {
			return this.primaryAtom(bu, () => this.orderedChoice(), (e, t, n) => {
				if (e === M.Dot) return this.i++, al(`.`, n);
			});
		}
		explain(e) {
			let t = this.kind();
			return e.includes(M.String) && xu.includes(t) ? "an element takes at most one `&` or `!`" : e.includes(M.Semi) && wu.includes(t) ? "an element takes at most one `?`, `*` or `+`" : t === M.Equals && e.includes(M.Arrow) ? "a PEG rule is written `Name <- … ;`" : super.explain(e);
		}
		characterHint(e) {
			return e.startsWith(`[`) ? "; PEG character classes (`[a-z]`) are not supported" : e.startsWith(`=`) ? "; a PEG rule is written `Name <- … ;`" : ``;
		}
	}
};
function td(e, t = {}) {
	if (t.notation !== void 0) return new ed[t.notation](e, t).parse();
	let n = t.preprocessed ?? w(e), r = il(e, n) ?? `railroad`;
	return new ed[r](e, t, n).parse();
}
const nd = {
	terminal: {
		fill: `terminalFill`,
		stroke: `terminalStroke`,
		text: `terminalTextColor`
	},
	nonterminal: {
		fill: `nonTerminalFill`,
		stroke: `nonTerminalStroke`,
		text: `nonTerminalTextColor`
	},
	special: {
		fill: `specialFill`,
		stroke: `specialStroke`,
		text: `nonTerminalTextColor`
	}
}, rd = [
	`ruleNameColor`,
	`markerFill`,
	`lineColor`
];
function id(e) {
	let t = new Set(e.rules.length > 0 ? rd : []), n = e.rules.map((e) => e.definition);
	for (let e = n.pop(); e; e = n.pop()) {
		let r = nd[e.kind];
		if (r) for (let e of [
			r.fill,
			r.stroke,
			r.text
		]) t.add(e);
		n.push(...e.children);
	}
	return t;
}
function ad(e, t) {
	let { colours: n } = t.config, r = /* @__PURE__ */ new Map();
	for (let i of id(t)) r.set(i, n[i] ?? e.color(un[i]));
	return { get(e) {
		let t = r.get(e);
		if (t === void 0) throw Error(`railroad paint ${e} was not read`);
		return t;
	} };
}
function od(e, t, n, r) {
	let i = {
		paint: ad(n.theme, t),
		w: r
	};
	(function(e, t, n, r) {
		let { theme: i } = n, { font: a, useMaxWidth: o } = t.config, { x: s, y: c, width: l, height: u } = t.bounds, d = a.family ?? i.font(), f = a.size ?? i.length(`fontSize`);
		en(r, n, {
			name: `railroad railroad-diagram`,
			roleDescription: e.notation,
			viewBox: [
				s,
				c,
				l,
				u
			],
			maxWidth: o,
			title: e.accTitle,
			desc: e.accDescr,
			attrs: {
				"font-family": d,
				"font-size": f,
				"stroke-width": t.config.lengths.strokeWidth
			}
		});
	})(e, t, n, r);
	for (let e of t.rules) sd(i, e);
	r.close();
}
function sd(e, t) {
	let { paint: n, w: r } = e;
	r.open(`g`, {
		class: `railroad-rule`,
		"data-id": t.ast,
		"data-ast": t.ast,
		transform: E(t.origin.x, t.origin.y)
	});
	let i = t.definition;
	r.open(`g`, { transform: E(i.x, i.y) }), cd(e, i, !1), r.close(), r.open(`g`, { class: `railroad-rule-name-group` }), ld(r, t.label, t.ast, {
		class: `railroad-rule-name`,
		"font-weight": `bold`,
		fill: n.get(`ruleNameColor`)
	}), r.close();
	for (let [e, i] of [[`railroad-start`, t.start], [`railroad-end`, t.end]]) r.open(`g`, { class: e }), r.leaf(`circle`, {
		cx: i.cx,
		cy: i.cy,
		r: i.r,
		fill: n.get(`markerFill`)
	}), r.close();
	ud(e, t.leadIn), ud(e, t.leadOut), r.close();
}
function cd(e, t, n = !0) {
	let { paint: r, w: i } = e;
	i.open(`g`, {
		class: `railroad-${t.kind}`,
		"data-id": t.ast,
		"data-ast": t.ast,
		transform: n ? E(t.x, t.y) : void 0
	});
	let a = 0;
	for (t.children.forEach((n, r) => {
		cd(e, n);
		for (let n = a + (t.pathsAfter[r] ?? 0); a < n; a++) ud(e, t.paths[a]);
	}); a < t.paths.length; a++) ud(e, t.paths[a]);
	let o = nd[t.kind];
	if (t.box && t.text && o) {
		let { box: e } = t;
		i.leaf(`rect`, {
			x: e.x,
			y: e.y,
			width: e.width,
			height: e.height,
			rx: e.cornerRadius > 0 ? e.cornerRadius : void 0,
			ry: e.cornerRadius > 0 ? e.cornerRadius : void 0,
			fill: r.get(o.fill),
			stroke: r.get(o.stroke),
			"stroke-dasharray": e.dash ? e.dash.map(ne).join(`,`) : void 0
		});
		let n = t.kind === `terminal` && cr(t.text.text);
		ld(i, t.text, t.ast, {
			fill: r.get(o.text),
			"xml:space": n ? `preserve` : void 0
		});
	}
	i.close();
}
function ld(e, t, n, r) {
	if (t.label) {
		e.label(t.label, t.x, t.y, {
			...r,
			"data-id": n
		});
		return;
	}
	let i = t.anchor === `middle`;
	e.open(`text`, {
		...r,
		"data-id": n,
		x: t.x,
		y: t.y,
		"text-anchor": i ? `middle` : void 0,
		"dominant-baseline": i ? `middle` : void 0
	}), e.text(t.text), e.close();
}
function ud({ paint: e, w: t }, n) {
	let r = t.path().moveTo(n.start.x, n.start.y);
	for (let e of n.segments) e.kind === `line` ? r.lineTo(e.x, e.y) : r.arcTo(e.radius, e.radius, 0, !1, e.sweep, e.x, e.y);
	t.leaf(`path`, {
		class: `railroad-line`,
		d: r.done(),
		fill: `none`,
		stroke: e.get(`lineColor`)
	});
}
const dd = function(e) {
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
}(`railroadTerminalFill rtf color terminalFill railroadTerminalStroke rts color terminalStroke railroadTerminalTextColor rtt color terminalTextColor railroadNonTerminalFill rnf color nonTerminalFill railroadNonTerminalStroke rns color nonTerminalStroke railroadNonTerminalTextColor rnt color nonTerminalTextColor railroadLineColor rrl color lineColor railroadMarkerFill rrm color markerFill railroadSpecialFill rsf color specialFill railroadSpecialStroke rss color specialStroke railroadRuleNameColor rrn color ruleNameColor`), fd = {
	railroadTerminalFill: `inline(clusterBkg, #ffffde)`,
	railroadTerminalStroke: `secondaryBorderColor`,
	railroadTerminalTextColor: `secondaryTextColor`,
	railroadNonTerminalFill: `mainBkg`,
	railroadNonTerminalStroke: `primaryBorderColor`,
	railroadNonTerminalTextColor: `primaryTextColor`,
	railroadLineColor: `lineColor`,
	railroadMarkerFill: `lineColor`,
	railroadSpecialFill: `tertiaryColor`,
	railroadSpecialStroke: `tertiaryBorderColor`,
	railroadRuleNameColor: `titleColor`
}, pd = { rules: { railroadTerminalFill: `lightenHsl(mainBkg, 16%)` } }, md = {
	id: `railroad`,
	aliases: [
		`railroadEbnf`,
		`railroadAbnf`,
		`railroadPeg`
	],
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	configDefaults: br,
	theme: {
		section: `railroad`,
		vars: dd,
		rules: { light: fd },
		families: {
			classic: { dark: pd },
			redux: {
				rules: { railroadTerminalFill: `#ffffde` },
				dark: pd
			},
			indigo: { fallback: `redux` },
			neo: { fallback: `redux` }
		}
	},
	detector: (e) => il(e) !== void 0,
	parse: (e, t) => td(e, {
		preprocessed: t.preprocessed,
		maxDepth: (t.limits ?? ae(t.config)).maxDepth
	}),
	layout: (e, t) => dr(e, t),
	render: (e, t, n, r) => od(e, t, n, r)
};
var hd = e({
	default: () => md,
	railroad: () => md
});
const gd = {
	width: 800,
	height: 450,
	padding: 15,
	useDebugLayout: !1
}, _d = {
	width: 1,
	height: 1,
	padding: 0
};
function vd(e) {
	let t = e ?? {}, n = (e) => {
		let n = ft(t[e]);
		return n !== void 0 && n >= _d[e] ? n : gd[e];
	}, r = t.useDebugLayout;
	return {
		width: n(`width`),
		height: n(`height`),
		padding: n(`padding`),
		useDebugLayout: typeof r == `boolean` ? r : gd.useDebugLayout
	};
}
const yd = {
	useMaxWidth: !0,
	theme: `default`,
	width: 800,
	height: 450,
	padding: 15,
	useDebugLayout: !1
}, bd = `VENN_UNKNOWN_TARGET`, xd = xt(`${Ce}+${Se}`);
function Sd(e) {
	return e.length >= 2 && e.startsWith(`"`) && e.endsWith(`"`);
}
function Cd(e) {
	let t = e.trim();
	return Sd(t) ? t.slice(1, -1) : t;
}
const wd = /^[A-Za-z_][A-Za-z0-9\-_]*$/, Td = /^(?:(?:set|union|text|style|venn-beta)(?![A-Za-z0-9_])|title$)/i;
function Ed(e) {
	return wd.test(e) && !Td.test(e) ? e : `"${e}"`;
}
const ef = 1e-10;
function tf(e) {
	let t = af(e).filter((t) => function(e, t) {
		return t.every((t) => N(e, t) < t.radius + ef);
	}(t, e)), n = 0, r = 0, i = [];
	if (t.length > 1) {
		let a = lf(t);
		for (let e of t) e.angle = Math.atan2(e.x - a.x, e.y - a.y);
		t.sort((e, t) => t.angle - e.angle);
		let o = t[t.length - 1];
		for (let a of t) {
			r += (o.x + a.x) * (a.y - o.y);
			let t = {
				x: (a.x + o.x) / 2,
				y: (a.y + o.y) / 2
			}, s = nf(e, a, o, t);
			s !== null && (i.push(s), n += of(s.circle.radius, s.width), o = a);
		}
	} else {
		let t = e[0];
		for (let n = 1; n < e.length; ++n) e[n].radius < t.radius && (t = e[n]);
		let a = !1;
		for (let n of e) if (N(n, t) > Math.abs(t.radius - n.radius)) {
			a = !0;
			break;
		}
		a ? n = r = 0 : (n = t.radius * t.radius * Math.PI, i.push({
			circle: t,
			p1: {
				x: t.x,
				y: t.y + t.radius
			},
			p2: {
				x: t.x - ef,
				y: t.y + t.radius
			},
			width: t.radius * 2,
			large: !0,
			sweep: !0
		}));
	}
	return r /= 2, {
		area: n + r,
		arcs: i
	};
}
function nf(e, t, n, r) {
	let i = null;
	for (let a of t.parentIndex) {
		if (!n.parentIndex.includes(a)) continue;
		let o = e[a], s = Math.atan2(t.x - o.x, t.y - o.y), c = Math.atan2(n.x - o.x, n.y - o.y), l = c - s;
		l < 0 && (l += 2 * Math.PI);
		let u = c - l / 2, d = N(r, {
			x: o.x + o.radius * Math.sin(u),
			y: o.y + o.radius * Math.cos(u)
		});
		d > o.radius * 2 && (d = o.radius * 2), (i === null || i.width > d) && (i = {
			circle: o,
			width: d,
			p1: t,
			p2: n,
			large: d > o.radius,
			sweep: !0
		});
	}
	return i;
}
function rf(e) {
	return tf(e).area;
}
function af(e) {
	let t = [];
	for (let n = 0; n < e.length; ++n) for (let r = n + 1; r < e.length; ++r) for (let i of cf(e[n], e[r])) t.push({
		x: i.x,
		y: i.y,
		parentIndex: [n, r]
	});
	return t;
}
function of(e, t) {
	return e * e * Math.acos(1 - t / e) - (e - t) * Math.sqrt(t * (2 * e - t));
}
function N(e, t) {
	return Math.sqrt((e.x - t.x) * (e.x - t.x) + (e.y - t.y) * (e.y - t.y));
}
function sf(e, t, n) {
	if (n >= e + t) return 0;
	if (n <= Math.abs(e - t)) return Math.PI * Math.min(e, t) * Math.min(e, t);
	let r = e - (n * n - t * t + e * e) / (2 * n), i = t - (n * n - e * e + t * t) / (2 * n);
	return of(e, r) + of(t, i);
}
function cf(e, t) {
	let n = N(e, t), r = e.radius, i = t.radius;
	if (n >= r + i || n <= Math.abs(r - i)) return [];
	let a = (r * r - i * i + n * n) / (2 * n), o = Math.sqrt(r * r - a * a), s = e.x + a * (t.x - e.x) / n, c = e.y + a * (t.y - e.y) / n, l = -(t.y - e.y) * (o / n), u = -(t.x - e.x) * (o / n);
	return [{
		x: s + l,
		y: c - u
	}, {
		x: s - l,
		y: c + u
	}];
}
function lf(e) {
	let t = 0, n = 0;
	for (let r of e) t += r.x, n += r.y;
	return {
		x: t / e.length,
		y: n / e.length
	};
}
const uf = Math.PI / 2;
function df(e, t) {
	if (e.sort((e, t) => t.radius - e.radius), e.length > 0) {
		let t = e[0].x, n = e[0].y;
		for (let r of e) r.x -= t, r.y -= n;
	}
	if (e.length === 2) {
		let [t, n] = e;
		N(t, n) < Math.abs(n.radius - t.radius) && (n.x = t.x + t.radius - n.radius - 1e-10, n.y = t.y);
	}
	if (e.length > 1) {
		let n = Math.atan2(e[1].x, e[1].y) - t, r = Math.cos(n), i = Math.sin(n);
		for (let t of e) {
			let e = t.x, n = t.y;
			t.x = r * e - i * n, t.y = i * e + r * n;
		}
	}
	if (e.length > 2) {
		let n = Math.atan2(e[2].x, e[2].y) - t;
		for (; n < 0;) n += 2 * Math.PI;
		for (; n > 2 * Math.PI;) n -= 2 * Math.PI;
		if (n > Math.PI) {
			let t = e[1].y / (1e-10 + e[1].x);
			for (let n of e) {
				let e = (n.x + t * n.y) / (1 + t * t);
				n.x = 2 * e - n.x, n.y = 2 * e * t - n.y;
			}
		}
	}
}
function ff(e) {
	let t = new Map(e.map((e) => [e, e]));
	function n(e) {
		let r = t.get(e);
		return r !== e && t.set(e, n(r)), t.get(e);
	}
	let r = (e, r) => {
		t.set(n(e), n(r));
	};
	for (let t = 0; t < e.length; ++t) for (let n = t + 1; n < e.length; ++n) {
		let i = e[t].radius + e[n].radius;
		N(e[t], e[n]) + 1e-10 < i && r(e[n], e[t]);
	}
	let i = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = n(t).setid, r = i.get(e);
		r || i.set(e, r = []), r.push(t);
	}
	return [...i.values()];
}
function pf(e) {
	let t = (t) => ({
		max: e.reduce((e, n) => Math.max(e, n[t] + n.radius), -1 / 0),
		min: e.reduce((e, n) => Math.min(e, n[t] - n.radius), 1 / 0)
	});
	return {
		xRange: t(`x`),
		yRange: t(`y`)
	};
}
function mf(e, t = uf) {
	let n = _f(e).map((e) => ({ ...e })), r = ff(n);
	for (let e of r) {
		df(e, t);
		let n = pf(e);
		e.size = (n.xRange.max - n.xRange.min) * (n.yRange.max - n.yRange.min), e.bounds = n;
	}
	r.sort((e, t) => t.size - e.size), n = r[0];
	let i = n.bounds, a = (i.xRange.max - i.xRange.min) / 50;
	function o(e, t, r) {
		if (!e) return;
		let o = e.bounds, s, c;
		if (t) s = i.xRange.max - o.xRange.min + a;
		else {
			s = i.xRange.max - o.xRange.max;
			let e = (o.xRange.max - o.xRange.min) / 2 - (i.xRange.max - i.xRange.min) / 2;
			e < 0 && (s += e);
		}
		if (r) c = i.yRange.max - o.yRange.min + a;
		else {
			c = i.yRange.max - o.yRange.max;
			let e = (o.yRange.max - o.yRange.min) / 2 - (i.yRange.max - i.yRange.min) / 2;
			e < 0 && (c += e);
		}
		for (let t of e) t.x += s, t.y += c, n.push(t);
	}
	let s = 1;
	for (; s < r.length;) o(r[s], !0, !1), o(r[s + 1], !1, !0), o(r[s + 2], !0, !0), s += 3, i = pf(n);
	return gf(n);
}
function hf(e, t, n, r) {
	let i = _f(e), a = t - 2 * r, o = n - 2 * r, { xRange: s, yRange: c } = pf(i);
	if (s.max === s.min || c.max === c.min) return e;
	let l = a / (s.max - s.min), u = o / (c.max - c.min), d = Math.min(u, l), f = (a - (s.max - s.min) * d) / 2, p = (o - (c.max - c.min) * d) / 2;
	return gf(i.map((e) => ({
		radius: d * e.radius,
		x: r + f + (e.x - s.min) * d,
		y: r + p + (e.y - c.min) * d,
		setid: e.setid
	})));
}
function gf(e) {
	let t = na();
	for (let n of e) t[n.setid] = n;
	return t;
}
function _f(e) {
	return Object.keys(e).map((t) => Object.assign(e[t], { setid: t }));
}
function vf(e) {
	let t = e >>> 0;
	return () => {
		t = t + 0x6d2b79f5 >>> 0;
		let e = t;
		return e = Math.imul(e ^ e >>> 15, e | 1), (((e ^= e + Math.imul(e ^ e >>> 7, e | 61)) ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function yf(e, t, n) {
	let r = t, i = e(r), a = e(n), o = n - r;
	if (i * a > 0) throw Error(`Initial bisect points must have opposite signs`);
	if (i === 0) return r;
	if (a === 0) return n;
	for (let t = 0; t < 100; ++t) {
		o /= 2;
		let t = r + o, n = e(t);
		if (n * i >= 0 && (r = t), Math.abs(o) < 1e-10 || n === 0) return t;
	}
	return r + o;
}
function bf(e) {
	let t = Array(e);
	for (let n = 0; n < e; ++n) t[n] = 0;
	return t;
}
function xf(e, t) {
	return bf(e).map(() => bf(t));
}
function Sf(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; ++r) n += e[r] * t[r];
	return n;
}
function Cf(e) {
	return Math.sqrt(Sf(e, e));
}
function wf(e, t, n) {
	for (let r = 0; r < t.length; ++r) e[r] = t[r] * n;
}
function Tf(e, t, n, r, i) {
	for (let a = 0; a < e.length; ++a) e[a] = t * n[a] + r * i[a];
}
function Ef(e, t, n = {}) {
	let r = n.maxIterations ?? t.length * 200, i = n.minErrorDelta ?? 1e-6, a = n.minErrorDelta ?? 1e-5, o, s = t.length, c = Array(s + 1);
	c[0] = t, t.fx = e(t);
	for (let n = 0; n < s; ++n) {
		let r = [...t];
		r[n] = r[n] ? r[n] * 1.05 : .001, c[n + 1] = r, r.fx = e(r);
	}
	function l(e) {
		let t = c[s];
		for (let n = 0; n < e.length; n++) t[n] = e[n];
		t.fx = e.fx;
	}
	let u = (e, t) => e.fx - t.fx, d = [...t], f = [...t], p = [...t], m = [...t];
	for (let t = 0; t < r; ++t) {
		c.sort(u), o = 0;
		for (let e = 0; e < s; ++e) o = Math.max(o, Math.abs(c[0][e] - c[1][e]));
		if (Math.abs(c[0].fx - c[s].fx) < i && o < a) break;
		for (let e = 0; e < s; ++e) {
			d[e] = 0;
			for (let t = 0; t < s; ++t) d[e] += c[t][e];
			d[e] /= s;
		}
		let t = c[s];
		if (Tf(f, 2, d, -1, t), f.fx = e(f), f.fx < c[0].fx) Tf(m, 3, d, -2, t), m.fx = e(m), m.fx < f.fx ? l(m) : l(f);
		else if (f.fx >= c[s - 1].fx) {
			let n = !1;
			if (f.fx > t.fx ? (Tf(p, .5, d, .5, t), p.fx = e(p), p.fx < t.fx ? l(p) : n = !0) : (Tf(p, 1.5, d, -.5, t), p.fx = e(p), p.fx < f.fx ? l(p) : n = !0), n) for (let t = 1; t < c.length; ++t) {
				let n = c[t];
				Tf(n, .5, c[0], .5, n), n.fx = e(n);
			}
		} else l(f);
	}
	return c.sort(u), {
		fx: c[0].fx,
		x: c[0]
	};
}
function ep(e, t, n, r, i) {
	let a = n.fx, o = Sf(n.fxprime, t), s = a, c = a, l = o, u = 0, d = i || 1, f = 1e-6;
	function p(i, c, u) {
		let p = i, m = c, h = u;
		for (let i = 0; i < 16; ++i) if (d = (p + m) / 2, Tf(r.x, 1, n.x, d, t), s = r.fx = e(r.x, r.fxprime), l = Sf(r.fxprime, t), s > a + f * d * o || s >= h) m = d;
		else {
			if (Math.abs(l) <= -.1 * o) return d;
			l * (m - p) >= 0 && (m = p), p = d, h = s;
		}
		return 0;
	}
	for (let i = 0; i < 10; ++i) {
		if (Tf(r.x, 1, n.x, d, t), s = r.fx = e(r.x, r.fxprime), l = Sf(r.fxprime, t), s > a + f * d * o || i && s >= c) return p(u, d, c);
		if (Math.abs(l) <= -.1 * o) return d;
		if (l >= 0) return p(d, u, s);
		c = s, u = d, d *= 2;
	}
	return d;
}
function tp(e, t, n = {}) {
	let r = {
		x: [...t],
		fx: 0,
		fxprime: [...t]
	}, i = {
		x: [...t],
		fx: 0,
		fxprime: [...t]
	}, a = [...t], o, s = 1, c = n.maxIterations ?? t.length * 20;
	r.fx = e(r.x, r.fxprime);
	let l = [...r.fxprime];
	wf(l, r.fxprime, -1);
	for (let t = 0; t < c; ++t) {
		if (!(s = ep(e, l, r, i, s))) wf(l, r.fxprime, -1);
		else {
			Tf(a, 1, i.fxprime, -1, r.fxprime);
			let e = Sf(r.fxprime, r.fxprime);
			Tf(l, Math.max(0, Sf(a, i.fxprime) / e), l, -1, i.fxprime), o = r, r = i, i = o;
		}
		if (Cf(r.fxprime) <= 1e-5) break;
	}
	return r;
}
function np(e, t, n) {
	let r = t[0].radius - N(t[0], e);
	for (let n = 1; n < t.length; ++n) {
		let i = t[n].radius - N(t[n], e);
		i <= r && (r = i);
	}
	for (let t of n) {
		let n = N(t, e) - t.radius;
		n <= r && (r = n);
	}
	return r;
}
function rp(e, t) {
	let n = [];
	for (let t of e) n.push({
		x: t.x,
		y: t.y
	}), n.push({
		x: t.x + t.radius / 2,
		y: t.y
	}), n.push({
		x: t.x - t.radius / 2,
		y: t.y
	}), n.push({
		x: t.x,
		y: t.y + t.radius / 2
	}), n.push({
		x: t.x,
		y: t.y - t.radius / 2
	});
	let r = n[0], i = np(n[0], e, t);
	for (let a = 1; a < n.length; ++a) {
		let o = np(n[a], e, t);
		o >= i && (r = n[a], i = o);
	}
	let a = Ef((n) => -1 * np({
		x: n[0],
		y: n[1]
	}, e, t), [r.x, r.y], {
		maxIterations: 500,
		minErrorDelta: 1e-10
	}).x, o = {
		x: a[0],
		y: a[1]
	}, s = !0;
	for (let t of e) if (N(o, t) > t.radius) {
		s = !1;
		break;
	}
	for (let e of t) if (N(o, e) < e.radius) {
		s = !1;
		break;
	}
	if (s) return o;
	if (e.length === 1) return {
		x: e[0].x,
		y: e[0].y
	};
	let { arcs: c } = tf(e);
	return c.length === 0 ? {
		x: 0,
		y: -1e3,
		disjoint: !0
	} : c.length === 1 ? {
		x: c[0].circle.x,
		y: c[0].circle.y
	} : t.length ? rp(e, []) : lf(c.map((e) => e.p1));
}
function ip(e) {
	let t = na(), n = Object.keys(e);
	for (let e of n) t[e] = [];
	for (let r = 0; r < n.length; r++) {
		let i = n[r], a = e[i];
		for (let o = r + 1; o < n.length; ++o) {
			let r = n[o], s = e[r], c = N(a, s);
			c + s.radius <= a.radius + 1e-10 ? t[r].push(i) : c + a.radius <= s.radius + 1e-10 && t[i].push(r);
		}
	}
	return t;
}
function ap(e, t) {
	let n = /* @__PURE__ */ new Map(), r = ip(e);
	for (let { sets: i } of t) {
		let t = na(), a = na();
		for (let e of i) {
			t[e] = !0;
			for (let t of r[e]) a[t] = !0;
		}
		let o = [], s = [];
		for (let n in e) n in t ? o.push(e[n]) : n in a || s.push(e[n]);
		n.set(wi(i), rp(o, s));
	}
	return n;
}
function op(e) {
	if (e.length === 0) return;
	let { arcs: t } = tf(e);
	if (t.length !== 0) {
		if (t.length === 1) {
			let { x: e, y: n, radius: r } = t[0].circle;
			return {
				start: {
					x: e - r,
					y: n
				},
				arcs: [{
					radius: r,
					large: !0,
					sweep: !1,
					to: {
						x: e - r + r * 2,
						y: n
					}
				}, {
					radius: r,
					large: !0,
					sweep: !1,
					to: {
						x: e - r,
						y: n
					}
				}]
			};
		}
		return {
			start: {
				x: t[0].p2.x,
				y: t[0].p2.y
			},
			arcs: t.map((e) => ({
				radius: e.circle.radius,
				large: e.large,
				sweep: e.sweep,
				to: {
					x: e.p1.x,
					y: e.p1.y
				}
			}))
		};
	}
}
const sp = 1e-10;
function cp(e, t) {
	let n = up(e), r = pp(n, t), i = Object.keys(r), a = [];
	for (let e of i) a.push(r[e].x), a.push(r[e].y);
	let o = Ef((e) => {
		let t = na();
		for (let n = 0; n < i.length; ++n) {
			let a = i[n];
			t[a] = {
				x: e[2 * n],
				y: e[2 * n + 1],
				radius: r[a].radius
			};
		}
		return gp(t, n);
	}, a, { maxIterations: 500 }).x;
	for (let e = 0; e < i.length; ++e) {
		let t = i[e];
		r[t].x = o[2 * e], r[t].y = o[2 * e + 1];
	}
	return r;
}
function lp(e, t, n) {
	return Math.min(e, t) * Math.min(e, t) * Math.PI <= n + sp ? Math.abs(e - t) : yf((r) => sf(e, t, r) - n, 0, e + t);
}
function up(e) {
	let t = e.map((e) => ({ ...e })), n = (e) => e.join(`;`), r = [], i = /* @__PURE__ */ new Set();
	for (let e of t) if (e.sets.length === 1) r.push(e.sets[0]);
	else if (e.sets.length === 2) {
		let t = e.sets[0], r = e.sets[1];
		i.add(n(e.sets)), i.add(n([r, t]));
	}
	r.sort((e, t) => e === t ? 0 : e < t ? -1 : 1);
	for (let e = 0; e < r.length; ++e) {
		let a = r[e];
		for (let o = e + 1; o < r.length; ++o) {
			let e = r[o];
			i.has(n([a, e])) || t.push({
				sets: [a, e],
				size: 0
			});
		}
	}
	return t;
}
function dp(e, t, n) {
	let r = xf(t.length, t.length), i = xf(t.length, t.length);
	for (let a of e.filter((e) => e.sets.length === 2)) {
		let e = n[a.sets[0]], o = n[a.sets[1]], s = lp(Math.sqrt(t[e].size / Math.PI), Math.sqrt(t[o].size / Math.PI), a.size);
		r[e][o] = r[o][e] = s;
		let c = 0;
		a.size + 1e-10 >= Math.min(t[e].size, t[o].size) ? c = 1 : a.size <= 1e-10 && (c = -1), i[e][o] = i[o][e] = c;
	}
	return {
		distances: r,
		constraints: i
	};
}
function fp(e, t, n, r) {
	for (let e = 0; e < t.length; ++e) t[e] = 0;
	let i = 0;
	for (let a = 0; a < n.length; ++a) {
		let o = e[2 * a], s = e[2 * a + 1];
		for (let c = a + 1; c < n.length; ++c) {
			let l = e[2 * c], u = e[2 * c + 1], d = n[a][c], f = r[a][c], p = (l - o) * (l - o) + (u - s) * (u - s), m = Math.sqrt(p), h = p - d * d;
			f > 0 && m <= d || f < 0 && m >= d || (i += 2 * h * h, t[2 * a] += 4 * h * (o - l), t[2 * a + 1] += 4 * h * (s - u), t[2 * c] += 4 * h * (l - o), t[2 * c + 1] += 4 * h * (u - s));
		}
	}
	return i;
}
function pp(e, t) {
	let n = hp(e);
	if (e.length >= 8) {
		let r = mp(e, t), i = gp(r, e), a = gp(n, e);
		i + 1e-8 < a && (n = r);
	}
	return n;
}
function mp(e, t) {
	let n = [], r = na();
	for (let t of e) t.sets.length === 1 && (r[t.sets[0]] = n.length, n.push(t));
	let i = dp(e, n, r), { constraints: a } = i, o = Cf(i.distances.map(Cf)) / i.distances.length, s = i.distances.map((e) => e.map((e) => e / o)), c = (e, t) => fp(e, t, s, a), l = null;
	for (let e = 0; e < 10; ++e) {
		let e = tp(c, bf(s.length * 2).map(() => t.random()), { maxIterations: 500 });
		(!l || e.fx < l.fx) && (l = e);
	}
	let u = l.x, d = na();
	for (let e = 0; e < n.length; ++e) {
		let t = n[e];
		d[t.sets[0]] = {
			x: u[2 * e] * o,
			y: u[2 * e + 1] * o,
			radius: Math.sqrt(t.size / Math.PI)
		};
	}
	return d;
}
function hp(e) {
	let t = na(), n = na();
	for (let r of e) if (r.sets.length === 1) {
		let e = r.sets[0];
		t[e] = {
			x: 1e10,
			y: 1e10,
			size: r.size,
			radius: Math.sqrt(r.size / Math.PI)
		}, n[e] = [];
	}
	let r = e.filter((e) => e.sets.length === 2);
	for (let e of r) {
		let r = 1, i = e.sets[0], a = e.sets[1];
		e.size + sp >= Math.min(t[i].size, t[a].size) && (r = 0), n[i].push({
			set: a,
			size: e.size,
			weight: r
		}), n[a].push({
			set: i,
			size: e.size,
			weight: r
		});
	}
	let i = [];
	for (let e of Object.keys(n)) {
		let t = 0;
		for (let r of n[e]) t += r.size * r.weight;
		i.push({
			set: e,
			size: t
		});
	}
	let a = (e, t) => t.size - e.size;
	i.sort(a);
	let o = na(), s = (e) => e.set in o, c = (e, n) => {
		t[n].x = e.x, t[n].y = e.y, o[n] = !0;
	};
	c({
		x: 0,
		y: 0
	}, i[0].set);
	for (let e = 1; e < i.length; ++e) {
		let o = i[e].set, l = n[o].filter(s), u = t[o];
		if (l.sort(a), l.length === 0) throw Error(`missing pairwise overlap information`);
		let d = [];
		for (let e = 0; e < l.length; ++e) {
			let n = t[l[e].set], r = lp(u.radius, n.radius, l[e].size);
			d.push({
				x: n.x + r,
				y: n.y
			}), d.push({
				x: n.x - r,
				y: n.y
			}), d.push({
				y: n.y + r,
				x: n.x
			}), d.push({
				y: n.y - r,
				x: n.x
			});
			for (let i = e + 1; i < l.length; ++i) {
				let e = t[l[i].set], a = lp(u.radius, e.radius, l[i].size);
				d.push(...cf({
					x: n.x,
					y: n.y,
					radius: r
				}, {
					x: e.x,
					y: e.y,
					radius: a
				}));
			}
		}
		let f = 1e50, p = d[0];
		for (let e of d) {
			t[o].x = e.x, t[o].y = e.y;
			let n = gp(t, r);
			n < f && (f = n, p = e);
		}
		c(p, o);
	}
	return t;
}
function gp(e, t) {
	let n = 0;
	for (let r of t) {
		if (r.sets.length === 1) continue;
		let t;
		if (r.sets.length === 2) {
			let n = e[r.sets[0]], i = e[r.sets[1]];
			t = sf(n.radius, i.radius, N(n, i));
		} else t = rf(r.sets.map((t) => e[t]));
		n += (t - r.size) * (t - r.size);
	}
	return n;
}
function _p(e, t) {
	if (e.length === 0) return {
		circles: na(),
		centres: /* @__PURE__ */ new Map()
	};
	let n = hf(mf(cp(e, { random: vf(795564573) }), uf), t.width, t.height, t.padding);
	return {
		circles: n,
		centres: ap(n, e)
	};
}
const vp = (e) => e % 8, yp = (e) => `venn${vp(e) + 1}`, bp = (e, t, n = 0) => e.x < t.x + t.width - n && t.x < e.x + e.width - n && e.y < t.y + t.height - n && t.y < e.y + e.height - n, xp = (e, t = 0) => {
	let n = e.radius + t;
	return {
		x: e.x - n,
		y: e.y - n,
		width: 2 * n,
		height: 2 * n
	};
};
function* Sp(e) {
	let { offset: t } = e, n = (e) => ({
		...e,
		x: e.x + t.x,
		y: e.y + t.y
	});
	yield [`the canvas`, {
		x: 0,
		y: 0,
		width: e.width,
		height: e.height
	}], e.title && (yield [`the title`, e.title]);
	for (let t of e.areas) {
		let e = t.sets.join(` ∩ `), r = t.circle;
		r && (yield [`set ${e}'s circle`, n(xp(r, r.strokeWidth / 2))]), t.label && (yield [`${e}'s label`, n(t.label)]);
	}
	for (let t of e.textAreas) for (let e of t.nodes) yield [`text node ${e.id}'s label`, n(e.label)];
	if (e.debug) {
		let { circleStroke: t, cellStroke: r } = e.debug;
		for (let r of e.debug.circles) yield [`a debug circle`, n(xp(r, t / 2))];
		for (let t of e.debug.cells) {
			let e = r / 2;
			yield [`a debug cell`, n({
				x: t.x - e,
				y: t.y - e,
				width: t.width + 2 * e,
				height: t.height + 2 * e
			})];
		}
	}
}
function Cp(e) {
	let t = 1 / 0, n = 1 / 0, r = -1 / 0, i = -1 / 0;
	for (let a of e) t = Math.min(t, a.x), n = Math.min(n, a.y), r = Math.max(r, a.x + a.width), i = Math.max(i, a.y + a.height);
	return {
		x: t,
		y: n,
		width: r - t,
		height: i - n
	};
}
const wp = {
	referenceWidth: 1600,
	titleHeight: 48,
	titleBaseline: 32,
	titleFontSize: 32,
	labelFontSize: 48,
	textFontSize: 40,
	circleStroke: 5,
	maxLabelLines: 3,
	labelWidthSteps: 24,
	textBoxMinWidth: 80,
	textBoxMinHeight: 60,
	textBoxFactor: 1.9,
	innerRadiusFallback: .6,
	labelOffsetMax: 32,
	labelOffsetFactor: .25,
	labelTextGap: 10,
	gridPasses: 8,
	fewNodesOffset: 30,
	fewNodes: 2,
	cellFactor: .9,
	debugCircleStroke: 1.5,
	debugCellStroke: 1
}, Tp = () => void 0;
function Ep(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = oa(n);
		e !== void 0 && t.set(e, n.size);
	}
	let n = ra(e).added().map((e) => ({
		sets: e,
		size: Math.min(t.get(e[0]) ?? 0, t.get(e[1]) ?? 0) / 4
	}));
	return [...e, ...n];
}
function em(e, t) {
	let n = vd(t.config.venn), r = wp, { width: i, height: a } = n, o = i / r.referenceWidth, s = t.theme.value(`fontFamily`), c = (e) => ({
		family: s,
		size: e,
		weight: 400
	}), l = {
		label: c(r.labelFontSize * o),
		text: c(r.textFontSize * o),
		title: c(r.titleFontSize)
	}, u = t.inline ? { inline: t.inline } : {}, d = {
		config: t.config,
		warn: t.warn ?? Tp,
		...u
	}, f = /* @__PURE__ */ new Map(), p = (e, n, r, i = !1) => {
		let a = i ? e.slice(1, -1) : e, o = `${i ? `m` : `p`}${a}`, s = f.get(o) ?? nn(a, { markdown: i }, d);
		return f.set(o, s), ve(s.text, n, r, t.measurer, {
			...u,
			...s,
			keepWords: !0
		});
	}, m = e.title === void 0 ? void 0 : p(e.title, l.title, 1 / 0, e.titleMarkdown), h = m ? r.titleHeight * o : 0, g = Math.max(0, a - h), _ = 2 * n.padding < Math.min(i, g) ? n.padding : 0, v = tm(e, t.warn ?? Tp), y = _p(v, {
		width: i,
		height: g,
		padding: _
	}), b = nm(v, y, (e, t, n) => om(e, l.label, t, (e, t, r) => p(e, t, r, n))), x = fa(e), ee = rm({
		drawn: v,
		solved: y,
		labels: b,
		styles: x,
		circleStroke: r.circleStroke * o
	}), S = /* @__PURE__ */ new Map();
	for (let e of v) S.set(wi(e.sets), e);
	let te = lm(e, S, y, {
		scale: o,
		labels: b,
		font: l.text,
		measure: p,
		styles: x
	}), C = n.useDebugLayout ? {
		circles: te.map((e) => e.inner),
		cells: te.flatMap((e) => e.nodes.map((e) => e.cell)),
		circleStroke: r.debugCircleStroke * o,
		cellStroke: r.debugCellStroke * o
	} : void 0, ne = m && cm(m, i / 2, r.titleBaseline * o), re = {
		width: i,
		height: a,
		offset: {
			x: 0,
			y: h
		},
		areas: ee,
		textAreas: te,
		...ne ? { title: ne } : {},
		...C ? { debug: C } : {}
	};
	return {
		...re,
		scale: o,
		titleHeight: h,
		padding: _,
		fonts: l,
		bounds: Cp([...Sp(re)].map(([, e]) => e))
	};
}
function tm(e, t) {
	let n = Ep(e.subsets.map((e) => ({
		sets: e.sets,
		size: Ei(e.size),
		ast: e.ast,
		...e.label === void 0 ? {} : { label: e.label },
		...e.markdown ? { markdown: e.markdown } : {}
	}))), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
	for (let e of n) {
		let t = oa(e);
		t !== void 0 && (i.add(t), e.size === 0 && r.add(t));
	}
	let a = /* @__PURE__ */ new Set();
	for (let t of e.subsets) {
		let e = oa(t);
		e !== void 0 && t.size === 0 && a.add(e);
	}
	if (a.size > 0) {
		let e = p([...a].map((e) => `\`${Ed(e)}\``)), n = a.size === 1;
		t({
			code: `VENN_ZERO_SET`,
			message: `Not drawn: ${n ? `set` : `sets`} ${e} of size 0, and every overlap with ${n ? `it` : `them`}. Give each set a size above 0.`
		});
	}
	return n.filter((e) => e.sets.every((e) => i.has(e) && !r.has(e)));
}
function nm(e, { circles: t, centres: n }, r) {
	let i = /* @__PURE__ */ new Map();
	for (let t of e) t.label && i.set(wi(t.sets), t);
	let a = /* @__PURE__ */ new Map(), o = [];
	for (let s of e) {
		let e = wi(s.sets);
		if (a.has(e)) continue;
		let c = im(n.get(e)), l = i.get(e), u = l?.label ?? oa(s);
		if (!c || u === void 0 || u === ``) {
			a.set(e, void 0);
			continue;
		}
		let d = sm(cm(r(u, t[s.sets[0]].radius, (l ?? s).markdown), Math.floor(c.x), Math.floor(c.y)), o);
		o.push(d), a.set(e, d);
	}
	return a;
}
function rm({ drawn: e, solved: t, labels: n, styles: r, circleStroke: i }) {
	let { circles: a, centres: o } = t, s = 0;
	return e.map((e) => {
		let t = wi(e.sets), c = e.sets.map((e) => a[e]), l = op(c), u = im(o.get(t)), d = n.get(t), f = r.get(t), p = {
			sets: e.sets,
			...e.ast === void 0 ? {} : { ast: e.ast },
			size: e.size,
			...l ? { path: l } : {},
			...u ? { centre: u } : {},
			...d ? { label: d } : {},
			...f ? { style: f } : {}
		};
		if (oa(e) === void 0) return {
			kind: `overlap`,
			...p
		};
		let { x: m, y: h, radius: g } = c[0], _ = s++;
		return {
			kind: `set`,
			...p,
			circle: {
				x: m,
				y: h,
				radius: g,
				strokeWidth: function(e, t) {
					let n = e === void 0 ? NaN : Number.parseFloat(e);
					return Number.isFinite(n) && n >= 0 ? n : t;
				}(f?.[`stroke-width`], i)
			},
			index: _,
			slot: vp(_)
		};
	});
}
function im(e) {
	return e && !e.disjoint ? {
		x: e.x,
		y: e.y
	} : void 0;
}
const am = /\\n|\r\n?|\n|<br\s*\/?>/gi;
function om(e, t, n, r) {
	let { maxLabelLines: i, labelWidthSteps: a } = wp, o = e.split(am), s = o.length > i ? [...o.slice(0, i - 1), o.slice(i - 1).join(` `)].join(`<br>`) : e, c = r(s, t, n);
	if (c.lines.length <= i) return c;
	let l = r(s, t, 1 / 0);
	if (l.lines.length >= i) return l;
	let u = n, d = l.width, f = l;
	for (let e = 0; e < a; e++) {
		let e = (u + d) / 2, n = r(s, t, e);
		n.lines.length <= i ? (d = e, f = n) : u = e;
	}
	return f;
}
function sm(e, t) {
	let n = e;
	for (;;) {
		let e = t.filter((e) => bp(n, e));
		if (e.length === 0) return n;
		n = {
			...n,
			y: Math.max(n.y, ...e.map((e) => e.y + e.height))
		};
	}
}
function cm(e, t, n) {
	return {
		x: t - e.width / 2,
		y: n - e.height / 2,
		width: e.width,
		height: e.height,
		text: e
	};
}
function lm(e, t, { circles: n, centres: r }, i) {
	let a = wp, { scale: o } = i, s = /* @__PURE__ */ new Map();
	for (let t of e.textNodes) {
		let e = wi(t.sets), n = s.get(e);
		n ? n.push(t) : s.set(e, [t]);
	}
	let c = [];
	for (let [e, l] of s) {
		let s = t.get(e), u = im(r.get(e));
		if (!s || !u) continue;
		let d = s.sets.map((e) => n[e]), f = Math.min(...d.map((e) => e.radius)), p = Math.min(...d.map((e) => e.radius - Math.hypot(u.x - e.x, u.y - e.y))), m = Number.isFinite(p) ? Math.max(0, p) : 0;
		m === 0 && Number.isFinite(f) && (m = f * a.innerRadiusFallback);
		let h = Math.max(a.textBoxMinWidth * o, m * a.textBoxFactor), g = Math.max(a.textBoxMinHeight * o, m * a.textBoxFactor), _ = s.label !== void 0 && s.label.length > 0 ? Math.min(a.labelOffsetMax * o, m * a.labelOffsetFactor) : 0, v = l.length <= a.fewNodes ? a.fewNodesOffset * o : 0, y = {
			x: u.x,
			y: u.y,
			radius: m
		}, b = {
			x: u.x - h / 2,
			y: u.y - g / 2 + _ + v,
			width: h,
			height: g
		}, x = Math.max(1, Math.ceil(Math.sqrt(l.length))), ee = {
			inner: y,
			v12: b,
			nodes: l,
			cols: x,
			rows: Math.max(1, Math.ceil(l.length / x)),
			own: i.labels.get(e)
		}, S = um(ee, b, i), te = dm(ee, S, i), C = te?.grid ?? b, ne = te ? um(te.cells, C, i) : S;
		c.push({
			sets: s.sets,
			inner: y,
			grid: C,
			nodes: ne
		});
	}
	return c;
}
function um(e, t, n) {
	let { cellFactor: r } = wp, i = t.width / e.cols, a = t.height / e.rows;
	return e.nodes.map((o, s) => {
		let c = s % e.cols, l = Math.floor(s / e.cols), u = t.x + i * (c + .5), d = t.y + a * (l + .5), f = i * r, p = a * r, m = n.measure(o.label ?? o.id, n.font, f, o.markdown), h = n.styles.get(wi([o.id]));
		return {
			ast: o.ast,
			id: o.id,
			cell: {
				x: t.x + i * c,
				y: t.y + a * l,
				width: i,
				height: a
			},
			box: {
				x: u - f / 2,
				y: d - p / 2,
				width: f,
				height: p
			},
			label: cm(m, u, d),
			...h ? { style: h } : {}
		};
	});
}
function dm(e, t, n) {
	let r = wp.labelTextGap * n.scale, i = [...n.labels.values()].filter((e) => e !== void 0), a = e.own ? [e.own] : i.filter((e) => t.some((t) => bp(t.label, e)));
	if (a.length === 0) return;
	let o = pm(e, n), s = (e) => Math.max(...e.map((e) => e.y + e.height + r)), c = fm(o, Math.max(o.v12.y, s(a)), n);
	for (;;) {
		let e = um(o, c, n).map((e) => e.box), t = i.filter((t) => e.some((e) => bp(e, t)));
		if (t.length === 0) return {
			cells: o,
			grid: c
		};
		c = fm(o, s(t), n);
	}
}
function fm(e, t, n) {
	let r = wp, { scale: i } = n, a = {
		width: r.textBoxMinWidth * i,
		height: r.textBoxMinHeight * i
	}, o = (t) => {
		let { texts: i, fits: o } = function(e, t, n, r) {
			let i = n / t * wp.cellFactor, a = e.nodes.map((e) => r.measure(e.label ?? e.id, r.font, i, e.markdown));
			return {
				texts: a,
				fits: a.every((e) => e.width <= i)
			};
		}(e, e.cols, t, n), s = Math.max(...i.map((e) => e.height));
		return {
			height: Math.max(a.height, e.rows * s / r.cellFactor),
			fits: o
		};
	}, s = e.v12.width, { height: c } = o(s);
	for (let n = 0; n < r.gridPasses; n++) {
		let n = Math.max(a.width, Math.min(s, mm(e.inner, t, c)));
		if (n >= s) break;
		let r = o(n);
		if (!r.fits || t + r.height > e.inner.y + e.inner.radius) break;
		s = n, c = r.height;
	}
	return {
		x: e.inner.x - s / 2,
		y: t,
		width: s,
		height: c
	};
}
function pm(e, t) {
	let n = Math.max(...e.nodes.map((e) => t.measure(e.label ?? e.id, t.font, 0, e.markdown).width)), r = Math.floor(e.v12.width * wp.cellFactor / n), i = Math.max(1, Math.min(e.cols, r));
	return i === e.cols ? e : {
		...e,
		cols: i,
		rows: Math.ceil(e.nodes.length / i)
	};
}
function mm(e, t, n) {
	let r = e.radius, i = t - e.y, a = i + n, o = a <= r ? Math.max(Math.abs(i), a) : Math.abs(i);
	return 2 * Math.sqrt(Math.max(0, r * r - o * o));
}
const P = {
	Venn: 16,
	Title: 17,
	Set: 18,
	Union: 19,
	Text: 20,
	Style: 21,
	IndentText: 22,
	IndentTextKeyword: 23,
	QuotedLabel: 24,
	Label: 25,
	Numeric: 26,
	HexColor: 27,
	RgbaColor: 28,
	RgbColor: 29,
	Identifier: 30,
	String: 31,
	Comma: 32,
	Colon: 33,
	Eof: 34
};
P.Venn, P.Title, P.Set, P.Union, P.Text, P.Style, P.IndentText, P.QuotedLabel, P.Label, P.Numeric, P.HexColor, P.RgbaColor, P.RgbColor, P.Identifier, P.String, P.Comma, P.Colon, P.Eof, D.Newline, D.Error;
const hm = {
	INITIAL: 0,
	BOL: 1
}, gm = [`INITIAL`, `bol`], _m = (e) => e === 35 || e === 10 || e === 59, vm = (e) => g(e) || e === 46;
function ym(e, t) {
	let n = t;
	for (; g(e.charCodeAt(n));) n++;
	return n;
}
function bm(e, t) {
	return e.charCodeAt(t) === 46 && g(e.charCodeAt(t + 1)) ? ym(e, t + 2) : t;
}
const xm = {
	charsPerToken: 4,
	crlf: `fold`,
	dropSpace: !0
};
function Sm(e, t, n, r) {
	let i = new Cm(e, t, n, xm), a = i.run(r), { mode: o } = i, s = (t, r, i) => {
		let a = mt(e, r, i, n);
		return t === P.QuotedLabel ? a.slice(2, -2) : t === P.Label ? a.slice(1, -1).trim() : a;
	};
	return {
		tokens: a,
		textOf: s,
		text: (e) => s(a.kind[e] ?? 0, a.start[e] ?? 0, a.end[e] ?? 0),
		...o === void 0 ? {} : { mode: o }
	};
}
var Cm = class extends it {
	indent = !1;
	started = !1;
	nextQuote = -2;
	nextLabelStop = -2;
	mode;
	prepare(e, { mask: t }) {
		return ga(e, t, (e) => this.source(e));
	}
	run(e) {
		this.trim();
		let t = e === void 0 ? void 0 : { lexed: (t, n, r) => {
			this.mode === void 0 && (t >= e || n > e) && (this.mode = r);
		} };
		return this.loop(t, gm), e !== void 0 && (this.mode ??= gm[this.state]), this.emit(P.Eof, this.len, this.len), this.trivia(this.src.length + 1), this.w.finish(this.src);
	}
	quote(e) {
		let t = this.nextQuote;
		return (t === -2 || t !== -1 && t < e) && (this.nextQuote = t = this.text.indexOf(`"`, e)), t;
	}
	labelStop(e) {
		let t = this.nextLabelStop;
		if (t === -2 || t < e) {
			for (t = e; t < this.n;) {
				let e = this.text.charCodeAt(t);
				if (e === 93 || e === 34) break;
				t++;
			}
			this.nextLabelStop = t;
		}
		return t;
	}
	keyword(e, t) {
		return this.literal(e, t) && !x(this.text.charCodeAt(t + e.length));
	}
	step(e) {
		let { text: t, p: n } = this, r = t.charCodeAt(n + 1);
		if (e === 37 && r === 37 && t.charCodeAt(n + 2) !== 123 || e !== 125 && r === 37 && t.charCodeAt(n + 2) === 37) this.emit(D.Comment, n, this.lineEnd(n + 1));
		else if (!(this.state === hm.BOL && this.bol(e))) {
			if (e === 10) {
				let e = n + 1;
				for (; t.charCodeAt(e) === 10;) e++;
				this.emit(D.Newline, n, e), this.state = hm.BOL;
			} else e === 37 && r === 37 ? this.emit(D.Comment, n, this.lineEnd(n + 2)) : h(e) ? this.p = this.blanks(n) : (!this.word(e) && !this.punctuation(e) && this.emit(D.Error, n, dt(t, n)), this.started = !0);
		}
	}
	bol(e) {
		let { p: t } = this;
		if (h(e)) {
			let e = this.blanks(t);
			return this.indent && this.keyword(`text`, e) ? (this.emit(P.IndentText, t, e), this.emit(P.IndentTextKeyword, e, e + 4), this.state = hm.INITIAL, !0) : (this.p = e, !0);
		}
		return e !== 10 && (this.indent = !1, this.state = hm.INITIAL, !0);
	}
	word(e) {
		let { p: t } = this;
		if (this.keywords(e)) return !0;
		if (e === 91) return this.label();
		let n = this.numeric(e);
		if (n > t) return this.emit(P.Numeric, t, n), !0;
		if (e === 35) return this.hex();
		if (Et(e) === 114 && this.rgb()) return !0;
		if (_(e) || e === 95) {
			let { text: e } = this, n = t + 1;
			for (let t = e.charCodeAt(n); x(t) || t === 45; t = e.charCodeAt(++n));
			return this.emit(P.Identifier, t, n), !0;
		}
		return !1;
	}
	keywords(e) {
		let { text: t, p: n } = this, r = Et(e);
		if (r === 116 && this.literal(`title`, n) && y(t.charCodeAt(n + 5)) && n + 6 < this.n && !_m(t.charCodeAt(n + 6))) {
			let e = n + 7;
			for (; e < this.n && !_m(t.charCodeAt(e));) e++;
			return this.emit(P.Title, n, e), !0;
		}
		return r === 118 && this.vennHeader(n) ? !0 : r === 115 && this.keyword(`set`, n) ? (this.indent = !0, this.token(P.Set, 3)) : r === 117 && this.keyword(`union`, n) ? (this.indent = !0, this.token(P.Union, 5)) : r === 116 && this.keyword(`text`, n) ? this.token(P.Text, 4) : r === 115 && this.keyword(`style`, n) ? this.token(P.Style, 5) : !1;
	}
	vennHeader(e) {
		return this.keyword(`venn-beta`, e) ? this.token(P.Venn, 9) : !this.started && this.keyword(`venn`, e) && this.text.charCodeAt(e + 4) !== 45 && this.token(P.Venn, 4);
	}
	label() {
		let { text: e, p: t } = this;
		if (e.charCodeAt(t + 1) === 34) {
			let n = this.quote(t + 2);
			return n === -1 || e.charCodeAt(n + 1) !== 93 ? !1 : (this.emit(P.QuotedLabel, t, n + 2), !0);
		}
		let n = this.labelStop(t + 1);
		return n === t + 1 || e.charCodeAt(n) !== 93 ? !1 : (this.emit(P.Label, t, n + 1), !0);
	}
	hex() {
		let { text: e, p: t } = this, n = t + 1;
		for (; n < t + 9 && St(e.charCodeAt(n));) n++;
		return n < t + 4 ? !1 : (this.emit(P.HexColor, t, n), !0);
	}
	rgb() {
		let { p: e } = this, t = this.literal(`rgba(`, e);
		if (!t && !this.literal(`rgb(`, e)) return !1;
		let n = t ? this.numbers(e + 5, 4) : this.numbers(e + 4, 3);
		return n < 0 ? !1 : (this.emit(t ? P.RgbaColor : P.RgbColor, e, n), !0);
	}
	punctuation(e) {
		let { p: t } = this;
		if (e === 34) {
			let e = this.quote(t + 1);
			return e !== -1 && (this.emit(P.String, t, e + 1), !0);
		}
		return e === 44 ? this.token(P.Comma, 1) : e === 58 && this.token(P.Colon, 1);
	}
	token(e, t) {
		return this.emit(e, this.p, this.p + t), !0;
	}
	numeric(e) {
		let { text: t, p: n } = this, r = e === 43 || e === 45 ? n + 1 : n;
		if (g(t.charCodeAt(r))) return bm(t, ym(t, r));
		let i = bm(t, r);
		return i > r ? i : n;
	}
	numbers(e, t) {
		let { text: n } = this, r = e;
		for (let e = 0; e < t; e++) {
			if (r = this.spaces(r), !vm(n.charCodeAt(r))) return -1;
			for (; vm(n.charCodeAt(r));) r++;
			if (r = this.spaces(r), n.charCodeAt(r) !== (e === t - 1 ? 41 : 44)) return -1;
			r++;
		}
		return r;
	}
};
function wm(e, t) {
	let n = (e) => [e.what, e.quote && t.quote(e.quote)].filter(Boolean).join(` `);
	Tm(e, t, n), Em(e, t, n), eh(e, t, n), t.subsets.length === 0 && !e.hasErrors && e.warning(`VENN_EMPTY`, "The diagram has no sets, so only its title is drawn. Add a set with `set A`.", t.header);
}
function Tm(e, { subsets: t }, n) {
	let r = /* @__PURE__ */ new Map(), i = [], a = /* @__PURE__ */ new Set(), o = [];
	for (let e of t) {
		let t = wi(e.value.sets), n = r.get(t);
		n ? (o.push(e), a.has(t) || (a.add(t), i.push(n))) : r.set(t, e);
	}
	let s = o[0];
	if (!s) return;
	let c = o.length === 1 ? `repeats an earlier one` : `repeat earlier ones`, l = [...o.slice(1).map((e) => ({
		message: `Also repeated: ${n(e)}.`,
		range: e.range
	})), ...i.map((e) => ({
		message: `First declared here: ${n(e)}.`,
		range: e.range
	}))];
	e.warning(`VENN_DUPLICATE`, `A set or overlap is declared more than once: ${p(o.map(n))} ${c}. Each copy is drawn, and the last size counts; declare each once.`, s.range, l.length > 0 ? { related: l } : void 0);
}
function Em(e, { subsets: t }, n) {
	let r = t.filter((e) => Ti(e.value.size)), i = r[0];
	if (!i) return;
	let a = r.some((e) => e.value.size > 0), o = a ? `A size below 0, or too large to lay out,` : `A size below 0`, s = a ? `Use a size of 0 or more, with at most 154 digits.` : `Use a size of 0 or more.`, c = r.slice(1).map((e) => ({
		message: `Also laid out as 0: ${n(e)}.`,
		range: e.range
	}));
	e.warning(`VENN_INVALID_SIZE`, `${o} is laid out as 0: ${p(r.map(n))}. ${s}`, i.range, c.length > 0 ? { related: c } : void 0);
}
function eh(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = (e) => {
		let t = r.get(e);
		return t === void 0 && r.set(e, t = wi(e)), t;
	}, a = /* @__PURE__ */ new Set();
	for (let { value: e } of t.subsets) a.add(i(e.sets));
	let o = ra(t.subsets.map((e) => e.value)), s = (e) => a.has(i(e)) || e.length === 2 && o.covers(e[0], e[1]), c = new Set(t.textNodes.map((e) => e.value.id)), l = t.textNodes.filter((e) => !s(e.value.sets));
	for (let e of t.styles) {
		let { targets: t } = e.value, n = t.length === 1 ? t[0] : void 0;
		!s(t) && !(n !== void 0 && c.has(n)) && l.push(e);
	}
	if (l.sort((e, t) => e.range.start - t.range.start), t.perOccurrence) {
		for (let t of l) th(e, t, n, (e) => a.has(wi([e])));
		return;
	}
	let u = l[0];
	if (!u) return;
	let d = l.length === 1 ? `names` : `name`, f = l.slice(1).map((e) => ({
		message: `Also not drawn: ${n(e)}.`,
		range: e.range
	}));
	e.warning(bd, `Not drawn: ${p(l.map(n))} ${d} no declared set, overlap or text node. Declare it with \`set\` or \`union\`.`, u.range, f.length > 0 ? { related: f } : void 0);
}
function th(e, t, n, r) {
	let i = t.ids ?? [], a = i.filter((e) => !r(e.name));
	for (let r of a) {
		let i = Ed(r.name);
		e.warning(bd, `Not drawn: no \`set ${i}\` declares \`${i}\`, which ${n(t)} names. Declare it with \`set ${i}\`.`, r.range);
	}
	let o = i[0], s = i[i.length - 1];
	if (a.length > 0 || !o || !s) return;
	let c = `union ${i.map((e) => Ed(e.name)).join(`,`)}`;
	e.warning(bd, `Not drawn: no \`${c}\` declares the overlap ${n(t)} names. Declare it with \`${c}\`.`, {
		start: o.range.start,
		end: s.range.end
	});
}
const nh = k(D.Comment, D.Directive, D.Space), rh = [
	P.Title,
	P.Set,
	P.Union,
	P.Text,
	P.IndentText,
	P.Style
], ih = k(...rh, D.Newline, P.Eof, D.EOF), ah = [P.Venn, D.Newline], oh = [
	...rh,
	D.Newline,
	P.Eof
], sh = [P.Venn, ...oh], ch = [P.IndentTextKeyword], lh = [P.Identifier, P.String], uh = k(...lh), dh = [P.Comma], fh = [P.QuotedLabel, P.Label], ph = k(...fh), mh = [P.Colon], hh = [P.Numeric], gh = [
	P.Numeric,
	P.Identifier,
	P.String
], _h = [P.Identifier], vh = [
	P.Identifier,
	P.Numeric,
	P.HexColor,
	P.RgbColor,
	P.RgbaColor
], yh = k(...vh), bh = [P.String, ...vh], xh = k(P.Comma, P.Colon, P.String, P.QuotedLabel, P.Label);
function Sh(e, t, n) {
	for (let r = 0; r < t.length; r++) {
		let i = t.start[r] ?? 0, a = t.end[r] ?? 0;
		if (i >= n) break;
		let o = t.kind[r] ?? D.EOF;
		if (o === D.Error) {
			let t = e.charCodeAt(i);
			if ((t === 34 || t === 91) && !/[\n\r]/.test(e.slice(i, n))) return t === 34 ? `string` : `label`;
		} else if (!(a < n)) {
			if (o === P.String && n < a) return `string`;
			if ((o === P.QuotedLabel || o === P.Label) && n < a) return `label`;
			if (o === P.Title && n > i + 5) return `title`;
		}
	}
}
const Ch = ["`venn` (or `venn-beta`)"], wh = [
	"`set`",
	"`union`",
	"`text`",
	"`style`",
	"`title`"
], Th = ["a set id such as `A` or `\"A b\"`"], Eh = ["a size such as `10`"], eg = ["the id of the text node, such as `t1`, `\"t 1\"` or `12`"], tg = ["a set, overlap or text node id such as `A`"], ng = ["a style such as `fill: #f00`"], rg = ["`:`"], ig = ["a value such as `red`, `#f00`, `2px` or `\"…\"`"], ag = "a venn diagram starts with `venn` (or `venn-beta`)", og = "`text` names its sets first, as in `text A t1`; an indented `text t1` right under a `set` or `union` takes its sets", sg = "each style is `key: value`, and a `,` separates them, as in `fill: red, color: blue`";
function cg(e, t = {}) {
	return new lg(e, t).parse();
}
var lg = class {
	src;
	options;
	pre;
	lexed;
	t;
	i = 0;
	st = new Te();
	probe;
	children = [];
	mentions = /* @__PURE__ */ new Map();
	styleCount = 0;
	subsets = [];
	textNodes = [];
	styles = [];
	knownSets = /* @__PURE__ */ new Set();
	currentSets;
	title;
	headerSeen = !1;
	headerReported = !1;
	headerRange;
	block;
	defined = {
		set: /* @__PURE__ */ new Set(),
		text: /* @__PURE__ */ new Set()
	};
	styleTargets = [];
	constructor(e, t) {
		this.src = e, this.options = t;
		let { pre: n, probe: r } = ha(e, t, this.st, xh);
		if (this.pre = n, this.probe = r, this.lexed = Sm(e, n.bodyStart, pa(e, n), t.probe), this.t = an(this.lexed.tokens, nh), r) {
			r.mode !== `frontMatter` && r.trivia(this.lexed.tokens);
			let t = r.offset;
			r.lexed(t, t, Sh(e, this.lexed.tokens, t) ?? this.lexed.mode ?? `INITIAL`);
		}
	}
	parse() {
		let { st: e, pre: t, src: n } = this;
		this.header(), this.document(), this.resolveStyleTargets(), wm(e.diagnostics, {
			subsets: this.subsets,
			textNodes: this.textNodes,
			styles: this.styles,
			header: this.headerRange ?? {
				start: t.bodyStart,
				end: t.bodyStart
			},
			quote: (e) => this.shown(e),
			perOccurrence: this.options.perOccurrence === !0
		}), e.diagnostics.list.sort((e, t) => e.range.start - t.range.start);
		let r = {
			subsets: this.subsets.map((e) => e.value),
			textNodes: this.textNodes.map((e) => e.value),
			styles: this.styles.map((e) => e.value),
			...ug(this.title, t.frontMatter?.title),
			warnings: _r(e)
		};
		return nr(e, r, {
			start: t.bodyStart,
			end: n.length,
			children: this.children
		}, this.lexed.tokens, this.options, this.probe);
	}
	kind(e = this.i) {
		return this.t.kind[e] ?? D.EOF;
	}
	range(e = this.i) {
		let t = Math.min(e, this.t.length - 1);
		return {
			start: this.t.start[t] ?? 0,
			end: this.t.end[t] ?? 0
		};
	}
	raw(e = this.i) {
		return e >= this.t.length ? `` : this.lexed.textOf(this.kind(e), this.t.start[e] ?? 0, this.t.end[e] ?? 0);
	}
	tested(e, t = this.i) {
		yr(this.probe, this.t, t, e, this.pre.bodyStart);
	}
	is(e, t = this.i) {
		return e[this.kind(t)] === 1;
	}
	atEnd(e = this.i) {
		let t = this.kind(e);
		if (t === D.EOF || t === P.Eof) return !0;
		let n = this.range(e);
		return t === D.Newline && n.start === n.end;
	}
	id(e) {
		let t = (this.mentions.get(e) ?? 0) + 1;
		return this.mentions.set(e, t), t === 1 ? e : `${e}@${t}`;
	}
	name(e = this.i) {
		return {
			name: Cd(this.raw(e)),
			range: this.range(e)
		};
	}
	markdownId(e) {
		return or(this.src.slice(e.range.start, e.range.end));
	}
	shown(e) {
		let t = this.src.slice(e.start, e.end).trim(), n = t.split(/\r\n?|\n/, 1)[0] ?? ``;
		return n.length > 24 || n !== t ? `\`${n.slice(0, 24)}…\`` : `\`${n}\``;
	}
	found() {
		return this.atEnd() ? `the end of the text` : this.kind() === D.Newline ? `a line break` : this.shown(this.range());
	}
	fail(e, t) {
		throw this.kind() === D.Error ? (this.badCharacters(), O) : (this.st.diagnostics.unexpected(`UNEXPECTED`, this.range(), [...e], this.found(), void 0, t), O);
	}
	explain(e) {
		let t = this.kind();
		if (t === P.Venn) return "`venn` (or `venn-beta`) starts the diagram and comes only once";
		if (e?.type === `Set` && (t === P.Comma || this.is(uh))) return "a `set` names one set; write an overlap as `union A,B`";
		if (this.is(ph)) return e?.type === `Text` ? "a text node whose id is a number takes no label; quote the id, as in `\"12\"`" : "a label goes right after its id, as in `set A[\"Alpha\"]`";
		if (t === P.Colon) return "a size goes after the id or the label, as in `set A:10` or `set A[\"Alpha\"]:10`";
	}
	badCharacters() {
		let e = this.range(), t = e.end;
		for (let e = this.i + 1; this.kind(e) === D.Error && this.range(e).start === t; e++) t = this.range(e).end;
		let { src: n } = this, r = n.slice(e.start, t), i = this.st.diagnostics, a = r.charAt(0);
		if (a === `"`) {
			i.error(`UNCLOSED_STRING`, "Unclosed string: the `\"` has no closing `\"`. Add `\"` after the text.", e);
			return;
		}
		if (a === `[`) {
			let t = e.start + 1;
			for (; t < n.length && n[t] !== `]` && n[t] !== `"` && n[t] !== `
`;) t++;
			t === e.start + 1 && n[t] === `]` ? i.error(`UNEXPECTED_CHARACTER`, "Empty label `[]`: write its text between the brackets, or leave the label out.", {
				start: e.start,
				end: t + 1
			}) : n[t] === `"` ? i.error(`UNEXPECTED_CHARACTER`, "A label with a `\"` in it is quoted whole, as in `[\"a label\"]`, and holds no other `\"`.", e) : i.error(`UNCLOSED_LABEL`, "Unclosed label: the `[` has no closing `]`. Add `]` after the label.", e);
			return;
		}
		let o = r.length > 24 ? `${r.slice(0, 24)}…` : r, s = fg(r);
		i.error(`UNEXPECTED_CHARACTER`, `Unexpected character \`${o}\`${s ? `; ${s}` : ``}.`, {
			start: e.start,
			end: t
		});
	}
	recover(e) {
		this.probe?.freeze();
		let t = this.i > e && this.is(ih) ? this.i : this.i + 1;
		this.i = on(this.t, Math.min(t, this.t.length), ih);
	}
	statement(e) {
		let t = this.i;
		try {
			return e();
		} catch (e) {
			if (e !== O) throw e;
			this.recover(t);
		}
	}
	header() {
		for (; this.tested(ah), !(this.kind() !== D.Newline || this.atEnd());) this.i++;
		this.kind() === P.Venn ? this.takeHeader() : this.statement(() => this.fail(Ch, ag)), this.headerReported = !0;
	}
	takeHeader() {
		let e = this.range(this.i++);
		this.headerSeen = !0, this.headerRange = e, this.st.statement(`header`, e);
	}
	document() {
		let e;
		for (;;) {
			if (this.tested(this.headerSeen ? oh : sh), this.atEnd()) return;
			let t = this.kind();
			if (t === D.Newline) {
				e = void 0, this.i++;
				continue;
			}
			if (t === P.Venn && !this.headerSeen) {
				this.takeHeader();
				continue;
			}
			t !== P.IndentText && (this.block = void 0);
			let n = e;
			e = this.statement(() => t === P.Title ? this.titleStatement() : t === P.Set ? this.setStatement() : t === P.Union ? this.unionStatement() : t === P.Text ? this.textStatement() : t === P.IndentText ? this.indentedText() : t === P.Style ? this.styleStatement() : ((this.headerSeen || this.headerReported) && this.fail(wh, this.explain(n)), this.fail(Ch, ag)));
		}
	}
	ident(e, t) {
		return this.tested(lh), this.is(uh) || this.fail(e, t), this.name(this.i++);
	}
	ids(e, t) {
		let n = [this.ident(e, t)];
		for (; this.tested(dh), this.kind() === P.Comma;) this.i++, n.push(this.ident(e, t));
		return n;
	}
	label(e) {
		if (this.tested(fh), !this.is(ph)) return { end: e };
		let t = this.raw(), n = this.range(this.i++), r = this.src.slice(n.start + 1, n.end - 1), i = or(r) ? { markdown: !0 } : {};
		return t ? {
			label: Cd(t),
			...i,
			end: n.end
		} : { end: n.end };
	}
	tail(e) {
		let t = this.label(e);
		return this.tested(mh), this.kind() === P.Colon && (this.i++, this.tested(hh), this.kind() !== P.Numeric && this.fail(Eh, "a size is a number, as in `set A:10` or `set A:2.5`"), t.size = Number.parseFloat(this.raw()), t.end = this.range(this.i++).end), t;
	}
	titleStatement() {
		let e = this.range(), t = this.raw(this.i++).slice(6);
		this.title = t;
		let n = {
			id: this.id(`title`),
			type: `Title`,
			range: e,
			text: t
		};
		return this.children.push(n), this.st.statement(`title`, e), n;
	}
	setStatement() {
		let e = this.range(this.i++).start, t = this.ident(Th), n = this.tail(t.range.end), r = {
			start: e,
			end: n.end
		}, i = {
			id: this.id(`set:${xd(t.name)}`),
			type: `Set`,
			range: r,
			name: t,
			...dg(n)
		};
		this.children.push(i), this.symbol(`set`, t), this.knownSets.add(t.name), this.block = this.st.statement(`set`, { ...r });
		let a = n.label === void 0 ? this.markdownId(t) : n.markdown === !0;
		return this.addSubset({
			ast: i.id,
			sets: [t.name],
			written: 1,
			tail: n,
			range: r,
			drawn: a
		}), i;
	}
	unionStatement() {
		let e = this.range(this.i++).start, t = this.ids(Th), n = this.tail(t[t.length - 1]?.range.end ?? e), r = {
			start: e,
			end: n.end
		}, i = t.map((e) => e.name).sort(), a = {
			id: this.id(`union:${i.map(xd).join(`+`)}`),
			type: `Union`,
			range: r,
			members: t,
			...dg(n)
		};
		this.children.push(a);
		for (let e of t) this.symbol(`set`, e, `ref`);
		this.block = this.st.statement(`union`, { ...r }), this.currentSets = void 0;
		let o = this.st.diagnostics;
		if (t.length < 2) return o.error(`VENN_UNION_ONE_SET`, "union requires multiple identifiers: a `union` is the overlap of two or more sets, as in `union A,B`.", r), a;
		let s = t.filter((e) => !this.knownSets.has(e.name)), c = s[0];
		if (c) {
			let e = s.map((e) => e.name).join(`, `);
			return o.error(`VENN_UNKNOWN_SET`, `unknown set identifier: ${e}. A \`union\` names sets declared before it, as in \`set ${Ed(c.name)}\`.`, c.range), a;
		}
		let l = n.markdown === !0;
		return this.addSubset({
			ast: a.id,
			sets: i,
			written: t.length,
			tail: n,
			range: r,
			drawn: l
		}), a;
	}
	textStatement() {
		let e = this.range(this.i++).start, t = this.ids(Th, og);
		for (let e of t) this.symbol(`set`, e, `ref`);
		let n = t.map((e) => e.name).sort();
		return this.textTail(e, n, t, !1);
	}
	indentedText() {
		this.i++;
		let e = this.range().start;
		return this.tested(ch), this.kind() === P.IndentTextKeyword && this.i++, this.textTail(e, this.currentSets, [], !0);
	}
	textTail(e, t, n, r) {
		this.tested(gh);
		let i = this.kind() === P.Numeric;
		!i && !this.is(uh) && this.fail(eg, r ? void 0 : og);
		let a = this.name(this.i++), { label: o, end: s, markdown: c } = i ? { end: a.range.end } : this.label(a.range.end), l = o === void 0 ? !i && this.markdownId(a) : c === !0, u = {
			start: e,
			end: s
		}, d = {
			id: this.id(`text:${xd(a.name)}`),
			type: `Text`,
			range: u,
			indented: r,
			members: n,
			name: a,
			...o === void 0 ? {} : { label: o }
		};
		if (this.children.push(d), this.symbol(`text`, a), r && this.block ? ((this.block.children ??= []).push({
			kind: `text`,
			range: u
		}), this.block.range.end = s) : this.st.statement(`text`, u), t === void 0) return d;
		let f = {
			ast: d.id,
			sets: t,
			id: a.name,
			...o === void 0 ? {} : { label: o },
			...l ? { markdown: !0 } : {}
		};
		return this.textNodes.push({
			value: f,
			range: u,
			what: `the text node`,
			quote: a.range,
			ids: n
		}), this.counted(u), d;
	}
	styleStatement() {
		let e = this.range(this.i++).start, t = this.ids(tg), n = [this.field()];
		for (; this.tested(dh), this.kind() === P.Comma;) this.i++, n.push(this.field());
		let r = {
			start: e,
			end: n[n.length - 1]?.valueRange.end ?? e
		}, i = {
			id: `style:${++this.styleCount}`,
			type: `Style`,
			range: r,
			targets: t,
			fields: n
		};
		this.children.push(i), this.st.statement(`style`, r);
		let a = t.length === 1 ? t[0] : void 0;
		if (a) this.styleTargets.push(a);
		else for (let e of t) this.symbol(`set`, e, `ref`);
		let o = {};
		for (let e of n) o[e.key] = e.value;
		let s = {
			ast: i.id,
			targets: t.map((e) => e.name).sort(),
			properties: o
		};
		return this.styles.push({
			value: s,
			range: r,
			what: `the style`,
			ids: t
		}), i;
	}
	field() {
		this.tested(_h), this.kind() !== P.Identifier && this.fail(ng, sg);
		let e = this.range(), t = this.raw(this.i++);
		if (this.tested(mh), this.kind() !== P.Colon && this.fail(rg, sg), this.i++, this.tested(bh), this.kind() === P.String) {
			let n = this.range();
			return {
				key: t,
				keyRange: e,
				value: Cd(this.raw(this.i++)),
				valueRange: n
			};
		}
		this.is(yh) || this.fail(ig);
		let n = this.range().start, r = [], i = n;
		for (; this.is(yh);) r.push(this.raw()), i = this.range(this.i++).end, this.tested(vh);
		return {
			key: t,
			keyRange: e,
			value: Cd(r.join(` `)),
			valueRange: {
				start: n,
				end: i
			}
		};
	}
	addSubset({ ast: e, sets: t, written: n, tail: r, range: i, drawn: a }) {
		this.currentSets = t;
		let o = {
			ast: e,
			sets: t,
			size: r.size ?? 10 / n ** 2,
			...r.size === void 0 && { defaultSize: !0 },
			...r.label === void 0 ? {} : { label: r.label },
			...a ? { markdown: !0 } : {}
		};
		this.subsets.push({
			value: o,
			range: i,
			quote: i
		}), this.counted(i);
	}
	counted(e) {
		let t = this.subsets.length + this.textNodes.length, { maxNodes: n } = this.options;
		c(this.st.diagnostics, `maxNodes`, t, n, `sets, unions and text nodes`, e);
	}
	symbol(e, t, n) {
		let r = this.defined[e], i = n ?? (r.has(t.name) ? `ref` : `def`);
		i === `def` && r.add(t.name), this.st.symbol(t.name, e, t.range, i);
	}
	resolveStyleTargets() {
		for (let e of this.styleTargets) {
			let t = !this.defined.set.has(e.name) && this.defined.text.has(e.name);
			this.st.symbol(e.name, t ? `text` : `set`, e.range, `ref`);
		}
	}
};
function ug(e, t) {
	let n = e === void 0 ? `` : function(e) {
		let t = e.trim();
		return Sd(t) ? t.slice(1, -1) : e;
	}(e);
	return n ? or(e.trim()) ? {
		title: n,
		titleMarkdown: !0
	} : { title: n } : t ? { title: t } : {};
}
function dg(e) {
	return {
		...e.label === void 0 ? {} : { label: e.label },
		...e.size === void 0 ? {} : { size: e.size }
	};
}
function fg(e) {
	if (e === `;`) return "`;` is not venn syntax: a statement ends at the line end";
	if (e.charCodeAt(0) > 127) return "an id is letters, digits, `_` and `-`, starting with a letter or `_`; quote any other id, as in `set \"Ä b\"`";
	if (e.startsWith(`.`)) return "a number has digits after its `.`, as in `1.5`";
	if (e.startsWith(`{`) || e.startsWith(`(`)) return "a venn statement takes no brackets but a `[label]`";
}
const pg = /[\w-]/;
function mg(e, t = w(e)) {
	let n = l(e, t);
	return e.startsWith(`venn-beta`, n) ? !0 : e.startsWith(`venn`, n) && !pg.test(e.charAt(n + 4));
}
const hg = (e, t) => m(ce(oe(e), 0, t), e[3]), gg = (e) => te(e) < .5, _g = {
	circleFillOpacity: .1,
	circleStrokeOpacity: .95,
	overlapFillOpacity: 1,
	labelShift: 30,
	background: `#f4f4f4`,
	debugCircle: `purple`,
	debugCell: `teal`,
	debugCircleDash: [6, 4],
	debugCellDash: [4, 3]
}, vg = [
	`fill`,
	`fill-opacity`,
	`stroke`,
	`color`
], yg = {};
function bg(e) {
	let { theme: t } = e, n = /* @__PURE__ */ new Map(), r = (t) => {
		let r = t ?? yg, i = n.get(r);
		if (i) return i;
		let a = vg.flatMap((e) => r[e] === void 0 ? [] : [`${e}:${r[e]}`]), { shape: o, text: s } = me(a, e.warn);
		return i = {
			...o.fill === void 0 ? {} : { fill: o.fill },
			...o[`fill-opacity`] === void 0 ? {} : { fillOpacity: o[`fill-opacity`] },
			...o.stroke === void 0 ? {} : { stroke: o.stroke },
			...s.fill === void 0 ? {} : { color: s.fill }
		}, n.set(r, i), i;
	}, i = Sn(e.config), a = (e) => i.has(e), s = t.palette(`borderColorArray`), c = (e) => {
		let n = yp(e);
		if (s.length > 0 && !a(n)) {
			let t = s[e % s.length];
			return {
				paint: t,
				rgba: re(t)
			};
		}
		if (t.value(n) !== `currentColor`) return {
			paint: t.color(n),
			rgba: t.rgba(n)
		};
	}, l = [];
	for (let e = 0; e < 8; e++) {
		let t = c(e);
		t && l.push(t);
	}
	let u = (e) => l.length > 0 ? l[e % l.length] : {
		paint: t.color(`primaryColor`),
		rgba: t.rgba(`primaryColor`)
	}, f = t.rgba(`background`) ?? re(_g.background), p = gg(f) ? _g.labelShift : -_g.labelShift, m, h = () => m ??= t.color(`vennSetTextColor`), g = (e) => (e && o(d(hg(e, p)))) ?? h();
	return {
		circle(e, t) {
			let n = r(e), i = n.fill ? {
				paint: n.fill,
				rgba: re(n.fill)
			} : u(t);
			return {
				fill: i.paint,
				fillOpacity: n.fillOpacity ?? _g.circleFillOpacity,
				stroke: n.stroke ?? i.paint,
				label: n.color ?? g(i.rgba)
			};
		},
		overlap(e) {
			let t = r(e);
			return {
				...t.fill ? { fill: t.fill } : {},
				label: t.color ?? h()
			};
		},
		textNode: (e) => r(e).color ?? h(),
		title: () => t.color(`vennTitleTextColor`)
	};
}
const xg = (e) => e.path !== void 0;
function Sg(e, t, n, r) {
	let i = bg(n), a = t.areas.filter(xg).map((e) => e.kind === `set` ? {
		area: e,
		circle: i.circle(e.style, e.index)
	} : {
		area: e,
		overlap: i.overlap(e.style)
	}), o = t.textAreas.map((e) => e.nodes.map((e) => i.textNode(e.style))), s = t.title && i.title(), c = {
		w: r,
		layout: t,
		areas: a,
		textNodes: o
	};
	e_(e, c, n), t.title && s && Eg(r, t.title, {
		class: `venn-title`,
		"data-id": `title`,
		"font-size": t.fonts.title.size,
		fill: s
	}), r.open(`g`, { transform: E(t.offset.x, t.offset.y) });
	for (let e of a) wg(c, e);
	e.textNodes.length > 0 && Tg(c), r.close(), r.close();
}
function Cg(e, t) {
	let n = e.path().moveTo(t.start.x, t.start.y);
	for (let e of t.arcs) n.arcTo(e.radius, e.radius, 0, e.large, e.sweep, e.to.x, e.to.y);
	return n.done();
}
function wg({ w: e, layout: t }, n) {
	let { area: r } = n, i = r.sets.join(`_`);
	e.open(`g`, {
		class: r.kind === `set` ? `venn-area venn-circle venn-set-${r.slot}` : `venn-area venn-intersection`,
		"data-venn-sets": i,
		"data-id": i,
		"data-ast": r.ast
	});
	let a = Cg(e, r.path), o;
	if (`circle` in n) {
		let t = n.circle;
		e.outline(`node`, `path`, {
			d: a,
			fill: t.fill,
			"fill-opacity": t.fillOpacity,
			stroke: t.stroke,
			"stroke-width": n.area.circle.strokeWidth,
			"stroke-opacity": _g.circleStrokeOpacity
		}), o = t.label;
	} else {
		let t = n.overlap;
		t.fill ? e.outline(`node`, `path`, {
			d: a,
			fill: t.fill,
			"fill-opacity": _g.overlapFillOpacity
		}) : e.leaf(`path`, {
			d: a,
			fill: `transparent`,
			"fill-opacity": 0
		}), o = t.label;
	}
	r.label && Eg(e, r.label, {
		class: `label`,
		"data-id": i,
		"font-size": t.fonts.label.size,
		fill: o
	}), e.close();
}
function Tg({ w: e, layout: t, textNodes: n }) {
	let r = t.debug, i = (e) => e.map((e) => e * t.scale).join(` `);
	e.open(`g`, { class: `venn-text-nodes` }), t.textAreas.forEach((a, o) => {
		e.open(`g`, {
			class: `venn-text-area`,
			"font-size": t.fonts.text.size
		}), r && e.leaf(`circle`, {
			class: `venn-text-debug-circle`,
			cx: a.inner.x,
			cy: a.inner.y,
			r: a.inner.radius,
			fill: `none`,
			stroke: yt(_g.debugCircle),
			"stroke-width": r.circleStroke,
			"stroke-dasharray": i(_g.debugCircleDash)
		}), a.nodes.forEach((t, a) => {
			r && e.leaf(`rect`, {
				class: `venn-text-debug-cell`,
				x: t.cell.x,
				y: t.cell.y,
				width: t.cell.width,
				height: t.cell.height,
				fill: `none`,
				stroke: yt(_g.debugCell),
				"stroke-width": r.cellStroke,
				"stroke-dasharray": i(_g.debugCellDash)
			}), Eg(e, t.label, {
				class: `venn-text-node`,
				"data-id": t.id,
				"data-ast": t.ast,
				fill: n[o][a]
			});
		}), e.close();
	}), e.close();
}
function Eg(e, t, n) {
	e.label(t.text, t.x + t.width / 2, t.y + t.height / 2, n);
}
function e_(e, { w: t, layout: n }, r) {
	let { theme: i, config: a } = r, o = i.font();
	en(t, r, {
		name: `venn`,
		viewBox: n.bounds,
		maxWidth: a.venn?.useMaxWidth !== !1,
		title: e.title,
		attrs: { "font-family": o }
	});
}
const t_ = function(e) {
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
}(`venn1 vn1 color - venn2 vn2 color - venn3 vn3 color - venn4 vn4 color - venn5 vn5 color - venn6 vn6 color - venn7 vn7 color - venn8 vn8 color - vennTitleTextColor vnt color - vennSetTextColor vns color -`);
function n_(e) {
	let t = {};
	for (let n = 0; n < 8; n++) t[yp(n)] = e(n);
	return t;
}
const r_ = [
	`darkenHsl(canvasItemBkg, 30%)`,
	`darkenHsl(badgeBkg, 30%)`,
	`darkenHsl(canvasItemBkg3, 40%)`,
	`literal(darkenHsl(adjustHue(canvasItemBkg, 60), 30%))`,
	`literal(darkenHsl(adjustHue(canvasItemBkg, -60), 30%))`,
	`literal(darkenHsl(adjustHue(badgeBkg, 60), 30%))`,
	`literal(darkenHsl(adjustHue(canvasItemBkg, 120), 30%))`,
	`literal(darkenHsl(adjustHue(badgeBkg, 120), 30%))`
], i_ = {
	vars: t_,
	rules: { light: {
		vennTitleTextColor: `ifSet(titleColor, inline(titleColor, ifSet(tertiaryTextColor, inline(tertiaryTextColor, invert(tertiaryColor)))))`,
		vennSetTextColor: `textColor`
	} },
	families: { classic: {
		rules: n_((e) => r_[e]),
		dark: { rules: n_((e) => `literal(lightenHsl(cScale${e}, 30%))`) }
	} }
}, a_ = {
	id: `venn`,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	configDefaults: function(e) {
		let { padding: t, ...n } = e;
		return n;
	}(yd),
	detector: (e) => mg(e),
	parse: (e, t) => cg(e, {
		preprocessed: t.preprocessed,
		maxNodes: (t.limits ?? ae(t.config)).maxNodes
	}),
	labels: function(e) {
		let t = [];
		e.title !== void 0 && t.push(e.title);
		for (let n of e.subsets) {
			let e = n.label ?? oa(n);
			e !== void 0 && t.push(e);
		}
		for (let n of e.textNodes) t.push(n.label ?? n.id);
		return t;
	},
	layout: (e, t) => em(e, t),
	render: (e, t, n, r) => Sg(e, t, n, r),
	theme: i_
};
var o_ = e({
	default: () => a_,
	venn: () => a_
});
const s_ = `WARDLEY_LINK_DROPPED`, c_ = `WARDLEY_CONFIG_INVALID`, l_ = {
	useMaxWidth: !0,
	width: 900,
	height: 600,
	padding: 48,
	nodeRadius: 6,
	nodeLabelOffset: 8,
	axisFontSize: 12,
	labelFontSize: 10,
	showGrid: !1
}, u_ = `wardley-beta`;
function d_(e) {
	return e[u_];
}
const f_ = l_, p_ = {
	min: 1,
	wants: `a number of 1 or more`
}, m_ = {
	width: p_,
	height: p_,
	padding: we,
	nodeRadius: {
		min: Number.MIN_VALUE,
		wants: `a number above 0`
	},
	nodeLabelOffset: we,
	axisFontSize: we,
	labelFontSize: we
};
function h_(e, t, n) {
	let r = e ?? {}, i = 0, a = pt(u_, c_, e, (e) => {
		i++, n(e);
	}, !0), o = (e) => a(e, f_[e], m_[e]), s = o(`width`), c = o(`height`);
	if (t) {
		let e = [`width`, `height`].filter((e) => !(t[e] >= 1));
		e.includes(`width`) || (s = t.width), e.includes(`height`) || (c = t.height), e.length > 0 && n({
			code: c_,
			message: `size [${t.width}, ${t.height}] has a ${e.join(` and a `)} below 1; using ${s} × ${c}`,
			astIds: [t.astId]
		});
	}
	let l = i;
	return {
		width: s,
		height: c,
		padding: g_(o(`padding`), {
			width: s,
			height: c
		}, (e) => {
			i === l && n({
				code: c_,
				message: e,
				path: `${u_}.padding`
			});
		}),
		nodeRadius: o(`nodeRadius`),
		nodeLabelOffset: o(`nodeLabelOffset`),
		axisFontSize: o(`axisFontSize`),
		labelFontSize: o(`labelFontSize`),
		showGrid: r.showGrid === void 0 ? f_.showGrid : !!r.showGrid
	};
}
function g_(e, t, n) {
	let r = (e) => e * 2 < Math.min(t.width, t.height);
	if (r(e)) return e;
	let i = r(f_.padding) ? f_.padding : 0;
	return n(`the padding ${e} leaves no chart on a ${t.width} × ${t.height} canvas; using ${i}`), i;
}
const __ = Math.PI / 180;
function v_(e, t, n) {
	if (n === 0) return e;
	let r = n * __, i = Math.cos(r), a = Math.sin(r), o = e.x - t.x, s = e.y - t.y;
	return {
		x: t.x + o * i - s * a,
		y: t.y + o * a + s * i
	};
}
function y_(e) {
	return [
		{
			x: e.x,
			y: e.y
		},
		{
			x: e.x + e.width,
			y: e.y
		},
		{
			x: e.x + e.width,
			y: e.y + e.height
		},
		{
			x: e.x,
			y: e.y + e.height
		}
	];
}
function b_(e) {
	return y_(e).map((t) => v_(t, e.at, e.rotate));
}
var x_ = class extends tt {
	point(e) {
		this.add({
			x: e.x,
			y: e.y,
			width: 0,
			height: 0
		});
	}
	disc(e, t) {
		this.add({
			x: e.x - t,
			y: e.y - t,
			width: 2 * t,
			height: 2 * t
		});
	}
	line(e, t, n) {
		this.disc(e, n / 2), this.disc(t, n / 2);
	}
	framed(e, t) {
		let n = t / 2;
		this.add({
			x: e.x - n,
			y: e.y - n,
			width: e.width + t,
			height: e.height + t
		});
	}
	text(e) {
		for (let t of b_(e)) this.point(t);
	}
};
const S_ = [
	`Genesis`,
	`Custom Built`,
	`Product`,
	`Commodity`
], C_ = {
	x: `Evolution`,
	y: `Visibility`
}, F = {
	title: {
		yFactor: .5,
		fontScale: 1.05
	},
	axis: {
		stroke: 1,
		xLabelFactor: .25,
		yLabelFactor: 1 / 3,
		yLabelRotate: -90
	},
	stage: {
		fontDelta: 2,
		labelDivisor: 1.5,
		stroke: 1,
		dash: `5 5`,
		opacity: .8
	},
	grid: {
		divisions: 4,
		stroke: 1,
		dash: `2 6`
	},
	pipeline: {
		pad: 15,
		heightFactor: 4,
		radius: 4,
		stroke: 1.5,
		squareFactor: 1.6,
		lift: 1 / 6,
		joinStroke: 1,
		joinDash: `4 4`
	},
	link: {
		stroke: 1,
		dash: `6 6`,
		labelOffset: 8,
		flipAngle: 90
	},
	trend: {
		stroke: 1,
		dash: `4 4`,
		gap: 2
	},
	head: {
		link: 5,
		trend: 6,
		tip: .1,
		base: .9
	},
	node: {
		stroke: 1,
		overlayFactor: 2,
		dotFactor: .7,
		spreadFactor: 1.2,
		spreadAngle: Math.PI / 6,
		dotStroke: 2,
		inertiaWidth: 6,
		inertiaGap: 15,
		inertiaStrategyGap: 10,
		strategyShift: 10,
		anchorLift: 3
	},
	annotation: {
		radius: 10,
		stroke: 1.5,
		numberFontSize: 10,
		fontSize: 11,
		lineHeight: 16,
		padding: 10,
		extraWidth: 105,
		boxRadius: 4,
		boxStroke: 1.5
	},
	note: { fontSize: 11 },
	accelerator: {
		width: 60,
		height: 30,
		head: 20,
		flare: 8,
		stroke: 1,
		labelGap: 15,
		fontSize: 10
	}
}, w_ = () => void 0;
function T_(e, t) {
	let n = t.warn ?? w_, r = h_(d_(t.config), e.size, n), { width: i, height: a, padding: o } = r, s = i - o * 2, c = a - o * 2, l = {
		config: r,
		chartWidth: s,
		chartHeight: c,
		x: (e) => o + e / 100 * s,
		y: (e) => a - o - e / 100 * c
	}, u = t1(t, E_(r, t.theme.value(`fontFamily`))), { fonts: d } = u, f = e.drawnTitle ? u.place({
		text: e.drawnTitle,
		font: d.title,
		at: {
			x: i / 2,
			y: o * F.title.yFactor
		},
		anchor: `middle`,
		baseline: `middle`
	}) : void 0, p = {
		x: {
			from: {
				x: o,
				y: a - o
			},
			to: {
				x: i - o,
				y: a - o
			}
		},
		y: {
			from: {
				x: o,
				y: o
			},
			to: {
				x: o,
				y: a - o
			}
		},
		xLabel: u.place({
			text: C_.x,
			font: d.axis,
			at: {
				x: o + s / 2,
				y: a - o * F.axis.xLabelFactor
			},
			anchor: `middle`,
			baseline: `auto`
		}),
		yLabel: u.place({
			text: C_.y,
			font: d.axis,
			at: {
				x: o * F.axis.yLabelFactor,
				y: o + c / 2
			},
			anchor: `middle`,
			baseline: `auto`,
			rotate: F.axis.yLabelRotate
		})
	}, m = n1({
		model: e,
		frame: l,
		type: u,
		warn: n
	}), h = r.showGrid ? r1(l) : [], g = {
		config: r,
		square: r.nodeRadius * F.pipeline.squareFactor,
		type: u,
		byId: new Map(e.nodes.map((e) => [e.id, e]))
	}, { pipelines: _, positions: v } = i1(e, new Map(e.nodes.map((e) => [e.id, {
		x: l.x(e.x),
		y: l.y(e.y)
	}])), g), y = s1(e, v, g, n), b = c1(e, v, l), x = e.nodes.map((e) => l1(e, v.get(e.id), g)), ee = e.annotations.map((e) => {
		let t = {
			x: l.x(e.x),
			y: l.y(e.y)
		};
		return {
			ast: e.astId,
			number: e.number,
			point: t,
			radius: F.annotation.radius,
			label: u.place({
				text: String(e.number),
				font: d.annotationNumber,
				at: t,
				anchor: `middle`,
				baseline: `central`
			})
		};
	}), S = d1(e, l, u), te = e.notes.map((e) => ({
		ast: e.astId,
		label: u.place({
			text: e.drawn,
			font: d.note,
			at: {
				x: l.x(e.x),
				y: l.y(e.y)
			},
			anchor: `start`,
			baseline: `auto`
		})
	})), C = (e, t) => e.map((e) => f1({
		accelerator: e,
		direction: t,
		frame: l,
		type: u
	})), ne = {
		width: i,
		height: a,
		padding: o,
		nodeRadius: r.nodeRadius,
		chart: {
			x: o,
			y: o,
			width: s,
			height: c
		},
		...f ? { title: f } : {},
		axes: p,
		stages: m,
		grid: h,
		pipelines: _,
		links: y,
		trends: b,
		nodes: x,
		annotations: ee,
		...S ? { annotationsBox: S } : {},
		notes: te,
		accelerators: C(e.accelerators, `right`),
		deaccelerators: C(e.deaccelerators, `left`),
		fonts: d
	};
	return {
		...ne,
		bounds: m1(ne)
	};
}
function E_(e, t) {
	let n = (e, n = 400) => ({
		family: t,
		size: Math.max(0, e),
		weight: n
	});
	return {
		title: n(e.axisFontSize * F.title.fontScale, 700),
		axis: n(e.axisFontSize, 700),
		stage: n(e.axisFontSize - F.stage.fontDelta),
		node: n(e.labelFontSize),
		anchor: n(e.labelFontSize, 700),
		link: n(e.labelFontSize),
		annotationNumber: n(F.annotation.numberFontSize, 700),
		annotation: n(F.annotation.fontSize),
		note: n(F.note.fontSize, 700),
		accelerator: n(F.accelerator.fontSize, 700)
	};
}
const e1 = {
	start: 0,
	middle: .5
};
function t1(e, t) {
	let { measurer: n } = e, r = e.inline ? { inline: e.inline } : {}, i = {
		...e,
		warn: e.warn ?? w_
	};
	return {
		fonts: t,
		place({ text: e, font: t, at: a, anchor: o, baseline: s, rotate: c = 0 }) {
			let l = typeof e == `string` ? {
				text: e,
				markup: `plain`
			} : nn(e.text, e.markdown ? { markdown: !0 } : {}, i), u = ve(l.text, t, 1 / 0, n, {
				...r,
				...l
			}), { width: d, lineHeight: f, baseline: p } = u;
			return {
				x: a.x - e1[o] * d,
				y: s === `auto` ? a.y - p : a.y - f / 2,
				width: d,
				height: Math.max(u.height, f),
				text: u.lines.map((e) => e.map((e) => e.text).join(``)).join(`
`),
				label: u,
				markup: l.markup,
				font: t,
				ascent: p,
				at: a,
				anchor: o,
				baseline: s,
				rotate: c
			};
		}
	};
}
function n1({ model: e, frame: t, type: n, warn: r }) {
	let { config: i, chartWidth: a } = t, o = e.evolution, s = o && o.stages.length > 0 ? o.stages : S_, c = [], l = o?.boundaries ?? [];
	if (o && l.length === s.length) {
		let e = l.map((e) => Math.min(1, Math.max(0, e)));
		e.some((e, t) => e !== l[t]) && r({
			code: `WARDLEY_STAGE_CLAMPED`,
			message: `evolution boundaries ${l.join(`, `)} are not all between 0 and 1; drawing ${e.join(`, `)}`,
			astIds: [o.astId]
		});
		let t = 0;
		for (let n of e) c.push([t, n]), t = n;
	} else {
		let e = 1 / s.length;
		s.forEach((t, n) => c.push([n * e, (n + 1) * e]));
	}
	let { padding: u, height: d } = i, f = d - u / F.stage.labelDivisor;
	return s.map((e, t) => {
		let [r, i] = c[t], s = u + r * a, l = u + i * a, p = n.place({
			text: o?.drawn[t] ?? e,
			font: n.fonts.stage,
			at: {
				x: (s + l) / 2,
				y: f
			},
			anchor: `middle`,
			baseline: `auto`
		}), m = {
			from: {
				x: s,
				y: u
			},
			to: {
				x: s,
				y: d - u
			}
		};
		return {
			start: s,
			end: l,
			label: p,
			...t > 0 ? { divider: m } : {}
		};
	});
}
function r1(e) {
	let { config: t, chartWidth: n, chartHeight: r } = e, { padding: i, width: a, height: o } = t, s = [];
	for (let e = 1; e < F.grid.divisions; e++) {
		let t = e / F.grid.divisions, c = i + n * t, l = o - i - r * t;
		s.push({
			from: {
				x: c,
				y: i
			},
			to: {
				x: c,
				y: o - i
			}
		}), s.push({
			from: {
				x: i,
				y: l
			},
			to: {
				x: a - i,
				y: l
			}
		});
	}
	return s;
}
function i1(e, t, n) {
	let { byId: r, config: i, square: a } = n, o = new Map(t), s = [];
	for (let t of e.pipelines) {
		let e = t.componentIds.map((e) => ({
			pos: o.get(e),
			node: r.get(e)
		})).filter((e) => e.pos !== void 0 && !!e.node);
		if (e.length === 0) continue;
		let n = [...e].sort((e, t) => e.node.x - t.node.x), c = n.slice(1).map((e, t) => ({
			from: n[t].pos,
			to: e.pos
		})), l = e.map((e) => e.pos.x), u = Math.min(...l), d = Math.max(...l), f = i.nodeRadius * F.pipeline.heightFactor, p = e[e.length - 1].pos.y - f / 2;
		o.has(t.nodeId) && o.set(t.nodeId, {
			x: (u + d) / 2,
			y: p - a * F.pipeline.lift
		});
		let m = F.pipeline.pad;
		s.push({
			ast: t.astId,
			nodeId: t.nodeId,
			box: {
				x: u - m,
				y: p,
				width: d - u + m * 2,
				height: f
			},
			joins: c
		});
	}
	return {
		pipelines: s,
		positions: o
	};
}
function a1(e, t) {
	return e.isPipelineParent ? t.square / Math.SQRT2 : t.config.nodeRadius;
}
function o1(e, t, n) {
	let { tip: r, base: i } = F.head, a = {
		x: e.x + t.x * r * n,
		y: e.y + t.y * r * n
	}, o = {
		x: e.x - t.x * i * n,
		y: e.y - t.y * i * n
	}, s = n / 2, c = {
		x: -t.y * s,
		y: t.x * s
	};
	return [
		{
			x: o.x + c.x,
			y: o.y + c.y
		},
		a,
		{
			x: o.x - c.x,
			y: o.y - c.y
		}
	];
}
function s1(e, t, n, r) {
	let i = new Map(e.pipelines.map((e) => [e.nodeId, new Set(e.componentIds)])), a = [], o = [];
	for (let r of e.links) {
		let e = t.get(r.source), s = t.get(r.target);
		if (!e || !s || r.source === r.target || i.get(r.target)?.has(r.source)) continue;
		let c = s.x - e.x, l = s.y - e.y, u = Math.hypot(c, l);
		if (u === 0) {
			a.push(r.astId);
			continue;
		}
		let d = {
			x: c / u,
			y: l / u
		}, f = a1(n.byId.get(r.source), n), p = a1(n.byId.get(r.target), n), m = {
			x: e.x + d.x * f,
			y: e.y + d.y * f
		}, h = {
			x: s.x - d.x * p,
			y: s.y - d.y * p
		}, g = r.flow === `forward` || r.flow === `bidirectional`, _ = {
			...r.flow === `backward` || r.flow === `bidirectional` ? { start: o1(m, {
				x: -d.x,
				y: -d.y
			}, F.head.link) } : {},
			...g ? { end: o1(h, d, F.head.link) } : {}
		}, v;
		if (r.drawn?.text) {
			let t = F.link.labelOffset, i = {
				x: (e.x + s.x) / 2 + d.y * t,
				y: (e.y + s.y) / 2 - d.x * t
			}, a = Math.atan2(l, c) * 180 / Math.PI;
			(a > F.link.flipAngle || a < -F.link.flipAngle) && (a += 180), v = n.type.place({
				text: r.drawn,
				font: n.type.fonts.link,
				at: i,
				anchor: `middle`,
				baseline: `middle`,
				rotate: a
			});
		}
		o.push({
			ast: r.astId,
			source: r.source,
			target: r.target,
			from: m,
			to: h,
			dashed: r.dashed,
			...r.flow ? { flow: r.flow } : {},
			heads: _,
			...v ? { label: v } : {}
		});
	}
	return a.length > 0 && !e.warnings.some((e) => e.code === `WARDLEY_LINK_DROPPED`) && r({
		code: s_,
		message: `${a.length === 1 ? `A link is` : `${a.length} links are`} not drawn: its ends are at the same place.`,
		astIds: a
	}), o;
}
function c1(e, t, n) {
	let r = n.config.nodeRadius + F.trend.gap, i = [];
	for (let a of e.trends) {
		let e = t.get(a.nodeId);
		if (!e) continue;
		let o = {
			x: n.x(a.targetX),
			y: n.y(a.targetY)
		}, s = o.x - e.x, c = o.y - e.y, l = Math.hypot(s, c), u = l > 0 ? {
			x: s / l,
			y: c / l
		} : {
			x: 1,
			y: 0
		}, d = l > r ? {
			x: o.x - u.x * r,
			y: o.y - u.y * r
		} : o;
		i.push({
			ast: a.astId,
			nodeId: a.nodeId,
			from: e,
			to: d,
			head: o1(d, u, F.head.trend)
		});
	}
	return i;
}
function l1(e, t, n) {
	let { config: r, square: i } = n, a = r.nodeRadius, o = e.isPipelineParent, s = e.sourceStrategy, c = `circle`;
	o ? c = `square` : (s === `market` || e.className === `anchor`) && (c = `none`);
	let l = 0;
	c === `square` ? l = i / 2 : c === `circle` && (l = a);
	let u = {
		id: e.id,
		ast: e.astId,
		className: e.className,
		point: t,
		glyph: c,
		radius: l,
		label: u1({
			node: e,
			point: t,
			config: r,
			type: n.type
		})
	}, d = F.node;
	if (s && (u.overlay = {
		strategy: s,
		radius: a * d.overlayFactor
	}), s === `market`) {
		let e = a * d.spreadFactor, n = e * Math.cos(d.spreadAngle), r = e * Math.sin(d.spreadAngle);
		u.market = {
			dots: [
				{
					x: t.x,
					y: t.y - e
				},
				{
					x: t.x - n,
					y: t.y + r
				},
				{
					x: t.x + n,
					y: t.y + r
				}
			],
			radius: a * d.dotFactor
		};
	}
	if (e.inertia) {
		let e = o ? i / 2 : a, n = e + d.inertiaGap;
		s && (n += a + d.inertiaStrategyGap);
		let r = t.x + n;
		u.inertia = {
			line: {
				from: {
					x: r,
					y: t.y - e
				},
				to: {
					x: r,
					y: t.y + e
				}
			},
			width: d.inertiaWidth
		};
	}
	return u;
}
function u1({ node: e, point: t, config: n, type: r }) {
	let { labelOffsetX: i, labelOffsetY: a } = e;
	if (e.className === `anchor`) {
		let n = {
			x: t.x + (i ?? 0),
			y: t.y + (a ?? -F.node.anchorLift)
		};
		return r.place({
			text: e.drawn,
			font: r.fonts.anchor,
			at: n,
			anchor: `middle`,
			baseline: `middle`
		});
	}
	let o = e.sourceStrategy ? F.node.strategyShift : 0, s = {
		x: t.x + (i ?? n.nodeLabelOffset + o),
		y: t.y + (a ?? -(n.nodeLabelOffset + o))
	};
	return r.place({
		text: e.drawn,
		font: r.fonts.node,
		at: s,
		anchor: `start`,
		baseline: `auto`
	});
}
function d1(e, t, n) {
	let r = e.annotationsBox;
	if (!r || e.annotations.length === 0) return;
	let i = e.annotations.filter((e) => e.text).sort((e, t) => e.number - t.number);
	if (i.length === 0) return;
	let a = F.annotation, { config: o } = t, s = i.map((e) => n.place({
		text: {
			...e.drawn,
			text: `${e.number}. ${e.drawn.text}`
		},
		font: n.fonts.annotation,
		at: {
			x: 0,
			y: 0
		},
		anchor: `start`,
		baseline: `middle`
	})), c = Math.max(...s.map((e) => e.width)) + a.padding * 2 + a.extraWidth, l = s.map((e) => e.height - e.label.lineHeight), u = Math.max(...s.map((e) => e.label.lineHeight)), d = l.reduce((e, t) => e + t, 0), f = i.length * a.lineHeight + d + a.padding * 2 + u / 2, p = Math.max(o.padding, Math.min(t.x(r.x), o.width - o.padding - c)), m = Math.max(o.padding, Math.min(t.y(r.y), o.height - o.padding - f)), h = 0, g = s.map((e, t) => {
		let n = function(e, t, n) {
			return {
				...e,
				x: e.x + t,
				y: e.y + n,
				at: {
					x: e.at.x + t,
					y: e.at.y + n
				}
			};
		}(e, p + a.padding, m + a.padding + (t + 1) * a.lineHeight + h);
		return h += l[t], n;
	});
	return {
		ast: r.astId,
		box: {
			x: p,
			y: m,
			width: c,
			height: f
		},
		lines: g
	};
}
function f1({ accelerator: e, direction: t, frame: n, type: r }) {
	let { width: i, height: a, head: o, flare: s, labelGap: c } = F.accelerator, l = n.x(e.x), u = n.y(e.y), d = u - a / 2, f = u + a / 2, p = t === `left`, m = p ? l + o : l + i - o, h = p ? l + i : l, g = p ? l : l + i, _ = [
		{
			x: h,
			y: d
		},
		{
			x: m,
			y: d
		},
		{
			x: m,
			y: d - s
		},
		{
			x: g,
			y: u
		},
		{
			x: m,
			y: f + s
		},
		{
			x: m,
			y: f
		},
		{
			x: h,
			y: f
		}
	], v = r.place({
		text: e.drawn,
		font: r.fonts.accelerator,
		at: {
			x: l + i / 2,
			y: f + c
		},
		anchor: `middle`,
		baseline: `auto`
	});
	return {
		ast: e.astId,
		name: e.name,
		outline: _,
		label: v
	};
}
function p1(e, t) {
	let n = F.node.stroke / 2;
	if (t.glyph !== `none` && e.disc(t.point, t.radius + n), t.overlay && e.disc(t.point, t.overlay.radius + n), t.market) for (let n of t.market.dots) e.disc(n, t.market.radius + F.node.dotStroke / 2);
	t.inertia && e.line(t.inertia.line.from, t.inertia.line.to, t.inertia.width), e.text(t.label);
}
function m1(e) {
	let t = new x_();
	t.add({
		x: 0,
		y: 0,
		width: e.width,
		height: e.height
	});
	let n = (e, n) => t.line(e.from, e.to, n);
	e.title && t.text(e.title), n(e.axes.x, F.axis.stroke), n(e.axes.y, F.axis.stroke), t.text(e.axes.xLabel), t.text(e.axes.yLabel);
	for (let r of e.stages) t.text(r.label), r.divider && n(r.divider, F.stage.stroke);
	for (let t of e.grid) n(t, F.grid.stroke);
	for (let r of e.pipelines) {
		t.framed(r.box, F.pipeline.stroke);
		for (let e of r.joins) n(e, F.pipeline.joinStroke);
	}
	for (let n of e.links) {
		t.line(n.from, n.to, F.link.stroke);
		for (let e of [n.heads.start, n.heads.end]) if (e) for (let n of e) t.point(n);
		n.label && t.text(n.label);
	}
	for (let n of e.trends) {
		t.line(n.from, n.to, F.trend.stroke);
		for (let e of n.head) t.point(e);
	}
	for (let n of e.nodes) p1(t, n);
	for (let n of e.annotations) t.disc(n.point, n.radius + F.annotation.stroke / 2), t.text(n.label);
	if (e.annotationsBox) {
		t.framed(e.annotationsBox.box, F.annotation.boxStroke);
		for (let n of e.annotationsBox.lines) t.text(n);
	}
	for (let n of e.notes) t.text(n.label);
	for (let n of [...e.accelerators, ...e.deaccelerators]) {
		for (let e of n.outline) t.disc(e, F.accelerator.stroke / 2);
		t.text(n.label);
	}
	return t.rect();
}
const I = {
	LBracket: 16,
	Comma: 17,
	RBracket: 18,
	At: 19,
	Slash: 20,
	LParen: 21,
	RParen: 22,
	Dash: 23,
	LBrace: 24,
	RBrace: 25,
	Decimal: 26,
	Arrow: 27,
	LinkPort: 28,
	LinkArrow: 29,
	LinkLabel: 30,
	Strategy: 31,
	WardleyBeta: 32,
	Size: 33,
	Evolution: 34,
	Anchor: 35,
	Component: 36,
	Label: 37,
	Inertia: 38,
	Evolve: 39,
	Pipeline: 40,
	Note: 41,
	Annotations: 42,
	Annotation: 43,
	Accelerator: 44,
	Deaccelerator: 45,
	Name: 46,
	AccDescr: 47,
	AccTitle: 48,
	Title: 49,
	Int: 50,
	String: 51,
	Id: 52,
	Yaml: 53
}, h1 = [
	[`size`, I.Size],
	[`evolution`, I.Evolution],
	[`anchor`, I.Anchor],
	[`component`, I.Component],
	[`label`, I.Label],
	[`inertia`, I.Inertia],
	[`evolve`, I.Evolve],
	[`pipeline`, I.Pipeline],
	[`note`, I.Note],
	[`annotations`, I.Annotations],
	[`annotation`, I.Annotation],
	[`accelerator`, I.Accelerator],
	[`deaccelerator`, I.Deaccelerator]
], g1 = [
	`build`,
	`buy`,
	`outsource`,
	`market`
], _1 = Er(I.Title, I.AccTitle, I.AccDescr), v1 = k(D.Comment, D.Directive, D.Space, I.Yaml);
I.LBracket, I.Comma, I.RBracket, I.At, I.Slash, I.LParen, I.RParen, I.Dash, I.LBrace, I.RBrace, I.Decimal, I.Arrow, I.LinkPort, I.LinkArrow, I.LinkLabel, I.Strategy, I.WardleyBeta, I.Size, I.Evolution, I.Anchor, I.Component, I.Label, I.Inertia, I.Evolve, I.Pipeline, I.Note, I.Annotations, I.Annotation, I.Accelerator, I.Deaccelerator, I.Name, I.AccDescr, I.AccTitle, I.Title, I.Int, I.String, I.Id, D.Newline, I.Yaml, D.Directive, D.Comment, D.Error;
const y1 = /* @__PURE__ */ new Map([
	[91, I.LBracket],
	[44, I.Comma],
	[93, I.RBracket],
	[64, I.At],
	[47, I.Slash],
	[40, I.LParen],
	[41, I.RParen],
	[123, I.LBrace],
	[125, I.RBrace]
]), b1 = (e) => _(e) || g(e) || e === 95 || e === 40 || e === 41 || e === 38, x1 = {
	accDescr: I.AccDescr,
	accTitle: I.AccTitle,
	title: I.Title,
	string: I.String,
	yaml: I.Yaml,
	trivia: v1,
	charsPerToken: 4
};
var S1 = class extends dn {
	scan(e) {
		let t = this.text.charCodeAt(e), n = this.symbols(e, t);
		return n < 0 && (n = this.words(e)), n < 0 && _(t) && (n = this.name(e)), n < 0 && h(t) && (n = this.match(-1, this.blanks(e))), n < 0 && (n = this.accessibilityAt(e)), n < 0 && (n = this.common(e, t)), n;
	}
	symbols(e, t) {
		let n = y1.get(t);
		return n === void 0 ? t === 45 ? this.dash(e) : g(t) ? this.decimal(e) : t === 43 ? this.plus(e) : t === 62 ? this.match(I.LinkArrow, e + 1) : t === 59 && !ar(this.text.charCodeAt(e + 1)) ? this.match(I.LinkLabel, this.lineEnd(e + 1)) : -1 : this.match(n, e + 1);
	}
	common(e, t) {
		let n = -1;
		return g(t) && (n = this.int(e)), n < 0 && (t === 34 || t === 39) && (n = this.string(e, t)), n < 0 && x(t) && (n = this.match(I.Id, rr(this.text, this.n, e))), n < 0 && ar(t) && (n = this.match(D.Newline, e + this.newline(e))), n < 0 && t === 37 && this.text.charCodeAt(e + 1) === 37 && (n = this.directiveOrComment(e)), n;
	}
	dash(e) {
		let { text: t } = this;
		if (t.charCodeAt(e + 1) === 62) return this.match(I.Arrow, e + 2);
		if (t.startsWith(`->`, e + 1)) return this.match(I.LinkArrow, e + 3);
		if (t.startsWith(`.->`, e + 1)) return this.match(I.LinkArrow, e + 4);
		let n = this.yaml(e);
		return n >= 0 ? n : this.match(I.Dash, e + 1);
	}
	decimal(e) {
		let t = this.digits(e);
		return this.text.charCodeAt(t) !== 46 || !g(this.text.charCodeAt(t + 1)) ? -1 : this.match(I.Decimal, this.digits(t + 1));
	}
	plus(e) {
		let { text: t } = this, n = t.charCodeAt(e + 1);
		if (n === 60) return this.match(I.LinkPort, t.charCodeAt(e + 2) === 62 ? e + 3 : e + 2);
		if (n === 62) return this.match(I.LinkPort, e + 2);
		if (n !== 39) return -1;
		let r = t.indexOf(`'`, e + 2);
		if (r < 0) return -1;
		let i = t.charCodeAt(r + 1);
		return i === 60 ? this.match(I.LinkArrow, t.charCodeAt(r + 2) === 62 ? r + 3 : r + 2) : i === 62 ? this.match(I.LinkArrow, r + 2) : -1;
	}
	words(e) {
		let { text: t } = this;
		for (let n of g1) if (t.startsWith(n, e)) return this.match(I.Strategy, e + n.length);
		if (t.startsWith(`wardley-beta`, e)) return this.match(I.WardleyBeta, e + 12);
		if (!this.seenToken && t.startsWith(`wardley`, e)) {
			let n = t.charCodeAt(e + 7);
			if (!x(n) && n !== 45) return this.match(I.WardleyBeta, e + 7);
		}
		for (let [n, r] of h1) if (t.startsWith(n, e)) return this.match(r, e + n.length);
		return -1;
	}
	name(e) {
		let { text: t } = this;
		if (t.startsWith(`accTitle`, e) || t.startsWith(`accDescr`, e) || t.startsWith(`title`, e) && y(t.charCodeAt(e + 5))) return -1;
		let n = this.nameChars(e + 1);
		for (;;) {
			let e = this.blanks(n), r = t.charCodeAt(e);
			if (e === n || !(_(r) || r === 40)) break;
			n = this.nameChars(e + 1);
		}
		return this.match(I.Name, n);
	}
	nameChars(e) {
		let { text: t, n } = this, r = e;
		for (; r < n;) {
			let e = t.charCodeAt(r);
			if (b1(e) || e === 45 && t.charCodeAt(r + 1) !== 62) r++;
			else break;
		}
		return r;
	}
	int(e) {
		let { text: t } = this;
		if (t.charCodeAt(e) === 48) return this.match(I.Int, e + 1);
		let n = this.digits(e);
		return t.charCodeAt(n) === 46 ? n - e >= 2 ? this.match(I.Int, n - 1) : -1 : this.match(I.Int, n);
	}
	newline(e) {
		return this.newlineInSource(e);
	}
};
const C1 = /^`([^`]*)`$/;
function w1(e, t) {
	let n = wr(e), r = t === `"` ? C1.exec(n)?.[1] : void 0;
	return r === void 0 ? { text: n } : {
		text: r,
		markdown: !0
	};
}
function T1(e) {
	return e.slice(1).trim();
}
function E1(e) {
	let t = e <= 1, n = t ? e * 100 : e;
	return n < 0 || n > 100 ? {
		percent: 100,
		fraction: t,
		inRange: !1
	} : {
		percent: n,
		fraction: t,
		inRange: !0
	};
}
const e0 = xt();
function t0(e, t) {
	return `${e}:${e0(t)}`;
}
function n0(e, t) {
	return `link:${e0(e)}->${e0(t)}`;
}
function r0(e, t) {
	return `${e}_${t}`;
}
const i0 = [
	I.Title,
	I.AccTitle,
	I.AccDescr
], a0 = [
	I.String,
	I.Id,
	I.Name
], o0 = [
	I.Size,
	I.Evolution,
	I.Anchor,
	I.Component,
	I.Evolve,
	I.Pipeline,
	I.Note,
	I.Annotations,
	I.Annotation,
	I.Accelerator,
	I.Deaccelerator
], s0 = [
	...o0,
	...i0,
	...a0
], c0 = [
	...s0,
	D.Newline,
	D.EOF
], l0 = [I.WardleyBeta, D.Newline], L = [D.Newline, D.EOF], u0 = k(...s0), d0 = k(...o0, ...i0), f0 = k(...a0);
D.Newline;
const p0 = [I.Decimal, I.Int], m0 = [
	I.Label,
	I.LParen,
	I.Inertia,
	...L
], h0 = [
	I.LParen,
	I.Inertia,
	...L
], g0 = [
	I.Inertia,
	I.LParen,
	...L
], _0 = [
	I.LinkPort,
	I.LinkArrow,
	I.Arrow,
	...a0
], v0 = [
	I.LinkArrow,
	I.Arrow,
	...a0
], y0 = [
	I.LinkPort,
	I.LinkLabel,
	...L
], b0 = [I.LinkLabel, ...L], x0 = [
	I.At,
	I.Slash,
	I.Arrow,
	...L
], S0 = [
	I.Slash,
	I.Arrow,
	...L
], C0 = [I.Arrow, ...L], w0 = [
	D.Newline,
	I.Component,
	I.RBrace
], T0 = [I.Strategy, I.Inertia], E0 = [I.Inertia], ev = [I.Label, ...L], tv = k(I.Strategy, I.WardleyBeta, I.Title, ...o0, I.Label, I.Inertia), nv = (e) => f(e.map((e) => `\`${e}\``)), rv = k(I.LBracket, I.Comma, I.RBracket, I.At, I.Slash, I.LParen, I.RParen, I.Dash, I.LBrace, I.RBrace, I.Arrow, I.LinkPort, I.LinkArrow, I.String), iv = new xe([
	["`wardley` (or `wardley-beta`)", [I.WardleyBeta]],
	["a statement such as `component Tea [0.5, 0.5]` or `A -> B`", o0],
	["`title`, `accTitle:` or `accDescr`", i0],
	["a name such as `Tea` or `\"Hot water\"`", a0],
	["a decimal such as `0.5`", [I.Decimal]],
	["a whole number such as `10`", [I.Int]],
	["`[`", [I.LBracket]],
	["`,`", [I.Comma]],
	["`]`", [I.RBracket]],
	["`label [x, y]`", [I.Label]],
	["a strategy such as `(build)`", [I.LParen]],
	[nv(g1), [I.Strategy]],
	["`inertia`", [I.Inertia]],
	["`)`", [I.RParen]],
	["`-`", [I.Dash]],
	["a flow such as `+>`", [I.LinkPort]],
	["an arrow such as `->`", [I.Arrow, I.LinkArrow]],
	["a link label such as `; label`", [I.LinkLabel]],
	["`@` and a boundary", [I.At]],
	["`/` and a second name", [I.Slash]],
	["`{`", [I.LBrace]],
	["`}`", [I.RBrace]],
	[`a line break`, [D.Newline]],
	[`the end of the text`, [D.EOF]]
]), av = "a component such as `component Kettle [0.5]`", ov = Tr({
	texts: _1,
	accDescr: I.AccDescr,
	string: I.String
}), sv = "a size is whole pixels, such as `size [1100, 800]`", cv = "a label offset is whole pixels, such as `label [-10, 5]`";
function lv(e, t) {
	return e === `;` ? "; a `; label` after a link needs text: `A -> B; label`" : e.startsWith(`+`) ? "; a flow is `+>`, `+<`, `+<>`, or a labelled one such as `+'label'>`" : e.startsWith(`.`) || /^[0-9]/.test(e) ? "; a coordinate is a decimal with digits on both sides of its `.`, such as `0.5`" : e.charCodeAt(0) > 127 ? "; an unquoted name is ASCII letters, digits, blanks, `_`, `-`, `&` and parentheses: quote other names" : /[0-9]/.test(t) && e.endsWith(`.`) ? "; a coordinate has a digit before its `.`, such as `0.5`" : ``;
}
function uv(e, t) {
	return `${t === e ? `\`${e}\` is a keyword` : `\`${t}\` starts with the keyword \`${e}\``}, and an unquoted name cannot be or start with one: quote it, as \`"${t}"\``;
}
function dv(e, t, n) {
	if (e === I.Label && !n.includes(I.Label)) return "a component's `label [x, y]` comes before its strategy and `inertia`";
	if (e === I.LParen && t === I.Strategy && !n.includes(I.LParen)) return "the strategy comes before `inertia`";
	if (e === I.LParen || e === I.Name && n.includes(I.Strategy)) return `a strategy is ${nv(g1.map((e) => `(${e})`))}, and \`(inertia)\` may follow it`;
}
function fv(e, t, n, r) {
	if (t.includes(I.Arrow) && (e === D.Newline || e === D.EOF)) return r && /[\t ]/.test(n) ? `\`${n}\` is one name: join two names with an arrow, such as \`A -> B\` (only quoted names may go without one)` : "a link joins two names, such as `A -> B`";
	if ((e === I.Arrow || e === I.LinkArrow) && !t.includes(e)) return `a link has one arrow: write each link on its own line`;
}
function pv(e, t) {
	if (e === I.Comma && t.includes(I.RBracket)) return "a pipeline component has one coordinate, its evolution (its visibility is the pipeline's): `component Kettle [0.5]`";
	if (e === I.RBrace && t.includes(D.Newline)) return "the `}` goes on a line of its own";
	if ((e === I.LParen || e === I.Inertia) && t.includes(D.Newline)) return "a pipeline component has no strategy or `inertia`";
	if (e === I.RBrace) return `a pipeline has at least one component`;
}
const mv = {
	maxNodes: `anchors and components`,
	maxEdges: `links`
};
function hv(e, t, n) {
	let r = {
		maxNodes: 0,
		maxEdges: 0
	}, i = (e, i) => {
		c(n, e, ++r[e], t[e], mv[e], i);
	};
	for (let t of e) if (t.type === `Anchor` || t.type === `Component`) i(`maxNodes`, t.range);
	else if (t.type === `Pipeline`) for (let e of t.children) i(`maxNodes`, e.range);
	else t.type === `Link` && i(`maxEdges`, t.range);
}
var gv = class {
	byId = /* @__PURE__ */ new Map();
	byLabel;
	add(e) {
		let t = this.byId.get(e.id) ?? {
			id: e.id,
			label: e.label,
			drawn: e.drawn,
			x: 0,
			y: 0
		};
		this.byId.set(e.id, {
			...t,
			...e,
			className: e.className ?? t.className,
			labelOffsetX: e.labelOffsetX ?? t.labelOffsetX,
			labelOffsetY: e.labelOffsetY ?? t.labelOffsetY
		}), this.byLabel = void 0;
	}
	get(e) {
		return this.byId.get(e);
	}
	has(e) {
		return this.byId.has(e);
	}
	resolve(e) {
		if (this.byId.has(e)) return e;
		if (!this.byLabel) {
			let e = /* @__PURE__ */ new Map();
			for (let [t, n] of this.byId) e.has(n.label) || e.set(n.label, t);
			this.byLabel = e;
		}
		return this.byLabel.get(e) ?? e;
	}
	values() {
		return this.byId.values();
	}
};
function _v(e) {
	if (e === `+<>`) return `bidirectional`;
	if (e === `+<`) return `backward`;
	if (e === `+>`) return `forward`;
}
function vv(e) {
	if (!e?.startsWith(`+`)) return {};
	let t = e.charAt(1) === `'` ? e.indexOf(`'`, 2) : -1, n = t > 0 ? e.slice(2, t) : void 0;
	return e.includes(`<>`) ? {
		flow: `bidirectional`,
		label: n
	} : e.includes(`<`) ? {
		flow: `backward`,
		label: n
	} : e.includes(`>`) ? {
		flow: `forward`,
		label: n
	} : { label: n };
}
function yv({ title: e, titleAstId: t, drawnTitle: n, frontMatterTitle: r }) {
	return e === `` ? r ? {
		title: r,
		drawnTitle: { text: r }
	} : {} : {
		title: e,
		drawnTitle: n ?? { text: e },
		...t && { titleAstId: t }
	};
}
const bv = (e) => e.drawn.markdown ? e.drawn : { text: e.drawn.text.trim() }, xv = (e) => e.markdown ? `\`${e.text}\`` : e.text;
function Sv({ name: e, secondName: t }) {
	let n = bv(e);
	if (!t) return n;
	let r = bv(t);
	return n.markdown && r.markdown ? {
		text: `${n.text} / ${r.text}`,
		markdown: !0
	} : { text: `${xv(n)} / ${xv(r)}` };
}
var Cv = class {
	parsed;
	diagnostics;
	nodes = new gv();
	raised = /* @__PURE__ */ new Map();
	childOf = /* @__PURE__ */ new Map();
	constructor(e, t) {
		this.parsed = e, this.diagnostics = t;
	}
	run() {
		let e = this.parsed.statements, t = (t) => e.filter((e) => e.type === t), n, r;
		for (let e of t(`Size`)) n = {
			width: e.width.value,
			height: e.height.value,
			astId: e.id
		};
		for (let e of t(`Evolution`)) r = this.evolution(e);
		for (let e of t(`Anchor`)) this.anchor(e);
		for (let e of t(`Component`)) this.component(e);
		let i = t(`Note`).map((e) => this.note(e)), a = this.pipelines(t(`Pipeline`));
		this.check(this.parsed.orphans);
		let o = t(`Link`).map((e) => this.link(e)), s = this.trends(t(`Evolve`)), c = t(`Annotations`)[0], l = c && {
			...this.at(c, `Annotations box`),
			astId: c.id
		}, u = t(`Annotation`).map((e) => this.annotation(e)), d = [], f = [];
		for (let t of e) t.type === `Accelerator` ? d.push(this.accelerator(t, `Accelerator`)) : t.type === `Deaccelerator` && f.push(this.accelerator(t, `Deaccelerator`));
		this.drops(o, a);
		let p = o.map((e) => e.link);
		return this.flush(), {
			nodes: Object.freeze([...this.nodes.values()].map(wv)),
			links: Object.freeze(p),
			trends: Object.freeze(s),
			pipelines: Object.freeze(a),
			notes: Object.freeze(i),
			annotations: Object.freeze(u),
			...l && { annotationsBox: Object.freeze(l) },
			accelerators: Object.freeze(d),
			deaccelerators: Object.freeze(f),
			...r && { evolution: r },
			...n && { size: Object.freeze(n) },
			accTitle: this.parsed.accTitle,
			accDescr: this.parsed.accDescr,
			...yv(this.parsed)
		};
	}
	percent(e, t, n) {
		let { value: r, range: i } = e, { percent: a, fraction: o, inRange: s } = E1(r);
		return s ? (!o && r < 2 && this.raise(`WARDLEY_COORDINATE_AMBIGUOUS`, {
			message: `\`${r}\` is read as ${r} %, not as a fraction: only values up to 1 are fractions of the axis (\`1.0\` is 100 %). Write the fraction you meant, such as \`0.5\`, or a percentage of 2 or more.`,
			range: i,
			astId: n,
			also: `\`${r}\` is read as ${r} % too`
		}), a) : (this.diagnostics.error(`WARDLEY_OUT_OF_RANGE`, `${t} must be between 0-1 (decimal) or 0-100 (percentage). Received: ${r}`, i), a);
	}
	at(e, t) {
		return {
			x: this.percent(e.evolution, `${t} evolution`, e.id),
			y: this.percent(e.visibility, `${t} visibility`, e.id)
		};
	}
	evolution(e) {
		let t = e.stages.map((e) => e.secondName ? `${e.name.value.trim()} / ${e.secondName.value.trim()}` : e.name.value.trim()), n = [];
		for (let t of e.stages) t.boundary && n.push(t.boundary.value);
		return Object.freeze({
			stages: Object.freeze(t),
			drawn: Object.freeze(e.stages.map(Sv)),
			boundaries: Object.freeze(n),
			astId: e.id
		});
	}
	anchor(e) {
		let t = e.name.value, { x: n, y: r } = this.at(e, `Anchor "${t}"`);
		this.nodes.add({
			id: t,
			label: t,
			drawn: e.name.drawn,
			x: n,
			y: r,
			className: `anchor`,
			labelOffsetX: void 0,
			labelOffsetY: void 0,
			inertia: void 0,
			sourceStrategy: void 0
		});
	}
	component(e) {
		let t = e.name.value, { x: n, y: r } = this.at(e, `Component "${t}"`);
		this.nodes.add({
			id: t,
			label: t,
			drawn: e.name.drawn,
			x: n,
			y: r,
			className: `component`,
			labelOffsetX: e.label?.x,
			labelOffsetY: e.label?.y,
			inertia: e.inertia,
			sourceStrategy: e.strategy
		});
	}
	note(e) {
		return Object.freeze({
			text: e.text,
			drawn: e.drawn,
			...this.at(e, `Note "${e.text}"`),
			astId: e.id
		});
	}
	pipelines(e) {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = n.parent.value, r = this.nodes.get(e);
			if (!r) {
				this.diagnostics.error(`WARDLEY_UNKNOWN_PARENT`, `Pipeline "${e}" must reference an existing component with coordinates.`, n.parent.range), this.check(n.children);
				continue;
			}
			let i = r.y, a = t.get(e);
			a && this.raise(`WARDLEY_PIPELINE_REPLACED`, {
				message: `A second \`pipeline ${e}\` replaces the first one's components, which stay on the map outside the pipeline. Write one \`pipeline ${e} { … }\` with all its components.`,
				range: n.parent.range,
				astId: n.id,
				also: `\`pipeline ${e}\` repeated`,
				extra: {
					info: {
						message: `the first \`pipeline ${e}\``,
						range: a.range
					},
					astId: a.firstAstId
				}
			});
			let o = {
				nodeId: e,
				componentIds: [],
				astId: n.id,
				firstAstId: n.id,
				range: n.parent.range
			};
			a ? (a.componentIds = o.componentIds, a.astId = n.id) : t.set(e, o), r.isPipelineParent = !0;
			let s = a ?? o;
			for (let t of n.children) s.componentIds.push(this.child(e, i, t));
		}
		return [...t.values()].map(({ nodeId: e, componentIds: t, astId: n }) => Object.freeze({
			nodeId: e,
			componentIds: Object.freeze(t),
			astId: n
		}));
	}
	child(e, t, n) {
		let r = r0(e, n.name.value);
		this.childOf.has(n.name.value) || this.childOf.set(n.name.value, e);
		let i = this.percent(n.evolution, `Pipeline component "${n.name.value}" evolution`, n.id);
		this.nodes.add({
			id: r,
			label: n.name.value,
			drawn: n.name.drawn,
			x: i,
			y: t,
			className: `pipeline-component`,
			labelOffsetX: n.label?.x,
			labelOffsetY: n.label?.y,
			inertia: void 0,
			sourceStrategy: void 0
		});
		let a = this.nodes.get(r);
		return a && (a.inPipeline = !0), r;
	}
	check(e) {
		for (let t of e) this.percent(t.evolution, `Pipeline component "${t.name.value}" evolution`, t.id);
	}
	link(e) {
		let t = e.arrow, n = !!t && (t.includes(`-.->`) || t.includes(`.-.`)), r = vv(t), i = _v(e.fromPort) ?? _v(e.toPort) ?? r.flow, a = r.label ?? e.linkLabel, o = Object.freeze({
			source: this.nodes.resolve(e.from.value),
			target: this.nodes.resolve(e.to.value),
			dashed: n,
			...a !== void 0 && {
				label: a,
				drawn: e.drawnLabel ?? { text: a }
			},
			...i && { flow: i },
			astId: e.id
		}), { src: s, view: c } = this.parsed, l = t ? `${e.from.value} -> ${e.to.value}` : va(s, e.range.start, e.range.end, c).trim();
		return {
			link: o,
			range: e.range,
			from: e.from.value,
			to: e.to.value,
			quoted: l
		};
	}
	trends(e) {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = n.name.value, r = this.nodes.get(e);
			if (!r) {
				this.skipped(n);
				continue;
			}
			let i = this.percent(n.target, `Evolve target for "${e}"`, n.id);
			t.set(e, Object.freeze({
				nodeId: e,
				targetX: i,
				targetY: r.y,
				astId: n.id
			}));
		}
		return [...t.values()];
	}
	skipped(e) {
		let t = e.name.value, n = this.childOf.get(t), r = {
			range: e.name.range,
			astId: e.id
		};
		n === void 0 ? this.raise(`WARDLEY_UNKNOWN_TARGET`, {
			...r,
			message: `\`evolve ${t}\` names no anchor or component, so it draws nothing. Name a component by its name as written.`,
			also: `\`evolve ${t}\` names no node either`
		}) : this.raise(`WARDLEY_EVOLVE_PIPELINE_COMPONENT`, {
			...r,
			message: `\`${t}\` is a pipeline component of \`${n}\`; it can't evolve by its name. Use its id \`${r0(n, t)}\`.`,
			also: `\`${t}\` is a pipeline component of \`${n}\` too; use its id \`${r0(n, t)}\``
		});
	}
	annotation(e) {
		let t = e.number.value;
		return Object.freeze({
			number: t,
			...this.at(e, `Annotation ${t}`),
			text: e.text,
			drawn: e.drawn,
			astId: e.id
		});
	}
	accelerator(e, t) {
		let n = e.name.value;
		return Object.freeze({
			name: n,
			drawn: e.name.drawn,
			...this.at(e, `${t} "${n}"`),
			astId: e.id
		});
	}
	drops(e, t) {
		let n = new Set(t.filter((e) => e.componentIds.length > 0).map((e) => e.nodeId)), r = new Map(t.map((e) => [e.nodeId, new Set(e.componentIds)])), i = (e, t) => {
			let i = this.nodes.get(e), a = this.nodes.get(t);
			return !i || !a || n.has(e) || n.has(t) || r.get(t)?.has(e) ? !1 : i.x === a.x && i.y === a.y;
		};
		for (let { link: t, range: n, from: r, to: a, quoted: o } of e) {
			let e = [], s;
			this.nodes.has(t.source) || e.push(Cn(r)), !this.nodes.has(t.target) && a !== r && e.push(Cn(a)), e.length > 0 ? s = `${e.join(` and `)} ${e.length > 1 ? `name` : `names`} no anchor or component` : t.source === t.target ? s = `it links ${Cn(r)} to itself` : i(t.source, t.target) && (s = `${Cn(r)} and ${Cn(a)} are at the same place`), s && this.raise(s_, {
				message: `The link ${Cn(o)} is not drawn: ${s}.`,
				range: n,
				astId: t.astId,
				also: `the link ${Cn(o)} is not drawn either: ${s}`
			});
		}
	}
	raise(e, t) {
		let n = this.raised.get(e);
		n ? n.push(t) : this.raised.set(e, [t]);
	}
	flush() {
		for (let [e, t] of this.raised) {
			t.sort((e, t) => e.range.start - t.range.start);
			let [n, ...r] = t;
			if (!n) continue;
			let i = [], a = [n.astId];
			for (let e of t) e.extra && (i.push(e.extra.info), a.push(e.extra.astId));
			for (let e of r) i.push({
				message: e.also,
				range: e.range
			}), a.push(e.astId);
			let o = this.diagnostics.warning(e, n.message, n.range, i.length > 0 ? { related: i } : void 0), s = [...new Set(a.filter((e) => e !== ``))];
			Object.assign(o, { astIds: s });
		}
	}
};
function wv(e) {
	let t = {
		id: e.id,
		label: e.label,
		drawn: e.drawn,
		x: e.x,
		y: e.y,
		className: e.className ?? `component`,
		...e.labelOffsetX !== void 0 && { labelOffsetX: e.labelOffsetX },
		...e.labelOffsetY !== void 0 && { labelOffsetY: e.labelOffsetY },
		inertia: e.inertia === !0,
		...e.sourceStrategy && { sourceStrategy: e.sourceStrategy },
		inPipeline: e.inPipeline === !0,
		isPipelineParent: e.isPipelineParent === !0,
		astId: t0(`node`, e.id)
	};
	return Object.freeze(t);
}
function Tv(e, t) {
	return hv(e.statements, e.limits, t), new Cv(e, t).run();
}
function Ev({ symbols: e, src: t, defined: n, statements: r }) {
	let i = ey(r), { topLevel: a, idOnly: o } = ty(r), s = [];
	for (let r of e) {
		let e = o.has(r.range.start) ? a : n;
		if (!i.has(r.name)) {
			e.has(r.name) && s.push(r);
			continue;
		}
		let { start: c, end: l } = r.range, u = l - c === r.name.length ? c : c + 1;
		if (t.slice(u, u + r.name.length) === r.name) for (let t of ny(r.name, u, i, e)) s.push(t);
	}
	e.length = 0;
	for (let t of s) e.push(t);
}
function ey(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) if (n.type === `Pipeline`) for (let e of n.children) {
		let r = r0(n.parent.value, e.name.value);
		t.has(r) || t.set(r, [n.parent.value, e.name.value]);
	}
	return t;
}
function ty(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
	for (let r of e) r.type === `Anchor` || r.type === `Component` ? t.add(r.name.value) : r.type === `Pipeline` && n.add(r.parent.range.start);
	return {
		topLevel: t,
		idOnly: n
	};
}
function ny(e, t, n, r) {
	let i = (e, t) => ({
		name: e,
		kind: `node`,
		range: {
			start: t,
			end: t + e.length
		},
		role: `ref`
	}), a = n.get(e);
	if (!a) return r.has(e) ? [i(e, t)] : [];
	let [o, s] = a, c = ny(o, t, n, r);
	return c.length === 0 ? [] : [...c, i(s, t + o.length + 1)];
}
function ry(e, t = {}) {
	return new ay(e, t).parse();
}
const iy = {
	lex: function(e, t, n) {
		return new S1(e, t, n, x1).run();
	},
	trivia: v1,
	probeFollows: rv,
	probeMode: ov
};
var ay = class extends fn {
	opts;
	stmt = 0;
	started = !1;
	inPipeline = !1;
	description = !1;
	children = [];
	orphans = [];
	notes = 0;
	defined = /* @__PURE__ */ new Set();
	texts = {
		title: ``,
		accTitle: ``,
		accDescr: ``
	};
	titleAstId;
	drawnTitle;
	constructor(e, t) {
		let n = t.preprocessed;
		super(e, n ?? w(e), !n, iy, t.probe), this.opts = t;
	}
	parse() {
		return this.statement(() => this.header()), this.document(), this.unresolved(), this.finishModel(this.model(), this.children, this.opts);
	}
	displayed(e = this.i) {
		return this.readToken(e, va);
	}
	cooked(e = this.i) {
		return this.raw(e);
	}
	quoted(e) {
		return w1(this.cooked(e), this.src.charAt(this.range(e).start));
	}
	accept(e, t) {
		return this.tested(t), this.kind() === e && (this.i++, !0);
	}
	name() {
		this.tested(a0);
		let e = this.kind();
		f0[e] !== 1 && this.fail(a0);
		let t = this.i++, n = this.range(t), r = this.displayed(t);
		return e === I.String ? {
			value: wr(r),
			range: n,
			drawn: this.quoted(t)
		} : {
			value: r,
			range: n,
			drawn: { text: this.cooked(t) }
		};
	}
	number(e, t) {
		let n = this.expect(e, t);
		return {
			value: Number(this.displayed(n)),
			range: this.range(n)
		};
	}
	coordinate() {
		this.tested(p0);
		let e = this.kind();
		return e !== I.Decimal && e !== I.Int && this.fail(p0), {
			value: Number(this.displayed(this.i)),
			range: this.range(this.i++)
		};
	}
	coordinates() {
		this.expect(I.LBracket);
		let e = this.number(I.Decimal);
		this.expect(I.Comma);
		let t = this.number(I.Decimal);
		return this.expect(I.RBracket), {
			visibility: e,
			evolution: t
		};
	}
	eol(e = L, t) {
		this.tested(e);
		let n = this.kind();
		n !== D.EOF && (n !== D.Newline && this.fail(e, t), this.i++);
	}
	end() {
		return this.t.end[this.i - 1] ?? 0;
	}
	found(e = this.i) {
		return bt(this.kind(e), this.displayed(e));
	}
	fail(e, t, n = iv.names(e)) {
		throw this.kind() === D.Error && this.badCharacters(this.range()), this.accessibilityName(), this.report(e, t, n), O;
	}
	report(e, t, n = iv.names(e)) {
		let r = t ?? this.explain(e), i = `Expected ${f(n)}, got ${this.found()}${r ? `; ${r}` : ``}.`;
		this.st.diagnostics.error(`UNEXPECTED`, i, this.range(), { expected: n });
	}
	badCharacters(e) {
		let { st: t } = this, n = this.displayed();
		if (n.startsWith(`"`) || n.startsWith(`'`)) {
			let r = n[0] ?? `"`;
			throw t.diagnostics.error(`UNCLOSED_STRING`, `Unclosed quote: the \`${r}\` has no closing \`${r}\`. Add \`${r}\` after the text.`, e, { expected: [`\`${r}\``] }), O;
		}
		let r = n.length > 24 ? `${n.slice(0, 24)}…` : n, i = lv(n, this.src.charAt(e.end));
		throw t.diagnostics.error(`UNEXPECTED_CHARACTER`, `Unexpected character \`${r}\`${i}.`, e), O;
	}
	accessibilityName() {
		if (!this.started || this.kind(this.stmt) !== I.Id || this.i > this.stmt + 1) return;
		let e = this.displayed(this.stmt);
		if (e !== `accDescr` && e !== `accTitle`) return;
		let t = this.range(this.stmt), n = e === `accDescr` && this.kind(this.stmt + 1) === I.LBrace;
		throw n && (this.description = !0), yn(this.st.diagnostics, e, n, t), O;
	}
	explain(e) {
		let t = this.kind(), n = e.some((e) => f0[e] === 1);
		if (n && tv[t] === 1) return this.keywordName(this.i);
		if (n && t === I.Int && this.glued(this.i) && f0[this.kind(this.i + 1)] === 1) {
			let e = this.displayed() + this.displayed(this.i + 1);
			return `\`${e}\` starts with a digit, and an unquoted name cannot: quote it, as \`"${e}"\``;
		}
		let r = this.stmt;
		if (tv[this.kind(r)] === 1 && f0[this.kind(r + 1)] === 1 && this.glued(r) && this.i <= r + 2) return this.keywordName(r);
		if (e.includes(I.Decimal) && !e.includes(I.Int) && t === I.Int) return "a coordinate is a decimal with a `.`, such as `0.5`: write `1.0` for 1 and `0.0` for 0";
		if (e.includes(I.Int) && !e.includes(I.Decimal) && t === I.Decimal) return "this is a whole number, without a `.`";
		if (t === I.WardleyBeta) return "a map has one `wardley` (or `wardley-beta`), at its start";
		if (this.inPipeline) return pv(t, e);
		if (e.includes(D.Newline) && d0[t] === 1) return `each statement goes on a line of its own`;
		let i = this.kind(r);
		if (i === I.Component) return dv(t, this.kind(this.i + 1), e);
		if (f0[i] === 1) return fv(t, e, this.displayed(r), i === I.Name);
		if (t === I.RBrace) return "this `}` closes no pipeline";
	}
	glued(e) {
		return (this.t.end[e] ?? 0) === (this.t.start[e + 1] ?? -1);
	}
	keywordOf(e) {
		let t = this.displayed(e);
		return this.kind(e) === I.Title ? `title` : t;
	}
	keywordName(e) {
		let t = this.keywordOf(e), n = t;
		if (this.kind(e) !== I.Title) for (let t = e; this.glued(t) && f0[this.kind(t + 1)] === 1; t++) n += this.displayed(t + 1);
		else {
			let t = /^title[\t ]+([^\t [\]]*)/.exec(this.displayed(e));
			t?.[1] && (n = `title ${t[1]}`);
		}
		return uv(t, n);
	}
	recover() {
		this.probe?.freeze();
		let e = this.kind() === D.Newline, t = this.description;
		for (this.description = !1;;) {
			let n = this.kind();
			if (n === D.EOF) return;
			if (n === D.Newline) {
				let n = this.lineStart(this.i), r = this.kind(n);
				if (t ? d0[r] === 1 : !e || u0[r] === 1) return;
				e = !1, this.i = n;
			} else this.i++;
		}
	}
	statement(e) {
		this.stmt = this.i, super.statement(e);
	}
	header() {
		this.skipNewlines(l0);
		let e = this.kind();
		if (e !== I.WardleyBeta) {
			let t = (e === I.Name ? this.displayed() : ``).toLowerCase().startsWith(`wardley`) ? "a Wardley map starts with `wardley` (or `wardley-beta`), in lower case" : "a Wardley map starts with `wardley` (or `wardley-beta`)";
			this.fail([I.WardleyBeta], t);
		}
		let t = this.range(this.i++);
		this.st.statement(`header`, t), this.children.push({
			id: `wardley`,
			type: `Header`,
			range: t
		});
	}
	document() {
		this.started = !0, this.eachLine(c0, (e) => this.dispatch(e));
	}
	dispatch(e) {
		i0.includes(e) ? this.text(e) : e === I.Size ? this.size() : e === I.Evolution ? this.evolution() : e === I.Anchor ? this.anchor() : e === I.Component ? this.component() : e === I.Evolve ? this.evolve() : e === I.Pipeline ? this.pipeline() : e === I.Note ? this.note() : e === I.Annotations ? this.annotations() : e === I.Annotation ? this.annotation() : e === I.Accelerator || e === I.Deaccelerator ? this.accelerator(e) : f0[e] === 1 ? this.link() : this.fail(c0);
	}
	done(e, t) {
		this.children.push(e), this.st.statement(t, e.range);
	}
	define(e) {
		let t = !this.defined.has(e.value);
		this.defined.add(e.value), this.st.symbol(e.value, `node`, e.range, t ? `def` : `ref`);
	}
	refer(e) {
		this.st.symbol(e.value, `node`, e.range, `ref`);
	}
	size() {
		let e = this.range(this.i++).start;
		this.expect(I.LBracket);
		let t = this.number(I.Int, sv);
		this.expect(I.Comma);
		let n = this.number(I.Int, sv);
		this.expect(I.RBracket);
		let r = {
			start: e,
			end: this.end()
		};
		this.eol(), this.done({
			id: this.id(`size`),
			type: `Size`,
			range: r,
			width: t,
			height: n
		}, `size`);
	}
	evolution() {
		let e = this.range(this.i++).start, t = [this.stage()];
		for (this.expect(I.Arrow, "an evolution has at least two stages, joined by `->`"), t.push(this.stage()); this.accept(I.Arrow, C0);) t.push(this.stage());
		let n = {
			start: e,
			end: this.end()
		};
		this.eol(), this.done({
			id: this.id(`evolution`),
			type: `Evolution`,
			range: n,
			stages: t
		}, `evolution`);
	}
	stage() {
		let e = { name: this.name() };
		return this.accept(I.At, x0) && (e.boundary = this.number(I.Decimal)), this.accept(I.Slash, e.boundary ? S0 : x0) && (e.secondName = this.name()), e;
	}
	anchor() {
		let e = this.range(this.i++).start, t = this.name(), n = this.coordinates(), r = {
			start: e,
			end: this.end()
		};
		this.eol(L, this.kind() === I.Label ? "an anchor has no `label`" : void 0), this.define(t);
		let i = this.id(t0(`node`, t.value));
		this.done({
			id: i,
			type: `Anchor`,
			range: r,
			name: t,
			...n
		}, `anchor`);
	}
	labelOffset() {
		let e = this.range(this.i++).start;
		this.expect(I.LBracket);
		let t = this.accept(I.Dash, [I.Dash, I.Int]) ? -1 : 1, n = this.number(I.Int, cv);
		this.expect(I.Comma);
		let r = this.accept(I.Dash, [I.Dash, I.Int]) ? -1 : 1, i = this.number(I.Int, cv);
		return this.expect(I.RBracket), {
			x: t * n.value,
			y: r * i.value,
			range: {
				start: e,
				end: this.end()
			}
		};
	}
	component() {
		let e = this.range(this.i++).start, t = this.name(), n = this.coordinates(), r = {
			id: ``,
			type: `Component`,
			range: {
				start: e,
				end: 0
			},
			name: t,
			...n,
			inertia: !1
		};
		this.tested(m0), this.kind() === I.Label && (r.label = this.labelOffset()), this.tested(r.label ? h0 : m0), this.kind() === I.LParen && this.tested(T0, this.i + 1), this.kind() === I.LParen && this.kind(this.i + 1) === I.Strategy && (this.i++, r.strategy = this.displayed(this.i++), this.expect(I.RParen), this.tested(g0), this.kind() === I.LParen && this.tested(E0, this.i + 1)), this.kind() === I.Inertia ? (this.i++, r.inertia = !0) : this.kind() === I.LParen && this.kind(this.i + 1) === I.Inertia && (this.i += 2, this.expect(I.RParen), r.inertia = !0), r.range.end = this.end(), this.eol(this.afterComponent(r)), this.define(t), r.id = this.id(t0(`node`, t.value)), this.done(r, `component`);
	}
	afterComponent(e) {
		return e.inertia ? L : e.strategy ? g0 : e.label ? h0 : m0;
	}
	link() {
		let e = this.name(), t = {
			id: ``,
			type: `Link`,
			range: {
				start: e.range.start,
				end: 0
			},
			from: e,
			to: e
		}, n;
		this.tested(_0), this.kind() === I.LinkPort && (t.fromPort = this.displayed(this.i++)), this.tested(t.fromPort ? v0 : _0), (this.kind() === I.LinkArrow || this.kind() === I.Arrow) && (n = this.i++, t.arrow = this.displayed(n)), t.arrow && this.tested(a0), f0[this.kind()] !== 1 && (t.arrow && this.fail(a0), this.fail(t.fromPort ? v0 : _0)), t.to = this.name(), this.tested(y0), this.kind() === I.LinkPort && (t.toPort = this.displayed(this.i++)), this.tested(t.toPort ? b0 : y0), this.kind() === I.LinkLabel && (t.linkLabel = T1(this.displayed(this.i++))), this.drawnLinkLabel(t, n), t.range.end = this.end(), t.linkLabel === void 0 ? this.eol(t.toPort ? b0 : y0) : this.eol(), this.refer(t.from), this.refer(t.to), t.id = this.id(n0(e.value, t.to.value)), this.done(t, `link`);
	}
	drawnLinkLabel(e, t) {
		let n = (t === void 0 ? void 0 : vv(this.cooked(t)).label) ?? (e.linkLabel === void 0 ? void 0 : T1(this.cooked(this.i - 1)));
		n !== void 0 && (e.drawnLabel = { text: n });
	}
	evolve() {
		let e = this.range(this.i++).start, t = this.name(), n = this.number(I.Decimal), r = {
			start: e,
			end: this.end()
		};
		this.eol(), this.refer(t), this.done({
			id: this.id(t0(`evolve`, t.value)),
			type: `Evolve`,
			range: r,
			name: t,
			target: n
		}, `evolve`);
	}
	pipeline() {
		let e = this.range(this.i++), t, n;
		try {
			if (t = this.name(), this.tested([I.LBrace]), this.kind() !== I.LBrace) {
				let e = this.lineStart(this.i), t = this.kind() === D.Newline && this.kind(e) === I.LBrace ? "a pipeline's `{` goes on the line of its name" : void 0;
				this.fail([I.LBrace], t);
			}
			n = this.range(this.i++), this.tested(L), this.kind() !== D.EOF && this.expect(D.Newline, "the components of a pipeline start on the line after its `{`");
		} catch (e) {
			if (e !== O) throw e;
			if (this.probe?.freeze(), !(n ??= this.openBrace())) {
				this.recover();
				return;
			}
			this.skipLine();
		}
		t && this.refer(t);
		let r = this.st.beginStatement(`pipeline`, e.start), i = this.pipelineBody(t, n);
		this.st.endStatement(r, i.end), t ? this.children.push({
			id: this.id(t0(`pipeline`, t.value)),
			type: `Pipeline`,
			range: {
				start: e.start,
				end: i.end
			},
			parent: t,
			children: i.children
		}) : this.orphans.push(...i.children), i.closed && this.eol(L, "the `}` of a pipeline ends its line");
	}
	pipelineBody(e, t) {
		let n = [], r = !1, i = t.end;
		this.inPipeline = !0;
		try {
			for (;;) {
				this.skipNewlines(w0);
				let a = this.kind();
				if (a === I.RBrace) return n.length === 0 && !r && this.report([I.Component], void 0, [av]), i = this.range(this.i++).end, {
					children: n,
					closed: !0,
					end: i
				};
				if (a === D.EOF || u0[a] === 1 && a !== I.Component) return this.unclosed(e, t), {
					children: n,
					closed: !1,
					end: i
				};
				this.stmt = this.i;
				try {
					a !== I.Component && this.fail([I.Component, I.RBrace], void 0, [av, "`}`"]), n.push(this.pipelineComponent(e)), i = this.end();
				} catch (e) {
					if (e !== O) throw e;
					this.probe?.freeze(), r = !0;
					let t = this.skipLine();
					if (i = this.end(), t) return {
						children: n,
						closed: !1,
						end: i
					};
				}
			}
		} finally {
			this.inPipeline = !1;
		}
	}
	pipelineComponent(e) {
		let t = this.range(this.i++).start, n = this.name();
		this.expect(I.LBracket);
		let r = this.number(I.Decimal);
		this.expect(I.RBracket), this.tested(ev);
		let i = this.kind() === I.Label ? this.labelOffset() : void 0, a = {
			start: t,
			end: this.end()
		};
		this.tested(L), this.kind() !== D.EOF && this.expect(D.Newline), this.define(n), this.st.statement(`component`, a);
		let o = {
			id: e ? this.id(t0(`node`, r0(e.value, n.value))) : ``,
			type: `PipelineComponent`,
			range: a,
			name: n,
			evolution: r
		};
		return i && (o.label = i), o;
	}
	lineStart(e) {
		let t = e;
		for (; this.kind(t) === D.Newline;) t++;
		return t;
	}
	openBrace() {
		let e = this.i;
		for (; this.kind(e) !== D.Newline && this.kind(e) !== D.EOF && this.kind(e) !== I.LBrace;) e++;
		if (this.kind(e) !== I.LBrace && (e = this.lineStart(e)), this.kind(e) === I.LBrace) return this.i = e + 1, this.range(e);
	}
	skipLine() {
		let e = !1;
		for (;;) {
			let t = this.kind();
			if (t === D.Newline || t === D.EOF) return e;
			t === I.RBrace && (e = !0), this.i++;
		}
	}
	unclosed(e, t) {
		let n = e ? ` of \`pipeline ${e.value}\`` : ``, r = this.kind() === D.EOF;
		this.st.diagnostics.error(`UNCLOSED_PIPELINE`, `Unclosed pipeline: the \`{\`${n} has no \`}\`. Add a line with \`}\` after its components.`, t, {
			expected: ["`}`"],
			related: [r ? _t(this.src, this.range()) : {
				message: `The next statement starts here.`,
				range: this.range()
			}]
		});
	}
	note() {
		let e = this.range(this.i++).start;
		this.tested([I.String]), this.kind() !== I.String && this.fail([I.String], void 0, ["a text in quotes, such as `\"Note\"`"]);
		let t = this.quoted(this.i), n = wr(this.displayed(this.i++)), r = this.coordinates(), i = {
			start: e,
			end: this.end()
		};
		this.eol(), this.done({
			id: `note:${++this.notes}`,
			type: `Note`,
			range: i,
			text: n,
			drawn: t,
			...r
		}, `note`);
	}
	annotations() {
		let e = this.range(this.i++).start;
		this.expect(I.LBracket);
		let t = this.coordinate();
		this.expect(I.Comma);
		let n = this.coordinate();
		this.expect(I.RBracket);
		let r = {
			start: e,
			end: this.end()
		};
		this.eol(), this.done({
			id: this.id(`annotations`),
			type: `Annotations`,
			range: r,
			visibility: t,
			evolution: n
		}, `annotations`);
	}
	annotation() {
		let e = this.range(this.i++).start, t = this.number(I.Int, "an annotation has a whole number, such as `annotation 1, [0.5, 0.5] \"Text\"`");
		this.expect(I.Comma), this.expect(I.LBracket);
		let n = this.coordinate();
		this.expect(I.Comma);
		let r = this.coordinate();
		this.expect(I.RBracket), this.tested([I.String]), this.kind() !== I.String && this.fail([I.String], void 0, ["a text in quotes, such as `\"Annotation\"`"]);
		let i = this.quoted(this.i), a = wr(this.displayed(this.i++)), o = {
			start: e,
			end: this.end()
		};
		this.eol();
		let s = this.id(t0(`annotation`, String(t.value)));
		this.done({
			id: s,
			type: `Annotation`,
			range: o,
			number: t,
			visibility: n,
			evolution: r,
			text: a,
			drawn: i
		}, `annotation`);
	}
	accelerator(e) {
		let t = this.range(this.i++).start, n = this.name(), r = this.coordinates(), i = {
			start: t,
			end: this.end()
		};
		this.eol();
		let a = e === I.Accelerator ? `Accelerator` : `Deaccelerator`, o = e === I.Accelerator ? `accelerator` : `deaccelerator`;
		this.refer(n), this.done({
			id: this.id(t0(o, n.value)),
			type: a,
			range: i,
			name: n,
			...r
		}, o);
	}
	text(e) {
		let t = this.i++, { type: n, word: r } = _1[e] ?? mn, i = this.range(t), a = this.texts[r] = ei(n, this.displayed(t)), o = this.id(r);
		n === `Title` && (this.titleAstId = o, this.drawnTitle = { text: ei(n, this.cooked(t)) }), this.eol(L, "`title`, `accTitle` and `accDescr` end their line"), this.done({
			id: o,
			type: n,
			range: i,
			text: a
		}, r);
	}
	unresolved() {
		let { symbols: e } = this.st;
		Ev({
			symbols: e,
			src: this.src,
			defined: this.defined,
			statements: this.children
		});
	}
	model() {
		let { diagnostics: e } = this.st, t = Tv({
			src: this.src,
			view: this.view,
			statements: this.children,
			orphans: this.orphans,
			title: this.texts.title,
			titleAstId: this.titleAstId,
			drawnTitle: this.drawnTitle,
			accTitle: this.texts.accTitle,
			accDescr: this.texts.accDescr,
			frontMatterTitle: this.pre.frontMatter?.title,
			limits: this.opts
		}, e);
		e.list.sort((e, t) => e.range.start - t.range.start);
		let n = e.list.filter((e) => e.severity === `warning`);
		return Object.freeze({
			...t,
			warnings: Object.freeze(n)
		});
	}
};
const oy = /[\w-]/;
function sy(e, t, n) {
	for (let r = 0; r < n.length; r++) {
		let i = e.charCodeAt(t + r), a = n.charCodeAt(r);
		if (i !== a && !(a >= 97 && a <= 122 && i === a - 32)) return !1;
	}
	return !0;
}
function cy(e, t = w(e)) {
	let n = l(e, t);
	return sy(e, n, `wardley-beta`) ? !0 : sy(e, n, `wardley`) && !oy.test(e.charAt(n + 7));
}
const ly = {
	outsource: yt(`#666`),
	buy: yt(`#ccc`),
	build: yt(`#eee`),
	buildStroke: yt(`#000`),
	white: yt(`white`)
};
function uy(e, t) {
	let n = (t, n) => n ? e.color(t) : `currentColor`, { nodes: r } = t, i = t.accelerators.length + t.deaccelerators.length > 0, a = t.annotations.length > 0 || t.annotationsBox !== void 0;
	return {
		background: e.color(`wardleyBackgroundColor`),
		axis: e.color(`wardleyAxisColor`),
		axisText: e.color(`wardleyAxisTextColor`),
		grid: n(`wardleyGridColor`, t.grid.length > 0),
		componentFill: n(`wardleyComponentFill`, r.some((e) => e.glyph !== `none`)),
		componentStroke: n(`wardleyComponentStroke`, r.length > 0 || i),
		componentLabel: n(`wardleyComponentLabelColor`, r.some((e) => e.className !== `anchor`)),
		link: n(`wardleyLinkStroke`, t.links.length > 0 || t.pipelines.some((e) => e.joins.length > 0)),
		evolution: n(`wardleyEvolutionStroke`, t.trends.length > 0),
		annotationStroke: n(`wardleyAnnotationStroke`, a),
		annotationText: n(`wardleyAnnotationTextColor`, a),
		annotationFill: n(`wardleyAnnotationFill`, a)
	};
}
function dy(e, t, n, r) {
	let i = {
		w: r,
		paint: uy(n.theme, t),
		layout: t
	};
	(function(e, t, n, r) {
		let { theme: i, config: a } = n, o = i.font();
		en(r, n, {
			name: `wardley`,
			viewBox: t.bounds,
			maxWidth: function(e) {
				return cn(e?.useMaxWidth, `truthy`);
			}(d_(a)),
			title: e.accTitle,
			desc: e.accDescr,
			attrs: { "font-family": o }
		});
	})(e, t, n, r), r.open(`g`, { class: `wardley-map` }), by(e, i), xy(e, i), Sy(i), Cy(i), wy(i), Ty(i), e2(i), n2(i), r2(i), i2(i, `wardley-accelerators`, t.accelerators), i2(i, `wardley-deaccelerators`, t.deaccelerators), r.close(), r.close();
}
const fy = [
	`kind`,
	`bold`,
	`italic`,
	`underline`,
	`strike`,
	`attrs`
];
function py({ markup: e, label: { lines: t } }) {
	let [n, ...r] = t[0] ?? [];
	return e !== `plain` || t.length > 1 || r.length > 0 ? !1 : !n || fy.every((e) => !n[e]);
}
function my(e, t, n) {
	let r = {
		"font-size": t.font.size,
		"font-weight": t.font.weight === 700 ? `bold` : void 0
	}, i = t.rotate === 0 ? void 0 : se(t.rotate, t.at.x, t.at.y);
	if (py(t)) e.open(`text`, {
		...n,
		x: t.at.x,
		y: t.at.y,
		...r,
		"text-anchor": t.anchor,
		"dominant-baseline": t.baseline === `auto` ? void 0 : t.baseline,
		transform: i
	}), e.text(t.text), e.close();
	else {
		let a = t.anchor === `start` ? {
			...t.label,
			left: !0
		} : t.label, o = {
			...n,
			x: t.at.x,
			y: t.at.y,
			...r,
			transform: i
		};
		e.label(a, t.x + t.width / 2, t.y + t.height / 2, o);
	}
}
const hy = (e) => me([`stroke-dasharray:${e}`]).shape, gy = {
	stage: hy(F.stage.dash),
	grid: hy(F.grid.dash),
	join: hy(F.pipeline.joinDash),
	link: hy(F.link.dash),
	trend: hy(F.trend.dash)
}, _y = ({ from: e, to: t }) => ({
	x1: e.x,
	y1: e.y,
	x2: t.x,
	y2: t.y
});
function vy(e, t) {
	let [n, ...r] = e;
	t.moveTo(n.x, n.y);
	for (let e of r) t.lineTo(e.x, e.y);
	return t.close().done();
}
function yy(e, { triangle: t, cls: n, ast: r, fill: i }) {
	e.leaf(`path`, {
		class: n,
		"data-id": r,
		d: vy(t, e.path()),
		fill: i,
		stroke: `none`
	});
}
function by(e, { w: t, paint: n, layout: r }) {
	let { bounds: i } = r;
	if (t.leaf(`rect`, {
		class: `wardley-background`,
		x: i.x,
		y: i.y,
		width: i.width,
		height: i.height,
		fill: n.background
	}), r.title) {
		let i = e.titleAstId;
		my(t, r.title, {
			class: `wardley-title`,
			"data-id": i,
			"data-ast": i,
			fill: n.axisText
		});
	}
	let { axes: a } = r;
	t.open(`g`, { class: `wardley-axes` });
	let o = {
		stroke: n.axis,
		"stroke-width": F.axis.stroke
	};
	t.leaf(`line`, {
		..._y(a.x),
		...o
	}), t.leaf(`line`, {
		..._y(a.y),
		...o
	}), my(t, a.xLabel, {
		class: `wardley-axis-label wardley-axis-label-x`,
		fill: n.axisText
	}), my(t, a.yLabel, {
		class: `wardley-axis-label wardley-axis-label-y`,
		fill: n.axisText
	}), t.close();
}
function xy(e, { w: t, paint: n, layout: r }) {
	let i = e.evolution?.astId;
	t.open(`g`, {
		class: `wardley-stages`,
		"data-id": i,
		"data-ast": i
	});
	for (let e of r.stages) e.divider && t.leaf(`line`, {
		..._y(e.divider),
		stroke: n.axis,
		"stroke-width": F.stage.stroke,
		...gy.stage,
		opacity: F.stage.opacity
	}), my(t, e.label, {
		class: `wardley-stage-label`,
		fill: n.axisText
	});
	t.close();
}
function Sy({ w: e, paint: t, layout: n }) {
	if (n.grid.length !== 0) {
		e.open(`g`, { class: `wardley-grid` });
		for (let r of n.grid) e.leaf(`line`, {
			..._y(r),
			stroke: t.grid,
			"stroke-width": F.grid.stroke,
			...gy.grid
		});
		e.close();
	}
}
function Cy({ w: e, paint: t, layout: n }) {
	let { pipelines: r } = n;
	if (r.length === 0) return;
	let { pipeline: i } = F;
	e.open(`g`, { class: `wardley-pipelines` });
	for (let n of r) e.leaf(`rect`, {
		class: `wardley-pipeline-box`,
		"data-id": n.ast,
		"data-ast": n.ast,
		...n.box,
		fill: `none`,
		stroke: t.axis,
		"stroke-width": i.stroke,
		rx: i.radius,
		ry: i.radius
	});
	if (e.close(), r.some((e) => e.joins.length > 0)) {
		e.open(`g`, { class: `wardley-pipeline-links` });
		for (let n of r) for (let r of n.joins) e.leaf(`line`, {
			class: `wardley-pipeline-evolution-link`,
			"data-id": n.ast,
			..._y(r),
			stroke: t.link,
			"stroke-width": i.joinStroke,
			...gy.join
		});
		e.close();
	}
}
function wy({ w: e, paint: t, layout: n }) {
	let { links: r } = n;
	if (r.length !== 0) {
		e.open(`g`, { class: `wardley-links` });
		for (let n of r) {
			e.leaf(`line`, {
				class: n.dashed ? `wardley-link wardley-link--dashed` : `wardley-link`,
				"data-id": n.ast,
				"data-ast": n.ast,
				..._y(n),
				stroke: t.link,
				"stroke-width": F.link.stroke,
				...n.dashed ? gy.link : {}
			});
			for (let r of [n.heads.start, n.heads.end]) r && yy(e, {
				triangle: r,
				cls: `wardley-link-head`,
				ast: n.ast,
				fill: t.link
			});
		}
		for (let n of r) n.label && my(e, n.label, {
			class: `wardley-link-label`,
			"data-id": n.ast,
			fill: t.axisText
		});
		e.close();
	}
}
function Ty({ w: e, paint: t, layout: n }) {
	let { trends: r } = n;
	if (r.length !== 0) {
		e.open(`g`, { class: `wardley-trends` });
		for (let n of r) e.leaf(`line`, {
			class: `wardley-trend`,
			"data-id": n.ast,
			"data-ast": n.ast,
			..._y(n),
			stroke: t.evolution,
			"stroke-width": F.trend.stroke,
			...gy.trend
		}), yy(e, {
			triangle: n.head,
			cls: `wardley-trend-head`,
			ast: n.ast,
			fill: t.evolution
		});
		e.close();
	}
}
const Ey = {
	outsource: {
		cls: `wardley-outsource-overlay`,
		fill: ly.outsource
	},
	buy: {
		cls: `wardley-buy-overlay`,
		fill: ly.buy
	},
	build: {
		cls: `wardley-build-overlay`,
		fill: ly.build,
		stroke: ly.buildStroke
	},
	market: {
		cls: `wardley-market-overlay`,
		fill: ly.white
	}
};
function e2(e) {
	let { w: t, layout: n } = e;
	if (n.nodes.length !== 0) {
		t.open(`g`, { class: `wardley-nodes` });
		for (let t of n.nodes) t2(e, t);
		t.close();
	}
}
function t2({ w: e, paint: t }, n) {
	let { point: r, overlay: i, market: a, inertia: o } = n, s = {
		stroke: t.componentStroke,
		"stroke-width": F.node.stroke
	};
	if (e.open(`g`, {
		class: `wardley-node wardley-node--${n.className}`,
		"data-id": n.ast,
		"data-ast": n.ast
	}), i) {
		let n = Ey[i.strategy];
		e.leaf(`circle`, {
			class: n.cls,
			cx: r.x,
			cy: r.y,
			r: i.radius,
			fill: n.fill,
			stroke: n.stroke ?? t.componentStroke,
			"stroke-width": F.node.stroke
		});
	}
	if (n.glyph === `circle` && e.leaf(`circle`, {
		cx: r.x,
		cy: r.y,
		r: n.radius,
		fill: t.componentFill,
		...s
	}), a) {
		let [n, r, i] = a.dots;
		for (let [t, a] of [
			[n, r],
			[r, i],
			[i, n]
		]) e.leaf(`line`, {
			class: `wardley-market-line`,
			..._y({
				from: t,
				to: a
			}),
			...s
		});
		for (let n of a.dots) e.leaf(`circle`, {
			class: `wardley-market-dot`,
			cx: n.x,
			cy: n.y,
			r: a.radius,
			fill: ly.white,
			stroke: t.componentStroke,
			"stroke-width": F.node.dotStroke
		});
	}
	n.glyph === `square` && e.leaf(`rect`, {
		x: r.x - n.radius,
		y: r.y - n.radius,
		width: n.radius * 2,
		height: n.radius * 2,
		fill: t.componentFill,
		...s
	}), o && e.leaf(`line`, {
		class: `wardley-inertia`,
		..._y(o.line),
		stroke: t.componentStroke,
		"stroke-width": o.width
	}), my(e, n.label, {
		class: `wardley-node-label`,
		"data-id": n.ast,
		fill: n.className === `anchor` ? t.axisText : t.componentLabel
	}), e.close();
}
function n2({ w: e, paint: t, layout: n }) {
	let { annotations: r, annotationsBox: i } = n;
	if (r.length === 0 && !i) return;
	let { annotation: a } = F;
	e.open(`g`, { class: `wardley-annotations` });
	for (let n of r) e.open(`g`, {
		class: `wardley-annotation`,
		"data-id": n.ast,
		"data-ast": n.ast
	}), e.leaf(`circle`, {
		cx: n.point.x,
		cy: n.point.y,
		r: n.radius,
		fill: t.annotationFill,
		stroke: t.annotationStroke,
		"stroke-width": a.stroke
	}), my(e, n.label, {
		"data-id": n.ast,
		fill: t.annotationText
	}), e.close();
	if (i) {
		e.open(`g`, {
			class: `wardley-annotations-box`,
			"data-id": i.ast,
			"data-ast": i.ast
		}), e.leaf(`rect`, {
			...i.box,
			fill: t.annotationFill,
			stroke: t.annotationStroke,
			"stroke-width": a.boxStroke,
			rx: a.boxRadius,
			ry: a.boxRadius
		});
		for (let n of i.lines) my(e, n, { fill: t.annotationText });
		e.close();
	}
	e.close();
}
function r2({ w: e, paint: t, layout: n }) {
	if (n.notes.length !== 0) {
		e.open(`g`, { class: `wardley-notes` });
		for (let r of n.notes) my(e, r.label, {
			"data-id": r.ast,
			"data-ast": r.ast,
			fill: t.axisText
		});
		e.close();
	}
}
function i2({ w: e, paint: t }, n, r) {
	if (r.length !== 0) {
		e.open(`g`, { class: n });
		for (let n of r) e.leaf(`path`, {
			"data-id": n.ast,
			"data-ast": n.ast,
			d: vy(n.outline, e.path()),
			fill: ly.white,
			stroke: t.componentStroke,
			"stroke-width": F.accelerator.stroke
		}), my(e, n.label, {
			"data-id": n.ast,
			fill: t.axisText
		});
		e.close();
	}
}
const a2 = {
	id: `wardley`,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	configSection: u_,
	configDefaults: l_,
	detector: (e) => cy(e),
	parse: (e, t) => {
		let { maxNodes: n, maxEdges: r } = t.limits ?? ae(t.config);
		return ry(e, {
			preprocessed: t.preprocessed,
			maxNodes: n,
			maxEdges: r
		});
	},
	layout: (e, t) => T_(e, t),
	render: (e, t, n, r) => dy(e, t, n, r),
	theme: {
		section: `wardley`,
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
		}(`wardleyBackgroundColor wbg color backgroundColor wardleyAxisColor wax color axisColor wardleyAxisTextColor wat color axisTextColor wardleyGridColor wgr color gridColor wardleyComponentFill wcf color componentFill wardleyComponentStroke wcs color componentStroke wardleyComponentLabelColor wcl color componentLabelColor wardleyLinkStroke wls color linkStroke wardleyEvolutionStroke wes color evolutionStroke wardleyAnnotationStroke was color annotationStroke wardleyAnnotationTextColor wtc color annotationTextColor wardleyAnnotationFill waf color annotationFill wardleyEvolutionColor wec color -`),
		rules: { light: {
			wardleyBackgroundColor: `canvasBkg`,
			wardleyAxisColor: `canvasLineColor`,
			wardleyAxisTextColor: `canvasTextColor`,
			wardleyGridColor: `lightgrey`,
			wardleyComponentFill: `canvasBkg`,
			wardleyComponentStroke: `canvasLineColor`,
			wardleyComponentLabelColor: `canvasTextColor`,
			wardleyLinkStroke: `canvasLineColor`,
			wardleyEvolutionColor: `#dc3545`,
			wardleyEvolutionStroke: `wardleyEvolutionColor`,
			wardleyAnnotationStroke: `canvasLineColor`,
			wardleyAnnotationTextColor: `canvasTextColor`,
			wardleyAnnotationFill: `canvasBkg`
		} },
		families: {
			classic: { dark: {
				rules: {
					wardleyComponentFill: `mainBkg`,
					wardleyAnnotationFill: `mainBkg`
				},
				values: { wardleyEvolutionColor: `#ff6b6b` }
			} },
			redux: { fallback: `classic` },
			indigo: { fallback: `redux` },
			neo: { fallback: `classic` }
		}
	}
};
var o2 = e({
	default: () => a2,
	wardley: () => a2
});
const s2 = {
	ellipseRadius: .15,
	headroom: 16
}, c2 = {
	quadrantLabelDy: -30,
	confusionLabelDy: -10,
	modelDy: -10,
	practiceDy: 5,
	disorderDy: 8
}, R = {
	height: 26,
	paddingX: 10,
	gap: 4,
	radius: 4,
	quadrantTop: 25,
	quadrantTopBare: 15,
	confusionTop: 22,
	confusionTopBare: 14,
	maxConfusion: 3,
	strokeWidth: 1
}, l2 = {
	bend: .15,
	labelDy: -6,
	markerBox: 10,
	markerRefX: 9,
	markerRefY: 5,
	markerWidth: 6
}, u2 = {
	paddingShare: -.5,
	sizeDelta: 2
}, d2 = {
	smallerDelta: -1,
	bold: 700,
	normal: 400
}, z = {
	segments: 7,
	jitterSpan: 2,
	controlShare: 1.5,
	foldJitterStep: 17,
	foldControlStep: 31,
	foldControlOffset: 7,
	horizonSeedOffset: 100,
	horizonJitterStep: 23,
	horizonControlStep: 37,
	horizonControlOffset: 11
}, f2 = {
	amplitude: .03,
	top: .5,
	first: [
		[1, .2],
		[-1.5, .55],
		[.5, .75]
	],
	second: [
		[-1, .85],
		[.3, .95],
		[0, 1]
	]
};
function p2(e) {
	let t = e + 0x6d2b79f5 | 0;
	return t = Math.imul(t ^ t >>> 15, t | 1), (((t ^= t + Math.imul(t ^ t >>> 7, t | 61)) ^ t >>> 14) >>> 0) / 4294967296;
}
function m2(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) t = (t << 5) - t + e.charCodeAt(n), t |= 0;
	return t;
}
const h2 = (e) => e % 2 == 0 ? 1 : -1;
function g2(e, t, n, r) {
	let i = e / 2, a = t / z.segments, o = [];
	for (let e = 0; e <= z.segments; e++) {
		let t = p2(n + e * z.foldJitterStep) * r * z.jitterSpan - r;
		o.push({
			x: i + t,
			y: e * a
		});
	}
	let s = [];
	for (let e = 0; e < z.segments; e++) {
		let t = o[e], i = o[e + 1], a = (t.y + i.y) / 2, c = r * z.controlShare * h2(e) * p2(n + e * z.foldControlStep + z.foldControlOffset);
		s.push({
			c1: {
				x: t.x + c,
				y: a
			},
			c2: {
				x: i.x - c,
				y: a
			},
			to: i
		});
	}
	return {
		from: o[0],
		segments: s
	};
}
function _2(e, t, n, r) {
	let i = n + z.horizonSeedOffset, a = t / 2, o = e / z.segments, s = [];
	for (let e = 0; e <= z.segments; e++) {
		let t = p2(i + e * z.horizonJitterStep) * r * z.jitterSpan - r;
		s.push({
			x: e * o,
			y: a + t
		});
	}
	let c = [];
	for (let e = 0; e < z.segments; e++) {
		let t = s[e], n = s[e + 1], a = (t.x + n.x) / 2, o = r * z.controlShare * h2(e) * p2(i + e * z.horizonControlStep + z.horizonControlOffset);
		c.push({
			c1: {
				x: a,
				y: t.y + o
			},
			c2: {
				x: a,
				y: n.y - o
			},
			to: n
		});
	}
	return {
		from: s[0],
		segments: c
	};
}
const v2 = {
	useMaxWidth: !0,
	width: 800,
	height: 600,
	padding: 40,
	showDomainDescriptions: !0,
	boundaryAmplitude: 8,
	seed: 0
}, y2 = v2, B = {
	width: y2.width,
	height: y2.height,
	padding: y2.padding,
	showDomainDescriptions: y2.showDomainDescriptions,
	boundaryAmplitude: y2.boundaryAmplitude,
	seed: y2.seed,
	minSize: 1,
	minPadding: 0,
	minAmplitude: 0,
	maxAmplitude: 50
};
function b2(e, t) {
	let n = e ?? {}, r = (e, r, i, a = !1) => {
		var o;
		return t({
			code: `CYNEFIN_CONFIG_INVALID`,
			message: `cynefin.${e} is ${typeof (o = n[e]) == `string` ? `"${o}"` : typeof o == `object` && o ? JSON.stringify(o) : String(o)}, not ${r}; using ${a ? `` : `the default `}${i}`,
			path: `cynefin.${e}`
		});
	}, i = (e, t, i) => {
		let a = n[e];
		if (a === void 0) return B[e];
		let o = `a number of ${t} or more`;
		if (typeof a != `number` || !Number.isFinite(a) || a < t) r(e, o, B[e]);
		else if (!i(a)) r(e, `${o} that keeps the canvas finite`, B[e]);
		else return a;
		return B[e];
	}, a = (e, t, n) => Number.isFinite((e + 2 * n) * s2.headroom) && Number.isFinite((t + 2 * n) * s2.headroom), o = i(`width`, B.minSize, (e) => a(e, B.height, B.padding)), s = i(`height`, B.minSize, (e) => a(B.width, e, B.padding)), c = i(`padding`, B.minPadding, (e) => a(o, s, e)), l = () => {
		let e = n.boundaryAmplitude;
		if (e === void 0) return B.boundaryAmplitude;
		let t = `a number from ${B.minAmplitude} to ${B.maxAmplitude}`;
		if (typeof e != `number` || Number.isNaN(e)) return r(`boundaryAmplitude`, t, B.boundaryAmplitude), B.boundaryAmplitude;
		let i = Math.min(B.maxAmplitude, Math.max(B.minAmplitude, e));
		return i !== e && r(`boundaryAmplitude`, t, i, !0), i;
	}, u = () => {
		let e = n.seed;
		return e === void 0 ? B.seed : typeof e == `number` && Number.isFinite(e) ? e : (r(`seed`, `a finite number`, B.seed), B.seed);
	}, d = n.showDomainDescriptions;
	return {
		width: o,
		height: s,
		padding: c,
		showDomainDescriptions: d === void 0 ? B.showDomainDescriptions : !!d,
		boundaryAmplitude: l(),
		seed: u()
	};
}
function x2(e, t, n, r) {
	let i = Math.min(e, r), a = Math.max(e, r), o = -e + 3 * t - 3 * n + r, s = 2 * (e - 2 * t + n), c = t - e, l = Math.max(Math.abs(o), Math.abs(s), Math.abs(c)), u = [];
	if (l > 0) {
		let [e, t, n] = [
			o / l,
			s / l,
			c / l
		];
		if (e === 0) u.push(-n / t);
		else {
			let r = t * t - 4 * e * n;
			if (r >= 0) {
				let n = Math.sqrt(r);
				u.push((-t + n) / (2 * e), (-t - n) / (2 * e));
			}
		}
	}
	for (let o of u) {
		if (!(o > 0 && o < 1)) continue;
		let s = 1 - o, c = s * s * s * e + 3 * s * s * o * t + 3 * s * o * o * n + o * o * o * r;
		i = Math.min(i, c), a = Math.max(a, c);
	}
	return [i, a];
}
function S2(e, t, n) {
	let r = Math.min(e, n), i = Math.max(e, n), a = e - 2 * t + n;
	if (a !== 0) {
		let o = (e - t) / a;
		if (o > 0 && o < 1) {
			let a = 1 - o, s = a * a * e + 2 * a * o * t + o * o * n;
			r = Math.min(r, s), i = Math.max(i, s);
		}
	}
	return [r, i];
}
const C2 = ([e, t], [n, r]) => ({
	x: e,
	y: n,
	width: t - e,
	height: r - n
});
function w2(e) {
	let t = new tt(), n = e.from;
	for (let r of e.segments) t.add(C2(x2(n.x, r.c1.x, r.c2.x, r.to.x), x2(n.y, r.c1.y, r.c2.y, r.to.y))), n = r.to;
	return e.segments.length === 0 && t.add({
		...n,
		width: 0,
		height: 0
	}), t.rect();
}
function T2(e, t, n) {
	return C2(S2(e.x, t.x, n.x), S2(e.y, t.y, n.y));
}
function E2(e, t) {
	let n = (e) => ({
		x: e.x,
		y: t(e.y)
	});
	return {
		from: n(e.from),
		segments: e.segments.map((e) => ({
			c1: n(e.c1),
			c2: n(e.c2),
			to: n(e.to)
		}))
	};
}
function e4(e) {
	let t = new tt();
	for (let n of e) t.add({
		...n,
		width: 0,
		height: 0
	});
	return t.rect();
}
const t4 = [
	`complex`,
	`complicated`,
	`chaotic`,
	`clear`
], n4 = [...t4, `confusion`];
function r4(e, t) {
	var n;
	let r = b2(t.config.cynefin, (e) => t.warn(e)), i = (n = t.theme, {
		domainFontSize: n.number(`cynefinDomainFontSize`),
		itemFontSize: n.number(`cynefinItemFontSize`),
		boundaryWidth: n.number(`cynefinBoundaryWidth`),
		cliffWidth: n.number(`cynefinCliffWidth`),
		arrowWidth: n.number(`cynefinArrowWidth`)
	}), a = i4(r, i, t), o = new Map(e.domains.map((e) => [e.name, e])), s = a4(a, o), c = o4(a, s), l = c4(r, o, c), u = function(e, t) {
		return Number.isFinite(e) && e !== 0 ? e : m2(t);
	}(r.seed, t.idPrefix), d = s4(r, u, c), { labels: f, subtitles: p } = l4(a, l), { items: m, overflow: h } = f4(a, l, o, s), g = e.transitions.flatMap((e) => p4(a, l, e, i)), _ = e.title ? function(e, t) {
		let n = e.rich(t, e.fonts.title), r = e.o.padding * u2.paddingShare + n.lineHeight / 2 - n.height;
		return {
			x: e.o.width / 2 - n.width / 2,
			y: r,
			width: n.width,
			height: n.height,
			text: n
		};
	}(a, e.title) : void 0, v = {
		boundary: i.boundaryWidth,
		cliff: i.cliffWidth,
		arrow: i.arrowWidth,
		item: R.strokeWidth
	}, y = {
		width: r.width,
		height: c.top + c.bottom,
		padding: r.padding,
		offset: {
			x: r.padding,
			y: r.padding
		},
		showDomainDescriptions: r.showDomainDescriptions,
		seed: u,
		quadrants: l.quadrants,
		confusion: l.confusion,
		boundaries: d,
		strokes: v,
		labels: f,
		subtitles: p,
		items: m,
		...h ? { overflow: h } : {},
		transitions: g,
		..._ ? { title: _ } : {},
		fonts: a.fonts
	}, b = m4(y);
	return {
		...y,
		bounds: b,
		viewBox: {
			...b,
			x: b.x + r.padding,
			y: b.y + r.padding
		}
	};
}
function i4(e, t, n) {
	let r = n.theme.value(`fontFamily`), i = (e, t, n = `normal`) => ({
		family: r,
		size: e,
		weight: t,
		style: n
	}), a = (e) => ({
		family: e.family,
		size: e.size,
		weight: e.weight
	}), o = (e) => e.style === `italic` ? pe.Italic : 0, s = t.itemFontSize + d2.smallerDelta, c = n.inline ? { inline: n.inline } : {};
	return {
		o: e,
		fonts: {
			label: i(t.domainFontSize, d2.bold),
			subtitle: i(s, d2.normal, `italic`),
			item: i(t.itemFontSize, d2.normal),
			transition: i(s, d2.normal),
			title: i(t.domainFontSize + u2.sizeDelta, d2.bold)
		},
		plain: (e, t) => ve(e, a(t), 1 / 0, n.measurer, { style: o(t) }),
		rich: (e, t, r = !1) => {
			let i = r ? e.slice(1, -1) : e, s = nn(i, { markdown: r }, {
				config: n.config,
				warn: n.warn,
				...c
			}), l = {
				...c,
				...s,
				style: o(t)
			};
			return ve(s.text, a(t), 1 / 0, n.measurer, l);
		}
	};
}
function a4(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of n4) {
		let i = t.get(r)?.items ?? [];
		i.length > 0 && n.set(r, d4(r, i).map((t) => e.rich(t.label, e.fonts.item, t.markdown)));
	}
	return n;
}
function o4(e, t) {
	let n = e.o.height / 2, r = (r) => {
		let i = n;
		for (let a of r) {
			let r = t.get(a);
			if (!r) continue;
			let o = n / 2 + u4(a, e.o.showDomainDescriptions);
			for (let e of r) o += R.height + _4(e) + R.gap;
			o > i && (i = o);
		}
		return i;
	};
	return {
		top: r([`complex`, `complicated`]),
		bottom: r([`chaotic`, `clear`])
	};
}
function s4(e, t, n) {
	let r = e.height / 2, i = g2(e.width, n.top + n.bottom, t, e.boundaryAmplitude), a = _2(e.width, e.height, t, e.boundaryAmplitude), o = function(e, t) {
		let n = e / 2, r = t * f2.top, i = e * f2.amplitude, a = ([e, a]) => ({
			x: n + i * e,
			y: r + (t - r) * a
		}), [o, s, c] = f2.first, [l, u, d] = f2.second;
		return {
			from: {
				x: n,
				y: r
			},
			segments: [{
				c1: a(o),
				c2: a(s),
				to: a(c)
			}, {
				c1: a(l),
				c2: a(u),
				to: a(d)
			}]
		};
	}(e.width, e.height);
	return n.top === r && n.bottom === r ? {
		fold: i,
		horizon: a,
		cliff: o
	} : {
		fold: i,
		horizon: E2(a, (e) => e - r + n.top),
		cliff: E2(o, (e) => n.top + (e - r) * (n.bottom / r))
	};
}
function c4(e, t, n) {
	let r = e.width / 2, i = e.height / 2, a = (e) => {
		let n = t.get(e);
		return n ? { ast: n.ast } : {};
	}, o = {
		y: 0,
		height: n.top
	}, s = {
		y: n.top,
		height: n.bottom
	}, c = {
		complex: {
			x: 0,
			...o
		},
		complicated: {
			x: r,
			...o
		},
		chaotic: {
			x: 0,
			...s
		},
		clear: {
			x: r,
			...s
		}
	}, l = t4.map((e) => {
		let { x: t, y: n, height: o } = c[e];
		return {
			name: e,
			x: t,
			y: n,
			width: r,
			height: o,
			center: {
				x: t + r / 2,
				y: n + i / 2
			},
			...a(e)
		};
	}), u = function(e, t) {
		return {
			center: {
				x: e / 2,
				y: t / 2
			},
			rx: e * s2.ellipseRadius,
			ry: t * s2.ellipseRadius,
			strokeWidth: 1.5
		};
	}(e.width, e.height), d = {
		...u,
		center: {
			x: u.center.x,
			y: n.top
		},
		...a(`confusion`)
	};
	return {
		quadrants: l,
		confusion: d,
		center: (e) => e === `confusion` ? d.center : l[t4.indexOf(e)].center
	};
}
function l4(e, t) {
	let n = e.o.showDomainDescriptions, r = (e, t, n, r) => ({
		domain: e,
		...g4(t, n, r)
	}), i = (t) => e.plain(Tn(t), e.fonts.label), a = (t) => e.plain(t, e.fonts.subtitle), { x: o, y: s } = t.confusion.center, c = t.quadrants.map(({ name: e, center: { x: t, y: a } }) => r(e, i(e), t, a + (n ? c2.quadrantLabelDy : 0)));
	if (c.push(r(`confusion`, i(`confusion`), o, s + (n ? c2.confusionLabelDy : 0))), !n) return {
		labels: c,
		subtitles: []
	};
	let l = t.quadrants.flatMap(({ name: e, center: { x: t, y: n } }) => [r(e, a(ln[e].model), t, n + c2.modelDy), r(e, a(ln[e].practice), t, n + c2.practiceDy)]);
	return l.push(r(`confusion`, a(ln.confusion.practice), o, s + c2.disorderDy)), {
		labels: c,
		subtitles: l
	};
}
function u4(e, t) {
	return e === `confusion` ? t ? R.confusionTop : R.confusionTopBare : t ? R.quadrantTop : R.quadrantTopBare;
}
function d4(e, t) {
	return e === `confusion` ? t.slice(0, R.maxConfusion) : t;
}
function f4(e, t, n, r) {
	let i = [], a;
	for (let o of n4) {
		let s = n.get(o), c = r.get(o);
		if (!s || !c) continue;
		let l = t.center(o), u = d4(o, s.items), d = l.y + u4(o, e.o.showDomainDescriptions), f = (e) => {
			let t = e.width + R.paddingX * 2, n = R.height + _4(e), r = {
				domain: o,
				x: l.x - t / 2,
				y: d,
				width: t,
				height: n
			};
			return d += n + R.gap, {
				...r,
				label: g4(e, l.x, r.y + n / 2),
				radius: R.radius
			};
		};
		u.forEach((e, t) => {
			i.push({
				...f(c[t]),
				ast: e.ast,
				index: t,
				id: e.label
			});
		});
		let p = s.items.length - u.length;
		p > 0 && (a = {
			...f(e.plain(`+${p} more`, e.fonts.item)),
			count: p
		});
	}
	return a ? {
		items: i,
		overflow: a
	} : { items: i };
}
function p4(e, t, n, r) {
	if (n.from === n.to) return [];
	let i = t.center(n.from), a = t.center(n.to), o = a.x - i.x, s = a.y - i.y, c = Math.hypot(o, s), l = c * l2.bend, u = c === 0 ? 0 : -s / c, d = c === 0 ? 0 : o / c, f = {
		x: (i.x + a.x) / 2 + u * l,
		y: (i.y + a.y) / 2 + d * l
	}, p = h4(f, a, r.arrowWidth), m = {
		from: n.from,
		to: n.to,
		ast: n.ast,
		start: i,
		control: f,
		end: a,
		head: p
	};
	if (!n.label) return [m];
	let h = e.rich(n.label, e.fonts.transition, n.markdown), g = f.y + l2.labelDy - h.baseline - _4(h), _ = {
		x: f.x - h.width / 2,
		y: g,
		width: h.width,
		height: h.height,
		text: h
	};
	return [{
		...m,
		label: _
	}];
}
function m4(e) {
	let { padding: t, strokes: n, confusion: r } = e, i = new tt();
	i.add({
		x: -t,
		y: -t,
		width: e.width + 2 * t,
		height: e.height + 2 * t
	});
	for (let t of e.quadrants) i.add(t);
	let a = {
		x: r.center.x - r.rx,
		y: r.center.y - r.ry,
		width: 2 * r.rx,
		height: 2 * r.ry
	};
	i.add(_e(a, r.strokeWidth / 2)), i.add(_e(w2(e.boundaries.fold), n.boundary / 2)), i.add(_e(w2(e.boundaries.horizon), n.boundary / 2)), i.add(_e(w2(e.boundaries.cliff), n.cliff / 2));
	for (let t of [...e.labels, ...e.subtitles]) i.add(t);
	for (let t of e.overflow ? [...e.items, e.overflow] : e.items) i.add(_e(t, n.item / 2)), i.add(t.label);
	for (let t of e.transitions) i.add(_e(T2(t.start, t.control, t.end), n.arrow / 2)), i.add(e4(t.head)), t.label && i.add(t.label);
	return e.title && i.add(e.title), i.rect();
}
function h4(e, t, n) {
	let r = t.x - e.x, i = t.y - e.y, a = Math.hypot(r, i), o = a === 0 ? 1 : r / a, s = a === 0 ? 0 : i / a, c = l2.markerWidth * n / l2.markerBox, l = (e, n) => {
		let r = (e - l2.markerRefX) * c, i = (n - l2.markerRefY) * c;
		return {
			x: t.x + r * o - i * s,
			y: t.y + r * s + i * o
		};
	};
	return [
		l(0, 0),
		l(l2.markerBox, l2.markerRefY),
		l(0, l2.markerBox)
	];
}
function g4(e, t, n) {
	let { width: r, height: i } = e;
	return {
		x: t - r / 2,
		y: n - i / 2,
		width: r,
		height: i,
		text: e
	};
}
function _4(e) {
	return Math.max(0, e.height - e.lineHeight);
}
const v4 = [
	`complex`,
	`complicated`,
	`clear`,
	`chaotic`,
	`confusion`
], V = {
	HeaderColon: 16,
	Header: 17,
	Arrow: 18,
	Colon: 19,
	DomainName: 20,
	AccDescr: 21,
	AccTitle: 22,
	Title: 23,
	String: 24,
	Yaml: 25
}, y4 = k(D.Comment, D.Directive, D.Space, V.Yaml);
V.HeaderColon, V.Header, V.Arrow, V.Colon, V.DomainName, V.AccDescr, V.AccTitle, V.Title, V.String, D.Newline, V.Yaml, D.Directive, D.Comment, D.Error;
const b4 = [`cynefin-beta`, `cynefin`], x4 = {
	accDescr: V.AccDescr,
	accTitle: V.AccTitle,
	title: V.Title,
	string: V.String,
	yaml: V.Yaml,
	charsPerToken: 8
};
var S4 = class extends dn {
	scan(e) {
		let { text: t } = this, n = t.charCodeAt(e), r = n === 99 ? this.header(e) : -1;
		return r < 0 && n === 45 && t.startsWith(`-->`, e) && (r = this.match(V.Arrow, e + 3)), r < 0 && n === 58 && (r = this.match(V.Colon, e + 1)), r < 0 && n === 99 && (r = this.domainName(e)), r < 0 && (r = this.accessibility(e)), r < 0 && (n === 34 || n === 39) && (r = this.string(e, n)), r < 0 ? this.tail(e, n) : r;
	}
	header(e) {
		let { text: t } = this;
		for (let n of b4) {
			if (!t.startsWith(n, e)) continue;
			let r = e + n.length, i = t.charCodeAt(r);
			if (i === 58) return this.match(V.HeaderColon, r + 1);
			if (r >= this.n || y(i) || i === 37 && t.charCodeAt(r + 1) === 37) return this.match(V.Header, r);
		}
		return -1;
	}
	domainName(e) {
		for (let t of v4) if (this.text.startsWith(t, e)) return this.match(V.DomainName, e + t.length);
		return -1;
	}
	tail = wn(this.text, this.match.bind(this), this.directiveOrComment.bind(this), this.yaml.bind(this));
};
const C4 = [
	V.Title,
	V.AccTitle,
	V.AccDescr
], w4 = [V.Header, V.HeaderColon], T4 = [
	V.DomainName,
	...C4,
	D.Newline,
	D.EOF
], E4 = [D.Newline, D.EOF], e3 = [...w4, D.Newline], t3 = [V.String, ...T4], n3 = [V.Colon, ...E4], r3 = k(D.Newline, D.EOF), i3 = k(V.Colon, V.Arrow, V.String), a3 = Er(V.Title, V.AccTitle, V.AccDescr), o3 = f(v4.map((e) => `\`${e}\``)), s3 = new xe([
	["`cynefin` (or `cynefin-beta`)", w4],
	[`a domain (${o3})`, [V.DomainName]],
	["an item such as `\"Probe\"`", [V.String]],
	["`title`, `accTitle:` or `accDescr`", C4],
	["`-->`", [V.Arrow]],
	["`:` and a label", [V.Colon]],
	[`a line break`, [D.Newline]],
	[`the end of the text`, [D.EOF]]
]), c3 = `put each transition, title and accessibility statement on a line of its own`, l3 = `stray`, u3 = xt(`${Ce}${Se}`);
function d3(e, t = {}) {
	return new p3(e, t).parse();
}
const f3 = {
	lex: function(e, t, n, r = {}) {
		return new S4(e, t, n, x4, r.verbatim === !0).run();
	},
	trivia: y4,
	probeFollows: i3,
	probeMode: Tr({
		texts: a3,
		accDescr: V.AccDescr,
		string: V.String
	})
};
var p3 = class extends fn {
	options;
	children = [];
	blocks = /* @__PURE__ */ new Map();
	transitions = [];
	selfLoops = [];
	itemCount = 0;
	transitionCount = 0;
	open;
	texts = {
		title: ``,
		accTitle: ``,
		accDescr: ``
	};
	constructor(e, t) {
		let n = t.preprocessed;
		super(e, n ?? w(e), !n, f3, t.probe), this.options = t;
	}
	parse() {
		let e = this.st;
		this.statement(() => this.header()), this.document(), this.warnDuplicates(), this.warnSelfLoops(), e.diagnostics.list.sort((e, t) => e.range.start - t.range.start);
		let t = [];
		for (let [e, n] of this.blocks) {
			let r = n[n.length - 1];
			if (!r) continue;
			let i = r.children.map((e) => Object.freeze({
				label: e.label,
				...e.markdown ? { markdown: e.markdown } : {},
				ast: e.id
			}));
			t.push(Object.freeze({
				name: e,
				ast: r.id,
				items: Object.freeze(i)
			}));
		}
		return this.finish({
			domains: Object.freeze(t),
			transitions: Object.freeze(this.transitions)
		}, this.texts, this.children, this.options);
	}
	domain(e) {
		let t = this.raw(e), n = v4.find((e) => e === t);
		if (n === void 0) throw Error(`cynefin parser: \`${t}\` is not a domain name`);
		return n;
	}
	edgeId(e, t) {
		let n = `t:${e}>${t}`, r = (this.mentions.get(n) ?? 0) + 1;
		return this.mentions.set(n, r), r === 1 ? n : `${n}#${r}`;
	}
	fail(e, t) {
		let n = this.st, r = this.range();
		throw this.kind() === D.Error ? (this.badCharacters(this.i, t), O) : (n.diagnostics.unexpected(`UNEXPECTED`, r, s3.names(e), this.found(), void 0, t ?? this.explain()), O);
	}
	badCharacters(e, t) {
		let n = this.st, r = this.range(e), i = this.raw(e);
		if (ni(n.diagnostics, i, r) || ii(n.diagnostics, i, r)) return;
		let a = i.length > 24 ? `${i.slice(0, 24)}…` : i, o = t ?? this.explainCharacters(i, e);
		n.diagnostics.error(`UNEXPECTED_CHARACTER`, `Unexpected character \`${a}\`${o ? `; ${o}` : ``}.`, r);
	}
	explainCharacters(e, t) {
		let n = e.toLowerCase(), r = t - 1;
		if (e === `;`) return `\`;\` does not end a statement in a cynefin diagram: ${c3}`;
		if (/^\s/.test(e)) return `only spaces, tabs and line breaks separate words`;
		if (this.kind(r) === V.DomainName && this.t.end[r] === this.t.start[t] && /^\w/.test(e)) return `a domain is one of ${o3}, with a blank or a line break after it`;
		if (v4.some((t) => n.startsWith(t) && !e.startsWith(t))) return `domain names are written in lower case: ${o3}`;
		if (v4.some((t) => t.startsWith(e))) return `a domain is one of ${o3}`;
		if (e.startsWith(`-`)) return "a transition is written `complex --> clear`, with `-->`";
	}
	explain() {
		let e = this.kind();
		if (w4.includes(e)) return "a diagram has one `cynefin` (or `cynefin-beta`), at its start";
		if (e === V.Arrow) return "a transition starts with its domain, as in `complex --> clear`";
		if (e === V.Colon) return "only a transition takes `:` and a label, as in `complex --> clear : \"Pattern found\"`";
		if (e === V.String) return "an item goes after its domain, as in `complex \"Probe\"`";
	}
	recover() {
		this.probe?.freeze();
		let e = on(this.t, this.i, r3);
		for (let t = this.i + 1; t < e; t++) this.kind(t) === D.Error && this.badCharacters(t);
		this.i = e;
	}
	header() {
		for (; this.tested(e3), this.kind() === D.Newline;) this.i++;
		let e = this.kind();
		w4.includes(e) || this.fail(w4);
		let t = this.range(this.i++);
		this.st.statement(`header`, t), this.children.push({
			id: `header`,
			type: `Header`,
			range: t,
			colon: e === V.HeaderColon
		});
	}
	document() {
		for (;;) {
			this.tested(this.open === void 0 || this.open === l3 ? T4 : t3);
			let e = this.kind();
			if (e === D.EOF) return;
			if (e === D.Newline) {
				this.i++;
				continue;
			}
			let t = this.open;
			this.open = void 0, e === V.DomainName && this.tested([V.Arrow], this.i + 1), this.statement(() => {
				e === V.DomainName && this.kind(this.i + 1) === V.Arrow ? this.transition() : e === V.DomainName ? this.block() : C4.includes(e) ? this.text(e) : e === V.String && t !== void 0 ? (t === l3 ? this.i++ : this.items(t), this.open = t) : (this.open = t ?? l3, this.fail(T4));
			});
		}
	}
	eol() {
		this.tested(E4);
		let e = this.kind();
		if (e === D.EOF) return;
		if (e === D.Newline) {
			this.i++;
			return;
		}
		let t = this.i - 1;
		this.kind(t) === V.Title && this.t.end[t] === this.t.start[this.i] && this.fail(E4, "write a blank between `title` and its text"), this.fail(E4, e === D.Error ? void 0 : c3);
	}
	block() {
		let e = this.i++, t = this.domain(e), n = this.range(e), r = `d:${t}`, i = {
			id: this.id(r),
			type: `Domain`,
			range: { ...n },
			name: t,
			nameRange: n,
			children: []
		}, a = this.blocks.get(t);
		a ? a.push(i) : this.blocks.set(t, [i]), this.st.symbol(t, `domain`, n, a ? `ref` : `def`), this.children.push(i);
		let o = this.st.beginStatement(`domain`, n.start);
		this.items(i), this.st.endStatement(o, i.range.end), this.open = i;
	}
	items(e) {
		for (;;) {
			let t = this.i;
			for (this.tested(t3, t); this.kind(t) === D.Newline;) this.tested(t3, ++t);
			if (this.kind(t) !== V.String) return;
			this.i = t + 1;
			let n = this.range(t), r = this.raw(t), i = wr(r), a = this.id(`i:${e.name}/${u3(i)}`), o = or(r) ? { markdown: !0 } : {};
			e.children.push({
				id: a,
				type: `Item`,
				range: n,
				label: i,
				...o
			}), c(this.st.diagnostics, `maxNodes`, ++this.itemCount, this.options.maxNodes, `items`, n), e.range.end = n.end, this.st.statement(`item`, n);
		}
	}
	transition() {
		let e = this.i;
		this.i += 2;
		let t = this.expect(V.DomainName, `a transition goes to a domain: ${o3}`), n = this.domain(e), r = this.domain(t), i = this.range(e), a = this.range(t), o = {
			start: i.start,
			end: a.end
		}, s, l, u = {};
		if (this.tested(n3), this.kind() === V.Colon) {
			this.i++;
			let e = this.expect(V.String, "a transition label is quoted, as in `complex --> clear : \"Pattern found\"`");
			l = this.range(e);
			let t = this.raw(e);
			s = wr(t), or(t) && (u = { markdown: !0 }), o.end = l.end;
		}
		let d = {
			id: this.edgeId(n, r),
			type: `Transition`,
			range: o,
			from: n,
			fromRange: i,
			to: r,
			toRange: a,
			...l ? {
				label: s,
				...u,
				labelRange: l
			} : {}
		};
		if (this.children.push(d), this.st.statement(`transition`, o), c(this.st.diagnostics, `maxEdges`, ++this.transitionCount, this.options.maxEdges, `transitions`, o), this.st.symbol(n, `domain`, i, `ref`), this.st.symbol(r, `domain`, a, `ref`), n === r) this.selfLoops.push(d);
		else {
			let e = {
				from: n,
				to: r,
				ast: d.id,
				...s ? {
					label: s,
					...u
				} : {}
			};
			this.transitions.push(Object.freeze(e));
		}
		this.eol();
	}
	text(e) {
		let t = this.i++, n = a3[e];
		if (!n) throw Error(`cynefin parser: token kind ${e} is not a statement`);
		let { type: r, word: i } = n, a = ai(this.src, this.range(t)), o = this.texts[i] = ei(r, this.raw(t));
		this.children.push({
			id: this.id(i),
			type: r,
			range: a,
			text: o
		}), this.st.statement(i, a), this.eol();
	}
	warnDuplicates() {
		let e = [], t = [];
		for (let n of this.blocks.values()) {
			if (n.length < 2) continue;
			e.push(...n.slice(0, -1));
			let r = n[n.length - 1];
			r && t.push(r);
		}
		e.sort((e, t) => e.range.start - t.range.start), t.sort((e, t) => e.range.start - t.range.start);
		let n = e[0];
		if (!n) return;
		let r = [...new Set(e.map((e) => e.name))], i = e.length === 1 ? `the \`${n.name}\` block is` : `${e.length} blocks (${p(r.map((e) => `\`${e}\``))}) are`, a = [...e.slice(1).map((e) => ({
			message: `Replaced \`${e.name}\` block.`,
			range: e.nameRange
		})), ...t.map((e) => ({
			message: `Kept: this later \`${e.name}\` block is drawn.`,
			range: e.nameRange
		}))];
		this.st.diagnostics.warning(`CYNEFIN_DUPLICATE_DOMAIN`, `Only the last block of a domain is drawn: ${i} replaced by a later block, and ${e.length === 1 ? `its` : `their`} items are not drawn. Put all the items of a domain in one block.`, n.nameRange, a.length > 0 ? { related: a } : void 0);
	}
	warnSelfLoops() {
		let e = this.selfLoops[0];
		if (!e) return;
		let t = [...new Set(this.selfLoops.map((e) => `\`${e.from} --> ${e.to}\``))], n = this.selfLoops.slice(1).map((e) => ({
			message: `Also not drawn: \`${e.from} --> ${e.to}\`.`,
			range: e.range
		}));
		this.st.diagnostics.warning(`CYNEFIN_SELF_LOOP`, `A transition from a domain to itself is not drawn: ${p(t)}. A transition goes from one domain to another.`, e.range, n.length > 0 ? { related: n } : void 0);
	}
};
const m3 = [`cynefin-beta`, `cynefin`], h3 = m3[0].length + 2;
function g3(e, t = w(e)) {
	let n = l(e, t), r = ``;
	for (let { range: i } of t.directives) if (!(i.end <= n)) {
		if (r.length + i.start - n >= h3) break;
		r += e.slice(n, i.start), n = i.end;
	}
	r += e.slice(n, n + h3);
	let i = m3.find((e) => r.startsWith(e));
	if (i === void 0) return !1;
	let a = r.charAt(i.length);
	return a === `` || a === `:` || /\s/.test(a) ? !0 : r.startsWith(`%%`, i.length) && (r.includes(`
`, i.length) || e.includes(`
`, n));
}
const _3 = {
	quadrantOpacity: .4,
	ellipseOpacity: .5,
	itemOpacity: .95,
	overflowOpacity: .6,
	boundaryDash: `6 3`,
	ellipseDash: `4 2`,
	overflowDash: `3 2`
};
function v3(e) {
	let t = ie().moveTo(e.from.x, e.from.y);
	for (let n of e.segments) t.curveTo(n.c1.x, n.c1.y, n.c2.x, n.c2.y, n.to.x, n.to.y);
	return t.done();
}
function y3(e) {
	let { x: t, y: n } = e.center;
	return ie().moveTo(t - e.rx, n).arcTo(e.rx, e.ry, 0, !0, !0, t + e.rx, n).arcTo(e.rx, e.ry, 0, !0, !0, t - e.rx, n).close().done();
}
function b3(e) {
	return ie().moveTo(e.start.x, e.start.y).quadTo(e.control.x, e.control.y, e.end.x, e.end.y).done();
}
function x3(e) {
	let [t, n, r] = e.head;
	return ie().moveTo(t.x, t.y).lineTo(n.x, n.y).lineTo(r.x, r.y).close().done();
}
function S3(e, t, n, r) {
	let i = function(e) {
		let t = {
			complex: e.color(`cynefinComplexBg`),
			complicated: e.color(`cynefinComplicatedBg`),
			chaotic: e.color(`cynefinChaoticBg`),
			clear: e.color(`cynefinClearBg`),
			confusion: e.color(`cynefinConfusionBg`)
		};
		return {
			background: (e) => t[e],
			boundary: e.color(`cynefinBoundaryColor`),
			cliff: e.color(`cynefinCliffColor`),
			arrow: e.color(`cynefinArrowColor`),
			text: e.color(`cynefinTextColor`),
			label: e.color(`cynefinLabelColor`)
		};
	}(n.theme);
	(function(e, t, n, r) {
		let { theme: i, config: a } = n, o = i.font();
		en(r, n, {
			name: `cynefin`,
			viewBox: t.viewBox,
			maxWidth: a.cynefin?.useMaxWidth !== !1,
			title: e.accTitle,
			desc: e.accDescr,
			attrs: { "font-family": o }
		});
	})(e, t, n, r), r.open(`g`, { transform: E(t.offset.x, t.offset.y) }), C3(t, i, r), w3(t, i, r), T3(t, i, r), t6(t, i, r), t.title && n6(r, t.title, t.fonts.title, {
		class: `cynefinTitle`,
		"data-id": `title`,
		fill: i.label
	}), r.close(), r.close();
}
function C3(e, t, n) {
	n.open(`g`, { class: `cynefin-backgrounds` });
	for (let r of e.quadrants) n.leaf(`rect`, {
		class: `cynefinDomain`,
		"data-id": r.name,
		"data-ast": r.ast,
		x: r.x,
		y: r.y,
		width: r.width,
		height: r.height,
		fill: t.background(r.name),
		"fill-opacity": _3.quadrantOpacity,
		stroke: `none`
	});
	n.close();
	let { fold: r, horizon: i, cliff: a } = e.boundaries, o = {
		class: `cynefinBoundary`,
		fill: `none`,
		stroke: t.boundary,
		"stroke-width": e.strokes.boundary,
		"stroke-dasharray": _3.boundaryDash
	};
	n.open(`g`, { class: `cynefin-boundaries` }), n.leaf(`path`, {
		...o,
		d: v3(r)
	}), n.leaf(`path`, {
		...o,
		d: v3(i)
	}), n.leaf(`path`, {
		class: `cynefinCliff`,
		d: v3(a),
		fill: `none`,
		stroke: t.cliff,
		"stroke-width": e.strokes.cliff
	}), n.close();
	let s = e.confusion;
	n.leaf(`path`, {
		class: `cynefinConfusion`,
		"data-id": `confusion`,
		"data-ast": s.ast,
		d: y3(s),
		fill: t.background(`confusion`),
		"fill-opacity": _3.ellipseOpacity,
		stroke: t.boundary,
		"stroke-width": s.strokeWidth,
		"stroke-dasharray": _3.ellipseDash
	});
}
function w3(e, t, n) {
	n.open(`g`, { class: `cynefin-labels` });
	for (let r of e.labels) n6(n, r, e.fonts.label, {
		class: `cynefinDomainLabel`,
		"data-id": r.domain,
		fill: t.label
	});
	if (n.close(), e.showDomainDescriptions) {
		n.open(`g`, { class: `cynefin-subtitles` });
		for (let r of e.subtitles) n6(n, r, e.fonts.subtitle, {
			class: `cynefinSubtitle`,
			"data-id": r.domain,
			fill: t.text
		});
		n.close();
	}
}
function T3(e, t, n) {
	let r = e.strokes.item, i = e.fonts.item;
	n.open(`g`, { class: `cynefin-items` });
	for (let a of e.items) n.open(`g`, {
		"data-id": a.id,
		"data-ast": a.ast,
		transform: E(a.x, a.y)
	}), E3(n, a, t, r, {
		class: `cynefinItem`,
		"fill-opacity": _3.itemOpacity
	}), e6(n, a, i, t), n.close();
	let a = e.overflow;
	a && (n.open(`g`, { transform: E(a.x, a.y) }), E3(n, a, t, r, {
		class: `cynefinItemOverflow`,
		"fill-opacity": _3.overflowOpacity,
		"stroke-dasharray": _3.overflowDash
	}), e6(n, a, i, t), n.close()), n.close();
}
function E3(e, t, n, r, i) {
	e.leaf(`rect`, {
		...i,
		x: 0,
		y: 0,
		width: t.width,
		height: t.height,
		rx: t.radius,
		ry: t.radius,
		fill: n.background(t.domain),
		stroke: n.boundary,
		"stroke-width": r
	});
}
function e6(e, t, n, r) {
	let i = t.label;
	e.label(i.text, i.x + i.width / 2 - t.x, i.y + i.height / 2 - t.y, {
		class: `cynefinItemText`,
		...r6(n),
		fill: r.text
	});
}
function t6(e, t, n) {
	if (e.transitions.length !== 0) {
		n.open(`g`, { class: `cynefin-arrows` });
		for (let r of e.transitions) {
			let i = `${r.from}-${r.to}`;
			n.leaf(`path`, {
				class: `cynefinArrowLine`,
				"data-id": i,
				"data-ast": r.ast,
				d: b3(r),
				fill: `none`,
				stroke: t.arrow,
				"stroke-width": e.strokes.arrow
			}), n.leaf(`path`, {
				class: `cynefinArrowHead`,
				"data-id": i,
				d: x3(r),
				fill: t.arrow,
				stroke: `none`
			}), r.label && n6(n, r.label, e.fonts.transition, {
				class: `cynefinArrowLabel`,
				"data-id": i,
				fill: t.text
			});
		}
		n.close();
	}
}
function n6(e, t, n, r) {
	e.label(t.text, t.x + t.width / 2, t.y + t.height / 2, {
		...r,
		...r6(n)
	});
}
function r6(e) {
	return {
		"font-size": e.size,
		"font-weight": e.weight >= d2.bold ? `bold` : void 0,
		"font-style": e.style === `italic` ? `italic` : void 0
	};
}
const i6 = {
	id: `cynefin`,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	configDefaults: v2,
	detector: (e) => g3(e),
	parse: (e, t) => {
		let { maxNodes: n, maxEdges: r } = t.limits ?? ae(t.config);
		return d3(e, {
			preprocessed: t.preprocessed,
			maxNodes: n,
			maxEdges: r
		});
	},
	labels: function(e) {
		return [
			...e.title === void 0 ? [] : [e.title],
			...e.domains.flatMap((e) => d4(e.name, e.items).map((e) => e.label)),
			...e.transitions.flatMap((e) => e.label ? [e.label] : [])
		];
	},
	layout: (e, t) => r4(e, t),
	render: (e, t, n, r) => S3(e, t, n, r),
	theme: {
		section: `cynefin`,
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
		}(`cynefinComplexBg cnx color complexBg cynefinComplicatedBg cnp color complicatedBg cynefinChaoticBg cnh color chaoticBg cynefinClearBg cnc color clearBg cynefinConfusionBg cnf color confusionBg cynefinBoundaryColor cnb color boundaryColor cynefinCliffColor cnl color cliffColor cynefinArrowColor cna color arrowColor cynefinTextColor cnt color textColor cynefinLabelColor cnn color labelColor cynefinDomainFontSize cnds length domainFontSize cynefinItemFontSize cnis length itemFontSize cynefinBoundaryWidth cnbw length boundaryWidth cynefinCliffWidth cnlw length cliffWidth cynefinArrowWidth cnaw length arrowWidth`),
		rules: { light: {
			cynefinComplexBg: `#E8F5E9`,
			cynefinComplicatedBg: `#E3F2FD`,
			cynefinChaoticBg: `#FBE9E7`,
			cynefinClearBg: `#FFF8E1`,
			cynefinConfusionBg: `#F3E5F5`,
			cynefinBoundaryColor: `canvasLineColor`,
			cynefinCliffColor: `#8B0000`,
			cynefinArrowColor: `canvasLineColor`,
			cynefinTextColor: `textColor`,
			cynefinLabelColor: `canvasTextColor`
		} },
		families: {
			classic: {
				tokens: {
					cynefinDomainFontSize: 16,
					cynefinItemFontSize: 12,
					cynefinBoundaryWidth: 2,
					cynefinCliffWidth: 4,
					cynefinArrowWidth: 2
				},
				dark: { values: {
					cynefinComplexBg: `#1B5E20`,
					cynefinComplicatedBg: `#0D47A1`,
					cynefinChaoticBg: `#BF360C`,
					cynefinClearBg: `#F57F17`,
					cynefinConfusionBg: `#4A148C`,
					cynefinCliffColor: `#FF6B6B`
				} }
			},
			redux: { fallback: `classic` },
			indigo: { fallback: `redux` },
			neo: { fallback: `classic` }
		}
	}
};
var a6 = e({
	cynefin: () => i6,
	default: () => i6
});
function o6(e, t = oi) {
	let n = [];
	e.title?.trim() && n.push(e.title);
	for (let r of [...e.actors, ...e.useCases]) n.push(r.label), r.stereotype !== void 0 && n.push(la(r.stereotype, t));
	for (let t of e.notes) n.push(t.label);
	for (let t of e.jsonTables) {
		n.push(t.id);
		for (let e of t.rows) n.push(e.key, e.value);
	}
	for (let t of e.boundaries) n.push(t.label);
	for (let r of e.relationships) {
		let e = aa(r, t);
		e !== void 0 && n.push(e);
	}
	return n;
}
const H = {
	MarkdownString: 16,
	UnclosedMarkdownString: 17,
	AccDescrBlock: 18,
	AccTitleLine: 19,
	AccDescrLine: 20,
	JsonDeclarationStart: 21,
	JsonObjectLiteral: 22,
	UnclosedJsonObjectLiteral: 23,
	Usecase: 24,
	Actor: 25,
	SystemBoundary: 26,
	End: 27,
	Direction: 28,
	Td: 29,
	Tb: 30,
	Bt: 31,
	Lr: 32,
	Rl: 33,
	Note: 34,
	For: 35,
	Json: 36,
	ClassDef: 37,
	Class: 38,
	Style: 39,
	Include: 40,
	Extend: 41,
	True: 42,
	False: 43,
	Generalization: 44,
	DependencyArrow: 45,
	StereotypeStart: 46,
	StereotypeEnd: 47,
	StereotypeText: 48,
	UnclosedStereotypeText: 49,
	ClassSeparator: 50,
	ForwardSolid: 51,
	BackwardSolid: 52,
	ForwardCircle: 53,
	BackwardCircle: 54,
	ForwardCross: 55,
	BackwardCross: 56,
	MarkerlessSolid: 57,
	MetadataStart: 58,
	At: 59,
	LBrace: 60,
	RBrace: 61,
	LBracket: 62,
	RBracket: 63,
	LParen: 64,
	RParen: 65,
	Comma: 66,
	Colon: 67,
	HashColor: 68,
	PlainString: 69,
	CssIdentifier: 70,
	Identifier: 71,
	Number: 72,
	CssEscapedComma: 73,
	Dash: 74,
	Dot: 75,
	Percent: 76,
	CssPunctuation: 77,
	LabelPunctuation: 78,
	LabelSymbol: 79
}, s6 = [
	[`usecase-beta`, H.Usecase],
	[`actor`, H.Actor],
	[`systemBoundary`, H.SystemBoundary],
	[`end`, H.End],
	[`direction`, H.Direction],
	[`TD`, H.Td],
	[`TB`, H.Tb],
	[`BT`, H.Bt],
	[`LR`, H.Lr],
	[`RL`, H.Rl],
	[`note`, H.Note],
	[`for`, H.For],
	[`json`, H.Json],
	[`classDef`, H.ClassDef],
	[`class`, H.Class],
	[`style`, H.Style],
	[`include`, H.Include],
	[`extend`, H.Extend],
	[`true`, H.True],
	[`false`, H.False]
], c6 = /* @__PURE__ */ new Set([H.Include, H.Extend]), l6 = k(...s6.map(([, e]) => e), H.Identifier), u6 = k(...s6.map(([, e]) => e), H.Identifier, H.Number, H.At, H.Comma, H.Colon, H.HashColor, H.CssIdentifier, H.CssEscapedComma, H.Dash, H.Dot, H.Percent, H.CssPunctuation, H.LabelPunctuation, H.LabelSymbol);
D.Newline, D.Comment, H.MarkdownString, H.UnclosedMarkdownString, H.AccDescrBlock, H.AccTitleLine, H.AccDescrLine, H.JsonDeclarationStart, H.JsonObjectLiteral, H.UnclosedJsonObjectLiteral, H.Usecase, H.Actor, H.SystemBoundary, H.End, H.Direction, H.Td, H.Tb, H.Bt, H.Lr, H.Rl, H.Note, H.For, H.Json, H.ClassDef, H.Class, H.Style, H.Include, H.Extend, H.True, H.False, H.Generalization, H.DependencyArrow, H.StereotypeStart, H.StereotypeEnd, H.StereotypeText, H.UnclosedStereotypeText, H.ClassSeparator, H.ForwardSolid, H.BackwardSolid, H.ForwardCircle, H.BackwardCircle, H.ForwardCross, H.BackwardCross, H.MarkerlessSolid, H.MetadataStart, H.At, H.LBrace, H.RBrace, H.LBracket, H.RBracket, H.LParen, H.RParen, H.Comma, H.Colon, H.HashColor, H.PlainString, H.CssIdentifier, H.Identifier, H.Number, H.CssEscapedComma, H.Dash, H.Dot, H.Percent, H.CssPunctuation, H.LabelPunctuation, H.LabelSymbol;
const d6 = /* @__PURE__ */ new Map([
	[123, H.LBrace],
	[125, H.RBrace],
	[91, H.LBracket],
	[93, H.RBracket],
	[40, H.LParen],
	[41, H.RParen],
	[44, H.Comma],
	[58, H.Colon]
]), f6 = (e) => e === 33 || e === 35 || e === 36 || e === 38 || e === 42 || e === 43 || e === 47 || e === 61 || e === 63 || e === 94 || e === 95 || e === 124 || e === 126, p6 = (e) => e === 59 || e === 60 || e === 62 || e === 92 || e === 96, m6 = (e) => !(e === 9 || e === 10 || e === 13 || e >= 32 && e <= 126);
function h6(e, t, n) {
	return new _6(e, t, g6(e, t, n), n).run();
}
function g6(e, t, n) {
	let r = n.text, i = Tt(n, t);
	for (; i < r.length && y(r.charCodeAt(i));) i++;
	let a = n.runs ? new rt(n.runs, i) : void 0, o = (e) => a ? a.source(e) : e, { mask: s } = n;
	if (!s && !r.includes(`\r`, i) && !r.includes(`#`, i)) {
		let t = r.slice(i) + `
`, n = t.length - 1, a = (t) => t >= n ? e.length : o(i + t);
		return {
			text: t,
			start: a,
			end: (t) => t >= n ? e.length : a(t) + 1
		};
	}
	let c = [], l = [], u = [], d = [], f = 0, p = i, m = (e) => {
		e <= p || (c.push(r.slice(p, e)), l.push(f), u.push(p), d.push(-1), f += e - p);
	}, h = (e, t, n) => {
		c.push(e), l.push(f), u.push(t), d.push(n), f += e.length;
	};
	for (let e = i; e < r.length; e++) {
		let t = r.charCodeAt(e);
		if (t !== 13 && t !== 35 && t !== 34) continue;
		let n = o(e);
		if (t === 13) {
			let t = r.charCodeAt(e + 1) === 10 && o(e + 1) === n + 1;
			m(e), h(`
`, n, t ? n + 2 : n + 1), t && e++, p = e + 1;
			continue;
		}
		if (t === 34) {
			if (!s || !((s[n] ?? 0) & 1)) continue;
			m(e), h(`'`, n, n + 1), p = e + 1;
			continue;
		}
		let i = e + 1;
		for (; i < r.length && x(r.charCodeAt(i));) i++;
		if (i === e + 1 || r.charCodeAt(i) !== 59) continue;
		m(e), h(/^\d+$/.test(r.slice(e + 1, i)) ? `ﬂ°°` : `ﬂ°`, n, n + 1), p = e + 1, m(i);
		let a = o(i);
		h(`¶ß`, a, a + 1), p = i + 1, e = i;
	}
	m(r.length), h(`
`, e.length, e.length);
	let g = Int32Array.from(l), _ = Int32Array.from(u), v = Int32Array.from(d), b = (e) => {
		if (e < 0 || e >= f) return -1;
		let t = 0, n = g.length - 1;
		for (; t < n;) {
			let r = t + n + 1 >> 1;
			(g[r] ?? 0) <= e ? t = r : n = r - 1;
		}
		return t;
	}, ee = (t) => {
		let n = b(t);
		return n < 0 ? e.length : (v[n] ?? -1) >= 0 ? _[n] ?? 0 : o((_[n] ?? 0) + t - (g[n] ?? 0));
	};
	return {
		text: c.join(``),
		start: ee,
		end: (t) => {
			let n = b(t);
			if (n < 0) return e.length;
			let r = v[n] ?? -1;
			return r >= 0 ? r : ee(t) + 1;
		}
	};
}
var _6 = class {
	src;
	input;
	text;
	n;
	holes;
	hole;
	w;
	at = [];
	to = [];
	mode = 0;
	kind = -1;
	started = !1;
	doubleFails = -1;
	singleFails = -1;
	braceFrom = -1;
	braceAt = -2;
	constructor(e, t, n, r) {
		this.src = e, this.input = n, this.text = n.text, this.n = this.text.length, this.holes = r.holes, this.hole = vt(r, t), this.w = new st((this.n >> 2) + 8);
	}
	run() {
		let { n: e } = this, t = 0, n = -1;
		for (; t < e;) {
			let e = this.scan(t);
			e >= 0 ? (n >= 0 && (this.emit(D.Error, n, t), n = -1), this.recordMatch(t, e), t = e) : (this.started = !0, n < 0 && (n = t), t++);
		}
		n >= 0 && this.emit(D.Error, n, e), this.trivia(this.src.length + 1);
		let r = this.w.finish(this.src);
		return this.at.push(-1), this.to.push(-1), {
			tokens: r,
			input: this.input,
			at: Int32Array.from(this.at),
			to: Int32Array.from(this.to)
		};
	}
	recordMatch(e, t) {
		let n = this.kind;
		n !== -1 && (this.emit(n, e, t), n !== D.Comment && n !== D.Newline && (this.started = !0)), this.enter(n);
	}
	enter(e) {
		e === H.JsonDeclarationStart ? this.mode = 1 : e === H.StereotypeStart ? this.mode = 2 : (e === H.JsonObjectLiteral || e === H.UnclosedJsonObjectLiteral || e === H.StereotypeEnd || e === H.UnclosedStereotypeText) && (this.mode = 0);
	}
	scan(e) {
		if (this.mode === 1) return this.json(e);
		if (this.mode === 2) return this.stereotype(e);
		let { text: t } = this, n = t.charCodeAt(e);
		if (h(n)) return this.match(-1, this.blanks(e));
		if (n === 34 && t.charCodeAt(e + 1) === 96) return this.markdown(e);
		if (n === 37 && t.charCodeAt(e + 1) === 37 && this.lineStart(e)) return this.match(D.Comment, this.lineEnd(e + 2));
		if (n === 10) return this.match(D.Newline, e + 1);
		if (_(n)) {
			let t = this.letters(e, n);
			if (t >= 0) return t;
		}
		let r = this.operator(e, n);
		return r >= 0 ? r : this.rest(e, n);
	}
	match(e, t) {
		return this.kind = e, t;
	}
	markdown(e) {
		let t = this.text.indexOf("`\"", e + 2);
		return t < 0 ? this.match(H.UnclosedMarkdownString, this.n) : this.match(H.MarkdownString, t + 2);
	}
	letters(e, t) {
		let { text: n } = this;
		if (t === 97 && n.startsWith(`acc`, e) && this.lineStart(e)) {
			let t = this.accessibility(e);
			if (t >= 0) return t;
		}
		if (t === 106 && n.startsWith(`json`, e)) {
			let t = this.jsonStart(e + 4);
			if (t >= 0) return this.match(H.JsonDeclarationStart, t);
		}
		let r = this.bareHeader(e);
		if (r >= 0) return r;
		for (let [t, n] of s6) {
			if (!this.startsWord(e, t, c6.has(n))) continue;
			let r = this.word(e);
			return r - e > t.length ? this.match(H.Identifier, r) : this.match(n, e + t.length);
		}
		return -1;
	}
	bareHeader(e) {
		let { text: t } = this;
		if (this.started || !t.startsWith(`usecase`, e) || t.startsWith(`usecase-beta`, e)) return -1;
		let n = this.word(e);
		return n === e + 7 && t.charCodeAt(n) !== 45 ? this.match(H.Usecase, n) : -1;
	}
	startsWord(e, t, n) {
		let { text: r } = this;
		if (!n) return r.startsWith(t, e);
		for (let n = 0; n < t.length; n++) {
			let i = r.charCodeAt(e + n);
			if ((i | 32) !== t.charCodeAt(n) || !_(i)) return !1;
		}
		return !0;
	}
	accessibility(e) {
		let { text: t } = this, n = t.startsWith(`accDescr`, e);
		if (!n && !t.startsWith(`accTitle`, e)) return -1;
		let r = this.blanks(e + 8), i = t.charCodeAt(r);
		if (n && i === 123) {
			let e = this.brace(r + 1);
			if (e >= 0) return this.match(H.AccDescrBlock, e + 1);
		}
		return i === 58 ? this.match(n ? H.AccDescrLine : H.AccTitleLine, this.lineEnd(r + 1)) : -1;
	}
	jsonStart(e) {
		let { text: t } = this, n = this.blanks(e);
		if (n === e) return -1;
		let r = this.word(n);
		if (r === n) return -1;
		let i = this.blanks(r);
		if (t.charCodeAt(i) !== 64) return -1;
		let a = this.blanks(i + 1);
		return t.charCodeAt(a) === 123 ? a : -1;
	}
	operator(e, t) {
		let { text: n } = this, r = n.charCodeAt(e + 1);
		if (t === 45 && r === 45) return this.dashOperator(e);
		if (t === 46 && r === 46 && n.charCodeAt(e + 2) === 62) return this.match(H.DependencyArrow, e + 3);
		if (t === 60 && r === 60) return this.match(H.StereotypeStart, e + 2);
		if (t === 58 && r === 58 && n.charCodeAt(e + 2) === 58) return this.match(H.ClassSeparator, e + 3);
		if (t === 60 && r === 45 && n.charCodeAt(e + 2) === 45) return this.match(H.BackwardSolid, this.dashes(e + 1));
		if ((t === 111 || t === 120) && r === 45 && n.charCodeAt(e + 2) === 45) return this.match(t === 111 ? H.BackwardCircle : H.BackwardCross, e + 3);
		if (t === 64) return this.match(r === 123 ? H.MetadataStart : H.At, r === 123 ? e + 2 : e + 1);
		let i = d6.get(t);
		return i === void 0 ? -1 : this.match(i, e + 1);
	}
	dashOperator(e) {
		let { text: t } = this;
		if (t.charCodeAt(e + 2) === 124 && t.charCodeAt(e + 3) === 62) return this.match(H.Generalization, e + 4);
		let n = this.dashes(e);
		if (t.charCodeAt(n) === 62) return this.match(H.ForwardSolid, n + 1);
		let r = t.charCodeAt(e + 2);
		return r === 111 ? this.match(H.ForwardCircle, e + 3) : r === 120 ? this.match(H.ForwardCross, e + 3) : this.match(H.MarkerlessSolid, n);
	}
	rest(e, t) {
		let { text: n } = this;
		if (t === 35 && St(n.charCodeAt(e + 1))) {
			let t = e + 1;
			for (; St(n.charCodeAt(t));) t++;
			return this.match(H.HashColor, t);
		}
		if (t === 34 || t === 39) return this.string(e, t);
		if (_(t) || t === 95) {
			let t = this.css(e);
			if (t >= 0) return this.match(H.CssIdentifier, t);
		}
		if (x(t)) {
			let n = this.word(e), r = g(t) ? this.number(e) : -1;
			return r > n ? this.match(H.Number, r) : this.match(H.Identifier, n);
		}
		if (t === 46 && g(n.charCodeAt(e + 1))) return this.match(H.Number, this.number(e));
		if (t === 92 && n.charCodeAt(e + 1) === 44) return this.match(H.CssEscapedComma, e + 2);
		if (t === 45) return this.match(H.Dash, e + 1);
		if (t === 46) return this.match(H.Dot, e + 1);
		if (t === 37) return this.match(H.Percent, e + 1);
		if (f6(t)) return this.match(H.CssPunctuation, e + 1);
		if (p6(t)) return this.match(H.LabelPunctuation, e + 1);
		if (m6(t)) {
			let t = e + 1;
			for (; t < this.n && m6(n.charCodeAt(t));) t++;
			return this.match(H.LabelSymbol, t);
		}
		return -1;
	}
	string(e, t) {
		let n = t === 34;
		if (e < (n ? this.doubleFails : this.singleFails)) return -1;
		let { text: r, n: i } = this, a = e + 1;
		for (; a < i;) {
			let e = r.charCodeAt(a);
			if (e === t) return this.match(H.PlainString, a + 1);
			if (e === 10) break;
			a++;
		}
		return n ? this.doubleFails = a : this.singleFails = a, -1;
	}
	css(e) {
		let { text: t } = this, n = this.word(e), r = 0;
		for (; t.charCodeAt(n) === 45 && x(t.charCodeAt(n + 1));) n = this.word(n + 1), r++;
		return r > 0 ? n : -1;
	}
	number(e) {
		let { text: t } = this, n = e;
		for (; g(t.charCodeAt(n));) n++;
		if (t.charCodeAt(n) === 46 && g(t.charCodeAt(n + 1))) for (n++; g(t.charCodeAt(n));) n++;
		for (; _(t.charCodeAt(n));) n++;
		return n;
	}
	json(e) {
		let { text: t, n } = this, r = 0, i = !1, a = !1;
		for (let o = e; o < n; o++) {
			let e = t.charCodeAt(o);
			if (i) a ? a = !1 : e === 92 ? a = !0 : e === 34 && (i = !1);
			else if (e === 34) i = !0;
			else if (e === 123) r++;
			else if (e === 125 && --r === 0) return this.match(H.JsonObjectLiteral, o + 1);
		}
		return this.match(H.UnclosedJsonObjectLiteral, n);
	}
	stereotype(e) {
		let { text: t, n } = this;
		if (t.charCodeAt(e) === 62 && t.charCodeAt(e + 1) === 62) return this.match(H.StereotypeEnd, e + 2);
		let r = e, i = !0;
		for (; r < n;) {
			let e = t.charCodeAt(r);
			if (e === 10) break;
			if (e === 62 && t.charCodeAt(r + 1) === 62) {
				if (!i) return this.match(H.StereotypeText, r);
				break;
			}
			y(e) || (i = !1), r++;
		}
		let a = this.lineEnd(e);
		return a > e ? this.match(H.UnclosedStereotypeText, a) : -1;
	}
	lineStart(e) {
		let { text: t } = this;
		for (let n = e - 1; n >= 0; n--) {
			let e = t.charCodeAt(n);
			if (e === 10) return !0;
			if (!h(e)) return !1;
		}
		return !0;
	}
	blanks(e) {
		let t = e;
		for (; t < this.n && h(this.text.charCodeAt(t));) t++;
		return t;
	}
	word(e) {
		let t = e;
		for (; t < this.n && x(this.text.charCodeAt(t));) t++;
		return t;
	}
	dashes(e) {
		let t = e;
		for (; this.text.charCodeAt(t) === 45;) t++;
		return t;
	}
	lineEnd(e) {
		let t = this.text.indexOf(`
`, e);
		return t < 0 ? this.n : t;
	}
	brace(e) {
		let t = this.braceAt;
		return t !== -2 && e >= this.braceFrom && (t === -1 || e <= t) ? t : (this.braceFrom = e, this.braceAt = this.text.indexOf(`}`, e), this.braceAt);
	}
	trivia(e) {
		let t = this.holes;
		for (let n = t[this.hole]; n && n.start < e; n = t[++this.hole]) n.kind !== `drop` && (this.w.push(n.kind === `comment` ? D.Comment : D.Directive, n.start, n.end), this.at.push(-1), this.to.push(-1));
	}
	emit(e, t, n) {
		let r = this.input.start(t), i = n > t ? this.input.end(n - 1) : r;
		this.holes.length > 0 && (this.trivia(r), i > r && (i = ht(this.holes, this.hole, i))), this.w.push(e, r, i), this.at.push(t), this.to.push(n);
	}
}, U = class extends Error {
	offset;
	expected;
	constructor(e, t) {
		super(t), this.offset = e, this.expected = t;
	}
};
function v6(e) {
	let t;
	try {
		t = new x6(e).collect();
	} catch (e) {
		if (e instanceof U) return {
			offset: e.offset,
			expected: e.expected
		};
		throw e;
	}
	return {
		value: JSON.parse(e),
		propertyOrder: t
	};
}
const y6 = (e) => e.replaceAll(`~`, `~0`).replaceAll(`/`, `~1`), b6 = (e) => e !== void 0 && e >= `0` && e <= `9`;
var x6 = class {
	text;
	offset = 0;
	entries = [];
	entryAt = /* @__PURE__ */ new Map();
	kids = /* @__PURE__ */ new Map();
	constructor(e) {
		this.text = e;
	}
	collect() {
		if (this.blanks(), this.value(``), this.blanks(), this.offset !== this.text.length) throw new U(this.offset, `the end of the object`);
		return Object.fromEntries(this.entries.filter((e) => e.live).map((e) => [e.pointer, e.keys]));
	}
	value(e) {
		this.blanks();
		let t = this.text[this.offset];
		if (t === `{` || t === `[`) {
			let n = e.slice(0, Math.max(0, e.lastIndexOf(`/`)));
			if (e !== ``) {
				let t = this.kids.get(n);
				t ? t.push(e) : this.kids.set(n, [e]);
			}
			t === `{` ? this.object(e) : this.array(e);
		} else if (t === `"`) this.string(!1);
		else if (t === `t`) this.literal(`true`);
		else if (t === `f`) this.literal(`false`);
		else if (t === `n`) this.literal(`null`);
		else if (t === `-` || b6(t)) this.number();
		else throw new U(this.offset, `a value`);
	}
	object(e) {
		this.offset++;
		let t = [], n = /* @__PURE__ */ new Set();
		if (this.entryAt.set(e, this.entries.push({
			pointer: e,
			keys: t,
			live: !0
		}) - 1), this.blanks(), this.text[this.offset] === `}`) this.offset++;
		else {
			for (; this.offset < this.text.length;) {
				if (this.text[this.offset] !== `"`) throw new U(this.offset, `a key in double quotes`);
				let r = this.string(!0), i = `${e}/${y6(r)}`;
				if (n.has(r) ? this.dropSubtree(i) : (n.add(r), t.push(r)), this.blanks(), this.text[this.offset] !== `:`) throw new U(this.offset, "`:` after the key");
				if (this.offset++, this.value(i), this.blanks(), this.text[this.offset] === `}`) {
					this.offset++;
					return;
				}
				if (this.text[this.offset] !== `,`) throw new U(this.offset, "`,` or `}`");
				this.offset++, this.blanks();
			}
			throw new U(this.offset, `a key in double quotes`);
		}
	}
	array(e) {
		if (this.offset++, this.blanks(), this.text[this.offset] === `]`) {
			this.offset++;
			return;
		}
		let t = 0;
		for (; this.offset < this.text.length;) {
			if (this.value(`${e}/${t++}`), this.blanks(), this.text[this.offset] === `]`) {
				this.offset++;
				return;
			}
			if (this.text[this.offset] !== `,`) throw new U(this.offset, "`,` or `]`");
			this.offset++, this.blanks();
		}
		throw new U(this.offset, `a value`);
	}
	string(e) {
		let { text: t } = this;
		this.offset++;
		let n = ``;
		for (; this.offset < t.length;) {
			let r = this.offset, i = t[this.offset++] ?? ``;
			if (i === `"`) return n;
			if (i.charCodeAt(0) < 32) throw new U(r, `no line break or control character`);
			if (i !== `\\`) {
				e && (n += i);
				continue;
			}
			let a = this.offset, o = t[this.offset++];
			if (o === `"` || o === `\\` || o === `/`) n += e ? o : ``;
			else if (o === `b`) n += e ? `\b` : ``;
			else if (o === `f`) n += e ? `\f` : ``;
			else if (o === `n`) n += e ? `
` : ``;
			else if (o === `r`) n += e ? `\r` : ``;
			else if (o === `t`) n += e ? `	` : ``;
			else if (o === `u`) {
				let r = t.slice(this.offset, this.offset + 4);
				if (!/^[\dA-Fa-f]{4}$/.test(r)) throw new U(this.offset, `four hex digits`);
				e && (n += String.fromCharCode(Number.parseInt(r, 16))), this.offset += 4;
			} else throw new U(a, "an escape such as `\\n` or `\\\"`");
		}
		throw new U(this.offset, "the closing `\"`");
	}
	literal(e) {
		for (let t = 0; t < e.length; t++) if (this.text[this.offset + t] !== e[t]) throw new U(this.offset + t, `\`${e}\``);
		this.offset += e.length;
	}
	number() {
		let { text: e } = this;
		if (e[this.offset] === `-` && this.offset++, e[this.offset] === `0`) this.offset++;
		else if (b6(e[this.offset]) && e[this.offset] !== `0`) for (; b6(e[this.offset]);) this.offset++;
		else throw new U(this.offset, `a digit`);
		if (e[this.offset] === `.`) {
			if (this.offset++, !b6(e[this.offset])) throw new U(this.offset, `a digit`);
			for (; b6(e[this.offset]);) this.offset++;
		}
		if (e[this.offset] === `e` || e[this.offset] === `E`) {
			if (this.offset++, (e[this.offset] === `+` || e[this.offset] === `-`) && this.offset++, !b6(e[this.offset])) throw new U(this.offset, `a digit`);
			for (; b6(e[this.offset]);) this.offset++;
		}
	}
	blanks() {
		let { text: e } = this;
		for (; this.offset < e.length;) {
			let t = e[this.offset];
			if (t !== ` ` && t !== `	` && t !== `
` && t !== `\r`) return;
			this.offset++;
		}
	}
	dropSubtree(e) {
		let t = [e];
		for (let e = t.pop(); e !== void 0; e = t.pop()) {
			let n = this.entries[this.entryAt.get(e) ?? -1];
			n && (n.live = !1);
			let r = this.kids.get(e);
			r && (t.push(...r), r.length = 0);
		}
	}
};
function S6(e) {
	return typeof e == `string` ? e : e === null ? `null` : String(e);
}
function C6(e, t) {
	let n = [], r = (e, t, r) => n.push({
		key: e,
		accessibleKey: t,
		value: r
	}), i = (e, n, a) => {
		if (Array.isArray(e)) {
			if (e.length === 0) {
				r(n, n, `[]`);
				return;
			}
			let t = e.every((e) => e === null || [
				`string`,
				`number`,
				`boolean`
			].includes(typeof e));
			e.forEach((e, o) => {
				t ? r(o === 0 ? n : ``, n, S6(e)) : i(e, `${n}[${o}]`, `${a}/${o}`);
			});
		} else if (typeof e == `object` && e) {
			let o = e, s = t[a] ?? Object.keys(o);
			if (s.length === 0) {
				r(n, n, `{}`);
				return;
			}
			for (let e of s) i(o[e], n ? `${n}.${e}` : e, `${a}/${y6(e)}`);
		} else r(n, n, S6(e));
	};
	return i(e, ``, ``), n;
}
const w6 = `ﬂ°`;
function T6(e, t) {
	let n = `${t ? `&#` : `&`}${e};`, r = he(n, 0);
	return r && r[1] === n.length ? r[0] : t ? n : `#${e};`;
}
function W(e) {
	let t = e.indexOf(w6);
	if (t < 0) return e;
	let n = ``, r = 0;
	for (; t >= 0; t = e.indexOf(w6, t + 1)) {
		let i = e.charCodeAt(t + 2) === 176, a = t + 2 + +!!i, o = a;
		for (; o < e.length && /\w/.test(e.charAt(o));) o++;
		o !== a && e.startsWith(`¶ß`, o) && (n += e.slice(r, t) + T6(e.slice(a, o), i), r = o + 2, t = r - 1);
	}
	return n + e.slice(r);
}
function E6(e) {
	return e.replace(/\W/g, `_`);
}
const eb = xt();
function tb(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = r.kind ?? t.symbols.get(r.node.name)?.kind ?? `usecase`;
		r.node.type === `Element` && (r.node.kind = e);
		let i = nb(e, r.node.name), a = (n.get(i) ?? 0) + 1;
		n.set(i, a), r.node.id = a === 1 ? i : `${i}@${a}`;
	}
}
const nb = (e, t) => `${e}:${eb(t)}`, rb = (e) => ({
	label: W(e.raw),
	labelType: e.type
}), ib = (e) => ({
	classes: [...e.classes],
	styles: e.styles.map(W)
}), ab = (e) => e === void 0 ? {} : { stereotype: W(e) };
function ob(e, t, n) {
	let r = {
		actors: e.actors.map((e) => ({
			astId: nb(`actor`, e.id),
			...e,
			...rb(e.label),
			...ab(e.stereotype),
			...ib(e)
		})),
		useCases: e.useCases.map((e) => ({
			astId: nb(`usecase`, e.id),
			...e,
			...rb(e.label),
			...ab(e.stereotype),
			...ib(e)
		})),
		boundaries: e.boundaries.map((e) => ({
			astId: nb(`boundary`, e.id),
			...e,
			members: [...e.members],
			...rb(e.label),
			...ib(e)
		})),
		relationships: e.relationships.map((e) => {
			let { label: t, ...n } = e;
			return {
				...n,
				...t ? rb(t) : {},
				...ib(e)
			};
		}),
		notes: e.notes.map((e) => ({
			...e,
			...rb(e.label)
		})),
		jsonTables: e.jsonTables.map((e) => ({
			astId: nb(`json`, e.id),
			id: e.id,
			value: e.value,
			propertyOrder: e.propertyOrder,
			rows: C6(e.value, e.propertyOrder).map((e) => ({
				key: W(e.key),
				accessibleKey: W(e.accessibleKey),
				value: W(e.value)
			})),
			...ib(e)
		})),
		classDefs: e.classDefs.map((e) => ({
			id: e.id,
			styles: e.styles.map(W)
		})),
		direction: e.direction,
		accTitle: W(e.accTitle),
		accDescr: W(e.accDescr),
		warnings: n.filter((e) => e.severity === `warning`)
	}, i = t.frontMatter?.title;
	return i !== void 0 && (r.title = i), Object.freeze(r);
}
function sb(e, t, n) {
	let r = /* @__PURE__ */ new Set(), i = [...t].sort((e, t) => e.range.start - t.range.start);
	for (let t of i) {
		let i = n.symbols.get(t.id);
		if (!i) continue;
		let a = i.generated && i.label !== void 0 ? W(i.label) : t.id, o = !r.has(t.id);
		r.add(t.id), e.symbol(a, i.kind, t.range, o ? `def` : `ref`);
	}
}
function cb(e, t, n, r) {
	[...e].sort((e, t) => e.range.start - t.range.start).forEach((e, t) => c(r, `maxNodes`, t + 1, n.maxNodes, `actors, use cases, boundaries, JSON nodes and notes`, e.range)), t.forEach((e, t) => c(r, `maxEdges`, t + 1, n.maxEdges, `relationships`, e.range));
}
const lb = [
	`normal`,
	`hollow`,
	`awesome`
], ub = [`rect`, `package`], db = [`fast`, `slow`], fb = (e) => lb.includes(e), pb = (e) => ub.includes(e), mb = (e) => db.includes(e), hb = (e) => e === void 0 ? `` : ` (label "${W(e)}")`;
var gb = class {
	sets = /* @__PURE__ */ new WeakMap();
	push(e, t) {
		let n = this.sets.get(e);
		n || this.sets.set(e, n = new Set(e));
		for (let r of t) n.has(r) || (n.add(r), e.push(r));
	}
}, _b = class {
	report;
	limits;
	elements = [];
	boundaryDrafts = [];
	jsonDrafts = [];
	relationDrafts = [];
	noteDrafts = [];
	assignments = [];
	classAssignments = [];
	styleAssignments = [];
	classDefinitions = [];
	direction = `LR`;
	accTitle = ``;
	accDescr = ``;
	unique = new gb();
	constructor(e, t = {}) {
		this.report = e, this.limits = t;
	}
	addElement(e) {
		this.elements.push(e);
	}
	addBoundary(e) {
		this.boundaryDrafts.push(e);
	}
	addJson(e) {
		this.jsonDrafts.push(e);
	}
	addRelationship(e) {
		this.relationDrafts.push(e);
	}
	addNote(e, t, n, r) {
		this.noteDrafts.push({
			astId: e,
			target: t,
			targetRange: n,
			label: r
		});
	}
	addMetadata(e, t, n) {
		this.assignments.push({
			target: e,
			targetRange: t,
			metadata: n
		});
	}
	addClassDef(e, t) {
		this.classDefinitions.push({
			ids: e,
			styles: t
		});
	}
	addClassAssignment(e, t) {
		this.classAssignments.push({
			targets: e,
			classes: t
		});
	}
	addStyle(e, t, n) {
		this.styleAssignments.push({
			target: e,
			range: t,
			styles: n
		});
	}
	setAccTitle(e) {
		this.accTitle = e;
	}
	setAccDescription(e) {
		this.accDescr = e;
	}
	setDirection(e) {
		this.direction = e === `TD` ? `TB` : e;
	}
	conflict(e) {
		this.report.error(e.code, `${e.message}${hb(e.label)}`, e.at, [{
			message: `previous declaration${hb(e.previousLabel)}`,
			range: e.previous
		}]);
	}
	invalidMetadata(e, t, n) {
		this.report.error(mi, `Metadata property '${n.key}' is invalid for ${t} '${e}'`, n.range);
	}
	build() {
		let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = (e, t) => {
			let n = r.get(e);
			(n === void 0 || t < n) && r.set(e, t);
		};
		for (let e of this.relationDrafts) i(e.source.id, e.source.range.start), i(e.target.id, e.target.range.start);
		for (let e of [
			...this.elements,
			...this.boundaryDrafts,
			...this.jsonDrafts
		]) i(e.id, e.range.start);
		this.declarations(e, t, n);
		let a = (e) => [...e].sort((e, t) => (r.get(e.id) ?? 0) - (r.get(t.id) ?? 0)), o = this.relationships(e, t, i);
		this.applyMetadata(e, t, n, new Map(o.map((e) => [e.id, e]))), this.checkElements(t), this.members(n);
		let s = this.notes(e), { actors: c, useCases: l } = vb(a(t.values())), u = a(n.values()).map((e) => ({
			id: e.id,
			label: e.label,
			type: e.type ?? `rect`,
			members: e.members,
			classes: e.classes,
			styles: e.styles
		})), d = a(this.jsonDrafts).map((e) => ({
			...e,
			classes: [...e.classes],
			styles: []
		})), f = /* @__PURE__ */ new Map();
		for (let e of this.classDefinitions) for (let t of e.ids) f.set(t, {
			id: t,
			styles: [...e.styles]
		});
		let p = /* @__PURE__ */ new Map(), m = (t, n, r) => {
			e.get(t)?.kind === n && p.set(t, r);
		};
		for (let e of t.values()) m(e.id, e.kind, e);
		for (let e of u) m(e.id, `boundary`, e);
		for (let e of d) m(e.id, `json`, e);
		for (let e of o) e.explicitId && m(e.id, `edge`, e);
		this.classesAndStyles(p);
		let h = new Set(s.map((e) => e.astId)), g = this.noteDrafts.filter((e) => h.has(e.astId));
		return cb([
			...t.values(),
			...n.values(),
			...this.jsonDrafts,
			...g.map((e) => ({ range: e.targetRange }))
		], this.relationDrafts.map((e) => ({ range: {
			start: e.source.range.start,
			end: e.range.end
		} })), this.limits, this.report), {
			actors: c,
			useCases: l,
			boundaries: u,
			relationships: o,
			notes: s,
			jsonTables: d,
			classDefs: [...f.values()],
			direction: this.direction,
			accTitle: this.accTitle,
			accDescr: this.accDescr,
			symbols: new Map([...e].map(([e, t]) => [e, t.label === void 0 ? {
				kind: t.kind,
				generated: t.generated
			} : {
				kind: t.kind,
				generated: t.generated,
				label: t.label
			}]))
		};
	}
	declarations(e, t, n) {
		let r = [
			...this.elements.map((e) => ({
				at: e.range.start,
				element: e
			})),
			...this.boundaryDrafts.map((e) => ({
				at: e.range.start,
				boundary: e
			})),
			...this.jsonDrafts.map((e) => ({
				at: e.range.start,
				json: e
			})),
			...this.relationDrafts.flatMap((e) => e.explicitId ? [{
				at: e.explicitId.range.start,
				edge: e.explicitId
			}] : [])
		].sort((e, t) => e.at - t.at);
		for (let i of r) `element` in i ? this.collectElement(i.element, e, t) : `boundary` in i ? this.collectBoundary(i.boundary, e, n) : `json` in i ? this.registerUnique(e, i.json.id, `json`, i.json.range) : this.registerUnique(e, i.edge.id, `edge`, i.edge.range);
	}
	clash(e, t, n) {
		if (!n) return !1;
		let r, i = ``;
		return n.kind === t ? (n.generated || e.generated) && (r = di, i = `Generated ID '${e.id}' collides with another declaration`) : (r = ui, i = `ID '${e.id}' is declared as both ${n.kind} and ${t}`), r !== void 0 && (this.conflict({
			code: r,
			message: i,
			at: e.range,
			previous: n.range,
			label: e.generated ? e.label.raw : void 0,
			previousLabel: n.generated ? n.label : void 0
		}), !0);
	}
	collectElement(e, t, n) {
		if (this.clash(e, e.kind, t.get(e.id))) return;
		let r = n.get(e.id);
		if (r) this.merge(r, e);
		else {
			let r = {
				kind: e.kind,
				id: e.id,
				label: e.label,
				range: e.range,
				generated: e.generated,
				classes: [...e.classes],
				styles: []
			};
			e.parent && (r.parent = e.parent), e.shape && (r.shape = e.shape), e.stereotype !== void 0 && (r.stereotype = e.stereotype, r.stereotypeRange = e.range), this.declarationMetadata(r, e.metadata), n.set(e.id, r), t.set(e.id, {
				kind: e.kind,
				range: e.range,
				generated: e.generated,
				label: e.label.raw
			});
		}
	}
	merge(e, t) {
		(e.label.raw !== t.label.raw || e.label.type !== t.label.type) && this.conflict({
			code: ui,
			message: `ID '${t.id}' has conflicting labels`,
			at: t.range,
			previous: e.range
		}), t.shape && e.shape && t.shape !== e.shape && this.conflict({
			code: ui,
			message: `Use case '${t.id}' has conflicting shapes`,
			at: t.range,
			previous: e.range
		}), t.parent && e.parent && t.parent.id !== e.parent.id && this.conflict({
			code: ui,
			message: `Element '${t.id}' belongs to more than one system boundary`,
			at: t.parent.range,
			previous: e.parent.range
		}), t.stereotype !== void 0 && e.stereotype !== void 0 && t.stereotype !== e.stereotype && this.conflict({
			code: ui,
			message: `Element '${t.id}' has conflicting stereotypes`,
			at: t.range,
			previous: e.stereotypeRange ?? e.range
		}), e.shape ??= t.shape, e.parent ??= t.parent, e.stereotype === void 0 && t.stereotype !== void 0 && (e.stereotype = t.stereotype, e.stereotypeRange = t.range), this.unique.push(e.classes, t.classes), this.declarationMetadata(e, t.metadata);
	}
	collectBoundary(e, t, n) {
		let r = !this.clash(e, `boundary`, t.get(e.id)), i = n.get(e.id);
		i ? ((i.label.raw !== e.label.raw || i.label.type !== e.label.type) && this.conflict({
			code: ui,
			message: `Boundary '${e.id}' has conflicting titles`,
			at: e.range,
			previous: i.range
		}), this.unique.push(i.classes, e.classes)) : (n.set(e.id, {
			id: e.id,
			label: e.label,
			range: e.range,
			classes: [...e.classes],
			styles: [],
			members: []
		}), r && t.set(e.id, {
			kind: `boundary`,
			range: e.range,
			generated: e.generated,
			label: e.label.raw
		}));
	}
	registerUnique(e, t, n, r) {
		let i = e.get(t);
		i ? this.conflict({
			code: di,
			message: `ID '${t}' is declared more than once (${i.kind} and ${n})`,
			at: r,
			previous: i.range,
			previousLabel: i.generated ? i.label : void 0
		}) : e.set(t, {
			kind: n,
			range: r,
			generated: !1
		});
	}
	relationships(e, t, n) {
		let r = [], i = 0;
		for (let a of this.relationDrafts) {
			let o = this.resolveEndpoint(a.source, e, t, n), s = this.resolveEndpoint(a.target, e, t, n);
			this.checkRelationship(a, o, s, e);
			let c = {
				astId: a.astId,
				id: a.explicitId?.id ?? `edge-${i++}`,
				explicitId: a.explicitId !== void 0,
				source: a.source.id,
				target: a.target.id,
				type: a.type,
				arrowType: a.arrowType,
				minlen: a.minlen,
				classes: [],
				styles: [],
				animate: !1
			};
			a.label && (c.label = a.label), r.push(c);
		}
		return r;
	}
	resolveEndpoint(e, t, n, r) {
		e.classes && !e.declaration && this.report.error(Si, `Relationship endpoint '${e.id}' uses ::: without declaring the node`, e.range);
		let i = t.get(e.id);
		return i ? i.kind : (n.set(e.id, {
			kind: `usecase`,
			id: e.id,
			label: e.label,
			range: e.range,
			generated: e.generated,
			shape: `ellipse`,
			classes: [],
			styles: []
		}), t.set(e.id, {
			kind: `usecase`,
			range: e.range,
			generated: e.generated,
			label: e.label.raw
		}), r(e.id, e.range.start), `usecase`);
	}
	checkRelationship(e, t, n, r) {
		let i = (e) => e === `actor` || e === `usecase` || e === `json`, a = (t) => r.get(t)?.range ?? e.range, o;
		i(t) ? i(n) ? ((e.type === `include` || e.type === `extend`) && (t !== `usecase` || n !== `usecase`) ? o = `${e.type} relationship requires use-case endpoints` : e.type === `generalization` && (t !== `actor` && t !== `usecase` || t !== n) ? o = `Generalization requires actor-to-actor or use-case-to-use-case endpoints` : e.type === `association` && (t === `json` || n === `json`) && e.arrowType !== `point` && e.arrowType !== `reversedPoint` && e.arrowType !== `line` && (o = `JSON relationship '${e.source.id}' to '${e.target.id}' permits only point, reversed-point, or markerless solid association`), o !== void 0 && this.report.error(gi, o, e.range)) : this.conflict({
			code: gi,
			message: `Relationship target '${e.target.id}' cannot be ${n}`,
			at: e.target.range,
			previous: a(e.target.id)
		}) : this.conflict({
			code: gi,
			message: `Relationship source '${e.source.id}' cannot be ${t}`,
			at: e.source.range,
			previous: a(e.source.id)
		});
	}
	applyMetadata(e, t, n, r) {
		for (let i of this.assignments) {
			let a = e.get(i.target);
			if (!a) {
				let e = yb(i.metadata);
				this.report.error(Ci, `Metadata target '${i.target}' is unresolved${e ? ` (metadata implies ${e})` : ``}`, i.targetRange);
				continue;
			}
			let o = t.get(i.target);
			if ((a.kind === `actor` || a.kind === `usecase`) && o) this.elementMetadata(o, i.metadata);
			else if (a.kind === `boundary`) {
				let e = n.get(i.target);
				for (let t of i.metadata.properties) t.key !== `type` || !pb(t.value) ? this.invalidMetadata(i.target, a.kind, t) : e && (e.type = t.value);
			} else if (a.kind === `edge`) this.edgeMetadata(i, r.get(i.target));
			else for (let e of i.metadata.properties) this.invalidMetadata(i.target, a.kind, e);
		}
		for (let e of r.values()) e.animation && (e.animate = !0);
	}
	elementMetadata(e, t) {
		for (let n of t.properties) e.kind === `actor` ? this.actorProperty(e, n, !0) : n.key === `business` && typeof n.value == `boolean` ? e.business = n.value : this.invalidMetadata(e.id, e.kind, n);
	}
	edgeMetadata(e, t) {
		if (!t) this.report.error(Ci, `Metadata target '${e.target}' is not an explicit edge`, e.targetRange);
		else for (let n of e.metadata.properties) n.key === `animate` && typeof n.value == `boolean` ? t.animate = n.value : n.key === `animation` && mb(n.value) ? (t.animation = n.value, t.animate = !0) : this.invalidMetadata(e.target, `edge`, n);
	}
	declarationMetadata(e, t) {
		for (let n of t?.properties ?? []) if (e.kind === `actor`) this.actorProperty(e, n, !1);
		else if (n.key === `business` && typeof n.value == `boolean`) {
			if (e.business !== void 0 && e.business !== n.value) {
				this.conflict({
					code: ui,
					message: `Use case '${e.id}' has conflicting business metadata`,
					at: n.range,
					previous: e.range
				});
				continue;
			}
			e.business = n.value;
		} else this.invalidMetadata(e.id, e.kind, n);
	}
	actorProperty(e, t, n) {
		let r = (n) => this.conflict({
			code: ui,
			message: `Actor '${e.id}' has conflicting ${n} metadata`,
			at: t.range,
			previous: e.range
		});
		t.key === `type` && fb(t.value) ? !n && e.actorType !== void 0 && e.actorType !== t.value ? r(`type`) : e.actorType = t.value : t.key === `icon` && typeof t.value == `string` ? !n && e.icon !== void 0 && e.icon !== t.value ? r(`icon`) : e.icon = t.value : t.key === `business` && typeof t.value == `boolean` ? !n && e.business !== void 0 && e.business !== t.value ? r(`business`) : e.business = t.value : this.invalidMetadata(e.id, e.kind, t);
	}
	checkElements(e) {
		for (let t of e.values()) {
			let e = t.icon ? `icon` : t.actorType ?? `normal`, n;
			t.kind === `actor` ? t.icon && t.actorType && t.actorType !== `normal` ? n = `Actor '${t.id}' cannot combine icon with type '${t.actorType}'` : t.business && (e === `icon` || e === `awesome`) && (n = `Business actor '${t.id}' must use normal or hollow geometry`) : (t.shape ?? `ellipse`) === `rect` && t.business && (n = `Rectangular use case '${t.id}' cannot be a business use case`), n !== void 0 && this.report.error(fi, n, t.range);
		}
	}
	members(e) {
		let t = [...this.elements].sort((e, t) => e.range.start - t.range.start);
		for (let n of t) {
			if (!n.parent) continue;
			let t = e.get(n.parent.id);
			t && this.unique.push(t.members, [n.id]);
		}
	}
	notes(e) {
		let t = [];
		for (let n of this.noteDrafts) {
			let r = e.get(n.target);
			r ? r.kind !== `actor` && r.kind !== `usecase` ? this.conflict({
				code: hi,
				message: `Note target '${n.target}' must be an actor or use case, not ${r.kind}`,
				at: n.targetRange,
				previous: r.range
			}) : t.push({
				astId: n.astId,
				id: `note-${t.length}`,
				target: n.target,
				label: n.label
			}) : this.report.error(Ci, `Note target '${n.target}' is unresolved`, n.targetRange);
		}
		return t;
	}
	classesAndStyles(e) {
		let t = (t, n) => {
			let r = e.get(t);
			return r || this.report.error(Ci, `Class/style target '${t}' is unresolved or anonymous`, n), r;
		};
		for (let e of this.classAssignments) for (let n of e.targets) {
			let r = t(n.id, n.range);
			r && this.unique.push(r.classes, e.classes);
		}
		for (let e of this.styleAssignments) t(e.target, e.range)?.styles.push(...e.styles);
	}
};
function vb(e) {
	let t = [], n = [];
	for (let r of e) {
		let e = {
			id: r.id,
			label: r.label,
			business: r.business ?? !1,
			classes: r.classes,
			styles: r.styles,
			...r.stereotype === void 0 ? {} : { stereotype: r.stereotype },
			...r.parent ? { parentId: r.parent.id } : {}
		};
		if (r.kind === `actor`) {
			let n = r.icon ? `icon` : r.actorType ?? `normal`;
			t.push({
				...e,
				type: n,
				...r.icon ? { icon: r.icon } : {}
			});
		} else n.push({
			...e,
			shape: r.shape ?? `ellipse`
		});
	}
	return {
		actors: t,
		useCases: n
	};
}
function yb(e) {
	let t = /* @__PURE__ */ new Set([
		`actor`,
		`usecase`,
		`boundary`,
		`edge`
	]);
	for (let n of e.properties) if (n.key === `icon`) t.clear(), t.add(`actor`);
	else if (n.key === `animate` || n.key === `animation`) t.clear(), t.add(`edge`);
	else if (n.key === `type`) t.clear(), pb(n.value) ? t.add(`boundary`) : fb(n.value) && t.add(`actor`);
	else if (n.key === `business`) t.delete(`boundary`), t.delete(`edge`);
	else return;
	return t.size === 1 ? [...t][0] : void 0;
}
const bb = [
	H.Identifier,
	H.PlainString,
	H.MarkdownString
], xb = k(...bb), Sb = [H.PlainString, H.MarkdownString], Cb = [D.Newline, D.EOF], G = [
	H.DependencyArrow,
	H.Generalization,
	H.ForwardSolid,
	H.BackwardSolid,
	H.MarkerlessSolid,
	H.ForwardCircle,
	H.BackwardCircle,
	H.ForwardCross,
	H.BackwardCross
], wb = k(...G), Tb = [
	H.ForwardSolid,
	H.MarkerlessSolid,
	H.ForwardCircle,
	H.ForwardCross
], Eb = [H.MarkerlessSolid], e8 = k(...s6.map(([, e]) => e), ...t8(), ...Sb);
function t8() {
	let e = [];
	for (let t = 0; t < u6.length; t++) u6[t] === 1 && e.push(t);
	return e;
}
const n8 = k(H.Identifier, ...G), r8 = [
	H.MetadataStart,
	H.StereotypeStart,
	H.ClassSeparator,
	H.Identifier,
	...G,
	...Cb
], i8 = k(H.LParen, H.LBracket, ...r8), a8 = k(...r8), o8 = k(D.Newline, H.Identifier, H.PlainString, H.RBrace), s8 = [H.Identifier, H.PlainString], c8 = k(...s8), l8 = [
	H.Identifier,
	H.PlainString,
	H.True,
	H.False
], u8 = k(...l8), d8 = k(H.Identifier, H.PlainString), f8 = k(H.Comma, H.Identifier, H.PlainString), p8 = [
	H.Td,
	H.Tb,
	H.Bt,
	H.Lr,
	H.Rl
], m8 = k(...p8), h8 = [
	...g8(),
	H.CssIdentifier,
	H.MarkerlessSolid
];
function g8() {
	let e = [];
	for (let t = 0; t < l6.length; t++) l6[t] === 1 && e.push(t);
	return e;
}
const _8 = g8(), v8 = k(...g8(), H.PlainString, H.Number, H.HashColor, H.CssIdentifier, H.CssEscapedComma, H.Dash, H.Dot, H.Percent, H.CssPunctuation, H.Colon, H.LParen, H.RParen, H.LBracket, H.RBracket, H.LBrace, H.RBrace, H.At, H.MarkerlessSolid), y8 = [
	H.Actor,
	H.SystemBoundary,
	H.Note,
	H.JsonDeclarationStart,
	H.ClassDef,
	H.Class,
	H.Style,
	H.Direction,
	H.AccTitleLine,
	H.AccDescrLine,
	H.AccDescrBlock
], b8 = k(...y8, H.End), x8 = [...y8, ...bb], S8 = [
	H.Actor,
	...bb,
	H.End
], C8 = /* @__PURE__ */ new Set([
	`allowmixing`,
	`newpage`,
	`package`,
	`rectangle`,
	`skinparam`
]), K = (e) => `\`${e}\``, w8 = new xe([
	["`usecase` (or `usecase-beta`)", [H.Usecase]],
	["a statement such as `actor User` or `User --> Login`", [
		H.Actor,
		H.SystemBoundary,
		H.Note,
		H.JsonDeclarationStart,
		H.ClassDef,
		H.Class,
		H.Style
	]],
	["`direction`", [H.Direction]],
	["`accTitle: …` or `accDescr: …`", [
		H.AccTitleLine,
		H.AccDescrLine,
		H.AccDescrBlock
	]],
	["a name such as `Login`", [H.Identifier]],
	[`a text in quotes`, [H.PlainString]],
	["a Markdown text such as \"`**bold**`\"", [H.MarkdownString]],
	[`a label`, [
		H.Number,
		H.HashColor,
		H.CssIdentifier,
		H.Dash,
		H.Dot,
		H.Percent
	]],
	["an arrow such as `-->`", G],
	[`a line break`, [D.Newline]],
	[`the end of the text`, [D.EOF]],
	[K(`(`), [H.LParen]],
	[K(`)`), [H.RParen]],
	[K(`[`), [H.LBracket]],
	[K(`]`), [H.RBracket]],
	[K(`@{`), [H.MetadataStart]],
	[K(`}`), [H.RBrace]],
	[K(`:`), [H.Colon]],
	[K(`,`), [H.Comma]],
	[K(`@`), [H.At]],
	[K(`<<`), [H.StereotypeStart]],
	[`a stereotype text`, [H.StereotypeText]],
	[K(`>>`), [H.StereotypeEnd]],
	[K(`:::`), [H.ClassSeparator]],
	[K(`for`), [H.For]],
	[K(`end`), [H.End]],
	["`include` or `extend`", [H.Include, H.Extend]],
	["`true` or `false`", [H.True, H.False]],
	["a direction: `TB`, `TD`, `BT`, `LR` or `RL`", p8],
	["a JSON object such as `{ \"key\": \"value\" }`", [H.JsonObjectLiteral]]
]), T8 = [H.Include, H.Extend], E8 = k(...T8), ex = k(...Tb), tx = k(..._8), nx = k(...h8), rx = k(...G, H.StereotypeStart, H.StereotypeEnd, H.ClassSeparator, H.MetadataStart, H.At, H.LBrace, H.RBrace, H.LBracket, H.RBracket, H.LParen, H.RParen, H.Comma, H.Colon, H.PlainString, H.MarkdownString, H.JsonObjectLiteral), ix = [
	...x8,
	D.Newline,
	D.Comment,
	D.EOF
], ax = [
	...S8,
	D.Newline,
	D.Comment,
	D.EOF
], ox = [
	H.LParen,
	H.LBracket,
	H.MetadataStart,
	H.StereotypeStart,
	H.ClassSeparator,
	H.Identifier,
	...G,
	...Cb
], sx = [...Sb, ...t8()], cx = [
	...bb,
	...t8(),
	...Sb
], lx = [
	...s8,
	H.RBrace,
	D.Newline
], ux = [
	H.Comma,
	D.Newline,
	H.RBrace
];
var dx = class extends Error {
	skip;
	constructor(e) {
		super(e), this.skip = e;
	}
};
const fx = new dx(`line`), px = new dx(`metadata`), mx = new dx(`description`), hx = k(D.Newline, D.Error), gx = k(D.Newline, D.Error, H.RBrace), _x = [D.Newline], vx = [H.Comma];
function yx(e, t, n) {
	let r = `default`;
	for (let i = 0; i < t.length; i++) {
		let a = t.kind[i] ?? D.EOF, o = t.start[i] ?? 0, s = t.end[i] ?? 0, c = o < n && n <= s ? xx(e, a, o, s, n) : void 0;
		if (c !== void 0) return c;
		if (a === D.EOF || o >= n || s > n) return r;
		r = bx[a] ?? r;
	}
	return r;
}
const bx = {
	[H.JsonDeclarationStart]: `jsonBody`,
	[H.StereotypeStart]: `stereotype`,
	[H.JsonObjectLiteral]: `default`,
	[H.UnclosedJsonObjectLiteral]: `default`,
	[H.StereotypeEnd]: `default`,
	[H.UnclosedStereotypeText]: `default`
};
function xx(e, t, n, r, i) {
	let a = i < r;
	switch (t) {
		case H.PlainString:
		case H.MarkdownString: return a ? `string` : void 0;
		case H.UnclosedMarkdownString: return `string`;
		case H.JsonObjectLiteral: return a ? `jsonBody` : void 0;
		case H.UnclosedJsonObjectLiteral: return `jsonBody`;
		case H.AccTitleLine:
		case H.AccDescrLine:
		case H.AccDescrBlock: {
			let o = t === H.AccDescrBlock, s = e.slice(n, r).search(o ? /\{/ : /:/);
			return s >= 0 && i > n + s && (a || !o) ? `acc` : void 0;
		}
		case D.Error: return /^["']/.test(e.charAt(n)) && !/[\n\r]/.test(e.slice(n, i)) ? `string` : void 0;
	}
}
var Sx = class {
	src;
	opts;
	pre;
	text;
	t;
	ats;
	tos;
	full;
	input;
	i = 0;
	st = new Te();
	reported = /* @__PURE__ */ new Set();
	probe;
	constructor(e, t) {
		this.src = e, this.opts = t;
		let n = this.pre = t.preprocessed ?? w(e);
		t.preprocessed || this.st.diagnostics.list.push(...n.diagnostics);
		let r = sn(e, n.bodyStart, n.directives.map((e) => e.range)), i = h6(e, n.bodyStart, r);
		this.full = i.tokens, this.input = i.input, this.text = i.input.text;
		let { tokens: a, at: o, to: s } = i, c = 0;
		for (let e = 0; e < a.length; e++) ((o[e] ?? -1) >= 0 || e === a.length - 1) && c++;
		let l = new Uint16Array(c), u = new Uint32Array(c), d = new Uint32Array(c);
		this.ats = new Int32Array(c), this.tos = new Int32Array(c);
		let f = 0;
		for (let t = 0; t < a.length; t++) {
			let n = a.kind[t] ?? D.EOF, r = o[t] ?? -1, i = n === D.EOF;
			!i && r < 0 || (l[f] = n, u[f] = i ? e.length : a.start[t] ?? 0, d[f] = i ? e.length : a.end[t] ?? 0, this.ats[f] = i ? this.text.length : r, this.tos[f] = i ? this.text.length : s[t] ?? r, f++);
		}
		if (this.t = {
			kind: l,
			start: u,
			end: d,
			length: c
		}, t.probe !== void 0) {
			let r = this.probe = new Ee(e, t.probe, rx);
			n.frontMatter && r.offset < n.bodyStart ? r.outside(`frontMatter`) : r.trivia(this.full), r.lexed(r.offset, r.offset, yx(e, this.full, r.offset));
		}
	}
	tested(e, t = this.i) {
		let n = this.probe;
		n?.isAt(this.t, t, this.pre.bodyStart) && n.tested(e, this.t.start[t] ?? 0);
	}
	kind(e = this.i) {
		return this.t.kind[e] ?? D.EOF;
	}
	range(e = this.i) {
		let t = Math.min(e, this.t.length - 1);
		return {
			start: this.t.start[t] ?? 0,
			end: this.t.end[t] ?? 0
		};
	}
	raw(e, t = 0) {
		let n = this.ats[e] ?? 0, r = Math.min(this.tos[e] ?? n, this.text.length - 1);
		return this.text.slice(n + t, Math.max(n + t, r - t));
	}
	rawSpan(e, t) {
		let n = Math.min(this.tos[t] ?? 0, this.text.length - 1);
		return this.text.slice(this.ats[e] ?? 0, n);
	}
	end() {
		return this.t.end[this.i - 1] ?? 0;
	}
	expect(e, t) {
		return this.tested([e]), this.kind() !== e && this.fail([e], t), this.i++;
	}
	expectOne(e, t, n, r) {
		return this.tested(t), e[this.kind()] !== 1 && this.fail(t, n, r), this.i++;
	}
	skipNewlines() {
		for (;;) {
			if (this.tested(_x), this.kind() !== D.Newline) return;
			this.i++;
		}
	}
	commaList(e) {
		let t = [e()];
		for (;;) {
			if (this.tested(vx), this.kind() !== H.Comma) return t;
			this.i++, t.push(e());
		}
	}
	lineEnd(e = Cb, t) {
		this.tested(e), this.tested(Cb);
		let n = this.kind();
		n !== D.EOF && (n !== D.Newline && this.fail([...e, ...Cb], t), this.i++);
	}
	fail(e, t, n) {
		throw this.unexpected({
			from: this.i,
			at: this.i,
			want: e,
			hint: t,
			names: n
		}), fx;
	}
	unexpected(e) {
		let { from: t, at: n } = e, r = this.kind(n);
		if (r === D.Error) {
			this.lexError(n);
			return;
		}
		if (r === H.UnclosedMarkdownString) return this.unclosed(n, t, `markdown`);
		if (r === H.UnclosedStereotypeText) return this.unclosed(n, t, `stereotype`);
		if (r === H.UnclosedJsonObjectLiteral) return this.unclosed(n, t, `json`);
		let i = e.names ?? w8.names(e.want), a = e.hint ?? this.hint(n, e.want), o = {
			start: this.range(t).start,
			end: this.range(n).end
		}, s = `${bt(this.kind(n), W(this.raw(n)))}${a ? `; ${a}` : ``}`;
		this.st.diagnostics.unexpected(`UNEXPECTED`, o, i, s);
	}
	hint(e, t) {
		let n = this.kind(e), r = t.includes(H.Identifier);
		if (n === H.Percent && this.kind(e + 1) === H.Percent) return "a comment `%%` goes on a line of its own";
		if (n === H.End) return "this `end` closes no `systemBoundary`";
		if (n === H.Usecase) return "a diagram has one `usecase` (or `usecase-beta`), at its start";
		if (n === H.CssIdentifier && r) return "an id is letters, digits and `_`; write `my_node`, or a label in quotes";
		if (n === H.LabelSymbol && r) return "an id is ASCII letters, digits and `_`; put other text in a label, such as `A(\"…\")`";
		if (r && u6[n] === 1 && _8.includes(n) && n !== H.Identifier) return `\`${this.raw(e)}\` is a keyword; quote it to use it as a name`;
		if (t.includes(D.Newline) && b8[n] === 1) return `each statement goes on a line of its own`;
	}
	lexError(e) {
		if (this.reported.has(e)) return;
		this.reported.add(e);
		let t = this.range(e), n = this.raw(e);
		if (n.startsWith(`"`) || n.startsWith(`'`)) {
			let e = n.charAt(0);
			this.st.diagnostics.error(`UNCLOSED_STRING`, `Unclosed quote: the \`${e}\` has no closing \`${e}\` on its line. Add \`${e}\` after the text.`, t, { expected: [`\`${e}\``] });
		} else this.st.diagnostics.error(xi, "Unclosed stereotype: the `<<` has no text and `>>` on its line. Write `<<text>>` on one line.", t, { expected: ["`>>`"] });
	}
	unclosed(e, t, n) {
		let r = {
			start: this.range(t).start,
			end: this.range(e).end
		}, i = this.st.diagnostics;
		n === `markdown` ? i.error(bi, `Unclosed Markdown text: the quote and backtick have no closing backtick and quote. Close the text with a backtick and a quote.`, r, { expected: [`a backtick and a quote`] }) : n === `stereotype` ? i.error(xi, "Unclosed stereotype: the `<<` has no `>>` on its line. Write `<<text>>` on one line.", r, { expected: ["`>>`"] }) : i.error(yi, "Unclosed JSON object: the `{` has no closing `}`. Close every `{` and `\"` of the object.", r, { expected: ["`}`"] });
	}
	modelError(e, t, n, r) {
		this.st.diagnostics.error(e, t, n, r ? { related: r } : void 0);
	}
	skip(e) {
		for (;;) {
			if (this.i = on(this.t, this.i, e), this.kind() !== D.Error) return;
			this.lexError(this.i++);
		}
	}
	recover(e) {
		if (this.probe?.freeze(), e.skip === `metadata`) for (;;) {
			this.skip(gx);
			let e = this.kind();
			if (e === H.RBrace) {
				this.i++;
				break;
			}
			if (e !== D.Newline || b8[this.kind(this.lineStart(this.i))] === 1) break;
			this.i++;
		}
		for (;;) {
			if (this.skip(hx), e.skip !== `description` || this.kind() !== D.Newline) return;
			let t = this.lineStart(this.i);
			if (b8[this.kind(t)] === 1 || this.kind(t) === D.EOF) {
				this.i = t;
				return;
			}
			this.i = t;
		}
	}
	lineStart(e) {
		let t = e;
		for (; this.kind(t) === D.Newline;) t++;
		return t;
	}
	statement(e) {
		try {
			return e();
		} catch (e) {
			if (!(e instanceof dx)) throw e;
			this.recover(e);
		}
	}
};
const Cx = {
	[H.ForwardSolid]: `point`,
	[H.ForwardCircle]: `circle`,
	[H.ForwardCross]: `cross`,
	[H.MarkerlessSolid]: `line`
}, wx = {
	[H.BackwardSolid]: `reversedPoint`,
	[H.BackwardCircle]: `reversedCircle`,
	[H.BackwardCross]: `reversedCross`
}, Tx = [H.LParen], Ex = [H.LParen, H.LBracket], e5 = [H.MetadataStart], t5 = [H.StereotypeStart], n5 = [H.ClassSeparator], r5 = [H.Identifier, ...G];
var i5 = class extends Sx {
	labelRun;
	quotedLabel(e) {
		let t = this.kind(e) === H.MarkdownString, n = t ? 2 : 1, r = this.range(e);
		return {
			label: {
				raw: this.raw(e, n),
				type: t ? `markdown` : `text`
			},
			range: {
				start: r.start + n,
				end: Math.max(r.start + n, r.end - n)
			}
		};
	}
	name(e) {
		this.tested(bb);
		let t = this.kind();
		if (t === H.Identifier) {
			let t = this.i++, n = this.range(t), r = this.raw(t);
			this.tested(e ? Ex : Tx);
			let i = this.kind();
			if (i === H.LParen || e && i === H.LBracket) {
				this.i++;
				let e = this.nodeLabel(i === H.LParen ? H.RParen : H.RBracket);
				return this.expect(i === H.LParen ? H.RParen : H.RBracket), {
					id: r,
					label: e.label,
					range: n,
					written: n,
					generated: !1,
					labelRange: e.range,
					shape: i === H.LParen ? `ellipse` : `rect`
				};
			}
			return {
				id: r,
				label: {
					raw: r,
					type: `text`
				},
				range: n,
				written: n,
				generated: !1
			};
		}
		if (t === H.PlainString || t === H.MarkdownString) {
			let e = this.range(), { label: t, range: n } = this.quotedLabel(this.i++);
			return {
				id: E6(t.raw),
				label: t,
				range: n,
				written: e,
				generated: !0
			};
		}
		this.fail(bb);
	}
	nodeLabel(e) {
		this.tested(sx);
		let t = this.kind();
		if (t === H.PlainString || t === H.MarkdownString) {
			let e = this.quotedLabel(this.i);
			return this.i++, e;
		}
		u6[t] !== 1 && this.fail([
			...bb,
			H.Number,
			e
		]);
		let n = this.i;
		for (; u6[this.kind()] === 1;) this.i++, this.tested(sx);
		let r = this.i - 1;
		return {
			label: {
				raw: this.rawSpan(n, r),
				type: `text`
			},
			range: {
				start: this.range(n).start,
				end: this.range(r).end
			}
		};
	}
	item(e) {
		let t = this.range().start, n = {
			...this.name(e),
			classes: [],
			explicit: !1,
			span: {
				start: t,
				end: 0
			}
		};
		return e || delete n.shape, this.tested(e5), this.kind() === H.MetadataStart && (n.metadata = this.metadata()), this.tested(t5), this.kind() === H.StereotypeStart && (n.stereotype = this.stereotype()), this.tested(n5), this.kind() === H.ClassSeparator && (n.classes = this.classSuffix()), n.explicit = n.shape !== void 0 || n.metadata !== void 0 || n.stereotype !== void 0, n.span.end = this.end(), n;
	}
	metadata() {
		try {
			return this.metadataBody();
		} catch (e) {
			throw e === fx ? px : e;
		}
	}
	metadataBody() {
		this.i++;
		let e = [];
		if (this.tested(lx), this.skipNewlines(), this.tested(lx), c8[this.kind()] === 1) {
			for (e.push(this.property()); this.separatorAhead();) this.separator(), e.push(this.property());
			this.tested(ux), this.kind() === H.Comma && this.i++, this.skipNewlines();
		}
		return this.expect(H.RBrace, this.kind() === H.Comma ? "a `,` separates two properties" : void 0), { properties: e };
	}
	separatorAhead() {
		this.tested(ux), this.tested(lx, this.i + 1), this.tested(lx, this.i + 2);
		let e = this.kind(), t = this.kind(this.i + 1), n = this.kind(this.i + 2);
		return e === H.Comma ? d8[t] === 1 || t === D.Newline && (n === D.Newline || d8[n] === 1) : e === D.Newline ? f8[t] === 1 || t === D.Newline && (n === D.Newline || f8[n] === 1) : !1;
	}
	separator() {
		this.kind() === H.Comma ? (this.i++, this.skipNewlines()) : (this.skipNewlines(), this.kind() === H.Comma && this.i++, this.skipNewlines());
	}
	property() {
		let e = this.expectOne(c8, s8);
		this.expect(H.Colon);
		let t = this.expectOne(u8, l8, this.kind() === H.LabelSymbol || this.kind() === H.CssIdentifier ? "a value is a word of letters, digits and `_`, `true`, `false`, or a text in quotes" : void 0), n = (e) => this.kind(e) === H.PlainString, r = this.kind(t), i = this.raw(t, +!!n(t));
		(r === H.True || r === H.False) && (i = r === H.True);
		let a = this.range(e), o = n(e) ? {
			start: a.start + 1,
			end: a.end - 1
		} : a;
		return {
			key: this.raw(e, +!!n(e)),
			value: i,
			range: o
		};
	}
	stereotype() {
		this.i++;
		let e = this.expect(H.StereotypeText, this.kind() === H.StereotypeEnd ? "a stereotype has a text, such as `<<Human>>`" : void 0);
		return this.expect(H.StereotypeEnd), this.raw(e).trim();
	}
	classSuffix() {
		return this.i++, this.commaList(() => this.raw(this.expect(H.Identifier)));
	}
	relationTail() {
		let e = this.range().start, t;
		this.tested(r5), this.kind() === H.Identifier && this.kind(this.i + 1) === H.At && (t = {
			id: this.raw(this.i),
			range: this.range()
		}, this.i += 2);
		let n = {
			arrow: this.arrow(),
			target: this.item(!0),
			range: {
				start: e,
				end: this.end()
			}
		};
		return t && (n.edgeId = t), n;
	}
	arrow() {
		let e = this.i, t = this.kind(), n = this.range().start, r;
		return this.tested(G), t === H.DependencyArrow ? r = this.dependency() : t === H.Generalization ? (this.i++, r = {
			type: `generalization`,
			arrowType: `point`,
			minlen: 1
		}) : t === H.ForwardSolid ? (this.i++, r = {
			type: `association`,
			arrowType: `point`,
			minlen: this.minlen(e)
		}) : t === H.ForwardCircle || t === H.ForwardCross ? (this.i++, r = {
			type: `association`,
			arrowType: Cx[t] ?? `circle`,
			minlen: 1
		}) : t === H.MarkerlessSolid ? r = this.dashes(e) : wx[t] === void 0 ? this.fail(G, this.arrowHint()) : r = this.backward(e, t), {
			...r,
			range: {
				start: n,
				end: this.end()
			}
		};
	}
	dependency() {
		this.i++, this.expect(H.Colon, "write `..> : include` or `..> : extend`");
		let e = this.expectOne(E8, T8), t = this.kind(e) === H.Include ? `include` : `extend`;
		return {
			type: t,
			arrowType: `point`,
			label: {
				raw: t,
				type: `text`
			},
			labelRange: this.range(e),
			minlen: 1
		};
	}
	dashes(e) {
		if (this.i++, this.raw(e) !== `--` || !this.labelAhead(Tb)) return {
			type: `association`,
			arrowType: `line`,
			minlen: this.minlen(e)
		};
		let t = this.nodeLabel(H.ForwardSolid), n = this.expectOne(ex, Tb), r = Cx[this.kind(n)] ?? `line`, i = r === `point` || r === `line` ? this.minlen(n) : 1;
		return {
			type: `association`,
			arrowType: r,
			label: t.label,
			labelRange: t.range,
			minlen: i
		};
	}
	backward(e, t) {
		this.i++;
		let n = wx[t] ?? `reversedPoint`, r = t === H.BackwardSolid;
		if (r && this.raw(e) !== `<--` || !this.labelAhead(Eb)) return {
			type: `association`,
			arrowType: n,
			minlen: r ? this.minlen(e) : 1
		};
		let i = this.nodeLabel(H.MarkerlessSolid), a = this.expect(H.MarkerlessSolid), o = r ? this.minlen(a) : 1;
		return {
			type: `association`,
			arrowType: n,
			label: i.label,
			labelRange: i.range,
			minlen: o
		};
	}
	arrowHint() {
		let e = this.kind();
		if (e === H.Identifier && this.kind(this.i + 1) !== H.At) return "an id before an arrow is followed by `@`, as `A e1@--> B`";
		if (e === H.Dash) return "an arrow has at least two dashes, as `-->`";
	}
	minlen(e) {
		let t = 0, n = this.raw(e);
		for (let e = 0; e < n.length; e++) n.charCodeAt(e) === 45 && t++;
		return Math.max(1, (t || 2) - 1);
	}
	labelAhead(e) {
		let t = this.i;
		return this.tested(cx), e8[this.kind(t)] === 1 && e.includes(this.kind(this.labelRunEnd(t)));
	}
	labelRunEnd(e) {
		let t = this.labelRun ??= new Int32Array(this.t.length + 1).fill(-1), n = e, r = -1;
		for (; e8[this.kind(n)] === 1;) {
			let e = t[n] ?? -1;
			if (e >= 0) {
				r = e;
				break;
			}
			n++;
		}
		r < 0 && (r = n);
		for (let i = e; i < n; i++) t[i] = r;
		return r;
	}
};
function a5(e, t = {}) {
	return new d5(e, t).parse();
}
const o5 = [H.Identifier, ...G], s5 = [H.MetadataStart], c5 = [H.ClassSeparator], l5 = ["a CSS property such as `fill` or `stroke-width`"], u5 = ["a CSS value such as `red`, `#f96` or `2px`"];
var d5 = class extends i5 {
	builder = new _b({ error: (e, t, n, r) => this.modelError(e, t, n, r) }, this.opts);
	mentions = [];
	occurrences = [];
	relationIds = /* @__PURE__ */ new Map();
	notes = 0;
	parse() {
		let { st: e, src: t } = this, n = [], r = this.statement(() => this.header());
		r && n.push(r), this.document(n);
		let i = this.builder.build();
		tb(this.mentions, i);
		let a = ob(i, this.pre, e.diagnostics.list);
		sb(e, this.occurrences, i), e.diagnostics.list.sort((e, t) => e.range.start - t.range.start);
		let o = {
			id: `doc`,
			type: `Document`,
			range: {
				start: this.pre.bodyStart,
				end: t.length
			},
			children: n
		};
		return e.result(a, o, this.full, this.opts, this.probe);
	}
	header() {
		this.expect(H.Usecase);
		let e = this.range(this.i - 1);
		return this.st.statement(`header`, e), this.lineEnd([], "a diagram starts with `usecase` (or `usecase-beta`) on a line of its own"), {
			id: `usecase`,
			type: `Header`,
			range: e
		};
	}
	document(e) {
		for (;;) {
			this.tested(ix);
			let t = this.kind();
			if (t === D.EOF) return;
			t === D.Newline || t === D.Comment ? this.i++ : e.push(...this.statement(() => this.dispatch(t)) ?? []);
		}
	}
	dispatch(e) {
		if (e === H.AccTitleLine) return [this.accTitle()];
		if (e === H.AccDescrLine || e === H.AccDescrBlock) return [this.accDescr()];
		if (e === H.Direction) return [this.direction()];
		if (e === H.Actor) return this.actorStatement();
		if (e === H.SystemBoundary) return [this.boundary()];
		if (e === H.Note) return [this.note()];
		if (e === H.JsonDeclarationStart) return [this.json()];
		if (e === H.ClassDef) return [this.classDef()];
		if (e === H.Class) return [this.classStatement()];
		if (e === H.Style) return [this.style()];
		if (xb[e] === 1) return [this.named(e)];
		this.fail(x8);
	}
	named(e) {
		let t = this.i, n = this.kind(t + 1);
		if (this.tested(ox, t + 1), n === H.MetadataStart) {
			if (this.tested(lx, t + 2), o8[this.kind(t + 2)] === 1) return this.metadataStatement();
			throw this.unexpected({
				from: t,
				at: t + 2,
				want: [
					...s8,
					H.RBrace,
					D.Newline
				]
			}), fx;
		}
		if (e === H.Identifier && this.raw(t) === `accDescr` && n === H.LBrace) throw this.st.diagnostics.error(_i, "Unclosed accessible description: the `accDescr {` has no closing `}`. Write `accDescr { … }` or `accDescr: …`.", {
			start: this.range(t).start,
			end: this.range(t + 1).end
		}, { expected: ["`}`"] }), mx;
		if (e === H.Identifier && C8.has(this.raw(t).toLowerCase())) {
			let e = this.raw(t);
			throw this.st.diagnostics.error(`UNEXPECTED`, `Unexpected \`${e}\`: it is PlantUML syntax, which a usecase diagram does not take. Use \`systemBoundary … end\` for a frame, or quote the name.`, this.range(t)), fx;
		}
		if ((e === H.Identifier ? i8 : a8)[n] !== 1) {
			let n = [
				H.MetadataStart,
				H.StereotypeStart,
				H.ClassSeparator
			], r = e === H.Identifier ? [
				H.LParen,
				H.LBracket,
				...n
			] : n;
			throw this.unexpected({
				from: t,
				at: t + 1,
				want: [
					...r,
					...G,
					...Cb
				]
			}), fx;
		}
		return this.entityStatement();
	}
	actorStatement() {
		let e = this.range(this.i++).start, t = this.commaList(() => this.item(!1));
		t.length === 1 && this.tested(o5);
		let n = t.length === 1 && n8[this.kind()] === 1 ? this.relationTail() : void 0, r = {
			start: e,
			end: this.end()
		}, i = t.length > 1 && wb[this.kind()] === 1;
		this.lineEnd(n || t.length > 1 ? [H.Comma] : [H.Comma, ...G], i ? `a list of actors takes no relation; write the relation on its own line` : void 0);
		let a = t.map((e) => this.declare(e, `actor`)), [o] = t, [s] = a;
		return !n || !o || !s ? (this.st.statement(`actor`, r), a) : [this.relation({
			range: r,
			source: o,
			sourceNode: s,
			tail: n,
			sourceDeclares: !0,
			statement: `actor`
		})];
	}
	entityStatement() {
		let e = this.item(!0);
		this.tested(o5);
		let t = n8[this.kind()] === 1 ? this.relationTail() : void 0, n = {
			start: e.span.start,
			end: this.end()
		};
		if (this.lineEnd(t ? [] : G), !t) return e.shape ??= `ellipse`, this.st.statement(`usecase`, n), this.declare(e, `usecase`);
		let r = e.explicit ? this.declare(e, `usecase`) : this.mention(e);
		return this.relation({
			range: n,
			source: e,
			sourceNode: r,
			tail: t,
			sourceDeclares: !1,
			statement: `relation`
		});
	}
	relation(e) {
		let { range: t, source: n, tail: r } = e, i = r.target, a = i.explicit ? this.declare(i, `usecase`) : this.mention(i), o = (e, t) => ({
			id: e.id,
			label: e.label,
			range: e.range,
			generated: e.generated,
			declaration: t,
			classes: e.classes.length > 0
		}), s;
		r.edgeId ? (s = this.bump(`rel:${eb(r.edgeId.id)}`), this.occurrences.push({
			id: r.edgeId.id,
			range: r.edgeId.range
		})) : s = this.bump(`rel:${eb(n.id)}->${eb(i.id)}`);
		let c = {
			astId: s,
			source: o(n, e.sourceDeclares || n.explicit),
			target: o(i, i.explicit),
			range: r.range,
			type: r.arrow.type,
			arrowType: r.arrow.arrowType,
			minlen: r.arrow.minlen
		};
		r.edgeId && (c.explicitId = r.edgeId), r.arrow.label && (c.label = r.arrow.label), this.builder.addRelationship(c);
		let l = {
			id: s,
			type: `Relation`,
			range: t,
			source: n.id,
			target: i.id,
			arrowRange: r.arrow.range,
			children: [e.sourceNode, a]
		};
		return r.edgeId && (l.edgeId = r.edgeId.id, l.edgeIdRange = r.edgeId.range), r.arrow.labelRange && r.arrow.type === `association` && (l.labelRange = r.arrow.labelRange), this.st.statement(e.statement, t), l;
	}
	bump(e) {
		let t = (this.relationIds.get(e) ?? 0) + 1;
		return this.relationIds.set(e, t), t === 1 ? e : `${e}@${t}`;
	}
	declare(e, t, n) {
		let r = {
			id: e.id,
			kind: t,
			label: e.label,
			range: e.range,
			generated: e.generated,
			classes: e.classes
		};
		n && (r.parent = n), t === `usecase` && e.shape && (r.shape = e.shape), e.metadata && (r.metadata = e.metadata), e.stereotype !== void 0 && (r.stereotype = e.stereotype), this.builder.addElement(r);
		let i = this.elementNode(e, !0);
		return this.mentions.push({
			node: i,
			kind: t
		}), i;
	}
	mention(e) {
		let t = this.elementNode(e, !1);
		return this.mentions.push({ node: t }), t;
	}
	elementNode(e, t) {
		this.occurrences.push({
			id: e.id,
			range: e.written
		});
		let n = {
			id: ``,
			type: `Element`,
			range: e.span,
			name: e.id,
			nameRange: e.range,
			kind: `usecase`,
			declares: t
		};
		return e.labelRange && (n.labelRange = e.labelRange), n;
	}
	boundary() {
		let e = this.range(this.i++), t = this.statement(() => this.boundaryHeader()), n = t?.name;
		n && (this.builder.addBoundary({
			id: n.id,
			label: n.label,
			range: n.range,
			generated: n.generated,
			classes: t.classes
		}), this.occurrences.push({
			id: n.id,
			range: n.written
		}));
		let r = this.st.beginStatement(`boundary`, e.start), i = {
			id: ``,
			type: `Boundary`,
			range: {
				start: e.start,
				end: e.end
			},
			name: n?.id ?? ``,
			nameRange: n?.range ?? e,
			children: []
		};
		n && this.mentions.push({
			node: i,
			kind: `boundary`
		});
		let a = this.boundaryBody(n && {
			id: n.id,
			range: n.range
		}, e);
		return i.children = a.members, a.end && (i.endRange = a.end), i.range.end = a.end?.end ?? this.lastEnd(), this.st.endStatement(r, i.range.end), n && t.metadata && this.builder.addMetadata(n.id, n.range, t.metadata), i;
	}
	boundaryHeader() {
		let e = this.name(!0);
		this.tested(s5);
		let t = this.kind() === H.MetadataStart ? this.metadata() : void 0;
		this.tested(c5);
		let n = this.kind() === H.ClassSeparator ? this.classSuffix() : [], r = this.kind() === H.StereotypeStart || this.kind() === H.MetadataStart && n.length > 0;
		return this.lineEnd(t ? [H.ClassSeparator] : [H.MetadataStart, H.ClassSeparator], r ? "a `systemBoundary` takes `@{ … }` and then `:::`, and no stereotype" : void 0), t ? {
			name: e,
			metadata: t,
			classes: n
		} : {
			name: e,
			classes: n
		};
	}
	boundaryBody(e, t) {
		let n = [], r = [t];
		for (;;) {
			this.tested(ax);
			let i = this.kind();
			if (i === D.Newline || i === D.Comment) {
				this.i++;
				continue;
			}
			if (i === D.EOF) return this.unclosedBoundary(t), { members: n };
			if (i === H.End) {
				let e = this.range(this.i++);
				if (r.pop(), this.statement(() => this.lineEnd()), r.length === 0) return {
					members: n,
					end: e
				};
				continue;
			}
			i === H.SystemBoundary && r.push(this.range());
			let a = r.length > 1 ? void 0 : e;
			n.push(...this.statement(() => this.boundaryLine(i, a)) ?? []);
		}
	}
	boundaryLine(e, t) {
		let n = "a relation goes outside the `systemBoundary`", r;
		if (e === H.Actor) {
			let e = this.range(this.i++).start, r = this.commaList(() => this.item(!1)), i = {
				start: e,
				end: this.end()
			};
			return this.lineEnd([H.Comma], wb[this.kind()] === 1 ? n : void 0), this.st.statement(`actor`, i), r.map((e) => this.declare(e, `actor`, t));
		}
		if (xb[e] === 1) {
			let e = this.item(!0);
			return this.lineEnd([], n8[this.kind()] === 1 ? n : void 0), e.shape ??= `ellipse`, this.st.statement(`usecase`, e.span), [this.declare(e, `usecase`, t)];
		}
		e === H.SystemBoundary ? r = "a `systemBoundary` cannot hold another one" : b8[e] === 1 && (r = "a `systemBoundary` holds only actors and use cases"), this.fail(S8, r);
	}
	lastEnd() {
		let e = this.i - 1;
		for (; e > 0 && this.kind(e) === D.Newline;) e--;
		return this.range(e).end;
	}
	unclosedBoundary(e) {
		this.st.diagnostics.error(vi, "Unclosed `systemBoundary`: the `systemBoundary` has no `end`. Add a line with `end` after its elements.", this.range(), {
			expected: ["`end`"],
			related: [{
				message: "the `systemBoundary`",
				range: e
			}]
		});
	}
	metadataStatement() {
		let e = this.i++, t = {
			id: this.raw(e),
			range: this.range(e)
		};
		if (this.kind(e) !== H.Identifier) {
			let n = this.quotedLabel(e);
			t = {
				id: E6(n.label.raw),
				range: n.range
			};
		}
		let n = this.range(e), r = this.metadata(), i = {
			start: this.range(e).start,
			end: this.end()
		};
		return this.lineEnd(), this.builder.addMetadata(t.id, t.range, r), this.occurrences.push({
			id: t.id,
			range: n
		}), this.simple(`Metadata`, i, [t.id]);
	}
	note() {
		let e = this.range(this.i++).start;
		this.expect(H.For, "write `note for Id \"text\"`");
		let t = this.expect(H.Identifier), n = this.nodeLabel(D.Newline), r = {
			start: e,
			end: this.end()
		};
		this.lineEnd();
		let i = this.raw(t), a = `note:${++this.notes}`;
		return this.builder.addNote(a, i, this.range(t), n.label), this.occurrences.push({
			id: i,
			range: this.range(t)
		}), this.st.statement(`note`, r), {
			id: a,
			type: `Note`,
			range: r,
			target: i,
			targetRange: this.range(t)
		};
	}
	json() {
		let e = this.i++, t = this.raw(e), n = /^json[\t ]+(\w+)/.exec(t), r = n?.[1] ?? ``, i = this.range(e).start + (n ? n[0].length - r.length : 0), a = {
			start: i,
			end: i + r.length
		}, o = this.expect(H.JsonObjectLiteral);
		this.tested(c5);
		let s = this.kind() === H.ClassSeparator ? this.classSuffix() : [], c = {
			start: this.range(e).start,
			end: this.end()
		};
		this.lineEnd();
		let l = this.range(o), u = v6(this.raw(o));
		if (`offset` in u) {
			let e = this.input.start((this.ats[o] ?? 0) + u.offset);
			this.st.diagnostics.error(pi, `Invalid JSON in \`json ${r}\`: expected ${u.expected}.`, {
				start: e,
				end: Math.min(e + 1, l.end)
			}, { expected: [u.expected] });
		} else this.builder.addJson({
			id: r,
			range: a,
			value: u.value,
			propertyOrder: u.propertyOrder,
			classes: s
		});
		this.occurrences.push({
			id: r,
			range: a
		});
		let d = {
			id: ``,
			type: `Json`,
			range: c,
			name: r,
			nameRange: a,
			bodyRange: l
		};
		return this.mentions.push({
			node: d,
			kind: `json`
		}), this.st.statement(`json`, c), d;
	}
	direction() {
		let e = this.range(this.i++).start, t = this.expectOne(m8, p8, `a direction is upper case`), n = {
			start: e,
			end: this.end()
		};
		return this.lineEnd(), this.builder.setDirection(this.raw(t)), this.simple(`Direction`, n, []);
	}
	classDef() {
		let e = this.range(this.i++).start, t = this.commaList(() => this.raw(this.expect(H.Identifier))), n = this.commaList(() => this.styleValue()), r = {
			start: e,
			end: this.end()
		};
		return this.lineEnd([H.Comma]), this.builder.addClassDef(t, n), {
			...this.simple(`ClassDef`, r, []),
			styleSource: {
				classes: t,
				declarations: n
			}
		};
	}
	classStatement() {
		let e = this.range(this.i++).start, t = () => ({
			id: this.raw(this.expect(H.Identifier)),
			range: this.range(this.i - 1)
		}), n = this.commaList(t), r = this.commaList(t).map((e) => e.id), i = {
			start: e,
			end: this.end()
		};
		this.lineEnd([H.Comma]), this.builder.addClassAssignment(n, r), this.occurrences.push(...n);
		let a = n.map((e) => e.id);
		return {
			...this.simple(`Class`, i, a),
			styleSource: {
				targets: a,
				classes: r
			}
		};
	}
	style() {
		let e = this.range(this.i++).start, t = this.expect(H.Identifier), n = this.commaList(() => this.styleValue()), r = {
			start: e,
			end: this.end()
		};
		this.lineEnd([H.Comma]);
		let i = {
			id: this.raw(t),
			range: this.range(t)
		};
		this.builder.addStyle(i.id, i.range, n), this.occurrences.push(i);
		let a = [i.id];
		return {
			...this.simple(`Style`, r, a),
			styleSource: {
				targets: a,
				declarations: n
			}
		};
	}
	styleValue() {
		let e = this.i, t = "write a style as `fill:#f9f`";
		for (this.kind() === H.MarkerlessSolid ? (this.i++, this.expectOne(tx, _8, t, l5)) : this.expectOne(nx, h8, t, l5), this.expect(H.Colon, t), v8[this.kind()] !== 1 && this.fail([], t, u5); v8[this.kind()] === 1;) this.i++;
		return this.rawSpan(e, this.i - 1).replaceAll(`\\,`, `,`);
	}
	accTitle() {
		let e = this.i++, t = this.raw(e), n = this.range(e);
		return this.lineEnd(), this.builder.setAccTitle(t.slice(t.indexOf(`:`) + 1).trim()), this.simple(`AccTitle`, n, []);
	}
	accDescr() {
		let e = this.i++, t = this.raw(e), n = this.range(e);
		this.lineEnd();
		let r = this.kind(e) === H.AccDescrLine ? t.slice(t.indexOf(`:`) + 1) : t.slice(t.indexOf(`{`) + 1, t.lastIndexOf(`}`));
		return this.builder.setAccDescription(r.trim().replace(/\n\s+/g, `
`)), this.simple(`AccDescr`, n, []);
	}
	simple(e, t, n) {
		let r = e.charAt(0).toLowerCase() + e.slice(1);
		return this.st.statement(r, t), {
			id: this.st.ids.statement(r),
			type: e,
			range: t,
			refs: n
		};
	}
};
const f5 = /^\s*usecase(?:-beta)?(?:\s|$)/, q = Object.freeze({
	shapeStroke: 2,
	boundaryStroke: 1,
	noteStroke: 1.3,
	jsonStroke: 1,
	dash: 3,
	iconFrame: 52,
	iconSize: 42,
	iconCentreY: -2,
	iconRadius: 4,
	businessInset: 2,
	businessStroke: 1
}), J = Object.freeze({
	pointLength: 8,
	pointWidth: 8,
	circleSize: 11,
	circleGap: 1.1,
	crossSize: 9,
	crossGap: 2,
	crossStroke: 2,
	extensionLength: 17,
	extensionWidth: 12,
	extensionStroke: 1
}), p5 = {
	family: `sans-serif`,
	size: 16,
	weight: 400
};
function m5(e) {
	return (t, n) => {
		let r = da(t, n, e.config), { lines: i } = ve(r.text, p5, 1 / 0, e.measurer, r);
		return i.map((e) => {
			let t = e.map((e) => e.text).join(``);
			return n === `markdown` ? t.replace(/\s+/g, ` `).trim() : t;
		}).join(`
`);
	};
}
function h5(e, t, n) {
	let { theme: r } = n, i = (e) => r.color(e), a = e.actors.length + e.useCases.length > 0 ? i(`primaryTextColor`) : void 0, o = t.edges.some((e) => e.kind === `relation` && e.label && e.label.width > 0), s = e.jsonTables.length > 0, c = e.relationships.some((e) => e.type === `generalization`);
	return {
		font: r.font(),
		fontSize: r.length(`fontSize`),
		family: r.value(`fontFamily`),
		rotate: t.config.colorScheme === `rotate`,
		slotOf: tn(r, `slot`),
		...e.actors.length > 0 && { actor: {
			fill: i(`usecaseActorBkg`),
			stroke: i(`usecaseActorBorder`),
			text: a
		} },
		...e.useCases.length > 0 && { usecase: {
			fill: i(`usecaseBkg`),
			stroke: i(`usecaseBorder`),
			text: a
		} },
		...e.boundaries.length > 0 && { boundary: {
			fill: i(`usecaseBoundaryBkg`),
			stroke: i(`usecaseBoundaryBorder`),
			title: i(`titleColor`)
		} },
		...e.notes.length > 0 && { note: {
			fill: i(`noteBkgColor`),
			stroke: i(`noteBorderColor`),
			text: i(`noteTextColor`)
		} },
		...s && { json: {
			fill: i(`mainBkg`),
			stroke: i(`nodeBorder`),
			text: i(`primaryTextColor`)
		} },
		...t.edges.length > 0 && { edges: {
			line: i(`lineColor`),
			include: e.relationships.some((e) => e.type === `include`) ? i(`usecaseIncludeLine`) : i(`lineColor`),
			extend: e.relationships.some((e) => e.type === `extend`) ? i(`usecaseExtendLine`) : i(`lineColor`),
			width: r.length(`strokeWidth`),
			...c && { hollow: i(`mainBkg`) }
		} },
		...o && { edgeLabel: {
			fill: i(`usecaseEdgeLabelBackground`),
			stroke: `none`,
			text: i(`usecaseEdgeLabelColor`)
		} },
		...t.title && { title: i(`textColor`) }
	};
}
function g5(e, t) {
	if (e === void 0) throw Error(`usecase renderer: no paints for a ${t}`);
	return e;
}
function _5(e) {
	let t = /* @__PURE__ */ new Map();
	return (n) => {
		let r = `${n.family}|${n.size}|${n.weight}`, i = t.get(r);
		if (i) return i;
		let a = [`font-size:${n.size}px`];
		n.family !== e.family && a.push(`font-family:${n.family}`), n.weight !== ci.normal && a.push(`font-weight:${n.weight}`);
		let o = me(a).text;
		return i = {
			"font-size": n.size,
			"font-family": o[`font-family`],
			"font-weight": o[`font-weight`]
		}, t.set(r, i), i;
	};
}
function v5({ w: e, layout: t, paint: n, fontOf: r, speak: i }, a, o) {
	let s = t.groups.get(a.id);
	if (!s) return;
	let c = a.boundary, l = g5(n.boundary, `boundary`), u = n.slotOf(o);
	e.open(`g`, {
		class: `cluster usecase-system-boundary usecase-system-boundary-${c.type} default system-boundary system-boundary-${c.type}${ut(c.classes)}`,
		"data-id": c.id,
		"data-ast": c.astId,
		"data-color-id": u?.id,
		role: `img`,
		"aria-label": function(e, t) {
			let n = t.boundary;
			return `${n.type} system boundary ${e(n.label, n.labelType)}`;
		}(i, a)
	});
	let d = {
		fill: u?.fill ?? l.fill,
		stroke: u?.stroke ?? l.stroke,
		"stroke-width": q.boundaryStroke,
		...a.style.shape
	}, f = s.x - s.width / 2, p = s.y - s.height / 2, m = a.tab, h = m ? m.height : 0;
	e.outline(`group`, `rect`, {
		class: `boundary-body label-container`,
		"data-id": c.id,
		x: f,
		y: p + h,
		width: s.width,
		height: s.height - h,
		...d
	}), m && e.outline(`group`, `rect`, {
		class: `boundary-tab system-boundary-package-tab label-container`,
		"data-id": c.id,
		x: f,
		y: p,
		width: Math.min(s.width, m.width),
		height: m.height,
		...d
	});
	let g = m ? {
		x: f + Math.min(s.width, m.width) / 2,
		y: p + m.height / 2
	} : s.title;
	e.open(`g`, { class: `cluster-label system-boundary-title` }), e.label(a.label, g.x, g.y, {
		"data-id": c.id,
		fill: l.title,
		...r(a.font),
		...a.style.text
	}), e.close(), e.close();
}
function y5(e) {
	switch (e) {
		case `point`: return J.pointLength - 1;
		case `circle`: return J.circleGap + J.circleSize / 2;
		case `cross`: return J.crossGap + J.crossSize / 2;
		case `extension`: return J.extensionLength;
		case `none`: return 0;
	}
}
function b5(e, t, n, r) {
	if (t === `none`) return;
	let { x: i, y: a, dx: o, dy: s } = n, c = -s, l = o, u = (e, t) => [i - o * e + c * t, a - s * e + l * t], d = {
		class: `marker ${t}`,
		opacity: r.opacity
	};
	if (t === `point` || t === `extension`) {
		let n = t === `point`, i = n ? J.pointLength : J.extensionLength, a = (n ? J.pointWidth : J.extensionWidth) / 2, o = e.path().moveTo(...u(0, 0)).lineTo(...u(i, a)).lineTo(...u(i, -a)).close().done();
		e.leaf(`path`, n ? {
			...d,
			d: o,
			fill: r.line,
			stroke: `none`
		} : {
			...d,
			d: o,
			fill: r.hollow ?? r.line,
			stroke: r.line,
			"stroke-width": J.extensionStroke,
			"stroke-linejoin": `miter`
		});
		return;
	}
	if (t === `circle`) {
		let t = J.circleSize / 2, [n, i] = u(J.circleGap + t, 0), a = e.path().moveTo(n - t, i).arcTo(t, t, 0, !1, !0, n + t, i).arcTo(t, t, 0, !1, !0, n - t, i).close().done();
		e.leaf(`path`, {
			...d,
			d: a,
			fill: r.line,
			stroke: `none`
		});
		return;
	}
	let f = J.crossSize / 2, p = J.crossGap + f, m = e.path().moveTo(...u(p - f, f)).lineTo(...u(p + f, -f)).moveTo(...u(p - f, -f)).lineTo(...u(p + f, f)).done();
	e.leaf(`path`, {
		...d,
		d: m,
		fill: `none`,
		stroke: r.line,
		"stroke-width": J.crossStroke
	});
}
function x5(e) {
	let { w: t, p: n, paint: r } = e;
	if (n.edges.length !== 0) {
		t.open(`g`, {
			class: `edgePaths`,
			fill: `none`,
			stroke: g5(r.edges, `edge`).line,
			"stroke-width": g5(r.edges, `edge`).width
		});
		for (let t of n.edges) T5(e, t);
		t.close();
	}
}
function S5(e) {
	if (e.kind === `note`) return `relationship relationship-note`;
	let t = e.relationship, n = t.animate || t.animation ? ` edge-animation-${t.animation ?? `fast`}` : ``;
	return `relationship relationship-${t.type}${ut(t.classes)}${n}`;
}
function C5(e, t) {
	let n = g5(e.paint.edges, `edge`);
	if (t.type === `include`) return n.include;
	if (t.type === `extend`) return n.extend;
}
function w5(e, t) {
	if (t.kind === `note`) return { "aria-hidden": `true` };
	let n = t.relationship, r = e.spokenOf.get(n.source) ?? n.source, i = e.spokenOf.get(n.target) ?? n.target;
	return {
		stroke: C5(e, n),
		"stroke-linecap": n.animate || n.animation ? `round` : void 0,
		role: `img`,
		"aria-label": function(e, t, n, r) {
			let i = t.relationship;
			return `${i.type === `association` && i.label && t.label ? `association ${e(i.label, i.labelType ?? `text`)}` : i.type} from ${n} to ${r}`;
		}(e.speak, t, r, i)
	};
}
function T5(e, t) {
	let { w: n, layout: r } = e, i = g5(e.paint.edges, `edge`), a = r.edges.get(t.id);
	if (n.open(`g`, {
		class: S5(t),
		"data-id": t.kind === `relation` ? t.relationship.id : ta(t.note.id),
		"data-ast": t.kind === `relation` ? t.relationship.astId : void 0
	}), a && a.points.length > 1) {
		let r = t.markers, o = rn(n, a.points, a.curve ?? (t.source === t.target ? `rounded` : e.p.curve), y5(r.start), y5(r.end), a.radius), s = t.kind === `relation` && ct(n, t.relationship);
		n.outline(`edge`, `path`, {
			d: o.d,
			"stroke-dasharray": t.dotted ? e7 : void 0,
			...w5(e, t),
			...t.style.shape,
			...s && {
				"stroke-dasharray": `9,5`,
				"stroke-dashoffset": void 0
			},
			fill: `none`
		});
		let c = {
			line: E5(e, t),
			hollow: i.hollow,
			opacity: t.style.shape.opacity
		};
		b5(n, r.start, {
			x: o.sx,
			y: o.sy,
			dx: o.sdx,
			dy: o.sdy
		}, c), b5(n, r.end, {
			x: o.ex,
			y: o.ey,
			dx: o.edx,
			dy: o.edy
		}, c);
	}
	n.close();
}
function E5(e, t) {
	return t.style.shape.stroke ?? (t.kind === `relation` ? C5(e, t.relationship) : void 0) ?? g5(e.paint.edges, `edge`).line;
}
const e7 = String(q.dash);
function t7(e) {
	let { w: t, p: n, paint: r } = e;
	if (r.edgeLabel) {
		t.open(`g`, { class: `edgeLabels` });
		for (let t of n.edges) t.kind === `relation` && n7(e, t);
		t.close();
	}
}
function n7(e, t) {
	let { w: n, layout: r, paint: i, fontOf: a, ctx: o } = e, s = r.edges.get(t.id)?.label, c = t.label;
	if (!s || !c || c.width === 0) return;
	let l = g5(i.edgeLabel, `edge label`), u = t.relationship;
	gt(n, c, s, u.id, {
		fill: l.fill,
		stroke: E5(e, t),
		text: {
			class: `relationship-label`,
			"data-id": u.id,
			fill: l.text,
			...a(t.font),
			...t.style.text
		},
		patch: (o.units ?? ye).builder.labelPatch
	});
}
function r7({ w: e, ctx: t }, n, r, i) {
	let a = q.iconFrame / 2;
	e.outline(`node`, `rect`, {
		class: `usecase-actor-icon-frame`,
		x: -a,
		y: q.iconCentreY - a,
		width: q.iconFrame,
		height: q.iconFrame,
		rx: q.iconRadius,
		ry: q.iconRadius,
		...r
	});
	let o = t.icon?.(n, q.iconSize, {
		paint: i,
		pending: !0,
		fallbackPrefix: `fa`
	});
	if (o === `pending`) return !1;
	if (!o) return o === void 0;
	let s = q.iconSize;
	return e.open(`g`, {
		class: `usecase-actor-icon-symbol`,
		"aria-hidden": `true`,
		transform: E(-s / 2, q.iconCentreY - s / 2)
	}), fe(e, o), e.close(), !1;
}
function i7(e, t) {
	if (t.length === 0) return;
	let { ctx: n } = e, r = t.map((e) => JSON.stringify(e)).join(`, `), i = {
		code: `ICON_NOT_RENDERED`,
		message: n.icon ? `Icons not rendered: ${r}. No icons extension has a glyph for these usecase icon actors, which draw their frame alone.` : `Icons are not rendered without an icons extension: usecase icon actors draw their frame alone.`
	};
	n.inline ? n.inline.warn(i) : n.warn(i);
}
const a7 = [
	[
		`M`,
		0,
		-12
	],
	[
		`C`,
		6.627,
		-12,
		12,
		-17.373,
		12,
		-24
	],
	[
		`C`,
		12,
		-30.627,
		6.627,
		-36,
		0,
		-36
	],
	[
		`C`,
		-6.627,
		-36,
		-12,
		-30.627,
		-12,
		-24
	],
	[
		`C`,
		-12,
		-17.373,
		-6.627,
		-12,
		0,
		-12
	],
	[`Z`],
	[
		`M`,
		0,
		-12
	],
	[
		`L`,
		0,
		8
	],
	[
		`M`,
		-17,
		-5
	],
	[
		`L`,
		17,
		-5
	],
	[
		`M`,
		0,
		8
	],
	[
		`L`,
		-15,
		28
	],
	[
		`M`,
		0,
		8
	],
	[
		`L`,
		15,
		28
	]
], o7 = [
	[
		`M`,
		-22,
		-10
	],
	[
		`L`,
		22,
		-10
	],
	[
		`L`,
		22,
		0
	],
	[
		`L`,
		6,
		0
	],
	[
		`L`,
		22,
		17
	],
	[
		`L`,
		13,
		28
	],
	[
		`L`,
		0,
		13
	],
	[
		`L`,
		-13,
		28
	],
	[
		`L`,
		-22,
		17
	],
	[
		`L`,
		-6,
		0
	],
	[
		`L`,
		-22,
		0
	],
	[`Z`]
], s7 = Object.freeze({
	cy: -23,
	r: 9
}), c7 = [
	[
		`M`,
		0,
		-34
	],
	[
		`C`,
		7.18,
		-34,
		13,
		-28.18,
		13,
		-21
	],
	[
		`C`,
		13,
		-13.82,
		7.18,
		-8,
		0,
		-8
	],
	[
		`C`,
		-7.18,
		-8,
		-13,
		-13.82,
		-13,
		-21
	],
	[
		`C`,
		-13,
		-28.18,
		-7.18,
		-34,
		0,
		-34
	],
	[`Z`],
	[
		`M`,
		-24,
		25
	],
	[
		`C`,
		-24,
		7,
		-14,
		-3,
		0,
		-3
	],
	[
		`C`,
		14,
		-3,
		24,
		7,
		24,
		25
	],
	[
		`C`,
		24,
		28,
		21,
		30,
		18,
		30
	],
	[
		`L`,
		-18,
		30
	],
	[
		`C`,
		-21,
		30,
		-24,
		28,
		-24,
		25
	],
	[`Z`]
];
function l7(e, t) {
	for (let [n, ...r] of t) n === `M` ? e.moveTo(r[0], r[1]) : n === `L` ? e.lineTo(r[0], r[1]) : n === `C` ? e.curveTo(r[0], r[1], r[2], r[3], r[4], r[5]) : e.close();
	return e.done();
}
const u7 = Math.PI / 3, d7 = .6;
function f7(e, t) {
	let n = t * d7, r = t * Math.sqrt(1 - d7 ** 2), i = Math.cos(u7), a = -Math.sin(u7), o = n * -a, s = e + n * i;
	return [
		o - r * i,
		s - r * a,
		o + r * i,
		s + r * a
	];
}
const p7 = {
	normal: f7(-24, 12),
	hollow: f7(s7.cy, s7.r),
	awesome: f7(-21, 13),
	icon: [
		12,
		-8,
		26,
		-26
	]
}, m7 = {
	normal: `usecase-actor-shape usecase-actor-normal`,
	hollow: `usecase-actor-hollow`,
	awesome: `usecase-actor-awesome`,
	icon: `usecase-actor-icon`
};
function h7(e) {
	let { w: t, p: n } = e;
	if (n.nodes.size === 0) return;
	t.open(`g`, { class: `nodes` });
	let r = 0, i = [];
	for (let t of n.nodes.values()) switch (t.kind) {
		case `actor`:
			b7(e, t, e.paint.slotOf(r++)) && i.push(t.actor.icon);
			break;
		case `usecase`:
			w7(e, t, e.paint.slotOf(r++));
			break;
		case `note`:
			E7(e, t);
			break;
		case `json`: e9(e, t);
	}
	t.close(), i7(e, i);
}
function g7(e, t, n, r) {
	let i = e.paint.rotate ? n : void 0;
	return {
		fill: i?.fill ?? t.fill,
		stroke: i?.stroke ?? t.stroke,
		"stroke-width": q.shapeStroke,
		...r
	};
}
function _7(e, t, n, r, i) {
	return {
		class: n,
		"data-id": r,
		fill: i,
		...e.fontOf(t.font),
		...t.style.text
	};
}
function v7(e, t) {
	let n = e.layout.nodes.get(t.layoutId);
	if (n) return e.w.open(`g`, {
		class: t.classes,
		"data-id": t.id,
		"data-ast": t.ast,
		"data-color-id": t.slot?.id,
		role: `img`,
		"aria-label": t.name,
		transform: E(n.x, n.y)
	}), n;
}
const y7 = (e) => `node default usecase-actor usecase-actor-${e.type}${e.business ? ` usecase-business` : ``}${ut(e.classes)}`;
function b7(e, t, n) {
	let { w: r, paint: i } = e, a = t.actor, o = v7(e, {
		layoutId: t.id,
		classes: y7(a),
		id: a.id,
		ast: a.astId,
		name: function(e, t) {
			let n = t.actor, r = n.type === `normal` ? `` : `${n.type} `, i = n.business ? `business ` : ``, a = n.stereotype === void 0 ? `` : `, stereotype ${n.stereotype}`;
			return `${i}${r}actor ${e(n.label, n.labelType)}${a}`;
		}(e.speak, t),
		slot: n
	});
	if (!o) return !1;
	let s = g5(i.actor, `actor`), c = g7(e, s, n, t.style.shape), l = -o.height / 2;
	r.open(`g`, {
		class: `usecase-actor-glyph ${m7[a.type]}`,
		"data-id": a.id,
		transform: E(0, l + t.glyphTop + li.actor.glyphHeight / 2)
	});
	let u = S7(e, a, c, s.text);
	if (a.business) {
		let [e, t, n, i] = p7[a.type];
		r.leaf(`path`, {
			class: `usecase-business-marker usecase-actor-business-marker`,
			d: r.path().moveTo(e, t).lineTo(n, i).done(),
			fill: `none`,
			stroke: c.stroke,
			"stroke-width": c[`stroke-width`]
		});
	}
	r.close();
	let d = s.text;
	return t.stereotype && x7(e, t.stereotype, l + t.stereotypeTop, _7(e, t, `usecase-stereotype`, a.id, d)), x7(e, t.label, l + t.labelTop, _7(e, t, `actor-label usecase-actor-label`, a.id, d)), r.close(), u;
}
function x7(e, t, n, r) {
	e.w.label(t, 0, n + t.height / 2, r);
}
function S7(e, t, n, r) {
	let { w: i } = e;
	switch (t.type) {
		case `normal`: return i.outline(`node`, `path`, {
			class: `usecase-actor-stick`,
			d: l7(i.path(), a7),
			...n
		}), !1;
		case `hollow`: return i.outline(`node`, `circle`, {
			class: `usecase-actor-hollow-head`,
			cx: 0,
			cy: s7.cy,
			r: s7.r,
			...n,
			fill: `none`
		}), i.outline(`node`, `path`, {
			class: `usecase-actor-hollow-body`,
			d: l7(i.path(), o7),
			...n,
			fill: `none`
		}), !1;
		case `awesome`: return i.outline(`node`, `path`, {
			class: `usecase-actor-awesome-silhouette`,
			d: l7(i.path(), c7),
			...n
		}), !1;
		case `icon`: return r7(e, t.icon ?? ``, n, r);
	}
}
const C7 = (e) => {
	let t = e.useCase;
	return `node default usecase-element usecase-${t.shape}${t.business ? ` usecase-business` : ``}${ut(t.classes)}`;
};
function w7(e, t, n) {
	let { w: r, paint: i } = e, a = t.useCase, o = v7(e, {
		layoutId: t.id,
		classes: C7(t),
		id: a.id,
		ast: a.astId,
		name: function(e, t) {
			let n = t.useCase, r = n.stereotype === void 0 ? `` : `, stereotype ${n.stereotype}`;
			return `${n.business ? `business ` : ``}use case ${e(n.label, n.labelType)}${r}`;
		}(e.speak, t),
		slot: n
	});
	if (!o) return;
	let s = g5(i.usecase, `use case`), c = g7(e, s, n, t.style.shape), l = t.shape === `ellipse` && a.business, u = o.width / 2, d = o.height / 2;
	t.shape === `ellipse` ? r.outline(`node`, `ellipse`, {
		class: l ? `basic label-container usecase-business-ellipse` : `basic label-container`,
		cx: 0,
		cy: 0,
		rx: u,
		ry: d,
		...c
	}) : r.outline(`node`, `rect`, {
		class: `basic label-container`,
		x: -u,
		y: -d,
		width: o.width,
		height: o.height,
		...c
	}), l && T7(e, t, u, d, c);
	let f = s.text, p = -t.block.height / 2;
	t.stereotype && x7(e, t.stereotype, p, _7(e, t, `usecase-stereotype`, a.id, f));
	let m = p + (t.stereotype ? t.stereotype.height + t.stereotypeGap : 0);
	x7(e, t.label, m, _7(e, t, `usecase-label`, a.id, f)), r.close();
}
function T7(e, t, n, r, i) {
	let a = q.businessInset, o = t.block.width / 2 + a, s = n - a, c = (e) => r * Math.sqrt(Math.max(0, 1 - (e / n) ** 2));
	e.w.leaf(`path`, {
		class: `usecase-business-marker`,
		d: e.w.path().moveTo(o, c(o)).lineTo(s, -c(s)).done(),
		fill: `none`,
		stroke: i.stroke,
		"stroke-width": t.style.shape[`stroke-width`] ?? q.businessStroke,
		opacity: i.opacity
	});
}
function E7(e, t) {
	let { w: n, paint: r } = e, i = t.note, a = e.spokenOf.get(i.target) ?? i.target, o = v7(e, {
		layoutId: t.id,
		classes: `node default usecase-note`,
		id: i.id,
		ast: i.astId,
		name: function(e, t, n) {
			return `Note for ${n}: ${e(t.note.label, t.note.labelType)}`;
		}(e.speak, t, a)
	});
	if (!o) return;
	let s = g5(r.note, `note`);
	n.outline(`node`, `rect`, {
		class: `basic label-container outer-path`,
		x: -o.width / 2,
		y: -o.height / 2,
		width: o.width,
		height: o.height,
		fill: s.fill,
		stroke: s.stroke,
		"stroke-width": q.noteStroke,
		...t.style.shape
	}), n.label(t.label, 0, 0, _7(e, t, `noteLabel`, i.id, s.text)), n.close();
}
function e9(e, t) {
	let { w: n, paint: r } = e, i = t.table, a = v7(e, {
		layoutId: t.id,
		classes: `node default usecase-json-table${ut(i.classes)}`,
		id: i.id,
		ast: i.astId,
		name: function(e) {
			let t = e.table.rows.map((e) => `${e.accessibleKey}: ${e.value}`).join(`; `);
			return t ? `${e.table.id}: ${t}` : e.table.id;
		}(t)
	});
	if (!a) return;
	let o = g5(r.json, `JSON table`), s = {
		fill: o.fill,
		stroke: o.stroke,
		"stroke-width": q.jsonStroke,
		...t.style.shape
	}, c = -a.width / 2, l = -a.height / 2;
	n.outline(`node`, `rect`, {
		class: `label-container usecase-json-border`,
		x: c,
		y: l,
		width: a.width,
		height: a.height,
		...s
	});
	let u = a.width - 2 * t.border, d = c + t.border, f = (n) => _7(e, t, n, i.id, o.text);
	n.open(`g`, { class: `usecase-json-table-grid` }), t9(e, `usecase-json-cell usecase-json-title-cell`, {
		x: d,
		y: l + t.border,
		width: u,
		height: t.titleHeight
	}, s), n.label(t.title, 0, l + t.border + t.titleHeight / 2, f(`usecase-json-title`));
	for (let r of t.rows) {
		let i = l + r.top, a = i + r.height / 2;
		n.open(`g`, { class: `usecase-json-row` }), t9(e, `usecase-json-cell usecase-json-key-cell`, {
			x: d,
			y: i,
			width: t.keyWidth,
			height: r.height
		}, s), t9(e, `usecase-json-cell usecase-json-value-cell`, {
			x: d + t.keyWidth,
			y: i,
			width: t.valueWidth,
			height: r.height
		}, s), n.label(r.key, d + t.keyWidth / 2, a, f(`usecase-json-key`)), n.label(r.value, d + t.keyWidth + t.valueWidth / 2, a, f(`usecase-json-value`)), n.close();
	}
	n.close(), n.close();
}
function t9(e, t, n, r) {
	e.w.outline(`part`, `rect`, {
		class: t,
		...n,
		...r
	});
}
function n9(e, t, n, r) {
	let i = t.usecase ?? ia(e, n), a = h5(e, i, n), o = m5(n), s = {
		w: r,
		model: e,
		layout: t,
		p: i,
		ctx: n,
		paint: a,
		fontOf: _5(a),
		spokenOf: r9(i, o),
		speak: o
	}, { width: c, band: l } = i9(s);
	o9(s, c);
	let u = Math.max(0, (a9(i) - t.width) / 2), d = l > 0 || u > 0;
	d && r.open(`g`, { transform: E(u, l) }), function(e) {
		let { w: t, p: n } = e;
		n.boundaries.length !== 0 && (t.open(`g`, { class: `clusters` }), n.boundaries.forEach((t, n) => v5(e, t, n)), t.close());
	}(s), x5(s), t7(s), h7(s), d && r.close(), r.close();
}
function r9(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e.nodes.values()) r.kind === `actor` ? n.set(r.actor.id, t(r.actor.label, r.actor.labelType)) : r.kind === `usecase` ? n.set(r.useCase.id, t(r.useCase.label, r.useCase.labelType)) : r.kind === `json` && n.set(r.table.id, r.table.id);
	return n;
}
function i9({ w: e, layout: t, p: n, ctx: r, paint: i, model: a }) {
	let o = n.config.diagramPadding, s = n.title ? n.title.height + o : 0, c = Math.max(1, Math.ceil(Math.max(t.width, a9(n)))), l = Math.max(1, Math.ceil(t.height + s)), u = n.config.useMaxWidth;
	return en(e, r, {
		name: `usecase`,
		viewBox: [
			0,
			0,
			c,
			l
		],
		maxWidth: u,
		title: a.accTitle,
		desc: a.accDescr,
		attrs: {
			"font-family": i.font,
			"font-size": i.fontSize
		}
	}), {
		width: c,
		band: s
	};
}
const a9 = (e) => e.title ? e.title.width + 2 * e.config.diagramPadding : 0;
function o9({ w: e, p: t, paint: n }, r) {
	let i = t.title;
	i && e.label(i, r / 2, t.config.diagramPadding + i.height / 2, {
		class: `usecaseDiagramTitleText`,
		"data-id": `title`,
		fill: n.title
	});
}
const s9 = {
	id: `usecase`,
	formats: [`svg`, `ascii`],
	layoutKind: `graph`,
	configDefaults: ua,
	detector: (e) => function(e) {
		return f5.test(e);
	}(e),
	parse: (e, t) => {
		let { maxNodes: n, maxEdges: r } = t.limits ?? ae(t.config);
		return a5(e, {
			preprocessed: t.preprocessed,
			maxNodes: n,
			maxEdges: r
		});
	},
	labels: function(e) {
		return [.../* @__PURE__ */ new Set([...o6(e), ...o6(e, si)])];
	},
	icons: function(e) {
		let t = [];
		for (let n of e.actors) n.type === `icon` && n.icon && t.push({
			name: n.icon,
			fallbackPrefix: `fa`
		});
		return t;
	},
	layout: (e, t) => ea(e, t),
	render: (e, t, n, r) => n9(e, t, n, r),
	theme: {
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
		}(`usecaseActorBkg uab color - usecaseActorBorder uar color - usecaseBkg ucb color - usecaseBorder ucr color - usecaseBoundaryBkg ubb color - usecaseBoundaryBorder ubr color - usecaseIncludeLine uil color - usecaseExtendLine uel color - usecaseEdgeLabelBackground ueb color - usecaseEdgeLabelColor uec color -`),
		rules: { light: {
			usecaseActorBkg: `slot(bkgColorArray, 5, actorBkg)`,
			usecaseActorBorder: `slot(borderColorArray, 5, actorBorder)`,
			usecaseBkg: `slot(bkgColorArray, 1, mainBkg)`,
			usecaseBorder: `slot(borderColorArray, 1, nodeBorder)`,
			usecaseBoundaryBkg: `clusterBkg`,
			usecaseBoundaryBorder: `clusterBorder`,
			usecaseIncludeLine: `slot(borderColorArray, 10, lineColor)`,
			usecaseExtendLine: `slot(borderColorArray, 2, lineColor)`,
			usecaseEdgeLabelBackground: `edgeLabelBackground`,
			usecaseEdgeLabelColor: `contrast(usecaseEdgeLabelBackground, textColor, contrast(usecaseEdgeLabelBackground, #000000, #ffffff))`
		} }
	}
};
var c9 = e({
	default: () => s9,
	usecase: () => s9
});
const l9 = (e) => _(e) || g(e) || e === 45 || e === 95, u9 = (e) => _(e) || g(e) || e === 95 || e === 36 || e === 46 || e === 91 || e === 93;
function d9(e, t) {
	let n = S(e, t), r = t + 1;
	for (; r < n;) {
		let t = e.charCodeAt(r);
		if (t === 34) return r + 1;
		r += t === 92 ? 2 : 1;
	}
	return n;
}
function f9(e, t) {
	let n = t;
	for (; n < e.length;) {
		let t = e.charCodeAt(n);
		if (t === 34) n = d9(e, n);
		else if (u9(t)) n++;
		else break;
	}
	return n > t && e.charCodeAt(n) === 64 && e.charCodeAt(n + 1) === 123 ? n : -1;
}
const p9 = (e) => e === `direction` || e === `classDef` || e === `class` || e === `style`;
function m9(e, t) {
	if (t === e.length || C(e, t) > 0 || e.startsWith(`%%`, t)) return !0;
	if (!h(e.charCodeAt(t))) return !1;
	let n = e.charCodeAt(T(e, t, h));
	return n !== 58 && n !== 35;
}
const Y = {
	Header: 16,
	LBrace: 17,
	RBrace: 18,
	LBracket: 19,
	RBracket: 20,
	Colon: 21,
	Comma: 22,
	String: 23,
	Number: 24,
	True: 25,
	False: 26,
	Null: 27,
	Direction: 28,
	DirectionValue: 29,
	ClassDef: 30,
	Class: 31,
	Style: 32,
	ClassNames: 33,
	Paths: 34,
	Path: 35,
	ClassName: 36,
	Styles: 37,
	FoldPath: 38,
	FoldData: 39,
	AccTitle: 40,
	AccDescr: 41
}, h9 = k(D.Comment, D.Directive, D.Space), X = {
	Header: Y.Header,
	LBrace: Y.LBrace,
	RBrace: Y.RBrace,
	LBracket: Y.LBracket,
	RBracket: Y.RBracket,
	Colon: Y.Colon,
	Comma: Y.Comma,
	String: Y.String,
	Number: Y.Number,
	True: Y.True,
	False: Y.False,
	Null: Y.Null,
	Direction: Y.Direction,
	DirectionValue: Y.DirectionValue,
	ClassDef: Y.ClassDef,
	Class: Y.Class,
	Style: Y.Style,
	ClassNames: Y.ClassNames,
	Paths: Y.Paths,
	Path: Y.Path,
	ClassName: Y.ClassName,
	Styles: Y.Styles,
	FoldPath: Y.FoldPath,
	FoldData: Y.FoldData,
	AccTitle: Y.AccTitle,
	AccDescr: Y.AccDescr,
	DocMarker: 42,
	YamlComment: 43,
	SeqDash: 44,
	YamlKey: 45,
	BlockHeader: 46,
	Anchor: 47,
	Alias: 48,
	PlainScalar: 49
}, g9 = k(D.Comment, D.Directive, D.Space, X.YamlComment), _9 = {
	json: Y.Header,
	"json-beta": Y.Header,
	true: Y.True,
	false: Y.False,
	null: Y.Null,
	direction: Y.Direction,
	TB: Y.DirectionValue,
	TD: Y.DirectionValue,
	BT: Y.DirectionValue,
	LR: Y.DirectionValue,
	RL: Y.DirectionValue,
	classDef: Y.ClassDef,
	class: Y.Class,
	style: Y.Style,
	accTitle: Y.AccTitle,
	accDescr: Y.AccDescr
}, v9 = {
	[Y.ClassDef]: `classDef`,
	[Y.Class]: `class`,
	[Y.Style]: `style`
}, y9 = {
	classDef: {
		kind: Y.ClassNames,
		next: `styles`,
		scan: `word`
	},
	class: {
		kind: Y.Paths,
		next: `className`,
		scan: `path`
	},
	style: {
		kind: Y.Path,
		next: `styles`,
		scan: `path`
	},
	className: {
		kind: Y.ClassName,
		scan: `word`
	}
};
function b9(e, t, n) {
	return e === void 0 || n && e === Y.Header ? !1 : t === 0 || T9.has(e);
}
function x9(e, t) {
	let n = C9(e, t);
	for (; n > t && h(e.charCodeAt(n - 1));) n--;
	return n;
}
function S9(e, t, n, r) {
	let i = n;
	for (; i < r && e.charCodeAt(i) !== t;) i++;
	return i;
}
function C9(e, t) {
	let n = S(e, t), r = S9(e, 37, t, n);
	for (; r < n && e.charCodeAt(r + 1) !== 37;) r = S9(e, 37, r + 1, n);
	return r;
}
function w9(e, t, n) {
	let r = T(e, t, h), i = e.charCodeAt(r);
	if (i === 58) return C9(e, r + 1);
	if (i !== 123 || n !== Y.AccDescr) return -1;
	let a = S9(e, 125, r, e.length);
	return a < e.length ? a + 1 : a;
}
const T9 = /* @__PURE__ */ new Set([
	Y.True,
	Y.False,
	Y.Null
]), E9 = {
	"{": Y.LBrace,
	"}": Y.RBrace,
	"[": Y.LBracket,
	"]": Y.RBracket,
	":": Y.Colon,
	",": Y.Comma
}, eS = (e) => e === 32 || e === 9 || e === 10 || e === 13, tS = (e) => g(e) || e === 45 || e === 43 || e === 46 || e === 69 || e === 101, nS = (e) => h(e) || e === 10 || e === 13, rS = (e, t) => T(e, t, (e) => !nS(e));
function iS(e, t) {
	let n = t;
	for (; n < e.length;) {
		let t = e.charCodeAt(n);
		if (nS(t)) break;
		n = t === 34 ? d9(e, n) : n + 1;
	}
	return n;
}
var aS = class {
	src;
	statementOnly;
	kind;
	end = 0;
	depth = 0;
	statement;
	directiveEnd;
	constructor(e, t, n = !1) {
		this.src = e, this.statementOnly = n, this.directiveEnd = new Map(t.map((e) => [e.start, e.end]));
	}
	mode(e = this.depth > 0 ? `body` : `INITIAL`) {
		return this.statement ?? e;
	}
	directiveAt(e) {
		return this.directiveEnd.get(e);
	}
	take(e, t) {
		this.kind = e, this.end = t;
	}
	scan(e) {
		let { src: t } = this, n = t.charCodeAt(e);
		if (this.statement) return this.statementToken(e, n);
		let r = this.depth > 0, i = r ? eS : h;
		i(n) ? this.take(void 0, T(t, e, i)) : (r || !(this.outside(e, n) || this.foldPath(e))) && this.value(e, n);
	}
	foldPath(e) {
		let t = f9(this.src, e);
		return t < 0 ? !1 : (this.statement = `fold`, this.take(Y.FoldPath, t), !0);
	}
	statementToken(e, t) {
		let { src: n } = this, r = C(n, e);
		if (r > 0) return this.statement = void 0, this.take(D.Newline, e + r);
		if (h(t)) return this.take(void 0, T(n, e, h));
		if (t === 37 && n.charCodeAt(e + 1) === 37) return this.take(D.Comment, S(n, e));
		if (this.statement === `direction`) return this.directionToken(e);
		if (this.statement === `fold` || this.statement === `foldEnd`) return this.foldToken(e);
		if (this.statement === `styles`) return this.take(Y.Styles, x9(n, e));
		let i = y9[this.statement ?? `className`];
		this.statement = i.next, this.take(i.kind, i.scan === `path` ? iS(n, e) : rS(n, e));
	}
	directionToken(e) {
		let t = rS(this.src, e), n = _9[this.src.slice(e, t)];
		this.take(n === Y.DirectionValue ? Y.DirectionValue : D.Error, t);
	}
	foldToken(e) {
		let { src: t } = this;
		if (this.statement === `foldEnd`) return this.take(D.Error, rS(t, e));
		this.statement = `foldEnd`;
		let n = S(t, e), r = S9(t, 125, e, n);
		this.take(Y.FoldData, r < n ? r + 1 : n);
	}
	outside(e, t) {
		let { src: n } = this, r = C(n, e);
		if (r > 0) return this.take(D.Newline, e + r), !0;
		if (t !== 37 || n.charCodeAt(e + 1) !== 37) return !1;
		let i = this.directiveEnd.get(e);
		return i === void 0 ? this.take(D.Comment, S(n, e)) : this.take(D.Directive, i), !0;
	}
	value(e, t) {
		let { src: n } = this, r = E9[n.charAt(e)];
		t === 34 ? this.take(Y.String, d9(n, e)) : r === void 0 ? g(t) || t === 45 ? this.take(Y.Number, T(n, e, tS)) : _(t) ? this.word(e) : this.take(D.Error, dt(n, e)) : this.punctuation(r, e);
	}
	punctuation(e, t) {
		this.statementOnly || (e === Y.LBrace || e === Y.LBracket ? this.depth++ : (e === Y.RBrace || e === Y.RBracket) && this.depth > 0 && this.depth--), this.take(e, t + 1);
	}
	word(e) {
		let t = T(this.src, e, l9), n = _9[this.src.slice(e, t)];
		if (!b9(n, this.depth, this.statementOnly)) return this.take(D.Error, t);
		if (n === Y.AccTitle || n === Y.AccDescr) return this.accessibility(n, t);
		this.take(n, t), this.statement = this.statementOnly && n === Y.Direction ? `direction` : v9[n];
	}
	accessibility(e, t) {
		let n = w9(this.src, t, e);
		this.take(n < 0 ? D.Error : e, n < 0 ? t : n);
	}
};
const oS = {
	[Y.String]: `string`,
	[Y.AccTitle]: `accessibility`,
	[Y.AccDescr]: `accessibility`
};
function sS(e, t, n, r) {
	let i = new st(), a = new aS(e, n), o = t;
	for (; o < e.length;) {
		let e = a.mode();
		a.scan(o);
		let { kind: t, end: n } = a;
		t !== void 0 && i.push(t, o, n), r?.lexed(o, n, oS[t ?? -1] ?? e), o = n;
	}
	return r?.lexed(o, o, a.mode()), i.finish(e);
}
function cS(e, t) {
	if (f9(e, t) >= 0) return !0;
	let n = T(e, t, l9), r = e.slice(t, n);
	if (r === `accTitle` || r === `accDescr`) {
		let t = e.charCodeAt(T(e, n, h));
		return t === 58 || r === `accDescr` && t === 123;
	}
	return function(e, t, n) {
		return p9(t) && m9(e, n);
	}(e, r, n);
}
function lS(e, t, n, r, i) {
	let a = t, o = !1;
	for (; a < e.length;) {
		if (h(e.charCodeAt(a))) {
			let t = T(e, a, h);
			i?.lexed(a, t, `statements`), a = t;
			continue;
		}
		let t = e.startsWith(`%%`, a) ? n.directiveAt(a) : void 0;
		if (t === void 0) break;
		r.push(D.Directive, a, t), i?.lexed(a, t, `statements`), a = t, o = !0;
	}
	return {
		pos: a,
		hasDirective: o
	};
}
function uS(e, t, n, r, i) {
	let a = t;
	for (; a < e.length;) {
		let e = n.mode(`statements`);
		if (n.scan(a), n.kind !== void 0 && r.push(n.kind, a, n.end), i?.lexed(a, n.end, oS[n.kind ?? -1] ?? e), a = n.end, n.kind === D.Newline) break;
	}
	return a;
}
function dS(e, t, n, r, i) {
	let a = t;
	for (; a < e.length;) {
		let { pos: t, hasDirective: o } = lS(e, a, n, r, i);
		if (t >= e.length) return e.length;
		let s = C(e, t);
		if (s > 0) r.push(D.Newline, t, t + s), i?.lexed(t, t + s, `statements`), a = t + s;
		else {
			if (!e.startsWith(`%%`, t) && !cS(e, t)) return o ? t : a;
			a = uS(e, t, n, r, i);
		}
	}
	return e.length;
}
const fS = `(?:[-+]?(?:0x[0-9a-fA-F]+|0o[0-7]+|0b[01]+|(?:[0-9]+\\.[0-9]*|\\.[0-9]+)(?:[eE][-+]?[0-9]+)?|(?:0|[1-9][0-9]*)(?:[eE][-+]?[0-9]+)?|\\.(?:inf|Inf|INF))|\\.(?:nan|NaN|NAN))`, pS = `(?=[\\t ]+#|[\\t ]*(?:[\\r\\n]|$))`, mS = `(?=[\\t ]+#|[\\t ]*(?:[,\\]}]|[\\r\\n]|$))`, hS = /"(?:[^"\\\r\n]|\\.)*"|'(?:[^'\r\n]|'')*'/y, gS = /&[^\t \r\n,[\]{}]+/y, _S = /\*[^\t \r\n,[\]{}]+/y, vS = /[\t ]+/y, yS = /\r\n|\n|\r/y, bS = /[\t ]*#[^\r\n]*/y, xS = /[\t ]+#[^\r\n]*/y, SS = /[\t ]*(?:---|\.\.\.)(?=[\t \r\n]|$)/y, CS = /[|>][-+0-9]*(?=[\t ]+#|[\t ]*(?:[\r\n]|$))/y, wS = /yaml(?:-beta)?(?![\w-])/y, TS = RegExp(`(?:true|True|TRUE)${pS}`, `y`), ES = RegExp(`(?:false|False|FALSE)${pS}`, `y`), eC = RegExp(`(?:null|Null|NULL|~)${pS}`, `y`), tC = RegExp(`${fS}${pS}`, `y`), nC = RegExp(`(?:true|True|TRUE)${mS}`, `y`), rC = RegExp(`(?:false|False|FALSE)${mS}`, `y`), iC = RegExp(`(?:null|Null|NULL|~)${mS}`, `y`), aC = RegExp(`${fS}${mS}`, `y`), oC = /* @__PURE__ */ new Set([
	`#`,
	`:`,
	`,`,
	`'`,
	`"`,
	`[`,
	`]`,
	`{`,
	`}`,
	`&`,
	`*`,
	`!`,
	`|`,
	`>`,
	`?`,
	`%`,
	`@`,
	"`"
]), sC = (e) => h(e) || e === 10 || e === 13, cC = (e) => e === 44 || e === 91 || e === 93 || e === 123 || e === 125, lC = (e, t, n) => t >= e.length || sC(e.charCodeAt(t)) || n && cC(e.charCodeAt(t));
function uC(e, t, n, r) {
	let i = e[t];
	return !i || sC(e.charCodeAt(t)) ? !1 : i === `-` ? !lC(e, t + 1, n) : i === `:` ? r && !lC(e, t + 1, n) : !oC.has(i);
}
function dC(e, t, n, r) {
	if (n || t + 1 === e.length || sC(e.charCodeAt(t + 1))) return r;
}
const fC = (e, t) => e === 10 || e === 13 || t && cC(e);
function pC(e, t) {
	let n = T(e, t, h);
	return e.charCodeAt(n) === 35 ? -1 : n;
}
function mC(e, t, n) {
	if (!uC(e, t, n, !1)) return -1;
	let r = t + 1, i = r;
	for (; r < e.length && !fC(e.charCodeAt(r), n);) {
		let t = e.charCodeAt(r);
		if (t === 58 && dC(e, r, n, i) !== void 0) return i;
		if (h(t)) {
			if ((r = pC(e, r)) < 0) return -1;
		} else r++, i = r;
	}
	return -1;
}
function hC(e, t, n) {
	let r = T(e, t, h), i = e.charCodeAt(r);
	return r >= e.length || i === 10 || i === 13 || i === 35 || n && cC(i) ? -1 : r;
}
function gC(e, t, n) {
	let r = e.charCodeAt(t);
	return r === 10 || r === 13 ? !0 : n ? cC(r) || r === 58 && lC(e, t + 1, !0) : !1;
}
function _C(e, t, n) {
	if (!uC(e, t, n, !0)) return -1;
	let r = t + 1, i = r;
	for (; r < e.length && !gC(e, r, n);) {
		if (!h(e.charCodeAt(r))) {
			r++, i = r;
			continue;
		}
		let t = hC(e, r, n);
		if (t < 0) break;
		r = t;
	}
	return i;
}
function Z(e, t, n) {
	let { bolOnly: r, ...i } = n ?? {};
	return (n, a, o) => {
		if (r && !o) return;
		e.lastIndex = a;
		let s = e.exec(n);
		if (s) return {
			end: a + s[0].length,
			...t === void 0 ? {} : { kind: t },
			...i
		};
	};
}
const vC = (e, t, n) => (r, i) => r[i] === e ? {
	kind: t,
	end: i + 1,
	...n
} : void 0, yC = (e) => (t, n) => {
	let r = mC(t, n, e);
	return r > n ? {
		kind: X.YamlKey,
		end: r
	} : void 0;
}, bC = (e) => (t, n) => {
	let r = _C(t, n, e);
	return r > n ? {
		kind: X.PlainScalar,
		end: r
	} : void 0;
}, xC = vC(`{`, X.LBrace, { push: `yamlFlow` }), SC = vC(`[`, X.LBracket, { push: `yamlFlow` }), CC = Z(bS, X.YamlComment, {
	bolOnly: !0,
	trimLead: !0
}), wC = Z(xS, X.YamlComment, { trimLead: !0 }), TC = Z(vS), EC = Z(yS, D.Newline), ew = Z(hS, X.String), tw = Z(gS, X.Anchor), nw = Z(_S, X.Alias), rw = Z(CS, X.BlockHeader), iw = [
	Z(TS, X.True),
	Z(ES, X.False),
	Z(eC, X.Null),
	Z(tC, X.Number),
	bC(!1)
], aw = [
	Z(nC, X.True),
	Z(rC, X.False),
	Z(iC, X.Null),
	Z(aC, X.Number),
	bC(!0)
], ow = {
	yamlBody: [
		Z(SS, X.DocMarker, {
			bolOnly: !0,
			trimLead: !0
		}),
		CC,
		wC,
		TC,
		EC,
		xC,
		SC,
		(e, t) => e[t] === `-` && lC(e, t + 1, !1) ? {
			kind: X.SeqDash,
			end: t + 1
		} : void 0,
		ew,
		(e, t) => e[t] === `:` && lC(e, t + 1, !1) ? {
			kind: X.Colon,
			end: t + 1,
			push: `yamlValue`
		} : void 0,
		yC(!1),
		rw,
		tw,
		nw,
		...iw
	],
	yamlValue: [
		wC,
		TC,
		Z(yS, D.Newline, { pop: !0 }),
		xC,
		SC,
		rw,
		tw,
		nw,
		ew,
		...iw
	],
	yamlFlow: [
		CC,
		wC,
		TC,
		EC,
		xC,
		vC(`}`, X.RBrace, { pop: !0 }),
		SC,
		vC(`]`, X.RBracket, { pop: !0 }),
		vC(`,`, X.Comma),
		vC(`:`, X.Colon),
		tw,
		nw,
		ew,
		yC(!0),
		...aw
	]
};
function sw(e) {
	let t = 0;
	for (; t < e.length && h(e.charCodeAt(t));) t++;
	return t;
}
function cw(e, t) {
	let n = t - 1;
	for (; n >= 0 && (e.charCodeAt(n) === 32 || e.charCodeAt(n) === 9);) n--;
	let r = n >= 0 ? e.charCodeAt(n) : -1;
	return r < 0 || r === 10 || r === 13;
}
function lw(e, t, n) {
	let r = cw(e, t);
	for (let i of n) {
		let n = i(e, t, r);
		if (n) return n;
	}
}
function uw(e, t, n, r, i) {
	let a = e.charCodeAt(t);
	if (h(a)) {
		let n = T(e, t, h);
		return i?.lexed(t, n, `INITIAL`), n;
	}
	let o = C(e, t);
	if (o > 0) return r.push(D.Newline, t, t + o), i?.lexed(t, t + o, `INITIAL`), t + o;
	if (!e.startsWith(`%%`, t)) return;
	let s = n.get(t), c = s ?? T(e, t, (e) => e !== 10 && e !== 13);
	return r.push(s === void 0 ? D.Comment : D.Directive, t, c), i?.lexed(t, c, `INITIAL`), c;
}
function dw(e, t, n, r, i, a) {
	let o = new Map(n.map((e) => [e.start, e.end])), s = new aS(e, n, !0), c = t;
	for (; c < e.length;) {
		let t = uw(e, c, o, r, i);
		if (t !== void 0) {
			c = t;
			continue;
		}
		wS.lastIndex = c;
		let n = wS.exec(e);
		if (n) {
			let t = c + n[0].length;
			return r.push(X.Header, c, t), i?.lexed(c, t, `INITIAL`), uS(e, t, s, r, i);
		}
		if (a && c === a.range.start) return r.push(X.Header, a.range.start, a.range.end), i?.lexed(a.range.start, a.range.end, `INITIAL`), uS(e, a.range.end, s, r, i);
		let l = dt(e, c);
		r.push(D.Error, c, l), i?.lexed(c, l, `INITIAL`), c = l;
	}
	return c;
}
function fw(e, t, n, r, i) {
	return e.kind === X.String ? `string` : e.kind === X.YamlComment ? `comment` : r === `yamlBody` && (n && e.kind === X.PlainScalar || t === i && e.kind === D.Newline) ? `statements` : r;
}
function pw(e, t, n, r) {
	let { src: i, stack: a, w: o, probe: s } = e, c = a[a.length - 1], l = lw(i, t, ow[c]);
	if (!l) {
		let e = dt(i, t);
		return o.push(D.Error, t, e), s?.lexed(t, e, c), {
			next: e,
			atBodyStart: !1,
			plainWordEnd: -1
		};
	}
	let { end: u } = l, d = l.trimLead ? sw(i.slice(t, u)) : 0;
	l.kind !== void 0 && o.push(l.kind, t + d, u), s?.lexed(t, u, fw(l, t, n, c, r)), function(e, t) {
		t.pop && e.length > 1 && e.pop(), t.push && e.push(t.push);
	}(a, l);
	let f = n && c === `yamlBody` && l.kind === X.PlainScalar;
	return {
		next: u,
		atBodyStart: n && l.kind === void 0,
		plainWordEnd: f ? u : -1
	};
}
function mw(e, t, n, r) {
	let i = [`yamlBody`], a = {
		src: e,
		stack: i,
		w: n,
		probe: r
	}, o = t, s = !0, c = -1;
	for (; o < e.length;) {
		let e = pw(a, o, s, c);
		o = e.next, s = e.atBodyStart, c = e.plainWordEnd;
	}
	return o === t || c === e.length ? `statements` : i[i.length - 1];
}
const hw = `JSON_PARSE`, gw = `JSON_DUPLICATE_KEY`;
function _w(e) {
	let t = /* @__PURE__ */ new Map(), n = (e) => {
		if (t.has(e.path) || t.set(e.path, e), e.type === `object`) {
			let t = /* @__PURE__ */ new Set();
			for (let r of e.members) t.has(r.key) || (t.add(r.key), n(r.value));
		} else if (e.type === `array`) for (let t of e.items) n(t);
	};
	return e && n(e), t;
}
var vw = class {
	defs = /* @__PURE__ */ new Map();
	named = [];
	folds = [];
	define(e, t) {
		for (let n of e) {
			let e = this.defs.get(n);
			e ? e.push(...t) : this.defs.set(n, [...t]);
		}
	}
	name(e) {
		this.named.push(e);
	}
	fold(e) {
		this.folds.push(e);
	}
	resolve(e, t) {
		let n = _w(e), r = (e, n, r = `JSON_PATH_UNKNOWN`) => void t?.warning(r, n, e.range), i = xw(this.folds, n, r), a = (e) => [...i].filter(([, t]) => t === e).map(([e]) => e);
		return {
			classDefs: [...this.defs].map(([e, t]) => ({
				name: e,
				styles: t
			})),
			styled: bw(this.named, n, r),
			folded: a(`collapsed`),
			expanded: a(`expanded`)
		};
	}
};
const yw = (e, t) => `No ${t} has the path \`${e.text}\`, so the statement leaves it out.`;
function bw(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let i of e) {
		let e = t.get(i.path)?.ast;
		if (e === void 0) {
			n(i, yw(i, `value`));
			continue;
		}
		let a = r.get(e);
		a || r.set(e, a = {
			ast: e,
			classes: [],
			styles: []
		}), i.className !== void 0 && a.classes.push(i.className), i.styles && a.styles.push(...i.styles);
	}
	return [...r.values()];
}
function xw(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let i of e) {
		let e = t.get(i.path);
		i.view === `collapsed` && i.path === `$` ? n(i, `The root cannot be folded: it has no row to show the fold, so the statement is ignored.`, `JSON_FOLD_ROOT`) : e?.type !== `object` && e?.type !== `array` ? n(i, yw(i, `object or array`)) : (e.type === `object` ? e.members : e.items).length === 0 ? n(i, `The value at \`${i.text}\` is empty: it has nothing to fold, so the statement is ignored.`) : r.set(e.ast, i.view);
	}
	return r;
}
const Sw = [D.Newline, D.EOF], Cw = [
	Y.ClassDef,
	Y.Class,
	Y.Style
], ww = [
	Y.Direction,
	...Cw,
	Y.FoldPath,
	Y.AccTitle,
	Y.AccDescr,
	...Sw
], Tw = [Y.DirectionValue], Ew = /^[A-Za-z_][\w-]*$/, eT = {
	[Y.Header]: `the header`,
	[Y.LBrace]: "`{`",
	[Y.RBrace]: "`}`",
	[Y.LBracket]: "`[`",
	[Y.RBracket]: "`]`",
	[Y.Colon]: "`:`",
	[Y.Comma]: "`,`",
	[Y.String]: `a string`,
	[Y.Number]: `a number`,
	[Y.True]: "`true`",
	[Y.False]: "`false`",
	[Y.Null]: "`null`",
	[Y.Direction]: "`direction`",
	[Y.DirectionValue]: `a direction`,
	[Y.ClassDef]: "`classDef`",
	[Y.Class]: "`class`",
	[Y.Style]: "`style`",
	[Y.ClassNames]: `a class name`,
	[Y.Paths]: `a path`,
	[Y.Path]: `a path`,
	[Y.ClassName]: `a class name`,
	[Y.Styles]: `styles`,
	[Y.FoldPath]: `a path`,
	[Y.FoldData]: "`@{ … }`",
	[Y.AccTitle]: "`accTitle`",
	[Y.AccDescr]: "`accDescr`",
	[D.Newline]: `a line break`,
	[D.EOF]: `the end of the text`
};
var tT = class {
	c;
	st;
	children;
	errorPrefix;
	diagramLabel;
	ids = new be();
	styles = new vw();
	direction = `LR`;
	accTitle = ``;
	accDescr = ``;
	lastEnd = 0;
	constructor(e, t, n, r, i) {
		this.c = e, this.st = t, this.children = n, this.errorPrefix = r, this.diagramLabel = i;
	}
	found() {
		let { c: e } = this;
		if (e.kind !== D.Error) return eT[e.kind] ?? `this text`;
		let t = e.text;
		return `\`${t.length > 24 ? `${t.slice(0, 24)}…` : t}\``;
	}
	fail(e, t = this.c.range) {
		throw this.st.diagnostics.error(hw, `${this.errorPrefix}: ${e}.`, t), nt;
	}
	expected(e, t = ``) {
		return this.fail(`expected ${e}, got ${this.found()}${t}`);
	}
	problem(e) {
		let t = this.c.start + e.at;
		return this.fail(e.message, {
			start: t,
			end: t + e.length
		});
	}
	blankLines(e) {
		let { c: t } = this;
		for (t.tested(e); t.eat(D.Newline);) t.tested(e);
	}
	lineEnd(e, t) {
		let { c: n } = this;
		n.tested(Sw), n.at(D.Newline) || n.at(D.EOF) || (!e && t && t(), this.expected(`the end of the line after the statement`));
	}
	parseBeforeBody(e = 1 / 0) {
		let { c: t } = this;
		for (;;) if (this.blankLines(ww), t.at(D.EOF) || t.start >= e || (this.statement() || this.expected(`a statement`), this.lineEnd(!0), !t.eat(D.Newline))) return;
	}
	statement() {
		let { c: e } = this;
		if (e.at(Y.Direction)) this.directionStatement();
		else if (Cw.includes(e.kind)) this.styleStatement();
		else if (e.at(Y.FoldPath)) this.foldStatement();
		else if (e.at(Y.AccTitle) || e.at(Y.AccDescr)) this.accessibilityStatement();
		else return !1;
		return !0;
	}
	model(e, t) {
		let { classDefs: n, styled: r, folded: i, expanded: a } = this.styles.resolve(e, e === void 0 ? void 0 : this.st.diagnostics);
		return {
			...e === void 0 ? {} : { root: e },
			...t === void 0 ? {} : { title: t },
			direction: this.direction,
			classDefs: n,
			styled: r,
			folded: i,
			expanded: a,
			accTitle: this.accTitle,
			accDescr: this.accDescr,
			warnings: this.st.diagnostics.list.filter((e) => e.severity === `warning`)
		};
	}
	accessibilityStatement() {
		let { c: e } = this, t = e.at(Y.AccTitle), n = t ? `accTitle` : `accDescr`, r = e.text, i = e.range;
		!t && !r.endsWith(`}`) && /^accDescr[\t ]*\{/.test(r) && this.fail("the `accDescr {` has no closing `}`", {
			start: i.start,
			end: i.start + n.length
		});
		let a = t ? vn(r) : _n(r);
		e.next();
		let o = {
			id: this.ids.statement(n),
			type: t ? `AccTitle` : `AccDescr`,
			range: i,
			text: a
		};
		this.children.push(o), this.st.statement(n, i), t ? this.accTitle = a : this.accDescr = a;
	}
	directionStatement() {
		let { c: e } = this, t = e.start;
		e.next(), e.tested(Tw), e.at(Y.DirectionValue) || this.expected("`TB`, `TD`, `BT`, `LR` or `RL` after `direction`");
		let n = e.text === `TD` ? `TB` : e.text, r = {
			start: t,
			end: e.end
		};
		e.next();
		let i = {
			id: this.ids.statement(`direction`),
			type: `Direction`,
			range: r,
			direction: n
		};
		this.children.push(i), this.st.statement(`direction`, r), this.direction = n;
	}
	foldStatement() {
		let { c: e } = this, t = e.text, n = e.range, r = xr(t);
		typeof r != `string` && this.problem(r), e.next(), e.tested([Y.FoldData]);
		let i = ma(e.text, [`collapsed`, `expanded`]);
		i === void 0 && this.fail(`\`@{ … }\` in a ${this.diagramLabel} diagram takes only \`view: collapsed\` or \`view: expanded\`, which fold or open a subtree`);
		let a = {
			start: n.start,
			end: e.end
		};
		e.next(), this.styles.fold({
			path: r,
			text: t,
			range: n,
			view: i
		});
		let o = {
			id: this.ids.statement(`fold`),
			type: `Fold`,
			range: a,
			path: r
		};
		this.children.push(o), this.st.statement(`fold`, a);
	}
	styleStatement() {
		let { c: e } = this, t = e.kind, n = e.start;
		if (e.next(), t === Y.ClassDef) {
			let e = this.classNames(Y.ClassNames), t = this.styleList();
			this.styles.define(e, t), this.endStyleStatement(`ClassDef`, `classDef`, n, {
				classes: e,
				declarations: t
			});
			return;
		}
		let r = this.paths(t === Y.Class ? Y.Paths : Y.Path), i = r.map((e) => e.path);
		if (t === Y.Class) {
			let [e] = this.classNames(Y.ClassName);
			for (let t of r) this.styles.name({
				...t,
				className: e
			});
			this.endStyleStatement(`Class`, `class`, n, {
				targets: i,
				classes: [e]
			});
		} else {
			let e = this.styleList();
			for (let t of r) this.styles.name({
				...t,
				styles: e
			});
			this.endStyleStatement(`Style`, `style`, n, {
				targets: i,
				declarations: e
			});
		}
	}
	endStyleStatement(e, t, n, r) {
		let i = {
			start: n,
			end: this.lastEnd
		};
		this.children.push({
			id: this.ids.statement(t),
			type: e,
			range: i,
			styleSource: r
		}), this.st.statement(t, i);
	}
	classNames(e) {
		let { c: t } = this;
		t.tested([e]), t.at(e) || this.expected(`a class name`);
		let n = e === Y.ClassName ? [t.text] : t.text.split(`,`);
		for (let e of n) Ew.test(e) || this.fail(`\`${e}\` is not a class name; a class name is letters, digits, \`_\` and \`-\`, starting with a letter or \`_\``);
		return this.lastEnd = t.end, t.next(), n;
	}
	paths(e) {
		let { c: t } = this;
		t.tested([e]), t.at(e) || this.expected(`a path`);
		let n = t.text, r = [], i = 0;
		for (; i <= n.length;) {
			let a = e === Y.Paths ? nT(n, i) : n.length;
			e === Y.Path && nT(n, i) < n.length && this.fail("`style` names one path; use `class` and a `classDef` for several");
			let o = n.slice(i, a), s = xr(o);
			typeof s != `string` && this.problem({
				...s,
				at: s.at + i
			});
			let c = t.start + i;
			r.push({
				path: s,
				text: o,
				range: {
					start: c,
					end: c + o.length
				}
			}), i = a + 1;
		}
		return this.lastEnd = t.end, t.next(), r;
	}
	styleList() {
		let { c: e } = this;
		e.tested([Y.Styles]), e.at(Y.Styles) || this.expected("the styles, such as `fill:#f96,stroke:#333`");
		let t = e.text.split(`,`).map((e) => e.trim());
		return this.lastEnd = e.end, e.next(), t;
	}
};
function nT(e, t) {
	let n = !1;
	for (let r = t; r < e.length; r++) {
		let t = e[r];
		if (n && t === `\\`) r++;
		else if (t === `"`) n = !n;
		else if (t === `,` && !n) return r;
	}
	return e.length;
}
const rT = [
	Y.LBrace,
	Y.LBracket,
	Y.String,
	Y.Number,
	Y.True,
	Y.False,
	Y.Null
], iT = [Y.Header, D.Newline], aT = [...rT, ...ww], oT = k(Y.LBrace, Y.RBrace, Y.LBracket, Y.RBracket, Y.Colon, Y.Comma), sT = `; JSON allows no comma after the last entry`;
function cT(e, t = {}) {
	return new lT(e, t).parse();
}
var lT = class {
	src;
	options;
	pre;
	st = new Te();
	c;
	probe;
	children = [];
	stmt;
	constructor(e, t) {
		this.src = e, this.options = t;
		let { pre: n, probe: r } = ha(e, t, this.st, oT);
		this.pre = n;
		let i = sS(e, n.bodyStart, n.directives.map((e) => e.range), r);
		this.c = r ? new et(i, r, h9) : new ot(i, h9), this.probe = r, this.stmt = new tT(this.c, this.st, this.children, `Invalid JSON`, `JSON`);
	}
	parse() {
		let { st: e, pre: t, src: n, c: r, children: i } = this, a;
		try {
			let t = this.header();
			i.push({
				id: `header`,
				type: `Header`,
				range: t
			}), e.statement(`header`, t);
			let n = this.document();
			a = n.value, n.value.type !== `object` && n.value.type !== `array` && e.statement(`value`, n.node.range);
		} catch (e) {
			if (e !== nt) throw e;
			r.recovering();
		}
		let o = this.stmt.model(a, t.frontMatter?.title), s = {
			start: t.bodyStart,
			end: n.length
		};
		return e.result(o, {
			id: `doc`,
			type: `Document`,
			range: s,
			children: i
		}, r.tokens, this.options, this.probe);
	}
	header() {
		let { c: e, stmt: t } = this;
		for (e.tested(iT); e.eat(D.Newline);) e.tested(iT);
		e.at(Y.Header) || t.expected("`json` or `json-beta`");
		let n = e.range;
		return e.next(), e.tested(Sw), !e.at(D.Newline) && !e.at(D.EOF) && t.fail(`the header stands alone on its line; start the JSON document on the next line, not with ${t.found()} here`), n;
	}
	document() {
		let { c: e, stmt: t } = this, n;
		for (;;) {
			if (t.blankLines(n ? ww : aT), e.at(D.EOF)) return n ?? t.expected(`a JSON value`);
			let r = t.statement();
			r || (n = this.rootValue(n)), t.lineEnd(r, () => this.afterValue());
		}
	}
	rootValue(e) {
		e && this.afterValue();
		let t = this.value({
			path: `$`,
			ast: `$`,
			depth: 0
		});
		return this.children.push(t.node), t;
	}
	afterValue() {
		return this.stmt.fail(`unexpected ${this.stmt.found()} after the JSON value; a JSON diagram holds one JSON value after its header`);
	}
	value(e) {
		let { c: t, stmt: n } = this;
		t.tested(rT);
		let { path: r, ast: i } = e, a = t.range;
		switch (t.kind) {
			case Y.LBrace: return this.object(e);
			case Y.LBracket: return this.array(e);
			case Y.String: return {
				value: {
					type: `string`,
					value: this.string(),
					path: r,
					ast: i,
					range: a
				},
				node: {
					id: i,
					type: `String`,
					range: a
				}
			};
			case Y.Number: {
				let e = t.text, o = hr(e);
				return o && n.problem(o), t.next(), {
					value: {
						type: `number`,
						text: e,
						path: r,
						ast: i,
						range: a
					},
					node: {
						id: i,
						type: `Number`,
						range: a
					}
				};
			}
			case Y.True:
			case Y.False: {
				let e = t.kind === Y.True;
				return t.next(), {
					value: {
						type: `boolean`,
						value: e,
						path: r,
						ast: i,
						range: a
					},
					node: {
						id: i,
						type: `Boolean`,
						range: a
					}
				};
			}
			case Y.Null: return t.next(), {
				value: {
					type: `null`,
					path: r,
					ast: i,
					range: a
				},
				node: {
					id: i,
					type: `Null`,
					range: a
				}
			};
			default: return n.expected("a value: a string, a number, an object, an array, `true`, `false` or `null`");
		}
	}
	string() {
		let e = Sr(this.c.text);
		return typeof e != `string` && this.stmt.problem(e), this.c.next(), e;
	}
	open(e, t) {
		e.depth >= 256 && this.stmt.fail(`the value is nested deeper than 256 levels`);
		let n = this.st.beginStatement(t, this.c.start);
		return this.c.next(), n;
	}
	close(e) {
		let t = {
			start: e.range.start,
			end: this.c.end
		};
		return this.st.endStatement(e, t.end), this.c.next(), t;
	}
	object(e) {
		let { c: t, stmt: n } = this, r = this.open(e, `object`), i = [], a = [], o = /* @__PURE__ */ new Map();
		if (!t.at(Y.RBrace)) {
			do {
				let t = this.member(e, o, i.length === 0);
				i.push(t.member), a.push(t.node);
			} while (t.eat(Y.Comma));
			t.at(Y.RBrace) || n.expected("`,` or `}`");
		}
		let s = this.close(r), { path: c, ast: l } = e;
		return {
			value: {
				type: `object`,
				members: i,
				path: c,
				ast: l,
				range: s
			},
			node: {
				id: l,
				type: `Object`,
				range: s,
				children: a
			}
		};
	}
	member(e, t, n) {
		let { c: r, stmt: i } = this;
		r.at(Y.String) || i.expected(n ? "a key in double quotes or `}`" : `a key in double quotes`, r.at(Y.RBrace) ? sT : ``);
		let a = r.range, o = this.string();
		r.eat(Y.Colon) || i.expected("`:` after the key");
		let s = (t.get(o) ?? 0) + 1;
		t.set(o, s), s > 1 && this.st.diagnostics.warning(gw, `The key "${o}" is used more than once; every row is drawn.`, a);
		let c = lr(e.path, o), l = lr(e.ast, o), u = s === 1 ? l : `${l}@${s}`, d = this.value({
			path: c,
			ast: u,
			depth: e.depth + 1
		});
		return {
			member: {
				key: o,
				keyRange: a,
				value: d.value
			},
			node: {
				id: `key:${u}`,
				type: `Member`,
				range: {
					start: a.start,
					end: d.node.range.end
				},
				keyRange: a,
				children: [d.node]
			}
		};
	}
	array(e) {
		let { c: t, stmt: n } = this, r = this.open(e, `array`), i = [], a = [];
		if (t.tested(rT), !t.at(Y.RBracket)) {
			do {
				t.at(Y.RBracket) && n.expected(`a value`, sT);
				let r = ir(e.path, i.length), o = ir(e.ast, i.length), s = this.value({
					path: r,
					ast: o,
					depth: e.depth + 1
				});
				i.push(s.value), a.push(s.node);
			} while (t.eat(Y.Comma));
			t.at(Y.RBracket) || n.expected("`,` or `]`");
		}
		let o = this.close(r), { path: s, ast: c } = e;
		return {
			value: {
				type: `array`,
				items: i,
				path: s,
				ast: c,
				range: o
			},
			node: {
				id: c,
				type: `Array`,
				range: o,
				children: a
			}
		};
	}
};
const uT = /^\s*json(?:-beta)?(?![\w-])/, dT = /^\s*yaml(?:-beta)?(?![\w-])/;
function fT(e, t, n) {
	return u(t, l(t, n), n)((t) => e.test(t));
}
function pT(e, t = w(e)) {
	return fT(uT, e, t);
}
function mT(e, t = w(e)) {
	return fT(dT, e, t);
}
function hT(e, t, { path: n, ast: r }) {
	let { range: i, value: a } = e;
	return a === null ? {
		value: {
			type: `null`,
			path: n,
			ast: r,
			range: i
		},
		node: {
			id: r,
			type: `Null`,
			range: i
		}
	} : typeof a == `boolean` ? {
		value: {
			type: `boolean`,
			value: a,
			path: n,
			ast: r,
			range: i
		},
		node: {
			id: r,
			type: `Boolean`,
			range: i
		}
	} : typeof a == `number` ? {
		value: {
			type: `number`,
			text: t.slice(i.start, i.end).trim() || String(a),
			path: n,
			ast: r,
			range: i
		},
		node: {
			id: r,
			type: `Number`,
			range: i
		}
	} : {
		value: {
			type: `string`,
			value: a,
			...e.style === `literal` ? { multiline: !0 } : {},
			path: n,
			ast: r,
			range: i
		},
		node: {
			id: r,
			type: `String`,
			range: i
		}
	};
}
function gT(e, t, n, r, i) {
	i.set(e, n.ast);
	let a = r.beginStatement(`array`, e.range.start), o = [], s = [];
	for (let [a, c] of e.items.entries()) {
		let e = yT(c, t, {
			path: ir(n.path, a),
			ast: ir(n.ast, a)
		}, r, i);
		o.push(e.value), s.push(e.node);
	}
	return r.endStatement(a, e.range.end), {
		value: {
			type: `array`,
			items: o,
			path: n.path,
			ast: n.ast,
			range: e.range
		},
		node: {
			id: n.ast,
			type: `Array`,
			range: e.range,
			children: s
		}
	};
}
function _T(e, t, n, r, i) {
	i.set(e, n.ast);
	let a = r.beginStatement(`object`, e.range.start), o = [], s = [], c = /* @__PURE__ */ new Map();
	for (let a of e.pairs) {
		if (!a.value) continue;
		let e = (c.get(a.key) ?? 0) + 1;
		c.set(a.key, e), e > 1 && r.diagnostics.warning(gw, `The key "${a.key}" is used more than once; every row is drawn.`, a.keyRange);
		let l = lr(n.path, a.key), u = lr(n.ast, a.key), d = e === 1 ? u : `${u}@${e}`, f = yT(a.value, t, {
			path: l,
			ast: d
		}, r, i);
		o.push({
			key: a.key,
			keyRange: a.keyRange,
			value: f.value
		}), s.push({
			id: `key:${d}`,
			type: `Member`,
			range: {
				start: a.keyRange.start,
				end: f.node.range.end
			},
			keyRange: a.keyRange,
			children: [f.node]
		});
	}
	return r.endStatement(a, e.range.end), {
		value: {
			type: `object`,
			members: o,
			path: n.path,
			ast: n.ast,
			range: e.range
		},
		node: {
			id: n.ast,
			type: `Object`,
			range: e.range,
			children: s
		}
	};
}
function vT(e, t, n, r, i) {
	if (e.target.kind === `scalar`) {
		let r = i.get(e.target) ?? n.ast, a = hT(e.target, t, {
			path: n.path,
			ast: r
		}).value;
		return {
			value: {
				type: `alias`,
				name: e.name,
				target: r,
				scalar: a,
				path: n.path,
				ast: n.ast,
				range: e.range
			},
			node: {
				id: n.ast,
				type: `Alias`,
				range: e.range
			}
		};
	}
	let a = i.get(e.target);
	return a === void 0 ? yT(e.target, t, n, r, i) : {
		value: {
			type: `alias`,
			name: e.name,
			target: a,
			path: n.path,
			ast: n.ast,
			range: e.range
		},
		node: {
			id: n.ast,
			type: `Alias`,
			range: e.range
		}
	};
}
function yT(e, t, n, r, i) {
	return e.kind === `alias` ? vT(e, t, n, r, i) : e.kind === `scalar` ? (i.set(e, n.ast), hT(e, t, n)) : e.kind === `seq` ? gT(e, t, n, r, i) : _T(e, t, n, r, i);
}
function bT(e, t) {
	return typeof e != `object` || !e ? String(e) : Array.isArray(e) ? t.has(e) ? `` : (t.add(e), e.map((e) => bT(e, t)).join(`,`)) : `[object Object]`;
}
function xT(e) {
	return typeof e == `object` && e ? bT(e, /* @__PURE__ */ new Set()) : String(e);
}
const ST = /[,[\]{}]/, CT = `duplication of an anchor property`, wT = `alias node should not have any properties`;
function TT(e, t, n) {
	let r = t + 1;
	for (; r < n && !b(e[r]) && !ST.test(e[r] ?? ``);) r++;
	return r;
}
var ET = class extends a {
	duplicateKeys;
	dupStarts = /* @__PURE__ */ new Set();
	constructor(e, t, n, r, i, a = !1) {
		super(e, t, n, r, i, !0), this.duplicateKeys = a;
	}
	onDup(e, t, n, r) {
		return this.duplicateKeys ? (this.dupStarts.has(t) || (this.dupStarts.add(t), this.diagnostics.warning(`YAML_DUPLICATE_KEY`, `Duplicate mapping key \`${e}\`.`, {
			start: t,
			end: n
		})), !0) : super.onDup(e, t, n, r);
	}
	readTree() {
		return this.dupStarts.clear(), super.readTree();
	}
}, eE = class extends ET {
	anchors = /* @__PURE__ */ new Map();
	pending;
	constructor(e, t, n, r, i, a = !1) {
		super(e, t, n, r, i, a);
	}
	consumePending() {
		let e = this.pending;
		return this.pending = void 0, e;
	}
	readRef(e, t, n) {
		let r = TT(this.src, e, t);
		return r === e + 1 && this.fail(`name of an ${n} node must contain at least one character`, e), this.printable(e + 1, r), [this.src.slice(e + 1, r), r];
	}
	takeAnchor(e, t) {
		this.pending && this.fail(CT, e);
		let [n, r] = this.readRef(e, t, `anchor`);
		return [{
			name: n,
			end: r
		}, r];
	}
	saveAnchor(e, t, n) {
		n.kind !== `alias` && (n.anchor = e, this.anchors.set(e, {
			value: t,
			node: n
		}));
	}
	emptyScalarAnchor(e) {
		return super.leaf(null, e.end, e.end, `plain`), this.saveAnchor(e.name, null, this.node), null;
	}
	resolveAlias(e, t) {
		this.pending && this.fail(wT, e);
		let [n, r] = this.readRef(e, t, `alias`), i = this.anchors.get(n);
		i || this.fail(`unidentified alias \`${n}\``, e, r);
		let a = {
			kind: `alias`,
			name: n,
			target: i.node,
			range: {
				start: e,
				end: r
			}
		};
		return this.node = a, [i.value, r];
	}
	fail(e, t, n, r) {
		return this.pending = void 0, super.fail(e, t, n, r);
	}
	onTag(e) {
		this.fail("tags (`!`) are not supported", e);
	}
	keyName(e) {
		return xT(e);
	}
	flowAt(e) {
		return this.src[e] === `&` ? this.skip(TT(this.src, e, this.end), this.end) : e;
	}
	bind(e, t) {
		let n = this.consumePending();
		return n && this.saveAnchor(n.name, e, t), t;
	}
	leaf(e, t, n, r) {
		super.leaf(e, t, n, r);
		let i = this.consumePending();
		i && this.node && this.saveAnchor(i.name, e, this.node);
	}
	flow(e, t, n, r) {
		let i = this.skip(e, t), a = this.src[i];
		return i >= t ? super.flow(i, t, n, r) : a === `*` ? this.resolveAlias(i, t) : a === `&` ? this.flowAnchored(i, t, n, r) : super.flow(i, t, n, r);
	}
	flowAnchored(e, t, n, r) {
		let [i, a] = this.takeAnchor(e, t), o = this.skip(a, t), s = o < t ? this.src[o] : void 0;
		return s === `&` && this.fail(CT, o), s === `*` && this.fail(wT, o), s === void 0 || n.includes(s) ? [this.emptyScalarAnchor(i), o] : (this.pending = i, super.flow(o, t, n, r));
	}
	inlineValue(e, t, n, r, i = !1) {
		return e.startsWith(`&`) ? this.inlineAnchored(e, t, n, r, i) : e.startsWith(`*`) ? this.inlineAlias(t) : super.inlineValue(e, t, n, r, i);
	}
	inlineAlias(e) {
		let [t, n] = this.resolveAlias(e, this.end);
		return this.endFlow(t, n);
	}
	inlineAnchored(e, t, n, r, i) {
		let a = (this.at[this.i - 1] ?? 0) + (this.lines[this.i - 1] ?? ``).length, [o, s] = this.takeAnchor(t, a), c = this.src.slice(s, a), l = s + ee(c), u = de(c);
		return u.startsWith(`&`) && this.fail(CT, l), de(ue(u)) === `` ? this.anchorBlockOrEmpty(o, n, r, i) : (this.pending = o, u.startsWith(`*`) ? this.inlineAlias(l) : super.inlineValue(u, l, n, r, i));
	}
	anchorBlockOrEmpty(e, t, n, r) {
		this.skipBlank();
		let i = this.i < this.lines.length ? this.indent() : -1, a = r && i >= 0 && v((this.lines[this.i] ?? ``).slice(i));
		return i > t || a && i === t ? (this.pending = e, this.block(a ? t : t + 1, n)) : this.emptyScalarAnchor(e);
	}
	block(e, t) {
		this.skipBlank();
		let n = this.lessIndented(e, t);
		if (n !== void 0) return n;
		let r = this.indent(t === 0), i = (this.lines[this.i] ?? ``).slice(r);
		return le(i) === null && !v(i) && i.startsWith(`&`) ? this.blockAnchorLine(r, t, (this.at[this.i] ?? 0) + r) : super.block(e, t);
	}
	lessIndented(e, t) {
		if (this.i < this.lines.length && this.indent(t === 0) >= e) return;
		let n = this.consumePending();
		return n ? this.emptyScalarAnchor(n) : super.block(e, t);
	}
	blockAnchorLine(e, t, n) {
		let r = (this.at[this.i] ?? 0) + (this.lines[this.i] ?? ``).length, [i, a] = this.takeAnchor(n, r);
		return de(ue(this.src.slice(a, r))) === `` ? (this.i++, this.pending = i, this.block(e, t)) : super.block(e, t);
	}
	readTree() {
		return this.anchors.clear(), this.pending = void 0, super.readTree();
	}
};
function tE(e, t = {}) {
	let r = t.start ?? 0, i = t.end ?? e.length, o = t.indent ?? ``, s = new n(), c = t.tree === !0, l = c && t.duplicateKeys === !0;
	return (c && t.anchors === !0 ? new eE(e, r, i, o, s, l) : l ? new ET(e, r, i, o, s, !0) : new a(e, r, i, o, s, c)).run();
}
const nE = k(Y.LBrace, Y.RBrace, Y.LBracket, Y.RBracket, Y.Colon, Y.Comma, X.SeqDash, X.DocMarker), rE = [Y.Header, D.Newline], iE = `YAML_SYNTAX`, aE = `Invalid YAML: expected a YAML value, got the end of the text.`, oE = /^---(?:\s|$)/, sE = /^\.\.\.(?:\s|$)/, cE = /^---(?:\s+(?:#.*)?)?$/, lE = /^\.\.\.(?:\s+(?:#.*)?)?$/, uE = /^yaml(?:-beta)?$/, dE = "Invalid YAML: complex (`?`) mapping keys are not supported.", fE = `Invalid YAML: a YAML diagram holds a single document.`, pE = "Invalid YAML: unexpected content after `...`.";
function mE(e, t, n) {
	return {
		severity: `error`,
		code: e,
		message: t,
		range: n
	};
}
function hE(e, t) {
	let n = e;
	for (; t.has(n);) n = t.get(n);
	return n;
}
function gE(e, t, n) {
	let r = t, i = t, a = ``;
	for (; r < e.length;) {
		let t = hE(r, n);
		if (t !== r) {
			r = t;
			continue;
		}
		let o = e.charCodeAt(r);
		if (h(o) || C(e, r) > 0 || e.startsWith(`%%`, r)) break;
		a += e[r], r++, i = r;
	}
	return {
		word: a,
		end: i,
		pos: r
	};
}
function _E(e, t, n) {
	let r = t;
	for (; r < e.length;) {
		let t = hE(r, n);
		if (t !== r) r = t;
		else {
			if (!h(e.charCodeAt(r))) break;
			r++;
		}
	}
	return r;
}
function vE(e, t, n, r, i, a) {
	if (!uE.test(e)) return mE(iE, "Invalid YAML: expected `yaml` or `yaml-beta`.", {
		start: t,
		end: n
	});
	if (a) return mE(iE, `Invalid YAML: the header stands alone on its line; start the YAML document on the next line.`, {
		start: r,
		end: i
	});
}
function yE(e, t) {
	let n = l(e, t), r = new Map(t.directives.map((e) => [e.range.start, e.range.end])), { word: i, end: a, pos: o } = gE(e, n, r), s = _E(e, o, r), c = s < e.length && C(e, s) === 0 && !e.startsWith(`%%`, s), u = e.startsWith(`%%`, s) || c ? S(e, s) : s, d = C(e, u), f = d > 0 ? u + d : e.length, p = vE(i, n, a, s, u, c);
	return {
		range: {
			start: n,
			end: a
		},
		bodyStart: f,
		...p ? { error: p } : {}
	};
}
function bE(e, t) {
	let n = [], r = t;
	for (; r < e.length;) {
		let t = S(e, r);
		n.push({
			start: r,
			end: t,
			text: e.slice(r, t)
		});
		let i = C(e, t);
		if (i === 0) break;
		r = t + i;
	}
	return n;
}
function xE(e, t) {
	for (let n = t; n < e.length; n++) {
		let t = e[n].text.trim();
		if (t !== `` && !t.startsWith(`#`)) return n;
	}
	return -1;
}
function SE(e) {
	let t = 0;
	for (; e[t] === ` `;) t++;
	return e.slice(0, t);
}
function CE(e) {
	let t = 0;
	for (; t < e.length && (e[t] === ` ` || e[t] === `	`);) t++;
	return t;
}
const wE = (e, t) => t !== `` && e.startsWith(t) ? e.slice(t.length) : e;
function TE(e, t, n) {
	let r = t + 3 + CE(e.text.slice(t + 3 - e.start));
	return mE(iE, n, {
		start: r,
		end: e.end
	});
}
function EE(e, t) {
	let n = xE(e, t);
	if (n < 0) return;
	let r = e[n].start + CE(e[n].text);
	return mE(iE, fE, {
		start: r,
		end: e[n].end
	});
}
function eD(e, t, n, r, i) {
	let a = e[t];
	if (!lE.test(i)) {
		let e = a.start + r.length;
		return {
			kind: `stop`,
			end: a.start,
			error: TE(a, e, pE)
		};
	}
	let o = EE(e, t + 1);
	return t === n && !o ? { kind: `empty` } : {
		kind: `stop`,
		end: a.start,
		...o ? { error: o } : {}
	};
}
function tD(e, t, n, r) {
	let i = e[t], a = wE(i.text, r), o = i.start + r.length;
	return oE.test(a) ? {
		kind: `error`,
		error: mE(iE, fE, {
			start: o,
			end: o + 3
		})
	} : sE.test(a) ? eD(e, t, n, r, a) : void 0;
}
function nD(e, t, n, r, i) {
	let a = e[t], o = a.text.trim();
	if (!(o === `` || o.startsWith(`#`))) {
		if (r !== `` && !a.text.startsWith(r)) {
			if (i.length < r.length && a.text.startsWith(i)) {
				let r = tD(e, t, n, i);
				if (r) return r;
			}
			let o = a.start + CE(a.text);
			return {
				kind: `error`,
				error: mE(iE, `Invalid YAML: bad indentation of a mapping entry.`, {
					start: o,
					end: o + 1
				})
			};
		}
		return tD(e, t, n, r);
	}
}
function rD(e, t, n, r, i) {
	let a;
	for (let i = t; i < e.length; i++) {
		let o = nD(e, i, t, n, r);
		if (o) {
			if (o.kind === `empty`) return;
			if (o.kind === `stop`) return a ??= o.error, {
				end: o.end,
				...a ? { error: a } : {}
			};
			a ??= o.error;
		}
	}
	return {
		end: i,
		...a ? { error: a } : {}
	};
}
function iD(e, t, n) {
	let r = e[t], i = wE(r.text, n), a = r.start + n.length;
	if (cE.test(i)) {
		let n = xE(e, t + 1);
		return n < 0 ? { kind: `empty` } : {
			kind: `ok`,
			contentIdx: n
		};
	}
	if (oE.test(i)) return {
		kind: `error`,
		contentIdx: t,
		error: TE(r, a, "Invalid YAML: start the YAML document on the next line after `---`.")
	};
	if (lE.test(i)) {
		let n = EE(e, t + 1);
		return n ? {
			kind: `error`,
			contentIdx: t,
			error: n
		} : { kind: `empty` };
	}
	return sE.test(i) ? {
		kind: `error`,
		contentIdx: t,
		error: TE(r, a, pE)
	} : {
		kind: `ok`,
		contentIdx: t
	};
}
function aD(e, t) {
	let n = bE(e, t), r = xE(n, 0);
	if (r < 0) return;
	let i = SE(n[r].text), a = iD(n, r, i);
	if (a.kind === `empty`) return;
	if (a.kind === `error`) {
		let e = n[r].start;
		return {
			lines: n,
			firstIdx: r,
			contentIdx: a.contentIdx,
			start: e,
			end: e,
			indent: i,
			error: a.error
		};
	}
	let o = SE(n[a.contentIdx].text), s = rD(n, a.contentIdx, o, i, e.length);
	if (s) return {
		lines: n,
		firstIdx: r,
		contentIdx: a.contentIdx,
		start: n[a.contentIdx].start,
		end: s.end,
		indent: o,
		...s.error ? { error: s.error } : {}
	};
}
function oD(e, t) {
	let n = e.slice(t.start, t.end);
	return n.startsWith(`?`) ? n.length === 1 ? e[t.end] !== `:` : /\s/.test(n[1]) : !1;
}
function sD(e, t) {
	for (let n of e.items) {
		let e = lD(n, t);
		if (e) return e;
	}
}
function cD(e, t) {
	for (let n of e.pairs) {
		if (oD(t, n.keyRange)) return mE(iE, dE, {
			start: n.keyRange.start,
			end: n.keyRange.start + 1
		});
		let e = n.value ? lD(n.value, t) : void 0;
		if (e) return e;
	}
}
function lD(e, t) {
	if (e.kind !== `alias`) return e.kind === `scalar` ? e.style !== `plain` || !oD(t, e.range) ? void 0 : mE(iE, dE, {
		start: e.range.start,
		end: e.range.start + 1
	}) : e.kind === `seq` ? sD(e, t) : cD(e, t);
}
function uD(e, t, n) {
	return n === `"` && e[t] === `\\` || n === `'` && e[t] === `'` && e[t + 1] === `'` ? 2 : 0;
}
function dD(e, t) {
	let n = e[t], r = t + 1;
	for (; r < e.length;) {
		let t = uD(e, r, n);
		if (t > 0) r += t;
		else if (e[r++] === n) break;
	}
	for (; r < e.length && h(e.charCodeAt(r));) r++;
	return e[r] === `:` ? r : void 0;
}
function fD(e, t) {
	let n = t;
	for (; n < e.length;) {
		let r = e[n];
		if (r === `:` && (n + 1 >= e.length || h(e.charCodeAt(n + 1)))) return n;
		if (r === `#` && (n === t || h(e.charCodeAt(n - 1)))) return;
		n++;
	}
}
function pD(e, t) {
	let n = e[t] === `"` || e[t] === `'` ? dD(e, t) : fD(e, t);
	if (n === void 0) return;
	let r = n + 1;
	if (!(r < e.length && !h(e.charCodeAt(r)))) {
		for (; r < e.length && h(e.charCodeAt(r));) r++;
		return r < e.length ? r : void 0;
	}
}
function mD(e, t) {
	let n = wE(e.text, t), r = e.start + (e.text.length - n.length), i = CE(n);
	for (; n[i] === `-` && (i + 1 === n.length || h(n.charCodeAt(i + 1)));) for (i++; i < n.length && h(n.charCodeAt(i));) i++;
	let a = (e) => {
		let t = n[e];
		if (t === `?` && (e + 1 === n.length || h(n.charCodeAt(e + 1)) || n[e + 1] === `#`)) return mE(iE, dE, {
			start: r + e,
			end: r + e + 1
		});
		if (t === `!`) return mE(iE, "Invalid YAML: tags (`!`) are not supported.", {
			start: r + e,
			end: r + e + 1
		});
	}, o = a(i);
	if (o) return o;
	let s = pD(n, i);
	return s === void 0 ? void 0 : a(s);
}
function hD(e, t) {
	let n = -1;
	for (let r = e.contentIdx; r < e.lines.length && e.lines[r].start <= t; r++) n = r;
	return n;
}
function gD(e, t, n, r) {
	let i = wE(e.text, t), a = i.trim();
	if (a === `` || a.startsWith(`#`)) return `skip`;
	let o = SE(i).length;
	if (!n && o > r) return `skip`;
	let s = mD(e, t);
	return function(e, t, n, r) {
		return e !== void 0 && (t || n < r || e.message === dE);
	}(s, n, o, r) ? s : function(e, t, n, r) {
		return !e && (t < n || /^-\s/.test(r));
	}(n, o, r, a) ? `stop` : `skip`;
}
function _D(e, t) {
	if (!t.message.includes(`bad indentation of a mapping entry`) && !t.message.includes(`tags, anchors`)) return;
	let n = hD(e, t.range.start);
	if (n < 0) return;
	let r = SE(wE(e.lines[n].text, e.indent)).length;
	for (let t = n; t >= e.contentIdx; t--) {
		let i = gD(e.lines[t], e.indent, t === n, r);
		if (i !== `skip`) {
			if (i === `stop`) break;
			return i;
		}
	}
}
function vD(e) {
	let t;
	for (let n of e) n && (!t || n.range.start < t.range.start) && (t = n);
	return t;
}
function yD(e, t, n, r) {
	let i = function(e, t, n) {
		let r = vD(n.diagnostics.filter((e) => e.severity === `error`)), i = r ? _D(t, r) : void 0, a = n.root ? lD(n.root, e) : void 0;
		return vD([
			t.error,
			i ?? r,
			a
		]);
	}(e, t, n);
	if (i) return r.diagnostics.list.push(i), i;
	for (let e of n.diagnostics) e.code !== `YAML_DUPLICATE_KEY` && r.diagnostics.list.push(e);
}
function bD(e, t, n, r, i = !1) {
	let a = aD(e, t);
	if (!a) {
		n.diagnostics.error(hw, aE, {
			start: e.length,
			end: e.length
		});
		return;
	}
	let o = tE(e, {
		start: a.start,
		end: a.end,
		indent: a.indent,
		tree: !0,
		anchors: !0,
		duplicateKeys: !0
	}), s = yD(e, a, o, n);
	if (s && !i) return;
	if (!o.root) {
		s || n.diagnostics.error(hw, aE, {
			start: e.length,
			end: e.length
		});
		return;
	}
	let c = yT(o.root, e, {
		path: `$`,
		ast: `$`
	}, n, /* @__PURE__ */ new Map());
	return n.diagnostics.list.sort((e, t) => e.range.start - t.range.start), r.push(c.node), c.value.type !== `object` && c.value.type !== `array` && n.statement(`value`, c.node.range), c.value;
}
function xD({ src: e, st: t, children: n }, r, i, a, o) {
	let { tokens: s, bodyStart: c } = function(e, t, n, r, i) {
		let a = new st(), o = dw(e, t, n, a, r, i), s = dS(e, o, new aS(e, n, !0), a, r), c = mw(e, s, a, r);
		return r?.lexed(e.length, e.length, o >= e.length ? `INITIAL` : c), {
			tokens: a.finish(e),
			bodyStart: s
		};
	}(e, i.bodyStart, i.directives.map((e) => e.range), o, r.error ? void 0 : r), l = function(e, t) {
		return t ? new et(e, t, g9) : new ot(e, g9);
	}(s, o), u = new tT(l, t, n, `Invalid YAML`, `YAML`), d;
	if (r.error) return t.diagnostics.list.push(r.error), l.recovering(), {
		model: u.model(void 0, i.frontMatter?.title),
		tokens: s
	};
	try {
		for (l.tested(rE); l.eat(D.Newline);) l.tested(rE);
		l.at(Y.Header) && l.next(), u.lineEnd(!0), l.eat(D.Newline) && u.parseBeforeBody(c), d = bD(e, c, t, n, a.recover), l.recovering();
	} catch (e) {
		if (e !== nt) throw e;
		l.recovering();
	}
	return {
		model: u.model(d, i.frontMatter?.title),
		tokens: s
	};
}
function SD(e, t = {}) {
	let n = new Te(), { pre: r, probe: i } = ha(e, t, n, nE), a = yE(e, r), o = [{
		id: `header`,
		type: `Header`,
		range: a.range
	}];
	n.statement(`header`, a.range);
	let { model: s, tokens: c } = xD({
		src: e,
		st: n,
		children: o
	}, a, r, t, i);
	return n.result(s, {
		id: `doc`,
		type: `Document`,
		range: {
			start: r.bodyStart,
			end: e.length
		},
		children: o
	}, c, t, i);
}
const CD = me([`stroke-dasharray:6,4`]).shape[`stroke-dasharray`], wD = {
	string: `jsonStringColor`,
	number: `jsonNumberColor`,
	boolean: `jsonBooleanColor`,
	null: `jsonNullColor`,
	summary: `jsonSummaryColor`,
	empty: `jsonSummaryColor`,
	alias: `jsonSummaryColor`
};
function TD(e, t, n, r) {
	let i = Math.min(e.palette(n).length || 1, 12), a = /* @__PURE__ */ new Map();
	for (let n of r) {
		let r = n % i;
		a.has(r) || a.set(r, e.color(`${t}${r}`));
	}
	return (e) => a.get(e % i);
}
const ED = (e) => e.children !== void 0 || e.aliases !== void 0;
function eO(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = !1, o = !1, s = !1;
	for (let { box: c } of t) {
		r.add(c.depth), c.header !== void 0 && i.add(c.depth), s ||= c.stub === !0;
		for (let t of c.rows) n.has(t.kind) || n.set(t.kind, e.color(wD[t.kind])), a ||= ED(t), s ||= t.folded === !0, o ||= t.index === !0;
	}
	return o && !n.has(`summary`) && n.set(`summary`, e.color(wD.summary)), {
		font: e.font(),
		fontSize: e.length(`fontSize`),
		fill: e.color(`jsonBoxBkg`),
		border: TD(e, `jsonBorder`, `borderColorArray`, r),
		borderWidth: e.length(`strokeWidth`),
		inset: e.number(`strokeWidth`) / 2,
		radius: e.number(`radius`),
		shadow: e.value(`dropShadow`) === `none` ? void 0 : e.filter(`dropShadow`),
		headerFill: TD(e, `jsonHeaderBkg`, `bkgColorArray`, i),
		headerText: e.color(`jsonHeaderTextColor`),
		edge: a ? e.color(`jsonEdgeColor`) : void 0,
		collapsed: s ? e.color(`jsonCollapsedColor`) : void 0,
		separator: e.color(`jsonRowSeparator`),
		swatchBorder: t.some((e) => e.rows.some((e) => e.swatch)) ? e.color(`jsonSwatchBorder`) : void 0,
		key: e.color(`jsonKeyColor`),
		value: (e) => n.get(e)
	};
}
function tO(e, t, n, r) {
	let { boxes: i } = t.json ?? vr(e, n), a = eO(n.theme, i);
	if (en(r, n, {
		name: `json`,
		viewBox: t,
		maxWidth: n.config.json?.useMaxWidth !== !1,
		title: e.accTitle,
		desc: e.accDescr,
		attrs: {
			"font-family": a.font,
			"font-size": a.fontSize
		}
	}), a.edge && nO(r, t, i, a.edge), i.length > 0) {
		r.open(`g`, { class: `json-boxes` });
		for (let e of i) iO(r, t, e, a);
		r.close();
	}
	r.close();
}
function nO(e, t, n, r) {
	e.open(`g`, { class: `json-edges` });
	for (let { id: i } of n) rO(e, t, En(i), `json-edge`, r);
	for (let i of n) for (let { row: n } of i.rows) for (let i of n.aliases ?? []) rO(e, t, bn(n.ast, i), `json-edge json-alias`, r, CD);
	e.close();
}
function rO(e, t, n, r, i, a) {
	let o = t.edges.get(n);
	!o || o.points.length < 2 || e.outline(`edge`, `path`, {
		class: r,
		d: rn(e, o.points, o.curve ?? `step`, 0, 0, o.radius).d,
		fill: `none`,
		stroke: i,
		"stroke-width": A.edge,
		"stroke-dasharray": a,
		"stroke-linejoin": `round`
	});
}
function iO(e, t, n, r) {
	let i = t.nodes.get(n.id);
	if (!i) return;
	let { box: a, width: o, height: s } = n, c = n.style?.shape, l = c?.stroke ?? r.border(a.depth);
	e.open(`g`, {
		class: `json-box`,
		"data-id": a.path,
		"data-ast": a.ast,
		transform: E(i.x - o / 2, i.y - s / 2)
	}), e.outline(`node`, `rect`, {
		class: `json-box-outline`,
		x: 0,
		y: 0,
		width: o,
		height: s,
		rx: r.radius,
		ry: r.radius,
		fill: r.fill,
		stroke: l,
		"stroke-width": r.borderWidth,
		filter: r.shadow,
		...c
	}), n.header && dO(e, n, l, r), a.stub && sO(e, o, uO(n), r.collapsed);
	for (let [i, a] of n.rows.entries()) e.open(`g`, {
		class: `json-row`,
		"data-id": a.row.path,
		"data-ast": a.row.ast
	}), hO(e, n, i, r), oO(e, t, n, i, l, r), e.close();
	e.close();
}
function aO(e, t) {
	let n = e.children?.find((e) => t.nodes.has(e));
	if (n !== void 0) return En(n);
	let r = e.aliases?.find((e) => t.nodes.has(e));
	return r === void 0 ? void 0 : bn(e.ast, r);
}
function oO(e, t, n, r, i, a) {
	let o = n.rows[r], s = o.y + o.height / 2;
	if (o.row.folded) return sO(e, n.width, s, a.collapsed);
	let c = aO(o.row, t);
	c !== void 0 && e.outline(`mark`, `circle`, {
		class: `json-port`,
		cx: t.edges.get(c)?.ports.source === `left` ? 0 : n.width,
		cy: s,
		r: A.portRadius,
		fill: a.fill,
		stroke: i,
		"stroke-width": A.portRing
	});
}
function sO(e, t, n, r) {
	let i = A.dot / 2, a = t - A.padX - i;
	e.open(`g`, { class: `json-collapsed` });
	for (let t = 2; t >= 0; t--) e.outline(`mark`, `circle`, {
		class: `json-collapsed-dot`,
		cx: a - t * (A.dot + A.dotGap),
		cy: n,
		r: i,
		fill: r
	});
	e.close();
}
function cO(e, t, n, r, i, a) {
	let { top: o, bottom: s } = a, c = e.path().moveTo(t, i - s).lineTo(t, r + o);
	return o > 0 && c.arcTo(o, o, 0, !1, !0, t + o, r), c.lineTo(n - o, r), o > 0 && c.arcTo(o, o, 0, !1, !0, n, r + o), c.lineTo(n, i - s), s > 0 && (c.arcTo(s, s, 0, !1, !0, n - s, i), c.lineTo(t + s, i), c.arcTo(s, s, 0, !1, !0, t, i - s)), c.close();
}
const lO = (e, t, n) => Math.max(0, Math.min(t.radius - t.inset, n, e.width / 2 - t.inset)), uO = (e) => e.headerHeight / 2;
function dO(e, t, n, r) {
	let { width: i, headerHeight: a } = t, { inset: o } = r, s = i - o, c = lO(t, r, a - o);
	e.outline(`part`, `path`, {
		class: `json-header-bkg`,
		d: cO(e, o, s, o, a, {
			top: c,
			bottom: t.box.stub ? c : 0
		}).done(),
		fill: r.headerFill(t.box.depth)
	}), t.box.stub || pO(e, `json-header-rule`, o, s, a, { stroke: n }), _O(e, t.header, t.keyX, a / 2, {
		class: `json-header`,
		fill: r.headerText,
		"font-weight": `bold`,
		...t.style?.text
	});
}
function fO(e, t, n, r) {
	let i = t.rows[n], a = i.style.shape, { inset: o } = r, s = (parseFloat(String(a[`stroke-width`] ?? A.rule)) || A.rule) / 2, c = n === 0 && !t.header, l = n === t.rows.length - 1, u = i.y + (c ? o : A.rule / 2) + s, d = i.y + i.height - (l ? o : A.rule / 2) - s, f = Math.max(0, lO(t, r, i.height / 2) - s);
	e.outline(`part`, `path`, {
		class: `json-row-bkg`,
		d: cO(e, o + s, t.width - o - s, u, d, {
			top: c ? f : 0,
			bottom: l ? f : 0
		}).done(),
		fill: `none`,
		stroke: `none`,
		"stroke-width": A.rule,
		...a
	});
}
function pO(e, t, n, r, i, a) {
	e.outline(`divider`, `path`, {
		class: t,
		d: e.path().moveTo(n, i).lineTo(r, i).done(),
		fill: `none`,
		"stroke-width": A.rule,
		...a
	});
}
const mO = (e) => e.alias && e.kind !== `alias` ? `json-value json-${e.kind} json-alias` : `json-value json-${e.kind}`;
function hO(e, t, n, r) {
	let i = t.rows[n], { kind: a, index: o } = i.row;
	n > 0 && pO(e, `json-row-separator`, r.inset, t.width - r.inset, i.y, { stroke: r.separator }), i.style && Object.keys(i.style.shape).length > 0 && fO(e, t, n, r);
	let s = i.y + i.height / 2, c = (i.style ?? t.style)?.text;
	i.key && _O(e, i.key, t.keyX, s, {
		class: o ? `json-key json-index` : `json-key`,
		fill: o ? r.value(`summary`) : r.key,
		...c
	}), i.swatch && e.outline(`mark`, `rect`, {
		class: `json-swatch`,
		x: t.valueX,
		y: s - A.swatch / 2,
		width: A.swatch,
		height: A.swatch,
		rx: A.swatchRadius,
		ry: A.swatchRadius,
		fill: i.swatch,
		stroke: r.swatchBorder,
		"stroke-width": A.rule
	}), _O(e, i.value, t.valueX + i.offset, s, {
		class: mO(i.row),
		fill: r.value(a),
		"font-style": a === `null` ? `italic` : void 0,
		...c
	});
}
const gO = /^ | $| {2}/;
function _O(e, t, n, r, i) {
	let a = t.lines.map((e) => e[0]?.text ?? ``);
	a.every((e) => e === ``) || e.label(t, n + t.width / 2, r, {
		...i,
		"xml:space": a.some((e) => gO.test(e)) ? `preserve` : void 0
	});
}
const vO = {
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
	}(`jsonHeaderBkg0 jh0 color - jsonHeaderBkg1 jh1 color - jsonHeaderBkg2 jh2 color - jsonHeaderBkg3 jh3 color - jsonHeaderBkg4 jh4 color - jsonHeaderBkg5 jh5 color - jsonHeaderBkg6 jh6 color - jsonHeaderBkg7 jh7 color - jsonHeaderBkg8 jh8 color - jsonHeaderBkg9 jh9 color - jsonHeaderBkg10 jh10 color - jsonHeaderBkg11 jh11 color - jsonBorder0 jb0 color - jsonBorder1 jb1 color - jsonBorder2 jb2 color - jsonBorder3 jb3 color - jsonBorder4 jb4 color - jsonBorder5 jb5 color - jsonBorder6 jb6 color - jsonBorder7 jb7 color - jsonBorder8 jb8 color - jsonBorder9 jb9 color - jsonBorder10 jb10 color - jsonBorder11 jb11 color - jsonHeaderTextColor jhc color - jsonBoxBkg jbb color - jsonRowSeparator jrs color - jsonKeyColor jkc color - jsonStringColor jsc color - jsonNumberColor jnc color - jsonBooleanColor jtc color - jsonNullColor jzc color - jsonSummaryColor jmc color - jsonSwatchBorder jsb color - jsonEdgeColor jec color - jsonCollapsedColor jcc color -`),
	rules: {
		light: {
			jsonHeaderBkg0: `slot(bkgColorArray, 0, clusterBkg)`,
			jsonHeaderBkg1: `slot(bkgColorArray, 1, clusterBkg)`,
			jsonHeaderBkg2: `slot(bkgColorArray, 2, clusterBkg)`,
			jsonHeaderBkg3: `slot(bkgColorArray, 3, clusterBkg)`,
			jsonHeaderBkg4: `slot(bkgColorArray, 4, clusterBkg)`,
			jsonHeaderBkg5: `slot(bkgColorArray, 5, clusterBkg)`,
			jsonHeaderBkg6: `slot(bkgColorArray, 6, clusterBkg)`,
			jsonHeaderBkg7: `slot(bkgColorArray, 7, clusterBkg)`,
			jsonHeaderBkg8: `slot(bkgColorArray, 8, clusterBkg)`,
			jsonHeaderBkg9: `slot(bkgColorArray, 9, clusterBkg)`,
			jsonHeaderBkg10: `slot(bkgColorArray, 10, clusterBkg)`,
			jsonHeaderBkg11: `slot(bkgColorArray, 11, clusterBkg)`,
			jsonBorder0: `slot(borderColorArray, 0, primaryBorderColor)`,
			jsonBorder1: `slot(borderColorArray, 1, primaryBorderColor)`,
			jsonBorder2: `slot(borderColorArray, 2, primaryBorderColor)`,
			jsonBorder3: `slot(borderColorArray, 3, primaryBorderColor)`,
			jsonBorder4: `slot(borderColorArray, 4, primaryBorderColor)`,
			jsonBorder5: `slot(borderColorArray, 5, primaryBorderColor)`,
			jsonBorder6: `slot(borderColorArray, 6, primaryBorderColor)`,
			jsonBorder7: `slot(borderColorArray, 7, primaryBorderColor)`,
			jsonBorder8: `slot(borderColorArray, 8, primaryBorderColor)`,
			jsonBorder9: `slot(borderColorArray, 9, primaryBorderColor)`,
			jsonBorder10: `slot(borderColorArray, 10, primaryBorderColor)`,
			jsonBorder11: `slot(borderColorArray, 11, primaryBorderColor)`,
			jsonHeaderTextColor: `primaryTextColor`,
			jsonBoxBkg: `mainBkg`,
			jsonRowSeparator: `mix(jsonBoxBkg, primaryBorderColor, 12%)`,
			jsonKeyColor: `contrast(jsonBoxBkg, #4b48c9, textColor)`,
			jsonStringColor: `primaryTextColor`,
			jsonNumberColor: `contrast(jsonBoxBkg, #b4530a, textColor)`,
			jsonBooleanColor: `contrast(jsonBoxBkg, #0b7a5c, textColor)`,
			jsonNullColor: `contrast(jsonBoxBkg, #6b6880, textColor)`,
			jsonSummaryColor: `contrast(jsonBoxBkg, #5c5a72, textColor)`,
			jsonSwatchBorder: `primaryBorderColor`,
			jsonEdgeColor: `lineColor`,
			jsonCollapsedColor: `contrast(jsonBoxBkg, clusterBorder, jsonSummaryColor)`
		},
		dark: {
			jsonKeyColor: `contrast(jsonBoxBkg, #a5b4fc, textColor)`,
			jsonNumberColor: `contrast(jsonBoxBkg, #fdba74, textColor)`,
			jsonBooleanColor: `contrast(jsonBoxBkg, #5eead4, textColor)`,
			jsonNullColor: `contrast(jsonBoxBkg, #a8a5be, textColor)`,
			jsonSummaryColor: `contrast(jsonBoxBkg, #b4b2c6, textColor)`
		}
	},
	families: { indigo: { rules: { jsonBoxBkg: `background` } } }
}, yO = {
	id: `json`,
	aliases: [`yaml`],
	formats: [`svg`, `ascii`],
	[lt]: () => Promise.resolve(xn).then((e) => e.layoutCells),
	layoutKind: `graph`,
	configDefaults: sr,
	detector: (e) => pT(e) || mT(e),
	parse: (e, t) => {
		let n = { preprocessed: t.preprocessed };
		return mT(e, t.preprocessed) ? SD(e, n) : cT(e, n);
	},
	layout: (e, t) => wt(e, t, ur),
	render: (e, t, n, r) => tO(e, t, n, r),
	theme: vO
};
var bO = e({
	default: () => yO,
	json: () => yO
});
const xO = `ZENUML_INVALID_GROUP_COLOR`, SO = `ZENUML_PARSE`, CO = `ZENUML_UNCLOSED_BLOCK`, wO = `ZENUML_INCOMPLETE`, TO = `ZENUML_UNEXPECTED_CLOSER`, EO = `ZENUML_DUPLICATE_STARTER`, ek = `ZENUML_INVALID_WIDTH`;
function Q(e, t) {
	t !== void 0 && t !== `` && e.push(t);
}
function tk(e, t) {
	if (Q(e, t.comment), t.kind === `sync` || t.kind === `create`) Q(e, t.assigneeType), Q(e, t.assignee), t.kind === `sync` && Q(e, t.method), Q(e, t.args), nk(e, t.statements);
	else if (t.kind === `fragment`) {
		Q(e, t.label);
		for (let n of t.sections) Q(e, n.label), nk(e, n.statements);
	} else Q(e, t.label);
}
function nk(e, t) {
	for (let n of t) tk(e, n);
}
function rk(e) {
	let t = [];
	Q(t, e.title);
	for (let n of e.participants) Q(t, n.label), Q(t, n.stereotype);
	for (let n of e.groups) Q(t, n.label);
	return nk(t, e.statements), t;
}
const ik = {
	check: `✅`,
	x: `❌`,
	warning: `⚠️`,
	exclamation: `❗`,
	question: `❓`,
	bulb: `💡`,
	eyes: `👀`,
	rocket: `🚀`,
	fire: `🔥`,
	zap: `⚡`,
	boom: `💥`,
	sparkles: `✨`,
	tada: `🎉`,
	confetti_ball: `🎊`,
	lock: `🔒`,
	unlock: `🔓`,
	key: `🔑`,
	gear: `⚙️`,
	hammer: `🔨`,
	wrench: `🔧`,
	package: `📦`,
	email: `📧`,
	link: `🔗`,
	clipboard: `📋`,
	bookmark: `🔖`,
	speech_balloon: `💬`,
	thought_balloon: `💭`,
	bell: `🔔`,
	megaphone: `📣`,
	cloud: `☁️`,
	sun: `☀️`,
	star: `⭐`,
	globe: `🌐`,
	arrow_right: `➡️`,
	arrow_left: `⬅️`,
	arrow_up: `⬆️`,
	arrow_down: `⬇️`,
	wave: `👋`,
	thumbsup: `👍`,
	thumbsdown: `👎`,
	computer: `💻`,
	iphone: `📱`,
	robot: `🤖`,
	bug: `🐛`,
	database: `🗄️`,
	server: `🖥️`,
	api: `🔌`,
	gateway: `🚪`,
	queue: `📬`,
	cache: `⚡`,
	service: `⚙️`,
	processor: `🔄`,
	store: `🏪`,
	worker: `👷`,
	container: `📦`,
	network: `🌐`,
	chart: `📊`,
	chart_with_upwards_trend: `📈`,
	chart_with_downwards_trend: `📉`,
	inbox_tray: `📥`,
	outbox_tray: `📤`,
	file_folder: `📁`,
	hourglass: `⏳`,
	clock: `🕐`,
	stopwatch: `⏱️`,
	heavy_check_mark: `✔️`,
	heavy_multiplication_x: `✖️`,
	red: `🔴`,
	red_circle: `🔴`,
	green_circle: `🟢`,
	blue_circle: `🔵`,
	white_circle: `⚪`,
	black_circle: `⚫`,
	heart: `❤️`,
	shield: `🛡️`,
	coffee: `☕`,
	pizza: `🍕`,
	car: `🚗`,
	bus: `🚌`,
	airplane: `✈️`,
	ship: `🚢`,
	floppy_disk: `💾`,
	cd: `💿`,
	satellite: `🛰️`,
	factory: `🏭`,
	hospital: `🏥`,
	bank: `🏦`,
	construction: `🚧`,
	recycle: `♻️`,
	receipt: `🧾`,
	cart: `🛒`,
	cylinder: `🪨`,
	dollar: `💵`
};
function ak(e) {
	return Object.hasOwn(ik, e) ? ik[e] : e;
}
function ok(e) {
	return e.includes(`[`) ? e.replace(/\[([^[\]\n]+)\]/g, (e, t) => {
		let n = [];
		for (let e of t.split(`,`).map((e) => e.trim())) {
			let t = /^:(.+):$/.exec(e);
			t ? n.push(ak(t[1])) : e !== `red` && Object.hasOwn(ik, e) && n.push(ik[e]);
		}
		return n.length > 0 ? n.join(``) : e;
	}) : e;
}
const sk = `_STARTER_`, ck = [
	`participant`,
	`actor`,
	`boundary`,
	`control`,
	`entity`,
	`database`,
	`collections`,
	`queue`,
	`starter`,
	`cloud`
], lk = xt(), uk = {
	actor: `actor`,
	boundary: `boundary`,
	control: `control`,
	entity: `entity`,
	database: `database`,
	collections: `collections`,
	queue: `queue`,
	starter: `starter`,
	cloud: `cloud`
};
function dk(e) {
	return uk[e.toLowerCase()] ?? `participant`;
}
function fk(e) {
	let t = e.toLowerCase();
	return t === `@return` || t === `@reply`;
}
function pk(e) {
	return e.toLowerCase() === `@starter`;
}
const mk = {
	n: `
`,
	t: `	`,
	r: `\r`
};
function hk(e) {
	let t = 0;
	for (let n = e.length - 2; n >= 1 && e[n] === `\\`; n--) t++;
	return t % 2 == 1;
}
function gk(e) {
	let t = ``;
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = e[n + 1];
		r === `\\` && i !== void 0 ? (t += mk[i] ?? i, n++) : r === `"` && i === `"` ? (t += `"`, n++) : t += r;
	}
	return t;
}
function _k(e) {
	if (e.length < 2 || !e.endsWith(`"`) || hk(e)) return {
		value: e.slice(1),
		unclosed: !0
	};
	let t = e.slice(1, -1);
	return {
		value: t.includes(`\\`) || t.includes(`"`) ? gk(t) : t,
		unclosed: !1
	};
}
function vk(e) {
	let t = e.startsWith(`//`) ? e.slice(2) : e;
	return t.startsWith(` `) ? t.slice(1) : t;
}
function yk(e) {
	let t = e.trim();
	return t.startsWith(`==`) && (t = t.slice(2)), t.endsWith(`==`) && (t = t.slice(0, -2)), t.trim();
}
var bk = class {
	st;
	maxNodes;
	maxEdges;
	title;
	accTitle;
	accDescr;
	starter;
	hasImplicitStarter = !1;
	lateAliases = [];
	creationLabels = /* @__PURE__ */ new Map();
	participantBeforeDeclaration(e) {
		let t = this.byId.get(e), n = this.emojiById.get(e);
		return t && {
			...t,
			...n === void 0 ? {} : { emoji: n }
		};
	}
	participantList = [];
	byId = /* @__PURE__ */ new Map();
	emojiById = /* @__PURE__ */ new Map();
	groupList = [];
	participantMentions = /* @__PURE__ */ new Map();
	edgeCounts = /* @__PURE__ */ new Map();
	fragmentCounts = /* @__PURE__ */ new Map();
	groupCount = 0;
	refCount = 0;
	dividerCount = 0;
	stmtCount = 0;
	totalEdges = 0;
	constructor(e, t, n) {
		this.st = e, this.maxNodes = t, this.maxEdges = n;
	}
	topLevelCaller() {
		return this.starter === void 0 ? (this.hasImplicitStarter = !0, sk) : this.starter;
	}
	participantAstId(e) {
		return pr(this.participantMentions, `p:${lk(e)}`);
	}
	messageAstId(e, t, n) {
		this.totalEdges++, c(this.st.diagnostics, `maxEdges`, this.totalEdges, this.maxEdges, `messages`, n);
		let r = `m:${lk(e)}>${lk(t)}`, i = (this.edgeCounts.get(r) ?? 0) + 1;
		return this.edgeCounts.set(r, i), i === 1 ? r : `${r}#${i}`;
	}
	fragmentAstId(e) {
		let t = (this.fragmentCounts.get(e) ?? 0) + 1;
		return this.fragmentCounts.set(e, t), `f:${e}#${t}`;
	}
	groupAstId() {
		return `g:${++this.groupCount}`;
	}
	refAstId() {
		return `ref:${++this.refCount}`;
	}
	dividerAstId() {
		return `div:${++this.dividerCount}`;
	}
	stmtAstId() {
		return `st:${++this.stmtCount}`;
	}
	reportUnclosedString(e) {
		this.st.diagnostics.error(SO, "Unclosed string literal; add a closing `\"` before the end of the line.", e);
	}
	refParticipant(e, t) {
		let n = this.participantAstId(e);
		if (this.byId.get(e)) this.st.symbol(e, `participant`, t, `ref`);
		else {
			let r = {
				id: e,
				label: e,
				kind: `participant`,
				explicit: !1,
				ast: n
			};
			this.byId.set(e, r), this.participantList.push(r), c(this.st.diagnostics, `maxNodes`, this.participantList.length, this.maxNodes, `participants`, t), this.st.symbol(e, `participant`, t, `def`);
		}
		return n;
	}
	noteEmoji(e, t) {
		this.emojiById.has(e) || this.emojiById.set(e, t);
	}
	declareParticipant(e) {
		let t = this.participantAstId(e.id), n = this.byId.get(e.id), r = n === void 0;
		return n ? (n.explicit = !0, e.label !== void 0 && (n.label = e.label), e.kind !== void 0 && e.kind !== `participant` && (n.kind = e.kind)) : (n = {
			id: e.id,
			label: e.label ?? e.id,
			kind: e.kind ?? `participant`,
			explicit: !0,
			ast: t
		}, this.byId.set(e.id, n), this.participantList.push(n), c(this.st.diagnostics, `maxNodes`, this.participantList.length, this.maxNodes, `participants`, e.nameRange)), this.applyDeclFields(n, e), this.st.symbol(e.id, `participant`, e.nameRange, r ? `def` : `ref`), {
			ast: t,
			label: n.label
		};
	}
	applyDeclFields(e, t) {
		t.annotator !== void 0 && (e.annotator = t.annotator), t.stereotype !== void 0 && (e.stereotype = t.stereotype), t.color !== void 0 && (e.color = t.color), t.width !== void 0 && (e.width = t.width), t.groupId !== void 0 && (e.groupId = t.groupId), t.isStarter && this.markStarter(e, t.nameRange);
	}
	setStarter(e, t) {
		let { ast: n } = this.declareParticipant({
			id: e,
			kind: `starter`,
			isStarter: !0,
			nameRange: t
		});
		return n;
	}
	markStarter(e, t) {
		this.starter !== void 0 && this.starter !== e.id && this.st.diagnostics.warning(EO, `Starter \`${this.starter}\` was already declared; \`${e.id}\` replaces it.`, t), e.isStarter = !0, this.starter = e.id;
	}
	markCreated(e, t) {
		let n = this.byId.get(e);
		n && n.createdBy === void 0 && (n.createdBy = t);
	}
	addGroup(e) {
		this.groupList.push(e);
	}
	get edgeCount() {
		return this.totalEdges;
	}
	build(e, t) {
		let n = this.participantList.map((e) => ({
			id: e.id,
			label: e.label,
			kind: e.kind,
			...e.annotator === void 0 ? {} : { annotator: e.annotator },
			...e.stereotype === void 0 ? {} : { stereotype: e.stereotype },
			...e.color === void 0 ? {} : { color: e.color },
			...this.emojiById.has(e.id) ? { emoji: this.emojiById.get(e.id) } : {},
			...e.width === void 0 ? {} : { width: e.width },
			...e.groupId === void 0 ? {} : { groupId: e.groupId },
			...e.isStarter === void 0 ? {} : { isStarter: e.isStarter },
			explicit: e.explicit,
			...e.createdBy === void 0 ? {} : { createdBy: e.createdBy },
			ast: e.ast
		})), r = this.title ?? t;
		return {
			...r === void 0 ? {} : { title: r },
			...this.starter === void 0 ? {} : { starter: this.starter },
			hasImplicitStarter: this.hasImplicitStarter,
			...this.lateAliases.length || this.creationLabels.size ? { coreRecovery: {
				lateAliases: this.lateAliases,
				creationLabels: Object.fromEntries(this.creationLabels)
			} } : {},
			participants: n,
			groups: this.groupList,
			statements: e,
			...this.accTitle === void 0 ? {} : { accTitle: this.accTitle },
			...this.accDescr === void 0 ? {} : { accDescr: this.accDescr },
			warnings: _r(this.st)
		};
	}
};
const xk = 5.15, Sk = 3.25, Ck = .5, wk = 1e4, Tk = {
	sync: {
		height: 31,
		labelBaseline: 13,
		arrowTop: 15
	},
	async: {
		height: 44,
		labelBaseline: 15,
		arrowTop: 20
	}
}, Ek = {
	defaultActorMargin: 20,
	minActorMargin: 10,
	participantMinWidth: 80,
	participantMinHeight: 40,
	participantPadX: 8,
	participantPadY: 2,
	participantLineGap: 4,
	starterWidth: 80,
	starterRadius: 5,
	glyphClassicHeight: 24,
	glyphLabelGap: 6,
	groupPadX: 10,
	groupPadTop: 12,
	groupPadBottom: 16,
	groupLabelGap: 8,
	firstRowGap: 4,
	messageRowGap: 16.5,
	messageLabelGap: .5,
	messageLabelPadX: 25,
	selfLoopReach: 29,
	selfLoopDrop: 13,
	selfLoopAfterGap: 14,
	activationWidth: 15,
	activationStepX: 7,
	activationMinHeight: 24,
	activationPadBottom: 12,
	commentPadX: 12,
	commentPadY: 8,
	commentGapY: 14,
	commentMaxWidth: 260,
	fragmentPadX: 10,
	fragmentPadTop: 10,
	fragmentPadBottom: 14,
	fragmentNestStepX: 12,
	fragmentTabPadX: 10,
	fragmentTabHeight: 22,
	fragmentGuardGapX: 10,
	fragmentSectionGapY: 12,
	fragmentSectionHeaderH: 22,
	fragmentAfterGap: 14,
	refHeight: 54,
	refPadX: 16,
	refGapY: 16,
	dividerPadX: 14,
	dividerPadY: 6,
	dividerGapY: 18,
	titleGapY: 18,
	diagramMarginX: 21,
	diagramMarginY: 12,
	footerGapY: 16,
	numberRadius: 9,
	numberOffsetX: 14,
	arrowGap: 0,
	emptyWidth: 200,
	emptyHeight: 80
}, eA = {
	defaultActorMargin: 6,
	minActorMargin: 4,
	participantMinWidth: 5,
	participantMinHeight: 3,
	participantPadX: 2,
	participantPadY: 1,
	participantLineGap: 0,
	starterWidth: 5,
	starterRadius: 1,
	glyphClassicHeight: 0,
	glyphLabelGap: 0,
	groupPadX: 2,
	groupPadTop: 2,
	groupPadBottom: 1,
	groupLabelGap: 1,
	firstRowGap: 2,
	messageRowGap: 2,
	messageLabelGap: 1,
	messageLabelPadX: 4,
	selfLoopReach: 4,
	selfLoopDrop: 2,
	selfLoopAfterGap: 1,
	activationWidth: 2,
	activationStepX: 1,
	activationMinHeight: 2,
	activationPadBottom: 1,
	commentPadX: 2,
	commentPadY: 1,
	commentGapY: 1,
	commentMaxWidth: 40,
	fragmentPadX: 2,
	fragmentPadTop: 1,
	fragmentPadBottom: 1,
	fragmentNestStepX: 2,
	fragmentTabPadX: 1,
	fragmentTabHeight: 1,
	fragmentGuardGapX: 2,
	fragmentSectionGapY: 1,
	fragmentSectionHeaderH: 2,
	fragmentAfterGap: 1,
	refHeight: 3,
	refPadX: 2,
	refGapY: 1,
	dividerPadX: 2,
	dividerPadY: 0,
	dividerGapY: 2,
	titleGapY: 1,
	diagramMarginX: 1,
	diagramMarginY: 1,
	footerGapY: 2,
	numberRadius: 0,
	numberOffsetX: 0,
	arrowGap: 0,
	emptyWidth: 12,
	emptyHeight: 4
};
function tA(e, t) {
	if (!e) return 0;
	let n = e.number(t);
	return Number.isFinite(n) && n > 0 ? Math.min(n, wk) : 0;
}
function nA(e, t, n) {
	let r = e.id === `cell`, i = r ? eA : Ek, a = ft(t?.actorMargin, 0, wk, !0), o = a === void 0 ? i.defaultActorMargin : ge(e, a, `x`, i.minActorMargin), s = r ? 0 : tA(n, `zenumlActorRadius`), c = r ? 0 : tA(n, `zenumlGlyphBand`), { defaultActorMargin: l, minActorMargin: u, ...d } = i;
	return {
		...d,
		cells: r,
		actorMargin: o,
		mirrorActors: t?.mirrorActors === !0,
		showSequenceNumbers: t?.showSequenceNumbers === !0,
		actorRadius: s,
		glyphBand: c
	};
}
function rA(e) {
	let t = e.theme.value(`zenumlFontFamily`), n = e.units.id === `cell` ? 1 : e.theme.number(`fontSize`), r = Number.isFinite(n) && n > 0 ? n : 14, i = e.units.id === `cell` ? 1 : Math.max(11, Math.round(r * .85)), a = e.units.id === `cell` ? 1 : r;
	return {
		main: {
			family: t,
			size: e.units.id === `cell` ? r : r + 1,
			weight: 400
		},
		small: {
			family: t,
			size: i,
			weight: 400
		},
		bold: {
			family: t,
			size: r,
			weight: e.units.id === `cell` ? 700 : 400
		},
		title: {
			family: t,
			size: a,
			weight: 400
		}
	};
}
function iA(e, t, n, r = 1 / 0, i, a = !0) {
	let o = nn(a ? ok(e) : e, void 0, n);
	return ve(o.text, t, r, n.measurer, {
		...o,
		inline: n.inline,
		role: i
	});
}
function aA(e) {
	let { attrs: t, ...n } = e, { "font-family": r, ...i } = t ?? {};
	return {
		...n,
		...Object.keys(i).length ? { attrs: i } : {},
		style: e.style & ~pe.Mono
	};
}
function oA(e, t, n) {
	let r = nn(e, { markdown: !0 }, n), i = ve(r.text, t, 1 / 0, n.measurer, r);
	if (i.lines.some((e) => e.some((e) => e.kind === `box`)) || !i.lines.some((e) => e.some((e) => e.style & pe.Mono))) return i;
	let a = [], o = [], s = i.lines.map((e, r) => {
		let s = [], c = [], l = i.indents[r] ?? 0, u = 0;
		for (let r of e) {
			if (!r.text && r.kind !== `box`) continue;
			if (!(r.style & pe.Mono)) {
				s.push(u ? {
					...r,
					dx: u
				} : r), l += r.width, u = 0;
				continue;
			}
			let e = aA(r), i = n.measurer.width(e.text, t, e.style), a = l;
			s.push({
				...e,
				width: i,
				isolated: !0,
				dx: u + 2
			}), l += 4 + i, u = 2, c.push({
				x: a,
				width: l - a
			});
		}
		return a.push(c), o.push(l), s;
	});
	return {
		...i,
		lines: s,
		codeBoxes: a,
		widths: o,
		width: Math.max(0, ...o)
	};
}
function sA(e, t, n, r) {
	let i = e.trim();
	if (i.length === 0) return 0;
	let a = n.measurer.width(i, t, 0);
	return r === `column-gap` ? Math.round(a) : a;
}
function cA(e, t, n, r = !0) {
	let i = r ? e.toUpperCase() : e, a = r ? Math.round(t.size * 70) / 100 : t.size;
	return {
		text: i,
		fontSize: a,
		width: sA(i, {
			...t,
			size: a
		}, n, `svg`)
	};
}
function lA(e) {
	return e.replace(/\s+/g, ` `).replace(/ ?([,;.]) ?/g, `$1`).replace(/ ?(\() ?| ?(\))/g, `$1$2`).trimEnd();
}
function uA(e, t = !0) {
	if (e.args === void 0) return e.method;
	let n = `${e.method}(${e.args})`;
	return t ? n : lA(n);
}
function dA(e, t = !0) {
	let n = e.args ?? ``;
	return t ? `new ${e.assignee === void 0 ? e.to : e.to.slice(e.assignee.length + 1)}(${n})` : `«${lA(`(${n})`).slice(1, -1) || `create`}»`;
}
function fA(e) {
	return e.assignee !== void 0 && e.from !== e.to ? e.assignee : void 0;
}
function pA(e, t) {
	return t ? Math.ceil(e) : e;
}
function mA(e, t) {
	return t ? Math.floor(e / 2) : e / 2;
}
function hA(e, t, n) {
	let { tabLabel: r, customTitle: i } = e;
	return cA(!i && r === `tcf` ? `try` : r, t.bold, n, !i);
}
function gA(e, t = 0) {
	return e === void 0 ? 0 : t + 14;
}
function _A(e, t, n, r) {
	return {
		...e,
		width: 26 + gA(n, r) + t + 4 + 10,
		height: 25
	};
}
function vA(e, t, n) {
	return {
		x: 1,
		y: 1,
		width: sA(ok(e.replace(/\s+/gu, ` `)), t.title, n, `svg`) + 8 + 10,
		height: 33
	};
}
function yA(e) {
	return ok(/^"(?:[^"\\]|\\.|"")*"$/u.test(e) ? _k(e).value : e);
}
function bA(e) {
	return (e - 8) / 2;
}
const $ = {
	Header: 16,
	Title: 17,
	TitleText: 18,
	AccTitle: 19,
	AccDescr: 20,
	ZenComment: 21,
	Divider: 22,
	Stereotype: 23,
	Wrapper: 24,
	Annotator: 25,
	Color: 26,
	As: 27,
	Group: 28,
	New: 29,
	Return: 30,
	If: 31,
	Else: 32,
	While: 33,
	For: 34,
	ForEach: 35,
	Loop: 36,
	Opt: 37,
	Par: 38,
	Try: 39,
	Catch: 40,
	Finally: 41,
	Critical: 42,
	Section: 43,
	Ref: 44,
	Modifier: 45,
	Literal: 46,
	ReturnArrow: 47,
	Arrow: 48,
	Op: 49,
	Equals: 50,
	LBrace: 51,
	RBrace: 52,
	LParen: 53,
	RParen: 54,
	Dot: 55,
	Comma: 56,
	Colon: 57,
	Semi: 58,
	AsyncText: 59,
	String: 60,
	Number: 61,
	Ident: 62,
	Emoji: 63
}, xA = k(D.Comment, D.Directive, D.Space, $.Emoji), SA = k($.Catch, $.Finally, $.RBrace);
function CA(e, t) {
	let n = [], r = 0, i = 0;
	for (let a = t; a < e.length; a++) {
		let t = e.kind[a];
		t === $.LParen && i++, i > 0 ? t === $.RParen && i-- : r === 0 && SA[t] === 1 ? n.push(a) : (t === $.LBrace && r++, t === $.RBrace && r--);
	}
	return n;
}
function wA(e, t) {
	let n = t + 1;
	for (; n < e.length; n++) {
		let t = e.charCodeAt(n);
		if (t === 93) break;
		if (t === 91 || t === 10 || t === 13) return -1;
	}
	if (n >= e.length || n === t + 1) return -1;
	let r = n + 1, i = r;
	for (; e.charCodeAt(i) === 32 || e.charCodeAt(i) === 9;) i++;
	let a = e.charCodeAt(i);
	return ej(a) || a === 34 ? r : -1;
}
const TA = {
	zenuml: $.Header,
	as: $.As,
	group: $.Group,
	new: $.New,
	return: $.Return,
	if: $.If,
	else: $.Else,
	while: $.While,
	for: $.For,
	forEach: $.ForEach,
	foreach: $.ForEach,
	loop: $.Loop,
	opt: $.Opt,
	par: $.Par,
	try: $.Try,
	catch: $.Catch,
	finally: $.Finally,
	critical: $.Critical,
	section: $.Section,
	frame: $.Section,
	ref: $.Ref,
	const: $.Modifier,
	readonly: $.Modifier,
	static: $.Modifier,
	await: $.Modifier,
	true: $.Literal,
	false: $.Literal,
	null: $.Literal,
	nil: $.Literal
}, EA = /* @__PURE__ */ new Set([
	`@startuml`,
	`@enduml`,
	`@startzenuml`,
	`@endzenuml`
]), ej = (e) => _(e) || e === 95 || e === 36 || Ct(e), tj = (e) => ej(e) || g(e), nj = (e) => _(e) || g(e) || e === 95 || e === 45;
function rj(e, t, n) {
	let r = T(e, t, h), i = e.charCodeAt(r);
	if (i === 58) return function(e, t) {
		let n = S(e, t), r = e.indexOf(`%%`, t);
		return r >= 0 && r < n ? r : n;
	}(e, r + 1);
	if (!n || i !== 123) return -1;
	let a = e.indexOf(`}`, r + 1);
	return a < 0 ? e.length : a + 1;
}
function ij(e, t) {
	let n = S(e, t);
	for (let r = t + 1; r < n; r++) {
		let n = e.charCodeAt(r);
		if (n === 92) r++;
		else if (n === 34) {
			if (r > t + 1 && e.charCodeAt(r + 1) === 34) r++;
			else return r + 1;
		}
	}
	return n;
}
function aj(e, t) {
	let n = e.indexOf(`*/`, t + 2);
	return n < 0 ? e.length : n + 2;
}
function oj(e, t) {
	let n = t;
	for (; n < e.length;) {
		let t = e.charCodeAt(n);
		if (tj(t)) n++;
		else if (t === 45 && tj(e.charCodeAt(n + 1))) n++;
		else break;
	}
	return n;
}
function sj(e, t) {
	let n = T(e, t + 1, St), r = n - (t + 1);
	if (r >= 3 && r <= 8 && !tj(e.charCodeAt(n))) return n;
	let i = T(e, t + 1, _);
	return i > t + 1 && !tj(e.charCodeAt(i)) ? i : -1;
}
function cj(e, t) {
	let n = T(e, t, g);
	return ej(e.charCodeAt(n)) ? {
		kind: $.Ident,
		end: oj(e, n)
	} : e.charCodeAt(n) === 46 && g(e.charCodeAt(n + 1)) ? {
		kind: $.Number,
		end: T(e, n + 1, g)
	} : {
		kind: $.Number,
		end: n
	};
}
const lj = /* @__PURE__ */ new Set([
	61,
	46,
	40,
	58
]);
function uj(e, t) {
	let n = T(e, t, h);
	if (n >= e.length) return !0;
	let r = e.charCodeAt(n);
	if (r === 10 || r === 13) return !0;
	if (n === t || lj.has(r)) return !1;
	if (r !== 45) return !0;
	let i = e.charCodeAt(n + 1);
	return i !== 62 && i !== 45;
}
const dj = /* @__PURE__ */ new Set([
	`==`,
	`!=`,
	`<=`,
	`>=`,
	`&&`,
	`||`
]), fj = {
	46: $.Dot,
	44: $.Comma,
	59: $.Semi,
	61: $.Equals,
	60: $.Op,
	62: $.Op,
	33: $.Op,
	43: $.Op,
	45: $.Op,
	42: $.Op,
	47: $.Op,
	37: $.Op
}, pj = /* @__PURE__ */ new Map([
	[$.String, `string`],
	[$.TitleText, `titleText`],
	[$.AsyncText, `asyncMsg`],
	[$.ZenComment, `comment`],
	[$.AccTitle, `accessibility`],
	[$.AccDescr, `accessibility`]
]);
function mj(e, t, n) {
	let r = S(e, t);
	if (n === 0) return r;
	let i = t, a = 0;
	for (; i < r;) {
		let t = e.charCodeAt(i);
		if (t === 123) a++;
		else if (t === 125) {
			if (a === 0) break;
			a--;
		}
		i++;
	}
	for (; i > t && h(e.charCodeAt(i - 1));) i--;
	return i;
}
var hj = class {
	src;
	probe;
	parenDepth = 0;
	braceDepth = 0;
	lineMode;
	atLineStart = !0;
	stepMode = `INITIAL`;
	directiveEnd;
	writer = new st();
	constructor(e, t, n) {
		this.src = e, this.probe = n, this.directiveEnd = new Map(t.map((e) => [e.start, e.end]));
	}
	currentMode() {
		return this.lineMode === void 0 ? this.parenDepth > 0 ? `paren` : `INITIAL` : this.lineMode;
	}
	emit(e, t, n) {
		if (n !== void 0 && this.writer.push(n, e, t), this.probe) {
			let r = n === void 0 ? this.stepMode : pj.get(n) ?? this.stepMode;
			this.probe.lexed(e, t, r);
		}
		return t;
	}
	run(e) {
		let t = e;
		for (; t < this.src.length;) this.stepMode = this.currentMode(), t = this.step(t);
		return this.probe?.lexed(t, t, this.currentMode()), this.writer.finish(this.src);
	}
	step(e) {
		let t = this.src.charCodeAt(e);
		if (this.lineMode !== void 0) return this.stepLineMode(e, t);
		let n = this.stepWhitespace(e, t);
		if (n >= 0) return n;
		let r = this.atLineStart;
		return this.atLineStart = !1, this.stepCode(e, t, r);
	}
	stepWhitespace(e, t) {
		if (h(t)) return this.emit(e, T(this.src, e, h));
		let n = C(this.src, e);
		return n === 0 ? -1 : (this.atLineStart = !0, this.emit(e, e + n, D.Newline));
	}
	stepLineMode(e, t) {
		let { src: n } = this, r = C(n, e);
		if (r > 0) return this.lineMode = void 0, this.atLineStart = !0, this.emit(e, e + r, D.Newline);
		if (h(t)) return this.emit(e, T(n, e, h));
		if (this.lineMode === `asyncMsg` && t === 125 && this.braceDepth > 0) return this.lineMode = void 0, this.braceDepth--, this.emit(e, e + 1, $.RBrace);
		let i = this.lineMode;
		return this.lineMode = void 0, i === `titleText` ? this.emit(e, S(n, e), $.TitleText) : this.emit(e, mj(n, e, this.braceDepth), $.AsyncText);
	}
	stepCode(e, t, n) {
		let r = this.scanCommentsOrDirectives(e, t) ?? this.scanSpecialPrefixes(e, t, n) ?? this.scanPunctuationOrOps(e, t);
		if (r !== void 0) return r;
		if (t === 34) return this.emit(e, ij(this.src, e), $.String);
		if (g(t)) {
			let t = cj(this.src, e);
			return this.emit(e, t.end, t.kind);
		}
		return ej(t) ? this.scanWord(e, n) : this.emit(e, dt(this.src, e), D.Error);
	}
	scanCommentsOrDirectives(e, t) {
		let { src: n } = this;
		if (t === 37 && n.charCodeAt(e + 1) === 37) {
			let t = this.directiveEnd.get(e);
			return this.emit(e, t ?? S(n, e), t === void 0 ? D.Comment : D.Directive);
		}
		if (t !== 47) return;
		let r = n.charCodeAt(e + 1);
		if (r === 47) return this.emit(e, S(n, e), $.ZenComment);
		if (r === 42) return this.emit(e, aj(n, e), D.Comment);
	}
	scanSpecialPrefixes(e, t, n) {
		if (t === 61) return this.scanDivider(e, n);
		if (t === 60) return this.scanStereotype(e);
		if (t === 64) return this.scanAnnotator(e);
		if (t === 35) return this.scanColor(e);
		if (t === 91) return this.scanEmoji(e);
	}
	scanDivider(e, t) {
		if (!(!t || this.parenDepth > 0 || this.src.charCodeAt(e + 1) !== 61)) return this.emit(e, S(this.src, e), $.Divider);
	}
	stereotypeLineEnd = -1;
	stereotypeClose = -1;
	scanStereotype(e) {
		if (this.src.charCodeAt(e + 1) !== 60) return;
		let t = e + 2;
		if (e >= this.stereotypeLineEnd && (this.stereotypeLineEnd = S(this.src, e), this.stereotypeClose = e), this.stereotypeClose < t) {
			let e = t;
			for (; e < this.stereotypeLineEnd && (this.src.charCodeAt(e) !== 62 || this.src.charCodeAt(e + 1) !== 62);) e++;
			this.stereotypeClose = e;
		}
		if (this.stereotypeClose < this.stereotypeLineEnd && this.stereotypeClose > t) return this.emit(e, this.stereotypeClose + 2, $.Stereotype);
		let n = t;
		for (; n < this.stereotypeLineEnd && /\s/.test(this.src.charAt(n));) n++;
		return n === this.stereotypeLineEnd ? this.emit(e, t, $.Stereotype) : void 0;
	}
	scanAnnotator(e) {
		let t = this.src.charCodeAt(e + 1);
		if (!_(t) && t !== 95) return;
		let n = T(this.src, e + 1, nj), r = this.src.slice(e, n).toLowerCase();
		return this.emit(e, n, EA.has(r) ? $.Wrapper : $.Annotator);
	}
	scanEmoji(e) {
		let t = wA(this.src, e);
		return t > 0 ? this.emit(e, t, $.Emoji) : void 0;
	}
	scanColor(e) {
		let t = sj(this.src, e);
		return t > 0 ? this.emit(e, t, $.Color) : void 0;
	}
	scanPunctuationOrOps(e, t) {
		let { src: n } = this, r = n.charCodeAt(e + 1);
		return t === 45 && r === 45 && n.charCodeAt(e + 2) === 62 ? this.emit(e, e + 3, $.ReturnArrow) : t === 45 && r === 62 ? this.emit(e, e + 2, $.Arrow) : dj.has(n.slice(e, e + 2)) ? this.emit(e, e + 2, $.Op) : this.scanSinglePunctuation(e, t);
	}
	scanSinglePunctuation(e, t) {
		let n = fj[t];
		if (n !== void 0) return this.emit(e, e + 1, n);
		if (t === 123 || t === 125) return this.emitBrace(e, t === 123);
		if (t === 40 || t === 41) return this.emitParen(e, t === 40);
		if (t === 58) return this.parenDepth === 0 && (this.lineMode = `asyncMsg`), this.emit(e, e + 1, $.Colon);
	}
	emitBrace(e, t) {
		return t ? this.braceDepth++ : this.braceDepth > 0 && this.braceDepth--, this.emit(e, e + 1, t ? $.LBrace : $.RBrace);
	}
	emitParen(e, t) {
		return t ? this.parenDepth++ : this.parenDepth > 0 && this.parenDepth--, this.emit(e, e + 1, t ? $.LParen : $.RParen);
	}
	scanWord(e, t) {
		let n = oj(this.src, e), r = this.src.slice(e, n);
		if (this.parenDepth === 0) {
			let i = this.scanLineWord(e, n, r, t);
			if (i !== void 0) return i;
		}
		return this.emit(e, n, TA[r] ?? $.Ident);
	}
	scanLineWord(e, t, n, r) {
		if (n === `accTitle` || n === `accDescr`) {
			let r = rj(this.src, t, n === `accDescr`);
			return r > 0 ? this.emit(e, r, n === `accTitle` ? $.AccTitle : $.AccDescr) : void 0;
		}
		if (r && n === `title` && uj(this.src, t)) return this.lineMode = `titleText`, this.emit(e, t, $.Title);
	}
};
function gj(e, t, n, r) {
	return new hj(e, n, r).run(t);
}
const _j = /^([\p{L}_][\p{L}\p{N}_]*)\s*\[\s*[0-9]+\s*\](?:\s*,\s*(\[[a-z_][a-z0-9_-]*\]\s*)?([\p{L}_][\p{L}\p{N}_]*))?$/iu;
function vj(e) {
	if (e.assignee || e.hasBlock || e.from === e.to || !e.args || !e.method) return null;
	let t = _j.exec(e.args);
	if (!t) return null;
	for (let e of [t[1], t[3]]) if (e !== void 0 && gj(e, 0, []).kind[0] !== $.Ident) return null;
	return t;
}
function yj(e, t, n) {
	if (!(n <= t)) throw new i(e, t, n, `Core compatibility exceeds the ${e === `maxEdges` ? `message` : `participant`} limit.`);
}
function bj(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = e.hasImplicitStarter, l = 0;
	for (let t of e.coreRecovery?.lateAliases ?? []) {
		let e = s.get(t.after) ?? [];
		e.push(t), s.set(t.after, e), o.has(t.name) || o.set(t.name, t.previous);
	}
	function u(t, n, r) {
		let i = r ?? e.starter ?? `_STARTER_`;
		return i === `_STARTER_` && (c = !0), l++, {
			kind: `sync`,
			ast: t,
			from: i,
			to: i,
			method: n,
			statements: [],
			...!r && e.starter !== void 0 ? { targetsVirtualStarter: !0 } : {}
		};
	}
	function d(e, t, i) {
		let { args: a, ...o } = e, [, s, c, l] = t, d = e.ast + `:core-method`, f = e.ast + `:core-index-name`;
		n.set(d, e.ast), n.set(f, e.ast), r.set(f, 3);
		let p = [
			{
				...o,
				method: ``
			},
			u(d, e.method + `(`, i),
			u(f, s, i)
		];
		if (l !== void 0) {
			let t = e.ast + `:core-index-tail`;
			n.set(t, e.ast);
			let r = c ? c.trimEnd() + ` ` : ``;
			p.push(u(t, r + l, i));
		}
		return p;
	}
	function f(t, n) {
		let r = e.coreRecovery?.creationLabels[t.ast];
		if (t.kind === `create` && r !== void 0) return i.add(t.to), [{
			...u(t.ast, r, n),
			...t.args === void 0 ? {} : { args: t.args },
			...t.comment === void 0 ? {} : { comment: t.comment }
		}];
		`from` in t && (a.add(t.from), a.add(t.to), l++);
		let o = t.kind === `sync` ? vj(t) : null;
		return t.kind === `sync` && o ? d(t, o, n) : t.kind === `sync` || t.kind === `create` ? [{
			...t,
			statements: p(t.statements, t.to)
		}] : t.kind === `fragment` ? [{
			...t,
			sections: t.sections.map((e) => ({
				...e,
				statements: p(e.statements, n)
			}))
		}] : (t.kind === `ref` && t.participants.forEach((e) => a.add(e)), [t]);
	}
	function p(e, t) {
		return e.flatMap((e) => {
			let r = f(e, t);
			for (let i of s.get(e.ast) ?? []) {
				let e = i.ast + `:core-name`, a = i.ast + `:core-alias`;
				n.set(e, i.ast), n.set(a, i.ast), r.push(u(e, i.name, t), u(a, i.label, t));
			}
			return r;
		});
	}
	let m = p(e.statements);
	yj(`maxEdges`, t.maxEdges, l);
	let h = e.participants.flatMap((t) => {
		if (o.has(t.id)) {
			let e = o.get(t.id);
			return e ? [e] : a.has(t.id) ? [{
				id: t.id,
				ast: t.ast,
				label: t.id,
				kind: `participant`,
				explicit: !1
			}] : [];
		}
		if (i.has(t.id) && !t.explicit && !a.has(t.id)) return [];
		if (t.createdBy && e.coreRecovery?.creationLabels[t.createdBy] !== void 0) {
			let { createdBy: e, ...n } = t;
			return [n];
		}
		return [t];
	});
	return yj(`maxNodes`, t.maxNodes, h.length), {
		model: {
			...e,
			statements: m,
			participants: h,
			hasImplicitStarter: c
		},
		source: n,
		emptyAfter: r
	};
}
function xj(e) {
	return e.rect.y + e.rect.height;
}
function Sj(e, t) {
	return e.rect.y <= t.rect.y && xj(e) >= xj(t);
}
function Cj(e, t, n) {
	let r = Math.ceil(e.tabRect.width) + 22, i = (e, r) => Math.ceil(10 + sA(ok(e), t.bold, n, `svg`) + r + (r && e ? 4 : 0));
	e.guardCondition && (r = Math.max(r, i(e.guardCondition, e.guardHeading?.width ?? 0)));
	for (let t of e.sections) (t.kind === `catch` || t.kind === `finally`) && (r = Math.max(r, (t.keyword?.width ?? 0) + (t.conditionWidth ?? 0) + 18));
	if (e.fragment === `alt`) for (let t of e.sections) r = Math.max(r, i(t.condition ?? ``, t.keyword?.width ?? 0));
	return r;
}
function wj(e, t, n, r) {
	let i = t.columns.at(-1);
	if (!i) return 0;
	let a = i.centerX + (i.slotWidth ?? i.width) / 2, o = 0;
	function s(e, i) {
		if (!(`from` in e)) return;
		let s = e.kind === `return` && !e.explicitArrow && e.from === i;
		if (e.from !== e.to && !s || e.kind === `sync` && e.targetsVirtualStarter) return;
		let c = t.byId.get(e.from);
		if (!c) return;
		let l = Tj(e), u = e.kind === `create` ? (c.slotWidth ?? c.width) / 2 : 0, d = sA(l, n.main, r, `column-gap`) + u;
		o = Math.max(o, d - (a - c.centerX));
	}
	function c(e, t) {
		for (let n of e) {
			if (n.kind === `fragment`) for (let e of n.sections) c(e.statements, t);
			`statements` in n && c(n.statements, n.kind === `create` ? n.to : void 0), s(n, t);
		}
	}
	return c(e), Math.max(100, a) + o;
}
function Tj(e) {
	if (!(`statements` in e)) return e.label;
	let t = e.kind === `create` ? dA(e, !1) : uA(e, !1);
	return e.assignee === void 0 ? t : `${[e.assignee, e.assigneeType].filter(Boolean).join(`:`)} = ${t}`;
}
function Ej(e, t) {
	let n = t;
	for (let t of e) t.selfLoop || (n = Math.max(n, t.labelX + t.labelBox.width / 2 + 10));
	return n;
}
function eM(e, t, n, r) {
	let i = 0;
	for (let a of e) {
		if (!a.selfLoop) continue;
		let e = a.selfAssignment?.signatureX ?? a.fromX + 6, o = sA(ok(a.label), n.main, r, `svg`), s = Math.round(Math.max(a.fromX + 29.5, e + o)) + 10;
		i = Math.max(i, s);
		let c, l = a.coreSelfTop ?? a.y;
		r.spend?.(t.length);
		for (let e of t) {
			let t = e.fragment;
			l >= t.rect.y && a.selfLoop.bottom <= xj(t) && (!c || t.rect.height < c.fragment.rect.height) && (c = e);
		}
		c && (c.right = Math.max(c.right, s));
	}
	return i;
}
function tM(e, t, n, r, i) {
	let a = t, o = e.fragments.map((e) => ({
		fragment: e,
		right: e.rect.x + e.rect.width,
		depth: 0
	}));
	a = Ej(e.messages, a), i.spend?.(2 * o.length * o.length), function(e) {
		for (let t of e) for (let n of e) n !== t && Sj(n.fragment, t.fragment) && n.fragment.rect.x <= t.fragment.rect.x && n.right >= t.right && t.depth++;
	}(o);
	for (let e of o) {
		let t = a + n - e.depth * 10;
		e.right >= t - 20 && e.right < t && (e.right = t);
	}
	a = Math.max(a, eM(e.messages, o, r, i) - n);
	for (let e of [...o].sort((e, t) => e.fragment.rect.height - t.fragment.rect.height)) {
		let { fragment: t } = e;
		e.right = Math.max(e.right, t.rect.x + Cj(t, r, i), t.tabRect.x + t.tabRect.width);
		for (let n of o) {
			let { fragment: r } = n;
			r.rect.y < t.rect.y && r.rect.x <= t.rect.x && Sj(r, t) && (n.right = Math.max(n.right, e.right + 10));
		}
		a = Math.max(a, e.right - n);
	}
	return {
		right: a,
		fragments: o.map(({ fragment: e, right: t }) => ({
			...e,
			rect: {
				...e.rect,
				width: t - e.rect.x
			}
		}))
	};
}
function nM(e, t) {
	let n = 1 / 0, r = -1 / 0, i = 1 / 0;
	for (let t of e) n = Math.min(n, t.x), r = Math.max(r, t.x + t.width), i = Math.min(i, t.topY);
	let a = n + -2, o = i - 20 + 1.5;
	return {
		x: a,
		y: o,
		width: r - n - -4,
		height: Math.max(0, t - o)
	};
}
const rM = new Set(`amazonapigatewayendpoint.amazonathenadatasource.amazonblockchain.amazonbraketchandelier.amazonbraketchip.amazonbraketmanagedsimulator.amazonbraketnoisesimulator.amazonbraketqpu.amazonbraketsimulator.amazonbraketsimulator1.amazonbraketsimulator2.amazonbraketsimulator3.amazonbraketsimulator4.amazonbraketstatevector.amazonbrakettensornetwork.amazoncloudfrontdistribution.amazoncloudfrontedgelocation.amazoncloudfrontfunctions.amazoncloudfrontstreaming.amazoncloudsearchsearchdocuments.amazoncloudwatchalarm.amazoncloudwatchdataprotection.amazoncloudwatcheventevent.amazoncloudwatcheventtime.amazoncloudwatchevidently.amazoncloudwatchlogs.amazoncloudwatchmetricsinsights.amazoncloudwatchobservability.amazoncloudwatchrule.amazoncloudwatchrum.amazoncloudwatchsynthetics.amazondatzonebusinessdatacatalog.amazondatzonedataportal.amazondatzonedataprojects.amazondax.amazondevopsguruinsights.amazondocdbelasticclusters.amazondynamodbaccesstable.amazondynamodbattribute.amazondynamodbattributes.amazondynamodbglobal.amazondynamodbitem.amazondynamodbitems.amazondynamodbstream.amazondynamodbtable.amazondynamodbtblclass.amazoneaelasticnetworkadapter.amazoneaelasticnetworkinterface.amazonebsdatalifecycle.amazonebssnapshot.amazonebsvolume.amazonebsvolumes.amazonec2ami.amazonec2autoscaling.amazonec2dbinstance.amazonec2elasticip.amazonec2extractor.amazonec2gp3.amazonec2instance.amazonec2instancecloudwatch.amazonec2instances.amazonec2rescue.amazonec2spotinstance.amazonecrimage.amazonecrregistry.amazonecscontainer1.amazonecscontainer2.amazonecscontainer3.amazonecscopilotcli.amazonecsservice.amazonecsserviceconnect.amazonecstask.amazonefselasticthroughput.amazonefsfilesys.amazonefsinfrequent.amazonefsintelligenttiering.amazonefsonezone.amazonefsonezoneia.amazonefsstandard.amazonehrhdfscluster.amazoneksoutposts.amazonelasticache4memcached.amazonelasticache4redis.amazonelasticachecachenode.amazonemailservice.amazonemrcluster.amazonemrengine.amazoneventbridgecustomeventbus.amazoneventbridgedefaultbus.amazoneventbridgeevent.amazoneventbridgepipes.amazoneventbridgerule.amazoneventbridgesaas.amazoneventbridgescheduler.amazoneventbridgeschema.amazoneventbridgeschemaregistry.amazonfilecache.amazonfilecachehybridnfs.amazonfilecaches3.amazoninspectoragent.amazonlocationgeofence.amazonlocationmap.amazonlocationplace.amazonlocationroutes.amazonlocationtrack.amazonmqbroker.amazonmskconnect.amazonnshttpnotification.amazonopensearchadminnode.amazonopensearchdashboards.amazonopensearchdatanode.amazonopensearchindex.amazonopensearchingestion.amazonopensearchobservability.amazonopensearchtraces.amazonopensearchultrawarm.amazonpinpointjourney.amazonquicksightreports.amazonrdsauroraalternate.amazonrdsauroradbinstance.amazonrdsauroradbinstancealternate.amazonrdsaurorainstance.amazonrdsauroramysql.amazonrdsauroramysqlalternative.amazonrdsaurorapgsql.amazonrdsaurorapgsqlalt.amazonrdsaurorasql.amazonrdsaurorasqlalt.amazonrdsbluegreendeploy.amazonrdsinstance.amazonrdsinstancealternate.amazonrdsmultiaz.amazonrdsmultiazcluster.amazonrdsoptimizedwrites.amazonrdsoracle.amazonrdsoraclealternate.amazonrdspiops.amazonrdsproxy.amazonrdsproxyalternate.amazonrdstrustedextpgsql.amazonrdstrustedpgsql.amazonredshiftautocopy.amazonredshiftdatasharing.amazonredshiftdensecompute.amazonredshiftdensestorage.amazonredshiftml.amazonredshiftqueryeditor.amazonredshiftra3.amazonredshiftstreaming.amazonrekognitionimage.amazonrekognitionvideo.amazonroute53arc.amazonroute53hostedzone.amazonroute53readiness.amazonroute53resolver.amazonroute53resolverdnsfirewall.amazonroute53resolverlogging.amazonroute53routetable.amazonroute53routingcontrols.amazons3batch.amazons3bucket.amazons3bucketobject.amazons3generalaccess.amazons3glacier.amazons3glacierdeep.amazons3glacierflex.amazons3glacierinstant.amazons3lambda.amazons3lambdaobject.amazons3lens.amazons3multiregion.amazons3object.amazons3objectlock.amazons3onezone.amazons3outposts.amazons3replication.amazons3replicationtime.amazons3select.amazons3standard.amazons3standardia.amazons3tiering.amazons3vault.amazonsagemakeranalyzelending.amazonsagemakercanvas.amazonsagemakergeospatialml.amazonsagemakermodel.amazonsagemakernotebook.amazonsagemakershadowtesting.amazonsagemakertrain.amazonsnsnotification.amazonsnstopic.amazonsqsmessage.amazonsqsqueue.amazonvpccarriergateway.amazonvpccustomer.amazonvpcendpoints.amazonvpcflowlogs.amazonvpcigw.amazonvpclogs.amazonvpcnatgateway.amazonvpcnetworkaccessanalyzer.amazonvpcnetworkacl.amazonvpcpeering.amazonvpcreachabilityanalyzer.amazonvpcrouter.amazonvpctrafficmirroring.amazonvpcvpc.amazonvpcvpnconnection.amazonvpcvpngateway.amazonworkspaces.amazonworkspacescore.amazonworkspacesweb.apachekafka.api.application.auth0.authenticationservice.awsamplifystudio.awsappmeshmesh.awsappmeshvirtualgateway.awsappmeshvirtualnode.awsappmeshvirtualrouter.awsappmeshvirtualservice.awsbackupauditmanager.awsbackupawsbackupfors3.awsbackupcache.awsbackupcloudformation.awsbackupcompliance.awsbackupcompute.awsbackupdatabase.awsbackupfsx.awsbackupgateway.awsbackuplegalhold.awsbackupplan.awsbackuprestore.awsbackuprpo.awsbackuprto.awsbackupstorage.awsbackuptapegateway.awsbackupvault.awsbackupvaultlock.awsbackupvirtualmachine.awsbackupvirtualtape.awsbackupvmmonitor.awsbackupvmware.awscertmgrca.awscloud9.awscloudformationchangeset.awscloudformationstack.awscloudformationtemplate.awscloudinterface.awscloudmapnamespace.awscloudmapresource.awscloudmapservice.awscloudtrailcloudtraillake.awscloudwancorenetworkedge.awscloudwanrouteattachment.awscloudwansegmentnetwork.awsdataexchangeapi.awsdatasyndiscovery.awsdatasyngagent.awsdbmigrationserviceworkflow.awsdirectconnectgateway.awsdirserviceadconnector.awsdirservicemanagedmsad.awsdirservicesimplead.awsdiscoveryagent.awsdiscoveryagentlesscollector.awsdiscoverymigrationevaluator.awselasticbeanstalkapp.awselasticbeanstalkdeployment.awsfilegateway.awsfsxfile.awsgluecrawler.awsgluedatacatalog.awsgluedataquality.awsglueray.awsidentityaccessaddon.awsidentityaccessanalyzer.awsidentityaccessdataencryption.awsidentityaccessdataencryptionkey.awsidentityaccesslongtermcredential.awsidentityaccessmfatoken.awsidentityaccesspermissions.awsidentityaccessrole.awsidentityaccessrolesanywhere.awsidentityaccesssts.awsidentityaccessstsalt.awsidentityaccesstempcredential.awsiotaction.awsiotactuator.awsiotalexaenabled.awsiotalexaskill.awsiotalexavoice.awsiotanalyticschannel.awsiotanalyticsdataset.awsiotanalyticsdatastore.awsiotanalyticsnotebook.awsiotanalyticspipeline.awsiotcertificate.awsiotcoredeviceadvisor.awsiotcoredevicelocation.awsiotdesiredstate.awsiotdevicedefenderjobs.awsiotdevicegateway.awsiotdevicemanagementfleethub.awsiotdevicetester.awsiotecho.awsiotfiretv.awsiotfiretvstick.awsiotgreengrassartifact.awsiotgreengrasscomponent.awsiotgreengrasscomponentnucleus.awsiotgreengrasscomponentprivate.awsiotgreengrasscomponentpublic.awsiotgreengrassconnector.awsiotgreengrassipc.awsiotgreengrassmachinelearning.awsiotgreengrassprotocol.awsiotgreengrassrecipe.awsiotgreengrassstreammanager.awsiothardwareboard.awsiothttp2protocol.awsiothttpprotocol.awsiotlambda.awsiotlora.awsiotmqttprotocol.awsiotoverairupdate.awsiotpolicy.awsiotreportedstate.awsiotrule.awsiotsailboat.awsiotsensor.awsiotservo.awsiotshadow.awsiotsimulator.awsiotsitewiseasset.awsiotsitewiseassethierarchy.awsiotsitewiseassetmodel.awsiotsitewiseassetproperties.awsiotsitewisedatastreams.awsiotthingbank.awsiotthingbicycle.awsiotthingcamera.awsiotthingcar.awsiotthingcart.awsiotthingcoffeepot.awsiotthingdoorlock.awsiotthingfactory.awsiotthingfreertos.awsiotthinggeneric.awsiotthinghouse.awsiotthinghumiditysensor.awsiotthingindustrialpc.awsiotthinglightbulb.awsiotthingmedicalemergency.awsiotthingplc.awsiotthingpoliceemergency.awsiotthingrelay.awsiotthingstacklight.awsiotthingtemphumiditysensor.awsiotthingtempsensor.awsiotthingtempvibrationsensor.awsiotthingthermostat.awsiotthingtravel.awsiotthingutility.awsiotthingvibrationsensor.awsiotthingwindfarm.awsiottopic.awskeymanagementexternalkeystore.awslakeformationdatalake.awslambdafunction.awslicensemanagerapplicationdiscovery.awslicensemanagerlicenseblending.awsmainframemodanalyzer.awsmainframemodcompiler.awsmainframemodconverter.awsmainframemoddeveloper.awsmainframemodruntime.awsmediaconnectgateway.awsmigrationhubrefactor.awsmigrationhubrefactorapp.awsmigrationhubrefactorservice.awsnetworkfirewallendpoints.awsopsworksapps.awsopsworksdeployments.awsopsworksinstances.awsopsworkslayers.awsopsworksmonitoring.awsopsworkspermissions.awsopsworksresources.awsopsworksstack2.awsorgsaccount.awsorgsmanagementaccount.awsorgsorganizationalunit.awsrobomakercloudextensions.awsrobomakerdevenv.awsrobomakerfleetmanagement.awsrobomakersimulation.awssecurityhubfinding.awsshieldadvanced.awssmmincidentmanager.awssnowballimportexport.awsssmapplicationmanager.awsssmautomation.awsssmchangecalendar.awsssmchangemanager.awsssmcompliance.awsssmdistributor.awsssmdocuments.awsssminventory.awsssmmaintenancewindows.awsssmopscenter.awsssmparameterstore.awsssmpatchmanager.awsssmruncommand.awsssmsessionmanager.awsssmstatemanager.awsstoragegateaway.awsstoragegateawayfile.awsstoragegateawayvolume.awstransferfamilyas2.awstransferfamilyftp.awstransferfamilyftps.awstransferfamilysftp.awstransitgatewayattachment.awstrustedadvisorcheckcost.awstrustedadvisorcheckfault.awstrustedadvisorchecklist.awstrustedadvisorcheckperformance.awstrustedadvisorchecksecurity.awswafbadbot.awswafbot.awswafbotcontrol.awswaffilteringrule.awswaflabels.awswafmanagedrule.awswafrule.azureactivedirectory.azurebackup.azurecdn.azuredatafactory.azuredevops.azurefunction.azuresql.bigquery.bigtable.browser.cache.client.cloudcdn.clouddns.cloudfront.cloudinterconnect.cloudloadbalancing.cloudsql.cloudstorage.cloudwatch.cognito.controller.cosmosdb.datalab.dataproc.docker.dynamodb.ebs.ec2.ecs.efs.elasticache.elasticbeantalk.elasticfilesystem.elasticlbapp.elasticlbclassic.elasticlbgateway.elasticlbnetwork.elasticsearch.externalsystem.gateway.github.gitlab.glacier.googleiam.googlesecurity.googlevpc.iam.jenkins.kinesis.kubernetes.lambda.lightsail.loadbalancer.logicapps.mailserver.messagequeue.mobile.mongodb.network.postgresql.pubsub.rds.redis.redshift.s3.s3glacier.sagemaker.scheduler.securityscanner.server.service.sns.sqs.stackdriver.ui.virtualmachine.visionapi.vpc.webserver`.split(`.`));
function iM(e) {
	return e !== void 0 && rM.has(e.toLowerCase());
}
function aM(e) {
	let t = e.icon ? 28 : 0, n = e.emoji ? 22 : 0, r = e.stereotypeWidth === void 0 ? 0 : e.stereotypeWidth + 8;
	return Math.min(Math.max(e.textWidth + 16 + t + n, r, 80), 250);
}
function oM(e, t) {
	let n = e.icon ? 40 : 0, r = e.emoji ? 24 : 0, i = Math.round(e.textWidth), a = Math.round(e.stereotypeWidth ?? 0);
	return Math.max(i + n + r, a, 80) + t;
}
function sM(e, t) {
	let n = [{
		position: 0,
		velocity: 0
	}], r = 1 / 0;
	for (let i = 1; i < t.length; i++) {
		let a = n[i - 1], o = e[i - 1], s = {
			position: a.position + o.position,
			velocity: a.velocity + o.velocity
		};
		for (let e of t[i]) {
			let t = n[e.from], i = {
				position: t.position + e.length,
				velocity: t.velocity,
				predecessor: e.from
			}, a = s.position - i.position;
			a < -cM || Math.abs(a) <= cM && s.velocity < i.velocity ? (s.velocity > i.velocity && (r = Math.min(r, -a / (s.velocity - i.velocity))), s = i) : i.velocity > s.velocity && (r = Math.min(r, a / (i.velocity - s.velocity)));
		}
		n.push(s);
	}
	return {
		path: n,
		nextChange: r
	};
}
const cM = Math.sqrt(2 ** -52);
function lM(e, t) {
	for (let n = e.length - 1; n > 0;) {
		let r = e[n].predecessor;
		r === void 0 ? t[--n].velocity = 0 : n = r;
	}
}
function uM(e, t) {
	let n = !1;
	for (let r of e) {
		let e = r.position + r.velocity * t;
		e > r.position && (n = !0, r.position = e);
	}
	return n;
}
function dM(e, t, n) {
	if (e === 0) return [];
	let r = Array.from({ length: e - 1 }, () => ({
		position: 0,
		velocity: 1
	})), i = Array.from({ length: e }, () => []);
	for (let e of t) i[e.to].push(e);
	for (let e of i) e.sort((e, t) => e.from - t.from);
	for (;;) {
		n?.(e + t.length);
		let { path: a, nextChange: o } = sM(r, i);
		if (!Number.isFinite(o)) return a.map((e) => e.position);
		if (a.at(-1).velocity > 0) lM(a, r);
		else if (!uM(r, o)) return a.map((e) => e.position);
	}
}
export { Tk as CORE_SELF_CALL, Ck as GROUP_BORDER_HALF, Sk as HEAD_HALF_WIDTH, xk as HEAD_LENGTH, sk as IMPLICIT_STARTER, $ as T, EO as ZENUML_DUPLICATE_STARTER, wO as ZENUML_INCOMPLETE, xO as ZENUML_INVALID_GROUP_COLOR, ek as ZENUML_INVALID_WIDTH, SO as ZENUML_PARSE, ck as ZENUML_PARTICIPANT_KINDS, xA as ZENUML_TRIVIA, CO as ZENUML_UNCLOSED_BLOCK, TO as ZENUML_UNEXPECTED_CLOSER, bk as ZenumlBuilder, dk as annotatorKind, fA as assignmentReturn, wj as coreContextWidth, nM as coreGroupGeometry, oM as coreParticipantSlot, aM as coreParticipantWidth, sA as coreTextWidth, vk as decodeComment, yk as decodeDivider, _k as decodeString, vA as diagramTitleTab, bO as dist_exports, c9 as dist_exports$1, a6 as dist_exports$2, o2 as dist_exports$3, o_ as dist_exports$4, hd as dist_exports$5, rc as dist_exports$6, ak as emojiGlyph, dA as formatCreateLabel, uA as formatSyncLabel, gA as fragmentNumberInset, _A as fragmentTabRect, mA as half, fk as isReturnAnnotator, pk as isStarterAnnotator, gj as lex, oA as measureCoreComment, tM as measureCoreRightEdge, hA as measureFragmentTabLabel, cA as measureFragmentText, iA as measureText, bj as projectCoreCompatibility, bA as refBodyOffset, iM as reservesCoreIconSlot, ok as resolveEmoji, yA as sectionTabTitle, pA as snap, dM as solveSpanPositions, CA as unmatchedClosingBraces, rA as zenumlFonts, rk as zenumlLabels, nA as zenumlMetrics };
