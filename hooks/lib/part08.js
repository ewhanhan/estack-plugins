import { __exportAll as e } from "./rolldown-runtime.js";
import { DEFAULT_LIMITS as t, LIMIT_CODES as n, LimitError as r, checkColor as i, checkCssColor as a, checkFilter as o, composite as s, contrastRatio as c, diagramStart as l, firstPartyDetects as u, parseColor as d, pathBuilder as f, preprocess as p, resolveLimits as m, rotate as h, scale as g, transforms as _, translate as v, writeFragment as y } from "./part00.js";
import { checkStyle as b, fromPx as x } from "./part01.js";
import { Kind as S, ParseState as C, RectUnion as w, STOP$1 as T, centreX as ee, centreY as te, createMermaid as ne, foundText as re, kindSet as ie, openSvgRoot as ae } from "./part02.js";
import { accDescrValue as oe, accTitleValue as se } from "./part03.js";
import { dist_exports as ce, dist_exports$1 as le, dist_exports$2 as ue, dist_exports$3 as de, dist_exports$4 as fe, dist_exports$5 as pe, loaders_exports as me } from "./part04.js";
import { dist_exports as he, dist_exports$1 as ge, dist_exports$2 as _e, dist_exports$3 as et, dist_exports$4 as tt, dist_exports$5 as nt, dist_exports$6 as rt, dist_exports$7 as it, dist_exports$8 as at, dist_exports$9 as ot, parsePreamble as st, tokenCursor as ct } from "./part05.js";
import { dist_exports as lt, dist_exports$1 as ut, dist_exports$2 as dt, dist_exports$3 as ft, dist_exports$4 as pt, dist_exports$5 as mt, dist_exports$6 as ht, dist_exports$7 as gt, dist_exports$8 as _t, dist_exports$9 as en } from "./part06.js";
import { CORE_SELF_CALL as tn, GROUP_BORDER_HALF as nn, HEAD_HALF_WIDTH as E, HEAD_LENGTH as D, IMPLICIT_STARTER as rn, T as O, ZENUML_DUPLICATE_STARTER as an, ZENUML_INCOMPLETE as k, ZENUML_INVALID_GROUP_COLOR as on, ZENUML_INVALID_WIDTH as sn, ZENUML_PARSE as cn, ZENUML_PARTICIPANT_KINDS as ln, ZENUML_TRIVIA as un, ZENUML_UNCLOSED_BLOCK as dn, ZENUML_UNEXPECTED_CLOSER as fn, ZenumlBuilder as pn, annotatorKind as mn, assignmentReturn as hn, coreContextWidth as gn, coreGroupGeometry as _n, coreParticipantSlot as er, coreParticipantWidth as tr, coreTextWidth as A, decodeComment as nr, decodeDivider as rr, decodeString as ir, diagramTitleTab as ar, dist_exports as or, dist_exports$1 as sr, dist_exports$2 as cr, dist_exports$3 as lr, dist_exports$4 as ur, dist_exports$5 as dr, dist_exports$6 as fr, emojiGlyph as pr, formatCreateLabel as mr, formatSyncLabel as hr, fragmentNumberInset as gr, fragmentTabRect as _r, half as j, isReturnAnnotator as ei, isStarterAnnotator as ti, lex as ni, measureCoreComment as ri, measureCoreRightEdge as ii, measureFragmentTabLabel as ai, measureFragmentText as oi, measureText as M, projectCoreCompatibility as si, refBodyOffset as ci, reservesCoreIconSlot as li, resolveEmoji as N, sectionTabTitle as ui, snap as P, solveSpanPositions as di, unmatchedClosingBraces as fi, zenumlFonts as pi, zenumlLabels as mi, zenumlMetrics as hi } from "./part07.js";
const F = /* @__PURE__ */ new Set([
	`actor`,
	`boundary`,
	`control`,
	`entity`,
	`database`
]);
function gi(e, t = !1) {
	if (!t) {
		if (e.kind === `cloud`) return `@${e.annotator ?? `Cloud`}`;
		if (e.annotator !== void 0 && e.kind === `participant`) return `@${e.annotator}`;
	}
}
function _i(e) {
	return {
		...e.isStarter === void 0 ? {} : { isStarter: e.isStarter },
		...e.annotator === void 0 ? {} : { annotator: e.annotator },
		...e.stereotype === void 0 ? {} : { stereotype: e.stereotype },
		...e.color === void 0 ? {} : { color: e.color },
		...e.groupId === void 0 ? {} : { groupId: e.groupId },
		...e.createdBy === void 0 ? {} : { createdBy: e.createdBy }
	};
}
function ea(e, t, n) {
	return e ? M(e, t, n) : void 0;
}
function ta(e, t, n) {
	return t.cells || e.stereotype || gi(e, n) ? !1 : e.kind === `participant` || e.kind === `starter` || F.has(e.kind) && (t.glyphBand || t.glyphClassicHeight) === 24;
}
function na(e, t, n, r, i) {
	let a = ta(e, n, i) || e.emoji === void 0 ? e.label : `${pr(e.emoji)} ${e.label}`, o = M(a, t.bold, r, 1 / 0, `node`, !1), s = ea(function(e, t) {
		if (e.stereotype) return t ? `<<${e.stereotype}>>` : `«${e.stereotype}»`;
	}(e, n.cells), t.small, r), c = ea(n.cells && e.annotator ? `@${e.annotator}` : gi(e, i), t.small, r), l = [
		o,
		s,
		c
	].filter((e) => e !== void 0), u = Math.max(...l.map((e) => e.width)), d = l.reduce((e, t) => e + t.height, 0) + (l.length - 1) * n.participantLineGap;
	return {
		labelBox: o,
		...s ? { stereotypeBox: s } : {},
		...c ? { badgeBox: c } : {},
		maxTextWidth: u,
		textStackH: d
	};
}
function ra(e, t, n, r) {
	let i = F.has(e.kind) && n.glyphBand > 0 ? n.glyphBand : void 0;
	if (r && t.labelBox.lines.length === 1) return {
		height: n.participantMinHeight,
		glyphBand: i
	};
	let { textStackH: a } = t;
	if (n.cells || !F.has(e.kind)) {
		let e = Math.max(n.participantMinHeight, a + 2 * n.participantPadY);
		return { height: P(e, n.cells) };
	}
	let o = i ?? n.glyphClassicHeight, s = Math.max(n.participantMinHeight, Math.max(o, a) + 2 * n.participantPadY);
	return {
		height: P(s, n.cells),
		...i === void 0 ? {} : { glyphBand: i }
	};
}
function ia(e, t) {
	if (t || e.kind !== `starter` || e.annotator === void 0) return e;
	let n = e.annotator.toLowerCase(), r = [...F].find((e) => e === n);
	return r === void 0 ? e : {
		...e,
		kind: r
	};
}
function aa(e, t, n, r, i) {
	let { emoji: a, reservedIcon: o, glyphBand: s } = i;
	return {
		id: e.id,
		ast: e.ast,
		label: e.label,
		kind: e.kind,
		isImplicitStarter: !1,
		..._i(e),
		labelBox: t.labelBox,
		...n.cells ? {} : { labelWidth: r },
		...a ? { emoji: a } : {},
		...o ? { reservedIcon: !0 } : {},
		...t.stereotypeBox ? { stereotypeBox: t.stereotypeBox } : {},
		...t.badgeBox ? { badgeBox: t.badgeBox } : {},
		...s === void 0 ? {} : { glyphBand: s }
	};
}
function oa(e, t, n, r, i) {
	let a = ia(e, n.cells), o = !n.cells && li(a.annotator), s = na(a, t, n, i, o), c = !n.cells && (F.has(a.kind) || o) ? (n.glyphBand || n.glyphClassicHeight) + 4 : 0, l = ta(a, n, o) && a.emoji !== void 0 ? pr(a.emoji) : void 0, u = Math.max(A(N(a.label), t.bold, i, `svg`), s.labelBox.width), d = n.glyphBand === 0 || n.glyphBand === n.glyphClassicHeight, f = !n.cells && a.width === void 0 && d && !s.badgeBox, p = {
		textWidth: u,
		icon: c > 0,
		emoji: l !== void 0,
		...s.stereotypeBox ? { stereotypeWidth: A(`«${a.stereotype}»`, t.bold, i, `svg`) } : {}
	}, m = f ? tr(p) : function(e, t, n, r) {
		let i = e.width === void 0 ? 0 : x(r, e.width, `x`, n.participantMinWidth), a = Math.max(n.participantMinWidth, t + 2 * n.participantPadX, i);
		return n.cells && a % 2 == 0 && (a += 1), P(a, n.cells);
	}(a, s.maxTextWidth + c + (l ? 20 : 0), n, r), { height: h, glyphBand: g } = ra(a, s, n, f);
	return {
		...aa(a, s, n, u, {
			emoji: l,
			reservedIcon: o,
			glyphBand: g
		}),
		width: m,
		...function(e, t, n, r) {
			return e.cells ? {} : { slotWidth: r ? er(t, e.actorMargin) : n + e.actorMargin };
		}(n, p, m, f),
		height: h,
		x: 0,
		centerX: 0
	};
}
function sa(e, t, n) {
	return n.units.id === `cell` ? M(e, t.main, n).width : A(e, t.main, n, `column-gap`);
}
function ca(e, t, n, r, i) {
	i.push({
		from: e.from,
		to: e.to,
		labelWidth: sa(t, n, r),
		...e.kind === `create` ? { creation: !0 } : {}
	}), ua(e.statements, n, r, i);
	let a = hn(e);
	a !== void 0 && i.push({
		from: e.to,
		to: e.from,
		labelWidth: sa(a, n, r)
	});
}
function la(e, t, n, r) {
	if (e.kind === `sync`) ca(e, hr(e, n.units.id === `cell`), t, n, r);
	else if (e.kind === `create`) ca(e, mr(e, n.units.id === `cell`), t, n, r);
	else if (e.kind === `async` || e.kind === `return`) r.push({
		from: e.from,
		to: e.to,
		labelWidth: sa(e.label, t, n)
	});
	else if (e.kind === `fragment`) for (let i of e.sections) ua(i.statements, t, n, r);
}
function ua(e, t, n, r) {
	for (let i of e) la(i, t, n, r);
}
function da(e, t, n) {
	let r = 0;
	for (let i = 0; i < e.length; i++) {
		let a = e[i];
		a.x = r, a.centerX = r + j(a.width, n), r += a.width + (t[i] ?? 0);
	}
}
function fa(e, t, n, r, i) {
	if (n >= t.length) return;
	let a = Math.max(i.selfLoopReach, r) + i.messageLabelPadX, o = j(e[n].width, i.cells) + t[n] + j(e[n + 1].width, i.cells);
	o < a && (t[n] = t[n] + P(a - o, i.cells));
}
function pa(e, t, n, r, i, a) {
	let o = j(e[n].width, a) + j(e[r].width, a);
	for (let e = n; e < r; e++) o += t[e];
	for (let t = n + 1; t < r; t++) o += e[t].width;
	if (o >= i) return;
	let s = P((i - o) / (r - n), a);
	for (let e = n; e < r; e++) t[e] = t[e] + s;
}
function ma(e, t, n, r, i) {
	let a = i.cells && i.showSequenceNumbers ? i.numberRadius * 2 + i.numberOffsetX : 0;
	for (let o of r) {
		let r = t.get(o.from), s = t.get(o.to);
		if (r === void 0 || s === void 0) continue;
		if (r === s) {
			fa(e, n, r, o.labelWidth, i);
			continue;
		}
		let c = o.labelWidth + i.messageLabelPadX + a;
		pa(e, n, Math.min(r, s), Math.max(r, s), c, i.cells);
	}
}
function ha(e, t, n, r, i) {
	let a = e.map((e) => e.slotWidth ?? e.width + r.actorMargin), o = a.slice(1).map((e, t) => ({
		from: t,
		to: t + 1,
		length: (a[t] + e) / 2
	}));
	for (let e of n) {
		let n = t.get(e.from), i = t.get(e.to);
		if (n === void 0 || i === void 0 || n === i) continue;
		let s = Math.min(n, i), c = Math.max(n, i), l = e.creation ? a[i] / 2 : 0;
		o.push({
			from: s,
			to: c,
			length: e.labelWidth + l + r.messageLabelPadX
		});
	}
	let s = di(e.length, o, i), c = (a[0] ?? 0) / 2;
	for (let [t, n] of e.entries()) n.centerX = c + s[t], n.x = n.centerX - n.width / 2;
}
function ga(e, t, n, r, i) {
	if (!r.labelBox || r.participants.length === 0) return;
	let a = r.participants.map((e) => t.get(e)).filter((e) => e !== void 0);
	if (a.length === 0) return;
	let o = Math.min(...a), s = Math.max(...a), c = e[o].width;
	for (let t = o; t < s; t++) c += n[t] + e[t + 1].width;
	let l = r.labelBox.width + 2 * i.groupPadX;
	if (c >= l) return;
	let u = P(l - c, i.cells);
	if (o === s) {
		e[o].width += u;
		return;
	}
	let d = P(u / (s - o), i.cells);
	for (let e = o; e < s; e++) n[e] = n[e] + d;
}
function _a(e, t, n) {
	return e.groups.map((e) => ({
		id: e.id,
		ast: e.ast,
		...e.label === void 0 ? {} : { label: e.label },
		...e.label === void 0 ? {} : { labelBox: M(e.label, t.bold, n, 1 / 0, `group`) },
		...e.color === void 0 ? {} : { color: e.color },
		participants: e.participants
	}));
}
function eo(e, t) {
	let n = [];
	for (let r = 0; r + 1 < e.length; r++) {
		let i = e[r], a = e[r + 1], o = t.actorMargin;
		i.groupId !== a.groupId && (o += (i.groupId === void 0 ? 0 : t.groupPadX) + (a.groupId === void 0 ? 0 : t.groupPadX)), n.push(o);
	}
	return n;
}
function to(e, t) {
	if (e.length === 0) return 0;
	let n = e.reduce((e, t) => Math.max(e, t.labelBox?.height ?? 0), 0);
	return P(t.groupPadTop + (n > 0 ? n + t.groupLabelGap : 0), t.cells);
}
function no(e, t, n, r) {
	let i = [];
	(e.hasImplicitStarter || !n.cells && e.participants.length === 0) && i.push(function(e, t, n) {
		let r = M(``, e.main, n), i = Math.max(t.participantMinHeight, t.starterRadius * 2 + t.participantPadY * 2);
		return {
			id: rn,
			ast: `starter`,
			label: ``,
			kind: `starter`,
			isImplicitStarter: !0,
			labelBox: r,
			width: t.starterWidth,
			...t.cells ? {} : { slotWidth: t.starterWidth + t.actorMargin },
			height: P(i, t.cells),
			x: 0,
			centerX: 0
		};
	}(t, n, r));
	for (let a of e.participants) i.push(oa(a, t, n, r.units, r));
	let a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
	for (let e = 0; e < i.length; e++) {
		let t = i[e];
		a.set(t.id, t), o.set(t.id, e);
	}
	let s = _a(e, t, r), c = n.cells ? r.config.ascii?.maxWidth : void 0, l = i.reduce((e, t) => e + t.width, 0) + n.actorMargin * Math.max(0, i.length - 1), u = eo(i, typeof c == `number` && l > c ? {
		...n,
		actorMargin: 1
	} : n), d = [];
	ua(e.statements, t, r, d), n.cells ? (ma(i, o, u, d, n), function(e, t, n, r, i) {
		for (let a of r) ga(e, t, n, a, i);
	}(i, o, u, s, n), da(i, u, !0)) : ha(i, o, d, n, r.spend);
	let f = i.filter((e) => e.createdBy === void 0), p = f.length > 0 ? f : i, m = p.length > 0 ? Math.max(...p.map((e) => e.height)) : 0;
	for (let e of f) e.height = m;
	return {
		columns: i,
		byId: a,
		indexOf: o,
		groups: s,
		headerHeight: m,
		groupHeaderHeight: to(s, n)
	};
}
function ro(e, t, n) {
	let r = t === void 0 ? void 0 : N(t);
	return n ? r ? `[${r}]` : void 0 : r ? `[${e} ${r}]` : `[${e}]`;
}
function io(e) {
	let t = e.sections[0]?.label ?? e.label;
	if (!t) return {};
	let n = N(t);
	return e.fragment === `alt` || e.fragment === `opt` ? {
		guardCondition: n,
		guardKeyword: `if`
	} : e.fragment === `loop` ? {
		guardCondition: n,
		guardKeyword: e.sections[0]?.kind ?? `loop`
	} : { guardCondition: n };
}
function ao(e, t, n, r) {
	let i = e.sections[0], a = ro(i?.kind ?? e.fragment, i?.label ?? e.label, !0);
	if (!a) return { guardH: 0 };
	let o = M(a, t.small, n, 1 / 0, void 0, !1);
	return {
		guardLabel: a,
		guardBox: o,
		guardH: o.height + (r.cells ? 1 : 6)
	};
}
function oo(e, t, n) {
	return e.map((e) => e.labelBox ? {
		...e,
		labelX: t + n.fragmentTabPadX + e.labelBox.width / 2,
		labelY: e.y + n.fragmentSectionHeaderH / 2
	} : e);
}
function so(e, t, n, r, i) {
	return !e || !t ? {} : {
		guardLabel: e,
		guardBox: t,
		guardX: n.x + (i.cells ? n.width + i.fragmentGuardGapX : 4) + t.width / 2,
		guardY: i.cells ? r + n.height / 2 : n.y + n.height + 19 - t.baseline + t.height / 2
	};
}
function co(e, t, n, r) {
	let i = 1 / 0, a = -1 / 0, o = (e) => {
		let n = t.get(e);
		n !== void 0 && (i = Math.min(i, n), a = Math.max(a, n));
	};
	for (let s of e) {
		if (`from` in s && (o(s.from), s.kind !== `return` || s.explicitArrow) && o(s.to), `statements` in s) {
			let e = co(s.statements, t, n, s.to);
			i = Math.min(i, e.left), a = Math.max(a, e.right);
			continue;
		}
		if (s.kind !== `fragment` && s.kind !== `ref`) continue;
		let e = lo(s, t, r);
		n.push(e), i = Math.min(i, e.left), a = Math.max(a, e.right);
	}
	return {
		left: i,
		right: a,
		frames: n
	};
}
function lo(e, t, n) {
	let r = [], i = e.kind === `ref` ? e.participants.reduce((e, n) => {
		let r = t.get(n);
		return r === void 0 ? e : {
			left: Math.min(r, e.left),
			right: Math.max(r, e.right)
		};
	}, {
		left: 1 / 0,
		right: -1 / 0
	}) : co(e.sections.flatMap((e) => e.statements), t, r, n), a = e.kind === `ref` && i.left < i.right ? void 0 : t.get(n), o = Math.min(a ?? 1 / 0, i.left), s = Math.max(a ?? -1 / 0, i.right);
	return {
		ast: e.ast,
		left: o,
		right: s,
		children: r
	};
}
function uo(e, t, n) {
	n?.(e.children.length + 1);
	let r = 0;
	for (let i of e.children) i[t] === e[t] && (r = Math.max(r, uo(i, t, n)));
	return r + 1;
}
function fo(e, t, n) {
	let r = co(e, t.indexOf, [], rn).frames, i = /* @__PURE__ */ new Map(), a = 0, o = 0, s = new Set(r), c = [...r];
	for (; c.length;) {
		let e = c.pop(), r = t.columns[e.left], l = t.columns[e.right], u = uo(e, `left`, n) * 10, d = uo(e, `right`, n) * 10;
		if (r && l) {
			let t = r.centerX - (r.slotWidth ?? r.width) / 2, n = l.centerX + (l.slotWidth ?? l.width) / 2;
			i.set(e.ast, {
				x1: t - u,
				contentInsetLeft: u + (r.slotWidth ?? r.width) / 2,
				x2: Math.max(n, t + 100) + d
			});
		} else {
			let n = t.columns.at(-1), r = n ? n.centerX + (n.slotWidth ?? n.width) / 2 : 0;
			i.set(e.ast, {
				x1: -u,
				x2: Math.max(200, r) - u,
				contentInsetLeft: u
			});
		}
		s.has(e) && (a = Math.max(a, u), o = Math.max(o, d)), c.push(...e.children);
	}
	return {
		frames: i,
		left: a,
		right: o
	};
}
function po(e) {
	return e?.kind === `return` && e.height - e.commentHeight === (e.isSelf ? 4 : 0);
}
function I(e, t) {
	return t ? tn[e].height : 16;
}
function mo(e, t, n) {
	if (!e.length) return t.top;
	let r = t.top + 16, i = t.prefix ? t.prefix + `.` : ``, a = 0;
	for (let [o, s] of e.entries()) {
		t.parallel && o !== 0 && (r += 1);
		let c = i + ((t.offset ?? 0) + o + a + 1), l = n.rows.length, u = ho(s, {
			...t,
			top: r
		}, n, c, o === 0, o === e.length - 1);
		n.rows[l] = u, n.byAst.set(s.ast, u);
		let d = n.emptyAfter?.get(s.ast) ?? 0;
		a += d, r += u.height + 16 + d * (16 + +!!t.parallel);
	}
	return r;
}
function ho(e, t, n, r, i, a) {
	let o = `from` in e && e.from === e.to && !(e.kind === `sync` && e.targetsVirtualStarter), s = `statements` in e && (e.statements.length > 0 || e.kind !== `create` && e.hasBlock === !0), c = n.measureComment(e), l = es(e, {
		...t,
		top: t.top,
		prefix: r
	}, n, {
		commentHeight: c,
		isSelf: o,
		hasBlock: s,
		isLast: a
	});
	return {
		key: e.ast,
		kind: e.kind,
		depth: t.depth,
		top: t.top,
		height: l,
		commentHeight: c,
		number: r,
		isSelf: o,
		hasBlock: s,
		assignment: `assignee` in e && !!e.assignee,
		...t.parentBlockKind ? { parentBlockKind: t.parentBlockKind } : {},
		...t.sectionReset && i ? { sectionReset: !0 } : {}
	};
}
function go(e, t, n, r, i, a) {
	e.kind === `create` && n.creationTops.set(e.to, t.top + r);
	let o = e.kind === `create` ? 40 : I(`sync`, i), s = t.top + r + o, c = a ? mo(e.statements, {
		top: s,
		depth: t.depth + 1,
		prefix: t.prefix,
		insideOccurrence: !0,
		parentBlockKind: e.kind
	}, n) - s + 2 : 22, l = e.assignee && (e.kind === `create` || !i), u = e.kind === `create` && a ? 16 : 12;
	return r + o + c + (l ? u : 0);
}
function _o(e, t, n, r) {
	let i = t.top + 1 + 25 + r, a = 0;
	for (let [r, o] of e.sections.entries()) {
		e.fragment === `alt` ? i += 28 : e.fragment === `try` && r > 0 ? i += 20 : e.fragment !== `try` && e.fragment !== `section` && o.label && (i += 28), r > 0 && (i += 9), i = mo(o.statements, {
			top: i,
			depth: t.depth + 1,
			prefix: t.prefix,
			offset: a,
			insideOccurrence: t.insideOccurrence,
			sectionReset: r > 0,
			parallel: e.fragment === `par`
		}, n), a += o.statements.length;
		for (let e of o.statements) a += n.emptyAfter?.get(e.ast) ?? 0;
	}
	return i - t.top + 10 + 1;
}
function es(e, t, n, { commentHeight: r, isSelf: i, hasBlock: a, isLast: o }) {
	switch (n.rows.length++, e.kind) {
		case `sync`:
		case `create`: return go(e, t, n, r, i, a);
		case `async`: return r + I(`async`, i);
		case `return`: return i ? r + (o && t.insideOccurrence ? 4 : 20) : r + (o && t.insideOccurrence ? 0 : 16);
		case `divider`: return r + 40;
		case `ref`: return r + n.measureRef(e);
		case `fragment`: return _o(e, t, n, r);
	}
}
function ts(e, t, n, r) {
	let i = {
		rows: [],
		byAst: /* @__PURE__ */ new Map(),
		creationTops: /* @__PURE__ */ new Map(),
		measureComment: t,
		measureRef: n,
		emptyAfter: r
	}, a = mo(e, {
		top: 56,
		depth: 0,
		prefix: ``,
		insideOccurrence: !1
	}, i);
	return {
		...i,
		totalHeight: a
	};
}
function ns(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = [0], a = [0], o = 0, s = [null], c = [null], l = [0], u = [!1];
	function d() {
		let e = i.pop() ?? 0, n = a.pop() ?? 0, d = s.pop(), f = c.pop(), p = u.pop();
		l.pop(), o--;
		let m = e - n + Math.max(n - t, 0);
		d && m > 0 && r.set(`inner:${d}`, m), d && f === `sync` && (i[o] = (i[o] ?? 0) + m, p && (i[o] = (i[o] ?? 0) + 4));
	}
	function f(e) {
		for (; o < e;) o++, i.push(0), a.push(0), s.push(null), c.push(null), u.push(!1), l.push(0);
	}
	function p(e, n) {
		if (e.kind !== `return` || e.isSelf || e.height > 0) return;
		let { depth: r } = e, o = a[r] ?? 0;
		i[r] = (i[r] ?? 0) + t, a[r] = o + t, o === 0 && n !== 0 && e.parentBlockKind === `sync` && (l[r] = (l[r] ?? 0) + 1);
	}
	function m(e) {
		if (e.kind !== `sync` && e.kind !== `create` || !e.hasBlock) return;
		let t = e.depth + 1, n = e.kind === `sync` && e.assignment && !e.isSelf;
		t > o && (o = t), i[t] = 0, a[t] = 0, s[t] = e.key, c[t] = e.kind, u[t] = n;
	}
	for (let t of e) {
		let { depth: e } = t;
		for (; o > e;) d();
		f(e), t.sectionReset && e < i.length && (i[e] = 0, a[e] = 0);
		let s = 0;
		n?.(e + 1);
		for (let t = 0; t <= e; t++) s += (i[t] ?? 0) + (l[t] ?? 0);
		r.set(t.key, s), p(t, s), m(t);
	}
	for (; o > 0;) d();
	return r;
}
function rs(e) {
	let t = e.insideOccurrence ? e.occurrenceSide + 1 : 1;
	return {
		x: e.anchorX + t,
		baseline: e.top + 15,
		height: e.lineCount * 20,
		lineHeight: 20
	};
}
function is(e, t) {
	return e.position + t * e.layers;
}
function as(e, t) {
	return e.layers === 0 ? e.position : function(e, t) {
		return e.layers <= 1 ? e.position : e.position + t * (e.layers - 1);
	}(e, t) - t;
}
function os(e, t, n) {
	let r = t.position < e.position;
	return {
		fromX: r ? as(e, n) : is(e, n) + 1,
		toX: r ? is(t, n) + 1 : as(t, n)
	};
}
var ss = class {
	cols;
	fonts;
	m;
	ctx;
	messages = [];
	activations = [];
	comments = [];
	fragments = [];
	refs = [];
	dividers = [];
	createdY = /* @__PURE__ */ new Map();
	y;
	row;
	core;
	debt;
	coreFrames;
	seqNo = 0;
	sequencePath = ``;
	actStacks = /* @__PURE__ */ new Map();
	openFrames = [];
	constructor(e, t, n, r, i, a) {
		this.cols = e, this.fonts = t, this.m = n, this.ctx = r, this.y = a.startY, this.core = n.cells ? void 0 : ts(i, (e) => e.comment ? Math.max(1, ri(e.comment, t.bold, r).lines.length) * 20 : 0, (e) => Math.max(74, 54 + M(e.label, t.title, r).height), a.emptyAfter), this.debt = this.core ? ns(this.core.rows, 16, r.spend) : /* @__PURE__ */ new Map(), this.coreFrames = this.core ? fo(i, e, r.spend) : void 0;
	}
	get endY() {
		return this.y;
	}
	get coreHeight() {
		return this.core?.totalHeight;
	}
	rowTop(e) {
		return 34 + e.top + (this.debt.get(e.key) ?? 0);
	}
	walk(e, t = 0, n = !1) {
		let r = this.sequencePath, i = r ? r + `.` : ``;
		for (let [r, a] of e.entries()) this.sequencePath = this.core?.byAst.get(a.ast)?.number ?? i + (t + r + 1), !this.core && n && r > 0 && (this.y += 1), this.walkOne(a);
		this.sequencePath = r;
	}
	walkOne(e) {
		let t = this.row, n = this.core?.byAst.get(e.ast);
		this.row = n, n && (this.y = this.rowTop(n)), e.comment && !(n && e.kind === `fragment`) && this.placeComment(e), this.dispatchStatement(e), n && (this.y = this.rowTop(n) + n.height + 16), this.row = t;
	}
	dispatchStatement(e) {
		switch (e.kind) {
			case `sync`:
				this.placeSync(e);
				break;
			case `create`:
				this.placeCreate(e);
				break;
			case `async`:
				this.placeAsync(e);
				break;
			case `return`:
				this.placeReturn(e);
				break;
			case `fragment`:
				this.placeFragment(e);
				break;
			case `ref`:
				this.placeRef(e);
				break;
			case `divider`: this.placeDivider(e);
		}
	}
	expandFrames(e, t) {
		let n = Math.min(e, t), r = Math.max(e, t);
		for (let e of this.openFrames) e.minX = Math.min(e.minX, n), e.maxX = Math.max(e.maxX, r), e.hasContent = !0;
	}
	activeDepth(e) {
		return this.actStacks.get(e)?.length ?? 0;
	}
	anchorX(e, t) {
		let n = this.cols.byId.get(e);
		if (!n) return 0;
		let r = this.actStacks.get(e);
		if (!r || r.length === 0) return n.centerX;
		let i = r[r.length - 1];
		return t === `left` ? i.x : t === `right` ? i.x + this.m.activationWidth : i.x + j(this.m.activationWidth, this.m.cells);
	}
	pushActivation(e, t, n, r = !1) {
		let i = this.cols.byId.get(e);
		if (!i && !r) return;
		let a = this.actStacks.get(e) ?? [], o = a.length, s = (r ? 0 : i.centerX) - Math.floor(this.m.activationWidth / 2) + o * this.m.activationStepX, c = {
			participant: e,
			depth: o,
			ast: t,
			x: s,
			startY: n,
			...r ? { virtualStarter: !0 } : {}
		};
		return a.push(c), this.actStacks.set(e, a), this.expandFrames(s, s + this.m.activationWidth), c;
	}
	popActivation(e, t) {
		if (!e) return;
		let n = this.actStacks.get(e.participant);
		n && n.length > 0 && n.pop();
		let r = Math.max(this.m.activationMinHeight, t - e.startY), i = {
			x: e.x,
			y: e.startY,
			width: this.m.activationWidth,
			height: P(r, this.m.cells)
		};
		this.activations.push({
			participant: e.participant,
			depth: e.depth,
			rect: i,
			ast: e.ast,
			...e.virtualStarter ? { virtualStarter: !0 } : {}
		}), this.expandFrames(i.x, i.x + i.width);
	}
	commentAnchorColumn(e) {
		return e.kind === `ref` ? e.participants.length > 0 ? this.cols.byId.get(e.participants[0]) : this.cols.columns[0] : e.kind === `fragment` || e.kind === `divider` ? this.cols.columns[0] : this.cols.byId.get(e.to) ?? this.cols.byId.get(e.from);
	}
	placeComment(e) {
		let t = e.comment ?? ``;
		if (!this.m.cells) {
			this.placeCoreComment(e, t);
			return;
		}
		let n = M(t, this.fonts.small, this.ctx, this.m.commentMaxWidth), r = P(n.width + 2 * this.m.commentPadX, this.m.cells), i = P(n.height + 2 * this.m.commentPadY, this.m.cells), a = this.commentAnchorColumn(e), o = a ? a.centerX : j(r, this.m.cells), s = {
			x: Math.max(0, P(o - j(r, this.m.cells), this.m.cells)),
			y: this.y,
			width: r,
			height: i
		};
		this.comments.push({
			ast: e.ast,
			rect: s,
			labelBox: n,
			text: t,
			...a ? { participant: a.id } : {}
		}), this.expandFrames(s.x, s.x + s.width), this.y += i + this.m.commentGapY;
	}
	placeCoreComment(e, t) {
		let n = `from` in e ? this.cols.byId.get(e.from) : this.commentAnchorColumn(e), r = `to` in e ? this.cols.byId.get(e.to) : void 0, i = e.kind === `create` && n && r && n.centerX > r.centerX ? r : n, a = ri(t, this.fonts.bold, this.ctx), o = 62 + this.cols.headerHeight, s = Math.max(this.y, o), c = rs({
			top: s,
			anchorX: i?.centerX ?? 10,
			insideOccurrence: `from` in e && this.activeDepth(e.from) > 0,
			occurrenceSide: Math.floor(this.m.activationWidth / 2),
			lineCount: Math.max(1, a.lines.length)
		}), l = {
			x: c.x,
			y: s,
			width: a.width,
			height: c.height
		};
		this.comments.push({
			ast: e.ast,
			rect: l,
			labelBox: a,
			text: t,
			baseline: c.baseline,
			lineHeight: c.lineHeight,
			...i ? { participant: i.id } : {}
		}), this.expandFrames(l.x, l.x + l.width), this.y += l.height;
	}
	nextSequenceNumber(e) {
		return this.m.showSequenceNumbers && !e ? ++this.seqNo : void 0;
	}
	resolveTargetX(e, t, n, r, i) {
		if (i && t) return n ? t.x : t.x + t.width;
		if (!this.m.cells && t && (r === `sync` || r === `async`)) {
			let i = Math.floor(this.m.activationWidth / 2), a = this.activeDepth(e), o = n ? -1 : 1;
			return t.centerX + (r === `sync` ? o * i + a * i : o * a * i);
		}
		return this.anchorX(e, n ? `left` : `right`);
	}
	resolveMessageEndpoints(e, t, n) {
		if (!this.m.cells && e.kind === `return` && t && n) return os({
			position: t.centerX,
			layers: this.activeDepth(e.from)
		}, {
			position: n.centerX,
			layers: this.activeDepth(e.to)
		}, Math.floor(this.m.activationWidth / 2));
		let r = (t?.centerX ?? 0) <= (n?.centerX ?? 0), i = this.activeDepth(e.from);
		return {
			fromX: !this.m.cells && t && i > 0 && e.kind !== `return` ? t.centerX + (i - (r ? 0 : 2)) * this.m.activationStepX : this.anchorX(e.from, r ? `right` : `left`),
			toX: this.resolveTargetX(e.to, n, r, e.kind, e.toBoxEdge)
		};
	}
	recordMessage(e, t, n, r) {
		let i = this.measureSequenceBadge(t, n.width, e.kind, e.returnOrdinal), a = e.kind === `return` && !e.implicitReturn && po(this.row) ? 45.5 : void 0, o = {
			kind: e.kind,
			ast: e.ast,
			from: e.from,
			to: e.to,
			fromX: t.fromX,
			toX: t.toX,
			y: t.y,
			...t.coreSelfTop === void 0 ? {} : { coreSelfTop: t.coreSelfTop },
			...a === void 0 ? {} : { coreReturnBottomPad: a },
			...t.selfLoop ? { selfLoop: t.selfLoop } : {},
			label: e.label,
			...t.returnType === void 0 ? {} : { returnType: t.returnType },
			...t.selfAssignment === void 0 ? {} : { selfAssignment: t.selfAssignment },
			labelBox: n,
			labelX: t.labelX,
			labelY: t.labelY,
			dashed: e.dashed,
			arrowHead: e.arrowHead,
			...r === void 0 ? {} : { sequenceNumber: r },
			...i === void 0 ? {} : { sequenceBadge: i },
			...e.implicitReturn ? { implicitReturn: !0 } : {}
		};
		return this.messages.push(o), o;
	}
	measureSequenceBadge(e, t, n, r) {
		if (this.m.cells || !this.m.showSequenceNumbers) return;
		let i = r === void 0 ? this.sequencePath : this.sequencePath + `.` + r, a = this.ctx.measurer.width(i, this.fonts.small, 0) + 8, o = !e.selfLoop && n !== `return`, s = Math.min(e.fromX, e.toX) - 4 + (o || e.selfLoop ? 1 : 0), c = Math.min(s, e.labelX - t / 2 - 3), l = e.y - 3.5;
		return e.coreSelfTop === void 0 ? n === `return` ? l = Math.floor(e.y) - 3 : n === `create` && (l = e.y - 3) : l = e.coreSelfTop + 12, {
			text: i,
			rect: {
				x: c - a,
				y: l - 12,
				width: a,
				height: 16
			}
		};
	}
	emitMessage(e) {
		let t = this.nextSequenceNumber(e.implicitReturn), n = this.m.cells && t !== void 0 ? `${t}. ${e.label}` : e.label, r = M(n, this.fonts.main, this.ctx, 1 / 0, `edge`), i = !this.m.cells && e.kind === `return` && e.from === e.to;
		if (e.from === e.to && !i && !e.virtualStarter) return this.emitSelfMessage(e, r, t);
		let a = this.cols.byId.get(e.from), o = this.cols.byId.get(e.to), s = this.resolveMessageEndpoints(e, a, o), c = e.virtualStarter ? this.anchorX(e.from, `left`) : s.fromX, l = e.virtualStarter ? Math.floor(this.m.activationWidth / 2) : s.toX, u = this.messageY(e.kind, e.implicitReturn, r), d = Math.sign(l - c), f = i ? c + 20 + r.width / 2 : (c + l) / 2 + (this.m.cells ? 0 : (e.kind === `return` ? 0 : .5) - d * 3.5), p = this.m.cells ? u - this.m.messageLabelGap - r.height / 2 : Math.min(u - 2.5 + r.height / 2 - r.baseline, u - r.height / 2), m = this.recordMessage(e, {
			fromX: c,
			toX: l,
			y: u,
			labelX: f,
			labelY: p
		}, r, t), h = r.width / 2;
		return this.expandFrames(Math.min(c, l, f - h), Math.max(c, l, f + h)), this.y = u + this.m.messageRowGap, m;
	}
	messageY(e, t, n) {
		let r = this.m.cells ? n.height : 15 * n.lines.length, i = this.row, a = i && (e === `sync` || e === `async`), o = i && e === `return` && !t;
		if (a) return this.rowTop(i) + i.commentHeight + I(e, !1) - .5;
		if (o) {
			let e = i.commentHeight;
			return this.rowTop(i) + e + (po(i) ? 16.5 : 15.5);
		}
		return P(this.y + r + this.m.messageLabelGap, this.m.cells);
	}
	emitSelfMessage(e, t, n) {
		let r = this.row, i = this.cols.byId.get(e.from), a = r && i ? i.centerX + this.activeDepth(e.from) * Math.floor(this.m.activationWidth / 2) : this.anchorX(e.from, `right`), o = r ? 34 + r.top + r.commentHeight : void 0, { msgY: s, right: c, bottom: l } = this.selfLoopGeometry(a, o, e.kind, t), u = o === void 0 ? a + Math.max(this.m.selfLoopReach / 2, t.width / 2) : a + 6 + t.width / 2, { labelBaseline: d } = tn[e.kind === `async` ? `async` : `sync`], f = o === void 0 ? s - this.m.messageLabelGap - t.height / 2 : Math.min(s - t.height / 2, o + d - t.baseline + t.height / 2), p = this.selfAssignment(e.assignee, a), m = p ? {
			...t,
			width: p.signatureX - a - 6 + t.width
		} : t, h = this.recordMessage(e, {
			fromX: a,
			toX: a,
			y: s,
			labelX: u,
			labelY: f,
			selfLoop: {
				right: c,
				bottom: l
			},
			...p ? { selfAssignment: p } : {},
			...o === void 0 ? {} : { coreSelfTop: o }
		}, m, n), g = u + m.width / 2;
		return this.expandFrames(a, Math.max(c, g)), this.y = l + this.m.selfLoopAfterGap, h;
	}
	selfAssignment(e, t) {
		if (e === void 0) return;
		let n = (e) => A(e, this.fonts.main, this.ctx, `svg`), r = t + 6 + n(e) + 4;
		return {
			name: e,
			equalsX: r,
			signatureX: r + n(`=`) + 4
		};
	}
	selfLoopGeometry(e, t, n, r) {
		let { arrowTop: i } = tn[n === `async` ? `async` : `sync`], a = t === void 0 ? P(this.y + r.height + this.m.messageLabelGap, this.m.cells) : t + i + 2, o = P(e + this.m.selfLoopReach, this.m.cells), s = i + 15;
		return {
			msgY: a,
			right: o,
			bottom: P((t ?? a) + (t === void 0 ? this.m.selfLoopDrop : s), this.m.cells)
		};
	}
	finishCallActivation(e, t, n, r) {
		let i = hn(e);
		if (i !== void 0) {
			let n = this.emitMessage({
				kind: `return`,
				ast: e.ast,
				from: e.to,
				to: e.from,
				label: i,
				dashed: !0,
				arrowHead: `open`,
				implicitReturn: !0,
				returnOrdinal: e.statements.length + 1
			});
			this.popActivation(t, n.selfLoop ? n.selfLoop.bottom : n.y);
			return;
		}
		if (!t && !r) return;
		let a = Math.max(n + this.m.activationMinHeight, this.y - this.m.messageRowGap / 2);
		this.popActivation(t, a), this.y = Math.max(this.y, a + this.m.activationPadBottom);
	}
	runCallBody(e, t, n) {
		if (this.row) {
			this.runCoreCallBody(e, t, this.row);
			return;
		}
		let r = e.statements.length > 0, i = n || r || e.assignee !== void 0, a = !this.m.cells && e.kind === `sync` ? t - 1.5 : t, o = i ? this.pushActivation(e.to, e.ast, a) : void 0;
		if (!this.m.cells && e.kind === `sync` && e.from !== e.to && !e.assignee) {
			if (r) {
				this.walk(e.statements);
				let t = this.y + 2;
				this.popActivation(o, t), this.y = t + 16;
			} else this.popActivation(o, a + this.m.activationMinHeight), this.y += this.m.activationMinHeight - 2;
		} else r ? this.walk(e.statements) : (n || o) && (this.y = Math.max(this.y, t + this.m.activationMinHeight)), this.finishCallActivation(e, o, t, n);
	}
	runCoreCallBody(e, t, n) {
		let r = e.kind === `sync`, i = t - (r ? 1.5 : 2), a = e.kind === `sync` && e.targetsVirtualStarter === !0, o = this.pushActivation(a ? rn : e.to, e.ast, i, a);
		this.walk(e.statements);
		let s = r ? I(`sync`, n.isSelf) : 40, c = this.debt.get(`inner:` + e.ast) ?? 0, l = hn(e), u = r ? n.height - s - n.commentHeight + 2 + c + (l && n.hasBlock ? 4 : 0) : Math.max(this.rowTop(n) + n.height - i, 24);
		this.popActivation(o, i + u), l && this.emitCoreAssignmentReturn(e, l, i + u - 2, o?.depth ?? 0);
	}
	assignmentReturnEndpoints(e, t) {
		let n = this.cols.byId.get(e.to)?.centerX ?? 0, r = this.cols.byId.get(e.from)?.centerX ?? 0, i = Math.floor(this.m.activationWidth / 2), a = r < n, o = n + (a ? -i : i) + 1 + t * i, s = this.activeDepth(e.from);
		return {
			fromX: o,
			toX: r + this.assignmentReturnTargetShift(e.kind === `sync`, s, a, i)
		};
	}
	assignmentReturnTargetShift(e, t, n, r) {
		return e ? t === 0 ? n ? 2 : 1 : n ? t * r + 2 : (t - 2) * r : t ? Math.max(t - 1, 0) * r + (n ? r + 2 : -r) : 0;
	}
	emitCoreAssignmentReturn(e, t, n, r) {
		let { fromX: i, toX: a } = this.assignmentReturnEndpoints(e, r), o = M(t, this.fonts.main, this.ctx, 1 / 0, `edge`), s = {
			kind: `return`,
			ast: e.ast,
			from: e.to,
			to: e.from,
			label: t,
			dashed: !0,
			arrowHead: `open`,
			implicitReturn: !0,
			returnOrdinal: e.statements.length + 1
		}, c = e.assigneeType, l = i > a ? 1 : -1, u = (i + a) / 2 + l * 3.5, d = (e) => A(e, this.fonts.main, this.ctx, `svg`), f = c ? d(t) + d(`:`) + d(c) : 0, p = c !== void 0 && f + 16 > Math.abs(a - i) - 7;
		this.recordMessage(s, {
			fromX: i,
			toX: a,
			y: n,
			labelX: p ? Math.min(i, a) + (l > 0 ? 7 : 0) + (f + 16) / 2 : u,
			...c === void 0 ? {} : { returnType: c },
			labelY: Math.min(n - o.height / 2, n - 3 + o.height / 2 - o.baseline)
		}, c ? {
			...o,
			width: f + 8
		} : o, void 0);
	}
	placeSync(e) {
		let t = !this.m.cells && e.assignee, n = this.emitMessage({
			kind: `sync`,
			...t ? { assignee: [e.assignee, e.assigneeType].filter(Boolean).join(`:`) } : {},
			virtualStarter: !this.m.cells && e.targetsVirtualStarter,
			ast: e.ast,
			from: e.from,
			to: e.to,
			label: hr(e, this.m.cells),
			dashed: !1,
			arrowHead: `filled`
		}), r = n.coreSelfTop !== void 0 && this.row ? this.rowTop(this.row) + this.row.commentHeight + I(`sync`, !0) - .5 : n.selfLoop?.bottom ?? n.y;
		this.runCallBody(e, r, !0);
	}
}, cs = class extends ss {
	placeCreatedBox(e, t) {
		if (this.row && this.core) {
			let n = Math.max(62, 34 + (this.core.creationTops.get(e.to) ?? this.row.top));
			this.createdY.set(e.to, n);
			let r = mr(e, !1), i = M(r, this.fonts.main, this.ctx, 1 / 0, `edge`), a = this.cols.byId.get(e.from)?.centerX ?? 0, o = a <= t.centerX, s = this.activeDepth(e.from), c = a + (o ? 1 : -1) * s * Math.floor(this.m.activationWidth / 2), l = o ? t.x : t.x + t.width, u = n + t.height / 2, d = (c + l) / 2 + (o ? -2.5 : 3.5);
			return this.recordMessage({
				kind: `create`,
				ast: e.ast,
				from: e.from,
				to: e.to,
				label: r,
				dashed: !0,
				arrowHead: `open`
			}, {
				fromX: c,
				toX: l,
				y: u,
				labelX: d,
				labelY: Math.min(u - i.height / 2, u - 3 + i.height / 2 - i.baseline)
			}, i, this.nextSequenceNumber()), this.expandFrames(t.x, t.x + t.width), n + t.height;
		}
		let n = mr(e, this.m.cells), r = M(n, this.fonts.main, this.ctx, 1 / 0, `edge`), i = P(this.y, this.m.cells);
		this.createdY.set(e.to, i);
		let a = P(i + j(t.height, this.m.cells), this.m.cells);
		this.y = Math.max(this.y, a - r.height - this.m.messageLabelGap);
		let o = this.emitMessage({
			kind: `create`,
			ast: e.ast,
			from: e.from,
			to: e.to,
			label: n,
			dashed: !1,
			arrowHead: `filled`,
			toBoxEdge: !0
		}), s = P(o.y - j(t.height, this.m.cells), this.m.cells), c = Math.max(i, s);
		this.createdY.set(e.to, c), this.expandFrames(t.x, t.x + t.width);
		let l = c + t.height;
		return this.y = Math.max(this.y, l + this.m.messageRowGap / 2), l;
	}
	canCreateParticipantBox(e, t) {
		return t !== void 0 && t.createdBy === e.ast && e.from !== e.to && !this.createdY.has(e.to);
	}
	placeCreate(e) {
		let t = this.cols.byId.get(e.to), n;
		if (this.canCreateParticipantBox(e, t)) n = this.placeCreatedBox(e, t);
		else {
			let t = this.emitMessage({
				kind: `create`,
				ast: e.ast,
				from: e.from,
				to: e.to,
				label: mr(e, this.m.cells),
				dashed: !1,
				arrowHead: `filled`
			});
			n = t.selfLoop ? t.selfLoop.bottom : t.y;
		}
		this.runCallBody(e, n, !1);
	}
	placeAsync(e) {
		this.emitMessage({
			kind: `async`,
			ast: e.ast,
			from: e.from,
			to: e.to,
			label: e.label,
			dashed: !1,
			arrowHead: `open`
		});
	}
	placeReturn(e) {
		this.emitMessage({
			kind: `return`,
			ast: e.ast,
			from: e.from,
			to: e.to,
			label: e.label,
			dashed: !0,
			arrowHead: `open`
		});
	}
	fragmentHorizontalSpan(e, t, n, r, i) {
		let a = this.m.fragmentPadX + t * this.m.fragmentNestStepX, o, s;
		if (e.hasContent) o = P(e.minX - a, this.m.cells), s = P(e.maxX + a, this.m.cells);
		else {
			let e = this.cols.columns[0], t = this.cols.columns[this.cols.columns.length - 1];
			o = e ? e.x : 0, s = t ? t.x + t.width : ls(this.m);
		}
		let c = n + (r > 0 ? this.m.fragmentGuardGapX + r + this.m.fragmentTabPadX : 0) + this.m.fragmentTabPadX, l = i.reduce((e, t) => Math.max(e, (t.labelBox?.width ?? 0) + 2 * this.m.fragmentTabPadX), 0), u = Math.max(c, l);
		return s - o < u && (s = P(o + u, this.m.cells)), [o, s];
	}
	placeFragmentDivider(e, t, n) {
		this.m.cells || (this.y += 9);
		let r = e.statements[0], i = r && this.core?.byAst.get(r.ast), a = this.m.cells ? P(this.y, !0) : n, o = t === `try` ? 20 : 28, s = i ? 34 + i.top - o - 17 : a, c = ro(e.kind, e.label, !1), l = c ? M(c, this.fonts.small, this.ctx, 1 / 0, void 0, !1) : void 0, u = Math.max(this.m.fragmentSectionHeaderH, (l?.height ?? 0) + this.m.fragmentSectionGapY);
		return this.y = s + (this.m.cells ? u : o), this.fragmentDividerLabel(e, t, s, c, l);
	}
	fragmentDividerLabel(e, t, n, r, i) {
		let a = N(e.label ?? ``), o = t === `try` ? this.fonts.bold : this.fonts.small, s = this.m.cells ? void 0 : oi(e.kind, o, this.ctx), c = t === `try` && s ? A(a, this.fonts.bold, this.ctx, `svg`) : void 0;
		return {
			...e.ast === void 0 ? {} : { ast: e.ast },
			kind: e.kind,
			y: n,
			...s === void 0 ? {} : {
				keyword: s,
				condition: a
			},
			...c === void 0 ? {} : { conditionWidth: c },
			...r === void 0 ? {} : { label: r },
			...i === void 0 ? {} : { labelBox: i }
		};
	}
	walkFragmentSections(e, t) {
		let n = [], r = 0;
		for (let i = 0; i < e.sections.length; i++) {
			let a = e.sections[i];
			i > 0 && n.push(this.placeFragmentDivider(a, e.fragment, n.at(-1)?.y ?? t)), !this.m.cells && a.statements.length > 0 && (this.y += 16), this.walk(a.statements, r, !this.m.cells && e.fragment === `par`), r += a.statements.length;
		}
		return n;
	}
	measureTab(e) {
		let t = M(e, this.fonts.bold, this.ctx), n = P(t.width + 2 * this.m.fragmentTabPadX, this.m.cells), r = this.m.cells ? 0 : 6;
		return {
			tabBox: t,
			tabW: n,
			tabH: P(Math.max(this.m.fragmentTabHeight, t.height + r), this.m.cells)
		};
	}
	addCoreParallelSeparators(e, t, n) {
		if (e.fragment === `par` && this.core) for (let r of e.sections[0]?.statements.slice(1) ?? []) {
			let e = this.core.byAst.get(r.ast);
			e && t.push({
				kind: `par`,
				y: 34 + e.top - 1,
				contentInsetLeft: n
			});
		}
	}
	placeCoreFragmentComment(e, t, n, r) {
		if (!e.comment || !r) return;
		let i = ri(e.comment, this.fonts.bold, this.ctx);
		this.comments.push({
			ast: e.ast,
			text: e.comment,
			rect: {
				x: t + 1,
				y: n + 1,
				width: i.width,
				height: r
			},
			labelBox: i,
			baseline: n + 16,
			lineHeight: 20
		});
	}
	fragmentHeading(e) {
		let t = !this.m.cells && e.fragment === `section` && e.label ? ui(e.label) : void 0;
		if (t) {
			let e = {};
			return {
				title: {
					tabLabel: t,
					customTitle: !0
				},
				...this.measureTab(t),
				guardH: 0,
				guardLabel: void 0,
				guardBox: void 0,
				guard: e
			};
		}
		return {
			title: { tabLabel: e.fragment },
			...this.measureTab(e.fragment),
			...ao(e, this.fonts, this.ctx, this.m),
			guard: io(e)
		};
	}
	placeFragment(e) {
		let t = this.openFrames.length, n = P(this.y, this.m.cells), r = this.row?.commentHeight ?? 0, { title: i, tabBox: a, tabW: o, tabH: s, guardLabel: c, guardBox: l, guardH: u, guard: d } = this.fragmentHeading(e), f = {
			depth: t,
			minX: 1 / 0,
			maxX: -1 / 0,
			hasContent: !1
		};
		this.openFrames.push(f);
		let p = Math.max(s, u), m = e.fragment === `alt` || !!c;
		this.y = n + (this.m.cells ? p + this.m.fragmentPadTop : 26 + r + (m ? 28 : 0));
		let h = this.walkFragmentSections(e, n);
		this.openFrames.pop();
		let [g, _] = this.fragmentHorizontalSpan(f, t, o, l?.width ?? 0, h), v = this.coreFrames?.frames.get(e.ast);
		h.length === 0 && v && this.addCoreParallelSeparators(e, h, v.contentInsetLeft);
		let y = v?.x1 ?? g, b = v?.x2 ?? _, x = n + p + this.m.fragmentPadTop + this.m.fragmentPadBottom, S = this.row ? this.rowTop(this.row) + this.row.height : this.y + 11, C = this.m.cells ? P(Math.max(this.y + this.m.fragmentPadBottom, x), !0) : S, w = {
			x: y,
			y: n,
			width: b - y,
			height: C - n
		}, T = {
			x: y,
			y: n,
			width: o,
			height: s
		};
		this.placeCoreFragmentComment(e, y, n, r), this.recordFragment(e, {
			depth: t,
			rect: w,
			tabRect: T,
			topY: n,
			commentHeight: r,
			title: i,
			tabBox: a,
			guardLabel: c,
			guardBox: l,
			guard: d,
			sections: h
		}), this.expandFrames(w.x, w.x + w.width), this.y = C + (this.m.cells ? this.m.fragmentAfterGap : 16);
	}
	recordFragment(e, t) {
		let { depth: n, rect: r, tabRect: i, topY: a, commentHeight: o, title: s, tabBox: c, guardLabel: l, guardBox: u, guard: d, sections: f } = t, p = this.m.showSequenceNumbers ? this.sequencePath : void 0, m = p === void 0 ? 0 : Math.ceil(this.ctx.measurer.width(p, this.fonts.small, 0) * 64) / 64, h = !this.m.cells && d.guardKeyword ? oi(d.guardKeyword, this.fonts.small, this.ctx) : void 0, g = p === void 0 ? {} : {
			number: p,
			numberWidth: m
		}, _ = this.m.cells ? void 0 : ai(s, this.fonts, this.ctx), v = _ ? _r({
			x: r.x + 1,
			y: a + 1 + o
		}, _.width, p, m) : void 0;
		this.fragments.push({
			ast: e.ast,
			...g,
			fragment: e.fragment,
			depth: n,
			rect: r,
			tabRect: v ?? i,
			...v && _ ? {
				headerY: v.y,
				svgTabLabel: _
			} : {},
			...s,
			tabBox: c,
			...so(l, u, this.m.cells ? i : v, a, this.m),
			...d.guardCondition === void 0 ? {} : { guardCondition: d.guardCondition },
			...h === void 0 ? {} : { guardHeading: h },
			sections: oo(f, r.x, this.m)
		});
	}
	refSpan(e) {
		let t = this.coreFrames?.frames.get(e.ast);
		if (t) return {
			x1: t.x1,
			x2: t.x2
		};
		let n = e.participants.map((e) => this.cols.byId.get(e)).filter((e) => e !== void 0), r = n.length > 0 ? n : this.cols.columns;
		return r.length === 0 ? {
			x1: 0,
			x2: ls(this.m)
		} : {
			x1: Math.min(...r.map((e) => e.x)),
			x2: Math.max(...r.map((e) => e.x + e.width))
		};
	}
	fitRefSpan(e, t) {
		let { x1: n, x2: r } = this.refSpan(e), i = r - n;
		if (i >= t) return {
			x1: n,
			x2: r
		};
		if (!this.m.cells) return {
			x1: n,
			x2: n + t
		};
		let a = P((t - i) / 2, this.m.cells);
		return {
			x1: n - a,
			x2: r + a
		};
	}
	placeRef(e) {
		let { tabBox: t, tabW: n, tabH: r } = this.measureTab(`ref`), i = M(e.label, this.m.cells ? this.fonts.main : this.fonts.title, this.ctx, 1 / 0, void 0, !1), a = !this.m.cells && this.m.showSequenceNumbers ? this.sequencePath : void 0, o = a === void 0 ? 0 : Math.ceil(A(a, this.fonts.small, this.ctx, `svg`) * 64) / 64, s = {
			tabLabel: `ref`,
			...a === void 0 ? {} : {
				number: a,
				numberWidth: o
			}
		}, c = ai(s, this.fonts, this.ctx), l = _r({
			x: 0,
			y: 0
		}, c.width, a, o), u = this.coreFrames?.frames.get(e.ast)?.contentInsetLeft ?? 0, d = this.m.cells ? 2 * this.m.refPadX : 2 * (Math.abs(ci(u)) + 8), f = Math.max(this.m.cells ? n + this.m.refPadX : Math.ceil(l.width) + 22, i.width + d), { x1: p, x2: m } = this.fitRefSpan(e, f), h = this.row ? this.row.height - this.row.commentHeight : P(Math.max(this.m.refHeight, r + i.height + this.m.refGapY), this.m.cells), g = P(this.y, this.m.cells), _ = {
			x: p,
			y: g,
			width: m - p,
			height: h
		}, v = this.m.cells ? {
			x: p,
			y: g,
			width: n,
			height: r
		} : {
			...l,
			x: p + 1,
			y: g + 1
		};
		this.m.cells || this.fragments.push({
			ast: e.ast,
			fragment: `ref`,
			depth: this.openFrames.length,
			rect: _,
			tabRect: v,
			tabBox: t,
			...s,
			svgTabLabel: c,
			refTitle: i,
			refContentInset: u,
			sections: []
		}), this.refs.push({
			ast: e.ast,
			participants: e.participants,
			rect: _,
			tabRect: v,
			tabBox: t,
			labelBox: i,
			label: e.label
		}), this.expandFrames(_.x, _.x + _.width), this.y = g + h + this.m.refGapY;
	}
	placeDivider(e) {
		let t = M(e.label, this.fonts.bold, this.ctx);
		if (this.row) {
			let n = this.cols.columns[0], r = this.cols.columns.at(-1), i = n.centerX - (n.slotWidth ?? n.width) / 2, a = r.centerX + (r.slotWidth ?? r.width) / 2, o = Math.max(i + 200, a), s = this.y + (this.row.height - this.row.commentHeight) / 2, c = N(e.label), l = A(c, this.fonts.bold, this.ctx, `svg`), u = l + 18;
			this.dividers.push({
				ast: e.ast,
				label: c,
				x1: i,
				x2: o,
				y: s,
				labelBox: {
					...t,
					width: l
				},
				labelRect: {
					x: (i + o - u) / 2,
					y: s - 14,
					width: u,
					height: 28
				}
			});
			return;
		}
		let n = P(t.width + 2 * this.m.dividerPadX, this.m.cells), r = P(t.height + 2 * this.m.dividerPadY, this.m.cells), i = this.cols.columns[0], a = this.cols.columns[this.cols.columns.length - 1], o = i ? i.x : 0, s = a ? a.x + a.width : Math.max(n, ls(this.m)), c = (o + s) / 2, l = Math.min(o, c - n / 2 - this.m.dividerPadX), u = Math.max(s, c + n / 2 + this.m.dividerPadX), d = P(this.y, this.m.cells), f = d + j(r, this.m.cells), p = {
			x: c - n / 2,
			y: d,
			width: n,
			height: r
		};
		this.dividers.push({
			ast: e.ast,
			y: f,
			x1: l,
			x2: u,
			labelRect: p,
			labelBox: t,
			label: e.label
		}), this.expandFrames(l, u), this.y = d + r + this.m.dividerGapY;
	}
};
function ls(e) {
	return Math.max(e.participantMinWidth, e.emptyWidth);
}
function us(e, t, n, r, i, a) {
	let o = new cs(t, n, r, i, e, a);
	return o.walk(e), {
		messages: o.messages,
		activations: o.activations,
		comments: o.comments,
		fragments: o.fragments,
		refs: o.refs,
		dividers: o.dividers,
		createdY: o.createdY,
		endY: o.endY,
		...o.coreFrames ? { coreBorders: o.coreFrames } : {},
		...o.coreHeight === void 0 ? {} : { coreHeight: o.coreHeight }
	};
}
function ds(e) {
	return {
		...e.isStarter === void 0 ? {} : { isStarter: e.isStarter },
		...e.annotator === void 0 ? {} : { annotator: e.annotator },
		...e.stereotype === void 0 ? {} : { stereotype: e.stereotype },
		...e.color === void 0 ? {} : { color: e.color },
		...e.groupId === void 0 ? {} : { groupId: e.groupId }
	};
}
function fs(e) {
	return {
		...e.emoji === void 0 ? {} : { emoji: e.emoji },
		...e.labelWidth === void 0 ? {} : { labelWidth: e.labelWidth },
		...e.glyphBand === void 0 ? {} : { glyphBand: e.glyphBand },
		...e.reservedIcon ? { reservedIcon: !0 } : {},
		...e.stereotypeBox === void 0 ? {} : { stereotypeBox: e.stereotypeBox },
		...e.badgeBox === void 0 ? {} : { badgeBox: e.badgeBox }
	};
}
function ps(e, t, n, r) {
	let i = t ?? n, a = i + e.height;
	return {
		id: e.id,
		ast: e.ast,
		label: e.label,
		kind: e.kind,
		isImplicitStarter: e.isImplicitStarter,
		...ds(e),
		x: e.x,
		centerX: e.centerX,
		width: e.width,
		height: e.height,
		topY: i,
		bottomY: Math.max(r, a),
		lifelineTopY: a,
		...t === void 0 ? {} : { createdY: t },
		labelBox: e.labelBox,
		...fs(e)
	};
}
function ms(e, t, n, r, i) {
	let a = new Map(t.map((e) => [e.id, e])), o = [];
	for (let t of e.groups) {
		let e = t.participants.map((e) => a.get(e)).filter((e) => e !== void 0);
		if (e.length === 0) continue;
		let s = Math.min(...e.map((e) => e.x)) - i.groupPadX, c = Math.max(...e.map((e) => e.x + e.width)) + i.groupPadX, l = i.cells ? {
			x: s,
			y: n,
			width: c - s,
			height: r - n
		} : _n(e, r);
		o.push({
			id: t.id,
			ast: t.ast,
			rect: l,
			...t.label === void 0 ? {} : { label: t.label },
			...t.labelBox === void 0 ? {} : { labelBox: t.labelBox },
			...t.color === void 0 ? {} : { color: t.color },
			participants: t.participants
		});
	}
	return o;
}
function hs(e, t, n, r) {
	return {
		x: e,
		y: t,
		width: Math.max(0, n - e),
		height: Math.max(0, r - t)
	};
}
function gs(e, t, n) {
	for (let r of t) e.add(hs(r.x, r.topY, r.x + r.width, r.bottomY)), n && !r.isImplicitStarter && e.add({
		x: r.x,
		y: r.bottomY,
		width: r.width,
		height: r.height
	});
}
function _s(e, t) {
	for (let n of t) {
		n.sequenceBadge && e.add(n.sequenceBadge.rect);
		let t = Math.max(n.fromX, n.toX, n.selfLoop?.right ?? -1 / 0), r = Math.min(n.fromX, n.toX), i = n.selfLoop?.bottom ?? n.y;
		e.add(hs(r, n.y, t, i)), e.add({
			x: n.labelX - n.labelBox.width / 2,
			y: n.labelY - n.labelBox.height / 2,
			width: n.labelBox.width,
			height: n.labelBox.height
		});
	}
}
function ec(e, t) {
	for (let n of t.activations) e.add(n.rect);
	for (let n of t.comments) e.add(n.rect);
	for (let n of t.fragments) e.add(n.rect), e.add(n.tabRect);
	for (let n of t.refs) e.add(n.rect);
	for (let n of t.dividers) e.add(hs(n.x1, n.labelRect.y, n.x2, n.labelRect.y + n.labelRect.height));
}
function tc(e, t, n, r) {
	let i = new w();
	gs(i, e, r);
	for (let e of t) i.add(e.rect);
	return ec(i, n), _s(i, n.messages), i;
}
function nc(e, t, n) {
	let r = e.rect();
	return !Number.isFinite(r.x) || !Number.isFinite(r.y) ? {
		x: 0,
		y: 0,
		width: t,
		height: n
	} : r;
}
function rc(e, t, n, r, i, a) {
	let o = us(e.statements, t, n, r, i, a), s = !r.cells && t.columns.length > 0 ? ii(o, gn(e.statements, t, n, i), o.coreBorders?.right ?? 0, n, i) : void 0;
	return {
		rows: s ? {
			...o,
			fragments: s.fragments
		} : o,
		coreRightEdge: s
	};
}
function ic(e) {
	let n = e.limits?.maxLayoutWork ?? t.maxLayoutWork, i = 0;
	return {
		...e,
		spend(e) {
			if ((i += e) > n) throw new r(`maxLayoutWork`, n, i, `ZenUML layout exceeded its work limit. Reduce the number of calls or nested fragments.`);
		}
	};
}
function ac(e, n) {
	let r = ic(n), i = hi(r.units, r.config.zenuml, r.theme), a = i.cells ? void 0 : si(e, r.limits ?? t), o = a?.model ?? e, s = pi(r), c = r.units.id === `cell` ? `cell` : `px`, l = o.title?.trim(), u = l ? M(l, s.title, r) : void 0, d = l && !i.cells ? ar(l, s, r) : void 0, f = u ? P(u.height + i.titleGapY, i.cells) : 0, p = no(o, s, i, r), m = i.cells ? f + p.groupHeaderHeight : 62, h = i.cells ? f : m - p.groupHeaderHeight, { rows: g, coreRightEdge: _ } = rc(o, p, s, i, r, {
		startY: m + p.headerHeight + i.firstRowGap,
		emptyAfter: a?.emptyAfter
	}), { coreHeight: v, participants: y, groups: b } = function() {
		let e = p.columns.length > 0 || o.statements.length > 0, t = g.coreHeight === void 0 || !e ? void 0 : oc(g), n = g.endY;
		t === void 0 ? !i.cells && o.statements.length > 0 && (n += 39.5) : n = t + 46;
		let r = e ? P(Math.max(n, m + p.headerHeight + i.footerGapY), i.cells) : i.emptyHeight, a = function(e, t, n, r) {
			return e.map((e) => ps(e, t.get(e.id), n, r));
		}(p.columns, g.createdY, m, r), s = i.mirrorActors ? a.reduce((e, t) => t.isImplicitStarter ? e : Math.max(e, t.height), 0) : 0, c = t === void 0 ? r + s + i.groupPadBottom : t + 47;
		return {
			coreHeight: t,
			participants: a,
			groups: ms(p, a, h, c, i)
		};
	}(), x = tc(y, b, g, i.mirrorActors), S = nc(x, i.emptyWidth, i.emptyHeight), C = i.cells ? function(e, t, n) {
		return e.map((e) => {
			let r = Math.min(e.x1, t), i = Math.max(e.x2, n), a = (r + i) / 2;
			return {
				...e,
				x1: r,
				x2: i,
				labelRect: {
					...e.labelRect,
					x: a - e.labelRect.width / 2
				}
			};
		});
	}(g.dividers, S.x, S.x + S.width) : g.dividers, w = function() {
		let e;
		if (l && u) {
			let t = i.cells ? S.x + S.width / 2 : S.x + u.width / 2 - i.diagramMarginX + 5, n = i.cells ? u.height / 2 : 16.75;
			e = {
				text: l,
				box: u,
				x: t,
				y: n,
				...d ? { tabRect: d } : {}
			}, i.cells && x.add({
				x: t - u.width / 2,
				y: n - u.height / 2,
				width: u.width,
				height: u.height
			});
		}
		return e;
	}();
	for (let e of C) x.add(hs(e.x1, e.labelRect.y, e.x2, e.labelRect.y + e.labelRect.height));
	let T = nc(x, i.emptyWidth, i.emptyHeight), ee = function() {
		let e = {
			x: Math.floor(T.x - i.diagramMarginX),
			y: i.cells ? Math.floor(T.y - i.diagramMarginY) : 0,
			width: Math.max(1, Math.ceil(Math.max(T.width, 1, (u?.width ?? 0) + 10) + 2 * i.diagramMarginX)),
			height: Math.max(1, Math.ceil(i.cells ? T.height + 2 * i.diagramMarginY : T.y + T.height + 1))
		};
		return v !== void 0 && p.columns.length && !i.mirrorActors && (e = sc(p, g, v, e, _?.right)), d ? {
			...e,
			width: Math.max(e.width, Math.ceil(d.width) + 2)
		} : e;
	}();
	function te(e) {
		let t = a?.source.get(e.ast);
		return t === void 0 ? e : {
			...e,
			ast: t
		};
	}
	let ne = new Map(g.fragments.filter((e) => e.fragment === `ref`).map((e) => [e.ast, e]));
	return {
		units: c,
		participants: y,
		groups: b,
		messages: g.messages.map(te),
		activations: g.activations.map(te),
		comments: g.comments,
		fragments: g.fragments.filter((e) => e.fragment !== `ref`),
		refs: g.refs.map((e) => {
			let t = ne.get(e.ast);
			return t ? {
				...e,
				rect: t.rect,
				coreFragment: t
			} : e;
		}),
		dividers: C,
		...w === void 0 ? {} : { title: w },
		mirrorActors: i.mirrorActors,
		bounds: ee
	};
}
function oc(e) {
	let t = 0, n = 0, r = 0;
	for (let n of e.activations) t = Math.max(t, n.rect.y + n.rect.height - 34);
	for (let t of e.messages) t.kind === `return` ? r = Math.max(r, t.y - 34 + (t.coreReturnBottomPad ?? (t.implicitReturn ? 46 : 44.5))) : n = t.kind === `create` ? Math.max(n, t.y + 40 - 34) : Math.max(n, (t.selfLoop?.bottom ?? t.y) - 34);
	for (let t of [...e.fragments, ...e.refs]) n = Math.max(n, t.rect.y + t.rect.height - 34);
	for (let t of e.dividers) n = Math.max(n, t.y - 34);
	return Math.max((e.coreHeight ?? 0) + 28, t + 13, n + 13, r);
}
function sc(e, t, n, r, i) {
	let a = e.columns.at(-1), o = t.coreBorders ?? {
		left: 0,
		right: 0
	}, s = 11 + o.left, c = 0;
	for (let e of t.messages) e.sequenceBadge && (c = Math.min(c, e.sequenceBadge.rect.x));
	let l = 0;
	function u(e) {
		c = Math.min(c, e.x), l = Math.max(l, e.x + e.width);
	}
	for (let e of t.dividers) u(e.labelRect);
	for (let e of t.comments) u(e.rect);
	for (let e of t.messages) e.selfLoop || (c = Math.min(c, e.labelX - e.labelBox.width / 2));
	s += Math.max(0, 10 - s - c);
	let d = i ?? a.centerX + (a.slotWidth ?? a.width) / 2;
	for (let e of t.refs) d = Math.max(d, e.rect.x + e.rect.width - o.right);
	return {
		...r,
		x: -s,
		width: Math.max(d, l) + s + 11 + o.right,
		height: n + 47
	};
}
const cc = 2e3, lc = [O.Header, S.Newline], uc = [
	O.Title,
	O.AccTitle,
	O.AccDescr,
	O.Divider,
	O.Group,
	O.If,
	O.While,
	O.For,
	O.ForEach,
	O.Loop,
	O.Opt,
	O.Par,
	O.Try,
	O.Critical,
	O.Section,
	O.LBrace,
	O.Ref,
	O.Return,
	O.New,
	O.Annotator,
	O.Stereotype,
	O.Modifier,
	O.Ident,
	O.String
], dc = ie(O.LBrace, O.RBrace, O.LParen, O.RParen, O.Dot, O.Comma, O.Colon, O.Semi, O.Equals, O.Arrow, O.ReturnArrow), fc = ie(O.Ident, O.String, O.Annotator, O.Stereotype), pc = ie(S.Newline, O.Semi, O.RBrace, S.EOF, O.ZenComment), mc = ie(O.Ident, O.String, O.As, O.Group, O.New, O.Return, O.If, O.Else, O.While, O.For, O.ForEach, O.Loop, O.Opt, O.Par, O.Try, O.Catch, O.Finally, O.Critical, O.Section, O.Ref, O.Modifier, O.Literal, O.Header), hc = {
	[S.EOF]: `the end of the text`,
	[S.Newline]: `a line break`,
	[O.LBrace]: "`{`",
	[O.RBrace]: "`}`",
	[O.LParen]: "`(`",
	[O.RParen]: "`)`",
	[O.Dot]: "`.`",
	[O.Comma]: "`,`",
	[O.Colon]: "`:`",
	[O.Semi]: "`;`",
	[O.Equals]: "`=`",
	[O.Arrow]: "`->`",
	[O.ReturnArrow]: "`-->`"
};
function gc(e, t) {
	let n = mn(t);
	n === `starter` ? (e.isStarter = !0, e.kind === `participant` && (e.kind = `starter`)) : (e.kind = n, e.annotator = t);
}
var _c = class {
	src;
	options;
	pre;
	st = new C();
	c;
	probe;
	builder;
	maxDepth;
	topAst = [];
	topStmts = [];
	depthReported = !1;
	pendingComments = [];
	constructor(e, n) {
		this.src = e, this.options = n;
		let { pre: r, probe: i } = st(e, n, this.st, dc);
		this.pre = r, this.probe = i;
		let a = ni(e, r.bodyStart, r.directives.map((e) => e.range), i);
		this.c = ct(a, i, un), this.builder = new pn(this.st, n.maxNodes, n.maxEdges), this.maxDepth = n.maxDepth ?? t.maxDepth;
	}
	found() {
		let e = this.c.kind;
		return hc[e] ?? re(e, this.c.text);
	}
	error(e, t = this.c.range, n = cn) {
		this.st.diagnostics.error(n, e, t);
	}
	atEditableEnd(e = this.c.pos) {
		let { tokens: t } = this.c;
		for (let n = e; n < t.length; n++) {
			let e = t.kind[n] ?? S.EOF;
			if (e === S.EOF) return !0;
			if (e !== S.Newline && un[e] !== 1) return !1;
		}
		return !0;
	}
	fail(e, t = this.c.range, n = cn) {
		throw this.error(e, t, n), T;
	}
	takeComment() {
		if (this.pendingComments.length === 0) return;
		let e = this.pendingComments.join(`
`);
		return this.pendingComments = [], e;
	}
	clearComments() {
		this.pendingComments = [];
	}
	peekKind(e) {
		let { tokens: t } = this.c, n = this.c.pos, r = e;
		for (; r > 0 && n < t.length - 1;) {
			for (n++; n < t.length - 1 && un[t.kind[n] ?? 0] === 1;) n++;
			r--;
		}
		return t.kind[n] ?? S.EOF;
	}
	skipSeparators(e, t) {
		let { c: n } = this;
		for (;;) if (t && n.tested(t), n.at(S.Newline) || n.at(O.Semi)) n.next();
		else if (n.at(O.ZenComment)) e && this.pendingComments.push(nr(n.text)), n.next();
		else if (n.at(O.Wrapper)) n.next();
		else break;
	}
	skipNewlines() {
		let { c: e } = this;
		for (; e.at(S.Newline) || e.at(O.Wrapper);) e.next();
	}
	recoverStatement() {
		let { c: e } = this;
		for (e.recovering(); !e.at(S.Newline) && !e.at(O.Semi) && !e.at(O.RBrace) && !e.at(S.EOF);) e.next();
		(e.at(S.Newline) || e.at(O.Semi)) && e.next();
	}
	readStringToken() {
		let { c: e } = this, t = e.range, n = ir(e.text);
		return n.unclosed && this.builder.reportUnclosedString(t), e.next(), {
			name: n.value,
			range: t
		};
	}
	emojiBefore() {
		let { tokens: e, pos: t } = this.c, n = t - 1;
		for (; n >= 0 && e.kind[n] === S.Space;) n--;
		if (!(n < 0 || e.kind[n] !== O.Emoji)) return e.source.slice(e.start[n] ?? 0, e.end[n] ?? 0);
	}
	leadingLabelEmoji() {
		let { tokens: e, pos: t } = this.c, n = [];
		for (let r = t - 1; r >= 0 && un[e.kind[r]] === 1; r--) e.kind[r] === O.Emoji && n.push(this.src.slice(e.start[r], e.end[r]));
		return n.reverse().join(` `);
	}
	readName(e, t = !0) {
		let { c: n } = this, r = this.emojiBefore(), i;
		if (n.at(O.Ident)) i = {
			name: n.text,
			range: n.range
		}, n.next();
		else if (n.at(O.String)) i = this.readStringToken();
		else return this.fail(`Expected ${e}, got ${this.found()}.`);
		return t && r !== void 0 && this.builder.noteEmoji(i.name, r.slice(1, -1).trim()), i;
	}
	readMethodName() {
		let { c: e } = this;
		mc[e.kind] !== 1 && this.fail(`Expected a method name after \`.\`, got ${this.found()}.`);
		let t = this.emojiBefore() ?? ``;
		if (e.at(O.String)) return t + this.readStringToken().name;
		let n = e.text;
		return e.next(), t + n;
	}
	matchedParens;
	hasClosingParen(e) {
		if (!this.matchedParens) {
			let t = [];
			this.matchedParens = /* @__PURE__ */ new Set();
			let { tokens: n } = this.c;
			for (let r = e; r < n.length; r++) n.kind[r] === O.LParen && t.push(r), n.kind[r] === O.RParen && t.length && this.matchedParens.add(t.pop());
		}
		return this.matchedParens.has(e);
	}
	readParenText(e, t = !1) {
		let { c: n } = this;
		n.at(O.LParen) || this.fail(`Expected \`(\` for ${e}, got ${this.found()}.`);
		let r = this.hasClosingParen(n.pos), i = n.end, a = n.range;
		n.next();
		let o = 1, s;
		for (; !n.at(S.EOF) && o > 0;) {
			if (n.at(S.Newline) && !r) {
				s = n.pos;
				break;
			}
			if (n.at(O.RParen) && o === 1) {
				let e = n.start, t = n.end;
				return n.next(), {
					text: this.src.slice(i, e).trim(),
					end: t
				};
			}
			o += this.argumentParenDelta(), n.next();
		}
		s !== void 0 && (n.pos = s);
		let c = `Unclosed \`(\` in ${e}; expected \`)\`.`;
		return t && s === void 0 ? this.error(c, a) : this.st.diagnostics.warning(k, c, a), {
			text: this.src.slice(i, n.start).trim(),
			end: n.start
		};
	}
	argumentParenDelta() {
		let { c: e } = this;
		return e.at(O.LParen) ? 1 : e.at(O.RParen) ? -1 : (e.at(O.String) && ir(e.text).unclosed && this.builder.reportUnclosedString(e.range), 0);
	}
	readAsyncLabel() {
		let { c: e } = this, t = e.start;
		if (!e.at(O.Colon)) return {
			label: ``,
			end: t
		};
		if (t = e.end, e.next(), e.at(O.AsyncText)) {
			let n = e.text.trim();
			return t = e.end, e.next(), {
				label: n,
				end: t
			};
		}
		return {
			label: ``,
			end: t
		};
	}
	assertStmtEnd(e) {
		pc[this.c.kind] !== 1 && this.fail(`Unexpected ${this.found()} after ${e}.`);
	}
	skipBalancedBlock() {
		let { c: e } = this, t = 1;
		for (; !e.at(S.EOF) && t > 0;) {
			e.at(O.LBrace) ? t++ : e.at(O.RBrace) && t--;
			let n = e.end;
			if (e.next(), t === 0) return n;
		}
		return e.start;
	}
	reportDepthLimit(e, t) {
		this.depthReported || (this.depthReported = !0, this.error(`The diagram is nested ${e} deep here, over the limit of ${this.maxDepth}. The limit is set by the page or app that renders the diagram.`, t, n.maxDepth));
	}
	isHeaderSkip() {
		let { c: e } = this;
		return e.at(S.Newline) || e.at(O.ZenComment) || e.at(O.Wrapper);
	}
	isHeaderEnd() {
		let { c: e } = this;
		return e.at(S.Newline) || e.at(O.Semi) || e.at(S.EOF) || e.at(O.ZenComment);
	}
	parseHeader() {
		let { c: e } = this;
		for (; e.tested(lc), this.isHeaderSkip();) e.next();
		if (!e.at(O.Header)) {
			this.error(`Expected \`zenuml\` to start the diagram, got ${this.found()}.`);
			return;
		}
		let t = e.range;
		e.next(), this.topAst.push({
			id: `header`,
			type: `ZenumlHeader`,
			range: t
		}), this.st.statement(`header`, t), this.isHeaderEnd() || (this.error(`Expected a line break after \`zenuml\`, got ${this.found()}.`), this.recoverStatement());
	}
	parseTitle(e) {
		this.clearComments();
		let { c: t } = this, n = t.start, r = t.end;
		t.next();
		let i = ``;
		t.at(O.TitleText) && (i = t.text.trim(), r = t.end, t.next()), this.builder.title = i;
		let a = {
			start: n,
			end: r
		};
		e.push({
			id: this.builder.stmtAstId(),
			type: `ZenumlTitle`,
			range: a,
			text: i
		}), this.st.statement(`title`, a);
	}
	parseAccTitle(e) {
		this.clearComments();
		let t = this.c.range, n = se(this.c.text);
		this.c.next(), this.builder.accTitle = n, e.push({
			id: this.builder.stmtAstId(),
			type: `ZenumlAccTitle`,
			range: t,
			text: n
		}), this.st.statement(`accTitle`, t);
	}
	parseAccDescr(e) {
		this.clearComments();
		let t = this.c.range, n = this.c.text;
		if (this.c.next(), /^accDescr[\t ]*\{/.test(n) && !n.trimEnd().endsWith(`}`)) {
			this.st.diagnostics.error(dn, "Unclosed `accDescr {` block: expected a closing `}`.", t);
			return;
		}
		let r = oe(n);
		this.builder.accDescr = r, e.push({
			id: this.builder.stmtAstId(),
			type: `ZenumlAccDescr`,
			range: t,
			text: r
		}), this.st.statement(`accDescr`, t);
	}
	parseDivider(e, t) {
		let n = this.takeComment(), r = this.c.range, i = rr(this.c.text);
		this.c.next();
		let a = this.builder.dividerAstId(), o = {
			kind: `divider`,
			ast: a,
			label: i,
			...n === void 0 ? {} : { comment: n }
		};
		e.push(o);
		let s = {
			id: a,
			type: `ZenumlDivider`,
			range: r,
			label: i,
			...n === void 0 ? {} : { comment: n }
		};
		t.push(s), this.st.statement(`divider`, r);
	}
	parseStarterCall(e) {
		this.clearComments();
		let { c: t } = this, n = t.start;
		t.next(), t.next(), this.skipNewlines();
		let r = this.readName(`a starter participant name`), i = r.range.end;
		this.skipNewlines(), t.at(O.RParen) ? (i = t.end, t.next()) : this.error(`Expected \`)\` after starter participant, got ${this.found()}.`);
		let a = this.builder.setStarter(r.name, r.range), o = {
			start: n,
			end: i
		};
		e.push({
			id: a,
			type: `ZenumlStarter`,
			range: o,
			name: r.name,
			nameRange: r.range
		}), this.st.statement(`starter`, o);
	}
	readParticipantPrefixes() {
		let { c: e } = this, t = { kind: `participant` };
		for (; e.at(O.Annotator) || e.at(O.Stereotype);) e.at(O.Stereotype) ? t.stereotype = e.text.slice(2, -2).trim() : gc(t, e.text.slice(1)), e.next();
		return t;
	}
	readParticipantWidth() {
		let { c: e } = this, t = Number(e.text);
		if (Number.isFinite(t) && t > 0 && t <= cc) return t;
		let n = e.text.length > 32 ? `${e.text.slice(0, 32)}…` : e.text;
		this.st.diagnostics.warning(sn, `Participant width \`${n}\` is outside the allowed range (1–${cc}) and was ignored.`, {
			start: e.start,
			end: e.end
		});
	}
	readParticipantStyle(e) {
		let { c: t } = this, n = {}, r = e;
		for (; t.at(O.Color) || t.at(O.Number);) {
			if (t.at(O.Color)) n.color = t.text;
			else {
				let e = this.readParticipantWidth();
				e !== void 0 && (n.width = e);
			}
			r = t.end, t.next();
		}
		return {
			style: n,
			end: r
		};
	}
	parseParticipantDecl(e, t, n = !1) {
		this.clearComments();
		let r = this.c.start, i = this.readParticipantPrefixes(), a = this.readName(`a participant name`), o = this.c.eat(O.As) ? this.readAliasOrIncomplete() : void 0, { style: s, end: c } = this.readParticipantStyle(o?.end ?? a.range.end);
		this.c.text === `-` && this.atEditableEnd(this.c.pos + 1) && (this.st.diagnostics.warning(k, `Incomplete message arrow.`, this.c.range), this.c.next()), fc[this.c.kind] !== 1 && !(n && this.c.at(O.LBrace)) && this.assertStmtEnd(`participant declaration`);
		let l = {
			...i,
			...s
		}, u = e === void 0 && t === this.topAst ? this.topStmts.at(-1) : void 0, d = u && o && !l.isStarter && Object.keys(s).length === 0 ? {
			after: u.ast,
			previous: this.builder.participantBeforeDeclaration(a.name)
		} : void 0, f = this.builder.declareParticipant({
			id: a.name,
			...o === void 0 ? {} : { label: o.text },
			...l,
			...e === void 0 ? {} : { groupId: e },
			nameRange: a.range
		}), p = {
			start: r,
			end: c
		}, m = {
			id: f.ast,
			type: `ZenumlParticipant`,
			range: p,
			name: a.name,
			nameRange: a.range,
			label: f.label,
			...l
		};
		return t.push(m), d && o && this.builder.lateAliases.push({
			...d,
			ast: f.ast,
			name: a.name,
			label: o.text
		}), this.st.statement(`participant`, p), a.name;
	}
	readAliasOrIncomplete() {
		if (!this.atEditableEnd()) return this.readAlias();
		this.st.diagnostics.warning(k, `Expected a participant alias after \`as\`, got ${this.found()}.`, this.c.range);
	}
	readAlias() {
		let { c: e } = this;
		if (e.at(O.String)) {
			let e = this.readStringToken();
			return {
				text: e.name,
				end: e.range.end
			};
		}
		e.at(O.Ident) || this.fail(`Expected a participant alias after \`as\`, got ${this.found()}.`);
		let t = e.text, n = e.end;
		return e.next(), {
			text: t,
			end: n
		};
	}
	readGroupHeader() {
		let { c: e } = this, t = {};
		for (; e.at(O.Ident) || e.at(O.String) || e.at(O.Color) || e.text === `#`;) if (e.at(O.Color) || e.text === `#`) {
			let e = this.readGroupColor();
			e !== void 0 && (t.color = e);
		} else {
			let e = this.emojiBefore(), n = this.readName(`a group name`, !1), r = e === void 0 ? n.name : `${e} ${n.name}`;
			t.label = t.label === void 0 ? r : `${t.label} ${r}`;
		}
		return t;
	}
	readGroupColor() {
		let { c: e } = this, t = e.start, n = e.end;
		for (e.next(); e.start === n && (e.at(O.Ident) || e.at(O.Number));) n = e.end, e.next();
		let r = this.src.slice(t, n);
		if (/^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(r)) return r;
		this.st.diagnostics.warning(on, `invalid group color: expected a CSS hex color`, {
			start: t,
			end: n
		});
	}
	parseGroupBody(e, t, n, r) {
		let { c: i } = this, a = [], o = [], s = this.parseGroupMembers(e, n, r, a, o);
		if (i.at(O.RBrace)) {
			s && this.st.diagnostics.warning(k, `Participant groups cannot nest. Recovered the nested declaration as a separate group.`, i.range);
			let e = i.end;
			return i.next(), {
				participants: a,
				children: o,
				end: e,
				closed: !s
			};
		}
		return this.st.diagnostics.warning(k, "Unclosed `group` block; expected `}`.", t), {
			participants: a,
			children: o,
			end: i.start,
			closed: !1
		};
	}
	parseGroupMembers(e, t, n, r, i) {
		let { c: a } = this, o = !1;
		for (; this.skipSeparators(!1), !(a.at(S.EOF) || a.at(O.RBrace));) {
			let s = a.at(O.Group);
			o ||= s;
			try {
				s ? this.parseGroup(t + 1, n) : this.addGroupParticipant(o ? void 0 : e, i, r);
			} catch (e) {
				if (e !== T) throw e;
				this.recoverStatement();
			}
		}
		return o;
	}
	addGroupParticipant(e, t, n) {
		let r = this.parseParticipantDecl(e, t);
		e !== void 0 && n.push(r);
	}
	parseGroup(e, t) {
		this.clearComments();
		let { c: n } = this, r = n.start;
		n.next();
		let i = this.readGroupHeader();
		this.skipNewlines(), n.at(O.LBrace) || this.fail(`Expected \`{\` to open \`group\`, got ${this.found()}.`);
		let a = n.range, o = this.st.beginStatement(`group`, r);
		n.next();
		let s = this.builder.groupAstId();
		if (e + 1 > this.maxDepth) {
			this.reportDepthLimit(e + 1, a), this.st.endStatement(o, this.skipBalancedBlock());
			return;
		}
		let c = [], { participants: l, children: u, end: d, closed: f } = this.parseGroupBody(s, a, e, c);
		this.st.endStatement(o, d), (f || l.length > 0) && this.builder.addGroup({
			id: s,
			...i,
			participants: l,
			ast: s
		});
		let p = {
			id: s,
			type: `ZenumlGroup`,
			range: {
				start: r,
				end: d
			},
			...i,
			children: u
		};
		(f || l.length > 0) && t.push(p), t.push(...c);
	}
};
function el(e) {
	switch (e) {
		case O.Opt: return `opt`;
		case O.Par: return `par`;
		case O.Critical: return `critical`;
		default: return `section`;
	}
}
function tl(e, t) {
	let { c: n } = e;
	if (n.at(O.LParen)) return e.readParenText(`\`${t}\` label`).text;
	if (n.at(O.String)) return [e.leadingLabelEmoji(), e.readStringToken().name].filter(Boolean).join(` `);
	if (n.at(O.Ident)) {
		let t = e.leadingLabelEmoji(), r = n.start, i = n.end;
		for (n.next(); n.at(O.Ident) || n.at(O.Number);) i = n.end, n.next();
		let a = e.src.slice(r, i).trim();
		return t ? `${t} ${a}` : a;
	}
}
function L(e, t, n, r) {
	let i = e.builder.stmtAstId(), a = r.label === void 0 ? {} : { label: r.label };
	return t.push({
		kind: r.kind,
		...a,
		statements: r.block.statements,
		ast: i
	}), n.push({
		id: i,
		type: `ZenumlFragmentSection`,
		range: {
			start: r.start,
			end: r.block.end
		},
		kind: r.kind,
		...a,
		children: r.block.children
	}), r.block.end;
}
function nl(e, t, n) {
	let r = e.builder.fragmentAstId(n.fragment), i = {
		...n.label === void 0 ? {} : { label: n.label },
		...n.comment === void 0 ? {} : { comment: n.comment }
	}, a = {
		kind: `fragment`,
		ast: r,
		fragment: n.fragment,
		...i,
		sections: n.sections
	};
	t.outStmts.push(a);
	let o = {
		id: r,
		type: `ZenumlFragment`,
		range: n.range,
		fragment: n.fragment,
		...i,
		children: n.children
	};
	t.outAst.push(o);
}
function rl(e, t, n, r) {
	let { c: i } = e, a = i.start;
	i.next();
	let o = i.eat(O.If), s = o ? `else if` : `else`, c = o && i.at(O.LParen) ? e.readParenText("`else if` condition").text : void 0;
	return e.skipNewlines(), {
		end: L(e, n, r, {
			kind: s,
			label: c,
			start: a,
			block: e.parseBlock(t.caller, t.parentCaller, t.depth, s, a)
		}),
		more: o
	};
}
function il(e, t) {
	let n = e.takeComment(), { c: r } = e, i = r.start;
	r.next();
	let a = r.at(O.LParen) ? e.readParenText("`if` condition", t.depth > 0).text : void 0;
	a === void 0 && !r.at(O.LBrace) && e.error(`Expected \`(\` after \`if\`, got ${e.found()}.`), e.skipNewlines();
	let o = e.parseBlock(t.caller, t.parentCaller, t.depth, `if`, i), s = [], c = [], l = L(e, s, c, {
		kind: `if`,
		label: a,
		start: i,
		block: o
	});
	for (; e.skipNewlines(), r.at(O.Else);) {
		let n = rl(e, t, s, c);
		if (l = n.end, !n.more) break;
	}
	nl(e, t, {
		fragment: `alt`,
		label: a,
		comment: n,
		sections: s,
		children: c,
		range: {
			start: i,
			end: l
		}
	});
}
function R(e, t, n) {
	let r = e.takeComment(), { c: i } = e, a = i.start, o = n ? `loop` : el(i.kind), s = i.at(O.LBrace), c = s ? `section` : i.text;
	s || i.next();
	let l = s ? void 0 : tl(e, c);
	e.skipNewlines();
	let u = e.parseBlock(t.caller, t.parentCaller, t.depth, o, a), d = [], f = [];
	nl(e, t, {
		fragment: o,
		label: l,
		comment: r,
		sections: d,
		children: f,
		range: {
			start: a,
			end: L(e, d, f, {
				kind: c,
				label: l,
				start: a,
				block: u
			})
		}
	});
}
function al(e, t) {
	let n = e.takeComment(), { c: r } = e, i = r.start;
	r.next(), e.skipNewlines();
	let a = e.parseBlock(t.caller, t.parentCaller, t.depth, `try`, i), o = [], s = [], c = L(e, o, s, {
		kind: `try`,
		start: i,
		block: a
	});
	for (; e.skipNewlines(), r.at(O.Catch);) {
		let n = r.start;
		r.next();
		let i = r.at(O.LParen) ? e.readParenText("`catch` parameter").text : void 0;
		e.skipNewlines(), c = L(e, o, s, {
			kind: `catch`,
			label: i,
			start: n,
			block: e.parseBlock(t.caller, t.parentCaller, t.depth, `catch`, n)
		});
	}
	if (e.skipNewlines(), r.at(O.Finally)) {
		let n = r.start;
		r.next(), e.skipNewlines(), c = L(e, o, s, {
			kind: `finally`,
			start: n,
			block: e.parseBlock(t.caller, t.parentCaller, t.depth, `finally`, n)
		});
	}
	nl(e, t, {
		fragment: `try`,
		comment: n,
		sections: o,
		children: s,
		range: {
			start: i,
			end: c
		}
	});
}
function ol(e, t) {
	let n = e.emojiBefore();
	return n !== void 0 && e.fail(`Expected ${t} in \`ref(...)\`, got \`${n}\`.`), e.readName(`${t} in \`ref(...)\``, !1);
}
function sl(e) {
	let { c: t } = e;
	if (pc[t.kind] === 1 || !t.at(O.String) && e.emojiBefore() === void 0) return;
	let n = t.peek();
	n !== O.Dot && n !== O.LParen && n !== O.LBrace && n !== O.Arrow && n !== O.ReturnArrow && n !== O.Colon && n !== O.Equals && n !== O.As && n !== O.Color && n !== O.Number && e.fail("Write the reference title as the first argument of `ref(...)`.");
}
function cl(e, t, n) {
	let r = e.takeComment(), { c: i } = e, a = i.start;
	i.next(), i.eat(O.LParen) || e.fail(`Expected \`(\` after \`ref\`, got ${e.found()}.`), e.skipNewlines();
	let o = ol(e, `a title`).name, s = [];
	for (e.skipNewlines(); i.eat(O.Comma) && (e.skipNewlines(), !i.at(O.RParen));) s.push(ol(e, `a participant name`)), e.skipNewlines();
	i.at(O.RParen) || e.fail(`Expected \`)\` after \`ref\` arguments, got ${e.found()}.`);
	let c = {
		start: a,
		end: i.end
	};
	i.next();
	for (let t of s) e.builder.refParticipant(t.name, t.range);
	let l = s.map((e) => e.name), u = e.builder.refAstId(), d = r === void 0 ? {} : { comment: r }, f = {
		kind: `ref`,
		ast: u,
		participants: l,
		label: o,
		...d
	};
	t.push(f);
	let p = {
		id: u,
		type: `ZenumlRef`,
		range: c,
		participants: l,
		label: o,
		...d
	};
	n.push(p), e.st.statement(`ref`, c), sl(e);
}
function ll(e, t, n) {
	return {
		...e === void 0 ? {} : { args: e },
		...t.assignee === void 0 ? {} : { assignee: t.assignee },
		...t.assigneeType === void 0 ? {} : { assigneeType: t.assigneeType },
		...n === void 0 ? {} : { comment: n }
	};
}
function ul(e, t = {}) {
	return new dl(e, t).parse();
}
var dl = class e extends _c {
	static STATEMENT_HANDLERS = {
		[O.Title]: (e, t) => e.parseTitle(t.outAst),
		[O.AccTitle]: (e, t) => e.parseAccTitle(t.outAst),
		[O.AccDescr]: (e, t) => e.parseAccDescr(t.outAst),
		[O.Divider]: (e, t) => e.parseDivider(t.outStmts, t.outAst),
		[O.Group]: (e, t) => e.parseGroup(t.depth, t.outAst),
		[O.If]: (e, t) => il(e.fragmentHost, t),
		[O.While]: (e, t) => R(e.fragmentHost, t, !0),
		[O.For]: (e, t) => R(e.fragmentHost, t, !0),
		[O.ForEach]: (e, t) => R(e.fragmentHost, t, !0),
		[O.Loop]: (e, t) => R(e.fragmentHost, t, !0),
		[O.Opt]: (e, t) => R(e.fragmentHost, t, !1),
		[O.Par]: (e, t) => R(e.fragmentHost, t, !1),
		[O.Critical]: (e, t) => R(e.fragmentHost, t, !1),
		[O.LBrace]: (e, t) => R(e.fragmentHost, t, !1),
		[O.Section]: (e, t) => R(e.fragmentHost, t, !1),
		[O.Try]: (e, t) => al(e.fragmentHost, t),
		[O.Ref]: (e, t) => cl(e.fragmentHost, t.outStmts, t.outAst),
		[O.Return]: (e, t) => e.parseReturn(t.caller, t.parentCaller, t.outStmts, t.outAst),
		[O.New]: (e, t) => e.parseCreate({
			...t,
			assign: {}
		}),
		[O.Annotator]: (e, t) => e.parseAnnotatorStatement(t.outStmts, t.outAst),
		[O.Stereotype]: (e, t) => {
			e.parseParticipantDecl(void 0, t.outAst);
		},
		[O.Modifier]: (e, t) => e.parseModifierStatement(t),
		[O.Ident]: (e, t) => e.parseIdentOrStringStatement(t),
		[O.String]: (e, t) => e.parseIdentOrStringStatement(t)
	};
	fragmentHost;
	explicitStarterEndsHead = !1;
	constructor(e, t) {
		super(e, t), this.fragmentHost = {
			src: this.src,
			c: this.c,
			st: this.st,
			builder: this.builder,
			found: () => this.found(),
			error: (e, t, n) => this.error(e, t, n),
			fail: (e) => this.fail(e),
			takeComment: () => this.takeComment(),
			skipNewlines: () => this.skipNewlines(),
			readName: (e, t) => this.readName(e, t),
			emojiBefore: () => this.emojiBefore(),
			readStringToken: () => this.readStringToken(),
			leadingLabelEmoji: () => this.leadingLabelEmoji(),
			readParenText: (e, t) => this.readParenText(e, t),
			parseBlock: (e, t, n, r, i) => this.parseBlock(e, t, n, r, i)
		};
	}
	parse() {
		this.parseHeader(), this.parseStatements(void 0, void 0, 0, this.topStmts, this.topAst, !1);
		let e = this.builder.build(this.topStmts, this.pre.frontMatter?.title), t = {
			id: `doc`,
			type: `ZenumlDocument`,
			range: {
				start: this.pre.bodyStart,
				end: this.src.length
			},
			children: this.topAst
		}, n = this.st.result(e, t, this.c.tokens, this.options, this.probe);
		return n.edgeCount = this.builder.edgeCount, n;
	}
	rootClosers;
	nextRootCloser = 0;
	canRecoverRootBlock() {
		let e = this.rootClosers ??= fi(this.c.tokens, this.c.pos);
		for (; this.nextRootCloser < e.length && e[this.nextRootCloser] < this.c.pos;) this.nextRootCloser++;
		let t = e[this.nextRootCloser];
		return t !== void 0 && this.c.tokens.kind[t] === O.RBrace;
	}
	parseStatements(e, t, n, r, i, a) {
		let { c: o } = this;
		for (; this.skipSeparators(!0, uc), !o.at(S.EOF);) if (o.at(O.RBrace)) {
			if (a) break;
			this.error("Unexpected `}` with no matching `{`.", o.range, fn), o.next();
		} else this.parseOneStatement({
			caller: e,
			parentCaller: t,
			depth: n,
			outStmts: r,
			outAst: i
		});
		this.clearComments();
	}
	parseOneStatement(e) {
		try {
			this.dispatchStatement(e);
		} catch (e) {
			if (e !== T) throw e;
			this.clearComments(), this.recoverStatement();
		}
	}
	dispatchStatement(t) {
		let n = e.STATEMENT_HANDLERS[this.c.kind];
		n || this.fail(`Unexpected ${this.found()}.`), n(this, t);
	}
	static BODY_REQUIRED = /* @__PURE__ */ new Set([
		`try`,
		`catch`,
		`finally`
	]);
	parseBlock(t, n, r, i, a) {
		let { c: o } = this, s = o.at(O.LBrace);
		if (!s && !(r === 0 && e.BODY_REQUIRED.has(i) && this.canRecoverRootBlock())) return this.missingBlock(i, a);
		let c = o.range, l = this.st.beginStatement(i, a ?? c.start);
		if (s ? o.next() : this.reportMissingOpener(), r + 1 > this.maxDepth) {
			this.reportDepthLimit(r + 1, c);
			let e = this.skipBalancedBlock();
			return this.st.endStatement(l, e), {
				statements: [],
				children: [],
				end: e
			};
		}
		let u = [], d = [];
		if (this.parseStatements(t, n, r + 1, u, d, !0), o.at(O.RBrace)) {
			s || this.st.diagnostics.warning(fn, "Recovered `}` after a missing block opener.", o.range);
			let e = o.end;
			return o.next(), this.st.endStatement(l, e), {
				statements: u,
				children: d,
				end: e
			};
		}
		this.st.diagnostics.warning(dn, "Unclosed `{` block; expected `}`.", c);
		let f = o.start;
		return this.st.endStatement(l, f), {
			statements: u,
			children: d,
			end: f
		};
	}
	reportMissingOpener() {
		this.error(`Expected \`{\` to open a block, got ${this.found()}.`);
	}
	missingBlock(t, n) {
		let r = this.c.start, i = {
			start: n ?? r,
			end: r
		};
		return e.BODY_REQUIRED.has(t) ? this.reportMissingOpener() : this.st.diagnostics.warning(k, `\`${t}\` has no \`{ … }\` body yet; it is drawn empty.`, i), this.st.statement(t, i), {
			statements: [],
			children: [],
			end: r
		};
	}
	parseAnnotatorStatement(e, t) {
		let { c: n } = this;
		if (ei(n.text)) return this.parseAnnotatedReturn(e, t);
		if (ti(n.text) && this.peekKind(1) === O.LParen) return this.explicitStarterEndsHead = !0, this.parseStarterCall(t);
		this.parseParticipantDecl(void 0, t);
	}
	skipOptionalAwait() {
		this.c.at(O.Modifier) && this.c.text === `await` && this.c.next();
	}
	parseModifierStatement(e) {
		let { c: t } = this, n = t.start, r = t.text;
		if (t.next(), r === `await`) return this.parseCallRhs({
			...e,
			assign: { start: n }
		});
		let i = this.readName(`a variable name`), a = i.name, o;
		t.at(O.Ident) && this.peekKind(1) === O.Equals && (o = i.name, a = t.text, t.next()), t.eat(O.Equals) || this.fail(`Expected \`=\` in variable assignment, got ${this.found()}.`), this.skipOptionalAwait(), this.parseCallRhs({
			...e,
			assign: {
				assignee: a,
				assigneeType: o,
				start: n
			}
		});
	}
	parseIdentOrStringStatement(e) {
		let t = this.peekKind(1);
		if (t === O.Arrow) return this.parseArrowStatement(e.depth, e.outStmts, e.outAst);
		if (t === O.ReturnArrow) return this.parseReturnArrow(e.outStmts, e.outAst);
		if (t === O.Colon) return this.parseImpliedAsync(e);
		if (t === O.Dot) return this.parseSyncCall({
			...e,
			assign: {}
		});
		if (t === O.LParen) return this.parseSelfSyncCall({
			...e,
			assign: {}
		});
		this.tryParseAssignment(e, t) || (this.startsParticipantDecl(t, e.depth) ? this.parseParticipantDecl(void 0, e.outAst, e.depth === 0) : this.parseBareSelfCall({
			...e,
			assign: {}
		}));
	}
	startsParticipantDecl(e, t) {
		return e === O.As || e === O.Color || e === O.Number || t === 0 && !this.explicitStarterEndsHead && this.topStmts.length === 0;
	}
	parseBareSelfCall(e) {
		let t = this.takeComment(), n = this.emojiBefore() ?? ``, r = this.readName(`a method name`, !1), i = e.caller ?? this.builder.topLevelCaller();
		this.finishCall({
			kind: `sync`,
			from: i,
			to: i,
			targetsVirtualStarter: e.depth === 0 && this.explicitStarterEndsHead,
			method: n + r.name,
			assign: e.assign,
			comment: t,
			start: r.range.start,
			initialEnd: r.range.end,
			depth: e.depth
		}, e.outStmts, e.outAst);
	}
	tryParseAssignment(e, t) {
		if (t === O.Equals) {
			let t = this.c.start, n = this.readName(`a variable name`).name;
			return this.c.next(), this.skipOptionalAwait(), this.parseCallRhs({
				...e,
				assign: {
					assignee: n,
					start: t
				}
			}), !0;
		}
		if (this.c.at(O.Ident) && t === O.Ident && this.peekKind(2) === O.Equals) {
			let t = this.c.start, n = this.c.text;
			this.c.next();
			let r = this.c.text;
			return this.c.next(), this.c.next(), this.skipOptionalAwait(), this.parseCallRhs({
				...e,
				assign: {
					assignee: r,
					assigneeType: n,
					start: t
				}
			}), !0;
		}
		return !1;
	}
	parseCallRhs(e) {
		let { c: t } = this;
		if (t.at(O.New)) return this.parseCreate(e);
		if (t.at(O.Ident) || t.at(O.String)) {
			let t = this.peekKind(1);
			if (t === O.Arrow) return this.parseArrowCallRhs(e);
			if (t === O.Dot) return this.parseSyncCall(e);
			if (t === O.LParen) return this.parseSelfSyncCall(e);
			if (pc[t] === 1) return this.parseBareSelfCall(e);
		}
		this.fail(`Expected a method call or \`new\` expression, got ${this.found()}.`);
	}
	parseArrowCallRhs(e) {
		let t = this.readName(`a sender participant`);
		this.builder.refParticipant(t.name, t.range), this.c.next();
		let n = {
			...e,
			caller: t.name,
			assign: {
				...e.assign,
				start: e.assign.start ?? t.range.start
			}
		};
		if (this.c.at(O.New)) return this.parseCreate(n);
		this.parseSyncCall(n);
	}
	readArrowTarget(e, t, n) {
		let r = this.readName(n);
		this.builder.refParticipant(r.name, r.range);
		let { label: i, end: a } = this.readAsyncLabel(), o = {
			start: t,
			end: Math.max(r.range.end, a)
		}, s = this.builder.messageAstId(e, r.name, o);
		return {
			to: r.name,
			label: i,
			range: o,
			ast: s
		};
	}
	finishExplicitReturn(e, t, n, r, i, a) {
		let o = this.readArrowTarget(e, t, n);
		this.emitReturn({
			...o,
			from: e,
			explicitArrow: !0,
			comment: r
		}, i, a);
	}
	parseArrowStatement(e, t, n) {
		let { c: r } = this, i = this.readName(`a sender participant`);
		this.builder.refParticipant(i.name, i.range), r.next();
		let a = {
			caller: i.name,
			assign: { start: i.range.start },
			depth: e,
			outStmts: t,
			outAst: n
		};
		if (r.at(S.Newline)) this.error("Expected a target participant after `->`, got a line break.", r.range);
		else {
			if (r.at(O.New)) return this.parseCreate(a);
			if ((r.at(O.Ident) || r.at(O.String)) && this.peekKind(1) === O.Dot) return this.parseSyncCall(a);
			this.finishAsync(i.name, i.range.start, "a target participant after `->`", {
				outStmts: t,
				outAst: n
			});
		}
	}
	parseImpliedAsync(e) {
		let t = e.caller ?? this.builder.topLevelCaller();
		this.finishAsync(t, this.c.start, `a target participant`, e);
	}
	finishAsync(e, t, n, r) {
		let i = this.takeComment(), a = this.readArrowTarget(e, t, n), o = i === void 0 ? {} : { comment: i }, s = {
			kind: `async`,
			ast: a.ast,
			from: e,
			to: a.to,
			label: a.label,
			...o
		};
		r.outStmts.push(s);
		let c = {
			id: a.ast,
			type: `ZenumlAsync`,
			range: a.range,
			from: e,
			to: a.to,
			label: a.label,
			...o
		};
		r.outAst.push(c), this.st.statement(`async`, a.range);
	}
	parseReturnArrow(e, t) {
		let n = this.takeComment(), r = this.readName(`a sender participant`);
		this.builder.refParticipant(r.name, r.range), this.c.next(), this.finishExplicitReturn(r.name, r.range.start, "a target participant after `-->`", n, e, t);
	}
	parseAnnotatedReturn(e, t) {
		let { c: n } = this, r = n.start;
		n.next(), this.skipSeparators(!0);
		let i = this.takeComment();
		if (n.at(S.EOF)) throw this.error(`Expected a sender participant after \`@return\`, got ${this.found()}.`), T;
		let a = this.readName("a sender participant after `@return`");
		if (this.builder.refParticipant(a.name, a.range), !n.eat(O.Arrow) && !n.eat(O.ReturnArrow)) throw this.error(`Expected \`->\` or \`-->\` in \`@return\` message, got ${this.found()}.`), T;
		this.finishExplicitReturn(a.name, r, `a target participant`, i, e, t);
	}
	parseReturn(e, t, n, r) {
		let i = this.takeComment(), { c: a } = this, o = a.start, s = a.end;
		a.next();
		let c = this.leadingLabelEmoji(), l = a.start, u = l;
		for (; pc[a.kind] !== 1;) a.at(O.String) && ir(a.text).unclosed && this.builder.reportUnclosedString(a.range), u = a.end, s = a.end, a.next();
		let d = this.returnLabel(l, u), f = c && d ? `${c} ${d}` : c || d, p = e ?? this.builder.topLevelCaller(), m = t ?? p, h = {
			start: o,
			end: s
		}, g = this.builder.messageAstId(p, m, h);
		this.emitReturn({
			ast: g,
			from: p,
			to: m,
			label: f,
			comment: i,
			range: h
		}, n, r);
	}
	returnLabel(e, t) {
		let n = t > e ? this.src.slice(e, t).trim() : ``;
		return /^"(?:[^"\\]|\\.|"")*"$/.test(n) ? ir(n).value : n;
	}
	emitReturn(e, t, n) {
		let r = {
			...e.explicitArrow ? { explicitArrow: !0 } : {},
			...e.comment === void 0 ? {} : { comment: e.comment }
		}, i = {
			kind: `return`,
			ast: e.ast,
			from: e.from,
			to: e.to,
			label: e.label,
			...r
		};
		t.push(i);
		let a = {
			id: e.ast,
			type: `ZenumlReturn`,
			range: e.range,
			from: e.from,
			to: e.to,
			label: e.label,
			...r
		};
		n.push(a), this.st.statement(`return`, e.range);
	}
	readOptionalParenArgs(e, t) {
		if (!this.c.at(O.LParen)) return { end: t };
		let n = this.readParenText(e);
		return {
			args: n.text,
			end: n.end
		};
	}
	parseOptionalCallBlock(e, t, n, r, i, a) {
		return this.c.at(O.LBrace) ? this.parseBlock(e, t, n, r, i) : (this.st.statement(r, {
			start: i,
			end: a
		}), {
			statements: [],
			children: [],
			end: a
		});
	}
	finishCall(e, t, n) {
		let r = this.builder.messageAstId(e.from, e.to, {
			start: e.start,
			end: e.initialEnd
		});
		e.markCreated && this.builder.markCreated(e.to, r);
		let i = this.c.at(O.LBrace);
		e.coreCreationLabel !== void 0 && !i && this.builder.creationLabels.set(r, e.coreCreationLabel);
		let a = this.parseOptionalCallBlock(e.to, e.from, e.depth, e.kind, e.start, e.initialEnd), o = {
			start: e.start,
			end: a.end
		}, s = {
			from: e.from,
			to: e.to,
			...ll(e.args, e.assign, e.comment)
		};
		if (e.kind === `sync`) {
			let c = e.method ?? ``, l = {
				kind: `sync`,
				ast: r,
				...s,
				method: c,
				...e.targetsVirtualStarter ? { targetsVirtualStarter: !0 } : {},
				...i ? { hasBlock: !0 } : {},
				statements: a.statements
			};
			t.push(l);
			let u = {
				id: r,
				type: `ZenumlSync`,
				range: o,
				...s,
				method: c,
				children: a.children
			};
			n.push(u);
			return;
		}
		let c = {
			kind: `create`,
			ast: r,
			...s,
			...i ? { hasBlock: !0 } : {},
			statements: a.statements
		};
		t.push(c);
		let l = {
			id: r,
			type: `ZenumlCreate`,
			range: o,
			...s,
			children: a.children
		};
		n.push(l);
	}
	parseSyncCall(e) {
		let t = this.takeComment(), { c: n } = this, r = this.readName(`a target participant`);
		this.builder.refParticipant(r.name, r.range);
		let i = e.assign.start ?? r.range.start;
		n.eat(O.Dot) || this.fail(`Expected \`.\` before method name, got ${this.found()}.`);
		let { method: a, args: o, end: s } = this.readCallChain(r.range.end), c = e.caller ?? this.builder.topLevelCaller();
		this.finishCall({
			kind: `sync`,
			from: c,
			to: r.name,
			method: a,
			args: o,
			assign: e.assign,
			comment: t,
			start: i,
			initialEnd: s,
			depth: e.depth
		}, e.outStmts, e.outAst);
	}
	readCallChain(e) {
		let { c: t } = this;
		if (this.atEditableEnd()) return this.st.diagnostics.warning(k, "Expected a method name after `.`.", t.range), {
			method: ``,
			end: this.lastEnd(e)
		};
		let n = this.readMethodName(), r = this.readOptionalParenArgs(`method arguments`, this.lastEnd(e));
		for (; t.at(O.Dot);) t.next(), n = `${r.args === void 0 ? n : `${n}(${r.args})`}.${this.readMethodName()}`, r = this.readOptionalParenArgs(`method arguments`, this.lastEnd(e));
		return {
			method: n,
			...r
		};
	}
	lastEnd(e) {
		return this.c.tokens.end[Math.max(0, this.c.pos - 1)] ?? e;
	}
	parseSelfSyncCall(e) {
		let t = this.takeComment(), n = e.assign.start ?? this.c.start, r = this.readMethodName(), i = this.readParenText(`method arguments`), a = e.caller ?? this.builder.topLevelCaller();
		this.finishCall({
			kind: `sync`,
			from: a,
			to: a,
			targetsVirtualStarter: e.depth === 0 && this.explicitStarterEndsHead,
			method: r,
			args: i.text,
			assign: e.assign,
			comment: t,
			start: n,
			initialEnd: i.end,
			depth: e.depth
		}, e.outStmts, e.outAst);
	}
	parseCreate(e) {
		let t = this.takeComment(), n = e.assign.start ?? this.c.start;
		this.c.next();
		let r = this.emojiBefore(), i = this.readName("a participant name after `new`", !1), { assignee: a } = e.assign, o = a === void 0 ? i.name : `${a}:${i.name}`;
		r !== void 0 && this.builder.noteEmoji(o, r.slice(1, -1).trim()), this.builder.refParticipant(o, i.range);
		let { args: s, end: c } = this.readOptionalParenArgs(`constructor arguments`, i.range.end), l = e.caller ?? this.builder.topLevelCaller();
		this.finishCall({
			kind: `create`,
			from: l,
			to: o,
			args: s,
			assign: e.assign,
			comment: t,
			start: n,
			initialEnd: c,
			depth: e.depth,
			markCreated: !0,
			...r === void 0 ? {} : { coreCreationLabel: `${r} ${i.name}` }
		}, e.outStmts, e.outAst);
	}
};
const fl = /^\s*zenuml(?![\w-])/;
function pl(e, t = p(e)) {
	return u(e, l(e, t), t)((e) => fl.test(e));
}
function ml(e) {
	let t = p(e), { kind: n, start: r, end: i, length: a } = ni(e, t.bodyStart, t.directives.map((e) => e.range)), o = Math.max(0, a - 1);
	return Array.from({ length: o }, (e, t) => ({
		kind: n[t],
		range: {
			start: r[t],
			end: i[t]
		}
	}));
}
const hl = {
	useMaxWidth: !0,
	mirrorActors: !1,
	actorMargin: 20,
	showSequenceNumbers: !0
};
function gl(e, { x: t, y: n, width: r, height: i }, a, o, s) {
	let c = t + r, l = n + i, u = e.path().moveTo(t, n + s);
	s && u.quadTo(t, n, t + s, n), u.lineTo(c, n).lineTo(c, l - 10).lineTo(c - 10, l).lineTo(t, l).close(), e.leaf(`path`, {
		...a,
		d: u.done()
	});
	let d = c - .5, f = l - .5, p = e.path().moveTo(d, n).lineTo(d, f - 10).lineTo(d - 10, f).lineTo(t, f);
	e.leaf(`path`, {
		...o,
		d: p.done(),
		fill: `none`,
		"stroke-width": 1
	});
}
function _l(e, t, n) {
	e.open(`text`, n === `` ? {
		...t,
		y: t.y - 34,
		transform: v(0, 34)
	} : t), e.text(n), e.close();
}
const eu = {
	label: `zenumlMessageTextColor`,
	number: `zenumlSequenceColor`,
	arrow: `zenumlMessageColor`,
	lifeline: `zenumlLifelineColor`
}, tu = [
	0,
	0,
	0,
	1
], nu = [
	255,
	255,
	255,
	1
], ru = (e) => c(tu, e) >= c(nu, e) ? `black` : `white`;
function iu(e, t, n) {
	return i(ru(s(e, t))) ?? n;
}
function au(e, t, n, r) {
	let i = r ? s(r, e.background) : e.background;
	if (!(c(s(t, i), i) >= n)) return ru(i);
}
function ou(e, t) {
	let n = e.rgba(`zenumlFrameBkg`);
	if (!n || n[3] !== 1) return;
	let r = function(e, t) {
		return e.flatMap(({ rect: e, color: n }) => {
			let r = n === void 0 ? void 0 : d(n);
			return r?.[3] ? [{
				left: e.x - nn,
				right: e.x + e.width + nn,
				background: s(r, t)
			}] : [];
		});
	}(t, n);
	if (r.length === 0) return;
	let i = e.rgba(eu.number), a = {
		label: e.rgba(eu.label),
		number: i,
		arrow: e.rgba(eu.arrow),
		lifeline: e.rgba(eu.lifeline)
	}, o = i && [
		i[0],
		i[1],
		i[2],
		i[3] * .06
	];
	return (e, t, n, i) => {
		let s = a[e];
		if (!s) return;
		let c = Math.min(t, n), l = Math.max(t, n);
		for (let t = r.length - 1; t >= 0; t--) {
			let n = r[t];
			if (c >= n.right || l <= n.left) continue;
			let a = au(n, s, e === `arrow` ? 3 : 4.5, i ? o : void 0);
			if (a) return {
				color: a,
				edge: c < n.left || l > n.right
			};
			if (c >= n.left && l <= n.right) return;
		}
	};
}
function z(e, t) {
	return e ? e.edge ? {
		color: t,
		filter: o(`drop-shadow(0 1px 0 ${e.color}) drop-shadow(0 -1px 0 ${e.color})`)
	} : { color: i(e.color) ?? t } : { color: t };
}
function B(e, t, n, r, i, a) {
	let o = t - {
		start: 0,
		middle: .5,
		end: 1
	}[i] * n, s = z(e?.(a ? `number` : `label`, o, o + n, a === `with-badge`), r);
	return {
		fill: s.color,
		filter: s.filter
	};
}
function su(e, t, n, r, i) {
	let a = t.fromX, o = t.kind === `async`, { arrowTop: s, labelBaseline: c } = tn[o ? `async` : `sync`], l = z(i?.(`arrow`, a + 1, a + 29), n.message.line), u = a + (o ? 1 : 8), d = z(i?.(`arrow`, u, u + 7), n.message.line), f = e.path().moveTo(0, 2).lineTo(26, 2).quadTo(28, 2, 28, 4).lineTo(28, 13).quadTo(28, 15, 26, 15).lineTo(o ? 1 : 14, 15).done();
	e.open(`svg`, {
		x: a + 1,
		y: r + s,
		width: 30,
		height: 24,
		viewBox: [
			0,
			0,
			30,
			24
		]
	}), e.leaf(`path`, {
		d: f,
		fill: `none`,
		stroke: l.color,
		filter: l.filter,
		"stroke-width": 1,
		class: `self-call-line`
	}), e.open(`g`, { transform: v(o ? 0 : 7, 10) }), e.open(`svg`, {
		height: 10,
		width: 7,
		viewBox: [
			0,
			0,
			7,
			9
		]
	}), e.open(`g`, { transform: _(g(-1, 1), v(-7, 0)) });
	let p = e.path().moveTo(1, 1.25).lineTo(6.15, 4.5).lineTo(1, 7.75);
	o || p.close(), e.leaf(`path`, {
		d: p.done(),
		stroke: d.color,
		filter: d.filter,
		fill: o ? `none` : d.color,
		"stroke-linecap": `round`,
		"stroke-width": 1
	}), e.close(), e.close(), e.close(), e.close();
	let m = {
		x: a + 6,
		y: r + c,
		"text-anchor": `start`,
		...B(i, a + 6, t.labelBox.width, n.message.text, `start`),
		"font-size": n.message.fontSize,
		class: `zenuml-message-label message-label`
	}, h = N(t.label.trim()), y = t.selfAssignment;
	if (!y) _l(e, m, h);
	else {
		e.open(`text`, m);
		for (let [t, n] of [
			[y.name, void 0],
			[`=`, y.equalsX],
			[h, y.signatureX]
		]) e.open(`tspan`, { x: n }), e.text(t), e.close();
		e.close();
	}
}
function cu(e, t, n, r) {
	let i = t.toX < t.fromX, a = t.fromX + +!i, o = i ? 1 : -1, { toX: s, y: c } = t, l = z(r?.(`arrow`, a, s), n.message.line), u = s + (i ? -1 : 1), d = z(r?.(`arrow`, u, u + o * D), n.message.line);
	e.leaf(`line`, {
		x1: a,
		y1: c,
		x2: s,
		y2: c,
		stroke: l.color,
		filter: l.filter,
		"stroke-width": 1,
		"stroke-dasharray": n.dash.message,
		class: `message-line`
	}), e.leaf(`polyline`, {
		points: [
			s + o * D,
			c - E,
			s,
			c,
			s + o * D,
			c + E
		],
		transform: v(i ? -1 : 1, 0),
		fill: `none`,
		stroke: d.color,
		filter: d.filter,
		"stroke-linecap": `round`
	});
	let f = a + (s - a) / 2 + (i ? 3.5 : -3);
	e.open(`text`, {
		x: f,
		y: c - 3,
		...B(r, f, t.labelBox.width, n.message.text, `middle`),
		"font-size": n.message.fontSize,
		"text-anchor": `middle`,
		class: `zenuml-message-label message-label`
	});
	let p = /^«(.+)»$/.exec(t.label)?.[1];
	if (p && p !== `create` ? (e.open(`tspan`), e.text(`«`), e.close(), e.open(`tspan`, { dx: 4 }), e.text(p), e.close(), e.open(`tspan`, { dx: 4 }), e.text(`»`), e.close()) : (e.open(`tspan`), e.text(t.label), e.close()), e.close(), t.sequenceBadge) {
		let i = Math.min(a, s) - 4;
		e.open(`text`, {
			x: i,
			y: c - 3,
			"text-anchor": `end`,
			"font-size": 12,
			...B(r, i, t.sequenceBadge.rect.width - 8, n.sequence, `end`, `without-badge`),
			class: `zenuml-seq-num seq-number`
		}), e.text(t.sequenceBadge.text), e.close();
	}
}
function V(e) {
	if (!Number.isFinite(e) || Math.abs(e) > 1e6) throw RangeError(`Invalid icon geometry`);
	return e;
}
function lu(e, t, n) {
	return n ? V(2 * e - t) : e;
}
function H(e) {
	if (e.length > 8192 || !/^\s*[Mm]/.test(e)) throw TypeError(`Invalid icon path`);
	let t = f(), n = /[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?/y, r = 0;
	function i() {
		for (; r < e.length && /[ ,\t\r\n]/.test(e.charAt(r));) r++;
	}
	function a() {
		i(), n.lastIndex = r;
		let t = n.exec(e);
		if (!t) throw TypeError(`Expected icon coordinate`);
		return r = n.lastIndex, V(Number(t[0]));
	}
	function o() {
		i();
		let t = e.charAt(r++);
		if (t !== `0` && t !== `1`) throw TypeError(`Expected arc flag`);
		return t === `1`;
	}
	let s = 0, c = 0, l = 0, u = 0, d = 0, p = 0, m = ``, h = ``;
	function g(e, n, r) {
		let i = e === `C` || e === `S`, a = e === `C` || e === `Q`, o = i ? h === `C` || h === `S` : h === `Q` || h === `T`, l = a ? n() : lu(s, d, o), u = a ? r() : lu(c, p, o);
		d = i ? n() : l, p = i ? r() : u;
		let f = n(), m = r();
		return i ? t.curveTo(l, u, d, p, f, m) : t.quadTo(d, p, f, m), [f, m];
	}
	for (i(); r < e.length;) {
		/[A-Za-z]/.test(e.charAt(r)) && (m = e.charAt(r++));
		let n = m.toUpperCase(), d = n !== m, f = () => V(a() + (d ? s : 0)), p = () => V(a() + (d ? c : 0)), _ = s, v = c;
		switch (n) {
			case `Z`:
				t.close(), _ = l, v = u, m = ``;
				break;
			case `M`:
				l = _ = f(), u = v = p(), t.moveTo(_, v), m = d ? `l` : `L`;
				break;
			case `L`:
				_ = f(), v = p(), t.lineTo(_, v);
				break;
			case `H`:
				_ = f(), t.lineTo(_, c);
				break;
			case `V`:
				v = p(), t.lineTo(s, v);
				break;
			case `C`:
			case `S`:
			case `Q`:
			case `T`:
				[_, v] = g(n, f, p);
				break;
			case `A`: {
				let e = a(), n = a(), r = a(), i = o(), s = o();
				_ = f(), v = p(), t.arcTo(e, n, r, i, s, _, v);
				break;
			}
			default: throw TypeError(`Unsupported icon command`);
		}
		s = _, c = v, h = n, i();
	}
	return t.done();
}
function uu(e, t) {
	let n = [];
	return e && n.push(v(V(e[0]), V(e[1]))), t !== void 0 && n.push(h(V(t))), _(...n);
}
const du = [`M256 0C114.84 0 0 114.84 0 256s114.84 256 256 256 256-114.84 256-256S397.16 0 256 0Zm0 469.33c-117.63 0-213.33-95.7-213.33-213.33S138.37 42.67 256 42.67 469.33 138.37 469.33 256 373.63 469.33 256 469.33Z`, `M288 192h-87.16l27.58-27.58a21.33 21.33 0 1 0-30.17-30.17l-64 64a21.33 21.33 0 0 0 0 30.17l64 64a21.33 21.33 0 0 0 30.17-30.17l-27.58-27.58H288a53.33 53.33 0 0 1 0 106.67h-32a21.33 21.33 0 0 0 0 42.66h32a96 96 0 0 0 0-192Z`];
function fu(e, t, n, r, i, a) {
	e.open(`svg`, {
		x: t,
		y: n,
		width: r,
		height: r,
		viewBox: [
			0,
			0,
			512,
			512
		],
		filter: a
	});
	for (let t of du) e.leaf(`path`, {
		d: H(t),
		class: `return-icon`,
		fill: i
	});
	e.close();
}
function pu(e, t, n, r) {
	let i = t.fromX + 4, a = t.y - 12, o = i + 12 + 4, s = t.y - 1, c = z(r?.(`label`, i, i + 12), n.message.text);
	fu(e, i, a, 12, c.color, c.filter), _l(e, {
		x: o,
		y: s,
		"text-anchor": `start`,
		class: `zenuml-message-label return-label`,
		...B(r, o, t.labelBox.width, n.message.text, `start`),
		"font-size": n.message.fontSize
	}, N(t.label));
}
function mu(e, t, n, r, i, a) {
	let { color: o, ink: s } = a, c = Math.cos(i), l = Math.sin(i), u = n - D * c - E * l, d = r - D * l + E * c, f = n - D * c + E * l, p = r - D * l - E * c, m = z(s?.(`arrow`, Math.min(n, u, f), Math.max(n, u, f)), o);
	t === `filled` ? e.leaf(`polygon`, {
		class: `zenuml-arrowhead zenuml-arrowhead-filled`,
		points: [
			n,
			r,
			u,
			d,
			f,
			p
		],
		fill: m.color,
		stroke: m.color,
		filter: m.filter,
		"stroke-width": 1
	}) : e.leaf(`polyline`, {
		class: `zenuml-arrowhead zenuml-arrowhead-open`,
		points: [
			u,
			d,
			n,
			r,
			f,
			p
		],
		fill: `none`,
		stroke: m.color,
		filter: m.filter,
		"stroke-width": 1,
		"stroke-linecap": `round`,
		"stroke-linejoin": `round`
	});
}
function hu(e, t, n, r) {
	let i = t.sequenceBadge;
	if (!i) return;
	let { rect: a, text: o } = i;
	e.leaf(`rect`, {
		...a,
		x: a.x,
		width: a.width,
		class: `zenuml-seq-num-badge`,
		rx: 2,
		fill: n.sequence,
		"fill-opacity": n.fragment.tab.badgeOpacity
	}), e.open(`text`, {
		class: `zenuml-seq-num`,
		"font-size": 12,
		...B(r, a.x + a.width - 4, a.width - 8, n.sequence, `end`, `with-badge`),
		x: a.x + a.width - 4,
		y: a.y + 12,
		"text-anchor": `end`
	}), e.text(o), e.close();
}
function gu(e, t, n, r, i, a) {
	let { color: o, ink: s } = a, c = i ? n - 5 : n, l = z(s?.(`arrow`, c, c + 5.15), o), u = e.path().moveTo(1, 1.25).lineTo(6.15, 4.5).lineTo(1, 7.75);
	t === `filled` && u.close(), e.open(`g`, {
		class: `zenuml-arrowhead zenuml-arrowhead-${t}`,
		transform: v(i ? n - 7 : n, r - 5)
	}), e.open(`g`, { transform: i ? void 0 : _(g(-1, 1), v(-7, 0)) }), e.leaf(`path`, {
		d: u.done(),
		transform: v(1, .5),
		"stroke-linecap": `round`,
		"stroke-width": 1,
		stroke: l.color,
		filter: l.filter,
		fill: t === `filled` ? l.color : `none`
	}), e.close(), e.close();
}
function _u(e, t, n, r) {
	let i = {
		class: `zenuml-message-label`,
		"data-id": t.ast,
		...B(r, t.labelX, t.labelBox.width, n.message.text, `middle`),
		"font-size": n.message.fontSize
	};
	if (t.returnType !== void 0) {
		e.open(`text`, {
			...i,
			x: t.labelX,
			y: Math.floor(t.y) - 2,
			"text-anchor": `middle`
		}), e.text(N(t.label));
		for (let n of [`:`, N(t.returnType)]) e.open(`tspan`, { dx: 4 }), e.text(n), e.close();
		e.close();
		return;
	}
	let [a] = t.labelBox.lines, o = a?.[0];
	if (!t.selfLoop && (t.label === `` || t.labelBox.lines.length === 1 && a?.length === 1 && o && !o.style)) {
		let n = t.kind === `return`;
		_l(e, {
			...i,
			x: t.labelX,
			y: n ? Math.floor(t.y) - 2 : t.y - 2.5,
			"text-anchor": `middle`
		}, o?.text ?? ``);
	} else e.label(t.labelBox, t.labelX, t.labelY, i);
}
function ed(e, t, n, r) {
	let i = Math.sign(t.toX - t.fromX), a = Math.floor(t.y) + .5, o = t.toX - i * D, s = z(r?.(`arrow`, t.fromX, t.toX), n.message.line), c = z(r?.(`arrow`, o + i, t.toX + i), n.message.line);
	e.leaf(`line`, {
		class: `zenuml-message-line zenuml-message-dashed`,
		x1: t.fromX,
		y1: a,
		x2: t.toX,
		y2: a,
		stroke: s.color,
		filter: s.filter,
		"stroke-width": 1,
		"stroke-dasharray": n.dash.message
	}), e.leaf(`polyline`, {
		class: `zenuml-arrowhead zenuml-arrowhead-open`,
		points: [
			o,
			a - E,
			t.toX,
			a,
			o,
			a + E
		],
		transform: v(i, 0),
		fill: `none`,
		stroke: c.color,
		filter: c.filter,
		"stroke-width": 1,
		"stroke-linecap": `round`
	});
}
function td(e, t, n, r) {
	let i = z(r?.(`arrow`, t.fromX, t.selfLoop?.right ?? t.toX), n.message.line), a = {
		class: t.dashed ? `zenuml-message-line zenuml-message-dashed` : `zenuml-message-line`,
		fill: `none`,
		stroke: i.color,
		filter: i.filter,
		"stroke-width": 1,
		"stroke-dasharray": t.dashed ? n.dash.message : void 0
	};
	if (t.selfLoop) {
		let { right: i, bottom: o } = t.selfLoop, s = Math.min(6, (o - t.y) / 3, (i - t.fromX) / 3), c = e.path().moveTo(t.fromX, t.y).lineTo(i - s, t.y).quadTo(i, t.y, i, t.y + s).lineTo(i, o - s).quadTo(i, o, i - s, o).lineTo(t.toX, o).done();
		e.leaf(`path`, {
			...a,
			d: c
		}), mu(e, t.arrowHead, t.toX, o, Math.PI, {
			color: n.message.line,
			ink: r
		});
	} else {
		let i = t.toX >= t.fromX, o = t.fromX + +!!i, s = t.toX + +!i;
		e.leaf(`line`, {
			...a,
			x1: o,
			y1: t.y,
			x2: s,
			y2: t.y
		}), gu(e, t.arrowHead, s, t.y, i, {
			color: n.message.line,
			ink: r
		});
	}
}
function nd(e, t, n, r) {
	e.open(`g`, {
		class: `zenuml-message zenuml-message-${t.kind}`,
		"data-id": t.ast,
		"data-ast": t.ast
	}), t.kind === `create` ? (cu(e, t, n, r), e.close()) : t.coreSelfTop === void 0 ? t.kind === `return` && t.from === t.to ? (pu(e, t, n, r), e.close()) : (t.kind === `return` && !t.selfLoop ? ed(e, t, n, r) : td(e, t, n, r), _u(e, t, n, r), hu(e, t, n, r), e.close()) : (su(e, t, n, t.coreSelfTop, r), hu(e, t, n, r), e.close());
}
function rd(e) {
	return b([`stroke-dasharray:${e}`]).shape[`stroke-dasharray`];
}
function id(e, t, n, r) {
	return e === void 0 || e.trim() === `` ? n : a(e) || (r({
		code: `STYLE_VALUE_DROPPED`,
		message: `Dropped the colour ${JSON.stringify(e)}: it is not a CSS colour Mermaid allows`,
		astIds: [t]
	}), n);
}
function ad(e, t) {
	var n, r;
	let { theme: i } = e, a = i.font(`zenumlFontFamily`), o = i.length(`fontSize`), s = i.length(`zenumlActorStrokeWidth`), c = i.number(`zenumlActorRadius`), l = i.number(`zenumlGlyphBand`), u = {
		fill: i.color(`zenumlActorBkg`),
		stroke: i.color(`zenumlActorBorder`),
		strokeWidth: s,
		text: i.color(`zenumlActorTextColor`),
		radius: Number.isFinite(c) && c >= 0 ? c : 3,
		glyphBand: Number.isFinite(l) && l > 0 ? l : 0
	}, d = i.color(`zenumlLifelineColor`), f = i.color(`zenumlStarterColor`), p = {
		line: i.color(`zenumlMessageColor`),
		text: i.color(`zenumlMessageTextColor`),
		fontSize: i.number(`fontSize`) + 1
	}, m = {
		fill: i.color(`zenumlActivationBkg`),
		stroke: i.color(`zenumlActivationBorder`)
	}, h = i.color(`zenumlSequenceColor`), g = (n = i, r = n.color(`zenumlFragmentTextColor`), {
		fill: n.color(`zenumlFragmentBkg`),
		border: n.color(`zenumlFragmentBorder`),
		text: r,
		tab: {
			text: r,
			rule: n.color(`zenumlFragmentBorder`),
			fillOpacity: 1,
			badgeOpacity: .06,
			number: r
		}
	}), _ = {
		fill: i.color(`zenumlDividerBkg`),
		border: i.color(`zenumlDividerBorder`),
		text: i.color(`zenumlDividerTextColor`)
	}, v = {
		fill: i.color(`zenumlFrameBkg`),
		border: i.color(`zenumlFrameBorder`)
	}, y = i.color(`zenumlCommentColor`), b = t.groups.length > 0 ? {
		fill: `none`,
		titleFill: v.fill,
		stroke: v.border,
		text: u.text
	} : void 0, x = t.title ? u.text : void 0;
	return {
		actor: u,
		lifeline: d,
		starter: f,
		message: p,
		activation: m,
		fragment: g,
		divider: _,
		frame: v,
		comment: y,
		sequence: h,
		...b ? { group: b } : {},
		...x ? { title: x } : {},
		fontFamily: a,
		fontSize: o,
		dash: {
			message: rd(`6 4`),
			lifeline: rd(`5 5`),
			fragment: rd(`3 3`),
			section: rd(`4 3`)
		}
	};
}
function od(e, t, n, r, i) {
	let a = nn, { x: o, y: s, width: c, height: l } = t.rect, u = o - a, f = s - 1 - 1, p = c + 1, m = l + 1 + .5, h = s + 9 + 1, g = id(t.color, t.ast, n.fill, r), _ = g !== n.fill, v = _ ? d(g) : void 0, y = v && i?.[3] === 1 ? iu(v, i, n.text) : n.text;
	e.open(`g`, {
		class: `zenuml-group participant-group`,
		"data-id": t.id,
		"data-ast": t.ast
	}), e.leaf(`rect`, {
		x: u,
		y: f,
		width: p,
		height: m,
		class: `zenuml-group-rect group-outline`,
		fill: g,
		stroke: n.stroke,
		"stroke-width": 1,
		"stroke-dasharray": b([`stroke-dasharray:4 3`]).shape[`stroke-dasharray`]
	}), t.label && !_ && e.leaf(`rect`, {
		x: o + a,
		y: f + a,
		width: Math.max(0, c - 1),
		height: 19 + a,
		class: `group-title-bg`,
		fill: n.titleFill
	}), t.label && (e.open(`text`, {
		x: o + c / 2,
		y: h,
		"text-anchor": `middle`,
		"dominant-baseline": `middle`,
		class: `zenuml-group-label group-title-text`,
		fill: y,
		"font-size": 13,
		"font-weight": `normal`
	}), e.text(N(t.label)), e.close()), e.close();
}
function sd(e) {
	let t = 0, n = e.length;
	for (; e[t] === `=`;) t++;
	for (; n > t && e[n - 1] === `=`;) n--;
	return e.slice(t, n).trim();
}
function cd(e, t, n) {
	let r = sd(t.label), i = (t.x1 + t.x2) / 2, a = t.labelBox.width + 16 + 2 - 1, o = i - a / 2, s = t.y - 13.5, c = o - .5, l = o + a + .5;
	e.open(`g`, {
		class: `zenuml-divider divider`,
		"data-id": t.ast,
		"data-ast": t.ast
	});
	let u = {
		class: `zenuml-divider-line divider-line`,
		y1: t.y,
		y2: t.y,
		stroke: n.border
	};
	e.leaf(`line`, {
		...u,
		x1: t.x1,
		x2: Math.max(t.x1, c)
	}), e.leaf(`line`, {
		...u,
		x1: Math.min(t.x2, l),
		x2: t.x2
	}), e.leaf(`rect`, {
		x: o,
		y: s,
		width: a,
		height: 27,
		rx: 2,
		class: `zenuml-divider-box divider-bg`,
		fill: n.fill,
		stroke: n.border
	}), e.open(`text`, {
		x: i,
		y: t.y,
		"text-anchor": `middle`,
		"dominant-baseline": `central`,
		class: `zenuml-divider-label divider-label`,
		fill: n.text
	}), e.text(r), e.close(), e.close();
}
const ld = {
	ref: {
		viewBox: [
			0,
			0,
			24,
			24
		],
		paths: [`M10 6H18C19.1046 6 20 6.89543 20 8V16C20 17.1046 19.1046 18 18 18H10`, `M10 6L6 12L10 18`]
	},
	alt: {
		viewBox: [
			0,
			0,
			24,
			24
		],
		paths: [`M12 8L20 12L12 16L4 12L12 8Z`]
	},
	loop: {
		viewBox: [
			0,
			0,
			1024,
			1024
		],
		paths: [`M960 101.84l-896.002.002c-35.344 0-64 28.656-64 64v576c0 35.36 28.656 64 64 64h160c20.496 0 32-26.32 32-31.984v-.016c0-5.824-10.88-32.416-32-32.416h-120.96c-21.376 0-38.72-17.344-38.72-38.72V206.002c0-21.391 17.328-38.72 38.72-38.72l818.272-1.007c21.376 0 38.72 17.328 38.72 38.72V702.69c0 21.376-17.344 38.72-38.72 38.72H518.142l75.984-68.912c9.344-8.944 12.369-23.408 3.025-32.336l-5.472-8.064c-9.376-8.945-24.496-8.945-33.84 0L428.111 750.53c-.192.16-.368.224-.528.368l-8.48 8.096c-4.672 4.431-7.008 10.335-6.976 16.223-.032 5.904 2.288 11.777 6.977 16.288l8.48 8.096c.16.16.368.192.528.336L555.84 915.44c9.344 8.944 24.464 8.944 33.84 0l5.472-8.065c9.344-8.944 6.32-23.44-3.025-32.368l-77.135-69.168H960c35.343 0 64-28.64 64-64v-576c0-35.344-28.657-64-64-64z`]
	},
	opt: {
		viewBox: [
			0,
			0,
			24,
			24
		],
		paths: []
	},
	par: {
		viewBox: [
			0,
			0,
			24,
			24
		],
		paths: [`M5 10H19`, `M5 14H19`]
	},
	critical: {
		viewBox: [
			0,
			0,
			24,
			24
		],
		paths: [
			`M12 5L19 12L12 19L5 12L12 5Z`,
			`M12 9V13`,
			`M12 15V15.5`
		]
	},
	try: {
		viewBox: [
			0,
			3,
			76,
			76
		],
		paths: [`M 26,22.0001L 27,21.9998L 27,27L 26.0001,27.0003C 23.2386,27.0003 21.0001,29.2389 21.0001,32.0003L 21,46.0002C 21,48.7616 23.2386,51.0002 25.9999,51.0002L 27,51.0002L 27,47L 33.75,53.5L 27,60L 27,56L 26,56C 20.4771,56 16,51.5229 16,46L 16,32.0001C 16,26.4773 20.4771,22.0001 26,22.0001 Z M 33,27L 59,27L 59,32L 33,32L 33,27 Z M 36,35L 59,35L 59,40L 36,40L 36,35 Z M 33,43L 59,43L 59,48L 33,48L 33,43 Z`]
	},
	section: {
		viewBox: [
			0,
			0,
			15,
			15
		],
		paths: [`M2 1.5C2 1.77614 1.77614 2 1.5 2C1.22386 2 1 1.77614 1 1.5C1 1.22386 1.22386 1 1.5 1C1.77614 1 2 1.22386 2 1.5ZM2 5L2 10H13V5H2ZM2 4C1.44772 4 1 4.44772 1 5V10C1 10.5523 1.44772 11 2 11H13C13.5523 11 14 10.5523 14 10V5C14 4.44772 13.5523 4 13 4H2ZM1.5 14C1.77614 14 2 13.7761 2 13.5C2 13.2239 1.77614 13 1.5 13C1.22386 13 1 13.2239 1 13.5C1 13.7761 1.22386 14 1.5 14ZM4 1.5C4 1.77614 3.77614 2 3.5 2C3.22386 2 3 1.77614 3 1.5C3 1.22386 3.22386 1 3.5 1C3.77614 1 4 1.22386 4 1.5ZM3.5 14C3.77614 14 4 13.7761 4 13.5C4 13.2239 3.77614 13 3.5 13C3.22386 13 3 13.2239 3 13.5C3 13.7761 3.22386 14 3.5 14ZM6 1.5C6 1.77614 5.77614 2 5.5 2C5.22386 2 5 1.77614 5 1.5C5 1.22386 5.22386 1 5.5 1C5.77614 1 6 1.22386 6 1.5ZM5.5 14C5.77614 14 6 13.7761 6 13.5C6 13.2239 5.77614 13 5.5 13C5.22386 13 5 13.2239 5 13.5C5 13.7761 5.22386 14 5.5 14ZM8 1.5C8 1.77614 7.77614 2 7.5 2C7.22386 2 7 1.77614 7 1.5C7 1.22386 7.22386 1 7.5 1C7.77614 1 8 1.22386 8 1.5ZM7.5 14C7.77614 14 8 13.7761 8 13.5C8 13.2239 7.77614 13 7.5 13C7.22386 13 7 13.2239 7 13.5C7 13.7761 7.22386 14 7.5 14ZM10 1.5C10 1.77614 9.77614 2 9.5 2C9.22386 2 9 1.77614 9 1.5C9 1.22386 9.22386 1 9.5 1C9.77614 1 10 1.22386 10 1.5ZM9.5 14C9.77614 14 10 13.7761 10 13.5C10 13.2239 9.77614 13 9.5 13C9.22386 13 9 13.2239 9 13.5C9 13.7761 9.22386 14 9.5 14ZM12 1.5C12 1.77614 11.7761 2 11.5 2C11.2239 2 11 1.77614 11 1.5C11 1.22386 11.2239 1 11.5 1C11.7761 1 12 1.22386 12 1.5ZM11.5 14C11.7761 14 12 13.7761 12 13.5C12 13.2239 11.7761 13 11.5 13C11.2239 13 11 13.2239 11 13.5C11 13.7761 11.2239 14 11.5 14ZM14 1.5C14 1.77614 13.7761 2 13.5 2C13.2239 2 13 1.77614 13 1.5C13 1.22386 13.2239 1 13.5 1C13.7761 1 14 1.22386 14 1.5ZM13.5 14C13.7761 14 14 13.7761 14 13.5C14 13.2239 13.7761 13 13.5 13C13.2239 13 13 13.2239 13 13.5C13 13.7761 13.2239 14 13.5 14Z`]
	}
};
function ud(e, t, n, r, i) {
	let a = ld[t], o = t === `loop` || t === `try` || t === `section`;
	e.open(`svg`, {
		class: `zenuml-fragment-icon`,
		x: n,
		y: r,
		width: 20,
		height: 24,
		viewBox: a.viewBox,
		fill: o ? i : `none`
	}), dd(e, t, a.paths, i, o), t === `opt` && e.leaf(`circle`, {
		cx: 12,
		cy: 12,
		r: 7,
		stroke: i,
		"stroke-width": 1.5,
		"stroke-dasharray": b([`stroke-dasharray:3 2`]).shape[`stroke-dasharray`],
		"stroke-linecap": `round`
	}), e.close();
}
function dd(e, t, n, r, i) {
	for (let a of n) e.leaf(`path`, {
		d: H(a),
		stroke: i ? `none` : r,
		"stroke-width": i ? void 0 : 1.5,
		"stroke-linecap": i ? void 0 : `round`,
		"stroke-linejoin": t === `alt` || t === `par` || t === `critical` || t === `ref` ? `round` : void 0,
		"fill-rule": t === `section` ? `evenodd` : void 0,
		"clip-rule": t === `section` ? `evenodd` : void 0
	});
}
function fd(e, t, n) {
	let { x: r, y: i } = t.tabRect;
	gl(e, t.tabRect, {
		class: `zenuml-fragment-header`,
		fill: n.fragment.fill,
		"fill-opacity": n.fragment.tab.fillOpacity
	}, {
		class: `zenuml-fragment-header-rule`,
		stroke: n.fragment.tab.rule
	}, t.fragment === `opt` ? 0 : 3);
	let a = t.numberWidth ?? 0, o = gr(t.number, t.numberWidth), s = i + 12.5 - .5;
	t.number !== void 0 && (e.leaf(`rect`, {
		class: `zenuml-fragment-number-badge`,
		x: r + 4,
		y: i + 4,
		width: a + 8,
		height: 16,
		rx: 2,
		fill: n.sequence,
		"fill-opacity": n.fragment.tab.badgeOpacity
	}), e.open(`text`, {
		class: `zenuml-fragment-number`,
		x: r + 8,
		y: s - .5,
		fill: n.fragment.tab.number,
		"font-size": 12,
		"dominant-baseline": `central`
	}), e.text(t.number), e.close()), ud(e, t.fragment, r + 4 + o, i, n.fragment.tab.text);
	let c = t.svgTabLabel;
	e.open(`text`, {
		class: `zenuml-fragment-tab-label`,
		"data-id": t.ast,
		x: r + 26 + o,
		y: s - 1.5,
		"font-size": c.fontSize,
		fill: n.fragment.tab.text,
		"dominant-baseline": `central`
	}), e.text(c.text), e.close();
}
function pd(e, t, n, r, i, a) {
	e.open(`g`, { class: `guard-row` }), a && (e.open(`text`, {
		x: t,
		y: n,
		fill: i.sequence,
		"font-size": a.fontSize,
		class: `guard-keyword`
	}), e.text(a.text), e.close()), r && (e.open(`text`, {
		x: a ? t + a.width + 4 : t,
		y: n,
		fill: i.message.text,
		class: `fragment-condition`
	}), e.text(N(r)), e.close()), e.close();
}
function md(e, t, n) {
	if (!t.guardCondition) return;
	let r = (t.headerY ?? t.rect.y + 1) + 25 + 19;
	pd(e, t.rect.x + 5, r, t.guardCondition, n, t.guardHeading);
}
function hd(e, t, n, r) {
	let i = t.rect.x + 5, a = n.y, { keyword: o } = n;
	if (e.leaf(`line`, {
		x1: t.rect.x + 1 + (n.contentInsetLeft ?? 0),
		y1: a + .5,
		x2: t.rect.x + t.rect.width - 1,
		y2: a + .5,
		stroke: r.fragment.border,
		"stroke-width": 1,
		class: `zenuml-fragment-divider fragment-separator`
	}), t.fragment === `alt`) {
		pd(e, i, a + 20, n.condition ?? ``, r, o);
		return;
	}
	if (!o || n.kind !== `catch` && n.kind !== `finally`) return;
	let { width: s } = o;
	e.open(`g`, { class: `fragment-section-dim` });
	let c = n.kind === `catch` ? n.condition ?? `` : void 0, l = s + (c === void 0 ? 8 : (n.conditionWidth ?? 0) + 16);
	e.leaf(`rect`, {
		x: i - 4,
		y: a + 1,
		width: l,
		height: 20,
		fill: r.frame.fill
	}), e.open(`text`, {
		x: i,
		y: a + 16,
		fill: r.message.text,
		"font-size": o.fontSize,
		class: `fragment-section-label fragment-section-keyword`
	}), e.text(o.text), e.close(), c !== void 0 && _l(e, {
		x: i + s + 8,
		y: a + 16,
		fill: r.message.text,
		class: `fragment-section-label`
	}, N(c)), e.close();
}
function U(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
function W(e) {
	if (typeof e != `number` || !Number.isFinite(e) || Math.abs(e) > 1e6) throw RangeError(`Invalid icon number`);
	return e;
}
function gd(e) {
	if (!U(e)) throw TypeError(`Invalid icon transform`);
	let { offset: t, angle: n } = e;
	if (t === void 0) return uu(void 0, W(n));
	if (!Array.isArray(t) || t.length !== 2) throw TypeError(`Invalid icon offset`);
	return uu([W(t[0]), W(t[1])], n === void 0 ? void 0 : W(n));
}
function _d(e, t) {
	let n = typeof t == `string` ? t : void 0, r = n === void 0 ? void 0 : b([`${e}:${n}`]).shape[e];
	if (r === void 0) throw TypeError(`Invalid icon paint`);
	return (t) => {
		t[e] = r;
	};
}
function ef(e, t, n) {
	switch (t) {
		case `fill`:
		case `stroke`: return _d(t, n);
		case `transform`: {
			let e = gd(n);
			return (t) => {
				t.transform = e;
			};
		}
		case `d`: {
			if (e !== `path` || typeof n != `string` || n.length > 8192) throw TypeError(`Invalid icon path`);
			let t = H(n);
			return (e) => {
				e.d = t;
			};
		}
		case `fill-rule`:
			if (n !== `evenodd` && n !== `nonzero`) throw TypeError(`Invalid icon fill rule`);
			return (e) => {
				e[`fill-rule`] = n;
			};
		case `stroke-width`: {
			if (typeof n != `string`) throw TypeError(`Invalid icon stroke width`);
			let e = b([`stroke-width:${n}`]).shape[`stroke-width`];
			if (e === void 0) throw TypeError(`Invalid icon stroke width`);
			return (t) => {
				t[`stroke-width`] = e;
			};
		}
		default: throw TypeError(`Unsupported icon attribute`);
	}
}
function tf(e) {
	let t = 256;
	function n(e, r) {
		if (--t < 0 || r > 24 || !U(e)) throw TypeError(`Invalid icon node`);
		let { tag: i, attrs: a, children: o } = e;
		if (i !== `g` && i !== `path`) throw TypeError(`Unsupported icon node`);
		if (!U(a) || i === `path` && !Object.hasOwn(a, `d`)) throw TypeError(`Invalid icon attributes`);
		let s = Object.entries(a).map(([e, t]) => ef(i, e, t));
		if (o !== void 0 && (i !== `g` || !Array.isArray(o))) throw TypeError(`Invalid icon children`);
		let c = Array.isArray(o) ? o.map((e) => n(e, r + 1)) : void 0, l = {};
		for (let e of s) e(l);
		return {
			tag: i,
			attrs: l,
			...c ? { children: c } : {}
		};
	}
	if (!Array.isArray(e)) throw TypeError(`Invalid icon nodes`);
	return e.map((e) => n(e, 0));
}
function nf(e) {
	if (!U(e) || !Array.isArray(e.viewBox) || e.viewBox.length !== 4) throw TypeError(`Invalid icon view box`);
	let [t, n, r, i] = e.viewBox.map(W);
	if (t === void 0 || n === void 0 || !r || !i || r < .01 || i < .01) throw RangeError(`Invalid icon view box`);
	if (e.gradients !== void 0) throw TypeError(`Icon gradients are unsupported`);
	return {
		left: t,
		top: n,
		width: r,
		height: i,
		children: tf(e.nodes)
	};
}
function rf(e, t, n, r) {
	if (!U(e) || !Object.hasOwn(e, `zenumlArtwork`)) return;
	let i = e.zenumlArtwork;
	if (U(i) && Object.hasOwn(i, t)) try {
		let { left: e, top: r, width: a, height: o, children: s } = nf(i[t]);
		return {
			tag: `svg`,
			attrs: {
				viewBox: [
					e,
					r,
					a,
					o
				],
				width: n,
				height: n
			},
			children: s
		};
	} catch {
		r({
			code: `ICON_NOT_RENDERED`,
			message: `Invalid ZenUML artwork for ${t}.`
		});
	}
}
const af = {
	boundary: {
		viewBox: [
			0,
			0,
			101,
			78
		],
		strokeWidth: 4.2083,
		paths: [
			`M96.3563 39.4479C96.3563 48.4904 92.6755 57.1625 86.1237 63.5566C79.5718 69.9506 70.6856 73.5427 61.4199 73.5427C52.1541 73.5427 43.2679 69.9506 36.7161 63.5566C30.1642 57.1625 26.4834 48.4904 26.4834 39.4479C26.4834 30.147 30.1642 21.2271 36.7161 14.6504C43.2679 8.07366 52.1541 4.37891 61.4199 4.37891C70.6856 4.37891 79.5718 8.07366 86.1237 14.6504C92.6755 21.2271 96.3563 30.147 96.3563 39.4479V39.4479Z`,
			`M27.3611 39.4482H3.93945`,
			`M4.91504 4.37891V74.5168`
		]
	},
	control: {
		viewBox: [
			0,
			0,
			77,
			86
		],
		strokeWidth: 3.5833,
		paths: [`M74.0149 46.8888C74.0149 51.5755 73.0918 56.2163 71.2983 60.5463C69.5048 64.8762 66.876 68.8105 63.562 72.1245C60.248 75.4385 56.3137 78.0673 51.9838 79.8608C47.6538 81.6543 43.013 82.5774 38.3263 82.5774C33.6396 82.5774 28.9988 81.6543 24.6689 79.8608C20.3389 78.0673 16.4046 75.4385 13.0907 72.1245C9.77666 68.8105 7.14785 64.8762 5.35433 60.5463C3.56081 56.2163 2.6377 51.5755 2.6377 46.8888C2.6377 42.2021 3.56081 37.5613 5.35433 33.2314C7.14785 28.9014 9.77666 24.9671 13.0907 21.6532C16.4046 18.3392 20.3389 15.7104 24.6689 13.9168C28.9988 12.1233 33.6396 11.2002 38.3263 11.2002C43.013 11.2002 47.6538 12.1233 51.9838 13.9168C56.3137 15.7104 60.248 18.3392 63.562 21.6532C66.876 24.9671 69.5048 28.9014 71.2983 33.2314C73.0918 37.5613 74.0149 42.2021 74.0149 46.8888V46.8888Z`, `M47.5352 2.30371L37.5352 11.5001L47.5352 20.6966`]
	},
	entity: {
		viewBox: [
			0,
			0,
			77,
			80
		],
		strokeWidth: 3.3333,
		paths: [`M74.0149 38.8888C74.0149 43.5755 73.0918 48.2163 71.2983 52.5463C69.5048 56.8762 66.876 60.8105 63.562 64.1245C60.248 67.4385 56.3137 70.0673 51.9838 71.8608C47.6538 73.6543 43.013 74.5774 38.3263 74.5774C33.6396 74.5774 28.9988 73.6543 24.6689 71.8608C20.3389 70.0673 16.4046 67.4385 13.0907 64.1245C9.77666 60.8105 7.14785 56.8762 5.35433 52.5463C3.56081 48.2163 2.6377 43.5755 2.6377 38.8888C2.6377 34.2021 3.56081 29.5613 5.35433 25.2314C7.14785 20.9014 9.77666 16.9671 13.0907 13.6532C16.4046 10.3392 20.3389 7.71035 24.6689 5.91683C28.9988 4.12331 33.6396 3.2002 38.3263 3.2002C43.013 3.2002 47.6538 4.12331 51.9838 5.91683C56.3137 7.71035 60.248 10.3392 63.562 13.6532C66.876 16.9671 69.5048 20.9014 71.2983 25.2314C73.0918 29.5613 74.0149 34.2021 74.0149 38.8888V38.8888Z`, `M2.69922 75.4727L75.6992 75.5154`]
	}
};
function of(e, t, n) {
	let { viewBox: r, paths: i, strokeWidth: a } = af[t];
	e.open(`svg`, {
		viewBox: r,
		width: 24,
		height: 24,
		fill: `none`,
		color: n
	});
	for (let t of i) e.leaf(`path`, {
		d: H(t),
		stroke: `currentColor`,
		"stroke-width": a
	});
	e.close();
}
function G(e) {
	return {
		class: `zenuml-actor-box`,
		fill: e.paint.actor.fill,
		stroke: e.paint.actor.stroke,
		"stroke-width": e.paint.actor.strokeWidth
	};
}
function sf(e) {
	return {
		fill: e.paint.actor.fill,
		stroke: e.paint.actor.stroke,
		"stroke-width": 1
	};
}
function K(e) {
	return e.p.glyphBand ?? (e.paint.actor.glyphBand > 0 ? e.paint.actor.glyphBand : e.m.glyphClassicHeight);
}
function cf(e) {
	let { w: t, p: n, y: r } = e, i = e.paint.actor.radius;
	t.leaf(`rect`, {
		...G(e),
		x: n.x + .5,
		y: r + .5,
		width: Math.max(0, n.width - 1),
		height: Math.max(0, n.height - 1),
		rx: i,
		ry: i
	});
}
function lf(e, t) {
	return e.path().moveTo(t.left, t.top).arcTo(t.rx, t.ry, 0, !1, !1, t.left, t.bottom).lineTo(t.right, t.bottom).arcTo(t.rx, t.ry, 0, !1, !1, t.right, t.top).close().done();
}
function uf({ w: e, paint: t }) {
	e.open(`g`, {
		fill: `none`,
		stroke: t.actor.text,
		"stroke-width": 1
	}), e.leaf(`ellipse`, {
		cx: 12,
		cy: 4.5,
		rx: 9.75,
		ry: 2.75
	});
	let n = e.path().moveTo(2.25, 4.5).lineTo(2.25, 19.5).arcTo(9.75, 2.75, 0, !1, !1, 21.75, 19.5).lineTo(21.75, 4.5);
	e.leaf(`path`, { d: n.done() });
	for (let t of [9.5, 14.5]) e.leaf(`path`, { d: e.path().moveTo(2.25, t).arcTo(9.75, 2.75, 0, !1, !1, 21.75, t).done() });
	e.close();
}
const df = [`M15.5489 4.19771C15.5489 5.18773 15.1485 6.13721 14.4358 6.83726C13.7231 7.53731 12.7565 7.93058 11.7486 7.93058C10.7407 7.93058 9.77403 7.53731 9.06133 6.83726C8.34863 6.13721 7.94824 5.18773 7.94824 4.19771C7.94824 3.20768 8.34863 2.25822 9.06133 1.55818C9.77403 0.858126 10.7407 0.464844 11.7486 0.464844C12.7565 0.464844 13.7231 0.858126 14.4358 1.55818C15.1485 2.25822 15.5489 3.20768 15.5489 4.19771Z`, `M6.54883 11.2152L17.2025 11.2073M11.7471 8.06641V19.5806V8.06641ZM11.7471 19.4385L6.79789 23.5738L11.7471 19.4385ZM11.7551 19.4385L17.1864 23.3055L11.7551 19.4385Z`];
function ff(e) {
	for (let t of df) e.leaf(`path`, { d: H(t) });
}
const pf = {
	participant: cf,
	cloud: cf,
	collections: function(e) {
		let { w: t, p: n, y: r } = e, i = e.paint.actor.radius, a = Math.max(12, n.height - 5);
		t.open(`g`), t.leaf(`rect`, {
			...G(e),
			x: n.x + 5,
			y: r,
			width: n.width - 5,
			height: a,
			rx: i,
			ry: i
		}), t.leaf(`rect`, {
			...G(e),
			x: n.x,
			y: r + 5,
			width: n.width - 5,
			height: a,
			rx: i,
			ry: i
		}), t.close();
	},
	queue: function(e) {
		let { w: t, p: n, y: r } = e, i = Math.min(10, n.width / 6), a = {
			left: n.x + i,
			right: n.x + n.width - i,
			top: r,
			bottom: r + n.height,
			rx: i,
			ry: n.height / 2
		};
		t.open(`g`, G(e)), t.leaf(`path`, { d: lf(t, a) }), t.leaf(`path`, { d: function(e, t) {
			return e.path().moveTo(t.right, t.top).arcTo(t.rx, t.ry, 0, !1, !1, t.right, t.bottom).done();
		}(t, a) }), t.close();
	},
	database: function(e) {
		let { w: t, p: n, y: r } = e, i = K(e);
		if (i === 24) {
			uf(e);
			return;
		}
		let a = Math.min(44, n.width * .5) / 2, o = Math.min(7, i / 5), s = Math.max(o * 3, i - 4), c = n.centerX - a, l = n.centerX + a, u = r + 2 + o, d = r + 2 + s - o, f = t.path().moveTo(c, u).arcTo(a, o, 0, !1, !1, l, u).arcTo(a, o, 0, !1, !1, c, u).lineTo(c, d).arcTo(a, o, 0, !1, !1, l, d).lineTo(l, u).done();
		t.leaf(`path`, {
			...G(e),
			d: f
		});
	},
	actor: function(e) {
		let { w: t, p: n, y: r } = e, i = K(e);
		if (i === 24) {
			t.open(`g`, {
				fill: `none`,
				stroke: e.paint.actor.text,
				"stroke-width": 1
			}), ff(t), t.close();
			return;
		}
		let a = n.centerX, o = Math.min(8, i * .2), s = r + o + 2, c = s + o, l = c + i * .16, u = c + i * .4, d = r + i - 2, f = o * 1.8, p = o * 1.4;
		t.open(`g`, sf(e)), t.leaf(`circle`, {
			cx: a,
			cy: s,
			r: o
		}), t.leaf(`line`, {
			x1: a,
			y1: c,
			x2: a,
			y2: u
		}), t.leaf(`line`, {
			x1: a - f,
			y1: l,
			x2: a + f,
			y2: l
		}), t.leaf(`line`, {
			x1: a,
			y1: u,
			x2: a - p,
			y2: d
		}), t.leaf(`line`, {
			x1: a,
			y1: u,
			x2: a + p,
			y2: d
		}), t.close();
	},
	boundary: function(e) {
		let { w: t, p: n, y: r } = e, i = K(e);
		if (i === 24) return of(t, `boundary`, e.paint.actor.text);
		let a = Math.min(16, (i - 6) / 2), o = n.centerX + a * .35, s = r + i / 2, c = o - a * 2.1;
		t.open(`g`, sf(e)), t.leaf(`line`, {
			x1: c,
			y1: s - a * .75,
			x2: c,
			y2: s + a * .75
		}), t.leaf(`line`, {
			x1: c,
			y1: s,
			x2: o - a,
			y2: s
		}), t.leaf(`circle`, {
			cx: o,
			cy: s,
			r: a
		}), t.close();
	},
	control: function(e) {
		let { w: t, p: n, y: r } = e, i = K(e);
		if (i === 24) return of(t, `control`, e.paint.actor.text);
		let a = Math.min(16, (i - 8) / 2), o = n.centerX, s = r + i / 2 + 2, c = s - a;
		t.open(`g`, sf(e)), t.leaf(`circle`, {
			cx: o,
			cy: s,
			r: a
		}), t.leaf(`polyline`, {
			points: [
				o + 5,
				c - 5,
				o - 2,
				c,
				o + 5,
				c + 5
			],
			fill: `none`
		}), t.close();
	},
	entity: function(e) {
		let { w: t, p: n, y: r } = e, i = K(e);
		if (i === 24) return of(t, `entity`, e.paint.actor.text);
		let a = Math.min(16, (i - 6) / 2), o = r + i / 2;
		(function(e, t) {
			e.w.open(`g`, sf(e)), t(), e.w.close();
		})(e, () => {
			t.leaf(`circle`, {
				cx: n.centerX,
				cy: o,
				r: a
			}), t.leaf(`line`, {
				x1: n.centerX - a,
				y1: o + a,
				x2: n.centerX + a,
				y2: o + a
			});
		});
	},
	starter: function(e) {
		if (cf(e), !e.p.isImplicitStarter) return;
		let { w: t, p: n, y: r, paint: i } = e, a = n.centerX - 14, o = r + (n.height - 24) / 2;
		t.open(`g`, {
			class: `zenuml-starter`,
			transform: v(a, o),
			fill: `none`,
			stroke: i.starter
		}), ff(t), t.close();
	}
};
function mf(e, t) {
	let { p: n, y: r } = e;
	return {
		x: t === 24 ? n.centerX - (44 + (n.emoji === void 0 ? 0 : 22) + (n.labelWidth ?? n.labelBox.width)) / 2 + 4 : n.x + 4,
		y: r + (n.height - t) / 2 + (n.kind === `boundary` && t === 24 ? 2.75 : 0)
	};
}
function hf(e) {
	if (!e.p.reservedIcon || !e.p.annotator) return;
	let t = e.p.annotator.toLowerCase(), n = K(e), r = rf(e.artwork, t, n, e.warn) ?? e.icon?.(`zenuml:${t}`, n);
	if (!r) return;
	let { x: i, y: a } = mf(e, n);
	e.w.open(`g`, {
		class: `zenuml-participant-icon`,
		transform: v(i, a)
	}), y(e.w, r), e.w.close();
}
function gf(e, t) {
	if (e.p.color === void 0) return e.paint;
	let { actor: n } = e.paint, r = id(e.p.color, e.p.ast, n.fill, e.warn), i = r === n.fill ? void 0 : d(e.p.color);
	if (!i) return {
		...e.paint,
		actor: {
			...n,
			fill: r
		}
	};
	let a = t ? iu(i, t, n.text) : n.text;
	return {
		...e.paint,
		actor: {
			...n,
			fill: r,
			text: a
		}
	};
}
function _f(e, t) {
	let { p: n, y: r } = e;
	if (n.kind === `collections`) {
		let e = Math.max(12, n.height - 5);
		return r + 5 + (e - t) / 2;
	}
	return r + (n.height - t) / 2;
}
function ep(e, t, n) {
	let { w: r, p: i, y: a, paint: o } = e, s = a + i.height / 2 - .25, c = i.labelWidth ?? i.labelBox.width, l = F.has(i.kind) || i.reservedIcon === !0, u = i.emoji === void 0 ? 0 : 22, d = l ? 28 : 0, f = u + c + 8, p = i.centerX + (d - f) / 2, m = u ? p : void 0, h = l || u ? p + u + 4 : i.centerX;
	(function(e, t, n, r) {
		t !== void 0 && n !== void 0 && (e.open(`text`, {
			class: `zenuml-participant-emoji`,
			x: n,
			y: r,
			"dominant-baseline": `central`,
			"font-size": 14
		}), e.text(t), e.close());
	})(r, i.emoji, m, s), function(e, t, n, r) {
		let { w: i, p: a, paint: o } = e;
		t && (i.open(`text`, {
			class: `zenuml-actor-meta`,
			"data-id": a.id,
			x: n,
			y: r - 8,
			"text-anchor": `middle`,
			"dominant-baseline": `central`,
			fill: o.actor.text
		}), i.text(t), i.close());
	}(e, n, l ? h + c / 2 : i.centerX, s), r.open(`text`, {
		class: `zenuml-actor-label`,
		"data-id": i.id,
		fill: o.actor.text,
		x: h,
		y: s + (n ? 8 : 0),
		"text-anchor": m === void 0 && !l ? `middle` : `start`,
		"dominant-baseline": `central`
	}), r.text(t), r.close();
}
function tp(e) {
	let t = e?.lines[0];
	if (!(e?.lines.length !== 1 || t?.length !== 1 || t[0]?.style)) return t[0]?.text;
}
function np(e) {
	var t, n;
	let { w: r, p: i, paint: a, m: o } = e;
	if (i.isImplicitStarter) return;
	let s = i.kind === `collections` ? i.x + (i.width - 5) / 2 : i.centerX + (F.has(i.kind) ? (K(e) + 4) / 2 : 0), c = (t = i, n = [], t.badgeBox && n.push({
		box: t.badgeBox,
		small: !0
	}), t.stereotypeBox && n.push({
		box: t.stereotypeBox,
		small: !0
	}), n.push({
		box: t.labelBox,
		small: !1
	}), n), l = c.reduce((e, t) => e + t.box.height, 0) + (c.length - 1) * o.participantLineGap, u = tp(i.stereotypeBox), d = !i.badgeBox && (!i.stereotypeBox || u !== void 0 && !i.emoji) ? tp(i.labelBox) : void 0;
	if ((i.kind === `starter` || i.kind === `participant` || F.has(i.kind) && K(e) === 24) && d !== void 0) {
		ep(e, d, u);
		return;
	}
	let f = _f(e, l);
	for (let e of c) r.label(e.box, s, f + e.box.height / 2, {
		class: e.small ? `zenuml-actor-meta` : `zenuml-actor-label`,
		"data-id": i.id,
		fill: a.actor.text,
		"font-weight": `normal`
	}), f += e.box.height + o.participantLineGap;
}
function rp(e, t) {
	let { w: n, p: r } = e;
	if (n.open(`g`, {
		class: `zenuml-participant-box zenuml-participant-${t} zenuml-kind-${r.kind}`,
		"data-id": r.id
	}), F.has(r.kind)) {
		cf(e);
		let t = K(e), { x: i, y: a } = mf(e, t);
		n.open(`g`, {
			class: `zenuml-participant-icon`,
			transform: v(i, a)
		}), pf[r.kind]({
			...e,
			y: 0,
			p: {
				...r,
				x: 0,
				centerX: t / 2,
				width: t,
				height: t
			}
		}), n.close();
	} else pf[r.kind](e), hf(e);
	np(e), n.close();
}
function ip(e) {
	let { w: t, layout: n, paint: r, ctx: i } = e, a = r.group;
	if (!a || n.groups.length === 0) return;
	t.open(`g`, { class: `zenuml-groups` });
	let o = i.theme.rgba(`zenumlFrameBkg`);
	for (let e of n.groups) od(t, e, a, i.warn, o);
	t.close();
}
function ap(e) {
	let { w: t, layout: n, paint: r } = e;
	if (n.participants.length !== 0) {
		t.open(`g`, { class: `zenuml-lifelines` });
		for (let i of n.participants) {
			if (i.bottomY <= i.lifelineTopY) continue;
			let n = i.centerX + .5, a = z(e.ink?.(`lifeline`, n, n), r.lifeline);
			t.leaf(`line`, {
				class: `zenuml-lifeline`,
				"data-id": i.id,
				x1: i.centerX + .5,
				y1: i.lifelineTopY,
				x2: i.centerX + .5,
				y2: Math.ceil(i.bottomY),
				stroke: a.color,
				filter: a.filter,
				"stroke-width": 1,
				"stroke-dasharray": r.dash.lifeline,
				"stroke-dashoffset": 5
			});
		}
		t.close();
	}
}
function op(e) {
	let { w: t, layout: n, paint: r } = e;
	if (n.activations.length !== 0) {
		t.open(`g`, {
			class: `zenuml-activations`,
			transform: v(0, 34)
		});
		for (let e of [...n.activations].sort((e, t) => e.rect.y - t.rect.y)) t.leaf(`rect`, {
			class: `zenuml-activation zenuml-activation-${e.depth % 3}`,
			"data-id": e.ast,
			"data-ast": e.ast,
			x: e.rect.x + .5,
			y: e.rect.y + .5 - 34,
			width: Math.max(0, e.rect.width - 1),
			height: Math.max(0, e.rect.height - 1),
			rx: 1.5,
			fill: r.activation.fill,
			stroke: r.activation.stroke,
			"stroke-width": 1
		});
		t.close();
	}
}
function sp(e, t, n) {
	if (!t.refTitle) return;
	let r = ee(t.rect) + ci(t.refContentInset ?? 0);
	e.label(t.refTitle, r, te(t.rect) + 2, {
		class: `zenuml-ref-label`,
		"data-id": t.ast,
		fill: n.message.text
	});
}
function cp(e, t) {
	let { w: n, paint: r } = e;
	n.open(`g`, {
		class: `zenuml-fragment zenuml-fragment-${t.fragment}`,
		"data-id": t.ast,
		"data-ast": t.ast
	}), n.leaf(`rect`, {
		class: `zenuml-fragment-frame`,
		x: t.rect.x + .5,
		y: t.rect.y + .5,
		width: t.rect.width - 1,
		height: t.rect.height - 1,
		rx: 3.5,
		fill: t.refTitle ? r.frame.fill : `none`,
		stroke: r.fragment.border,
		"stroke-width": 1
	}), fd(n, t, r), sp(n, t, r), md(n, t, r);
	for (let e of t.sections) {
		let i = e.ast ?? t.ast;
		n.open(`g`, {
			class: `zenuml-fragment-section`,
			"data-id": i,
			"data-ast": e.ast
		}), hd(n, t, e, r), n.close();
	}
	n.close();
}
function lp(e) {
	let { w: t, layout: n } = e, r = [...n.fragments];
	for (let e of n.refs) e.coreFragment && r.push(e.coreFragment);
	if (r.length !== 0) {
		r.sort((e, t) => e.rect.y - t.rect.y || e.depth - t.depth), t.open(`g`, { class: `zenuml-fragments` });
		for (let t of r) cp(e, t);
		t.close();
	}
}
function up(e) {
	let { w: t, layout: n, paint: r } = e;
	if (n.dividers.length !== 0) {
		t.open(`g`, { class: `zenuml-dividers` });
		for (let e of n.dividers) cd(t, e, r.divider);
		t.close();
	}
}
function dp(e, t, n) {
	let r = t.isolated ? n.fragment.text : void 0;
	if (t.bold || t.italic || t.underline || t.strike || t.attrs || t.isolated || t.dx || r) {
		let n = t.attrs?.[`text-decoration`];
		t.underline ? n = t.strike ? `underline line-through` : `underline` : t.strike && (n = `line-through`), e.open(`tspan`, {
			...t.attrs,
			"font-weight": t.bold ? `bold` : t.attrs?.[`font-weight`],
			"font-style": t.italic ? `italic` : t.attrs?.[`font-style`],
			"text-decoration": n,
			dx: t.dx,
			fill: r
		}), e.text(t.text), e.close();
	} else e.text(t.text);
}
function fp(e) {
	let { w: t, layout: n, paint: r } = e;
	if (n.comments.length !== 0) {
		t.open(`g`, { class: `zenuml-comments` });
		for (let e of n.comments) {
			if (t.open(`g`, {
				class: `zenuml-comment`,
				"data-id": e.ast,
				"data-ast": e.ast
			}), e.baseline !== void 0 && e.lineHeight !== void 0 && !e.labelBox.lines.some((e) => e.some((e) => e.kind === `box`))) {
				let n = e.baseline, i = e.lineHeight;
				e.labelBox.codeBoxes?.forEach((a, o) => {
					for (let s of a) t.leaf(`rect`, {
						class: `zenuml-comment-code`,
						x: e.rect.x + s.x,
						y: n + o * i - 15,
						width: s.width,
						height: i,
						rx: 2,
						fill: r.fragment.fill
					});
				}), t.open(`text`, {
					class: `zenuml-comment-text comment-text`,
					fill: r.comment
				}), e.labelBox.lines.forEach((a, o) => {
					t.open(`tspan`, {
						x: e.rect.x + (e.labelBox.indents[o] ?? 0),
						y: n + o * i
					}), a.length === 0 && t.text(` `);
					for (let e of a) dp(t, e, r);
					t.close();
				}), t.close();
			} else t.label(e.labelBox, ee(e.rect), te(e.rect), {
				class: `zenuml-comment-text`,
				"data-id": e.ast,
				fill: r.comment
			});
			t.close();
		}
		t.close();
	}
}
function pp(e) {
	let { w: t, layout: n, paint: r } = e;
	if (n.messages.length === 0) return;
	let i = [
		[],
		[],
		[],
		[]
	];
	for (let e of n.messages) {
		let t = +!!e.selfLoop;
		e.kind === `create` && (t = 2), e.kind === `return` && (t = 3), i[t].push(e);
	}
	t.open(`g`, { class: `zenuml-messages` });
	for (let n of i) for (let i of n) nd(t, i, r, e.ink);
	t.close();
}
function mp(e, t) {
	let { w: n, layout: r, paint: i, m: a, ctx: o } = e, s = r.participants.filter((e) => e.createdY !== void 0 === t);
	if (s.length === 0) return;
	let c = o.iconPacks?.get(`zenuml`), l = o.iconPacks?.state(`zenuml`) === void 0 ? void 0 : o.icon;
	n.open(`g`, { class: `zenuml-participants` });
	for (let e of s) {
		n.open(`g`, {
			class: `zenuml-participant zenuml-participant-${e.kind}`,
			"data-id": e.id,
			"data-ast": e.isImplicitStarter ? void 0 : e.ast
		});
		let t = {
			w: n,
			p: e,
			paint: i,
			m: a,
			warn: o.warn,
			icon: l,
			artwork: c
		}, s = {
			...t,
			paint: gf(t, o.theme.rgba(`zenumlFrameBkg`))
		};
		rp({
			...s,
			y: e.topY
		}, `top`), r.mirrorActors && !e.isImplicitStarter && rp({
			...s,
			y: e.bottomY
		}, `bottom`), n.close();
	}
	n.close();
}
function hp(e) {
	let { w: t, layout: n, paint: r } = e, { width: i, height: a } = n.bounds;
	t.leaf(`rect`, {
		class: `zenuml-frame-outline`,
		x: 0,
		y: 0,
		width: i,
		height: a,
		rx: 4,
		fill: r.frame.border
	}), t.leaf(`rect`, {
		class: `zenuml-frame-background`,
		x: 1,
		y: 1,
		width: Math.max(0, i - 2),
		height: Math.max(0, a - 2),
		rx: 3,
		fill: r.frame.fill
	});
}
function gp(e) {
	let { w: t, layout: n, paint: r } = e;
	if (!n.title || !r.title) return;
	let { box: i, text: a, y: o, tabRect: s } = n.title;
	s && gl(t, s, {
		class: `zenuml-frame-header-bg`,
		fill: r.frame.fill
	}, {
		class: `zenuml-frame-header`,
		stroke: r.frame.border
	}, 3);
	let c = N(a), [l] = i.lines;
	i.lines.length === 1 && l && l.length === 1 && l[0]?.text === c ? (t.open(`text`, {
		class: `zenuml-title`,
		x: 5,
		y: o,
		fill: r.title,
		"dominant-baseline": `central`
	}), t.text(c), t.close()) : t.label(i, 5 + i.width / 2, o, {
		class: `zenuml-title`,
		fill: r.title
	});
}
function _p(e, t, n, r) {
	let i = ad(n, t), a = {
		w: r,
		model: e,
		layout: t,
		ctx: n,
		paint: i,
		m: hi(n.units, n.config.zenuml, n.theme),
		ink: t.groups.some((e) => e.color !== void 0) ? ou(n.theme, t.groups) : void 0
	};
	ae(r, n, {
		name: `zenuml`,
		viewBox: [
			0,
			0,
			t.bounds.width,
			t.bounds.height
		],
		maxWidth: n.config.zenuml?.useMaxWidth !== !1,
		title: e.accTitle,
		desc: e.accDescr,
		attrs: {
			"font-family": i.fontFamily,
			"font-size": i.fontSize
		}
	}), hp(a), gp(a), r.open(`g`, {
		class: `zenuml-content`,
		transform: v(-t.bounds.x, 0)
	}), ip(a), ap(a), mp(a, !1), op(a), mp(a, !0), pp(a), lp(a), up(a), fp(a), r.close(), r.close();
}
const em = function(e) {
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
}(`zenumlFrameBkg zbg color - zenumlFrameBorder zbo color - zenumlActorBkg zpb color - zenumlActorBorder zpo color - zenumlActorStrokeWidth zpw length - zenumlFontFamily zff font - zenumlSequenceColor zsq color - zenumlCommentColor zct color - zenumlActorTextColor zat color - zenumlLifelineColor zlc color - zenumlMessageColor zmc color - zenumlMessageTextColor zmt color - zenumlActivationBkg zab color - zenumlActivationBorder zar color - zenumlFragmentBkg zfb color - zenumlFragmentBorder zfr color - zenumlFragmentTextColor zft color - zenumlDividerTextColor zdt color - zenumlDividerBkg zdb color - zenumlDividerBorder zdr color - zenumlStarterColor zsc color - zenumlActorRadius zrx length - zenumlGlyphBand zgb length -`), tm = {
	zenumlActorRadius: 3.5,
	zenumlGlyphBand: 24,
	zenumlActorStrokeWidth: 1
}, nm = {
	id: `zenuml`,
	formats: [`svg`, `ascii`],
	layoutKind: `custom`,
	detector: (e) => pl(e),
	parse: (e, t) => {
		let n = t.limits ?? m(t.config);
		return ul(e, {
			preprocessed: t.preprocessed,
			maxEdges: n.maxEdges,
			maxNodes: n.maxNodes,
			maxDepth: n.maxDepth
		});
	},
	labels: mi,
	layout: (e, t) => ac(e, t),
	render: (e, t, n, r) => _p(e, t, n, r),
	configDefaults: hl,
	theme: {
		vars: em,
		rules: { light: {
			zenumlFrameBkg: `background`,
			zenumlFrameBorder: `inline(frameBorder, actorBorder)`,
			zenumlActorBkg: `actorBkg`,
			zenumlActorBorder: `actorBorder`,
			zenumlFontFamily: `fontFamily`,
			zenumlSequenceColor: `inline(linkInkColor)`,
			zenumlCommentColor: `inline(linkInkColor)`,
			zenumlDividerTextColor: `inline(scaleLabelColor)`,
			zenumlActorTextColor: `inline(scaleLabelColor)`,
			zenumlLifelineColor: `actorBorder`,
			zenumlMessageColor: `inline(linkInkColor)`,
			zenumlMessageTextColor: `inline(linkInkColor)`,
			zenumlActivationBkg: `inline(mutedBkg)`,
			zenumlActivationBorder: `inline(mutedBorder)`,
			zenumlFragmentBkg: `actorBkg`,
			zenumlFragmentBorder: `inline(frameBorder, actorBorder)`,
			zenumlFragmentTextColor: `zenumlActorTextColor`,
			zenumlDividerBkg: `clusterBkg`,
			zenumlDividerBorder: `clusterBorder`,
			zenumlStarterColor: `lineColor`
		} },
		families: {
			classic: { tokens: tm },
			redux: { tokens: tm },
			indigo: { fallback: `redux` },
			neo: { tokens: tm }
		}
	}
};
var rm = e({
	IMPLICIT_STARTER: () => rn,
	ZENUML_DUPLICATE_STARTER: () => an,
	ZENUML_INCOMPLETE: () => k,
	ZENUML_INVALID_GROUP_COLOR: () => on,
	ZENUML_INVALID_WIDTH: () => sn,
	ZENUML_PARSE: () => cn,
	ZENUML_PARTICIPANT_KINDS: () => ln,
	ZENUML_UNCLOSED_BLOCK: () => dn,
	ZENUML_UNEXPECTED_CLOSER: () => fn,
	ZenumlTokenKind: () => O,
	detectZenuml: () => pl,
	layoutZenuml: () => ac,
	parseZenuml: () => ul,
	renderZenuml: () => _p,
	zenuml: () => nm,
	zenumlLabels: () => mi,
	zenumlMetrics: () => hi,
	zenumlTokens: () => ml
});
const q = (e) => () => Promise.resolve(me).then((t) => t.ASCII_LOADERS[e]()), im = [
	{
		type: `flowchart-elk`,
		pattern: /^\s*flowchart-elk/,
		id: `flowchart`,
		layout: `elk`,
		load: () => Promise.resolve(pe).then((e) => e.flowchart),
		loadAscii: q(`flowchart`)
	},
	{
		type: `mindmap`,
		pattern: /^\s*mindmap/,
		load: () => Promise.resolve(fe).then((e) => e.mindmap),
		loadAscii: q(`mindmap`)
	},
	{
		type: `architecture`,
		pattern: /^\s*architecture/,
		load: () => Promise.resolve(de).then((e) => e.architecture),
		loadAscii: q(`architecture`)
	},
	{
		type: `agentflow`,
		pattern: /^\s*agentflow(?:-beta)?(?=\s|;|$)/,
		load: () => Promise.resolve(ue).then((e) => e.agentflow),
		loadAscii: q(`agentflow`)
	},
	{
		type: `c4beta`,
		pattern: /^\s*c4-beta(?![\w-])/,
		id: `c4`,
		section: `c4beta`,
		load: () => Promise.resolve(le).then((e) => e.c4),
		loadAscii: q(`c4`)
	},
	{
		type: `c4`,
		pattern: /^\s*C4(Context|Container|Component|Dynamic|Deployment)\b/,
		load: () => Promise.resolve(le).then((e) => e.c4),
		loadAscii: q(`c4`)
	},
	{
		type: `kanban`,
		pattern: /^\s*kanban/,
		load: () => Promise.resolve(ce).then((e) => e.kanban),
		loadAscii: q(`kanban`)
	},
	{
		type: `classDiagram`,
		pattern: /^\s*classDiagram/,
		id: `class`,
		load: () => Promise.resolve(ot).then((e) => e.classDiagram),
		loadAscii: q(`class`)
	},
	{
		type: `er`,
		pattern: /^\s*erDiagram/,
		load: () => Promise.resolve(at).then((e) => e.er),
		loadAscii: q(`er`)
	},
	{
		type: `gantt`,
		pattern: /^\s*gantt/,
		load: () => Promise.resolve(it).then((e) => e.gantt),
		loadAscii: q(`gantt`)
	},
	{
		type: `info`,
		pattern: /^\s*info/,
		load: () => Promise.resolve(rt).then((e) => e.info),
		loadAscii: q(`info`)
	},
	{
		type: `pie`,
		pattern: /^\s*pie/,
		load: () => Promise.resolve(nt).then((e) => e.pie),
		loadAscii: q(`pie`)
	},
	{
		type: `requirement`,
		pattern: /^\s*requirement(Diagram)?/,
		load: () => Promise.resolve(tt).then((e) => e.requirement),
		loadAscii: q(`requirement`)
	},
	{
		type: `sequence`,
		pattern: /^\s*sequenceDiagram/,
		load: () => Promise.resolve(et).then((e) => e.sequence),
		loadAscii: q(`sequence`)
	},
	{
		type: `swimlane`,
		pattern: /^\s*swimlane(?:-beta\b|(?![\w-]))/,
		id: `flowchart`,
		section: `swimlane`,
		layout: `swimlane`,
		load: () => Promise.resolve(pe).then((e) => e.flowchart),
		loadAscii: q(`flowchart`)
	},
	{
		type: `flowchart-v2`,
		pattern: /^\s*(graph|flowchart)/,
		id: `flowchart`,
		load: () => Promise.resolve(pe).then((e) => e.flowchart),
		loadAscii: q(`flowchart`)
	},
	{
		type: `timeline`,
		pattern: /^\s*timeline/,
		load: () => Promise.resolve(_e).then((e) => e.timeline),
		loadAscii: q(`timeline`)
	},
	{
		type: `gitGraph`,
		pattern: /^\s*gitGraph/,
		load: () => Promise.resolve(ge).then((e) => e.gitGraph),
		loadAscii: q(`gitGraph`)
	},
	{
		type: `stateDiagram`,
		pattern: /^\s*stateDiagram/,
		id: `state`,
		load: () => Promise.resolve(he).then((e) => e.state),
		loadAscii: q(`state`)
	},
	{
		type: `journey`,
		pattern: /^\s*journey/,
		load: () => Promise.resolve(en).then((e) => e.journey),
		loadAscii: q(`journey`)
	},
	{
		type: `quadrantChart`,
		pattern: /^\s*quadrantChart/,
		load: () => Promise.resolve(_t).then((e) => e.quadrant),
		loadAscii: q(`quadrantChart`)
	},
	{
		type: `sankey`,
		pattern: /^\s*sankey(-beta)?/,
		load: () => Promise.resolve(gt).then((e) => e.sankey),
		loadAscii: q(`sankey`)
	},
	{
		type: `packet`,
		pattern: /^\s*packet(-beta)?/,
		load: () => Promise.resolve(ht).then((e) => e.packet),
		loadAscii: q(`packet`)
	},
	{
		type: `xychart`,
		pattern: /^\s*xychart(-beta)?/,
		load: () => Promise.resolve(mt).then((e) => e.xychart),
		loadAscii: q(`xychart`)
	},
	{
		type: `block`,
		pattern: /^\s*block(-beta)?/,
		load: () => Promise.resolve(pt).then((e) => e.block),
		loadAscii: q(`block`)
	},
	{
		type: `eventmodeling`,
		pattern: /^\s*eventmodeling/,
		load: () => Promise.resolve(ft).then((e) => e.eventmodeling),
		loadAscii: q(`eventmodeling`)
	},
	{
		type: `treeView`,
		pattern: /^\s*treeView(?:-beta|(?![\w-]))/,
		load: () => Promise.resolve(dt).then((e) => e.treeView),
		loadAscii: q(`treeView`)
	},
	{
		type: `radar`,
		pattern: /^\s*radar(?:-beta|(?![\w-]))/,
		load: () => Promise.resolve(ut).then((e) => e.radar),
		loadAscii: q(`radar`)
	},
	{
		type: `ishikawa`,
		pattern: /^\s*ishikawa(-beta)?\b/i,
		load: () => Promise.resolve(lt).then((e) => e.ishikawa),
		loadAscii: q(`ishikawa`)
	},
	{
		type: `treemap`,
		pattern: /^\s*treemap/,
		load: () => Promise.resolve(fr).then((e) => e.treemap),
		loadAscii: q(`treemap`)
	},
	{
		type: `railroad`,
		pattern: /^\s*railroad(?:-beta|(?![\w-]|%%\{))/i,
		load: () => Promise.resolve(dr).then((e) => e.railroad),
		loadAscii: q(`railroad`)
	},
	{
		type: `railroadEbnf`,
		pattern: /^\s*railroad-ebnf(?:-beta|(?![\w-]))/i,
		id: `railroad`,
		load: () => Promise.resolve(dr).then((e) => e.railroad),
		loadAscii: q(`railroad`)
	},
	{
		type: `railroadAbnf`,
		pattern: /^\s*railroad-abnf(?:-beta|(?![\w-]))/i,
		id: `railroad`,
		load: () => Promise.resolve(dr).then((e) => e.railroad),
		loadAscii: q(`railroad`)
	},
	{
		type: `railroadPeg`,
		pattern: /^\s*railroad-peg(?:-beta|(?![\w-]))/i,
		id: `railroad`,
		load: () => Promise.resolve(dr).then((e) => e.railroad),
		loadAscii: q(`railroad`)
	},
	{
		type: `venn`,
		pattern: /^\s*venn(?:-beta|(?![\w-]))/,
		load: () => Promise.resolve(ur).then((e) => e.venn),
		loadAscii: q(`venn`)
	},
	{
		type: `wardley`,
		pattern: /^\s*wardley(?:-beta|(?![\w-]))/i,
		load: () => Promise.resolve(lr).then((e) => e.wardley),
		loadAscii: q(`wardley`)
	},
	{
		type: `cynefin`,
		pattern: /^\s*cynefin(?:-beta)?(?:[\s:]|$)/,
		load: () => Promise.resolve(cr).then((e) => e.cynefin),
		loadAscii: q(`cynefin`)
	},
	{
		type: `usecase`,
		pattern: /^\s*usecase(?:-beta)?(?:\s|$)/,
		load: () => Promise.resolve(sr).then((e) => e.usecase),
		loadAscii: q(`usecase`)
	},
	{
		type: `json`,
		pattern: /^\s*json(?:-beta)?(?![\w-])/,
		load: () => Promise.resolve(or).then((e) => e.json),
		loadAscii: q(`json`)
	},
	{
		type: `yaml`,
		pattern: /^\s*yaml(?:-beta)?(?![\w-])/,
		id: `json`,
		load: () => Promise.resolve(or).then((e) => e.json),
		loadAscii: q(`json`)
	},
	{
		type: `zenuml`,
		pattern: /^\s*zenuml(?![\w-])/,
		load: () => Promise.resolve(rm).then((e) => e.zenuml),
		loadAscii: q(`zenuml`)
	}
], am = [`svg`], om = [`svg`, `ascii`], sm = im.map((e) => e.load ? {
	id: e.type,
	formats: e.loadAscii ? om : am,
	...e
} : e), cm = (e, t) => new Set([...e.groups.keys()].filter((e) => t.views.get(e)?.parent === void 0));
function lm(e, t) {
	let n = t === `LR` || t === `RL`, r = e.x - e.width / 2, i = e.y - e.height / 2;
	if (n) {
		let t = Math.min(e.width, Math.max(0, 2 * (e.title.x - r)));
		return {
			title: {
				x: r,
				y: i,
				width: t,
				height: e.height
			},
			body: {
				x: r + t,
				y: i,
				width: e.width - t,
				height: e.height
			},
			turned: n
		};
	}
	let a = Math.min(e.height, Math.max(0, 2 * (e.title.y - i)));
	return {
		title: {
			x: r,
			y: i,
			width: e.width,
			height: a
		},
		body: {
			x: r,
			y: i + a,
			width: e.width,
			height: e.height - a
		},
		turned: n
	};
}
const um = (e, t) => {
	let n = e.views.get(t)?.ast;
	return n === void 0 ? [] : [n];
};
function dm(e, t, n, r) {
	let i = (e) => {
		let r = /* @__PURE__ */ new Set();
		for (let i = e; i !== void 0 && !r.has(i);) {
			if (n.has(i)) return i;
			r.add(i), i = t.views.get(i)?.parent;
		}
	}, a = new Set(e.subgraphs.map((e) => e.id));
	for (let n of e.subgraphs) {
		let e = new Set(n.nodes);
		for (let o of new Set(n.listed)) {
			if (o === n.id || e.has(o)) continue;
			let s = i(t.views.get(o)?.parent ?? ``), c = i(n.id);
			s !== void 0 && c !== void 0 && s !== c && r({
				code: `SWIMLANE_SHARED_NODE`,
				message: `Swimlane ${a.has(o) ? `subgraph` : `node`} "${o}" is listed in lanes "${s}" and "${c}"; it is drawn in "${s}" only.`,
				astIds: [...um(t, s), ...um(t, c)]
			});
		}
	}
	for (let e of t.groups) n.has(e.id) || e.parent === void 0 || r({
		code: `SWIMLANE_NESTED_LANE`,
		message: `Swimlane subgraph "${e.id}" is nested in "${e.parent}"; only top-level subgraphs are lanes, so it is drawn as a plain box.`,
		astIds: [e.ast]
	});
}
function fm(e, { w: t, layout: n, ctx: r, paint: i }, a, o, s, c) {
	let l = i.cluster, u = i.slotOf({ order: c }), d = lm(o, n.direction), f = s?.style.shape;
	t.open(`g`, {
		class: `cluster swimlane` + e(s?.classes ?? []),
		"data-id": a,
		"data-ast": s?.ast,
		"data-color-id": u?.id
	});
	let p = (e) => ({
		fill: u?.fill ?? e,
		stroke: u?.stroke ?? i.laneStroke,
		"stroke-width": l.strokeWidth,
		...f
	});
	if (t.outline(`group`, `rect`, {
		class: `swimlane-body`,
		...d.body,
		...p(l.fill)
	}), t.outline(`group`, `rect`, {
		class: `swimlane-title`,
		...d.title,
		...p(l.fill)
	}), s) {
		let { x: e, y: n } = o.title, i = f?.fill;
		t.label(s.label, e, n, {
			class: `cluster-label swimlane-label`,
			transform: d.turned ? h(-90, e, n) : void 0,
			fill: i && r.theme.ink(i) || l.text,
			...s.style.text
		});
	}
	t.close();
}
const pm = (e, t, n, r, i) => {
	let a = cm(r, n);
	return i && dm(t, n, a, i), (r, i) => {
		let { groups: o } = r.layout, s = t.subgraphs.length;
		for (let t of a) {
			let i = n.views.has(t) ? void 0 : o.get(t);
			i && fm(e, r, t, i, void 0, s++);
		}
		for (let t of n.groups) {
			let n = o.get(t.id);
			n && (a.has(t.id) ? fm(e, r, t.id, n, t, t.order) : i(t, n));
		}
	};
};
var mm = e({
	default: () => pm,
	makeLanes: () => pm
});
const { render: hm, prepare: gm, renderSync: _m, preload: eh, parse: th, initialize: nh, run: rh, mount: ih, contentLoaded: ah, detectType: oh, supportsFormat: sh, registerPlugins: ch, registerExternalDiagrams: lh, registerLayoutLoaders: uh, registerIconPacks: dh, setParseErrorHandler: fh, init: ph, getRegisteredDiagramsMetadata: mh } = ne(sm, void 0, { flowchartLanes: () => Promise.resolve(mm) }, `13.0.0`);
function hh(e, t) {
	return typeof t == `bigint` ? t.toString() : t;
}
var gh = class {
	constructor(e) {
		this._getter = e, this._value = void 0;
	}
	get value() {
		let e = this._getter;
		return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
	}
};
function _h(e, t, n) {
	Object.defineProperty(e, t, {
		value: n,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
}
const eg = `captureStackTrace` in Error ? Error.captureStackTrace : (...e) => {};
function tg(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
function ng(e, t, n) {
	let r = new e._zod.constr(t ?? e._zod.def);
	return (!t || n?.parent) && (r._zod.parent = e), r;
}
function rg(e) {
	let t = e;
	if (!t) return {};
	if (typeof t == `string`) return { error: () => t };
	if (t?.message !== void 0) {
		if (t?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
		t.error = t.message;
	}
	return delete t.message, typeof t.error == `string` ? {
		...t,
		error: () => t.error
	} : t;
}
function J(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue !== !0) return !0;
	return !1;
}
function ig(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue === !1) return !0;
	return !1;
}
function Y(e) {
	return typeof e == `string` ? e : e?.message;
}
function ag(e, t, n) {
	var r;
	for (let i = t; i < e.length; i++) (r = e[i]).schema ?? (r.schema = n);
}
function og(e, t, n) {
	var r;
	let i = e.inst?._zod?.traits;
	i?.has(`$ZodType`) && (i.has(`$ZodCheck`) ? (r = e).schema ?? (r.schema = e.inst) : e.schema = e.inst);
	let a = e.schema === e.inst ? void 0 : e.schema?._zod.def?.error, o = e.message ? e.message : Y(e.inst?._zod.def?.error?.(e)) ?? Y(a?.(e)) ?? Y(t?.error?.(e)) ?? Y(n.customError?.(e)) ?? Y(n.localeError?.(e)) ?? `Invalid input`, s = {};
	for (let t of Object.keys(e)) t !== `inst` && t !== `schema` && t !== `continue` && t !== `input` && t !== `__proto__` && (s[t] = e[t]);
	return s.path ??= [], s.message = o, t?.reportInput && (s.input = e.input), s;
}
function sg(e, t) {
	for (let n in t) {
		let r = Object.getOwnPropertyDescriptor(t, n);
		r.get ? Object.defineProperty(e, n, {
			...r,
			enumerable: !1
		}) : cg(e, n, r.value);
	}
}
function X(e, t, n, r = !0) {
	return Object.defineProperty(e, t, {
		configurable: !0,
		writable: !0,
		enumerable: r,
		value: n
	}), n;
}
function cg(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		get() {
			return this == null ? n : X(this, t, n.bind(this));
		},
		set(e) {
			X(this, t, e);
		}
	});
}
let lg, Z = !1;
const ug = {
	configurable: !0,
	get() {
		Z = !0;
	}
};
function dg(e, t, n) {
	let r = Object.getPrototypeOf(e._zod);
	t in r && lg !== e._zod ? lg = void 0 : (lg = e._zod, Object.defineProperty(r, t, {
		configurable: !0,
		get() {
			Object.defineProperty(this, t, ug);
			let e = Z;
			Z = !1;
			try {
				let r = n(this);
				return Z ? delete this[t] : Object.defineProperty(this, t, {
					configurable: !0,
					writable: !0,
					value: r
				}), Z ||= e, r;
			} catch (n) {
				throw delete this[t], Z ||= e, n;
			}
		},
		set(e) {
			Object.defineProperty(this, t, {
				configurable: !0,
				writable: !0,
				value: e
			});
		}
	}));
}
function fg(e, t, n, r) {
	let i = function(e, t) {
		let n = Object.getPrototypeOf(e);
		return t in n ? void 0 : n;
	}(e, t);
	i && Object.defineProperty(i, t, {
		configurable: !0,
		get() {
			let e = {
				configurable: !0,
				writable: !0,
				enumerable: r,
				value: void 0
			};
			return Object.defineProperty(this, t, e), e.value = n(this), Object.defineProperty(this, t, e), e.value;
		},
		set(e) {
			Object.defineProperty(this, t, {
				configurable: !0,
				writable: !0,
				enumerable: r,
				value: e
			});
		}
	});
}
var pg;
const mg = {
	value: void 0,
	enumerable: !1
};
let hg = `captureStackTrace` in Error ? Error : null;
function gg(e) {
	let t = hg;
	if (t) {
		let n = t.stackTraceLimit;
		if (typeof n == `number`) {
			try {
				t.stackTraceLimit = 0;
			} catch {
				return hg = null, new e();
			}
			try {
				return new e();
			} finally {
				t.stackTraceLimit = n;
			}
		}
	}
	return new e();
}
function Q(e, t, n, r) {
	function i(e) {
		this.def = e, this.constr = u, this.traits = /* @__PURE__ */ new Set();
	}
	i.prototype = {};
	let a = n, o = a && /* @__PURE__ */ new WeakSet();
	function s(n, r) {
		if (!n._zod) {
			mg.value = new i(r);
			try {
				Object.defineProperty(n, "_zod", mg);
			} finally {
				mg.value = void 0;
			}
		} else if (n._zod.traits.has(e)) return;
		if (n._zod.traits.add(e), t(n, r), o) {
			let e = Object.getPrototypeOf(n), t = n._zod.constr.prototype, r = e;
			for (; r && r !== t;) r = Object.getPrototypeOf(r);
			let i = r ?? e;
			o.has(i) || (o.add(i), sg(i, a));
		}
		let s = u.prototype;
		for (let e in s) Object.prototype.hasOwnProperty.call(s, e) && (e in n || (n[e] = s[e].bind(n)));
	}
	let c = r?.Parent ?? Object;
	class l extends c {}
	Object.defineProperty(l, "name", { value: e });
	function u(e) {
		let t = r?.Parent ? gg(l) : this;
		s(t, e);
		let n = t._zod.deferred;
		if (n) {
			for (let e of n) e();
			t._zod.deferred = void 0;
		}
		let i = globalThis.__zod_globalConfig?.postProcessor;
		return i && i(t), t;
	}
	return Object.defineProperty(u, "init", { value: s }), Object.defineProperty(u, Symbol.hasInstance, { value: (t) => r?.Parent && t instanceof r.Parent ? !0 : t?._zod?.traits?.has(e) }), Object.defineProperty(u, "name", { value: e }), u;
}
var $ = class extends Error {
	constructor() {
		super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
	}
};
(pg = globalThis).__zod_globalConfig ?? (pg.__zod_globalConfig = {});
const _g = globalThis.__zod_globalConfig;
function e_(e) {
	return e && Object.assign(_g, e), _g;
}
const t_ = {
	get: function() {
		let e = this._zod;
		return e.message ??= JSON.stringify(e.def, hh, 2), e.message;
	},
	set: function(e) {
		this._zod.message = e;
	},
	enumerable: !0,
	configurable: !0
}, n_ = {
	value: void 0,
	enumerable: !1
}, r_ = new WeakSet([Object.prototype, Error.prototype]), i_ = Q(`$ZodError`, (e, t) => {
	e.name = `$ZodError`, n_.value = t, Object.defineProperty(e, "issues", n_), n_.value = void 0, Object.defineProperty(e, "message", t_);
	let n = Object.getPrototypeOf(e);
	r_.has(n) || (r_.add(n), Object.defineProperty(n, "toString", {
		configurable: !0,
		enumerable: !1,
		get() {
			let e = () => this.message;
			return Object.defineProperty(this, "toString", {
				value: e,
				configurable: !0,
				writable: !0
			}), e;
		},
		set(e) {
			Object.defineProperty(this, "toString", {
				value: e,
				configurable: !0,
				writable: !0
			});
		}
	}));
}, void 0, { Parent: Error }), a_ = ((e) => {
	let t = (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !1
		} : { async: !1 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise) throw new $();
		if (s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => og(e, o, e_())));
			throw eg(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
})(i_), o_ = ((e) => {
	let t = async (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !0
		} : { async: !0 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise && (s = await s), s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => og(e, o, e_())));
			throw eg(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
})(i_), s_ = ((e) => (t, n, r) => {
	let i = r ? {
		...r,
		async: !1
	} : { async: !1 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	if (a instanceof Promise) throw new $();
	return a.issues.length ? c_(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
})(i_);
function c_(e, t, n) {
	let r;
	return {
		success: !1,
		get error() {
			return r || (r = new e(t.map((e) => og(e, n, e_()))), n = t = void 0), r;
		},
		set error(e) {
			r = e, n = t = void 0;
		}
	};
}
const l_ = ((e) => async (t, n, r) => {
	let i = r ? {
		...r,
		async: !0
	} : { async: !0 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	return a instanceof Promise && (a = await a), a.issues.length ? c_(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
})(i_), u_ = /^[\s\S]{0,}$/, d_ = /^(?:true|false)$/i, f_ = {
	major: 4,
	minor: 6,
	patch: 7
}, p_ = Q(`$ZodType`, (e, t) => {
	var n;
	e ??= {}, e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = f_;
	let r = e._zod.def.checks, i = e._zod.traits.has(`$ZodCheck`) ? [e, ...r ?? []] : r?.length ? [...r] : [];
	for (let t of i) for (let n of t._zod.onattach) n(e);
	if (i.length === 0) (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
		e._zod.run = e._zod.parse;
	});
	else {
		let t = (t, n, r) => {
			if (t.memo) return t;
			let i = J(t), a;
			for (let o of n) {
				if (o._zod.def.when) {
					if (ig(t) || !o._zod.def.when(t)) continue;
				} else if (i) continue;
				let n = t.issues.length, s = o._zod.check(t);
				if (s instanceof Promise && r?.async === !1) throw new $();
				if (a || s instanceof Promise) a = (a ?? Promise.resolve()).then(async () => {
					await s, t.issues.length !== n && (ag(t.issues, n, e), i ||= J(t, n));
				});
				else {
					if (t.issues.length === n) continue;
					ag(t.issues, n, e), i ||= J(t, n);
				}
			}
			return a ? a.then(() => t) : t;
		}, n = (n, r, a) => {
			if (J(n)) return n.aborted = !0, n;
			let o = t(r, i, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new $();
				return o.then((t) => e._zod.parse(t, a));
			}
			return e._zod.parse(o, a);
		};
		e._zod.run = (r, a) => {
			if (a.skipChecks) return e._zod.parse(r, a);
			if (a.direction === `backward`) {
				let t = e._zod.parse({
					value: r.value,
					issues: []
				}, {
					...a,
					skipChecks: !0
				});
				return t instanceof Promise ? t.then((e) => n(e, r, a)) : n(t, r, a);
			}
			let o = e._zod.parse(r, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new $();
				return o.then((e) => t(e, i, a));
			}
			return t(o, i, a);
		};
	}
}, {
	get "~standard"() {
		return function(e, t, n) {
			return X(e, t, n, !1);
		}(this, `~standard`, g_(this));
	},
	set "~standard"(e) {
		X(this, `~standard`, e);
	}
}), m_ = (e, t) => e.issues.length ? { issues: e.issues.map((e) => og(e, t, e_())) } : { value: e.value };
async function h_(e, t) {
	let n = { async: !0 };
	return m_(await e._zod.run({
		value: t,
		issues: []
	}, n), n);
}
function g_(e) {
	return {
		validate: (t) => {
			let n = { async: !1 };
			try {
				let r = e._zod.run({
					value: t,
					issues: []
				}, n);
				if (!(r instanceof Promise)) return m_(r, n);
			} catch {}
			return h_(e, t);
		},
		vendor: `zod`,
		version: 1
	};
}
const __ = Q(`$ZodString`, (e, t) => {
	p_.init(e, t), e._zod.pattern = t.pattern ?? u_, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = String(n.value);
		} catch {}
		return typeof n.value == `string` || n.issues.push({
			expected: `string`,
			code: `invalid_type`,
			input: n.value,
			inst: e
		}), n;
	};
}), e1 = Q(`$ZodBoolean`, (e, t) => {
	p_.init(e, t), e._zod.pattern = d_, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = !!n.value;
		} catch {}
		let i = n.value;
		return typeof i == `boolean` || n.issues.push({
			expected: `boolean`,
			code: `invalid_type`,
			input: i,
			inst: e
		}), n;
	};
});
function t1(e, t, n, r, i, a) {
	let o = n in r, s = a === `optional`;
	if (o || !s || i !== `optional`) {
		if (e.issues.length) {
			if (i !== void 0 && s && !o) return;
			t.issues.push(...function(e, t) {
				return t.map((t) => {
					var n;
					return (n = t).path ?? (n.path = []), t.path.unshift(e), t;
				});
			}(n, e.issues));
		}
		!o && i === void 0 ? e.issues.length || t.issues.push({
			code: `invalid_type`,
			expected: `nonoptional`,
			input: void 0,
			path: [n]
		}) : e.value === void 0 ? (o || i === `defaulted` && !s) && (t.value[n] = void 0) : t.value[n] = e.value;
	}
}
const n1 = [];
function r1(e) {
	let t = Object.keys(e.shape), n = Object.getOwnPropertySymbols(e.shape), r = n.length ? n : n1, i = r.length ? [...t, ...r] : t;
	for (let t of i) if (!e.shape?.[t]?._zod?.traits?.has(`$ZodType`)) throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);
	let a = function(e) {
		return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === `optional`);
	}(e.shape);
	return {
		...e,
		allKeys: i,
		symbolKeys: r,
		keySet: new Set(t),
		numKeys: t.length,
		optionalKeys: new Set(a)
	};
}
function i1(e, t, n, r, i, a, o) {
	let s = [], c = i.keySet, l = i.catchall._zod, u = l.def.type, d = l.optin, f = l.optout, p = 0;
	for (let i in t) {
		if (o && n.issues.length !== p) {
			if (J(n, p)) break;
			p = n.issues.length;
		}
		if (c.has(i)) continue;
		if (i === `__proto__`) {
			u === `never` && s.push(i);
			continue;
		}
		if (u === `never`) {
			s.push(i);
			continue;
		}
		let a = l.run({
			value: t[i],
			issues: []
		}, r);
		a instanceof Promise ? e.push(a.then((e) => t1(e, n, i, t, d, f))) : t1(a, n, i, t, d, f);
	}
	return s.length && n.issues.push({
		code: `unrecognized_keys`,
		keys: s,
		input: t,
		inst: a,
		continue: !0
	}), e.length ? Promise.all(e).then(() => n) : n;
}
const a1 = Q(`$ZodObject`, (e, t) => {
	p_.init(e, t);
	let n = Object.getOwnPropertyDescriptor(t, `shape`), r = n?.get ? n.get.raw : t.shape ?? {};
	if (r) {
		let e = () => {
			let n = { ...r };
			return Object.defineProperty(t, "shape", { value: n }), e.raw = n, n;
		};
		e.raw = r, Object.defineProperty(t, "shape", { get: e });
	}
	let i = function(e) {
		return new gh(e);
	}(() => r1(t));
	dg(e, `propValues`, (e) => {
		let t = e.def.shape, n = {};
		for (let e in t) {
			let r = t[e]._zod;
			if (r.values) {
				Object.prototype.hasOwnProperty.call(n, e) || _h(n, e, /* @__PURE__ */ new Set());
				for (let t of r.values) n[e].add(t);
				r.optin !== void 0 && n[e].add(void 0);
			}
		}
		return n;
	});
	let a = tg, o = t.catchall, s, c = _g.memoizer;
	c?.attach(e), e._zod.parse = (t, n) => {
		s ??= i.value;
		let r = t.value;
		if (!a(r)) return t.issues.push({
			expected: `object`,
			code: `invalid_type`,
			input: r,
			inst: e
		}), t;
		t.value = c ? c.alloc(e, t, {}, n) : {};
		let l = [], u = s.shape, d = n?.abortEarly, f = t.issues.length;
		for (let e of s.allKeys) {
			if (d && t.issues.length !== f) {
				if (J(t, f)) break;
				f = t.issues.length;
			}
			if (e === `__proto__`) continue;
			let i = u[e], a = i._zod.optin, o = i._zod.optout, s = i._zod.run({
				value: r[e],
				issues: []
			}, n);
			s instanceof Promise ? l.push(s.then((n) => t1(n, t, e, r, a, o))) : t1(s, t, e, r, a, o);
		}
		return o ? i1(l, r, t, n, i.value, e, d === !0) : l.length ? Promise.all(l).then(() => t) : t;
	};
});
function o1(e, t) {
	return e.value = t.issues.length ? void 0 : t.value, e;
}
const s1 = Q(`$ZodOptional`, (e, t) => {
	p_.init(e, t), dg(e, `optin`, (e) => e.def.innerType._zod.optin === `defaulted` ? `defaulted` : `optional`), e._zod.optout = `optional`, dg(e, `values`, (e) => {
		let t = e.def.innerType._zod.values;
		return t ? /* @__PURE__ */ new Set([...t, void 0]) : void 0;
	}), dg(e, `pattern`, (e) => {
		let t = e.def.innerType._zod.pattern;
		return t ? RegExp(`^(${function(e) {
			let t = +!!e.startsWith(`^`), n = e.endsWith(`$`) ? e.length - 1 : e.length;
			return e.slice(t, n);
		}(t.source)})?$`) : void 0;
	}), e._zod.parse = (e, n) => {
		if (e.value === void 0) {
			if (t.innerType._zod.optin !== `defaulted`) return e;
			let r = t.innerType._zod.run({
				value: e.value,
				issues: []
			}, n);
			return r instanceof Promise ? r.then((t) => o1(e, t)) : o1(e, r);
		}
		return t.innerType._zod.run(e, n);
	};
});
function c1(e, t) {
	var n;
	return new e((n = {
		type: `string`,
		...rg(t)
	}, n.checks &&= [...n.checks], n));
}
function l1(e, t) {
	return new e({
		type: `boolean`,
		...rg(t)
	});
}
export { e1 as $ZodBoolean, a1 as $ZodObject, s1 as $ZodOptional, __ as $ZodString, p_ as $ZodType, Q as $constructor, l1 as _boolean, c1 as _string, ng as clone, oh as detectType, nh as initialize, fg as installLazyProp, rg as normalizeParams, X as own, a_ as parse, th as parse$1, o_ as parseAsync, hm as render, s_ as safeParse, l_ as safeParseAsync, sh as supportsFormat };
