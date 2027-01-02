import { atom, memberOf, read, update } from "claude-code";
import { contrastRatio, formatColor, fromMarkdown, gfmTable, gfmTableFromMarkdown, parseColor } from "./lib/part00.js";
import { detectType, initialize, parse$1 as parse, render, supportsFormat } from "./lib/part08.js";
import { Resvg2, Zlib, boolean, initWasm, object, optional, string } from "./lib/part09.js";
// src/copy.ts
const COPIED_MS = 1500;
const timers = /* @__PURE__ */ new Map();
/**
* The button of each place that says "copied" now.
*
* When Claude Code loads the mod again, the timers stop, but the state stays. Each
* load has a shape of its own, so it takes none of what an earlier one has left.
*/
const copiedButton = atom({
	key: "copied",
	plugin: "mermaid-card"
}, null, { shape: crypto.randomUUID() });
/** Copies a text, and has the button say so for a moment. */
const copy = async ($, { id, place }, args) => {
	const result = await $.ui.copy(args);
	if (!result.isCopied) {
		$.ui.toast(`Couldn't copy: ${result.reason}`);
		return;
	}
	const copied = memberOf(copiedButton, { requestId: place });
	timers.get(place)?.cancel();
	timers.set(place, $.clock.after(COPIED_MS, () => {
		update($, copied, () => null);
	}));
	await update($, copied, () => id);
};
// src/colors.ts
const LOOK = [
	"backgroundColor",
	"color",
	"dimColor",
	"italic",
	"weight"
];
const BLACK = [
	0,
	0,
	0,
	1
];
const WHITE = [
	255,
	255,
	255,
	1
];
const DARK$1 = [
	31,
	32,
	32,
	1
];
const LEAST_CONTRAST = 2;
const PLAIN = {};
const BORDER = { color: "suggestion" };
const DIM = { dimColor: true };
const SERIES = [
	{ color: "suggestion" },
	{ color: "success" },
	{ color: "warning" },
	{ color: "merged" },
	{ color: "error" },
	{ color: "planMode" }
];
const chooseUsualLook = ({ role, series }) => {
	if (role === "connector" || role === "axis") return DIM;
	if (role !== "label" && series !== void 0) return SERIES[series % SERIES.length] ?? PLAIN;
	return role === "border" ? BORDER : PLAIN;
};
const readColor = (value = "") => {
	const color = parseColor(value);
	return color?.[3] === 1 ? color : void 0;
};
const chooseLetters = (fill) => contrastRatio(BLACK, fill) > contrastRatio(WHITE, fill) ? BLACK : WHITE;
const isVisible = (color, mode) => (mode === "light" || contrastRatio(color, DARK$1) >= LEAST_CONTRAST) && (mode === "dark" || contrastRatio(color, WHITE) >= LEAST_CONTRAST);
const chooseOwnColors = ({ role, style }, mode) => {
	const color = readColor(style?.foreground);
	const fill = readColor(style?.background);
	if (fill !== void 0) return {
		backgroundColor: formatColor(fill),
		color: formatColor(color ?? chooseLetters(fill))
	};
	return color !== void 0 && role !== "label" && isVisible(color, mode) ? { color: formatColor(color) } : null;
};
const chooseLook = (run, mode) => {
	const usual = chooseUsualLook(run);
	const { style } = run;
	if (style === void 0) return usual;
	return {
		...chooseOwnColors(run, mode) ?? usual,
		...style.bold === true && { weight: "bold" },
		...style.italic === true && { italic: true }
	};
};
const looksSame = (one, other) => LOOK.every((name) => one[name] === other[name]);
/**
* Gives each part of a diagram its colors: those of the person's theme, and those that the
* diagram sets where they can be read.
*
* Letters in a color of the diagram need its fill behind them, and otherwise keep the color
* of the theme. On a fill without a color for letters, they are black or white. A line in a
* color of the diagram needs a contrast of 2 to the background of the terminal. The dark gray
* that many diagrams set has 1.3 on a dark one.
*
* Claude Code knows few names of colors, so each color is in hex. Neighbors that look the
* same are one part, because a large diagram has thousands.
*/
const colorText = (rows, mode) => {
	const pieces = [];
	const add = (look, text) => {
		const last = pieces.at(-1);
		if (last !== void 0 && looksSame(last.look, look)) pieces.splice(-1, 1, {
			look,
			text: last.text + text
		});
		else pieces.push({
			look,
			text
		});
	};
	for (const [index, row] of rows.entries()) {
		if (index > 0) add(PLAIN, "\n");
		for (const run of row) add(chooseLook(run, mode), run.text);
	}
	return pieces;
};
// src/queue.ts
/**
* Orders that drawings leave for the session, which does them one after another.
*
* Claude Code can ask for a place again before its drawing is done. Then it cuts off all that
* this drawing has started, even when that uses the `$` of `session.start`. So a drawing
* starts nothing. It adds an order, and a loop that `session.start` has started takes it.
*
* When the session starts again, only the newest loop goes on.
*/
const createQueue = () => {
	const orders = [];
	let bell = Promise.withResolvers();
	let loops = 0;
	return {
		add: (order) => {
			orders.push(order);
			bell.resolve(null);
		},
		take: async function* take() {
			loops += 1;
			const loop = loops;
			const isNewest = () => loop === loops;
			bell.resolve(null);
			while (isNewest()) {
				const order = orders.shift();
				if (order === void 0) {
					bell = Promise.withResolvers();
					await bell.promise;
				} else yield order;
			}
		}
	};
};
// src/redraws.ts
/**
* How often each place in the conversation had to be drawn again. A drawing that reads this
* is drawn again when it changes. What is new is not in the state, because a picture is too
* large for it.
*
* When Claude Code loads the mod again, the pictures are gone, but the state stays. Each
* load has a shape of its own, so it takes none of what an earlier one has left.
*/
const redraws = atom({
	key: "redraws",
	plugin: "mermaid-card"
}, 0, { shape: crypto.randomUUID() });
/** Has Claude Code draw a place again. */
const redraw = async ($, place) => {
	await update($, memberOf(redraws, { requestId: place }), (count) => count + 1);
};
// src/picture-support.ts
const WAITS = [
	0,
	30,
	60,
	120,
	240,
	480
];
const tests = /* @__PURE__ */ new Map();
const queue$1 = createQueue();
/** One clear pixel, which shows nothing and can still be replaced. */
const TEST_PICTURE = {
	alt: " ",
	columns: 1,
	key: "test-picture",
	rows: 1,
	source: {
		height: 1,
		rgba: "AAAAAA==",
		width: 1
	}
};
/** Whether a test picture was drawn. Each load of the mod finds out for itself. */
const pictureSupport = atom({
	key: "pictureSupport",
	plugin: "mermaid-card"
}, false, { shape: crypto.randomUUID() });
const replaceTestPicture = async ($, place) => {
	const { key, source } = TEST_PICTURE;
	try {
		const { deny } = await $.ui.blit({
			key,
			source,
			requestId: place
		});
		return deny === void 0;
	} catch {
		return false;
	}
};
const testPlace = async ($, place) => {
	try {
		for (const wait of WAITS) {
			await $.clock.sleep(wait);
			if (await replaceTestPicture($, place)) {
				tests.delete(place);
				await update($, pictureSupport, () => true);
				return;
			}
		}
		tests.set(place, "failed");
		await redraw($, place);
	} catch (error) {
		$.ui.log(`Couldn't test for pictures: ${String(error)}`, { to: "debug" });
	}
};
/** Does the tests that drawings ask for, as long as the session goes on. */
const runPictureTests = async ($) => {
	for await (const place of queue$1.take()) testPlace($, place);
};
/**
* Finds out whether the terminal draws pictures, with the test picture in a drawing. Says
* whether the drawing has to have it now.
*
* Claude Code tells only when a mod replaces a picture that is on the screen. It refuses
* this in the same way while the drawing isn't there yet, so it takes a few tries. And it
* does so when the drawing has left the screen, so each one is tested until one passes.
*/
const testPictures = (place) => {
	const test = tests.get(place);
	if (test === void 0) {
		tests.set(place, "running");
		queue$1.add(place);
	}
	return test !== "failed";
};
// src/diagram-card.tsx
const PADDING = 2;
/**
* A frame with a name and an action in its top edge, which looks like one of Code card.
*
* The edge is a line of its own, moved down onto the border. It isn't an absolute
* Box, because Claude Code draws those on the first visible line when the card
* scrolls off the top. The reversed column draws the edge last, and so over the
* border.
*/
const Card = ({ action, children, elements: { Box, Text }, id }) => /* @__PURE__ */ h(Box, {
	flexDirection: "column-reverse",
	key: `card-${id}`
}, /* @__PURE__ */ h(Box, {
	borderColor: "promptBorder",
	borderDimColor: true,
	borderStyle: "round",
	flexDirection: "column",
	hover: {
		borderColor: "suggestion",
		borderDimColor: false
	},
	paddingX: PADDING
}, children), /* @__PURE__ */ h(Box, {
	justifyContent: "space-between",
	marginBottom: -1,
	paddingX: PADDING
}, /* @__PURE__ */ h(Text, { dimColor: true }, " mermaid "), action));
/** A copy button. Its Box has a key, so that it lights up only when the pointer is on it. */
const CopyButton = ({ elements: { Box, Button }, id, onPress }) => /* @__PURE__ */ h(Box, { key: `action-${id}` }, /* @__PURE__ */ h(Button, {
	dimColor: true,
	hover: {
		color: "suggestion",
		dimColor: false
	},
	key: id,
	label: " ⧉ ",
	onPress,
	plain: true
}));
/** What is in the place of a copy button for a moment after a press. */
const CopiedMark = ({ elements: { Text } }) => /* @__PURE__ */ h(Text, {
	color: "success",
	inverse: true
}, " ✓ ");
/**
* A diagram as text, in its colors.
*
* The test picture is in the free column at its right. Outside fullscreen, what has left the
* window stays as it was drawn first, so this picture must not be over anything.
*/
const TextDiagram = ({ elements: { Box, Image, Text }, isTest, mode, rows }) => /* @__PURE__ */ h(Box, null, /* @__PURE__ */ h(Text, null, colorText(rows, mode).map(({ look, text }) => /* @__PURE__ */ h(Text, look, text))), isTest && /* @__PURE__ */ h(Image, TEST_PICTURE));
/** A diagram as a picture. A screen reader and a saved conversation get its text. */
const PictureDiagram = ({ alt, elements: { Box, Image }, picture }) => /* @__PURE__ */ h(Box, null, /* @__PURE__ */ h(Image, {
	alt,
	...picture
}));
/** Puts the test picture in a line of its own, under what isn't drawn by this mod. */
const WithTest = ({ children, elements: { Box, Image } }) => /* @__PURE__ */ h(Box, { flexDirection: "column" }, children, /* @__PURE__ */ h(Image, TEST_PICTURE));
// src/cache.ts
/**
* Keeps values up to a total size, and drops those first that nobody has asked for the
* longest. A `Map` lists its keys in the order in which they were added.
*/
const createCache = (most, measure) => {
	const values = /* @__PURE__ */ new Map();
	let size = 0;
	const remove = (key) => {
		const value = values.get(key);
		if (value !== void 0) {
			size -= measure(value);
			values.delete(key);
		}
		return value;
	};
	const add = (key, value) => {
		remove(key);
		values.set(key, value);
		size += measure(value);
		for (const oldest of values.keys()) {
			if (size <= most || oldest === key) return;
			remove(oldest);
		}
	};
	return {
		add,
		get: (key) => {
			const value = remove(key);
			if (value !== void 0) add(key, value);
			return value;
		}
	};
};
// src/fences.ts
const LANGUAGE = "mermaid";
const INDENTED_DIAGRAM = /[^`~\n](?:`{3,}|~{3,})[ \t]*mermaid/iu;
const CLOSING = /(?:^|\n)[ \t]*(?:`{3,}|~{3,})[ \t]*$/u;
const TAB = 4;
const messages = createCache(20, () => 1);
const readIndent = (line, most = Number.POSITIVE_INFINITY) => {
	let columns = 0;
	let length = 0;
	while (columns < most && (line[length] === " " || line[length] === "	")) {
		columns += line[length] === "	" ? TAB - columns % TAB : 1;
		length += 1;
	}
	return {
		columns,
		length
	};
};
const countSpaces = (line) => readIndent(line).columns;
const removeSpaces = (line, most) => {
	const { columns, length } = readIndent(line, most);
	return " ".repeat(Math.max(0, columns - most)) + line.slice(length);
};
const isBlank = (line) => line.trim() === "";
const readPlace = ({ position }) => ({
	end: position?.end.offset ?? 0,
	lines: (position?.end.line ?? 0) - (position?.start.line ?? 0),
	start: position?.start.offset ?? 0
});
const findLineStart = (message, place) => message.lastIndexOf("\n", place - 1) + 1;
const readDiagram$1 = (message, block, opensList) => {
	const { end, lines, start } = readPlace(block);
	const source = block.value.replaceAll("\r\n", "\n");
	const isClosed = CLOSING.test(message.slice(start, end)) && lines > source.split("\n").length;
	if (block.lang?.toLowerCase() !== LANGUAGE || !isClosed) return [];
	const before = message.slice(findLineStart(message, start), start);
	return [{
		end,
		indent: countSpaces(before.replaceAll(/[^\t]/gu, " ")),
		opensList,
		source,
		start
	}];
};
const readItem = ({ ordered, start: first }, item, index) => {
	const { end, start } = readPlace(item);
	const [block] = item.children;
	return {
		content: (block === void 0 ? end : readPlace(block).start) - start,
		number: ordered === true ? (first ?? 1) + index : null
	};
};
const parseLists = (message) => {
	const blocks = [];
	const diagrams = [];
	const items = /* @__PURE__ */ new Map();
	const tables = [];
	const readList = (list) => {
		for (const [index, item] of list.children.entries()) {
			const line = findLineStart(message, readPlace(item).start);
			if (!items.has(line)) items.set(line, readItem(list, item, index));
			for (const [place, block] of item.children.entries()) {
				if (block.type === "list") readList(block);
				else blocks.push(readPlace(block));
				if (block.type === "table") tables.push(readPlace(block));
				else if (block.type === "code") {
					const opensList = index === 0 && place === 0;
					diagrams.push(...readDiagram$1(message, block, opensList));
				}
			}
		}
	};
	const { children } = fromMarkdown(message, {
		extensions: [gfmTable()],
		mdastExtensions: [gfmTableFromMarkdown()]
	});
	for (const block of children) if (block.type === "list") readList(block);
	else blocks.push(readPlace(block));
	return {
		blocks,
		diagrams,
		items,
		tables
	};
};
const readLists = (message) => {
	const known = messages.get(message);
	if (known !== void 0) return known;
	const lists = parseLists(message);
	messages.add(message, lists);
	return lists;
};
const isInOne = (places, { end, start }) => places.some((place) => place.start < end && place.end > start);
const beganBefore = (blocks, { start }) => blocks.some((block) => block.start < start && block.end > start);
const readLines = (message) => {
	const { blocks, items, tables } = readLists(message);
	const lines = [];
	let start = 0;
	for (const text of message.split("\n")) {
		const end = start + text.length;
		lines.push({
			end,
			start,
			text,
			goesOn: beganBefore(blocks, {
				end,
				start
			}),
			isTable: isInOne(tables, {
				end,
				start
			}),
			item: items.get(start)
		});
		start = end + 1;
	}
	return lines;
};
/**
* Finds the Mermaid diagrams that are in a list.
*
* Claude Code offers the other ones to mods as a `CodeBlock`, so those aren't here. A fence
* in a longer one is only text, and one that never closes isn't a diagram yet.
*
* Reading the Markdown of a long message takes a moment. So the last messages are kept, and
* this looks first whether a diagram starts after the beginning of its line. One in a list
* always does.
*/
const findListDiagrams = (message) => INDENTED_DIAGRAM.test(message) ? readLists(message).diagrams : [];
const startPiece = ({ item, text }, isTable) => {
	const indent = countSpaces(text);
	const line = text.trimStart();
	const piece = {
		isTable,
		content: 0,
		indent: isTable ? 0 : indent,
		wider: 0
	};
	const number = item?.number ?? null;
	if (item === void 0 || number === null) return {
		...piece,
		lines: [line]
	};
	const written = /^\d+/u.exec(line)?.[0] ?? "";
	const marker = `${number}${line.slice(written.length, written.length + 1)}`.padEnd(written.length + 1);
	return {
		...piece,
		content: item.content,
		lines: [marker + line.slice(written.length + 1)],
		wider: marker.length - written.length - 1
	};
};
const addLine = ({ content, indent, lines, wider }, text) => {
	const line = removeSpaces(text, indent);
	const isInItemOfPiece = wider > 0 && countSpaces(line) >= content;
	lines.push(isInItemOfPiece ? " ".repeat(wider) + line : line);
};
const splitPieces = (lines) => {
	const pieces = [];
	for (const line of lines) {
		const { text } = line;
		const piece = pieces.at(-1);
		if (isBlank(text)) piece?.lines.push("");
		else {
			const indent = countSpaces(text);
			const isLast = piece !== void 0 && (line.goesOn || indent >= piece.indent);
			const outer = isLast && !piece.isTable ? piece.indent : indent;
			const isTable = line.isTable && outer > 0;
			if (isLast && piece.isTable === isTable) addLine(piece, isTable ? text.trimStart() : text);
			else pieces.push(startPiece(line, isTable));
		}
	}
	return pieces.map(({ indent, lines: texts }) => ({
		indent,
		kind: "markdown",
		text: texts.join("\n").trimEnd()
	}));
};
const setItemApart = (text) => {
	const lines = text.split("\n");
	if (!isBlank(lines.at(-2) ?? "")) lines.splice(-1, 0, "");
	return lines.join("\n");
};
/**
* Takes a message apart around its diagrams. The first part has all before the first one.
*
* What comes after a diagram has the spaces of its item before it, and Markdown would take
* it for code because of them. So those go away, and the part has them as its `indent`. A
* line with fewer spaces belongs to a list further out, and starts a part of its own, unless
* it goes on with the code or the text above it.
*
* Claude Code draws each part by itself, and that changes two things. A list would start
* again with the number that is written in the message, which can be 1 for each item. So
* the first item of a part gets the number that it has in the whole list. And a table would
* be as wide as the window, however far to the right it is. So a table is a part without an
* indent, which is also where Claude Code has the tables of a list.
*
* An item that starts with a diagram has only its mark left. Right under a line of text, a
* mark alone would belong to that text, or make a heading of it. So an empty line goes
* between them.
*/
const splitMessage = (message, fences) => {
	const lines = readLines(message);
	const parts = [{
		indent: 0,
		kind: "markdown",
		text: message.slice(0, fences[0]?.start).trimEnd()
	}];
	for (const [index, fence] of fences.entries()) {
		const end = fences[index + 1]?.start ?? message.length;
		const between = lines.flatMap((line) => line.start > fence.end && line.start < end ? [{
			...line,
			text: message.slice(line.start, Math.min(line.end, end))
		}] : []);
		parts.push({
			fence,
			index,
			indent: fence.indent,
			kind: "diagram"
		}, ...splitPieces(between));
	}
	return parts.map((part, index) => {
		const next = parts[index + 1];
		return part.kind === "markdown" && next?.kind === "diagram" && next.fence.opensList ? {
			...part,
			text: setItemApart(part.text)
		} : part;
	});
};
/** What all pictures of one drawing may take in Claude Code. */
const MOST_BYTES = 2097152;
const MOST_CELLS = 255;
const LONGEST_SIDE = 2048;
const BYTES_PER_PIXEL$1 = 4;
const MOST_PNG_PIXELS = 2e6;
const SMALLEST_SCALE = .5;
const SHARP = 2;
const SHARP_PNG = 1.5;
const BLURRY = 1.25;
const findDensity = ({ height, width }, sharp, mostPixels) => Math.min(sharp, Math.sqrt(mostPixels / (height * width)), LONGEST_SIDE / height, LONGEST_SIDE / width);
const fitWidth = (width, area, mostPixels) => {
	let fitting = Math.max(1, Math.floor(width));
	while (fitting > 1 && fitting * Math.ceil(fitting * area.height / area.width) > mostPixels) fitting -= 1;
	return fitting;
};
const countCells = (pixels, cell) => Math.max(1, Math.ceil(Number((pixels / cell).toFixed(3))));
/**
* Finds out how large to draw a picture, or gives `null` when nobody could read it.
*
* It is never larger than Mermaid draws it. The terminal stretches it over its cells, so it
* has the shape of those, and `view` says how much of the drawing and around it that is.
*
* Many screens have two pixels where a terminal says it has one, so a sharp picture has
* that many too. Raw pixels take the least time. When they would be blurry in `bytes`, the
* picture is a PNG. That is a little less sharp, because resvg holds up the other mods for
* as long as it draws: for up to a second and a half with two pixels for one.
*/
const planPicture = (drawing, { bytes, cell, room }) => {
	const row = 8 * cell.height / cell.width;
	const scale = Math.min(1, Math.min(room.columns, MOST_CELLS) * 8 / drawing.width, Math.min(room.rows, MOST_CELLS) * row / drawing.height);
	if (scale < SMALLEST_SCALE) return null;
	const columns = countCells(drawing.width * scale, 8);
	const rows = countCells(drawing.height * scale, row);
	const shown = {
		height: rows * row,
		width: columns * 8
	};
	const mostRaw = bytes / BYTES_PER_PIXEL$1;
	const sharp = Math.max(SHARP, cell.width / 8);
	const rawDensity = findDensity(shown, sharp, mostRaw);
	const isRaw = rawDensity >= BLURRY;
	const mostPixels = isRaw ? mostRaw : MOST_PNG_PIXELS;
	const density = isRaw ? rawDensity : findDensity(shown, SHARP_PNG, MOST_PNG_PIXELS);
	return {
		columns,
		isRaw,
		rows,
		view: {
			height: shown.height / scale,
			width: shown.width / scale
		},
		width: fitWidth(shown.width * density, shown, mostPixels)
	};
};
// src/mermaid.ts
const ID = "m";
const DARK = "#1f2020";
const LIGHT = "#ffffff";
const ownColorsSchema = object({ background: optional(string()) });
initialize({ output: { cssVariables: false } });
const chooseColors = async (source, mode) => {
	const { config } = await parse(source);
	const own = config.theme;
	if (own !== void 0) {
		const usual = own.includes("dark") ? DARK : LIGHT;
		const { data } = ownColorsSchema.safeParse(config.themeVariables);
		return {
			background: data?.background ?? usual,
			theme: own
		};
	}
	return {
		background: mode === null ? LIGHT : void 0,
		theme: mode === "dark" ? "dark" : "default"
	};
};
/** Draws a diagram as text. Mermaid makes it narrower to fit, but can't always. */
const drawText = async (source, maxWidth) => {
	const none = { kind: "none" };
	const invalid = { kind: "invalid" };
	const empty = { kind: "empty" };
	try {
		if (!supportsFormat(detectType(source), "ascii")) return none;
		const { columns, styledRows, text } = await render(ID, source, {
			ascii: { maxWidth },
			format: "ascii",
			styled: true
		});
		if (text.trim() === "") return empty;
		return {
			columns,
			text,
			kind: "text",
			rows: styledRows
		};
	} catch {
		return invalid;
	}
};
/**
* Draws a diagram as an SVG that resvg can read. That knows no CSS variables, so the colors
* are in the drawing itself.
*
* The drawing has no background where that of the terminal fits. It gets one where nobody
* knows that, and when the diagram sets a theme of its own. The letters of such a theme can
* be white, so the drawing then gets the background that the theme names.
*/
const drawSvg = async (source, columns, mode) => {
	const { background, theme } = await chooseColors(source, mode);
	const { height, svg, width } = await render(ID, source, {
		availableWidth: columns * 8,
		config: { theme }
	});
	return {
		background,
		height,
		svg,
		width
	};
};
// src/png.ts
const SIGNATURE = [
	137,
	80,
	78,
	71,
	13,
	10,
	26,
	10
];
const POLYNOMIAL = 0xedb88320;
const BYTES_PER_PIXEL = 4;
const RGBA_WITH_8_BITS = [
	8,
	6,
	0,
	0,
	0
];
const FASTEST = 1;
const PIECE$1 = 262144;
const CHECKSUMS = Uint32Array.from({ length: 256 }, (_, byte) => {
	let value = byte;
	for (let bit = 0; bit < 8; bit += 1) value = value >>> 1 ^ (value & 1 ? POLYNOMIAL : 0);
	return value;
});
const getChecksum = (bytes) => {
	let value = -1;
	for (const byte of bytes) value = value >>> 8 ^ (CHECKSUMS[(value ^ byte) & 255] ?? 0);
	return ~value >>> 0;
};
const join = (parts) => {
	const size = parts.reduce((sum, { length }) => sum + length, 0);
	const whole = new Uint8Array(size);
	let place = 0;
	for (const part of parts) {
		whole.set(part, place);
		place += part.length;
	}
	return whole;
};
const writeNumber = (value) => {
	const bytes = /* @__PURE__ */ new Uint8Array(4);
	new DataView(bytes.buffer).setUint32(0, value);
	return bytes;
};
const writeChunk = (name, ...data) => {
	const named = join([new TextEncoder().encode(name), ...data]);
	return [
		writeNumber(named.length - name.length),
		named,
		writeNumber(getChecksum(named))
	];
};
const readRows = ({ data, width }, from, to) => {
	const size = width * BYTES_PER_PIXEL;
	const rows = new Uint8Array((size + 1) * (to - from));
	for (let row = from; row < to; row += 1) {
		const pixels = data.subarray(row * size, (row + 1) * size);
		rows.set(pixels, (row - from) * (size + 1) + 1);
	}
	return rows;
};
/**
* Makes a PNG in pieces of about 20 ms, and waits with `rest` after each of them.
*
* All mods share one thread, so a long piece of work holds up the others. The PNG that
* resvg can make is such a piece. It takes twice as long as this one, and is larger.
*
* Each row starts with a zero, which says that it has no filter.
*/
const writePng = async (pixels, rest) => {
	const { height, width } = pixels;
	const packed = [];
	const zlib = new Zlib({ level: FASTEST }, (part) => {
		packed.push(part);
	});
	const step = Math.max(1, Math.floor(PIECE$1 / (width * BYTES_PER_PIXEL)));
	for (let row = 0; row < height; row += step) {
		const end = Math.min(height, row + step);
		zlib.push(readRows(pixels, row, end), end === height);
		await rest();
	}
	return join([
		Uint8Array.from(SIGNATURE),
		...writeChunk("IHDR", writeNumber(width), writeNumber(height), Uint8Array.from(RGBA_WITH_8_BITS)),
		...writeChunk("IDAT", ...packed),
		...writeChunk("IEND")
	]);
};
// src/font.ts
const TABLES = 12;
const TABLE_SIZE = 16;
const SEGMENTS = 14;
const findTable = (font, name) => {
	const count = font.getUint16(4);
	for (let index = 0; index < count; index += 1) {
		const table = TABLES + index * TABLE_SIZE;
		if (String.fromCodePoint(...[
			0,
			1,
			2,
			3
		].map((place) => font.getUint8(table + place))) === name) return font.getUint32(table + 8);
	}
	throw new Error(`The font has no table "${name}".`);
};
/**
* Lists the letters that a TrueType font has.
*
* The font has them in its table `cmap`, in segments. Arimo's is in format 4, which has
* only letters up to U+FFFF.
*/
const readLetters = (bytes) => {
	const font = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
	const map = findTable(font, "cmap");
	const table = map + font.getUint32(map + 8);
	if (font.getUint16(table) !== 4) throw new Error("The font doesn't list its letters in format 4.");
	const size = font.getUint16(table + 6);
	const ends = table + SEGMENTS;
	const starts = ends + size + 2;
	const letters = /* @__PURE__ */ new Set();
	for (let segment = 0; segment < size; segment += 2) {
		const end = Math.min(font.getUint16(ends + segment), 65534);
		let letter = font.getUint16(starts + segment);
		while (letter <= end) {
			letters.add(letter);
			letter += 1;
		}
	}
	return letters;
};
// src/rasterize.ts
const FONT = "Arimo";
const OPAQUE = 255;
const PIECE = 262144;
const NOT_ASCII = /\P{ASCII}/gu;
const VIEW_BOX = /(?<=^<svg\b[^>]* viewBox=")[^"]*(?=")/u;
const readFont = async ($, name) => {
	const { base64 } = await $.fs.read(`${$.plugin.root}/hooks/lib/${name}`, { as: "bytes" });
	return Uint8Array.fromBase64(base64);
};
const loadTools = async ($) => {
	const [module, regular, bold] = await Promise.all([
		$.wasm.compile("./lib/resvg.wasm"),
		readFont($, "arimo.ttf"),
		readFont($, "arimo-bold.ttf")
	]);
	await initWasm(module);
	return {
		fontBuffers: [regular, bold],
		letters: readLetters(regular).intersection(readLetters(bold))
	};
};
let tools = null;
const widen = (svg, view) => svg.replace(VIEW_BOX, (box) => {
	const [x = 0, y = 0, width = 0, height = 0] = box.split(" ").map(Number);
	return [
		x - (view.width - width) / 2,
		y - (view.height - height) / 2,
		view.width,
		view.height
	].join(" ");
});
const separateAlpha = (pixels) => {
	const values = new Uint8ClampedArray(pixels.buffer, pixels.byteOffset, pixels.length);
	for (let place = 3; place < values.length; place += 4) {
		const alpha = values[place] ?? 0;
		if (alpha > 0 && alpha < OPAQUE) for (let color = place - 3; color < place; color += 1) values[color] = (values[color] ?? 0) * OPAQUE / alpha;
	}
};
const draw = async ($, svg, options) => {
	const drawing = new Resvg2(svg, options);
	try {
		await $.clock.sleep(0);
		const image = drawing.render();
		const { height, pixels, width } = image;
		image.free();
		return {
			height,
			width,
			data: pixels
		};
	} finally {
		drawing.free();
	}
};
/**
* Turns an SVG into pixels. No other file knows resvg, so that it can be replaced.
*
* It gives `null` when the font lacks a letter, such as an emoji. resvg would leave that
* out, and say nothing.
*
* resvg gives colors that are multiplied by their alpha. An `Image` and a PNG have them as
* they are. Without that step, all that is half transparent would be too dark.
*
* resvg keeps the memory of a drawing until `free`. JavaScript doesn't see that memory, so
* it would let it grow.
*
* The other mods get their turn between the steps. Only resvg's own two can't be split.
*/
const rasterize = async ($, { background, svg }, { view, width }) => {
	tools ??= loadTools($);
	const { fontBuffers, letters } = await tools;
	if (!(svg.match(NOT_ASCII) ?? []).every((letter) => letters.has(letter.codePointAt(0) ?? 0))) return null;
	const pixels = await draw($, widen(svg, view), {
		fitTo: {
			mode: "width",
			value: width
		},
		font: {
			fontBuffers,
			defaultFontFamily: FONT,
			monospaceFamily: FONT,
			sansSerifFamily: FONT,
			serifFamily: FONT
		},
		...background !== void 0 && { background }
	});
	for (let place = 0; place < pixels.data.length; place += PIECE) {
		separateAlpha(pixels.data.subarray(place, place + PIECE));
		await $.clock.sleep(0);
	}
	return pixels;
};
// src/pictures.ts
const MOST_LETTERS = 33554432;
const MOST_SPOTS = 100;
const countLetters = ({ picture }) => {
	if (picture === null) return 0;
	const { source } = picture;
	return "png" in source ? source.png.length : source.rgba.length;
};
const pictures = createCache(MOST_LETTERS, countLetters);
const shown = createCache(MOST_SPOTS, () => 1);
const wishes = /* @__PURE__ */ new Map();
const queue = createQueue();
const drawPicture = async ($, { bytes, cell, mode, room, source }) => {
	const rest = async () => {
		await $.clock.sleep(0);
	};
	const drawing = await drawSvg(source, room.columns, mode);
	const plan = planPicture(drawing, {
		bytes,
		cell,
		room
	});
	if (plan === null) return null;
	await rest();
	const pixels = await rasterize($, drawing, plan);
	if (pixels === null) return null;
	const { columns, isRaw, rows } = plan;
	if (isRaw) {
		const { data, height, width } = pixels;
		return {
			columns,
			rows,
			source: {
				height,
				width,
				rgba: data.toBase64()
			}
		};
	}
	await rest();
	const png = await writePng(pixels, rest);
	if (png.length > bytes) return null;
	return {
		columns,
		rows,
		source: { png: png.toBase64() }
	};
};
const tryPicture = async ($, order) => {
	try {
		return await drawPicture($, order);
	} catch (error) {
		$.ui.log(`Couldn't draw a picture: ${String(error)}`, { to: "debug" });
		return null;
	}
};
const redrawAll = async ($, places) => {
	const results = await Promise.allSettled(Array.from(places, async (place) => {
		await redraw($, place);
	}));
	for (const result of results) if (result.status === "rejected") $.ui.log(`Couldn't show a picture: ${String(result.reason)}`, { to: "debug" });
};
const listWaiting = (key) => [...wishes].filter(([, wish]) => wish.key === key);
const finish = async ($, order, key) => {
	if (listWaiting(key).length === 0) return;
	pictures.add(key, { picture: await tryPicture($, order) });
	const waiting = listWaiting(key);
	for (const [spot] of waiting) wishes.delete(spot);
	await redrawAll($, new Set(waiting.map(([, { place }]) => place)));
};
const nameWithoutRoom = (order) => JSON.stringify({
	...order,
	room: null
});
const findEarlier = (spot, order) => {
	const last = shown.get(spot);
	if (last?.name !== nameWithoutRoom(order)) return null;
	const picture = pictures.get(last.key)?.picture ?? null;
	const { columns, rows } = picture ?? {
		columns: 0,
		rows: 0
	};
	return columns <= order.room.columns && rows <= order.room.rows ? picture : null;
};
/** Draws the pictures that are asked for, one after another, as long as the session goes on. */
const drawPictures = async ($) => {
	for await (const { key, order } of queue.take()) try {
		await $.clock.sleep(0);
		await finish($, order, key);
	} catch (error) {
		$.ui.log(`Stopped at a picture: ${String(error)}`, { to: "debug" });
	}
};
/**
* Gives the picture of a diagram, or `null` while there is none or when it stays text.
*
* A new one is drawn once the text is on the screen, and after those that were asked for
* earlier. The place is then drawn again. The same diagram can be in two places.
*
* Each new size of the window asks for another picture. Only the last one that a spot asked
* for is drawn, because each holds up the other mods. Until then, the spot keeps the one
* that it has, if that still fits.
*/
const findPicture = ({ index, place }, order) => {
	const spot = `${index} ${place}`;
	const key = JSON.stringify(order);
	const result = pictures.get(key);
	if (result !== void 0) {
		wishes.delete(spot);
		shown.add(spot, {
			key,
			name: nameWithoutRoom(order)
		});
		return result.picture;
	}
	if (wishes.get(spot)?.key !== key) {
		wishes.set(spot, {
			key,
			place
		});
		queue.add({
			key,
			order
		});
	}
	return findEarlier(spot, order);
};
// src/settings.ts
const settingsSchema = object({ showPictures: boolean() });
/**
* Reads what people set in `/config`. The keys match `userConfig` in
* `plugin.json`, whose defaults Claude Code has already filled in.
*/
const readSettings = (options) => settingsSchema.parse(options);
// src/terminal.ts
const USUAL_CELL = {
	height: 16,
	width: 8
};
/** Whether Claude Code has dark or light colors. */
const colorMode = atom({
	key: "colorMode",
	plugin: "mermaid-card"
}, null);
/** The size of a cell. Not every terminal says it, and then most have this one. */
const readCell = async ($) => {
	const { value } = await $.state.get({
		key: "cellPixels",
		plugin: "engine"
	});
	return value ?? USUAL_CELL;
};
/** Keeps whether a theme is dark. The name of `auto` and of a person's own doesn't say it. */
const setColorMode = async ($, theme) => {
	const [name] = String(theme).split("-");
	const mode = name === "dark" || name === "light" ? name : null;
	await update($, colorMode, () => mode);
};
/** Reads the theme that Claude Code has when it starts. */
const readColorMode = async ($) => {
	const rows = await $.config.list();
	await setColorMode($, rows.find(({ key }) => key === "theme")?.value);
};
// src/view.ts
const MOST_TEXTS = 100;
const CONTROL_CHARACTER = /[^\P{Cc}\n]/u;
const texts = createCache(MOST_TEXTS, () => 1);
const readText = async (source, columns) => {
	const key = `${columns} ${source}`;
	const known = texts.get(key);
	if (known !== void 0) return known;
	const drawing = await drawText(source, columns);
	texts.add(key, drawing);
	return drawing;
};
const getFitting = (drawing, columns) => drawing.kind === "text" && drawing.columns <= columns && !CONTROL_CHARACTER.test(drawing.text) ? drawing : null;
const readDiagram = async ({ room, source }) => {
	const drawing = await readText(source, room.columns);
	return {
		fitting: getFitting(drawing, room.columns),
		isDrawable: drawing.kind !== "invalid" && drawing.kind !== "empty",
		room,
		source
	};
};
const addTest = (views) => {
	const first = views.findIndex(({ kind }) => kind === "text");
	return {
		isTestBelow: first === -1,
		views: views.map((view, index) => view.kind === "text" ? {
			...view,
			isTest: index === first
		} : view)
	};
};
/**
* Chooses how to draw each diagram of one drawing: as a picture, as text until there is one
* or when there can't be one, and not at all when it isn't valid, has nothing in it, or its
* text is too wide.
*
* Claude Code wraps a text that is too wide, which takes it apart, and refuses one with a
* control character. `place` is the `requestId` of the drawing.
*
* The pictures of a drawing share one limit. One test picture is enough for it, and it can
* have no more, because of the key of that picture. The test picture is beside the first
* text, or below the whole drawing when that has no text.
*/
const viewDiagrams = async ($, { diagrams, place, showPictures }) => {
	const found = await Promise.all(diagrams.map(readDiagram));
	const mode = await read($, colorMode);
	const views = found.map(({ fitting }) => fitting === null ? { kind: "source" } : {
		mode,
		isTest: false,
		kind: "text",
		rows: fitting.rows
	});
	const withoutTest = {
		isTestBelow: false,
		views
	};
	if (!showPictures || !found.some(({ isDrawable }) => isDrawable)) return withoutTest;
	await read($, memberOf(redraws, { requestId: place }));
	if (!await read($, pictureSupport)) return testPictures(place) ? addTest(views) : withoutTest;
	const bytes = Math.floor(MOST_BYTES / diagrams.length);
	const cell = await readCell($);
	return {
		isTestBelow: false,
		views: found.map(({ fitting, isDrawable, room, source }, index) => {
			const picture = isDrawable ? findPicture({
				index,
				place
			}, {
				bytes,
				cell,
				mode,
				room,
				source
			}) : null;
			return picture === null ? views[index] : {
				alt: fitting?.text ?? "A Mermaid diagram",
				kind: "picture",
				picture
			};
		})
	};
};
// src/register.tsx
const REPLY_INDENT = 2;
const PROMPT_ROWS = 8;
const FEWEST_ROWS = 10;
const USUAL_VIEWPORT = {
	columns: 80,
	rows: 40
};
const hasCard = (viewport) => viewport?.isFullscreen !== false;
const findRoom = (viewport, indent) => {
	const { columns, rows } = viewport ?? USUAL_VIEWPORT;
	const isCard = hasCard(viewport);
	const used = REPLY_INDENT + indent + 1;
	return {
		columns: Math.max(1, columns - used - (isCard ? 6 : 0)),
		rows: Math.max(FEWEST_ROWS, rows - PROMPT_ROWS - (isCard ? 2 : 0))
	};
};
const drawDiagram = async ($, { source, view }, { elements, index, requestId, viewport }) => {
	const drawing = view.kind === "text" ? /* @__PURE__ */ h(TextDiagram, {
		elements,
		isTest: view.isTest,
		mode: view.mode,
		rows: view.rows
	}) : /* @__PURE__ */ h(PictureDiagram, {
		alt: view.alt,
		elements,
		picture: view.picture
	});
	if (!hasCard(viewport)) return drawing;
	const id = `copy-${index}`;
	const copied = await read($, memberOf(copiedButton, { requestId }));
	return /* @__PURE__ */ h(Card, {
		action: copied === id ? /* @__PURE__ */ h(CopiedMark, { elements }) : /* @__PURE__ */ h(CopyButton, {
			elements,
			id,
			onPress: async ({ surface }) => {
				await copy($, {
					id,
					place: requestId
				}, {
					surface,
					text: source
				});
			}
		}),
		elements,
		id
	}, drawing);
};
/**
* Draws the Mermaid blocks of a reply as diagrams: as text at once, and as a picture a
* moment later where the terminal can show one. A picture fits between the top of the
* screen and the prompt box.
*
* Outside fullscreen, Claude Code takes no clicks, so a diagram has no card with a button.
*
* What can't be drawn stays with the other mods and Claude Code, so Code card can still put
* a copy button on it.
*
* Claude Code offers a block in a list to no mod. There, the message is drawn in parts
* around its diagrams, each part with `next`. So the other mods still get the other blocks.
* Claude Code leaves a line free above each of those parts, but not above a diagram.
*/
const register = (on, options) => {
	const { showPictures } = readSettings(options);
	on("session.start", async ($, e, next) => {
		drawPictures($);
		runPictureTests($);
		await readColorMode($);
		return await next(e);
	});
	on("config.set", { key: "theme" }, async ($, e, next) => {
		const result = await next(e);
		if (result.deny === void 0) await setColorMode($, result.value);
		return result;
	});
	on("ui.render", {
		component: "CodeBlock",
		props: {
			isClosed: true,
			language: "mermaid"
		}
	}, async ($, e, next) => {
		const { requestId, viewport } = e;
		const { source } = e.props;
		const elements = $.ui.resolve(e);
		const { isTestBelow, views } = await viewDiagrams($, {
			diagrams: [{
				room: findRoom(viewport, 0),
				source
			}],
			place: requestId,
			showPictures
		});
		const [view] = views;
		if (view !== void 0 && view.kind !== "source") return await drawDiagram($, {
			source,
			view
		}, {
			elements,
			requestId,
			viewport,
			index: 0
		});
		const drawn = await next(e);
		return isTestBelow ? /* @__PURE__ */ h(WithTest, { elements }, drawn) : drawn;
	});
	on("ui.render", {
		component: "AssistantMessage",
		surface: "terminal"
	}, async ($, e, next) => {
		const { requestId, viewport } = e;
		const { isFirstOfReply, isSummary = false, text } = e.props;
		const fences = isSummary ? [] : findListDiagrams(text);
		if (fences.length === 0) return await next(e);
		const { isTestBelow, views } = await viewDiagrams($, {
			diagrams: fences.map(({ indent, source }) => ({
				room: findRoom(viewport, indent),
				source
			})),
			place: requestId,
			showPictures
		});
		const elements = $.ui.resolve(e);
		const { Box } = elements;
		const drawable = fences.flatMap((fence, index) => {
			const view = views[index];
			return view === void 0 || view.kind === "source" ? [] : [{
				...fence,
				view
			}];
		});
		if (drawable.length === 0) {
			const drawn = await next(e);
			return isTestBelow ? /* @__PURE__ */ h(WithTest, { elements }, drawn) : drawn;
		}
		return /* @__PURE__ */ h(Box, { flexDirection: "column" }, await Promise.all(splitMessage(text, drawable).map(async (part, place) => /* @__PURE__ */ h(Box, {
			flexDirection: "column",
			marginTop: part.kind === "diagram" ? 1 : 0,
			paddingLeft: place > 0 && isFirstOfReply ? REPLY_INDENT + part.indent : part.indent
		}, part.kind === "markdown" ? await next({
			...e,
			props: {
				...e.props,
				isFirstOfReply: isFirstOfReply && place === 0,
				text: part.text
			}
		}) : await drawDiagram($, part.fence, {
			elements,
			requestId,
			viewport,
			index: part.index
		})))));
	});
};
export { register };
