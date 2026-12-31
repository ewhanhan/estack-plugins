import { atom, read as read$1, update } from "claude-code";
// src/pane-keys.ts
/** The id of the pane. */
const PANE = "call-timeline";
/** The key of the filter above the calls. */
const FILTER = "filter";
/**
* The key of a call's button, which is another one while the call is expanded.
* Claude Code moves the focus to a key once it is drawn, so a key that is new makes
* it wait for the new list.
*/
const callKey = (id, isExpanded) => `${isExpanded ? "expanded" : "call"}-${id}`;
/** The key of the button that opens another conversation. Only one call has it. */
const CONVERSATION = "conversation";
/** The key of all that the list has for a call. It changes for the same reason. */
const entryKey = (id, isExpanded) => `${isExpanded ? "expanded-entry" : "entry"}-${id}`;
// src/batch.ts
const applyAll = (changes, value) => {
	let changed = value;
	for (const change of changes) changed = change(changed);
	return changed;
};
/**
* Makes a function that changes a value which many hooks change at the same time. The
* changes that come while a write is under way are made together, in the next write.
* Like `update`, that function resolves to the value once it has the change.
*
* With `update` alone, a hook whose write comes second tries again. The more hooks
* write, the more often they all try, until `update` gives up and throws.
*/
const createBatch = () => {
	let waiting = [];
	let next = null;
	let current = Promise.resolve();
	const writeWaiting = async (write) => {
		await Promise.allSettled([current]);
		const changes = waiting;
		waiting = [];
		next = null;
		const written = write((value) => applyAll(changes, value));
		current = written;
		return await written;
	};
	return async (change, write) => {
		waiting.push(change);
		next ??= writeWaiting(write);
		return await next;
	};
};
// src/calls.ts
const MAX_CALLS = 200;
const MAX_SAVED_LENGTH = 9e4;
const isActive = ({ phase }) => phase.kind === "running" || phase.kind === "waiting";
const hasFailed = ({ phase }) => phase.kind === "failed" || phase.kind === "denied";
/** To add a filter, add it to the `Filter` type and here. The order is shown. */
const FILTERS = {
	all: {
		label: "All",
		none: "No tool calls yet.",
		test: () => true
	},
	active: {
		label: "Running",
		none: "Nothing is running.",
		test: isActive
	},
	failed: {
		label: "Failed",
		none: "Nothing has failed.",
		test: hasFailed
	}
};
const isFilter = (value) => Object.hasOwn(FILTERS, value);
const keepNewest = (calls) => {
	let size = 0;
	const newestTooMany = calls.findLastIndex((call) => {
		size += JSON.stringify(call).length + 1;
		return size > MAX_SAVED_LENGTH;
	});
	return calls.slice(Math.max(newestTooMany + 1, calls.length - MAX_CALLS));
};
/**
* Adds a call. One that Claude Code raises a second time isn't listed twice. The
* oldest calls go when there are more than 200, or more than Claude Code saves:
* 100,000 characters.
*/
const addCall = (calls, call) => keepNewest([...calls.filter(({ id }) => id !== call.id), call]);
const changePhase = (calls, id, change) => calls.map((call) => call.id === id ? {
	...call,
	phase: change(call.phase)
} : call);
/**
* Ends the calls that nothing follows anymore. A call is followed while a hook waits for
* its result. After a resume no hook does. After a reload it still does, in the old copy
* of the mod.
*/
const stopOrphans = (calls, isFollowed) => calls.map((call) => isActive(call) && !isFollowed(call.id) ? {
	...call,
	phase: {
		kind: "stopped",
		ms: null,
		note: "",
		problem: ""
	}
} : call);
/**
* Whether someone else made the call than the one before it. The first call counts as
* following one of Claude's own.
*/
const changesCaller = (call, before) => (call.agent?.id ?? null) !== (before?.agent?.id ?? null);
/** How long a call has run so far, or ran. The wait before it doesn't count. */
const measure = ({ phase }, now) => {
	if (phase.kind === "waiting") return 0;
	return phase.ms ?? (phase.kind === "running" ? now - phase.since : 0);
};
// src/flights.ts
/** Finds the flight of a call. Null when the mod doesn't wait for that call. */
const findFlight = (flights, id) => flights.find((flight) => flight.id === id) ?? null;
/** Adds a call that the mod waits for from now on. */
const addFlight = (flights, call) => [...flights, {
	...call,
	earlierFiles: null,
	isRunningCommand: false
}];
/** Removes a call that is over. */
const endFlight = (flights, id) => flights.filter((flight) => flight.id !== id);
/**
* Removes the calls that Claude, or a subagent, still has when its turn ends. The hook
* that waited for such a call was cut off, by turning the mod off for example.
*/
const endTurn = (flights, agentId) => flights.filter((flight) => flight.agentId !== agentId);
/**
* Starts a command, with the output files that are there already. When commands run at
* the same time, a new file could be from any of them, so none of them keeps its list.
*/
const startCommand = (flights, id, files) => {
	const earlierFiles = !flights.some(({ isRunningCommand }) => isRunningCommand) ? files : null;
	return flights.map((flight) => flight.id === id ? {
		...flight,
		earlierFiles,
		isRunningCommand: true
	} : {
		...flight,
		earlierFiles: null
	});
};
// src/state.ts
/** Names the calls that the mod waits for, for a hook on a change to them. */
const FLIGHTS = {
	key: "flights",
	plugin: "call-timeline"
};
/** What the session keeps. `plugin/types/index.d.ts` says what each one is. */
const calls = atom({
	key: "calls",
	plugin: "call-timeline"
}, [], { shape: "calls-3" });
const batchOfCalls = createBatch();
/** Changes the list of calls, and saves it with the conversation. */
const changeCalls = async ($, change) => await batchOfCalls(change, async (all) => await update($, calls, all, { lasts: "transcript" }));
const flights = atom({
	key: "flights",
	plugin: "call-timeline"
}, []);
const batchOfFlights = createBatch();
/** Changes which calls the mod waits for. */
const changeFlights = async ($, change) => await batchOfFlights(change, async (all) => await update($, flights, all));
const filter = atom({
	key: "filter",
	plugin: "call-timeline"
}, "all");
const isDismissed = atom({
	key: "isDismissed",
	plugin: "call-timeline"
}, false);
const openedId = atom({
	key: "openedId",
	plugin: "call-timeline"
}, null);
/**
* Reads the list: all calls, and those that the filter shows. What draws them and what
* goes to the newest both read them here, because they have to agree on which one that
* is.
*/
const readCalls = async ($) => {
	const running = await read$1($, flights);
	const recorded = await read$1($, calls);
	const { test } = FILTERS[await read$1($, filter)];
	const all = stopOrphans(recorded, (id) => findFlight(running, id) !== null);
	return {
		all,
		shown: all.filter(test)
	};
};
// src/follow.ts
const MOVES_INSTEAD_OF_SCROLLS = /* @__PURE__ */ new Map([["pane:scrollDown", "abovePrompt:next"], ["pane:scrollUp", "abovePrompt:previous"]]);
/** Moves the pane, or the conversation. Tells whether that was possible. */
const hasMoved = async (move) => {
	try {
		const { deny } = await move;
		return deny === void 0;
	} catch {
		return false;
	}
};
const scrollToEnd = async ($) => {
	await hasMoved($.ui.scroll({
		in: PANE,
		to: "end"
	}));
};
const findNewest = async ($) => {
	const { shown } = await readCalls($);
	const id = shown.at(-1)?.id ?? null;
	return {
		id,
		isExpanded: id === await read$1($, openedId)
	};
};
/** Goes to the newest call, and stays at the newest from then on. */
const goToEnd = async ($, place) => {
	place.isAtEnd = true;
	await scrollToEnd($);
};
/** Shows other calls, from the newest of them on. */
const chooseFilter = async ($, place, chosen) => {
	await update($, filter, () => chosen);
	await goToEnd($, place);
};
/**
* Expands a call, or collapses it. Then it goes to that call, and puts the focus on it
* again. Claude Code keeps the focus at its place in the list, and that changes when an
* expanded call above it collapses.
*/
const toggleCall = async ($, place, id) => {
	const isExpanded = await update($, openedId, (current) => current === id ? null : id) === id;
	if (isExpanded) await hasMoved($.ui.scroll({
		in: PANE,
		to: { key: entryKey(id, isExpanded) }
	}));
	else if (place.isAtEnd) await scrollToEnd($);
	await hasMoved($.ui.focus({
		key: callKey(id, isExpanded),
		requestId: PANE
	}));
};
/**
* Keeps the pane at the newest call until the person expands a call, scrolls away or
* goes to an older one, and does so again when they are back at the newest. The up
* and down keys go from call to call, also when there are more than fit, where Claude
* Code would scroll. Where the pane can't be moved, the rest still works.
*
* Claude Code puts the focus on the newest call when the pane opens, after it was
* scrolled to the end. That stops it from following, so each move of the focus to
* the newest call makes it follow again. The filter is no place in the list, so a move
* there changes nothing.
*/
const followNewest = (on, place) => {
	on("ui.scroll", { requestId: PANE }, async ($, e, next) => {
		const scrolled = await next(e);
		if (e.origin.kind === "person") {
			place.isAtEnd = e.offset + e.bodyRows >= e.contentRows;
			if (place.isAtEnd) await scrollToEnd($);
		}
		return scrolled;
	});
	on("ui.focus", { requestId: PANE }, async ($, e, next) => {
		const moved = await next(e);
		if (e.element !== void 0 && e.element !== "filter") {
			const { id, isExpanded } = await findNewest($);
			place.isAtEnd = id !== null && e.element === callKey(id, isExpanded);
			await hasMoved($.ui.scroll({
				in: PANE,
				to: { key: e.element }
			}));
			if (place.isAtEnd && !isExpanded) await scrollToEnd($);
		}
		return moved;
	});
	on("ui.key", {
		component: "Pane",
		requestId: PANE
	}, async (_$, e, next) => {
		const action = MOVES_INSTEAD_OF_SCROLLS.get(e.action ?? "");
		return await next(action === void 0 ? e : {
			...e,
			action
		});
	});
};
// src/layout.ts
/**
* The ways to list the calls, by the names that `/config` and `/timeline` take. To add
* one, add it here and in `plugin.json`, in `terminal-pane.tsx` the component that shows
* a call in it in a terminal, and in `app-call.tsx` how it looks in the apps.
*/
const LAYOUTS = ["cards", "rows"];
const MIN_CARDS = 2;
/** Finds the layout with that name, or gives null when there is none. */
const findLayout = (name) => LAYOUTS.find((layout) => layout === name) ?? null;
/**
* Gives the layout for a list of that height. Where not even two cards fit, it is
* rows, because one card at a time is no list.
*/
const fitLayout = (chosen, { cardRows, listRows }) => listRows < MIN_CARDS * cardRows ? "rows" : chosen;
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/util.js
function getEnumValues(entries) {
	const numericValues = Object.values(entries).filter((v) => typeof v === "number");
	return Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
}
function joinValues(array, separator = "|") {
	return array.map((val) => stringifyPrimitive(val)).join(separator);
}
function jsonStringifyReplacer(_, value) {
	if (typeof value === "bigint") return value.toString();
	return value;
}
var Cached = class {
	constructor(getter) {
		this._getter = getter;
		this._value = void 0;
	}
	get value() {
		const getter = this._getter;
		if (getter !== void 0) {
			this._value = getter();
			this._getter = void 0;
		}
		return this._value;
	}
};
function cached(getter) {
	return new Cached(getter);
}
function nullish(input) {
	return input === null || input === void 0;
}
function cleanRegex(source) {
	const start = source.startsWith("^") ? 1 : 0;
	const end = source.endsWith("$") ? source.length - 1 : source.length;
	return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
	const ratio = val / step;
	const roundedRatio = Math.round(ratio);
	const tolerance = 4 * Number.EPSILON * Math.max(Math.abs(ratio), 1);
	if (Math.abs(ratio - roundedRatio) < tolerance) return 0;
	return ratio - roundedRatio;
}
const EVALUATING = /* @__PURE__*/ Symbol("evaluating");
function defineLazy(object, key, getter) {
	let value = void 0;
	Object.defineProperty(object, key, {
		get() {
			if (value === EVALUATING) return;
			if (value === void 0) {
				value = EVALUATING;
				value = getter();
			}
			return value;
		},
		set(v) {
			Object.defineProperty(object, key, { value: v });
		},
		configurable: true
	});
}
function assignProp(target, prop, value) {
	Object.defineProperty(target, prop, {
		value,
		writable: true,
		enumerable: true,
		configurable: true
	});
}
/**
* Whichever object a def's `shape` currently answers from: the one the caller passed until the first read, the frozen copy after it.
*
* Its keys and descriptors read without invoking anything, which is what lets a discriminated union check its discriminator, and the cycle walk read a shape, without resolving a getter that references the schema being constructed. A def that answers `shape` from an accessor of its own has none.
*/
function rawShape(def) {
	const desc = Object.getOwnPropertyDescriptor(def, "shape");
	return desc?.get ? desc.get.raw : desc?.value;
}
function sourceShape(schema) {
	return rawShape(schema._zod.def) ?? schema._zod.def.shape;
}
function deferProp(target, key, getter) {
	Object.defineProperty(target, key, {
		get() {
			const value = getter();
			assignProp(this, key, value);
			return value;
		},
		enumerable: true,
		configurable: true
	});
}
function putProp(target, key, value) {
	if (key in target) assignProp(target, key, value);
	else target[key] = value;
}
/**
* Copies `keys` of `source`'s shape onto `target`, each value passed through `wrap`.
*
* A key the source has resolved is copied through now, so the derived shape states it outright and nothing has to resolve it to learn what it holds. A key the source still defers stays deferred, and reads back through the source's own `shape`, so it resolves once and both shapes get that one schema.
*/
function mirrorShape(target, source, keys, wrap) {
	const raw = sourceShape(source);
	for (const key of keys) {
		const desc = Object.getOwnPropertyDescriptor(raw, key);
		if (!desc.enumerable) continue;
		if (desc.get) deferProp(target, key, () => {
			const value = source._zod.def.shape[key];
			return wrap ? wrap(value, key) : value;
		});
		else putProp(target, key, wrap ? wrap(desc.value, key) : desc.value);
	}
}
function mirrorProps(target, source) {
	for (const key of Reflect.ownKeys(source)) {
		const desc = Object.getOwnPropertyDescriptor(source, key);
		if (!desc.enumerable) continue;
		if (desc.get) deferProp(target, key, () => source[key]);
		else putProp(target, key, desc.value);
	}
}
function mergeDefs(...defs) {
	const mergedDescriptors = {};
	for (const def of defs) {
		const descriptors = Object.getOwnPropertyDescriptors(def);
		Object.assign(mergedDescriptors, descriptors);
	}
	return Object.defineProperties({}, mergedDescriptors);
}
function esc(str) {
	return JSON.stringify(str);
}
function slugify(input) {
	return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
const captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
function isObject(data) {
	return typeof data === "object" && data !== null && !Array.isArray(data);
}
const allowsEval = /* @__PURE__*/ cached(() => {
	if (globalConfig.jitless) return false;
	if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) return false;
	try {
		new Function("");
		return true;
	} catch (_) {
		return false;
	}
});
function isPlainObject(o) {
	if (isObject(o) === false) return false;
	const ctor = o.constructor;
	if (ctor === void 0) return true;
	if (typeof ctor !== "function") return true;
	const prot = ctor.prototype;
	if (isObject(prot) === false) return false;
	if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) return false;
	return true;
}
function shallowClone(o) {
	if (isPlainObject(o)) return { ...o };
	if (Array.isArray(o)) return [...o];
	if (o instanceof Map) return new Map(o);
	if (o instanceof Set) return new Set(o);
	return o;
}
const propertyKeyTypes = /* @__PURE__*/ new Set([
	"string",
	"number",
	"symbol"
]);
function escapeRegex(str) {
	return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
	const cl = new inst._zod.constr(def ?? inst._zod.def);
	if (!def || params?.parent) cl._zod.parent = inst;
	return cl;
}
function normalizeParams(_params) {
	const params = _params;
	if (!params) return {};
	if (typeof params === "string") return { error: () => params };
	if (params?.message !== void 0) {
		if (params?.error !== void 0) throw new Error("Cannot specify both `message` and `error` params");
		params.error = params.message;
	}
	delete params.message;
	if (typeof params.error === "string") return {
		...params,
		error: () => params.error
	};
	return params;
}
function stringifyPrimitive(value) {
	if (typeof value === "bigint") return value.toString() + "n";
	if (typeof value === "string") return `"${value}"`;
	return `${value}`;
}
function optionalKeys(shape) {
	return Object.keys(shape).filter((k) => {
		return shape[k]._zod.optin !== void 0 && shape[k]._zod.optout === "optional";
	});
}
const NUMBER_FORMAT_RANGES = /*@__PURE__*/ (() => ({
	safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
	int32: [-0x80000000, 0x7fffffff],
	uint32: [0, 0xffffffff],
	float32: [-34028234663852886e22, 34028234663852886e22],
	float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}))();
