import { __exportAll as e } from "./rolldown-runtime.js";
import { DEFAULT_LIMITS as t, LIMIT_CODES as n, LimitError as r, MAX_STEPS as i, MermaidError as a, checkCssColor as o, checkLimit as s, diagramStart as c, formatDiagnostic as l, formatList as u, isBlank as d, isDigit as f, isLetter as p, isSpace as m, isWord as h, isYamlMap as g, parseYaml as _, pathBuilder as v, preprocess as y, resolveLimits as b, rotate as x, scale as ee, scanWhile as S, transforms as C, translate as w } from "./part00.js";
import { Style as T, checkLinkTarget as E, checkStyle as te, checkUrl as ne, decodeEntities as re, fontSizePx as ie, layoutLabel as ae, pxProfile as oe } from "./part01.js";
import { ExpectedTable as D, ID_CONTROL as se, ID_RESERVED as ce, Kind as O, ParseState as le, Probe as ue, ProbeCursor as de, RectUnion as k, STOP as A, SourceOffsets as fe, StateLexer as pe, TRIVIA as me, TokenCursor as he, TokenWriter as ge, centreX as _e, centreY as ve, clickCursor as ye, closingLine as be, cls as xe, codePointEnd as Se, cook as Ce, drawPoly as we, edgeLabel as Te, entityPlaceholders as Ee, eofNote as et, eofRelated as tt, fontWeightOf as nt, foundText as rt, grownBox as it, idEscaper as at, inKindSet as j, isLineEnd as ot, kindSet as M, lengthReader as st, lexerText as ct, localOffset as lt, lowerCode as ut, nodeId as N, openSvgRoot as dt, openerBrace as ft, paletteSlots as pt, placeTitle as mt, readLabel as ht, routePath as gt, significantTokens as _t, skipTo as vt, sourceView as yt, syncTo as bt, tagQuotes as xt, textElement as St, titleAt as Ct, titledViewBox as wt } from "./part02.js";
import { ARROW_HEADS as Tt, Bounds as Et, ClassBuilder as en, GANTT_METRICS as tn, OffsetTokenParser as nn, PARTICIPANT_KINDS as rn, PX_END as an, REQUIREMENT_METRICS as on, REVERSE_ARROWS as sn, RuleLexer as cn, RuleParser as ln, TIMELINE_METRICS as un, TITLE_STATEMENT as dn, TokenParser as fn, WEEKDAYS as pn, add as mn, addDays as hn, ampEntities as gn, angled as _n, arrowheads as vn, authoredColours as yn, autoTicks as bn, classTitle as xn, commonTrivia as Sn, completeLayout as Cn, configDefaults as wn, decodePlaceholders as Tn, drawFolded as En, drawFramed as er, envOf as tr, erConfigDefaults as nr, finishDocument as rr, fontsOf as ir, format as ar, groupsOf as or, intervalTicks as sr, isMarkdownString as cr, isValid as lr, layoutClass as ur, layoutEr as dr, layoutRequirement as fr, layoutSequence as pr, layoutState as mr, line as hr, linesOf as gr, marker as _r, marker$1 as vr, markerTrim as yr, markerTrim$1 as br, markers as xr, memberLabel as Sr, overflow as Cr, paints as wr, paints$1 as Tr, paints$2 as Er, parseDuration as ei, parseStrict as ti, parseWarnings as ni, pieSum as ri, placeTitle as ii, prepare as ai, prepareEr as oi, prepareRequirement as si, quoteFound as ci, readEndDate as li, readStartDate as ui, sequenceMetrics as di, slotOf as fi, splitClassName as pi, stateConfigDefaults as mi, stateMetrics as hi, stateOf as gi, stringValue as _i, styleCache as vi, textProbeMode as yi, textStatements as bi, textValue as xi, timeFormat as Si, titleBlock as Ci, typeLabel as wi, unreadAccessibility as Ti, walk as Ei, warnUnreadPalettes as ea, withoutIndent as ta } from "./part03.js";
import { S as na, T as P, detectClass as ra, lex as ia, slotOutline as aa, slotTint as oa, tokenValue as sa, v12Text as ca } from "./part04.js";
const la = M(P.UnicodeText, P.Num, P.Alpha, P.Minus), ua = [
	P.Alpha,
	P.Num,
	P.Minus,
	P.UnicodeText,
	P.BquoteStr
], da = M(...ua), fa = [
	P.Dot,
	P.GenericType,
	...ua
], pa = [P.Dot, ...ua], ma = [P.GenericType], ha = [
	P.Alpha,
	P.Num,
	P.Minus,
	P.UnicodeText
], ga = {
	[P.Aggregation]: `aggregation`,
	[P.Extension]: `extension`,
	[P.Composition]: `composition`,
	[P.Dependency]: `dependency`,
	[P.Lollipop]: `lollipop`
}, _a = [
	P.Aggregation,
	P.Extension,
	P.Composition,
	P.Dependency,
	P.Lollipop
], va = [P.Line, P.DottedLine], ya = [..._a, ...va], ba = M(...ya), xa = [
	P.Str,
	...ya,
	P.Label
], Sa = [P.Str], Ca = [P.SQE], wa = [P.Label], Ta = [
	P.SQS,
	P.StyleSeparator,
	P.StructStart,
	P.AnnotationStart
], Ea = [
	P.StyleSeparator,
	P.StructStart,
	P.AnnotationStart
], eo = [P.StructStart], to = [P.Member, P.StructStop], no = [P.AnnotationEnd], ro = [P.SQS, P.StructStart], io = [
	P.Alpha,
	P.Num,
	P.Colon,
	P.Space,
	P.Brkt,
	P.Style,
	P.Pct,
	P.Label
], ao = M(...io), oo = [P.Comma], so = [P.Alpha], co = [P.CallbackName, P.Href], lo = [P.CallbackArgs], uo = [P.LinkTarget], fo = [P.Str, P.LinkTarget], po = [P.ClassDiagram], mo = [O.Newline], ho = [O.Newline, P.Eof], go = [O.Newline, P.StructStop], _o = [P.AccTitleValue], vo = [P.AccDescrValue], yo = [
	P.Class,
	P.Namespace,
	P.AnnotationStart,
	P.NoteFor,
	P.Note,
	P.Style,
	P.CssClass,
	P.ClassDef,
	P.Callback,
	P.Link,
	P.Click,
	P.DirectionTB,
	P.DirectionBT,
	P.DirectionRL,
	P.DirectionLR,
	P.AccTitle,
	P.AccDescr,
	P.AccDescrMultilineValue
], bo = [
	...ua,
	...yo,
	P.Member
], xo = [...bo, P.Eof], So = [
	P.Class,
	P.NoteFor,
	P.Note,
	P.Namespace
], Co = [...So, P.StructStop], wo = [...Co, O.Newline], To = {
	[P.DirectionTB]: `TB`,
	[P.DirectionBT]: `BT`,
	[P.DirectionRL]: `RL`,
	[P.DirectionLR]: `LR`
}, Eo = M(P.Str, P.GenericType, P.CallbackName, P.CallbackArgs, P.AccDescrMultilineValue), es = {
	[P.Str]: [
		`string`,
		"quote `\"`",
		`UNCLOSED_STRING`
	],
	[P.GenericType]: [
		`generic type`,
		"`~`",
		`UNCLOSED_GENERIC`
	],
	[P.CallbackName]: [
		`callback`,
		"`(`",
		`UNCLOSED_CALLBACK`
	],
	[P.CallbackArgs]: [
		`callback arguments`,
		"`)`",
		`UNCLOSED_CALLBACK_ARGS`
	],
	[P.AccDescrMultilineValue]: [
		`accessible description`,
		"`}`",
		`UNCLOSED_ACC_DESCR`
	]
}, ts = M(...ya, P.StyleSeparator, P.StructStart, P.StructStop, P.SQS, P.SQE, P.AnnotationStart, P.AnnotationEnd, P.Comma, P.Dot, P.Colon), ns = new D([
	["`classDiagram`", [P.ClassDiagram]],
	[`a class name`, ua],
	["a relationship such as `<|--` or `-->`", ya],
	[`a quoted string`, [P.Str]],
	["a member such as `: +name`", [P.Label]],
	["`.`", [P.Dot]],
	["a generic type such as `~T~`", [P.GenericType]],
	["a label such as `[\"text\"]`", [P.SQS]],
	["`]`", [P.SQE]],
	["`:::`", [P.StyleSeparator]],
	["`{`", [P.StructStart]],
	["`}`", [P.StructStop]],
	[`a member line`, [P.Member]],
	["an annotation such as `<<interface>>`", [P.AnnotationStart]],
	["`>>`", [P.AnnotationEnd]],
	["a callback such as `call fn()`", [P.CallbackName]],
	[`callback arguments`, [P.CallbackArgs]],
	["`href`", [P.Href]],
	["a link target such as `_blank`", [P.LinkTarget]],
	["`,`", [P.Comma]],
	[`text`, [P.AccTitleValue, P.AccDescrValue]],
	["a statement such as `class`, `namespace`, `note` or a relationship", yo],
	[`a line break`, [O.Newline]],
	[`the end of the text`, [
		O.EOF,
		P.Eof,
		P.EofInStruct
	]]
]), rs = new D([
	["a class such as `class A`", [P.Class]],
	[`a note`, [P.Note, P.NoteFor]],
	[`a namespace`, [P.Namespace]],
	["`}`", [P.StructStop]],
	[`a line break`, [O.Newline]]
]), is = new D([
	["a style such as `fill:#f9f`", io],
	["`,`", [P.Comma]],
	[`a line break`, [O.Newline]]
]), as = {
	[P.Class]: "write it as `class Name`, with an optional `[\"label\"]`, `:::style`, `<<annotation>>` or `{ members }`",
	[P.Namespace]: "write it as `namespace Name {` with classes and notes inside, then `}`",
	[P.NoteFor]: "write it as `note for Class \"text\"`",
	[P.Note]: "write it as `note \"text\"`",
	[P.AnnotationStart]: "write it as `<<annotation>> Class`, e.g. `<<interface>> Shape`",
	[P.Style]: "write it as `style Class styles`, e.g. `style Shape fill:#f9f`",
	[P.CssClass]: "write it as `cssClass \"Class1,Class2\" name`",
	[P.ClassDef]: "write it as `classDef name styles`, e.g. `classDef hot fill:#f96`",
	[P.Callback]: "write it as `callback Class \"function\"`",
	[P.Link]: "write it as `link Class \"url\"`",
	[P.Click]: "write it as `click Class call fn()` or `click Class href \"url\"`, e.g. `click Shape href \"https://example.com\"`"
}, os = (e) => (e.startsWith(`:`) ? e.substring(1) : e).trim(), ss = M(O.EOF, P.Eof, O.Newline), cs = M(O.EOF, P.Eof, O.Newline, P.StructStop, P.EofInStruct);
function ls(e) {
	let { kind: t, length: n } = e.tokens, r = new Int32Array(n), i = 0;
	for (let e = 0; e < n; e++) me[t[e] ?? O.EOF] !== 1 && (r[i++] = e);
	return r.subarray(0, i);
}
function us(e, t, n = 0) {
	let r = Math.min(t.start + n, t.end), i = t.end;
	for (; r < i && m(e.charCodeAt(r));) r++;
	for (; i > r && m(e.charCodeAt(i - 1));) i--;
	return {
		start: r,
		end: i
	};
}
const ds = /* @__PURE__ */ new Set([
	`class`,
	`namespace`,
	`note`,
	`style`,
	`classDef`,
	`cssClass`,
	`click`,
	`link`,
	`callback`,
	`direction`,
	`accTitle`,
	`accDescr`
]);
function fs(e) {
	let t = e.trim(), n = 0;
	for (; n < t.length && /[A-Za-z]/.test(t[n] ?? ``);) n++;
	return n > 0 && ds.has(t.slice(0, n)) && (n === t.length || /[\s:{]/.test(t[n] ?? ``)) ? !0 : /^[\w`]/.test(t) && (t.includes(`--`) || t.includes(`..`));
}
const ps = /^[\p{L}\p{N}_-]+$/u;
var ms = class extends fn {
	options;
	mentions = [];
	interfaces = /* @__PURE__ */ new Map();
	pre;
	v12;
	st = new le();
	ids;
	db;
	probe;
	fullTokens;
	lexed;
	tokens;
	at;
	viewFrom;
	hint;
	restartFrom = -1;
	lastRestart = -1;
	restarts = 0;
	children = [];
	frames = [];
	needSeparator = !1;
	statementCount = 0;
	ended = !1;
	maxEdges;
	maxNodes;
	maxDepth;
	constructor(e, n) {
		super(e), this.options = n;
		let r = this.pre = n.preprocessed ?? y(e);
		n.preprocessed || this.st.diagnostics.list.push(...r.diagnostics), this.ids = this.st.ids;
		let i = this.st.diagnostics;
		this.db = new en({ error: (e, t, n) => {
			i.error(e, t, n);
		} }), this.maxEdges = n.maxEdges ?? t.maxEdges, this.maxNodes = n.maxNodes ?? t.maxNodes, this.maxDepth = n.maxDepth ?? t.maxDepth, this.v12 = ca(e, r.bodyStart, r.directives.map((e) => e.range), !0);
		let a = n.probe === void 0 ? void 0 : new ue(e, n.probe, ts);
		this.probe = a, this.viewFrom = r.bodyStart, this.fullTokens = this.lexed = ia(e, this.v12, void 0, a), this.tokens = _t(this.lexed.tokens), this.at = ls(this.lexed), a && (r.frontMatter && a.offset < r.bodyStart ? a.outside(`frontMatter`) : a.trivia(this.lexed.tokens));
	}
	start(e) {
		return this.tokens.start[e] ?? this.src.length;
	}
	end(e) {
		return this.tokens.end[e] ?? this.src.length;
	}
	val(e = this.i) {
		let t = this.at[e];
		return t === void 0 ? `` : sa(this.lexed, t);
	}
	tested(e) {
		let t = this.probe;
		t?.isAt(this.tokens, this.i, this.viewFrom) && t.tested(e, this.start(this.i));
	}
	tokStart(e) {
		let { src: t } = this, n = this.start(e);
		switch (this.kind(e)) {
			case P.Str: return t[n - 1] === `"` ? n - 1 : n;
			case P.GenericType: return t[n - 1] === `~` ? n - 1 : n;
			case P.BquoteStr: return t[n - 1] === "`" ? n - 1 : n;
			case P.CallbackArgs: return t[n - 1] === `(` ? n - 1 : n;
			case P.CallbackName: {
				let e = n;
				for (; e > 0 && m(t.charCodeAt(e - 1));) e--;
				return t.startsWith(`call`, e - 4) ? e - 4 : n;
			}
			case P.AccDescrMultilineValue: {
				let e = n;
				for (; e > 0 && m(t.charCodeAt(e - 1));) e--;
				if (t[e - 1] !== `{`) return n;
				for (e--; e > 0 && m(t.charCodeAt(e - 1));) e--;
				return t.startsWith(`accDescr`, e - 8) ? e - 8 : n;
			}
			default: return n;
		}
	}
	tokEnd(e) {
		let { src: t } = this, n = this.end(e);
		switch (this.kind(e)) {
			case P.Str: return t[n] === `"` ? n + 1 : n;
			case P.GenericType: return t[n] === `~` ? n + 1 : n;
			case P.BquoteStr: return t[n] === "`" ? n + 1 : n;
			case P.CallbackArgs: return t[n] === `)` ? n + 1 : n;
			case P.AccDescrMultilineValue: return t[n] === `}` ? n + 1 : n;
			default: return n;
		}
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
	textNode(e) {
		return {
			text: this.val(e),
			range: this.range(e)
		};
	}
	found(e = this.i) {
		let t = this.kind(e);
		if (t === O.EOF || t === P.Eof || t === P.EofInStruct) return `the end of the text`;
		if (t === O.Newline) return `a line break`;
		if (t === O.Error) return `the character \`${this.val(e)}\``;
		let n = this.range(e);
		return ci(this.src.slice(n.start, n.end));
	}
	lineBreakAfter(e) {
		let { src: t } = this, n = e;
		for (; n < t.length && !ot(t.charCodeAt(n));) n++;
		return n;
	}
	runsToEnd(e) {
		for (let t = e; t < this.i; t++) if (j(Eo, this.kind(t)) && this.end(t) >= this.src.length) return !0;
		return !1;
	}
	restartAt(e) {
		e > this.lastRestart && e <= this.src.length && this.restarts < 64 && (this.restartFrom = e);
	}
	unclosedMode() {
		let { i: e, src: t } = this;
		for (let n = e; n >= 0 && n >= e - 2; n--) {
			if (!j(Eo, this.kind(n))) continue;
			let e = this.start(n), r = this.end(n);
			if (r < t.length || this.tokEnd(n) !== r || e === r && this.tokStart(n) === e) continue;
			let [i, a, o] = es[this.kind(n)] ?? [
				`text`,
				`closer`,
				`UNCLOSED`
			], s = {
				start: this.tokStart(n),
				end: e
			}, c = t.slice(s.start, s.end).trim();
			return this.st.diagnostics.error(o, `Unclosed ${i}: the ${c ? `\`${c}\`` : `text`} has no closing ${a}. Add ${a} to close it.`, s.end > s.start ? s : {
				start: e,
				end: Math.min(e + 1, t.length)
			}, et(t)), this.restartAt(this.lineBreakAfter(e)), !0;
		}
		return !1;
	}
	report(e, t, n = ns) {
		this.tested(e);
		let { st: r } = this;
		if (this.unclosedMode()) return;
		let i = this.kind(), a = this.range(this.i);
		if (i === O.Error) {
			let i = t ?? this.hint;
			r.diagnostics.error(`UNEXPECTED_CHARACTER`, `Unexpected character \`${this.val()}\`${i ? `; ${i}` : ``}.`, a, { expected: n.names(e) });
		} else r.diagnostics.unexpected(`UNEXPECTED`, a, n.names(e), this.found(), void 0, t ?? this.hint);
	}
	fail(e, t, n = ns) {
		throw this.report(e, t, n), A;
	}
	recover() {
		let { probe: e } = this, t = this.frames[this.frames.length - 1];
		if (t ? (t.needSeparator = !0, t.items++) : (this.needSeparator = !0, this.statementCount++), this.restartFrom < 0) {
			e?.freeze(), this.i = vt(this.tokens, this.i, t ? cs : ss);
			return;
		}
		let n = this.restartFrom;
		this.restartFrom = -1, this.lastRestart = n, this.restarts++;
		let r = e !== void 0 && n < e.offset ? e : void 0;
		r ? r.reset() : e?.freeze(!0);
		let i = [];
		for (let e of this.frames) i.push(na.namespace, na.namespaceBody);
		this.lexed = ia(this.src, this.v12, void 0, r, n, i), this.tokens = _t(this.lexed.tokens), this.at = ls(this.lexed), this.viewFrom = n, this.i = 0;
	}
	expect(e, t = [e]) {
		return this.tested(t), this.kind() !== e && this.fail(t), this.i++;
	}
	className() {
		let e = this.i, t = ``;
		for (;;) {
			this.tested(ua);
			let e = this.kind();
			if (j(la, e)) {
				t += this.val(this.i++), this.tested(fa);
				let e = this.kind();
				if (e === P.Dot) {
					t += `.`, this.i++;
					continue;
				}
				if (e === P.GenericType) {
					t += `~${this.val(this.i++)}~`;
					break;
				}
				if (j(da, e)) continue;
				break;
			}
			if (e === P.BquoteStr) {
				t += this.backtickName(), this.tested(ma), this.kind() === P.GenericType && (t += `~${this.val(this.i++)}~`);
				break;
			}
			this.fail(ua);
		}
		return {
			raw: t,
			id: pi(t).id,
			range: this.span(e)
		};
	}
	namespaceName() {
		let e = this.i, t = ``;
		for (;;) {
			this.tested(ua);
			let e = this.kind();
			if (j(la, e)) {
				t += this.val(this.i++), this.tested(pa);
				let e = this.kind();
				if (e === P.Dot) {
					t += `.`, this.i++;
					continue;
				}
				if (j(da, e)) continue;
				break;
			}
			if (e === P.BquoteStr) {
				t += this.backtickName();
				break;
			}
			this.fail(ua);
		}
		return [t, this.span(e)];
	}
	backtickName() {
		let e = this.i++, t = this.at[e] ?? 0, { textStart: n, textEnd: r, v12: i } = this.lexed, a = r[t] ?? 0;
		if (a <= i.length || this.src[this.end(e)] === "`") return this.val(e);
		let o = this.range(e);
		return this.st.diagnostics.warning(`UNCLOSED_NAME`, `Unclosed name: this backtick has no closing backtick, so the name runs to the end of the text. Add a backtick to close it.`, {
			start: o.start,
			end: Math.min(o.start + 1, this.src.length)
		}, et(this.src)), this.val(e) + i.text.slice(Math.max(i.length, n[t] ?? 0), a);
	}
	alphaNumToken() {
		return this.tested(ha), j(la, this.kind()) || this.fail(ha), this.val(this.i++);
	}
	str() {
		let e = this.expect(P.Str, Sa);
		return this.textNode(e);
	}
	classLabel() {
		let e = this.i++, t = this.str().text;
		return this.expect(P.SQE, Ca), {
			text: t,
			range: this.span(e)
		};
	}
	idRange(e, t) {
		let { src: n } = this, r = t.start;
		return n[r] === "`" && n[r + 1 + e.length] === "`" && ps.test(e) && r++, e === `` || n.slice(r, r + e.length) !== e ? t : {
			start: r,
			end: r + e.length
		};
	}
	symbolRange(e) {
		return this.idRange(e.id, e.range);
	}
	ref(e, t) {
		return this.st.symbol(e.id, `class`, this.symbolRange(e), t ? `def` : `ref`), this.mention({
			id: ``,
			type: `ClassRef`,
			range: e.range,
			name: e.raw,
			classId: e.id
		}, e.id, t);
	}
	mention(e, t, n) {
		return this.mentions.push({
			node: e,
			classId: t,
			made: n
		}), e;
	}
	mentionIds() {
		let e = /* @__PURE__ */ new Map();
		for (let t of this.mentions) {
			let n = e.get(t.classId);
			n || e.set(t.classId, n = []), n.push(t);
		}
		for (let [t, n] of e) {
			let e = N(t), r = n.find((e) => e.made) ?? n[0], i = 1;
			for (let t of n) t.node.id = t === r ? e : `${e}@${++i}`;
		}
	}
	interfaceId(e) {
		let t = (this.interfaces.get(e) ?? 0) + 1;
		this.interfaces.set(e, t);
		let n = `i:${N(e).slice(2)}`;
		return t === 1 ? n : `${n}@${t}`;
	}
	addClass(e) {
		let t = this.db.addClass(e.raw, N(e.id));
		return t && this.checkNodes(e.range), t;
	}
	checkNodes(e, t = this.db.classCount) {
		s(this.st.diagnostics, `maxNodes`, t, this.maxNodes, `classes`, e);
	}
	interfaceRef(e, t, n) {
		return this.st.symbol(e.id, `interface`, this.symbolRange(e), `def`), {
			id: t,
			type: `InterfaceRef`,
			range: e.range,
			name: e.raw,
			interfaceId: `interface${n}`
		};
	}
	listRefs(e, t, n, r) {
		let i = this.src.slice(t.start + 1, t.end - 1) === e, a = t.start + 1;
		for (let o of e.split(`,`)) {
			let e = i ? {
				start: a,
				end: a + o.length
			} : t;
			if (o !== `` && o.trim() === o) {
				let { id: t } = pi(o);
				this.st.symbol(t, n, i ? this.idRange(t, e) : e, `ref`);
			}
			r.push(o), a += o.length + 1;
		}
	}
	stylesOpt() {
		let e = [];
		for (;;) {
			this.tested(io), j(ao, this.kind()) || this.fail(io, void 0, is);
			let t = this.val(this.i++);
			for (; this.tested(io), j(ao, this.kind());) t += this.val(this.i++);
			if (e.push(t), this.tested(oo), this.kind() !== P.Comma) return e;
			this.i++;
		}
	}
	clickStatement(e) {
		let { db: t } = this, n = this.i, r = this.kind();
		this.i++;
		let i = this.className();
		if (this.st.symbol(i.id, `class`, this.symbolRange(i), `ref`), e.refs.push(i.raw), r === P.Callback) {
			let r = this.str().text;
			e.callback = {
				targets: [i.id],
				name: r
			}, this.tested(Sa), this.kind() === P.Str && (e.tooltip = this.val(this.i++)), t.setClickEvent(i.raw, r, this.span(n));
		} else if (r === P.Link) {
			e.url = this.str().text, this.link(i, e);
			return;
		} else {
			this.tested(co);
			let r = this.kind();
			if (r === P.Href) {
				this.i++, e.url = this.str().text, this.link(i, e);
				return;
			}
			r !== P.CallbackName && this.fail(co);
			let a = this.val(this.i++);
			this.tested(lo);
			let o = this.kind() === P.CallbackArgs ? this.val(this.i++) : void 0;
			e.callback = o === void 0 ? {
				targets: [i.id],
				name: a
			} : {
				targets: [i.id],
				name: a,
				args: o
			}, this.tested(Sa), this.kind() === P.Str && (e.tooltip = this.val(this.i++)), t.setClickEvent(i.raw, a, this.span(n), o);
		}
		e.tooltip !== void 0 && t.setTooltip(i.raw, e.tooltip);
	}
	link(e, t) {
		this.tested(fo), this.kind() === P.Str && (t.tooltip = this.val(this.i++)), this.tested(uo), this.kind() === P.LinkTarget && (t.target = this.val(this.i++)), this.db.setLink(e.raw, t.url ?? ``, t.target), t.tooltip !== void 0 && this.db.setTooltip(e.raw, t.tooltip);
	}
};
function hs(e, t = {}) {
	return new gs(e, t).parse();
}
var gs = class extends ms {
	parse() {
		let { st: e, db: t, options: n } = this;
		this.header(), this.document(), this.mentionIds();
		let r = e.diagnostics.list.filter((e) => e.severity === `warning`), i = t.model(r), a = this.pre.frontMatter?.title;
		if (a && (i.title = a), i.callbacks.length > 0 && !n.claims?.includes(`callbacks`)) {
			let t = i.callbacks[0];
			i.warnings.push(e.diagnostics.warning(`CALLBACK_IGNORED`, "`callback` and `click … call` are ignored: install the interactions plugin to run callbacks.", t?.range ?? {
				start: 0,
				end: 0
			}));
		}
		let o = {
			id: `doc`,
			type: `Document`,
			range: {
				start: this.pre.bodyStart,
				end: this.src.length
			},
			children: this.children
		};
		return {
			...e.result(i, o, this.fullTokens.tokens, n, this.probe),
			edgeCount: t.relationCount
		};
	}
	nameStatement(e) {
		let { db: t, ids: n, st: r } = this, i = this.i, a = this.className();
		this.tested(xa);
		let o = this.kind();
		if (o === P.Str || j(ba, o)) this.relationStatement(a, i, e);
		else if (o === P.Label) {
			let o = this.i++, s = os(this.val(o)), c = this.range(o), l = t.has(a.id), u = t.addMember(a.raw, s, c, N(a.id));
			l || this.checkNodes(a.range);
			let d = this.span(i), f = this.ref(a, !l);
			r.statement(`member`, d), e.push({
				id: n.statement(`st`),
				type: `MemberStatement`,
				range: d,
				children: u ? [f, {
					id: u.ast,
					type: `Member`,
					range: us(this.src, c, 1),
					text: s
				}] : [f]
			});
		} else r.statement(`classRef`, a.range), e.push(this.ref(a, !1));
	}
	relationStatement(e, t, n) {
		let { db: r, ids: i, st: a } = this, o = this.kind() === P.Str ? this.textNode(this.i++) : void 0, c = this.i, [l, u, d] = this.relation(), f = this.span(c);
		this.tested(Sa);
		let p = this.kind() === P.Str ? this.textNode(this.i++) : void 0, m = this.className();
		this.tested(wa);
		let h = this.kind() === P.Label ? {
			text: os(this.val(this.i)),
			range: this.range(this.i++)
		} : void 0, g = i.edge(e.id, m.id), _ = [r.has(e.id), r.has(m.id)], v = l === `lollipop` && d === `none`, y = d === `lollipop` && l === `none`, b = v ? this.interfaceId(e.id) : N(e.id), x = y ? this.interfaceId(m.id) : N(m.id), ee = r.interfaceCount;
		r.addRelation({
			from: e.raw,
			to: m.raw,
			fromAst: b,
			toAst: x,
			ast: g,
			startType: l,
			endType: d,
			line: u,
			...o ? { startLabel: o.text } : {},
			...p ? { endLabel: p.text } : {},
			...h ? { label: h.text } : {}
		});
		let S = !_[0] && r.has(e.id), C = e.id !== m.id && !_[1] && r.has(m.id);
		S && this.checkNodes(e.range, r.classCount - +!!C), C && this.checkNodes(m.range), s(a.diagnostics, `maxEdges`, r.relationCount, this.maxEdges, `relationships`, this.span(t));
		let w = this.span(t), T = {
			id: g,
			type: `Relation`,
			range: w,
			children: [v ? this.interfaceRef(e, b, ee) : this.ref(e, !_[0] && r.has(e.id)), y ? this.interfaceRef(m, x, ee) : this.ref(m, !_[1] && r.has(m.id))],
			arrowRange: f
		};
		o && (T.startLabel = o), p && (T.endLabel = p), h && (T.label = h), a.statement(`relation`, w), n.push(T);
	}
	relation() {
		this.tested(ya);
		let e = this.kind(), t = `none`, n = ga[e];
		n !== void 0 && (t = n, this.i++, this.tested(va), e = this.kind()), e !== P.Line && e !== P.DottedLine && this.fail(t === `none` ? ya : va), this.i++;
		let r = e === P.Line ? `solid` : `dotted`;
		this.tested(_a);
		let i = ga[this.kind()];
		return i !== void 0 && this.i++, [
			t,
			r,
			i ?? `none`
		];
	}
	classStatement(e) {
		let { db: t, st: n } = this, r = this.i++, i = this.className(), a = this.addClass(i), o = {
			id: ``,
			type: `Class`,
			range: i.range,
			name: i.raw,
			classId: i.id,
			nameRange: i.range,
			children: []
		};
		this.st.symbol(i.id, `class`, this.symbolRange(i), a ? `def` : `ref`), this.mention(o, i.id, a);
		try {
			this.tested(Ta);
			let e = this.kind() === P.SQS ? this.classLabel() : void 0;
			e && (t.setClassLabel(i.raw, e.text), o.label = e), this.tested(e ? Ea : Ta);
			let a = this.kind();
			if (a === P.StyleSeparator) {
				this.i++;
				let e = this.range(this.i), r = this.alphaNumToken();
				n.symbol(r, `cssClass`, e, `ref`), o.cssClass = r, t.setCssClass(i.raw, r), this.tested(eo), this.kind() === P.StructStart && this.body(i, o, !0);
			} else if (a === P.StructStart) this.body(i, o, !1);
			else if (a === P.AnnotationStart) {
				this.i++;
				let e = this.alphaNumToken();
				this.expect(P.AnnotationEnd, no), o.annotation = e, t.addAnnotation(i.raw, e, this.span(r)), this.tested(eo), this.kind() === P.StructStart && this.body(i, o, !1);
			}
		} finally {
			o.range = this.span(r), n.statement(`class`, o.range), e.push(o);
		}
		return i.raw;
	}
	body(e, t, n) {
		let r = this.i++, i = [], a = 0;
		for (;;) {
			this.tested(to);
			let o = this.kind();
			if (o === P.Member) {
				i.push(this.i++);
				continue;
			}
			if (o === P.StructStop) {
				n && i.length === 0 && a === 0 && (this.report([P.Member], "a class with `:::style` and a body needs at least one member, or no braces"), a++), this.i++;
				break;
			}
			let s = o === P.EofInStruct || o === O.EOF || o === P.Eof;
			if ((s || o === P.OpenInStruct) && this.bodyRunsOn(e, t, r, i)) throw A;
			if (s) {
				let n = this.range(r);
				throw this.st.diagnostics.error(`UNCLOSED_BODY`, `Unclosed class body: the \`{\` of class \`${e.id}\` has no closing \`}\`. Add \`}\` to close it.`, n, et(this.src)), this.addMembers(e, t, i), t.bodyRange = {
					start: n.start,
					end: this.src.length
				}, this.ended = !0, A;
			}
			this.report(to, "a class body holds one member per line; close it with `}`"), a++, this.i++;
		}
		this.addMembers(e, t, i), t.bodyRange = this.span(r);
	}
	bodyRunsOn(e, t, n, r) {
		let i = r.findIndex((e) => fs(this.val(e)));
		if (i < 0) return !1;
		let a = r[i] ?? 0, o = this.range(n), s = us(this.src, this.range(a));
		this.st.diagnostics.error(`UNCLOSED_BODY`, `Unclosed class body: the \`{\` of class \`${e.id}\` has no closing \`}\`. Add \`}\` before the next statement.`, o, { related: [{
			message: `The body runs on to here.`,
			range: s
		}] }), this.addMembers(e, t, r.slice(0, i)), t.bodyRange = {
			start: o.start,
			end: s.start
		};
		let c = this.start(a);
		for (; c > 0 && !ot(this.src.charCodeAt(c - 1));) c--;
		for (; c > 0 && ot(this.src.charCodeAt(c - 1));) c--;
		return this.restartAt(c), !0;
	}
	addMembers(e, t, n) {
		for (let r of n) {
			let n = this.val(r), i = this.range(r), a = this.db.addMember(e.raw, n, us(this.src, i), N(e.id));
			a && t.children.push({
				id: a.ast,
				type: `Member`,
				range: us(this.src, i),
				text: n.trim()
			});
		}
	}
	annotationStatement(e) {
		let t = this.i++, n = this.alphaNumToken();
		this.expect(P.AnnotationEnd, no);
		let r = this.className();
		this.db.addAnnotation(r.raw, n, r.range);
		let i = this.span(t);
		this.st.statement(`annotation`, i);
		let a = {
			id: this.ids.statement(`st`),
			type: `Annotation`,
			range: i,
			annotation: n,
			children: [this.ref(r, !1)]
		};
		e.push(a);
	}
	noteStatement(e) {
		let t = this.i, n = this.kind() === P.NoteFor, r, i;
		if (this.i++, n) {
			let e = this.className();
			i = e.raw, r = this.ref(e, !1);
		}
		let a = this.str(), o = this.ids.statement(`note`), s = this.db.addNote(a.text, o, i), c = this.span(t);
		this.st.statement(`note`, c);
		let l = {
			id: o,
			type: `Note`,
			range: c,
			text: a,
			noteId: s,
			children: r ? [r] : []
		};
		return e.push(l), s;
	}
	simple(e, t, n) {
		let r = this.span(t);
		return this.st.statement(e.charAt(0).toLowerCase() + e.slice(1), r), {
			id: this.ids.statement(`st`),
			type: e,
			range: r,
			refs: n
		};
	}
	clickCase(e, t, n) {
		let { st: r } = this, i = {
			id: this.ids.statement(`st`),
			type: `Click`,
			range: this.span(e),
			refs: t
		};
		n.push(i);
		let a = r.diagnostics.list.length;
		try {
			this.clickStatement(i);
		} finally {
			let t = this.span(e);
			(r.diagnostics.list.length > a || this.runsToEnd(e)) && (t = {
				start: t.start,
				end: Math.min(t.end, this.lineBreakAfter(t.start))
			}), i.range = t, r.statement(`click`, t);
		}
	}
	statement(e) {
		let { db: t, st: n } = this;
		this.tested(bo);
		let r = this.kind();
		this.hint = as[r];
		let i = this.i, a = [];
		switch (r) {
			case P.Class:
				this.classStatement(e);
				return;
			case P.Namespace:
				this.namespaceHeader();
				return;
			case P.AnnotationStart:
				this.annotationStatement(e);
				return;
			case P.NoteFor:
			case P.Note:
				this.noteStatement(e);
				return;
			case P.Member:
				this.i++;
				return;
			case P.Callback:
			case P.Link:
			case P.Click:
				this.clickCase(i, a, e);
				return;
			case P.Style: {
				this.i++;
				let r = this.range(this.i), o = this.val(this.expect(P.Alpha, so));
				n.symbol(o, `class`, r, `ref`), a.push(o);
				let s = this.stylesOpt(), c = t.setCssStyle(o, s);
				e.push({
					...this.simple(`Style`, i, a),
					styleSource: {
						targets: c,
						declarations: s
					}
				});
				return;
			}
			case P.CssClass: {
				this.i++;
				let r = this.expect(P.Str, Sa), o = this.val(r), s = this.range(this.i), c = this.val(this.expect(P.Alpha, so));
				this.listRefs(o, this.range(r), `class`, a), n.symbol(c, `cssClass`, s, `ref`), a.push(c);
				let l = t.setCssClass(o, c);
				e.push({
					...this.simple(`CssClass`, i, a),
					styleSource: {
						targets: l,
						classes: [c]
					}
				});
				return;
			}
			case P.ClassDef: {
				this.i++;
				let r = [];
				for (;;) {
					let e = this.range(this.i), t = this.val(this.expect(P.Alpha, so));
					if (n.symbol(t, `cssClass`, e, `def`), r.push(t), this.tested(oo), this.kind() !== P.Comma) break;
					this.i++;
				}
				a.push(...r);
				let o = this.stylesOpt(), s = t.defineClass(r, o);
				e.push({
					...this.simple(`ClassDef`, i, a),
					styleSource: {
						classes: r,
						targets: s,
						declarations: o
					}
				});
				return;
			}
			case P.DirectionTB:
			case P.DirectionBT:
			case P.DirectionRL:
			case P.DirectionLR:
				this.i++, t.setDirection(To[r] ?? `TB`), e.push(this.simple(`Direction`, i, a));
				return;
			case P.AccTitle:
				this.i++, t.setAccTitle(this.val(this.expect(P.AccTitleValue, _o)).trim()), e.push(this.simple(`AccTitle`, i, a));
				return;
			case P.AccDescr:
				this.i++, t.setAccDescription(this.val(this.expect(P.AccDescrValue, vo)).trim()), e.push(this.simple(`AccDescr`, i, a));
				return;
			case P.AccDescrMultilineValue:
				t.setAccDescription(this.val(this.i++).trim()), e.push(this.simple(`AccDescr`, i, a));
				return;
			default:
				if (j(da, r)) {
					this.nameStatement(e);
					return;
				}
				this.fail(bo);
		}
	}
	namespaceHeader() {
		let e = this.i, t = this.range(e), n, r, i, a;
		this.i++;
		try {
			[n, r] = this.namespaceName(), this.tested(ro), this.kind() === P.SQS && (i = this.classLabel()), this.tested(eo), this.kind() !== P.StructStart && this.fail(i ? eo : ro);
		} catch (e) {
			if (e !== A) throw e;
			let t = this.i;
			for (; t < this.tokens.length; t++) {
				let e = this.kind(t);
				if (e === P.StructStart || e === O.Newline || e === P.Eof || e === O.EOF) break;
			}
			if (this.kind(t) !== P.StructStart) throw e;
			this.i = t, this.restartFrom = -1;
		}
		for (let e = this.frames.length - 1; e >= 0 && !a; e--) this.frames[e]?.real && (a = this.frames[e]);
		if (this.i++, n === void 0 || r === void 0) {
			let n = {
				id: this.ids.statement(`st`),
				type: `Namespace`,
				range: this.span(e),
				name: ``,
				children: []
			};
			this.openFrame(n, t, e, !1);
		} else {
			let o = a ? `${a.id}.${n}` : n, s = this.ids.subgraph(o), c = this.db.namespaceExists(o) ? `ref` : `def`;
			this.st.symbol(o, `namespace`, r, c), this.db.addNamespace(n, s, i?.text);
			let l = {
				id: s,
				type: `Namespace`,
				range: this.span(e),
				name: o,
				children: []
			};
			i && (l.label = i), this.openFrame(l, t, e, !0);
		}
	}
	openFrame(e, t, r, i) {
		let a = {
			id: e.name,
			real: i,
			node: e,
			opener: t,
			span: this.st.beginStatement(`namespace`, this.tokStart(r)),
			classes: [],
			notes: [],
			items: 0,
			needSeparator: !1,
			leadingBreak: !1
		};
		this.frames.push(a), this.frames.length === this.maxDepth + 1 && this.st.diagnostics.error(n.maxDepth, `Namespaces are nested ${this.frames.length} deep here, over the limit of ${this.maxDepth}. The limit is set by the page or app that renders the diagram.`, t);
	}
	closeFrame(e) {
		let t = this.frames.pop();
		if (!t) return;
		t.real && (this.db.addClassesToNamespace(t.id, t.classes, t.notes), this.db.popNamespace()), t.node.range = {
			start: t.node.range.start,
			end: e
		}, this.st.endStatement(t.span, e);
		let n = this.frames[this.frames.length - 1];
		n ? (n.node.children.push(t.node), n.items++, n.needSeparator = !0) : (this.children.push(t.node), this.statementCount++, this.needSeparator = !0);
	}
	namespaceItem(e) {
		let t = this.kind();
		if (t === P.EofInStruct || t === P.Eof) {
			this.unclosedNamespaces(), t === P.EofInStruct && this.i++;
			return;
		}
		if (e.needSeparator) {
			if (this.tested(go), t === O.Newline) {
				this.i++, e.needSeparator = !1;
				return;
			}
			t !== P.StructStop && this.fail(go, "only classes, notes and namespaces go inside a namespace; put relationships and members after its `}`", rs), e.needSeparator = !1;
		}
		if (this.tested(e.items === 0 && !e.leadingBreak ? wo : Co), t === P.StructStop) {
			e.items === 0 && this.fail(So, `a namespace holds at least one class, note or namespace`, rs), this.i++, this.closeFrame(this.tokEnd(this.i - 1));
			return;
		}
		if (t === O.Newline && e.items === 0 && !e.leadingBreak) {
			e.leadingBreak = !0, this.i++;
			return;
		}
		this.hint = as[t] ?? "only classes, notes and namespaces go inside a namespace; put relationships and members after its `}`";
		let n = e.node.children;
		t === P.Class ? (e.items++, e.needSeparator = !0, e.classes.push(this.classStatement(n))) : t === P.Note || t === P.NoteFor ? (e.items++, e.needSeparator = !0, e.notes.push(this.noteStatement(n))) : t === P.Namespace ? this.namespaceHeader() : this.fail(e.items === 0 && !e.leadingBreak ? wo : Co, void 0, rs);
	}
	unclosedNamespaces() {
		let e = this.frames[this.frames.length - 1];
		for (e && this.st.diagnostics.error(`UNCLOSED_NAMESPACE`, `Unclosed namespace: the \`{\` of namespace \`${e.id}\` has no closing \`}\`. Add \`}\` to close it.`, e.opener, et(this.src)); this.frames.length > 0;) this.closeFrame(this.src.length);
		this.ended = !0;
	}
	startsStatement() {
		let e = this.kind();
		if (!bo.includes(e) || this.i === 0) return !1;
		let t = this.tokStart(this.i);
		return t > this.tokEnd(this.i - 1) && m(this.src.charCodeAt(t - 1));
	}
	topItem() {
		let e = this.kind();
		if (this.needSeparator) {
			if (this.tested(ho), e === O.Newline) {
				this.i++, this.needSeparator = !1;
				return;
			}
			e !== P.Eof && (this.startsStatement() && (this.hint = `put each statement on its own line`), this.fail(ho)), this.needSeparator = !1;
		}
		this.tested(this.statementCount === 0 ? bo : xo), e === P.Eof ? (this.statementCount === 0 && this.fail(bo, "a class diagram needs at least one statement, e.g. `class A`"), this.i++, this.ended = !0) : (e !== P.Namespace && (this.statementCount++, this.needSeparator = !0), this.statement(this.children));
	}
	document() {
		for (let e = this.kind(); e !== O.EOF; e = this.kind()) {
			let e = this.frames[this.frames.length - 1];
			try {
				e ? this.namespaceItem(e) : this.ended ? this.i++ : this.topItem();
			} catch (e) {
				if (e !== A) throw e;
				this.recover();
			}
		}
		if (this.frames.length > 0) this.unclosedNamespaces();
		else if (!this.ended) try {
			this.fail(this.needSeparator ? ho : bo);
		} catch (e) {
			if (e !== A) throw e;
		}
	}
	header() {
		let e = this.i;
		try {
			this.tested(po), this.kind() !== P.ClassDiagram && this.fail(po, "a class diagram starts with `classDiagram` on its own line"), this.i++, this.expect(O.Newline, mo);
			let t = this.range(e);
			this.st.statement(`header`, t), this.children.push({
				id: this.ids.statement(`st`),
				type: `Header`,
				range: t,
				refs: []
			});
		} catch (e) {
			if (e !== A) throw e;
			this.recover();
		}
	}
};
const _s = {
	dashed: `3`,
	dotted: `2`
};
function vs(e, t) {
	let n = e.length(`strokeWidth`), r = e.color(`lineColor`), i = {
		fill: e.color(`mainBkg`),
		stroke: e.outline(`nodeBorder`),
		text: e.color(`classText`)
	}, a = e.value(`dropShadow`) === `none` ? void 0 : e.filter(`dropShadow`), o = t.notes.length > 0 ? {
		fill: e.color(`noteBkgColor`),
		stroke: e.color(`noteBorderColor`),
		text: e.color(`noteTextColor`)
	} : void 0, s = t.groups.length > 0 ? {
		fill: e.color(`clusterBkg`),
		stroke: e.outline(`clusterBorder`),
		strokeWidth: e.length(`clusterStrokeWidth`),
		text: e.color(`titleColor`)
	} : void 0, c = t.edges.some((e) => e.label), l = c || t.interfaces.length > 0 || t.edges.some((e) => e.startLabel ?? e.endLabel) ? i.text : void 0, u = t.edges.some((e) => e.startLabel ?? e.endLabel) ? e.length(`classTerminalFontSize`) : void 0, d = c ? {
		fill: e.color(`classEdgeLabelBackground`),
		text: e.color(`classEdgeLabelColor`)
	} : void 0;
	return {
		font: e.font(),
		fontSize: e.length(`fontSize`),
		box: i,
		lift: e.gradient() ? .01 : 0,
		strokeWidth: n,
		shadow: a,
		line: r,
		markers: xr(e, r, i.fill),
		note: o,
		cluster: s,
		text: l,
		edgeLabel: d,
		terminalSize: u,
		slotOf: pt(e)
	};
}
function ys(e, t, n, r) {
	let i = t.class ?? ai(e, n), a = {
		w: r,
		layout: t,
		p: i,
		ctx: n,
		paint: vs(n.theme, i)
	}, o = mt(e.title, t.width, n.config.class?.titleTopMargin ?? 25, n, n.theme.number(`fontSize`)), s = o && n.theme.color(`textColor`);
	Cs(a, e, Ss(t, i, o)), a.paint.cluster && Ts(a);
	let c = function(e) {
		let t = new Map(e.relations.map((e, t) => [e, t + 1]));
		return (e) => e.relation ? `id_${e.relation.start.id}_${e.relation.end.id}_${t.get(e.relation) ?? 0}` : `edgeNote${e.note.id.replace(/^note/, ``)}`;
	}(e);
	Es(a, c), r.open(`g`, { class: `edgeLabels` });
	for (let e of i.edges) ec(a, e, c(e));
	r.close(), r.open(`g`, {
		class: `nodes`,
		fill: a.paint.box.text
	});
	let l = vi(e, n);
	i.boxes.forEach((e, t) => nc(a, e, t, l(e.node)));
	for (let e of i.notes) rc(a, e);
	for (let e of i.interfaces) ic(a, e);
	r.close(), o && s && r.label(o.label, o.x, o.y, {
		class: `classDiagramTitleText`,
		fill: s
	}), r.close();
}
function bs(e) {
	if (!(`width` in e)) {
		let [t, n, r, i] = e;
		return {
			left: t,
			top: n,
			right: t + r,
			bottom: n + i
		};
	}
	let t = e.x ?? 0, n = e.y ?? 0;
	return {
		left: t,
		top: n,
		right: t + Math.max(1, Math.ceil(e.width)),
		bottom: n + Math.max(1, Math.ceil(e.height))
	};
}
function xs(e, t, n) {
	let r = { ...n }, i = (e, t) => {
		e && t && (r.left = Math.min(r.left, t.x - e.width / 2), r.top = Math.min(r.top, t.y - e.height / 2), r.right = Math.max(r.right, t.x + e.width / 2), r.bottom = Math.max(r.bottom, t.y + e.height / 2));
	};
	for (let n of t.edges) {
		let t = e.edges.get(n.layoutId);
		t && (i(n.startLabel, t.startLabel), i(n.endLabel, t.endLabel));
	}
	return r;
}
function Ss(e, t, n) {
	let r = wt(e, n, 8), i = bs(r), a = xs(e, t, i);
	if (a.left === i.left && a.top === i.top && a.right === i.right && a.bottom === i.bottom) return r;
	let o = t.graph.diagramPadding ?? 8, s = a.left < i.left ? Math.floor(a.left - o) : i.left, c = a.top < i.top ? Math.floor(a.top - o) : i.top, l = a.right > i.right ? Math.ceil(a.right + o) : i.right, u = a.bottom > i.bottom ? Math.ceil(a.bottom + o) : i.bottom;
	return [
		s,
		c,
		l - s,
		u - c
	];
}
function Cs({ w: e, ctx: t, paint: n }, r, i) {
	dt(e, t, {
		name: `class`,
		roleDescription: `classDiagram`,
		viewBox: i,
		maxWidth: t.config.class?.useMaxWidth !== !1,
		title: r.accTitle,
		desc: r.accDescr,
		attrs: {
			"font-family": n.font,
			"font-size": n.fontSize
		}
	});
}
function ws(e) {
	return {
		x: e.x - e.width / 2,
		y: e.y - e.height / 2
	};
}
function Ts({ w: e, layout: t, p: n, paint: r }) {
	let i = r.cluster;
	e.open(`g`, { class: `clusters` });
	for (let a of n.groups) {
		let n = t.groups.get(a.layoutId);
		n && (e.open(`g`, {
			class: `cluster namespace`,
			"data-id": a.id,
			"data-ast": a.ast
		}), e.outline(`group`, `rect`, {
			x: n.x - n.width / 2,
			y: n.y - n.height / 2,
			width: n.width,
			height: n.height,
			fill: i.fill,
			stroke: i.stroke,
			"stroke-width": i.strokeWidth,
			filter: r.shadow
		}), e.label(a.label, n.title.x, n.title.y, {
			class: `cluster-label`,
			fill: i.text
		}), e.close());
	}
	e.close();
}
function Es(e, t) {
	let { w: n, layout: r, p: i, paint: a } = e;
	n.open(`g`, {
		class: `edgePaths`,
		fill: `none`,
		stroke: a.line,
		"stroke-width": a.strokeWidth,
		"stroke-linecap": `round`
	});
	for (let e of i.edges) {
		let o = r.edges.get(e.layoutId), s = e.kind === `note` ? `dotted` : e.line;
		if (n.open(`g`, {
			class: `edge relation edge-thickness-normal edge-pattern-${s}${e.kind === `lollipop` ? ` lollipop` : ``}`,
			"data-id": t(e),
			"data-ast": e.kind === `note` ? void 0 : e.ast
		}), o && o.points.length > 1) {
			let t = gt(n, o.points, o.curve ?? (e.source === e.target ? `rounded` : i.curve), br(e.startMarker, a.markers), br(e.endMarker, a.markers), o.radius);
			n.outline(`edge`, `path`, {
				d: t.d,
				"stroke-dasharray": _s[s],
				"stroke-linecap": s === `solid` ? void 0 : `butt`
			}), vr(n, e.startMarker, {
				x: t.sx,
				y: t.sy,
				dx: t.sdx,
				dy: t.sdy
			}, a.markers), vr(n, e.endMarker, {
				x: t.ex,
				y: t.ey,
				dx: t.edx,
				dy: t.edy
			}, a.markers);
		}
		n.close();
	}
	n.close();
}
function ec({ w: e, layout: t, ctx: n, paint: r }, i, a) {
	let o = t.edges.get(i.layoutId);
	if (!o) return;
	i.label && o.label && r.edgeLabel && Te(e, i.label, o.label, a, {
		fill: r.edgeLabel.fill,
		stroke: r.line,
		text: { fill: r.edgeLabel.text },
		patch: (n.units ?? oe).builder.labelPatch
	});
	let s = [[i.startLabel, o.startLabel], [i.endLabel, o.endLabel]];
	if (s.some(([e, t]) => e && t)) {
		e.open(`g`, {
			class: `edgeTerminals`,
			"data-id": a,
			fill: r.text,
			"font-size": r.terminalSize
		});
		for (let [t, n] of s) t && n && e.label(t, n.x, n.y);
		e.close();
	}
}
function tc(e, t, n) {
	let r = t.label, i = t.y + r.height / 2;
	t.anchor === `middle` ? e.label(r, t.x, i, n) : r.lines.length === 0 ? e.leaf(`text`, n) : e.label({
		...r,
		left: !0
	}, t.x + r.width / 2, i, n);
}
function nc({ w: e, layout: t, ctx: n, paint: r }, i, a, o) {
	let s = t.nodes.get(i.layoutId);
	if (!s) return;
	let c = i.node, l = r.slotOf(a), u = it(i, s), d = ws(s);
	e.open(`g`, {
		class: `node` + xe(c.classes),
		"data-id": i.id,
		"data-ast": i.ast,
		"data-color-id": l?.id,
		transform: w(d.x + u.dx, d.y + u.dy),
		cursor: ye(c.classes)
	}), c.tooltip && St(e, `title`, c.tooltip);
	let f = n.warn.bind(n), p = c.link === void 0 ? void 0 : ne(c.link, {
		securityLevel: n.securityLevel ?? `strict`,
		linkSchemes: n.linkSchemes,
		warn: f
	});
	p && e.open(`a`, {
		href: p,
		target: E(c.linkTarget, f)
	});
	let m = {
		fill: l?.fill ?? r.box.fill,
		stroke: l?.stroke ?? r.box.stroke,
		"stroke-width": r.strokeWidth,
		...o.shape
	};
	e.outline(`node`, `rect`, {
		class: `outer-path`,
		x: -u.dx,
		y: -u.dy,
		width: u.width,
		height: u.height,
		filter: r.shadow,
		...m
	});
	let h = m.stroke === r.box.stroke ? r.lift : 0;
	for (let t of i.dividers) e.outline(`divider`, `path`, {
		class: `divider`,
		d: e.path().moveTo(-u.dx, t).lineTo(u.width - u.dx, t + h).done(),
		fill: `none`,
		stroke: m.stroke,
		"stroke-width": m[`stroke-width`],
		"stroke-dasharray": m[`stroke-dasharray`],
		opacity: m.opacity,
		"stroke-opacity": m[`stroke-opacity`]
	});
	let g = o.shape.fill, _ = {
		fill: g ? n.theme.ink(g) : void 0,
		...o.text
	};
	i.annotation && tc(e, i.annotation, {
		class: `annotation`,
		..._
	}), tc(e, i.name, {
		class: `title`,
		..._
	});
	for (let t of i.compartments) for (let n of t.rows) tc(e, n, {
		class: t.kind === `methods` ? `member method` : `member attribute`,
		"data-id": n.ast === void 0 ? void 0 : `${i.id}${n.ast.slice(n.ast.lastIndexOf(`#`))}`,
		"data-ast": n.ast,
		..._
	});
	p && e.close(), e.close();
}
function rc({ w: e, layout: t, paint: n }, r) {
	let i = t.nodes.get(r.layoutId);
	if (!i) return;
	let a = n.note, o = it(r, i), s = ws(i);
	e.open(`g`, {
		class: `node note`,
		"data-id": r.id,
		"data-ast": r.ast,
		transform: w(s.x + o.dx, s.y + o.dy)
	}), e.outline(`node`, `rect`, {
		class: `outer-path`,
		x: -o.dx,
		y: -o.dy,
		width: o.width,
		height: o.height,
		fill: a.fill,
		stroke: a.stroke,
		"stroke-width": n.strokeWidth,
		filter: n.shadow
	}), e.label(r.label.lines.length > 1 ? {
		...r.label,
		left: !0
	} : r.label, r.width / 2, r.height / 2, { fill: a.text }), e.close();
}
function ic({ w: e, layout: t, paint: n }, r) {
	let i = t.nodes.get(r.layoutId);
	i && (e.open(`g`, {
		class: `node interface`,
		"data-id": r.id,
		"data-ast": r.ast,
		transform: w(i.x, i.y)
	}), e.label(r.label, 0, 0, { fill: n.text }), e.close());
}
const ac = {
	id: `class`,
	aliases: [`classDiagram`, `classDiagram-v2`],
	formats: [`svg`, `ascii`],
	layoutKind: `graph`,
	configDefaults: wn,
	detector: (e) => ra(e) !== void 0,
	parse: (e, t) => {
		let n = t.limits ?? b(t.config);
		return hs(e, {
			preprocessed: t.preprocessed,
			maxEdges: n.maxEdges,
			maxNodes: n.maxNodes,
			maxDepth: n.maxDepth,
			claims: t.claims
		});
	},
	labels: function(e) {
		let t = [];
		for (let n of e.namespaces) t.push(n.label, n.id);
		for (let n of e.classes) {
			t.push(xn(n), ...n.annotations.map((e) => `«${e}»`));
			for (let e of [...n.attributes, ...n.methods]) t.push(Sr(e));
		}
		for (let n of e.notes) t.push(n.text);
		for (let n of e.interfaces) t.push(n.label);
		for (let n of e.relations) {
			n.label !== void 0 && t.push(n.label);
			for (let e of [n.start, n.end]) e.multiplicity !== void 0 && t.push(e.multiplicity);
		}
		return t;
	},
	layout: (e, t) => ur(e, t),
	render: (e, t, n, r) => ys(e, t, n, r),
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
		}(`classText ct color - classEdgeLabelBackground ceb color - classEdgeLabelColor cel color - classMarkerStrokeWidth cmw length - classFilledMarkerStrokeWidth cfw length - extensionMarkerLength eml length - extensionMarkerGap emg length - compositionMarkerGap cmg length - dependencyMarkerGap dmg length - classTerminalFontSize ctf length -`),
		rules: { light: {
			classText: `primaryTextColor`,
			classEdgeLabelBackground: `edgeLabelBackground`,
			classEdgeLabelColor: `contrast(classEdgeLabelBackground, textColor, contrast(classEdgeLabelBackground, #000000, #ffffff))`
		} },
		families: {
			classic: { tokens: {
				classMarkerStrokeWidth: 1,
				classFilledMarkerStrokeWidth: 1,
				extensionMarkerLength: 17,
				extensionMarkerGap: .25,
				compositionMarkerGap: .25,
				dependencyMarkerGap: 1,
				classTerminalFontSize: 11
			} },
			redux: {
				rules: { classText: `textColor` },
				tokens: {
					classMarkerStrokeWidth: 2,
					classFilledMarkerStrokeWidth: 0,
					extensionMarkerLength: 8,
					extensionMarkerGap: 8.25,
					compositionMarkerGap: 2.75,
					dependencyMarkerGap: 4,
					classTerminalFontSize: 11
				}
			},
			indigo: { fallback: `redux` },
			neo: { fallback: `redux` }
		}
	}
};
var oc = e({
	classDiagram: () => ac,
	default: () => ac
});
function sc(e, t, n, r) {
	let i = t.preprocessed ?? y(e);
	t.preprocessed || n.diagnostics.list.push(...i.diagnostics);
	let a = t.probe === void 0 ? void 0 : new ue(e, t.probe, r);
	return a && i.frontMatter && a.offset < i.bodyStart && a.outside(`frontMatter`), {
		pre: i,
		probe: a
	};
}
function cc(e, t) {
	return yt(e, t.bodyStart, t.directives.map((e) => e.range));
}
function lc(e, t, n) {
	return t === void 0 ? new he(e, n) : new de(e, t, n);
}
const uc = /\r\n?|[\u2028\u2029]/g;
function dc(e, t, n) {
	let r = t, i = n;
	for (; r < i && /\s/.test(e[r] ?? ``);) r++;
	for (; i > r && /\s/.test(e[i - 1] ?? ``);) i--;
	return r < i ? {
		start: r,
		end: i
	} : {
		start: t,
		end: n
	};
}
var fc = class {
	src;
	cfg;
	pre;
	lexed;
	st = new le();
	c;
	probe;
	children = [];
	outerStart;
	outerEnd;
	last = 0;
	hint;
	reported = -1;
	constructor(e, t, n) {
		this.src = e, this.cfg = n;
		let { pre: r, probe: i } = sc(e, t, this.st, n.probeFollows);
		this.pre = r, this.probe = i, this.lexed = n.lex(e, r, i), this.c = lc(this.lexed.tokens, i, n.skipped), [this.outerStart, this.outerEnd] = n.ranges(this.lexed);
	}
	in(e) {
		return this.c.tested(e), e.includes(this.c.kind);
	}
	take() {
		let e = this.cfg.value(this.lexed, this.c.pos);
		return this.last = this.c.next(), e;
	}
	expect(e, t) {
		return this.in(e) || this.fail(t), this.take();
	}
	span(e) {
		return dc(this.src, this.outerStart[e] ?? 0, this.outerEnd[this.last] ?? 0);
	}
	kindAfter(e) {
		let { kind: t, length: n } = this.lexed.tokens, r = e + 1;
		for (; r < n - 1 && this.cfg.comments[t[r] ?? 0] === 1;) r++;
		return t[r] ?? O.EOF;
	}
	here() {
		return dc(this.src, this.c.start, this.c.end);
	}
	found() {
		let e = this.c.kind;
		if (e === this.cfg.eofKind) return `the end of the text`;
		if (e === this.cfg.spaceKind) return `a blank`;
		let t = this.here(), n = this.src.slice(t.start, t.end).trim() || this.cfg.value(this.lexed, this.c.pos).trim();
		return rt(e, n.replace(uc, `
`));
	}
	fail(e) {
		let { st: t, c: n, cfg: r } = this;
		r.strKinds.includes(n.kind) && this.closed(n.kind);
		let i = this.here();
		throw n.kind === O.Error && this.failCharacter(i, e), t.diagnostics.unexpected(`UNEXPECTED`, i, e, this.found(), void 0, this.explain() ?? this.hint), A;
	}
	failCharacter(e, t) {
		let { st: n, c: r, cfg: i } = this, a = this.src.slice(r.start, r.end), o = a === "`" && i.quoteBacktick ? "`` ` ``" : `\`${a}\``, s = a === `` ? `Unexpected end of the line` : `Unexpected character ${o}`, c = (a === `` ? void 0 : this.explainCharacter(a)) ?? this.hint;
		throw n.diagnostics.error(`UNEXPECTED_CHARACTER`, `${s}${c ? `; ${c}` : ``}.`, e, { expected: t }), A;
	}
	closed(e) {
		if (this.unclosed(e)) throw A;
	}
	statement(e) {
		this.hint = void 0;
		try {
			e();
		} catch (e) {
			if (e !== A) throw e;
			this.recover();
		}
		this.hint = void 0;
	}
	recover() {
		let { c: e, cfg: t } = this;
		for (;;) {
			if (bt(e, t.resume), !t.strKinds.includes(e.kind)) return;
			if (this.unclosed(e.kind)) return void bt(e, t.end);
			e.next();
		}
	}
	add(e, t) {
		this.st.statement(t, e.range), this.children.push(e);
	}
};
function pc(e, t, n) {
	let r = ca(e, t, n, !0), { starts: i, ends: a, text: o } = r, s = o.length - 1;
	return {
		text: o,
		trivia: mc(r.holes, n),
		start: (t) => t >= s ? e.length : i ? i[t] ?? 0 : r.from + t,
		end: (t) => t > s ? e.length : a ? t <= 0 ? i?.[0] ?? 0 : a[t - 1] ?? 0 : r.from + Math.max(t, 0)
	};
}
function mc(e, t) {
	let n = [], r = 0;
	for (let i of e) {
		if (i.kind === `drop`) continue;
		let e = i.start;
		if (i.kind === `comment`) {
			for (; r < t.length && (t[r]?.start ?? 0) < e;) r++;
			for (let a = t[r]; a && a.start === e && a.end <= i.end; a = t[++r]) n.push({
				start: a.start,
				end: a.end,
				kind: `directive`
			}), e = a.end;
		}
		e < i.end && n.push({
			start: e,
			end: i.end,
			kind: i.kind
		});
	}
	return n;
}
const F = {
	AccTitle: 16,
	AccTitleValue: 17,
	AccDescr: 18,
	AccDescrValue: 19,
	AccDescrMultilineValue: 20,
	DirectionTB: 21,
	DirectionBT: 22,
	DirectionRL: 23,
	DirectionLR: 24,
	EntityName: 25,
	Word: 26,
	ErDiagram: 27,
	BlockStart: 28,
	BlockStop: 29,
	Brkt: 30,
	Comma: 31,
	StyleSeparator: 32,
	Colon: 33,
	AttributeKey: 34,
	AttributeWord: 35,
	AttributeComment: 36,
	Sqs: 37,
	Sqe: 38,
	Style: 39,
	ClassDef: 40,
	Class: 41,
	Subgraph: 42,
	End: 43,
	ZeroOrOne: 44,
	OneOrMore: 45,
	ZeroOrMore: 46,
	OnlyOne: 47,
	DecimalNum: 48,
	EntityOne: 49,
	Num: 50,
	MdParent: 51,
	NonIdentifying: 52,
	Identifying: 53,
	StyleText: 54,
	Semi: 55,
	UnicodeText: 56,
	Char: 57,
	Eof: 58
}, I = {
	INITIAL: 0,
	block: 1,
	blockBq: 2,
	accTitle: 3,
	accDescr: 4,
	accDescrMultiline: 5,
	style: 6
}, hc = Object.keys(I), gc = (e) => e >= 65 && e <= 90 ? e + 32 : e;
function L(e, t, n = h(e.charCodeAt(e.length - 1))) {
	let r = Array.from(e, (e) => gc(e.charCodeAt(0))), i = e[0] ?? ``;
	return {
		first: i.toLowerCase() + i.toUpperCase(),
		kind: t,
		match: (e, t) => {
			let i = e.text;
			for (let e = 0; e < r.length; e++) if (gc(i.charCodeAt(t + e)) !== r[e]) return -1;
			let a = t + r.length;
			return n && h(i.charCodeAt(a)) ? -1 : a;
		}
	};
}
function _c(e, t, n, r) {
	let i = L(e, n, !1);
	return {
		first: i.first,
		kind: n,
		begin: r,
		match: (e, n) => {
			let r = i.match(e, n);
			return r < 0 ? -1 : (r = S(e.text, r, m), e.text.charCodeAt(r) === t ? S(e.text, r + 1, m) : -1);
		}
	};
}
const vc = (e) => e > 127 || h(e) || e === 45 || e === 42 || e === 46, yc = (e) => e > 127 || h(e) || e === 45 || e === 42, bc = (e) => e >= 192 || p(e) || e === 42 || e === 95 || e === 181, xc = (e) => e >= 192 || p(e) || f(e) || e === 181 || e < 128 && `-_[]().,*`.includes(String.fromCharCode(e));
function Sc(e, t, n = null) {
	return {
		first: n,
		kind: t,
		match: (t, n) => {
			let r = t.text, i = n;
			for (; i < r.length && e(r.charCodeAt(i));) i++;
			return i > n ? i : -1;
		}
	};
}
const Cc = `0123456789`, wc = [
	`tb`,
	`bt`,
	`rl`,
	`lr`
], Tc = [
	F.DirectionTB,
	F.DirectionBT,
	F.DirectionRL,
	F.DirectionLR
], Ec = [
	_c(`accTitle`, 58, F.AccTitle, I.accTitle),
	_c(`accDescr`, 58, F.AccDescr, I.accDescr),
	_c(`accDescr`, 123, -1, I.accDescrMultiline),
	...Tc.map((e, t) => ({
		first: null,
		kind: e,
		match: (e, n) => e.direction(n, t)
	})),
	Sc((e) => e === 32 || e === 9 || e === 13, -1, ` 	\r`),
	Sc((e) => e === 10, O.Newline, `
`),
	{
		first: `"`,
		kind: F.EntityName,
		match: (e, t) => e.entityName(t)
	},
	{
		first: `"`,
		kind: F.Word,
		match: (e, t) => e.quoted(t)
	},
	L(`erDiagram`, F.ErDiagram),
	{
		...L(`{`, F.BlockStart),
		begin: I.block
	},
	L(`#`, F.Brkt),
	L(`,`, F.Comma),
	L(`:::`, F.StyleSeparator),
	L(`:`, F.Colon),
	L(`[`, F.Sqs),
	L(`]`, F.Sqe),
	{
		...L(`style`, F.Style),
		begin: I.style
	},
	{
		...L(`classDef`, F.ClassDef),
		begin: I.style
	},
	L(`class`, F.Class),
	L(`subgraph`, F.Subgraph),
	{
		first: `eE`,
		kind: F.End,
		match: (e, t) => el.match(e, t) < 0 ? -1 : S(e.text, t + 3, m)
	},
	L(`one or zero`, F.ZeroOrOne),
	L(`one or more`, F.OneOrMore),
	L(`one or many`, F.OneOrMore),
	L(`1+`, F.OneOrMore),
	L(`|o`, F.ZeroOrOne),
	L(`zero or one`, F.ZeroOrOne),
	L(`zero or more`, F.ZeroOrMore),
	L(`zero or many`, F.ZeroOrMore),
	L(`0+`, F.ZeroOrMore),
	L(`}o`, F.ZeroOrMore),
	L(`many(0)`, F.ZeroOrMore),
	L(`many(1)`, F.OneOrMore),
	L(`many`, F.ZeroOrMore),
	L(`}|`, F.OneOrMore),
	L(`one`, F.OnlyOne),
	L(`only one`, F.OnlyOne),
	{
		first: Cc,
		kind: F.DecimalNum,
		match: (e, t) => e.decimal(t)
	},
	{
		first: `1`,
		kind: F.OnlyOne,
		match: (e, t) => e.oneBeforeWord(t) ? t + 1 : -1
	},
	{
		first: `1`,
		kind: F.OnlyOne,
		match: (e, t) => e.oneBeforeLink(t) ? t + 1 : -1
	},
	L(`1`, F.EntityOne),
	Sc(f, F.Num, Cc),
	L(`||`, F.OnlyOne),
	L(`o|`, F.ZeroOrOne),
	L(`o{`, F.ZeroOrMore),
	L(`|{`, F.OneOrMore),
	{
		first: `uU`,
		kind: F.MdParent,
		match: (e, t) => e.beforeLink(t + 1) ? t + 1 : -1
	},
	L(`..`, F.NonIdentifying),
	L(`--`, F.Identifying),
	L(`to`, F.Identifying),
	L(`optionally to`, F.NonIdentifying),
	L(`.-`, F.NonIdentifying),
	L(`-.`, F.NonIdentifying),
	Sc(vc, F.UnicodeText),
	{
		first: null,
		kind: F.Char,
		match: (e, t) => ot(e.text.charCodeAt(t)) ? -1 : t + 1
	}
], el = L(`end`, F.End), tl = (() => {
	let e = [];
	for (let t = 0; t <= 128; t++) {
		let n = t < 128 ? String.fromCharCode(t) : ``;
		e.push(Ec.filter((e) => e.first === null || n !== `` && e.first.includes(n)));
	}
	return e;
})();
var nl = class {
	text;
	out = new ge(64);
	n;
	stack = [I.INITIAL];
	dirFrom = -1;
	dirLineEnd = -1;
	dirLast = [
		-1,
		-1,
		-1,
		-1
	];
	dirEnd = [
		0,
		0,
		0,
		0
	];
	quoteFrom = -1;
	quoteAt = -1;
	tildeFrom = -1;
	tildeAt = -1;
	spaceFrom = -1;
	spaceAt = -1;
	lineFrom = -1;
	lineAt = -1;
	lastTildeLine = -1;
	lastTilde = -1;
	constructor(e) {
		this.text = e, this.n = e.length;
	}
	lex() {
		let e = 0;
		for (; e < this.n;) e = this.step(e);
		this.atEnd(this.state());
	}
	probedLex(e, t, n) {
		let r = 0;
		for (; r < this.n;) {
			let n = hc[this.state()] ?? ``, i = r;
			r = this.step(r), e.lexed(t.start(i), r > i ? t.end(r) : t.start(r), n);
		}
		e.lexed(n, n, hc[this.state()] ?? ``), this.atEnd(this.state());
	}
	state() {
		return this.stack[this.stack.length - 1] ?? I.INITIAL;
	}
	step(e) {
		let t = this.text, n = this.state();
		switch (n) {
			case I.INITIAL:
				e = this.initial(e);
				break;
			case I.block:
				e = this.block(e);
				break;
			case I.blockBq:
				if (t.charCodeAt(e) === 96) this.stack.pop(), e++;
				else {
					let n = t.indexOf("`", e);
					e = this.emit(F.AttributeWord, e, n === -1 ? this.n : n);
				}
				break;
			case I.accTitle:
			case I.accDescr: {
				this.stack.pop();
				let r = t.indexOf(`
`, e);
				e = this.emit(n === I.accTitle ? F.AccTitleValue : F.AccDescrValue, e, r === -1 ? this.n : r);
				break;
			}
			case I.accDescrMultiline:
				if (t.charCodeAt(e) === 125) this.stack.pop(), e++;
				else {
					let n = t.indexOf(`}`, e);
					e = this.emit(F.AccDescrMultilineValue, e, n === -1 ? this.n : n);
				}
				break;
			default: e = this.style(e);
		}
		return e;
	}
	atEnd(e) {
		let t = this.n;
		e === I.INITIAL ? this.emit(F.Eof, t, t) : e === I.accTitle ? this.emit(F.AccTitleValue, t, t) : e === I.accDescr ? this.emit(F.AccDescrValue, t, t) : e === I.accDescrMultiline && this.emit(F.AccDescrMultilineValue, t, t);
	}
	emit(e, t, n) {
		return e !== -1 && this.out.push(e, t, n), n;
	}
	initial(e) {
		let t = this.text.charCodeAt(e), n = tl[t < 128 ? t : 128] ?? [];
		for (let t of n) {
			let n = t.match(this, e);
			if (!(n < 0)) return t.begin !== void 0 && this.stack.push(t.begin), this.emit(t.kind, e, n);
		}
		return e + 1;
	}
	block(e) {
		let t = this.text, n = t.charCodeAt(e);
		if (m(n)) return S(this.text, e, m);
		let r = gc(n);
		if ((r === 112 || r === 102 || r === 117) && gc(t.charCodeAt(e + 1)) === 107 && !h(t.charCodeAt(e + 2))) return this.emit(F.AttributeKey, e, e + 2);
		let i = this.generic(e);
		if (i >= 0) return this.emit(F.AttributeWord, e, i);
		if (bc(n)) {
			let n = e + 1;
			for (; n < this.n && xc(t.charCodeAt(n));) n++;
			return this.emit(F.AttributeWord, e, n);
		}
		if (n === 96) return this.stack.push(I.blockBq), e + 1;
		if (n === 34) {
			let t = this.quoted(e);
			if (t >= 0) return this.emit(F.AttributeComment, e, t);
		}
		return n === 125 ? (this.stack.pop(), this.emit(F.BlockStop, e, e + 1)) : this.emit(F.Char, e, e + 1);
	}
	style(e) {
		let t = this.text, n = t.charCodeAt(e);
		if (n === 10) {
			this.stack.pop();
			let n = e + 1;
			for (; t.charCodeAt(n) === 10;) n++;
			return this.emit(O.Newline, e, n);
		}
		if (m(n)) return S(this.text, e, m);
		if (n === 58) return this.emit(F.Colon, e, e + 1);
		if (n === 44) return this.emit(F.Comma, e, e + 1);
		if (n === 35) return this.emit(F.Brkt, e, e + 1);
		if (yc(n)) {
			let n = e + 1;
			for (; n < this.n && yc(t.charCodeAt(n));) n++;
			return this.emit(F.StyleText, e, n);
		}
		return n === 59 ? this.emit(F.Semi, e, e + 1) : this.emit(O.Error, e, Se(t, e));
	}
	entityName(e) {
		let t = this.text, n = e + 1;
		for (; n < this.n; n++) {
			let e = t.charCodeAt(n);
			if (e === 34 || e === 37 || e === 13 || e === 10 || e === 11 || e === 8 || e === 92) break;
		}
		return n > e + 1 && t.charCodeAt(n) === 34 ? n + 1 : -1;
	}
	quoted(e) {
		if (!(this.quoteFrom <= e + 1 && e + 1 <= this.quoteAt)) {
			this.quoteFrom = e + 1;
			let t = this.text.indexOf(`"`, e + 1);
			this.quoteAt = t === -1 ? this.n : t;
		}
		return this.quoteAt < this.n ? this.quoteAt + 1 : -1;
	}
	decimal(e) {
		let t = this.text, n = e;
		for (; f(t.charCodeAt(n));) n++;
		if (n === e || t.charCodeAt(n) !== 46 || !f(t.charCodeAt(n + 1))) return -1;
		for (n++; f(t.charCodeAt(n));) n++;
		return n;
	}
	oneBeforeWord(e) {
		let t = S(this.text, e + 1, m);
		if (t === e + 1) return !1;
		let n = this.text.charCodeAt(t);
		return h(n) || n === 34 || n === 39;
	}
	oneBeforeLink(e) {
		let t = this.text.charCodeAt(e + 1), n = this.text.charCodeAt(e + 2);
		return (t === 45 || t === 46) && (n === 45 || n === 46);
	}
	beforeLink(e) {
		let t = this.text.charCodeAt(e);
		return t === 46 || t === 45 || t === 124;
	}
	direction(e, t) {
		return this.dirFrom <= e && e < this.dirLineEnd || this.directions(e), (this.dirLast[t] ?? -1) >= e ? this.dirEnd[t] ?? -1 : -1;
	}
	directions(e) {
		let t = this.text, n = e;
		for (; n < this.n && !ot(t.charCodeAt(n));) n++;
		this.dirFrom = e, this.dirLineEnd = n, this.dirLast.fill(-1);
		for (let r = e; r + 9 <= n; r++) {
			if (gc(t.charCodeAt(r)) !== 100 || rl.match(this, r) < 0) continue;
			let e = S(this.text, r + 9, m);
			if (e === r + 9) continue;
			let n = String.fromCharCode(gc(t.charCodeAt(e)), gc(t.charCodeAt(e + 1))), i = wc.indexOf(n);
			if (i < 0) continue;
			let a = t.indexOf(`
`, e + 2);
			this.dirLast[i] = r, this.dirEnd[i] = a === -1 ? this.n : a;
		}
	}
	generic(e) {
		let t = this.nextTilde(e);
		if (t >= this.nextSpace(e)) return -1;
		let n = this.lastTildeOnLine(e);
		return n > t ? this.nextSpace(n + 1) : -1;
	}
	nextTilde(e) {
		if (!(this.tildeFrom <= e && e <= this.tildeAt)) {
			this.tildeFrom = e;
			let t = this.text.indexOf(`~`, e);
			this.tildeAt = t === -1 ? this.n : t;
		}
		return this.tildeAt;
	}
	nextSpace(e) {
		return this.spaceFrom <= e && e <= this.spaceAt || (this.spaceFrom = e, this.spaceAt = S(this.text, e, (e) => !m(e))), this.spaceAt;
	}
	lastTildeOnLine(e) {
		return this.lineFrom <= e && e <= this.lineAt || (this.lineFrom = e, this.lineAt = S(this.text, e, (e) => !ot(e)), this.lastTildeLine = -1), this.lastTildeLine !== this.lineAt && (this.lastTildeLine = this.lineAt, this.lastTilde = this.lineAt > 0 ? this.text.lastIndexOf(`~`, this.lineAt - 1) : -1), this.lastTilde >= e ? this.lastTilde : -1;
	}
};
const rl = L(`direction`, F.DirectionTB, !1);
function il(e, t = y(e), n) {
	let r = pc(e, t.bodyStart, t.directives.map((e) => e.range)), i = new nl(r.text);
	n ? i.probedLex(n, r, e.length) : i.lex();
	let a = i.out.finish(r.text), o = a.length - 1 + r.trivia.length, s = new ge(o + 1), c = new Int32Array(o + 1).fill(-1), l = new Int32Array(o + 1).fill(-1), u = 0, d = 0;
	for (let e = 0; e < a.length - 1; e++) {
		let t = a.start[e] ?? 0, n = a.end[e] ?? 0, i = r.start(t), o = n > t ? r.end(n) : i;
		for (; u < r.trivia.length && (r.trivia[u]?.start ?? 0) < i; u++, d++) {
			let e = r.trivia[u];
			e && s.push(e.kind === `comment` ? O.Comment : O.Directive, e.start, e.end);
		}
		c[d] = t, l[d] = n, s.push(a.kind[e] ?? O.Error, i, o), d++;
	}
	for (; u < r.trivia.length; u++) {
		let e = r.trivia[u];
		e && s.push(e.kind === `comment` ? O.Comment : O.Directive, e.start, e.end);
	}
	return {
		tokens: s.finish(e),
		textStart: c,
		textEnd: l,
		view: r
	};
}
const al = /^"`[^`]*`"$/, ol = (e) => al.test(e), sl = at(`${ce}.`);
function cl(e, t, n) {
	let r = `a:${sl(e)}.${sl(t)}`;
	return n === 1 ? r : `${r}#${n}`;
}
var ll = class {
	options;
	entities = /* @__PURE__ */ new Map();
	relationships = [];
	classes = /* @__PURE__ */ new Map();
	subgraphs = [];
	subgraphById = /* @__PURE__ */ new Map();
	taken = /* @__PURE__ */ new Set();
	direction = `TB`;
	accTitle = ``;
	accDescr = ``;
	limited = !1;
	constructor(e) {
		this.options = e;
	}
	addEntity(e, t, n, r = ``, i = {}) {
		let a = this.entities.get(e);
		if (a) !a.alias && r && (a.alias = r, i.alias && (a.aliasMarkdown = !0));
		else {
			if (this.entities.size + 1 > this.options.maxNodes) {
				this.limit(`maxNodes`, this.entities.size + 1, `entities`, n);
				return;
			}
			a = {
				id: t,
				name: e,
				alias: r,
				attributes: [],
				classes: [],
				styles: []
			}, i.name && (a.nameMarkdown = !0), r && i.alias && (a.aliasMarkdown = !0), this.entities.set(e, a);
		}
		return a;
	}
	addAttributes(e, t) {
		this.entities.get(e)?.attributes.push(...t);
	}
	isSubgraph(e) {
		return this.subgraphById.has(e);
	}
	addRelationship(e, t) {
		this.relationships.length + 1 > this.options.maxEdges ? this.limit(`maxEdges`, this.relationships.length + 1, `relationships`, t) : this.relationships.push(e);
	}
	setClass(e, t) {
		for (let n of e) this.entities.get(n)?.classes.push(...t), this.subgraphById.get(n)?.classes.push(...t);
	}
	addCssStyles(e, t) {
		for (let n of e) this.entities.get(n)?.styles.push(...t), this.subgraphById.get(n)?.styles.push(...t);
	}
	addClass(e, t) {
		for (let n of e) {
			let e = this.classes.get(n);
			e || this.classes.set(n, e = {
				name: n,
				styles: [],
				textStyles: []
			});
			for (let n of t) n.includes(`color`) && e.textStyles.push(n.replace(`fill`, `bgFill`)), e.styles.push(n);
		}
	}
	setDirection(e) {
		this.direction = e;
	}
	setAccTitle(e) {
		this.accTitle = e.replace(/^\s+/, ``);
	}
	setAccDescr(e) {
		this.accDescr = e.replace(/\n\s+/g, `
`);
	}
	addSubgraph(e, t, n, r, i = !1) {
		let a = /* @__PURE__ */ new Set(), o = [], s;
		for (let e of r) {
			if (typeof e != `string`) {
				s = e.dir;
				continue;
			}
			let t = e.trim();
			t && !a.has(t) && (a.add(t), this.taken.has(e) || o.push(e));
		}
		for (let e of o) this.taken.add(e);
		let c = {
			id: e,
			name: t,
			title: n.trim(),
			members: o,
			classes: [],
			styles: []
		};
		s && (c.direction = s), i && (c.titleMarkdown = !0), this.subgraphs.push(c), this.subgraphById.set(t, c);
	}
	model(e) {
		let t = new Set(this.subgraphs.map((e) => e.name)), n = [];
		for (let e of this.entities.values()) t.has(e.name) || n.push(e);
		let r = (e) => this.entities.has(e) || t.has(e);
		return {
			direction: this.direction,
			entities: n,
			relationships: this.relationships,
			subgraphs: this.subgraphs.map((e) => ({
				...e,
				members: e.members.filter(r)
			})),
			classes: [...this.classes.values()],
			accTitle: this.accTitle,
			accDescr: this.accDescr,
			warnings: e
		};
	}
	limit(e, t, n, r) {
		this.limited || (this.limited = !0, s(this.options, e, t, this.options[e], n, r));
	}
};
const ul = [
	F.EntityName,
	F.UnicodeText,
	F.Num,
	F.DecimalNum,
	F.EntityOne
], dl = [
	F.ZeroOrOne,
	F.ZeroOrMore,
	F.OneOrMore,
	F.OnlyOne,
	F.MdParent
], fl = [F.Identifying, F.NonIdentifying], pl = [
	F.Word,
	F.EntityName,
	F.UnicodeText
], ml = [F.UnicodeText, F.StyleText], hl = [
	F.StyleText,
	F.Num,
	F.Colon,
	F.Brkt
], gl = [
	F.Semi,
	O.Newline,
	F.Eof
], _l = [
	F.DirectionTB,
	F.DirectionBT,
	F.DirectionRL,
	F.DirectionLR
], vl = [
	...ul,
	F.AccTitle,
	F.AccDescr,
	F.AccDescrMultilineValue,
	..._l,
	F.ClassDef,
	F.Class,
	F.Style,
	F.Subgraph
], yl = [
	...vl,
	O.Newline,
	F.Eof,
	O.EOF
], bl = [...yl, F.End], xl = [
	...dl,
	F.StyleSeparator,
	F.BlockStart,
	F.Sqs
], Sl = [...dl, F.BlockStart], Cl = [F.StyleSeparator, F.BlockStart], wl = [F.AttributeWord, F.BlockStop], Tl = [
	F.AttributeKey,
	F.AttributeComment,
	F.AttributeWord,
	F.BlockStop
], El = [F.Colon, F.StyleSeparator], eu = {
	[F.ZeroOrOne]: `zeroOrOne`,
	[F.ZeroOrMore]: `zeroOrMore`,
	[F.OneOrMore]: `oneOrMore`,
	[F.OnlyOne]: `onlyOne`,
	[F.MdParent]: `mdParent`
}, tu = {
	[F.DirectionTB]: `TB`,
	[F.DirectionBT]: `BT`,
	[F.DirectionRL]: `RL`,
	[F.DirectionLR]: `LR`
}, nu = M(O.EOF, O.Newline, F.Eof, F.End), ru = M(O.EOF, F.BlockStop), iu = M(...dl, ...fl, F.StyleSeparator, F.Colon, F.Comma, F.BlockStart, F.BlockStop, F.Sqs, F.Sqe, F.Semi, F.End), au = new D([
	[`an entity name`, ul],
	["a cardinality such as `||` or `o{`", dl],
	["a line such as `--` or `..`", fl],
	["`:` and a label", [F.Colon]],
	[`a label`, [F.Word]],
	["`:::` and a class name", [F.StyleSeparator]],
	[`a name`, [F.StyleText]],
	["`{` and attributes", [F.BlockStart]],
	["`}`", [F.BlockStop]],
	[`an attribute type or name`, [F.AttributeWord]],
	["a key such as `PK`", [F.AttributeKey]],
	["an attribute comment `\"…\"`", [F.AttributeComment]],
	["`[` and an alias", [F.Sqs]],
	["`]`", [F.Sqe]],
	["a style such as `fill:#f9f`", [
		F.Num,
		F.Colon,
		F.Brkt
	]],
	["`,`", [F.Comma]],
	["a line break or `;`", [O.Newline, F.Semi]],
	["a statement such as `style`, `classDef`, `class` or `subgraph`", [
		F.AccTitle,
		F.AccDescr,
		F.AccDescrMultilineValue,
		..._l,
		F.ClassDef,
		F.Class,
		F.Style,
		F.Subgraph
	]],
	[`the accessible title`, [F.AccTitleValue]],
	[`the accessible description`, [F.AccDescrValue]],
	["`erDiagram`", [F.ErDiagram]],
	["`end`", [F.End]],
	[`the end of the text`, [O.EOF, F.Eof]]
]), ou = {
	[F.Style]: "write it as `style <entity> <styles>`, e.g. `style CUSTOMER fill:#f9f`",
	[F.ClassDef]: "write it as `classDef <name> <styles>`, e.g. `classDef hot fill:#f96`",
	[F.Class]: "write it as `class <entities> <class name>`, e.g. `class A,B hot`",
	[F.Subgraph]: "write it as `subgraph <id>` or `subgraph <id> [title]`, then statements and `end`"
}, su = [`a name`], cu = ["`,` between keys, e.g. `PK, FK`"], lu = ["a label such as `places` or `\"places order\"`"], uu = ["a style such as `fill:#f9f`"];
function du(e, t = {}) {
	return new fu(e, t).parse();
}
var fu = class {
	src;
	options;
	pre;
	lexed;
	st = new le();
	db;
	c;
	probe;
	maxDepth;
	body;
	children = [];
	items;
	frames = [];
	block;
	hint;
	constructor(e, n) {
		this.src = e, this.options = n;
		let { pre: r, probe: i } = sc(e, n, this.st, iu);
		this.pre = r, this.probe = i, this.lexed = il(e, r, i);
		let a = this.st.diagnostics;
		this.db = new ll({
			maxNodes: n.maxNodes ?? t.maxNodes,
			maxEdges: n.maxEdges ?? t.maxEdges,
			error: (e, t, n) => {
				a.error(e, t, n);
			}
		}), this.maxDepth = n.maxDepth ?? t.maxDepth, this.body = this.children;
		let { tokens: o } = this.lexed;
		this.c = i === void 0 ? new he(o, me) : new de(o, i, me);
	}
	parse() {
		let { st: e, src: t } = this;
		this.statement(() => this.header()), this.document();
		let n = this.db.model(ni(e)), r = this.pre.frontMatter?.title;
		return r && (n.title = r), {
			...rr(e, n, {
				start: this.pre.bodyStart,
				end: t.length,
				children: this.children
			}, this.lexed.tokens, this.options, this.probe),
			edgeCount: n.relationships.length
		};
	}
	text() {
		let { textStart: e, textEnd: t, view: n } = this.lexed, r = this.c.pos;
		return Tn(n.text.slice(e[r] ?? 0, t[r] ?? 0));
	}
	range() {
		let { start: e } = this.c, t = this.c.end;
		for (; t > e && /\s/.test(this.src[t - 1] ?? ``);) t--;
		return {
			start: e,
			end: t
		};
	}
	in(e) {
		return this.c.tested(e), e.includes(this.c.kind);
	}
	take(e, t) {
		this.in(e) || this.fail(e, t);
		let n = {
			name: this.text(),
			range: this.range()
		};
		return this.c.next(), n;
	}
	char(e) {
		return this.c.tested(F.Char), this.c.kind !== F.Char || this.text() !== e ? !1 : (this.c.next(), !0);
	}
	span(e, t) {
		return {
			start: e,
			end: Math.max(e, t.end)
		};
	}
	trimmed = -1;
	textEnd() {
		return this.trimmed < 0 && (this.trimmed = this.src.trimEnd().length), this.trimmed;
	}
	found() {
		let e = this.c.kind;
		if (e === O.EOF || e === F.Eof) return `the end of the text`;
		if (e === O.Newline) return `a line break`;
		let t = this.src.slice(this.range().start, this.range().end).trim() || this.text().trim();
		return t.length > 24 ? `\`${t.slice(0, 24)}…\`` : `\`${t}\``;
	}
	fail(e, t = au.names(e)) {
		let { st: n, c: r } = this;
		this.c.tested(e);
		let i = this.range(), a = r.kind;
		throw this.block && (a === O.EOF || a === F.Eof) ? (n.diagnostics.error(`UNCLOSED_BLOCK`, "Unclosed attribute block: the `{` has no closing `}`. Add `}` after the last attribute.", this.block, {
			expected: t,
			related: [tt(this.src, i)]
		}), A) : a === O.Error ? (n.diagnostics.error(`UNEXPECTED_CHARACTER`, `Unexpected character \`${this.text()}\`${this.hint ? `; ${this.hint}` : ``}.`, i, { expected: t }), A) : (n.diagnostics.unexpected(`UNEXPECTED`, i, t, this.found(), void 0, this.hint ?? this.explain()), A);
	}
	explain() {
		let e = this.c.kind;
		if ((dl.includes(e) || fl.includes(e)) && /^[a-z]/i.test(this.text())) {
			let e = this.text().trim();
			return `\`${e}\` is a cardinality or line word: quote it to use it as text, e.g. \`"${e}"\``;
		}
		if (e === F.End || e === F.ErDiagram || e === F.Subgraph) {
			let e = this.text().trim();
			return `\`${e}\` is a keyword: quote it to use it as a name, e.g. \`"${e}"\``;
		}
	}
	recover() {
		let { c: e } = this;
		this.block ? (bt(e, ru), e.eat(F.BlockStop), this.block = void 0) : bt(e, nu);
	}
	statement(e) {
		this.hint = void 0;
		try {
			e();
		} catch (e) {
			if (e !== A) throw e;
			this.recover();
		}
		this.hint = void 0, this.block = void 0;
	}
	header() {
		let { name: e, range: t } = this.take([F.ErDiagram]);
		this.st.statement(`header`, t), this.body.push({
			id: this.st.ids.statement(`header`),
			type: `Header`,
			range: t
		});
	}
	document() {
		let { c: e } = this, t = !1;
		for (;;) {
			e.tested(this.frames.length > 0 ? bl : yl);
			let n = e.kind;
			if (n === O.EOF) break;
			n === O.Newline ? e.next() : n === F.Eof ? (t = !0, e.next()) : n === F.End ? (this.frames.length > 0 ? this.closeSubgraph() : this.st.diagnostics.error(`UNEXPECTED_END`, "`end` without a `subgraph`: remove it, or open a subgraph before it with `subgraph <id>`.", this.range()), e.next()) : this.statement(() => this.stmt());
		}
		for (let e = this.frames.pop(); e; e = this.frames.pop()) e.name !== void 0 && this.st.diagnostics.error(`UNCLOSED_SUBGRAPH`, "Unclosed subgraph: this subgraph has no `end`. Add `end` after its last statement.", e.node.nameRange, {
			expected: au.names([F.End]),
			related: [tt(this.src)]
		}), this.st.endStatement(e.span, this.src.length), e.node.range.end = this.src.length, this.body = e.outer, this.items = e.outerItems, this.body.push(e.node);
		if (!t && !this.st.diagnostics.hasErrors) {
			let e = {
				start: this.src.length,
				end: this.src.length
			};
			this.st.diagnostics.error(`UNEXPECTED`, `Unexpected end of the text.`, e);
		}
	}
	stmt() {
		let { c: e } = this, t = e.kind;
		if (this.in(ul)) return this.entityStatement();
		if (t === F.AccTitle || t === F.AccDescr) return this.accessible(t);
		if (t === F.AccDescrMultilineValue) {
			if (e.start === e.end && e.start === this.src.length) return void e.next();
			let { name: n, range: r } = this.take([t]);
			if (this.src[r.end] !== `}` && r.end >= this.textEnd()) {
				let e = this.multilineRange(r);
				throw this.st.diagnostics.error(`UNCLOSED_DESCRIPTION`, "Unclosed description: the `accDescr {` has no closing `}`. Add `}` after the description.", {
					start: e.start,
					end: Math.min(e.end, e.start + 10)
				}, et(this.src)), A;
			}
			let i = n.trim();
			return this.db.setAccDescr(i), this.items?.push(i), this.simple(`AccDescr`, `accDescr`, this.multilineRange(r), []);
		}
		if (this.in(_l)) {
			let { range: e } = this.take(_l), n = tu[t];
			return this.frames.length === 0 ? this.db.setDirection(n) : this.items?.push({ dir: n }), this.simple(`Direction`, `direction`, e, []);
		}
		if (t === F.Style || t === F.ClassDef) return this.styleStatement(t);
		if (t === F.Class) return this.classStatement();
		if (t === F.Subgraph) return this.openSubgraph();
		this.fail(vl);
	}
	simple(e, t, n, r) {
		this.st.statement(t, n);
		let i = {
			id: this.st.ids.statement(t),
			type: e,
			range: n,
			refs: r
		};
		this.body.push(i);
	}
	multilineRange(e) {
		let { src: t } = this, n = (e) => /\s/.test(t[e] ?? ``), r = e.start;
		for (; r > 0 && n(r - 1);) r--;
		if (t[r - 1] === `{`) {
			for (r--; r > 0 && n(r - 1);) r--;
			t.slice(r - 8, r).toLowerCase() === `accdescr` ? r -= 8 : r = e.start;
		} else r = e.start;
		let i = this.c.tokens.end[this.c.pos - 1] ?? e.end;
		return t[i] === `}` && i++, {
			start: r,
			end: i
		};
	}
	accessible(e) {
		let t = this.c.start, n = this.take([e]), r = e === F.AccTitle ? F.AccTitleValue : F.AccDescrValue, i = this.take([r]), a = i.name.trim();
		e === F.AccTitle ? this.db.setAccTitle(a) : this.db.setAccDescr(a), this.items?.push(a);
		let o = i.range.end > n.range.end ? i.range : n.range, s = this.span(t, o);
		e === F.AccTitle ? this.simple(`AccTitle`, `accTitle`, s, []) : this.simple(`AccDescr`, `accDescr`, s, []);
	}
	entityName() {
		let e = this.c.kind, t = this.take(ul);
		return e === F.EntityName && (t.markdown = ol(t.name), t.name = t.name.replace(/"/g, ``)), t;
	}
	mention(e, t = e.range.start) {
		let n = this.st.ids.node(e.name);
		return this.st.symbol(e.name, `entity`, e.range, n === N(e.name) ? `def` : `ref`), {
			id: n,
			type: `Entity`,
			name: e.name,
			nameRange: e.range,
			range: {
				start: t,
				end: e.range.end
			}
		};
	}
	classList(e) {
		this.take([F.StyleSeparator]);
		let t = this.idList();
		e.classNames = t.map((e) => e.name);
		for (let e of t) this.st.symbol(e.name, `class`, e.range, `ref`);
		return e.range.end = t[t.length - 1]?.range.end ?? e.range.end, e.classNames;
	}
	idList() {
		let e = [this.take(ml, su)];
		for (; this.c.at(F.Comma);) this.c.next(), e.push(this.take(ml, su));
		return e;
	}
	entityStatement() {
		let { c: e } = this, t = this.entityName(), n = this.mention(t), r;
		if (e.at(F.Sqs)) {
			e.next(), this.hint = "write an alias as `A[Alias]`, e.g. `CUSTOMER[Customer]`";
			let r = this.entityName(), i;
			this.take([F.Sqe]), n.alias = r.name, n.aliasRange = r.range, n.range.end = e.tokens.end[e.pos - 1] ?? n.range.end, this.reach(n), e.at(F.StyleSeparator) && (i = this.classList(n));
			let a = this.in(Cl) && e.at(F.BlockStart) ? this.attributes(n) : void 0;
			this.endEntity(n, r.name, a, i, {
				name: t.markdown,
				alias: r.markdown
			});
			return;
		}
		if (e.at(F.StyleSeparator) && (r = this.classList(n)), this.c.tested(r ? Sl : xl), dl.includes(e.kind)) return this.relationship(n, r, t.markdown);
		let i = e.at(F.BlockStart) ? this.attributes(n) : void 0;
		this.endEntity(n, ``, i, r, { name: t.markdown });
	}
	reach(e) {
		e.range.end = Math.max(e.range.end, this.c.tokens.end[this.c.pos - 1] ?? 0);
	}
	endEntity(e, t, n, r, i) {
		let { db: a } = this;
		a.addEntity(e.name, N(e.name), e.nameRange, t, i), n && a.addAttributes(e.name, n), r && a.setClass([e.name], r), this.items?.push(e.name), this.st.statement(`entity`, e.range), this.body.push(e);
	}
	cardinality() {
		let e = this.c.kind;
		return this.take(dl), eu[e];
	}
	relationship(e, t, n) {
		let { c: r, db: i } = this;
		this.hint = "write a relationship as `A ||--o{ B : label`, with a cardinality at each end and a label";
		let a = r.start, o = this.cardinality(), s = r.kind === F.Identifying;
		this.take(fl);
		let c = this.cardinality(), l = {
			start: a,
			end: r.tokens.end[r.pos - 1] ?? a
		}, u = this.entityName(), d = this.mention(u), f;
		this.in(El) && r.at(F.StyleSeparator) && (f = this.classList(d)), this.take([F.Colon]);
		let p = r.kind, m = this.take(pl, lu), h = p === F.UnicodeText ? m.name : m.name.replace(/"/g, ``), g = this.span(e.range.start, m.range);
		i.addEntity(e.name, N(e.name), e.nameRange, ``, { name: n }), i.addEntity(d.name, N(d.name), d.nameRange, ``, { name: u.markdown });
		let _ = this.st.ids.edge(e.name, d.name), v = {
			id: _,
			from: {
				name: e.name,
				subgraph: i.isSubgraph(e.name),
				cardinality: o
			},
			to: {
				name: d.name,
				subgraph: i.isSubgraph(d.name),
				cardinality: c
			},
			identifying: s,
			label: h
		};
		ol(m.name) && (v.labelMarkdown = !0), i.addRelationship(v, g), t && i.setClass([e.name], t), f && i.setClass([d.name], f), this.items?.push(e.name, d.name), this.st.statement(`relationship`, g);
		let y = {
			id: _,
			type: `Relationship`,
			range: g,
			from: e.name,
			to: d.name,
			relRange: l,
			label: h,
			labelRange: m.range,
			children: [e, d]
		};
		this.body.push(y);
	}
	attributeCounts = /* @__PURE__ */ new Map();
	attributes(e) {
		let { c: t } = this, n = this.take([F.BlockStart]);
		this.block = n.range, this.hint = "write each attribute as `type name`, e.g. `string name PK \"comment\"`";
		let r = [], i = [], a = this.attributeCounts.get(e.name);
		for (a || this.attributeCounts.set(e.name, a = /* @__PURE__ */ new Map()); !this.in([F.BlockStop]);) {
			this.in(wl) || this.fail(wl);
			let n = t.start, o = this.take([F.AttributeWord]).name;
			this.char(`?`) && (o += `?`);
			let s = this.take([F.AttributeWord]), c = [], l = s.range;
			if (this.c.tested(Tl), t.at(F.AttributeKey)) {
				let e = this.take([F.AttributeKey]);
				for (c.push(e.name), l = e.range; this.char(`,`);) {
					let e = this.take([F.AttributeKey]);
					c.push(e.name), l = e.range;
				}
			}
			c.length > 0 && t.at(F.AttributeKey) && this.fail([F.Char], cu);
			let u = ``, d = !1;
			if (t.at(F.AttributeComment)) {
				let e = this.take([F.AttributeComment]);
				u = e.name.replace(/"/g, ``), d = ol(e.name), l = e.range;
			}
			let f = (a.get(s.name) ?? 0) + 1;
			a.set(s.name, f);
			let p = cl(e.name, s.name, f), m = {
				id: p,
				type: o,
				name: s.name,
				keys: c,
				comment: u
			};
			d && (m.commentMarkdown = !0), r.push(m), i.push({
				id: p,
				type: `Attribute`,
				range: {
					start: n,
					end: l.end
				},
				name: s.name,
				nameRange: s.range
			});
		}
		let o = this.take([F.BlockStop]);
		return this.block = void 0, e.blockRange = {
			start: n.range.start,
			end: o.range.end
		}, e.range.end = o.range.end, i.length > 0 && (e.children = i), r;
	}
	style() {
		let e = this.take(hl, uu).name;
		for (; this.in(hl);) e += this.take(hl).name;
		return e;
	}
	styleStatement(e) {
		let { c: t } = this;
		this.hint = ou[e];
		let n = t.start;
		this.take([e]);
		let r = this.idList(), i = [this.style()];
		for (; t.at(F.Comma);) t.next(), i.push(this.style());
		let a = t.tokens.end[t.pos - 1] ?? n;
		this.take(gl);
		let o = r.map((e) => e.name), s = {
			start: n,
			end: a
		};
		if (e === F.Style) {
			this.db.addCssStyles(o, i);
			for (let e of r) this.st.symbol(e.name, `entity`, e.range, `ref`);
			this.items?.push(this.word(n)), this.simple(`Style`, `style`, s, o);
		} else {
			this.db.addClass(o, i);
			for (let e of r) this.st.symbol(e.name, `class`, e.range, `def`);
			this.items?.push(this.word(n)), this.simple(`ClassDef`, `classDef`, s, o);
		}
	}
	word(e) {
		let t = e;
		for (; t < this.src.length && /[A-Za-z]/.test(this.src[t] ?? ``);) t++;
		return this.src.slice(e, t);
	}
	classStatement() {
		let { c: e } = this;
		this.hint = ou[F.Class];
		let t = e.start;
		this.take([F.Class]);
		let n = this.idList(), r = this.idList(), i = {
			start: t,
			end: r[r.length - 1]?.range.end ?? t
		}, a = n.map((e) => e.name);
		this.db.setClass(a, r.map((e) => e.name));
		for (let e of n) this.st.symbol(e.name, `entity`, e.range, `ref`);
		for (let e of r) this.st.symbol(e.name, `class`, e.range, `ref`);
		this.items?.push(this.word(t)), this.simple(`Class`, `class`, i, [...a, ...r.map((e) => e.name)]);
	}
	openSubgraph() {
		let { c: e, st: t } = this, r = e.start, i = this.take([F.Subgraph]), a = {
			id: ``,
			type: `Subgraph`,
			name: ``,
			nameRange: i.range,
			range: {
				start: r,
				end: r
			},
			children: []
		}, o = {
			node: a,
			name: void 0,
			title: ``,
			items: [],
			span: t.beginStatement(`subgraph`, r),
			outer: this.body,
			outerItems: this.items
		};
		this.frames.push(o), this.body = a.children, this.items = o.items, this.frames.length > this.maxDepth && t.diagnostics.error(n.maxDepth, `Subgraphs are nested ${this.frames.length} deep here, over the limit of ${this.maxDepth}. The limit is set by the page or app that renders the diagram.`, i.range);
		try {
			this.hint = ou[F.Subgraph];
			let n = this.entityName();
			a.name = n.name.trim(), a.nameRange = n.range;
			let r = n.name, i = n.markdown === !0;
			if (e.at(F.Sqs)) {
				e.next();
				let t = [this.entityName()];
				for (; this.in(ul);) t.push(this.entityName());
				this.take([F.Sqe]), r = t.map((e) => e.name).join(` `), i = t.length === 1 && t[0].markdown === !0, a.title = r;
			}
			this.take(gl), o.name = a.name, o.title = r, o.titleMarkdown = i, t.symbol(a.name, `subgraph`, n.range, `def`);
		} finally {
			a.id = o.name === void 0 ? t.ids.statement(`subgraph`) : t.ids.subgraph(o.name);
		}
	}
	closeSubgraph() {
		let e = this.frames.pop(), t = this.range().end;
		this.st.endStatement(e.span, t), e.node.range.end = t, this.body = e.outer, this.items = e.outerItems, this.body.push(e.node), e.name !== void 0 && (this.db.addSubgraph(e.node.id, e.name, e.title, e.items, e.titleMarkdown), this.items?.push(e.name));
	}
};
function pu(e, t = y(e)) {
	return e.startsWith(`erDiagram`, c(e, t));
}
const { half: mu, bar: hu, bar2: gu, barMany: _u, toe: vu } = an, { circleR: yu, circleOne: bu } = an, xu = (e, t) => Math.abs(e.x - t.x) < .01 && Math.abs(e.y - t.y) < .01;
function Su(e, t) {
	let n = t.x - e.x, r = t.y - e.y, i = Math.hypot(n, r);
	return i < 1e-9 ? {
		x: 0,
		y: 0
	} : {
		x: n / i,
		y: r / i
	};
}
function Cu(e) {
	let t = [];
	for (let n of e) if (!(t.length > 0 && xu(t[t.length - 1], n))) {
		if (t.length >= 2) {
			let e = t[t.length - 2], r = t[t.length - 1], i = Su(e, r), a = Su(r, n);
			Math.abs(i.x * a.y - i.y * a.x) < 1e-6 && i.x * a.x + i.y * a.y > 0 && t.pop();
		}
		t.push(n);
	}
	return t;
}
function wu(e, t) {
	let n = Cu(t), r = e.path().moveTo(n[0].x, n[0].y);
	for (let e = 1; e < n.length - 1; e++) {
		let t = n[e - 1], i = n[e], a = n[e + 1], o = Math.hypot(i.x - t.x, i.y - t.y), s = Math.hypot(a.x - i.x, a.y - i.y), c = Math.min(5, o / 2, s / 2), l = Su(t, i), u = Su(i, a);
		r.lineTo(i.x - l.x * c, i.y - l.y * c).quadTo(i.x, i.y, i.x + u.x * c, i.y + u.y * c);
	}
	let i = n[n.length - 1];
	return r.lineTo(i.x, i.y).done();
}
function Tu(e) {
	let t = (e) => `${e.box}|${Math.round(e.end.dx)},${Math.round(e.end.dy)}`, n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = t(r), i = n.get(e);
		i || n.set(e, i = []), i.push(r);
	}
	return e.map((e) => {
		let r = 1 / 0;
		for (let i of n.get(t(e))) {
			if (i === e) continue;
			let t = Math.abs((i.end.x - e.end.x) * -e.end.dy + (i.end.y - e.end.y) * e.end.dx);
			t > .01 && (r = Math.min(r, t));
		}
		let i = r / (2 * mu + 4);
		return i >= 1 ? e.end : {
			...e.end,
			scale: i
		};
	});
}
function Eu(e, t) {
	let n = Cu(e);
	if (n.length < 2) return;
	let r = t ? n[0] : n[n.length - 1], i = Su(r, t ? n[1] : n[n.length - 2]);
	return {
		x: r.x,
		y: r.y,
		dx: i.x,
		dy: i.y
	};
}
const ed = {
	onlyOne: `marker onlyOne`,
	zeroOrOne: `marker zeroOrOne`,
	oneOrMore: `marker oneOrMore`,
	zeroOrMore: `marker zeroOrMore`,
	mdParent: `marker mdParent`
};
function td(e, t, n, r) {
	if (t === `mdParent`) return;
	let { x: i, y: a, dx: o, dy: s } = n, c = n.scale ?? 1, l = (e, t) => i + o * e - s * t * c, u = (e, t) => a + s * e + o * t * c, d = e.path(), f = (e) => void d.moveTo(l(e, -mu), u(e, -mu)).lineTo(l(e, mu), u(e, mu)), p = () => {
		for (let e of [-mu, mu]) d.moveTo(l(0, e), u(0, e)).quadTo(l(vu / 2, e), u(vu / 2, e), l(vu, 0), u(vu, 0));
	}, m;
	t === `onlyOne` ? (f(hu), f(gu)) : t === `zeroOrOne` ? (f(hu), m = bu) : t === `oneOrMore` ? (p(), f(_u)) : (p(), m = r.manyCircle), e.open(`g`, { class: ed[t] }), e.leaf(`path`, {
		d: d.done(),
		fill: `none`,
		...r.line
	}), m !== void 0 && e.leaf(`circle`, {
		cx: l(m, 0),
		cy: u(m, 0),
		r: yu * c,
		fill: r.circleFill,
		...r.line
	}), e.close();
}
const nd = [
	`attribute-type`,
	`attribute-name`,
	`attribute-keys`,
	`attribute-comment`
];
function rd(e, t) {
	let n = t.entities.some((e) => e.rows.length > 0), r = t.entities.some((e) => e.rows.length > 1), i = (t) => e.value(t) !== e.value(`mainBkg`);
	return {
		rowOdd: n ? e.color(`rowOdd`) : void 0,
		rowEven: r ? e.color(`rowEven`) : void 0,
		rowOddText: n && i(`rowOdd`) ? e.color(`erRowOddTextColor`) : void 0,
		rowEvenText: r && i(`rowEven`) ? e.color(`erRowEvenTextColor`) : void 0
	};
}
function id(e, t) {
	let n = {
		fill: e.color(`mainBkg`),
		stroke: e.outline(`nodeBorder`),
		strokeWidth: e.length(`strokeWidth`),
		text: e.color(`nodeTextColor`),
		...rd(e, t),
		shadow: e.value(`dropShadow`) === `none` ? void 0 : e.filter(`dropShadow`)
	}, r = t.edges.length > 0 ? {
		stroke: e.color(`lineColor`),
		strokeWidth: e.length(`strokeWidth`)
	} : void 0, i = t.edges.some((e) => e.relationship.from.cardinality.startsWith(`zero`) || e.relationship.to.cardinality.startsWith(`zero`)), a = r && {
		line: {
			stroke: r.stroke,
			"stroke-width": r.strokeWidth
		},
		circleFill: i ? e.color(`erMarkerFill`) : void 0,
		manyCircle: i ? e.number(`erZeroOrMoreCircleOffset`) : 0
	}, o = t.groups.length > 0 ? {
		fill: e.color(`clusterBkg`),
		stroke: e.outline(`clusterBorder`),
		strokeWidth: e.length(`clusterStrokeWidth`),
		text: e.color(`titleColor`)
	} : void 0, s = t.edges.some((e) => e.label.width > 0) ? {
		fill: e.color(`erEdgeLabelBackground`),
		text: e.color(`erEdgeLabelColor`)
	} : void 0;
	return {
		font: e.font(),
		fontSize: e.length(`fontSize`),
		table: n,
		line: r,
		ends: a,
		cluster: o,
		edgeLabel: s,
		slotOf: pt(e)
	};
}
function ad(e, t) {
	let n = [];
	for (let r of e.edges) {
		let e = t.edges.get(r.id)?.points;
		if (!e || e.length < 2) continue;
		let i = Eu(e, !0), a = Eu(e, !1);
		i && n.push({
			box: r.source,
			end: i,
			edge: r.id,
			start: !0
		}), a && n.push({
			box: r.target,
			end: a,
			edge: r.id,
			start: !1
		});
	}
	let r = Tu(n), i = /* @__PURE__ */ new Map();
	return n.forEach((e, t) => {
		let n = i.get(e.edge);
		n || i.set(e.edge, n = [void 0, void 0]), n[+!e.start] = r[t];
	}), i;
}
function od(e, t, n, r) {
	let i = t.er ?? oi(e, n), a = {
		w: r,
		layout: t,
		er: i,
		ctx: n,
		paint: id(n.theme, i),
		padX: i.pad.x,
		ends: ad(i, t)
	}, o = mt(e.title, t.width, n.config.er?.titleTopMargin ?? 25, n, n.theme.number(`fontSize`)), s = o && n.theme.color(`textColor`);
	sd(a, e, wt(t, o, 8));
	let c = new Map(e.relationships.map((e, t) => [e, t]));
	a.paint.cluster && cd(a), r.open(`g`, {
		class: `edgePaths`,
		fill: `none`
	});
	for (let e of i.edges) dd(a, e, c.get(e.relationship) ?? 0);
	if (r.close(), r.open(`g`, { class: `edgeLabels` }), a.paint.edgeLabel) for (let e of i.edges) fd(a, e, c.get(e.relationship) ?? 0);
	r.close(), r.open(`g`, {
		class: `nodes`,
		fill: a.paint.table.text
	});
	for (let e of i.entities) pd(a, e);
	r.close(), o && s && r.label(o.label, o.x, o.y, {
		class: `erDiagramTitleText`,
		fill: s
	}), r.close();
}
function sd({ w: e, ctx: t, paint: n }, r, i) {
	dt(e, t, {
		name: `er erDiagram`,
		viewBox: i,
		maxWidth: t.config.er?.useMaxWidth !== !1,
		title: r.accTitle,
		desc: r.accDescr,
		attrs: {
			"font-family": n.font,
			"font-size": n.fontSize
		}
	});
}
function cd({ w: e, layout: t, er: n, ctx: r, paint: i }) {
	let a = i.cluster;
	e.open(`g`, { class: `clusters` });
	for (let o of n.groups) ld(e, o, t.groups.get(o.id), r, i, a);
	e.close();
}
function ld(e, t, n, r, i, a) {
	if (!n) return;
	let o = t.subgraph, s = t.style.shape.fill;
	e.open(`g`, {
		class: `cluster` + xe(o.classes),
		"data-id": o.name,
		"data-ast": o.id
	}), e.outline(`group`, `rect`, {
		x: n.x - n.width / 2,
		y: n.y - n.height / 2,
		width: n.width,
		height: n.height,
		fill: a.fill,
		stroke: a.stroke,
		"stroke-width": a.strokeWidth,
		filter: i.table.shadow,
		...t.style.shape
	}), e.label(t.label, n.title.x, n.title.y, {
		class: `cluster-label`,
		fill: s && r.theme.ink(s) || a.text,
		...t.style.text
	}), e.close();
}
const ud = (e, t) => `id_${e.relationship.from.name}_${e.relationship.to.name}_${t}`;
function dd({ w: e, layout: t, paint: n, ends: r }, i, a) {
	let o = i.relationship, s = t.edges.get(i.id);
	if (e.open(`g`, {
		class: `edge relationshipLine edge-thickness-normal edge-pattern-` + (o.identifying ? `solid` : `dashed`),
		"data-id": ud(i, a),
		"data-ast": i.id
	}), s && s.points.length > 1 && n.line && n.ends) {
		e.outline(`edge`, `path`, {
			d: s.curve ? gt(e, s.points, s.curve, 0, 0, s.radius).d : wu(e, s.points),
			stroke: n.line.stroke,
			"stroke-width": n.line.strokeWidth,
			"stroke-dasharray": o.identifying ? void 0 : `8,8`
		});
		let [t, a] = r.get(i.id) ?? [];
		t && td(e, o.from.cardinality, t, n.ends), a && td(e, o.to.cardinality, a, n.ends);
	}
	e.close();
}
function fd({ w: e, layout: t, ctx: n, paint: r }, i, a) {
	let o = t.edges.get(i.id)?.label;
	if (!o || i.label.width === 0 || !r.line) return;
	let { fill: s, text: c } = r.edgeLabel;
	Te(e, i.label, o, ud(i, a), {
		fill: s,
		stroke: r.line.stroke,
		text: { fill: c },
		patch: (n.units ?? oe).builder.labelPatch
	});
}
function pd(e, t) {
	let { w: n, layout: r, ctx: i, paint: a } = e, o = r.nodes.get(t.id);
	if (!o) return;
	let s = a.slotOf(t.order), c = a.table, l = t.style.shape;
	n.open(`g`, {
		class: `node` + xe(t.classes),
		"data-id": t.entity.name,
		"data-ast": t.id,
		"data-color-id": s?.id,
		transform: w(o.x, o.y)
	});
	let u = it(t, o), d = -u.width / 2, f = -u.height / 2, p = {
		fill: s?.fill ?? c.fill,
		stroke: s?.stroke ?? c.stroke,
		"stroke-width": c.strokeWidth,
		...l
	};
	n.outline(`node`, `rect`, {
		class: `outer-path`,
		x: d,
		y: f,
		width: u.width,
		height: u.height,
		filter: c.shadow,
		...p
	});
	let m = {
		fill: l.fill ? i.theme.ink(l.fill) : void 0,
		...t.style.text
	};
	if (t.rows.length === 0) {
		n.label(t.label, 0, 0, {
			class: `name`,
			...m
		}), n.close();
		return;
	}
	hd(e, t, s, {
		left: d,
		top: f,
		width: u.width
	}, m), _d(n, t, p, {
		left: d,
		top: f,
		width: u.width,
		height: u.height
	});
	let h = t.header;
	n.label(t.label, 0, f + h.at + h.size / 2, {
		class: `name`,
		...m
	}), n.close();
}
function md(e, t, n) {
	let r = (n + 1) % 2 == 0, i = r ? `row-rect-even` : `row-rect-odd`;
	return t ? {
		rowClass: i,
		fill: t,
		ink: void 0
	} : r ? {
		rowClass: i,
		fill: e.rowEven,
		ink: e.rowEvenText
	} : {
		rowClass: i,
		fill: e.rowOdd,
		ink: e.rowOddText
	};
}
function hd({ w: e, paint: t, padX: n }, r, i, { left: a, top: o, width: s }, c) {
	let l = r.style.shape.fill ?? i?.fill;
	for (let i = 0; i < r.rows.length; i++) {
		let u = r.rows[i], { rowClass: d, fill: f, ink: p } = md(t.table, l, i);
		e.open(`g`, {
			class: d,
			"data-id": u.attribute.name,
			"data-ast": u.attribute.id,
			fill: p
		}), e.outline(`part`, `rect`, {
			x: a,
			y: o + u.band.at,
			width: s,
			height: u.band.size,
			fill: f,
			stroke: `none`
		}), gd(e, r, u, {
			left: a,
			padX: n,
			cy: o + u.band.at + u.band.size / 2
		}, c), e.close();
	}
}
function gd(e, t, n, { left: r, padX: i, cy: a }, o) {
	for (let s = 0; s < 4; s++) {
		let c = t.columns[s], l = n.cells[s];
		c.size !== 0 && l.width !== 0 && e.label(l, r + c.at + i + l.width / 2, a, {
			class: nd[s],
			...o
		});
	}
}
function _d(e, t, n, { left: r, top: i, width: a, height: o }) {
	let s = r + a, c = i + o, l = i + t.header.at + t.header.size, u = e.path().moveTo(r, i).lineTo(s, i).lineTo(s, c).lineTo(r, c).close().moveTo(r, l).lineTo(s, l);
	for (let e = 1; e < t.rows.length; e++) {
		let n = i + t.rows[e].band.at;
		u.moveTo(r, n).lineTo(s, n);
	}
	for (let e = 1; e < t.columns.length; e++) {
		let n = t.columns[e];
		n.size !== 0 && u.moveTo(r + n.at, l).lineTo(r + n.at, c);
	}
	e.outline(`divider`, `path`, {
		class: `divider`,
		d: u.done(),
		fill: `none`,
		stroke: n.stroke,
		"stroke-width": n[`stroke-width`],
		"stroke-dasharray": n[`stroke-dasharray`],
		"stroke-opacity": n[`stroke-opacity`],
		opacity: n.opacity
	});
}
const vd = {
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
	}(`rowOdd ro color - rowEven re color - erEdgeLabelBackground eel color - erEdgeLabelColor eec color - erMarkerFill emf color - erRowOddTextColor eot color - erRowEvenTextColor eet color - erZeroOrMoreCircleOffset ezc length -`),
	rules: { light: {
		rowOdd: `inline(rowBkg)`,
		rowEven: `inline(rowAltBkg)`,
		erEdgeLabelBackground: `inline(linkLabelBkg)`,
		erEdgeLabelColor: `contrast(erEdgeLabelBackground, textColor, contrast(erEdgeLabelBackground, #000000, #ffffff))`,
		erMarkerFill: `#ffffff`,
		erRowOddTextColor: `contrast(rowOdd, contrast(rowOdd, ifSet(nodeTextColor, textColor), textColor), background)`,
		erRowEvenTextColor: `contrast(rowEven, contrast(rowEven, ifSet(nodeTextColor, textColor), textColor), background)`
	} },
	families: {
		classic: { tokens: { erZeroOrMoreCircleOffset: 30 } },
		redux: {
			rules: {
				rowOdd: `mainBkg`,
				rowEven: `mainBkg`,
				erMarkerFill: `mainBkg`
			},
			tokens: { erZeroOrMoreCircleOffset: 28 }
		},
		indigo: { fallback: `redux` },
		neo: { fallback: `redux` }
	}
}, yd = (e) => e.limits ?? b(e.config), bd = {
	id: `er`,
	formats: [`svg`, `ascii`],
	layoutKind: `graph`,
	configDefaults: nr,
	detector: (e) => pu(e),
	parse: (e, t) => {
		let n = yd(t);
		return du(e, {
			preprocessed: t.preprocessed,
			maxEdges: n.maxEdges,
			maxNodes: n.maxNodes,
			maxDepth: n.maxDepth
		});
	},
	labels: function(e) {
		return [
			...e.entities.flatMap((e) => [e.alias || e.name, ...e.attributes.flatMap((e) => [
				wi(e.type),
				e.name,
				e.keys.join(`,`),
				e.comment
			])]),
			...e.relationships.map((e) => e.label),
			...e.subgraphs.map((e) => e.title)
		];
	},
	layout: (e, t) => dr(e, t),
	render: (e, t, n, r) => od(e, t, n, r),
	theme: vd
};
var xd = e({
	default: () => bd,
	er: () => bd
});
const Sd = `__proto__`, Cd = /^after\s+([\d\w- ]+)/, wd = /^until\s+([\d\w- ]+)/;
function Td(e) {
	let t = /* @__PURE__ */ new Map();
	return e.forEach((e, n) => t.set(e.id, n)), t.delete(Sd), t;
}
function Ed(e, t) {
	let n = /* @__PURE__ */ new Map(), r = 0;
	return t.map((t) => {
		for (; r < e.length && e[r].range.start < t.range.start; r++) e[r].id !== `__proto__` && n.set(e[r].id, r);
		return t.ids.map((e) => n.get(e));
	});
}
const ef = (e) => Math.max(1, Math.ceil(e.trim().length / 10));
var tf = class {
	max;
	taken = 0;
	constructor(e = i) {
		this.max = e;
	}
	take(e) {
		if (this.taken += e, !(this.taken <= this.max)) throw new r(`maxLayoutWork`, this.max, this.taken, `The gantt chart's schedule needs more than ${this.max} steps (it had taken ${this.taken} when it stopped): every day a task spans is walked for its excluded days, on each pass. Shorten the long tasks or drop the excludes; the limit is set by the page or app that renders the diagram (limits.maxLayoutWork).`);
	}
}, nf = class extends Error {
	kind;
	index;
	constructor(e, t, n) {
		super(n), this.name = `ScheduleError`, this.kind = e, this.index = t;
	}
};
const rf = {
	friday: 5,
	saturday: 6
}, af = `YYYY-MM-DD`, of = pn.map((e) => e.toLowerCase());
function sf(e, t) {
	return new cf(e, t.now, t.steps ?? new tf()).run();
}
var cf = class {
	input;
	steps;
	tasks;
	state;
	byId;
	nowDate;
	today;
	format;
	includes;
	excludes;
	hasExcludes;
	weekendStart;
	unknown = /* @__PURE__ */ new Set();
	unknownRefs = /* @__PURE__ */ new Map();
	bad = /* @__PURE__ */ new Set();
	milestoneBad = /* @__PURE__ */ new Set();
	waitStart = /* @__PURE__ */ new Map();
	waitEnd = /* @__PURE__ */ new Map();
	remaining = /* @__PURE__ */ new Map();
	nextWave = [];
	cost;
	constructor(e, t, n) {
		this.input = e, this.steps = n, this.cost = ef(e.dateFormat), this.tasks = e.tasks, this.byId = Td(e.tasks), this.state = e.tasks.map(() => ({
			manualEnd: !1,
			processed: !1
		})), this.nowDate = new Date(t);
		let r = new Date(t);
		r.setHours(0, 0, 0, 0), this.today = r.getTime(), this.format = e.dateFormat.trim(), this.includes = new Set(e.includes), this.excludes = new Set(e.excludes), this.hasExcludes = e.excludes.length > 0, this.weekendStart = rf[e.weekend];
	}
	run() {
		for (let e = 0; e < this.tasks.length; e++) this.compile(e);
		for (; this.nextWave.length > 0;) {
			let e = this.nextWave;
			this.nextWave = [], e.length > 1 && e.sort((e, t) => e - t);
			for (let t of e) this.compile(t);
		}
		let e = 0, t = /* @__PURE__ */ new Set();
		return {
			tasks: this.tasks.map((n, r) => {
				let i = this.state[r];
				return i.processed || t.add(n.id), {
					index: r,
					task: n,
					...i.start === void 0 ? {} : { start: i.start },
					...i.end === void 0 ? {} : { end: i.end },
					...i.renderEnd === void 0 ? {} : { renderEnd: i.renderEnd },
					manualEnd: i.manualEnd,
					order: n.tags.includes(`vert`) ? -1 : e++
				};
			}),
			unknownIds: [...this.unknown],
			unknownRefs: [...this.unknownRefs.values()],
			badDurations: [...this.bad],
			milestoneBadDurations: [...this.milestoneBad],
			unresolvedIds: [...t],
			steps: this.steps.taken
		};
	}
	defer(e, t, n) {
		let r = /* @__PURE__ */ new Set();
		for (let i of t) {
			if (r.has(i)) continue;
			r.add(i);
			let t = n.get(i);
			t === void 0 ? n.set(i, [e]) : t.push(e);
		}
		this.remaining.set(e, r.size);
	}
	wake(e, t) {
		let n = t.get(e);
		if (n !== void 0) {
			t.delete(e);
			for (let e of n) {
				let t = (this.remaining.get(e) ?? 0) - 1;
				t <= 0 ? (this.remaining.delete(e), this.nextWave.push(e)) : this.remaining.set(e, t);
			}
		}
	}
	compile(e) {
		let t = this.tasks[e], n = this.state[e];
		if (n.processed) return;
		if (t.fields.length > 3) throw new nf(`tooManyFields`, e, `Task "${t.text.trim()}" has too many fields: a task takes tags, then an id, a start, and an end or a duration.`);
		if (n.start === void 0) {
			let r = this.resolveStart(e, t);
			if (r === void 0) return;
			n.start = r, this.wake(e, this.waitStart);
		}
		let r = this.endDate(e, n.start, t.end);
		r !== void 0 && (n.end = r, n.processed = !0, n.manualEnd = ti(t.end, af, this.nowDate) !== void 0, this.hasExcludes && !n.manualEnd && this.pushEnd(e, n), this.wake(e, this.waitEnd));
	}
	resolveStart(e, t) {
		if (t.start !== void 0) return this.startDate(e, t.start);
		let n = t.prevId === void 0 ? void 0 : this.byId.get(t.prevId);
		if (n === void 0) throw new nf(`noStart`, e, `Task "${t.text.trim()}" has no start: the first task needs a start date or "after <id>".`);
		let r = this.state[n].end;
		return r === void 0 && this.defer(e, [n], this.waitEnd), r;
	}
	referenced(e, t, n) {
		let r = [];
		for (let i of e.split(` `)) {
			if (i === ``) continue;
			let e = this.byId.get(i);
			e === void 0 ? this.noteUnknown(i, t, n) : r.push(e);
		}
		return r;
	}
	noteUnknown(e, t, n) {
		this.unknown.add(e);
		let r = `${t} ${e}`, i = this.tasks[n].tags.includes(`milestone`), a = this.unknownRefs.get(r);
		a === void 0 ? this.unknownRefs.set(r, {
			id: e,
			kind: t,
			milestone: i
		}) : i && (a.milestone = !0);
	}
	resolveRefDate(e, t, n) {
		let r = this.referenced(t, n.kind, e);
		if (r.length === 0) return this.today;
		let i, a = [];
		for (let e of r) {
			let t = this.state[e][n.field];
			t === void 0 ? a.push(e) : i = i === void 0 ? t : n.choose(i, t);
		}
		if (a.length > 0) this.defer(e, a, n.table);
		else return i;
	}
	startDate(e, t) {
		let n = t.trim(), r = Cd.exec(n);
		if (r !== null) return this.resolveRefDate(e, r[1], {
			kind: `after`,
			field: `end`,
			choose: Math.max,
			table: this.waitEnd
		});
		let i = ui(n, this.format, this.nowDate);
		if (i === void 0 || !lr(i)) throw new nf(`invalidDate`, e, `Invalid date:${n} (it is not a date in the "${this.format}" format, nor one JavaScript can read).`);
		return i.getTime();
	}
	endDate(e, t, n) {
		let r = n.trim(), i = wd.exec(r);
		if (i !== null) return this.resolveRefDate(e, i[1], {
			kind: `until`,
			field: `start`,
			choose: Math.min,
			table: this.waitStart
		});
		let a = li(r, this.format, this.nowDate);
		if (a !== void 0) return (this.input.inclusiveEndDates ? mn(a, 1, `d`) : a).getTime();
		let [o, s] = ei(r);
		if (Number.isNaN(o)) return this.noteBadDuration(e, r), t;
		let c = mn(new Date(t), o, s);
		return lr(c) ? c.getTime() : t;
	}
	noteBadDuration(e, t) {
		this.bad.add(t), this.tasks[e].tags.includes(`milestone`) && this.milestoneBad.add(t);
	}
	pushEnd(e, t) {
		let n = hn(new Date(t.start), 1), r = new Date(t.end), i = hn(r, 1e4).getTime(), a = !1, o;
		for (; n.getTime() <= r.getTime();) {
			if (this.steps.take(this.cost), a || (o = r.getTime()), (a = this.excluded(n)) && (r = hn(r, 1)).getTime() > i) throw new nf(`excluded`, e, `Failed to find a valid date that was not excluded by \`excludes\` after 10,000 iterations (task "${this.tasks[e].text.trim()}").`);
			n = hn(n, 1);
		}
		t.end = r.getTime(), o === void 0 ? delete t.renderEnd : t.renderEnd = o;
	}
	excluded(e) {
		return lf(e, this.format, this.includes, this.excludes, this.weekendStart);
	}
};
function lf(e, t, n, r, i) {
	let a = ar(e, t.trim()), o = ar(e, af);
	if (a !== void 0 && n.has(a) || n.has(o)) return !1;
	let s = e.getDay() || 7;
	return r.has(`weekends`) && (s === i || s === i + 1) || r.has(of[e.getDay()]) ? !0 : a !== void 0 && r.has(a) || r.has(o);
}
var uf = class extends k {
	point(e, t) {
		return this.add({
			x: e,
			y: t,
			width: 0,
			height: 0
		}), this;
	}
	text(e) {
		let t = e.text.width, n = {
			start: 0,
			middle: t / 2,
			end: t
		}[e.anchor];
		this.add({
			x: e.x - n,
			y: e.y - e.text.baseline,
			width: t,
			height: e.text.height
		});
	}
};
const df = /^(?:0|[1-9]\d*)$/, ff = 2 ** 32 - 2, pf = (e) => df.test(e) && Number(e) <= ff;
function mf(e) {
	let t = [...new Set(e)];
	return [...t.filter(pf).sort((e, t) => Number(e) - Number(t)), ...t.filter((e) => !pf(e))];
}
const hf = (e) => e.start !== void 0 && e.end !== void 0;
function gf(e, t, n) {
	let r = e.filter((e) => !e.task.tags.includes(`vert`)), i = /* @__PURE__ */ new Map();
	if (!n) {
		for (let e of r) i.set(e.index, e.order);
		let e = /* @__PURE__ */ new Map();
		for (let n of r) e.set(t[n.index], (e.get(t[n.index]) ?? 0) + 1);
		return {
			count: r.length,
			of: i,
			sections: mf(e.keys()).map((t) => [t, e.get(t)])
		};
	}
	let a = /* @__PURE__ */ new Map();
	for (let e of r) {
		let n = a.get(t[e.index]) ?? [];
		hf(e) && n.push(e), a.set(t[e.index], n);
	}
	let o = [], s = 0;
	for (let e of mf(a.keys())) {
		let t = _f(a.get(e), s, i) + 1;
		o.push([e, t]), s += t;
	}
	return {
		count: s,
		of: i,
		sections: o
	};
}
function _f(e, t, n) {
	let r = [], i = [...e].sort((e, t) => e.start - t.start || e.order - t.order), a = 0;
	for (let e of i) {
		let i = r.findIndex((t) => e.start >= t);
		i < 0 && (i = r.length), r[i] = e.end, n.set(e.index, i + t), i > a && (a = i);
	}
	return a;
}
const vf = (e) => e.task.tags.includes(`vert`), yf = (e) => e.start !== void 0 && e.end !== void 0;
function bf(e) {
	if (!e.some((e) => !vf(e) && yf(e))) return;
	let t = 1 / 0, n = -1 / 0;
	for (let r of e) r.start !== void 0 && (t = Math.min(t, r.start)), r.end !== void 0 && (n = Math.max(n, r.end));
	return {
		start: t,
		end: n
	};
}
function xf(e, t, n) {
	let r = t.tasks.map((e) => e.section === void 0 ? `` : t.sections[e.section]?.text ?? ``), i = gf(n.tasks, r, e.compact), a = e.barHeight + e.barGap, o = e.width, s = 2 * e.topPadding + i.count * a, c = o - e.leftPadding - e.rightPadding, l = n.tasks.filter((e) => !vf(e)), u = /* @__PURE__ */ new Map();
	for (let e of l) {
		let t = r[e.index];
		u.has(t) || u.set(t, u.size);
	}
	let d = bf(n.tasks);
	return {
		env: e,
		model: t,
		names: r,
		plan: n,
		w: o,
		h: s,
		gap: a,
		plotWidth: c,
		rows: i,
		plain: l,
		...d ? { domain: d } : {},
		slot(t) {
			let n = u.get(t);
			return n === void 0 ? 0 : n % e.numberSectionStyles;
		},
		scale: function(e, t) {
			let n = e ? e.end - e.start : 0;
			return !e || n === 0 ? () => Math.round(t / 2) : (r) => Math.round(t * ((r - e.start) / n));
		}(d, c),
		bounds: new uf().point(0, 0).point(o, s)
	};
}
function Sf(e) {
	return [...e].sort((e, t) => e.start === void 0 || t.start === void 0 ? 0 : e.start - t.start);
}
const Cf = `GANTT_CONFIG_IGNORED`;
function wf(e, t, n, r, i) {
	if (e === void 0) return t;
	let a = ie(e, n);
	return a !== void 0 && Number.isFinite(a) && a > 0 ? a : (function(e, t, n, r) {
		e({
			code: Cf,
			message: `Ignored gantt.${t}: ${r}; using ${String(n)}`,
			path: `gantt.${t}`
		});
	}(i, r, t, `it is not a font size`), t);
}
const Tf = (e) => typeof e == `string` && e !== `` ? e : void 0, Ef = /(\$\$[\s\S]*?\$\$)/, ep = /[&<]|\\(?=n)/g, tp = {
	"&": `&amp;`,
	"<": `&lt;`,
	"\\": `&#92;`
}, np = (e) => re(e).replace(ep, (e) => tp[e]), rp = (e, t) => e.split(Ef).map((e, n) => n % 2 == 1 && t(e) ? e : np(e)).join(``), ip = /<\/br\s*\/?>/gi;
function ap(e) {
	let t = tn, n = t.defaults, r = e.config.gantt ?? {}, i = e.warn, a = st(Cf, i), o = e.theme.number(`fontSize`), s = e.theme.value(`fontFamily`), c = wf(r.fontSize, n.fontSize, o, `fontSize`, i), l = wf(r.sectionFontSize, n.sectionFontSize, o, `sectionFontSize`, i), u = (e) => ({
		family: s,
		size: e,
		weight: t.weightNormal
	}), d = r.useWidth, f = e.units?.id === `cell` ? void 0 : e.availableWidth, p = f !== void 0 && Number.isFinite(f) && f > 0 ? f : t.width;
	d !== void 0 && (p = a(d, p, `gantt.useWidth`));
	let m = {
		task: u(c),
		section: u(l),
		tick: u(t.tickFontSize),
		title: u(t.titleFontSize),
		vert: u(t.vertFontSize)
	}, h = (t, n) => {
		let r = e.inline?.extract(t, n, e.measurer);
		return r !== void 0 && r.boxes.length === 1 && r.source.length === 1;
	}, g = e.inline ? { inline: e.inline } : {}, _ = /* @__PURE__ */ new Set(), v = {
		config: e.config,
		warn: (e) => {
			_.has(e.code) || (_.add(e.code), i(e));
		},
		...g
	}, y = (t, n, r = 0) => {
		let i = ht(t, void 0, v);
		return ae(i.text, n, 1 / 0, e.measurer, {
			...i,
			style: r,
			...g
		});
	};
	return {
		m: t,
		titleTopMargin: a(r.titleTopMargin, n.titleTopMargin, `gantt.titleTopMargin`),
		barHeight: a(r.barHeight, n.barHeight, `gantt.barHeight`),
		barGap: a(r.barGap, n.barGap, `gantt.barGap`),
		topPadding: a(r.topPadding, n.topPadding, `gantt.topPadding`),
		rightPadding: a(r.rightPadding, n.rightPadding, `gantt.rightPadding`),
		leftPadding: a(r.leftPadding, n.leftPadding, `gantt.leftPadding`),
		gridLineStartPadding: a(r.gridLineStartPadding, n.gridLineStartPadding, `gantt.gridLineStartPadding`),
		numberSectionStyles: Math.floor(a(r.numberSectionStyles, n.numberSectionStyles, `gantt.numberSectionStyles`, 1)),
		fontSize: c,
		sectionFontSize: l,
		...Tf(r.axisFormat) === void 0 ? {} : { axisFormat: Tf(r.axisFormat) },
		...Tf(r.tickInterval) === void 0 ? {} : { tickInterval: Tf(r.tickInterval) },
		...Tf(r.weekday) === void 0 ? {} : { weekday: Tf(r.weekday) },
		topAxis: r.topAxis === !0,
		compact: r.displayMode === `compact`,
		width: p,
		fonts: m,
		label: e.units?.id === `cell` ? (e, t) => y(e, t) : y,
		sectionLabel: (e) => y(e.replace(ip, `<br>`), m.section),
		tickLabel: (t) => ae(rp(t, (e) => h(e, m.tick)), m.tick, 1 / 0, e.measurer, g)
	};
}
const op = {
	inside: `middle`,
	right: `start`,
	left: `end`
};
function sp(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Map(), { tasks: r, clicks: i } = e.model;
	return Ed(r, i).forEach((e, r) => {
		let a = i[r];
		e.forEach((e, r) => {
			e !== void 0 && (t.add(e), a.href !== void 0 && n.set(a.ids[r], a.href));
		});
	}), {
		tasks: t,
		links: n
	};
}
function cp(e) {
	return vf(e) ? `vert` : e.task.tags.includes(`milestone`) ? `milestone` : `bar`;
}
function lp(e, t) {
	let { env: n } = e, { m: r } = n, i = n.leftPadding, a = r.milestoneCentre * (t.end - t.start) - r.milestoneCentre * n.barHeight, o = t.milestone ? t.start + i + a : t.start + i;
	if (t.kind === `vert`) return {
		x: o,
		y: n.gridLineStartPadding,
		width: t.milestone ? n.barHeight : r.vertWidth * n.barHeight,
		height: e.rows.count * e.gap + r.vertOverhang * n.barHeight
	};
	let s = t.row * e.gap + n.topPadding;
	return t.milestone ? {
		x: o,
		y: s,
		width: n.barHeight,
		height: n.barHeight
	} : {
		x: t.start + i,
		y: s,
		width: Math.max(0, t.renderEnd - t.start),
		height: n.barHeight
	};
}
function up(e, t) {
	let { env: n } = e, { m: r } = n, i = n.leftPadding, a = t.milestone, o = t.kind === `vert` ? n.fonts.vert : n.fonts.task, s = (t.clickable ? T.Bold : 0) | (a ? T.Italic : 0), c = n.label(t.t.task.text, o, s), l = c.width, u = (t) => t + l + r.labelRightRoom * i > e.w ? `left` : `right`, d = function(e, t) {
		return t.milestone ? t.start + e.env.barHeight : t.kind === `vert` ? t.end : t.renderEnd;
	}(e, t), f = l > d - t.start ? u(d) : `inside`;
	if (t.kind === `vert`) {
		let a = n.gridLineStartPadding + e.rows.count * e.gap + r.vertLabelGap;
		return {
			x: t.start + i,
			y: a,
			anchor: `middle`,
			side: f,
			text: c
		};
	}
	let p = t.start, m = t.renderEnd;
	a && (p += r.milestoneCentre * (t.end - t.start) - r.milestoneCentre * n.barHeight, m = p + n.barHeight);
	let h = (m - p) / 2 + p + i;
	l > m - p && (h = u(m) === `left` ? p + i - r.labelGap : m + i + r.labelGap);
	let g = Math.max(0, c.lines.length - 1) * c.lineHeight / 2, _ = t.row * e.gap + n.barHeight / 2 + (n.fontSize / 2 - r.labelBaselineLift) + n.topPadding - g;
	return {
		x: h,
		y: _,
		anchor: op[f],
		side: f,
		text: c
	};
}
function dp(e, t) {
	let { env: n } = e, r = t.kind === `vert` ? -1 : t.row;
	return {
		x: t.start + n.leftPadding + n.m.milestoneCentre * (t.end - t.start),
		y: r * e.gap + n.topPadding + n.barHeight / 2
	};
}
function fp(e, t, n) {
	let { m: r } = e.env, i = r.milestoneRotation / r.halfTurnDegrees * Math.PI, a = r.milestoneScale;
	for (let [r, o] of [
		[t.x, t.y],
		[t.x + t.width, t.y],
		[t.x, t.y + t.height],
		[t.x + t.width, t.y + t.height]
	]) {
		let t = r - n.x, s = o - n.y;
		e.bounds.point(n.x + a * (t * Math.cos(i) - s * Math.sin(i)), n.y + a * (t * Math.sin(i) + s * Math.cos(i)));
	}
}
function pp(e) {
	let t = sp(e), n = Sf(e.plan.tasks.filter(yf)), r = [];
	for (let i of [...n.filter((e) => !vf(e)), ...n.filter(vf)]) {
		let n = cp(i), a = e.rows.of.get(i.index);
		if (n !== `vert` && a === void 0) continue;
		let o = {
			t: i,
			kind: n,
			milestone: i.task.tags.includes(`milestone`),
			row: a ?? 0,
			start: e.scale(i.start),
			end: e.scale(i.end),
			renderEnd: e.scale(i.renderEnd ?? i.end),
			clickable: t.tasks.has(i.index)
		}, s = lp(e, o), c = up(e, o);
		e.bounds.add(s);
		let l = o.milestone ? dp(e, o) : void 0;
		l && fp(e, s, l);
		let u = o.clickable ? t.links.get(i.task.id) : void 0;
		e.bounds.text(c);
		let d = i.task.tags, f = e.model.tasks[i.index]?.ast;
		r.push({
			...s,
			task: i.index,
			id: i.task.id,
			...f === void 0 ? {} : { ast: f },
			kind: n,
			milestone: o.milestone,
			start: i.start,
			end: i.end,
			...i.renderEnd !== void 0 && i.renderEnd !== i.end && { renderEnd: i.renderEnd },
			active: d.includes(`active`),
			done: d.includes(`done`),
			crit: d.includes(`crit`),
			clickable: o.clickable,
			...u === void 0 ? {} : { href: u },
			slot: e.slot(e.names[i.index]),
			radius: e.env.m.barRadius,
			...l ? {
				scale: e.env.m.milestoneScale,
				pivot: l
			} : {},
			label: c
		});
	}
	return r;
}
const mp = /^([1-9]\d*)(millisecond|second|minute|hour|day|week|month)$/;
function hp(e, t, n, r, i) {
	let a = () => t > n ? bn(n, t, e.m.tickCount).reverse() : bn(t, n, e.m.tickCount), o = r === void 0 ? null : mp.exec(r);
	if (!o) return { times: a() };
	let s = Number(o[1]), c = o[2], l = t > n ? 1 / 0 : Math.ceil((n - t) / (e.m.tickUnitMs[c] * s));
	if (l <= e.m.maxTicks) {
		let r = sr(`${s}${c}`, i, t, n, e.m.maxTicks);
		if (r) return { times: r };
	}
	return {
		times: a(),
		tooMany: {
			interval: `${s}${c}`,
			estimate: l
		}
	};
}
const gp = (e, t) => Si(e, new Date(t));
function _p(e) {
	let { env: t } = e, n = /* @__PURE__ */ new Set(), r = [];
	for (let i of Sf(e.plain)) {
		let a = e.rows.of.get(i.index);
		if (a === void 0 || n.has(a)) continue;
		n.add(a);
		let o = {
			x: 0,
			y: a * e.gap + t.topPadding - t.m.bandOffset,
			width: e.w - t.rightPadding * t.m.bandRightTrim,
			height: e.gap,
			slot: e.slot(e.names[i.index])
		};
		e.bounds.point(o.x, o.y).point(o.x + o.width, o.y + o.height), r.push(o);
	}
	return r;
}
function vp(e, t) {
	let { env: n } = e, r = new Map(e.rows.sections), i = /* @__PURE__ */ new Map();
	for (let n of t ? e.plan.tasks : e.plain) {
		let t = e.model.tasks[n.index]?.section, a = t === void 0 ? void 0 : e.model.sections[t];
		a && !i.has(a.text) && (i.set(a.text, a.ast), r.has(a.text) || r.set(a.text, 0));
	}
	let a = 0;
	return [...r].map(([t, r]) => {
		let o = r * e.gap / 2 + a * e.gap + n.topPadding;
		a += r;
		let s = n.sectionLabel(t), c = n.m.sectionLineEm * n.fonts.section.size, l = i.get(t), u = (Math.max(1, s.lines.length) - 1) * c, d = o - u / 2 - s.lineHeight / 2;
		return e.bounds.add({
			x: n.m.sectionX,
			y: d,
			width: s.width,
			height: u + s.lineHeight
		}), {
			section: t,
			...l === void 0 ? {} : { ast: l },
			slot: e.slot(t),
			rows: r,
			x: n.m.sectionX,
			y: o,
			text: s,
			lineHeight: c
		};
	});
}
function yp(e) {
	let t, n;
	for (let r of e.plan.tasks) r.start !== void 0 && (t === void 0 || r.start < t) && (t = r.start), r.end !== void 0 && (n === void 0 || r.end > n) && (n = r.end);
	return t === void 0 || n === void 0 ? void 0 : {
		start: t,
		end: n
	};
}
function bp(e, t, n) {
	let { env: r, model: i } = e;
	if (i.excludes.length === 0 && i.includes.length === 0) return [];
	let a = yp(e);
	if (!a) return [];
	if (mn(new Date(a.start), r.m.excludeSpanMonths, `M`).getTime() <= a.end) return t({
		code: `GANTT_EXCLUDES_NOT_DRAWN`,
		message: `The chart spans more than 5 years, so excluded days are not drawn (they still push task ends out).`
	}), [];
	let o = new Set(i.includes), s = new Set(i.excludes), c = rf[i.weekend], l = (t) => e.scale(t) + r.leftPadding, u = r.gridLineStartPadding, d = e.h - r.topPadding - r.gridLineStartPadding, f = r.leftPadding, p = r.leftPadding + e.plotWidth, m = [], h, g = ef(i.dateFormat);
	for (let t = new Date(a.start); t.getTime() <= a.end; t = hn(t, 1)) {
		if (n.take(g), lf(t, i.dateFormat, o, s, c)) {
			h = [h ? h[0] : t, t];
			continue;
		}
		if (!h) continue;
		let r = new Date(h[0]);
		r.setHours(0, 0, 0, 0);
		let a = new Date(h[1]);
		a.setHours(23, 59, 59, 999), h = void 0;
		let _ = Math.max(l(r.getTime()), f), v = Math.min(l(a.getTime()), p);
		if (v <= _) continue;
		let y = {
			x: _,
			y: u,
			width: v - _,
			height: d
		};
		e.bounds.add(y), m.push(y);
	}
	return m;
}
function xp(e, t) {
	let { env: n, model: r, domain: i } = e;
	if (!i) return [];
	let a = r.weekday ?? n.weekday ?? n.m.defaults.weekday, o = r.tickInterval || n.tickInterval, s = hp(n, i.start, i.end, o, a);
	s.tooMany && t({
		code: `GANTT_TICK_INTERVAL_IGNORED`,
		message: Number.isFinite(s.tooMany.estimate) ? `tickInterval ${s.tooMany.interval} would draw more than ${n.m.maxTicks} ticks (about ${s.tooMany.estimate}), so automatic ticks are drawn instead.` : `tickInterval ${s.tooMany.interval} is not used: the chart starts after it ends, so automatic ticks are drawn instead.`
	});
	let c = e.model.axisFormat ? e.model.axisFormat : e.model.dateFormat === `D` ? `%d` : e.env.axisFormat ?? e.env.m.defaults.axisFormat;
	return s.times.map((t) => {
		let r = gp(c, t);
		return {
			time: t,
			x: e.scale(t) + n.leftPadding,
			label: r,
			width: n.tickLabel(r).width
		};
	});
}
function Sp(e, t, n, r) {
	for (let i of t.ticks) e.bounds.point(i.x, t.y1).point(i.x, t.y2), e.bounds.add({
		x: i.x - i.width / 2,
		y: t.labelY - n,
		width: i.width,
		height: r
	});
}
function Cp(e, t, n) {
	let { env: r } = e, { m: i } = r, a = xp(e, t), o = e.h - i.axisBottomGap, s = e.h - r.topPadding - r.gridLineStartPadding, c = {
		y: o,
		y1: o,
		y2: a.length > 0 ? o - s : o,
		labelY: o + i.tickPadding + i.tickLabelEm * r.fonts.tick.size,
		ticks: a
	};
	if (Sp(e, c, n.ascent, n.lineHeight), !r.topAxis && !e.model.topAxis) return { bottomAxis: c };
	let l = r.topPadding, u = {
		y: l,
		y1: l,
		y2: a.length > 0 ? l + s : l,
		labelY: l - i.tickPadding,
		ticks: a
	};
	return Sp(e, u, n.ascent, n.lineHeight), {
		bottomAxis: c,
		topAxis: u
	};
}
function wp(e, t) {
	let { domain: n, env: r } = e, i = e.model.todayMarker;
	if (!n || i === `off`) return;
	let [a, o] = [Math.min(n.start, n.end), Math.max(n.start, n.end)];
	if (t < a || t > o) return;
	let s = {
		x: e.scale(t) + r.leftPadding,
		y1: r.titleTopMargin,
		y2: e.h - r.titleTopMargin,
		...i === `` ? {} : { style: i }
	};
	return e.bounds.point(s.x, s.y1).point(s.x, s.y2), s;
}
function Tp(e) {
	let t = e.model.title;
	if (t === void 0 || t.trim() === ``) return;
	let n = e.env.label(t, e.env.fonts.title), r = e.env.titleTopMargin - Math.max(0, n.lines.length - 1) * n.lineHeight, i = {
		x: e.w / 2,
		y: r,
		anchor: `middle`,
		text: n
	};
	return e.bounds.text(i), i;
}
const Ep = {
	invalidDate: `GANTT_INVALID_DATE`,
	noStart: `GANTT_NO_START`,
	tooManyFields: `GANTT_TOO_MANY_FIELDS`,
	excluded: `GANTT_EXCLUDED_ALL`
};
function em(e, t) {
	let n = t.now;
	if (n === void 0 || !Number.isFinite(n)) throw new a(`INTERNAL`, `A gantt chart needs a valid "now" (RenderOptions.now), got ${String(n)}.`);
	let r = ap(t), i = new tf(t.limits?.maxLayoutWork), o = tm(e, n, i);
	cm(e, o, t);
	let s = xf(r, e, o), c = vp(s, t.units?.id === `cell`), l = _p(s), u = s.domain ? bp(s, t.warn, i) : [], d = s.domain ? pp(s) : [], f = Cp(s, t.warn, t.measurer.metrics(r.fonts.tick)), p = wp(s, n), m = Tp(s);
	return {
		width: s.w,
		height: s.h,
		plot: {
			x: r.leftPadding,
			width: s.plotWidth
		},
		...s.domain ? { domain: s.domain } : {},
		rows: s.rows.count,
		compact: r.compact,
		fontSize: r.fontSize,
		sectionFontSize: r.sectionFontSize,
		bands: l,
		bars: d,
		sections: c,
		excludes: u,
		...f,
		...p ? { today: p } : {},
		...m ? { title: m } : {},
		bounds: s.bounds.rect()
	};
}
function tm(e, t, n) {
	try {
		return sf(e, {
			now: t,
			steps: n
		});
	} catch (t) {
		if (!(t instanceof nf)) throw t;
		let n = e.tasks[t.index]?.dataRange;
		if (!n) throw new a(`SEMANTIC`, t.message);
		let r = {
			severity: `error`,
			code: Ep[t.kind],
			message: t.message,
			range: n
		};
		throw new a(`SEMANTIC`, l(e.source, r), {
			source: e.source,
			offset: n.start,
			length: n.end - n.start,
			diagnostics: [r],
			cause: t
		});
	}
}
const nm = (e) => [...e].map((e) => `"${e}"`).join(`, `), rm = {
	after: {
		task: `the task starts at midnight today`,
		reserved: `an "after" naming it starts at midnight today`
	},
	until: {
		task: `the task ends at midnight today`,
		reserved: `an "until" naming it ends at midnight today`
	},
	click: {
		task: `the click does nothing`,
		reserved: `a click naming it does nothing`
	}
}, im = `A milestone needs an id and a duration, e.g. "Milestone :milestone, m1, 2023-01-01, 0d".`;
function am(e, t) {
	let n = /* @__PURE__ */ new Map(), r = (e, t) => {
		let r = n.get(e) ?? /* @__PURE__ */ new Set();
		n.set(e, r.add(t));
	};
	t.unknownRefs.forEach((e) => r(e.kind, e.id)), Ed(e.tasks, e.clicks).forEach((t, n) => t.forEach((t, i) => {
		t === void 0 && r(`click`, e.clicks[n].ids[i]);
	}));
	let i = new Set(t.milestoneBadDurations);
	return {
		ids: n,
		milestone: t.unknownRefs.some((e) => e.id !== `__proto__` && e.milestone) || [...n.values()].some((e) => [...e].some((e) => e !== `__proto__` && i.has(e)))
	};
}
function om(e) {
	if (e.length === 0) return;
	let t = e.map((e) => rm[e].reserved), n = t.pop(), r = t.length === 0 ? n : `${t.join(`, `)}${t.length > 1 ? `,` : ``} and ${n}`;
	return `The id "${Sd}" is reserved and cannot be referenced: ${r}.`;
}
function sm(e, t) {
	let { ids: n, milestone: r } = am(e, t), i = [
		`after`,
		`until`,
		`click`
	].filter((e) => n.has(e)), a = [...i.map((e) => function(e, t) {
		let n = [...t].filter((e) => e !== Sd);
		if (n.length !== 0) return `${e === `click` ? `No task written before the click has the id ${nm(n)}` : `No task has the id ${nm(n)} (named by "${e}")`}: ${rm[e].task}.`;
	}(e, n.get(e))), om(i.filter((e) => n.get(e).has(Sd)))].filter((e) => e !== void 0);
	if (a.length !== 0) return r && a.push(im), a.join(` `);
}
function cm(e, t, n) {
	let r = sm(e, t);
	if (r !== void 0 && n.warn({
		code: `GANTT_UNKNOWN_TASK`,
		message: r
	}), t.badDurations.length > 0) {
		let e = t.milestoneBadDurations.length > 0 ? ` ${im}` : ``;
		n.warn({
			code: `GANTT_BAD_DURATION`,
			message: `${nm(t.badDurations)}: neither a date in the dateFormat nor a duration such as "3d", so the task gets no duration.${e}`
		});
	}
	t.unresolvedIds.length > 0 && n.warn({
		code: `GANTT_UNRESOLVED_TASK`,
		message: `No dates could be worked out for task(s) ${nm(t.unresolvedIds)}: check their "after" and "until" ids for tasks that wait for each other.`
	});
}
function lm(e, t) {
	let n = e.model.clicks.find((e) => e.call !== void 0);
	if (n === void 0 || t?.includes(`callbacks`)) return e;
	let r = {
		severity: `warning`,
		code: `CALLBACK_IGNORED`,
		message: "`click … call` is ignored: install the interactions plugin to run callbacks.",
		range: n.range
	};
	return {
		...e,
		model: {
			...e.model,
			warnings: [...e.model.warnings, r]
		},
		diagnostics: [...e.diagnostics, r]
	};
}
const R = {
	Gantt: 16,
	DateFormat: 17,
	InclusiveEndDates: 18,
	TopAxis: 19,
	AxisFormat: 20,
	TickInterval: 21,
	Includes: 22,
	Excludes: 23,
	TodayMarker: 24,
	WeekdayMonday: 25,
	WeekdayTuesday: 26,
	WeekdayWednesday: 27,
	WeekdayThursday: 28,
	WeekdayFriday: 29,
	WeekdaySaturday: 30,
	WeekdaySunday: 31,
	WeekendFriday: 32,
	WeekendSaturday: 33,
	Date: 34,
	Title: 35,
	AccTitle: 36,
	AccTitleValue: 37,
	AccDescr: 38,
	AccDescrValue: 39,
	AccDescrMultiline: 40,
	AccDescrMultilineValue: 41,
	AccDescrMultilineEnd: 42,
	AccDescription: 43,
	Section: 44,
	TaskText: 45,
	TaskData: 46,
	Colon: 47,
	ClickKeyword: 48,
	ClickId: 49,
	ClickEnd: 50,
	HrefKeyword: 51,
	Href: 52,
	HrefEnd: 53,
	CallKeyword: 54,
	CallbackName: 55,
	CallbackEmptyArgs: 56,
	CallbackArgsOpen: 57,
	CallbackArgs: 58,
	CallbackArgsClose: 59,
	OpenDirective: 60,
	Eof: 61
};
R.Gantt, R.DateFormat, R.InclusiveEndDates, R.TopAxis, R.AxisFormat, R.TickInterval, R.Includes, R.Excludes, R.TodayMarker, R.WeekdayMonday, R.WeekdayTuesday, R.WeekdayWednesday, R.WeekdayThursday, R.WeekdayFriday, R.WeekdaySaturday, R.WeekdaySunday, R.WeekendFriday, R.WeekendSaturday, R.Date, R.Title, R.AccTitle, R.AccTitleValue, R.AccDescr, R.AccDescrValue, R.AccDescrMultilineValue, R.AccDescription, R.Section, R.TaskText, R.TaskData, R.Colon, R.ClickId, R.Href, R.CallbackName, R.CallbackArgs, R.OpenDirective, R.Eof, O.Newline, O.Error;
const z = {
	INITIAL: 0,
	acc_title: 1,
	acc_descr: 2,
	acc_descr_multiline: 3,
	click: 4,
	href: 5,
	callbackname: 6,
	callbackargs: 7
}, um = [
	`INITIAL`,
	`acc_title`,
	`acc_descr`,
	`acc_descr_multiline`,
	`click`,
	`href`,
	`callbackname`,
	`callbackargs`
], dm = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 90 || e >= 97 && e <= 122 || e === 95, fm = (e) => e >= 48 && e <= 57, pm = [
	[
		`dateformat`,
		R.DateFormat,
		!1
	],
	[
		`inclusiveenddates`,
		R.InclusiveEndDates,
		!1
	],
	[
		`topaxis`,
		R.TopAxis,
		!1
	],
	[
		`axisformat`,
		R.AxisFormat,
		!1
	],
	[
		`tickinterval`,
		R.TickInterval,
		!1
	],
	[
		`includes`,
		R.Includes,
		!1
	],
	[
		`excludes`,
		R.Excludes,
		!1
	],
	[
		`todaymarker`,
		R.TodayMarker,
		!0
	]
], mm = /* @__PURE__ */ new Set([R.InclusiveEndDates, R.TopAxis]), hm = (() => {
	let e = /* @__PURE__ */ new Map();
	for (let t of pm) {
		let n = t[0].charCodeAt(0), r = e.get(n);
		r ? r.push(t) : e.set(n, [t]);
	}
	return e;
})(), gm = [
	[`monday`, R.WeekdayMonday],
	[`tuesday`, R.WeekdayTuesday],
	[`wednesday`, R.WeekdayWednesday],
	[`thursday`, R.WeekdayThursday],
	[`friday`, R.WeekdayFriday],
	[`saturday`, R.WeekdaySaturday],
	[`sunday`, R.WeekdaySunday]
], _m = [[`friday`, R.WeekendFriday], [`saturday`, R.WeekendSaturday]], vm = {
	charsPerToken: 8,
	crlf: `keep`,
	dropSpace: !0
};
function ym(e, t, n, r) {
	return new bm(e, t, n, vm).run(r);
}
var bm = class extends pe {
	prepare(e, t) {
		return ct(xt(t));
	}
	run(e) {
		let { text: t, n } = this;
		if (this.trim(), e === void 0) for (; this.p < n;) this.step(t.charCodeAt(this.p));
		else {
			for (; this.p < n;) {
				let n = this.source(this.p), r = this.state;
				this.step(t.charCodeAt(this.p));
				let i = this.source(this.p), a = this.state === r || r === z.acc_title || r === z.acc_descr, o = r !== z.INITIAL && a ? 1 : 0;
				e.lexed(n, Math.min(i + o, this.src.length), um[r] ?? ``);
			}
			e.lexed(this.src.length, this.src.length, um[this.state] ?? ``);
		}
		return this.emit(this.endKind(), this.len, this.len), this.trivia(this.src.length + 1), this.w.finish(this.src);
	}
	endKind() {
		switch (this.state) {
			case z.acc_title: return R.AccTitleValue;
			case z.acc_descr: return R.AccDescrValue;
			case z.acc_descr_multiline: return R.AccDescrMultilineValue;
			case z.click: return R.ClickId;
			case z.href: return R.Href;
			case z.callbackname: return R.CallbackName;
			case z.callbackargs: return R.CallbackArgs;
			default: return R.Eof;
		}
	}
	until(e, t) {
		let n = this.text.indexOf(e, t);
		return n === -1 ? this.n : n;
	}
	values(e, t) {
		let n = e;
		for (; n < this.n; n++) {
			let e = this.text.charCodeAt(n);
			if (e === 10 || e === 59 || e === 35 && !t) break;
		}
		return n;
	}
	charEnd(e) {
		if (this.raw.charCodeAt(e) !== 13 || this.raw.charCodeAt(e + 1) !== 10) return e + 1;
		let t = this.offsets;
		return !t || t.source(e + 1) === t.source(e) + 1 ? e + 2 : e + 1;
	}
	space(e) {
		return m(this.text.charCodeAt(e)) ? this.charEnd(e) : -1;
	}
	keyword(e, t) {
		return this.literal(e, t) && !dm(this.text.charCodeAt(t + e.length));
	}
	step(e) {
		switch (this.state) {
			case z.INITIAL:
				this.initial(e);
				return;
			case z.acc_title:
			case z.acc_descr:
				this.accValue();
				return;
			case z.acc_descr_multiline:
				this.accDescrMultiline(e);
				return;
			case z.click:
				this.click(e);
				return;
			case z.href:
				this.href(e);
				return;
			case z.callbackname:
				this.callbackName(e);
				return;
			default: this.callbackArgs(e);
		}
	}
	initial(e) {
		if (this.skipped(e) || this.keywords(e, ut(e))) return;
		let { text: t, p: n } = this;
		if (e === 58) {
			let e = this.values(n + 1, !1);
			this.emit(e > n + 1 ? R.TaskData : R.Colon, n, e > n + 1 ? e : n + 1);
			return;
		}
		let r = n + 1;
		for (; r < this.n;) {
			let e = t.charCodeAt(r);
			if (e === 58 || e === 10) break;
			r++;
		}
		this.emit(R.TaskText, n, r);
	}
	skipped(e) {
		let { text: t, p: n } = this;
		if (e === 37 && t.charCodeAt(n + 1) === 37 && t.charCodeAt(n + 2) === 123) return this.emit(R.OpenDirective, n, n + 3), this.emit(O.Error, n + 3, this.lineEnd(n + 3)), !0;
		if (ut(e) === 97 && this.acc()) return !0;
		if (e === 37) {
			let e = this.lineEnd(n);
			if (t.charCodeAt(n + 1) !== 37) for (; t.charCodeAt(e) === 10;) e++;
			return this.emit(O.Comment, n, e), !0;
		}
		let r = this.charEnd(n);
		if (e !== 125 && t.charCodeAt(r) === 37) return this.emit(O.Comment, n, this.lineEnd(r)), !0;
		if (e === 10) {
			let e = n + 1;
			for (; t.charCodeAt(e) === 10;) e++;
			return this.emit(O.Newline, n, e), !0;
		}
		return m(e) ? (this.p = this.spaces(n), !0) : !1;
	}
	keywords(e, t) {
		let { p: n } = this;
		return t === 104 ? this.hrefKeyword() : t === 99 ? this.opener(`call`, R.CallKeyword, z.callbackname) || this.opener(`click`, R.ClickKeyword, z.click) : t === 103 && this.keyword(`gantt`, n) ? (this.emit(R.Gantt, n, n + 5), !0) : this.valueKeyword(t) ? !0 : t === 119 ? this.week() : fm(e) ? this.date() : t === 116 ? this.line(`title`, R.Title) : t === 97 ? this.accDescription() : t === 115 && this.line(`section`, R.Section);
	}
	hrefKeyword() {
		let { p: e } = this;
		if (!this.literal(`href`, e)) return !1;
		let t = this.spaces(e + 4);
		return t === e + 4 || this.text.charCodeAt(t) !== 34 ? !1 : (this.emit(R.HrefKeyword, e, t + 1), this.pushState(z.href), !0);
	}
	opener(e, t, n) {
		let { p: r } = this;
		if (!this.literal(e, r)) return !1;
		let i = this.spaces(r + e.length);
		return i !== r + e.length && (this.emit(t, r, i), this.pushState(n), !0);
	}
	valueKeyword(e) {
		let { p: t } = this, n = hm.get(e);
		if (!n) return !1;
		for (let [e, r, i] of n) {
			if (mm.has(r)) {
				if (!this.keyword(e, t)) continue;
				return this.emit(r, t, t + e.length), !0;
			}
			if (!this.literal(e, t)) continue;
			let n = this.space(t + e.length);
			if (n === -1) continue;
			let a = this.values(n, i);
			if (a !== n) return this.emit(r, t, a), !0;
		}
		return !1;
	}
	week() {
		let { p: e } = this, t = this.literal(`weekday`, e);
		if (!t && !this.literal(`weekend`, e)) return !1;
		let n = this.spaces(e + 7);
		if (n === e + 7) return !1;
		for (let [r, i] of t ? gm : _m) if (this.keyword(r, n)) return this.emit(i, e, n + r.length), !0;
		return !1;
	}
	date() {
		let { text: e, p: t } = this;
		for (let n = 0; n < 10; n++) {
			let r = e.charCodeAt(t + n);
			if (n === 4 || n === 7 ? r !== 45 : !fm(r)) return !1;
		}
		return !dm(e.charCodeAt(t + 10)) && (this.emit(R.Date, t, t + 10), !0);
	}
	line(e, t) {
		if (!this.literal(e, this.p)) return !1;
		let n = this.space(this.p + e.length);
		if (n === -1) return !1;
		let r = this.lineEnd(n);
		return r !== n && (this.emit(t, this.p, r), !0);
	}
	accDescription() {
		let { p: e } = this;
		if (!this.literal(`accdescription`, e)) return !1;
		let t = this.space(e + 14);
		if (t === -1) return !1;
		let n = this.values(t, !1);
		return n !== t && (this.emit(R.AccDescription, e, n), !0);
	}
	acc() {
		let { text: e, p: t } = this, n = this.literal(`acctitle`, t);
		if (!n && !this.literal(`accdescr`, t)) return !1;
		let r = this.spaces(t + 8), i = e.charCodeAt(r);
		return i === 58 ? (this.emit(n ? R.AccTitle : R.AccDescr, t, this.spaces(r + 1)), this.pushState(n ? z.acc_title : z.acc_descr), !0) : n || i !== 123 ? !1 : (this.emit(R.AccDescrMultiline, t, r + 1, this.spaces(r + 1)), this.pushState(z.acc_descr_multiline), !0);
	}
	accValue() {
		let e = this.state === z.acc_title ? R.AccTitleValue : R.AccDescrValue;
		this.popState(), this.emit(e, this.p, this.lineEnd(this.p));
	}
	accDescrMultiline(e) {
		let { p: t } = this;
		e === 125 ? (this.popState(), this.emit(R.AccDescrMultilineEnd, t, t + 1)) : this.emit(R.AccDescrMultilineValue, t, this.until(`}`, t));
	}
	click(e) {
		let { p: t } = this;
		if (m(e)) {
			this.popState(), this.emit(R.ClickEnd, t, this.charEnd(t));
			return;
		}
		let n = t + 1;
		for (; n < this.n && !m(this.text.charCodeAt(n));) n++;
		this.emit(R.ClickId, t, n);
	}
	href(e) {
		let { p: t } = this;
		e === 34 ? (this.popState(), this.emit(R.HrefEnd, t, t + 1)) : this.emit(R.Href, t, this.until(`"`, t));
	}
	callbackName(e) {
		let { p: t } = this;
		if (e === 40) {
			let e = this.spaces(t + 1);
			if (this.popState(), this.text.charCodeAt(e) === 41) {
				this.emit(R.CallbackEmptyArgs, t, e + 1);
				return;
			}
			this.pushState(z.callbackargs), this.emit(R.CallbackArgsOpen, t, t + 1);
		} else this.emit(R.CallbackName, t, this.until(`(`, t));
	}
	callbackArgs(e) {
		let { p: t } = this;
		e === 41 ? (this.popState(), this.emit(R.CallbackArgsClose, t, t + 1)) : this.emit(R.CallbackArgs, t, this.until(`)`, t));
	}
};
function xm(e, t, n, r) {
	s(e.diagnostics, `maxNodes`, t, n, `sections and tasks`, r);
}
function Sm(e, t) {
	let n = /^task([1-9]\d*)$/.exec(e);
	return n !== null && Number(n[1]) <= t;
}
function Cm(e, t, n, r) {
	let i = e === void 0 ? null : n.exec(e);
	if (!i || t === void 0) return;
	let a = i[1] ?? ``, o = t + i[0].length - a.length;
	for (let e of a.split(` `)) e !== `` && r.push({
		name: e,
		start: o,
		role: `ref`
	}), o += e.length + 1;
}
var wm = class {
	mentions = [];
	unmapped = /* @__PURE__ */ new Set();
	add(e, t) {
		if (e === void 0) for (let e of t) this.unmapped.add(e.name);
		else for (let n of t) this.mentions.push({
			...n,
			start: e + n.start
		});
	}
	task(e, t, n) {
		if (t.length > 3) return;
		let r = [], i = t.length === 3, a = t[0] ?? ``;
		i && a !== `` && r.push({
			name: a,
			start: n[0] ?? 0,
			role: `def`
		});
		let o = -1;
		i ? o = 1 : t.length === 2 && (o = 0);
		let s = i ? 2 : t.length - 1;
		Cm(t[o], n[o], Cd, r), Cm(t[s], n[s], wd, r), this.add(e, r);
	}
	click(e, t) {
		let n = [], r = 0;
		for (let e of t) e !== `` && n.push({
			name: e,
			start: r,
			role: `ref`,
			click: !0
		}), r += e.length + 1;
		this.add(e, n);
	}
	record(e, t) {
		let n = /* @__PURE__ */ new Map();
		for (let e of this.mentions) e.role === `def` && n.set(e.name, e);
		let r = /* @__PURE__ */ new Set();
		for (let i of this.mentions) {
			if (i.role === `def` && r.add(i.name), this.unmapped.has(i.name) || Sm(i.name, t) || i.name === `__proto__` || i.click && !r.has(i.name)) continue;
			let a = i.role === `def` && n.get(i.name) !== i ? `ref` : i.role;
			e.symbol(i.name, `task`, {
				start: i.start,
				end: i.start + i.name.length
			}, a);
		}
	}
};
const Tm = M(O.Comment, O.Directive, O.Space), Em = M(O.Newline, R.Eof, O.EOF), eh = M(R.AccTitleValue, R.AccDescrValue, R.AccDescrMultilineValue, R.AccDescrMultilineEnd, R.ClickId, R.ClickEnd, R.Href, R.HrefEnd, R.CallbackName, R.CallbackEmptyArgs, R.CallbackArgsOpen, R.CallbackArgs, R.CallbackArgsClose, O.Error), th = {
	[R.DateFormat]: [`dateFormat`, 11],
	[R.AxisFormat]: [`axisFormat`, 11],
	[R.TickInterval]: [`tickInterval`, 13],
	[R.Includes]: [`includes`, 9],
	[R.Excludes]: [`excludes`, 9],
	[R.TodayMarker]: [`todayMarker`, 12]
}, nh = {
	[R.WeekdayMonday]: `monday`,
	[R.WeekdayTuesday]: `tuesday`,
	[R.WeekdayWednesday]: `wednesday`,
	[R.WeekdayThursday]: `thursday`,
	[R.WeekdayFriday]: `friday`,
	[R.WeekdaySaturday]: `saturday`,
	[R.WeekdaySunday]: `sunday`
}, rh = {
	[R.WeekendFriday]: `friday`,
	[R.WeekendSaturday]: `saturday`
}, ih = [
	R.TaskText,
	R.Section,
	R.Title,
	R.DateFormat,
	R.AxisFormat,
	R.TickInterval,
	R.Includes,
	R.Excludes,
	R.TodayMarker,
	R.InclusiveEndDates,
	R.TopAxis,
	R.WeekdayMonday,
	R.WeekdayTuesday,
	R.WeekdayWednesday,
	R.WeekdayThursday,
	R.WeekdayFriday,
	R.WeekdaySaturday,
	R.WeekdaySunday,
	R.WeekendFriday,
	R.WeekendSaturday,
	R.ClickKeyword,
	R.AccTitle,
	R.AccDescr,
	R.AccDescrMultiline
], ah = [R.Gantt], oh = [R.TaskData], sh = [R.ClickId], ch = [R.HrefKeyword, R.CallKeyword], lh = [R.HrefKeyword], uh = [R.CallKeyword], dh = [R.CallbackName], fh = M(R.Colon, R.ClickEnd, R.HrefEnd, R.CallbackEmptyArgs, R.CallbackArgsOpen, R.CallbackArgsClose, R.AccDescrMultilineEnd, O.Error), ph = [
	`active`,
	`done`,
	`crit`,
	`milestone`,
	`vert`
], mh = ph.map((e) => RegExp(`^\\s*${e}\\s*$`)), hh = ["`gantt`"], gh = [
	"a task such as `Design :a1, 2024-01-01, 3d`",
	"a section such as `section Planning`",
	"a setting such as `dateFormat YYYY-MM-DD`",
	"a statement such as `title` or `click`"
], _h = ["task data such as `:3d` or `:a1, 2024-01-01, 3d`"], vh = ["a link such as `href \"https://…\"`", "a callback such as `call show()`"], yh = ["task ids such as `a1,a2`"], bh = [`a link between the quotes`], xh = [`a function name`], Sh = {
	section: [`a section name`, `section <name>`],
	title: [`a title`, `title <text>`],
	dateformat: ["a date format such as `YYYY-MM-DD`", `dateFormat <format>`],
	axisformat: ["an axis format such as `%Y-%m-%d`", `axisFormat <format>`],
	tickinterval: ["a tick interval such as `1week`", `tickInterval <interval>`],
	includes: ["days such as `weekends` or `2024-01-01`", `includes <days>`],
	excludes: ["days such as `weekends` or `2024-01-01`", `excludes <days>`],
	todaymarker: ["`off` or a style", `todayMarker <style>`],
	weekday: ["a day such as `monday`", `weekday <day>`],
	weekend: ["`friday` or `saturday`", `weekend <day>`]
}, Ch = "write `click <ids> href \"<url>\"` or `click <ids> call <function>()`", wh = "a link is written `href \"<url>\"` after `click <ids>`", Th = "a callback is written `call <function>()` after `click <ids>`";
function Eh(e, t = {}) {
	return new eg(e, t).parse();
}
var eg = class {
	src;
	options;
	pre;
	view;
	st = new le();
	t;
	i = 0;
	stream;
	probe;
	target = -1;
	children = [];
	sections = [];
	tasks = [];
	clicks = [];
	draft = {
		accTitle: ``,
		accDescr: ``,
		dateFormat: ``,
		axisFormat: ``,
		todayMarker: ``,
		includes: [],
		excludes: [],
		seen: {
			includes: /* @__PURE__ */ new Set(),
			excludes: /* @__PURE__ */ new Set()
		},
		inclusiveEndDates: !1,
		topAxis: !1,
		weekend: `saturday`
	};
	autoIds = 0;
	idSymbols = new wm();
	taskIds = /* @__PURE__ */ new Map();
	endReported = !1;
	headerSeen = !1;
	eofSeen = !1;
	openSection;
	statementStart = 0;
	constructor(e, t) {
		this.src = e, this.options = t;
		let n = this.pre = t.preprocessed ?? y(e);
		if (t.preprocessed || this.st.diagnostics.list.push(...n.diagnostics), this.view = yt(e, n.bodyStart, n.directives.map((e) => e.range)), t.probe === void 0) {
			this.stream = ym(e, n.bodyStart, this.view), this.t = _t(this.stream, Tm);
			return;
		}
		let r = this.probe = new ue(e, t.probe, fh);
		n.frontMatter && r.offset < n.bodyStart && r.outside(`frontMatter`), this.stream = ym(e, n.bodyStart, this.view, r), r.trivia(this.stream), this.t = _t(this.stream, Tm), this.target = r.targetIn(this.t);
	}
	parse() {
		this.header(), this.document(), this.closeSection(this.src.length), this.idSymbols.record(this.st, this.autoIds);
		let { st: e, pre: t, src: n, draft: r } = this, i = {
			source: n,
			accTitle: r.accTitle,
			accDescr: r.accDescr,
			dateFormat: r.dateFormat,
			axisFormat: r.axisFormat,
			todayMarker: r.todayMarker,
			includes: r.includes,
			excludes: r.excludes,
			inclusiveEndDates: r.inclusiveEndDates,
			topAxis: r.topAxis,
			weekend: r.weekend,
			sections: this.sections,
			tasks: this.tasks,
			clicks: this.clicks,
			warnings: e.diagnostics.list.filter((e) => e.severity === `warning`)
		};
		r.tickInterval !== void 0 && (i.tickInterval = r.tickInterval), r.weekday !== void 0 && (i.weekday = r.weekday);
		let a = r.title ?? (t.frontMatter?.title || void 0);
		a !== void 0 && (i.title = a), r.titleAst !== void 0 && (i.titleAst = r.titleAst);
		let o = {
			id: `doc`,
			type: `Document`,
			range: {
				start: t.bodyStart,
				end: n.length
			},
			children: this.children
		};
		return e.result(i, o, this.stream, this.options, this.probe);
	}
	kind(e = this.i) {
		return this.t.kind[e] ?? O.EOF;
	}
	next() {
		let e = this.i;
		return e < this.t.length - 1 && this.i++, e;
	}
	raw(e = this.i) {
		return Ce(this.src, this.t.start[e] ?? 0, this.t.end[e] ?? 0, this.view);
	}
	range(e = this.i) {
		return {
			start: this.t.start[e] ?? 0,
			end: this.t.end[e] ?? 0
		};
	}
	span(e, t) {
		return {
			start: this.t.start[e] ?? 0,
			end: this.t.end[t] ?? 0
		};
	}
	tested(e) {
		this.probe && this.i === this.target && this.probe.tested(e, this.t.start[this.i] ?? 0);
	}
	add(e, t) {
		this.st.statement(t, e.range), this.children.push(e);
	}
	statementId() {
		return this.st.ids.statement(`st`);
	}
	found() {
		let e = this.kind();
		if (e === O.EOF || e === O.Newline) return rt(e, ``);
		let t = this.raw();
		return e === R.Eof || t.trim() === `` ? `the end of the text` : rt(e, t);
	}
	fail(e, t, n = this.range()) {
		throw this.st.diagnostics.unexpected(`UNEXPECTED`, n, e, this.found(), void 0, t), (this.kind() === O.EOF || n.start >= this.src.length) && (this.endReported = !0), A;
	}
	trimmedRange(e, t = e) {
		let n = this.span(e, t);
		for (; n.end > n.start + 1 && /\s/.test(this.src.charAt(n.end - 1));) n.end--;
		return n;
	}
	lineEndIn(e) {
		let t = this.t.start[e] ?? 0, n = this.t.end[e] ?? t;
		for (; t < n && !this.breaksIn(t, t + 1);) t++;
		return {
			start: t,
			end: t
		};
	}
	breaksIn(e, t) {
		for (let n = e; n < t; n++) {
			let e = this.src.charCodeAt(n);
			if (e === 10 || e === 13) return !0;
		}
		return !1;
	}
	startsLine(e, t) {
		return eh[this.kind(t)] !== 1 && this.breaksIn(e, this.t.start[t] ?? 0);
	}
	recover() {
		let e = this.statementStart;
		if (this.i > e && this.startsLine(this.t.start[e] ?? 0, this.i)) return;
		let t = vt(this.t, this.i, Em);
		if (t === this.i) return;
		let n = this.i + 1;
		for (; n < t && !this.startsLine(this.t.start[n - 1] ?? 0, n);) n++;
		this.i = Math.min(n, this.t.length - 1);
	}
	statement(e) {
		this.statementStart = this.i;
		try {
			e();
		} catch (e) {
			if (e !== A) throw e;
			this.probe?.freeze(), this.recover();
		}
	}
	header() {
		this.statement(() => {
			this.tested(ah), this.kind() !== R.Gantt && this.fail(hh, "a gantt chart starts with `gantt`"), this.takeHeader();
		});
	}
	takeHeader() {
		this.headerSeen = !0;
		let e = this.next();
		this.add({
			id: this.statementId(),
			type: `Header`,
			range: this.range(e)
		}, `header`);
	}
	document() {
		for (;;) {
			let e = this.kind();
			if (this.tested(this.headerSeen ? ih : ah), e === O.EOF) break;
			e === R.Eof ? (this.eofSeen = !0, this.next()) : e === O.Newline ? this.next() : this.statement(() => this.line());
		}
		!this.eofSeen && !this.endReported && this.endsInValue();
	}
	line() {
		let e = this.kind(), t = th[e];
		t ? this.valueSetting(t[0], t[1]) : e === R.TaskText ? this.task() : e === R.Section ? this.section() : e === R.ClickKeyword ? this.click() : e === R.Title ? this.titleStatement() : e === R.AccTitle || e === R.AccDescr ? this.accStatement(e) : e === R.AccDescrMultiline ? this.multilineDescription() : e === R.InclusiveEndDates || e === R.TopAxis ? this.flagSetting(e) : nh[e] !== void 0 || rh[e] !== void 0 ? this.weekSetting(e) : e === R.Gantt ? this.headerSeen ? this.fail(gh, "`gantt` starts the chart and comes only once") : this.takeHeader() : e === R.OpenDirective ? this.openDirective() : eh[e] === 1 ? this.next() : this.fail(gh, this.hintFor(e));
	}
	hintFor(e) {
		if (e === R.TaskData || e === R.Colon) return "task data comes after the task text, e.g. `Design :3d`";
		if (e === R.Date) return "a task text cannot start with a date such as `2024-01-01`";
		if (e === R.AccDescription) return "write an accessible description as `accDescr: <text>`";
		if (e === R.HrefKeyword) return wh;
		if (e === R.CallKeyword) return Th;
	}
	openDirective() {
		let e = this.next(), t = this.t.end[e] ?? 0;
		throw this.kind() === O.Error && (t = Math.max(t, this.t.end[this.next()] ?? 0)), this.st.diagnostics.error(`UNEXPECTED`, "Unexpected `%%{`: a directive is written `%%{init: {…}}%%`, and a comment `%% …`.", {
			start: this.t.start[e] ?? 0,
			end: t
		}), A;
	}
	valueSetting(e, t) {
		let n = this.next(), r = this.raw(n).slice(t), i = this.draft;
		e === `dateFormat` ? i.dateFormat = r : e === `axisFormat` ? i.axisFormat = r : e === `tickInterval` ? i.tickInterval = r : e === `todayMarker` ? i.todayMarker = r : e === `includes` ? ng(i.includes, i.seen.includes, r) : ng(i.excludes, i.seen.excludes, r), this.add({
			id: this.statementId(),
			type: `Setting`,
			range: this.range(n),
			setting: e,
			value: r
		}, e);
	}
	flagSetting(e) {
		let t = this.next(), n = e === R.TopAxis ? `topAxis` : `inclusiveEndDates`;
		n === `topAxis` ? this.draft.topAxis = !0 : this.draft.inclusiveEndDates = !0, this.add({
			id: this.statementId(),
			type: `Setting`,
			range: this.range(t),
			setting: n,
			value: ``
		}, n);
	}
	weekSetting(e) {
		let t = this.next(), n = nh[e], r = n ? `weekday` : `weekend`, i = n ?? rh[e] ?? `saturday`;
		n ? this.draft.weekday = n : this.draft.weekend = i, this.add({
			id: this.statementId(),
			type: `Setting`,
			range: this.range(t),
			setting: r,
			value: i
		}, r);
	}
	titleStatement() {
		let e = this.next(), t = {
			id: this.statementId(),
			type: `Title`,
			range: this.range(e),
			text: this.raw(e).slice(6)
		};
		this.draft.title = t.text, this.draft.titleAst = t.id, this.add(t, `title`);
	}
	accStatement(e) {
		let t = this.next(), n = this.next();
		if (this.kind() === O.EOF) throw this.emptyValueAtEnd(e, t), A;
		let r = e === R.AccTitle, i = tg(this.raw(n).trim(), r);
		r ? this.draft.accTitle = i : this.draft.accDescr = i, this.add({
			id: this.statementId(),
			type: r ? `AccTitle` : `AccDescr`,
			range: this.span(t, n),
			text: i
		}, r ? `accTitle` : `accDescr`);
	}
	multilineDescription() {
		let e = this.next(), t;
		if (this.kind() === R.AccDescrMultilineValue) {
			let n = this.next();
			this.kind() !== R.AccDescrMultilineEnd && this.unclosed(`UNCLOSED_DESCRIPTION`, `description`, `accDescr {`, `}`, e), t = tg(this.raw(n).trim(), !1);
		}
		let n = this.next();
		t !== void 0 && (this.draft.accDescr = t), this.add({
			id: this.statementId(),
			type: `AccDescr`,
			range: this.span(e, n),
			text: t ?? ``
		}, `accDescr`);
	}
	section() {
		let e = this.next(), t = this.raw(e).slice(8), n = this.range(e);
		this.closeSection(n.start, !0);
		let r = this.st.ids.subgraph(t.trim());
		this.sections.push({
			ast: r,
			text: t
		}), xm(this.st, this.sections.length + this.tasks.length, this.options.maxNodes, n), this.children.push({
			id: r,
			type: `Section`,
			range: n,
			text: t
		}), this.openSection = this.st.beginStatement(`section`, n.start), this.openSection.range.end = n.end;
	}
	closeSection(e, t = !1) {
		let n = this.openSection;
		if (!n) return;
		this.openSection = void 0;
		let r = e;
		if (t) for (; r > n.range.end && !this.breaksIn(r - 1, r);) r--;
		this.st.endStatement(n, Math.max(r, n.range.end));
	}
	task() {
		let e = this.next(), t = this.kind();
		if (this.tested(oh), t !== R.TaskData) {
			let n = t === R.Colon ? void 0 : Sh[this.raw(e).trim().toLowerCase()];
			n && this.fail([n[0]], `write it as \`${n[1]}\``, this.lineEndIn(e)), t === R.Colon && this.fail(_h), this.fail(_h, "a task is its text, `:` and its data, e.g. `Design :a1, 2024-01-01, 3d`", this.trimmedRange(e));
		}
		let n = this.next(), r = this.raw(e), i = this.raw(n), a = this.span(e, n), o = {
			id: ``,
			type: `Task`,
			range: a,
			text: r,
			data: i
		}, s = rg(i);
		if (!s) {
			o.id = this.statementId(), this.st.diagnostics.error(`GANTT_TASK_NO_DATA`, "A task needs a start, an end or a duration after its tags, e.g. `Design :done, 2024-01-01, 3d`.", this.range(n)), this.add(o, `task`);
			return;
		}
		let { tags: c, fields: l } = s, u = l.length >= 3;
		this.idSymbols.task(this.mappedAt(n, i), l, s.at);
		let d = l.length > 3, f = ``;
		u ? d || (f = l[0] ?? ``) : f = `task${++this.autoIds}`;
		let p = this.tasks[this.tasks.length - 1], m = this.sections.length - 1, h;
		if (d) h = this.statementId();
		else {
			let e = (this.taskIds.get(f) ?? 0) + 1;
			this.taskIds.set(f, e), h = e === 1 ? `t:${ig(f)}` : `t:${ig(f)}@${e}`;
		}
		let g = {
			ast: h,
			id: f,
			text: r,
			tags: c,
			fields: l,
			end: l[u ? 2 : l.length - 1] ?? ``,
			range: a,
			dataRange: this.range(n)
		};
		m >= 0 && (g.section = m), l.length > 1 && (g.start = l[+!!u] ?? ``), p && p.fields.length <= 3 && (g.prevId = p.id), this.tasks.push(g), xm(this.st, this.sections.length + this.tasks.length, this.options.maxNodes, a), o.id = h, d || (o.task = f), this.add(o, `task`);
	}
	click() {
		let e = this.next();
		this.tested(sh), (this.kind() !== R.ClickId || this.t.end[this.i] === this.t.start[this.i]) && this.fail(yh, Ch);
		let t = this.next(), n = this.raw(t).split(`,`);
		this.idSymbols.click(this.mappedAt(t, n.join(`,`)), n), this.kind() === R.ClickEnd && this.next();
		let r, i, a, o = this.kind();
		if (this.tested(ch), o === R.CallKeyword) [i, a] = this.callback(), this.tested(lh), this.kind() === R.HrefKeyword && ([r, a] = this.link());
		else if (o === R.HrefKeyword) [r, a] = this.link(), this.tested(uh), this.kind() === R.CallKeyword && ([i, a] = this.callback());
		else {
			let n = this.breaksIn(this.t.start[e] ?? 0, this.t.end[e] ?? 0) ? this.lineEndIn(e) : this.trimmedRange(e, t);
			this.fail(vh, Ch, n);
		}
		let s = this.st.ids.statement(`click`), c = this.span(e, a), l = {
			ast: s,
			ids: n,
			range: c
		};
		r !== void 0 && (l.href = r), i && (l.call = i), this.clicks.push(l);
		let u = {
			id: s,
			type: `Click`,
			range: c,
			ids: n
		};
		r !== void 0 && (u.href = r), i && (u.callback = {
			targets: n,
			name: i.name
		}, i.args !== void 0 && (u.callback.args = i.args)), this.add(u, `click`);
	}
	mappedAt(e, t) {
		let n = this.t.start[e] ?? 0;
		return this.src.slice(n, this.t.end[e] ?? 0) === t ? n : void 0;
	}
	callback() {
		let e = this.next();
		this.tested(dh), this.kind() !== R.CallbackName && this.fail(xh, Th);
		let t = this.next(), n = this.raw(t), r = this.kind();
		if (r === R.CallbackEmptyArgs) return [{ name: n }, this.next()];
		if (r !== R.CallbackArgsOpen) throw this.endReported = !0, this.st.diagnostics.error(`UNCLOSED_CALLBACK`, "The `call` has no `(` after its function name. Write it as `call <function>()`.", this.firstLine(e, t)), A;
		let i = this.next(), a = this.next();
		return this.kind() !== R.CallbackArgsClose && this.unclosed(`UNCLOSED_CALLBACK_ARGS`, `callback arguments`, `(`, `)`, i), [{
			name: n,
			args: this.raw(a)
		}, this.next()];
	}
	link() {
		let e = this.next();
		this.kind() !== R.Href && this.fail(bh, wh);
		let t = this.raw(this.next());
		return this.kind() !== R.HrefEnd && this.unclosed(`UNCLOSED_STRING`, `link`, `href "`, `"`, e), [t, this.next()];
	}
	firstLine(e, t) {
		let n = this.t.start[e] ?? 0, r = this.t.start[t] ?? n, i = this.t.end[t] ?? r;
		for (; r < i && !this.breaksIn(r, r + 1);) r++;
		return {
			start: n,
			end: Math.max(r, this.t.end[e] ?? n)
		};
	}
	unclosed(e, t, n, r, i) {
		throw this.endReported = !0, this.st.diagnostics.error(e, `Unclosed ${t}: the \`${n}\` has no closing \`${r}\`. Add \`${r}\` after it.`, this.range(i)), A;
	}
	endsInValue() {
		for (let e = this.t.length - 1; e >= 0; e--) {
			let t = this.kind(e);
			if (t === R.AccDescrMultiline) return this.reportUnclosed(`UNCLOSED_DESCRIPTION`, `description`, `accDescr {`, `}`, e);
			if (t === R.HrefKeyword) return this.reportUnclosed(`UNCLOSED_STRING`, `link`, `href "`, `"`, e);
			if (t === R.CallbackArgsOpen) return this.reportUnclosed(`UNCLOSED_CALLBACK_ARGS`, `callback arguments`, `(`, `)`, e);
			if (t === R.AccTitle || t === R.AccDescr) return this.emptyValueAtEnd(t, e);
			if (t === R.CallKeyword || t === R.ClickKeyword) {
				this.endReported = !0, this.st.diagnostics.error(`UNEXPECTED`, `The \`${t === R.CallKeyword ? `call` : `click`}\` runs to the end of the text; ${t === R.CallKeyword ? Th : Ch}.`, this.lineEndIn(e));
				return;
			}
		}
	}
	reportUnclosed(e, t, n, r, i) {
		try {
			this.unclosed(e, t, n, r, i);
		} catch (e) {
			if (e !== A) throw e;
		}
	}
	emptyValueAtEnd(e, t) {
		this.endReported = !0;
		let n = e === R.AccTitle ? `accTitle` : `accDescr`, r = this.lineEndIn(t), i = `write it as \`${n}: <text>\``;
		this.st.diagnostics.unexpected(`UNEXPECTED`, r, [`text`], `the end of the text`, void 0, i);
	}
};
function tg(e, t) {
	return t ? e : e.replace(/\n\s+/g, `
`);
}
function ng(e, t, n) {
	for (let r of n.toLowerCase().split(/[\s,]+/)) r === `` || t.has(r) || (t.add(r), e.push(r));
}
function rg(e) {
	let t = +!!e.startsWith(`:`), n = e.slice(t).split(`,`), r = [], i = 0;
	for (let e = !0; e;) {
		e = !1;
		for (let t = 0; t < ph.length; t++) {
			let a = n[i];
			if (a === void 0) return;
			if (!mh[t].test(a)) continue;
			let o = ph[t];
			r.includes(o) || r.push(o), i++, e = !0;
		}
	}
	if (i >= n.length) return;
	let a = [], o = [], s = t;
	for (let e = 0; e < n.length; e++) {
		let t = n[e] ?? ``;
		if (e >= i) {
			let e = t.trim();
			a.push(e), o.push(s + (e === `` ? 0 : t.indexOf(e)));
		}
		s += t.length + 1;
	}
	return {
		tags: r,
		fields: a,
		at: o
	};
}
const ig = at();
function ag(e, t = y(e)) {
	return e.startsWith(`gantt`, c(e, t));
}
const og = tn;
function sg(e, t, n, r) {
	let i = {
		w: r,
		model: e,
		layout: t,
		ctx: n,
		paint: Er(n.theme, t)
	};
	cg(i), ug(i), dg(i, t.bottomAxis), t.topAxis && dg(i, t.topAxis), fg(i), vg(i), bg(i), xg(i), Sg(i), r.close();
}
function cg({ w: e, layout: t, ctx: n, model: r }) {
	let { theme: i, config: a } = n, o = i.font(), s = i.length(`fontSize`);
	dt(e, n, {
		name: `gantt`,
		viewBox: t.bounds,
		maxWidth: a.gantt?.useMaxWidth !== !1,
		title: r.accTitle,
		desc: r.accDescr,
		attrs: {
			"font-family": o,
			"font-size": s
		}
	});
}
function lg(e, t, n) {
	let r = t.text;
	if (r.lines.length === 0) return;
	let i = r.lines.length === 1 ? r.lines[0] : void 0, a = i?.length === 1 ? i[0] : void 0;
	if (a && a.kind !== `box` && !a.attrs && !a.underline && !a.strike) {
		e.open(`text`, {
			...n,
			x: t.x,
			y: t.y,
			"text-anchor": t.anchor,
			"font-weight": a.bold ? `bold` : void 0,
			"font-style": a.italic ? `italic` : void 0
		}), e.text(a.text), e.close();
		return;
	}
	let o = {
		start: r.width / 2,
		middle: 0,
		end: -r.width / 2
	}[t.anchor], s = t.anchor === `middle` ? r : {
		...r,
		left: !0
	};
	e.label(s, t.x + o, t.y - r.baseline + r.height / 2, n);
}
function ug({ w: e, layout: t, paint: n }) {
	if (t.excludes.length !== 0) {
		e.open(`g`);
		for (let r of t.excludes) e.leaf(`rect`, {
			class: `exclude-range`,
			...r,
			fill: n.exclude
		});
		e.close();
	}
}
function dg({ w: e, paint: t }, n) {
	if (n.ticks.length !== 0) {
		e.open(`g`, { class: `grid` });
		for (let r of n.ticks) e.open(`g`, {
			class: `tick`,
			opacity: og.tickOpacity
		}), e.leaf(`line`, {
			x1: r.x,
			y1: n.y1,
			x2: r.x,
			y2: n.y2,
			stroke: t.grid
		}), e.open(`text`, {
			x: r.x,
			y: n.labelY,
			fill: t.tickText,
			"font-size": og.tickFontSize,
			"text-anchor": `middle`
		}), e.text(r.label), e.close(), e.close();
		e.close();
	}
}
function fg({ w: e, layout: t, paint: n }) {
	t.bands.length !== 0 && (e.open(`g`), t.bands.forEach((t, r) => e.leaf(`rect`, {
		class: `section section${t.slot}`,
		x: t.x,
		y: t.y,
		width: t.width,
		height: t.height,
		fill: n.bands[r],
		stroke: `none`,
		opacity: og.bandOpacity
	})), e.close());
}
function pg({ layout: e, ctx: t }) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = {
		securityLevel: t.securityLevel ?? `strict`,
		linkSchemes: t.linkSchemes,
		warn: t.warn.bind(t)
	};
	return e.bars.forEach((e, t) => {
		if (e.href === void 0) return;
		n.has(e.href) || n.set(e.href, ne(e.href, i));
		let a = n.get(e.href);
		a !== void 0 && r.set(t, a);
	}), r;
}
const mg = (...e) => e.filter(Boolean).join(` `);
function hg(e) {
	let t = e.slot, n = {
		inside: `taskText`,
		right: `taskTextOutsideRight`,
		left: `taskTextOutsideLeft`
	}[e.label.side], r = e.label.side === `inside` ? `taskText${t}` : `taskTextOutside${t}`;
	return mg(e.clickable && `clickable`, n, r, e.active && (e.crit ? `activeCritText${t}` : `activeText${t}`), e.done && (e.crit ? `doneCritText${t}` : `doneText${t}`), !e.done && e.crit && `critText${t}`, e.milestone && `milestoneText`, e.kind === `vert` && `vertText`);
}
function gg({ w: e, paint: t }, n, r) {
	let i = t.bars[r], a = n.pivot;
	e.leaf(`rect`, {
		class: mg(`task`, n.kind === `vert` && `vert`, n.milestone && `milestone`, `${gi(n)}${n.slot}`, n.clickable && `clickable`),
		cursor: n.clickable ? `pointer` : void 0,
		"data-id": n.id,
		"data-ast": n.ast,
		x: n.x,
		y: n.y,
		width: n.width,
		height: n.height,
		rx: n.radius,
		ry: n.radius,
		fill: i.fill,
		stroke: i.stroke,
		"stroke-width": i.stroke === void 0 ? void 0 : og.barStrokeWidth,
		transform: n.scale === void 0 || a === void 0 ? void 0 : C(x(og.milestoneRotation, a.x, a.y), w(a.x, a.y), ee(n.scale), w(-a.x, -a.y))
	});
}
function _g({ w: e, layout: t, paint: n }, r, i) {
	lg(e, r.label, {
		class: hg(r),
		cursor: r.clickable ? `pointer` : void 0,
		"data-id": r.id,
		fill: n.labels[i],
		"font-size": r.kind === `vert` ? og.vertFontSize : t.fontSize
	});
}
function vg(e) {
	let { w: t, layout: n } = e;
	if (n.bars.length === 0) return;
	let r = pg(e);
	t.open(`g`), n.bars.forEach((t, n) => {
		r.has(n) || gg(e, t, n);
	}), n.bars.forEach((t, n) => {
		r.has(n) || _g(e, t, n);
	});
	for (let [i, a] of r) {
		let r = n.bars[i];
		t.open(`a`, { href: a }), gg(e, r, i), _g(e, r, i), t.close();
	}
	t.close();
}
function yg({ w: e, layout: t, paint: n }, r, i) {
	let a = r.text;
	if (a.lines.length === 0) return;
	let o = r.lineHeight, s = {
		lines: a.lines,
		lineHeight: o,
		height: a.lines.length * o,
		baseline: o / 2 + a.baseline - a.lineHeight / 2,
		width: a.width,
		indents: a.indents,
		left: !0
	};
	e.label(s, r.x + a.width / 2, r.y, {
		class: `sectionTitle sectionTitle${r.slot}`,
		"data-id": r.section,
		"data-ast": r.ast,
		fill: n.sections[i],
		"font-size": t.sectionFontSize
	});
}
function bg(e) {
	let { w: t, layout: n, model: r } = e, i = /* @__PURE__ */ new Set();
	for (let e of n.sections) e.ast && e.text.lines.length > 0 && i.add(e.ast);
	let a = r.sections.filter((e) => !i.has(e.ast));
	if (i.size !== 0 || a.length !== 0) {
		t.open(`g`), n.sections.forEach((t, n) => yg(e, t, n));
		for (let e of a) t.leaf(`g`, {
			class: `sectionTitle`,
			"data-id": e.text,
			"data-ast": e.ast
		});
		t.close();
	}
}
function xg({ w: e, layout: t, ctx: n, paint: r }) {
	let i = t.today;
	if (!i) return;
	let a = i.style === void 0 ? void 0 : te(i.style.split(`,`), n.warn);
	e.open(`g`, { class: `today` }), e.leaf(`line`, {
		class: `today`,
		x1: i.x,
		y1: i.y1,
		x2: i.x,
		y2: i.y2,
		fill: `none`,
		stroke: r.today,
		"stroke-width": og.todayStrokeWidth,
		...a?.shape
	}), e.close();
}
function Sg({ w: e, layout: t, paint: n }) {
	t.title && lg(e, t.title, {
		class: `titleText`,
		fill: n.title,
		"font-size": og.titleFontSize
	});
}
const Cg = {
	id: `gantt`,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	detector: (e) => ag(e),
	parse: (e, t) => lm(Eh(e, {
		preprocessed: t.preprocessed,
		maxNodes: (t.limits ?? b(t.config)).maxNodes
	}), t.claims),
	labels: function(e) {
		return [
			...e.title === void 0 ? [] : [e.title],
			...e.sections.map((e) => e.text),
			...e.tasks.map((e) => e.text)
		];
	},
	layout: (e, t) => em(e, t),
	render: (e, t, n, r) => sg(e, t, n, r),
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
		}(`sectionBkgColor gb0 color - altSectionBkgColor gb1 color - sectionBkgColor2 gb2 color - excludeBkgColor gxb color - gridColor ggc color - todayLineColor gtl color - vertLineColor gvl color - taskBkgColor gtb color - taskBorderColor gto color - activeTaskBkgColor gab color - activeTaskBorderColor gao color - doneTaskBkgColor gdb color - doneTaskBorderColor gdo color - critBkgColor gcb color - critBorderColor gco color - taskTextColor gtt color - critTextColor gct color - taskTextOutsideColor gtx color - taskTextDarkColor gtd color -`),
		rules: {
			light: {
				sectionBkgColor: `tertiaryColor`,
				altSectionBkgColor: `white`,
				sectionBkgColor2: `primaryColor`,
				excludeBkgColor: `#eeeeee`,
				taskBorderColor: `primaryBorderColor`,
				taskBkgColor: `primaryColor`,
				activeTaskBorderColor: `primaryColor`,
				activeTaskBkgColor: `lightenHsl(primaryColor, 23%)`,
				gridColor: `lightgrey`,
				doneTaskBkgColor: `lightgrey`,
				doneTaskBorderColor: `grey`,
				critBorderColor: `#ff8888`,
				critBkgColor: `red`,
				todayLineColor: `red`,
				vertLineColor: `primaryBorderColor`,
				taskTextColor: `textColor`,
				critTextColor: `taskTextColor`,
				taskTextOutsideColor: `textColor`,
				taskTextDarkColor: `textColor`
			},
			dark: { doneTaskBkgColor: `lightenHsl(mainBkg, 16%)` }
		},
		families: {
			classic: {
				rules: {
					sectionBkgColor: `mix(darkenHsl(mainBkg, 10%), black, 18%)`,
					sectionBkgColor2: `sectionBkgColor`,
					taskBkgColor: `mainBkg`,
					activeTaskBkgColor: `lightenHsl(mainBkg, 23%)`,
					activeTaskBorderColor: `guideLineColor`,
					vertLineColor: `guideLineColor`,
					critTextColor: `contrast(critBkgColor, taskTextColor, black)`
				},
				dark: { rules: {
					sectionBkgColor: `darkenHsl(mainBkg, 15%)`,
					sectionBkgColor2: `sectionBkgColor`,
					critBkgColor: `darkenHsl(red, 20%)`,
					taskTextDarkColor: `contrast(activeTaskBkgColor, textColor, white)`
				} }
			},
			redux: { rules: {
				sectionBkgColor: `cScale0`,
				sectionBkgColor2: `sectionBkgColor`
			} },
			indigo: {
				fallback: `redux`,
				rules: {
					sectionBkgColor: `mix(background, primaryBorderColor, 50%)`,
					sectionBkgColor2: `sectionBkgColor`
				},
				dark: { rules: { sectionBkgColor: `mix(background, primaryBorderColor, 80%)` } }
			},
			neo: {
				fallback: `redux`,
				rules: { sectionBkgColor: `lightenHsl(cScale0, 5%)` },
				dark: { rules: { sectionBkgColor: `cScale0` } }
			}
		}
	}
};
var wg = e({
	default: () => Cg,
	gantt: () => Cg
});
const Tg = {
	width: 400,
	height: 100,
	x: 100,
	y: 40,
	fontSize: 32,
	weight: 400
};
function Eg(e) {
	let t = Tg, n = `v${e.version}`, r = {
		family: e.theme.value(`fontFamily`),
		size: t.fontSize,
		weight: t.weight
	}, i = e.measurer.width(n, r, 0) / 2, { ascent: a, descent: o } = e.measurer.metrics(r), s = Math.min(0, t.x - i), c = Math.min(0, t.y - a), l = Math.max(t.width, t.x + i), u = Math.max(t.height, t.y + o);
	return {
		text: n,
		x: t.x,
		y: t.y,
		fontSize: t.fontSize,
		bounds: {
			x: s,
			y: c,
			width: l - s,
			height: u - c
		}
	};
}
const B = {
	ShowInfo: 16,
	Info: 17,
	AccDescr: 18,
	AccTitle: 19,
	Title: 20,
	Yaml: 21
}, e_ = M(O.Comment, O.Directive, O.Space, B.Yaml);
B.ShowInfo, B.Info, B.AccDescr, B.AccTitle, B.Title, O.Newline, B.Yaml, O.Directive, O.Comment, O.Error;
const t_ = {
	accDescr: B.AccDescr,
	accTitle: B.AccTitle,
	title: B.Title,
	yaml: B.Yaml,
	charsPerToken: 8
};
var n_ = class extends cn {
	tail = Sn(this.text, this.match.bind(this), this.directiveOrComment.bind(this), this.yaml.bind(this));
	scan(e) {
		let t = this.text.charCodeAt(e), n = this.keyword(`showInfo`, e, B.ShowInfo);
		return n < 0 && (n = this.keyword(`info`, e, B.Info)), n < 0 && (n = this.accessibility(e)), n < 0 ? this.tail(e, t) : n;
	}
};
const r_ = [
	B.Title,
	B.AccTitle,
	B.AccDescr
], i_ = [
	...r_,
	O.Newline,
	O.EOF
], a_ = [B.ShowInfo, ...i_], o_ = [B.Info, O.Newline], s_ = bi(B.Title, B.AccTitle, B.AccDescr), c_ = new D([
	["`info`", [B.Info]],
	["`showInfo`", [B.ShowInfo]],
	["`title`, `accTitle:` or `accDescr`", r_],
	[`a line break`, [O.Newline]],
	[`the end of the text`, [O.EOF]]
]), l_ = `put each statement on a line of its own`;
function u_(e, t = {}) {
	return new f_(e, t).parse();
}
const d_ = {
	lex: function(e, t, n) {
		return new n_(e, t, n, t_).run();
	},
	trivia: e_,
	probeMode: yi({
		texts: s_,
		accDescr: B.AccDescr
	}),
	expected: c_,
	statements: r_,
	onePerLine: l_
};
var f_ = class extends ln {
	options;
	children = [];
	showInfo = !1;
	texts = {
		title: ``,
		accTitle: ``,
		accDescr: ``
	};
	constructor(e, t) {
		let n = t.preprocessed;
		super(e, n ?? y(e), !n, d_, t.probe), this.options = t;
	}
	parse() {
		return this.statement(() => this.header()), this.document(), this.finish({ showInfo: this.showInfo }, this.texts, this.children, this.options);
	}
	unmatched(e) {
		let { st: t } = this, n = this.raw();
		if (Ti(t.diagnostics, n, e)) throw A;
		let r = n.length > 24 ? `${n.slice(0, 24)}…` : n;
		throw t.diagnostics.error(`UNEXPECTED_CHARACTER`, `Unexpected text \`${r}\`; an info diagram holds \`info\`, an optional \`showInfo\`, and \`title\`, \`accTitle:\` or \`accDescr\` statements.`, e), A;
	}
	failHint() {
		let e = this.kind();
		if (e === B.ShowInfo) return "`showInfo` goes once, after `info` and before any other statement";
		if (e === B.Info) return "a diagram has one `info`, at its start";
		if (r_.includes(e)) return l_;
	}
	header() {
		this.skipNewlines(o_);
		let e = this.range(this.expect(B.Info)), t = {
			id: `info`,
			type: `Header`,
			range: e,
			showInfo: !1
		};
		this.children.push(t), this.skipNewlines(a_), this.kind() === B.ShowInfo && (e.end = this.range(this.i++).end, this.showInfo = t.showInfo = !0), this.st.statement(`header`, e);
	}
	document() {
		this.eachLine(i_, (e) => {
			let t = s_[e];
			t ? this.textStatement(t, this.texts, this.children) : this.fail(i_);
		});
	}
};
function p_(e, t = y(e)) {
	return e.startsWith(`info`, c(e, t));
}
function m_(e, t, n, r) {
	let i = n.theme.color(`textColor`);
	(function(e, t, n, r) {
		let { theme: i } = n, { x: a, y: o } = t.bounds, s = Math.ceil(t.bounds.width), c = Math.ceil(t.bounds.height), l = i.font();
		dt(r, n, {
			name: `info`,
			viewBox: [
				a,
				o,
				s,
				c
			],
			maxWidth: !0,
			title: e.accTitle,
			desc: e.accDescr,
			attrs: { "font-family": l }
		});
	})(e, t, n, r), r.open(`text`, {
		class: `version`,
		"data-ast": `info`,
		x: t.x,
		y: t.y,
		"font-size": t.fontSize,
		"text-anchor": `middle`,
		fill: i
	}), r.text(t.text), r.close(), r.close();
}
const h_ = {
	id: `info`,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	detector: (e) => p_(e),
	parse: (e, t) => u_(e, { preprocessed: t.preprocessed }),
	layout: (e, t) => Eg(t),
	render: (e, t, n, r) => m_(e, t, n, r)
};
var g_ = e({
	default: () => h_,
	info: () => h_
});
const __ = 2 * Math.PI, v_ = Math.PI / 2, y_ = 1e-12;
function b_(e) {
	let t = 0;
	for (let n of e) n > 0 && (t += n);
	let n = t ? __ / t : 0, r = Number.isFinite(n), i = [], a = 0;
	for (let o of e) {
		let e = r ? o * n : o / t * __, s = a + (o > 0 ? e : 0);
		i.push({
			startAngle: a,
			endAngle: s
		}), a = s;
	}
	return i;
}
function x_(e, t, n) {
	let r = t, i = n;
	i < r && ([r, i] = [i, r]);
	let a = v(), o = e.startAngle - v_, s = e.endAngle - v_, c = Math.abs(s - o), l = s > o, u = (e, t) => [e * Math.cos(t), e * Math.sin(t)];
	if (!(i > y_)) return a.moveTo(0, 0).done();
	if (c > __ - y_) return S_(a, i, o, l), r > y_ && S_(a, r, s, !l), a.close().done();
	let [d, f] = u(i, o), [p, m] = u(i, s);
	if (a.moveTo(d, f).arcTo(i, i, 0, c >= Math.PI, l, p, m), r > y_) {
		let [e, t] = u(r, s), [n, i] = u(r, o);
		a.lineTo(e, t).arcTo(r, r, 0, c >= Math.PI, !l, n, i);
	} else a.lineTo(0, 0);
	return a.close().done();
}
function S_(e, t, n, r) {
	let i = t * Math.cos(n), a = t * Math.sin(n);
	e.moveTo(i, a).arcTo(t, t, 0, !0, r, -i, -a).arcTo(t, t, 0, !0, r, i, a);
}
const V = {
	height: 450,
	width: 450,
	margin: 40,
	radius: 185,
	swatch: 18,
	row: 22,
	legendTextX: 22,
	legendTextY: 14,
	rightLegendX: 216,
	columnGap: 22,
	titleY: 200,
	highlightScale: 1.05
}, C_ = {
	textPosition: .75,
	maxDonutHole: .9
}, w_ = () => void 0, T_ = /* @__PURE__ */ new Set([
	`top`,
	`bottom`,
	`left`,
	`right`,
	`center`
]);
function E_(e) {
	let t = e.inline ? { inline: e.inline } : {}, n = {
		config: e.config,
		warn: e.warn ?? w_,
		...t
	};
	return (r, i, a = ``, o = !1) => {
		let s = o ? r.slice(1, -1) : r, c = ht(s, { markdown: o }, n);
		return ae(c.text + a, i, 1 / 0, e.measurer, {
			...t,
			...c
		});
	};
}
function e1(e, t) {
	let n = t.theme.value(`fontFamily`), r = (e) => ({
		family: n,
		size: e,
		weight: 400
	}), i = {
		title: r(t.theme.number(`pieTitleTextSize`)),
		section: r(t.theme.number(`pieSectionTextSize`)),
		legend: r(t.theme.number(`pieLegendTextSize`))
	}, a = E_(t), o = t.theme.number(`pieOuterStrokeWidth`), s = t.theme.number(`pieStrokeWidth`), { textPosition: c, donut: l, position: u, highlight: d, hover: f } = t1(t.config.pie ?? {}), { sections: p } = e, m = p.map((t) => a(t.label, i.legend, e.showData ? ` [${t.value}]` : ``, t.markdown)), h = 0;
	for (let e of m) e.width > h && (h = e.width);
	let g = e.title === void 0 ? void 0 : a(e.title, i.title), _ = m.map((e) => V.row + i1(e)), v = n1(_, u === `center` ? 1 / 0 : 2 * V.radius), y = V.legendTextX + h + V.columnGap, b = (v.count - 1) * y, x = V.width / 2, { rowX: ee, rowY: S, shift: C, chartWidth: w, chartHeight: T } = r1(u, {
		height: v.height,
		longest: h,
		spread: b
	}), E = {
		x: x + C.x,
		y: V.height / 2 + C.y
	}, { unit: te, sum: ne } = ri(p.map((e) => e.value)), re = (e) => e / te / ne * 100, ie = p.map((e, t) => ({
		s: e,
		index: t
	})).filter(({ s: e }) => re(e.value) >= 1), ae = b_(ie.map(({ s: e }) => e.value / te)), oe = V.radius * c, D = ie.map(({ s: e, index: t }, n) => {
		let r = ae[n], o = function(e, t, n) {
			let r = (t + n) / 2, i = (e.startAngle + e.endAngle) / 2 - v_;
			return {
				x: Math.cos(i) * r,
				y: Math.sin(i) * r
			};
		}(r, oe, oe), s = {
			x: E.x + o.x,
			y: E.y + o.y
		}, c = a(`${re(e.value).toFixed(0)}%`, i.section);
		return {
			index: t,
			ast: e.astId,
			label: e.label,
			value: e.value,
			startAngle: r.startAngle,
			endAngle: r.endAngle,
			colour: t % 12,
			anchor: s,
			percent: a1(c, s.x - c.width / 2, s.y),
			highlighted: !f && d !== `` && e.label === d
		};
	}), se = V.height / 2 + S, ce = se, O = p.map((e, t) => {
		let n = v.column[t];
		n !== v.column[t - 1] && (ce = se);
		let r = x + ee + n * y, i = ce;
		return ce += _[t], {
			index: t,
			ast: e.astId,
			colour: t % 12,
			swatch: {
				x: r,
				y: i,
				width: V.swatch,
				height: V.swatch
			},
			label: a1(m[t], r + V.legendTextX, i + V.legendTextY)
		};
	}), le = v.count > 1 ? E.x : x, ue = g && a1(g, le - g.width / 2, V.height / 2 - V.titleY - i1(g)), de = V.radius + o / 2, k = new o1(), A = g?.width ?? 0;
	k.add({
		x: 0,
		y: 0,
		width: w,
		height: T
	}), k.add({
		x: le - A / 2,
		y: 0,
		width: A,
		height: 0
	}), k.circle(E, de + o / 2), k.circle(E, V.radius + s / 2), D.some((e) => e.highlighted) && k.circle(E, (V.radius + s / 2) * V.highlightScale);
	for (let e of D) k.add(e.percent);
	for (let e of O) k.add(e.swatch), k.add(e.label);
	return ue && k.add(ue), {
		center: E,
		radius: V.radius,
		innerRadius: l * V.radius,
		textRadius: oe,
		outerRadius: de,
		outerStrokeWidth: o,
		strokeWidth: s,
		slices: D,
		legend: O,
		...ue ? { title: ue } : {},
		hover: f,
		highlightScale: V.highlightScale,
		fonts: i,
		bounds: k.rect()
	};
}
function t1(e) {
	let t = e.textPosition, n = e.donutHole, r = e.legendPosition, i = typeof e.highlightSlice == `string` ? e.highlightSlice : ``;
	return {
		textPosition: typeof t == `number` && Number.isFinite(t) ? t : C_.textPosition,
		donut: typeof n == `number` && n > 0 && n <= C_.maxDonutHole ? n : 0,
		position: typeof r == `string` && T_.has(r) ? r : `right`,
		highlight: i,
		hover: i === `hover`
	};
}
function n1(e, t) {
	let n = [], r = 1, i = 0, a = 0;
	for (let o of e) i > 0 && i + o > t && (r++, i = 0), n.push(r - 1), (i += o) > a && (a = i);
	return {
		column: n,
		count: r,
		height: a
	};
}
function r1(e, t) {
	let { height: n, longest: r, spread: i } = t, a = -(i + r) / 2 - V.legendTextX, o = V.width + V.margin + V.legendTextX + r + i, s = -n / 2, c = Math.max(-V.radius, s), l = {
		shift: {
			x: 0,
			y: 0
		},
		chartWidth: V.width + V.margin,
		chartHeight: V.height
	};
	switch (e) {
		case `center`: return {
			...l,
			rowX: a,
			rowY: s
		};
		case `top`: return {
			...l,
			rowX: a,
			rowY: -V.radius,
			shift: {
				x: 0,
				y: n + V.row
			},
			chartHeight: V.height + n
		};
		case `bottom`: return {
			...l,
			rowX: a,
			rowY: V.radius + V.row,
			chartHeight: V.height + n
		};
		case `left`: return {
			...l,
			rowX: -V.radius - V.legendTextX,
			rowY: c,
			shift: {
				x: r + V.legendTextX + i,
				y: 0
			},
			chartWidth: o
		};
		case `right`: return {
			...l,
			rowX: V.rightLegendX,
			rowY: c,
			chartWidth: o
		};
	}
}
function i1(e) {
	return Math.max(0, e.height - e.lineHeight);
}
function a1(e, t, n) {
	return {
		x: t,
		y: n - e.baseline,
		width: e.width,
		height: e.height,
		text: e
	};
}
var o1 = class extends k {
	circle(e, t) {
		this.add({
			x: e.x - t,
			y: e.y - t,
			width: 2 * t,
			height: 2 * t
		});
	}
};
const H = {
	ShowData: 16,
	Pie: 17,
	Colon: 18,
	Number: 19,
	AccDescr: 20,
	AccTitle: 21,
	Title: 22,
	String: 23,
	Yaml: 24
}, s1 = M(O.Comment, O.Directive, O.Space, H.Yaml);
H.ShowData, H.Pie, H.Colon, H.Number, H.AccDescr, H.AccTitle, H.Title, H.String, O.Newline, H.Yaml, O.Directive, O.Comment, O.Error;
const c1 = {
	accDescr: H.AccDescr,
	accTitle: H.AccTitle,
	title: H.Title,
	string: H.String,
	yaml: H.Yaml,
	charsPerToken: 8
};
var l1 = class extends cn {
	scan(e) {
		let t = this.text.charCodeAt(e), n = this.keyword(`showData`, e, H.ShowData);
		return n < 0 && (n = this.keyword(`pie`, e, H.Pie)), n < 0 && t === 58 && (n = this.match(H.Colon, e + 1)), n < 0 && (t === 45 || f(t)) && (n = this.number(e)), n < 0 && (n = this.accessibility(e)), n < 0 && (t === 34 || t === 39) && (n = this.string(e, t)), n < 0 ? this.tail(e, t) : n;
	}
	number(e) {
		let { text: t } = this, n = t.charCodeAt(e) === 45 ? e + 1 : e;
		if (!f(t.charCodeAt(n))) return -1;
		let r = this.digits(n);
		if (t.charCodeAt(r) === 46 && f(t.charCodeAt(r + 1))) {
			let e = this.digits(r + 1);
			if (t.charCodeAt(e) !== 46) return this.match(H.Number, e);
			if (e - (r + 1) >= 2) return this.match(H.Number, e - 1);
		}
		return t.charCodeAt(n) === 48 ? t.charCodeAt(n + 1) === 46 ? -1 : this.match(H.Number, n + 1) : t.charCodeAt(r) === 46 ? r - n >= 2 ? this.match(H.Number, r - 1) : -1 : this.match(H.Number, r);
	}
	tail = Sn(this.text, this.match.bind(this), this.directiveOrComment.bind(this), this.yaml.bind(this));
};
const u1 = [
	H.Title,
	H.AccTitle,
	H.AccDescr
], d1 = [H.String, ...u1], f1 = [
	...d1,
	O.Newline,
	O.EOF
], p1 = [H.ShowData, ...f1], m1 = [H.Pie, O.Newline], h1 = M(H.Colon, H.String), g1 = bi(H.Title, H.AccTitle, H.AccDescr), _1 = new D([
	["`pie`", [H.Pie]],
	["`showData`", [H.ShowData]],
	["a section such as `\"Dogs\" : 42`", [H.String]],
	["`title`, `accTitle:` or `accDescr`", u1],
	["`:` and a value", [H.Colon]],
	["a value such as `42` or `3.5`", [H.Number]],
	[`a line break`, [O.Newline]],
	[`the end of the text`, [O.EOF]]
]), v1 = `put each section and statement on a line of its own`, y1 = at(`${ce}${se}`);
function b1(e, t = {}) {
	return new S1(e, t).parse();
}
const x1 = {
	lex: function(e, t, n) {
		return new l1(e, t, n, c1).run();
	},
	trivia: s1,
	probeFollows: h1,
	probeMode: yi({
		texts: g1,
		accDescr: H.AccDescr,
		string: H.String
	}),
	expected: _1,
	statements: d1,
	onePerLine: v1
};
var S1 = class extends ln {
	options;
	children = [];
	byLabel = /* @__PURE__ */ new Map();
	sections = [];
	showData = !1;
	slices = 0;
	texts = {
		title: ``,
		accTitle: ``,
		accDescr: ``
	};
	constructor(e, t) {
		let n = t.preprocessed;
		super(e, n ?? y(e), !n, x1, t.probe), this.options = t;
	}
	parse() {
		this.statement(() => this.header()), this.document();
		let e = {
			showData: this.showData,
			sections: Object.freeze(this.sections),
			...this.options.claims?.includes(`hover`) ? { hoverClaimed: !0 } : {}
		};
		return this.finish(e, this.texts, this.children, this.options);
	}
	repeated(e) {
		return (this.mentions.get(e) ?? 0) > 1;
	}
	unmatched(e) {
		this.unclosedString(e);
		let { st: t } = this, n = this.raw();
		if (Ti(t.diagnostics, n, e)) throw A;
		let r = ``;
		n === `;` ? r = `; \`;\` does not end a statement in a pie chart: ${v1}` : /^[0-9]/.test(n) && (r = "; a value is a number such as `42` or `3.5`, with digits on both sides of a `.`"), this.unexpectedChar(e, n, r);
	}
	failHint() {
		let e = this.kind();
		if (e === H.Number) return `a value has no leading zeros, and only one per section`;
		if (e === H.ShowData) return "`showData` goes on the `pie` line, right after `pie`";
		if (e === H.Pie) return "a chart has one `pie`, at its start";
		if (d1.includes(e)) return v1;
	}
	header() {
		this.skipNewlines(m1);
		let e = this.expect(H.Pie), t = this.range(e);
		this.tested(p1), this.kind() === H.ShowData && (t.end = this.range(this.i++).end, this.showData = !0), this.st.statement(`header`, t), this.children.push({
			id: `pie`,
			type: `Header`,
			range: t,
			showData: this.showData
		});
	}
	document() {
		this.eachLine(f1, (e) => {
			if (e === H.String) this.section();
			else {
				let t = g1[e];
				t ? this.textStatement(t, this.texts, this.children) : this.fail(f1);
			}
		});
	}
	section() {
		let e = this.i++;
		this.expect(H.Colon, "write a section as `\"label\" : value`, e.g. `\"Dogs\" : 42`");
		let t = this.expect(H.Number), n = this.range(e), r = this.range(t), i = this.raw(e), a = _i(i), o = cr(i) ? { markdown: !0 } : {}, c = Number(this.raw(t)), l = {
			start: n.start,
			end: r.end
		}, u = `slice:${y1(a)}`, d = this.id(u), f = {
			id: d,
			type: `Slice`,
			range: l,
			label: a,
			labelRange: n,
			value: c,
			valueRange: r
		};
		this.children.push(f), this.st.statement(`slice`, l), s(this.st.diagnostics, `maxNodes`, ++this.slices, this.options.maxNodes, `sections`, l), this.st.symbol(a, `slice`, n, this.repeated(u) ? `ref` : `def`);
		let { diagnostics: p } = this.st;
		if (c < 0) p.error(`PIE_NEGATIVE_VALUE`, `"${a}" has invalid value: ${c}. Negative values are not allowed in pie charts. All slice values must be >= 0.`, r);
		else if (!Number.isFinite(c)) p.warning(`PIE_VALUE_TOO_LARGE`, `"${a}" has a value too large to draw: the section is left out. Slice values must be below 1.8e308.`, r);
		else {
			let e = this.byLabel.get(a);
			if (e) p.warning(`PIE_DUPLICATE_SLICE`, `Section "${a}" is repeated: the value ${c} is ignored and the first value, ${e.value}, is kept. Give each section its own label.`, l);
			else {
				let e = Object.freeze({
					label: a,
					...o,
					value: c,
					astId: d
				});
				this.byLabel.set(a, e), this.sections.push(e);
			}
		}
		this.lineEnd();
	}
};
function C1(e, t = y(e)) {
	return e.startsWith(`pie`, c(e, t));
}
const w1 = `currentColor`;
function T1(e, t, n, r = !1) {
	let i = /* @__PURE__ */ new Map();
	for (let n of t) if (!i.has(n)) {
		let t = n % 12, r = e.color(`pie${t + 1}`), a = `pieStroke${t + 1}`;
		i.set(n, e.value(a) === w1 ? { fill: r } : {
			fill: r,
			stroke: e.color(a)
		});
	}
	return {
		slot: (e) => i.get(e),
		legendStrokeWidth: [...i.values()].some((e) => e.stroke !== void 0) ? e.length(`pieLegendStrokeWidth`) : void 0,
		stroke: e.color(`pieStrokeColor`),
		outerStroke: r && e.value(`pieEmptyStrokeColor`) !== w1 ? e.color(`pieEmptyStrokeColor`) : e.color(`pieOuterStrokeColor`),
		opacity: e.number(`pieOpacity`),
		title: n ? e.color(`pieTitleTextColor`) : `currentColor`,
		section: e.color(`pieSectionTextColor`),
		legend: e.color(`pieLegendTextColor`)
	};
}
function E1(e, t, n, r) {
	t.hover && !e.hoverClaimed && n.warn({
		code: `PIE_HOVER_IGNORED`,
		message: `pie.highlightSlice "hover" is accepted but draws nothing extra: the SVG has no hover styles`,
		path: `pie.highlightSlice`
	});
	let i = T1(n.theme, t.legend.map((e) => e.colour), t.title !== void 0, t.slices.length === 0);
	(function(e, t, n, r) {
		let { theme: i, config: a } = n, o = i.font();
		dt(r, n, {
			name: `pie`,
			viewBox: t.bounds,
			maxWidth: a.pie?.useMaxWidth !== !1,
			title: e.accTitle,
			desc: e.accDescr,
			attrs: { "font-family": o }
		});
	})(e, t, n, r), e0(t, i, r), t.title && r.label(t.title.text, _e(t.title), ve(t.title), {
		class: `pieTitleText`,
		fill: i.title,
		"font-size": t.fonts.title.size
	});
	for (let e of t.legend) {
		r.open(`g`, {
			class: `legend`,
			"data-id": e.ast,
			"data-ast": e.ast
		});
		let { fill: n, stroke: a } = i.slot(e.colour);
		r.leaf(`rect`, {
			...e.swatch,
			fill: n,
			stroke: a ?? n,
			"stroke-width": a === void 0 ? void 0 : i.legendStrokeWidth
		}), r.label({
			...e.label.text,
			left: !0
		}, _e(e.label), ve(e.label), {
			fill: i.legend,
			"font-size": t.fonts.legend.size
		}), r.close();
	}
	r.close();
}
function e0(e, t, n) {
	let { center: r } = e;
	n.open(`g`, { transform: w(r.x, r.y) }), n.leaf(`circle`, {
		class: `pieOuterCircle`,
		cx: 0,
		cy: 0,
		r: e.outerRadius,
		fill: `none`,
		stroke: t.outerStroke,
		"stroke-width": e.outerStrokeWidth
	});
	let i = e.hover ? `pieCircle highlightedOnHover` : `pieCircle highlighted`;
	for (let r of e.slices) {
		let a = r.highlighted, o = t.slot(r.colour);
		n.leaf(`path`, {
			class: e.hover || a ? i : `pieCircle`,
			"data-id": r.ast,
			d: x_(r, e.innerRadius, e.radius),
			transform: a ? ee(e.highlightScale) : void 0,
			fill: o.fill,
			stroke: o.stroke ?? t.stroke,
			"stroke-width": e.strokeWidth,
			opacity: a ? 1 : t.opacity
		});
	}
	for (let i of e.slices) n.label(i.percent.text, _e(i.percent) - r.x, ve(i.percent) - r.y, {
		class: `slice`,
		"data-id": i.ast,
		fill: t.section,
		"font-size": e.fonts.section.size
	});
	n.close();
}
const t0 = {
	useMaxWidth: !0,
	textPosition: .75,
	donutHole: 0,
	legendPosition: `right`,
	highlightSlice: ``
}, n0 = function(e) {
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
}(`pie1 pi1 color - pie2 pi2 color - pie3 pi3 color - pie4 pi4 color - pie5 pi5 color - pie6 pi6 color - pie7 pi7 color - pie8 pi8 color - pie9 pi9 color - pie10 pi10 color - pie11 pi11 color - pie12 pi12 color - pieTitleTextSize pts length - pieTitleTextColor ptc color - pieSectionTextSize pss length - pieSectionTextColor psc color - pieLegendTextSize pls length - pieLegendTextColor plc color - pieStrokeColor pkc color - pieStrokeWidth pkw length - pieOuterStrokeColor poc color - pieOuterStrokeWidth pow length - pieOpacity pop opacity - pieEmptyStrokeColor pkz color - pieStroke1 pk1 color - pieStroke2 pk2 color - pieStroke3 pk3 color - pieStroke4 pk4 color - pieStroke5 pk5 color - pieStroke6 pk6 color - pieStroke7 pk7 color - pieStroke8 pk8 color - pieStroke9 pk9 color - pieStroke10 pk10 color - pieStroke11 pk11 color - pieStroke12 pk12 color - pieLegendStrokeWidth plw length -`), r0 = {
	pieTitleTextSize: 25,
	pieSectionTextSize: 17,
	pieLegendTextSize: 17,
	pieStrokeWidth: 2,
	pieOuterStrokeWidth: 2,
	pieOpacity: .7,
	pieLegendStrokeWidth: 1
}, i0 = Array.from({ length: 12 }, (e, t) => t === 3 ? `#c084fc` : `slot(borderColorArray, ${t}, seriesColorArray${t})`), a0 = (e) => Object.fromEntries(i0.map((t, n) => [`pie${n + 1}`, `mix(background, ${t}, ${e}%)`])), o0 = {
	id: `pie`,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	configDefaults: t0,
	detector: (e) => C1(e),
	parse: (e, t) => b1(e, {
		preprocessed: t.preprocessed,
		maxNodes: (t.limits ?? b(t.config)).maxNodes,
		claims: t.claims
	}),
	labels: function(e) {
		return [...e.title === void 0 ? [] : [e.title], ...e.sections.map((t) => e.showData ? `${t.label} [${t.value}]` : t.label)];
	},
	theme: {
		vars: n0,
		rules: { light: {
			...Object.fromEntries(Array.from({ length: 12 }, (e, t) => [`pie${t + 1}`, `seriesColorArray${t}`])),
			pieTitleTextColor: `inline(headingTextColor)`,
			pieLegendTextColor: `inline(headingTextColor)`,
			pieSectionTextColor: `inline(seriesTextColor)`,
			pieStrokeColor: `black`,
			pieOuterStrokeColor: `black`
		} },
		families: {
			classic: { tokens: r0 },
			redux: { tokens: r0 },
			neo: { fallback: `redux` },
			indigo: {
				fallback: `redux`,
				rules: {
					...a0(50),
					...Object.fromEntries(i0.map((e, t) => [`pieStroke${t + 1}`, `ifSet(pieStrokeColor, ifSet(pie${t + 1}, ${e}))`])),
					pieSectionTextColor: `textColor`,
					pieOuterStrokeColor: `transparent`,
					pieEmptyStrokeColor: `ifSet(pieOuterStrokeColor, nodeBorder)`
				},
				tokens: {
					pieOpacity: 1,
					pieLegendStrokeWidth: 1.5
				},
				dark: { rules: a0(42) }
			}
		}
	},
	layout: (e, t) => e1(e, t),
	render: (e, t, n, r) => E1(e, t, n, r)
};
var s0 = e({
	default: () => o0,
	pie: () => o0
});
const c0 = {
	useMaxWidth: !0,
	theme: `default`,
	markdownAlwaysOn: !0,
	rect_fill: `#f9f9f9`,
	text_color: `#333`,
	rect_border_size: `0.5px`,
	rect_border_color: `#bbb`,
	rect_min_width: 200,
	rect_min_height: 200,
	fontSize: 14,
	rect_padding: 10,
	line_height: 20
};
function l0(e, t, n) {
	let r = e;
	if (t && r.includes(`"`)) {
		let e = [], i = 0;
		for (let a = r.indexOf(`"`); a !== -1; a = r.indexOf(`"`, a + 1)) (t[n(a)] ?? 0) & 1 && (e.push(r.slice(i, a), `'`), i = a + 1);
		e.push(r.slice(i)), r = e.join(``);
	}
	return Ee(r);
}
var u0 = class extends pe {
	prepare(e) {
		return ct(e);
	}
	run(e, t, n = -1) {
		this.trim(), this.loop(e, t);
		let r = this.endKind();
		return r !== -1 && r !== n && this.emit(r, this.len, this.len), n !== -1 && this.emit(n, this.len, this.len), this.trivia(this.src.length + 1), this.w.finish(this.src);
	}
};
const U = {
	Title: 16,
	AccTitle: 17,
	AccTitleValue: 18,
	AccDescr: 19,
	AccDescrValue: 20,
	AccDescrOpen: 21,
	AccDescrMultilineValue: 22,
	AccDescrClose: 23,
	DirectionTB: 24,
	DirectionBT: 25,
	DirectionRL: 26,
	DirectionLR: 27,
	NewlineAfterBlank: 28,
	Eof: 29,
	Rd: 30,
	StructStart: 31,
	StructStop: 32,
	StyleSeparator: 33,
	ColonSep: 34,
	Id: 35,
	Text: 36,
	Risk: 37,
	VerifyMethod: 38,
	Requirement: 39,
	FunctionalRequirement: 40,
	InterfaceRequirement: 41,
	PerformanceRequirement: 42,
	PhysicalRequirement: 43,
	DesignConstraint: 44,
	LowRisk: 45,
	MedRisk: 46,
	HighRisk: 47,
	VerifyAnalysis: 48,
	VerifyDemonstration: 49,
	VerifyInspection: 50,
	VerifyTest: 51,
	Element: 52,
	Contains: 53,
	Copies: 54,
	Derives: 55,
	Satisfies: 56,
	Verifies: 57,
	Refines: 58,
	Traces: 59,
	Type: 60,
	DocRef: 61,
	Style: 62,
	ClassDef: 63,
	Class: 64,
	EndArrowL: 65,
	EndArrowR: 66,
	Line: 67,
	Quote: 68,
	QString: 69,
	UnqString: 70,
	Alpha: 71,
	Comma: 72,
	Colon: 73,
	Semicolon: 74,
	Percent: 75,
	Minus: 76,
	Brkt: 77,
	StyleEnd: 78
}, d0 = [
	[U.Rd, `requirementDiagram`],
	[U.Id, `id`],
	[U.Text, `text`],
	[U.Risk, `risk`],
	[U.VerifyMethod, `verifymethod`],
	[U.Requirement, `requirement`],
	[U.FunctionalRequirement, `functionalRequirement`],
	[U.InterfaceRequirement, `interfaceRequirement`],
	[U.PerformanceRequirement, `performanceRequirement`],
	[U.PhysicalRequirement, `physicalRequirement`],
	[U.DesignConstraint, `designConstraint`],
	[U.LowRisk, `low`],
	[U.MedRisk, `medium`],
	[U.HighRisk, `high`],
	[U.VerifyAnalysis, `analysis`],
	[U.VerifyDemonstration, `demonstration`],
	[U.VerifyInspection, `inspection`],
	[U.VerifyTest, `test`],
	[U.Element, `element`],
	[U.Contains, `contains`],
	[U.Copies, `copies`],
	[U.Derives, `derives`],
	[U.Satisfies, `satisfies`],
	[U.Verifies, `verifies`],
	[U.Refines, `refines`],
	[U.Traces, `traces`],
	[U.Type, `type`],
	[U.DocRef, `docref`],
	[U.Style, `style`],
	[U.ClassDef, `classDef`],
	[U.Class, `class`]
];
U.Title, U.AccTitle, U.AccTitleValue, U.AccDescr, U.AccDescrValue, U.AccDescrMultilineValue, U.DirectionTB, U.DirectionBT, U.DirectionRL, U.DirectionLR, U.NewlineAfterBlank, U.Eof, U.Rd, U.StructStart, U.StructStop, U.StyleSeparator, U.ColonSep, U.Id, U.Text, U.Risk, U.VerifyMethod, U.Requirement, U.FunctionalRequirement, U.InterfaceRequirement, U.PerformanceRequirement, U.PhysicalRequirement, U.DesignConstraint, U.LowRisk, U.MedRisk, U.HighRisk, U.VerifyAnalysis, U.VerifyDemonstration, U.VerifyInspection, U.VerifyTest, U.Element, U.Contains, U.Copies, U.Derives, U.Satisfies, U.Verifies, U.Refines, U.Traces, U.Type, U.DocRef, U.Style, U.ClassDef, U.Class, U.EndArrowL, U.EndArrowR, U.Line, U.QString, U.UnqString, U.Alpha, U.Comma, U.Colon, U.Semicolon, U.Percent, U.Minus, U.Brkt, O.Newline, O.Error;
const W = {
	INITIAL: 0,
	STRING: 1,
	STYLE: 2,
	ACC_TITLE: 3,
	ACC_DESCR: 4,
	ACC_DESCR_MULTILINE: 5
}, f0 = [
	`INITIAL`,
	`string`,
	`style`,
	`accTitle`,
	`accDescr`,
	`accDescrMultiline`
], p0 = (e) => e === 35 || e === 10 || e === 59, m0 = (e) => e === 58 || e === 44 || e === 13 || e === 10 || e === 123 || e === 60 || e === 62 || e === 45 || e === 61, h0 = (e) => m(e) && !ot(e), g0 = d0.map(([e, t]) => [t.toLowerCase(), e]), _0 = /* @__PURE__ */ new Set([
	U.Style,
	U.ClassDef,
	U.Class
]), v0 = (() => {
	let e = /* @__PURE__ */ new Map();
	for (let t of g0) {
		let n = t[0].charCodeAt(0), r = e.get(n) ?? [];
		r.push(t), e.set(n, r);
	}
	return e;
})(), y0 = [
	U.DirectionTB,
	U.DirectionBT,
	U.DirectionRL,
	U.DirectionLR
], b0 = [
	`tb`,
	`bt`,
	`rl`,
	`lr`
];
function x0(e, t = y(e)) {
	let n = yt(e, t.bodyStart, t.directives.map((e) => e.range));
	return {
		from: t.bodyStart,
		view: n
	};
}
const S0 = {
	charsPerToken: 4,
	crlf: `fold`,
	dropSpace: !0
};
function C0(e, t, n, r) {
	let i = new w0(e, t, n, S0).run(r), a = (t, r) => Ce(e, t, r, n);
	return {
		tokens: i,
		textOf: a,
		text: (e) => a(i.start[e] ?? 0, i.end[e] ?? 0)
	};
}
var w0 = class extends pe {
	clean = !0;
	nextQuote = -2;
	nextBrace = -2;
	prepare(e, { mask: t }) {
		return l0(e, t, (e) => this.source(e));
	}
	run(e) {
		this.trim(), this.loop(e, f0);
		let t = this.len;
		switch (this.state) {
			case W.INITIAL:
				this.emit(U.Eof, t, t);
				break;
			case W.STRING:
				this.emit(U.QString, t, t);
				break;
			case W.ACC_TITLE:
				this.emit(U.AccTitleValue, t, t);
				break;
			case W.ACC_DESCR:
				this.emit(U.AccDescrValue, t, t);
				break;
			case W.ACC_DESCR_MULTILINE: this.emit(U.AccDescrMultilineValue, t, t);
		}
		return this.trivia(this.src.length + 1), this.w.finish(this.src);
	}
	emit(e, t, n, r = n) {
		super.emit(e, t, n, this.p), this.advance(r);
	}
	advance(e) {
		let { text: t } = this;
		for (let n = e - 1; n >= this.p; n--) {
			let e = t.charCodeAt(n);
			if (e === 10) {
				this.clean = !0;
				break;
			}
			if (!m(e)) {
				this.clean = !1;
				break;
			}
		}
		this.p = e;
	}
	quote(e) {
		let t = this.nextQuote;
		return (t === -2 || t !== -1 && t < e) && (this.nextQuote = t = this.text.indexOf(`"`, e)), t === -1 ? this.n : t;
	}
	brace(e) {
		let t = this.nextBrace;
		return (t === -2 || t !== -1 && t < e) && (this.nextBrace = t = this.text.indexOf(`}`, e)), t === -1 ? this.n : t;
	}
	step(e) {
		let { p: t } = this;
		switch (this.state) {
			case W.INITIAL:
				this.initial(e);
				return;
			case W.STRING:
				e === 34 ? (this.popState(), this.emit(U.Quote, t, t + 1)) : this.emit(U.QString, t, this.quote(t));
				return;
			case W.STYLE:
				this.style(e);
				return;
			case W.ACC_TITLE:
			case W.ACC_DESCR: {
				let e = this.state === W.ACC_TITLE ? U.AccTitleValue : U.AccDescrValue;
				this.popState(), this.emit(e, t, this.lineEnd(t));
				return;
			}
			default: e === 125 ? (this.popState(), this.emit(U.AccDescrClose, t, t + 1)) : this.emit(U.AccDescrMultilineValue, t, this.brace(t));
		}
	}
	initial(e) {
		let { text: t, p: n } = this, r = ut(e);
		if (!(r === 116 && this.title()) && !(r === 97 && this.acc()) && !(this.clean && r === 100 && this.direction())) {
			if (e === 10) this.emit(O.Newline, n, this.newlines(n));
			else if (m(e)) this.blankRun();
			else if (e === 35 || e === 37) this.emit(O.Comment, n, this.lineEnd(n));
			else if (!(this.keyword(r) || this.punctuation(e))) {
				if (h(e)) {
					let e = n + 1;
					for (; e < this.n && !m0(t.charCodeAt(e));) e++;
					let r = e;
					for (; m(t.charCodeAt(r - 1));) r--;
					this.emit(U.UnqString, n, r, e);
				} else this.emit(O.Error, n, Se(t, n));
			}
		}
	}
	punctuation(e) {
		let { text: t, p: n } = this;
		switch (e) {
			case 123: return this.emit(U.StructStart, n, n + 1), !0;
			case 125: return this.emit(U.StructStop, n, n + 1), !0;
			case 58: return t.charCodeAt(n + 1) === 58 && t.charCodeAt(n + 2) === 58 ? this.emit(U.StyleSeparator, n, n + 3) : this.emit(U.ColonSep, n, n + 1), !0;
			case 60:
				if (t.charCodeAt(n + 1) === 45) return this.emit(U.EndArrowL, n, n + 2), !0;
				break;
			case 45: return t.charCodeAt(n + 1) === 62 ? this.emit(U.EndArrowR, n, n + 2) : this.emit(U.Line, n, n + 1), !0;
			case 34: return this.pushState(W.STRING), this.emit(U.Quote, n, n + 1), !0;
			case 44: return this.emit(U.Comma, n, n + 1), !0;
		}
		return !1;
	}
	newlines(e) {
		let t = e + 1;
		for (; this.text.charCodeAt(t) === 10;) t++;
		return t;
	}
	blankRun() {
		let { text: e, p: t } = this;
		if (this.clean) {
			this.advance(this.spaces(t));
			return;
		}
		let n = t + 1;
		for (; n < this.n && m(e.charCodeAt(n)) && e.charCodeAt(n) !== 10;) n++;
		this.advance(n), e.charCodeAt(n) === 10 && this.emit(U.NewlineAfterBlank, n, this.newlines(n));
	}
	title() {
		let { text: e, p: t } = this;
		if (!this.literal(`title`, t) || !m(e.charCodeAt(t + 5))) return !1;
		let n = t + 6;
		for (; n < this.n && !p0(e.charCodeAt(n));) n++;
		return n !== t + 6 && (this.emit(U.Title, t, n), !0);
	}
	acc() {
		let { text: e, p: t } = this, n = this.literal(`acctitle`, t);
		if (!n && !this.literal(`accdescr`, t)) return !1;
		let r = this.spaces(t + 8), i = e.charCodeAt(r);
		return i === 58 ? (this.pushState(n ? W.ACC_TITLE : W.ACC_DESCR), this.emit(n ? U.AccTitle : U.AccDescr, t, this.spaces(r + 1)), !0) : i === 123 && !n && (this.pushState(W.ACC_DESCR_MULTILINE), this.emit(U.AccDescrOpen, t, this.spaces(r + 1)), !0);
	}
	direction() {
		let { text: e, p: t } = this;
		if (!this.literal(`direction`, t)) return !1;
		let n = t + 9;
		for (; h0(e.charCodeAt(n));) n++;
		if (n === t + 9 || h(e.charCodeAt(n + 2))) return !1;
		let r = String.fromCharCode(ut(e.charCodeAt(n)), ut(e.charCodeAt(n + 1))), i = b0.indexOf(r);
		return i < 0 ? !1 : (this.emit(y0[i] ?? U.DirectionTB, t, n + 2), !0);
	}
	keyword(e) {
		let t = v0.get(e);
		if (!t) return !1;
		let { text: n, p: r } = this;
		for (let [e, i] of t) if (this.literal(e, r) && !h(n.charCodeAt(r + e.length))) return _0.has(i) && this.pushState(W.STYLE), this.emit(i, r, r + e.length), !0;
		return !1;
	}
	style(e) {
		let { text: t, p: n } = this;
		if (h(e)) {
			let e = n + 1;
			for (; h(t.charCodeAt(e));) e++;
			this.emit(U.Alpha, n, e);
		} else switch (e) {
			case 58:
				this.emit(U.Colon, n, n + 1);
				return;
			case 59:
				this.emit(U.Semicolon, n, n + 1);
				return;
			case 37:
				this.emit(U.Percent, n, n + 1);
				return;
			case 45:
				this.emit(U.Minus, n, n + 1);
				return;
			case 35:
				this.emit(U.Brkt, n, n + 1);
				return;
			case 32: {
				let e = n + 1;
				for (; t.charCodeAt(e) === 32;) e++;
				this.advance(e);
				return;
			}
			case 34:
				this.pushState(W.STRING), this.emit(U.Quote, n, n + 1);
				return;
			case 10:
				this.popState(), this.emit(U.StyleEnd, n, n + 1);
				return;
			case 44:
				this.emit(U.Comma, n, n + 1);
				return;
			default: this.emit(O.Error, n, Se(t, n));
		}
	}
};
function T0(e, t) {
	let n = t.requirements.get(e);
	if (n !== void 0) return {
		is: `requirement`,
		box: n
	};
	let r = t.elements.get(e);
	return r === void 0 ? void 0 : {
		is: `element`,
		box: r
	};
}
const E0 = {
	requirementId: ``,
	text: ``,
	risk: ``,
	verifyMethod: ``
}, ev = {
	type: ``,
	docRef: ``
}, tv = (e) => u(e.map((e) => `"${e}"`));
var nv = class {
	options;
	sink;
	requirements = /* @__PURE__ */ new Map();
	elements = /* @__PURE__ */ new Map();
	byName = {
		requirements: this.requirements,
		elements: this.elements
	};
	relations = [];
	classes = /* @__PURE__ */ new Map();
	boxes = 0;
	byClass = /* @__PURE__ */ new Map();
	firstOf = /* @__PURE__ */ new Map();
	direction = `TB`;
	accTitle = ``;
	accDescr = ``;
	maxCopies;
	copies = 0;
	current = {
		start: 0,
		end: 0
	};
	overflow;
	lost = [];
	defaults = [];
	order = [];
	duplicates = [];
	shared = [];
	constructor(e = {}, t = { error: () => void 0 }) {
		this.options = e, this.sink = t, this.maxCopies = e.maxStyleCopies ?? 1e6;
	}
	addRequirement(e, t, n, r = E0) {
		this.add(this.requirements, this.elements, {
			...this.boxOf(e, n),
			kind: t,
			...r
		}, !1);
	}
	addElement(e, t, n = ev) {
		this.add(this.elements, this.requirements, {
			...this.boxOf(e, t),
			...n
		}, !0);
	}
	addRelationship(e, t, n, r) {
		this.relations.push({
			kind: e,
			src: t,
			dst: n,
			at: r
		});
		let i = this.relations.length;
		s(this.sink, `maxEdges`, i, this.options.maxEdges, `relationships`, r.range);
	}
	setCssStyle(e, t, n) {
		this.current = n.range;
		for (let r = 0; r < e.length && !this.overflow; r++) {
			let i = e[r], a = this.lookup(i.name);
			if (!a) {
				this.dropped(n, i, `style`, e.length - r - 1);
				return;
			}
			for (let e of t) this.push(a.styles, e.split(`,`));
		}
	}
	setClass(e, t, n) {
		this.current = n.range;
		for (let r of e) {
			if (this.overflow) return;
			let e = this.lookup(r.name);
			if (!e) this.dropped(n, r, `class`, 0);
			else for (let n of t) {
				if (!this.push(e.classes, [n])) return;
				this.has(e, n);
				let t = this.classes.get(n)?.styles;
				if (t && !this.push(e.styles, t)) return;
			}
		}
	}
	defineClass(e, t, n) {
		this.current = n.range;
		let r = t.flatMap((e) => e.split(`,`)), i = t.filter((e) => e.includes(`color`)).map((e) => e.replace(`fill`, `bgFill`));
		for (let a of e) {
			if (this.overflow) return;
			let e = this.classes.get(a);
			if (e || this.classes.set(a, e = {
				name: a,
				styles: [],
				textStyles: []
			}), !this.push(e.textStyles, i) || !this.push(e.styles, t)) return;
			for (let e of this.byClass.get(a) ?? []) if (!this.push(e.styles, r)) return;
			a === "default" && this.defaults[this.defaults.length - 1]?.at !== n && this.defaults.push({
				at: n,
				boxes: this.boxes
			});
		}
	}
	setDirection(e) {
		this.direction = e;
	}
	setAccTitle(e) {
		this.accTitle = e.replace(/^\s+/, ``);
	}
	setAccDescr(e) {
		this.accDescr = e.replace(/\n\s+/g, `
`);
	}
	model(e) {
		let t = [...this.requirements.values()], n = [...this.elements.values()];
		t.forEach((e, t) => e.slot = t), n.forEach((e, n) => e.slot = t.length + n);
		let r = (e) => this.lookup(e)?.ast, i = this.relations.map(({ kind: e, src: t, dst: n, at: i }) => ({
			ast: i.ast,
			kind: e,
			src: t,
			dst: n,
			from: r(t),
			to: r(n),
			range: i.range
		}));
		return {
			model: {
				requirements: t,
				elements: n,
				relations: i,
				classes: [...this.classes.values()],
				direction: this.direction,
				accTitle: this.accTitle,
				accDescr: this.accDescr,
				...e === void 0 ? {} : { title: e },
				...this.overflow ? { styleCopies: this.overflow } : {}
			},
			warnings: [
				this.styleWarning(),
				this.duplicateWarning(),
				this.sharedWarning(),
				this.unknownWarning(i)
			].filter((e) => e !== void 0)
		};
	}
	boxOf(e, t) {
		return {
			ast: t.ast,
			name: e,
			range: t.range,
			nameRange: t.nameRange,
			classes: [`default`],
			styles: [],
			slot: 0
		};
	}
	add(e, t, n, r) {
		let { name: i, ast: a, range: o, nameRange: c } = n, l = {
			ast: a,
			range: o,
			nameRange: c
		}, u = e.get(i);
		if (u) {
			this.duplicates.push({
				at: l,
				first: u.range,
				element: r,
				name: i
			});
			return;
		}
		let d = t.get(i);
		d && this.shared.push({
			at: l,
			other: d.range,
			name: i
		}), e.set(i, n), this.boxes++, s(this.sink, `maxNodes`, this.boxes, this.options.maxNodes, `requirements and elements`, o), this.order.push({
			name: i,
			range: o
		}), this.firstOf.has(i) || this.firstOf.set(i, o), this.has(n, `default`);
	}
	lookup(e) {
		return T0(e, this.byName)?.box;
	}
	has(e, t) {
		let n = this.byClass.get(t);
		n || this.byClass.set(t, n = /* @__PURE__ */ new Set()), n.add(e);
	}
	push(e, t) {
		if (this.overflow) return !1;
		if (this.copies + t.length > this.maxCopies) return this.overflow = {
			max: this.maxCopies,
			found: this.copies + t.length,
			range: this.current
		}, !1;
		this.copies += t.length;
		for (let n of t) e.push(n);
		return !0;
	}
	dropped(e, t, n, r) {
		let i = this.lost[this.lost.length - 1];
		i?.at === e ? (i.names.push(t.name), i.rest = r) : this.lost.push({
			at: e,
			what: n,
			names: [t.name],
			rest: r
		});
	}
	lostEntry(e) {
		let t = [...new Set(e.names)], n = t.slice(0, 5), r = t.length - n.length, i = [], a = n.map((e) => {
			let t = this.firstOf.get(e);
			return t && i.push({
				message: `"${e}" is defined here.`,
				range: t
			}), t ? `"${e}" is defined only later` : `no requirement or element is named "${e}"`;
		}), o = r > 0 ? `${n.map((e) => `"${e}"`).join(`, `)} and ${r} more` : tv(n), s = r > 0 ? `; and ${r} more` : ``, c = e.rest === 0 ? `` : ` The ${e.rest === 1 ? `name` : `${e.rest} names`} after it ${e.rest === 1 ? `gets` : `get`} no style either.`, l = t.some((e) => this.firstOf.has(e)) ? ` Move the statement after the definition.` : ``, u = `The ${e.what} for ${o} is lost: ${a.join(`; `)}${s}.${c}${l}`;
		return i.length > 0 ? {
			at: e.at,
			message: u,
			extra: i
		} : {
			at: e.at,
			message: u
		};
	}
	styleWarning() {
		let e = this.lost.map((e) => this.lostEntry(e));
		for (let { at: t, boxes: n } of this.defaults) {
			let r = this.order[n];
			if (!r) continue;
			let i = this.order.length - n - 1;
			e.push({
				at: t,
				message: `The default class reaches only the boxes defined before it: "${r.name}"${i > 0 ? ` and ${i} more get` : ` gets`} none of its styles. Move the \`classDef default\` after the last definition.`,
				extra: [{
					message: `"${r.name}" is defined here.`,
					range: r.range
				}]
			});
		}
		e.sort((e, t) => e.at.range.start - t.at.range.start);
		let t = e[0];
		if (!t) return;
		let n = e.length === 1 ? t.message : `${e.length} styling statements are lost to the order of the text: \`style\`, \`class\` and \`:::\` reach only the boxes defined before them.`;
		return this.warning({
			code: `REQUIREMENT_STYLE_DROPPED`,
			message: n,
			entries: e
		});
	}
	duplicateWarning() {
		let e = this.duplicates[0];
		if (!e) return;
		let t = (e) => `The ${e.element ? `element` : `requirement`} "${e.name}" is defined again: the earlier definition is kept, and this one is left out.`, n = this.duplicates.length === 1 ? t(e) : `${this.duplicates.length} requirements or elements are defined again (the first: "${e.name}"); the first definition of each is kept, and the later ones are left out.`, r = this.duplicates.map((e) => ({
			at: e.at,
			message: t(e),
			extra: [{
				message: `Earlier definition of "${e.name}".`,
				range: e.first
			}]
		}));
		return this.warning({
			code: `REQUIREMENT_DUPLICATE`,
			message: n,
			entries: r
		});
	}
	sharedWarning() {
		let e = this.shared[0];
		if (!e) return;
		let t = (e) => `A requirement and an element are both named "${e.name}": both are drawn, and relations, \`style\` and \`class\` naming "${e.name}" reach the requirement.`, n = this.shared.length === 1 ? t(e) : `${this.shared.length} names are each used by a requirement and an element (the first: "${e.name}"): both boxes are drawn, and relations, \`style\` and \`class\` reach the requirement.`, r = this.shared.map((e) => ({
			at: e.at,
			message: t(e),
			extra: [{
				message: `Other definition of "${e.name}".`,
				range: e.other
			}]
		}));
		return this.warning({
			code: `REQUIREMENT_SHARED_NAME`,
			message: n,
			entries: r
		});
	}
	unknownWarning(e) {
		let t = e.filter((e) => e.from === void 0 || e.to === void 0), n = t[0];
		if (!n) return;
		let r = (e) => {
			let t = [e.from === void 0 ? e.src : void 0, e.to === void 0 ? e.dst : void 0].filter((e) => e !== void 0);
			return `The relation from "${e.src}" to "${e.dst}" names ${tv([...new Set(t)])}, which no requirement or element is called: it is left out of the drawing.`;
		}, i = t.length === 1 ? r(n) : `${t.length} relations name a requirement or element that is not defined (the first: from "${n.src}" to "${n.dst}"); they are left out of the drawing.`, a = t.map((e) => ({
			at: {
				ast: e.ast,
				range: e.range
			},
			message: r(e)
		}));
		return this.warning({
			code: `REQUIREMENT_UNKNOWN_NODE`,
			message: i,
			entries: a
		});
	}
	warning({ code: e, message: t, entries: n }) {
		let r = n.map((e) => ({
			message: e.message,
			range: e.at.range
		})), i = /* @__PURE__ */ new Set();
		for (let e of n) for (let t of e.extra ?? []) {
			let e = `${t.range.start}:${t.range.end}:${t.message}`;
			i.has(e) || (i.add(e), r.push(t));
		}
		return {
			severity: `warning`,
			code: e,
			message: t,
			range: n[0]?.at.range ?? {
				start: 0,
				end: 0
			},
			related: r,
			astIds: n.map((e) => e.at.ast)
		};
	}
};
const rv = at();
var iv = class {
	seen = /* @__PURE__ */ new Map();
	bump(e) {
		let t = (this.seen.get(e) ?? 0) + 1;
		return this.seen.set(e, t), t === 1 ? e : `${e}@${t}`;
	}
	named(e, t) {
		return this.bump(`${e}:${rv(t)}`);
	}
	relation(e, t) {
		return this.bump(`relation:${rv(e)}->${rv(t)}`);
	}
};
const av = /^`[^`]*`$/, ov = (e) => e.quoted && av.test(e.text);
function sv(e, t) {
	let n = ov(e) ? [`name`] : [];
	return n.push(...t?.markdown ?? []), n.length > 0 ? { markdown: n } : {};
}
function cv(e, t) {
	let n = {
		requirements: new Map(t.requirements.map((e) => [e.name, e])),
		elements: new Map(t.elements.map((e) => [e.name, e]))
	}, r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = [], o = [...e].sort((e, t) => e.range.start - t.range.start);
	for (let e of o) {
		let t, o = `ref`;
		if (e.as === `name`) t = T0(e.name, n)?.is ?? `requirement`;
		else if (e.as === `requirement` || e.as === `element`) t = e.as, r.has(e.name) || (o = `def`), r.add(e.name);
		else {
			if (e.name === "default") continue;
			t = `class`, e.as === `classDef` && !i.has(e.name) && (o = `def`), e.as === `classDef` && i.add(e.name);
		}
		a.push({
			name: e.name,
			kind: t,
			range: e.range,
			role: o
		});
	}
	return a;
}
const lv = [
	U.Requirement,
	U.FunctionalRequirement,
	U.InterfaceRequirement,
	U.PerformanceRequirement,
	U.PhysicalRequirement,
	U.DesignConstraint
], uv = {
	[U.Requirement]: `Requirement`,
	[U.FunctionalRequirement]: `Functional Requirement`,
	[U.InterfaceRequirement]: `Interface Requirement`,
	[U.PerformanceRequirement]: `Performance Requirement`,
	[U.PhysicalRequirement]: `Physical Requirement`,
	[U.DesignConstraint]: `Design Constraint`
}, dv = [
	U.LowRisk,
	U.MedRisk,
	U.HighRisk
], fv = {
	[U.LowRisk]: `Low`,
	[U.MedRisk]: `Medium`,
	[U.HighRisk]: `High`
}, pv = [
	U.VerifyAnalysis,
	U.VerifyDemonstration,
	U.VerifyInspection,
	U.VerifyTest
], mv = {
	[U.VerifyAnalysis]: `Analysis`,
	[U.VerifyDemonstration]: `Demonstration`,
	[U.VerifyInspection]: `Inspection`,
	[U.VerifyTest]: `Test`
}, hv = [
	U.Contains,
	U.Copies,
	U.Derives,
	U.Satisfies,
	U.Verifies,
	U.Refines,
	U.Traces
], gv = {
	[U.Contains]: `contains`,
	[U.Copies]: `copies`,
	[U.Derives]: `derives`,
	[U.Satisfies]: `satisfies`,
	[U.Verifies]: `verifies`,
	[U.Refines]: `refines`,
	[U.Traces]: `traces`
}, _v = [
	U.DirectionTB,
	U.DirectionBT,
	U.DirectionRL,
	U.DirectionLR
], vv = {
	[U.DirectionTB]: `TB`,
	[U.DirectionBT]: `BT`,
	[U.DirectionRL]: `RL`,
	[U.DirectionLR]: `LR`
}, yv = [
	U.Id,
	U.Text,
	U.Risk,
	U.VerifyMethod
], bv = [U.Type, U.DocRef], xv = [U.UnqString, U.Quote], Sv = [
	U.Alpha,
	U.UnqString,
	U.Quote
], Cv = [
	U.Alpha,
	U.Colon,
	U.Brkt,
	U.Minus,
	U.Semicolon
], wv = [O.Newline, U.NewlineAfterBlank], Tv = [
	U.Style,
	U.ClassDef,
	U.Class,
	..._v,
	U.AccTitle,
	U.AccDescr,
	U.AccDescrOpen
], Ev = [
	...lv,
	U.Element,
	...xv,
	...Tv
], ey = M(...lv, U.Element, ...Tv, U.Eof, O.EOF), ty = M(U.Rd, ...yv, ...bv, ...lv, ...dv, ...pv, U.Element, ...hv, U.Style, U.ClassDef, U.Class), ny = M(O.EOF, O.Newline, U.NewlineAfterBlank, U.StyleEnd, U.Eof), ry = M(O.EOF, O.Newline, U.NewlineAfterBlank, U.StyleEnd, U.Eof, U.StructStart), iy = M(O.EOF, O.Newline, U.NewlineAfterBlank, U.StyleEnd, U.Eof, U.StructStop), ay = new D([
	["a requirement such as `requirement name {`", lv],
	["an element such as `element name {`", [U.Element]],
	[`a name`, [
		U.UnqString,
		U.Quote,
		U.Alpha
	]],
	["`-` and a relationship, as in `a - satisfies -> b`", [U.Line]],
	["`<-` and a relationship, as in `b <- satisfies - a`", [U.EndArrowL]],
	["`->`", [U.EndArrowR]],
	["a relationship such as `satisfies`, `traces` or `contains`", hv],
	["`:::` and a class name", [U.StyleSeparator]],
	["`{`", [U.StructStart]],
	["`}`", [U.StructStop]],
	["a field such as `id: 1`, `text: …`, `risk: high` or `verifymethod: test`", yv],
	["a field such as `type: …` or `docref: …`", bv],
	["`:` and a value", [U.ColonSep]],
	["a risk: `low`, `medium` or `high`", dv],
	["a method: `analysis`, `demonstration`, `inspection` or `test`", pv],
	["a style such as `fill:#f9f`", Cv],
	["`,`", [U.Comma]],
	[`a line break`, wv],
	["a statement such as `style`, `classDef`, `class`, `direction` or `accTitle`", Tv],
	["`requirementDiagram`", [U.Rd]],
	[`the end of the text`, [O.EOF, U.Eof]]
]), oy = "`{` ends its line: put each field, and the `}`, on a line of its own", sy = [`a name`], cy = [`a class name`], ly = [`a value, unquoted or in quotes`], uy = M(U.StructStart, U.StructStop, U.StyleSeparator, U.ColonSep, U.Colon, U.Comma, U.Line, U.EndArrowL, U.EndArrowR, U.Quote, U.NewlineAfterBlank, U.StyleEnd, U.Eof), dy = M(U.StyleEnd, U.NewlineAfterBlank, U.AccDescrOpen, U.AccDescrClose, O.Comment, O.Directive, O.Space), fy = /^[^\n]*/;
function py(e, t = {}) {
	return new my(e, t).parse();
}
var my = class {
	src;
	options;
	pre;
	lexed;
	st = new le();
	c;
	probe;
	db;
	ids = new iv();
	children = [];
	occurrences = [];
	mark = 0;
	last = {
		start: 0,
		end: 0
	};
	exhausted = !1;
	ended = !1;
	hint;
	constructor(e, t) {
		this.src = e, this.options = t;
		let n = this.pre = t.preprocessed ?? y(e);
		t.preprocessed || this.st.diagnostics.list.push(...n.diagnostics);
		let { from: r, view: i } = x0(e, n), a = t.probe === void 0 ? void 0 : this.probe = new ue(e, t.probe, uy);
		this.lexed = C0(e, r, i, a), a === void 0 ? this.c = new he(this.lexed.tokens) : (n.frontMatter && a.offset < n.bodyStart && a.outside(`frontMatter`), this.c = new de(this.lexed.tokens, a)), this.mark = this.c.pos, this.db = new nv(t, this.st.diagnostics);
	}
	parse() {
		let { st: e, pre: t, src: n } = this;
		this.header(), this.document();
		let r = this.db.model(t.frontMatter?.title);
		e.diagnostics.list.push(...r.warnings), e.diagnostics.list.sort((e, t) => e.range.start - t.range.start);
		for (let t of cv(this.occurrences, r.model)) e.symbol(t.name, t.kind, t.range, t.role);
		let i = {
			...r.model,
			warnings: e.diagnostics.list.filter((e) => e.severity === `warning`)
		}, a = {
			id: `doc`,
			type: `Document`,
			range: {
				start: t.bodyStart,
				end: n.length
			},
			children: this.children
		};
		return e.result(i, a, this.lexed.tokens, this.options, this.probe);
	}
	recordNames(e, t) {
		for (let n of t) this.occurrences.push({
			as: e,
			name: n.text,
			range: n.range
		});
	}
	range(e) {
		let t = this.c.tokens;
		return {
			start: t.start[e] ?? 0,
			end: t.end[e] ?? 0
		};
	}
	in(e) {
		return this.skipSoft(!1), this.test(e), e.includes(this.c.kind);
	}
	skipSoft(e) {
		let { c: t } = this;
		for (;;) {
			let n = t.kind;
			if (n === U.StyleEnd || n === U.NewlineAfterBlank && !e) t.next();
			else if (n === U.AccDescrOpen && t.peek() === U.AccDescrClose) t.next(), t.next();
			else return;
		}
	}
	test(e) {
		let { c: t } = this;
		if (t.tested(e), this.probe === void 0) return;
		let n = t.pos, { kind: r } = t.tokens;
		for (let i = n - 1; i >= 0 && dy[r[i] ?? 0] === 1; i--) t.pos = i, t.tested(e);
		t.pos = n;
	}
	take(e, t) {
		return this.in(e) || this.fail(e, t), this.consume();
	}
	consume() {
		let { c: e } = this, t = e.pos, n = {
			j: t,
			kind: e.kind,
			text: this.lexed.text(t),
			range: this.range(t)
		};
		return e.next(), this.mark = e.pos, this.last = n.range, n;
	}
	newline(e) {
		let { c: t } = this;
		this.skipSoft(!0), this.test(wv), wv.includes(t.kind) ? (t.next(), this.mark = t.pos) : (this.hint = e, this.fail(wv));
	}
	atLineEnd() {
		let e = this.c.kind;
		return ny[e] === 1;
	}
	found() {
		let { c: e } = this, t = e.kind;
		if (t === O.EOF || t === U.Eof) return `the end of the text`;
		if (wv.includes(t) || t === U.StyleEnd) return `a line break`;
		if (t === U.Quote) return "a `\"`";
		let n = this.src.slice(e.start, e.end);
		if (t === O.Error) return n === `	` ? `a tab` : /^\s$/.test(n) ? `a blank other than a space` : `\`${n}\``;
		let r = (n.trim() || this.lexed.text(e.pos).trim()).replace(/\s+/g, ` `);
		if (r === ``) return `blanks`;
		let i = fy.exec(r)?.[0] ?? ``, a = i.length > 24 ? i.slice(0, 24) : i;
		return a.length < r.length ? `\`${a}…\`` : `\`${a}\``;
	}
	explain(e) {
		let { c: t } = this, n = t.kind;
		if (n === U.Title) return "requirement diagrams have no `title` statement: set `title` in the front matter";
		if (n === U.Percent) return "a style cannot hold `%`: write the value another way, e.g. in `px`";
		if (n === U.StructStop && e.includes(U.UnqString)) return "a `}` closes the body of a requirement or element";
		if (ty[n] === 1 && (e.includes(U.UnqString) || e.includes(U.Alpha)) && /^[a-z]/i.test(this.lexed.text(t.pos))) {
			let e = this.lexed.text(t.pos).trim();
			return `\`${e}\` is a keyword: put it in quotes to use it as a name or text, e.g. \`"${e}"\``;
		}
	}
	fail(e, t = ay.names(e)) {
		let { st: n, c: r } = this;
		this.test(e);
		let i = r.kind, a = i === O.EOF || i === U.Eof || wv.includes(i) ? {
			start: r.start,
			end: r.start
		} : r.range, o = this.explain(e) ?? this.hint;
		if (i === O.Error) {
			let e = this.hint === "write it as `style <names> <styles>`, e.g. `style req fill:#f9f,stroke:#333`" || this.hint === "write it as `classDef <names> <styles>`, e.g. `classDef hot fill:#f96`" || this.hint === "write it as `class <names> <class names>`, e.g. `class req1,req2 hot`" ? "a style holds letters, digits, `_`, `:`, `#`, `-`, `;`, `,` and spaces only" : o;
			n.diagnostics.error(`UNEXPECTED_CHARACTER`, `Unexpected character ${this.found()}${e ? `; ${e}` : ``}.`, a, { expected: t });
		} else n.diagnostics.unexpected(`UNEXPECTED`, a, t, this.found(), void 0, o);
		let s = r.tokens;
		for (let e = this.mark; e < r.pos; e++) if (s.kind[e] === U.StyleEnd) {
			r.pos = e;
			break;
		}
		throw A;
	}
	statement(e, t = ny) {
		let { c: n } = this, r = n.pos;
		this.hint = void 0, this.mark = r;
		try {
			e();
		} catch (e) {
			if (e !== A) throw e;
			bt(n, t);
		}
		this.hint = void 0, n.pos === r && t[n.kind] !== 1 && n.next();
	}
	unclosedString(e) {
		throw this.st.diagnostics.error(`UNCLOSED_STRING`, "Unclosed string: the `\"` has no closing `\"`. Add `\"` after the text.", {
			start: e.start,
			end: e.start + 1
		}), this.exhausted = !0, A;
	}
	header() {
		let { c: e, st: t } = this;
		if (!this.in([U.Rd])) {
			this.statement(() => {
				this.hint = "a requirement diagram starts with `requirementDiagram` on a line of its own", this.fail([U.Rd]);
			});
			return;
		}
		let { range: n } = this.consume();
		if (t.statement(`header`, n), this.children.push({
			id: t.ids.statement(`header`),
			type: `Header`,
			range: n
		}), wv.includes(e.kind)) e.next();
		else try {
			this.newline("`requirementDiagram` ends its line: start the statements on the next");
		} catch (e) {
			if (e !== A) throw e;
		}
	}
	document() {
		let { c: e, st: t } = this;
		for (;;) {
			let t = e.kind;
			if (this.test(Ev), t === O.EOF) break;
			t === U.NewlineAfterBlank || t === U.StyleEnd || t === O.Newline ? e.next() : t === U.Eof ? (this.ended = !0, e.next()) : this.statement(() => this.stmt());
		}
		if (!this.ended && !this.exhausted && !t.diagnostics.hasErrors) {
			let e = {
				start: this.src.length,
				end: this.src.length
			};
			t.diagnostics.error(`UNEXPECTED`, `Unexpected end of the text.`, e);
		}
	}
	stmt() {
		let { c: e } = this;
		this.test(Ev);
		let t = e.kind;
		if (lv.includes(t)) return this.box(!1);
		if (t === U.Element) return this.box(!0);
		if (xv.includes(t)) return this.nameStatement();
		if (t === U.AccTitle || t === U.AccDescr) return this.accessible(t);
		if (t === U.AccDescrOpen) return this.accDescrBlock();
		if (_v.includes(t)) return this.direction();
		if (t === U.Style || t === U.ClassDef) return this.styleStatement(t);
		if (t === U.Class) return this.classStatement();
		this.hint = `each statement is a requirement, an element, a relation or a styling statement`, this.fail(Ev);
	}
	simple({ kind: e, id: t = this.st.ids.statement(e), ...n }) {
		this.st.statement(e, n.range), this.children.push({
			id: t,
			...n
		});
	}
	name(e = sy) {
		if (this.in(xv) || this.fail(xv, e), this.c.kind === U.UnqString) {
			let e = this.consume();
			return {
				text: e.text,
				quoted: !1,
				range: e.range
			};
		}
		return this.quoted();
	}
	quoted() {
		let { c: e } = this, t = this.consume().range;
		e.kind === U.Quote && (this.hint = `a quoted name or text may not be empty`, this.fail([U.QString], ly)), e.kind !== U.QString && this.unclosedString(t);
		let n = this.consume();
		e.kind !== U.Quote && this.unclosedString(t);
		let r = this.consume().range;
		return {
			text: n.text,
			quoted: !0,
			range: {
				start: t.start,
				end: r.end
			}
		};
	}
	idList(e = sy) {
		let t = [this.idItem(e)];
		for (; this.in([U.Comma]);) this.consume(), t.push(this.idItem(e));
		return t;
	}
	idItem(e) {
		if (this.in(Sv) || this.fail(Sv, e), this.c.kind === U.Alpha) {
			let e = this.consume();
			return {
				text: e.text,
				quoted: !1,
				range: e.range
			};
		}
		return this.name(e);
	}
	box(e) {
		let { c: t, st: n } = this, r = t.start;
		this.hint = e ? "write an element as `element name {`, then its fields one per line, then `}`" : "write a requirement as `requirement name {`, then its fields one per line, then `}`";
		let i = this.consume(), a = {
			start: r,
			end: i.range.end
		}, o = {
			text: ``,
			quoted: !1,
			range: i.range
		}, s = e ? {
			id: ``,
			type: `Element`,
			range: a,
			name: o,
			fields: []
		} : {
			id: ``,
			type: `Requirement`,
			range: a,
			name: o,
			fields: [],
			keyword: i.text
		}, c;
		try {
			this.boxHeader(s), c = this.body(s, e ? gy : hy);
		} finally {
			let t = s.name.text !== `` || s.name.quoted, r = e ? `element` : `requirement`;
			if (s.id = t ? this.ids.named(r, s.name.text) : n.ids.statement(r), s.range.end = Math.max(s.range.end, this.last.end), t) {
				this.recordNames(r, [s.name]);
				let t = {
					ast: s.id,
					range: s.range,
					nameRange: s.name.range
				}, n = {
					...c?.fields,
					...sv(s.name, c)
				};
				if (e) this.db.addElement(s.name.text, t, {
					...by(),
					...n
				});
				else {
					let e = uv[i.kind];
					this.db.addRequirement(s.name.text, e, t, {
						...yy(),
						...n
					});
				}
				this.classes(s);
			}
			n.statement(r, s.range), this.children.push(s);
		}
	}
	classes(e) {
		e.classNames && (this.recordNames(`class`, e.classNames), this.db.setClass([{
			name: e.name.text,
			range: e.name.range
		}], e.classNames.map((e) => e.text), {
			ast: e.id,
			range: e.range
		}));
	}
	boxHeader(e) {
		let { c: t } = this;
		try {
			e.name = this.name(), this.in([U.StyleSeparator]) && (this.consume(), e.classNames = this.idList(cy)), this.in([U.StructStart]) || this.fail([U.StyleSeparator, U.StructStart]);
		} catch (e) {
			if (e !== A) throw e;
			if (bt(t, ry), t.kind !== U.StructStart) {
				let e = t.pos;
				for (; wv.includes(t.kind);) t.next();
				if (t.kind !== U.StructStart) throw t.pos = e, A;
			}
		}
	}
	body(e, { own: t, other: n, otherHint: r }) {
		let { c: i } = this, a = this.consume().range, o = {
			nodes: e.fields,
			fields: {},
			seen: /* @__PURE__ */ new Set(),
			markdown: [],
			range: {
				start: a.start,
				end: a.end
			}
		};
		e.bodyRange = o.range;
		let s = () => (o.range.end = this.last.end, o);
		for (this.statement(() => {
			i.kind === U.StructStop && (this.hint = oy, this.fail(wv)), this.newline(oy);
		}, iy);;) {
			let c = i.kind;
			if (this.test(t), this.test(U.StructStop), wv.includes(c) || c === U.StyleEnd) i.next();
			else if (c === U.AccDescrOpen && i.peek() === U.AccDescrClose) this.skipSoft(!0);
			else {
				if (c === U.StructStop) return this.consume(), s();
				if (ey[c] === 1) return this.exhausted || this.unclosedBody(a, e), s();
				this.statement(() => {
					n.includes(c) && (this.hint = r, this.fail(t)), t.includes(c) || this.fail([...t, U.StructStop]);
					let e = this.consume();
					this.take([U.ColonSep]), this.record(o, e, this.value(e)), this.newline("each field ends its line: write one `key: value` per line");
				}, iy);
			}
		}
	}
	unclosedBody(e, t) {
		let n = t.fields[t.fields.length - 1]?.value.trimEnd().endsWith(`}`) ? " (a `}` after a value on its line is part of the value)" : ``, r = t.type === `Requirement` ? `requirement` : `element`;
		this.st.diagnostics.error(`UNCLOSED_BLOCK`, `Unclosed ${r}: the \`{\` has no closing \`}\`${n}. Add \`}\` on a line of its own after the last field.`, e, { expected: ay.names([U.StructStop]) });
	}
	record(e, t, n) {
		e.nodes.push({
			key: n.key,
			keyRange: t.range,
			value: n.value,
			valueRange: n.range
		}), e.seen.has(n.key) || (e.seen.add(n.key), e.fields[vy[n.key]] = n.value, n.markdown && e.markdown.push(vy[n.key]));
	}
	value(e) {
		if (e.kind === U.Risk) {
			let e = this.take(dv);
			return {
				key: `risk`,
				value: fv[e.kind] ?? ``,
				range: e.range
			};
		}
		if (e.kind === U.VerifyMethod) {
			let e = this.take(pv);
			return {
				key: `verifyMethod`,
				value: mv[e.kind] ?? ``,
				range: e.range
			};
		}
		let t = this.name(ly);
		return {
			key: _y[e.kind] ?? `text`,
			value: t.text,
			range: t.range,
			markdown: ov(t)
		};
	}
	nameStatement() {
		let { c: e } = this, t = e.start, n = this.name();
		if (/^direction\b/i.test(n.text) && !n.quoted && (this.hint = "a direction is `direction TB`, `direction BT`, `direction LR` or `direction RL`"), this.in([U.StyleSeparator])) {
			this.hint = "write a class for a box as `name:::class`", this.consume();
			let e = this.idList(cy), r = {
				start: t,
				end: this.last.end
			}, i = this.st.ids.statement(`class`);
			this.recordNames(`name`, [n]), this.recordNames(`class`, e), this.db.setClass([{
				name: n.text,
				range: n.range
			}], e.map((e) => e.text), {
				ast: i,
				range: r
			}), this.simple({
				type: `Class`,
				kind: `class`,
				range: r,
				targets: [n],
				classNames: e,
				id: i
			});
			return;
		}
		this.hint ??= "write a relation as `a - satisfies -> b` or `b <- satisfies - a`", this.in([U.Line, U.EndArrowL]) || this.fail([
			U.Line,
			U.EndArrowL,
			U.StyleSeparator
		]);
		let r = this.consume().kind === U.EndArrowL, i = this.take(hv);
		this.take([r ? U.Line : U.EndArrowR]);
		let a = this.name(), [o, s] = r ? [a, n] : [n, a], c = gv[i.kind], l = {
			start: t,
			end: a.range.end
		}, u = this.ids.relation(o.text, s.text);
		this.recordNames(`name`, [n, a]), this.db.addRelationship(c, o.text, s.text, {
			ast: u,
			range: l
		}), this.st.statement(`relation`, l), this.children.push({
			id: u,
			type: `Relation`,
			range: l,
			kind: c,
			src: o,
			dst: s
		});
	}
	accessible(e) {
		let { c: t } = this, n = e === U.AccTitle, r = this.consume(), i = this.consume();
		if (i.kind !== (n ? U.AccTitleValue : U.AccDescrValue) && (t.pos = i.j, this.fail([n ? U.AccTitleValue : U.AccDescrValue])), i.range.start === i.range.end && i.range.end >= this.src.length) throw this.st.diagnostics.error(`UNEXPECTED`, `The accessible ${n ? `title` : `description`} is missing: write it after \`${n ? `accTitle` : `accDescr`}:\`.`, r.range), this.exhausted = !0, A;
		let a = i.text.trim();
		n ? this.db.setAccTitle(a) : this.db.setAccDescr(a);
		let o = {
			start: r.range.start,
			end: Sy(this.src, i.range).end
		};
		n ? this.simple({
			type: `AccTitle`,
			kind: `accTitle`,
			range: o
		}) : this.simple({
			type: `AccDescr`,
			kind: `accDescr`,
			range: o
		});
	}
	accDescrBlock() {
		let { c: e } = this, t = this.consume().range, n;
		if (e.kind === U.AccDescrMultilineValue && (n = this.consume()), e.kind !== U.AccDescrClose) throw this.st.diagnostics.error(`UNCLOSED_DESCRIPTION`, "Unclosed description: the `accDescr {` has no closing `}`. Add `}` after the description.", {
			start: t.start,
			end: Math.min(t.end, t.start + 10)
		}), this.exhausted = !0, A;
		let r = this.consume().range, i = {
			start: t.start,
			end: r.end
		};
		n ? (this.db.setAccDescr(n.text.trim()), this.simple({
			type: `AccDescr`,
			kind: `accDescr`,
			range: i
		})) : this.st.statement(`accDescr`, i);
	}
	direction() {
		let { c: e, st: t } = this, n = this.consume();
		if (this.db.setDirection(vv[n.kind]), this.simple({
			type: `Direction`,
			kind: `direction`,
			range: n.range
		}), this.atLineEnd()) return;
		let r = e.range, i = r;
		for (; !this.atLineEnd();) i = e.range, e.next();
		let a = this.src.slice(r.start, i.end).replace(/\s+/g, ` `), o = a.length > 24 ? `${a.slice(0, 24)}…` : a;
		t.diagnostics.error(`UNEXPECTED`, `Unexpected \`${o}\` after \`${n.text.replace(/\s+/g, ` `)}\`; a direction statement ends its line: move what follows to a line of its own.`, {
			start: r.start,
			end: i.end
		}, { expected: ay.names(wv) });
	}
	style() {
		let e = this.take(Cv).text;
		for (; this.in(Cv);) e += this.consume().text;
		return e;
	}
	styles() {
		let e = [this.style()];
		for (; this.in([U.Comma]);) this.consume(), e.push(this.style());
		return e;
	}
	styleStatement(e) {
		let { c: t } = this, n = e === U.Style;
		this.hint = n ? "write it as `style <names> <styles>`, e.g. `style req fill:#f9f,stroke:#333`" : "write it as `classDef <names> <styles>`, e.g. `classDef hot fill:#f96`";
		let r = t.start;
		this.consume();
		let i = this.idList(n ? sy : cy), a = this.styles(), o = {
			start: r,
			end: this.last.end
		};
		if (this.recordNames(n ? `name` : `classDef`, i), n) {
			let e = this.st.ids.statement(`style`);
			this.db.setCssStyle(xy(i), a, {
				ast: e,
				range: o
			}), this.simple({
				type: `Style`,
				kind: `style`,
				range: o,
				targets: i,
				id: e
			});
			return;
		}
		let s = this.ids.named(`classDef`, i[0]?.text ?? ``);
		this.db.defineClass(i.map((e) => e.text), a, {
			ast: s,
			range: o
		}), this.simple({
			type: `ClassDef`,
			kind: `classDef`,
			range: o,
			classNames: i,
			id: s
		});
	}
	classStatement() {
		let { c: e } = this;
		this.hint = "write it as `class <names> <class names>`, e.g. `class req1,req2 hot`";
		let t = e.start;
		this.consume();
		let n = this.idList(), r = this.idList(cy), i = {
			start: t,
			end: this.last.end
		}, a = this.st.ids.statement(`class`);
		this.recordNames(`name`, n), this.recordNames(`class`, r), this.db.setClass(xy(n), r.map((e) => e.text), {
			ast: a,
			range: i
		}), this.simple({
			type: `Class`,
			kind: `class`,
			range: i,
			targets: n,
			classNames: r,
			id: a
		});
	}
};
const hy = {
	own: yv,
	other: bv,
	otherHint: "a requirement takes the fields `id`, `text`, `risk` and `verifymethod`"
}, gy = {
	own: bv,
	other: yv,
	otherHint: "an element takes the fields `type` and `docref`"
}, _y = {
	[U.Id]: `id`,
	[U.Text]: `text`,
	[U.Type]: `type`,
	[U.DocRef]: `docRef`
}, vy = {
	id: `requirementId`,
	text: `text`,
	risk: `risk`,
	verifyMethod: `verifyMethod`,
	type: `type`,
	docRef: `docRef`
}, yy = () => ({
	requirementId: ``,
	text: ``,
	risk: ``,
	verifyMethod: ``
}), by = () => ({
	type: ``,
	docRef: ``
}), xy = (e) => e.map((e) => ({
	name: e.text,
	range: e.range
}));
function Sy(e, t) {
	let n = t.end;
	for (; n > t.start && /\s/.test(e[n - 1] ?? ``);) n--;
	return {
		start: t.start,
		end: n
	};
}
function Cy(e, t, n, r, i, a) {
	let { x: o, y: s, ux: c, uy: l } = n, u = -l, d = c;
	if (t === `contains`) {
		let { cx: t, r: n } = on.circle, f = o + c * t, p = s + l * t, m = e.path().moveTo(f - c * n, p - l * n).lineTo(f + c * n, p + l * n).moveTo(f - u * n, p - d * n).lineTo(f + u * n, p + d * n).done();
		e.open(`g`, {
			class: `marker requirement_contains`,
			"data-id": a
		}), e.leaf(`circle`, {
			cx: f,
			cy: p,
			r: n,
			fill: `none`,
			stroke: r,
			"stroke-width": i.stroke
		}), e.leaf(`path`, {
			d: m,
			fill: `none`,
			stroke: r,
			"stroke-width": i.stroke
		}), e.close();
		return;
	}
	let f = i.arrowScale, p = o + c * on.chevron.length * f, m = s + l * on.chevron.length * f, h = u * on.chevron.width * f / 2, g = d * on.chevron.width * f / 2, _ = e.path().moveTo(p + h, m + g).lineTo(o, s).moveTo(o, s).lineTo(p - h, m - g).done();
	e.leaf(`path`, {
		class: `marker requirement_arrow`,
		"data-id": a,
		d: _,
		fill: `none`,
		stroke: r,
		"stroke-width": i.stroke * f
	});
}
const wy = on.dash.join(`,`);
function Ty(e, t) {
	let { theme: n } = e, r = yn(e.config), i = t.relations.length > 0;
	return {
		font: n.font(),
		fontSize: n.length(`fontSize`),
		box: {
			fill: n.color(`requirementBackground`),
			stroke: n.outline(`requirementBorderColor`),
			strokeWidth: n.length(`requirementBorderSize`),
			text: n.color(`requirementTextColor`),
			shadow: n.value(`dropShadow`) === `none` ? void 0 : n.filter(`dropShadow`),
			lift: n.gradient() ? on.dividerLift : 0,
			authoredFill: r.has(`requirementBackground`),
			authoredStroke: r.has(`requirementBorderColor`)
		},
		line: i ? {
			stroke: n.color(`relationColor`),
			strokeWidth: n.length(`relationStrokeWidth`)
		} : void 0,
		label: i ? {
			fill: n.color(`relationLabelBackground`),
			text: n.color(`relationLabelColor`)
		} : void 0,
		title: t.title ? n.color(`textColor`) : void 0,
		slotOf: pt(n)
	};
}
function Ey(e, t, n, r) {
	let i = t.requirement ?? si(e, n), a = {
		w: r,
		layout: t,
		p: i,
		ctx: n,
		paint: Ty(n, i)
	}, o = i.title && Ct(i.title, t.width, on.titleMargin);
	e2(a, e, wt(t, o, on.viewBoxPadding)), r.open(`g`, {
		class: `edgePaths`,
		fill: `none`
	});
	for (let e of i.relations) t2(a, e);
	r.close(), r.open(`g`, { class: `edgeLabels` });
	for (let e of i.relations) n2(a, e);
	r.close(), r.open(`g`, {
		class: `nodes`,
		fill: a.paint.box.text
	});
	for (let e of i.boxes) r2(a, e);
	r.close(), o && r.label(o.label, o.x, o.y, {
		class: `requirementDiagramTitleText`,
		fill: a.paint.title
	}), r.close();
}
function e2({ w: e, ctx: t, paint: n }, r, i) {
	dt(e, t, {
		name: `requirement requirementDiagram`,
		viewBox: i,
		maxWidth: t.config.requirement?.useMaxWidth !== !1,
		title: r.accTitle,
		desc: r.accDescr,
		attrs: {
			"font-family": n.font,
			"font-size": n.fontSize
		}
	});
}
function t2({ w: e, layout: t, p: n, paint: r }, i) {
	let a = t.edges.get(i.id);
	if (!a || a.points.length < 2) return;
	let o = r.line, s = a.curve ?? (i.source === i.target ? `rounded` : n.curve), c = gt(e, a.points, s, 0, 0, a.radius);
	e.outline(`edge`, `path`, {
		class: `edge-thickness-normal edge-pattern-` + (i.dashed ? `dashed` : `solid`) + ` relationshipLine`,
		"data-id": i.dataId,
		"data-ast": i.id,
		d: c.d,
		stroke: o.stroke,
		"stroke-width": o.strokeWidth,
		"stroke-dasharray": i.dashed ? wy : void 0
	});
	let l = i.markerAt === `source` ? {
		x: c.sx,
		y: c.sy,
		ux: -c.sdx,
		uy: -c.sdy
	} : {
		x: c.ex,
		y: c.ey,
		ux: -c.edx,
		uy: -c.edy
	};
	n.markers && Cy(e, i.marker, l, o.stroke, n.markers, i.dataId);
}
function n2({ w: e, layout: t, ctx: n, paint: r }, i) {
	let a = t.edges.get(i.id)?.label;
	if (!a || i.label.width === 0) return;
	let o = r.label;
	Te(e, i.label, a, i.dataId, {
		fill: o.fill,
		stroke: r.line.stroke,
		text: { fill: o.text },
		patch: (n.units ?? oe).builder.labelPatch
	});
}
function r2({ w: e, layout: t, ctx: n, paint: r }, i) {
	let a = t.nodes.get(i.id);
	if (!a) return;
	let o = r.slotOf(i.slot), s = r.box, c = i.style.shape;
	e.open(`g`, {
		class: `node` + xe(i.classes),
		"data-id": i.box.name,
		"data-ast": i.id,
		"data-color-id": o?.id,
		transform: w(a.x, a.y)
	});
	let l = it(i, a), u = -i.width / 2, d = -i.height / 2, f = function(e, t, n) {
		return {
			fill: e.authoredFill ? e.fill : t?.fill ?? e.fill,
			stroke: e.authoredStroke ? e.stroke : t?.stroke ?? e.stroke,
			"stroke-width": e.strokeWidth,
			...n
		};
	}(s, o, c);
	e.outline(`node`, `rect`, {
		class: `basic label-container outer-path`,
		x: u - l.dx,
		y: d - l.dy,
		width: l.width,
		height: l.height,
		filter: s.shadow,
		...f
	});
	let p = {
		fill: c.fill ? n.theme.ink(c.fill) : void 0,
		...i.style.text
	};
	for (let t of i.lines) {
		let n = t.align === `start` ? {
			...t.label,
			left: !0
		} : t.label;
		e.label(n, u + t.x + t.label.width / 2, d + t.y + t.label.height / 2, {
			class: `label ${t.part}`,
			...p
		});
	}
	if (i.divider !== void 0) {
		let t = f.stroke === s.stroke ? s.lift : 0;
		i2(e, i, f, {
			left: u - l.dx,
			top: d,
			width: l.width
		}, t);
	}
	e.close();
}
function i2(e, t, n, { left: r, top: i, width: a }, o) {
	let s = i + t.divider, c = e.path().moveTo(r, s).lineTo(r + a, s - o).done();
	e.open(`g`, { class: `divider` }), e.outline(`divider`, `path`, {
		d: c,
		fill: `none`,
		stroke: n.stroke,
		"stroke-width": n[`stroke-width`],
		"stroke-dasharray": n[`stroke-dasharray`],
		"stroke-opacity": n[`stroke-opacity`],
		opacity: n.opacity
	}), e.close();
}
const a2 = {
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
	}(`requirementBackground rqb color - requirementBorderColor rqc color - requirementBorderSize rqs length - requirementTextColor rqt color - relationLabelBackground rqlb color - relationColor rqrc color - relationLabelColor rqlc color - requirementEdgeLabelBackground rqeb color - requirementEdgeLabelColor rqec color - relationStrokeWidth rqw length - relationArrowScale rqas length -`),
	rules: { light: {
		requirementBackground: `mainBkg`,
		requirementBorderColor: `nodeBorder`,
		requirementBorderSize: `strokeWidth`,
		requirementTextColor: `inline(nodeTextColor, textColor)`,
		requirementEdgeLabelBackground: `inline(linkLabelBkg, edgeLabelBackground)`,
		relationLabelBackground: `requirementEdgeLabelBackground`,
		requirementEdgeLabelColor: `contrast(relationLabelBackground, textColor, contrast(relationLabelBackground, #000000, #ffffff))`,
		relationLabelColor: `requirementEdgeLabelColor`,
		relationColor: `canvasLineColor`,
		relationStrokeWidth: `strokeWidth`,
		relationArrowScale: `1`
	} },
	families: {
		classic: { tokens: {
			requirementBorderSize: 1.3,
			relationStrokeWidth: 1,
			relationArrowScale: 1
		} },
		redux: { tokens: { relationArrowScale: .8 } },
		indigo: { fallback: `redux` },
		neo: { fallback: `redux` }
	}
}, o2 = /^\s*requirement(Diagram)?/, s2 = {
	id: `requirement`,
	formats: [`svg`, `ascii`],
	layoutKind: `graph`,
	detector: (e) => o2.test(e),
	parse: (e, t) => {
		let n = t.limits ?? b(t.config);
		return py(e, {
			preprocessed: t.preprocessed,
			maxEdges: n.maxEdges,
			maxNodes: n.maxNodes
		});
	},
	labels: function(e) {
		let t = [], n = (e) => {
			t.push(e.kind, e.name[0], ...e.body.map(([, e]) => e));
		};
		for (let t of e.requirements) n(gr({
			is: `requirement`,
			box: t
		}));
		for (let t of e.elements) n(gr({
			is: `element`,
			box: t
		}));
		for (let n of e.relations) n.from !== void 0 && n.to !== void 0 && t.push(_n(n.kind));
		return e.title?.trim() && t.push(e.title.trim()), t;
	},
	layout: (e, t) => fr(e, t),
	render: (e, t, n, r) => Ey(e, t, n, r),
	configDefaults: c0,
	theme: a2
};
var c2 = e({
	default: () => s2,
	requirement: () => s2
});
const G = {
	SD: 16,
	Num: 17,
	ConfigStart: 18,
	ConfigContent: 19,
	ConfigEnd: 20,
	Actor: 21,
	Invalid: 22,
	Box: 23,
	Participant: 24,
	ParticipantActor: 25,
	Create: 26,
	Destroy: 27,
	As: 28,
	Loop: 29,
	Rect: 30,
	Opt: 31,
	Alt: 32,
	Else: 33,
	Par: 34,
	ParOver: 35,
	And: 36,
	Critical: 37,
	Option: 38,
	Break: 39,
	RestOfLine: 40,
	End: 41,
	LeftOf: 42,
	RightOf: 43,
	Links: 44,
	Link: 45,
	Properties: 46,
	Details: 47,
	Over: 48,
	Note: 49,
	Activate: 50,
	Deactivate: 51,
	Title: 52,
	LegacyTitle: 53,
	AccTitle: 54,
	AccTitleValue: 55,
	AccDescr: 56,
	AccDescrValue: 57,
	AccDescrMultiline: 58,
	AccDescrMultilineValue: 59,
	AccDescrMultilineEnd: 60,
	Autonumber: 61,
	Off: 62,
	Comma: 63,
	Semi: 64,
	SolidArrow: 65,
	BidirectionalSolidArrow: 66,
	DottedArrow: 67,
	BidirectionalDottedArrow: 68,
	SolidOpenArrow: 69,
	DottedOpenArrow: 70,
	SolidCross: 71,
	DottedCross: 72,
	SolidPoint: 73,
	DottedPoint: 74,
	SolidArrowTopDotted: 75,
	SolidArrowBottomDotted: 76,
	StickArrowTopDotted: 77,
	StickArrowBottomDotted: 78,
	SolidArrowTopReverseDotted: 79,
	SolidArrowBottomReverseDotted: 80,
	StickArrowTopReverseDotted: 81,
	StickArrowBottomReverseDotted: 82,
	SolidArrowTop: 83,
	SolidArrowBottom: 84,
	StickArrowTop: 85,
	StickArrowBottom: 86,
	SolidArrowTopReverse: 87,
	SolidArrowBottomReverse: 88,
	StickArrowTopReverse: 89,
	StickArrowBottomReverse: 90,
	Txt: 91,
	Plus: 92,
	Minus: 93,
	Parens: 94,
	AliasEnd: 95,
	Eof: 96
};
G.SD, G.Num, G.ConfigStart, G.ConfigContent, G.ConfigEnd, G.Actor, G.Invalid, G.Box, G.Participant, G.ParticipantActor, G.Create, G.Destroy, G.As, G.Loop, G.Rect, G.Opt, G.Alt, G.Else, G.Par, G.ParOver, G.And, G.Critical, G.Option, G.Break, G.RestOfLine, G.End, G.LeftOf, G.RightOf, G.Links, G.Link, G.Properties, G.Details, G.Over, G.Note, G.Activate, G.Deactivate, G.Title, G.LegacyTitle, G.AccTitle, G.AccTitleValue, G.AccDescr, G.AccDescrValue, G.AccDescrMultilineValue, G.Autonumber, G.Off, G.Comma, G.Semi, G.SolidArrow, G.BidirectionalSolidArrow, G.DottedArrow, G.BidirectionalDottedArrow, G.SolidOpenArrow, G.DottedOpenArrow, G.SolidCross, G.DottedCross, G.SolidPoint, G.DottedPoint, G.SolidArrowTopDotted, G.SolidArrowBottomDotted, G.StickArrowTopDotted, G.StickArrowBottomDotted, G.SolidArrowTopReverseDotted, G.SolidArrowBottomReverseDotted, G.StickArrowTopReverseDotted, G.StickArrowBottomReverseDotted, G.SolidArrowTop, G.SolidArrowBottom, G.StickArrowTop, G.StickArrowBottom, G.SolidArrowTopReverse, G.SolidArrowBottomReverse, G.StickArrowTopReverse, G.StickArrowBottomReverse, G.Txt, G.Plus, G.Minus, G.Parens, G.AliasEnd, G.Eof, O.Newline, O.Error;
const K = {
	INITIAL: 0,
	ID: 1,
	ALIAS: 2,
	LINE: 3,
	CONFIG: 4,
	acc_title: 5,
	acc_descr: 6,
	acc_descr_multiline: 7,
	ARROW_END: 8
}, l2 = [
	`INITIAL`,
	`ID`,
	`ALIAS`,
	`LINE`,
	`CONFIG`,
	`acc_title`,
	`acc_descr`,
	`acc_descr_multiline`,
	`ARROW_END`
], u2 = {
	Word: 0,
	Menu: 1
}, q = (e, t, n = -1, r = u2.Word) => ({
	word: e,
	kind: t,
	begin: n,
	boundary: r
}), d2 = [
	q(`box`, G.Box, K.LINE),
	q(`participant`, G.Participant, K.ID),
	q(`actor`, G.ParticipantActor, K.ID),
	q(`create`, G.Create),
	q(`destroy`, G.Destroy, K.ID),
	q(`loop`, G.Loop, K.LINE),
	q(`rect`, G.Rect, K.LINE),
	q(`opt`, G.Opt, K.LINE),
	q(`alt`, G.Alt, K.LINE),
	q(`else`, G.Else, K.LINE),
	q(`par`, G.Par, K.LINE),
	q(`par_over`, G.ParOver, K.LINE),
	q(`and`, G.And, K.LINE),
	q(`critical`, G.Critical, K.LINE),
	q(`option`, G.Option, K.LINE),
	q(`break`, G.Break, K.LINE),
	q(`end`, G.End),
	q(`left of`, G.LeftOf),
	q(`right of`, G.RightOf),
	q(`links`, G.Links, -1, u2.Menu),
	q(`link`, G.Link, -1, u2.Menu),
	q(`properties`, G.Properties, -1, u2.Menu),
	q(`details`, G.Details, -1, u2.Menu),
	q(`over`, G.Over),
	q(`note`, G.Note),
	q(`activate`, G.Activate, K.ID),
	q(`deactivate`, G.Deactivate, K.ID)
], f2 = [
	q(`sequencediagram`, G.SD),
	q(`autonumber`, G.Autonumber),
	q(`off`, G.Off)
], p2 = [
	[`->>`, G.SolidArrow],
	[`<<->>`, G.BidirectionalSolidArrow],
	[`-->>`, G.DottedArrow],
	[`<<-->>`, G.BidirectionalDottedArrow],
	[`->`, G.SolidOpenArrow],
	[`-->`, G.DottedOpenArrow],
	[`-x`, G.SolidCross],
	[`--x`, G.DottedCross],
	[`-)`, G.SolidPoint],
	[`--)`, G.DottedPoint],
	[`--|\\`, G.SolidArrowTopDotted],
	[`--|/`, G.SolidArrowBottomDotted],
	[`--\\\\`, G.StickArrowTopDotted],
	[`--//`, G.StickArrowBottomDotted],
	[`/|--`, G.SolidArrowTopReverseDotted],
	[`\\|--`, G.SolidArrowBottomReverseDotted],
	[`//--`, G.StickArrowTopReverseDotted],
	[`\\\\--`, G.StickArrowBottomReverseDotted],
	[`-|\\`, G.SolidArrowTop],
	[`-|/`, G.SolidArrowBottom],
	[`-\\\\`, G.StickArrowTop],
	[`-//`, G.StickArrowBottom],
	[`/|-`, G.SolidArrowTopReverse],
	[`\\|-`, G.SolidArrowBottomReverse],
	[`//-`, G.StickArrowTopReverse],
	[`\\\\-`, G.StickArrowBottomReverse]
], m2 = (e) => e === 45 || e === 60 || e === 47 || e === 92, h2 = (e) => e === 47 || e === 92 || e === 40 || e === 41 || g2(e), g2 = (e) => e === 43 || e === 60 || e === 45 || e === 62 || e === 58 || e === 10 || e === 44 || e === 59, _2 = (e) => e === 60 || e === 62 || e === 58 || e === 10 || e === 44 || e === 59 || e === 64, v2 = (e) => e === 35 || e === 10 || e === 59, y2 = (e) => Number.isNaN(e) || m(e) || e === 47 || e === 92 || e === 43 || e === 40 || e === 41 || e === 60 || e === 62 || e === 58 || e === 44 || e === 59 || e === 45, b2 = (e) => e !== 10 && m(e), x2 = {
	charsPerToken: 4,
	crlf: `keep`,
	dropSpace: !1
};
function S2(e, t, n, r) {
	return new C2(e, t, n, x2).run(r, l2);
}
var C2 = class extends u0 {
	step(e) {
		this.rule(e) || (this.emit(O.Error, this.p, e === 10 ? this.p : Se(this.text, this.p)), this.stack.length = 0, this.state = K.INITIAL);
	}
	endKind() {
		switch (this.state) {
			case K.INITIAL: return G.Eof;
			case K.ALIAS: return G.AliasEnd;
			case K.LINE: return G.RestOfLine;
			case K.acc_title: return G.AccTitleValue;
			case K.acc_descr: return G.AccDescrValue;
			case K.acc_descr_multiline: return G.AccDescrMultilineValue;
			default: return -1;
		}
	}
	emit(e, t, n, r = n) {
		return super.emit(e, t, n, r), !0;
	}
	trimmed(e, t, n) {
		let r = t, i = n;
		for (; r < i && m(this.text.charCodeAt(r));) r++;
		for (; i > r && m(this.text.charCodeAt(i - 1));) i--;
		return this.emit(e, r, i, n);
	}
	lineRun(e) {
		let t = e;
		for (; t < this.n && !v2(this.text.charCodeAt(t));) t++;
		return t;
	}
	asAt(e) {
		return this.literal(`as`, e) && m(this.text.charCodeAt(e + 2));
	}
	rule(e) {
		switch (this.state) {
			case K.INITIAL: return this.initial(e);
			case K.ID: return this.id(e);
			case K.ALIAS: return this.alias(e);
			case K.LINE: return this.line(e);
			case K.CONFIG: return this.config(e);
			case K.acc_title:
			case K.acc_descr: return this.accValue();
			case K.ARROW_END: return this.arrowEnd(e);
			default: return this.accDescrMultiline(e);
		}
	}
	initial(e) {
		let { text: t, p: n } = this;
		if (e === 10) {
			let e = n + 1;
			for (; t.charCodeAt(e) === 10;) e++;
			return this.emit(O.Newline, n, e);
		}
		return m(e) ? (this.p = this.spaces(n), !0) : e === 35 || e === 37 && t.charCodeAt(n + 1) !== 123 || e !== 125 && t.charCodeAt(n + 1) === 37 && t.charCodeAt(n + 2) === 37 ? this.emit(O.Comment, n, this.lineEnd(n)) : this.num(e) || this.keyword(d2) || this.titles(e) || this.acc(e) || this.keyword(f2) ? !0 : e === 44 ? this.emit(G.Comma, n, n + 1) : e === 59 ? this.emit(G.Semi, n, n + 1) : this.actor(e) || m2(e) && this.arrow() ? !0 : e === 58 ? this.emit(G.Txt, n, this.lineRun(n + 1)) : e === 43 ? this.emit(G.Plus, n, n + 1) : e === 45 ? this.emit(G.Minus, n, n + 1) : e === 40 && t.charCodeAt(n + 1) === 41 ? this.emit(G.Parens, n, n + 2) : this.emit(G.Invalid, n, n + 1);
	}
	num(e) {
		let { text: t, p: n } = this, r = n;
		for (; f(t.charCodeAt(r));) r++;
		if (r === n && e !== 46) return !1;
		if (t.charCodeAt(r) === 46 && f(t.charCodeAt(r + 1))) r += 2, f(t.charCodeAt(r)) && r++;
		else if (r === n) return !1;
		let i = t.charCodeAt(r);
		return i !== 32 && i !== 10 ? !1 : this.emit(G.Num, n, r);
	}
	keyword(e) {
		let { text: t, p: n } = this, r = ut(t.charCodeAt(n));
		for (let i of e) {
			if (i.word.charCodeAt(0) !== r || !this.literal(i.word, n)) continue;
			let e = n + i.word.length;
			if (i.boundary === u2.Word) {
				if (h(t.charCodeAt(e))) continue;
			} else {
				let n = e;
				for (; t.charCodeAt(n) === 32 || t.charCodeAt(n) === 9;) n++;
				if (n === e || y2(t.charCodeAt(n))) continue;
			}
			return this.emit(i.kind, n, e), i.begin !== -1 && this.pushState(i.begin), !0;
		}
		return !1;
	}
	titles(e) {
		if (ut(e) !== 116 || !this.literal(`title`, this.p)) return !1;
		let t = this.p + 5, n = +(this.text.charCodeAt(t) === 58);
		if (!m(this.text.charCodeAt(t + n))) return !1;
		let r = t + n + (this.raw.charCodeAt(t + n) === 13 ? 2 : 1), i = this.lineRun(r);
		return i !== r && this.emit(n ? G.LegacyTitle : G.Title, this.p, i);
	}
	acc(e) {
		let { text: t, p: n } = this;
		if (ut(e) !== 97) return !1;
		let r = this.literal(`acctitle`, n);
		if (!r && !this.literal(`accdescr`, n)) return !1;
		let i = this.spaces(n + 8), a = t.charCodeAt(i);
		return a === 58 ? (this.emit(r ? G.AccTitle : G.AccDescr, n, this.spaces(i + 1)), this.pushState(r ? K.acc_title : K.acc_descr), !0) : r || a !== 123 ? !1 : (this.emit(G.AccDescrMultiline, n, i + 1, this.spaces(i + 1)), this.pushState(K.acc_descr_multiline), !0);
	}
	actor(e) {
		let { text: t, p: n } = this;
		if (h2(e)) return !1;
		let r = n + 1;
		for (; r < this.n && !h2(t.charCodeAt(r));) r++;
		for (; !this.arrowPrefix(r);) {
			let e = r;
			for (; t.charCodeAt(e) === 45;) e++;
			if (e >= this.n || g2(t.charCodeAt(e))) break;
			for (; e < this.n && !g2(t.charCodeAt(e));) e++;
			r = e;
		}
		return this.trimmed(G.Actor, n, r);
	}
	arrowPrefix(e) {
		let t = this.text, n = t.charCodeAt(e), r = t.charCodeAt(e + 1);
		if (n === 45) {
			if (ut(r) === 120 || r === 41 || r === 92 || r === 47 || r === 45) return !0;
			let n = t.charCodeAt(e + 2);
			return r === 124 && (n === 92 || n === 47);
		}
		return n === 47 || n === 92 ? (r === 124 || r === n) && t.charCodeAt(e + 2) === 45 : n === 40 && r === 41;
	}
	arrow() {
		for (let [e, t] of p2) if (this.literal(e, this.p)) return this.emit(t, this.p, this.p + e.length), this.pushState(K.ARROW_END), !0;
		return !1;
	}
	arrowEnd(e) {
		return b2(e) ? (this.p = this.spaces(this.p), !0) : (this.popState(), e === 45 ? this.emit(G.Minus, this.p, this.p + 1) : e !== 43 || this.emit(G.Plus, this.p, this.p + 1));
	}
	id(e) {
		let { text: t, p: n } = this;
		if (b2(e)) {
			let e = n + 1;
			for (; b2(t.charCodeAt(e));) e++;
			return this.p = e, !0;
		}
		if (e === 35) return this.emit(O.Comment, n, this.lineEnd(n));
		if (e === 64 && t.charCodeAt(n + 1) === 123) return this.emit(G.ConfigStart, n, n + 2), this.pushState(K.CONFIG), !0;
		let r = n;
		for (; r < this.n && !_2(t.charCodeAt(r)) && !m(t.charCodeAt(r));) r++;
		if (r > n) {
			let e = this.spaces(r);
			if (t.charCodeAt(e) === 64 && t.charCodeAt(e + 1) === 123) return this.emit(G.Actor, n, r);
			if (e > r && this.asAt(e)) return this.emit(G.Actor, n, r), this.pushState(K.ALIAS), !0;
		}
		return this.idRun(e, r);
	}
	idRun(e, t) {
		let { text: n, p: r } = this, i = t;
		for (; i < this.n && !_2(n.charCodeAt(i));) i++;
		let a = n.charCodeAt(i);
		if (i > r) {
			let e = a === 10 || a === 59 || i >= this.n ? i : -1;
			for (let t = i - 1; e === -1 && t > r; t--) n.charCodeAt(t) === 35 && (e = t);
			if (e !== -1) return this.trimmed(G.Actor, r, e), this.popState(), !0;
		}
		return a === 60 ? (this.emit(G.Invalid, r, this.lineEnd(i)), this.popState(), !0) : e !== 10 && (this.trimmed(G.Invalid, r, this.lineEnd(r)), this.popState(), !0);
	}
	alias(e) {
		let { p: t } = this;
		if (b2(e)) {
			let e = t + 1;
			for (; b2(this.text.charCodeAt(e));) e++;
			return this.p = e, !0;
		}
		return e === 35 ? this.emit(O.Comment, t, this.lineEnd(t)) : (this.popState(), this.popState(), this.literal(`as`, t) && !h(this.text.charCodeAt(t + 2)) ? (this.emit(G.As, t, t + 2), this.pushState(K.LINE), !0) : this.emit(G.AliasEnd, t, t));
	}
	line(e) {
		let { p: t } = this;
		if (b2(e)) {
			let e = t + 1;
			for (; b2(this.text.charCodeAt(e));) e++;
			return this.p = e, !0;
		}
		return e === 35 ? this.emit(O.Comment, t, this.lineEnd(t)) : (this.popState(), this.emit(G.RestOfLine, t, this.lineRun(t)));
	}
	config(e) {
		let { text: t, p: n } = this;
		if (e !== 125) {
			let e = t.indexOf(`}`, n);
			return this.emit(G.ConfigContent, n, e === -1 ? this.n : e);
		}
		this.emit(G.ConfigEnd, n, n + 1), this.popState();
		let r = this.spaces(n + 1);
		return r > n + 1 && this.asAt(r) ? this.pushState(K.ALIAS) : this.popState(), !0;
	}
	accValue() {
		let e = this.state === K.acc_title ? G.AccTitleValue : G.AccDescrValue;
		return this.popState(), this.emit(e, this.p, this.lineEnd(this.p));
	}
	accDescrMultiline(e) {
		let { text: t, p: n } = this;
		if (e === 125) return this.popState(), this.emit(G.AccDescrMultilineEnd, n, n + 1);
		let r = t.indexOf(`}`, n);
		return this.emit(G.AccDescrMultilineValue, n, r === -1 ? this.n : r);
	}
};
const w2 = {
	[G.SolidOpenArrow]: `solid_open`,
	[G.DottedOpenArrow]: `dotted_open`,
	[G.SolidArrow]: `solid`,
	[G.SolidArrowTop]: `solid_top`,
	[G.SolidArrowBottom]: `solid_bottom`,
	[G.StickArrowTop]: `stick_top`,
	[G.StickArrowBottom]: `stick_bottom`,
	[G.SolidArrowTopDotted]: `solid_top_dotted`,
	[G.SolidArrowBottomDotted]: `solid_bottom_dotted`,
	[G.StickArrowTopDotted]: `stick_top_dotted`,
	[G.StickArrowBottomDotted]: `stick_bottom_dotted`,
	[G.SolidArrowTopReverse]: `solid_arrow_top_reverse`,
	[G.SolidArrowBottomReverse]: `solid_arrow_bottom_reverse`,
	[G.StickArrowTopReverse]: `stick_arrow_top_reverse`,
	[G.StickArrowBottomReverse]: `stick_arrow_bottom_reverse`,
	[G.SolidArrowTopReverseDotted]: `solid_arrow_top_reverse_dotted`,
	[G.SolidArrowBottomReverseDotted]: `solid_arrow_bottom_reverse_dotted`,
	[G.StickArrowTopReverseDotted]: `stick_arrow_top_reverse_dotted`,
	[G.StickArrowBottomReverseDotted]: `stick_arrow_bottom_reverse_dotted`,
	[G.BidirectionalSolidArrow]: `bidirectional_solid`,
	[G.DottedArrow]: `dotted`,
	[G.BidirectionalDottedArrow]: `bidirectional_dotted`,
	[G.SolidCross]: `solid_cross`,
	[G.DottedCross]: `dotted_cross`,
	[G.SolidPoint]: `solid_point`,
	[G.DottedPoint]: `dotted_point`
}, T2 = Object.keys(w2).map(Number), E2 = [
	O.Newline,
	G.Semi,
	G.AliasEnd,
	G.Eof
], e4 = M(...E2), t4 = M(O.EOF, ...E2), n4 = M(...[...me.keys()].filter((e) => me[e] === 1), G.AccDescrMultiline, G.AccDescrMultilineEnd), r4 = [G.Actor], i4 = [G.Actor, G.Link], a4 = [
	G.Participant,
	G.ParticipantActor,
	G.Destroy
], o4 = {
	[G.Loop]: `loop`,
	[G.Alt]: `alt`,
	[G.Opt]: `opt`,
	[G.Par]: `par`,
	[G.ParOver]: `par_over`,
	[G.Critical]: `critical`,
	[G.Break]: `break`
}, s4 = {
	alt: G.Else,
	par: G.And,
	par_over: G.And,
	critical: G.Option
}, c4 = {
	[G.Else]: `else`,
	[G.And]: `and`,
	[G.Option]: `option`
}, l4 = {
	[G.Links]: `Links`,
	[G.Link]: `Link`,
	[G.Properties]: `Properties`,
	[G.Details]: `Details`
}, u4 = [
	G.Actor,
	G.Participant,
	G.ParticipantActor,
	G.Create,
	G.Destroy,
	G.Box,
	G.Autonumber,
	G.Activate,
	G.Deactivate,
	G.Note,
	G.Links,
	G.Link,
	G.Properties,
	G.Details,
	G.Title,
	G.LegacyTitle,
	G.AccTitle,
	G.AccDescr,
	G.AccDescrMultilineValue,
	G.Loop,
	G.Rect,
	G.Opt,
	G.Alt,
	G.Par,
	G.ParOver,
	G.Critical,
	G.Break
], d4 = [
	...u4,
	...E2,
	G.Invalid,
	O.EOF
], f4 = [...d4, G.End], p4 = {
	[G.Else]: [...f4, G.Else],
	[G.And]: [...f4, G.And],
	[G.Option]: [...f4, G.Option]
}, m4 = [
	...a4,
	...E2,
	G.End
], h4 = [G.SD], g4 = [...E2, G.SD], _4 = [...T2, G.Parens], v4 = [
	G.Plus,
	G.Minus,
	G.Parens,
	G.Actor,
	G.Link
], y4 = [
	G.Parens,
	G.Actor,
	G.Link
], b4 = [
	G.As,
	G.ConfigStart,
	...E2
], x4 = [G.As, ...E2], S4 = [
	G.LeftOf,
	G.RightOf,
	G.Over
], C4 = [G.Comma, G.Txt], w4 = [
	G.Num,
	G.Off,
	...E2
], T4 = [G.Num, ...E2], E4 = [G.Txt], e3 = [G.RestOfLine], t3 = [G.RestOfLine], n3 = [G.ConfigContent], r3 = [G.ConfigEnd], i3 = [G.AccTitleValue], a3 = [G.AccDescrValue], o3 = M(...T2, G.Plus, G.Minus, G.Parens, G.Comma, G.Semi), s3 = new D([
	[`a participant id`, [G.Actor, G.Link]],
	["an arrow such as `->>`", T2],
	["an activation sign such as `+`", [G.Plus, G.Minus]],
	["a central connection `()`", [G.Parens]],
	["a message text such as `: Hello`", [G.Txt]],
	["`as`", [G.As]],
	["participant data `@{ … }`", [G.ConfigStart]],
	[`the participant data`, [G.ConfigContent]],
	["`}`", [G.ConfigEnd]],
	["a note position such as `left of`", S4],
	["`,`", [G.Comma]],
	[`a number`, [G.Num]],
	["`off`", [G.Off]],
	["a participant line such as `participant A`", a4],
	["`end`", [G.End]],
	["`else`", [G.Else]],
	["`and`", [G.And]],
	["`option`", [G.Option]],
	["a line break or `;`", [
		O.Newline,
		G.Semi,
		G.AliasEnd
	]],
	["a statement such as `participant` or `loop`", u4.filter((e) => e !== G.Actor)],
	["`sequenceDiagram`", [G.SD]],
	[`text`, [
		G.RestOfLine,
		G.AccTitleValue,
		G.AccDescrValue,
		G.AccDescrMultilineValue
	]],
	[`the end of the text`, [O.EOF, G.Eof]]
]), c3 = {
	[G.Participant]: "write it as `participant <id>` or `participant <id> as <label>`",
	[G.ParticipantActor]: "write it as `actor <id>` or `actor <id> as <label>`",
	[G.Destroy]: "write it as `destroy <id>`",
	[G.Create]: "write it as `create participant <id>` or `create actor <id>`",
	[G.Note]: "write it as `note left of <id>: <text>`, `note right of <id>: <text>` or `note over <id>,<id>: <text>`",
	[G.Activate]: "write it as `activate <id>`",
	[G.Deactivate]: "write it as `deactivate <id>`",
	[G.Autonumber]: "write it as `autonumber`, `autonumber <start>`, `autonumber <start> <step>` or `autonumber off`",
	[G.Actor]: "write a message as `<from><arrow><to>: <text>`, e.g. `Alice->>Bob: Hello`",
	[G.Links]: "write it as `links <id>: {\"label\": \"url\"}`",
	[G.Link]: "write it as `link <id>: <label> @ <url>`",
	[G.Properties]: "write it as `properties <id>: {\"key\": \"value\"}`",
	[G.Details]: "write it as `details <id>: <element id>`"
}, l3 = at(), u3 = {
	[G.Participant]: `participant`,
	[G.ParticipantActor]: `actor`,
	[G.Destroy]: `destroy`
}, d3 = {
	[G.LeftOf]: `left`,
	[G.RightOf]: `right`,
	[G.Over]: `over`
}, f3 = {
	[G.Else]: "`alt`",
	[G.And]: "`par` or `par_over`",
	[G.Option]: "`critical`"
};
var p3 = class {
	sink;
	caps;
	participants = /* @__PURE__ */ new Map();
	boxes = [];
	lists = [[]];
	currentBox;
	lastCreated;
	lastDestroyed;
	gone = /* @__PURE__ */ new Set();
	active = /* @__PURE__ */ new Map();
	messages = 0;
	title;
	accTitle = ``;
	accDescr = ``;
	constructor(e, t) {
		this.sink = e, this.caps = t;
	}
	get list() {
		return this.lists[this.lists.length - 1];
	}
	mention(e, t, n) {
		this.add({
			id: e,
			ast: t,
			range: n
		});
	}
	declare(e) {
		this.add(e);
	}
	create(e) {
		this.participants.has(e.id) && this.sink.error(`SEQUENCE_CREATE_EXISTING`, `\`${e.id}\` already exists, so it cannot be created here: give the created participant another id and use \`as\` for its label.`, e.range), this.lastCreated = {
			id: e.id,
			range: e.range
		}, this.add(e).createAst = e.ast;
	}
	destroy(e, t, n) {
		this.lastDestroyed = {
			id: e,
			range: n
		};
		let r = this.participants.get(e);
		r ? r.destroyAst = t : this.pendingDestroyAst.set(e, t);
	}
	pendingDestroyAst = /* @__PURE__ */ new Map();
	description(e) {
		let t = e.description;
		return e.dataAlias === void 0 || t && t.text !== e.id ? t : t?.wrap === void 0 ? { text: e.dataAlias } : {
			text: e.dataAlias,
			wrap: t.wrap
		};
	}
	boxOf(e, t) {
		let n = this.currentBox, r = n ? this.boxes.indexOf(n) : void 0;
		return e ? (n && e.box !== void 0 && this.boxes[e.box] !== n && this.sink.error(`SEQUENCE_BOX_CONFLICT`, `\`${t.id}\` is already in the box \`${this.boxes[e.box]?.label ?? ``}\`: a participant can be in one box only.`, t.range), e.box ?? r) : r;
	}
	add(e) {
		let { id: t } = e, n = e.dataType ?? e.kind, r = this.description(e), i = this.participants.get(t), a = this.boxOf(i, e);
		if (i && (m3(i, a), r === void 0)) return i;
		n === void 0 && (r = void 0);
		let o = i ?? {
			id: t,
			ast: e.ast,
			label: t,
			kind: `participant`
		};
		if (delete o.links, delete o.properties, i && this.sink.menusReset(t), o.label = r?.text ?? t, o.kind = n ?? `participant`, r?.wrap === void 0 ? delete o.wrap : o.wrap = r.wrap, m3(o, a), !i) {
			let n = this.pendingDestroyAst.get(t);
			n !== void 0 && (o.destroyAst = n), this.participants.set(t, o);
			let { size: r } = this.participants;
			s(this.sink, `maxNodes`, r, this.caps.maxNodes, `participants`, e.range);
		}
		return this.currentBox?.participants.push(t), o;
	}
	menu(e, t) {
		let n = this.participants.get(e);
		t.links && (n.links = {
			...n.links,
			...t.links
		}), t.properties && (n.properties = {
			...n.properties,
			...t.properties
		});
	}
	openBox(e, t) {
		let n = {
			ast: e,
			label: t.text ?? ``,
			participants: []
		};
		t.color !== `transparent` && (n.color = t.color), t.wrap !== void 0 && (n.wrap = t.wrap), this.boxes.push(n), this.currentBox = n;
	}
	closeBox() {
		this.currentBox = void 0;
	}
	message(e, t) {
		let n = this.lastCreated, r = this.lastDestroyed, i;
		if (n) {
			if (this.lastCreated = void 0, e.to === n.id) {
				let t = this.participants.get(n.id);
				t && (t.createdBy = e.ast);
			} else this.sink.error(`SEQUENCE_CREATE_MESSAGE`, `\`${n.id}\` is created here, so the next message must go to it.`, n.range);
		} else if (r) {
			if (this.lastDestroyed = void 0, e.to === r.id || e.from === r.id) {
				let t = this.participants.get(r.id);
				t && (t.destroyedBy = e.ast), i = r.id;
			} else this.sink.error(`SEQUENCE_DESTROY_MESSAGE`, `\`${r.id}\` is destroyed here, so the next message must come from it or go to it.`, r.range);
		}
		(this.gone.has(e.from) || this.gone.has(e.to)) && this.afterDestroy(e, t), i !== void 0 && this.gone.add(i), this.list.push(e), this.messages++, s(this.sink, `maxEdges`, this.messages, this.caps.maxEdges, `messages`, t);
	}
	afterDestroy(e, t) {
		let n = this.gone.has(e.from) ? e.from : e.to;
		this.sink.warn(`SEQUENCE_AFTER_DESTROY`, `\`${n}\` was destroyed by an earlier message: this message is drawn below its end.`, t);
	}
	activate(e) {
		this.active.set(e, (this.active.get(e) ?? 0) + 1);
	}
	deactivate(e, t) {
		let n = this.active.get(e) ?? 0;
		return n < 1 ? (this.sink.error(`SEQUENCE_INACTIVE`, `\`${e}\` is not active here, so it cannot be deactivated: activate it first, with \`activate ${e}\` or a \`+\` message.`, t), !1) : (this.active.set(e, n - 1), !0);
	}
	statement(e) {
		this.list.push(e);
	}
	openFragment(e, t, n) {
		let r = {
			label: n.text,
			statements: []
		};
		n.wrap !== void 0 && (r.wrap = n.wrap);
		let i = {
			kind: `fragment`,
			ast: e,
			fragment: t,
			sections: [r]
		};
		return this.list.push(i), this.lists.push(r.statements), i;
	}
	section(e, t, n) {
		let r = {
			ast: t,
			label: n.text,
			statements: []
		};
		n.wrap !== void 0 && (r.wrap = n.wrap), e.sections.push(r), this.lists.pop(), this.lists.push(r.statements);
	}
	openRect(e, t) {
		let n = {
			kind: `rect`,
			ast: e,
			color: t,
			statements: []
		};
		this.list.push(n), this.lists.push(n.statements);
	}
	close() {
		this.lists.length > 1 && this.lists.pop();
	}
	model(e) {
		let t = {
			participants: [...this.participants.values()],
			boxes: this.boxes,
			statements: this.lists[0] ?? [],
			accTitle: this.accTitle,
			accDescr: this.accDescr,
			warnings: e
		};
		return this.title !== void 0 && (t.title = this.title), t;
	}
};
function m3(e, t) {
	t === void 0 ? delete e.box : e.box = t;
}
const h3 = new Set(`aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkturquoise darkviolet deeppink deepskyblue dimgray dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightpink lightsalmon lightseagreen lightskyblue lightslategray lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray snow springgreen tan teal thistle turquoise violet wheat white whitesmoke yellow yellowgreen`.split(` `));
function g3(e) {
	let t = e.trim(), n = +!!t.startsWith(`:`);
	return t.startsWith(`wrap:`, n) ? {
		text: t.slice(n + 5).trim(),
		wrap: !0
	} : t.startsWith(`nowrap:`, n) ? {
		text: t.slice(n + 7).trim(),
		wrap: !1
	} : { text: t };
}
function _3(e) {
	return g3(e.trim().slice(1));
}
const v3 = new Set(`accentcolor accentcolortext activetext buttonborder buttonface buttontext canvas canvastext field fieldtext graytext highlight highlighttext linktext mark marktext selecteditem selecteditemtext visitedtext activeborder activecaption appworkspace background buttonhighlight buttonshadow captiontext inactiveborder inactivecaption inactivecaptiontext infobackground infotext menu menutext scrollbar threeddarkshadow threedface threedhighlight threedlightshadow threedshadow window windowframe windowtext`.split(` `)), y3 = /* @__PURE__ */ new Set([
	`transparent`,
	`currentcolor`,
	`inherit`,
	`initial`,
	`unset`,
	`revert`
]), b3 = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i, x3 = (e) => b3.test(e), S3 = (e) => e.endsWith(`%`) && x3(e.slice(0, -1)), C3 = (e) => {
	let t = /^(.*?)(deg|grad|rad|turn)$/i.exec(e);
	return x3(t ? t[1] ?? `` : e);
};
function w3(e, t) {
	let n = t.trim();
	if (n.includes(`,`)) {
		let t = n.split(`,`).map((e) => e.trim());
		if (t.length !== 3 && t.length !== 4) return !1;
		let r = t[3] === void 0 || x3(t[3]) || S3(t[3]), [i = ``, a = ``, o = ``] = t;
		if (e === `hsl`) return r && C3(i) && S3(a) && S3(o);
		let s = [
			i,
			a,
			o
		].every(x3);
		return r && (s || [
			i,
			a,
			o
		].every(S3));
	}
	let [r = ``, i, a] = n.split(`/`);
	if (a !== void 0) return !1;
	let o = r.trim().split(/\s+/);
	if (o.length !== 3) return !1;
	let s = (e) => e.toLowerCase() === `none` || x3(e) || S3(e), c = i === void 0 || s(i.trim()), [l = ``] = o;
	return e === `hsl` ? c && (l.toLowerCase() === `none` || C3(l)) && o.slice(1).every(s) : c && o.every(s);
}
function T3(e) {
	let t = e.toLowerCase();
	if (y3.has(t) || v3.has(t)) return !0;
	let n = /^(rgba?|hsla?)\((.*)\)$/s.exec(t);
	return n ? w3(n[1]?.startsWith(`rgb`) ? `rgb` : `hsl`, n[2] ?? ``) : /^[a-z]+$/.test(t) && function(e) {
		return h3.has(e.replace(/grey/g, `gray`));
	}(t);
}
function E3(e) {
	let t = `transparent`, n, r = !0;
	for (let t = 0; t < e.length; t++) ot(e.charCodeAt(t)) && (r = !1);
	if (r) {
		let r = -1, i = /^(?:rgba?|hsla?)/.exec(e);
		if (i) {
			let t = i[0].length;
			for (; t < e.length && m(e.charCodeAt(t));) t++;
			let n = e.lastIndexOf(`)`);
			e.charCodeAt(t) === 40 && n > t && (r = n + 1);
		}
		if (r < 0) for (r = 0; r < e.length && h(e.charCodeAt(r));) r++;
		let a = e.slice(0, r), o = e.slice(r);
		a && (t = a.trim()), o && (n = o.trim());
	}
	if (T3(t) || (t = `transparent`, n = e.trim()), n === void 0) return { color: t };
	let { text: i, wrap: a } = g3(n), o = { color: t };
	return i && (o.text = i), a !== void 0 && (o.wrap = a), o;
}
const e6 = (e) => e.replace(/&equals;/g, `=`).replace(/&amp;/g, `&`), t6 = (e) => e.replace(/#(\w+);/g, (e, t) => /^\+?\d+$/.test(t) ? `ﬂ°°${t}¶ß` : `ﬂ°${t}¶ß`), n6 = (e) => {
	if (typeof e == `string`) return Tn(e);
	if (Array.isArray(e)) return e.map(n6);
	if (typeof e == `object` && e) {
		let t = {};
		for (let [n, r] of Object.entries(e)) t[Tn(n)] = n6(r);
		return t;
	}
	return e;
};
function r6(e, t) {
	var n, r;
	if (e === `Details`) return {};
	let i = t6(t), a;
	if (e === `Link`) return { links: n6((n = i.indexOf(`@`), r = e6(i), { [r.slice(0, n - 1).trim()]: r.slice(n + 1).trim() })) };
	try {
		a = JSON.parse(e === `Links` ? e6(i) : i);
	} catch {
		return;
	}
	let o = {};
	if (typeof a == `string`) for (let e = 0; e < a.length; e++) o[String(e)] = a[e];
	else if (typeof a == `object` && a) for (let [e, t] of Object.entries(a)) o[e] = t;
	let s = n6(o);
	return e === `Links` ? { links: s } : { properties: s };
}
const i6 = rn;
function a6(e) {
	let t = _(e.includes(`
`) ? `${e}
` : `{
${e}
}`), n = t.diagnostics.find((e) => e.severity === `error`);
	if (n) return { error: n.message };
	let r = t.value;
	if (!g(r)) return {};
	let i = {}, { type: a, alias: o } = r;
	return typeof a == `string` && i6.includes(a) ? i.type = a : a != null && (i.type = `participant`, i.unknownType = typeof a == `string` ? a : JSON.stringify(a)), typeof o == `string` && o !== `` && (i.alias = o), i;
}
var o6 = class extends nn {
	view;
	st;
	tokens;
	probe;
	hint;
	constructor(e, t, n, r, i) {
		super(e), this.view = t, this.st = n, this.tokens = r, this.probe = i;
	}
	raw(e = this.i) {
		return Ce(this.src, this.start(e), this.end(e), this.view);
	}
	tested(e) {
		let t = this.probe;
		t?.isAt(this.tokens, this.i) && t.tested(e, this.start(this.i));
	}
	range(e, t = e) {
		return {
			start: this.start(e),
			end: this.end(t)
		};
	}
	span(e) {
		let t = this.start(e);
		return {
			start: t,
			end: this.i > e ? this.end(this.i - 1) : t
		};
	}
	found(e = this.i) {
		let t = this.kind(e);
		if (t === O.EOF || t === G.Eof) return `the end of the text`;
		if (t === O.Newline || t === G.AliasEnd) return `a line break`;
		if (t === O.Error && this.start(e) === this.end(e)) return this.start(e) >= this.src.length ? `the end of the text` : `a line break`;
		let n = this.raw(e);
		return n.trim() === `` && t === G.Semi ? "`;`" : ci(n, `nothing`);
	}
	fail(e, t = this.hint) {
		this.tested(e);
		let { st: n } = this, r = this.kind(), i = this.range(this.i);
		throw r === O.Error && i.end > i.start ? (n.diagnostics.error(`UNEXPECTED_CHARACTER`, `Unexpected character \`${this.raw()}\`${t ? `; ${t}` : ``}.`, i, { expected: s3.names(e) }), A) : (n.diagnostics.unexpected(`UNEXPECTED`, i, s3.names(e), this.found(), void 0, this.explain() ?? t), A);
	}
	explain() {
		if (this.kind() === G.Invalid && /[<>]/.test(this.raw())) return "a participant id cannot hold `<` or `>`: write the label with `as`, e.g. `participant A as <label>`";
	}
	recover() {
		this.probe?.freeze(), this.i = vt(this.tokens, this.i, t4);
	}
	expect(e) {
		return this.tested(e), e.includes(this.kind()) || this.fail(e), this.i++;
	}
	separator() {
		this.tested(E2), j(e4, this.kind()) || this.fail(E2), this.i++;
	}
};
function s6(e, t = {}) {
	return new c6(e, t).parse();
}
var c6 = class extends o6 {
	options;
	pre;
	ids;
	db;
	fullTokens;
	children = [];
	frames = [];
	maxDepth;
	mentions = /* @__PURE__ */ new Map();
	pairs = /* @__PURE__ */ new Map();
	fragmentCount = /* @__PURE__ */ new Map();
	menus = /* @__PURE__ */ new Map();
	danglingEnd = -1;
	constructor(e, n) {
		let r = n.preprocessed ?? y(e), i = yt(e, r.bodyStart, r.directives.map((e) => e.range)), a = n.probe === void 0 ? void 0 : new ue(e, n.probe, o3), o = S2(e, r.bodyStart, i, a);
		super(e, i, new le(), _t(o, n4), a), this.options = n, this.pre = r, this.fullTokens = o, n.preprocessed || this.st.diagnostics.list.push(...r.diagnostics), this.ids = this.st.ids;
		let s = this.st.diagnostics;
		this.db = new p3({
			error: (e, t, n) => {
				s.error(e, t, n);
			},
			warn: (e, t, n) => {
				s.warning(e, t, n);
			},
			menusReset: (e) => {
				for (let t of this.menus.get(e) ?? []) delete t.menu;
				this.menus.delete(e);
			}
		}, {
			maxNodes: n.maxNodes,
			maxEdges: n.maxEdges
		}), this.maxDepth = n.maxDepth ?? t.maxDepth, a && (r.frontMatter && a.offset < r.bodyStart ? a.outside(`frontMatter`) : a.trivia(o));
	}
	parse() {
		let { st: e, db: t, src: n, options: r } = this;
		this.header(), this.document();
		let i = e.diagnostics.list.filter((e) => e.severity === `warning`);
		!t.title && this.pre.frontMatter?.title && (t.title = this.pre.frontMatter.title);
		let a = t.model(i), o = {
			id: `doc`,
			type: `Document`,
			range: {
				start: this.pre.bodyStart,
				end: n.length
			},
			children: this.children
		};
		return e.result(a, o, this.fullTokens, r, this.probe);
	}
	participantAst(e) {
		let t = (this.mentions.get(e) ?? 0) + 1;
		this.mentions.set(e, t);
		let n = `p:${l3(e)}`;
		return t === 1 ? n : `${n}@${t}`;
	}
	actor(e = i4) {
		let t = this.expect(e);
		return [this.raw(t), this.range(t)];
	}
	ref(e, t) {
		let n = !this.mentions.has(e), r = this.participantAst(e);
		return this.st.symbol(e, `participant`, t, n ? `def` : `ref`), this.db.mention(e, r, t), {
			id: r,
			type: `ParticipantRef`,
			range: t,
			name: e
		};
	}
	participantStatement(e, t) {
		let { db: n, st: r } = this, i = this.kind();
		this.hint = c3[t ? G.Create : i], this.expect(a4);
		let [a, o] = this.actor(i === G.Destroy ? i4 : r4), s, c;
		if (i !== G.Destroy) {
			if (this.tested(b4), this.kind() === G.ConfigStart) {
				let e = this.i++, t = this.expect(n3), n = this.expect(r3);
				s = [this.raw(t).trim(), this.range(e, n)], this.tested(x4);
			}
			if (this.kind() === G.As) {
				this.i++;
				let e = this.expect(t3);
				c = {
					text: this.raw(e),
					range: this.range(e)
				};
			}
		}
		let l = this.span(e);
		this.separator();
		let u = i !== G.Destroy || t, d = u && !this.mentions.has(a), f = u ? this.participantAst(a) : this.ids.statement(`st`), p = u3[i] ?? `participant`, m = {
			id: f,
			type: `Participant`,
			range: l,
			keyword: p,
			name: a,
			nameRange: o
		};
		if (t && (m.create = !0), c && (m.alias = c), s && (m.dataRange = s[1]), r.symbol(a, `participant`, o, d ? `def` : `ref`), r.statement(t ? `create` : p, l), i === G.Destroy && !t) return n.destroy(a, f, l), m;
		let h = {
			id: a,
			ast: f,
			range: l
		};
		return i !== G.Destroy && (h.kind = p), c && (h.description = g3(c.text)), s && this.participantData(s[0], s[1], h), t ? n.create(h) : n.declare(h), m;
	}
	participantData(e, t, n) {
		let r = a6(e);
		r.error !== void 0 && this.st.diagnostics.error(`SEQUENCE_PARTICIPANT_DATA`, `The participant data is not valid YAML: ${r.error}`, t), r.unknownType !== void 0 && this.st.diagnostics.warning(`SEQUENCE_PARTICIPANT_TYPE`, `Unknown participant type \`${r.unknownType}\`: it is drawn as a participant. Use one of ${i6.map((e) => `\`${e}\``).join(`, `)}.`, t), r.type && (n.dataType = r.type), r.alias !== void 0 && (n.dataAlias = r.alias);
	}
	get body() {
		return this.frames[this.frames.length - 1]?.body ?? this.children;
	}
	signal(e) {
		let { db: t, st: n } = this;
		this.hint = c3[G.Actor];
		let [r, i] = this.actor(), a, o, s = this.i;
		this.tested(_4), this.kind() === G.Parens && (this.i++, a = `from`);
		let c = this.expect(T2);
		this.tested(a ? y4 : v4);
		let l = this.kind();
		l === G.Parens ? (this.i++, a = a ? `both` : `to`) : a || l !== G.Plus && l !== G.Minus || (this.i++, o = l === G.Plus ? `activate` : `deactivate`);
		let u = this.span(s), [d, f] = this.actor(), p = this.expect(E4);
		this.separator();
		let m = this.range(e, p), h = [this.ref(r, i), this.ref(d, f)], g = `${l3(r)}>${l3(d)}`, _ = (this.pairs.get(g) ?? 0) + 1;
		this.pairs.set(g, _);
		let v = _ === 1 ? `m:${g}` : `m:${g}#${_}`, y = _3(this.raw(p)), b = w2[this.kind(c)] ?? `solid`, x = {
			kind: `message`,
			ast: v,
			from: r,
			to: d,
			text: y.text,
			arrow: b
		};
		y.wrap !== void 0 && (x.wrap = y.wrap), o && (x.activation = o), a && (x.central = a), t.message(x, m), o === `activate` ? t.activate(d) : o === `deactivate` && t.deactivate(r, u), n.statement(`message`, m), this.body.push({
			id: v,
			type: `Message`,
			range: m,
			from: r,
			to: d,
			arrow: b,
			text: y.text,
			arrowRange: u,
			children: h
		});
	}
	note(e) {
		let { db: t, st: n } = this;
		this.hint = c3[G.Note], this.i++;
		let r = this.kind(this.expect(S4)), i = d3[r] ?? `over`, a = [this.actor()];
		r === G.Over && (this.tested(C4), this.kind() === G.Comma && (this.i++, a.push(this.actor())));
		let o = this.expect(E4);
		this.separator();
		let s = this.range(e, o), c = a.map(([e, t]) => this.ref(e, t)), l = this.ids.statement(`note`), u = _3(this.raw(o)), d = {
			kind: `note`,
			ast: l,
			placement: i,
			participants: a.map(([e]) => e),
			text: u.text
		};
		u.wrap !== void 0 && (d.wrap = u.wrap), t.statement(d), n.statement(`note`, s), this.body.push({
			id: l,
			type: `Note`,
			range: s,
			placement: i,
			text: u.text,
			children: c
		});
	}
	menu(e) {
		let { st: t } = this, n = this.kind();
		this.hint = c3[n], this.i++;
		let [r, i] = this.actor(), a = this.expect(E4);
		this.separator();
		let o = this.range(e, a), s = this.ref(r, i), c = l4[n] ?? `Links`, l = _3(this.raw(a)).text, u = {
			id: this.ids.statement(`st`),
			type: c,
			range: o,
			participant: r,
			text: l,
			children: [s]
		}, d = r6(c, _3(this.src.slice(this.start(a), this.end(a))).text);
		if (d === void 0) {
			let e = c === `Links` ? "`{\"label\": \"url\"}`" : "`{\"key\": \"value\"}`";
			t.diagnostics.warning(`SEQUENCE_MENU_DATA`, `The \`${c.toLowerCase()}\` text is not a JSON object, so it is ignored: write it as ${e}.`, this.range(a));
		} else Object.assign(u, d), this.db.menu(r, d);
		u.menu = {
			target: r,
			...d?.links !== void 0 && { links: d.links },
			...d?.properties !== void 0 && { properties: d.properties },
			...c === `Details` && { details: l }
		}, this.menus.set(r, [...this.menus.get(r) ?? [], u]), t.statement(c.toLowerCase(), o), this.body.push(u);
	}
	activation(e) {
		let { db: t, st: n } = this, r = this.kind();
		this.hint = c3[r], this.i++;
		let [i, a] = this.actor();
		this.separator();
		let o = this.range(e, this.i - 2);
		this.st.symbol(i, `participant`, a, `ref`);
		let s = r === G.Activate, c = this.ids.statement(`st`);
		s && t.activate(i), (s || t.deactivate(i, o)) && t.statement({
			kind: `activation`,
			ast: c,
			participant: i,
			active: s
		}), n.statement(s ? `activate` : `deactivate`, o), this.body.push({
			id: c,
			type: `Activation`,
			range: o,
			active: s,
			participant: i,
			nameRange: a
		});
	}
	autonumber(e) {
		let { db: t, st: n } = this;
		this.hint = c3[G.Autonumber], this.i++;
		let r, i, a = !0;
		this.tested(w4), this.kind() === G.Off ? (this.i++, a = !1) : this.kind() === G.Num && (r = Number(this.raw(this.i++)), i = 1, this.tested(T4), this.kind() === G.Num && (i = Number(this.raw(this.i++)))), this.separator();
		let o = this.range(e, this.i - 2), s = this.ids.statement(`st`), c = {
			kind: `autonumber`,
			ast: s,
			visible: a
		};
		r !== void 0 && (c.start = r), i !== void 0 && (c.step = i), t.statement(c), n.statement(`autonumber`, o), this.body.push({
			id: s,
			type: `Autonumber`,
			range: o,
			visible: a,
			...r === void 0 ? {} : { start: r },
			...i === void 0 ? {} : { step: i }
		});
	}
	text(e) {
		let { db: t, st: n } = this, r = this.kind(), i, a, o = e;
		r === G.Title || r === G.LegacyTitle ? (this.i++, i = `Title`, a = this.raw(e).slice(r === G.Title ? 6 : 7), t.title = a) : r === G.AccTitle ? (this.i++, o = this.expect(i3), i = `AccTitle`, a = this.raw(o).trim(), t.accTitle = a) : r === G.AccDescr ? (this.i++, o = this.expect(a3), i = `AccDescr`, a = this.raw(o).trim().replace(/\n\s+/g, `
`), t.accDescr = a) : (this.i++, i = `AccDescr`, a = this.raw(e).trim().replace(/\n\s+/g, `
`), t.accDescr = a);
		let s = this.range(e, o);
		r === G.AccDescrMultilineValue && this.multilineRange(s), n.statement(i.charAt(0).toLowerCase() + i.slice(1), s), this.body.push({
			id: this.ids.statement(`st`),
			type: i,
			range: s,
			text: a
		});
	}
	multilineRange(e) {
		let t = this.fullTokens, n = 0, r = t.length;
		for (; n < r;) {
			let i = n + r >> 1;
			(t.start[i] ?? 0) < e.start ? n = i + 1 : r = i;
		}
		let i = n;
		for (; i < t.length && t.kind[i] !== G.AccDescrMultilineValue;) i++;
		for (let n = i - 1; n >= 0; n--) {
			let r = t.kind[n];
			if (r === G.AccDescrMultiline && (e.start = t.start[n] ?? e.start), r !== O.Comment && r !== O.Directive) break;
		}
		for (let n = i + 1; n < t.length; n++) {
			let r = t.kind[n];
			if (r === G.AccDescrMultilineEnd && (e.end = t.end[n] ?? e.end), r !== O.Comment && r !== O.Directive) break;
		}
	}
	statement(e) {
		let t = this.kind();
		if (this.hint = void 0, t === G.Participant || t === G.ParticipantActor || t === G.Destroy) this.body.push(this.participantStatement(e, !1));
		else if (t === G.Create) {
			this.hint = c3[G.Create], this.i++, this.tested(a4), a4.includes(this.kind()) || this.fail(a4);
			let t = this.participantStatement(this.i, !0);
			t.range.start = this.start(e), this.body.push(t);
		} else t === G.Actor || t === G.Link && [...T2, G.Parens].includes(this.kind(e + 1)) ? this.signal(e) : t === G.Note ? this.note(e) : l4[t] === void 0 ? t === G.Activate || t === G.Deactivate ? this.activation(e) : t === G.Autonumber ? this.autonumber(e) : t === G.Title || t === G.LegacyTitle || t === G.AccTitle || t === G.AccDescr || t === G.AccDescrMultilineValue ? this.text(e) : o4[t] !== void 0 || t === G.Rect || t === G.Box ? this.open(e) : this.fail(d4) : this.menu(e);
	}
	open(e) {
		let { db: t, st: r, frames: i } = this, a = this.kind();
		this.i++;
		let o = this.expect(e3), s = this.raw(o), c = this.range(e, o), l = this.raw(e), u = o4[a], d = {
			id: ``,
			range: { ...c },
			children: []
		}, f, p, m;
		if (u !== void 0) {
			let e = (this.fragmentCount.get(u) ?? 0) + 1;
			this.fragmentCount.set(u, e);
			let n = g3(s);
			f = {
				...d,
				id: `f:${u}#${e}`,
				type: `Fragment`,
				fragment: u,
				label: n.text
			}, m = t.openFragment(f.id, u, n), p = u;
		} else if (a === G.Rect) {
			let e = g3(s).text;
			f = {
				...d,
				id: this.ids.statement(`st`),
				type: `Rect`,
				color: e
			}, t.openRect(f.id, e), p = `rect`;
		} else {
			let e = E3(s);
			f = {
				...d,
				id: this.ids.statement(`box`),
				type: `Box`,
				label: e.text ?? ``
			}, e.color !== `transparent` && (f.color = e.color), t.openBox(f.id, e), p = `box`;
		}
		let h = r.beginStatement(p, c.start), g = f.children, _ = {
			keyword: a,
			word: l,
			opener: c,
			span: h,
			node: f,
			body: g
		};
		m && (_.fragment = m), this.body.push(_.node), i.push(_), i.length === this.maxDepth + 1 && r.diagnostics.error(n.maxDepth, `Blocks are nested ${i.length} deep here, over the limit of ${this.maxDepth}. The limit is set by the page or app that renders the diagram.`, c);
	}
	section(e) {
		let { st: t, db: n } = this, r = this.kind(), i = this.frames[this.frames.length - 1], a = i?.fragment;
		if (!i || !a || s4[a.fragment] !== r) {
			let n = c4[r] ?? ``, a = f3[r] ?? "`critical`", o = this.range(e);
			throw t.diagnostics.error(`UNEXPECTED_SECTION`, `Unexpected \`${n}\`: it divides ${a} blocks only${i ? `, and the innermost open block here is \`${i.word}\`` : ``}.`, o), A;
		}
		this.i++;
		let o = this.expect(e3), s = g3(this.raw(o)), c = this.range(e, o), l = this.ids.statement(`st`);
		n.section(a, l, s), i.section && t.endStatement(i.section.span, this.end(e - 1));
		let u = {
			id: l,
			type: `Section`,
			range: c,
			label: s.text,
			children: []
		}, d = t.beginStatement(c4[r] ?? `section`, c.start);
		i.section && (i.section.node.range.end = this.end(e - 1)), i.node.children.push(u), i.body = u.children, i.section = {
			node: u,
			span: d
		};
	}
	close(e) {
		let { st: t, db: n, frames: r } = this;
		if (this.danglingEnd === r.length) {
			this.danglingEnd = -1, this.i++;
			return;
		}
		let i = r.pop();
		if (!i) throw t.diagnostics.error(`UNEXPECTED_END`, "Unexpected `end`: there is no open block (`loop`, `alt`, `box`, …) to close here.", this.range(e)), this.i++, A;
		this.i++;
		let a = this.end(e);
		this.closeFrame(i, a, this.end(e - 1)), i.keyword === G.Box ? n.closeBox() : n.close();
	}
	closeFrame(e, t, n = t) {
		e.section && (e.section.node.range.end = n, this.st.endStatement(e.section.span, n)), e.node.range.end = t, this.st.endStatement(e.span, t);
	}
	boxLine(e) {
		let t = this.kind();
		if (a4.includes(t)) {
			this.body.push(this.participantStatement(e, !1));
			return;
		}
		let n = this.frames.pop();
		this.st.diagnostics.error(`UNCLOSED_BLOCK`, "Unclosed `box`: this `box` holds participant lines only, and a line that is not a participant line comes before its `end`. Add `end` after its participants.", n.opener, { related: [{
			message: `This line is not a participant line.`,
			range: this.range(e)
		}] }), this.closeFrame(n, this.end(e - 1)), this.db.closeBox(), this.danglingEnd = this.frames.length;
	}
	header() {
		for (; this.tested(g4), j(e4, this.kind());) this.i++;
		let e = this.i;
		try {
			this.tested(h4), this.kind() !== G.SD && this.fail(h4, "a sequence diagram starts with `sequenceDiagram`"), this.i++;
			let t = this.range(e);
			this.st.statement(`header`, t), this.children.push({
				id: this.ids.statement(`header`),
				type: `Header`,
				range: t
			});
		} catch (e) {
			if (e !== A) throw e;
			this.recover();
		}
	}
	expected(e) {
		if (!e) return d4;
		if (e.keyword === G.Box) return m4;
		let t = e.fragment && s4[e.fragment.fragment];
		return (t === void 0 ? void 0 : p4[t]) ?? f4;
	}
	document() {
		let { frames: e, st: t, src: n } = this;
		for (;;) {
			let t = e[e.length - 1], n = t?.keyword === G.Box;
			this.tested(this.expected(t));
			let r = this.kind();
			if (r === O.EOF) break;
			let i = this.i;
			try {
				j(e4, r) || r === G.Invalid && !n ? this.i++ : r === G.End ? this.close(i) : n ? this.boxLine(i) : r === G.Else || r === G.And || r === G.Option ? this.section(i) : this.statement(i);
			} catch (e) {
				if (e !== A) throw e;
				this.recover();
			}
		}
		for (; e.length > 0;) {
			let r = e.pop(), { word: i } = r;
			t.diagnostics.error(`UNCLOSED_BLOCK`, `Unclosed \`${i}\`: this \`${i}\` has no \`end\`. Add \`end\` to close it.`, r.opener, et(n)), this.closeFrame(r, n.length), r.keyword === G.Box ? this.db.closeBox() : this.db.close();
		}
	}
};
function l6(e, t = y(e)) {
	return e.startsWith(`sequenceDiagram`, c(e, t));
}
const u6 = 1.5, d6 = {
	short: 3,
	medium: 5
}, f6 = {
	arrow: {
		paths: [[
			[0, 0],
			[10, 5],
			[0, 10]
		]],
		ref: [7.9, 5],
		scale: 1,
		stroked: !1,
		strokeWidth: 1
	},
	open: {
		paths: [[
			[18, 7],
			[9, 13],
			[14, 7],
			[9, 1]
		]],
		ref: [15.5, 7],
		scale: u6,
		stroked: !1
	},
	cross: {
		paths: [[[1, 2], [6, 7]], [[6, 2], [1, 7]]],
		ref: [4, 4.5],
		scale: u6,
		stroked: !0,
		strokeWidth: 4 / 3 * u6
	},
	solidTop: {
		paths: [[
			[0, 0],
			[10, 8],
			[0, 8]
		]],
		ref: [7.9, 7.25],
		scale: 1,
		stroked: !1
	},
	solidBottom: {
		paths: [[
			[0, 0],
			[10, 0],
			[0, 8]
		]],
		ref: [7.9, .75],
		scale: 1,
		stroked: !1
	},
	stickTop: {
		paths: [[[0, 0], [7, 7]]],
		ref: [7.5, 7],
		scale: 1,
		stroked: !0,
		strokeWidth: 1.5
	},
	stickBottom: {
		paths: [[[0, 7], [7, 0]]],
		ref: [7.5, 0],
		scale: 1,
		stroked: !0,
		strokeWidth: 1.5
	}
}, p6 = (e) => e.includes(`dotted`), m6 = (e) => e.startsWith(`bidirectional`);
function h6(e, t, n, r, i) {
	let a = Math.cos(i), o = Math.sin(i), s = [];
	for (let [i, c] of e) {
		let e = (i - t[0]) * n, l = (c - t[1]) * n;
		s.push(r[0] + e * a - l * o, r[1] + e * o + l * a);
	}
	return s;
}
function g6(e, t, n, r, i) {
	let a = f6[t];
	for (let t of a.paths) {
		let o = h6(t, a.ref, a.scale, n, r);
		a.stroked ? e.leaf(`polyline`, {
			class: `arrowhead`,
			points: o,
			fill: `none`,
			stroke: i,
			"stroke-width": a.strokeWidth
		}) : e.leaf(`polygon`, {
			class: `arrowhead`,
			points: o,
			fill: i,
			stroke: a.strokeWidth === void 0 ? void 0 : i,
			"stroke-width": a.strokeWidth
		});
	}
}
function _6(e, t) {
	let n = e.startX, r = e.stopX;
	if (!e.number || e.self) return [n, r];
	let i = e.central === `from` || e.central === `both`;
	return m6(e.arrow) ? n < r ? n += 2 * t.numberShift : (n -= t.numberShift + (e.central ? t.numberCentralShift : 0), i && (n -= t.numberCentralFromShift)) : sn.has(e.arrow) ? (r > n ? r -= 2 * t.numberShift : (r -= t.numberShift, i && (n -= t.numberCentralFromShift)), e.central && (r += t.numberCentralReverseShift)) : n = e.number.x, [n, r];
}
function v6(e, t, n, r, i) {
	let a = {
		class: p6(t.arrow) ? `messageLine1` : `messageLine0`,
		fill: `none`,
		stroke: r.line,
		"stroke-width": u6,
		"stroke-dasharray": p6(t.arrow) ? `3, 3` : void 0
	}, { start: o, end: s } = Tt[t.arrow];
	if (t.self) {
		let c = t.y, l = t.startX, u = l + (t.number && (o !== void 0 || m6(t.arrow)) ? i.numberSelfShift : 0), { right: d, bottom: f } = t.self, p = e.path().moveTo(u, c), m, h;
		if (n) p.lineTo(d, c).lineTo(d, f).lineTo(l, f), m = Math.PI, h = Math.PI;
		else {
			let e = f - c, t = [u + (d - l), c - e / 2], n = [d, c + e * 1.5];
			p.curveTo(t[0], t[1], n[0], n[1], l, f), m = Math.atan2(f - n[1], l - n[0]), h = Math.atan2(t[1] - c, t[0] - u) + Math.PI;
		}
		e.leaf(`path`, {
			...a,
			d: p.done()
		}), s && g6(e, s, [l, f], m, r.line), o && g6(e, o, [u, c], h, r.line);
		return;
	}
	let [c, l] = _6(t, i);
	e.leaf(`line`, {
		...a,
		x1: c,
		y1: t.y,
		x2: l,
		y2: t.y
	});
	let u = l >= c ? 0 : Math.PI;
	s && g6(e, s, [l, t.y], u, r.line), o && g6(e, o, [c, t.y], u + Math.PI, r.line);
}
function y6(e, t, n, r, i) {
	if (!t.central) return;
	let a = n.get(t.from), o = n.get(t.to);
	if (!a || !o) return;
	let s = a.lifeline.x, c = o.lifeline.x, l = s <= c, u = sn.has(t.arrow), d = l ? i.centralNumberOffset : -i.centralNumberOffset;
	t.number && (t.central === `to` && u && (c -= d), t.central === `from` && !u && (s += d), t.central === `both` && (u ? c -= d : s += d));
	let f = (n) => e.leaf(`circle`, {
		class: `centralConnection`,
		cx: n,
		cy: t.y,
		r: i.centralRadius,
		fill: r
	});
	(t.central === `from` || t.central === `both`) && f(s), (t.central === `to` || t.central === `both`) && f(c);
}
function b6(e, t, n, r) {
	if (!t.number || !n.number) return;
	let { value: i, x: a } = t.number, o = String(i), [s, c, l] = r.numberFontSizes, u = s;
	o.length > d6.medium ? u = l : o.length > d6.short && (u = c), e.leaf(`circle`, {
		class: `sequenceNumberCircle`,
		cx: a,
		cy: t.y,
		r: r.numberRadius,
		fill: n.number.fill
	}), e.open(`text`, {
		class: `sequenceNumber`,
		x: a,
		y: t.y + r.numberBaseline,
		"font-size": u,
		"text-anchor": `middle`,
		fill: n.number.text
	}), e.text(o), e.close();
}
function x6(e, t, n) {
	return {
		"font-family": e.family === t ? void 0 : te([`font-family:` + e.family]).text[`font-family`],
		"font-size": e.size === n ? void 0 : e.size,
		"font-weight": e.weight === 400 ? void 0 : String(e.weight)
	};
}
function S6(e, t) {
	let { theme: n } = e, r = n.value(`fontFamily`), i = n.number(`fontSize`), a = ir(e);
	return {
		actor: {
			fill: n.color(`actorBkg`),
			stroke: n.color(`actorBorder`),
			strokeWidth: n.length(`strokeWidth`),
			text: n.color(`actorTextColor`),
			line: n.color(`actorLineColor`),
			radius: n.number(`actorRadius`)
		},
		signal: {
			line: n.color(`signalColor`),
			text: n.color(`signalTextColor`)
		},
		number: t.messages.some((e) => e.number) ? {
			fill: n.color(`signalColor`),
			text: n.color(`sequenceNumberColor`)
		} : void 0,
		note: t.notes.length > 0 ? {
			fill: n.color(`noteBkgColor`),
			stroke: n.color(`noteBorderColor`),
			text: n.color(`noteTextColor`)
		} : void 0,
		frame: t.fragments.length > 0 ? {
			line: n.color(`labelBoxBorderColor`),
			tabFill: n.color(`labelBoxBkgColor`),
			tabText: n.color(`labelTextColor`),
			title: n.color(`loopTextColor`)
		} : void 0,
		activation: t.activations.length > 0 ? {
			fill: n.color(`activationBkgColor`),
			stroke: n.color(`activationBorderColor`),
			opaque: n.color(`mainBkg`)
		} : void 0,
		box: t.boxes.length > 0 ? {
			stroke: n.color(`nodeBorder`),
			text: n.color(`textColor`)
		} : void 0,
		rect: t.rects.some((e) => e.color.trim() === `` || !o(e.color)) ? n.color(`rectBkgColor`) : void 0,
		title: t.title ? n.color(`textColor`) : void 0,
		shadow: n.value(`dropShadow`) === `none` ? void 0 : n.filter(`dropShadow`),
		slotOf: pt(n),
		fonts: {
			actor: x6(a.actor, r, i),
			message: x6(a.message, r, i),
			note: x6(a.note, r, i)
		}
	};
}
const J = {
	head: 10,
	headRadius: 15,
	neck: 25,
	hip: 45,
	arms: 33,
	feet: 60,
	halfSpan: 18,
	rightFoot: 16
}, C6 = {
	base: 2.5,
	per: 50
}, w6 = {
	points: [
		[14.4, 5.6],
		[7.2, 10.4],
		[8.8, 5.6],
		[7.2, .8]
	],
	ref: [11, 5.8],
	scale: 2,
	angle: 172.5 * Math.PI / 180,
	strokeWidth: 2.4
}, T6 = (e) => e.tint?.fill ?? e.paint.fill, E6 = (e) => e.tint?.stroke ?? e.paint.stroke, eb = (e) => ({
	class: `actor`,
	fill: T6(e),
	stroke: E6(e),
	"stroke-width": e.paint.strokeWidth
}), tb = (e) => ({
	fill: T6(e),
	stroke: E6(e),
	"stroke-width": 2,
	filter: e.shadow
});
function nb(e, t) {
	let n = e.p.x + e.p.width / 2, r = e.m.figureRadius;
	if (!e.p.band || e.glyphBottom === void 0) return {
		cx: n,
		cy: e.y + t,
		r,
		k: 1
	};
	let i = e.p.band.height / 2;
	return {
		cx: n,
		cy: e.glyphBottom - i,
		r: i,
		k: i / r
	};
}
const rb = {
	participant: function(e) {
		let { p: t, y: n, w: r } = e, i = e.paint.radius;
		r.leaf(`rect`, {
			...eb(e),
			x: t.x,
			y: n,
			width: t.width,
			height: t.height,
			rx: i,
			ry: i,
			filter: e.shadow
		});
	},
	collections: function(e) {
		let { p: t, y: n, w: r } = e;
		r.open(`g`, { filter: e.shadow });
		let i = {
			...eb(e),
			width: t.width,
			height: t.height - (t.stackInset ?? 0)
		}, a = e.m.stackOffset;
		r.leaf(`rect`, {
			...i,
			x: t.x,
			y: n
		}), r.leaf(`rect`, {
			...i,
			x: t.x - a,
			y: n + a
		}), r.close();
	},
	queue: function(e) {
		let { p: t, y: n, w: r } = e, i = t.height, a = i / 2, o = a / (C6.base + i / C6.per), s = t.x + o, c = t.x + t.width - o, l = r.path().moveTo(s, n).arcTo(o, a, 0, !1, !1, s, n + i).lineTo(c, n + i).arcTo(o, a, 0, !1, !1, c, n).close().done(), u = r.path().moveTo(c, n).arcTo(o, a, 0, !1, !1, c, n + i).done();
		r.open(`g`, {
			...eb(e),
			filter: e.shadow
		}), r.leaf(`path`, { d: l }), r.leaf(`path`, { d: u }), r.close();
	},
	database: function(e) {
		let { p: t, y: n, w: r } = e, i = t.width / 3, a = i / 2, o = t.band ? t.band.height : i, s = Math.min(a / (C6.base + i / C6.per), o / 2), c = e.glyphBottom === void 0 ? n : e.glyphBottom - o - s, l = t.x + i, u = l + i, d = c + 2 * s, f = r.path().moveTo(l, d).arcTo(a, s, 0, !1, !1, u, d).arcTo(a, s, 0, !1, !1, l, d).lineTo(l, c + o).arcTo(a, s, 0, !1, !1, u, c + o).lineTo(u, d).done();
		r.leaf(`path`, {
			...eb(e),
			d: f,
			filter: e.shadow
		});
	},
	actor: function(e) {
		let { p: t, y: n, w: r } = e, i = t.x + t.width / 2, a = e.glyphBottom, o = t.band && a !== void 0 ? t.band.height / e.m.figureLabelHeight : 1, s = (e) => a === void 0 ? n + e : a - (J.feet - e) * o, c = (e) => i + e * o;
		r.open(`g`, {
			...tb(e),
			filter: void 0
		}), r.leaf(`line`, {
			x1: i,
			y1: s(J.neck),
			x2: i,
			y2: s(J.hip)
		}), r.leaf(`line`, {
			x1: c(-J.halfSpan),
			y1: s(J.arms),
			x2: c(J.halfSpan),
			y2: s(J.arms)
		}), r.leaf(`line`, {
			x1: c(-J.halfSpan),
			y1: s(J.feet),
			x2: i,
			y2: s(J.hip)
		}), r.leaf(`line`, {
			x1: i,
			y1: s(J.hip),
			x2: c(J.rightFoot),
			y2: s(J.feet)
		}), r.leaf(`circle`, {
			cx: i,
			cy: s(J.head),
			r: J.headRadius * o
		}), r.close();
	},
	control: function(e) {
		let { w: t } = e, { cx: n, cy: r, r: i, k: a } = nb(e, 32);
		t.open(`g`, {
			...tb(e),
			filter: void 0
		}), t.leaf(`circle`, {
			cx: n,
			cy: r,
			r: i,
			filter: e.shadow
		});
		let o = w6;
		t.leaf(`polygon`, {
			points: h6(o.points, o.ref, o.scale * Math.min(a, 1), [n, r - i], o.angle),
			"stroke-width": o.strokeWidth
		}), t.close();
	},
	entity: function(e) {
		let { w: t } = e, { cx: n, cy: r, r: i } = nb(e, 31);
		t.open(`g`, tb(e)), t.leaf(`circle`, {
			cx: n,
			cy: r,
			r: i
		}), t.leaf(`line`, {
			x1: n - i,
			y1: r + i,
			x2: n + i,
			y2: r + i
		}), t.close();
	},
	boundary: function(e) {
		let { w: t } = e, { cx: n, cy: r, r: i, k: a } = nb(e, 33), o = n - 2.5 * i, s = 10 * a;
		t.open(`g`, tb(e)), t.leaf(`line`, {
			x1: o,
			y1: r,
			x2: n - 15 * a,
			y2: r
		}), t.leaf(`line`, {
			x1: o,
			y1: r - s,
			x2: o,
			y2: r + s
		}), t.leaf(`circle`, {
			cx: n,
			cy: r,
			r: i
		}), t.close();
	}
}, ib = /* @__PURE__ */ new Set([
	`actor`,
	`control`,
	`entity`,
	`boundary`
]);
function ab(e, t) {
	let { p: n, w: r } = e, i = ib.has(n.kind), a = t === `bottom`, o = n.band ? {
		...e,
		glyphBottom: e.y + (a ? n.band.bottom : n.band.top)
	} : e;
	r.open(`g`, {
		class: `${i ? `actor-man ` : ``}actor-${t}`,
		"data-id": n.id
	}), rb[n.kind](o);
	let s = n.kind === `collections` ? -o.m.stackOffset : 0, c = a ? n.bottomLabelY ?? n.labelY : n.labelY;
	r.label(n.label, n.x + s + n.width / 2, o.y + c, {
		class: `actor ${i ? `actor-man` : `actor-box`}`,
		"data-id": n.id,
		fill: o.paint.text
	}), r.close();
}
const ob = 1.2;
function sb(e, t, n, r) {
	let i = {
		w: r,
		model: e,
		layout: t,
		ctx: n,
		paint: S6(n, t),
		columns: new Map(t.participants.map((e) => [e.id, e])),
		order: new Map(e.participants.map((e, t) => [e.id, t])),
		m: di(n.units, n.config.sequence, n.theme)
	};
	cb(i), t.boxes.length > 0 && ub(i), t.rects.length > 0 && fb(i), mb(i), t.activations.length > 0 && gb(i), t.fragments.length > 0 && _b(i), t.notes.length > 0 && bb(i), xb(i), t.title && i.paint.title && r.label(t.title.text, _e(t.title), ve(t.title), {
		class: `sequenceTitle`,
		fill: i.paint.title
	}), r.close();
}
function cb({ w: e, layout: t, ctx: n, model: r }) {
	let { theme: i, config: a } = n, o = i.font(), s = i.length(`fontSize`);
	dt(e, n, {
		name: `sequence`,
		viewBox: t.bounds,
		maxWidth: a.sequence?.useMaxWidth !== !1,
		title: r.accTitle,
		desc: r.accDescr,
		attrs: {
			"font-family": o,
			"font-size": s
		}
	});
}
function lb(e, t, n, r) {
	return t.trim() === `` ? r : o(t) || (e.ctx.warn({
		code: `STYLE_VALUE_DROPPED`,
		message: `Dropped the colour ${JSON.stringify(t)}: it is not a CSS colour Mermaid allows`,
		astIds: [n]
	}), r);
}
function ub(e) {
	let { w: t, layout: n, paint: r } = e, i = r.box;
	t.open(`g`, { class: `boxes` });
	for (let t of n.boxes) db(e, t, i);
	t.close();
}
function db(e, t, n) {
	let { w: r, paint: i } = e;
	r.open(`g`, {
		class: `box`,
		"data-id": t.ast,
		"data-ast": t.ast
	}), r.leaf(`rect`, {
		class: `rect`,
		x: t.x,
		y: t.y,
		width: t.width,
		height: t.height,
		fill: t.color === void 0 ? `none` : lb(e, t.color, t.ast, `none`),
		stroke: n.stroke,
		filter: i.shadow
	}), t.label && r.label(t.label.text, _e(t.label), ve(t.label), {
		class: `text`,
		"data-id": t.ast,
		fill: n.text,
		...i.fonts.message
	}), r.close();
}
function fb(e) {
	let { w: t, layout: n } = e;
	t.open(`g`, { class: `rects` });
	for (let t of n.rects) pb(e, t);
	t.close();
}
function pb(e, t) {
	let { w: n, paint: r } = e;
	n.leaf(`rect`, {
		class: `rect`,
		"data-id": t.ast,
		"data-ast": t.ast,
		x: t.x,
		y: t.y,
		width: t.width,
		height: t.height,
		fill: lb(e, t.color, t.ast, r.rect ?? `none`)
	});
}
function mb(e) {
	let { w: t, layout: n, paint: r } = e;
	t.open(`g`, {
		class: `participants`,
		...r.fonts.actor
	});
	for (let t of n.participants) hb(e, t);
	t.close();
}
function hb(e, t) {
	let { w: n, paint: r } = e, i = r.slotOf(e.order.get(t.id) ?? 0);
	n.open(`g`, {
		class: `participant participant-${t.kind}`,
		"data-id": t.id,
		"data-ast": t.ast,
		"data-color-id": i?.id
	});
	let { x: a, y1: o, y2: s } = t.lifeline;
	s > o && n.leaf(`line`, {
		class: `actor-line`,
		"data-id": t.id,
		x1: a,
		y1: o,
		x2: a,
		y2: s,
		stroke: r.actor.line,
		"stroke-width": 2
	});
	let c = {
		w: n,
		p: t,
		paint: r.actor,
		tint: i,
		shadow: r.shadow,
		m: e.m
	};
	ab({
		...c,
		y: t.top
	}, `top`), t.bottom !== void 0 && ab({
		...c,
		y: t.bottom
	}, `bottom`), n.close();
}
function gb(e) {
	let { w: t, layout: n, paint: r } = e, i = r.activation;
	t.open(`g`, { class: `activations` });
	for (let a of n.activations) {
		let n = r.slotOf(e.order.get(a.participant) ?? 0);
		t.leaf(`rect`, {
			class: `activation${a.depth % 3}`,
			"data-id": a.ast ?? a.message ?? a.participant,
			"data-ast": a.ast,
			"data-color-id": n?.id,
			x: a.x,
			y: a.y,
			width: a.width,
			height: a.height,
			fill: n ? n.fill ?? i.opaque : i.fill,
			stroke: n?.stroke ?? i.stroke
		});
	}
	t.close();
}
function _b(e) {
	let { w: t, layout: n, paint: r } = e;
	t.open(`g`, {
		class: `fragments`,
		...r.fonts.message
	});
	for (let t of n.fragments) vb(e, t);
	t.close();
}
function vb(e, t) {
	let { w: n, paint: r } = e, i = r.frame, a = {
		class: `loopLine`,
		stroke: i.line,
		"stroke-width": 2,
		"stroke-dasharray": `2, 2`
	}, o = t.x + t.width, s = t.y + t.height;
	n.open(`g`, {
		class: `fragment fragment-${t.kind}`,
		"data-id": t.ast,
		"data-ast": t.ast
	}), n.leaf(`line`, {
		...a,
		x1: t.x,
		y1: t.y,
		x2: o,
		y2: t.y
	}), n.leaf(`line`, {
		...a,
		x1: o,
		y1: t.y,
		x2: o,
		y2: s
	}), n.leaf(`line`, {
		...a,
		x1: t.x,
		y1: s,
		x2: o,
		y2: s
	}), n.leaf(`line`, {
		...a,
		x1: t.x,
		y1: t.y,
		x2: t.x,
		y2: s
	});
	let c = t.tab, l = Math.min(7, c.height, c.width / ob);
	n.leaf(`polygon`, {
		class: `labelBox`,
		points: [
			c.x,
			c.y,
			c.x + c.width,
			c.y,
			c.x + c.width,
			c.y + c.height - l,
			c.x + c.width - l * ob,
			c.y + c.height,
			c.x,
			c.y + c.height
		],
		fill: i.tabFill,
		stroke: i.line,
		filter: r.shadow
	}), n.label(c.text, _e(c), ve(c), {
		class: `labelText`,
		"data-id": t.ast,
		fill: i.tabText
	}), t.title && n.label(t.title.text, _e(t.title), ve(t.title), {
		class: `loopText`,
		"data-id": t.ast,
		fill: i.title
	});
	for (let e of t.sections) {
		let r = e.ast ?? t.ast;
		n.open(`g`, {
			class: `loopSection`,
			"data-id": r,
			"data-ast": e.ast
		}), n.leaf(`line`, {
			...a,
			"stroke-dasharray": `3, 3`,
			x1: t.x,
			y1: e.y,
			x2: o,
			y2: e.y
		}), e.label && n.label(e.label.text, _e(e.label), ve(e.label), {
			class: `sectionTitle`,
			"data-id": r,
			fill: i.title
		}), n.close();
	}
	n.close();
}
function yb(e, t) {
	return e.lines.length < 2 ? e : t === `left` ? {
		...e,
		left: !0
	} : t === `right` ? {
		...e,
		left: !0,
		indents: e.widths.map((t, n) => e.width - t + (e.indents[n] ?? 0))
	} : e;
}
function bb(e) {
	let { w: t, layout: n, paint: r, ctx: i } = e, a = i.config.sequence?.noteAlign, o = r.note;
	t.open(`g`, {
		class: `notes`,
		...r.fonts.note
	});
	for (let e of n.notes) t.open(`g`, {
		class: `note-${e.placement}`,
		"data-id": e.ast,
		"data-ast": e.ast
	}), t.leaf(`rect`, {
		class: `note`,
		x: e.x,
		y: e.y,
		width: e.width,
		height: e.height,
		fill: o.fill,
		stroke: o.stroke,
		filter: r.shadow
	}), t.label(yb(e.label.text, a), _e(e.label), ve(e.label), {
		class: `noteText`,
		"data-id": e.ast,
		fill: o.text
	}), t.close();
	t.close();
}
function xb(e) {
	let { w: t, layout: n, paint: r, ctx: i } = e, a = i.config.sequence?.rightAngles === !0, o = i.config.sequence?.messageAlign, s = {
		line: r.signal.line,
		text: r.signal.text,
		number: r.number
	};
	t.open(`g`, {
		class: `messages`,
		...r.fonts.message
	});
	for (let r of n.messages) t.open(`g`, {
		class: `message`,
		"data-id": r.ast,
		"data-ast": r.ast
	}), r.label && t.label(yb(r.label.text, o), _e(r.label), ve(r.label), {
		class: `messageText`,
		"data-id": r.ast,
		fill: s.text
	}), v6(t, r, a, s, e.m), y6(t, r, e.columns, s.line, e.m), b6(t, r, s, e.m), t.close();
	t.close();
}
const Sb = function(e) {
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
}(`actorTextColor at color - actorLineColor alc color - signalColor sc color - signalTextColor stc color - labelBoxBkgColor lbb color - labelBoxBorderColor lbr color - labelTextColor ltc color - loopTextColor lpt color - activationBkgColor acb color - activationBorderColor acr color - sequenceNumberColor snc color - rectBkgColor rcb color - actorRadius arx length - actorGlyphBand agb length - messageEndGap meg length - labelBoxExtraHeight lbx length - actorFooterPadding afp length -`), Cb = {
	actorRadius: 6,
	actorGlyphBand: 44,
	messageEndGap: 3,
	labelBoxExtraHeight: 15,
	actorFooterPadding: 30
}, wb = {
	actorRadius: 3,
	actorGlyphBand: 0,
	messageEndGap: 0,
	labelBoxExtraHeight: 0,
	actorFooterPadding: 0
}, Tb = `darkenHsl(background, 4%)`, Eb = {
	id: `sequence`,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	detector: (e) => l6(e),
	parse: (e, t) => {
		let n = t.limits ?? b(t.config);
		return s6(e, {
			preprocessed: t.preprocessed,
			maxEdges: n.maxEdges,
			maxNodes: n.maxNodes,
			maxDepth: n.maxDepth
		});
	},
	labels: function(e) {
		let t = [
			...e.title === void 0 ? [] : [e.title],
			...e.participants.map((e) => e.label),
			...e.boxes.map((e) => e.label)
		];
		for (let n of Ei(e.statements)) if (n.kind === `message` || n.kind === `note`) t.push(n.text);
		else if (n.kind === `fragment`) for (let e of n.sections) t.push(e.label);
		return t;
	},
	layout: (e, t) => pr(e, t),
	render: (e, t, n, r) => sb(e, t, n, r),
	theme: {
		vars: Sb,
		rules: { light: {
			actorTextColor: `inline(scaleLabelColor)`,
			actorLineColor: `actorBorder`,
			signalColor: `inline(linkInkColor)`,
			signalTextColor: `inline(linkInkColor)`,
			labelBoxBkgColor: `actorBkg`,
			labelBoxBorderColor: `inline(frameBorder, actorBorder)`,
			labelTextColor: `actorTextColor`,
			loopTextColor: `actorTextColor`,
			activationBkgColor: `inline(mutedBkg)`,
			activationBorderColor: `inline(mutedBorder)`,
			sequenceNumberColor: `inline(lineTextColor)`,
			rectBkgColor: `canvasItemBkg3`
		} },
		families: {
			classic: {
				tokens: wb,
				dark: { rules: { activationBkgColor: `lightenHsl(mainBkg, 16%)` } }
			},
			redux: {
				tokens: Cb,
				rules: { rectBkgColor: Tb },
				dark: {
					rules: { rectBkgColor: `tertiaryColor` },
					values: { signalColor: `#ffffff` }
				}
			},
			indigo: {
				fallback: `redux`,
				rules: { actorLineColor: `signalColor` }
			},
			neo: {
				tokens: Cb,
				rules: { rectBkgColor: Tb },
				dark: { rules: { rectBkgColor: `tertiaryColor` } }
			}
		}
	}
};
var e8 = e({
	default: () => Eb,
	sequence: () => Eb
});
function t8(e, t) {
	let n = new Et(), r = new Et(), { outline: i, rule: a } = e.strokes, o = (e) => {
		n.add(e);
		let t = i / 2;
		r.add({
			x: e.x - t,
			y: e.y - t,
			width: e.width + i,
			height: e.height + i
		}), r.point(e.x, e.y + e.height + a / 2);
	};
	for (let e of t.sections) o(e);
	for (let e of t.periods) {
		o(e);
		for (let t of e.events) o(t);
	}
	for (let e of [...t.connectors, t.axis]) n.segment(e), r.stroke(e);
	t.title && n.add(t.title);
	let s = n.box({
		x: 0,
		y: 0
	}), c = e.padding;
	return r.add({
		x: s.x - c,
		y: s.y - c,
		width: s.width + 2 * c,
		height: s.height + 2 * c
	}), {
		...t,
		bounds: r.box({
			x: 0,
			y: 0
		})
	};
}
function n8(e, t, n, r, i, a) {
	let { lr: o } = e.m, s = t.periods.map((e, t) => {
		let n = Cr(r[t], o.wrap);
		for (let e of i[t]) n = Math.max(n, Cr(e, o.wrap));
		return n;
	}), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
	for (let r of n) {
		if (r.section === void 0) continue;
		let n = Math.max(r.periods.length, 1), i = o.pitch * n - o.sectionTrim;
		for (let e of r.periods) i += s[e];
		let a = e.measure(t.sections[r.section].text, i);
		l.set(r.section, a);
		let u = Cr(a, i) / n;
		if (u !== 0) {
			r.periods.length === 0 && c.set(r.section, u);
			for (let e of r.periods) s[e] = s[e] + u;
		}
	}
	let u = [], d = /* @__PURE__ */ new Map(), f = a;
	for (let e of n) {
		let t = f;
		e.periods.length === 0 && (f += o.pitch + (c.get(e.section ?? -1) ?? 0));
		for (let t of e.periods) d.set(t, f), f += o.pitch + s[t];
		e.section !== void 0 && u.push({
			s: e.section,
			x: t,
			span: f - t,
			periods: e.periods,
			label: l.get(e.section)
		});
	}
	return {
		extra: s,
		columnX: d,
		sectionBoxes: u
	};
}
function r8(e, t) {
	let { lr: n, common: r } = e.m, i = n.wrap + 2 * n.padding, a = r.originX + e.leftMargin, o = Ci(e, t.title), s = r.originY + o.shift, c = or(t), l = t.periods.map((t) => e.measure(t.text, n.wrap)), u = t.periods.map((t) => t.events.map((t) => e.measure(t.text, n.wrap))), d = 0;
	for (let t of l) d = Math.max(d, e.boxHeight(t, n.padding) + n.floorExtra);
	let f = 0;
	for (let r of t.sections) f = Math.max(f, e.boxHeight(e.measure(r.text, n.wrap), n.padding) + n.floorExtra);
	let p = 0;
	for (let t of u) {
		let r = 0;
		for (let i of t) r += e.boxHeight(i, n.padding);
		t.length > 0 && (r += (t.length - 1) * n.eventGap), p = Math.max(p, r);
	}
	let { extra: m, columnX: h, sectionBoxes: g } = n8(e, t, c, l, u, a), _ = g.map((e) => e.label), v = 0, y = _.map((t) => {
		let r = Math.max(e.boxHeight(t, n.padding), f);
		return v = Math.max(v, r), r;
	}), b = t.sections.length > 0 ? s + v + n.sectionGap : s, x = b + d, ee = x + n.axisGap, S = Math.max(b + n.eventLead, ee + n.eventAxisGap), C = x + (S - b) + p, w = [], T = [];
	t.periods.forEach((r, a) => {
		let o = h.get(a), s = i + m[a], c = fi(e, t, r, a), f = S, p = r.events.map((t, r) => {
			let i = u[a][r], l = Math.max(e.boxHeight(i, n.padding), n.eventMinHeight), d = {
				ast: t.ast,
				slot: c,
				label: i,
				padding: n.padding,
				x: o,
				y: f,
				width: s,
				height: l
			};
			return f += l + n.eventGap, d;
		});
		w.push({
			ast: r.ast,
			period: a,
			...r.section === void 0 ? {} : { section: r.section },
			slot: c,
			label: l[a],
			padding: n.padding,
			x: o,
			y: b,
			width: s,
			height: d,
			events: p
		});
		let g = o + s / 2;
		T.push({
			...hr(e, g, x, g, C, e.connectorWidth),
			period: a,
			slot: c
		});
	});
	let E = g.map(({ s: e, x: r, span: i, periods: a }, o) => {
		let c = _[o], l = {
			x: r,
			y: s,
			width: i - n.sectionTrim + 2 * n.padding,
			height: y[o]
		}, u = new Et().add(l);
		for (let e of a) {
			let t = w[e];
			u.add(t);
			for (let e of t.events) u.add(e);
			u.segment(T[e]);
		}
		return {
			ast: t.sections[e].ast,
			section: e,
			slot: e,
			label: c,
			padding: n.padding,
			...l,
			band: u.box(l)
		};
	}), { box: te, title: ne } = ii(e, o, E, w, T, {
		x: a,
		y: s
	}), re = Math.max(te.width + n.axisEndMargins * e.leftMargin, te.x + te.width);
	return t8(e, {
		direction: `LR`,
		sections: E,
		periods: w,
		connectors: T,
		axis: hr(e, e.leftMargin, ee, re, ee, e.axisWidth),
		...ne ? { title: ne } : {}
	});
}
function i8(e, t) {
	let { td: n, common: r } = e.m, i = 2 * n.padding, a = n.periodWrap + i, o = n.eventWrap + i, s = r.originX + e.leftMargin, c = Ci(e, t.title), l = r.originY + c.shift, u = a + n.taskAxisGap, d = o + n.eventAxisGap, f = s + u, p = f + n.eventAxisGap, m = Math.max(n.sectionMinWrap, u + d - i), h = t.periods.map((t) => e.measure(t.text, n.periodWrap)), g = t.periods.map((t) => t.events.map((t) => e.measure(t.text, n.eventWrap))), _ = t.sections.map((t) => e.measure(t.text, m)), v = 0;
	for (let t of h) v = Math.max(v, e.boxHeight(t, n.padding));
	let y = 0;
	for (let t of _) y = Math.max(y, e.boxHeight(t, n.padding));
	let b = 0;
	for (let t of g) {
		let r = 0;
		for (let i of t) r += e.boxHeight(i, n.padding);
		t.length > 0 && (r += (t.length - 1) * n.eventGap), b = Math.max(b, r);
	}
	let x = Math.max(v, b) + n.rowGap, ee = Array(t.periods.length), S = [], C = [], w = l;
	for (let r of or(t)) {
		let c = new Et(), l = w, d;
		if (r.section !== void 0) {
			let t = _[r.section], a = Math.max(e.boxHeight(t, n.padding), y), o = m + Cr(t, m) + i;
			d = {
				x: f - u,
				y: w,
				width: o,
				height: a
			}, c.add(d), l = w + a + n.sectionTaskGap;
		}
		r.periods.forEach((r, i) => {
			let s = t.periods[r], u = l + i * x, m = fi(e, t, s, r), _ = u, y = s.events.map((t, i) => {
				let a = g[r][i], s = e.boxHeight(a, n.padding), l = {
					ast: t.ast,
					slot: m,
					label: a,
					padding: n.padding,
					x: p,
					y: _,
					width: o + Cr(a, n.eventWrap),
					height: s
				}, u = _ + s / 2;
				return S.push({
					...hr(e, f, u, p, u, e.connectorWidth),
					period: r,
					event: i,
					slot: m
				}), c.add(l), _ += s + n.eventGap, l;
			}), b = a + Cr(h[r], n.periodWrap), C = {
				ast: s.ast,
				period: r,
				...s.section === void 0 ? {} : { section: s.section },
				slot: m,
				label: h[r],
				padding: n.padding,
				x: f - n.taskAxisGap - b,
				y: u,
				width: b,
				height: v,
				events: y
			};
			if (c.add(C), ee[r] = C, d) {
				let e = Math.min(d.x, C.x), t = d.x + d.width;
				for (let e of y) t = Math.max(t, e.x + e.width);
				d = {
					...d,
					x: e,
					width: t - e
				};
			}
		});
		let b = r.periods.length, T = l + x * Math.max(b, 1) - (b > 0 ? 2 * n.rowGap : 0), E = c.box({
			x: s,
			y: w
		});
		w = Math.max(T, E.y + E.height + n.rowGap), d && r.section !== void 0 && C.push({
			ast: t.sections[r.section].ast,
			section: r.section,
			slot: r.section,
			label: _[r.section],
			padding: n.padding,
			...d,
			band: c.box(d)
		});
	}
	let { content: T, title: E } = ii(e, c, C, ee, S, {
		x: s,
		y: l
	});
	E && T.add(E);
	let te = T.box({
		x: s,
		y: l
	}), ne = l - n.axisTopEm * e.fontSize;
	return E && E.x < f && E.x + E.width > f && (ne = Math.max(ne, E.y + E.height)), t8(e, {
		direction: `TD`,
		sections: C,
		periods: ee,
		connectors: S,
		axis: hr(e, f, ne, f, te.y + te.height + n.axisBottomEm * e.fontSize + n.axisBottomPad, e.axisWidth),
		...E ? { title: E } : {}
	});
}
const Y = {
	Timeline: 16,
	TimelineLR: 17,
	TimelineTD: 18,
	Title: 19,
	AccTitle: 20,
	AccTitleValue: 21,
	AccDescr: 22,
	AccDescrValue: 23,
	AccDescrMultiline: 24,
	AccDescrMultilineValue: 25,
	AccDescrMultilineEnd: 26,
	Section: 27,
	Event: 28,
	Period: 29,
	Invalid: 30,
	Eof: 31
};
Y.Timeline, Y.TimelineLR, Y.TimelineTD, Y.Title, Y.AccTitle, Y.AccTitleValue, Y.AccDescr, Y.AccDescrValue, Y.AccDescrMultilineValue, Y.Section, Y.Event, Y.Period, Y.Invalid, Y.Eof, O.Newline, O.Error;
const a8 = {
	INITIAL: 0,
	acc_title: 1,
	acc_descr: 2,
	acc_descr_multiline: 3
}, o8 = [
	`INITIAL`,
	`acc_title`,
	`acc_descr`,
	`acc_descr_multiline`
], s8 = {
	charsPerToken: 8,
	crlf: `keep`,
	dropSpace: !0
};
function c8(e, t, n, r) {
	return new l8(e, t, n, s8).run(r);
}
var l8 = class extends pe {
	valueAt = 0;
	prepare(e) {
		return ct(e);
	}
	run(e) {
		let { text: t, n } = this;
		if (this.trim(), e === void 0) for (; this.p < n;) this.step(t.charCodeAt(this.p));
		else {
			for (; this.p < n;) {
				let n = this.source(this.p), r = this.state, i = this.stack.length;
				this.step(t.charCodeAt(this.p));
				let a = this.source(this.p);
				if (this.stack.length > i) e.lexed(n, this.valueAt, o8[r] ?? ``), e.lexed(this.valueAt, a, o8[this.state] ?? ``);
				else {
					let t = +(r === a8.acc_title || r === a8.acc_descr);
					e.lexed(n, a + t, o8[r] ?? ``);
				}
			}
			e.lexed(this.src.length, this.src.length, o8[this.state] ?? ``);
		}
		return this.emit(this.endKind(), this.len, this.len), this.trivia(this.src.length + 1), this.w.finish(this.src);
	}
	endKind() {
		switch (this.state) {
			case a8.acc_title: return Y.AccTitleValue;
			case a8.acc_descr: return Y.AccDescrValue;
			case a8.acc_descr_multiline: return Y.AccDescrMultilineValue;
			default: return Y.Eof;
		}
	}
	charEnd(e) {
		if (this.raw.charCodeAt(e) !== 13 || this.raw.charCodeAt(e + 1) !== 10) return e + 1;
		let t = this.offsets;
		return !t || t.source(e + 1) === t.source(e) + 1 ? e + 2 : e + 1;
	}
	space(e) {
		return m(this.text.charCodeAt(e)) ? this.charEnd(e) : -1;
	}
	step(e) {
		switch (this.state) {
			case a8.INITIAL:
				this.initial(e);
				return;
			case a8.acc_title:
			case a8.acc_descr:
				this.accValue();
				return;
			default: this.accDescrMultiline(e);
		}
	}
	initial(e) {
		let { text: t, p: n } = this;
		if (e === 37 && t.charCodeAt(n + 1) !== 123) {
			this.emit(O.Comment, n, this.lineEnd(n));
			return;
		}
		let r = this.charEnd(n);
		if (e !== 125 && t.charCodeAt(r) === 37 && t.charCodeAt(r + 1) === 37) {
			this.emit(O.Comment, n, this.lineEnd(r));
			return;
		}
		if (e === 10) {
			let e = n + 1;
			for (; t.charCodeAt(e) === 10;) e++;
			this.emit(O.Newline, n, e);
			return;
		}
		if (m(e)) {
			this.p = this.spaces(n);
			return;
		}
		if (e === 35) {
			this.emit(O.Comment, n, this.lineEnd(n));
			return;
		}
		let i = ut(e);
		if (i === 116 && (this.header() || this.title()) || i === 97 && this.acc() || i === 115 && this.section()) return;
		if (e === 58) {
			this.event() || this.emit(Y.Invalid, n, n + 1);
			return;
		}
		let a = n + 1;
		for (; a < this.n;) {
			let e = t.charCodeAt(a);
			if (e === 35 || e === 58 || e === 10) break;
			a++;
		}
		this.emit(Y.Period, n, a);
	}
	header() {
		let { text: e, p: t } = this;
		if (!this.literal(`timeline`, t)) return !1;
		let n = t + 8, r = n;
		for (; e.charCodeAt(r) === 32 || e.charCodeAt(r) === 9;) r++;
		return r > n && (this.literal(`lr`, r) || this.literal(`td`, r)) && !h(e.charCodeAt(r + 2)) ? (this.emit(ut(e.charCodeAt(r)) === 108 ? Y.TimelineLR : Y.TimelineTD, t, r + 2), !0) : !h(e.charCodeAt(n)) && (this.emit(Y.Timeline, t, n), !0);
	}
	title() {
		if (!this.literal(`title`, this.p)) return !1;
		let e = this.space(this.p + 5);
		if (e === -1) return !1;
		let t = this.lineEnd(e);
		return t !== e && (this.emit(Y.Title, this.p, t), !0);
	}
	section() {
		let { text: e, p: t } = this;
		if (!this.literal(`section`, t)) return !1;
		let n = this.space(t + 7);
		if (n === -1) return !1;
		let r = n;
		for (; r < this.n;) {
			let t = e.charCodeAt(r);
			if (t === 58 || t === 10) break;
			r++;
		}
		return r !== n && (this.emit(Y.Section, t, r), !0);
	}
	event() {
		let { text: e, p: t } = this, n = this.space(t + 1);
		if (n === -1) return !1;
		let r = n;
		for (; r < this.n;) {
			let t = e.charCodeAt(r);
			if (t === 10 || t === 58 && m(e.charCodeAt(r + 1))) break;
			r++;
		}
		return r !== n && (this.emit(Y.Event, t, r), !0);
	}
	acc() {
		let { text: e, p: t } = this, n = this.literal(`acctitle`, t);
		if (!n && !this.literal(`accdescr`, t)) return !1;
		let r = this.spaces(t + 8), i = e.charCodeAt(r);
		return this.valueAt = this.source(r + 1), i === 58 ? (this.emit(n ? Y.AccTitle : Y.AccDescr, t, this.spaces(r + 1)), this.pushState(n ? a8.acc_title : a8.acc_descr), !0) : n || i !== 123 ? !1 : (this.emit(Y.AccDescrMultiline, t, r + 1, this.spaces(r + 1)), this.pushState(a8.acc_descr_multiline), !0);
	}
	accValue() {
		let e = this.state === a8.acc_title ? Y.AccTitleValue : Y.AccDescrValue;
		this.popState(), this.emit(e, this.p, this.lineEnd(this.p));
	}
	accDescrMultiline(e) {
		let { text: t, p: n } = this;
		if (e === 125) {
			this.popState(), this.emit(Y.AccDescrMultilineEnd, n, n + 1);
			return;
		}
		let r = t.indexOf(`}`, n);
		this.emit(Y.AccDescrMultilineValue, n, r === -1 ? this.n : r);
	}
};
const u8 = [
	Y.Timeline,
	Y.TimelineLR,
	Y.TimelineTD
], d8 = {
	[Y.Timeline]: `LR`,
	[Y.TimelineLR]: `LR`,
	[Y.TimelineTD]: `TD`
}, f8 = M(O.Comment, O.Directive, O.Space), p8 = [
	Y.Period,
	Y.Event,
	Y.Section,
	Y.Title,
	Y.AccTitle,
	Y.AccDescr,
	Y.AccDescrMultiline
], m8 = [Y.TimelineLR, Y.TimelineTD], h8 = M(Y.AccDescrMultilineEnd, Y.Invalid), g8 = ["`timeline`"], _8 = [`text`], v8 = [
	"a time period such as `2002`",
	"an event such as `: LinkedIn`",
	"a statement such as `section` or `title`"
];
function y8(e, t = {}) {
	return new b8(e, t).parse();
}
var b8 = class {
	src;
	options;
	pre;
	view;
	st = new le();
	c;
	probe;
	children = [];
	sections = [];
	periods = [];
	items = 0;
	direction = `LR`;
	title;
	accTitle = ``;
	accDescr = ``;
	endReported = !1;
	headerSeen = !1;
	openSection;
	constructor(e, t) {
		this.src = e, this.options = t;
		let n = this.pre = t.preprocessed ?? y(e);
		if (t.preprocessed || this.st.diagnostics.list.push(...n.diagnostics), this.view = yt(e, n.bodyStart, n.directives.map((e) => e.range)), t.probe === void 0) {
			this.c = new he(c8(e, n.bodyStart, this.view), f8);
			return;
		}
		let r = this.probe = new ue(e, t.probe, h8);
		n.frontMatter && r.offset < n.bodyStart && r.outside(`frontMatter`), this.c = new de(c8(e, n.bodyStart, this.view, r), r, f8);
	}
	parse() {
		this.header(), this.document(), this.closeSection(this.src.length);
		let { st: e, pre: t, src: n } = this, r = {
			direction: this.direction,
			accTitle: this.accTitle,
			accDescr: this.accDescr,
			sections: this.sections,
			periods: this.periods,
			warnings: e.diagnostics.list.filter((e) => e.severity === `warning`)
		}, i = this.title, a = t.frontMatter?.title;
		i !== void 0 && (i.trim() !== `` || a === void 0) ? r.title = i : a !== void 0 && (r.title = a);
		let o = {
			id: `doc`,
			type: `Document`,
			range: {
				start: t.bodyStart,
				end: n.length
			},
			children: this.children
		};
		return e.result(r, o, this.c.tokens, this.options, this.probe);
	}
	raw(e = this.c.pos) {
		let t = this.c.tokens;
		return Ce(this.src, t.start[e] ?? 0, t.end[e] ?? 0, this.view);
	}
	range(e) {
		let t = this.c.tokens;
		return {
			start: t.start[e] ?? 0,
			end: t.end[e] ?? 0
		};
	}
	add(e, t) {
		this.st.statement(t, e.range), this.children.push(e);
	}
	statementId() {
		return this.st.ids.statement(`st`);
	}
	found() {
		let e = this.c.kind;
		if (e === O.EOF || e === Y.Eof) return `the end of the text`;
		if (e === O.Newline) return `a line break`;
		let t = this.raw().trim(), n = /^[^\n\r]*/.exec(t)?.[0] ?? ``, r = n.length > 24 ? n.slice(0, 24) : n;
		return r.length < t.length ? `\`${r}…\`` : `\`${t}\``;
	}
	fail(e, t, n = this.c.range) {
		throw this.st.diagnostics.unexpected(`UNEXPECTED`, n, e, this.found(), void 0, t), A;
	}
	recover() {
		let { c: e } = this;
		for (e.recovering();;) {
			let t = e.kind;
			if (t === O.EOF || t === Y.Eof || t === O.Newline) return;
			let n = e.start;
			if (e.next(), this.breaksIn(n, e.start)) return;
		}
	}
	breaksIn(e, t) {
		for (let n = e; n < t; n++) {
			let e = this.src.charCodeAt(n);
			if (e === 10 || e === 13) return !0;
		}
		return !1;
	}
	statement(e) {
		try {
			e();
		} catch (e) {
			if (e !== A) throw e;
			this.recover();
		}
	}
	header() {
		this.statement(() => {
			let { c: e } = this;
			e.tested(u8), u8.includes(e.kind) || this.fail(g8, "a timeline starts with `timeline`, `timeline LR` or `timeline TD`"), this.takeHeader();
		});
	}
	takeHeader() {
		let { c: e } = this;
		this.headerSeen = !0;
		let t = e.kind === Y.Timeline;
		this.direction = d8[e.kind] ?? `LR`;
		let n = e.next(), r = this.probe;
		t && r && !this.breaksIn(e.tokens.end[n] ?? 0, Math.min(e.start, r.offset)) && e.tested(m8), this.add({
			id: this.statementId(),
			type: `Header`,
			range: this.range(n),
			direction: this.direction
		}, `header`);
	}
	document() {
		let { c: e } = this;
		for (;;) {
			let t = e.kind;
			if (e.tested(this.headerSeen ? p8 : u8), t === O.EOF) break;
			if (t === Y.Eof) return;
			t === O.Newline ? e.next() : this.statement(() => this.line());
		}
		this.endReported || this.endsInValue();
	}
	endsInValue() {
		let e = this.c.tokens;
		for (let t = e.length - 1; t >= 0; t--) {
			let n = e.kind[t] ?? 0;
			if (n === Y.AccDescrMultiline) return this.unclosedDescription(e.start[t] ?? 0);
			if (n === Y.AccTitle || n === Y.AccDescr) return this.emptyValueAtEnd(n, this.range(t));
		}
	}
	emptyValueAtEnd(e, t) {
		this.endReported = !0;
		let n = e === Y.AccTitle ? `accTitle` : `accDescr`, r = t.start;
		for (; r < t.end && !this.breaksIn(r, r + 1);) r++;
		let i = {
			start: r,
			end: r
		}, a = `write it as \`${n}: <text>\``;
		this.st.diagnostics.unexpected(`UNEXPECTED`, i, _8, `the end of the text`, void 0, a);
	}
	unclosedDescription(e) {
		this.endReported = !0, this.st.diagnostics.error(`UNCLOSED_DESCRIPTION`, "Unclosed description: the `accDescr {` has no closing `}`. Add `}` after the description.", {
			start: e,
			end: Math.min(this.src.length, e + 8)
		});
	}
	line() {
		let e = this.c.kind;
		e === Y.Period ? this.period() : e === Y.Event ? this.event() : e === Y.Section ? this.section() : e === Y.Title ? this.titleStatement() : e === Y.AccTitle || e === Y.AccDescr ? this.accStatement(e) : e === Y.AccDescrMultiline ? this.multilineDescription() : e === Y.AccDescrMultilineValue || e === Y.AccDescrMultilineEnd ? this.c.next() : u8.includes(e) ? this.headerSeen ? this.fail(v8, "`timeline` starts the diagram and comes only once") : this.takeHeader() : this.fail(v8, e === Y.Invalid ? "an event is `:`, a blank and its text, e.g. `2002 : LinkedIn`" : void 0);
	}
	checkNodes(e) {
		s(this.st.diagnostics, `maxNodes`, ++this.items, this.options.maxNodes, `sections, periods and events`, e);
	}
	period() {
		let e = this.c.next(), t = this.periods.length + 1, n = this.raw(e), r = this.sections.length - 1, i = {
			ast: `per:${t}`,
			text: n,
			...r >= 0 ? { section: r } : {},
			events: []
		};
		this.periods.push(i);
		let a = this.range(e);
		this.checkNodes(a), this.add({
			id: i.ast,
			type: `Period`,
			range: a,
			text: n
		}, `period`);
	}
	event() {
		let e = this.c.next(), t = this.raw(e).slice(2), n = this.range(e), r = this.periods.length - 1, i = this.periods[r], a = {
			id: ``,
			type: `Event`,
			range: n,
			text: t
		};
		if (i) a.id = `ev:${r + 1}.${i.events.length + 1}`, a.period = r, i.events.push({
			ast: a.id,
			text: t
		}), this.checkNodes(n);
		else {
			a.id = this.statementId();
			let e = this.children[this.children.length - 1], t = e?.type === `Section` && /^section[\n\r]/i.test(this.src.slice(e.range.start));
			this.st.diagnostics.error(`TIMELINE_EVENT_BEFORE_PERIOD`, `An event needs a time period before it: write it as \`<period> : <event>\`, e.g. \`2002 : LinkedIn\`${t ? "; a bare `section` takes the next line as its name" : ``}.`, n);
		}
		this.add(a, `event`);
	}
	section() {
		let e = this.c.next(), t = this.sections.length + 1, n = this.raw(e).slice(8), r = this.range(e);
		this.closeSection(r.start, !0), this.sections.push({
			ast: `sec:${t}`,
			text: n
		}), this.checkNodes(r), this.children.push({
			id: `sec:${t}`,
			type: `Section`,
			range: r,
			text: n
		}), this.openSection = this.st.beginStatement(`section`, r.start), this.openSection.range.end = r.end;
	}
	closeSection(e, t = !1) {
		let n = this.openSection;
		if (!n) return;
		this.openSection = void 0;
		let r = e;
		if (t) for (; r > n.range.end && !this.breaksIn(r - 1, r);) r--;
		this.st.endStatement(n, Math.max(r, n.range.end));
	}
	titleStatement() {
		let e = this.c.next(), t = {
			id: this.statementId(),
			type: `Title`,
			range: this.range(e),
			text: this.raw(e).slice(6)
		};
		this.title = t.text, this.add(t, `title`);
	}
	accStatement(e) {
		let { c: t } = this, n = t.next(), r = t.next();
		if (t.kind === O.EOF) throw this.emptyValueAtEnd(e, this.range(n)), A;
		let i = e === Y.AccTitle, a = x8(this.raw(r).trim(), i), o = {
			id: this.statementId(),
			type: i ? `AccTitle` : `AccDescr`,
			range: {
				start: this.range(n).start,
				end: this.range(r).end
			},
			text: a
		};
		i ? this.accTitle = a : this.accDescr = a, this.add(o, i ? `accTitle` : `accDescr`);
	}
	multilineDescription() {
		let { c: e } = this, t = e.next(), n;
		if (e.kind === Y.AccDescrMultilineValue) {
			let r = e.next();
			if (e.kind !== Y.AccDescrMultilineEnd) throw this.unclosedDescription(this.range(t).start), A;
			n = x8(this.raw(r).trim(), !1);
		}
		let r = e.next();
		n !== void 0 && (this.accDescr = n), this.add({
			id: this.statementId(),
			type: `AccDescr`,
			range: {
				start: this.range(t).start,
				end: this.range(r).end
			},
			text: n ?? ``
		}, `accDescr`);
	}
};
function x8(e, t) {
	return t ? e : e.replace(/\n\s+/g, `
`);
}
function S8(e, t = y(e)) {
	return e.startsWith(`timeline`, c(e, t));
}
function C8(e, t, n, r) {
	let i = [...t.sections.map((e) => e.slot), ...t.periods.flatMap((e) => [e.slot, ...e.events.map((e) => e.slot)])], a = {
		w: r,
		model: e,
		layout: t,
		ctx: n,
		paint: wr(n, t.title !== void 0, i)
	};
	ea(n), w8(a), t.direction === `TD` && ix(a), function(e) {
		let { paint: t } = e;
		for (let n of e.layout.sections) E8(e, n, t.box(n.slot), t.labelOffset(n.padding), n.ast);
	}(a), tx(a), ax(a), t.direction === `LR` && ix(a), r.close();
}
function w8({ w: e, layout: t, ctx: n, model: r }) {
	let { theme: i, config: a } = n, o = i.font(), s = i.length(`fontSize`);
	dt(e, n, {
		name: `timeline`,
		viewBox: t.bounds,
		maxWidth: a.timeline?.useMaxWidth !== !1,
		title: r.accTitle,
		desc: r.accDescr,
		attrs: {
			"font-family": o,
			"font-size": s
		}
	});
}
const T8 = (e) => e % 12 - 1;
function E8(e, t, n, r, i) {
	let { w: a } = e, o = T8(t.slot);
	a.open(`g`, {
		class: `timeline-node section-${o}`,
		"data-id": t.ast,
		"data-ast": i,
		"data-color-id": n.colorId
	}), a.leaf(`path`, {
		class: `node-bkg`,
		d: ex(e, t),
		fill: n.fill,
		stroke: n.stroke,
		"stroke-width": n.strokeWidth,
		filter: n.stroke === void 0 ? void 0 : e.paint.shadow
	});
	let s = t.y + t.height;
	n.rule && a.leaf(`line`, {
		class: `node-line-${o}`,
		x1: t.x,
		y1: s,
		x2: t.x + t.width,
		y2: s,
		stroke: n.rule.stroke,
		"stroke-width": n.rule.width
	});
	let c = t.label, l = +e.ctx.theme.number(`fontSize`), u = t.y + r + l - c.lineHeight / 2;
	a.label(c, t.x + t.width / 2, u + c.height / 2, {
		"data-id": t.ast,
		fill: n.text,
		...e.paint.label
	}), a.close();
}
function ex(e, t) {
	let n = Math.max(0, Math.min(e.paint.radius, t.width / 2, t.height / 2)), r = t.x + t.width, i = t.y + t.height, a = e.w.path().moveTo(t.x, i);
	return n > 0 ? a.lineTo(t.x, t.y + n).quadTo(t.x, t.y, t.x + n, t.y).lineTo(r - n, t.y).quadTo(r, t.y, r, t.y + n) : a.lineTo(t.x, t.y).lineTo(r, t.y), a.lineTo(r, i).close().done();
}
function tx(e) {
	let { w: t, layout: n, paint: r } = e, i = /* @__PURE__ */ new Map();
	for (let e of n.connectors) {
		let t = i.get(e.period) ?? [];
		t.push(e), i.set(e.period, t);
	}
	n.periods.forEach((a, o) => {
		let s = i.get(o) ?? [];
		t.open(`g`, {
			class: `taskWrapper`,
			"data-id": a.ast,
			"data-ast": a.ast
		}), E8(e, a, r.box(a.slot), r.labelOffset(a.padding)), t.close();
		let c = /* @__PURE__ */ new Map();
		if (n.direction === `LR`) for (let t of s) nx(e, t, a.ast);
		else for (let e of s) {
			let t = c.get(e.event ?? -1) ?? [];
			t.push(e), c.set(e.event ?? -1, t);
		}
		a.events.forEach((n, i) => {
			t.open(`g`, {
				class: `eventWrapper`,
				"data-id": n.ast,
				"data-ast": n.ast
			}), E8(e, n, r.event(n.slot), r.eventLabelOffset(n.padding)), t.close();
			for (let t of c.get(i) ?? []) nx(e, t, n.ast);
		});
	});
}
function nx(e, t, n) {
	e.w.open(`g`, {
		class: `lineWrapper`,
		"data-id": n
	}), rx(e, t, !0), e.w.close();
}
function rx(e, t, n) {
	let { w: r, paint: i } = e;
	r.leaf(`line`, {
		x1: t.x1,
		y1: t.y1,
		x2: t.x2,
		y2: t.y2,
		stroke: i.line,
		"stroke-width": t.width,
		"stroke-dasharray": n ? `5, 5` : void 0
	});
	let { tip: a, left: o, right: s } = t.arrow;
	r.leaf(`path`, {
		class: `arrowhead`,
		d: r.path().moveTo(o.x, o.y).lineTo(a.x, a.y).lineTo(s.x, s.y).close().done(),
		fill: i.line
	});
}
function ix(e) {
	e.w.open(`g`, { class: `lineWrapper` }), rx(e, e.layout.axis, !1), e.w.close();
}
function ax(e) {
	let t = e.layout.title;
	if (!t) return;
	let { common: n } = un, r = e.ctx.theme.number(`fontSize`), i = ie(n.titleFontSize, r);
	e.w.label({
		...t.text,
		left: !0
	}, t.x + t.text.width / 2, t.y + t.height / 2, {
		class: `timeline-title`,
		fill: e.paint.title,
		"font-size": i,
		"font-weight": String(n.titleFontWeight)
	});
}
const ox = function(e) {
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
}(`timelineRadius tlr length - timelineLabelOffset tlo padding - timelineEventLabelShift tle length - timelineScaleColors tls flag - timelineTintedBoxes tlt flag - timelineSlotFill0 tlf0 color - timelineSlotFill1 tlf1 color - timelineSlotFill2 tlf2 color - timelineSlotFill3 tlf3 color - timelineSlotFill4 tlf4 color - timelineSlotFill5 tlf5 color - timelineSlotFill6 tlf6 color - timelineSlotFill7 tlf7 color - timelineSlotFill8 tlf8 color - timelineSlotFill9 tlf9 color - timelineSlotFill10 tlf10 color - timelineSlotFill11 tlf11 color - timelineSlotBorder0 tlb0 color - timelineSlotBorder1 tlb1 color - timelineSlotBorder2 tlb2 color - timelineSlotBorder3 tlb3 color - timelineSlotBorder4 tlb4 color - timelineSlotBorder5 tlb5 color - timelineSlotBorder6 tlb6 color - timelineSlotBorder7 tlb7 color - timelineSlotBorder8 tlb8 color - timelineSlotBorder9 tlb9 color - timelineSlotBorder10 tlb10 color - timelineSlotBorder11 tlb11 color -`), sx = (e, t) => Object.fromEntries(Array.from({ length: 12 }, (e, t) => t).flatMap((n) => [[`timelineSlotFill${n}`, e(n)], [`timelineSlotBorder${n}`, t(n)]])), cx = sx(() => `mainBkg`, (e) => `slot(borderColorArray, ${e}, nodeBorder)`), lx = sx(oa, aa), ux = {
	id: `timeline`,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	detector: (e) => S8(e),
	parse: (e, t) => y8(e, {
		preprocessed: t.preprocessed,
		maxNodes: (t.limits ?? b(t.config)).maxNodes
	}),
	labels: function(e) {
		return [
			...e.title === void 0 ? [] : [e.title],
			...e.sections.map((e) => e.text),
			...e.periods.flatMap((e) => [e.text, ...e.events.map((e) => e.text)])
		];
	},
	theme: {
		vars: ox,
		rules: { light: cx },
		families: {
			classic: { tokens: {
				timelineRadius: 5,
				timelineLabelOffset: `0.5 * padding`,
				timelineEventLabelShift: 0,
				timelineScaleColors: !0,
				timelineTintedBoxes: !1
			} },
			redux: { tokens: {
				timelineRadius: 0,
				timelineLabelOffset: `padding`,
				timelineEventLabelShift: 3,
				timelineScaleColors: !1,
				timelineTintedBoxes: !1
			} },
			indigo: {
				fallback: `redux`,
				tokens: { timelineTintedBoxes: !0 },
				rules: lx
			},
			neo: { fallback: `classic` }
		}
	},
	layout: (e, t) => function(e, t) {
		let n = tr(t);
		return e.direction === `TD` ? i8(n, e) : r8(n, e);
	}(e, t),
	render: (e, t, n, r) => C8(e, t, n, r)
};
var dx = e({
	default: () => ux,
	timeline: () => ux
});
const fx = (e, t) => ({
	op: `M`,
	x: e,
	y: t
}), X = (e, t) => ({
	op: `L`,
	x: e,
	y: t
}), px = (e, t, n, r) => ({
	op: `A`,
	r: e,
	sweep: t,
	x: n,
	y: r
});
function mx(e, t, n) {
	let { arrow: r } = e.m, i = t.direction, a = t.commits, o = new Map(a.map((e, t) => [e.id, t])), s = [];
	if (e.showBranches) for (let t of n.lanes) s.push(i === `LR` ? t + e.g.laneOffset : t);
	let c = (e, t) => {
		for (let n = 0, i = t;; n++) {
			let t = e + Math.abs(e - i) / 2;
			if (n > r.laneTries) return t;
			if (s.every((e) => Math.abs(e - t) >= r.laneGap)) return s.push(t), t;
			i -= Math.abs(e - i) / r.laneShrink;
		}
	}, l = (e, t, n, r) => {
		let o = (i === `LR` ? n.y < r.y : n.x < r.x) ? t.branch : e.branch;
		return a.some((n) => n.seq > e.seq && n.seq < t.seq && n.branch === o);
	}, u = [];
	return a.forEach((e, t) => {
		for (let [s, d] of e.parents.entries()) {
			let f = o.get(d);
			if (f === void 0 || f === t || e.parents.indexOf(d) !== s) continue;
			let p = a[f], m = n.points[f], h = n.points[t], g = e.type === `MERGE` && p.id !== e.parents[0], _ = g ? n.laneOf[f] : n.laneOf[t], v = l(p, e, m, h), y;
			if (v) {
				let e = r.reroutedRadius, t = m.y < h.y ? c(m.y, h.y) : c(h.y, m.y), a = m.x < h.x ? c(m.x, h.x) : c(h.x, m.x);
				if (i !== `LR`) {
					let t = i === `TB` ? 1 : -1, [r, o] = i === `TB` ? [1, 0] : [0, 1];
					m.x < h.x ? y = [
						fx(m.x, m.y),
						X(a - e, m.y),
						px(e, r, a, m.y + t * e),
						X(a, h.y - t * e),
						px(e, o, a + e, h.y),
						X(h.x, h.y)
					] : (_ = n.laneOf[f], y = [
						fx(m.x, m.y),
						X(a + e, m.y),
						px(e, o, a, m.y + t * e),
						X(a, h.y - t * e),
						px(e, r, a - e, h.y),
						X(h.x, h.y)
					]);
				} else m.y < h.y ? y = [
					fx(m.x, m.y),
					X(m.x, t - e),
					px(e, 0, m.x + e, t),
					X(h.x - e, t),
					px(e, 1, h.x, t + e),
					X(h.x, h.y)
				] : (_ = n.laneOf[f], y = [
					fx(m.x, m.y),
					X(m.x, t + e),
					px(e, 1, m.x + e, t),
					X(h.x - e, t),
					px(e, 0, h.x, t - e),
					X(h.x, h.y)
				]);
			} else y = hx(i, m, h, g, r.radius);
			u.push({
				from: p.id,
				to: e.id,
				lane: _,
				rerouted: v,
				path: y
			});
		}
	}), u;
}
function hx(e, t, n, r, i) {
	let a = fx(t.x, t.y), o = X(n.x, n.y);
	if (e === `LR`) {
		if (t.y === n.y) return [a, o];
		let e = t.y < n.y ? 1 : -1;
		return r ? [
			a,
			X(n.x - i, t.y),
			px(i, +(e > 0), n.x, t.y + e * i),
			o
		] : [
			a,
			X(t.x, n.y - e * i),
			px(i, e > 0 ? 0 : 1, t.x + i, n.y),
			o
		];
	}
	if (t.x === n.x) return [a, o];
	let s = e === `TB` ? 1 : -1, c = t.x < n.x, l = c ? 1 : -1, u = +(c === (e === `TB`)), d = u === 1 ? 0 : 1;
	return r ? [
		a,
		X(t.x, n.y - s * i),
		px(i, d, t.x + l * i, n.y),
		o
	] : [
		a,
		X(n.x - l * i, t.y),
		px(i, u, n.x, t.y + s * i),
		o
	];
}
const gx = {
	axis: {
		step: 40,
		offset: 10,
		start: 30,
		lanePitch: 50,
		rotatedLanePitch: 40,
		laneLift: 2
	},
	commitLabel: {
		baseline: 25,
		boxTop: 13.5,
		pad: 2,
		sideText: 16,
		sideBox: 5,
		sideTop: 12,
		angle: -45,
		shiftX: -7.5,
		shiftXPad: 10,
		shiftUnit: 25,
		shiftXRate: 9.5,
		shiftY: 10,
		shiftYRate: 8.5
	},
	tag: {
		baseline: 16,
		middle: 19.2,
		step: 20,
		padX: 4,
		padY: 2,
		hole: 1.5,
		angle: 45,
		sideShift: 12,
		sideTextShift: 14,
		sideBody: 10,
		sideTextX: 5,
		sideTextBaseline: 3
	},
	branchLabel: {
		boxLeft: 4,
		shiftX: -19,
		boxExtraX: 18,
		boxExtraY: 4,
		rotatedShift: 30,
		textRise: 2,
		sideBox: 10,
		sideText: 5,
		labelGap: 10
	},
	arrow: {
		reroutedRadius: 10,
		radius: 20,
		laneGap: 10,
		laneTries: 5,
		laneShrink: 5
	},
	common: {
		titleFontSize: 18,
		titleFontWeight: 400,
		tagFontWeight: 400,
		titleTopMargin: 25,
		diagramPadding: 8
	}
}, _x = {
	commitRadius: `gitCommitRadius`,
	laneShift: `gitLaneShift`,
	branchLabelPaddingX: `gitBranchLabelPaddingX`,
	branchLabelPaddingY: `gitBranchLabelPaddingY`,
	branchLabelRadius: `gitBranchLabelRadius`,
	branchLabelShiftX: `gitBranchLabelShiftX`,
	branchLabelOffsetY: `gitBranchLabelOffsetY`,
	arrowWidth: `gitArrowWidth`
};
function vx(e) {
	let t = (t) => e.number(t), n = _x;
	return {
		commitRadius: t(n.commitRadius),
		laneOffset: t(n.laneShift) - gx.axis.laneLift,
		branchLabelPaddingX: t(n.branchLabelPaddingX),
		branchLabelPaddingY: t(n.branchLabelPaddingY),
		branchLabelRadius: t(n.branchLabelRadius),
		branchLabelOffsetX: -t(n.branchLabelShiftX),
		branchLabelOffsetY: t(n.branchLabelOffsetY),
		arrowWidth: t(n.arrowWidth)
	};
}
function yx(e) {
	let t = gx, n = e.config.gitGraph ?? {}, r = st(`GIT_CONFIG_IGNORED`, e.warn), { theme: i, measurer: a } = e, o = i.value(`fontFamily`), s = nt(i.value(`fontWeight`), 700, 400), c = (e) => {
		let t = i.number(e);
		return Number.isFinite(t) && t > 0 ? t : i.number(`fontSize`);
	};
	return {
		m: t,
		g: vx(i),
		showCommitLabel: n.showCommitLabel !== !1,
		showBranches: n.showBranches !== !1,
		rotateCommitLabel: n.rotateCommitLabel !== !1,
		parallelCommits: n.parallelCommits === !0,
		titleTopMargin: r(n.titleTopMargin, t.common.titleTopMargin, `gitGraph.titleTopMargin`),
		diagramPadding: r(n.diagramPadding, t.common.diagramPadding, `gitGraph.diagramPadding`),
		lineWidth: i.number(`strokeWidth`),
		fonts: {
			branch: {
				family: o,
				size: i.number(`fontSize`),
				weight: s
			},
			commit: {
				family: o,
				size: c(`commitLabelFontSize`),
				weight: s
			},
			tag: {
				family: o,
				size: c(`tagLabelFontSize`),
				weight: t.common.tagFontWeight
			},
			title: {
				family: o,
				size: t.common.titleFontSize,
				weight: t.common.titleFontWeight
			}
		},
		text(e, t, n = 0, r = 0) {
			let i = e.map(re), { ascent: o, lineHeight: s } = a.metrics(t), c = 0;
			for (let e of i) c = Math.max(c, a.width(e, t, 0));
			return {
				lines: i,
				font: t,
				x: n,
				y: r,
				width: c,
				height: i.length * s,
				lineHeight: s,
				baseline: o
			};
		}
	};
}
const bx = (e, t, n) => ({
	...e,
	x: t,
	y: n - e.baseline
}), xx = Math.PI / 180;
function Sx(e, t) {
	if (!e) return t;
	let n = e.angle * xx, r = Math.cos(n), i = Math.sin(n), a = t.x - e.cx, o = t.y - e.cy;
	return {
		x: e.cx + a * r - o * i + e.dx,
		y: e.cy + a * i + o * r + e.dy
	};
}
const Cx = (e) => [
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
var wx = class {
	x1 = 1 / 0;
	y1 = 1 / 0;
	x2 = -1 / 0;
	y2 = -1 / 0;
	point(e, t = 0) {
		return this.x1 = Math.min(this.x1, e.x - t), this.y1 = Math.min(this.y1, e.y - t), this.x2 = Math.max(this.x2, e.x + t), this.y2 = Math.max(this.y2, e.y + t), this;
	}
	rect(e, t) {
		for (let n of Cx(e)) this.point(Sx(t, n));
		return this;
	}
	get empty() {
		return this.x1 > this.x2;
	}
	box(e = 0) {
		return this.empty ? {
			x: -e,
			y: -e,
			width: 2 * e,
			height: 2 * e
		} : {
			x: this.x1 - e,
			y: this.y1 - e,
			width: this.x2 - this.x1 + 2 * e,
			height: this.y2 - this.y1 + 2 * e
		};
	}
};
function Tx(e, t, n) {
	let r = e.m.branchLabel;
	if (t === `LR`) {
		let t = n.height + r.boxExtraY + e.g.branchLabelPaddingY;
		return {
			start: e.g.laneOffset - t / 2,
			size: t
		};
	}
	return {
		start: -n.width / 2 - r.sideBox + e.g.branchLabelOffsetX,
		size: n.width + r.boxExtraX + e.g.branchLabelPaddingX
	};
}
function Ex(e, t, n) {
	let { axis: r, branchLabel: i } = e.m, a = e.g, o = t.direction;
	return t.branches.map((t, s) => {
		let c = n.lanes[s], l = {
			branch: t.name,
			index: s,
			pos: c
		};
		if (!e.showBranches) return l;
		let u = n.names[s], d = o === `LR` ? c + a.laneOffset : c, f = u.width + i.boxExtraX + a.branchLabelPaddingX, p = u.height + i.boxExtraY + a.branchLabelPaddingY, m = Tx(e, o, u), h, g;
		if (o === `LR`) {
			let t = e.rotateCommitLabel ? i.rotatedShift : 0;
			h = {
				x: -u.width - i.boxLeft - t + i.shiftX,
				y: c + m.start,
				width: f,
				height: p
			}, g = h.x + (f - u.width) / 2;
		} else {
			let e = o === `TB` ? 0 - a.branchLabelOffsetY : n.maxPos + a.branchLabelOffsetY;
			h = {
				x: c + m.start,
				y: e,
				width: f,
				height: p
			}, g = c - u.width / 2 - i.sideText;
		}
		let _ = h.y + (p - u.height) / 2 - i.textRise, v = bx(u, g, _ + u.font.size), [y, b] = o === `BT` ? [n.maxPos, r.start] : [r.start, n.maxPos], x = o === `LR` ? {
			x1: 0,
			y1: d,
			x2: n.maxPos,
			y2: d
		} : {
			x1: c,
			y1: y,
			x2: c,
			y2: b
		};
		return {
			...l,
			line: x,
			label: {
				box: h,
				radius: a.branchLabelRadius,
				text: v
			}
		};
	});
}
const e5 = (e) => e.type !== `CHERRY_PICK` && (e.type !== `MERGE` || e.customId);
function t5(e, t, n, r, i) {
	if (!e.showCommitLabel || !e5(n)) return;
	let a = e.m.commitLabel, o = e.text([n.id], e.fonts.commit), s = o.width, c = o.height, l = {
		width: s + 2 * a.pad,
		height: c + 2 * a.pad
	};
	if (t.direction === `LR`) {
		let t = {
			x: r.x - s / 2 - a.pad,
			y: r.y + a.boxTop,
			...l
		}, n = bx(o, r.x - s / 2, r.y + a.baseline);
		return e.rotateCommitLabel ? {
			box: t,
			text: n,
			transform: {
				dx: a.shiftX - (s + a.shiftXPad) / a.shiftUnit * a.shiftXRate,
				dy: a.shiftY + s / a.shiftUnit * a.shiftYRate,
				angle: a.angle,
				cx: i,
				cy: r.y
			}
		} : {
			box: t,
			text: n
		};
	}
	let u = {
		x: r.x - (s + a.sideText + a.sideBox),
		y: r.y - a.sideTop,
		...l
	}, d = bx(o, r.x - (s + a.sideText), r.y + c - a.sideTop);
	return e.rotateCommitLabel ? {
		box: u,
		text: d,
		transform: {
			dx: 0,
			dy: 0,
			angle: a.angle,
			cx: r.x,
			cy: r.y
		}
	} : {
		box: u,
		text: d
	};
}
function n5(e, t, n, r, i) {
	if (n.tags.length === 0) return [];
	let a = e.m.tag, o = n.tags.map((t) => e.text([t], e.fonts.tag)), s = 0, c = 0;
	for (let e of o) s = Math.max(s, e.width), c = Math.max(c, e.height);
	let l = c / 2, u = n.tags.length;
	return n.tags.map((e, n) => {
		let c = o[n], d = (u - 1 - n) * a.step;
		if (t.direction === `LR`) {
			let t = r.y - a.middle - d, n = r.x - s / 2 - a.padX, o = r.x + s / 2 + a.padX, u = i - s / 2 - a.padX / 2;
			return {
				tag: e,
				points: [
					{
						x: u,
						y: t + a.padY
					},
					{
						x: u,
						y: t - a.padY
					},
					{
						x: n,
						y: t - l - a.padY
					},
					{
						x: o,
						y: t - l - a.padY
					},
					{
						x: o,
						y: t + l + a.padY
					},
					{
						x: n,
						y: t + l + a.padY
					}
				],
				hole: {
					x: i - s / 2 + a.padX / 2,
					y: t,
					r: a.hole
				},
				text: bx(c, r.x - c.width / 2, r.y - a.baseline - d)
			};
		}
		let f = i + d, p = r.x + a.sideBody, m = p + s + a.padX, h = {
			angle: a.angle,
			cx: r.x,
			cy: i
		};
		return {
			tag: e,
			points: [
				{
					x: r.x,
					y: f + a.padY
				},
				{
					x: r.x,
					y: f - a.padY
				},
				{
					x: p,
					y: f - l - a.padY
				},
				{
					x: m,
					y: f - l - a.padY
				},
				{
					x: m,
					y: f + l + a.padY
				},
				{
					x: p,
					y: f + l + a.padY
				}
			],
			hole: {
				x: r.x + a.padX / 2,
				y: f,
				r: a.hole
			},
			text: bx(c, r.x + a.sideTextX, f + a.sideTextBaseline),
			transform: {
				dx: a.sideShift,
				dy: a.sideShift,
				...h
			},
			textTransform: {
				dx: a.sideTextShift,
				dy: a.sideTextShift,
				...h
			}
		};
	});
}
const r5 = (e) => e.split(`
`).map((e) => e.trim());
function i5(e, t) {
	let { axis: n } = e.m, r = t.direction !== `LR`, i = t.branches.map((t) => e.text(r5(t.name), e.fonts.branch)), a = [], o = 0, s = -1 / 0;
	i.forEach((i) => {
		if (e.showBranches) {
			let n = Tx(e, t.direction, i);
			o + n.start < s && (o = s + e.m.branchLabel.labelGap - n.start), s = o + n.start + n.size;
		}
		a.push(o), o += n.lanePitch + (e.rotateCommitLabel ? n.rotatedLanePitch : 0) + (r ? i.width / 2 : 0);
	});
	let c = new Map(t.branches.map((e, t) => [e.name, t])), l = t.commits, u = l.map((e) => c.get(e.branch) ?? 0), d = new Map(l.map((e, t) => [e.id, t])), f = (e, t) => {
		let n = [];
		for (let r of e.parents) {
			let i = d.get(r);
			i !== void 0 && i !== t && l[i].seq < e.seq && n.push(i);
		}
		return n;
	}, p = (e, t, n) => {
		let r = e[0];
		for (let i of e) (n ? t(i) <= t(r) : t(i) >= t(r)) && (r = i);
		return r;
	}, m = l.map((e, t) => t).sort((e, t) => l[e].seq - l[t].seq), h = Array(l.length).fill(0), g = Array(l.length).fill(0), _ = 0;
	if (t.direction === `BT` && e.parallelCommits) {
		let e = Array(l.length).fill(0), t = /* @__PURE__ */ new Set(), r = n.start, i = n.start;
		for (let a of m) {
			let o = f(l[a], a);
			o.length > 0 ? (r = e[p(o, (t) => e[t], !0)] + n.step, i = Math.max(i, r)) : t.add(a), e[a] = r + n.offset;
		}
		let a = Array(l.length).fill(0);
		for (let e of t) a[e] = i + n.start;
		for (let e of m) t.has(e) || (a[e] = a[p(f(l[e], e), (e) => a[e], !0)] - n.step - n.offset);
		for (let e of [...m].reverse()) {
			let t = a[e] - n.step;
			g[e] = t, h[e] = t, _ = Math.max(_, t + n.step);
		}
	} else {
		let i = r ? n.start : 0, a = t.direction === `BT` ? [...m].reverse() : m;
		for (let t of a) {
			if (e.parallelCommits) {
				let e = f(l[t], t);
				i = e.length > 0 ? h[p(e, (e) => h[e], !1)] + n.step : r ? n.start : 0;
			}
			g[t] = i, h[t] = i + n.offset, i += n.step + n.offset, _ = Math.max(_, i);
		}
	}
	return {
		lanes: a,
		names: i,
		points: l.map((t, n) => {
			let i = a[u[n]] ?? 0;
			return r ? {
				x: i,
				y: h[n]
			} : {
				x: h[n],
				y: i + e.g.laneOffset
			};
		}),
		raw: g,
		laneOf: u,
		maxPos: _
	};
}
function a5(e, t) {
	let n = yx(t), r = i5(n, e), i = Ex(n, e, r), a = e.commits.map((t, i) => {
		let a = r.points[i], o = r.raw[i], s = t5(n, e, t, a, o);
		return {
			id: t.id,
			ast: t.astId,
			seq: t.seq,
			branch: t.branch,
			lane: r.laneOf[i],
			...a,
			symbol: t.customType ?? t.type,
			radius: n.g.commitRadius,
			...s ? { label: s } : {},
			tags: n5(n, e, t, a, o)
		};
	}), o = mx(n, e, r), s = o5(n, i, a, o), c = s5(n, e.title, s);
	return c && s.rect(c), {
		direction: e.direction,
		lanes: i,
		commits: a,
		arrows: o,
		arrowWidth: n.g.arrowWidth,
		lineWidth: n.lineWidth,
		...c ? { title: c } : {},
		bounds: s.box(n.diagramPadding)
	};
}
function o5(e, t, n, r) {
	let i = new wx();
	for (let n of t) {
		if (n.line) {
			let t = e.lineWidth / 2;
			i.point({
				x: n.line.x1,
				y: n.line.y1
			}, t).point({
				x: n.line.x2,
				y: n.line.y2
			}, t);
		}
		n.label && i.rect(n.label.box).rect(n.label.text);
	}
	for (let e of n) {
		i.point(e, e.radius), e.label && i.rect(e.label.box, e.label.transform).rect(e.label.text, e.label.transform);
		for (let t of e.tags) {
			for (let e of t.points) i.rect({
				...e,
				width: 0,
				height: 0
			}, t.transform);
			i.point(Sx(t.transform, t.hole), t.hole.r), i.rect(t.text, t.textTransform);
		}
	}
	let a = e.g.arrowWidth / 2;
	for (let e of r) for (let t of e.path) i.point(t, a);
	return i;
}
function s5(e, t, n) {
	if (t === void 0 || t.trim() === ``) return;
	let r = e.text([t], e.fonts.title), i = n.box();
	return bx(r, i.x + i.width / 2 - r.width / 2, -e.titleTopMargin);
}
const Z = {
	CherryPick: 16,
	GitGraphColon: 17,
	Highlight: 18,
	GitGraph: 19,
	Checkout: 20,
	Reverse: 21,
	Parent: 22,
	Commit: 23,
	Normal: 24,
	Branch: 25,
	Order: 26,
	Switch: 27,
	Type: 28,
	Merge: 29,
	Msg: 30,
	Tag: 31,
	Id: 32,
	LR: 33,
	TB: 34,
	BT: 35,
	Colon: 36,
	AccDescr: 37,
	AccTitle: 38,
	Title: 39,
	Int: 40,
	String: 41,
	Yaml: 42,
	Reference: 43
}, c5 = M(O.Comment, O.Directive, O.Space, Z.Yaml);
Z.CherryPick, Z.GitGraphColon, Z.Highlight, Z.GitGraph, Z.Checkout, Z.Reverse, Z.Parent, Z.Commit, Z.Normal, Z.Branch, Z.Order, Z.Switch, Z.Type, Z.Merge, Z.Msg, Z.Tag, Z.Id, Z.LR, Z.TB, Z.BT, Z.Colon, Z.AccDescr, Z.AccTitle, Z.Title, Z.Int, Z.String, O.Newline, Z.Yaml, O.Directive, O.Comment, Z.Reference, O.Error;
const l5 = {
	accDescr: Z.AccDescr,
	accTitle: Z.AccTitle,
	title: Z.Title,
	string: Z.String,
	yaml: Z.Yaml,
	charsPerToken: 6
}, u5 = [
	[
		`cherry-pick`,
		Z.CherryPick,
		!0
	],
	[
		`gitGraph:`,
		Z.GitGraphColon,
		!1
	],
	[
		`HIGHLIGHT`,
		Z.Highlight,
		!0
	],
	[
		`gitGraph`,
		Z.GitGraph,
		!0
	],
	[
		`checkout`,
		Z.Checkout,
		!0
	],
	[
		`REVERSE`,
		Z.Reverse,
		!0
	],
	[
		`parent:`,
		Z.Parent,
		!1
	],
	[
		`commit`,
		Z.Commit,
		!0
	],
	[
		`NORMAL`,
		Z.Normal,
		!0
	],
	[
		`branch`,
		Z.Branch,
		!0
	],
	[
		`order:`,
		Z.Order,
		!1
	],
	[
		`switch`,
		Z.Switch,
		!0
	],
	[
		`type:`,
		Z.Type,
		!1
	],
	[
		`merge`,
		Z.Merge,
		!0
	],
	[
		`msg:`,
		Z.Msg,
		!1
	],
	[
		`tag:`,
		Z.Tag,
		!1
	],
	[
		`id:`,
		Z.Id,
		!1
	],
	[
		`LR`,
		Z.LR,
		!0
	],
	[
		`TB`,
		Z.TB,
		!0
	],
	[
		`BT`,
		Z.BT,
		!0
	]
];
var d5 = class extends cn {
	scan(e) {
		let t = this.text.charCodeAt(e), n = p(t) ? this.keywords(e, t) : -1;
		return n < 0 && t === 58 && (n = this.match(Z.Colon, e + 1)), n < 0 && (n = this.accessibility(e)), n < 0 && f(t) && (n = this.int(e)), n < 0 && (t === 34 || t === 39) && (n = this.string(e, t)), n < 0 && (n = this.tail(e, t)), n < 0 && h(t) && (n = this.match(Z.Reference, this.reference(e))), n;
	}
	keywords(e, t) {
		let { text: n } = this;
		for (let [r, i, a] of u5) {
			if (r.charCodeAt(0) !== t || !n.startsWith(r, e)) continue;
			let o = e + r.length;
			if (i !== Z.GitGraph || this.boundary(o)) {
				if (a) {
					let t = this.reference(e);
					if (t > o) return this.match(Z.Reference, t);
				}
				return this.match(i, o);
			}
		}
		return -1;
	}
	int(e) {
		if (this.text.charCodeAt(e) === 48) return this.match(Z.Int, e + 1);
		let t = this.digits(e);
		return this.text.charCodeAt(t) === 46 ? t - e >= 2 ? this.match(Z.Int, t - 1) : -1 : this.match(Z.Int, t);
	}
	reference(e) {
		let { text: t, n } = this, r = e + 1;
		for (let i = e + 1; i < n; i++) {
			let e = t.charCodeAt(i);
			if (h(e) || e === 45) r = i + 1;
			else if (e !== 46 && e !== 47) break;
		}
		return r;
	}
	tail = Sn(this.text, this.match.bind(this), this.directiveOrComment.bind(this), this.yaml.bind(this));
};
const f5 = 0x9e3779b1;
var p5 = class {
	diagnostics;
	mainBranch;
	written;
	maxNodes;
	commits = /* @__PURE__ */ new Map();
	idAt = /* @__PURE__ */ new Map();
	heads = /* @__PURE__ */ new Map();
	config = /* @__PURE__ */ new Map();
	head = null;
	current;
	seq = 0;
	items = 1;
	constructor(e, t, n, r = /* @__PURE__ */ new Set(), i) {
		this.diagnostics = e, this.mainBranch = t, this.written = r, this.maxNodes = i, this.current = t, this.heads.set(t, null), this.config.set(t, { order: n });
	}
	nextId() {
		for (let e = this.seq + 1;; e += f5) {
			let t = (Math.imul(e, f5) >>> 0).toString(16).padStart(8, `0`).slice(0, 7), n = `${this.seq}-${t}`;
			if (!this.commits.has(n) && !this.written.has(n)) return n;
		}
	}
	add(e, t) {
		this.head = e, this.commits.set(e.id, e), this.idAt.has(e.id) || this.idAt.set(e.id, t), this.heads.set(this.current, e.id), this.checkNodes(t);
	}
	checkNodes(e) {
		s(this.diagnostics, `maxNodes`, ++this.items, this.maxNodes, `commits and branches`, e);
	}
	headOf(e) {
		let t = this.heads.get(e);
		return t ? this.commits.get(t) : void 0;
	}
	commit(e) {
		let t = e.id?.value, n = t || this.nextId(), r = this.idAt.get(n);
		e.id && t && r && this.diagnostics.warning(`GIT_DUPLICATE_ID`, `The commit id \`${t}\` is already used: this commit replaces the earlier one, which is no longer drawn. Give each commit its own id.`, e.id.range, { related: [{
			message: `\`${t}\` is first used here`,
			range: r
		}] }), this.add({
			id: n,
			customId: !!t,
			message: e.message,
			seq: this.seq++,
			type: e.type ?? `NORMAL`,
			tags: Object.freeze([...e.tags]),
			parents: Object.freeze(this.head ? [this.head.id] : []),
			branch: this.current,
			astId: e.astId
		}, e.id && t ? e.id.range : e.keyword);
	}
	branch(e, t, n) {
		this.heads.has(e.value) ? this.diagnostics.error(`GIT_BRANCH_EXISTS`, `The branch \`${e.value}\` already exists. Give the new branch another name, or write \`checkout ${e.value}\` to switch to it.`, e.range) : (this.heads.set(e.value, this.head ? this.head.id : null), this.config.set(e.value, {
			order: t,
			astId: n
		}), this.checkNodes(e.range), this.switchTo(e.value));
	}
	checkout(e) {
		this.heads.has(e.value) ? this.switchTo(e.value) : this.diagnostics.error(`GIT_UNKNOWN_BRANCH`, `There is no branch \`${e.value}\` to check out yet. Create it first with \`branch ${e.value}\`.`, e.range);
	}
	switchTo(e) {
		this.current = e, this.head = this.headOf(e) ?? null;
	}
	merge(e) {
		let { diagnostics: t, current: n } = this, r = e.branch.value, i = e.branch.range, a = e.id?.value, o = this.headOf(n), s = this.heads.get(r), c = s ? this.commits.get(s) : void 0;
		if (o && c && o.branch === r) {
			t.error(`GIT_MERGE_INTO_ITSELF`, `Cannot merge \`${r}\` here: the head of the current branch \`${n}\` is a commit of \`${r}\`, so the branch would be merged into itself. Add a commit on \`${n}\` first.`, i);
			return;
		}
		if (n === r) {
			t.error(`GIT_MERGE_CURRENT_BRANCH`, `Cannot merge \`${r}\` into itself: it is the current branch. Check out the branch to merge into first, e.g. \`checkout ${this.mainBranch}\`.`, i);
			return;
		}
		if (!o) {
			t.error(`GIT_MERGE_NO_COMMITS`, `Cannot merge into \`${n}\`: the current branch has no commits yet. Add a \`commit\` on \`${n}\` before the merge.`, i);
			return;
		}
		if (!this.heads.has(r)) {
			t.error(`GIT_MERGE_UNKNOWN_BRANCH`, `There is no branch \`${r}\` to merge. Create it with \`branch ${r}\` and commit on it first.`, i);
			return;
		}
		if (!c) {
			t.error(`GIT_MERGE_EMPTY_BRANCH`, `Cannot merge \`${r}\`: it has no commits yet. Add a \`commit\` on \`${r}\` before the merge.`, i);
			return;
		}
		if (o === c) {
			t.error(`GIT_MERGE_SAME_HEAD`, `Cannot merge \`${r}\` into \`${n}\`: both branches end at the same commit, so there is nothing to merge. Add a commit on \`${r}\` first.`, i);
			return;
		}
		if (e.id && a && this.commits.has(a)) {
			let n = this.idAt.get(a);
			t.error(`GIT_MERGE_DUPLICATE_ID`, `The commit id \`${a}\` is already used, and a merge needs an id of its own. Choose another id.`, e.id.range, n ? { related: [{
				message: `\`${a}\` is first used here`,
				range: n
			}] } : {});
			return;
		}
		let l = this.head;
		this.add({
			id: a || this.nextId(),
			customId: !!a,
			message: `merged branch ${r} into ${n}`,
			seq: this.seq++,
			type: `MERGE`,
			...e.type ? { customType: e.type } : {},
			tags: Object.freeze([...e.tags]),
			parents: Object.freeze(l ? [l.id, s ?? ``] : []),
			branch: n,
			astId: e.astId
		}, e.id && a ? e.id.range : e.keyword);
	}
	cherryPick(e) {
		let t = this.pickSource(e);
		if (!t) return;
		let { current: n } = this, r = e.parent?.value, i = this.head, a = `cherry-pick:${t.id}${t.type === `MERGE` ? `|parent:${r ?? ``}` : ``}`;
		this.add({
			id: this.nextId(),
			customId: !1,
			message: `cherry-picked ${t.message} into ${n}`,
			seq: this.seq++,
			type: `CHERRY_PICK`,
			tags: Object.freeze(e.tags ? e.tags.filter(Boolean) : [a]),
			parents: Object.freeze(i ? [i.id, t.id] : []),
			branch: n,
			astId: e.astId
		}, e.keyword);
	}
	pickSource(e) {
		let { diagnostics: t, current: n } = this, r = e.id?.value, i = r ? this.commits.get(r) : void 0;
		if (!i) {
			t.error(`GIT_CHERRY_PICK_UNKNOWN_COMMIT`, r ? `There is no commit \`${r}\` to cherry-pick. Name the commit with \`id:\` where it is made, and cherry-pick it after that.` : "A cherry-pick needs the id of the commit to copy, e.g. `cherry-pick id:\"A\"`.", e.id?.range ?? e.missing);
			return;
		}
		let a = e.parent?.value;
		if (e.parent && a && !i.parents.includes(a)) t.error(`GIT_CHERRY_PICK_NOT_A_PARENT`, i.parents.length > 0 ? `\`${a}\` is not a parent of \`${i.id}\`: \`parent:\` names one of ${i.parents.map((e) => `\`${e}\``).join(` or `)}.` : `\`${a}\` is not a parent of \`${i.id}\`, which has none: leave \`parent:\` out.`, e.parent.range);
		else if (i.type === `MERGE` && !a) t.error(`GIT_CHERRY_PICK_MERGE_PARENT`, `\`${i.id}\` is a merge commit: say which of its parents to follow with \`parent:\`, e.g. \`cherry-pick id:"${i.id}" parent:"${i.parents[0] ?? ``}"\`.`, e.id?.range ?? e.missing);
		else if (i.branch === n) t.error(`GIT_CHERRY_PICK_SAME_BRANCH`, `\`${i.id}\` is already on the current branch \`${n}\`. Check out another branch before cherry-picking it.`, e.id?.range ?? e.missing);
		else if (!this.headOf(n)) t.error(`GIT_CHERRY_PICK_NO_COMMITS`, `Cannot cherry-pick onto \`${n}\`: the current branch has no commits yet. Add a \`commit\` on \`${n}\` first.`, e.id?.range ?? e.missing);
		else return i;
	}
	commitList() {
		return [...this.commits.values()].sort((e, t) => e.seq - t.seq).map((e) => Object.freeze(e));
	}
	branchList() {
		let e = [];
		for (let [t, { order: n, astId: r }] of this.config) {
			let i = this.heads.get(t) ?? null;
			e.push(Object.freeze(r ? {
				name: t,
				order: n,
				head: i,
				astId: r
			} : {
				name: t,
				order: n,
				head: i
			}));
		}
		return e.sort((e, t) => e.order - t.order);
	}
	get currentBranch() {
		return this.current;
	}
	get headId() {
		return this.head?.id ?? null;
	}
};
const m5 = {
	NORMAL: `NORMAL`,
	REVERSE: `REVERSE`,
	HIGHLIGHT: `HIGHLIGHT`
}, h5 = [
	Z.Title,
	Z.AccTitle,
	Z.AccDescr
], g5 = [
	Z.Commit,
	Z.Branch,
	Z.Merge,
	Z.Checkout,
	Z.Switch,
	Z.CherryPick
], _5 = [O.Newline, O.EOF], v5 = [
	...g5,
	...h5,
	..._5
], y5 = [
	Z.GitGraph,
	Z.GitGraphColon,
	O.Newline
], b5 = [
	Z.LR,
	Z.TB,
	Z.BT
], x5 = [
	Z.Colon,
	...b5,
	...v5
], S5 = [Z.Reference, Z.String], C5 = [
	Z.Normal,
	Z.Reverse,
	Z.Highlight
], w5 = [
	Z.Id,
	Z.Msg,
	Z.String,
	Z.Tag,
	Z.Type
], T5 = [
	Z.Id,
	Z.Tag,
	Z.Type
], E5 = [
	Z.Id,
	Z.Tag,
	Z.Parent
], e7 = [Z.Order, ..._5], t7 = M(Z.GitGraphColon, Z.Colon, Z.Id, Z.Msg, Z.Tag, Z.Type, Z.Parent, Z.Order, Z.String), n7 = bi(Z.Title, Z.AccTitle, Z.AccDescr), r7 = new D([
	["`gitGraph`", [Z.GitGraph, Z.GitGraphColon]],
	["a direction `LR`, `TB` or `BT`", b5],
	["`:`", [Z.Colon]],
	["a statement such as `commit`, `branch`, `checkout`, `merge` or `cherry-pick`", g5],
	["`title`, `accTitle:` or `accDescr`", h5],
	[`a branch name`, [Z.Reference]],
	["a quoted text such as `\"text\"`", [Z.String]],
	["an option such as `id:` or `tag:`", [
		Z.Id,
		Z.Msg,
		Z.Tag,
		Z.Type,
		Z.Parent,
		Z.Order
	]],
	["a commit type `NORMAL`, `REVERSE` or `HIGHLIGHT`", C5],
	["a whole number such as `1`", [Z.Int]],
	[`a line break`, [O.Newline]],
	[`the end of the text`, [O.EOF]]
]), i7 = {
	[Z.LR]: `LR`,
	[Z.TB]: `TB`,
	[Z.BT]: `BT`
}, a7 = `put each statement on a line of its own`, o7 = [
	`cherry-pick`,
	`checkout`,
	`commit`,
	`branch`,
	`switch`,
	`merge`
], s7 = {
	[Z.Commit]: "`commit` takes `id:`, `msg:` (or a quoted message), `tag:` and `type:`",
	[Z.Merge]: "`merge <branch>` takes `id:`, `tag:` and `type:`",
	[Z.CherryPick]: "`cherry-pick` takes `id:`, `parent:` and `tag:`",
	[Z.Branch]: "`branch <name>` takes `order:`"
}, c7 = at(`${ce}${se}`);
function l7(e, t = {}) {
	return new d7(e, t).parse();
}
const u7 = {
	lex: function(e, t, n) {
		return new d5(e, t, n, l5).run();
	},
	trivia: c5,
	probeFollows: t7,
	probeMode: yi({
		texts: n7,
		accDescr: Z.AccDescr,
		string: Z.String,
		unclosedOnLine: !0
	}),
	expected: r7
};
var d7 = class extends ln {
	options;
	git;
	children = [];
	ordinals = /* @__PURE__ */ new Map();
	direction = `LR`;
	texts = {
		title: ``,
		accTitle: ``,
		accDescr: ``
	};
	constructor(e, t) {
		let n = t.preprocessed;
		super(e, n ?? y(e), !n, u7, t.probe), this.options = t, this.git = new p5(this.st.diagnostics, t.mainBranchName ?? `main`, t.mainBranchOrder ?? 0, this.writtenIds(), t.maxNodes);
	}
	parse() {
		let { git: e } = this;
		this.statement(() => this.header()), this.document();
		let t = {
			direction: this.direction,
			commits: Object.freeze(e.commitList()),
			branches: Object.freeze(e.branchList()),
			mainBranch: e.mainBranch,
			currentBranch: e.currentBranch,
			head: e.headId
		};
		return this.finish(t, this.texts, this.children, this.options);
	}
	writtenIds() {
		let e = /* @__PURE__ */ new Set(), { kind: t } = this.t, n;
		for (let r = 0; r + 1 < this.t.length; r++) {
			let i = t[r] ?? O.EOF;
			i === O.Newline ? n = void 0 : g5.includes(i) ? n = i : i === Z.Id && t[r + 1] === Z.String && (n === Z.Commit || n === Z.Merge) && e.add(_i(this.raw(r + 1)));
		}
		return e;
	}
	ordinal(e) {
		let t = (this.ordinals.get(e) ?? 0) + 1;
		return this.ordinals.set(e, t), `${e}#${t}`;
	}
	line() {
		let e = (this.ordinals.get(`st`) ?? 0) + 1;
		return this.ordinals.set(`st`, e), `st:${e}`;
	}
	fail(e, t) {
		return this.unexpected(e, t, void 0, ta(this.src, this.range()));
	}
	unmatched(e) {
		this.unclosedString(e, `text`);
		let t = this.raw(), n = ``;
		t.startsWith(`;`) ? n = `; \`;\` does not end a statement in a git graph: ${a7}` : /^[^\w\s"']/.test(t) && (n = "; a branch name is letters, digits, `_`, `-`, `.` and `/`: quote any other name, e.g. `\"my branch\"`"), this.unexpectedChar(e, t, n);
	}
	failHint() {
		let e = this.kind();
		if (e === Z.GitGraph || e === Z.GitGraphColon) return "a git graph has one `gitGraph`, at its start";
		if (b5.includes(e)) return "the direction goes on the `gitGraph` line, as `gitGraph TB:`";
		if (g5.includes(e) || h5.includes(e)) return a7;
		if (e !== Z.Reference) return;
		let t = this.raw();
		if (t === `accTitle`) return "write the accessible title as `accTitle: …`";
		if (t === `accDescr`) return "write the accessible description as `accDescr: …`, or as `accDescr { … }` closed by `}`";
		let n = o7.find((e) => e.toLowerCase() === t.toLowerCase());
		if (n) return `keywords are case-sensitive: write \`${n}\``;
		let r = o7.find((e) => t.startsWith(e));
		if (r) return `put a blank after \`${r}\``;
	}
	header() {
		this.skipNewlines(y5), this.tested(y5);
		let e = this.kind();
		if (e !== Z.GitGraph && e !== Z.GitGraphColon) {
			let t = e === Z.Reference && this.raw().startsWith(`gitGraph`);
			this.fail([Z.GitGraph], t ? "`gitGraph` is followed by a blank, a `:` or the end of the line" : "a git graph starts with `gitGraph`");
		}
		let t = this.range(this.i++), n;
		if (e === Z.GitGraph) {
			this.tested(x5);
			let e = this.kind();
			if (e === Z.Colon) t.end = this.range(this.i++).end;
			else if (b5.includes(e)) {
				n = i7[e], this.i++;
				let r = this.expect(Z.Colon, "a direction takes a `:` after it, as `gitGraph TB:`");
				t.end = this.range(r).end;
			}
		}
		n && (this.direction = n), this.st.statement(`header`, t), this.children.push({
			id: this.line(),
			type: `Header`,
			range: t,
			...n ? { direction: n } : {}
		});
	}
	document() {
		this.eachLine(v5, (e) => {
			e === Z.Commit ? this.commit() : e === Z.Branch ? this.branch() : e === Z.Merge ? this.merge() : e === Z.Checkout || e === Z.Switch ? this.checkout(e) : e === Z.CherryPick ? this.cherryPick() : h5.includes(e) ? this.text(e) : this.fail([...g5, ...h5]);
		});
	}
	eol(e, t) {
		this.tested([...t, ..._5]);
		let n = this.kind();
		if (n !== O.EOF) {
			if (n !== O.Newline) {
				let r;
				g5.includes(n) || h5.includes(n) ? r = a7 : n === Z.Reference && /^\w+$/.test(this.raw()) && t.length > 0 ? r = `${s7[e] ?? ``}, each written as \`name:\`` : t.length > 0 && (r = s7[e]), this.fail([...t, ..._5], r);
			}
			this.i++;
		}
	}
	lastEnd() {
		return this.t.end[this.i - 1] ?? 0;
	}
	string(e) {
		let t = this.expect(Z.String, `${e} takes a quoted text, as \`${e}"text"\``);
		return {
			value: _i(this.raw(t)),
			range: this.range(t)
		};
	}
	name(e) {
		this.tested(S5);
		let t = this.kind(), n;
		if (t === Z.Reference) {
			let e = this.i++;
			return {
				value: this.raw(e),
				range: this.range(e)
			};
		}
		if (t === Z.String) {
			let e = this.i++;
			return {
				value: _i(this.raw(e)),
				range: this.range(e)
			};
		}
		t === Z.Title ? n = `a name that starts with \`title\` must be quoted, as \`${e} "titled"\`` : t === Z.Int ? n = `a name that starts with a number must be quoted, as \`${e} "123"\`` : g5.includes(t) || b5.includes(t) || C5.includes(t) ? n = `quote a name that is a keyword, as \`${e} "${this.raw().trim()}"\`` : (t === O.Newline || t === O.EOF) && (n = `write the branch name after \`${e}\``), this.fail(S5, n);
	}
	commitType() {
		this.tested(C5);
		let e = this.kind();
		return C5.includes(e) || this.fail(C5), m5[this.raw(this.i++)];
	}
	commit() {
		let e = this.range(this.i++), t, n, r, i = [];
		for (;;) {
			this.tested(w5);
			let e = this.kind();
			if (e === Z.Id) this.i++, t = this.string(`id:`);
			else if (e === Z.Msg) this.i++, n = this.string(`msg:`);
			else if (e === Z.String) n = this.string(`msg:`);
			else if (e === Z.Tag) this.i++, i.push(this.string(`tag:`));
			else if (e === Z.Type) this.i++, r = this.commitType();
			else break;
		}
		let a = {
			start: e.start,
			end: this.lastEnd()
		};
		this.eol(Z.Commit, w5);
		let o = t?.value ? this.id(`c:${c7(t.value)}`) : this.ordinal(`c`), s = {
			id: o,
			type: `Commit`,
			range: a,
			...t ? { commitId: t } : {},
			...n ? { message: n } : {},
			tags: i,
			...r ? { commitType: r } : {}
		};
		this.children.push(s), this.st.statement(`commit`, a), t && this.st.symbol(t.value, `commit`, t.range, `def`), this.git.commit({
			...t ? { id: t } : {},
			message: n?.value ?? ``,
			...r ? { type: r } : {},
			tags: i.map((e) => e.value),
			astId: o,
			keyword: e
		});
	}
	branch() {
		let e = this.range(this.i++), t = this.name(`branch`), n;
		if (this.tested(e7), this.kind() === Z.Order) {
			this.i++;
			let e = this.expect(Z.Int, "`order:` takes a whole number, as `order: 2`");
			n = Number(this.raw(e));
		}
		let r = {
			start: e.start,
			end: this.lastEnd()
		};
		this.eol(Z.Branch, n === void 0 ? [Z.Order] : []);
		let i = `b:${c7(t.value)}`, a = this.id(i);
		this.children.push({
			id: a,
			type: `Branch`,
			range: r,
			name: t,
			...n === void 0 ? {} : { order: n }
		}), this.st.statement(`branch`, r), this.st.symbol(t.value, `branch`, t.range, a === i ? `def` : `ref`), this.git.branch(t, n ?? 0, a);
	}
	merge() {
		let e = this.range(this.i++), t = this.name(`merge`), n, r, i = [];
		for (;;) {
			this.tested(T5);
			let e = this.kind();
			if (e === Z.Id) this.i++, n = this.string(`id:`);
			else if (e === Z.Tag) this.i++, i.push(this.string(`tag:`));
			else if (e === Z.Type) this.i++, r = this.commitType();
			else break;
		}
		let a = {
			start: e.start,
			end: this.lastEnd()
		};
		this.eol(Z.Merge, T5);
		let o = this.ordinal(`m:${c7(t.value)}`), s = {
			id: o,
			type: `Merge`,
			range: a,
			branch: t,
			...n ? { commitId: n } : {},
			tags: i,
			...r ? { commitType: r } : {}
		};
		this.children.push(s), this.st.statement(`merge`, a), this.st.symbol(t.value, `branch`, t.range, `ref`), n && this.st.symbol(n.value, `commit`, n.range, `def`), this.git.merge({
			branch: t,
			...n ? { id: n } : {},
			...r ? { type: r } : {},
			tags: i.map((e) => e.value),
			astId: o,
			keyword: e
		});
	}
	checkout(e) {
		let t = this.range(this.i++), n = e === Z.Switch ? `switch` : `checkout`, r = this.name(n), i = {
			start: t.start,
			end: this.lastEnd()
		};
		this.eol(e, []);
		let a = this.ordinal(`co:${c7(r.value)}`);
		this.children.push({
			id: a,
			type: `Checkout`,
			range: i,
			keyword: n,
			branch: r
		}), this.st.statement(`checkout`, i), this.st.symbol(r.value, `branch`, r.range, `ref`), this.git.checkout(r);
	}
	cherryPick() {
		let e = this.range(this.i++), t, n, r = [];
		for (;;) {
			this.tested(E5);
			let e = this.kind();
			if (e === Z.Id) this.i++, t = this.string(`id:`);
			else if (e === Z.Parent) this.i++, n = this.string(`parent:`);
			else if (e === Z.Tag) this.i++, r.push(this.string(`tag:`));
			else break;
		}
		let i = {
			start: e.start,
			end: this.lastEnd()
		}, a = i.end;
		for (; /[\t ]/.test(this.src.charAt(a));) a++;
		this.eol(Z.CherryPick, E5);
		let o = this.ordinal(`cp:${c7(t?.value ?? ``)}`);
		this.children.push({
			id: o,
			type: `CherryPick`,
			range: i,
			...t ? { commitId: t } : {},
			...n ? { parent: n } : {},
			tags: r
		}), this.st.statement(`cherryPick`, i), t && this.st.symbol(t.value, `commit`, t.range, `ref`), n && this.st.symbol(n.value, `commit`, n.range, `ref`), this.git.cherryPick({
			...t ? { id: t } : {},
			...n ? { parent: n } : {},
			...r.length > 0 ? { tags: r.map((e) => e.value) } : {},
			astId: o,
			keyword: e,
			missing: {
				start: a,
				end: a
			}
		});
	}
	text(e) {
		let t = this.i++, n = this.raw(t), { type: r, word: i } = n7[e] ?? dn, a = ta(this.src, this.range(t));
		this.eol(e, []);
		let o = this.texts[i] = xi(r, n);
		this.children.push({
			id: this.line(),
			type: r,
			range: a,
			text: o
		}), this.st.statement(i, a);
	}
};
function f7(e, t = y(e)) {
	return e.startsWith(`gitGraph`, c(e, t));
}
const p7 = {
	dotX: 3,
	dotY: 2,
	stemX: 3,
	stemY: 1,
	tipY: 5
}, m7 = {
	NORMAL: `commit-normal`,
	REVERSE: `commit-reverse`,
	HIGHLIGHT: `commit-highlight`,
	MERGE: `commit-merge`,
	CHERRY_PICK: `commit-cherry-pick`
};
function h7(e, t, n, r) {
	let i = Tr(n, t.title !== void 0), a = {
		w: r,
		layout: t,
		paint: i,
		slots: t.lanes.map((e) => i.slot(e.index))
	};
	for (let e of a.slots) i.lane(e);
	(function(e, t, n, r) {
		let { theme: i, config: a } = n, o = i.font(), s = i.length(`fontSize`);
		dt(r, n, {
			name: `gitGraph`,
			viewBox: t.bounds,
			maxWidth: a.gitGraph?.useMaxWidth !== !1,
			title: e.accTitle,
			desc: e.accDescr,
			attrs: {
				"font-family": o,
				"font-size": s
			}
		});
	})(e, t, n, r), v7(a, e), S7(a), C7(a), T7(a), function(e) {
		let t = e.layout.title;
		t && _7(e.w, t, {
			class: `gitTitleText`,
			fill: e.paint.title,
			"font-size": t.font.size
		});
	}(a), r.close();
}
function g7(e) {
	if (!e) return;
	let t = x(e.angle, e.cx, e.cy);
	return e.dx === 0 && e.dy === 0 ? t : C(w(e.dx, e.dy), t);
}
function _7(e, t, n) {
	e.label({
		lines: t.lines.map((e) => [{ text: e }]),
		lineHeight: t.lineHeight,
		height: t.height,
		baseline: t.baseline,
		left: !0,
		width: t.width
	}, t.x + t.width / 2, t.y + t.height / 2, n);
}
function v7(e, t) {
	let { w: n } = e;
	n.open(`g`, { class: `branches` });
	for (let r of e.layout.lanes) {
		let i = e.slots[r.index];
		n.open(`g`, {
			class: `branch-lane`,
			"data-id": r.branch,
			"data-ast": t.branches[r.index]?.astId
		}), y7(e, r, i), n.close();
	}
	n.close();
}
function y7(e, t, n) {
	let { w: r, paint: i, layout: a } = e, o = i.lane(n);
	t.line && r.leaf(`line`, {
		class: `branch branch${n}`,
		...t.line,
		stroke: i.line.stroke,
		"stroke-width": a.lineWidth,
		"stroke-dasharray": i.line.dash
	});
	let s = t.label;
	s && (r.leaf(`rect`, {
		class: `branchLabelBkg label${n}`,
		...s.box,
		rx: s.radius || void 0,
		ry: s.radius || void 0,
		fill: o.box.fill,
		stroke: o.box.stroke,
		"stroke-width": o.box.stroke === void 0 ? void 0 : o.box.strokeWidth,
		filter: i.boxFilter
	}), r.open(`g`, { class: `branchLabel` }), _7(r, s.text, {
		class: `label branch-label${n}`,
		fill: o.name,
		"font-weight": i.weight
	}), r.close());
}
function b7(e, t) {
	let n = e.path();
	for (let e of t) e.op === `A` ? n.arcTo(e.r, e.r, 0, !1, e.sweep === 1, e.x, e.y) : e.op === `M` ? n.moveTo(e.x, e.y) : n.lineTo(e.x, e.y);
	return n.done();
}
const x7 = (e) => e.replace(/[%>]/g, (e) => e === `%` ? `%25` : `%3E`);
function S7(e) {
	let { w: t, paint: n, layout: r } = e;
	t.open(`g`, { class: `commit-arrows` });
	for (let i of r.arrows) {
		let a = e.slots[i.lane];
		t.leaf(`path`, {
			class: `arrow arrow${a}`,
			"data-id": `${x7(i.from)}>${x7(i.to)}`,
			d: b7(t, i.path),
			fill: `none`,
			stroke: n.lane(a).ink,
			"stroke-width": r.arrowWidth,
			"stroke-linecap": `round`
		});
	}
	t.close();
}
function C7(e) {
	let { w: t } = e;
	t.open(`g`, { class: `commit-bullets` });
	for (let n of e.layout.commits) t.open(`g`, {
		class: `commit-bullet ${m7[n.symbol]}`,
		"data-id": n.id,
		"data-ast": n.ast
	}), w7(e, n), t.close();
	t.close();
}
function w7(e, t) {
	let { w: n, paint: r } = e, i = e.slots[t.lane], a = r.lane(i), o = m7[t.symbol], { x: s, y: c, radius: l } = t;
	if (t.symbol === `HIGHLIGHT`) {
		n.leaf(`rect`, {
			class: `commit commit-highlight${i} ${o}-outer`,
			x: s - l,
			y: c - l,
			width: 2 * l,
			height: 2 * l,
			...a.highlight
		});
		let e = r.highlightInner;
		n.leaf(`rect`, {
			class: `commit commit${i} ${o}-inner`,
			x: s - e / 2,
			y: c - e / 2,
			width: e,
			height: e,
			fill: r.inset,
			stroke: r.inset
		});
	} else if (t.symbol === `CHERRY_PICK`) {
		let { ink: e } = r.cherry;
		n.leaf(`circle`, {
			class: `commit ${o}`,
			cx: s,
			cy: c,
			r: l,
			fill: r.cherry.fill
		});
		for (let t of [-1, 1]) n.leaf(`circle`, {
			class: `commit ${o}`,
			cx: s + t * p7.dotX,
			cy: c + p7.dotY,
			r: r.cherryPickDot,
			fill: e
		});
		for (let t of [1, -1]) n.leaf(`line`, {
			class: `commit ${o}`,
			x1: s + t * p7.stemX,
			y1: c + p7.stemY,
			x2: s,
			y2: c - p7.tipY,
			stroke: e
		});
	} else if (n.leaf(`circle`, {
		class: `commit commit${i}`,
		cx: s,
		cy: c,
		r: l,
		fill: a.ink,
		stroke: a.ink
	}), t.symbol === `MERGE`) n.leaf(`circle`, {
		class: `commit ${o} commit${i}`,
		cx: s,
		cy: c,
		r: r.mergeRadius,
		fill: r.inset,
		stroke: r.inset
	});
	else if (t.symbol === `REVERSE`) {
		let e = r.reverseCross;
		n.leaf(`path`, {
			class: `commit ${o} commit${i}`,
			d: n.path().moveTo(s - e, c - e).lineTo(s + e, c + e).moveTo(s - e, c + e).lineTo(s + e, c - e).done(),
			fill: `none`,
			stroke: r.inset,
			"stroke-width": r.crossWidth
		});
	}
}
function T7(e) {
	let { w: t, paint: n } = e, r = n.commitLabel, i = n.tag;
	t.open(`g`, { class: `commit-labels` });
	for (let a of e.layout.commits) {
		a.label && (t.open(`g`, {
			"data-id": a.id,
			transform: g7(a.label.transform)
		}), t.leaf(`rect`, {
			class: `commit-label-bkg`,
			...a.label.box,
			fill: r.fill,
			opacity: r.opacity
		}), _7(t, a.label.text, {
			class: `commit-label`,
			fill: r.text,
			"font-size": r.size,
			"font-weight": n.weight
		}), t.close());
		for (let e of a.tags) {
			let n = g7(e.transform);
			t.leaf(`polygon`, {
				class: `tag-label-bkg`,
				"data-id": a.id,
				points: e.points.flatMap((e) => [e.x, e.y]),
				fill: i.fill,
				stroke: i.stroke,
				filter: i.filter,
				transform: n
			}), t.leaf(`circle`, {
				class: `tag-hole`,
				"data-id": a.id,
				cx: e.hole.x,
				cy: e.hole.y,
				r: e.hole.r,
				fill: i.hole,
				transform: n
			}), _7(t, e.text, {
				class: `tag-label`,
				"data-id": a.id,
				fill: i.text,
				"font-size": i.size,
				transform: g7(e.textTransform)
			});
		}
	}
	t.close();
}
const E7 = function(e) {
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
}(`commitLabelColor gcc color - commitLabelBackground glb color - commitLabelFontSize gcs length - tagLabelColor gtc color - tagLabelBackground gtk color - tagLabelBorder gtr color - tagBorder gtg color - tagLabelFontSize gts length - commitLineColor gcl color - gitCherryPickInk gci color - gitInk gik color - gitTextInk gti color - gitBranchLabelBkg1 gbk1 color - gitBranchLabelBkg2 gbk2 color - gitBranchLabelBkg3 gbk3 color - gitBranchLabelBkg4 gbk4 color - gitBranchLabelBkg5 gbk5 color - gitBranchLabelBkg6 gbk6 color - gitBranchLabelBkg7 gbk7 color - gitCommitRadius gcr length - gitLaneShift gls length - gitBranchLabelPaddingX gpx length - gitBranchLabelPaddingY gpy length - gitBranchLabelRadius gbr length - gitBranchLabelShiftX gbx length - gitBranchLabelOffsetY gby length - gitArrowWidth gaw length - gitHighlightInnerSize ghi length - gitMergeRadius gmr length - gitReverseCrossSize grc length - gitCherryPickDotRadius gcd length - gitNodeColors gnc flag - gitPaletteColors gpc flag -`), e9 = {
	commitLabelFontSize: 10,
	tagLabelFontSize: 10
}, t9 = {
	...e9,
	gitCommitRadius: 10,
	gitLaneShift: 0,
	gitBranchLabelPaddingX: 0,
	gitBranchLabelPaddingY: 0,
	gitBranchLabelRadius: 4,
	gitBranchLabelShiftX: 0,
	gitBranchLabelOffsetY: 0,
	gitArrowWidth: 8,
	gitHighlightInnerSize: 12,
	gitMergeRadius: 6,
	gitReverseCrossSize: 5,
	gitCherryPickDotRadius: 2.75,
	gitNodeColors: !1,
	gitPaletteColors: !0
}, n9 = {
	...e9,
	gitCommitRadius: 7,
	gitLaneShift: 9,
	gitBranchLabelPaddingX: 16,
	gitBranchLabelPaddingY: 12,
	gitBranchLabelRadius: 0,
	gitBranchLabelShiftX: 11,
	gitBranchLabelOffsetY: 22,
	gitArrowWidth: 2,
	gitHighlightInnerSize: 8,
	gitMergeRadius: 5,
	gitReverseCrossSize: 4,
	gitCherryPickDotRadius: 2.5,
	gitNodeColors: !0,
	gitPaletteColors: !1
}, r9 = { values: { gitCherryPickInk: `#000000` } };
function i9(e, t, n) {
	let r = e.config.gitGraph?.[t];
	return typeof r === n ? r : void 0;
}
const a9 = {
	id: `gitGraph`,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	detector: (e) => f7(e),
	parse: (e, t) => l7(e, {
		preprocessed: t.preprocessed,
		mainBranchName: i9(t, `mainBranchName`, `string`),
		mainBranchOrder: i9(t, `mainBranchOrder`, `number`),
		maxNodes: (t.limits ?? b(t.config)).maxNodes
	}),
	layout: (e, t) => a5(e, t),
	render: (e, t, n, r) => h7(e, t, n, r),
	theme: {
		vars: E7,
		rules: { light: {
			commitLabelColor: `inline(badgeTextColor)`,
			commitLabelBackground: `inline(badgeBkg)`,
			tagLabelColor: `inline(calloutTextColor)`,
			tagLabelBackground: `inline(calloutBkg)`,
			tagLabelBorder: `ifSet(tagBorder, inline(calloutBorder))`
		} },
		families: {
			classic: {
				tokens: t9,
				dark: {
					rules: { commitLineColor: `lineColor` },
					...r9
				}
			},
			redux: {
				tokens: n9,
				values: {
					commitLineColor: `#BDBCCC`,
					gitCherryPickInk: `#ffffff`
				},
				dark: r9
			},
			indigo: {
				fallback: `redux`,
				rules: {
					gitInk: `lineColor`,
					gitTextInk: `textColor`,
					...Object.fromEntries(Array.from({ length: 7 }, (e, t) => [`gitBranchLabelBkg${t + 1}`, oa(t + 1)]))
				}
			},
			neo: {
				tokens: {
					...t9,
					gitNodeColors: !0
				},
				dark: r9
			}
		}
	}
};
var o9 = e({
	default: () => a9,
	gitGraph: () => a9
});
const Q = {
	Sd: 16,
	EndOfInput: 17,
	Click: 18,
	Href: 19,
	String: 20,
	Default: 21,
	DirectionTB: 22,
	DirectionBT: 23,
	DirectionRL: 24,
	DirectionLR: 25,
	Scale: 26,
	Width: 27,
	ScaleWidth: 28,
	AccTitle: 29,
	AccTitleValue: 30,
	AccDescr: 31,
	AccDescrValue: 32,
	AccDescrOpen: 33,
	AccDescrMultilineValue: 34,
	AccDescrClose: 35,
	ClassDef: 36,
	DefaultClassDefId: 37,
	ClassDefId: 38,
	ClassDefStyleOpts: 39,
	Class: 40,
	ClassEntityIds: 41,
	StyleClass: 42,
	Style: 43,
	StyleIds: 44,
	StyleDefStyleOpts: 45,
	State: 46,
	Fork: 47,
	Join: 48,
	Choice: 49,
	Marker: 50,
	Quote: 51,
	As: 52,
	Id: 53,
	StateDescr: 54,
	CompositeState: 55,
	MultiWordState: 56,
	StructStart: 57,
	StructStop: 58,
	Note: 59,
	LeftOf: 60,
	RightOf: 61,
	NoteText: 62,
	EndNote: 63,
	HideEmpty: 64,
	EdgeState: 65,
	Descr: 66,
	Arrow: 67,
	Concurrent: 68,
	StyleSeparator: 69,
	Invalid: 70,
	Embed: 71,
	EmbedId: 72,
	EmbedTitle: 73,
	EmbedOpen: 74,
	EmbedBody: 75,
	EmbedEnd: 76,
	EmbedFold: 77
}, $ = {
	INITIAL: 0,
	struct: 1,
	STATE: 2,
	STATE_STRING: 3,
	STATE_ID: 4,
	SCALE: 5,
	acc_title: 6,
	acc_descr: 7,
	acc_descr_multiline: 8,
	CLASSDEF: 9,
	CLASSDEFID: 10,
	CLASS: 11,
	CLASS_STYLE: 12,
	STYLE: 13,
	STYLEDEF_STYLES: 14,
	NOTE: 15,
	NOTE_ID: 16,
	NOTE_TEXT: 17,
	FLOATING_NOTE: 18,
	FLOATING_NOTE_ID: 19
}, s9 = Object.keys($), c9 = /click\b/iy, l9 = /href\b/iy, u9 = /default\b/iy, d9 = /scale\s+/iy, f9 = /\s+width\b/iy, p9 = /accTitle\s*:\s*/iy, m9 = /accDescr\s*:\s*/iy, h9 = /accDescr\s*\{\s*/iy, g9 = /classDef\s+/iy, _9 = /class\s+/iy, v9 = /style\s+/iy, y9 = /state\s+/iy, b9 = /note\s+/iy, x9 = /stateDiagram\s+/iy, S9 = /stateDiagram-v2\s+/iy, C9 = /hide empty description\b/iy, w9 = /@\{[^}\n]*\}?/y, T9 = /default\s+/iy, E9 = /\w+\s+/y, eS = /[\w,]+\s+/y, tS = /\s*as\s+/iy, nS = /\s*as\s*/iy, rS = /left of\b/iy, iS = /right of\b/iy, aS = {
	[$.acc_title]: Q.AccTitleValue,
	[$.acc_descr]: Q.AccDescrValue,
	[$.CLASSDEFID]: Q.ClassDefStyleOpts,
	[$.CLASS_STYLE]: Q.StyleClass,
	[$.STYLEDEF_STYLES]: Q.StyleDefStyleOpts
}, oS = [
	`tb`,
	`bt`,
	`rl`,
	`lr`
], sS = [
	Q.DirectionTB,
	Q.DirectionBT,
	Q.DirectionRL,
	Q.DirectionLR
], cS = [
	`<<fork>>`,
	`<<join>>`,
	`<<choice>>`,
	`[[fork]]`,
	`[[join]]`,
	`[[choice]]`
], lS = [
	Q.Fork,
	Q.Join,
	Q.Choice,
	Q.Fork,
	Q.Join,
	Q.Choice
], uS = 0xffffffff;
var dS = class {
	src;
	view;
	t;
	lower;
	n;
	w = new ge(64);
	vs = [];
	ve = [];
	stack = [$.INITIAL];
	state = $.INITIAL;
	p = 0;
	removed = 0;
	lineEndAt = -1;
	directionAt = [
		-1,
		-1,
		-1,
		-1
	];
	markerAt = [
		-1,
		-1,
		-1,
		-1,
		-1,
		-1
	];
	noEndNoteFrom = -1;
	braceAt = -1;
	quoteAt = -1;
	percentAt = -1;
	constructor(e, t) {
		this.src = e, this.view = t, this.t = t.text, this.n = t.text.length, this.lower = t.text.replace(/[A-Z]+/g, (e) => e.toLowerCase());
	}
	run(e) {
		if (e === void 0) for (; this.p < this.n;) this.step();
		else this.probedSteps(e);
		return this.atEnd(), this.flushRemoved(this.src.length + 1), {
			tokens: this.w.finish(this.src),
			viewStart: Uint32Array.from(this.vs),
			viewEnd: Uint32Array.from(this.ve)
		};
	}
	probedSteps(e) {
		for (; this.p < this.n;) {
			let t = this.p, n = s9[this.state] ?? ``;
			this.step(), e.lexed(this.sourceStart(t), this.sourceStart(this.p), n);
		}
		e.lexed(this.src.length, this.src.length, s9[this.state] ?? ``);
	}
	sourceStart(e) {
		return this.view.at[e] ?? this.src.length;
	}
	sourceEnd(e, t) {
		if (t <= e) return this.sourceStart(e);
		let n = this.view.at[t - 1] ?? this.src.length;
		return n >= this.src.length ? this.src.length : n + (this.src.charCodeAt(n) === 13 && this.src.charCodeAt(n + 1) === 10 ? 2 : 1);
	}
	flushRemoved(e) {
		let t = this.view.removed;
		for (; this.removed < t.length && (t[this.removed]?.start ?? 0) < e;) {
			let e = t[this.removed++];
			if (!e) break;
			this.w.push(e.kind === `comment` ? O.Comment : O.Directive, e.start, e.end), this.vs.push(uS), this.ve.push(uS);
		}
	}
	emit(e, t, n) {
		let r = this.sourceStart(t);
		this.flushRemoved(r), this.w.push(e, r, Math.max(r, this.sourceEnd(t, n))), this.vs.push(t), this.ve.push(n);
	}
	emitTrimmed(e, t, n) {
		let r = t, i = n;
		for (; r < i && m(this.code(r));) r++;
		for (; i > r && m(this.code(i - 1));) i--;
		this.emit(e, r, i);
	}
	push(e) {
		this.stack.push(e), this.state = e;
	}
	pop() {
		this.stack.length > 1 && this.stack.pop(), this.state = this.stack[this.stack.length - 1] ?? $.INITIAL;
	}
	code(e) {
		return this.t.charCodeAt(e);
	}
	match(e) {
		return e.lastIndex = this.p, e.test(this.t) ? e.lastIndex : -1;
	}
	lineEnd(e = this.p) {
		if (this.lineEndAt < e) {
			let t = e;
			for (; t < this.n && !ot(this.code(t));) t++;
			this.lineEndAt = t;
		}
		return this.lineEndAt;
	}
	nextLf(e) {
		let t = this.t.indexOf(`
`, e);
		return t < 0 ? this.n : t;
	}
	entityEnd(e) {
		if (this.code(e) !== 35) return -1;
		let t = e + 1;
		for (; h(this.code(t));) t++;
		return t > e + 1 && this.code(t) === 59 ? t + 1 : -1;
	}
	textUnit(e) {
		let t = this.code(e);
		if (e >= this.n || t === 58 || t === 10 || t === 59) return -1;
		let n = this.entityEnd(e);
		return n < 0 ? e + 1 : n;
	}
	comment() {
		let e = this.code(this.p), t = e === 35 && this.entityEnd(this.p) < 0, n = e === 37 && this.code(this.p + 1) === 37 && this.code(this.p + 2) !== 123;
		return t || n ? this.nextLf(this.p) : -1;
	}
	blanks() {
		let e = this.p;
		for (; e < this.n && this.code(e) !== 10 && m(this.code(e));) e++;
		return e > this.p ? e : -1;
	}
	processId(e, t, n) {
		if (this.percentAt !== -2 && this.percentAt < t) {
			let e = this.t.indexOf(`%%`, t);
			this.percentAt = e < 0 ? -2 : e;
		}
		let r = this.percentAt;
		if (r === t && n > t) return this.p = n, !1;
		let i = r >= 0 && r < n ? r : n;
		return this.emit(e, t, i), this.p = i, !0;
	}
	direction() {
		let e = this.lineEnd();
		for (let t = 0; t < 4; t++) {
			let n = this.nextDirection(t, this.p);
			if (n < 0 || n >= e) continue;
			for (let r = this.nextDirection(t, n + 1); r >= 0 && r < e; r = this.nextDirection(t, r + 1)) n = r;
			let r = n + 9;
			for (; m(this.code(r));) r++;
			return [sS[t] ?? Q.DirectionTB, this.nextLf(r + 2)];
		}
	}
	nextDirection(e, t) {
		let n = this.directionAt[e] ?? -1;
		if (n === -2 || n >= t) return n === -2 ? -1 : n;
		let r = oS[e] ?? ``;
		for (let n = this.lower.indexOf(`direction`, t); n >= 0; n = this.lower.indexOf(`direction`, n + 1)) {
			let t = n + 9;
			if (m(this.code(t))) {
				for (; m(this.code(t));) t++;
				if (this.lower.startsWith(r, t)) return this.directionAt[e] = n, n;
			}
		}
		return this.directionAt[e] = -2, -1;
	}
	nextMarker(e, t) {
		let n = this.markerAt[e] ?? -1;
		if (n === -2 || n >= t) return n === -2 ? -1 : n;
		let r = this.lower.indexOf(cS[e] ?? ``, t);
		return this.markerAt[e] = r < 0 ? -2 : r, r;
	}
	step() {
		switch (this.state) {
			case $.INITIAL: return this.initial();
			case $.struct: return this.struct();
			case $.STATE: return this.stateRules();
			default: return this.leaf();
		}
	}
	error() {
		if (this.state !== $.INITIAL && this.state !== $.struct && this.state !== $.STATE) {
			this.emit(O.Error, this.p, this.p), this.pop();
			return;
		}
		let e = Se(this.t, this.p);
		this.emit(O.Error, this.p, e), this.p = e;
	}
	token(e, t) {
		this.emit(e, this.p, t), this.p = t;
	}
	statements() {
		let e;
		if ((e = this.match(g9)) >= 0) this.token(Q.ClassDef, e), this.push($.CLASSDEF);
		else if ((e = this.match(_9)) >= 0) this.token(Q.Class, e), this.push($.CLASS);
		else if ((e = this.match(v9)) >= 0) this.token(Q.Style, e), this.push($.STYLE);
		else return !1;
		return !0;
	}
	stateKeyword() {
		let e = this.match(y9);
		return e < 0 ? !1 : (this.token(Q.State, e), this.push($.STATE), !0);
	}
	note() {
		let e = this.match(b9);
		return e < 0 ? !1 : (this.token(Q.Note, e), this.push($.NOTE), !0);
	}
	edges(e) {
		let t = this.p, n = this.code(t);
		if (this.t.startsWith(`[*]`, t)) return this.token(Q.EdgeState, t + 3), !0;
		let r = t;
		for (; r < this.n;) {
			let e = this.code(r);
			if (e === 58 || e === 10 || e === 45 || e === 123 || m(e) || this.t.startsWith(`@{`, r)) break;
			r++;
		}
		if (r > t) return this.processId(Q.Id, t, r), !0;
		let i = this.descr();
		if (i >= 0) return this.emitTrimmed(Q.Descr, t, i), this.p = i, !0;
		if (n === 45 && this.t.startsWith(`-->`, t)) this.token(Q.Arrow, t + 3);
		else if (e && n === 45 && this.code(t + 1) === 45) this.token(Q.Concurrent, t + 2);
		else if (this.t.startsWith(`:::`, t)) this.token(Q.StyleSeparator, t + 3);
		else if (this.t.startsWith(`@{`, t)) this.token(Q.EmbedFold, this.match(w9));
		else return !1;
		return !0;
	}
	descr() {
		let e = this.p;
		for (; m(this.code(e));) e++;
		if (this.code(e) !== 58) return -1;
		e++;
		let t = 0;
		for (;;) {
			let n = this.textUnit(e);
			if (n < 0 && this.code(e) === 58 && (n = this.textUnit(e + 1)), n < 0) break;
			e = n, t++;
		}
		return t > 0 ? e : -1;
	}
	initialHead() {
		let e = this.p, t;
		if ((t = this.match(c9)) >= 0) this.token(Q.Click, t);
		else if ((t = this.match(l9)) >= 0) this.token(Q.Href, t);
		else if ((t = this.string()) >= 0) this.token(Q.String, t);
		else if ((t = this.match(u9)) >= 0) this.token(Q.Default, t);
		else {
			let e = this.direction();
			if (!e) return !1;
			this.token(e[0], e[1]);
		}
		return this.p > e;
	}
	string() {
		let e = this.p;
		if (this.code(e) !== 34) return -1;
		if (this.quoteAt !== -2 && this.quoteAt <= e) {
			let t = this.t.indexOf(`"`, e + 1);
			this.quoteAt = t < 0 ? -2 : t;
		}
		return this.quoteAt >= 0 ? this.quoteAt + 1 : -1;
	}
	initial() {
		let e = this.p, t = this.code(e), n;
		if (!(t === 109 && this.embed()) && !this.initialHead()) {
			if (t === 10) {
				let t = e;
				for (; this.code(t) === 10;) t++;
				return this.token(O.Newline, t);
			}
			if (m(t)) {
				let t = e;
				for (; m(this.code(t));) t++;
				this.p = t;
			} else {
				if ((n = this.comment()) >= 0) return this.token(O.Comment, n);
				if ((n = this.match(d9)) >= 0) return this.token(Q.Scale, n), this.push($.SCALE);
				if ((n = this.match(p9)) >= 0) return this.token(Q.AccTitle, n), this.push($.acc_title);
				if ((n = this.match(m9)) >= 0) return this.token(Q.AccDescr, n), this.push($.acc_descr);
				if ((n = this.match(h9)) >= 0) return this.token(Q.AccDescrOpen, n), this.push($.acc_descr_multiline);
				if (!(this.statements() || this.stateKeyword())) {
					if (t === 123) return this.token(Q.StructStart, e + 1), this.pop(), this.push($.struct);
					if (!this.note()) {
						if ((n = this.match(x9)) >= 0 || (n = this.match(S9)) >= 0) return this.token(Q.Sd, n);
						if ((n = this.match(C9)) >= 0) return this.token(Q.HideEmpty, n);
						this.edges(!1) || this.token(Q.Invalid, e + 1);
					}
				}
			}
		}
	}
	struct() {
		let e = this.p, t = this.code(e), n;
		if ((n = this.blanks()) >= 0) {
			this.p = n;
			return;
		}
		if ((n = this.comment()) >= 0) return this.token(O.Comment, n);
		if (t === 109 && this.embed() || this.statements() || this.stateKeyword()) return;
		let r = this.direction();
		if (r) return this.token(r[0], r[1]);
		if (t === 125) return this.token(Q.StructStop, e + 1), this.pop();
		t === 10 ? this.p++ : this.note() || this.edges(!0) || this.error();
	}
	embed() {
		let e = this.p, t = e - 1;
		for (; t >= 0 && d(this.code(t));) t--;
		if (t >= 0 && this.code(t) !== 10) return !1;
		let n = this.nextLf(e), r = ft(this.t, e, n);
		return r < 0 ? !1 : (this.emit(Q.Embed, e, e + 7), this.embedHead(S(this.t, e + 7, d), r), this.emit(Q.EmbedOpen, r, r + 1), this.embedBody(n + 1), !0);
	}
	embedHead(e, t) {
		let n = e;
		for (; n < t && this.code(n) !== 91 && !d(this.code(n));) n++;
		if (n > e && this.emit(Q.EmbedId, e, n), this.code(n) === 91) {
			let e = n + 1;
			if (this.code(e) === 34) {
				for (e++; e < t && this.code(e) !== 34;) e++;
				e++;
			}
			for (; e < t && this.code(e) !== 93;) e++;
			e < t && (this.emit(Q.EmbedTitle, n, e + 1), n = e + 1);
		}
		for (; n < t && d(this.code(n));) n++;
		n < t && this.emit(O.Error, n, t);
	}
	embedBody(e) {
		let t = this.sourceEnd(e - 1, e), n = be(this.t, e, this.n, m);
		if (n < 0) {
			this.emitBody(t, this.src.length, e, this.n), this.p = this.n;
			return;
		}
		let r = S(this.t, n, d);
		this.emitBody(t, this.sourceStart(n), e, n), this.emit(Q.EmbedEnd, r, r + 1), this.p = r + 1;
	}
	emitBody(e, t, n, r) {
		this.flushRemoved(e), this.w.push(Q.EmbedBody, e, Math.max(e, t)), this.vs.push(n), this.ve.push(r);
		let i = this.view.removed;
		for (; this.removed < i.length && (i[this.removed]?.start ?? 0) < t;) this.removed++;
	}
	stateRules() {
		let e = this.p, t = this.code(e), n;
		if ((n = this.blanks()) >= 0) {
			this.p = n;
			return;
		}
		if ((n = this.comment()) >= 0) return this.token(O.Comment, n);
		let r = this.lineEnd();
		for (let t = 0; t < cS.length; t++) {
			let n = this.nextMarker(t, e);
			if (n < 0 || n >= r) continue;
			for (let e = this.nextMarker(t, n + 1); e >= 0 && e < r; e = this.nextMarker(t, e + 1)) n = e;
			let i = n + (cS[t]?.length ?? 0);
			return this.emitTrimmed(lS[t] ?? Q.Fork, e, n), this.emit(Q.Marker, n, i), this.p = i, this.pop();
		}
		if (t === 34) return this.token(Q.Quote, e + 1), this.push($.STATE_STRING);
		if ((n = this.match(tS)) >= 0) return this.token(Q.As, n), this.push($.STATE_ID);
		if ((n = this.multiWord()) >= 0) return this.token(Q.MultiWordState, n);
		let i = e;
		for (; i < this.n && this.code(i) !== 123 && !m(this.code(i));) i++;
		if (i > e) return this.token(Q.CompositeState, i);
		if (t === 10) return this.p++, this.pop();
		if (t === 123) return this.token(Q.StructStart, e + 1), this.pop(), this.push($.struct);
		this.error();
	}
	multiWord() {
		let e = this.p;
		for (; h(this.code(e));) e++;
		if (e === this.p || !m(this.code(e))) return -1;
		for (; m(this.code(e));) e++;
		if (!h(this.code(e))) return -1;
		if (this.braceAt !== -2 && this.braceAt <= e) {
			let t = this.t.indexOf(`{`, e + 1);
			this.braceAt = t < 0 ? -2 : t;
		}
		return this.braceAt >= 0 && this.braceAt < this.lineEnd(e) ? this.braceAt : -1;
	}
	leaf() {
		let e = aS[this.state];
		if (e !== void 0) return this.token(e, this.nextLf(this.p)), this.pop();
		let t = this.p, n = this.code(t), r;
		switch (this.state) {
			case $.STATE_ID: {
				let e = t;
				for (; e < this.n && this.code(e) !== 10 && this.code(e) !== 123;) e++;
				this.processId(Q.Id, t, e) && this.pop();
				return;
			}
			case $.STATE_STRING: return n === 34 ? (this.token(Q.Quote, t + 1), this.pop()) : this.token(Q.StateDescr, this.upTo(`"`));
			case $.SCALE: return this.scale();
			case $.acc_descr_multiline: return n === 125 ? (this.token(Q.AccDescrClose, t + 1), this.pop()) : this.token(Q.AccDescrMultilineValue, this.upTo(`}`));
			case $.CLASSDEF:
			case $.CLASS:
			case $.STYLE: return this.styleNames();
			case $.NOTE: return this.noteSide();
			case $.NOTE_ID: return this.noteId();
			case $.NOTE_TEXT: return this.noteText();
			case $.FLOATING_NOTE: return (r = this.match(nS)) >= 0 ? (this.token(Q.As, r), this.pop(), this.push($.FLOATING_NOTE_ID)) : n === 34 ? this.token(Q.Quote, t + 1) : this.token(Q.NoteText, this.upTo(`"`));
			case $.FLOATING_NOTE_ID:
				this.processId(Q.Id, t, this.nextLf(t)) && this.pop();
				return;
			default: return this.error();
		}
	}
	scale() {
		if (f(this.code(this.p))) {
			let e = this.p;
			for (; f(this.code(e));) e++;
			return this.token(Q.Width, e);
		}
		let e = this.match(f9);
		if (e < 0) return this.error();
		this.token(Q.ScaleWidth, e), this.pop();
	}
	styleNames() {
		let e, t;
		if (this.state === $.CLASSDEF) {
			if (t = $.CLASSDEFID, (e = this.match(T9)) >= 0) this.token(Q.DefaultClassDefId, e);
			else if ((e = this.match(E9)) >= 0) this.token(Q.ClassDefId, e);
			else return this.error();
		} else if (this.state === $.CLASS) {
			if (t = $.CLASS_STYLE, (e = this.classIds()) < 0) return this.error();
			this.token(Q.ClassEntityIds, e);
		} else {
			if (t = $.STYLEDEF_STYLES, (e = this.match(eS)) < 0) return this.error();
			this.token(Q.StyleIds, e);
		}
		this.pop(), this.push(t);
	}
	upTo(e) {
		let t = this.t.indexOf(e, this.p);
		return t < 0 ? this.n : t;
	}
	classIds() {
		let e = this.p;
		for (; h(this.code(e));) e++;
		if (e === this.p) return -1;
		for (;;) {
			if (this.code(e) !== 44) return e;
			let t = e + 1;
			for (; m(this.code(t));) t++;
			if (!h(this.code(t))) return e;
			for (; h(this.code(t));) t++;
			e = t;
		}
	}
	noteSide() {
		let e;
		if ((e = this.match(rS)) >= 0) this.token(Q.LeftOf, e);
		else if ((e = this.match(iS)) >= 0) this.token(Q.RightOf, e);
		else if (this.code(this.p) === 34) return this.token(Q.Quote, this.p + 1), this.pop(), this.push($.FLOATING_NOTE);
		else return this.error();
		this.pop(), this.push($.NOTE_ID);
	}
	noteId() {
		let e = this.p, t = e;
		for (; m(this.code(t));) t++;
		let n = t;
		for (; t < this.n;) {
			let e = this.code(t);
			if (e === 58 || e === 10 || e === 45 || m(e)) break;
			t++;
		}
		if (t === n) return this.error();
		this.processId(Q.Id, e, t) && (this.pop(), this.push($.NOTE_TEXT));
	}
	noteText() {
		let e = this.p, t = e;
		for (; m(this.code(t));) t++;
		if (this.code(t) === 58) {
			let n = t + 1;
			for (let e = this.textUnit(n); e >= 0; e = this.textUnit(n)) n = e;
			if (n > t + 1) return this.emitTrimmed(Q.NoteText, e + 2, n), this.p = n, this.pop();
		}
		let n = this.endNote();
		if (n < 0) return this.error();
		this.emitTrimmed(Q.NoteText, e, n), this.emit(Q.EndNote, n, n + 8), this.p = n + 8, this.pop();
	}
	endNote() {
		let e = this.p;
		if (this.noEndNoteFrom >= 0 && this.noEndNoteFrom <= e) return -1;
		for (let t = this.lower.indexOf(`end note`, e); t >= 0; t = this.lower.indexOf(`end note`, t + 1)) {
			if (h(this.code(t + 8))) continue;
			let n = t;
			for (; n > e && m(this.code(n - 1));) if (n--, this.code(n) === 10) return t;
		}
		return this.noEndNoteFrom = e, -1;
	}
	atEnd() {
		let e = this.n, t = aS[this.state];
		if (t !== void 0) return this.emit(t, e, e);
		switch (this.state) {
			case $.INITIAL: return this.emit(Q.EndOfInput, e, e);
			case $.STATE_ID:
			case $.FLOATING_NOTE_ID: return this.emit(Q.Id, e, e);
			case $.STATE_STRING: return this.emit(Q.StateDescr, e, e);
			case $.acc_descr_multiline: return this.emit(Q.AccDescrMultilineValue, e, e);
			case $.FLOATING_NOTE: return this.emit(Q.NoteText, e, e);
		}
	}
};
function fS(e, t, n) {
	let r = yt(e, t, n), { text: i, mask: a } = r, o = r.runs ? new fe(r.runs) : void 0, s = lt(r, t), c = new Uint16Array(i.length - s + 1), l = new Uint32Array(i.length - s + 2), u = 0, d = !0;
	for (let e = s; e < i.length; e++) {
		let t = i.charCodeAt(e);
		if (d && m(t)) {
			t === 13 && i.charCodeAt(e + 1) === 10 && e++;
			continue;
		}
		d = !1;
		let n = o ? o.source(e) : e;
		t === 13 ? (t = 10, i.charCodeAt(e + 1) === 10 && e++) : (a?.[n] ?? 0) & 1 && (t = 39), c[u] = t, l[u++] = n;
	}
	c[u] = 10, l[u] = l[u + 1] = e.length;
	let f = ``;
	for (let e = 0; e <= u; e += 4096) f += String.fromCharCode(...c.subarray(e, Math.min(e + 4096, u + 1)));
	let p = [], h = /* @__PURE__ */ new Set();
	for (let e of r.holes) e.kind === `drop` ? h.add(e.start) : p.push(e);
	return {
		text: f,
		at: l.subarray(0, u + 2),
		removed: p,
		drops: h
	};
}
function pS(e, t) {
	if (!e.startsWith(`@{`) || !e.endsWith(`}`)) return;
	let { value: n, diagnostics: r } = _(e.slice(1));
	if (!r.some((e) => e.severity === `error`) && g(n) && Object.keys(n).length === 1) return t.find((e) => e === n.view);
}
function mS(e, t, n) {
	if (!e.endsWith(`}`)) return n(`UNCLOSED`, "Unclosed `@{`: add `}` at the end of the line to close it.", t), !1;
	let r = function(e) {
		return pS(e, [`collapsed`]) !== void 0;
	}(e);
	return r || n(`STATE_DATA`, "`@{ … }` in a state diagram takes only `view: collapsed`, which folds a `mermaid` block.", t), r;
}
function hS(e, t, n, r) {
	for (let { id: i, range: a } of e) {
		let e = t.findIndex((e) => e.id === i);
		e < 0 ? r(`STATE_DATA`, `\`@{ view: collapsed }\` folds a \`mermaid\` block, and \`${i}\` is not one. Folding other states is not supported.`, a) : (t[e] = {
			...t[e],
			folded: !0
		}, n.get(i).folded = !0);
	}
}
const gS = `roundedWithTitle`, _S = `rectWithTitle`, vS = `rect`, yS = `divider`, bS = {
	stateStart: `start`,
	stateEnd: `end`,
	fork: `fork`,
	join: `join`,
	choice: `choice`
};
function xS(e, t) {
	return `${e}:region${t}`;
}
function SS(e) {
	let t;
	for (let n of e ?? []) n.stmt === `dir` && (t = n.value);
	return t;
}
function CS(e) {
	let t = 0, n = e.length;
	for (; t < n && e[t] === `"`;) t++;
	for (; n > t && e[n - 1] === `"`;) n--;
	return e.slice(t, n);
}
function wS(e, t) {
	if (!t) return;
	let n = e.description, r = +(n.length > 0 && n !== e.id);
	Array.isArray(n) && (r = n.length), (e.markdown ??= []).push(r);
}
var TS = class {
	ctx;
	table = /* @__PURE__ */ new Map();
	classes = /* @__PURE__ */ new Map();
	links = [];
	nodes = [];
	records = /* @__PURE__ */ new Map();
	regions = [];
	transitions = [];
	notes = [];
	edgeCount = 0;
	states = 0;
	emptyRegionWarned = !1;
	accTitle = ``;
	accDescr = ``;
	constructor(e) {
		this.ctx = e;
	}
	setAccTitle(e) {
		this.accTitle = e.replace(/^\s+/g, ``);
	}
	setAccDescr(e) {
		this.accDescr = e.replace(/\n\s+/g, `
`);
	}
	build(e) {
		let t = {
			stmt: `state`,
			id: `root`,
			type: `default`,
			doc: e,
			ast: `doc`,
			range: {
				start: 0,
				end: 0
			}
		};
		this.translate(`root`, t, !0), this.extract(t.doc ?? []), this.fetch(t);
		let n = [];
		for (let e of this.nodes) {
			if (e.region) continue;
			let t = typeof e.description == `string` ? [e.description] : e.description;
			e.isGroup && t.length > 1 && this.ctx.error(`COMPOSITE_DESCRIPTION`, `A composite state takes one description, and \`${e.id}\` has ${t.length}: remove the extra ones.`, e.range);
			let r = e.isGroup ? `composite` : bS[e.shape ?? ``] ?? `plain`;
			e.embed && (r = `embed`);
			let i = {
				id: e.id,
				ast: e.ast,
				kind: r,
				descriptions: t.length === 1 && t[0] === e.id ? [] : [...t],
				classes: e.classes,
				styles: e.styles
			};
			e.parent !== void 0 && (i.parent = e.parent), e.isGroup && e.dir !== void 0 && (i.dir = e.dir), e.markdown && (i.markdown = [...e.markdown]), e.embed?.title !== void 0 && (i.title = e.embed.title), e.embed?.folded && (i.folded = !0), n.push(i);
		}
		return {
			direction: SS(e) ?? `TB`,
			states: n,
			regions: this.regions,
			transitions: this.transitions,
			notes: this.notes,
			classes: [...this.classes.values()],
			links: this.links,
			accTitle: this.accTitle,
			accDescr: this.accDescr,
			warnings: []
		};
	}
	translate(e, t, n) {
		if (t.stmt === `relation`) {
			this.translate(e, t.state1, !0), this.translate(e, t.state2, !1);
			return;
		}
		if (t.stmt !== `state` || (t.id === `[*]` ? (t.id = e + (n ? `_start` : `_end`), t.start = n) : t.id = t.id.trim(), !t.doc)) return;
		let r = [], i = [];
		for (let e of t.doc) e.stmt === `state` && e.type === yS ? (r.push({
			...e,
			doc: i
		}), i = []) : i.push(e);
		if (r.length > 0 && i.length > 0) {
			let e = r[r.length - 1];
			r.push({
				...e,
				doc: i,
				ast: t.tail?.ast ?? e.ast,
				region: t.tail?.region ?? r.length + 1
			}), r.forEach((e, n) => e.id = xS(t.id, e.region ?? n + 1)), t.doc = r;
		} else r.length > 0 && (this.emptyRegionWarned || (this.emptyRegionWarned = !0, this.ctx.warn(`EMPTY_REGION`, "A `--` separator needs states after it: a composite state whose last region is empty is drawn without regions.", r[r.length - 1]?.range ?? t.range)), t.doc = t.doc.filter((e) => e.stmt !== `state` || e.type !== yS));
		for (let e of t.doc) this.translate(t.id, e, !0);
	}
	addState(e, t) {
		let n = e.trim(), r = this.table.get(n);
		r || this.table.set(n, r = {
			classes: [],
			styles: []
		});
		for (let e of t ?? []) this.setCssClass(n, e.trim());
		return r;
	}
	setCssClass(e, t) {
		for (let n of e.split(`,`)) (this.table.get(n) ?? this.addState(n)).classes.push(t);
	}
	extract(e) {
		for (let t of e) switch (t.stmt) {
			case `state`:
				this.addState(t.id), this.classNotApplied(t, void 0), t.doc && t.type !== yS && this.classesInside(t.doc, t.id);
				break;
			case `relation`:
				this.addState(t.state1.id, t.state1.classes), this.addState(t.state2.id, t.state2.classes);
				break;
			case `classDef`:
				this.addStyleClass(t.id.trim(), t.classes);
				break;
			case `style`: {
				let e = t.styleClass.split(`,`).map((e) => e.replace(/;/g, ``).trim());
				for (let n of t.id.trim().split(`,`)) (this.table.get(n) ?? this.addState(n)).styles = [...e];
				break;
			}
			case `applyClass`:
				this.setCssClass(t.id.trim(), t.styleClass);
				break;
			case `click`: this.links.push({
				ast: t.ast,
				id: t.id.id,
				url: CS(t.url),
				tooltip: CS(t.tooltip)
			});
		}
	}
	classNotApplied(e, t) {
		let n = e.classes?.[0];
		if (n === void 0) return;
		let r = t ? `inside composite state \`${t}\`` : `on a state written on its own`;
		this.ctx.warn(`CLASS_NOT_APPLIED`, `\`:::${n}\` ${r} sets no class (v12 ignores it too): use it in a top-level transition, or write \`class ${e.id} ${n}\` at the top level.`, e.range);
	}
	classesInside(e, t) {
		for (let n of e) n.stmt === `relation` ? (this.classNotApplied(n.state1, t), this.classNotApplied(n.state2, t)) : n.stmt === `state` && (this.classNotApplied(n, t), n.doc && this.classesInside(n.doc, n.type === yS ? t : n.id));
	}
	addStyleClass(e, t) {
		let n = this.classes.get(e);
		if (n || this.classes.set(e, n = {
			id: e,
			styles: [],
			textStyles: []
		}), t) for (let e of t.split(`,`)) {
			let t = e.replace(/([^;]*);/, `$1`).trim();
			e.includes(`color`) && n.textStyles.push(t.replace(`fill`, `bgFill`).replace(`color`, `fill`)), n.styles.push(t);
		}
	}
	fetch(e, t) {
		e.id !== `root` && this.node(e, t);
		for (let t of e.doc ?? []) if (t.stmt === `state`) this.fetch(t, e);
		else if (t.stmt === `relation`) {
			this.fetch(t.state1, e), this.fetch(t.state2, e);
			let n = {
				start: t.state1.range.start,
				end: t.state2.range.end
			};
			this.transitions.push({
				id: `edge${this.edgeCount++}`,
				ast: t.ast,
				from: t.state1.id,
				to: t.state2.id,
				label: t.description ?? ``
			});
			let r = this.transitions.length;
			s(this.ctx, `maxEdges`, r, this.ctx.maxEdges, `transitions`, n);
		}
	}
	node(e, t) {
		let { id: n } = e, r = this.records.get(n), i = !1;
		if (!r) {
			let t = vS;
			e.start === !0 ? t = `stateStart` : e.start === !1 && (t = `stateEnd`), e.type !== "default" && (t = e.type);
			let a = this.table.get(n);
			r = {
				id: n,
				ast: e.ast,
				range: e.range,
				shape: t,
				description: n,
				isGroup: !1,
				region: !1,
				classes: a ? [...a.classes] : [],
				styles: a ? [...a.styles] : []
			}, this.records.set(n, r), (i = n !== `` && n !== `</join></fork>` && n !== `</choice>`) && this.nodes.push(r);
		}
		if ((e.embed || r.embed) && this.blockMention(r, e), this.describe(r, e.description, e.markdown), !r.isGroup && e.doc && this.group(r, e, t), i && !r.region && this.countState(e.range), (e.doc || e.description && e.description !== ``) && (r.content = !0), t && t.id !== `root` && !this.holds(n, t.id) && (r.parent = t.id), e.note) {
			let t = e.note.position === `left of` ? `left` : `right`;
			this.notes.push({
				ast: e.note.ast,
				target: n,
				side: t,
				text: e.note.text
			}), this.edgeCount++;
		}
	}
	countState(e) {
		this.states++, s(this.ctx, `maxNodes`, this.states, this.ctx.maxNodes, `states`, e);
	}
	holds(e, t) {
		for (let n = t; n !== void 0; n = this.records.get(n)?.parent) if (n === e) return !0;
		return !1;
	}
	blockMention(e, t) {
		let { id: n } = e;
		t.embed && !e.embed ? e.content ? this.duplicate(n, t.range, !1) : (e.embed = t.embed, e.ast = t.ast, e.range = t.range) : t.embed ? this.duplicate(n, t.range, !0) : (t.doc || t.description && t.description !== ``) && this.duplicate(n, t.range, !1);
	}
	duplicate(e, t, n) {
		this.ctx.error(`EMBED_DUPLICATE_ID`, n ? `Duplicate block id \`${e}\`: another \`mermaid ${e}\` block has it. Give each block its own id.` : `Duplicate id \`${e}\`: it names the \`mermaid ${e}\` block, so it cannot also be a composite state or a state with a description. Rename the state, or drop its description and body to refer to the block.`, t);
	}
	describe(e, t, n) {
		let { id: r } = e;
		t && (wS(e, n), Array.isArray(e.description) ? (e.shape = _S, e.description.push(...[t].flat())) : e.description.length > 0 ? (e.shape = _S, e.description = e.description === r ? [t].flat() : [e.description, t].flat()) : (e.shape = vS, e.description = Array.isArray(t) ? [...t] : t)), Array.isArray(e.description) && e.description.length === 1 && e.shape === _S && (e.shape = e.isGroup ? gS : vS);
	}
	group(e, t, n) {
		let { id: r } = e;
		e.isGroup = !0;
		let i = SS(t.doc);
		if (i !== void 0 && (e.dir = i), t.type === yS && n) {
			e.shape = yS, e.region = !0;
			let a = {
				id: r,
				ast: t.ast,
				parent: n.id
			};
			i !== void 0 && (a.dir = i), this.regions.push(a);
		} else e.shape = gS, t.ast.startsWith(`s:`) && (e.ast = t.ast);
	}
};
const ES = [O.Newline, Q.EndOfInput], eC = M(O.Newline, Q.EndOfInput, O.EOF), tC = M(O.Newline, Q.EndOfInput, O.EOF, Q.StructStop), nC = {
	[Q.DirectionTB]: `TB`,
	[Q.DirectionBT]: `BT`,
	[Q.DirectionRL]: `RL`,
	[Q.DirectionLR]: `LR`
}, rC = {
	[Q.Fork]: `fork`,
	[Q.Join]: `join`,
	[Q.Choice]: `choice`
}, iC = [
	Q.Id,
	Q.EdgeState,
	Q.CompositeState,
	Q.StateDescr,
	Q.Fork,
	Q.Join,
	Q.Choice,
	Q.Note,
	Q.ClassDef,
	Q.Class,
	Q.Style,
	Q.DirectionTB,
	Q.DirectionBT,
	Q.DirectionRL,
	Q.DirectionLR,
	Q.AccTitle,
	Q.AccDescr,
	Q.AccDescrMultilineValue,
	Q.Click,
	Q.HideEmpty,
	Q.Scale,
	Q.Embed
], aC = [
	...iC,
	...ES,
	O.EOF
], oC = [
	...iC,
	Q.Concurrent,
	...ES,
	Q.StructStop
], sC = [Q.Sd], cC = [Q.Sd, ...ES], lC = [Q.Id, Q.EdgeState], uC = [Q.Id], dC = [
	Q.StyleSeparator,
	Q.Descr,
	Q.Arrow
], fC = [...dC, Q.EmbedFold], pC = [Q.StyleSeparator, Q.Descr], mC = [Q.StructStart], hC = [Q.StructStop], gC = [Q.As], _C = [Q.ClassDefId], vC = [Q.ClassDefStyleOpts], yC = [Q.StyleIds], bC = [Q.StyleDefStyleOpts], xC = [Q.ClassEntityIds], SC = [Q.StyleClass], CC = [
	Q.LeftOf,
	Q.RightOf,
	Q.NoteText
], wC = [Q.NoteText], TC = [Q.Width], EC = [Q.AccTitleValue], ew = [Q.AccDescrValue], tw = [Q.String, Q.Href], nw = [Q.String], rw = [Q.EmbedId], iw = [Q.EmbedTitle, Q.EmbedOpen], aw = [Q.EmbedOpen], ow = [Q.EmbedBody], sw = [Q.EmbedEnd], cw = M(Q.Arrow, Q.StyleSeparator, Q.StructStart, Q.StructStop, Q.Concurrent), lw = new D([
	["`stateDiagram` or `stateDiagram-v2`", [Q.Sd]],
	["a state such as `A` or `[*]`", [Q.Id, Q.EdgeState]],
	["an arrow `-->`", [Q.Arrow]],
	["`:::` and a class name", [Q.StyleSeparator]],
	["a description such as `: text`", [Q.Descr]],
	["`as` and a state id", [Q.As]],
	["`{`", [Q.StructStart]],
	["`}`", [Q.StructStop]],
	[`a class name`, [Q.ClassDefId, Q.StyleClass]],
	["state ids such as `A,B`", [Q.StyleIds, Q.ClassEntityIds]],
	["styles such as `fill:#f96`", [Q.ClassDefStyleOpts, Q.StyleDefStyleOpts]],
	["`left of` or `right of`", [Q.LeftOf, Q.RightOf]],
	[`note text`, [Q.NoteText]],
	[`a quoted string`, [Q.String]],
	["`href`", [Q.Href]],
	["a width such as `200`", [Q.Width]],
	[`a title`, [Q.AccTitleValue]],
	[`a description`, [Q.AccDescrValue]],
	["`--` between regions", [Q.Concurrent]],
	[`a block id`, [Q.EmbedId]],
	["a block title such as `[\"Title\"]`", [Q.EmbedTitle]],
	["`{` at the end of the line", [Q.EmbedOpen]],
	["`}` on its own line, closing the block", [Q.EmbedEnd]],
	["`@{ view: collapsed }`", [Q.EmbedFold]],
	["a statement such as `state`, `note`, `classDef`, `class` or `style`", [
		Q.CompositeState,
		Q.StateDescr,
		Q.Fork,
		Q.Join,
		Q.Choice,
		Q.Note,
		Q.ClassDef,
		Q.Class,
		Q.Style,
		Q.DirectionTB,
		Q.DirectionBT,
		Q.DirectionRL,
		Q.DirectionLR,
		Q.AccTitle,
		Q.AccDescr,
		Q.AccDescrMultilineValue,
		Q.Click,
		Q.HideEmpty,
		Q.Scale,
		Q.Embed
	]],
	[`a line break`, [O.Newline, Q.EndOfInput]],
	[`the end of the text`, [O.EOF]]
]), uw = {
	[Q.ClassDef]: "write it as `classDef <name> <styles>`, e.g. `classDef hot fill:#f96`",
	[Q.Class]: "write it as `class <state ids> <class name>`, e.g. `class A,B hot`",
	[Q.Style]: "write it as `style <state ids> <styles>`, e.g. `style A fill:#f96`",
	[Q.Note]: "write it as `note left of <state> : <text>`, or `note right of <state>`, the text on the lines after it, then `end note`",
	[Q.Click]: "write it as `click <state> \"<url>\" \"<tooltip>\"` or `click <state> href \"<url>\"`",
	[Q.StateDescr]: "write it as `state \"<description>\" as <id>`",
	[Q.Scale]: "write it as `scale <number> width`",
	[Q.Embed]: "write it as `mermaid <id>[\"Title\"] {`, then the diagram, then `}` on its own line"
}, dw = {
	[Q.StructStart]: "a composite state is written `state <id> {`",
	[Q.Descr]: "a description follows a state id, e.g. `A : waiting`",
	[Q.String]: "quoted text is a description, e.g. `state \"Waiting\" as W`",
	[Q.Default]: "`default` is a keyword: use another state id",
	[Q.Href]: "`href` is a keyword: use another state id",
	[Q.Arrow]: "a transition starts at a state, e.g. `A --> B`"
};
function fw(e, t, n) {
	return e === `[*]` ? `${t ? `${t.name}/` : ``}[*]${n ? `end` : `start`}` : e;
}
function pw(e, t) {
	let n = e.charCodeAt(t);
	return Number.isNaN(n) ? `end of the text` : n === 10 || n === 13 ? `line break` : `space`;
}
function mw(e) {
	return e.startsWith(`:`) ? e.slice(1).trim() : e.trim();
}
function hw(e) {
	return `A state name must be a single word, got \`${e}\`: write \`state "${e}" as ${e.replace(/\s+/g, `_`)} {\` to show the words.`;
}
function gw(e, t, n, r) {
	n && e.warning(`IGNORED_IN_COMPOSITE`, `\`${t}\` inside composite state \`${n.name}\` does nothing (v12 ignores it too): move it to the top level.`, r);
}
function _w(e, t, n, r) {
	t && n.trim() === `click` && e.warning(`IGNORED_IN_COMPOSITE`, `\`click\` inside composite state \`${t.name}\` is no link: v12 reads the line as state names, and so does v13. Move it to the top level.`, r);
}
function vw(e, t) {
	e.warning(`SCALE_IGNORED`, "`scale … width` does nothing (v12 ignores it too): set the width with `state.useMaxWidth` or the container instead.", t);
}
function yw(e, t) {
	let n = e.endsWith(`:`) ? e.slice(0, -1) : e, r = t.slice(n.length).trim();
	return r.startsWith(`:`) ? `\`state ${t}\` is not read: \`state\` takes no description, so the text after \`:\` is not drawn (v12 ignores it too). Write \`${n} : ${r.slice(1).trim() || `text`}\`, without \`state\`.` : `\`state ${t}\` declares nothing: v12 reads each word after \`state\` as a \`state X\` line of its own, and those draw nothing. Write one state per line, and mention it in a transition or give it a description, e.g. \`${n} : text\`.`;
}
function bw(e, t, n, r) {
	let i = new Set(t.states.map((e) => e.id));
	for (let { name: t, range: r, words: a } of n) a === void 0 ? i.has(t) || e.warning(`STATE_NOT_DRAWN`, `\`state ${t}\` on its own declares nothing, so \`${t}\` is not drawn: mention it in a transition or give it a description, e.g. \`${t} : text\`.`, r) : e.warning(`STATE_NOT_DRAWN`, yw(t, a), r);
	let a = new Set(t.states.filter((e) => e.kind === `composite`).map((e) => e.id));
	for (let [t, n] of r) a.has(t) ? e.warning(`LINK_NOT_DRAWN`, `\`${t}\` is a composite state, and only simple states take a \`click\` link: this one is not drawn.`, n) : i.has(t) || e.warning(`LINK_NOT_DRAWN`, `\`${t}\` is not drawn, so its \`click\` link is not either: mention it in a transition or give it a description.`, n);
}
function xw(e, t, n, r) {
	let i = t.length - 1;
	for (; i >= 0 && t[i]?.type !== `Divider`;) i--;
	if (i < 0 || i === t.length - 1) return { children: t };
	let a = N(e).slice(2), o = [], s = [], c = r.get(e) ?? 0, l = (e) => {
		c++;
		let t = e[0], n = e[e.length - 1];
		o.push({
			id: `r:${a}#${c}`,
			type: `Region`,
			range: {
				start: t?.range.start ?? 0,
				end: n?.range.end ?? 0
			},
			children: e
		});
	};
	return t.forEach((e, t) => {
		if (s.push(e), e.type !== `Divider`) return;
		l(s);
		let r = n[t];
		r.ast = `r:${a}#${c}`, r.region = c, s = [];
	}), l(s), r.set(e, c), {
		children: o,
		tail: {
			ast: `r:${a}#${c}`,
			region: c
		}
	};
}
var Sw = class extends fn {
	probe;
	st = new le();
	tokens;
	all;
	seen = /* @__PURE__ */ new Set();
	pending = [];
	hint;
	prevHint;
	stmtFrom = 0;
	constructor(e, t, n) {
		super(e), this.probe = n, this.tokens = t.tokens, this.all = t.all;
	}
	text(e = this.i) {
		return this.tokens.text[e] ?? ``;
	}
	range(e = this.i) {
		let t = this.tokens;
		return e >= t.length ? {
			start: this.src.length,
			end: this.src.length
		} : {
			start: t.from[e] ?? 0,
			end: t.to[e] ?? 0
		};
	}
	span(e) {
		let t = this.range(e).start;
		if (this.i <= e) return {
			start: t,
			end: t
		};
		let n = this.range(this.i - 1).end;
		for (; n > t && /\s/.test(this.src[n - 1] ?? ``);) n--;
		return {
			start: t,
			end: n
		};
	}
	own(e) {
		let t = this.tokens.start[e] ?? 0, n = this.tokens.end[e] ?? 0;
		for (; t < n && /\s/.test(this.src[t] ?? ``);) t++;
		for (; n > t && /\s/.test(this.src[n - 1] ?? ``);) n--;
		return {
			start: t,
			end: n
		};
	}
	tested(e) {
		let t = this.probe;
		t?.isAt(this.tokens, this.i) && t.tested(e, this.tokens.start[this.i] ?? 0);
	}
	at(e, t) {
		return this.tested(e), this.kind() === t;
	}
	expect(e) {
		return this.tested(e), e.includes(this.kind()) || this.fail(e), this.i++;
	}
	found(e = this.i) {
		let t = this.kind(e);
		if (t === O.EOF || t === Q.EndOfInput && this.text(e) === ``) return `the end of the text`;
		if (t === O.Newline || t === Q.EndOfInput) return `a line break`;
		let n = this.own(e);
		return ci(this.src.slice(n.start, n.end), `nothing`);
	}
	fail(e, t) {
		this.tested(e);
		let { st: n } = this, r = this.kind(), i = this.where();
		if (r === Q.MultiWordState) throw this.multiWord(i), A;
		if (r === Q.DefaultClassDefId) throw n.diagnostics.error(`CLASSDEF_DEFAULT`, "`classDef default` is not supported in state diagrams: give the class another name and apply it with `class`.", i), A;
		let a = r === O.Error && i.end === i.start, o = this.why(t ?? (a && this.i === this.stmtFrom ? this.prevHint : void 0));
		if ((r === O.Error || r === Q.Invalid) && !this.crossesLine()) {
			let t = this.src.slice(i.start, Math.max(i.end, i.start + 1)).trim(), r = t ? `character \`${t}\`` : pw(this.src, i.start), a = t === `-` && !o ? "; a transition is written `A --> B`" : ``;
			throw n.diagnostics.error(`UNEXPECTED_CHARACTER`, `Unexpected ${r}${o || a}.`, i, { expected: lw.names(e) }), A;
		}
		let s = this.crossesLine() ? `the end of the line` : this.found(), c = n.diagnostics.unexpected(`UNEXPECTED`, i, lw.names(e), s);
		throw o && (c.message = `${c.message.slice(0, -1)}${o}.`), A;
	}
	crossesLine() {
		let { i: e, tokens: t } = this;
		if (e <= this.stmtFrom || e >= t.length) return !1;
		let n = this.kind();
		return n === O.Newline || n === Q.EndOfInput ? !1 : /[\n\r]/.test(this.src.slice(t.end[e - 1] ?? 0, t.start[e] ?? 0));
	}
	where() {
		let { i: e, tokens: t } = this;
		if (e >= t.length) return {
			start: this.src.length,
			end: this.src.length
		};
		let n = this.kind();
		if (n === O.Newline || n === Q.EndOfInput) {
			let n = t.start[e] ?? 0;
			return {
				start: n,
				end: n
			};
		}
		if (this.crossesLine()) {
			let t = this.own(e - 1).end;
			return {
				start: t,
				end: t
			};
		}
		return this.own(e);
	}
	symbol(e, t, n, r) {
		this.pending.push([
			e,
			t,
			n,
			r
		]);
	}
	flushSymbols() {
		for (let [e, t, n, r] of this.pending) {
			let i = r ?? (this.seen.has(e) ? `ref` : `def`);
			r === void 0 && this.seen.add(e), this.st.symbol(e, t, n, i);
		}
		this.pending.length = 0;
	}
	multiWord(e) {
		let t = this.text().replace(/\s*\{$/, ``).trim();
		return this.st.diagnostics.error(`MULTI_WORD_STATE`, hw(t), e), t;
	}
	why(e) {
		let t = e ?? this.hint;
		return t ? `; ${t}` : ``;
	}
	recover(e, t) {
		this.prevHint = this.hint, this.hint = void 0, this.probe?.freeze();
		let { tokens: n, src: r } = this, i = e ? tC : eC, a = this.i;
		for (; a < n.length && i[n.kind[a] ?? O.EOF] !== 1 && !(a > t && /[\n\r]/.test(r.slice(n.end[a - 1] ?? 0, n.start[a] ?? 0)));) a++;
		this.i = a;
	}
};
const Cw = M(Q.State, Q.Quote, Q.Marker, Q.EndNote, Q.AccDescrOpen, Q.AccDescrClose, Q.ScaleWidth), ww = M(Q.State, Q.AccDescrOpen);
function Tw(e, t, n) {
	let r = fS(e, t.bodyStart, t.directives.map((e) => e.range)), { tokens: i, viewStart: a, viewEnd: o } = function(e, t, n) {
		return new dS(e, t).run(n);
	}(e, r, n), s = r.text.length - 1, c = [], l = [], u = [], d = [], f = [], p = [], m = -1, h = O.EOF;
	for (let e = 0; e < i.length; e++) {
		let t = i.kind[e] ?? O.EOF, n = a[e] ?? 0xffffffff;
		if (t === O.EOF || n === 0xffffffff || t === O.Comment || t === O.Directive) continue;
		let g = i.start[e] ?? 0, _ = i.end[e] ?? 0;
		if (Cw[t] === 1) {
			ww[t] !== 1 && (t !== Q.Quote || h === Q.StateDescr || h === Q.NoteText) && f.length > 0 ? f[f.length - 1] = Math.max(f[f.length - 1] ?? 0, _) : m < 0 && (m = g), h = t;
			continue;
		}
		let v = Math.min(o[e] ?? n, s);
		c.push(t), l.push(g), u.push(_), d.push(m >= 0 ? m : g), f.push(r.drops.has(_) ? _ + 1 : _), p.push(gn(r.text.slice(Math.min(n, v), v))), m = -1, h = t;
	}
	return {
		tokens: {
			kind: Uint16Array.from(c),
			start: Uint32Array.from(l),
			end: Uint32Array.from(u),
			from: Uint32Array.from(d),
			to: Uint32Array.from(f),
			text: p,
			length: c.length
		},
		all: i
	};
}
function Ew(e, t = {}) {
	return new iT(e, t).parse();
}
const eT = Object.freeze({ stmt: `noop` }), tT = /^stateDiagram(?:-v2)?/i, nT = /^`[^`]*`$/, rT = (e) => nT.test(e.trim());
var iT = class extends Sw {
	options;
	pre;
	ids;
	db;
	maxDepth;
	regionCount = /* @__PURE__ */ new Map();
	declared = [];
	lastDeclared = -1;
	firstWord = 0;
	clicks = [];
	embeds = [];
	blocks = /* @__PURE__ */ new Map();
	folds = [];
	dividers = 0;
	constructor(e, n) {
		let r = n.preprocessed ?? y(e), i = n.probe === void 0 ? void 0 : new ue(e, n.probe, cw);
		i && r.frontMatter && i.offset < r.bodyStart && i.outside(`frontMatter`), super(e, Tw(e, r, i), i), this.options = n, this.pre = r, n.preprocessed || this.st.diagnostics.list.push(...r.diagnostics), this.ids = this.st.ids;
		let a = this.st.diagnostics;
		this.db = new TS({
			error: (e, t, n) => void a.error(e, t, n),
			warn: (e, t, n) => void a.warning(e, t, n),
			maxNodes: n.maxNodes,
			maxEdges: n.maxEdges
		}), this.maxDepth = n.maxDepth ?? t.maxDepth, i?.trivia(this.all);
	}
	parse() {
		let { st: e, src: t } = this, n = [], r = [];
		this.header(n), this.document(void 0, {
			items: r,
			nodes: n
		}), hS(this.folds, this.embeds, this.blocks, this.report);
		let i = () => e.diagnostics.list.filter((e) => e.severity === `warning`), a = this.db.build(r);
		bw(this.st.diagnostics, a, this.declared, this.clicks), a.warnings = i();
		let o = this.pre.frontMatter?.title;
		o && (a.title = o);
		let s = {
			id: `doc`,
			type: `Document`,
			range: {
				start: this.pre.bodyStart,
				end: t.length
			},
			children: n
		}, c = e.result(a, s, this.all, this.options, this.probe);
		return this.embeds.length > 0 && (c.embeds = this.embeds), c.edgeCount = a.transitions.length, c;
	}
	header(e) {
		for (;;) {
			this.tested(cC);
			let e = this.kind();
			if (e === O.Newline || e === Q.EndOfInput) this.i++;
			else break;
		}
		if (this.kind() !== Q.Sd) {
			try {
				this.fail(sC);
			} catch (e) {
				if (e !== A) throw e;
			}
			let e = this.tokens.kind.indexOf(Q.Sd, this.i);
			if (e < 0) {
				this.i = vt(this.tokens, this.i, eC);
				return;
			}
			this.probe?.freeze(), this.i = e;
		}
		let t = this.i++, { start: n } = this.own(t), r = tT.exec(this.text(t).trim())[0], i = {
			id: this.ids.statement(`st`),
			type: `Header`,
			range: {
				start: n,
				end: n + r.length
			},
			keyword: r
		};
		e.push(i), this.st.statement(`header`, i.range);
	}
	document(e, t) {
		for (;;) {
			this.tested(e ? oC : aC);
			let n = this.kind();
			if (n === O.Newline || n === Q.EndOfInput) {
				this.i++;
				continue;
			}
			if (n === O.EOF || n === Q.StructStop && e) return;
			let r = this.stmtFrom = this.i, i = this.pending.length;
			try {
				this.statement(e, t), this.prevHint = this.hint, this.flushSymbols();
			} catch (t) {
				if (t !== A) throw t;
				this.pending.length = i, this.recover(e !== void 0, r), this.i === r && this.i++;
			}
		}
	}
	simple(e, t, n = []) {
		let r = {
			id: this.ids.statement(`st`),
			type: e,
			range: this.span(t),
			refs: n
		};
		return this.st.statement(e.charAt(0).toLowerCase() + e.slice(1), r.range), r;
	}
	statement(e, t) {
		let { items: n, nodes: r } = t, i = this.i, a = this.kind();
		switch (this.hint = uw[a], a) {
			case Q.Id:
			case Q.EdgeState: return a === Q.Id && _w(this.st.diagnostics, e, this.text(i), this.own(i)), this.stateOrTransition(e, t);
			case Q.ClassDef: {
				this.i++;
				let t = this.text(this.expect(_C)).trim(), a = this.text(this.expect(vC)).trim();
				this.symbol(t, `class`, this.own(i + 1), `def`), n.push({
					stmt: `classDef`,
					id: t,
					classes: a
				}), r.push(this.simple(`ClassDef`, i, [t])), gw(this.st.diagnostics, `classDef`, e, r.at(-1).range);
				return;
			}
			case Q.Style: {
				this.i++;
				let t = this.text(this.expect(yC)).trim(), a = this.text(this.expect(bC)).trim();
				this.refs(i + 1), n.push({
					stmt: `style`,
					id: t,
					styleClass: a
				}), r.push(this.simple(`Style`, i, t.split(`,`))), gw(this.st.diagnostics, `style`, e, r.at(-1).range);
				return;
			}
			case Q.Class: {
				this.i++;
				let t = this.text(this.expect(xC)).trim(), a = this.expect(SC), o = this.text(a).trim();
				this.refs(i + 1), this.symbol(o, `class`, this.own(a), `ref`), n.push({
					stmt: `applyClass`,
					id: t,
					styleClass: o
				}), r.push(this.simple(`Class`, i, [...t.split(`,`), o])), gw(this.st.diagnostics, `class`, e, r.at(-1).range);
				return;
			}
			case Q.CompositeState: {
				this.i++;
				let a = this.text(i).trim();
				if (this.at(mC, Q.StructStart)) return this.composite(e, t, i, a, i, void 0);
				let o = this.stateNode(i, a, this.own(i), e, void 0, !0);
				o.declaredOnly = !0, r.push(o), this.st.statement(`state`, o.range), this.declare(i, a, o.range), n.push(eT);
				return;
			}
			case Q.StateDescr: return this.describedState(e, t);
			case Q.MultiWordState: {
				let n = this.multiWord(this.own(this.i));
				return this.i++, this.at(mC, Q.StructStart) ? this.composite(e, t, i, n, i, void 0) : void 0;
			}
			case Q.Click: return this.click(t);
			case Q.Embed: return this.embed(t);
			default: return this.simpleStatement(a, e, t) ? void 0 : this.fail(e ? oC : aC, dw[a]);
		}
	}
	simpleStatement(e, t, n) {
		let { items: r, nodes: i } = n, a = this.i;
		switch (e) {
			case Q.Fork:
			case Q.Join:
			case Q.Choice: {
				this.i++;
				let n = this.text(a).trim(), o = this.stateNode(a, n, this.own(a), t);
				return o.pseudo = rC[e], i.push(o), this.st.statement(`state`, o.range), r.push({
					stmt: `state`,
					id: this.text(a),
					type: rC[e],
					ast: o.id,
					range: o.range
				}), !0;
			}
			case Q.Concurrent: {
				this.i++;
				let e = this.simple(`Divider`, a);
				return i.push(e), r.push({
					stmt: `state`,
					id: `divider-id-${++this.dividers}`,
					type: `divider`,
					ast: e.id,
					range: e.range
				}), !0;
			}
			case Q.Note: return this.note(t, n), !0;
			case Q.DirectionTB:
			case Q.DirectionBT:
			case Q.DirectionRL:
			case Q.DirectionLR: return this.i++, r.push({
				stmt: `dir`,
				value: nC[e] ?? `TB`
			}), i.push(this.simple(`Direction`, a)), !0;
			case Q.AccTitle: return this.i++, this.db.setAccTitle(this.text(this.expect(EC)).trim()), r.push(eT), i.push(this.simple(`AccTitle`, a)), !0;
			case Q.AccDescr: return this.i++, this.db.setAccDescr(this.text(this.expect(ew)).trim()), r.push(eT), i.push(this.simple(`AccDescr`, a)), !0;
			case Q.AccDescrMultilineValue: return this.i++, this.db.setAccDescr(this.text(a).trim()), r.push(eT), i.push(this.simple(`AccDescr`, a)), !0;
			case Q.HideEmpty: return this.i++, r.push(eT), i.push(this.simple(`HideEmpty`, a)), !0;
			case Q.Scale: return this.i++, this.expect(TC), r.push(eT), i.push(this.simple(`Scale`, a)), vw(this.st.diagnostics, i.at(-1).range), !0;
			default: return !1;
		}
	}
	refs(e) {
		let t = this.own(e), n = t.start;
		for (let e of this.src.slice(t.start, t.end).split(`,`)) {
			let t = e.trim(), r = n + e.indexOf(t);
			t && this.symbol(t, `state`, {
				start: r,
				end: r + t.length
			}, `ref`), n += e.length + 1;
		}
	}
	declare(e, t, n) {
		let r = this.declared.at(-1), i = this.own(e);
		r && this.lastDeclared === e - 1 && !this.src.slice(r.range.end, i.start).includes(`
`) ? (r.range = {
			start: r.range.start,
			end: i.end
		}, r.words = this.src.slice(this.firstWord, i.end)) : (this.declared.push({
			name: t,
			range: n
		}), this.firstWord = i.start), this.lastDeclared = e;
	}
	stateNode(e, t, n, r, i, a) {
		let o = this.ids.node(fw(t, r, i));
		return a && t.length > 1 && t.endsWith(`:`) ? this.symbol(t.slice(0, -1), `state`, {
			...n,
			end: n.end - 1
		}) : t !== `[*]` && this.symbol(t, `state`, n), {
			id: o,
			type: `State`,
			range: this.span(e),
			name: t,
			nameRange: n
		};
	}
	idStatement(e, t) {
		let n = this.expect(lC), r = this.text(n).trim(), i = this.stateNode(n, r, this.own(n), e, t), a = {
			stmt: `state`,
			id: r,
			type: `default`,
			description: ``,
			ast: i.id,
			range: i.range
		};
		if (this.at(dC, Q.StyleSeparator)) {
			this.i++;
			let e = this.expect(uC), t = this.text(e).trim();
			this.symbol(t, `class`, this.own(e), `ref`), a.classes = [t], i.className = t, i.range = a.range = this.span(n);
		}
		return [a, i];
	}
	stateOrTransition(e, t) {
		let n = this.i, [r, i] = this.idStatement(e);
		if (this.tested(fC), this.kind() === Q.EmbedFold) return this.fold(n, r.range);
		if (this.kind() === Q.Descr) {
			let e = this.i++;
			r.description = mw(this.text(e)), i.description = r.description, i.range = this.span(n), t.items.push(r), t.nodes.push(i), this.st.statement(`state`, i.range);
			return;
		}
		if (this.kind() !== Q.Arrow) {
			t.items.push(r), t.nodes.push(i), this.st.statement(`state`, i.range);
			return;
		}
		this.i++;
		let [a, o] = this.idStatement(e, !0), s = fw(i.name, e, !1), c = fw(o.name, e, !0), l = {
			id: this.ids.edge(s, c),
			type: `Transition`,
			range: this.span(n),
			from: i.name,
			to: o.name,
			children: [i, o]
		}, u = {
			stmt: `relation`,
			state1: r,
			state2: a,
			ast: l.id
		};
		if (this.tested(pC), this.kind() === Q.Descr) {
			let e = mw(this.text(this.i++));
			u.description = e, l.label = e, l.range = this.span(n);
		}
		t.items.push(u), t.nodes.push(l), this.st.statement(`transition`, l.range);
	}
	describedState(e, t) {
		let n = this.i++, r = this.text(n);
		this.expect(gC);
		let i = this.expect(uC), a = this.text(i);
		if (this.at(mC, Q.StructStart)) return this.composite(e, t, n, a.trim(), i, r);
		let o = a, s = r.trim();
		if (a.includes(`:`)) {
			let e = a.split(`:`);
			o = e[0] ?? ``, s = [s, e[1] ?? ``];
		}
		let c = this.own(i), l = o.trim(), u = {
			start: c.start,
			end: c.start + l.length
		}, d = this.stateNode(n, l, u, e);
		d.description = Array.isArray(s) ? s.join(`:`) : s, t.nodes.push(d), this.st.statement(`state`, d.range);
		let f = {
			stmt: `state`,
			id: o,
			type: `default`,
			description: s,
			ast: d.id,
			range: d.range
		};
		rT(r) && (f.markdown = !0), t.items.push(f);
	}
	composite(e, t, r, i, a, o) {
		let s = this.i++, c = (e?.depth ?? 0) + 1, l = this.own(a);
		i !== `` && this.symbol(i, `state`, l);
		let u = {
			id: this.ids.subgraph(i),
			type: `Composite`,
			range: this.range(r),
			name: i,
			nameRange: l,
			children: []
		};
		o !== void 0 && (u.description = o);
		let d = this.st.beginStatement(`composite`, u.range.start), f = {
			items: [],
			nodes: []
		};
		if (c > this.maxDepth ? (this.st.diagnostics.error(n.maxDepth, `Composite states are nested ${c} deep here, over the limit of ${this.maxDepth}. The limit is set by the page or app that renders the diagram.`, this.own(s)), this.skipBody()) : this.document({
			name: i,
			depth: c
		}, f), this.kind() === Q.StructStop) this.i++;
		else {
			let e = this.own(s);
			this.st.diagnostics.error(`UNCLOSED_COMPOSITE`, `Unclosed composite state: the \`{\` of \`${i}\` has no closing \`}\`. Add \`}\` after its last statement.`, e, {
				expected: lw.names(hC),
				related: [tt(this.src)]
			});
		}
		u.range = this.span(r), this.st.endStatement(d, u.range.end);
		let p = xw(i, f.nodes, f.items, this.regionCount);
		u.children = p.children;
		let m = {
			stmt: `state`,
			id: i,
			type: `default`,
			description: o ?? ``,
			doc: f.items,
			ast: u.id,
			range: u.range
		};
		o !== void 0 && rT(o) && (m.markdown = !0), p.tail && (m.tail = p.tail), t.items.push(m), t.nodes.push(u);
	}
	skipBody() {
		let e = 0;
		for (;;) {
			let t = this.kind();
			if (t === O.EOF) return;
			if (t === Q.StructStart) e++;
			else if (t === Q.StructStop) {
				if (e === 0) return;
				e--;
			}
			this.i++;
		}
	}
	note(e, t) {
		let n = this.i++;
		this.tested(CC);
		let r = this.kind();
		if (r === Q.NoteText) {
			let e = this.text(this.i++).trim();
			this.expect(gC);
			let r = this.expect(uC), i = {
				id: this.ids.statement(`note`),
				type: `Note`,
				range: this.span(n),
				target: this.text(r).trim(),
				text: e,
				floating: !0
			};
			t.nodes.push(i), t.items.push(eT), this.st.statement(`note`, i.range), this.st.diagnostics.warning(`FLOATING_NOTE`, "A note with `as` is not attached to a state and is not drawn: write `note left of <state>` or `note right of <state>`.", i.range);
			return;
		}
		r !== Q.LeftOf && r !== Q.RightOf && this.fail(CC);
		let i = this.text(this.i++).trim(), a = this.expect(uC), o = this.text(a).trim();
		if (this.kind() === O.Error) {
			let e = this.own(n);
			throw this.st.diagnostics.error(`UNCLOSED_NOTE`, `Unclosed note: the note on \`${o}\` has no text. Write it after \`:\` on the same line, or on the lines after it and end it with \`end note\`.`, e, et(this.src, this.where())), A;
		}
		let s = this.expect(wC), c = this.text(s).trim(), l = this.ids.statement(`note`), u = this.stateNode(a, o, this.own(a), e);
		u.range = this.own(a);
		let d = {
			id: l,
			type: `Note`,
			range: this.span(n),
			target: o,
			side: i === `left of` ? `left` : `right`,
			text: c,
			children: [u]
		};
		t.nodes.push(d), this.st.statement(`note`, d.range), t.items.push({
			stmt: `state`,
			id: o,
			type: void 0,
			note: {
				position: i,
				text: c,
				ast: l
			},
			ast: u.id,
			range: u.range
		});
	}
	embed(e) {
		let t = this.i++, n = this.expect(rw), r = this.text(n).trim(), i = this.own(n), a;
		this.tested(iw), this.kind() === Q.EmbedTitle && (a = this.text(this.i++).slice(1, -1).trim().replace(/^"(.*)"$/s, `$1`));
		let o = this.expect(aw), s = this.expect(ow), c = {
			start: this.tokens.start[s] ?? 0,
			end: this.tokens.end[s] ?? 0
		};
		if (this.tested(sw), this.kind() !== Q.EmbedEnd) {
			let e = {
				start: this.range(t).start,
				end: this.own(o).end
			};
			throw this.st.diagnostics.error(`UNCLOSED`, `Unclosed block: the \`mermaid ${r}\` block has no closing \`}\`. Add \`}\` on its own line to close it.`, e, {
				expected: lw.names(sw),
				related: [tt(this.src)]
			}), A;
		}
		this.i++, this.symbol(r, `state`, i);
		let l = this.span(t), u = {
			id: this.ids.node(r),
			type: `Embed`,
			range: l,
			name: r,
			nameRange: i,
			bodyRange: c
		};
		a && (u.title = a), e.nodes.push(u), this.st.statement(`embed`, l), e.items.push({
			stmt: `state`,
			id: r,
			type: `default`,
			description: ``,
			ast: u.id,
			range: i,
			embed: this.block(r, a)
		}), this.embeds.push({
			id: r,
			...a ? { title: a } : {},
			text: this.src.slice(c.start, c.end),
			offset: c.start
		});
	}
	block(e, t) {
		let n = t ? { title: t } : {};
		return this.blocks.has(e) || this.blocks.set(e, n), n;
	}
	fold(e, t) {
		let n = this.i++;
		mS(this.text(n), this.own(n), this.report) && this.folds.push({
			id: this.text(e).trim(),
			range: t
		}), this.st.statement(`fold`, this.span(e));
	}
	report = (e, t, n) => void this.st.diagnostics.error(e, t, n);
	click(e) {
		let t = this.i++, n = this.expect(lC), r = this.text(n).trim();
		this.symbol(r, `state`, this.own(n));
		let i = {
			stmt: `state`,
			id: r,
			type: `default`,
			description: ``,
			ast: ``,
			range: this.own(n)
		};
		this.tested(tw);
		let a, o = ``;
		this.kind() === Q.Href ? (this.i++, a = this.text(this.expect(nw))) : (a = this.text(this.expect(nw)), o = this.text(this.expect(nw))), this.expect(ES);
		let s = this.simple(`Click`, t, [r]);
		e.items.push({
			stmt: `click`,
			id: i,
			url: a,
			tooltip: o,
			ast: s.id
		}), e.nodes.push(s), this.clicks.push([r, s.range]);
	}
};
function aT(e, t, n) {
	let { w: r, h: i } = t, a = -r / 2, o = -i / 2;
	switch (t.shape) {
		case `start`:
			e.outline(`mark`, `circle`, {
				class: `state-start`,
				cx: 0,
				cy: 0,
				r: r / 2,
				...n.solid,
				filter: n.shape.filter
			});
			return;
		case `end`:
			e.outline(`mark`, `circle`, {
				class: `state-end`,
				cx: 0,
				cy: 0,
				r: r / 2,
				...n.shape,
				stroke: n.ring,
				"stroke-width": 2
			}), e.outline(`mark`, `circle`, {
				class: `end-state-inner`,
				cx: 0,
				cy: 0,
				r: r * .35714285714285715 / 2,
				fill: n.line.stroke,
				stroke: n.shape.stroke,
				"stroke-width": 2
			});
			return;
		case `choice`: {
			let t = r / 2;
			we(e, `mark`, [
				0,
				-t,
				t,
				0,
				0,
				t,
				-t,
				0
			], n.choiceRadius, n.shape);
			return;
		}
		case `fork`:
		case `join`:
			e.outline(`mark`, `rect`, {
				class: `fork-join`,
				x: a,
				y: o,
				width: r,
				height: i,
				...n.solid
			});
			return;
		case `note`:
			e.outline(`node`, `rect`, {
				x: a,
				y: o,
				width: r,
				height: i,
				...n.shape
			});
			return;
		case `state`:
		case `described`: e.outline(`node`, `rect`, {
			x: a,
			y: o,
			width: r,
			height: i,
			rx: 5,
			...n.shape
		});
	}
}
function oT(e, t, n, r, i) {
	let a = -t.h / 2 + n.statePad.y, o = a + t.label.height + n.descGap / 2;
	e.label(t.label, 0, a + t.label.height / 2, {
		class: `state-title`,
		...i
	}), e.outline(`divider`, `line`, {
		class: `divider`,
		x1: -t.w / 2,
		y1: o,
		x2: t.w / 2,
		y2: o,
		...r.line
	});
	let s = t.rows;
	e.label(s, 0, o + n.descGap / 2 + s.height / 2, {
		class: `state-description`,
		...i
	});
}
function sT(e, t, n) {
	if (e.classes.length === 0 && e.styles.length === 0) return !1;
	let r = e.styles.length > 0 || e.classes.some((e) => t.has(e)), i = n.views.get(e.id)?.style;
	return !r || !i || Object.keys(i.shape).length > 0 || Object.keys(i.text).length > 0;
}
function cT(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	if (e.value(`stateCompositePalette`) === `false`) return r;
	let i = pt(e), a = new Set(t.classes.filter((e) => e.styles.length > 0).map((e) => e.id)), o = 0;
	for (let e of t.states) {
		if (e.kind !== `composite`) continue;
		let t = i(o++);
		if (!t) return r;
		if (!sT(e, a, n)) {
			r.set(e.id, t);
			for (let i of n.regions.get(e.id) ?? []) r.set(i, t);
		}
	}
	return r;
}
function lT(e, t, n) {
	let r = {
		head: vn(e),
		font: e.font(),
		fontSize: e.length(`fontSize`),
		strokeWidth: e.length(`strokeWidth`),
		fill: e.color(`stateBkg`),
		border: e.outline(`nodeBorder`),
		plainBorder: e.color(`nodeBorder`),
		text: e.color(`stateLabelColor`),
		transition: e.color(`transitionColor`),
		line: e.color(`lineColor`),
		lineOutline: e.outline(`lineColor`),
		arrow: e.color(`arrowheadColor`),
		shadow: e.value(`dropShadow`) === `none` ? void 0 : e.filter(`dropShadow`),
		choiceRadius: e.number(`stateChoiceRadius`)
	}, i = n.groups.length > 0 ? {
		title: e.color(`compositeTitleBackground`),
		body: e.color(`compositeBackground`),
		alt: e.color(`altBackground`),
		text: e.color(`compositeTitleColor`),
		radius: e.number(`radius`)
	} : void 0, a = n.nodes.some((e) => e.shape === `note`) ? {
		fill: e.color(`noteBkgColor`),
		stroke: e.outline(`noteBorderColor`),
		text: e.color(`noteTextColor`)
	} : void 0, o = n.edges.some((e) => e.label.width > 0) ? {
		fill: e.color(`stateEdgeLabelBackground`),
		text: e.color(`transitionLabelColor`)
	} : void 0, s = n.nodes.some((e) => e.block === `folded`) ? {
		ink: e.color(`nodeBorder`),
		muted: e.color(`mutedBorder`)
	} : void 0, c = n.nodes.some((e) => e.block === `embed`) ? {
		panel: e.color(`embedBkg`),
		radius: e.number(`radius`),
		frame: e.value(`stateEmbedFrameBkg`) === `currentColor` ? void 0 : e.color(`stateEmbedFrameBkg`)
	} : void 0;
	return {
		...r,
		composite: i,
		note: a,
		folded: s,
		embed: c,
		edgeLabel: o,
		slots: cT(e, t, n)
	};
}
function uT(e, t, n, r) {
	let i = Cn(e, t, n), a = i.state, o = n.units ?? oe, s = {
		w: r,
		layout: i,
		s: a,
		sm: hi(o),
		titlePad: o.builder.titlePad,
		ctx: n,
		paint: lT(n.theme, e, a),
		warn: (e) => n.warn(e)
	}, c = mt(e.title, t.width, n.config.state?.titleTopMargin ?? 25, n, 18), l = c && n.theme.color(`textColor`);
	dT(s, e, wt(t, c, 8)), fT(s), r.open(`g`, {
		class: `edgePaths`,
		fill: `none`,
		stroke: s.paint.transition,
		"stroke-width": s.paint.strokeWidth,
		"stroke-linecap": `round`
	});
	for (let e of a.edges) hT(s, e);
	if (r.close(), r.open(`g`, { class: `edgeLabels` }), s.paint.edgeLabel) for (let e of a.edges) gT(s, e);
	r.close();
	let u = /* @__PURE__ */ new Map();
	for (let t of e.links) u.set(t.id, t);
	r.open(`g`, {
		class: `nodes`,
		fill: s.paint.text
	});
	for (let e of a.nodes) yT(s, e, e.state && u.get(e.state.id));
	r.close(), c && l && r.label(c.label, c.x, c.y, {
		class: `statediagramTitleText`,
		fill: l,
		"font-size": 18
	}), r.close();
}
function dT({ w: e, ctx: t, paint: n }, r, i) {
	dt(e, t, {
		name: `state statediagram`,
		roleDescription: `stateDiagram`,
		viewBox: i,
		maxWidth: t.config.state?.useMaxWidth !== !1,
		title: r.accTitle,
		desc: r.accDescr,
		attrs: {
			"font-family": n.font,
			"font-size": n.fontSize
		}
	});
}
function fT(e) {
	let { w: t, s: n } = e;
	t.open(`g`, { class: `clusters` });
	for (let t of n.groups) t.region ? mT(e, t) : pT(e, t);
	t.close();
}
function pT({ w: e, layout: t, ctx: n, paint: r, titlePad: i }, a) {
	let o = t.groups.get(a.id), s = r.composite;
	if (!o) return;
	let c = r.slots.get(a.id), l = a.depth % 2 == 1, u = o.x - o.width / 2, d = o.y - o.height / 2, f = d + o.height, p = Math.min(f, o.title.y + a.label.height / 2 + i / 4);
	e.open(`g`, {
		class: `statediagram-state statediagram-cluster` + (l ? ` statediagram-cluster-alt` : ``) + xe(a.state?.classes ?? []),
		"data-id": a.id,
		"data-ast": a.ast,
		"data-color-id": c?.id
	});
	let m = c?.stroke ?? r.border;
	e.outline(`part`, `rect`, {
		class: `outer`,
		x: u,
		y: d,
		width: o.width,
		height: o.height,
		rx: s.radius,
		fill: c?.fill ?? s.title,
		stroke: m,
		"stroke-width": r.strokeWidth,
		filter: r.shadow,
		...a.style.shape
	}), e.outline(`part`, `rect`, {
		class: `inner`,
		x: u,
		y: p,
		width: o.width,
		height: f - p,
		fill: l ? s.alt : s.body,
		stroke: m,
		"stroke-width": r.strokeWidth,
		...a.style.shape
	});
	let h = a.style.shape.fill;
	e.label(a.label, o.title.x, o.title.y, {
		class: `cluster-label`,
		fill: h && n.theme.ink(h) || s.text,
		...a.style.text
	});
	let g = c?.stroke ?? r.plainBorder;
	for (let n of t.dividers) n.composite === a.id && e.outline(`divider`, `line`, {
		class: `divider`,
		x1: n.x1,
		y1: n.y1,
		x2: n.x2,
		y2: n.y2,
		stroke: g,
		"stroke-width": r.strokeWidth,
		"stroke-dasharray": `10 10`
	});
	e.close();
}
function mT({ w: e, layout: t, paint: n }, r) {
	let i = t.groups.get(r.id);
	if (!i) return;
	let a = n.slots.get(r.id);
	e.open(`g`, {
		class: `statediagram-state statediagram-cluster statediagram-region`,
		"data-id": r.id,
		"data-ast": r.ast,
		"data-color-id": a?.id
	}), e.outline(`group`, `rect`, {
		class: `region`,
		x: i.x - i.width / 2,
		y: i.y - i.height / 2,
		width: i.width,
		height: i.height,
		fill: `none`,
		stroke: `none`
	}), e.close();
}
function hT({ w: e, layout: t, s: n, paint: r }, i) {
	let a = t.edges.get(i.id);
	if (e.open(`g`, {
		class: i.note ? `transition note-edge edge-thickness-normal edge-pattern-dashed` : `transition edge-thickness-normal edge-pattern-solid`,
		"data-id": i.id,
		"data-ast": i.note ? void 0 : i.ast
	}), a && a.points.length > 1) {
		let t = gt(e, a.points, a.curve ?? (i.source === i.target ? `rounded` : n.curve), 0, i.note ? 0 : yr(`arrow_point`, r.head), a.radius);
		if (e.outline(`edge`, `path`, {
			d: t.d,
			"stroke-dasharray": i.note ? `5` : void 0,
			"stroke-linecap": i.note ? `butt` : void 0
		}), !i.note) {
			let n = {
				x: t.ex,
				y: t.ey,
				dx: t.edx,
				dy: t.edy
			};
			_r(e, `arrow_point`, n, { fill: r.arrow }, r.head);
		}
	}
	e.close();
}
function gT({ w: e, layout: t, ctx: n, paint: r }, i) {
	let a = t.edges.get(i.id)?.label;
	if (!a || i.label.width === 0) return;
	let { fill: o, text: s } = r.edgeLabel;
	Te(e, i.label, a, i.id, {
		fill: o,
		stroke: r.transition,
		text: { fill: s },
		patch: (n.units ?? oe).builder.labelPatch
	});
}
function _T(e) {
	return e.shape === `note` ? `node statediagram-note` : e.shape === `start` || e.shape === `end` ? `node default` : e.block ? (e.block === `folded` ? `node embed folded` : `node embed`) + xe(e.state?.classes ?? []) : `node statediagram-state` + xe(e.state?.classes ?? []);
}
function vT(e, t) {
	if (e.shape !== `state` && e.shape !== `described` && e.shape !== `note`) return e;
	let n = it({
		width: e.w,
		height: e.h
	}, t);
	return n.width === e.w && n.height === e.h ? e : {
		...e,
		w: n.width,
		h: n.height
	};
}
function yT(e, t, n) {
	let { w: r, layout: i, ctx: a, paint: o, warn: s } = e, c = i.nodes.get(t.id);
	if (!c) return;
	r.open(`g`, {
		class: _T(t),
		"data-id": t.id,
		"data-ast": t.ast,
		transform: w(c.x, c.y),
		...t.block ? {
			role: `img`,
			"aria-label": t.state?.title || t.id
		} : {}
	}), n?.tooltip && St(r, `title`, n.tooltip);
	let l = n ? ne(n.url, {
		securityLevel: a.securityLevel ?? `strict`,
		linkSchemes: a.linkSchemes,
		warn: s
	}) : void 0;
	if (l && r.open(`a`, {
		href: l,
		target: E(`_blank`, s)
	}), t.block) {
		let e = {
			width: t.w,
			height: t.h
		};
		if (t.block === `folded`) {
			let n = {
				fill: `none`,
				stroke: o.border,
				"stroke-width": o.strokeWidth,
				...t.style.shape
			}, i = t.fold, a = {
				frame: n,
				mark: n.stroke ?? o.border,
				...o.folded
			};
			En(r, e, t.label, i.label, i.type.length, {
				...a,
				title: t.style.text
			});
		} else {
			let { panel: n, radius: i, frame: s } = o.embed, c = {
				rx: i > 0 ? i : void 0,
				fill: s ?? o.fill,
				stroke: o.border,
				"stroke-width": o.strokeWidth,
				filter: o.shadow,
				...t.style.shape
			}, l = er(r, e, t.label.height, t.embed ?? null, c, n);
			if (t.label.height > 0) {
				let e = t.style.shape.fill, n = e ? {
					fill: a.theme.ink(e),
					...t.style.text
				} : t.style.text;
				r.label(t.label, 0, l, n);
			}
		}
	} else bT(e, vT(t, c));
	l && r.close(), r.close();
}
function bT({ w: e, sm: t, ctx: n, paint: r }, i) {
	let a = i.shape === `note` ? r.note : void 0, o = {
		fill: a?.fill ?? r.fill,
		stroke: a?.stroke ?? r.border,
		"stroke-width": r.strokeWidth,
		filter: i.shape === `fork` || i.shape === `join` ? void 0 : r.shadow,
		...i.style.shape
	}, s = {
		fill: r.line,
		stroke: r.lineOutline,
		...i.style.shape
	}, c = {
		shape: o,
		solid: s,
		ring: s.fill === r.line ? r.lineOutline : s.fill,
		line: {
			stroke: o.stroke === r.border ? r.plainBorder : o.stroke,
			"stroke-width": o[`stroke-width`]
		},
		choiceRadius: r.choiceRadius
	};
	aT(e, i, c);
	let l = i.style.shape.fill, u = {
		fill: l ? n.theme.ink(l) : a?.text,
		...i.style.text
	};
	i.shape === `described` ? oT(e, i, t, c, u) : e.label(i.label, 0, 0, u);
}
const xT = (e) => e.length > 1 ? [e.slice(1).join(`
`)] : [], ST = function(e) {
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
}(`compositeBackground cbg color - compositeTitleBackground ctb color - altBackground alb color - stateLabelColor stx color - compositeTitleColor ctc color - stateEdgeLabelBackground seb color - stateEdgeLabelColor sel color - stateBkg sbg color - transitionColor trc color - transitionLabelColor tlc color - stateCompositePalette scp flag - stateChoiceRadius scr length - stateEmbedFrameBkg sef color -`), CT = {
	stateCompositePalette: !0,
	stateChoiceRadius: 0
}, wT = {
	id: `state`,
	aliases: [`stateDiagram`, `stateDiagram-v2`],
	formats: [`svg`, `ascii`],
	layoutKind: `graph`,
	configDefaults: mi,
	detector: (e) => e.startsWith(`stateDiagram`, c(e, y(e))),
	parse: (e, t) => {
		let n = t.limits ?? b(t.config);
		return Ew(e, {
			preprocessed: t.preprocessed,
			maxEdges: n.maxEdges,
			maxNodes: n.maxNodes,
			maxDepth: n.maxDepth
		});
	},
	labels: function(e) {
		return [
			...e.states.flatMap((e) => [
				e.id,
				...e.descriptions,
				...xT(e.descriptions)
			]),
			...e.transitions.map((e) => e.label),
			...e.notes.map((e) => e.text)
		];
	},
	layout: (e, t) => mr(e, t),
	render: (e, t, n, r) => uT(e, t, n, r),
	theme: {
		vars: ST,
		rules: { light: {
			compositeBackground: `canvasBkg`,
			compositeTitleBackground: `mainBkg`,
			altBackground: `inline(nestedBkg)`,
			stateLabelColor: `nodeTextColor`,
			compositeTitleColor: `titleColor`,
			stateEdgeLabelBackground: `edgeLabelBackground`,
			stateEdgeLabelColor: `contrast(stateEdgeLabelBackground, textColor, contrast(stateEdgeLabelBackground, #000000, #ffffff))`,
			stateBkg: `mainBkg`,
			transitionColor: `lineColor`,
			transitionLabelColor: `stateEdgeLabelColor`
		} },
		families: {
			classic: {
				tokens: CT,
				rules: {
					compositeTitleBackground: `canvasNodeBkg`,
					stateLabelColor: `primaryTextColor`,
					compositeTitleColor: `stateLabelColor`
				}
			},
			redux: {
				tokens: CT,
				values: {
					compositeTitleBackground: `#f9f9fb`,
					altBackground: `#f9f9fb`
				},
				dark: { values: {
					compositeBackground: `#16141f`,
					compositeTitleBackground: `#16141f`,
					altBackground: `#16141f`
				} }
			},
			indigo: {
				fallback: `redux`,
				tokens: {
					stateCompositePalette: !1,
					stateChoiceRadius: 2
				},
				rules: { stateEmbedFrameBkg: `embedBkg` },
				values: { compositeTitleBackground: `#f0f1fe` },
				dark: { values: { compositeTitleBackground: `#16141f` } }
			},
			neo: {
				tokens: CT,
				values: { altBackground: `#f0f0f0` },
				dark: { values: { altBackground: `#404040` } }
			}
		}
	}
};
var TT = e({
	default: () => wT,
	state: () => wT
});
const ET = {
	useMaxWidth: !0,
	diagramMarginX: 50,
	diagramMarginY: 10,
	leftMargin: 150,
	maxLabelWidth: 360,
	width: 150,
	height: 50,
	boxMargin: 10,
	boxTextMargin: 5,
	noteMargin: 10,
	messageMargin: 35,
	messageAlign: `center`,
	bottomMarginAdj: 1,
	rightAngles: !1,
	taskMargin: 50,
	activationWidth: 10,
	textPlacement: `fo`,
	titleColor: ``,
	titleFontSize: `4ex`
};
function eE(e) {
	return [
		...e.title === void 0 ? [] : [e.title],
		...e.sections.map((e) => e.name),
		...e.tasks.map((e) => e.name),
		...e.actors.filter((e) => e !== ``)
	];
}
const tE = {
	min: 0,
	max: 5,
	mid: 3
};
function nE(e) {
	return Number.isNaN(e) ? tE.mid : Math.min(tE.max, Math.max(tE.min, e));
}
const rE = {
	size: `4ex`,
	weight: 700
}, iE = {
	normal: 400,
	bold: 700
}, aE = {
	diagramMarginX: 50,
	diagramMarginY: 10,
	leftMargin: 150,
	maxLabelWidth: 360,
	width: 150,
	height: 50,
	taskMargin: 50,
	boxTextMargin: 5
}, oE = {
	bandTop: 50,
	taskRows: 2,
	activityRows: 4,
	activityStroke: 4,
	headBack: 5,
	headReach: 1,
	headHalf: 2,
	legendTop: 60,
	legendRow: 20,
	legendDotX: 20,
	legendTextX: 40,
	legendBaseline: 7,
	dotRadius: 7,
	dotStroke: 1,
	dotStart: 14,
	dotStep: 10,
	faceTop: 300,
	faceStep: 30,
	faceRadius: 15,
	faceStroke: 2,
	eyeOffset: 5,
	eyeRadius: 1.5,
	mouthOuter: 7.5,
	mouthInner: 15 / 2.2,
	smileDrop: 2,
	sadDrop: 7,
	flatDrop: 7,
	flatHalf: 5,
	taskLineStroke: 1,
	taskDash: 4,
	taskGap: 2,
	cornerRadius: 3,
	boxStroke: 1,
	eyeStroke: 2,
	mouthStroke: 1,
	titleBaseline: 25
};
function sE(e = {}, t) {
	let n = (n) => {
		let r = e[n], i = typeof r == `number` && r >= 0 && r <= 1e4 ? r : void 0;
		return i === void 0 ? (r !== void 0 && t?.({
			code: `JOURNEY_CONFIG`,
			message: `Ignored journey.${n} ${typeof r == `number` ? String(r) : (JSON.stringify(r) ?? typeof r).slice(0, 60)}: a length is a number from 0 to 10000 px; the default ${aE[n]} is used`,
			path: `journey.${n}`
		}), aE[n]) : i;
	};
	return {
		...oE,
		diagramMarginX: n(`diagramMarginX`),
		diagramMarginY: n(`diagramMarginY`),
		leftMargin: n(`leftMargin`),
		maxLabelWidth: n(`maxLabelWidth`),
		width: n(`width`),
		height: n(`height`),
		taskMargin: n(`taskMargin`),
		boxTextMargin: n(`boxTextMargin`)
	};
}
function cE(e, t) {
	let n = e.config.journey ?? {}, r = e.theme.value(`fontFamily`), i = e.theme.number(`fontSize`), a = (e) => {
		let i = n[e];
		if (typeof i != `string` || i.trim() === ``) return r;
		let a = te([`font-family:` + i]).text[`font-family`];
		return a === void 0 && t?.({
			code: `STYLE_VALUE_DROPPED`,
			message: `Dropped journey.${e} ${JSON.stringify(i)}: it is not a font family Mermaid allows`,
			path: `journey.${e}`
		}), a ?? r;
	}, o = (e, t) => {
		let r = ie(n[e], i);
		return r !== void 0 && r > 0 ? r : t;
	};
	return {
		task: {
			family: a(`taskFontFamily`),
			size: o(`taskFontSize`, i),
			weight: iE.normal
		},
		legend: {
			family: r,
			size: i,
			weight: iE.normal
		},
		title: {
			family: a(`titleFontFamily`),
			size: o(`titleFontSize`, ie(rE.size, i) ?? i),
			weight: rE.weight
		}
	};
}
function lE(e) {
	return {
		m: sE(e.config.journey ?? {}, (t) => e.warn(t)),
		fonts: cE(e, (t) => e.warn(t)),
		warn: (t) => e.warn(t),
		measure: (t, n, r, i = !1) => {
			let a = ht(t, {}, e);
			return ae(a.text, n, r > 0 ? r : 1, e.measurer, {
				...a,
				inline: e.inline,
				keepWords: i
			});
		}
	};
}
const uE = (e, t) => {
	let n = e.r + t / 2;
	return {
		x: e.cx - n,
		y: e.cy - n,
		width: 2 * n,
		height: 2 * n
	};
};
function dE(e, t) {
	let n = [];
	t.title && n.push(t.title);
	for (let r of t.legend) n.push(uE(r.dot, e.dotStroke), r.label);
	for (let e of t.bands) n.push(e), e.label && n.push(e.label);
	for (let r of t.tasks) {
		n.push(r), r.label && n.push(r.label);
		let t = e.taskLineStroke / 2;
		n.push({
			x: r.line.x - t,
			y: r.line.y1,
			width: 2 * t,
			height: r.line.y2 - r.line.y1
		}), n.push(uE(r.face, e.faceStroke));
		for (let t of r.dots) n.push(uE(t, e.dotStroke));
	}
	let r = t.activity, i = r.x2 + e.headReach * r.strokeWidth, a = Math.max(r.strokeWidth / 2, e.headHalf * r.strokeWidth);
	return n.push({
		x: r.x1,
		y: r.y - a,
		width: i - r.x1,
		height: 2 * a
	}), n;
}
const fE = (e, t, n = 0) => e.faceTop + n + (tE.max - t) * e.faceStep, pE = (e) => fE(e, tE.min);
function mE(e, t, n, r) {
	let i = e.mouthOuter, a = e.mouthInner;
	return v().moveTo(t + r * i, n).arcTo(i, i, 0, !0, !0, t - r * i, n).lineTo(t - r * a, n).arcTo(a, a, 0, !0, !1, t + r * a, n).close().done();
}
function hE(e, t, n, r = 0) {
	let i = fE(e, nE(n), r), a = n > tE.mid ? `smile` : n < tE.mid ? `sad` : `flat`, o;
	o = a === `smile` ? mE(e, t, i + e.smileDrop, 1) : a === `sad` ? mE(e, t, i + e.sadDrop, -1) : v().moveTo(t - e.flatHalf, i + e.flatDrop).lineTo(t + e.flatHalf, i + e.flatDrop).done();
	let s = (n) => ({
		cx: t + n * e.eyeOffset,
		cy: i - e.eyeOffset,
		r: e.eyeRadius
	});
	return {
		cx: t,
		cy: i,
		r: e.faceRadius,
		mouth: a,
		mouthPath: o,
		eyes: [s(-1), s(1)]
	};
}
export { iE as FONT_WEIGHT, u0 as KeepTextLexer, tE as SCORE, fc as TableParser, cc as bodySourceView, TT as dist_exports, o9 as dist_exports$1, dx as dist_exports$2, e8 as dist_exports$3, c2 as dist_exports$4, s0 as dist_exports$5, g_ as dist_exports$6, wg as dist_exports$7, xd as dist_exports$8, oc as dist_exports$9, dE as drawnRects, nE as drawnScore, lE as envOf, hE as faceOf, pS as foldView, cE as fontsOf, ET as journeyConfigDefaults, eE as journeyLabels, sE as journeyMetrics, pE as lineEnd, sc as parsePreamble, l0 as quotedEntities, lc as tokenCursor };