const BIGINT_FORMAT_RANGES = {
	int64: [/* @__PURE__*/ BigInt("-9223372036854775808"), /* @__PURE__*/ BigInt("9223372036854775807")],
	uint64: [/* @__PURE__*/ BigInt(0), /* @__PURE__*/ BigInt("18446744073709551615")]
};
function pick(schema, mask) {
	const currDef = schema._zod.def;
	const checks = currDef.checks;
	if (checks && checks.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
	const newShape = {};
	mirrorShape(newShape, schema, maskedKeys(schema, mask));
	return clone(schema, mergeDefs(currDef, {
		shape: newShape,
		checks: []
	}));
}
function maskedKeys(schema, mask) {
	const raw = sourceShape(schema);
	const keys = [];
	for (const key of Reflect.ownKeys(mask)) {
		if (!Object.getOwnPropertyDescriptor(raw, key)?.enumerable) throw new Error(`Unrecognized key: "${String(key)}"`);
		if (mask[key]) keys.push(key);
	}
	return keys;
}
function omit(schema, mask) {
	const currDef = schema._zod.def;
	const checks = currDef.checks;
	if (checks && checks.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
	const omitted = new Set(maskedKeys(schema, mask));
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)).filter((key) => !omitted.has(key)));
	return clone(schema, mergeDefs(currDef, {
		shape: newShape,
		checks: []
	}));
}
function extend(schema, shape) {
	if (!isPlainObject(shape)) throw new Error("Invalid input to extend: expected a plain object");
	const checks = schema._zod.def.checks;
	if (checks && checks.length > 0) {
		const existingShape = sourceShape(schema);
		for (const key of Reflect.ownKeys(shape)) if (Object.getOwnPropertyDescriptor(existingShape, key) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
	}
	return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function extended(schema, shape) {
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)));
	mirrorProps(newShape, shape);
	return newShape;
}
function safeExtend(schema, shape) {
	if (!isPlainObject(shape)) throw new Error("Invalid input to safeExtend: expected a plain object");
	return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function merge(a, b) {
	if (!b?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
	if (a._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
	const newShape = {};
	mirrorShape(newShape, a, Reflect.ownKeys(sourceShape(a)));
	mirrorShape(newShape, b, Reflect.ownKeys(sourceShape(b)));
	return clone(a, mergeDefs(a._zod.def, {
		shape: newShape,
		get catchall() {
			return b._zod.def.catchall;
		},
		checks: b._zod.def.checks ?? []
	}));
}
function partial(Class, schema, mask, name = "partial") {
	const checks = schema._zod.def.checks;
	if (checks && checks.length > 0) throw new Error(`.${name}() cannot be used on object schemas containing refinements`);
	const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), Class && ((value, key) => selected && !selected.has(key) ? value : new Class({
		type: "optional",
		innerType: value
	})));
	return clone(schema, mergeDefs(schema._zod.def, {
		shape: newShape,
		checks: []
	}));
}
function required(Class, schema, mask) {
	const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), (value, key) => selected && !selected.has(key) ? value : new Class({
		type: "nonoptional",
		innerType: value
	}));
	return clone(schema, mergeDefs(schema._zod.def, { shape: newShape }));
}
function aborted(x, startIndex = 0) {
	if (x.aborted === true) return true;
	for (let i = startIndex; i < x.issues.length; i++) if (x.issues[i]?.continue !== true) return true;
	return false;
}
function explicitlyAborted(x, startIndex = 0) {
	if (x.aborted === true) return true;
	for (let i = startIndex; i < x.issues.length; i++) if (x.issues[i]?.continue === false) return true;
	return false;
}
function prefixIssues(path, issues) {
	return issues.map((iss) => {
		var _a;
		(_a = iss).path ?? (_a.path = []);
		iss.path.unshift(path);
		return iss;
	});
}
function unwrapMessage(message) {
	return typeof message === "string" ? message : message?.message;
}
/** The leading size checks of `defChecks` that set an upper bound, each paired with it. */
function sizeCaps(defChecks) {
	const caps = [];
	for (const ch of defChecks ?? []) {
		const d = ch._zod.def;
		if (!/_(length|size)$|_equals$/.test(d.check)) break;
		const max = d.maximum ?? d.length ?? d.size;
		if (max >= 0) caps.push([max, ch]);
	}
	return caps;
}
function attachSchema(issues, start, inst) {
	var _a;
	for (let i = start; i < issues.length; i++) (_a = issues[i]).schema ?? (_a.schema = inst);
}
function finalizeIssue(iss, ctx, config) {
	var _a;
	const traits = iss.inst?._zod?.traits;
	if (traits?.has("$ZodType")) {
		if (traits.has("$ZodCheck")) (_a = iss).schema ?? (_a.schema = iss.inst);
		else iss.schema = iss.inst;
	}
	const schemaError = iss.schema !== iss.inst ? iss.schema?._zod.def?.error : void 0;
	const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(schemaError?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? "Invalid input";
	const full = {};
	for (const k of Object.keys(iss)) {
		if (k === "inst" || k === "schema" || k === "continue" || k === "input" || k === "__proto__") continue;
		full[k] = iss[k];
	}
	full.path ?? (full.path = []);
	full.message = message;
	if (ctx?.reportInput) full.input = iss.input;
	return full;
}
const highSurrogate = /[\uD800-\uDBFF]/;
function codePointLength(str) {
	const units = str.length;
	if (!highSurrogate.test(str)) return units;
	let count = units;
	for (let i = 0; i < units - 1; i++) if ((str.charCodeAt(i) & 64512) === 55296 && (str.charCodeAt(i + 1) & 64512) === 56320) {
		count--;
		i++;
	}
	return count;
}
function getLengthableOrigin(input) {
	if (Array.isArray(input)) return "array";
	if (typeof input === "string") return "string";
	return "unknown";
}
function parsedType(data) {
	const t = typeof data;
	switch (t) {
		case "number": return Number.isNaN(data) ? "nan" : "number";
		case "object": {
			if (data === null) return "null";
			if (Array.isArray(data)) return "array";
			const obj = data;
			if (obj && Object.getPrototypeOf(obj) !== Object.prototype && "constructor" in obj && obj.constructor) return obj.constructor.name;
		}
	}
	return t;
}
function issue(...args) {
	const [iss, input, inst] = args;
	if (typeof iss === "string") return {
		message: iss,
		code: "custom",
		input,
		inst
	};
	return { ...iss };
}
/**
* Installs a trait's members on its prototype. Each value builds that member for the instance on first read; the built value shadows the accessor as an own property, so a detached `const { parse } = schema` keeps working.
*
* Call this from a `proto` initializer, which runs once per prototype — never per instance.
*/
function members(proto, table) {
	for (const key in table) {
		const desc = Object.getOwnPropertyDescriptor(table, key);
		if (desc.get) Object.defineProperty(proto, key, {
			...desc,
			enumerable: false
		});
		else defineBound(proto, key, desc.value);
	}
}
/** Shadows a prototype member with an own value, so a getter that builds from the instance runs once. */
function own(inst, key, value, enumerable = true) {
	Object.defineProperty(inst, key, {
		configurable: true,
		writable: true,
		enumerable,
		value
	});
	return value;
}
/** Like {@link own}, for a member that was never an own data property and has to stay out of `Object.keys`. */
function hide(inst, key, value) {
	return own(inst, key, value, false);
}
/** Adds members a table derives from the instance: each builds on first read and shadows as own data, and assignment shadows the same way, as when these were own properties. */
/* @__NO_SIDE_EFFECTS__ */
function derived(computes, table) {
	for (const key in computes) {
		const compute = computes[key];
		Object.defineProperty(table, key, {
			configurable: true,
			enumerable: true,
			get() {
				return own(this, key, compute(this));
			},
			set(value) {
				own(this, key, value);
			}
		});
	}
	return table;
}
function defineBound(proto, key, fn) {
	Object.defineProperty(proto, key, {
		configurable: true,
		get() {
			return this == null ? fn : own(this, key, fn.bind(this));
		},
		set(value) {
			own(this, key, value);
		}
	});
}
/** Returns the prototype to install on, or `undefined` if this group is already installed on it. */
function claim(inst, sentinel) {
	const proto = Object.getPrototypeOf(inst);
	return sentinel in proto ? void 0 : proto;
}
let installing;
let broke = false;
const breaker = {
	configurable: true,
	get() {
		broke = true;
	}
};
/**
* Installs a lazily-derived internal on the `_zod` prototype of `inst`'s
* constructor, computed from the internals object itself and cached there on
* first read. One accessor per constructor rather than one per instance.
*/
function defineLazyInternal(inst, key, compute) {
	const proto = Object.getPrototypeOf(inst._zod);
	if (key in proto && installing !== inst._zod) {
		installing = void 0;
		return;
	}
	installing = inst._zod;
	Object.defineProperty(proto, key, {
		configurable: true,
		get() {
			Object.defineProperty(this, key, breaker);
			const outer = broke;
			broke = false;
			try {
				const value = compute(this);
				if (broke) delete this[key];
				else Object.defineProperty(this, key, {
					configurable: true,
					writable: true,
					value
				});
				broke = broke || outer;
				return value;
			} catch (err) {
				delete this[key];
				broke = broke || outer;
				throw err;
			}
		},
		set(value) {
			Object.defineProperty(this, key, {
				configurable: true,
				writable: true,
				value
			});
		}
	});
}
/**
* Installs `key` on `inst`'s prototype, computed by `make` on first read and cached there as an own
* data property. One accessor per constructor rather than one per instance, because an own accessor
* puts every instance after the first into v8 dictionary mode. The key doubles as the sentinel.
*/
function installLazyProp(inst, key, make, enumerable) {
	const proto = claim(inst, key);
	if (!proto) return;
	Object.defineProperty(proto, key, {
		configurable: true,
		get() {
			const desc = {
				configurable: true,
				writable: true,
				enumerable,
				value: void 0
			};
			Object.defineProperty(this, key, desc);
			desc.value = make(this);
			Object.defineProperty(this, key, desc);
			return desc.value;
		},
		set(value) {
			Object.defineProperty(this, key, {
				configurable: true,
				writable: true,
				enumerable,
				value
			});
		}
	});
}
/** Marks the thunk `_catch` synthesises for a constant catch value. `Function.length` cannot tell that thunk from a user callback — rest and defaulted parameters both report arity 0 — and a user callback reads `ctx.error`, whose issues only finalize correctly against the caller's per-parse error map. Provenance can say what arity cannot. A plain string key rather than `Symbol.for`, whose call at module scope no bundler can prove pure — the same shape that anchored `urlCanParse` into every build. */
const CONSTANT_CATCH = "~constantCatch";
/** Wraps a constant catch value in a thunk tagged with {@link CONSTANT_CATCH}. */
function constantCatch(value) {
	const fn = () => value;
	fn[CONSTANT_CATCH] = true;
	return fn;
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/core.js
var _a$1;
const _zodDesc = {
	value: void 0,
	enumerable: false
};
let _E = "captureStackTrace" in Error ? Error : null;
function newError(Definition) {
	const E = _E;
	if (E) {
		const saved = E.stackTraceLimit;
		if (typeof saved === "number") {
			try {
				E.stackTraceLimit = 0;
			} catch {
				_E = null;
				return new Definition();
			}
			try {
				return new Definition();
			} finally {
				E.stackTraceLimit = saved;
			}
		}
	}
	return new Definition();
}
/* @__NO_SIDE_EFFECTS__ */
function $constructor(name, initializer, proto, params) {
	function Internals(def) {
		this.def = def;
		this.constr = _;
		this.traits = /* @__PURE__ */ new Set();
	}
	Internals.prototype = {};
	const protoMembers = proto;
	const initialized = protoMembers && /* @__PURE__ */ new WeakSet();
	function init(inst, def) {
		if (!inst._zod) {
			_zodDesc.value = new Internals(def);
			try {
				Object.defineProperty(inst, "_zod", _zodDesc);
			} finally {
				_zodDesc.value = void 0;
			}
		} else if (inst._zod.traits.has(name)) return;
		inst._zod.traits.add(name);
		initializer(inst, def);
		if (initialized) {
			const own = Object.getPrototypeOf(inst);
			const ctorProto = inst._zod.constr.prototype;
			let up = own;
			while (up && up !== ctorProto) up = Object.getPrototypeOf(up);
			const target = up ?? own;
			if (!initialized.has(target)) {
				initialized.add(target);
				members(target, protoMembers);
			}
		}
		const proto = _.prototype;
		for (const k in proto) {
			if (!Object.prototype.hasOwnProperty.call(proto, k)) continue;
			if (!(k in inst)) inst[k] = proto[k].bind(inst);
		}
	}
	const Parent = params?.Parent ?? Object;
	class Definition extends Parent {}
	Object.defineProperty(Definition, "name", { value: name });
	function _(def) {
		const inst = params?.Parent ? newError(Definition) : this;
		init(inst, def);
		const deferred = inst._zod.deferred;
		if (deferred) {
			for (const fn of deferred) fn();
			inst._zod.deferred = void 0;
		}
		const pp = globalThis.__zod_globalConfig?.postProcessor;
		if (pp) pp(inst);
		return inst;
	}
	Object.defineProperty(_, "init", { value: init });
	Object.defineProperty(_, Symbol.hasInstance, { value: (inst) => {
		if (params?.Parent && inst instanceof params.Parent) return true;
		return inst?._zod?.traits?.has(name);
	} });
	Object.defineProperty(_, "name", { value: name });
	return _;
}
var $ZodAsyncError = class extends Error {
	constructor() {
		super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
	}
};
var $ZodEncodeError = class extends Error {
	constructor(name) {
		super(`Encountered unidirectional transform during encode: ${name}`);
		this.name = "ZodEncodeError";
	}
};
(_a$1 = globalThis).__zod_globalConfig ?? (_a$1.__zod_globalConfig = {});
const globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
	if (newConfig) Object.assign(globalConfig, newConfig);
	return globalConfig;
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/errors.js
function _getMessage() {
	const internals = this._zod;
	internals.message ?? (internals.message = JSON.stringify(internals.def, jsonStringifyReplacer, 2));
	return internals.message;
}
function _setMessage(value) {
	this._zod.message = value;
}
const _messageDesc = {
	get: _getMessage,
	set: _setMessage,
	enumerable: true,
	configurable: true
};
const _issuesDesc = {
	value: void 0,
	enumerable: false
};
const _installedToString = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
const initializer$1 = (inst, def) => {
	inst.name = "$ZodError";
	_issuesDesc.value = def;
	Object.defineProperty(inst, "issues", _issuesDesc);
	_issuesDesc.value = void 0;
	Object.defineProperty(inst, "message", _messageDesc);
	const proto = Object.getPrototypeOf(inst);
	if (!_installedToString.has(proto)) {
		_installedToString.add(proto);
		Object.defineProperty(proto, "toString", {
			configurable: true,
			enumerable: false,
			get() {
				const value = () => this.message;
				Object.defineProperty(this, "toString", {
					value,
					configurable: true,
					writable: true
				});
				return value;
			},
			set(value) {
				Object.defineProperty(this, "toString", {
					value,
					configurable: true,
					writable: true
				});
			}
		});
	}
};
const $ZodError = /* @__PURE__ */ $constructor("$ZodError", initializer$1);
/** Get-or-create `obj[key]` as an own data property. A path segment naming an inherited member
* ("toString", "constructor") would otherwise read through to the prototype, and assigning
* "__proto__" would hit the setter instead of creating a key. */
function node(obj, key, make) {
	if (!Object.prototype.hasOwnProperty.call(obj, key)) {
		if (key === "__proto__") Object.defineProperty(obj, key, {
			value: make(),
			writable: true,
			enumerable: true,
			configurable: true
		});
		else obj[key] = make();
	}
	return obj[key];
}
function flattenError(error, mapper = (issue) => issue.message) {
	const fieldErrors = {};
	const formErrors = [];
	for (const sub of error.issues) if (sub.path.length > 0) node(fieldErrors, sub.path[0], () => []).push(mapper(sub));
	else formErrors.push(mapper(sub));
	return {
		formErrors,
		fieldErrors
	};
}
function formatError(error, mapper = (issue) => issue.message) {
	const fieldErrors = { _errors: [] };
	const processError = (error, path = []) => {
		for (const issue of error.issues) if (issue.code === "invalid_union" && issue.errors.length) issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));
		else if (issue.code === "invalid_key") processError({ issues: issue.issues }, [...path, ...issue.path]);
		else if (issue.code === "invalid_element") processError({ issues: issue.issues }, [...path, ...issue.path]);
		else {
			const fullpath = [...path, ...issue.path];
			if (fullpath.length === 0) fieldErrors._errors.push(mapper(issue));
			else {
				let curr = fieldErrors;
				let i = 0;
				while (i < fullpath.length) {
					const el = fullpath[i];
					const terminal = i === fullpath.length - 1;
					if (el === "_errors") {
						if (terminal) curr._errors.push(mapper(issue));
						i++;
						continue;
					}
					if (!Object.prototype.hasOwnProperty.call(curr, el)) Object.defineProperty(curr, el, {
						value: { _errors: [] },
						enumerable: true,
						writable: true,
						configurable: true
					});
					const node = curr[el];
					if (terminal) node._errors.push(mapper(issue));
					curr = node;
					i++;
				}
			}
		}
	};
	processError(error);
	return fieldErrors;
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/parse.js
function finalizeParams(callee, params) {
	return {
		callee: params?.callee ?? callee,
		Err: params?.Err
	};
}
const _parse = (_Err) => {
	const fn = (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			async: false
		} : { async: false };
		const result = schema._zod.run({
			value,
			issues: []
		}, ctx);
		if (result instanceof Promise) throw new $ZodAsyncError();
		if (result.issues.length) {
			const e = new ((_params?.Err) ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
			captureStackTrace(e, _params?.callee ?? fn);
			throw e;
		}
		return result.value;
	};
	return fn;
};
const _parseAsync = (_Err) => {
	const fn = async (schema, value, _ctx, params) => {
		const ctx = _ctx ? {
			..._ctx,
			async: true
		} : { async: true };
		let result = schema._zod.run({
			value,
			issues: []
		}, ctx);
		if (result instanceof Promise) result = await result;
		if (result.issues.length) {
			const e = new ((params?.Err) ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
			captureStackTrace(e, params?.callee ?? fn);
			throw e;
		}
		return result.value;
	};
	return fn;
};
const _safeParse = (_Err) => (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		async: false
	} : { async: false };
	const result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) throw new $ZodAsyncError();
	return result.issues.length ? failure(_Err, result.issues, ctx) : {
		success: true,
		data: result.value
	};
};
function failure(Err, issues, ctx) {
	let error;
	return {
		success: false,
		get error() {
			if (!error) {
				error = new Err(issues.map((iss) => finalizeIssue(iss, ctx, config())));
				issues = void 0;
				ctx = void 0;
			}
			return error;
		},
		set error(e) {
			error = e;
			issues = void 0;
			ctx = void 0;
		}
	};
}
const _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		async: true
	} : { async: true };
	let result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) result = await result;
	return result.issues.length ? failure(_Err, result.issues, ctx) : {
		success: true,
		data: result.value
	};
};
const COMPILE_INVALID = /* @__PURE__ */ Symbol.for("zod.compile.invalid");
const COMPILE_FALLBACK = /* @__PURE__ */ Symbol.for("zod.compile.fallback");
const validate = ((schema, value, _ctx) => {
	const validator = schema._zod.bag.validator;
	if (validator !== void 0) {
		if (validator(value) !== COMPILE_INVALID) return true;
		if (validator.definite === true && _ctx === void 0) return false;
	}
	return validateFallback(schema, value, _ctx);
});
function validateFallback(schema, value, _ctx) {
	const ctx = _ctx ? {
		..._ctx,
		async: false,
		abortEarly: true
	} : {
		async: false,
		abortEarly: true
	};
	const fallbackRun = schema._zod.bag.fallbackRun;
	let result;
	if (fallbackRun) {
		ctx[COMPILE_FALLBACK] = true;
		result = fallbackRun({
			value,
			issues: []
		}, ctx);
	} else result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) throw new $ZodAsyncError();
	return result.issues.length === 0;
}
const validateAsync$1 = async (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		async: true,
		abortEarly: true
	} : {
		async: true,
		abortEarly: true
	};
	let result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) result = await result;
	return result.issues.length === 0;
};
const _encode = (_Err) => {
	const parse = _parse(_Err);
	const fn = (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			direction: "backward"
		} : { direction: "backward" };
		return parse(schema, value, ctx, finalizeParams(fn, _params));
	};
	return fn;
};
const _decode = (_Err) => {
	const parse = _parse(_Err);
	const fn = (schema, value, _ctx, _params) => {
		return parse(schema, value, _ctx, finalizeParams(fn, _params));
	};
	return fn;
};
const _encodeAsync = (_Err) => {
	const parseAsync = _parseAsync(_Err);
	const fn = async (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			direction: "backward"
		} : { direction: "backward" };
		return await parseAsync(schema, value, ctx, finalizeParams(fn, _params));
	};
	return fn;
};
const _decodeAsync = (_Err) => {
	const parseAsync = _parseAsync(_Err);
	const fn = async (schema, value, _ctx, _params) => {
		return await parseAsync(schema, value, _ctx, finalizeParams(fn, _params));
	};
	return fn;
};
const _safeEncode = (_Err) => (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		direction: "backward"
	} : { direction: "backward" };
	return _safeParse(_Err)(schema, value, ctx);
};
const _safeDecode = (_Err) => (schema, value, _ctx) => {
	return _safeParse(_Err)(schema, value, _ctx);
};
const _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		direction: "backward"
	} : { direction: "backward" };
	return _safeParseAsync(_Err)(schema, value, ctx);
};
const _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
	return _safeParseAsync(_Err)(schema, value, _ctx);
};
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/regexes.js
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link cuid2} instead.
* See https://github.com/paralleldrive/cuid.
*/
const cuid = /^[cC][0-9a-z]{6,}$/;
const cuid2 = /^[0-9a-z]+$/;
const ulid = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/;
const xid = /^[0-9a-vA-V]{20}$/;
const ksuid = /^[A-Za-z0-9]{27}$/;
const nanoid = /^[a-zA-Z0-9_-]{21}$/;
function nanoidOfLength(length) {
	return new RegExp(`^[a-zA-Z0-9_-]{${length}}$`);
}
/** ISO 8601-1 duration regex. Does not support the 8601-2 extensions like negative durations or fractional/negative components. */
const duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
/** A regex for any UUID-like identifier: 8-4-4-4-12 hex pattern */
const guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
/** Returns a regex for validating an RFC 9562/4122 UUID.
*
* @param version Optionally specify a version 1-8. If no version is specified, all versions are supported. */
const uuid = (version) => {
	if (!version) return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
	return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
/** Practical email validation */
const email = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
const _emoji$1 = `^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;
function emoji() {
	return new RegExp(_emoji$1, "u");
}
const ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
const ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
const cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
const cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
const base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
const base64url = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/;
const httpProtocol = /^https?$/;
const e164 = /^\+[1-9]\d{6,14}$/;
const dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
/** Anchors a pattern source. The interpolation lives here rather than at the call site because
* esbuild will not drop a `@__PURE__` call whose own argument interpolates a variable, but it
* will drop `anchor(dateSource)`. Keeping it inline pinned `date` into every bundle. */
function anchor(source) {
	return new RegExp(`^${source}$`);
}
const date = /*@__PURE__*/ anchor(dateSource);
function timeSource(args) {
	const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
	return typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : args.seconds ? `${hhmm}:[0-5]\\d(?:\\.\\d+)?` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function time(args) {
	return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
	const opts = ["Z"];
	if (args.offset) opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
	const qualified = `${timeSource({
		precision: args.precision,
		seconds: true
	})}(?:${opts.join("|")})`;
	const timeRegex = args.local ? `${qualified}|${timeSource({ precision: args.precision })}` : qualified;
	return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
const anyString = /^[\s\S]{0,}$/;
const integer = /^-?\d+$/;
const number$1 = /^-?\d+(?:\.\d+)?$/;
const boolean$1 = /^(?:true|false)$/i;
const _null$2 = /^null$/i;
const lowercase = /^[^A-Z]*$/;
const uppercase = /^[^a-z]*$/;
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/checks.js
const $ZodCheck = /*@__PURE__*/ $constructor("$ZodCheck", (inst, def) => {
	var _a;
	inst._zod ?? (inst._zod = {});
	inst._zod.def = def;
	(_a = inst._zod).onattach ?? (_a.onattach = []);
});
/** Default `when` for length-based checks: run only on non-nullish values with a `length`. */
const _whenHasLength = (payload) => {
	const val = payload.value;
	return !nullish(val) && val.length !== void 0;
};
const numericOriginMap = {
	number: "number",
	bigint: "bigint",
	object: "date"
};
const $ZodCheckLessThan = /*@__PURE__*/ $constructor("$ZodCheckLessThan", (inst, def) => {
	$ZodCheck.init(inst, def);
	const origin = numericOriginMap[typeof def.value];
	inst._zod.check = (payload) => {
		if (def.inclusive ? payload.value <= def.value : payload.value < def.value) return;
		payload.issues.push({
			origin: numericOriginMap[typeof payload.value] ?? origin,
			code: "too_big",
			maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
			input: payload.value,
			inclusive: def.inclusive,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckGreaterThan = /*@__PURE__*/ $constructor("$ZodCheckGreaterThan", (inst, def) => {
	$ZodCheck.init(inst, def);
	const origin = numericOriginMap[typeof def.value];
	inst._zod.check = (payload) => {
		if (def.inclusive ? payload.value >= def.value : payload.value > def.value) return;
		payload.issues.push({
			origin: numericOriginMap[typeof payload.value] ?? origin,
			code: "too_small",
			minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
			input: payload.value,
			inclusive: def.inclusive,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckMultipleOf = /*@__PURE__*/ $constructor("$ZodCheckMultipleOf", (inst, def) => {
	$ZodCheck.init(inst, def);
	inst._zod.check = (payload) => {
		if (typeof payload.value !== typeof def.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
		if (typeof payload.value === "bigint" ? def.value !== BigInt(0) && payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0) return;
		payload.issues.push({
			origin: typeof payload.value,
			code: "not_multiple_of",
			divisor: def.value,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckNumberFormat = /*@__PURE__*/ $constructor("$ZodCheckNumberFormat", (inst, def) => {
	$ZodCheck.init(inst, def);
	def.format = def.format || "float64";
	const isInt = def.format?.includes("int");
	const origin = isInt ? "int" : "number";
	const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
	inst._zod.check = (payload) => {
		const input = payload.value;
		if (isInt) {
			if (!Number.isInteger(input)) {
				payload.issues.push({
					expected: origin,
					format: def.format,
					code: "invalid_type",
					continue: false,
					input,
					inst
				});
				return;
			}
			if (!Number.isSafeInteger(input)) {
				if (input > 0) payload.issues.push({
					input,
					code: "too_big",
					maximum: Number.MAX_SAFE_INTEGER,
					note: "Integers must be within the safe integer range.",
					inst,
					origin,
					inclusive: true,
					continue: !def.abort
				});
				else payload.issues.push({
					input,
					code: "too_small",
					minimum: Number.MIN_SAFE_INTEGER,
					note: "Integers must be within the safe integer range.",
					inst,
					origin,
					inclusive: true,
					continue: !def.abort
				});
				return;
			}
		}
		if (input < minimum) payload.issues.push({
			origin: "number",
			input,
			code: "too_small",
			minimum,
			inclusive: true,
			inst,
			continue: !def.abort
		});
		if (input > maximum) payload.issues.push({
			origin: "number",
			input,
			code: "too_big",
			maximum,
			inclusive: true,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckMaxLength = /*@__PURE__*/ $constructor("$ZodCheckMaxLength", (inst, def) => {
	var _a;
	$ZodCheck.init(inst, def);
	(_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
	inst._zod.check = (payload) => {
		const input = payload.value;
		const units = input.length;
		if ((typeof input === "string" && units > def.maximum ? codePointLength(input) : units) <= def.maximum) return;
		const origin = getLengthableOrigin(input);
		payload.issues.push({
			origin,
			code: "too_big",
			maximum: def.maximum,
			inclusive: true,
			input,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckMinLength = /*@__PURE__*/ $constructor("$ZodCheckMinLength", (inst, def) => {
	var _a;
	$ZodCheck.init(inst, def);
	(_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
	inst._zod.check = (payload) => {
		const input = payload.value;
		const units = input.length;
		if ((typeof input === "string" && units >= def.minimum && units < def.minimum * 2 ? codePointLength(input) : units) >= def.minimum) return;
		const origin = getLengthableOrigin(input);
		payload.issues.push({
			origin,
			code: "too_small",
			minimum: def.minimum,
			inclusive: true,
			input,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckLengthEquals = /*@__PURE__*/ $constructor("$ZodCheckLengthEquals", (inst, def) => {
	var _a;
	$ZodCheck.init(inst, def);
	(_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
	inst._zod.check = (payload) => {
		const input = payload.value;
		const units = input.length;
		const length = typeof input === "string" && units >= def.length && units <= def.length * 2 ? codePointLength(input) : units;
		if (length === def.length) return;
		const origin = getLengthableOrigin(input);
		const tooBig = length > def.length;
		payload.issues.push({
			origin,
			...tooBig ? {
				code: "too_big",
				maximum: def.length
			} : {
				code: "too_small",
				minimum: def.length
			},
			inclusive: true,
			exact: true,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckStringFormat = /*@__PURE__*/ $constructor("$ZodCheckStringFormat", (inst, def) => {
	var _a, _b;
	$ZodCheck.init(inst, def);
	if (def.pattern) (_a = inst._zod).check ?? (_a.check = (payload) => {
		def.pattern.lastIndex = 0;
		if (def.pattern.test(payload.value)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: def.format,
			input: payload.value,
			...def.pattern ? { pattern: def.pattern.toString() } : {},
			inst,
			continue: !def.abort
		});
	});
	else (_b = inst._zod).check ?? (_b.check = () => {});
});
const $ZodCheckRegex = /*@__PURE__*/ $constructor("$ZodCheckRegex", (inst, def) => {
	$ZodCheckStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		def.pattern.lastIndex = 0;
		if (def.pattern.test(payload.value)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "regex",
			input: payload.value,
			pattern: def.pattern.toString(),
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckLowerCase = /*@__PURE__*/ $constructor("$ZodCheckLowerCase", (inst, def) => {
	def.pattern ?? (def.pattern = lowercase);
	$ZodCheckStringFormat.init(inst, def);
});
const $ZodCheckUpperCase = /*@__PURE__*/ $constructor("$ZodCheckUpperCase", (inst, def) => {
	def.pattern ?? (def.pattern = uppercase);
	$ZodCheckStringFormat.init(inst, def);
});
const $ZodCheckIncludes = /*@__PURE__*/ $constructor("$ZodCheckIncludes", (inst, def) => {
	$ZodCheck.init(inst, def);
	const escapedRegex = escapeRegex(def.includes);
	def.pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position},}${escapedRegex}` : escapedRegex);
	inst._zod.check = (payload) => {
		if (payload.value.includes(def.includes, def.position)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "includes",
			includes: def.includes,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckStartsWith = /*@__PURE__*/ $constructor("$ZodCheckStartsWith", (inst, def) => {
	$ZodCheck.init(inst, def);
	const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
	def.pattern ?? (def.pattern = pattern);
	inst._zod.check = (payload) => {
		if (payload.value.startsWith(def.prefix)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "starts_with",
			prefix: def.prefix,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckEndsWith = /*@__PURE__*/ $constructor("$ZodCheckEndsWith", (inst, def) => {
	$ZodCheck.init(inst, def);
	const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
	def.pattern ?? (def.pattern = pattern);
	inst._zod.check = (payload) => {
		if (payload.value.endsWith(def.suffix)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "ends_with",
			suffix: def.suffix,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCheckOverwrite = /*@__PURE__*/ $constructor("$ZodCheckOverwrite", (inst, def) => {
	$ZodCheck.init(inst, def);
	inst._zod.check = (payload) => {
		payload.value = def.tx(payload.value);
	};
});
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/doc.js
var Doc = class {
	constructor(args = [], closed = {}) {
		this.content = [];
		this.indent = 0;
		this.args = args;
		this.closed = closed;
	}
	indented(fn) {
		this.indent += 1;
		try {
			fn(this);
		} finally {
			this.indent -= 1;
		}
	}
	write(arg) {
		if (typeof arg === "function") {
			arg(this, { execution: "sync" });
			arg(this, { execution: "async" });
			return;
		}
		const lines = arg.split("\n").filter((x) => x);
		const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
		const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
		for (const line of dedented) this.content.push(line);
	}
	compile() {
		const F = Function;
		const content = this?.content ?? [``];
		return new F(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {\n${content.join("\n")}\n};`)(...Object.values(this.closed));
	}
};
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/versions.js
const version = {
	major: 4,
	minor: 6,
	patch: 7
};
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/schemas.js
const $ZodType = /*@__PURE__*/ $constructor("$ZodType", (inst, def) => {
	var _a;
	inst ?? (inst = {});
	inst._zod.def = def;
	inst._zod.bag = inst._zod.bag || {};
	inst._zod.version = version;
	const defChecks = inst._zod.def.checks;
	const checks = inst._zod.traits.has("$ZodCheck") ? [inst, ...defChecks ?? []] : defChecks?.length ? [...defChecks] : [];
	for (const ch of checks) for (const fn of ch._zod.onattach) fn(inst);
	if (checks.length === 0) {
		(_a = inst._zod).deferred ?? (_a.deferred = []);
		inst._zod.deferred?.push(() => {
			inst._zod.run = inst._zod.parse;
		});
	} else {
		const runChecks = (payload, checks, ctx) => {
			if (payload.memo) return payload;
			let isAborted = aborted(payload);
			let asyncResult;
			for (const ch of checks) {
				if (ch._zod.def.when) {
					if (explicitlyAborted(payload)) continue;
					if (!ch._zod.def.when(payload)) continue;
				} else if (isAborted) continue;
				const currLen = payload.issues.length;
				const _ = ch._zod.check(payload);
				if (_ instanceof Promise && ctx?.async === false) throw new $ZodAsyncError();
				if (asyncResult || _ instanceof Promise) asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
					await _;
					if (payload.issues.length === currLen) return;
					attachSchema(payload.issues, currLen, inst);
					if (!isAborted) isAborted = aborted(payload, currLen);
				});
				else {
					if (payload.issues.length === currLen) continue;
					attachSchema(payload.issues, currLen, inst);
					if (!isAborted) isAborted = aborted(payload, currLen);
				}
			}
			if (asyncResult) return asyncResult.then(() => {
				return payload;
			});
			return payload;
		};
		const handleCanaryResult = (canary, payload, ctx) => {
			if (aborted(canary)) {
				canary.aborted = true;
				return canary;
			}
			const checkResult = runChecks(payload, checks, ctx);
			if (checkResult instanceof Promise) {
				if (ctx.async === false) throw new $ZodAsyncError();
				return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
			}
			return inst._zod.parse(checkResult, ctx);
		};
		inst._zod.run = (payload, ctx) => {
			if (ctx.skipChecks) return inst._zod.parse(payload, ctx);
			if (ctx.direction === "backward") {
				const canary = inst._zod.parse({
					value: payload.value,
					issues: []
				}, {
					...ctx,
					skipChecks: true
				});
				if (canary instanceof Promise) return canary.then((canary) => {
					return handleCanaryResult(canary, payload, ctx);
				});
				return handleCanaryResult(canary, payload, ctx);
			}
			const result = inst._zod.parse(payload, ctx);
			if (result instanceof Promise) {
				if (ctx.async === false) throw new $ZodAsyncError();
				return result.then((result) => runChecks(result, checks, ctx));
			}
			return runChecks(result, checks, ctx);
		};
	}
}, {
	get "~standard"() {
		return hide(this, "~standard", standardProps(this));
	},
	set "~standard"(value) {
		own(this, "~standard", value);
	}
});
/** The Standard Schema surface for `inst`. Shared so wrappers can extend it without forcing it. */
const toStandardResult = (r, ctx) => r.issues.length ? { issues: r.issues.map((iss) => finalizeIssue(iss, ctx, config())) } : { value: r.value };
async function validateAsync(inst, value) {
	const ctx = { async: true };
	return toStandardResult(await inst._zod.run({
		value,
		issues: []
	}, ctx), ctx);
}
function standardProps(inst) {
	return {
		validate: (value) => {
			const ctx = { async: false };
			try {
				const r = inst._zod.run({
					value,
					issues: []
				}, ctx);
				if (!(r instanceof Promise)) return toStandardResult(r, ctx);
			} catch (_) {}
			return validateAsync(inst, value);
		},
		vendor: "zod",
		version: 1
	};
}
const $ZodString = /*@__PURE__*/ $constructor("$ZodString", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.pattern = def.pattern ?? anyString;
	inst._zod.parse = (payload, _) => {
		if (def.coerce) try {
			payload.value = String(payload.value);
		} catch (_) {}
		if (typeof payload.value === "string") return payload;
		payload.issues.push({
			expected: "string",
			code: "invalid_type",
			input: payload.value,
			inst
		});
		return payload;
	};
});
const $ZodStringFormat = /*@__PURE__*/ $constructor("$ZodStringFormat", (inst, def) => {
	$ZodCheckStringFormat.init(inst, def);
	$ZodString.init(inst, def);
});
const $ZodGUID = /*@__PURE__*/ $constructor("$ZodGUID", (inst, def) => {
	def.pattern ?? (def.pattern = guid);
	$ZodStringFormat.init(inst, def);
});
const $ZodUUID = /*@__PURE__*/ $constructor("$ZodUUID", (inst, def) => {
	if (def.version) {
		const v = {
			v1: 1,
			v2: 2,
			v3: 3,
			v4: 4,
			v5: 5,
			v6: 6,
			v7: 7,
			v8: 8
		}[def.version];
		if (v === void 0) throw new Error(`Invalid UUID version: "${def.version}"`);
		def.pattern ?? (def.pattern = uuid(v));
	} else def.pattern ?? (def.pattern = uuid());
	$ZodStringFormat.init(inst, def);
});
const $ZodEmail = /*@__PURE__*/ $constructor("$ZodEmail", (inst, def) => {
	def.pattern ?? (def.pattern = email);
	$ZodStringFormat.init(inst, def);
});
function canParseURL(input) {
	try {
		if (typeof URL !== "undefined" && typeof URL.canParse === "function") return URL.canParse(input);
		new URL(input);
		return true;
	} catch {
		return false;
	}
}
function validateURL(trimmed, def) {
	if (!("normalize" in def) && !("hostname" in def) && !("protocol" in def)) return canParseURL(trimmed) || 2;
	return parseURLObject(trimmed, def);
}
/** Parses a URL while preserving the non-normalizing HTTP guard. */
function parseURLObject(trimmed, def) {
	if (!def.normalize && def.protocol?.source === httpProtocol.source && !/^https?:\/\//i.test(trimmed)) return 1;
	try {
		if (typeof URL !== "undefined") {
			const URLStatic = URL;
			if (typeof URLStatic.parse === "function") return URLStatic.parse(trimmed) ?? 2;
		}
		return new URL(trimmed);
	} catch {
		return 2;
	}
}
const asciiTabOrNewline = /[\t\n\r]/g;
/** The URL parser deletes every ASCII tab, LF and CR from its input before it parses, so `new URL("https://exa\nmple.com")` reports on `example.com`. Applying the same deletion to the returned value closes the half of that divergence which can move the host; the parser's other rewrite, stripping C0 controls at the edges, cannot. */
function stripTabAndNewline(value) {
	return value.replace(asciiTabOrNewline, "");
}
function urlHostnameOk(url, hostname) {
	hostname.lastIndex = 0;
	return hostname.test(url.hostname);
}
function urlProtocolOk(url, protocol) {
	protocol.lastIndex = 0;
	return protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol);
}
const $ZodURL = /*@__PURE__*/ $constructor("$ZodURL", (inst, def) => {
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		try {
			const trimmed = payload.value.trim();
			const url = validateURL(trimmed, def);
			if (url === 1) {
				payload.issues.push({
					code: "invalid_format",
					format: "url",
					note: "Invalid URL format",
					input: payload.value,
					inst,
					continue: !def.abort
				});
				return;
			}
			if (url === 2) {
				payload.issues.push({
					code: "invalid_format",
					format: "url",
					input: payload.value,
					inst,
					continue: !def.abort
				});
				return;
			}
			if (url === true) {
				payload.value = stripTabAndNewline(trimmed);
				return;
			}
			if (def.hostname && !urlHostnameOk(url, def.hostname)) payload.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid hostname",
				pattern: def.hostname.source,
				input: payload.value,
				inst,
				continue: !def.abort
			});
			if (def.protocol && !urlProtocolOk(url, def.protocol)) payload.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid protocol",
				pattern: def.protocol.source,
				input: payload.value,
				inst,
				continue: !def.abort
			});
			payload.value = def.normalize ? url.href : stripTabAndNewline(trimmed);
			return;
		} catch (_) {
			payload.issues.push({
				code: "invalid_format",
				format: "url",
				input: payload.value,
				inst,
				continue: !def.abort
			});
		}
	};
});
const $ZodEmoji = /*@__PURE__*/ $constructor("$ZodEmoji", (inst, def) => {
	def.pattern ?? (def.pattern = emoji());
	$ZodStringFormat.init(inst, def);
});
const $ZodNanoID = /*@__PURE__*/ $constructor("$ZodNanoID", (inst, def) => {
	if (def.length !== void 0 && (!Number.isInteger(def.length) || def.length < 1)) throw new Error(`Invalid nanoid length: ${def.length}`);
	def.pattern ?? (def.pattern = def.length === void 0 ? nanoid : nanoidOfLength(def.length));
	$ZodStringFormat.init(inst, def);
});
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link $ZodCUID2} instead.
* See https://github.com/paralleldrive/cuid.
*/
const $ZodCUID = /*@__PURE__*/ $constructor("$ZodCUID", (inst, def) => {
	def.pattern ?? (def.pattern = cuid);
	$ZodStringFormat.init(inst, def);
});
const $ZodCUID2 = /*@__PURE__*/ $constructor("$ZodCUID2", (inst, def) => {
	def.pattern ?? (def.pattern = cuid2);
	$ZodStringFormat.init(inst, def);
});
const $ZodULID = /*@__PURE__*/ $constructor("$ZodULID", (inst, def) => {
	def.pattern ?? (def.pattern = ulid);
	$ZodStringFormat.init(inst, def);
});
const $ZodXID = /*@__PURE__*/ $constructor("$ZodXID", (inst, def) => {
	def.pattern ?? (def.pattern = xid);
	$ZodStringFormat.init(inst, def);
});
const $ZodKSUID = /*@__PURE__*/ $constructor("$ZodKSUID", (inst, def) => {
	def.pattern ?? (def.pattern = ksuid);
	$ZodStringFormat.init(inst, def);
});
const $ZodISODateTime = /*@__PURE__*/ $constructor("$ZodISODateTime", (inst, def) => {
	def.pattern ?? (def.pattern = datetime(def));
	$ZodStringFormat.init(inst, def);
});
const $ZodISODate = /*@__PURE__*/ $constructor("$ZodISODate", (inst, def) => {
	def.pattern ?? (def.pattern = date);
	$ZodStringFormat.init(inst, def);
});
const $ZodISOTime = /*@__PURE__*/ $constructor("$ZodISOTime", (inst, def) => {
	def.pattern ?? (def.pattern = time(def));
	$ZodStringFormat.init(inst, def);
});
const $ZodISODuration = /*@__PURE__*/ $constructor("$ZodISODuration", (inst, def) => {
	def.pattern ?? (def.pattern = duration);
	$ZodStringFormat.init(inst, def);
});
const $ZodIPv4 = /*@__PURE__*/ $constructor("$ZodIPv4", (inst, def) => {
	def.pattern ?? (def.pattern = ipv4);
	$ZodStringFormat.init(inst, def);
});
/** An IPv6 address is written with hex digits, colons and dots, and nothing else. The guard is what makes the check below an IPv6 check: `new URL("http://[...]")` parses an authority, not an address, so `@` and `\` re-delimit it and `"::@1\\"` validates against the host `0.0.0.1`. The URL parser also deletes ASCII tab, LF and CR rather than failing, which is how `"::1\n"` validated as `::1`. */
const ipv6Alphabet = /^[0-9a-fA-F:.]+$/;
function isValidIPv6(value) {
	if (!ipv6Alphabet.test(value)) return false;
	return canParseURL(`http://[${value}]`);
}
const $ZodIPv6 = /*@__PURE__*/ $constructor("$ZodIPv6", (inst, def) => {
	def.pattern ?? (def.pattern = ipv6);
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (!isValidIPv6(payload.value)) payload.issues.push({
			code: "invalid_format",
			format: "ipv6",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodCIDRv4 = /*@__PURE__*/ $constructor("$ZodCIDRv4", (inst, def) => {
	def.pattern ?? (def.pattern = cidrv4);
	$ZodStringFormat.init(inst, def);
});
function isValidCIDRv6(value) {
	const parts = value.split("/");
	if (parts.length !== 2) return false;
	const [address, prefix] = parts;
	if (!prefix) return false;
	const prefixNum = Number(prefix);
	if (`${prefixNum}` !== prefix) return false;
	if (prefixNum < 0 || prefixNum > 128) return false;
	return isValidIPv6(address);
}
const $ZodCIDRv6 = /*@__PURE__*/ $constructor("$ZodCIDRv6", (inst, def) => {
	def.pattern ?? (def.pattern = cidrv6);
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (!isValidCIDRv6(payload.value)) payload.issues.push({
			code: "invalid_format",
			format: "cidrv6",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
function isValidBase64(data) {
	if (data === "") return true;
	if (/\s/.test(data)) return false;
	if (data.length % 4 !== 0) return false;
	try {
		atob(data);
		return true;
	} catch {
		return false;
	}
}
const base64Charset = /^[0-9a-zA-Z+/]*={0,2}$/;
const $ZodBase64 = /*@__PURE__*/ $constructor("$ZodBase64", (inst, def) => {
	def.pattern ?? (def.pattern = base64Charset);
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (isValidBase64(payload.value)) return;
		payload.issues.push({
			code: "invalid_format",
			format: "base64",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const base64urlCharset = /^[A-Za-z0-9_-]*$/;
function isValidBase64URL(data) {
	if (!base64urlCharset.test(data)) return false;
	const base64 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
	return isValidBase64(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="));
}
const $ZodBase64URL = /*@__PURE__*/ $constructor("$ZodBase64URL", (inst, def) => {
	def.pattern ?? (def.pattern = base64urlCharset);
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (isValidBase64URL(payload.value)) return;
		payload.issues.push({
			code: "invalid_format",
			format: "base64url",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodE164 = /*@__PURE__*/ $constructor("$ZodE164", (inst, def) => {
	def.pattern ?? (def.pattern = e164);
	$ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
	try {
		const tokensParts = token.split(".");
		if (tokensParts.length !== 3) return false;
		const [header] = tokensParts;
		if (!header) return false;
		const parsedHeader = JSON.parse(atob(header));
		if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT") return false;
		if (!parsedHeader.alg) return false;
		if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm)) return false;
		return true;
	} catch {
		return false;
	}
}
const $ZodJWT = /*@__PURE__*/ $constructor("$ZodJWT", (inst, def) => {
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (isValidJWT(payload.value, def.alg)) return;
		payload.issues.push({
			code: "invalid_format",
			format: "jwt",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
const $ZodNumber = /*@__PURE__*/ $constructor("$ZodNumber", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.pattern = number$1;
	inst._zod.parse = (payload, _ctx) => {
		if (def.coerce) try {
			payload.value = Number(payload.value);
		} catch (_) {}
		const input = payload.value;
		if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) return payload;
		const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? String(input) : void 0 : void 0;
		payload.issues.push({
			expected: "number",
			code: "invalid_type",
			input,
			inst,
			...received ? { received } : {}
		});
		return payload;
	};
});
const $ZodNumberFormat = /*@__PURE__*/ $constructor("$ZodNumberFormat", (inst, def) => {
	$ZodCheckNumberFormat.init(inst, def);
	$ZodNumber.init(inst, def);
});
const $ZodBoolean = /*@__PURE__*/ $constructor("$ZodBoolean", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.pattern = boolean$1;
	inst._zod.parse = (payload, _ctx) => {
		if (def.coerce) try {
			payload.value = Boolean(payload.value);
		} catch (_) {}
		const input = payload.value;
		if (typeof input === "boolean") return payload;
		payload.issues.push({
			expected: "boolean",
			code: "invalid_type",
			input,
			inst
		});
		return payload;
	};
});
const $ZodNull = /*@__PURE__*/ $constructor("$ZodNull", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.pattern = _null$2;
	inst._zod.values = /* @__PURE__ */ new Set([null]);
	inst._zod.parse = (payload, _ctx) => {
		const input = payload.value;
		if (input === null) return payload;
		payload.issues.push({
			expected: "null",
			code: "invalid_type",
			input,
			inst
		});
		return payload;
	};
});
const $ZodUnknown = /*@__PURE__*/ $constructor("$ZodUnknown", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.parse = (payload) => payload;
});
const $ZodNever = /*@__PURE__*/ $constructor("$ZodNever", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.parse = (payload, _ctx) => {
		payload.issues.push({
			expected: "never",
			code: "invalid_type",
			input: payload.value,
			inst
		});
		return payload;
	};
});
function capSize(inst, size) {
	const caps = sizeCaps(inst._zod.def.checks);
	if (!caps.length) return;
	const cap = Math.min(...caps.map((c) => c[0]));
	const parse = inst._zod.parse;
	inst._zod.parse = (payload, ctx) => {
		const n = size(payload.value);
		if (n > cap && !ctx?.skipChecks && ctx?.direction !== "backward") {
			for (const [max, ch] of sizeCaps(inst._zod.def.checks)) if (n > max && ch._zod.def.when(payload)) {
				const start = payload.issues.length;
				ch._zod.check(payload);
				payload.issues[start].continue = false;
				attachSchema(payload.issues, start, inst);
				return payload;
			}
		}
		return parse(payload, ctx);
	};
}
const arraySize = (input) => Array.isArray(input) ? input.length : -1;
function handleArrayResult(result, final, index) {
	if (result.issues.length) final.issues.push(...prefixIssues(index, result.issues));
	final.value[index] = result.value;
}
const $ZodArray = /*@__PURE__*/ $constructor("$ZodArray", (inst, def) => {
	$ZodType.init(inst, def);
	const memo = globalConfig.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!Array.isArray(input)) {
			payload.issues.push({
				expected: "array",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		payload.value = memo ? memo.alloc(inst, payload, Array(input.length), ctx) : Array(input.length);
		const proms = [];
		const abortEarly = ctx?.abortEarly;
		for (let i = 0; i < input.length; i++) {
			const item = input[i];
			const result = def.element._zod.run({
				value: item,
				issues: []
			}, ctx);
			if (result instanceof Promise) proms.push(result.then((result) => handleArrayResult(result, payload, i)));
			else {
				handleArrayResult(result, payload, i);
				if (abortEarly && result.issues.length !== 0 && aborted(result)) break;
			}
		}
		if (proms.length) return Promise.all(proms).then(() => payload);
		return payload;
	};
	capSize(inst, arraySize);
});
function handlePropertyResult(result, final, key, input, optin, optout) {
	const isPresent = key in input;
	const isOptionalOut = optout === "optional";
	if (!isPresent && isOptionalOut && optin === "optional") return;
	if (result.issues.length) {
		if (optin !== void 0 && isOptionalOut && !isPresent) return;
		final.issues.push(...prefixIssues(key, result.issues));
	}
	if (!isPresent && optin === void 0) {
		if (!result.issues.length) final.issues.push({
			code: "invalid_type",
			expected: "nonoptional",
			input: void 0,
			path: [key]
		});
		return;
	}
	if (result.value === void 0) {
		if (isPresent || optin === "defaulted" && !isOptionalOut) final.value[key] = void 0;
	} else final.value[key] = result.value;
}
const NO_SYMBOL_KEYS = [];
function normalizeDef(def) {
	const keys = Object.keys(def.shape);
	const ownSymbols = Object.getOwnPropertySymbols(def.shape);
	const symbolKeys = ownSymbols.length ? ownSymbols : NO_SYMBOL_KEYS;
	const allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys;
	for (const k of allKeys) if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(k)}": expected a Zod schema`);
	const okeys = optionalKeys(def.shape);
	return {
		...def,
		allKeys,
		symbolKeys,
		keySet: new Set(keys),
		numKeys: keys.length,
		optionalKeys: new Set(okeys)
	};
}
function handleCatchall(proms, input, payload, ctx, def, inst, abortEarly) {
	const unrecognized = [];
	const keySet = def.keySet;
	const _catchall = def.catchall._zod;
	const t = _catchall.def.type;
	const optin = _catchall.optin;
	const optout = _catchall.optout;
	let seen = 0;
	for (const key in input) {
		if (abortEarly && payload.issues.length !== seen) {
			if (aborted(payload, seen)) break;
			seen = payload.issues.length;
		}
		if (keySet.has(key)) continue;
		if (key === "__proto__") {
			if (t === "never") unrecognized.push(key);
			continue;
		}
		if (t === "never") {
			unrecognized.push(key);
			continue;
		}
		const r = _catchall.run({
			value: input[key],
			issues: []
		}, ctx);
		if (r instanceof Promise) proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, optin, optout)));
		else handlePropertyResult(r, payload, key, input, optin, optout);
	}
	if (unrecognized.length) payload.issues.push({
		code: "unrecognized_keys",
		keys: unrecognized,
		input,
		inst,
		continue: true
	});
	if (!proms.length) return payload;
	return Promise.all(proms).then(() => {
		return payload;
	});
}
const $ZodObject = /*@__PURE__*/ $constructor("$ZodObject", (inst, def) => {
	$ZodType.init(inst, def);
	const desc = Object.getOwnPropertyDescriptor(def, "shape");
	const sh = desc?.get ? desc.get.raw : def.shape ?? {};
	if (sh) {
		const get = () => {
			const newSh = { ...sh };
			Object.defineProperty(def, "shape", { value: newSh });
			get.raw = newSh;
			return newSh;
		};
		get.raw = sh;
		Object.defineProperty(def, "shape", { get });
	}
	const _normalized = cached(() => normalizeDef(def));
	defineLazyInternal(inst, "propValues", (zod) => {
		const shape = zod.def.shape;
		const propValues = {};
		for (const key in shape) {
			const field = shape[key]._zod;
			if (field.values) {
				if (!Object.prototype.hasOwnProperty.call(propValues, key)) assignProp(propValues, key, /* @__PURE__ */ new Set());
				for (const v of field.values) propValues[key].add(v);
				if (field.optin !== void 0) propValues[key].add(void 0);
			}
		}
		return propValues;
	});
	const isObject$1 = isObject;
	const catchall = def.catchall;
	let value;
	const memo = globalConfig.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		value ?? (value = _normalized.value);
		const input = payload.value;
		if (!isObject$1(input)) {
			payload.issues.push({
				expected: "object",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
		const proms = [];
		const shape = value.shape;
		const abortEarly = ctx?.abortEarly;
		let seen = payload.issues.length;
		for (const key of value.allKeys) {
			if (abortEarly && payload.issues.length !== seen) {
				if (aborted(payload, seen)) break;
				seen = payload.issues.length;
			}
			if (key === "__proto__") continue;
			const el = shape[key];
			const optin = el._zod.optin;
			const optout = el._zod.optout;
			const r = el._zod.run({
				value: input[key],
				issues: []
			}, ctx);
			if (r instanceof Promise) proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, optin, optout)));
			else handlePropertyResult(r, payload, key, input, optin, optout);
		}
		if (!catchall) return proms.length ? Promise.all(proms).then(() => payload) : payload;
		return handleCatchall(proms, input, payload, ctx, _normalized.value, inst, abortEarly === true);
	};
});
const $ZodObjectJIT = /*@__PURE__*/ $constructor("$ZodObjectJIT", (inst, def) => {
	$ZodObject.init(inst, def);
	const superParse = inst._zod.parse;
	const _normalized = cached(() => normalizeDef(def));
	const memo = globalConfig.memoizer;
	const generateFastpass = (shape) => {
		const normalized = _normalized.value;
		const syms = normalized.symbolKeys;
		const doc = new Doc(["payload", "ctx"], {
			shape,
			inst,
			memo,
			syms
		});
		const parseStr = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
		const prefixStr = (id, k) => `
          let ${id}_ab = false;
          for (let i = 0; i < ${id}.issues.length; i++) {
            const iss = ${id}.issues[i];
            iss.path = iss.path ? [${k}, ...iss.path] : [${k}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${id}_ab = true;
          }
          if (${id}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
		doc.write(`const input = payload.value;`);
		const ids = Object.create(null);
		let counter = 0;
		for (const key of normalized.allKeys) ids[key] = `key_${counter++}`;
		doc.write(memo ? `const newResult = memo.alloc(inst, payload, {}, ctx);` : `const newResult = {};`);
		for (const key of normalized.allKeys) {
			if (key === "__proto__") continue;
			const id = ids[key];
			const k = typeof key === "symbol" ? `syms[${syms.indexOf(key)}]` : esc(key);
			const isPresent = `${k} in input`;
			const schema = shape[key];
			const optin = schema?._zod?.optin;
			const isOptionalIn = optin !== void 0;
			const isOptionalOut = schema?._zod?.optout === "optional";
			doc.write(`const ${id} = ${parseStr(k)};`);
			if (isOptionalIn && isOptionalOut) {
				const assign = optin === "optional" ? `${id}_present` : `${id}.value !== undefined || ${id}_present`;
				doc.write(`
        const ${id}_present = ${isPresent};
        if (!${id}.issues.length || ${id}_present) {
          if (${id}.issues.length) {${prefixStr(id, k)}
          }

          if (${assign}) {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
			} else if (!isOptionalIn) doc.write(`
        const ${id}_present = ${isPresent};
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${id}_present) {
          newResult[${k}] = ${id}.value;
        }

      `);
			else {
				doc.write(`
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
      `);
				if (optin === "defaulted") doc.write(`newResult[${k}] = ${id}.value;`);
				else doc.write(`
        if (${id}.value !== undefined || ${isPresent}) {
          newResult[${k}] = ${id}.value;
        }
      `);
			}
		}
		doc.write(`payload.value = newResult;`);
		doc.write(`return payload;`);
		return doc.compile();
	};
	let fastpass;
	const isObject$2 = isObject;
	const jit = !globalConfig.jitless;
	const fastEnabled = jit && allowsEval.value;
	const catchall = def.catchall;
	let value;
	inst._zod.parse = (payload, ctx) => {
		value ?? (value = _normalized.value);
		const input = payload.value;
		if (!isObject$2(input)) {
			payload.issues.push({
				expected: "object",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
			if (!fastpass) fastpass = generateFastpass(def.shape);
			payload = fastpass(payload, ctx);
			if (!catchall) return payload;
			return handleCatchall([], input, payload, ctx, value, inst, ctx?.abortEarly === true);
		}
		return superParse(payload, ctx);
	};
});
function handleUnionResults(results, final, inst, ctx) {
	for (const result of results) if (result.issues.length === 0) {
		final.value = result.value;
		return final;
	}
	const nonaborted = results.filter((r) => !aborted(r));
	if (nonaborted.length === 1) {
		final.value = nonaborted[0].value;
		return nonaborted[0];
	}
	final.issues.push({
		code: "invalid_union",
		input: final.value,
		inst,
		errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
	});
	return final;
}
const $ZodUnion = /*@__PURE__*/ $constructor("$ZodUnion", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : zod.def.options.some((o) => o._zod.optin !== void 0) ? "optional" : void 0);
	defineLazyInternal(inst, "optout", (zod) => zod.def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0);
	defineLazyInternal(inst, "values", (zod) => {
		if (zod.def.options.every((o) => o._zod.values)) return new Set(zod.def.options.flatMap((option) => Array.from(option._zod.values)));
	});
	defineLazyInternal(inst, "pattern", (zod) => {
		if (zod.def.options.every((o) => o._zod.pattern)) {
			const patterns = zod.def.options.map((o) => o._zod.pattern);
			return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
		}
	});
	const first = def.options.length === 1 ? def.options[0]._zod.run : null;
	inst._zod.parse = (payload, ctx) => {
		if (first) return first(payload, ctx);
		let async = false;
		const results = [];
		for (const option of def.options) {
			const result = option._zod.run({
				value: payload.value,
				issues: []
			}, ctx);
			if (result instanceof Promise) {
				results.push(result);
				async = true;
			} else {
				if (result.issues.length === 0) return result;
				results.push(result);
			}
		}
		if (!async) return handleUnionResults(results, payload, inst, ctx);
		return Promise.all(results).then((results) => {
			return handleUnionResults(results, payload, inst, ctx);
		});
	};
});
function discriminatorMap(def) {
	const map = /* @__PURE__ */ new Map();
	for (const option of def.options) {
		const values = option._zod.propValues?.[def.discriminator];
		if (!values || values.size === 0) throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(option)}"`);
		for (const value of values) if (map.has(value)) {
			if (value !== void 0) throw new Error(`Duplicate discriminator value "${String(value)}"`);
			map.set(value, null);
		} else map.set(value, option);
	}
	return map;
}
const $ZodDiscriminatedUnion = /*@__PURE__*/ $constructor("$ZodDiscriminatedUnion", (inst, def) => {
	def.inclusive = false;
	$ZodUnion.init(inst, def);
	const _super = inst._zod.parse;
	defineLazyInternal(inst, "propValues", (zod) => {
		const propValues = {};
		let undefinedCount = 0;
		for (const option of zod.def.options) {
			const pv = option._zod.propValues;
			if (!pv || Object.keys(pv).length === 0) throw new Error(`Invalid discriminated union option at index "${zod.def.options.indexOf(option)}"`);
			if (pv[zod.def.discriminator]?.has(void 0)) undefinedCount++;
			for (const [k, v] of Object.entries(pv)) {
				if (!Object.prototype.hasOwnProperty.call(propValues, k)) assignProp(propValues, k, /* @__PURE__ */ new Set());
				for (const val of v) propValues[k].add(val);
			}
		}
		if (!zod.def.unionFallback && undefinedCount > 1) propValues[zod.def.discriminator]?.delete(void 0);
		return propValues;
	});
	def.options.forEach((option, i) => {
		const propShape = rawShape(option._zod.def);
		if (propShape && !Object.prototype.hasOwnProperty.call(propShape, def.discriminator)) throw new Error(`Invalid discriminated union option at index "${i}"`);
	});
	const disc = cached(() => discriminatorMap(def));
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!isObject(input)) {
			payload.issues.push({
				code: "invalid_type",
				expected: "object",
				input,
				inst
			});
			return payload;
		}
		const value = input?.[def.discriminator];
		const opt = disc.value.get(value);
		if (opt && (value !== void 0 || ctx.direction !== "backward")) return opt._zod.run(payload, ctx);
		if (def.unionFallback || ctx.direction === "backward") return _super(payload, ctx);
		payload.issues.push({
			code: "invalid_union",
			errors: [],
			note: "No matching discriminator",
			discriminator: def.discriminator,
			options: Array.from(disc.value.keys()).filter((value) => disc.value.get(value) !== null),
			input,
			path: [def.discriminator],
			inst
		});
		return payload;
	};
});
const $ZodIntersection = /*@__PURE__*/ $constructor("$ZodIntersection", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		const left = def.left._zod.run({
			value: input,
			issues: []
		}, ctx);
		const right = def.right._zod.run({
			value: input,
			issues: []
		}, ctx);
		if (left instanceof Promise || right instanceof Promise) return Promise.all([left, right]).then(([left, right]) => {
			return handleIntersectionResults(payload, left, right);
		});
		return handleIntersectionResults(payload, left, right);
	};
});
function mergeValues(a, b) {
	if (a === b) return {
		valid: true,
		data: a
	};
	if (a instanceof Date && b instanceof Date && +a === +b) return {
		valid: true,
		data: a
	};
	if (isPlainObject(a) && isPlainObject(b)) {
		const bKeys = Object.keys(b);
		const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
		const newObj = {
			...a,
			...b
		};
		if (Object.prototype.hasOwnProperty.call(newObj, "__proto__")) delete newObj.__proto__;
		for (const key of sharedKeys) {
			if (key === "__proto__") continue;
			const sharedValue = mergeValues(a[key], b[key]);
			if (!sharedValue.valid) return {
				valid: false,
				mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
			};
			newObj[key] = sharedValue.data;
		}
		return {
			valid: true,
			data: newObj
		};
	}
	if (Array.isArray(a) && Array.isArray(b)) {
		if (a.length !== b.length) return {
			valid: false,
			mergeErrorPath: []
		};
		const newArray = [];
		for (let index = 0; index < a.length; index++) {
			const sharedValue = mergeValues(a[index], b[index]);
			if (!sharedValue.valid) return {
				valid: false,
				mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
			};
			newArray.push(sharedValue.data);
		}
		return {
			valid: true,
			data: newArray
		};
	}
	return {
		valid: false,
		mergeErrorPath: []
	};
}
function handleIntersectionResults(result, left, right) {
	const unrecKeys = /* @__PURE__ */ new Map();
	let unrecIssue;
	const keyIssues = /* @__PURE__ */ new Map();
	const collect = (iss, side) => {
		let keys;
		if (iss.code === "unrecognized_keys" && !iss.path?.length) {
			unrecIssue ?? (unrecIssue = iss);
			keys = iss.keys;
		} else if (iss.code === "invalid_key" && iss.origin === "record" && iss.path?.length === 1) {
			const k = String(iss.path[0]);
			if (!keyIssues.has(k)) keyIssues.set(k, iss);
			keys = [k];
		} else return false;
		for (const k of keys) {
			if (!unrecKeys.has(k)) unrecKeys.set(k, {});
			unrecKeys.get(k)[side] = true;
		}
		return true;
	};
	for (const iss of left.issues) if (!collect(iss, "l")) result.issues.push(iss);
	for (const iss of right.issues) if (!collect(iss, "r")) result.issues.push(iss);
	const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
	if (bothKeys.length) {
		const aggregated = unrecIssue ? bothKeys.filter((k) => unrecIssue.keys.includes(k)) : [];
		if (aggregated.length) result.issues.push({
			...unrecIssue,
			keys: aggregated
		});
		for (const k of bothKeys) if (!aggregated.includes(k) && keyIssues.has(k)) result.issues.push(keyIssues.get(k));
	}
	const merged = mergeValues(left.value, right.value);
	if (!merged.valid) {
		if (aborted(result)) return result;
		throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(merged.mergeErrorPath)}`);
	}
	result.value = merged.data;
	return result;
}
const $ZodRecord = /*@__PURE__*/ $constructor("$ZodRecord", (inst, def) => {
	$ZodType.init(inst, def);
	const memo = globalConfig.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!isPlainObject(input)) {
			payload.issues.push({
				expected: "record",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		const proms = [];
		const values = def.keyType._zod.values;
		if (values && !def.partial) {
			payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
			const recordKeys = /* @__PURE__ */ new Set();
			for (const key of values) if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
				recordKeys.add(typeof key === "number" ? key.toString() : key);
				if (key === "__proto__") continue;
				const keyResult = def.keyType._zod.run({
					value: key,
					issues: []
				}, ctx);
				if (keyResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
				if (keyResult.issues.length) {
					payload.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
						input: key,
						path: [key],
						inst
					});
					continue;
				}
				const outKey = keyResult.value;
				if (outKey === "__proto__") continue;
				const result = def.valueType._zod.run({
					value: input[key],
					issues: []
				}, ctx);
				if (result instanceof Promise) proms.push(result.then((result) => {
					if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
					payload.value[outKey] = result.value;
				}));
				else {
					if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
					payload.value[outKey] = result.value;
				}
			}
			let unrecognized;
			for (const key in input) if (!recordKeys.has(key)) {
				if (def.mode === "loose") {
					if (key === "__proto__") continue;
					payload.value[key] = input[key];
				} else {
					unrecognized = unrecognized ?? [];
					unrecognized.push(key);
				}
			}
			if (unrecognized && unrecognized.length > 0) payload.issues.push({
				code: "unrecognized_keys",
				input,
				inst,
				keys: unrecognized,
				continue: true
			});
		} else {
			payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
			let unrecognized;
			for (const key of Reflect.ownKeys(input)) {
				if (key === "__proto__") continue;
				if (!Object.prototype.propertyIsEnumerable.call(input, key)) continue;
				let keyResult = def.keyType._zod.run({
					value: key,
					issues: []
				}, ctx);
				if (keyResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
				if (typeof key === "string" && number$1.test(key) && keyResult.issues.length) {
					const retryResult = def.keyType._zod.run({
						value: Number(key),
						issues: []
					}, ctx);
					if (retryResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
					if (retryResult.issues.length === 0) keyResult = retryResult;
				}
				if (keyResult.issues.length) {
					if (def.mode === "loose") payload.value[key] = input[key];
					else if (values) {
						unrecognized = unrecognized ?? [];
						unrecognized.push(key);
					} else payload.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
						input: key,
						path: [key],
						inst
					});
					continue;
				}
				const outKey = keyResult.value;
				if (outKey === "__proto__") continue;
				const result = def.valueType._zod.run({
					value: input[key],
					issues: []
				}, ctx);
				if (result instanceof Promise) proms.push(result.then((result) => {
					if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
					payload.value[outKey] = result.value;
				}));
				else {
					if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
					payload.value[outKey] = result.value;
				}
			}
			if (unrecognized && unrecognized.length > 0) payload.issues.push({
				code: "unrecognized_keys",
				input,
				inst,
				keys: unrecognized,
				continue: true
			});
		}
		if (proms.length) return Promise.all(proms).then(() => payload);
		return payload;
	};
});
const $ZodEnum = /*@__PURE__*/ $constructor("$ZodEnum", (inst, def) => {
	$ZodType.init(inst, def);
	const values = getEnumValues(def.entries);
	const valuesSet = new Set(values);
	inst._zod.values = valuesSet;
	defineLazyInternal(inst, "pattern", (zod) => {
		const patternValues = getEnumValues(zod.def.entries).filter((k) => propertyKeyTypes.has(typeof k));
		return new RegExp(patternValues.length ? `^(${patternValues.map((o) => escapeRegex(o.toString())).join("|")})$` : "^[^\\s\\S]$");
	});
	inst._zod.parse = (payload, _ctx) => {
		const input = payload.value;
		if (valuesSet.has(input)) return payload;
		payload.issues.push({
			code: "invalid_value",
			values,
			input,
			inst
		});
		return payload;
	};
});
const $ZodLiteral = /*@__PURE__*/ $constructor("$ZodLiteral", (inst, def) => {
	$ZodType.init(inst, def);
	const values = new Set(def.values);
	inst._zod.values = values;
	defineLazyInternal(inst, "pattern", (zod) => {
		const vals = zod.def.values;
		return new RegExp(vals.length ? `^(${vals.map((o) => typeof o === "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$` : "^[^\\s\\S]$");
	});
	inst._zod.parse = (payload, _ctx) => {
		const input = payload.value;
		if (values.has(input)) return payload;
		payload.issues.push({
			code: "invalid_value",
			values: def.values,
			input,
			inst
		});
		return payload;
	};
});
const $ZodTransform = /*@__PURE__*/ $constructor("$ZodTransform", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.optin = "optional";
	globalConfig.memoizer?.guard(inst);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") throw new $ZodEncodeError(inst.constructor.name);
		const _out = def.transform(payload.value, payload);
		if (ctx.async) return (_out instanceof Promise ? _out : Promise.resolve(_out)).then((output) => {
			payload.value = output;
			return payload;
		});
		if (_out instanceof Promise) throw new $ZodAsyncError();
		payload.value = _out;
		return payload;
	};
});
function handleOptionalResult(payload, result) {
	payload.value = result.issues.length ? void 0 : result.value;
	return payload;
}
const $ZodOptional = /*@__PURE__*/ $constructor("$ZodOptional", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
	inst._zod.optout = "optional";
	defineLazyInternal(inst, "values", (zod) => {
		const values = zod.def.innerType._zod.values;
		return values ? /* @__PURE__ */ new Set([...values, void 0]) : void 0;
	});
	defineLazyInternal(inst, "pattern", (zod) => {
		const pattern = zod.def.innerType._zod.pattern;
		return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : void 0;
	});
	inst._zod.parse = (payload, ctx) => {
		if (payload.value === void 0) {
			if (def.innerType._zod.optin !== "defaulted") return payload;
			const result = def.innerType._zod.run({
				value: payload.value,
				issues: []
			}, ctx);
			if (result instanceof Promise) return result.then((result) => handleOptionalResult(payload, result));
			return handleOptionalResult(payload, result);
		}
		return def.innerType._zod.run(payload, ctx);
	};
});
const $ZodExactOptional = /*@__PURE__*/ $constructor("$ZodExactOptional", (inst, def) => {
	$ZodOptional.init(inst, def);
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	defineLazyInternal(inst, "pattern", (zod) => zod.def.innerType._zod.pattern);
	inst._zod.parse = (payload, ctx) => {
		return def.innerType._zod.run(payload, ctx);
	};
});
const $ZodNullable = /*@__PURE__*/ $constructor("$ZodNullable", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin);
	defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
	defineLazyInternal(inst, "pattern", (zod) => {
		const pattern = zod.def.innerType._zod.pattern;
		return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : void 0;
	});
	defineLazyInternal(inst, "values", (zod) => {
		return zod.def.innerType._zod.values ? /* @__PURE__ */ new Set([...zod.def.innerType._zod.values, null]) : void 0;
	});
	inst._zod.parse = (payload, ctx) => {
		if (payload.value === null) return payload;
		return def.innerType._zod.run(payload, ctx);
	};
});
const $ZodDefault = /*@__PURE__*/ $constructor("$ZodDefault", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.optin = "defaulted";
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		if (payload.value === void 0) {
			payload.value = def.defaultValue;
			/**
			* $ZodDefault returns the default value immediately in forward direction.
			* It doesn't pass the default value into the validator ("prefault"). There's no reason to pass the default value through validation. The validity of the default is enforced by TypeScript statically. Otherwise, it's the responsibility of the user to ensure the default is valid. In the case of pipes with divergent in/out types, you can specify the default on the `in` schema of your ZodPipe to set a "prefault" for the pipe.   */
			return payload;
		}
		const result = def.innerType._zod.run(payload, ctx);
		if (result instanceof Promise) return result.then((result) => handleDefaultResult(result, def));
		return handleDefaultResult(result, def);
	};
});
function handleDefaultResult(payload, def) {
	if (payload.value === void 0) payload.value = def.defaultValue;
	return payload;
}
const $ZodPrefault = /*@__PURE__*/ $constructor("$ZodPrefault", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.optin = "defaulted";
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		if (payload.value === void 0) payload.value = def.defaultValue;
		return def.innerType._zod.run(payload, ctx);
	};
});
const $ZodNonOptional = /*@__PURE__*/ $constructor("$ZodNonOptional", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "values", (zod) => {
		const v = zod.def.innerType._zod.values;
		return v ? new Set([...v].filter((x) => x !== void 0)) : void 0;
	});
	inst._zod.parse = (payload, ctx) => {
		const result = def.innerType._zod.run(payload, ctx);
		if (result instanceof Promise) return result.then((result) => handleNonOptionalResult(result, inst));
		return handleNonOptionalResult(result, inst);
	};
});
function handleNonOptionalResult(payload, inst) {
	if (!payload.issues.length && payload.value === void 0) payload.issues.push({
		code: "invalid_type",
		expected: "nonoptional",
		input: payload.value,
		inst
	});
	return payload;
}
function handleCatchResult(payload, result, def, ctx) {
	if (!result.issues.length) {
		payload.value = result.value;
		if (result.memo) payload.memo = true;
		return payload;
	}
	payload.value = def.catchValue({
		...result,
		value: payload.value,
		error: { issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config())) },
		input: payload.value
	});
	return payload;
}
const $ZodCatch = /*@__PURE__*/ $constructor("$ZodCatch", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
	defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		const result = def.innerType._zod.run({
			value: payload.value,
			issues: []
		}, ctx);
		if (result instanceof Promise) return result.then((result) => handleCatchResult(payload, result, def, ctx));
		return handleCatchResult(payload, result, def, ctx);
	};
});
const $ZodPipe = /*@__PURE__*/ $constructor("$ZodPipe", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "values", (zod) => zod.def.in._zod.values);
	defineLazyInternal(inst, "optin", (zod) => zod.def.in._zod.optin);
	defineLazyInternal(inst, "optout", (zod) => zod.def.out._zod.optout);
	defineLazyInternal(inst, "propValues", (zod) => zod.def.in._zod.propValues);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") {
			const right = def.out._zod.run(payload, ctx);
			if (right instanceof Promise) return right.then((right) => handlePipeResult(right, def.in, ctx));
			return handlePipeResult(right, def.in, ctx);
		}
		const left = def.in._zod.run(payload, ctx);
		if (left instanceof Promise) return left.then((left) => handlePipeResult(left, def.out, ctx));
		return handlePipeResult(left, def.out, ctx);
	};
});
function handlePipeResult(left, next, ctx) {
	if (left.issues.some((iss) => iss.code !== "unrecognized_keys")) {
		left.aborted = true;
		return left;
	}
	return next._zod.run({
		value: left.value,
		issues: left.issues
	}, ctx);
}
const $ZodReadonly = /*@__PURE__*/ $constructor("$ZodReadonly", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "propValues", (zod) => zod.def.innerType._zod.propValues);
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType?._zod?.optin);
	defineLazyInternal(inst, "optout", (zod) => zod.def.innerType?._zod?.optout);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		const result = def.innerType._zod.run(payload, ctx);
		if (result instanceof Promise) return result.then(handleReadonlyResult);
		return handleReadonlyResult(result);
	};
});
function handleReadonlyResult(payload) {
	if (!payload.memo) payload.value = Object.freeze(payload.value);
	return payload;
}
const $ZodLazy = /*@__PURE__*/ $constructor("$ZodLazy", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazy(inst._zod, "innerType", () => {
		const d = def;
		if (!d._cachedInner) d._cachedInner = def.getter();
		return d._cachedInner;
	});
	defineLazyInternal(inst, "pattern", (zod) => zod.innerType?._zod?.pattern);
	defineLazyInternal(inst, "propValues", (zod) => zod.innerType?._zod?.propValues);
	defineLazyInternal(inst, "optin", (zod) => zod.innerType?._zod?.optin ?? void 0);
	defineLazyInternal(inst, "optout", (zod) => zod.innerType?._zod?.optout ?? void 0);
	inst._zod.parse = (payload, ctx) => {
		return inst._zod.innerType._zod.run(payload, ctx);
	};
});
const $ZodCustom = /*@__PURE__*/ $constructor("$ZodCustom", (inst, def) => {
	$ZodCheck.init(inst, def);
	$ZodType.init(inst, def);
	inst._zod.parse = (payload, _) => {
		return payload;
	};
	inst._zod.check = (payload) => {
		const input = payload.value;
		const r = def.fn(input);
		if (r instanceof Promise) return r.then((r) => handleRefineResult(r, payload, input, inst));
		handleRefineResult(r, payload, input, inst);
	};
});
function handleRefineResult(result, payload, input, inst) {
	if (!result) {
		const _iss = {
			code: "custom",
			input,
			inst,
			path: [...inst._zod.def.path ?? []],
			continue: !inst._zod.def.abort
		};
		if (inst._zod.def.params) _iss.params = inst._zod.def.params;
		payload.issues.push(issue(_iss));
	}
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/memoizer.js
var $ZodCyclicError = class extends Error {
	constructor() {
		super(`Cannot parse a reference cycle that closes through a transform`);
		this.name = "ZodCyclicError";
	}
};
/** Keyed off the context object every schema in one parse call already shares. */
const STATE = "~memo";
const NO_ISSUES = [];
function isRef(value) {
	return value !== null && typeof value === "object";
}
function cloneIssues(issues) {
	return issues.map((iss) => iss.path ? {
		...iss,
		path: iss.path.slice()
	} : { ...iss });
}
const recursive = /*@__PURE__*/ new WeakMap();
/** What the walk established, in order of certainty: ordered so the strongest answer among children wins. */
const NONE = 0;
const ASSUMED = 1;
const PROVEN = 2;
/** Whether this schema's subtree contains a cycle, so one parse can re-enter it. */
function isRecursive(inst, stack, resolve) {
	const cached = recursive.get(inst);
	if (cached !== void 0) return cached ? PROVEN : NONE;
	if (stack.has(inst)) return PROVEN;
	stack.add(inst);
	let result = NONE;
	const check = (child) => {
		if (result !== PROVEN && child?._zod) {
			const answer = isRecursive(child, stack, resolve);
			if (answer > result) result = answer;
		}
	};
	const shape = (sh, spread) => {
		let answer = NONE;
		for (const key of Reflect.ownKeys(sh)) {
			const desc = Object.getOwnPropertyDescriptor(sh, key);
			if (spread && !desc.enumerable) continue;
			const child = desc.get ? ASSUMED : desc.value?._zod ? isRecursive(desc.value, stack, resolve) : NONE;
			if (child > answer) answer = child;
		}
		return answer;
	};
	const merge = (answer) => {
		if (answer > result) result = answer;
	};
	const def = inst._zod.def;
	switch (def.type) {
		case "object": {
			const raw = rawShape(def);
			merge(raw ? shape(raw, true) : ASSUMED);
			check(def.catchall);
			break;
		}
		case "array":
			check(def.element);
			break;
		case "tuple":
			for (const el of def.items) check(el);
			check(def.rest);
			break;
		case "record":
		case "map":
			check(def.keyType);
			check(def.valueType);
			break;
		case "set":
			check(def.valueType);
			break;
		case "union":
			for (const el of def.options) check(el);
			break;
		case "intersection":
			check(def.left);
			check(def.right);
			break;
		case "optional":
		case "nullable":
		case "default":
		case "prefault":
		case "catch":
		case "readonly":
		case "nonoptional":
		case "promise":
		case "success":
			check(def.innerType);
			break;
		case "pipe":
			check(def.in);
			check(def.out);
			break;
		case "function":
			check(def.input);
			check(def.output);
			break;
		case "lazy": {
			const inner = def._cachedInner ?? (resolve ? inst._zod.innerType : void 0);
			merge(inner ? isRecursive(inner, stack, false) : ASSUMED);
			break;
		}
		case "template_literal":
		case "string":
		case "number":
		case "int":
		case "boolean":
		case "bigint":
		case "symbol":
		case "undefined":
		case "null":
		case "void":
		case "never":
		case "any":
		case "unknown":
		case "date":
		case "nan":
		case "enum":
		case "literal":
		case "file":
		case "transform":
		case "custom": break;
		default: for (const key in def) {
			const desc = Object.getOwnPropertyDescriptor(def, key);
			if (!desc || desc.get) continue;
			const value = desc.value;
			if (!value || typeof value !== "object") continue;
			if (value._zod) check(value);
			else if (Array.isArray(value)) for (const el of value) check(el);
		}
	}
	stack.delete(inst);
	return settle(inst, result);
}
/** An assumed answer must not outlive the resolution that settles it, so only a certain one is cached. */
function settle(inst, answer) {
	if (answer !== ASSUMED) recursive.set(inst, answer === PROVEN);
	return answer;
}
function bucketFor(state, inst) {
	let bucket = state.buckets.get(inst);
	if (!bucket) {
		bucket = /* @__PURE__ */ new WeakMap();
		state.buckets.set(inst, bucket);
	}
	return bucket;
}
let handoff;
const open = [];
const memo = {
	alloc(_inst, payload, empty) {
		const bucket = handoff;
		if (!bucket) return empty;
		handoff = void 0;
		const entry = {
			value: empty,
			issues: null
		};
		bucket.set(payload.value, entry);
		open.push(entry);
		return empty;
	},
	guard(inst) {
		var _a;
		(_a = inst._zod).deferred ?? (_a.deferred = []);
		inst._zod.deferred.push(() => {
			const base = inst._zod.parse;
			const wrapped = (payload, ctx) => {
				if (ctx.direction !== "backward" && isBackEdge(ctx, payload.value)) throw new $ZodCyclicError();
				return base(payload, ctx);
			};
			inst._zod.parse = wrapped;
			if (inst._zod.run === base) inst._zod.run = wrapped;
		});
	},
	attach(inst) {
		var _a;
		let isRecursiveInst;
		let rechecked = false;
		let lastCtx;
		let lastBucket;
		(_a = inst._zod).deferred ?? (_a.deferred = []);
		inst._zod.deferred.push(() => {
			const base = inst._zod.parse;
			const wrapped = (payload, ctx) => {
				if (isRecursiveInst === void 0) {
					const walked = isRecursive(inst, /* @__PURE__ */ new Set(), false);
					if (walked === NONE) {
						inst._zod.parse = base;
						if (inst._zod.run === wrapped) inst._zod.run = base;
						return base(payload, ctx);
					}
					if (walked === PROVEN || rechecked) isRecursiveInst = true;
					else rechecked = true;
				}
				const input = payload.value;
				if (!isRef(input)) return base(payload, ctx);
				let state = ctx[STATE];
				if (!state) {
					state = {
						buckets: /* @__PURE__ */ new WeakMap(),
						backEdges: void 0
					};
					ctx[STATE] = state;
				}
				let bucket;
				if (lastCtx === ctx) bucket = lastBucket;
				else {
					bucket = bucketFor(state, inst);
					lastCtx = ctx;
					lastBucket = bucket;
				}
				const hit = bucket.get(input);
				if (hit) {
					payload.value = hit.value;
					if (hit.issues) {
						if (hit.issues.length) payload.issues.push(...cloneIssues(hit.issues));
					} else {
						payload.memo = true;
						state.backEdges ?? (state.backEdges = /* @__PURE__ */ new WeakSet());
						state.backEdges.add(hit.value);
					}
					return payload;
				}
				handoff = bucket;
				const depth = open.length;
				const result = base(payload, ctx);
				handoff = void 0;
				const entry = open.length > depth ? open.pop() : void 0;
				if (result instanceof Promise) return result.then((r) => {
					if (entry) entry.issues = r.issues.length ? cloneIssues(r.issues) : NO_ISSUES;
					return r;
				});
				if (entry) entry.issues = result.issues.length ? cloneIssues(result.issues) : NO_ISSUES;
				return result;
			};
			inst._zod.parse = wrapped;
			if (inst._zod.run === base) inst._zod.run = wrapped;
		});
	}
};
/** The memoizer that gives containers cycle support. `zod` installs it by default; `zod/mini` opts in with `config({ memoizer: memoizer() })`. */
function memoizer() {
	return memo;
}
/** Whether this value is a node a back-edge resolved to before it finished. */
function isBackEdge(ctx, value) {
	const backEdges = ctx[STATE]?.backEdges;
	return backEdges !== void 0 && isRef(value) && backEdges.has(value);
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/locales/en.js
const error = () => {
	const Sizable = {
		string: {
			unit: "characters",
			verb: "to have"
		},
		file: {
			unit: "bytes",
			verb: "to have"
		},
		array: {
			unit: "items",
			verb: "to have"
		},
		set: {
			unit: "items",
			verb: "to have"
		},
		map: {
			unit: "entries",
			verb: "to have"
		}
	};
	function getSizing(origin) {
		return Sizable[origin] ?? null;
	}
	const FormatDictionary = {
		regex: "input",
		email: "email address",
		url: "URL",
		emoji: "emoji",
		uuid: "UUID",
		uuidv4: "UUIDv4",
		uuidv6: "UUIDv6",
		nanoid: "nanoid",
		guid: "GUID",
		cuid: "cuid",
		cuid2: "cuid2",
		ulid: "ULID",
		xid: "XID",
		ksuid: "KSUID",
		datetime: "ISO datetime",
		date: "ISO date",
		time: "ISO time",
		duration: "ISO duration",
		ipv4: "IPv4 address",
		ipv6: "IPv6 address",
		mac: "MAC address",
		cidrv4: "IPv4 range",
		cidrv6: "IPv6 range",
		base64: "base64-encoded string",
		base64url: "base64url-encoded string",
		json_string: "JSON string",
		e164: "E.164 number",
		currency_code: "currency code",
		credit_card: "credit card number",
		iban: "IBAN",
		jwt: "JWT",
		template_literal: "input"
	};
	const TypeDictionary = { nan: "NaN" };
	function getTypeName(type, input) {
		if (type === "number" && typeof input === "number" && !Number.isFinite(input)) return String(input);
		return TypeDictionary[type] ?? type;
	}
	return (issue) => {
		switch (issue.code) {
			case "invalid_type": return `Invalid input: expected ${getTypeName(issue.expected)}, received ${getTypeName(parsedType(issue.input), issue.input)}`;
			case "invalid_value":
				if (issue.values.length === 1) return `Invalid input: expected ${stringifyPrimitive(issue.values[0])}`;
				return `Invalid option: expected one of ${joinValues(issue.values, "|")}`;
			case "too_big": {
				const adj = issue.exact ? "exactly " : issue.inclusive ? "<=" : "<";
				const sizing = getSizing(issue.origin);
				if (sizing) return `Too big: expected ${issue.origin ?? "value"} to have ${adj}${issue.maximum.toString()} ${sizing.unit ?? "elements"}`;
				return `Too big: expected ${issue.origin ?? "value"} to be ${adj}${issue.maximum.toString()}`;
			}
			case "too_small": {
				const adj = issue.exact ? "exactly " : issue.inclusive ? ">=" : ">";
				const sizing = getSizing(issue.origin);
				if (sizing) return `Too small: expected ${issue.origin} to have ${adj}${issue.minimum.toString()} ${sizing.unit}`;
				return `Too small: expected ${issue.origin} to be ${adj}${issue.minimum.toString()}`;
			}
			case "invalid_format": {
				const _issue = issue;
				if (_issue.format === "starts_with") return `Invalid string: must start with "${_issue.prefix}"`;
				if (_issue.format === "ends_with") return `Invalid string: must end with "${_issue.suffix}"`;
				if (_issue.format === "includes") return `Invalid string: must include "${_issue.includes}"`;
				if (_issue.format === "regex") return `Invalid string: must match pattern ${_issue.pattern}`;
				return `Invalid ${FormatDictionary[_issue.format] ?? issue.format}`;
			}
			case "not_multiple_of": return `Invalid number: must be a multiple of ${issue.divisor}`;
			case "unrecognized_keys": return `Unrecognized key${issue.keys.length > 1 ? "s" : ""}: ${joinValues(issue.keys, ", ")}`;
			case "invalid_key": return `Invalid key in ${issue.origin}`;
			case "invalid_union":
				if (issue.options && Array.isArray(issue.options) && issue.options.length > 0) return `Invalid discriminator value. Expected ${issue.options.map((o) => `'${o}'`).join(" | ")}`;
				if (issue.inclusive === false) return "Invalid input: more than one option matched";
				return "Invalid input";
			case "invalid_element": return `Invalid value in ${issue.origin}`;
			default: return `Invalid input`;
		}
	};
};
function en_default() {
	return { localeError: error() };
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/registries.js
var _a;
var $ZodRegistry = class {
	constructor() {
		this._map = /* @__PURE__ */ new WeakMap();
		this._idmap = /* @__PURE__ */ new Map();
	}
	add(schema, ..._meta) {
		const meta = _meta[0];
		this._map.set(schema, meta);
		if (meta && typeof meta === "object" && "id" in meta) this._idmap.set(meta.id, schema);
		return this;
	}
	clear() {
		this._map = /* @__PURE__ */ new WeakMap();
		this._idmap = /* @__PURE__ */ new Map();
		return this;
	}
	remove(schema) {
		const meta = this._map.get(schema);
		if (meta && typeof meta === "object" && "id" in meta) this._idmap.delete(meta.id);
		this._map.delete(schema);
		return this;
	}
	get(schema) {
		const p = schema._zod.parent;
		if (p) {
			const pm = { ...this.get(p) ?? {} };
			delete pm.id;
			const f = {
				...pm,
				...this._map.get(schema)
			};
			return Object.keys(f).length ? f : void 0;
		}
		return this._map.get(schema);
	}
	has(schema) {
		return this._map.has(schema);
	}
};
function registry() {
	return new $ZodRegistry();
}
(_a = globalThis).__zod_globalRegistry ?? (_a.__zod_globalRegistry = registry());
const globalRegistry = globalThis.__zod_globalRegistry;
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/api.js
function snapshotChecks(def) {
	if (def.checks) def.checks = [...def.checks];
	return def;
}
// @__NO_SIDE_EFFECTS__
function _string(Class, params) {
	return new Class(snapshotChecks({
		type: "string",
		...normalizeParams(params)
	}));
}
// @__NO_SIDE_EFFECTS__
function _email(Class, params) {
	return new Class({
		type: "string",
		format: "email",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _guid(Class, params) {
	return new Class({
		type: "string",
		format: "guid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuid(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuidv4(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		version: "v4",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuidv6(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		version: "v6",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuidv7(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		version: "v7",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _url(Class, params) {
	return new Class({
		type: "string",
		format: "url",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _emoji(Class, params) {
	return new Class({
		type: "string",
		format: "emoji",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _nanoid(Class, params) {
	return new Class({
		type: "string",
		format: "nanoid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link _cuid2} instead.
* See https://github.com/paralleldrive/cuid.
*/
// @__NO_SIDE_EFFECTS__
function _cuid(Class, params) {
	return new Class({
		type: "string",
		format: "cuid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _cuid2(Class, params) {
	return new Class({
		type: "string",
		format: "cuid2",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ulid(Class, params) {
	return new Class({
		type: "string",
		format: "ulid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _xid(Class, params) {
	return new Class({
		type: "string",
		format: "xid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ksuid(Class, params) {
	return new Class({
		type: "string",
		format: "ksuid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ipv4(Class, params) {
	return new Class({
		type: "string",
		format: "ipv4",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ipv6(Class, params) {
	return new Class({
		type: "string",
		format: "ipv6",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _cidrv4(Class, params) {
	return new Class({
		type: "string",
		format: "cidrv4",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _cidrv6(Class, params) {
	return new Class({
		type: "string",
		format: "cidrv6",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _base64(Class, params) {
	return new Class({
		type: "string",
		format: "base64",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _base64url(Class, params) {
	return new Class({
		type: "string",
		format: "base64url",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _e164(Class, params) {
	return new Class({
		type: "string",
		format: "e164",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _jwt(Class, params) {
	return new Class({
		type: "string",
		format: "jwt",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoDateTime(Class, params) {
	return new Class({
		type: "string",
		format: "datetime",
		check: "string_format",
		offset: false,
		local: false,
		precision: null,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoDate(Class, params) {
	return new Class({
		type: "string",
		format: "date",
		check: "string_format",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoTime(Class, params) {
	return new Class({
		type: "string",
		format: "time",
		check: "string_format",
		precision: null,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoDuration(Class, params) {
	return new Class({
		type: "string",
		format: "duration",
		check: "string_format",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _number(Class, params) {
	return new Class(snapshotChecks({
		type: "number",
		checks: [],
		...normalizeParams(params)
	}));
}
// @__NO_SIDE_EFFECTS__
function _int(Class, params) {
	return new Class({
		type: "number",
		check: "number_format",
		abort: false,
		format: "safeint",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _boolean(Class, params) {
	return new Class({
		type: "boolean",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _null$1(Class, params) {
	return new Class({
		type: "null",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _unknown(Class) {
	return new Class({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function _never(Class, params) {
	return new Class({
		type: "never",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _lt(value, params) {
	return new $ZodCheckLessThan({
		check: "less_than",
		...normalizeParams(params),
		value,
		inclusive: false
	});
}
// @__NO_SIDE_EFFECTS__
function _lte(value, params) {
	return new $ZodCheckLessThan({
		check: "less_than",
		...normalizeParams(params),
		value,
		inclusive: true
	});
}
// @__NO_SIDE_EFFECTS__
function _gt(value, params) {
	return new $ZodCheckGreaterThan({
		check: "greater_than",
		...normalizeParams(params),
		value,
		inclusive: false
	});
}
// @__NO_SIDE_EFFECTS__
function _gte(value, params) {
	return new $ZodCheckGreaterThan({
		check: "greater_than",
		...normalizeParams(params),
		value,
		inclusive: true
	});
}
// @__NO_SIDE_EFFECTS__
function _multipleOf(value, params) {
	return new $ZodCheckMultipleOf({
		check: "multiple_of",
		...normalizeParams(params),
		value
	});
}
// @__NO_SIDE_EFFECTS__
function _maxLength(maximum, params) {
	return new $ZodCheckMaxLength({
		check: "max_length",
		...normalizeParams(params),
		maximum
	});
}
// @__NO_SIDE_EFFECTS__
function _minLength(minimum, params) {
	return new $ZodCheckMinLength({
		check: "min_length",
		...normalizeParams(params),
		minimum
	});
}
// @__NO_SIDE_EFFECTS__
function _length(length, params) {
	return new $ZodCheckLengthEquals({
		check: "length_equals",
		...normalizeParams(params),
		length
	});
}
// @__NO_SIDE_EFFECTS__
function _regex(pattern, params) {
	return new $ZodCheckRegex({
		check: "string_format",
		format: "regex",
		...normalizeParams(params),
		pattern
	});
}
// @__NO_SIDE_EFFECTS__
function _lowercase(params) {
	return new $ZodCheckLowerCase({
		check: "string_format",
		format: "lowercase",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uppercase(params) {
	return new $ZodCheckUpperCase({
		check: "string_format",
		format: "uppercase",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _includes(includes, params) {
	return new $ZodCheckIncludes({
		check: "string_format",
		format: "includes",
		...normalizeParams(params),
		includes
	});
}
// @__NO_SIDE_EFFECTS__
function _startsWith(prefix, params) {
	return new $ZodCheckStartsWith({
		check: "string_format",
		format: "starts_with",
		...normalizeParams(params),
		prefix
	});
}
// @__NO_SIDE_EFFECTS__
function _endsWith(suffix, params) {
	return new $ZodCheckEndsWith({
		check: "string_format",
		format: "ends_with",
		...normalizeParams(params),
		suffix
	});
}
// @__NO_SIDE_EFFECTS__
function _overwrite(tx) {
	return new $ZodCheckOverwrite({
		check: "overwrite",
		tx
	});
}
// @__NO_SIDE_EFFECTS__
function _normalize(form) {
	return /* @__PURE__ */ _overwrite((input) => input.normalize(form));
}
// @__NO_SIDE_EFFECTS__
function _trim() {
	return /* @__PURE__ */ _overwrite((input) => input.trim());
}
// @__NO_SIDE_EFFECTS__
function _toLowerCase() {
	return /* @__PURE__ */ _overwrite((input) => input.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function _toUpperCase() {
	return /* @__PURE__ */ _overwrite((input) => input.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function _slugify() {
	return /* @__PURE__ */ _overwrite((input) => slugify(input));
}
// @__NO_SIDE_EFFECTS__
function _array(Class, element, params) {
	return new Class({
		type: "array",
		element,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _refine(Class, fn, _params) {
	return new Class({
		type: "custom",
		check: "custom",
		fn,
		...normalizeParams(_params)
	});
}
// @__NO_SIDE_EFFECTS__
function _superRefine(fn, params) {
	const ch = /* @__PURE__ */ _check((payload) => {
		payload.addIssue = (issue$2) => {
			if (typeof issue$2 === "string") payload.issues.push(issue(issue$2, payload.value, ch._zod.def));
			else {
				const _issue = issue$2;
				if (_issue.fatal) _issue.continue = false;
				_issue.code ?? (_issue.code = "custom");
				if (!("input" in _issue)) _issue.input = payload.value;
				_issue.inst ?? (_issue.inst = ch);
				_issue.continue ?? (_issue.continue = !ch._zod.def.abort);
				payload.issues.push(issue(_issue));
			}
		};
		return fn(payload.value, payload);
	}, params);
	return ch;
}
// @__NO_SIDE_EFFECTS__
function _check(fn, params) {
	const ch = new $ZodCheck({
		check: "custom",
		...normalizeParams(params)
	});
	ch._zod.check = fn;
	return ch;
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/to-json-schema.js
function assignProps(target, ...sources) {
	for (const source of sources) for (const key of Reflect.ownKeys(source)) if (Object.prototype.propertyIsEnumerable.call(source, key)) assignProp(target, key, source[key]);
	return target;
}
function initializeContext(params) {
	let target = params?.target ?? "draft-2020-12";
	if (target === "draft-4") target = "draft-04";
	if (target === "draft-7") target = "draft-07";
	return {
		processors: params.processors ?? {},
		metadataRegistry: params?.metadata ?? globalRegistry,
		target,
		unrepresentable: params?.unrepresentable ?? "throw",
		override: params?.override ?? (() => {}),
		io: params?.io ?? "output",
		counter: 0,
		seen: /* @__PURE__ */ new Map(),
		sharedDefsExtractedFor: void 0,
		sharedEmitDoneFor: void 0,
		cycles: params?.cycles ?? "ref",
		reused: params?.reused ?? "inline",
		intersections: [],
		deferred: [],
		external: params?.external ?? void 0
	};
}
/**
* Applies the `unrepresentable` setting at a site that has no JSON Schema equivalent. Throws
* `message` unless the setting (or the handler's return value) says otherwise. Returns `true` if a
* custom JSON Schema was written into `json`, in which case the caller must not write its own.
*/
function handleUnrepresentable(schema, ctx, json, params, message) {
	const result = typeof ctx.unrepresentable === "function" ? ctx.unrepresentable({
		zodSchema: schema,
		path: params.path,
		message
	}) : ctx.unrepresentable;
	if (result === "any") return false;
	if (result === void 0 || result === "throw") throw new Error(message);
	Object.assign(json, result);
	return true;
}
function processSchema(schema, ctx, _params = {
	path: [],
	schemaPath: []
}) {
	var _a;
	const def = schema._zod.def;
	const seen = ctx.seen.get(schema);
	if (seen) {
		seen.count++;
		if (_params.schemaPath.includes(schema)) seen.cycle = _params.path;
		return seen.schema;
	}
	const result = {
		schema: {},
		count: 1,
		cycle: void 0,
		path: _params.path
	};
	ctx.seen.set(schema, result);
	ctx.sharedDefsExtractedFor = void 0;
	ctx.sharedEmitDoneFor = void 0;
	const overrideSchema = schema._zod.toJSONSchema?.();
	if (overrideSchema) result.schema = overrideSchema;
	else {
		const params = {
			..._params,
			schemaPath: [..._params.schemaPath, schema],
			path: _params.path
		};
		if (schema._zod.processJSONSchema) schema._zod.processJSONSchema(ctx, result.schema, params);
		else {
			const _json = result.schema;
			const processor = ctx.processors[def.type];
			if (!processor) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
			processor(schema, ctx, _json, params);
		}
		const parent = schema._zod.parent;
		if (parent) {
			if (!result.ref) result.ref = parent;
			processSchema(parent, ctx, params);
			ctx.seen.get(parent).isParent = true;
		}
	}
	const meta = ctx.metadataRegistry.get(schema);
	if (meta) assignProps(result.schema, meta);
	if (ctx.io === "input" && isTransforming(schema)) {
		delete result.schema.examples;
		delete result.schema.default;
	}
	if (ctx.io === "input" && "_prefault" in result.schema) (_a = result.schema).default ?? (_a.default = result.schema._prefault);
	delete result.schema._prefault;
	return ctx.seen.get(schema).schema;
}
function encodeJSONPointerSegment(segment) {
	return segment.replace(/~/g, "~0").replace(/\//g, "~1");
}
function extractDefs(ctx, schema) {
	const root = ctx.seen.get(schema);
	if (!root) throw new Error("Unprocessed schema. This is a bug in Zod.");
	if (ctx.external && ctx.sharedDefsExtractedFor === ctx.external) return;
	const idToSchema = /* @__PURE__ */ new Map();
	for (const entry of ctx.seen.entries()) {
		const id = ctx.metadataRegistry.get(entry[0])?.id;
		if (id) {
			const existing = idToSchema.get(id);
			if (existing && existing !== entry[0]) throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
			idToSchema.set(id, entry[0]);
		}
	}
	const makeURI = (entry) => {
		const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
		if (ctx.external) {
			const externalId = ctx.external.registry.get(entry[0])?.id;
			const uriGenerator = ctx.external.uri ?? ((id) => id);
			if (externalId) return { ref: uriGenerator(externalId) };
			const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
			entry[1].defId = id;
			return {
				defId: id,
				ref: `${uriGenerator("__shared")}#/${defsSegment}/${encodeJSONPointerSegment(id)}`
			};
		}
		const uriPrefix = `#`;
		const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
		if (entry[1] === root && !entry[1].schema.id) return { ref: uriPrefix };
		const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
		return {
			defId,
			ref: defUriPrefix + encodeJSONPointerSegment(defId)
		};
	};
	const extractToDef = (entry) => {
		if (entry[1].schema.$ref) return;
		const seen = entry[1];
		const { ref, defId } = makeURI(entry);
		seen.def = { ...seen.schema };
		if (defId) seen.defId = defId;
		const schema = seen.schema;
		for (const key in schema) delete schema[key];
		schema.$ref = ref;
	};
	if (ctx.cycles === "throw") for (const entry of ctx.seen.entries()) {
		const seen = entry[1];
		if (seen.cycle) throw new Error(`Cycle detected: #/${seen.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
	}
	for (const entry of ctx.seen.entries()) {
		const seen = entry[1];
		if (schema === entry[0]) {
			extractToDef(entry);
			continue;
		}
		if (ctx.external) {
			const ext = ctx.external.registry.get(entry[0])?.id;
			if (schema !== entry[0] && ext) {
				extractToDef(entry);
				continue;
			}
		}
		if (ctx.metadataRegistry.get(entry[0])?.id) {
			extractToDef(entry);
			continue;
		}
		if (seen.cycle) {
			extractToDef(entry);
			continue;
		}
		if (seen.count > 1) {
			if (ctx.reused === "ref") extractToDef(entry);
		}
	}
	if (ctx.external) ctx.sharedDefsExtractedFor = ctx.external;
}
/** Rewrites `anyOf: [{type: "a"}, {type: "b"}]` to `type: ["a", "b"]`, which every JSON Schema draft treats as equivalent and most consumers render far better for the nullable case. Only branches that are a bare type assertion qualify — anything carrying a constraint, `$ref`, `const` or metadata is left alone. Runs after `flattenRef`, so a branch an override decorated or `$defs` extraction turned into a `$ref` is no longer bare and correctly stays in `anyOf`. `oneOf` is excluded: `integer` and `number` overlap, so "exactly one" and "at least one" are not the same there. OpenAPI 3.0 is excluded: its `type` must be a single string. */
function compactTypeUnion(schema) {
	const options = schema.anyOf;
	if (!Array.isArray(options) || options.length === 0 || schema.type !== void 0) return;
	const types = [];
	for (const option of options) {
		if (!option || typeof option !== "object") return;
		compactTypeUnion(option);
		const keys = Object.keys(option);
		if (keys.length !== 1 || keys[0] !== "type") return;
		const type = option.type;
		for (const member of Array.isArray(type) ? type : [type]) {
			if (typeof member !== "string") return;
			if (!types.includes(member)) types.push(member);
		}
	}
	delete schema.anyOf;
	schema.type = types.length === 1 ? types[0] : types;
}
/** Keywords `foldIntersection` knows how to combine. Anything else — `$ref`, `patternProperties`,
* an annotation like `description` — makes a member unfoldable, so a constraint this does not
* understand leaves the `allOf` alone instead of being silently dropped or misattributed. */
const FOLDABLE_KEYS = /* @__PURE__ */ new Set([
	"type",
	"properties",
	"required",
	"additionalProperties"
]);
const UNION_KEYS = ["oneOf", "anyOf"];
/** A member's constraint on a key it does not declare itself. A `catchall` states one; `false`, an absent `additionalProperties`, and the empty schema a loose object emits state nothing. */
function undeclaredConstraint(member) {
	const extra = member.additionalProperties;
	if (extra === void 0 || extra === false || typeof extra !== "object" || extra === null) return null;
	return Object.keys(extra).length ? extra : null;
}
/** Combines object members into the single object they describe together, or returns `null` if any of them carries a keyword outside {@link FOLDABLE_KEYS}. */
function foldObjects(members) {
	const objects = [];
	for (const member of members) {
		if (typeof member !== "object" || member.type !== "object") return null;
		for (const key in member) if (!FOLDABLE_KEYS.has(key)) return null;
		objects.push(member);
	}
	const properties = {};
	const required = /* @__PURE__ */ new Set();
	for (const object of objects) {
		for (const key in object.properties) {
			if (Object.prototype.hasOwnProperty.call(properties, key)) continue;
			const parts = [];
			for (const other of objects) {
				const part = other.properties?.[key] ?? undeclaredConstraint(other);
				if (part === null || part === void 0) continue;
				if (!parts.some((seen) => JSON.stringify(seen) === JSON.stringify(part))) parts.push(part);
			}
			assignProp(properties, key, parts.length === 1 ? parts[0] : foldObjects(parts) ?? { allOf: parts });
		}
		for (const key of object.required ?? []) required.add(key);
	}
	const folded = {
		type: "object",
		properties
	};
	if (required.size) folded.required = [...required];
	if (objects.every((object) => object.additionalProperties === false)) folded.additionalProperties = false;
	else {
		const constraints = [];
		for (const object of objects) {
			const constraint = undeclaredConstraint(object);
			if (constraint && !constraints.some((seen) => JSON.stringify(seen) === JSON.stringify(constraint))) constraints.push(constraint);
		}
		if (constraints.length === 1) folded.additionalProperties = constraints[0];
		else if (constraints.length > 1) folded.additionalProperties = { allOf: constraints };
	}
	return folded;
}
/** `additionalProperties` in an `allOf` member sees only that member's own `properties`, so two
* closed object members reject each other's keys and the schema validates nothing. Zod's parser
* pools the key sets instead — `handleIntersectionResults` reports a key as unrecognized only when
* *every* side rejects it — so the emitted schema has to pool them too, and folding the members
* into one object is the encoding that says so on every target.
*
* This runs from `finalize`, after `extractDefs`, which is what keeps it clear of the `$ref`
* machinery: a member extracted into `$defs` is already a `$ref` by now and declines to fold, so it
* keeps its reference and its own closedness rather than being inlined as a stale copy. */
function foldIntersection(json) {
	const allOf = json.allOf;
	if (!Array.isArray(allOf) || allOf.length < 2) return;
	for (const key of FOLDABLE_KEYS) if (key in json) return;
	const unions = allOf.filter((m) => UNION_KEYS.some((k) => Array.isArray(m[k])));
	let folded = null;
	if (!unions.length) folded = foldObjects(allOf);
	else {
		const union = unions[0];
		const keyword = UNION_KEYS.find((k) => Array.isArray(union[k]));
		if (Object.keys(union).length !== 1) return;
		const rest = allOf.filter((m) => m !== union);
		const branches = union[keyword].map((branch) => foldObjects([...rest, branch]));
		if (branches.some((b) => !b)) return;
		folded = { [keyword]: branches };
	}
	if (!folded) return;
	delete json.allOf;
	assignProps(json, folded);
}
function finalize(ctx, schema) {
	const root = ctx.seen.get(schema);
	if (!root) throw new Error("Unprocessed schema. This is a bug in Zod.");
	const flattenRef = (zodSchema) => {
		const seen = ctx.seen.get(zodSchema);
		if (seen.ref === null) return;
		const schema = seen.def ?? seen.schema;
		const _cached = { ...schema };
		const ref = seen.ref;
		seen.ref = null;
		if (ref) {
			flattenRef(ref);
			const refSeen = ctx.seen.get(ref);
			const refSchema = refSeen.schema;
			if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
				schema.allOf = schema.allOf ?? [];
				schema.allOf.push(refSchema);
			} else assignProps(schema, refSchema);
			assignProps(schema, _cached);
			if (zodSchema._zod.parent === ref) for (const key in schema) {
				if (key === "$ref" || key === "allOf") continue;
				if (!(key in _cached)) delete schema[key];
			}
			if (refSchema.$ref && refSeen.def) for (const key in schema) {
				if (key === "$ref" || key === "allOf") continue;
				if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) delete schema[key];
			}
		}
		const parent = zodSchema._zod.parent;
		if (parent && parent !== ref) {
			flattenRef(parent);
			const parentSeen = ctx.seen.get(parent);
			if (parentSeen?.schema.$ref) {
				schema.$ref = parentSeen.schema.$ref;
				if (parentSeen.def) for (const key in schema) {
					if (key === "$ref" || key === "allOf") continue;
					if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) delete schema[key];
				}
			}
		}
		ctx.override({
			zodSchema,
			jsonSchema: schema,
			path: seen.path ?? []
		});
	};
	if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
		for (const entry of [...ctx.seen.entries()].reverse()) flattenRef(entry[0]);
		if (ctx.target !== "openapi-3.0") for (const entry of ctx.seen.entries()) compactTypeUnion(entry[1].def ?? entry[1].schema);
		for (const rewrite of ctx.deferred) rewrite();
		if (ctx.intersections.length) {
			const carriers = /* @__PURE__ */ new Map();
			for (const seen of ctx.seen.values()) for (const json of [seen.schema, seen.def]) {
				const allOf = json?.allOf;
				if (!Array.isArray(allOf)) continue;
				const existing = carriers.get(allOf);
				if (existing) existing.push(json);
				else carriers.set(allOf, [json]);
			}
			for (const allOf of ctx.intersections) for (const json of carriers.get(allOf) ?? []) foldIntersection(json);
		}
	}
	const result = {};
	if (ctx.target === "draft-2020-12") result.$schema = "https://json-schema.org/draft/2020-12/schema";
	else if (ctx.target === "draft-07") result.$schema = "http://json-schema.org/draft-07/schema#";
	else if (ctx.target === "draft-04") result.$schema = "http://json-schema.org/draft-04/schema#";
	else ctx.target;
	if (ctx.external?.uri) {
		const id = ctx.external.registry.get(schema)?.id;
		if (!id) throw new Error("Schema is missing an `id` property");
		result.$id = ctx.external.uri(id);
	}
	assignProps(result, root.defId ? root.schema : root.def ?? root.schema);
	const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
	if (rootMetaId !== void 0 && result.id === rootMetaId) delete result.id;
	const defs = ctx.external?.defs ?? {};
	if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) for (const entry of ctx.seen.entries()) {
		const seen = entry[1];
		if (seen.def && seen.defId) {
			if (seen.def.id === seen.defId) delete seen.def.id;
			assignProp(defs, seen.defId, seen.def);
		}
	}
	if (ctx.external) ctx.sharedEmitDoneFor = ctx.external;
	if (ctx.external) {} else if (Object.keys(defs).length > 0) {
		if (ctx.target === "draft-2020-12") result.$defs = defs;
		else result.definitions = defs;
	}
	try {
		const finalized = JSON.parse(JSON.stringify(result));
		Object.defineProperty(finalized, "~standard", {
			value: {
				...schema["~standard"],
				jsonSchema: {
					input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
					output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
				}
			},
			enumerable: false,
			writable: false
		});
		return finalized;
	} catch (_err) {
		throw new Error("Error converting schema to JSON.");
	}
}
function isTransforming(_schema, _ctx) {
	const ctx = _ctx ?? { seen: /* @__PURE__ */ new Set() };
	if (ctx.seen.has(_schema)) return false;
	ctx.seen.add(_schema);
	const def = _schema._zod.def;
	if (def.type === "transform") return true;
	if (def.type === "array") return isTransforming(def.element, ctx);
	if (def.type === "set") return isTransforming(def.valueType, ctx);
	if (def.type === "lazy") return isTransforming(def.getter(), ctx);
	if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault" || def.type === "catch") return isTransforming(def.innerType, ctx);
	if (def.type === "intersection") return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
	if (def.type === "record" || def.type === "map") return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
	if (def.type === "pipe") {
		if (_schema._zod.traits.has("$ZodCodec")) return true;
		return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
	}
	if (def.type === "object") {
		for (const key in def.shape) if (isTransforming(def.shape[key], ctx)) return true;
		return false;
	}
	if (def.type === "union") {
		for (const option of def.options) if (isTransforming(option, ctx)) return true;
		return false;
	}
	if (def.type === "tuple") {
		for (const item of def.items) if (isTransforming(item, ctx)) return true;
		if (def.rest && isTransforming(def.rest, ctx)) return true;
		return false;
	}
	return false;
}
/**
* Creates a toJSONSchema method for a schema instance.
* This encapsulates the logic of initializing context, processing, extracting defs, and finalizing.
*/
const createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
	const ctx = initializeContext({
		...params,
		processors
	});
	processSchema(schema, ctx);
	extractDefs(ctx, schema);
	return finalize(ctx, schema);
};
const createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
	const { libraryOptions, target } = params ?? {};
	const ctx = initializeContext({
		...libraryOptions ?? {},
		target,
		io,
		processors
	});
	processSchema(schema, ctx);
	extractDefs(ctx, schema);
	return finalize(ctx, schema);
};
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/json-schema-processors.js
const narrowMin = (agg, key, value) => {
	if (agg[key] === void 0 || value > agg[key]) agg[key] = value;
};
const narrowMax = (agg, key, value) => {
	if (agg[key] === void 0 || value < agg[key]) agg[key] = value;
};
const narrowBoth = (agg, value) => {
	narrowMin(agg, "minimum", value);
	narrowMax(agg, "maximum", value);
};
const addDivisor = (agg, value) => {
	agg.multipleOf ?? (agg.multipleOf = []);
	if (!agg.multipleOf.includes(value)) agg.multipleOf.push(value);
};
const addPattern = (agg, pattern) => {
	agg.patterns ?? (agg.patterns = /* @__PURE__ */ new Set());
	agg.patterns.add(pattern);
};
const intersectMime = (agg, mime) => {
	agg.mime = agg.mime ? agg.mime.filter((m) => mime.includes(m)) : [...mime];
};
const setFormat = (agg, format) => {
	agg.format = format;
	if (format.includes("int")) agg.isInt = true;
};
const minContributor = (agg, def) => narrowMin(agg, "minimum", def.minimum);
const maxContributor = (agg, def) => narrowMax(agg, "maximum", def.maximum);
const formatContributor = (ranges) => (agg, def) => {
	setFormat(agg, def.format);
	const [minimum, maximum] = ranges[def.format];
	narrowMin(agg, "minimum", minimum);
	narrowMax(agg, "maximum", maximum);
};
const contributors = {
	greater_than: (agg, def) => narrowMin(agg, def.inclusive ? "minimum" : "exclusiveMinimum", def.value),
	less_than: (agg, def) => narrowMax(agg, def.inclusive ? "maximum" : "exclusiveMaximum", def.value),
	multiple_of: (agg, def) => addDivisor(agg, def.value),
	number_format: formatContributor(NUMBER_FORMAT_RANGES),
	bigint_format: formatContributor(BIGINT_FORMAT_RANGES),
	min_length: minContributor,
	max_length: maxContributor,
	length_equals: (agg, def) => narrowBoth(agg, def.length),
	min_size: minContributor,
	max_size: maxContributor,
	size_equals: (agg, def) => narrowBoth(agg, def.size),
	string_format: (agg, def) => {
		setFormat(agg, def.format);
		if (def.pattern) addPattern(agg, def.pattern);
		if (def.format === "base64" || def.format === "base64url") agg.contentEncoding = def.format;
		if (def.local || def.precision === -1) agg.laxFormat = true;
	},
	mime_type: (agg, def) => intersectMime(agg, def.mime)
};
function aggregateChecks(schema) {
	const agg = {};
	const def = schema._zod.def;
	const list = schema._zod.traits.has("$ZodCheck") ? [schema, ...def.checks ?? []] : def.checks ?? [];
	for (const ch of list) contributors[ch._zod.def.check]?.(agg, ch._zod.def);
	const bag = schema._zod.bag;
	if (bag.minimum !== void 0) narrowMin(agg, "minimum", bag.minimum);
	if (bag.exclusiveMinimum !== void 0) narrowMin(agg, "exclusiveMinimum", bag.exclusiveMinimum);
	if (bag.maximum !== void 0) narrowMax(agg, "maximum", bag.maximum);
	if (bag.exclusiveMaximum !== void 0) narrowMax(agg, "exclusiveMaximum", bag.exclusiveMaximum);
	if (bag.multipleOf !== void 0) addDivisor(agg, bag.multipleOf);
	if (bag.format !== void 0) {
		agg.format ?? (agg.format = bag.format);
		if (bag.format.includes("int")) agg.isInt = true;
	}
	if (bag.mime) intersectMime(agg, bag.mime);
	for (const pattern of bag.patterns ?? []) addPattern(agg, pattern);
	return agg;
}
const formatMap = {
	guid: "uuid",
	url: "uri",
	datetime: "date-time",
	json_string: "json-string",
	regex: ""
};
const exactPatterns = /* @__PURE__ */ new Map([[base64Charset, base64], [base64urlCharset, base64url]]);
const exactPattern = (p) => exactPatterns.get(p) ?? p;
const stringProcessor = (schema, ctx, _json, _params) => {
	const json = _json;
	json.type = "string";
	const { minimum, maximum, format, patterns, contentEncoding, laxFormat } = aggregateChecks(schema);
	if (typeof minimum === "number") json.minLength = minimum;
	if (typeof maximum === "number") json.maxLength = maximum;
	if (format) {
		json.format = formatMap[format] ?? format;
		if (json.format === "") delete json.format;
		if (format === "time" || laxFormat) delete json.format;
	}
	if (contentEncoding) json.contentEncoding = contentEncoding;
	if (patterns && patterns.size > 0) {
		const patternList = [...patterns].map(exactPattern);
		if (patternList.length === 1) json.pattern = patternList[0].source;
		else if (patternList.length > 1) json.allOf = [...patternList.map((regex) => ({
			...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
			pattern: regex.source
		}))];
	}
};
const numberProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const { minimum, maximum, multipleOf, exclusiveMaximum, exclusiveMinimum, isInt } = aggregateChecks(schema);
	json.type = isInt ? "integer" : "number";
	const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
	const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
	const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
	if (exMin) {
		if (legacy) {
			json.minimum = exclusiveMinimum;
			json.exclusiveMinimum = true;
		} else json.exclusiveMinimum = exclusiveMinimum;
	} else if (typeof minimum === "number") json.minimum = minimum;
	if (exMax) {
		if (legacy) {
			json.maximum = exclusiveMaximum;
			json.exclusiveMaximum = true;
		} else json.exclusiveMaximum = exclusiveMaximum;
	} else if (typeof maximum === "number") json.maximum = maximum;
	if (multipleOf) {
		const divisors = /* @__PURE__ */ new Set();
		for (const divisor of multipleOf) if (Number.isFinite(divisor) && divisor !== 0) divisors.add(Math.abs(divisor));
		else handleUnrepresentable(schema, ctx, json, params, `A multipleOf divisor of ${divisor} cannot be represented in JSON Schema`);
		const [first, ...rest] = divisors;
		if (first !== void 0) json.multipleOf = first;
		if (rest.length) json.allOf = [...json.allOf ?? [], ...rest.map((m) => ({ multipleOf: m }))];
	}
};
const booleanProcessor = (_schema, _ctx, json, _params) => {
	json.type = "boolean";
};
const nullProcessor = (_schema, ctx, json, _params) => {
	if (ctx.target === "openapi-3.0") {
		json.type = "string";
		json.nullable = true;
		json.enum = [null];
	} else json.type = "null";
};
const neverProcessor = (_schema, _ctx, json, _params) => {
	json.not = {};
};
const enumProcessor = (schema, _ctx, json, _params) => {
	const values = getEnumValues(schema._zod.def.entries);
	if (values.length === 0) {
		json.not = {};
		return;
	}
	if (values.every((v) => typeof v === "number")) json.type = "number";
	if (values.every((v) => typeof v === "string")) json.type = "string";
	json.enum = values;
};
const literalProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	if (def.values.length === 0) {
		json.not = {};
		return;
	}
	const vals = [];
	for (const val of def.values) if (val === void 0) {
		if (handleUnrepresentable(schema, ctx, json, params, "Literal `undefined` cannot be represented in JSON Schema")) return;
	} else if (typeof val === "bigint") {
		if (handleUnrepresentable(schema, ctx, json, params, "BigInt literals cannot be represented in JSON Schema")) return;
		vals.push(Number(val));
	} else vals.push(val);
	if (vals.length === 0) {} else if (vals.length === 1) {
		const val = vals[0];
		json.type = val === null ? "null" : typeof val;
		if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") json.enum = [val];
		else json.const = val;
	} else {
		if (vals.every((v) => typeof v === "number")) json.type = "number";
		if (vals.every((v) => typeof v === "string")) json.type = "string";
		if (vals.every((v) => typeof v === "boolean")) json.type = "boolean";
		if (vals.every((v) => v === null)) json.type = "null";
		json.enum = vals;
	}
};
const customProcessor = (schema, ctx, json, params) => {
	handleUnrepresentable(schema, ctx, json, params, "Custom types cannot be represented in JSON Schema");
};
const transformProcessor = (schema, ctx, json, params) => {
	handleUnrepresentable(schema, ctx, json, params, "Transforms cannot be represented in JSON Schema");
};
const arrayProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	const { minimum, maximum } = aggregateChecks(schema);
	if (typeof minimum === "number") json.minItems = minimum;
	if (typeof maximum === "number") json.maxItems = maximum;
	json.type = "array";
	json.items = processSchema(def.element, ctx, {
		...params,
		path: [...params.path, "items"]
	});
};
function inputOptin(schema) {
	const def = schema._zod.def;
	if (def.type === "pipe" && def.in._zod.traits.has("$ZodTransform")) return inputOptin(def.out);
	if (def.type === "catch") return inputOptin(def.innerType);
	return schema._zod.optin;
}
const objectProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	const shape = def.shape;
	if (Object.getOwnPropertySymbols(shape).length && handleUnrepresentable(schema, ctx, json, params, "Symbol keys cannot be represented in JSON Schema")) return;
	json.type = "object";
	json.properties = {};
	for (const key in shape) assignProp(json.properties, key, processSchema(shape[key], ctx, {
		...params,
		path: [
			...params.path,
			"properties",
			key
		]
	}));
	const requiredKeys = [];
	for (const key of Object.keys(shape)) {
		const field = def.shape[key];
		if (ctx.io === "input" ? inputOptin(field) === void 0 : field._zod.optout === void 0) requiredKeys.push(key);
	}
	if (requiredKeys.length > 0) json.required = requiredKeys;
	if (def.catchall?._zod.def.type === "never") json.additionalProperties = false;
	else if (!def.catchall) {
		if (ctx.io === "output") json.additionalProperties = false;
	} else if (def.catchall) json.additionalProperties = processSchema(def.catchall, ctx, {
		...params,
		path: [...params.path, "additionalProperties"]
	});
};
const unionProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	const isExclusive = def.inclusive === false;
	const options = def.options.map((x, i) => processSchema(x, ctx, {
		...params,
		path: [
			...params.path,
			isExclusive ? "oneOf" : "anyOf",
			i
		]
	}));
	if (isExclusive) json.oneOf = options;
	else json.anyOf = options;
};
const intersectionProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	const a = processSchema(def.left, ctx, {
		...params,
		path: [
			...params.path,
			"allOf",
			0
		]
	});
	const b = processSchema(def.right, ctx, {
		...params,
		path: [
			...params.path,
			"allOf",
			1
		]
	});
	const isSimpleIntersection = (val) => "allOf" in val && Object.keys(val).length === 1;
	const allOf = [...isSimpleIntersection(a) ? a.allOf : [a], ...isSimpleIntersection(b) ? b.allOf : [b]];
	json.allOf = allOf;
	ctx.intersections.push(allOf);
};
/** JSON object keys are always strings, so a numeric record key schema is re-expressed over the
* numeric-string form the record parser matches. Deferred to `finalize`, after the flatten: a key
* behind a wrapper only carries its own `type` before then, and a union key only has its branches.
*
* A numeric bound cannot apply to a property name, so `minimum` and its siblings are dropped rather
* than carried over: keeping them beside `type: "string"` reproduces the match-nothing schema this
* exists to fix. A key that carries one therefore emits wider than the record parses — `z.record(z.number().min(5), V)`
* accepts `"3"` — which is the deliberate trade, since throwing on it would reject an ordinary schema
* outright. */
function stringifyKeyNames(bySchema, json, visited) {
	if (json.$ref) {
		if (visited.has(json)) return json;
		visited.add(json);
		const def = bySchema.get(json)?.def;
		if (!def) return json;
		const inlined = stringifyKeyNames(bySchema, def, visited);
		return inlined === def ? json : inlined;
	}
	for (const keyword of ["anyOf", "oneOf"]) {
		const branches = json[keyword];
		if (!Array.isArray(branches)) continue;
		const mapped = branches.map((branch) => stringifyKeyNames(bySchema, branch, visited));
		if (mapped.some((branch, i) => branch !== branches[i])) json = {
			...json,
			[keyword]: mapped
		};
	}
	const types = Array.isArray(json.type) ? json.type : [json.type];
	const numericType = !types.includes("string") && types.some((t) => t === "number" || t === "integer");
	const values = json.enum ?? (json.const !== void 0 ? [json.const] : void 0);
	if (!numericType && !values?.some((v) => typeof v === "number")) return json;
	const { minimum, maximum, exclusiveMinimum, exclusiveMaximum, multipleOf, format, id, ...rest } = json;
	if (rest.enum) rest.enum = rest.enum.map((v) => typeof v === "number" ? String(v) : v);
	else if (typeof rest.const === "number") rest.const = String(rest.const);
	if (!numericType) return rest;
	rest.type = "string";
	if (!values) rest.pattern = (types.includes("number") ? number$1 : integer).source;
	return rest;
}
/** Every record of one conversion, so the carriers are found in a single pass rather than once per record. */
const pendingRecords = /* @__PURE__ */ new WeakMap();
function rewriteKeyNames(ctx) {
	const bySchema = /* @__PURE__ */ new Map();
	for (const entry of ctx.seen.values()) if (entry.def && !bySchema.has(entry.schema)) bySchema.set(entry.schema, entry);
	const rewrites = /* @__PURE__ */ new Map();
	for (const record of pendingRecords.get(ctx) ?? []) {
		const seen = ctx.seen.get(record);
		const names = (seen?.def ?? seen?.schema)?.propertyNames;
		if (!names || names === true || rewrites.has(names)) continue;
		const rewritten = stringifyKeyNames(bySchema, names, /* @__PURE__ */ new Set());
		if (rewritten !== names) rewrites.set(names, rewritten);
	}
	if (!rewrites.size) return;
	for (const entry of ctx.seen.values()) for (const carrier of [entry.schema, entry.def]) {
		const rewritten = carrier && rewrites.get(carrier.propertyNames);
		if (rewritten) carrier.propertyNames = rewritten;
	}
}
const recordProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	json.type = "object";
	const keyType = def.keyType;
	const patterns = aggregateChecks(keyType).patterns;
	if (def.mode === "loose" && patterns && patterns.size > 0) {
		const valueSchema = processSchema(def.valueType, ctx, {
			...params,
			path: [
				...params.path,
				"patternProperties",
				"*"
			]
		});
		json.patternProperties = {};
		for (const pattern of patterns) assignProp(json.patternProperties, exactPattern(pattern).source, valueSchema);
	} else {
		if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
			json.propertyNames = processSchema(def.keyType, ctx, {
				...params,
				path: [...params.path, "propertyNames"]
			});
			let pending = pendingRecords.get(ctx);
			if (!pending) {
				pending = [];
				pendingRecords.set(ctx, pending);
				ctx.deferred.push(() => rewriteKeyNames(ctx));
			}
			pending.push(schema);
		}
		json.additionalProperties = processSchema(def.valueType, ctx, {
			...params,
			path: [...params.path, "additionalProperties"]
		});
	}
	const keyValues = keyType._zod.values;
	const omittableOnInput = ctx.io === "input" && inputOptin(def.valueType) !== void 0;
	if (keyValues && !def.partial && !omittableOnInput) {
		const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
		if (validKeyValues.length > 0) json.required = validKeyValues.map(String);
	}
};
const nullableProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	const inner = processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	if (ctx.target === "openapi-3.0") {
		seen.ref = def.innerType;
		json.nullable = true;
	} else json.anyOf = [inner, { type: "null" }];
};
const nonoptionalProcessor = (schema, ctx, _json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
};
/** Round-trips a default value through JSON so the emitted schema is guaranteed to be valid JSON.
* A BigInt has no reliable encoding, so it goes through `unrepresentable` like any other
* unrepresentable value. Returns a sentinel when the caller must not write a default of its own. */
const UNREPRESENTABLE_DEFAULT = Symbol();
function serializeDefaultValue(value, schema, ctx, json, params) {
	let unrepresentable = false;
	const serialized = JSON.stringify(value, (_, val) => {
		if (typeof val !== "bigint") return val;
		unrepresentable = true;
		return null;
	});
	if (!unrepresentable) return JSON.parse(serialized);
	handleUnrepresentable(schema, ctx, json, params, "BigInt defaults cannot be represented in JSON Schema");
	return UNREPRESENTABLE_DEFAULT;
}
const defaultProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
	if (value !== UNREPRESENTABLE_DEFAULT) json.default = value;
};
const prefaultProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	if (ctx.io !== "input") return;
	const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
	if (value !== UNREPRESENTABLE_DEFAULT) json._prefault = value;
};
const catchProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	let catchValue;
	try {
		catchValue = def.catchValue(void 0);
	} catch {
		handleUnrepresentable(schema, ctx, json, params, "Dynamic catch values are not supported in JSON Schema");
		return;
	}
	json.default = catchValue;
};
const pipeProcessor = (schema, ctx, _json, params) => {
	const def = schema._zod.def;
	const inIsTransform = def.in._zod.traits.has("$ZodTransform");
	const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
	processSchema(innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = innerType;
};
const readonlyProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	json.readOnly = true;
};
const optionalProcessor = (schema, ctx, _json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
};
const lazyProcessor = (schema, ctx, _json, params) => {
	const innerType = schema._zod.innerType;
	processSchema(innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = innerType;
};
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/errors.js
const _installedErrorProtos = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function _lazyMethod(proto, key, make) {
	Object.defineProperty(proto, key, {
		configurable: true,
		enumerable: false,
		get() {
			const value = make(this);
			Object.defineProperty(this, key, {
				value,
				configurable: true,
				writable: true
			});
			return value;
		},
		set(value) {
			Object.defineProperty(this, key, {
				value,
				configurable: true,
				writable: true
			});
		}
	});
}
const initializer = (inst, issues) => {
	$ZodError.init(inst, issues);
	inst.name = "ZodError";
	const proto = Object.getPrototypeOf(inst);
	if (_installedErrorProtos.has(proto)) return;
	_installedErrorProtos.add(proto);
	_lazyMethod(proto, "format", (self) => (mapper) => formatError(self, mapper));
	_lazyMethod(proto, "flatten", (self) => (mapper) => flattenError(self, mapper));
	_lazyMethod(proto, "addIssue", (self) => (issue) => {
		self.issues.push(issue);
		self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
	});
	_lazyMethod(proto, "addIssues", (self) => (issues) => {
		self.issues.push(...issues);
		self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
	});
	Object.defineProperty(proto, "isEmpty", {
		configurable: true,
		enumerable: false,
		get() {
			return this.issues.length === 0;
		}
	});
};
const ZodRealError = /*@__PURE__*/ $constructor("ZodError", initializer, void 0, { Parent: Error });
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/parse.js
const parse = /* @__PURE__ */ _parse(ZodRealError);
const parseAsync = /* @__PURE__ */ _parseAsync(ZodRealError);
const safeParse = /* @__PURE__ */ _safeParse(ZodRealError);
const safeParseAsync = /* @__PURE__ */ _safeParseAsync(ZodRealError);
const encode = /* @__PURE__ */ _encode(ZodRealError);
const decode = /* @__PURE__ */ _decode(ZodRealError);
const encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
const decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
const safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
const safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
const safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
const safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/schemas.js
function _ensureDefaultLocale() {
	if (!globalConfig.localeError) config(en_default());
}
function _ensureDefaultMemoizer() {
	if (!globalConfig.memoizer) config({ memoizer: memoizer() });
}
const ZodType = /*@__PURE__*/ $constructor("ZodType", (inst, def) => {
	_ensureDefaultLocale();
	$ZodType.init(inst, def);
	inst.def = def;
	inst.type = def.type;
	return inst;
}, {
	check(...chks) {
		const def = this.def;
		return this.clone(mergeDefs(def, { checks: [...def.checks ?? [], ...chks.map((ch) => typeof ch === "function" ? { _zod: {
			check: ch,
			def: { check: "custom" },
			onattach: []
		} } : ch)] }), { parent: true });
	},
	with(...chks) {
		return this.check(...chks);
	},
	clone(def, params) {
		return clone(this, def, params);
	},
	brand() {
		return this;
	},
	register(reg, meta) {
		reg.add(this, meta);
		return this;
	},
	refine(check, params) {
		return this.check(refine(check, params));
	},
	superRefine(refinement, params) {
		return this.check(superRefine(refinement, params));
	},
	overwrite(fn) {
		return this.check(/* @__PURE__ */ _overwrite(fn));
	},
	optional() {
		return optional(this);
	},
	exactOptional() {
		return exactOptional(this);
	},
	nullable() {
		return nullable(this);
	},
	nullish() {
		return optional(nullable(this));
	},
	nonoptional(params) {
		return nonoptional(this, params);
	},
	array() {
		return array(this);
	},
	or(arg) {
		return union([this, arg]);
	},
	and(arg) {
		return intersection(this, arg);
	},
	transform(tx) {
		return pipe(this, transform(tx));
	},
	default(d) {
		return _default(this, d);
	},
	prefault(d) {
		return prefault(this, d);
	},
	catch(params) {
		return _catch(this, params);
	},
	pipe(target) {
		return pipe(this, target);
	},
	readonly() {
		return readonly(this);
	},
	describe(description) {
		const cl = this.clone();
		globalRegistry.add(cl, { description });
		return cl;
	},
	meta(...args) {
		if (args.length === 0) return globalRegistry.get(this);
		const cl = this.clone();
		globalRegistry.add(cl, args[0]);
		return cl;
	},
	isOptional() {
		return this.safeParse(void 0).success;
	},
	isNullable() {
		return this.safeParse(null).success;
	},
	apply(fn, ...args) {
		return args.length === 0 ? fn(this) : fn(this, ...args);
	},
	get "~standard"() {
		return hide(this, "~standard", {
			...standardProps(this),
			jsonSchema: {
				input: createStandardJSONSchemaMethod(this, "input"),
				output: createStandardJSONSchemaMethod(this, "output")
			}
		});
	},
	set "~standard"(value) {
		own(this, "~standard", value);
	},
	parse: function _parse(data, params) {
		return parse(this, data, params, { callee: _parse });
	},
	parseAsync: async function _parseAsync(data, params) {
		return await parseAsync(this, data, params, { callee: _parseAsync });
	},
	safeParse(data, params) {
		return safeParse(this, data, params);
	},
	async safeParseAsync(data, params) {
		return safeParseAsync(this, data, params);
	},
	get spa() {
		return this?.safeParseAsync;
	},
	set spa(value) {
		own(this, "spa", value);
	},
	validate(data, params) {
		return validate(this, data, params);
	},
	validateAsync(data, params) {
		return validateAsync$1(this, data, params);
	},
	encode: function _encode(data, params) {
		return encode(this, data, params, { callee: _encode });
	},
	decode: function _decode(data, params) {
		return decode(this, data, params, { callee: _decode });
	},
	encodeAsync: async function _encodeAsync(data, params) {
		return await encodeAsync(this, data, params, { callee: _encodeAsync });
	},
	decodeAsync: async function _decodeAsync(data, params) {
		return await decodeAsync(this, data, params, { callee: _decodeAsync });
	},
	safeEncode(data, params) {
		return safeEncode(this, data, params);
	},
	safeDecode(data, params) {
		return safeDecode(this, data, params);
	},
	async safeEncodeAsync(data, params) {
		return safeEncodeAsync(this, data, params);
	},
	async safeDecodeAsync(data, params) {
		return safeDecodeAsync(this, data, params);
	},
	toJSONSchema(params) {
		return createToJSONSchemaMethod(this, {})(params);
	},
	get description() {
		return globalRegistry.get(this)?.description;
	},
	get _def() {
		return this._zod.def;
	}
});
/** @internal */
const _ZodString = /*@__PURE__*/ $constructor("_ZodString", (inst, def) => {
	$ZodString.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
}, /*@__PURE__*/ derived({
	format: (inst) => aggregateChecks(inst).format ?? null,
	minLength: (inst) => aggregateChecks(inst).minimum ?? null,
	maxLength: (inst) => aggregateChecks(inst).maximum ?? null
}, {
	regex(...args) {
		return this.check(/* @__PURE__ */ _regex(...args));
	},
	includes(...args) {
		return this.check(/* @__PURE__ */ _includes(...args));
	},
	startsWith(...args) {
		return this.check(/* @__PURE__ */ _startsWith(...args));
	},
	endsWith(...args) {
		return this.check(/* @__PURE__ */ _endsWith(...args));
	},
	min(...args) {
		return this.check(/* @__PURE__ */ _minLength(...args));
	},
	max(...args) {
		return this.check(/* @__PURE__ */ _maxLength(...args));
	},
	length(...args) {
		return this.check(/* @__PURE__ */ _length(...args));
	},
	nonempty(...args) {
		return this.check(/* @__PURE__ */ _minLength(1, ...args));
	},
	lowercase(params) {
		return this.check(/* @__PURE__ */ _lowercase(params));
	},
	uppercase(params) {
		return this.check(/* @__PURE__ */ _uppercase(params));
	},
	trim() {
		return this.check(/* @__PURE__ */ _trim());
	},
	normalize(...args) {
		return this.check(/* @__PURE__ */ _normalize(...args));
	},
	toLowerCase() {
		return this.check(/* @__PURE__ */ _toLowerCase());
	},
	toUpperCase() {
		return this.check(/* @__PURE__ */ _toUpperCase());
	},
	slugify() {
		return this.check(/* @__PURE__ */ _slugify());
	}
}));
const ZodString = /*@__PURE__*/ $constructor("ZodString", (inst, def) => {
	$ZodString.init(inst, def);
	_ZodString.init(inst, def);
}, {
	email(params) {
		return this.check(/* @__PURE__ */ _email(ZodEmail, params));
	},
	url(params) {
		return this.check(/* @__PURE__ */ _url(ZodURL, params));
	},
	jwt(params) {
		return this.check(/* @__PURE__ */ _jwt(ZodJWT, params));
	},
	emoji(params) {
		return this.check(/* @__PURE__ */ _emoji(ZodEmoji, params));
	},
	guid(params) {
		return this.check(/* @__PURE__ */ _guid(ZodGUID, params));
	},
	uuid(params) {
		return this.check(/* @__PURE__ */ _uuid(ZodUUID, params));
	},
	uuidv4(params) {
		return this.check(/* @__PURE__ */ _uuidv4(ZodUUID, params));
	},
	uuidv6(params) {
		return this.check(/* @__PURE__ */ _uuidv6(ZodUUID, params));
	},
	uuidv7(params) {
		return this.check(/* @__PURE__ */ _uuidv7(ZodUUID, params));
	},
	nanoid(params) {
		return this.check(/* @__PURE__ */ _nanoid(ZodNanoID, params));
	},
	cuid(params) {
		return this.check(/* @__PURE__ */ _cuid(ZodCUID, params));
	},
	cuid2(params) {
		return this.check(/* @__PURE__ */ _cuid2(ZodCUID2, params));
	},
	ulid(params) {
		return this.check(/* @__PURE__ */ _ulid(ZodULID, params));
	},
	base64(params) {
		return this.check(/* @__PURE__ */ _base64(ZodBase64, params));
	},
	base64url(params) {
		return this.check(/* @__PURE__ */ _base64url(ZodBase64URL, params));
	},
	xid(params) {
		return this.check(/* @__PURE__ */ _xid(ZodXID, params));
	},
	ksuid(params) {
		return this.check(/* @__PURE__ */ _ksuid(ZodKSUID, params));
	},
	ipv4(params) {
		return this.check(/* @__PURE__ */ _ipv4(ZodIPv4, params));
	},
	ipv6(params) {
		return this.check(/* @__PURE__ */ _ipv6(ZodIPv6, params));
	},
	cidrv4(params) {
		return this.check(/* @__PURE__ */ _cidrv4(ZodCIDRv4, params));
	},
	cidrv6(params) {
		return this.check(/* @__PURE__ */ _cidrv6(ZodCIDRv6, params));
	},
	e164(params) {
		return this.check(/* @__PURE__ */ _e164(ZodE164, params));
	},
	datetime(params) {
		return this.check(/* @__PURE__ */ _isoDateTime(ZodISODateTime, params));
	},
	date(params) {
		return this.check(/* @__PURE__ */ _isoDate(ZodISODate, params));
	},
	time(params) {
		return this.check(/* @__PURE__ */ _isoTime(ZodISOTime, params));
	},
	duration(params) {
		return this.check(/* @__PURE__ */ _isoDuration(ZodISODuration, params));
	}
});
function string(params) {
	return /* @__PURE__ */ _string(ZodString, params);
}
const ZodStringFormat = /*@__PURE__*/ $constructor("ZodStringFormat", (inst, def) => {
	$ZodStringFormat.init(inst, def);
	_ZodString.init(inst, def);
});
const ZodISODateTime = /*@__PURE__*/ $constructor("ZodISODateTime", (inst, def) => {
	$ZodISODateTime.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodISODate = /*@__PURE__*/ $constructor("ZodISODate", (inst, def) => {
	$ZodISODate.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodISOTime = /*@__PURE__*/ $constructor("ZodISOTime", (inst, def) => {
	$ZodISOTime.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodISODuration = /*@__PURE__*/ $constructor("ZodISODuration", (inst, def) => {
	$ZodISODuration.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodEmail = /*@__PURE__*/ $constructor("ZodEmail", (inst, def) => {
	$ZodEmail.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodGUID = /*@__PURE__*/ $constructor("ZodGUID", (inst, def) => {
	$ZodGUID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodUUID = /*@__PURE__*/ $constructor("ZodUUID", (inst, def) => {
	$ZodUUID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodURL = /*@__PURE__*/ $constructor("ZodURL", (inst, def) => {
	$ZodURL.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodEmoji = /*@__PURE__*/ $constructor("ZodEmoji", (inst, def) => {
	$ZodEmoji.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodNanoID = /*@__PURE__*/ $constructor("ZodNanoID", (inst, def) => {
	$ZodNanoID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link ZodCUID2} instead.
* See https://github.com/paralleldrive/cuid.
*/
const ZodCUID = /*@__PURE__*/ $constructor("ZodCUID", (inst, def) => {
	$ZodCUID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodCUID2 = /*@__PURE__*/ $constructor("ZodCUID2", (inst, def) => {
	$ZodCUID2.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodULID = /*@__PURE__*/ $constructor("ZodULID", (inst, def) => {
	$ZodULID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodXID = /*@__PURE__*/ $constructor("ZodXID", (inst, def) => {
	$ZodXID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodKSUID = /*@__PURE__*/ $constructor("ZodKSUID", (inst, def) => {
	$ZodKSUID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodIPv4 = /*@__PURE__*/ $constructor("ZodIPv4", (inst, def) => {
	$ZodIPv4.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodIPv6 = /*@__PURE__*/ $constructor("ZodIPv6", (inst, def) => {
	$ZodIPv6.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodCIDRv4 = /*@__PURE__*/ $constructor("ZodCIDRv4", (inst, def) => {
	$ZodCIDRv4.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodCIDRv6 = /*@__PURE__*/ $constructor("ZodCIDRv6", (inst, def) => {
	$ZodCIDRv6.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodBase64 = /*@__PURE__*/ $constructor("ZodBase64", (inst, def) => {
	$ZodBase64.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodBase64URL = /*@__PURE__*/ $constructor("ZodBase64URL", (inst, def) => {
	$ZodBase64URL.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodE164 = /*@__PURE__*/ $constructor("ZodE164", (inst, def) => {
	$ZodE164.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodJWT = /*@__PURE__*/ $constructor("ZodJWT", (inst, def) => {
	$ZodJWT.init(inst, def);
	ZodStringFormat.init(inst, def);
});
const ZodNumber = /*@__PURE__*/ $constructor("ZodNumber", (inst, def) => {
	$ZodNumber.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
	inst.isFinite = true;
}, /*@__PURE__*/ derived({
	minValue: (inst) => {
		const { minimum, exclusiveMinimum } = aggregateChecks(inst);
		return Math.max(minimum ?? Number.NEGATIVE_INFINITY, exclusiveMinimum ?? Number.NEGATIVE_INFINITY);
	},
	maxValue: (inst) => {
		const { maximum, exclusiveMaximum } = aggregateChecks(inst);
		return Math.min(maximum ?? Number.POSITIVE_INFINITY, exclusiveMaximum ?? Number.POSITIVE_INFINITY);
	},
	isInt: (inst) => {
		const { isInt, multipleOf } = aggregateChecks(inst);
		return !!isInt || !!multipleOf?.some(Number.isSafeInteger);
	},
	format: (inst) => aggregateChecks(inst).format ?? null
}, {
	gt(value, params) {
		return this.check(/* @__PURE__ */ _gt(value, params));
	},
	gte(value, params) {
		return this.check(/* @__PURE__ */ _gte(value, params));
	},
	min(value, params) {
		return this.check(/* @__PURE__ */ _gte(value, params));
	},
	lt(value, params) {
		return this.check(/* @__PURE__ */ _lt(value, params));
	},
	lte(value, params) {
		return this.check(/* @__PURE__ */ _lte(value, params));
	},
	max(value, params) {
		return this.check(/* @__PURE__ */ _lte(value, params));
	},
	int(params) {
		return this.check(int(params));
	},
	safe(params) {
		return this.check(int(params));
	},
	positive(params) {
		return this.check(/* @__PURE__ */ _gt(0, params));
	},
	nonnegative(params) {
		return this.check(/* @__PURE__ */ _gte(0, params));
	},
	negative(params) {
		return this.check(/* @__PURE__ */ _lt(0, params));
	},
	nonpositive(params) {
		return this.check(/* @__PURE__ */ _lte(0, params));
	},
	multipleOf(value, params) {
		return this.check(/* @__PURE__ */ _multipleOf(value, params));
	},
	step(value, params) {
		return this.check(/* @__PURE__ */ _multipleOf(value, params));
	},
	finite() {
		return this;
	}
}));
function number(params) {
	return /* @__PURE__ */ _number(ZodNumber, params);
}
const ZodNumberFormat = /*@__PURE__*/ $constructor("ZodNumberFormat", (inst, def) => {
	$ZodNumberFormat.init(inst, def);
	ZodNumber.init(inst, def);
});
function int(params) {
	return /* @__PURE__ */ _int(ZodNumberFormat, params);
}
const ZodBoolean = /*@__PURE__*/ $constructor("ZodBoolean", (inst, def) => {
	$ZodBoolean.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor(inst, ctx, json, params);
});
function boolean(params) {
	return /* @__PURE__ */ _boolean(ZodBoolean, params);
}
const ZodNull = /*@__PURE__*/ $constructor("ZodNull", (inst, def) => {
	$ZodNull.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => nullProcessor(inst, ctx, json, params);
});
function _null(params) {
	return /* @__PURE__ */ _null$1(ZodNull, params);
}
const ZodUnknown = /*@__PURE__*/ $constructor("ZodUnknown", (inst, def) => {
	$ZodUnknown.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => void 0;
});
function unknown() {
	return /* @__PURE__ */ _unknown(ZodUnknown);
}
const ZodNever = /*@__PURE__*/ $constructor("ZodNever", (inst, def) => {
	$ZodNever.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
	return /* @__PURE__ */ _never(ZodNever, params);
}
const ZodArray = /*@__PURE__*/ $constructor("ZodArray", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodArray.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
	inst.element = def.element;
}, {
	min(n, params) {
		return this.check(/* @__PURE__ */ _minLength(n, params));
	},
	nonempty(params) {
		return this.check(/* @__PURE__ */ _minLength(1, params));
	},
	max(n, params) {
		return this.check(/* @__PURE__ */ _maxLength(n, params));
	},
	length(n, params) {
		return this.check(/* @__PURE__ */ _length(n, params));
	},
	unwrap() {
		return this.element;
	}
});
function array(element, params) {
	return /* @__PURE__ */ _array(ZodArray, element, params);
}
const ZodObject = /*@__PURE__*/ $constructor("ZodObject", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodObjectJIT.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
	installLazyProp(inst, "shape", (self) => self._zod.def.shape, false);
}, {
	keyof() {
		return _enum(Object.keys(this._zod.def.shape));
	},
	catchall(catchall) {
		return this.clone(mergeDefs(this._zod.def, { catchall }));
	},
	passthrough() {
		return this.clone(mergeDefs(this._zod.def, { catchall: unknown() }));
	},
	loose() {
		return this.clone(mergeDefs(this._zod.def, { catchall: unknown() }));
	},
	strict() {
		return this.clone(mergeDefs(this._zod.def, { catchall: never() }));
	},
	strip() {
		return this.clone(mergeDefs(this._zod.def, { catchall: void 0 }));
	},
	extend(incoming) {
		return extend(this, incoming);
	},
	safeExtend(incoming) {
		return safeExtend(this, incoming);
	},
	merge(other) {
		return merge(this, other);
	},
	pick(mask) {
		return pick(this, mask);
	},
	omit(mask) {
		return omit(this, mask);
	},
	partial(...args) {
		return partial(ZodOptional, this, args[0]);
	},
	exactPartial(...args) {
		return partial(ZodExactOptional, this, args[0], "exactPartial");
	},
	required(...args) {
		return required(ZodNonOptional, this, args[0]);
	}
});
function object(shape, params) {
	const def = {
		type: "object",
		shape: shape ?? {},
		...normalizeParams(params)
	};
	return new ZodObject(def);
}
function looseObject(shape, params) {
	return new ZodObject({
		type: "object",
		shape,
		catchall: unknown(),
		...normalizeParams(params)
	});
}
const ZodUnion = /*@__PURE__*/ $constructor("ZodUnion", (inst, def) => {
	$ZodUnion.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
	inst.options = def.options;
});
function union(options, params) {
	return new ZodUnion({
		type: "union",
		options,
		...normalizeParams(params)
	});
}
const ZodDiscriminatedUnion = /*@__PURE__*/ $constructor("ZodDiscriminatedUnion", (inst, def) => {
	ZodUnion.init(inst, def);
	$ZodDiscriminatedUnion.init(inst, def);
});
function discriminatedUnion(discriminator, options, params) {
	return new ZodDiscriminatedUnion({
		type: "union",
		options,
		discriminator,
		...normalizeParams(params)
	});
}
const ZodIntersection = /*@__PURE__*/ $constructor("ZodIntersection", (inst, def) => {
	$ZodIntersection.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
	return new ZodIntersection({
		type: "intersection",
		left,
		right
	});
}
const ZodRecord = /*@__PURE__*/ $constructor("ZodRecord", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodRecord.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor(inst, ctx, json, params);
	inst.keyType = def.keyType;
	inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
	if (!valueType || !valueType._zod) return new ZodRecord({
		type: "record",
		keyType: string(),
		valueType: keyType,
		...normalizeParams(valueType)
	});
	return new ZodRecord({
		type: "record",
		keyType,
		valueType,
		...normalizeParams(params)
	});
}
const ZodEnum = /*@__PURE__*/ $constructor("ZodEnum", (inst, def) => {
	$ZodEnum.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
	inst.enum = def.entries;
	inst.options = [...inst._zod.values];
	const keys = new Set(Object.keys(def.entries));
	inst.extract = (values, params) => {
		const newEntries = {};
		for (const value of values) if (keys.has(value)) newEntries[value] = def.entries[value];
		else throw new Error(`Key ${value} not found in enum`);
		return new ZodEnum({
			...def,
			checks: [],
			...normalizeParams(params),
			entries: newEntries
		});
	};
	inst.exclude = (values, params) => {
		const newEntries = { ...def.entries };
		for (const value of values) if (keys.has(value)) delete newEntries[value];
		else throw new Error(`Key ${value} not found in enum`);
		return new ZodEnum({
			...def,
			checks: [],
			...normalizeParams(params),
			entries: newEntries
		});
	};
});
function _enum(values, params) {
	const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
	return new ZodEnum({
		type: "enum",
		entries,
		...normalizeParams(params)
	});
}
const ZodLiteral = /*@__PURE__*/ $constructor("ZodLiteral", (inst, def) => {
	$ZodLiteral.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => literalProcessor(inst, ctx, json, params);
	inst.values = new Set(def.values);
	Object.defineProperty(inst, "value", { get() {
		if (def.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
		return def.values[0];
	} });
});
function literal(value, params) {
	return new ZodLiteral({
		type: "literal",
		values: Array.isArray(value) ? value : [value],
		...normalizeParams(params)
	});
}
const ZodTransform = /*@__PURE__*/ $constructor("ZodTransform", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodTransform.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
	inst._zod.parse = (payload, _ctx) => {
		if (_ctx.direction === "backward") throw new $ZodEncodeError(inst.constructor.name);
		payload.addIssue = (issue$1) => {
			if (typeof issue$1 === "string") payload.issues.push(issue(issue$1, payload.value, def));
			else {
				const _issue = issue$1;
				if (_issue.fatal) _issue.continue = false;
				_issue.code ?? (_issue.code = "custom");
				if (!("input" in _issue)) _issue.input = payload.value;
				_issue.inst ?? (_issue.inst = inst);
				payload.issues.push(issue(_issue));
			}
		};
		const output = def.transform(payload.value, payload);
		if (output instanceof Promise) return output.then((output) => {
			payload.value = output;
			return payload;
		});
		payload.value = output;
		return payload;
	};
});
function transform(fn) {
	return new ZodTransform({
		type: "transform",
		transform: fn
	});
}
const ZodOptional = /*@__PURE__*/ $constructor("ZodOptional", (inst, def) => {
	$ZodOptional.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
	return new ZodOptional({
		type: "optional",
		innerType
	});
}
const ZodExactOptional = /*@__PURE__*/ $constructor("ZodExactOptional", (inst, def) => {
	$ZodExactOptional.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
	return new ZodExactOptional({
		type: "optional",
		innerType
	});
}
const ZodNullable = /*@__PURE__*/ $constructor("ZodNullable", (inst, def) => {
	$ZodNullable.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
	return new ZodNullable({
		type: "nullable",
		innerType
	});
}
const ZodDefault = /*@__PURE__*/ $constructor("ZodDefault", (inst, def) => {
	$ZodDefault.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
	inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
	return new ZodDefault({
		type: "default",
		innerType,
		get defaultValue() {
			return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
		}
	});
}
const ZodPrefault = /*@__PURE__*/ $constructor("ZodPrefault", (inst, def) => {
	$ZodPrefault.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
	return new ZodPrefault({
		type: "prefault",
		innerType,
		get defaultValue() {
			return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
		}
	});
}
const ZodNonOptional = /*@__PURE__*/ $constructor("ZodNonOptional", (inst, def) => {
	$ZodNonOptional.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
	return new ZodNonOptional({
		type: "nonoptional",
		innerType,
		...normalizeParams(params)
	});
}
const ZodCatch = /*@__PURE__*/ $constructor("ZodCatch", (inst, def) => {
	$ZodCatch.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
	inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
	return new ZodCatch({
		type: "catch",
		innerType,
		catchValue: typeof catchValue === "function" ? catchValue : constantCatch(catchValue)
	});
}
const ZodPipe = /*@__PURE__*/ $constructor("ZodPipe", (inst, def) => {
	$ZodPipe.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
	inst.in = def.in;
	inst.out = def.out;
});
function pipe(in_, out) {
	return new ZodPipe({
		type: "pipe",
		in: in_,
		out
	});
}
const ZodReadonly = /*@__PURE__*/ $constructor("ZodReadonly", (inst, def) => {
	$ZodReadonly.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
	return new ZodReadonly({
		type: "readonly",
		innerType
	});
}
const ZodLazy = /*@__PURE__*/ $constructor("ZodLazy", (inst, def) => {
	$ZodLazy.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => lazyProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.getter();
});
function lazy(getter) {
	return new ZodLazy({
		type: "lazy",
		getter
	});
}
const ZodCustom = /*@__PURE__*/ $constructor("ZodCustom", (inst, def) => {
	$ZodCustom.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function refine(fn, _params = {}) {
	return /* @__PURE__ */ _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
	return /* @__PURE__ */ _superRefine(fn, params);
}
function json(params) {
	const jsonSchema = lazy(() => {
		return union([
			string(params),
			number(),
			boolean(),
			_null(),
			array(jsonSchema),
			record(string(), jsonSchema)
		]);
	});
	return jsonSchema;
}
// src/settings.ts
const settingsSchema = object({
	autoOpen: boolean(),
	layout: _enum(LAYOUTS)
});
/**
* Reads what people set in `/config`. The keys match `userConfig` in
* `plugin.json`, whose defaults Claude Code has already filled in.
*/
const readSettings = (options) => settingsSchema.parse(options);
/**
* Changes a setting, as the person can in `/config`, and gives a `deny` when it can't
* be changed. Claude Code then loads the mod again with the new settings.
*/
const saveSetting = async ($, name, value) => await $.config.set({
	key: `call-timeline.${name}`,
	value
});
// src/opening.ts
const openPane = async ($, place, focus) => {
	const opened = await $.ui.open({
		id: PANE,
		title: "Timeline",
		...focus
	});
	await goToEnd($, place);
	return opened;
};
const openUnasked = async ($, place) => {
	if (!(await $.ui.panes()).some(({ id }) => id === "call-timeline") && !await read$1($, isDismissed)) await openPane($, place, {});
};
/**
* Opens the pane: when the person runs `/timeline`, and by itself when a call starts.
* Once the person closes it, it stays closed until they run `/timeline`. That holds in
* the next conversation too, after `/clear` for example, although Claude Code empties the
* state for it.
*/
const openTimeline = (on, { opensUnasked, place }) => {
	let canDock = false;
	on("session.start", async ($, e, next) => {
		await $.command.register({
			name: "timeline",
			argumentHint: `[${LAYOUTS.join("|")}]`,
			description: "Show the tool calls of this conversation",
			immediate: true
		});
		return await next(e);
	});
	on("command.run", { command: "timeline" }, async ($, { args }) => {
		const wanted = args.trim();
		const layout = findLayout(wanted);
		if (layout !== null) {
			const { deny } = await saveSetting($, "layout", layout);
			if (deny !== void 0) return {
				isTextDisplayOnly: true,
				text: `The layout can't be changed: ${deny}`
			};
		} else if (wanted !== "") return {
			isTextDisplayOnly: true,
			text: `The timeline has no layout "${wanted}". It has: ${LAYOUTS.join(", ")}.`
		};
		await update($, isDismissed, () => false);
		const opened = await openPane($, place, { focus: true });
		return opened.isPlaced ? {} : {
			isTextDisplayOnly: true,
			text: `The timeline can't be shown: ${opened.reason}`
		};
	});
	on("state.set", FLIGHTS, async ($, e, next) => {
		const written = await next(e);
		if (opensUnasked && canDock && e.value.length > 0) await openUnasked($, place);
		return written;
	});
	on("ui.close", { id: PANE }, async ($, e, next) => {
		if (e.origin.kind === "person") await update($, isDismissed, () => true);
		return await next(e);
	});
	on("session.load", async ($, e, next) => {
		const wasDismissed = await read$1($, isDismissed);
		const loaded = await next(e);
		await update($, isDismissed, () => wasDismissed);
		return loaded;
	});
	on("ui.render", { component: "AbovePrompt" }, async (_$, e, next) => {
		canDock = e.viewport?.isFullscreen === true;
		return await next(e);
	});
};
// src/file-end.ts
const MAX_BYTES = 16384;
const dropFirstLine = (text) => text.slice(text.indexOf("\n") + 1);
/**
* Reads the last lines of a file, which can be too large to read whole. Then the first
* line is left out, because only its end was read.
*/
const readFileEnd = async ($, path) => {
	const { size } = await $.fs.stat(path);
	const isWhole = size <= MAX_BYTES;
	const text = await $.fs.read(path, {
		length: MAX_BYTES,
		offset: Math.max(0, size - MAX_BYTES)
	});
	return {
		isWhole,
		text: isWhole ? text : dropFirstLine(text)
	};
};
// src/live-output.ts
const SHELLS = /* @__PURE__ */ new Set([
	"Bash",
	"Monitor",
	"PowerShell"
]);
/** Whether the output of a tool goes to such a file. */
const isShell = (tool) => SHELLS.has(tool);
const listFolderIfAny = async ($, folder) => {
	try {
		return await $.fs.list(folder);
	} catch {
		return [];
	}
};
const listOutputs = async ($) => {
	const temporary = await $.env.get("CLAUDE_CODE_TMPDIR") ?? "/tmp";
	const project = (await $.session.root()).replaceAll(/[^\dA-Za-z]/gu, "-");
	const session = await $.session.id();
	const folders = (await listFolderIfAny($, temporary)).filter(({ name }) => name.startsWith("claude-")).map(({ name }) => `${temporary}/${name}/${project}/${session}/tasks`);
	return (await Promise.all(folders.map(async (folder) => {
		return (await listFolderIfAny($, folder)).filter(({ kind, name }) => kind === "file" && name.endsWith(".output")).map(({ name }) => `${folder}/${name}`);
	}))).flat();
};
/** Prepares to find the output of a command. Wait for it before the command starts. */
const watchCommand = async ($, id) => {
	const files = await listOutputs($);
	await changeFlights($, (all) => startCommand(all, id, files));
};
/**
* Reads the last lines that a command has printed before it finishes. Null when it
* isn't clear which file has them.
*
* Claude Code has no API for this, but it writes the output to a file of its own
* while the command runs. Where that file is, and that it exists, is not documented,
* and nothing says which file belongs to which command. So this reads only what it is
* sure of, and when a version of Claude Code changes the file, it finds nothing.
*
* To remove the feature, delete this module and what imports it.
*/
const readLiveOutput = async ($, earlierFiles) => {
	if (earlierFiles === null) return null;
	const [file, ...others] = (await listOutputs($)).filter((path) => !earlierFiles.includes(path));
	return file === void 0 || others.length > 0 ? null : await readFileEnd($, file);
};
// src/text.ts
const ESCAPES = /\u001B(?:\[[\d:;<=>?]*[ -/]*[@-~]|[P\]X^_][^\u0007\u001B]*(?:\u0007|\u001B\\)|[ -/]+[0-~]|.)/gu;
const CONTROLS = /(?![\t\n\r])\p{Cc}/gu;
const dropOverwritten = (line) => line.split("\r").findLast((written) => written !== "") ?? "";
/**
* Removes colors and other terminal codes, which a pane refuses to draw. Of a
* line that a progress bar wrote over again and again, the last version stays.
*/
const toPlain = (text) => text.replaceAll(ESCAPES, "").replaceAll(CONTROLS, "").split("\n").map(dropOverwritten).join("\n");
/** Writes a text on one line. */
const toOneLine = (text) => toPlain(text).replaceAll(/\s+/gu, " ").trim();
const characters = new Intl.Segmenter("en", { granularity: "grapheme" });
const findCharacter = (text, index) => {
	const character = characters.segment(text).containing(index);
	const start = character?.index ?? index;
	return {
		end: start + (character?.segment.length ?? 0),
		start
	};
};
/**
* Cuts the end off a text that is longer than `maxLength`, and marks the cut. An emoji
* can be many characters long, and stays whole or goes.
*/
const shortenEnd = (text, maxLength) => text.length > maxLength ? `${text.slice(0, findCharacter(text, maxLength - 1).start)}…` : text;
/** Cuts off the start instead, for a text whose end says the most, as in a path. */
const shortenStart = (text, maxLength) => text.length > maxLength ? `…${text.slice(findCharacter(text, text.length - maxLength).end)}` : text;
/** Keeps a few words on the same line, wherever the text around them breaks. */
const keepTogether = (words) => words.replaceAll(" ", "\xA0");
/** Splits a text into lines. The line break at its end doesn't start another. */
const toLines = (text) => text === "" ? [] : text.replace(/\n$/u, "").split("\n");
/** Writes a number so that it can be read, as in `1,284` and `1.5`. */
const writeNumber = (amount) => amount.toLocaleString("en-US", { maximumFractionDigits: 1 });
/** Counts things in words, as in `1 line` and `2 lines`. */
const count = (amount, noun) => `${writeNumber(amount)} ${noun}${amount === 1 ? "" : "s"}`;
// src/blocks.ts
const MAX_LENGTH$1 = 3e4;
const MAX_LINES = 250;
const MAX_LINE_LENGTH$1 = 400;
const MAX_PARAGRAPH_LENGTH = 4e3;
const takeFitting = (lines, maxLineLength) => {
	const fitting = [];
	let length = 0;
	for (const line of lines.slice(0, MAX_LINES)) {
		const short = shortenEnd(line, maxLineLength);
		length += short.length;
		if (length > MAX_LENGTH$1) break;
		fitting.push(short);
	}
	return fitting;
};
/** A few words about the call, or about what isn't shown. */
const note = (text) => ({
	kind: "note",
	text
});
const noteHidden = (hidden, noun) => hidden > 0 ? [note(`… ${count(hidden, noun)}`)] : [];
/**
* Source code. Like the other blocks it is cut, and says so. Claude Code draws 100,000
* characters of a pane and leaves out the rest, so without the cut the calls below it
* would disappear.
*/
const code = (text, hints) => {
	const lines = toLines(toPlain(text));
	const shown = takeFitting(lines, MAX_LINE_LENGTH$1);
	return [{
		...hints,
		kind: "code",
		source: shown.join("\n")
	}, ...noteHidden(lines.length - shown.length, "more line")];
};
/** What a command printed. The end matters most, so the start is cut off. */
const output = (text, { isWhole = true, none = "No output" } = {}) => {
	const lines = toLines(toPlain(text).trim());
	const shown = takeFitting(lines.toReversed(), MAX_LINE_LENGTH$1).toReversed();
	return shown.length === 0 ? [note(none)] : [...isWhole ? noteHidden(lines.length - shown.length, "earlier line") : [note("… earlier output")], {
		kind: "output",
		text: shown.join("\n")
	}];
};
/** Text for people, with Markdown in it, where a line is often a whole paragraph. */
const prose = (text) => {
	const lines = toLines(toPlain(text));
	const shown = takeFitting(lines, MAX_PARAGRAPH_LENGTH);
	return [{
		kind: "prose",
		text: shown.join("\n")
	}, ...noteHidden(lines.length - shown.length, "more line")];
};
const writeHunk = ({ lines, newStart, oldStart }) => {
	const countWithout = (sign) => lines.filter((line) => !line.startsWith(sign) && !line.startsWith("\\")).length;
	return [`@@ -${oldStart},${countWithout("+")} +${newStart},${countWithout("-")} @@`, ...lines].join("\n");
};
const cleanChange = (line) => `${line.slice(0, 1)}${toPlain(line.slice(1))}`;
/**
* The changes to a file. The lines of each hunk are counted after the cut,
* because Claude Code doesn't draw a diff whose counts are off.
*/
const diff = (path, hunks) => {
	const changes = hunks.flatMap(({ lines }) => lines.map(cleanChange));
	const shown = takeFitting(changes, MAX_LINE_LENGTH$1);
	let start = 0;
	return [{
		kind: "diff",
		source: hunks.flatMap((hunk) => {
			const lines = shown.slice(start, start + hunk.lines.length);
			start += hunk.lines.length;
			return lines.length === 0 ? [] : [writeHunk({
				...hunk,
				lines
			})];
		}).join("\n"),
		path
	}, ...noteHidden(changes.length - shown.length, "more line")];
};
// src/tool.ts
const PATHS = [
	"file_path",
	"notebook_path",
	"path"
];
const TEXTS = [
	"command",
	"pattern",
	"query",
	"jql",
	"cql",
	"url",
	"title",
	"subject",
	"name",
	"summary",
	"description",
	"skill",
	"message",
	"body",
	"prompt"
];
const SECRET_NAME = /^value$|pass(?:code|phrase|wd|word)|secret|token|credential|api[_-]?key/iu;
const UUID = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/iu;
const textsSchema = record(string(), string().optional().catch(void 0)).catch({});
const structureSchema = union([array(json()), record(string(), json())]);
/** Claude Code puts tags around the error of a call that is a mistake. */
const removeErrorTags = (text) => text.replaceAll(/<\/?tool_use_error>/gu, "");
const explainText = (text) => {
	try {
		const structure = structureSchema.parse(JSON.parse(text));
		return code(JSON.stringify(structure, null, 2), { language: "json" });
	} catch {
		return output(text, { none: "The result has no text" });
	}
};
const explainAnswer = ({ isError, text }) => explainText(isError ? removeErrorTags(text) : text);
/**
* Any tool that has no entry of its own in `tools.ts`, such as those of MCP
* servers. Many of these answer in JSON.
*
* Such a call is about the text whose name is the first in `TEXTS`. Else it is about its
* first text, which mostly says what the call works on, such as `ENG-123`. A UUID
* tells people nothing, so any other text comes before it.
*
* The row of a call is always in view, so it never shows what may be a password, such as
* the `value` that a browser fills in.
*/
const anyTool = {
	explain: ({ answer, input }) => [...code(JSON.stringify(input, null, 2), { language: "json" }), ...answer === null ? [] : explainAnswer(answer)],
	readNote: () => "",
	readSubject: ({ input }) => {
		const texts = new Map(Object.entries(textsSchema.parse(input)).flatMap(([name, text = ""]) => text.trim() === "" || SECRET_NAME.test(name) ? [] : [[name, text]]));
		const find = (names) => names.flatMap((name) => texts.get(name) ?? []).at(0);
		const path = find(PATHS);
		if (path !== void 0) return {
			kind: "path",
			text: path
		};
		const all = [...texts.values()];
		const readable = all.find((text) => !UUID.test(text));
		return {
			kind: "text",
			text: find(TEXTS) ?? readable ?? all[0] ?? ""
		};
	}
};
/**
* Makes a tool from what is known about its input and result. A call that
* doesn't look like that is shown as `anyTool` shows it.
*/
const defineTool = (spec) => {
	const explainWithoutResult = (answer, input) => answer.isError || spec.answeredInText === void 0 ? explainAnswer(answer) : spec.answeredInText(answer.text, input);
	const readResult = ({ answer }) => answer === null || answer.isError ? void 0 : spec.result.safeParse(answer.result).data;
	return {
		explain: (use) => {
			const { data: input } = spec.input.safeParse(use.input);
			const result = readResult(use);
			if (input === void 0) return anyTool.explain(use);
			return result === void 0 ? [...spec.asked(input), ...use.answer === null ? [] : explainWithoutResult(use.answer, input)] : spec.answered(result, input);
		},
		readNote: (use) => {
			const result = readResult(use);
			return result === void 0 ? "" : spec.note(result);
		},
		readSubject: (use) => {
			const { data: input } = spec.input.safeParse(use.input);
			return input === void 0 ? anyTool.readSubject(use) : spec.subject(input);
		}
	};
};
// src/file-url.ts
const MAX_LENGTH = 2048;
/**
* The address of a file, for a link that opens it. Null when there is none that Claude
* Code can draw: it takes no longer ones, and a relative path doesn't say from where.
*/
const toFileUrl = (path) => {
	const url = `file://${path.toWellFormed().split("/").map((name) => encodeURIComponent(name)).join("/")}`;
	return path.startsWith("/") && url.length <= MAX_LENGTH ? url : null;
};
// src/notebook.ts
const CELL_BREAK = /\n(?=<cell id=")/u;
const CELL_START = /^<cell id="[^"]*">(?:<cell_type>\w+<\/cell_type>)?(?:<language>[^<]*<\/language>)?/u;
const CELL_END = /<\/cell id="[^"]*">\s*/u;
const LANGUAGE = /^<cell id="[^"]*"><language>(?<name>[^<]*)<\/language>/mu;
/**
* Reads the cells of a notebook from the text that Claude gets of it, where each is
* between tags and what it printed comes after it. Only that text is always there:
* behind an app, Claude Code empties the cells of a saved result. It names the language
* unless that is Python.
*/
const readCells = (text) => ({
	language: LANGUAGE.exec(text)?.groups?.["name"] ?? "python",
	source: text.split(CELL_BREAK).map((cell) => cell.replace(CELL_START, "").replace(CELL_END, "\n\n").trimEnd()).filter((cell) => cell !== "").join("\n\n")
});
// src/paths.ts
/** Splits a path into the folder, with the slash at its end, and the name in it. */
const splitPath = (path) => {
	const nameStart = Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\")) + 1;
	return {
		folder: path.slice(0, nameStart),
		name: path.slice(nameStart)
	};
};
const useSlashes = (path) => path.replaceAll("\\", "/");
/** Leaves out the folder of the project, when the path is in it. */
const removeRoot = (path, root) => useSlashes(path).startsWith(`${useSlashes(root)}/`) ? path.slice(root.length + 1) : path;
// src/pictures.ts
const KB = 1024;
const PNG_START = /^iVBORw0KGgoAAAANSUhEUg[\dA-Za-z+/]{10}/u;
const WIDTH_BYTE = 16;
const HEIGHT_BYTE = 20;
const PRINTED = /^data:image\/(?<type>[a-z]+)/iu;
/** The largest PNG file that Claude Code draws. */
const MAX_PNG_BYTES = 2 * KB * KB;
const writeBytes = (bytes) => {
	const size = Math.ceil(bytes / KB);
	return size < KB ? `${writeNumber(size)} KB` : `${writeNumber(size / KB)} MB`;
};
/**
* A picture. Terminals draw only PNG, so others are described in words. So is one that
* isn't what it says it is, because one bad picture keeps the whole pane from being drawn.
*/
const picture = ({ base64, bytes, href, name, size }) => {
	const facts = [...size === null ? [] : [`${size.width}×${size.height}`], writeBytes(bytes)].join(" · ");
	const drawing = size === null || !PNG_START.test(base64) || base64.length > 2796202 ? null : {
		...size,
		alt: name,
		png: base64
	};
	return {
		drawing,
		href,
		caption: drawing === null ? `${name} · ${facts}` : facts,
		kind: "image"
	};
};
const readPngSize = (base64) => {
	const [start] = PNG_START.exec(base64) ?? [];
	if (start === void 0) return null;
	const bytes = Uint8Array.from(atob(start), (byte) => byte.codePointAt(0) ?? 0);
	const header = new DataView(bytes.buffer);
	const height = header.getUint32(HEIGHT_BYTE);
	const width = header.getUint32(WIDTH_BYTE);
	return height === 0 || width === 0 ? null : {
		height,
		width
	};
};
/**
* Reads a picture that a command printed, which is a data URL. Null when it isn't one.
*
* Claude Code makes a large picture smaller before Claude gets it, and then this is
* about the smaller one.
*/
const readPrinted = (text) => {
	const [start = "", base64 = ""] = text.trim().split(",", 2);
	const type = PRINTED.exec(start)?.groups?.["type"];
	return type === void 0 || !start.endsWith(";base64") || base64 === "" ? null : picture({
		base64,
		bytes: base64.length * 3 / 4,
		href: null,
		name: `${type.toUpperCase()} picture`,
		size: readPngSize(base64)
	});
};
// src/tools.ts
const MAX_LINE_LENGTH = 4096;
const NOTEBOOK = /\.ipynb$/iu;
const toPath = (text) => ({
	kind: "path",
	text
});
const toText = (text) => ({
	kind: "text",
	text
});
const toLine = (text) => shortenEnd(toOneLine(text), MAX_LINE_LENGTH);
const lineSchema = string().transform(toLine);
const hunksSchema = array(object({
	lines: array(string()),
	newStart: number(),
	oldStart: number()
}));
const countChanges = (hunks) => {
	const lines = hunks.flatMap((hunk) => hunk.lines);
	const countSign = (sign) => writeNumber(lines.filter((line) => line.startsWith(sign)).length);
	return `+${countSign("+")} −${countSign("-")}`;
};
/** A picture as the result of a call has it: as a file, and as Claude got it. */
const imageSchema = object({
	base64: string(),
	dimensions: object({
		originalHeight: number(),
		originalWidth: number()
	}).optional().catch(void 0),
	originalSize: number()
});
const explainImage = ({ base64, dimensions, originalSize }, path) => picture({
	base64,
	bytes: originalSize,
	href: toFileUrl(path),
	name: toLine(splitPath(path).name),
	size: dimensions === void 0 ? null : {
		height: dimensions.originalHeight,
		width: dimensions.originalWidth
	}
});
const linkToPicture = (path) => ({
	caption: toLine(splitPath(path).name),
	drawing: null,
	href: toFileUrl(path),
	kind: "image"
});
const readInText = (text, path) => {
	if (text === "") return [linkToPicture(path)];
	if (NOTEBOOK.test(path)) {
		const { language, source } = readCells(text);
		return code(source, { language });
	}
	return output(text);
};
const read = defineTool({
	input: object({ file_path: string() }),
	result: discriminatedUnion("type", [object({
		file: object({
			content: string(),
			startLine: number()
		}),
		type: literal("text")
	}), object({
		file: imageSchema,
		type: literal("image")
	})]),
	subject: (input) => toPath(toLine(input.file_path)),
	note: (result) => result.type === "text" ? count(toLines(result.file.content).length, "line") : "image",
	asked: () => [],
	answeredInText: (text, input) => readInText(text, input.file_path),
	answered: (result, input) => result.type === "text" ? code(result.file.content, {
		path: toLine(input.file_path),
		startLine: result.file.startLine
	}) : [explainImage(result.file, input.file_path)]
});
const edit = defineTool({
	input: object({
		file_path: lineSchema,
		new_string: string(),
		old_string: string()
	}),
	result: object({ structuredPatch: hunksSchema }),
	subject: (input) => toPath(input.file_path),
	note: (result) => countChanges(result.structuredPatch),
	asked: (input) => [
		note("Replace"),
		...code(input.old_string, { path: input.file_path }),
		note("with"),
		...code(input.new_string, { path: input.file_path })
	],
	answeredInText: () => [],
	answered: (result, input) => diff(input.file_path, result.structuredPatch)
});
const write = defineTool({
	input: object({
		content: string(),
		file_path: lineSchema
	}),
	result: object({
		content: string(),
		structuredPatch: hunksSchema,
		type: _enum(["create", "update"])
	}),
	subject: (input) => toPath(input.file_path),
	note: (result) => result.type === "create" ? `+${writeNumber(toLines(result.content).length)}` : countChanges(result.structuredPatch),
	asked: (input) => code(input.content, {
		path: input.file_path,
		startLine: 1
	}),
	answeredInText: () => [],
	answered: (result, input) => result.type === "create" ? code(result.content, {
		path: input.file_path,
		startLine: 1
	}) : diff(input.file_path, result.structuredPatch)
});
const notebookEdit = defineTool({
	input: object({
		new_source: string(),
		notebook_path: lineSchema
	}),
	result: object({
		language: string(),
		new_source: string()
	}),
	subject: (input) => toPath(input.notebook_path),
	note: () => "",
	asked: (input) => code(input.new_source, {}),
	answeredInText: () => [],
	answered: (result) => code(result.new_source, { language: result.language })
});
const explainPrinted = (text) => {
	if (text === "") return [note("The command printed a picture, which can't be shown now.")];
	const printed = readPrinted(text);
	return printed === null ? output(text) : [printed];
};
const bash = defineTool({
	input: object({ command: string() }),
	result: object({
		backgroundTaskId: string().optional(),
		isImage: boolean().default(false),
		isWhole: boolean().default(true),
		stderr: string(),
		stdout: string()
	}),
	subject: (input) => toText(input.command),
	note: (result) => {
		if (result.isImage) return "image";
		return result.backgroundTaskId === void 0 ? "" : "in background";
	},
	asked: (input) => code(input.command, { language: "bash" }),
	answered: (result, input) => [...code(input.command, { language: "bash" }), ...result.isImage ? [...explainPrinted(result.stdout), ...result.stderr === "" ? [] : output(result.stderr)] : output([result.stdout, result.stderr].filter(Boolean).join("\n"), { isWhole: result.isWhole })]
});
const webFetch = defineTool({
	input: object({ url: lineSchema }),
	result: object({
		code: number(),
		result: string()
	}),
	subject: (input) => toText(input.url),
	note: (result) => `HTTP ${result.code}`,
	asked: (input) => [note(input.url)],
	answeredInText: (text) => prose(text),
	answered: (result, input) => [note(input.url), ...prose(result.result)]
});
const webSearch = defineTool({
	input: object({ query: lineSchema }),
	result: object({ results: array(union([string().transform(() => []), object({ content: array(object({
		title: string(),
		url: string()
	})) }).transform(({ content }) => content)])) }),
	subject: (input) => toText(input.query),
	note: (result) => count(result.results.flat().length, "result"),
	asked: (input) => [note(input.query)],
	answered: (result, input) => [note(input.query), ...output(result.results.flat().map(({ title, url }) => `${title}\n${url}`).join("\n\n"))]
});
const toolSearch = defineTool({
	input: object({ query: lineSchema }),
	result: object({ matches: array(string()) }),
	subject: (input) => toText(input.query),
	note: () => "",
	asked: (input) => [note(input.query)],
	answered: (result, input) => [note(input.query), ...output(result.matches.join("\n"), { none: "No tools found" })]
});
const agent = defineTool({
	input: object({
		description: string(),
		prompt: string()
	}),
	result: object({
		content: array(object({ text: string() })).default([]),
		status: string(),
		totalToolUseCount: number().optional()
	}),
	subject: (input) => toText(input.description),
	note: (result) => result.totalToolUseCount === void 0 ? "in background" : count(result.totalToolUseCount, "call"),
	asked: (input) => prose(input.prompt),
	answered: (result, input) => [...prose(input.prompt), ...result.content.flatMap(({ text }) => prose(text))]
});
const TOOLS = /* @__PURE__ */ new Map([
	["Agent", agent],
	["Bash", bash],
	["Edit", edit],
	["NotebookEdit", notebookEdit],
	["Read", read],
	["ToolSearch", toolSearch],
	["WebFetch", webFetch],
	["WebSearch", webSearch],
	["Write", write]
]);
/**
* Finds what the timeline knows about a tool. To show another tool better than
* `anyTool` does, define it above and add it to `TOOLS`.
*
* Paths, addresses and searches are read as one line without terminal codes, because a
* single control character keeps the whole pane from being drawn.
*
* Every picture that `Read` found has a link to its file, which needs the path as it
* came. `Write` shows a new file whole, because it has no changes. An `Agent` in
* the background has no report to show: that comes later, in the conversation.
*
* What Claude reads of an edit only says that it worked. So when an edit has no result,
* it shows what Claude asked for. A picture that `Read` found has no text.
*/
const findTool = (name) => TOOLS.get(name) ?? anyTool;
/**
* Names a tool. For one of an MCP server that is what it does, and then whose it is, as
* in `create_issue (github)`. Where that is longer than `maxLength`, only what it does is
* left, which can still be longer.
*/
const nameTool = (tool, maxLength = Number.POSITIVE_INFINITY) => {
	const [prefix, server = "", ...rest] = tool.split("__");
	const action = rest.join("__");
	if (prefix !== "mcp" || server === "" || action === "") return tool;
	const whole = `${action} (${server})`;
	return whole.length > maxLength ? action : whole;
};
// src/outcome.ts
const MAX_PROBLEM_LENGTH = 160;
const EXIT_CODE = /^Exit code (?<code>\d+)$/mu;
const ECHOED_COMMAND = /^[$>] /u;
const FAILED_TEST = /^[×✖✗✘]/u;
const COMPLAINT = /\b(?:cannot|denied|error|exception|fail(?:ed|s|ure)?|fatal|no such|not found|panic)\b/iu;
const ALL_CLEAR = /\b(?:0|no) (?:errors?|fail)/iu;
const isProblem = (line) => (FAILED_TEST.test(line) || COMPLAINT.test(line)) && !ALL_CLEAR.test(line);
/**
* Finds the line of an error that says what went wrong: the first that looks
* like it, or else the last one, where many programs say it.
*/
const findProblem = (text) => {
	const lines = toPlain(removeErrorTags(text)).split("\n").map((line) => line.trim()).filter((line) => line !== "" && !EXIT_CODE.test(line) && !ECHOED_COMMAND.test(line));
	return shortenEnd(toOneLine(lines.find(isProblem) ?? lines.at(-1) ?? ""), MAX_PROBLEM_LENGTH);
};
const isMistake = (text) => text.startsWith("<tool_use_error>") && !text.includes("denied by your perm");
/**
* Reads how a call ended.
*
* An error of a call that never ran is either a mistake in the call, such as an
* edit of text that isn't in the file, or a refusal. Claude Code tags only the
* mistakes, and one kind of refusal: a file that a rule keeps from Claude.
*
* A person who refuses a call also stops the turn, as when they stop a call that
* runs. Either way there is no problem to show: they know what they did.
*/
const readOutcome = (answer, { isAborted, ms, tool }) => {
	if (!answer.isError) return {
		kind: "done",
		note: findTool(tool).readNote({
			answer,
			input: null
		}),
		problem: "",
		ms
	};
	if (isAborted) return {
		kind: ms === null ? "denied" : "stopped",
		note: "",
		problem: "",
		ms
	};
	const exitCode = EXIT_CODE.exec(answer.text)?.groups?.["code"];
	return {
		kind: ms !== null || isMistake(answer.text) ? "failed" : "denied",
		note: exitCode === void 0 ? "" : `exit ${exitCode}`,
		problem: findProblem(answer.text),
		ms
	};
};
// src/saved-answer.ts
const PRINTED_NOTHING = "(Bash completed with no output)";
const FILE_IS_EMPTY = "<system-reminder>";
const NO_REST = "\n… The rest can't be read.";
const MAX_PRINTED_LENGTH = 3e4;
const MAX_PICTURE_BYTES = 2796302;
const NUMBERED_LINE = /^ *(?<number>\d+)[\t→](?<line>.*)$/su;
const LARGE_OUTPUT = /^<persisted-output>\n[^\n]* saved to: (?<path>[^\n]+)\n\nPreview [^\n]*\n(?<preview>.*?)(?:\n\.\.\.)?\n<\/persisted-output>$/su;
const FAILED = /^Exit code \d+\n/u;
const LEFT_OUT = /\n\n\.{3} \[(?<length>\d+) characters truncated\] \.{3}\n\n/u;
const commandSchema = looseObject({
	backgroundTaskId: string().optional(),
	isImage: boolean().optional(),
	persistedOutputPath: string().optional(),
	stderr: string(),
	stdout: string()
});
const emptiedFileSchema = looseObject({
	file: looseObject({ content: literal("") }),
	type: literal("text")
});
const createEmptied = (tool, text) => {
	if (tool === "Bash") return {
		isImage: text === "",
		persistedOutputPath: LARGE_OUTPUT.exec(text)?.groups?.["path"],
		stderr: "",
		stdout: ""
	};
	const start = NUMBERED_LINE.exec(text)?.groups?.["number"];
	return tool === "Read" && (start !== void 0 || text.startsWith(FILE_IS_EMPTY)) ? {
		file: {
			content: "",
			startLine: Number(start ?? 1)
		},
		type: "text"
	} : void 0;
};
const findPrinted = (text, taskId) => {
	if (text === PRINTED_NOTHING) return "";
	const lines = text.split("\n");
	const end = lines.findIndex((line) => taskId !== void 0 && line.includes(taskId));
	return end === -1 ? text : lines.slice(0, end).join("\n");
};
const readEndOrKeepStart = async ($, path, start) => {
	try {
		const { isWhole, text } = await readFileEnd($, path);
		return {
			isWhole,
			stdout: text
		};
	} catch {
		return { stdout: `${start}${NO_REST}` };
	}
};
const readPicture = async ($, path) => {
	try {
		const { size } = await $.fs.stat(path);
		return size > MAX_PICTURE_BYTES ? "" : await $.fs.read(path);
	} catch {
		return "";
	}
};
const restoreCommand = async ($, command, text) => {
	const { persistedOutputPath: path, ...rest } = command;
	const isEmptied = command.stdout === "" && command.stderr === "";
	if (command.isImage === true) return isEmptied ? {
		...rest,
		stdout: path === void 0 ? "" : await readPicture($, path)
	} : command;
	if (path !== void 0) {
		const preview = LARGE_OUTPUT.exec(text)?.groups?.["preview"] ?? text;
		const start = isEmptied ? preview : command.stdout;
		return {
			...rest,
			...await readEndOrKeepStart($, path, start)
		};
	}
	return isEmptied ? {
		...rest,
		stdout: findPrinted(text, command.backgroundTaskId)
	} : command;
};
const markCutEnd = (text) => {
	const [exit = ""] = FAILED.exec(text) ?? [];
	const leftOut = LEFT_OUT.exec(text);
	return text.length - exit.length - (leftOut?.[0].length ?? 0) + Number(leftOut?.groups?.["length"] ?? 0) === MAX_PRINTED_LENGTH ? `${text}${NO_REST}` : text;
};
const findLines = (text) => text.split("\n").flatMap((line) => NUMBERED_LINE.exec(line)?.groups?.["line"] ?? []).join("\n");
/**
* Puts back what is missing from a result.
*
* Of a large output, the result has only the start, and a file has all of it. The end
* matters most, so that is read from the file. When the file is gone, the start stays,
* and says that it is one. So does the output of a command that failed, which gets no
* file: Claude Code keeps 30,000 characters of it, and then leaves out their middle.
*
* Behind an app, Claude Code empties what a command printed and what `Read` found once
* the result is saved, and an older call of a subagent has no result at all. Then only
* the text that Claude read is left. That has more in it: a line that names the task of
* a command in the background, the numbers of the lines of a file, and reminders.
*
* A picture that a command printed has no text. Of a large one, a file has all of it. Of
* the others, only that there was one is left, until the session is resumed.
* `original-picture.ts` puts back those that `Read` found.
*/
const restoreAnswer = async ($, tool, answer) => {
	const { isError, text } = answer;
	if (isError) return tool === "Bash" ? {
		...answer,
		text: markCutEnd(text)
	} : answer;
	const result = answer.result ?? createEmptied(tool, text);
	const { data: command } = commandSchema.safeParse(result);
	if (command !== void 0) {
		const restored = await restoreCommand($, command, text);
		return restored === command ? answer : {
			...answer,
			result: restored
		};
	}
	const { data: read } = emptiedFileSchema.safeParse(result);
	if (read !== void 0) {
		const file = {
			...read.file,
			content: findLines(text)
		};
		return {
			...answer,
			result: {
				...read,
				file
			}
		};
	}
	return answer;
};
// src/uses.ts
const recent = /* @__PURE__ */ new Map();
/**
* Keeps the input and the result of a call, as long as it is one of the newest. The
* saved list of calls has neither, because a result can be megabytes. An older call is
* read from the conversation, which gets a result only a moment after the hooks do.
*/
const rememberUse = (id, use) => {
	recent.delete(id);
	recent.set(id, use);
	for (const oldest of [...recent.keys()].slice(0, -10)) recent.delete(oldest);
};
/** A mod can refuse a call too. Claude reads that as an error. */
const toAnswer = (ran) => ({
	isError: ran.deny !== void 0 || ran.isError === true,
	result: ran.result,
	text: ran.deny ?? ran.text ?? ""
});
const findAsSaved = async ($, { agent, id }) => {
	const known = recent.get(id);
	if (known !== void 0) return {
		kind: "found",
		use: known
	};
	const messages = await $.session.messages(agent === null ? {} : { agentId: agent.id });
	if ("deny" in messages) return { kind: "unreadable" };
	const saved = messages.flatMap(({ toolUses }) => toolUses).find((use) => use.tool_use_id === id);
	if (saved === void 0) return { kind: "gone" };
	const { input, isError = false, result, text } = saved;
	return {
		kind: "found",
		use: {
			answer: text === void 0 ? null : {
				isError,
				result,
				text
			},
			input
		}
	};
};
/**
* Finds the input and the result of a call, and puts back what is missing from the
* result. One without a result yet isn't remembered, so that the next look finds it.
*/
const findUse = async ($, call) => {
	const found = await findAsSaved($, call);
	if (found.kind !== "found" || found.use.answer === null) return found;
	const answer = await restoreAnswer($, call.tool, found.use.answer);
	const use = {
		...found.use,
		answer
	};
	rememberUse(call.id, use);
	return {
		kind: "found",
		use
	};
};
// src/recording.ts
const MAX_PATH_LENGTH = 400;
const MAX_TEXT_LENGTH = 200;
const MAX_TASK_LENGTH = 100;
const savePhase = async ($, id, change) => {
	await changeCalls($, (all) => changePhase(all, id, change));
};
const shortenSubject = ({ kind, text }, root) => ({
	kind,
	text: kind === "path" ? shortenStart(toOneLine(removeRoot(text, root)), MAX_PATH_LENGTH) : shortenEnd(toOneLine(text), MAX_TEXT_LENGTH)
});
const findAgent = async ($, id) => {
	const known = (await $.agent.list()).find((agent) => agent.id === id);
	const task = shortenEnd(toOneLine(known?.description ?? ""), MAX_TASK_LENGTH);
	return {
		id,
		task: task === "" ? "Subagent" : task
	};
};
/**
* Lists each call that Claude and its subagents make. It only watches: what a
* tool gets, and what Claude gets back, stay as they are.
*
* Two events tell how a call goes. `tool.call` is around all of it, the wait for
* permission included. `tool.run` is around the run alone, so it gives the
* duration, and a call without one was refused.
*
* Each call keeps the task of the subagent that made it, because Claude Code forgets
* a subagent some time after it ends.
*
* A changed setting loads the mod again, and the hooks that wait for a call go on in
* the old one. So what they know of the call is kept in the session's state, where the
* new one finds it. A hook that is cut off never says that its call is over, so the end
* of the turn does.
*
* The list is saved with the conversation, so it is there after a resume. The
* input and the result of a call aren't in it: they can be megabytes, and the
* conversation has them already.
*/
const recordCalls = (on) => {
	on("tool.call", async ($, e, next) => {
		const { agentId = null, requestMeta: _requestMeta, tool, tool_use_id: id, ...input } = e;
		await changeFlights($, (all) => addFlight(all, {
			agentId,
			id
		}));
		const use = {
			answer: null,
			input
		};
		rememberUse(id, use);
		try {
			const since = await $.clock.now();
			const root = await $.session.root();
			const subject = shortenSubject(findTool(tool).readSubject(use), root);
			const agent = agentId === null ? null : await findAgent($, agentId);
			await changeCalls($, (all) => addCall(all, {
				phase: {
					kind: "waiting",
					since
				},
				agent,
				id,
				subject,
				tool
			}));
			const ran = await next(e);
			const answer = toAnswer(ran);
			const isAborted = next.signal.aborted;
			rememberUse(id, {
				answer,
				input
			});
			await savePhase($, id, (phase) => {
				const ms = phase.kind === "running" ? phase.ms : null;
				return readOutcome(answer, {
					isAborted,
					ms,
					tool
				});
			});
			return ran;
		} finally {
			await changeFlights($, (all) => endFlight(all, id));
		}
	});
	on("turn.complete", async ($, e, next) => {
		const { agentId = null } = e;
		await changeFlights($, (all) => endTurn(all, agentId));
		return await next(e);
	});
	on("tool.run", async ($, e, next) => {
		const { tool, tool_use_id: id } = e;
		if (findFlight(await read$1($, flights), id) === null) return await next(e);
		if (isShell(tool)) await watchCommand($, id);
		const since = await $.clock.now();
		await savePhase($, id, () => ({
			kind: "running",
			ms: null,
			since
		}));
		try {
			return await next(e);
		} finally {
			const ms = await $.clock.now() - since;
			await savePhase($, id, () => ({
				kind: "running",
				ms,
				since
			}));
		}
	});
};
// src/app-blocks.ts
const HUNK_START = /^@@ -\d+(?:,\d+)? \+\d+(?:,\d+)? @@/mu;
const SPARE_DIGITS = 2;
const NARROWEST_LETTER_PIXELS = 6.6;
/** How large a column and a row are in the desktop app. */
const CELL_PIXELS$1 = {
	height: 20,
	width: 8.4
};
const countDigits = (amount) => String(amount).length;
const describeLines = (first, last) => first === last ? `Line ${writeNumber(first)}` : `Lines ${writeNumber(first)}–${writeNumber(last)}`;
const fitNumbers = (block) => {
	const { startLine, ...unnumbered } = block;
	if (startLine === void 0) return [block];
	const lineCount = block.source.split("\n").length;
	const last = startLine + lineCount - 1;
	return countDigits(last) <= countDigits(lineCount) + SPARE_DIGITS ? [block] : [note(describeLines(startLine, last)), unnumbered];
};
const isSafeToFill = ({ language, source }) => language === "json" || language === "log" || language === "bash" && !source.includes("\n");
const fillWidth = (text, columns) => {
	const lines = text.split("\n");
	const last = lines.at(-1) ?? "";
	const lettersPerLine = Math.ceil(columns * CELL_PIXELS$1.width / NARROWEST_LETTER_PIXELS);
	return lines.some((line) => line.length >= lettersPerLine) ? text : `${text}${" ".repeat(lettersPerLine - last.length)}`;
};
const writeOutputAsCode = (block) => block.kind === "output" ? {
	kind: "code",
	language: HUNK_START.test(block.text) ? "diff" : "log",
	source: block.text
} : block;
const fitToDesktop = (block, columns) => {
	if (block.kind !== "code") return [block];
	return isSafeToFill(block) ? [{
		...block,
		source: fillWidth(block.source, columns)
	}] : fitNumbers(block);
};
/**
* Changes what a call shows to what the apps draw best.
*
* Output becomes code, because the desktop app gives code a button to copy it, and
* colors. For most output, the language of log files fits best.
*
* The desktop app makes a block of code only as wide as its longest line, and nothing
* else can widen it. So there, spaces at the end fill the card. There are enough for the
* smallest size of code that people can choose in the app, and those that don't fit are
* not drawn. They are copied too, so only text gets them that they can't break: not files,
* patches, or commands of several lines, where the last one can be the end of a heredoc.
*
* The desktop app makes the room for line numbers only two digits wider than the number
* of lines needs, and cuts off the start of longer ones: of three lines from 1284 on,
* the first would be 284. So there, a line above such code says which lines it has.
*/
const fitToApp = (blocks, { columns, surface }) => {
	const drawable = blocks.map(writeOutputAsCode);
	return surface === "desktop" ? drawable.flatMap((block) => fitToDesktop(block, columns)) : drawable;
};
// src/marks.ts
const SPINNER = [
	"⠋",
	"⠙",
	"⠹",
	"⠸",
	"⠼",
	"⠴",
	"⠦",
	"⠧",
	"⠇",
	"⠏"
];
/**
* How each phase looks. Each has an icon of its own, so that it can be told
* without color. A quiet phase needs nothing from the person, so it is drawn dim
* and leaves color to the others.
*/
const MARKS = {
	denied: {
		color: "error",
		icon: "⊘",
		isQuiet: false
	},
	done: {
		color: "inactive",
		icon: "✓",
		isQuiet: true
	},
	failed: {
		color: "error",
		icon: "✗",
		isQuiet: false
	},
	running: {
		color: "claude",
		icon: SPINNER[0],
		isQuiet: false
	},
	stopped: {
		color: "inactive",
		icon: "■",
		isQuiet: true
	},
	waiting: {
		color: "permission",
		icon: "?",
		isQuiet: false
	}
};
/** The icon of a phase at that moment. That of a running call turns. */
const readIcon = ({ kind }, now) => kind === "running" ? SPINNER[Math.floor(now / 1e3) % SPINNER.length] : MARKS[kind].icon;
// src/timing.ts
const SECOND = 1e3;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const LONGEST_IN_HOURS = 100 * HOUR;
const SLOW = 2 * SECOND;
const pad = (amount) => String(Math.floor(amount)).padStart(2, "0");
/**
* Writes a duration, such as `1m 02s`. In the first 100 days, it takes at most seven
* characters.
*/
const formatDuration = (ms) => {
	if (ms < MINUTE) return `${(Math.floor(ms / 100) / 10).toFixed(1)}s`;
	if (ms < HOUR) return `${Math.floor(ms / MINUTE)}m ${pad(ms % MINUTE / SECOND)}s`;
	return ms < LONGEST_IN_HOURS ? `${Math.floor(ms / HOUR)}h ${pad(ms % HOUR / MINUTE)}m` : `${Math.floor(ms / DAY)}d ${pad(ms % DAY / HOUR)}h`;
};
/**
* How wide the bar of a call is, next to that of the longest call. Only a call
* of two seconds or more has one, so that the slow ones stand out.
*/
const measureBar = (ms, longestMs) => ms < SLOW ? 0 : Math.max(1, Math.round(ms / longestMs * 6));
// src/pane-facts.ts
const SHORTEST_SHOWN_MS = 100;
const MAX_NAME_SHARE = 1 / 3;
/** One fact about a call. Empty when there is none. */
const readFact = (phase) => {
	if (phase.kind === "running") return "";
	return phase.kind === "waiting" || phase.kind === "denied" ? phase.kind : phase.note;
};
/** Writes how long a call ran. Empty when that was too short to matter. */
const readDuration = (call, now) => {
	const ms = measure(call, now);
	return ms < SHORTEST_SHOWN_MS ? "" : formatDuration(ms);
};
/** What went wrong with a call. Empty when nothing did, or not yet. */
const readProblem = (phase) => "problem" in phase ? phase.problem : "";
/** The most that is read from any of the calls, or 0 when there are none. */
const findWidest = (calls, read) => Math.max(0, ...calls.map((call) => read(call)));
/**
* How wide the column with the names of the tools is, in lines that are `columns` wide.
* One long name can't take the room that the other calls need for what they are about.
*/
const measureNames = (calls, columns) => {
	const most = Math.min(16, Math.floor(columns * MAX_NAME_SHARE));
	return Math.min(most, findWidest(calls, ({ tool }) => nameTool(tool, most).length));
};
// src/app-summary.tsx
const ICON_COLUMNS$1 = 2;
const GAP = 1;
const TEXT_INDENT = 3;
const BAR_ROWS = .3;
const FILL_LINE = {
	flexGrow: 1,
	flexShrink: 1,
	minWidth: 0,
	width: 0
};
const SubjectText$1 = ({ isWhole, parts: { Text }, subject: { kind, text } }) => {
	const { folder, name } = kind === "path" ? splitPath(text) : {
		folder: "",
		name: text
	};
	const space = name === "" ? "" : "  ";
	return /* @__PURE__ */ h(Text, { wrap: isWhole ? "wrap" : "truncate-end" }, isWhole ? /* @__PURE__ */ h(Text, { dimColor: true }, folder) : null, name, isWhole || folder === "" ? null : /* @__PURE__ */ h(Text, { dimColor: true }, `${space}${folder}`));
};
const End = ({ children, minColumns, parts: { Box } }) => /* @__PURE__ */ h(Box, {
	flexShrink: 0,
	justifyContent: "flex-end",
	minWidth: minColumns
}, children);
/**
* The lines that tell what a call is about, and below them what went wrong.
*
* The apps can only cut a line at its end, so the name of a file comes before its
* folder. An expanded call shows the path as it is written, on lines of its own, because
* it is nowhere else.
*
* The apps break a line within a word only in a column. So what may be a long word, such
* as a path, is in one.
*/
const AppSummary = ({ call, grid, isExpanded, now, parts }) => {
	const { Box, Text } = parts;
	const { phase, subject, tool } = call;
	const { color, isQuiet } = MARKS[phase.kind];
	const isWhole = isExpanded && subject.kind === "path";
	const isBelow = grid.hasSubjectBelow || isWhole;
	const problem = readProblem(phase);
	const fact = readFact(phase);
	const duration = readDuration(call, now);
	const bar = measureBar(measure(call, now), grid.longestMs);
	const about = /* @__PURE__ */ h(SubjectText$1, {
		isWhole,
		parts,
		subject
	});
	return /* @__PURE__ */ h(Box, { flexDirection: "column" }, /* @__PURE__ */ h(Box, { columnGap: GAP }, /* @__PURE__ */ h(Box, {
		flexShrink: 0,
		width: ICON_COLUMNS$1
	}, /* @__PURE__ */ h(Text, { color }, readIcon(phase, now))), /* @__PURE__ */ h(Box, isBelow ? FILL_LINE : {
		flexShrink: 0,
		width: grid.nameColumns
	}, /* @__PURE__ */ h(Text, {
		dimColor: isQuiet,
		wrap: "truncate-end"
	}, isBelow ? nameTool(tool) : nameTool(tool, grid.nameColumns))), isBelow ? null : /* @__PURE__ */ h(Box, FILL_LINE, about), grid.hasBars ? /* @__PURE__ */ h(Box, {
		alignSelf: "center",
		flexShrink: 0,
		width: 6
	}, bar === 0 ? null : /* @__PURE__ */ h(Box, {
		backgroundColor: isQuiet ? "promptBorder" : color,
		height: BAR_ROWS,
		width: bar
	})) : null, fact === "" && grid.factColumns === 0 ? null : /* @__PURE__ */ h(End, {
		minColumns: grid.factColumns,
		parts
	}, /* @__PURE__ */ h(Text, isQuiet ? { dimColor: true } : { color }, fact)), duration === "" && grid.durationColumns === 0 ? null : /* @__PURE__ */ h(End, {
		minColumns: grid.durationColumns,
		parts
	}, /* @__PURE__ */ h(Text, {
		dimColor: isQuiet,
		tabular: true
	}, duration))), isBelow && subject.text !== "" ? /* @__PURE__ */ h(Box, {
		flexDirection: "column",
		paddingLeft: TEXT_INDENT
	}, about) : null, problem === "" ? null : /* @__PURE__ */ h(Box, { paddingLeft: TEXT_INDENT }, /* @__PURE__ */ h(Text, {
		color: "error",
		wrap: "truncate-end"
	}, problem)));
};
/**
* What a call says in one line of text. Screen readers read it, and VS Code and the
* mobile apps draw it in place of the boxes in a button.
*/
const describeCall = (call, now) => [
	readIcon(call.phase, now),
	nameTool(call.tool),
	call.subject.text,
	readFact(call.phase),
	readDuration(call, now),
	readProblem(call.phase)
].filter((text) => text !== "").join(" ");
// src/pane-blocks.tsx
const MAX_IMAGE_ROWS = 20;
const OPEN_LABEL = keepTogether("Open picture");
/**
* Fits a picture in a room that many columns wide, and keeps its shape. It is
* drawn at its own size when there is room.
*/
const fitImage = ({ height, width }, room, cell) => {
	const scale = Math.min(1, room * cell.width / width, MAX_IMAGE_ROWS * cell.height / height);
	return {
		columns: Math.max(1, Math.round(width * scale / cell.width)),
		rows: Math.max(1, Math.round(height * scale / cell.height))
	};
};
/** One part of what an expanded call shows. */
const Detail = ({ block, cellPixels, columns, parts: { Box, Code, Image, Link, Markdown, Text } }) => {
	switch (block.kind) {
		case "code": {
			const { kind: _kind, ...props } = block;
			return /* @__PURE__ */ h(Code, props);
		}
		case "diff": return /* @__PURE__ */ h(Code, {
			format: "diff",
			path: block.path,
			source: block.source
		});
		case "image": {
			const { caption, drawing, href } = block;
			return /* @__PURE__ */ h(Box, { flexDirection: "column" }, drawing === null ? null : /* @__PURE__ */ h(Image, {
				...fitImage(drawing, columns, cellPixels),
				alt: drawing.alt,
				source: { png: drawing.png }
			}), /* @__PURE__ */ h(Text, null, /* @__PURE__ */ h(Text, { dimColor: true }, caption), href === null ? null : /* @__PURE__ */ h(Text, { dimColor: true }, " · "), href === null ? null : /* @__PURE__ */ h(Link, { href }, /* @__PURE__ */ h(Text, { color: "suggestion" }, OPEN_LABEL))));
		}
		case "note": return /* @__PURE__ */ h(Text, { dimColor: true }, block.text);
		case "output": return /* @__PURE__ */ h(Text, null, block.text);
		case "prose": return /* @__PURE__ */ h(Markdown, { text: block.text });
		default: return block;
	}
};
// src/pane-button.tsx
/** What expands a call when it is pressed, or collapses it. */
const CallButton = ({ call, children, hasAutoFocus, isExpanded, label, onToggle, parts: { Button } }) => /* @__PURE__ */ h(Button, {
	key: callKey(call.id, isExpanded),
	...hasAutoFocus && { autoFocus: true },
	...label !== void 0 && { label },
	onPress: onToggle,
	plain: true
}, children);
/** What the button of an expanded call says, by the conversation that it opens. */
const labelConversation = ({ agentId }) => agentId === void 0 ? "← Back to Claude" : "Open subagent →";
// src/app-call.tsx
const EDGES_COLUMNS = 4;
const readEdge = ({ kind }) => {
	const { color, isQuiet } = MARKS[kind];
	return {
		borderColor: isQuiet ? "promptBorder" : color,
		borderStyle: "round"
	};
};
/**
* How each layout looks: the space between the calls, how much more of it an expanded
* one has around it, and the edge and the padding of a collapsed one.
*
* VS Code draws only the text of a collapsed call, so there a gap between cards would be
* an empty line between texts. The gap `sm` is none there, and some in the desktop app.
*/
const APP_LAYOUTS = {
	cards: {
		expandedMargin: 0,
		gap: "sm",
		hasEdge: true,
		paddingY: "sm"
	},
	rows: {
		expandedMargin: 1,
		gap: 0,
		hasEdge: false,
		paddingY: "xs"
	}
};
/** A call as a card or a row, which can be pressed anywhere. */
const AppCall = ({ call, grid, layout, now, parts, ...button }) => {
	const { Box } = parts;
	const { hasEdge, paddingY } = APP_LAYOUTS[layout];
	return /* @__PURE__ */ h(CallButton, {
		...button,
		call,
		isExpanded: false,
		label: describeCall(call, now),
		parts
	}, /* @__PURE__ */ h(Box, {
		...hasEdge && readEdge(call.phase),
		flexDirection: "column",
		paddingX: "md",
		paddingY
	}, /* @__PURE__ */ h(AppSummary, {
		call,
		grid,
		isExpanded: false,
		now,
		parts
	})));
};
const readRoom = (surface) => surface === "vscode" ? {
	card: {
		paddingX: 1,
		paddingY: .5
	},
	details: { paddingLeft: "md" }
} : {
	card: { padding: 0 },
	details: {
		paddingBottom: "md",
		paddingX: "md"
	}
};
/**
* A call with what it did below it. Only its first lines and the button at its end can
* be pressed, because a button can hold boxes and text, but no code.
*
* A cell of the desktop app is 8.4 by 20 pixels. It keeps the shape of a picture, so in
* a box for other cells there would be empty space around it. VS Code draws none.
*
* The desktop app pads a box with an edge, unless the box says how much. Here that is
* nothing, so that the button reaches the edge. VS Code draws only the text of the button,
* without the space around it. So there the box has some, and what is below the button
* needs less.
*/
const ExpandedAppCall = ({ blocks, call, columns, grid, layout, now, onOpen, otherConversation, parts, surface, ...button }) => {
	const { Box, Button } = parts;
	const { card, details } = readRoom(surface);
	const detailColumns = Math.max(1, columns - EDGES_COLUMNS);
	return /* @__PURE__ */ h(Box, {
		...readEdge(call.phase),
		...card,
		flexDirection: "column",
		marginY: APP_LAYOUTS[layout].expandedMargin
	}, /* @__PURE__ */ h(CallButton, {
		...button,
		call,
		isExpanded: true,
		label: describeCall(call, now),
		parts
	}, /* @__PURE__ */ h(Box, {
		flexDirection: "column",
		paddingX: "md",
		paddingY: "sm"
	}, /* @__PURE__ */ h(AppSummary, {
		call,
		grid,
		isExpanded: true,
		now,
		parts
	}))), /* @__PURE__ */ h(Box, {
		...details,
		flexDirection: "column",
		rowGap: 1
	}, fitToApp(blocks, {
		surface,
		columns: detailColumns
	}).map((block) => /* @__PURE__ */ h(Detail, {
		block,
		cellPixels: CELL_PIXELS$1,
		columns: detailColumns,
		parts
	})), otherConversation === null ? null : /* @__PURE__ */ h(Button, {
		key: CONVERSATION,
		onPress: async () => {
			await onOpen(otherConversation);
		}
	}, labelConversation(otherConversation))));
};
// src/app-grid.ts
const MIN_ONE_LINE_COLUMNS = 50;
const MIN_LINED_UP_COLUMNS = 80;
/**
* Measures what the calls share in a pane of the apps that is `columns` wide. A column
* is as wide as a zero there, and most letters are narrower, so a text nearly always
* fits in as many columns as it has characters.
*
* In a narrow pane, what a call is about is on a line of its own. In a wider one it is
* beside the name of the tool, and fills the line. Only the names line up then, so that
* no call leaves room for what another has. In a wide pane there is room for that, so
* the bars, facts and durations line up too.
*/
const measureAppGrid = (calls, columns, now) => {
	const longestMs = findWidest(calls, (call) => measure(call, now));
	const lineUp = (read) => columns < MIN_LINED_UP_COLUMNS ? 0 : findWidest(calls, read);
	return {
		longestMs,
		durationColumns: lineUp((call) => readDuration(call, now).length),
		factColumns: lineUp(({ phase }) => readFact(phase).length),
		hasBars: lineUp((call) => measureBar(measure(call, now), longestMs)) > 0,
		hasSubjectBelow: columns < MIN_ONE_LINE_COLUMNS,
		nameColumns: measureNames(calls, columns)
	};
};
// src/pane-header.tsx
const COUNTED = [
	"waiting",
	"running",
	"failed",
	"denied"
];
/**
* The filter, how long all calls ran, and how many need attention. Those that may wait
* for the person come first, because the end of the line can be cut.
*
* The box around the filter keeps VS Code from stretching it over the line, and a
* terminal from cutting it.
*/
const Header = ({ calls, filter, now, onFilter, parts: { Box, Select, Text }, wrap }) => {
	const total = calls.reduce((sum, call) => sum + measure(call, now), 0);
	const counts = COUNTED.flatMap((kind) => {
		const amount = calls.filter(({ phase }) => phase.kind === kind).length;
		return amount === 0 ? [] : [{
			amount,
			kind
		}];
	});
	return /* @__PURE__ */ h(Box, {
		alignItems: "center",
		columnGap: 2
	}, /* @__PURE__ */ h(Box, { flexShrink: 0 }, /* @__PURE__ */ h(Select, {
		key: FILTER,
		onSelect: (value) => {
			if (isFilter(value)) onFilter(value);
		},
		options: Object.entries(FILTERS).map(([value, { label }]) => ({
			label,
			value
		})),
		value: filter
	})), /* @__PURE__ */ h(Text, { wrap }, /* @__PURE__ */ h(Text, { dimColor: true }, keepTogether(formatDuration(total))), counts.map(({ amount, kind }) => /* @__PURE__ */ h(Text, { color: MARKS[kind].color }, keepTogether(" ·"), " ", keepTogether(`${amount} ${kind}`)))));
};
// src/pane-caller.tsx
/** Tells who made the calls below it: a subagent, by its task, or Claude itself. */
const Caller = ({ agent, parts: { Text }, wrap }) => /* @__PURE__ */ h(Text, {
	dimColor: true,
	wrap
}, agent === null ? "Claude" : `↳ ${agent.task}`);
// src/pane-list.tsx
/**
* The calls, oldest first. The keyboard starts at the newest.
*
* Where someone else makes the calls from there on, a line says who. An expanded call
* of a subagent always has that line, because the list scrolls to it, and the line
* above the calls before it can be out of view.
*
* That line is in the entry of the call, so that scrolling to the call shows it too. Only
* VS Code needs it apart: it draws a button as one of a list, with its sign beside the
* lines of its text, when it is the first thing in its entry.
*/
const CallList = ({ callerIndent, calls, drawCollapsed, drawExpanded, expanded, gap, hasCallersApart, onOpen, onToggle, parts }) => {
	const { Box } = parts;
	return /* @__PURE__ */ h(Box, {
		flexDirection: "column",
		rowGap: gap
	}, calls.flatMap((call, index) => {
		const isExpanded = call.id === expanded?.id;
		const hasCaller = changesCaller(call, calls[index - 1]) || isExpanded && call.agent !== null;
		const listed = {
			call,
			hasAutoFocus: call === calls.at(-1),
			onToggle: async () => {
				await onToggle(call);
			}
		};
		const caller = hasCaller ? /* @__PURE__ */ h(Box, {
			flexDirection: "column",
			paddingLeft: callerIndent
		}, /* @__PURE__ */ h(Caller, {
			agent: call.agent,
			parts,
			wrap: isExpanded ? "wrap" : "truncate-end"
		})) : null;
		const entry = /* @__PURE__ */ h(Box, {
			flexDirection: "column",
			key: entryKey(call.id, isExpanded)
		}, hasCallersApart ? null : caller, isExpanded ? drawExpanded({
			...listed,
			blocks: expanded.blocks,
			onOpen,
			otherConversation: expanded.otherConversation
		}) : drawCollapsed(listed));
		return hasCallersApart ? [caller, entry] : [entry];
	}));
};
// src/app-pane.tsx
/**
* All that the pane shows in the apps. They write in letters of different widths, draw
* no focus or scrollbar beside the calls, and scroll the pane as a whole. So here each
* call fills the line it is on, and `measureAppGrid` says what lines up.
*/
const AppTimeline = ({ all, columns, expanded, filter, layout, now, onFilter, onOpen, onToggle, parts, shown, surface }) => {
	const { Box, Text } = parts;
	const grid = measureAppGrid(shown, columns, now);
	return /* @__PURE__ */ h(Box, {
		flexDirection: "column",
		rowGap: 1,
		width: "100%"
	}, /* @__PURE__ */ h(Header, {
		calls: all,
		filter,
		now,
		onFilter,
		parts,
		wrap: "wrap"
	}), shown.length === 0 ? /* @__PURE__ */ h(Text, { dimColor: true }, FILTERS[filter].none) : /* @__PURE__ */ h(CallList, {
		callerIndent: "md",
		calls: shown,
		drawCollapsed: (listed) => /* @__PURE__ */ h(AppCall, {
			...listed,
			grid,
			layout,
			now,
			parts
		}),
		drawExpanded: (listed) => /* @__PURE__ */ h(ExpandedAppCall, {
			...listed,
			columns,
			grid,
			layout,
			now,
			parts,
			surface
		}),
		expanded,
		gap: APP_LAYOUTS[layout].gap,
		hasCallersApart: surface === "vscode",
		onOpen,
		onToggle,
		parts
	}));
};
// src/conversation.ts
const MAIN = {};
/**
* Finds the conversation that the button of a call opens. Null when there is none to
* open, so the call needs no button.
*
* Claude Code can show a subagent only as long as it lists it. That is until about half
* a minute after it ends, or just until it ends when Claude waits for it. VS Code never
* shows one when a mod asks for it.
*
* What the person writes goes to the subagent on screen. So while there is one, every
* other call leads back to Claude.
*/
const findConversation = async ($, { agent }, { surface, view }) => {
	if (surface === "vscode") return null;
	if (agent !== null && agent.id !== view.agentId) {
		if ((await $.agent.list()).some(({ id }) => id === agent.id)) return { agentId: agent.id };
	}
	return view.agentId === void 0 ? null : MAIN;
};
/**
* Opens a conversation, or says that it can't. A subagent can be gone by now.
*
* Once all subagents have ended, Claude Code lists them below the prompt box only while
* one is on screen. So in a fullscreen terminal the pane gets lower here, and after a
* click it would leave the button that leads back out of view.
*/
const openConversation = async ($, conversation) => {
	if (!await hasMoved($.ui.view(conversation))) $.ui.toast("Claude Code can't open that conversation right now.");
	else if (conversation.agentId !== void 0) await hasMoved($.ui.scroll({
		in: PANE,
		to: { key: CONVERSATION }
	}));
};
// src/original-picture.ts
const pictureSchema = imageSchema.extend({ originalSize: number().max(MAX_PNG_BYTES) });
const withoutOriginalSchema = object({
	answer: object({
		isError: literal(false),
		result: object({
			file: union([pictureSchema.extend({ base64: literal("") }), pictureSchema.extend({ type: _enum([
				"image/gif",
				"image/jpeg",
				"image/webp"
			]) })]),
			type: literal("image")
		}),
		text: string()
	}),
	input: object({ file_path: string().regex(/\.png$/iu) })
});
const readIfUnchanged = async ($, path, expectedSize) => {
	try {
		const { size } = await $.fs.stat(path);
		if (size !== expectedSize) return null;
		const { base64 } = await $.fs.read(path, { as: "bytes" });
		return base64;
	} catch {
		return null;
	}
};
/**
* Puts the original of a PNG file in the place of what Claude Code has of it. That is a
* smaller JPEG when the picture is large, and a terminal draws only PNG. Behind an app
* it is nothing at all, once the call isn't one of the newest.
*
* The file can be another picture by now. So it has to have the size that it had when
* Claude read it, or the copy stays. The original is remembered with the call, because
* the pane is drawn again every second while calls run.
*/
const restorePicture = async ($, id, use) => {
	const { data: found } = withoutOriginalSchema.safeParse(use);
	if (found === void 0) return use;
	const { answer, input } = found;
	const { file } = answer.result;
	const base64 = await readIfUnchanged($, input.file_path, file.originalSize);
	if (base64 === null) return use;
	const restored = {
		answer: {
			...answer,
			result: {
				file: {
					...file,
					base64,
					type: "image/png"
				},
				type: "image"
			}
		},
		input
	};
	rememberUse(id, restored);
	return restored;
};
// src/explain.ts
const WHY_MISSING = {
	gone: "What this call did can't be read anymore. Most likely, Claude Code has compacted the conversation since.",
	unreadable: "This session can't read what this subagent did. A forked session has only the list."
};
const explainUse = async ($, call, flight) => {
	const found = await findUse($, call);
	if (found.kind !== "found") return [note(WHY_MISSING[found.kind])];
	const use = await restorePicture($, call.id, found.use);
	const blocks = findTool(call.tool).explain(use);
	if (flight === null || !flight.isRunningCommand) return blocks;
	const { phase } = call;
	const live = phase.kind === "running" && phase.ms === null ? await readLiveOutput($, flight.earlierFiles) : null;
	return live === null ? [...blocks, note("The output appears when the command finishes.")] : [...blocks, ...output(live.text, {
		isWhole: live.isWhole,
		none: "No output yet"
	})];
};
/**
* Finds what an expanded call shows. For a command that still runs, that includes
* what it has printed so far. Once it is over its file is gone, while hooks can still
* run, so a new file from then on is another command's.
*
* The settings that allow a tool name it as a whole. Where the line of the call names it
* in another way, or has no room for all of its name, that name is here.
*/
const explainCall = async ($, call, flight) => {
	const { tool } = call;
	return [...nameTool(tool) === tool && tool.length <= 16 ? [] : [note(tool)], ...await explainUse($, call, flight)];
};
// src/terminal-blocks.ts
const MARGIN = /^[\s>]*/u;
const LIST_MARKERS = /^(?:(?:[*+-]|\d+[.)])\s+)+/u;
const FENCE = /^(?:`{3,}|~{3,})/u;
const CELL_EDGE = /(?<!\\)\|/u;
const DELIMITER = /^:?-+:?$/u;
const BOLD = "**";
const WIDE = /[\p{Emoji_Presentation}\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}\u3000-\u303F\uFF01-\uFF60]/gu;
const MIN_CELL_COLUMNS = 3;
const LINE_COLUMNS = 1;
const readMargin = (line) => MARGIN.exec(line)?.[0] ?? "";
const readRow = (line) => {
	const cells = line.slice(readMargin(line).length).trim().split(CELL_EDGE);
	const start = cells[0] === "" ? 1 : 0;
	const end = cells.at(-1) === "" ? -1 : cells.length;
	return cells.slice(start, end).map((cell) => cell.trim());
};
const isHead = (line, next = "") => {
	if (!line.includes("|") || !next.includes("|")) return false;
	const delimiters = readRow(next);
	return delimiters.length === readRow(line).length && delimiters.every((cell) => DELIMITER.test(cell));
};
const followFence = (open, line) => {
	const text = line.slice(readMargin(line).length).replace(LIST_MARKERS, "");
	const fence = FENCE.exec(text)?.[0] ?? "";
	const rest = text.slice(fence.length);
	if (open === "") return rest.includes("`") ? "" : fence;
	return fence.startsWith(open) && rest.trim() === "" ? "" : open;
};
const findTables = (lines) => {
	const tables = [];
	let fence = "";
	for (const [start, line] of lines.entries()) {
		const isBelowTable = start >= (tables.at(-1)?.end ?? 0);
		fence = followFence(fence, line);
		if (isBelowTable && fence === "" && isHead(line, lines[start + 1])) {
			const rowCount = lines.slice(start + 2).findIndex((row) => !row.includes("|"));
			tables.push({
				end: rowCount === -1 ? lines.length : start + 2 + rowCount,
				start
			});
		}
	}
	return tables;
};
const measureText = (text) => text.replaceAll(WIDE, "00").length;
const measureTable = (head, rows) => {
	const widths = head.map((_, index) => Math.max(MIN_CELL_COLUMNS, ...[head, ...rows].map((cells) => measureText(cells[index] ?? ""))));
	return widths.reduce((sum, width) => sum + width, LINE_COLUMNS) + widths.length * 3;
};
const writeCell = (name, value) => {
	const label = name.startsWith(BOLD) && name.endsWith(BOLD) ? name.slice(2, -2) : name;
	return (label === "" ? value : `${BOLD}${label}:${BOLD} ${value}`).replaceAll(String.raw`\|`, "|");
};
const writeRows = (head, rows) => (rows.length === 0 ? [[]] : rows).flatMap((cells) => ["", ...head.map((name, index) => writeCell(name, cells[index] ?? "")).filter(Boolean)]);
const rewriteTables = (text, columns) => {
	const lines = text.split("\n");
	for (const { end, start } of findTables(lines).toReversed()) {
		const [first = "", , ...others] = lines.slice(start, end);
		const margin = readMargin(first);
		const head = readRow(first);
		const rows = others.map(readRow);
		if (margin.length + measureTable(head, rows) > columns) lines.splice(start, end - start, ...[...writeRows(head, rows), ""].map((line) => `${margin}${line}`));
	}
	return lines.join("\n");
};
/**
* Changes what a call shows to what a terminal draws best, in that many columns.
*
* Claude Code makes a table of Markdown as wide as it wants to be, up to the width of the
* whole window. In a pane, which is narrower, its lines then break and it falls apart. So
* a table that is too wide becomes a paragraph for each row, with the name of the column
* before each cell. That is longer, so it is cut again.
*/
const fitToTerminal = (blocks, columns) => blocks.flatMap((block) => {
	if (block.kind !== "prose") return [block];
	const text = rewriteTables(block.text, columns);
	return text === block.text ? [block] : prose(text);
});
// src/terminal-grid.ts
const MIN_SUBJECT_COLUMNS = 14;
const ICON_COLUMNS = 1;
/**
* Keeps the columns that fit, and makes the others 0 wide. The most important one
* comes first: once one doesn't fit, those after it go too.
*/
const keepFitting = (widths, room) => {
	let used = 0;
	return widths.map((width) => {
		used += width === 0 ? 0 : 2 + width;
		return used > room ? 0 : width;
	});
};
const fitColumns = (calls, { longestMs, minSubjectColumns, now, textColumns }) => {
	const nameColumns = measureNames(calls, textColumns);
	const [durationColumns = 0, factColumns = 0, barColumns = 0] = keepFitting([
		findWidest(calls, (call) => readDuration(call, now).length),
		findWidest(calls, ({ phase }) => readFact(phase).length),
		findWidest(calls, (call) => measureBar(measure(call, now), longestMs))
	], textColumns - ICON_COLUMNS - nameColumns - 2 - minSubjectColumns);
	return {
		barColumns,
		durationColumns,
		factColumns,
		longestMs,
		nameColumns,
		textColumns
	};
};
/**
* Measures the columns that these calls share, in lines that are `textColumns`
* wide. What a call is about gets the room that the others leave, and the others
* leave it at least 14 columns, as long as there are that many.
*/
const measureGrid = (calls, textColumns, now) => fitColumns(calls, {
	now,
	textColumns,
	longestMs: findWidest(calls, (call) => measure(call, now)),
	minSubjectColumns: MIN_SUBJECT_COLUMNS
});
/**
* Measures the columns of a call that is expanded, so it needn't line up with the
* others in the grid. Its path is shown whole, so the other columns make room for all
* of it. Its bar still compares with those of the others.
*/
const measureExpanded = (call, { longestMs, textColumns }, now) => fitColumns([call], {
	longestMs,
	now,
	textColumns,
	minSubjectColumns: call.subject.kind === "path" ? call.subject.text.length : MIN_SUBJECT_COLUMNS
});
// src/terminal-summary.tsx
/** Where a subject is cut when its line is too short. A path keeps its end. */
const CUTS = {
	path: "truncate-start",
	text: "truncate-end"
};
const SubjectText = ({ parts: { Text }, subject: { kind, text }, wrap }) => {
	const { folder, name } = kind === "path" ? splitPath(text) : {
		folder: "",
		name: text
	};
	return /* @__PURE__ */ h(Text, { wrap }, /* @__PURE__ */ h(Text, { dimColor: true }, folder), name);
};
const Column = ({ children, parts: { Box }, width }) => /* @__PURE__ */ h(Box, {
	flexShrink: 0,
	justifyContent: "flex-end",
	width
}, children);
/** The line that tells what a call is about, and below it what went wrong. */
const Summary = ({ call, grid, now, parts, wrap }) => {
	const { Box, Text } = parts;
	const { phase, subject, tool } = call;
	const { color, isQuiet } = MARKS[phase.kind];
	const problem = readProblem(phase);
	return /* @__PURE__ */ h(Box, {
		flexDirection: "column",
		width: grid.textColumns
	}, /* @__PURE__ */ h(Box, { columnGap: 2 }, /* @__PURE__ */ h(Box, {
		columnGap: 1,
		flexGrow: 1,
		flexShrink: 1,
		minWidth: 0
	}, /* @__PURE__ */ h(Box, { flexShrink: 0 }, /* @__PURE__ */ h(Text, { color }, readIcon(phase, now))), /* @__PURE__ */ h(Box, {
		flexShrink: 0,
		width: grid.nameColumns
	}, /* @__PURE__ */ h(Text, {
		dimColor: isQuiet,
		wrap: "truncate-end"
	}, nameTool(tool, grid.nameColumns))), /* @__PURE__ */ h(Box, {
		flexShrink: 1,
		minWidth: 0
	}, /* @__PURE__ */ h(SubjectText, {
		parts,
		subject,
		wrap
	}))), grid.barColumns === 0 ? null : /* @__PURE__ */ h(Box, {
		flexShrink: 0,
		width: grid.barColumns
	}, /* @__PURE__ */ h(Text, {
		color,
		dimColor: isQuiet
	}, "━".repeat(measureBar(measure(call, now), grid.longestMs)))), grid.factColumns === 0 ? null : /* @__PURE__ */ h(Column, {
		parts,
		width: grid.factColumns
	}, /* @__PURE__ */ h(Text, {
		color,
		dimColor: isQuiet
	}, readFact(phase))), grid.durationColumns === 0 ? null : /* @__PURE__ */ h(Column, {
		parts,
		width: grid.durationColumns
	}, /* @__PURE__ */ h(Text, {
		dimColor: isQuiet,
		tabular: true
	}, readDuration(call, now)))), problem === "" ? null : /* @__PURE__ */ h(Box, { columnGap: 1 }, /* @__PURE__ */ h(Text, { color: "error" }, "▎"), /* @__PURE__ */ h(Text, {
		color: "error",
		wrap: "truncate-end"
	}, problem)));
};
// src/terminal-call.tsx
const FOCUS_COLUMNS = 1;
const PADDING_COLUMNS = 1;
const CELL_PIXELS = {
	height: 16,
	width: 8
};
const cardEdge = ({ kind }) => {
	const { color, isQuiet } = MARKS[kind];
	return {
		borderColor: isQuiet ? "subtle" : color,
		borderStyle: "round"
	};
};
/** A call as a card, which can be pressed anywhere, its edge included. */
const CallCard = ({ call, grid, hasAutoFocus, now, onToggle, parts }) => {
	const { Box } = parts;
	return /* @__PURE__ */ h(CallButton, {
		call,
		hasAutoFocus,
		isExpanded: false,
		onToggle,
		parts
	}, /* @__PURE__ */ h(Box, {
		...cardEdge(call.phase),
		paddingX: PADDING_COLUMNS
	}, /* @__PURE__ */ h(Summary, {
		call,
		grid,
		now,
		parts,
		wrap: CUTS[call.subject.kind]
	})));
};
/** A call as a row, which lines up with the cards of the expanded calls. */
const CallRow = ({ call, grid, hasAutoFocus, now, onToggle, parts }) => {
	const { Box } = parts;
	return /* @__PURE__ */ h(Box, { paddingLeft: 2 }, /* @__PURE__ */ h(CallButton, {
		call,
		hasAutoFocus,
		isExpanded: false,
		onToggle,
		parts
	}, /* @__PURE__ */ h(Summary, {
		call,
		grid,
		now,
		parts,
		wrap: CUTS[call.subject.kind]
	})));
};
const ConversationButton = ({ conversation, onOpen, parts: { Box, Button, Text } }) => /* @__PURE__ */ h(Button, {
	key: CONVERSATION,
	onPress: async () => {
		await onOpen(conversation);
	},
	plain: true
}, /* @__PURE__ */ h(Box, {
	borderColor: "subtle",
	borderStyle: "round",
	hover: { borderColor: "suggestion" },
	key: "conversation-edge",
	paddingX: PADDING_COLUMNS
}, /* @__PURE__ */ h(Text, { color: "suggestion" }, labelConversation(conversation))));
/**
* A call with what it did below it. Only its first lines and the button at its end can
* be pressed, because a button can hold boxes and text, but no code. The padding at the
* left of both is where Claude Code marks the focus.
*
* A path is shown whole, because it is nowhere else. Any other subject is part of
* what is shown below it.
*/
const ExpandedCall = ({ blocks, call, grid, hasAutoFocus, now, onOpen, onToggle, otherConversation, parts }) => {
	const { Box } = parts;
	return /* @__PURE__ */ h(Box, { paddingLeft: FOCUS_COLUMNS }, /* @__PURE__ */ h(Box, {
		...cardEdge(call.phase),
		flexDirection: "column"
	}, /* @__PURE__ */ h(CallButton, {
		call,
		hasAutoFocus,
		isExpanded: true,
		onToggle,
		parts
	}, /* @__PURE__ */ h(Summary, {
		call,
		grid,
		now,
		parts,
		wrap: call.subject.kind === "path" ? "wrap" : CUTS.text
	})), /* @__PURE__ */ h(Box, {
		flexDirection: "column",
		paddingTop: 1,
		paddingX: PADDING_COLUMNS,
		rowGap: 1,
		width: grid.textColumns + 2
	}, fitToTerminal(blocks, grid.textColumns).map((block) => /* @__PURE__ */ h(Detail, {
		block,
		cellPixels: CELL_PIXELS,
		columns: grid.textColumns,
		parts
	})), otherConversation === null ? null : /* @__PURE__ */ h(Box, { marginLeft: -1 }, /* @__PURE__ */ h(ConversationButton, {
		conversation: otherConversation,
		onOpen,
		parts
	})))));
};
// src/terminal-pane.tsx
const HEADER_ROWS = 2;
const MORE_ROWS = 1;
const SCROLLBAR_COLUMNS = 1;
const COLLAPSED_CALLS = {
	cards: CallCard,
	rows: CallRow
};
/**
* All that the pane shows in a terminal: the filter and the totals, which stay in place,
* above the calls, which scroll.
*/
const Timeline = ({ all, columns, expanded, filter, layout, now, onFilter, onOpen, onToggle, parts, rows, shown }) => {
	const { Box, Text } = parts;
	const textColumns = Math.max(1, columns - SCROLLBAR_COLUMNS - 5);
	const grid = measureGrid(shown, textColumns, now);
	const hasSubagents = shown.some(({ agent }) => agent !== null);
	const shownLayout = fitLayout(layout, {
		cardRows: hasSubagents ? 5 : 4,
		listRows: rows - HEADER_ROWS - MORE_ROWS
	});
	const CollapsedCall = COLLAPSED_CALLS[shownLayout];
	return /* @__PURE__ */ h(Box, {
		flexDirection: "column",
		width: columns
	}, /* @__PURE__ */ h(Box, { paddingLeft: 3 }, /* @__PURE__ */ h(Header, {
		calls: all,
		filter,
		now,
		onFilter,
		parts,
		wrap: "truncate-end"
	})), /* @__PURE__ */ h(Text, {
		color: "subtle",
		maxLines: 1
	}, "─".repeat(columns)), /* @__PURE__ */ h(Box, {
		flexDirection: "column",
		overflowY: "scroll",
		paddingRight: SCROLLBAR_COLUMNS
	}, shown.length === 0 ? /* @__PURE__ */ h(Box, { paddingLeft: 3 }, /* @__PURE__ */ h(Text, { dimColor: true }, FILTERS[filter].none)) : /* @__PURE__ */ h(CallList, {
		callerIndent: 2,
		calls: shown,
		drawCollapsed: (listed) => /* @__PURE__ */ h(CollapsedCall, {
			...listed,
			grid,
			now,
			parts
		}),
		drawExpanded: (listed) => /* @__PURE__ */ h(ExpandedCall, {
			...listed,
			grid: measureExpanded(listed.call, grid, now),
			now,
			parts
		}),
		expanded,
		gap: 0,
		hasCallersApart: false,
		onOpen,
		onToggle,
		parts
	})));
};
/** The timeline in a frame, for where nothing around it has one. */
const FramedTimeline = ({ columns, parts, rows, ...rest }) => {
	const { Box } = parts;
	return /* @__PURE__ */ h(Box, {
		borderColor: "subtle",
		borderStyle: "round",
		flexDirection: "column",
		width: columns
	}, /* @__PURE__ */ h(Timeline, {
		...rest,
		columns: Math.max(1, columns - 2),
		parts,
		rows: rows - 2
	}));
};
// src/timeline.tsx
/**
* Draws the recorded calls in the pane, and answers what the person does there. It
* reads the list and not the calls themselves, so it doesn't matter to it how they
* are recorded.
*
* The apps have a layout of their own. They also draw a frame around the pane, as the
* terminal does when the pane is above the prompt. Beside the conversation the terminal
* draws none, so there the pane gets one here.
*
* While a call runs, each drawing plans the next one a second later, for its duration
* and, when it is expanded, for its output. So that ends by itself when the pane
* closes, and goes on when a changed setting loads the mod again.
*/
const drawTimeline = (on, { layout, place }) => {
	let isRedrawPlanned = false;
	on("ui.render", {
		component: "Pane",
		requestId: PANE
	}, async ($, e) => {
		const running = await read$1($, flights);
		const { all, shown } = await readCalls($);
		if (running.length > 0 && !isRedrawPlanned) {
			isRedrawPlanned = true;
			$.clock.after(1e3, () => {
				isRedrawPlanned = false;
				$.ui.invalidate("ui.render");
			});
		}
		const wantedId = await read$1($, openedId);
		const opened = shown.find(({ id }) => id === wantedId);
		const { bodyColumns, placement, scroll, view } = e.props;
		const expanded = opened === void 0 ? null : {
			blocks: await explainCall($, opened, findFlight(running, opened.id)),
			id: opened.id,
			otherConversation: await findConversation($, opened, {
				surface: e.surface,
				view
			})
		};
		const TerminalTimeline = placement === "inline" ? Timeline : FramedTimeline;
		const Content = e.surface === "terminal" ? TerminalTimeline : AppTimeline;
		return /* @__PURE__ */ h(Content, {
			all,
			columns: bodyColumns,
			expanded,
			filter: await read$1($, filter),
			layout,
			now: await $.clock.now(),
			onFilter: async (chosen) => {
				await chooseFilter($, place, chosen);
			},
			onOpen: async (conversation) => {
				await openConversation($, conversation);
			},
			onToggle: async ({ id }) => {
				await toggleCall($, place, id);
			},
			parts: $.ui.resolve(e),
			rows: scroll.bodyRows,
			shown,
			surface: e.surface
		});
	});
};
// src/register.tsx
const register = (on, options) => {
	const { autoOpen, layout } = readSettings(options);
	const place = { isAtEnd: true };
	recordCalls(on);
	followNewest(on, place);
	openTimeline(on, {
		opensUnasked: autoOpen,
		place
	});
	drawTimeline(on, {
		layout,
		place
	});
};
export { register };
