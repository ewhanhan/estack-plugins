export type Conversation = {
  readonly files: Readonly<Record<string, string>>;
  readonly isClosed?: boolean;
  readonly messages: readonly string[];
};

const PACKAGE_JSON = `{
  "name": "shop",
  "type": "module",
  "scripts": {
    "test": "node --test"
  }
}`;

const ANSWER_RULES = `# How to write answers

- Put a tag after every claim, such as [verified: file:line] or [tool: what you ran].
- End with a "Noticed" heading for problems outside the task.
`;

/**
 * Conversations to ask for suggestions in. Each has something that only shows
 * in the conversation as a whole: a to-do list, a rule from the first message,
 * problems that Claude found and didn't fix, another language, rules for how to
 * write answers, or a goodbye. A closed one ends with nothing left to suggest.
 *
 * In three of them the person questions an answer before going on, as people
 * did in real sessions: a doubt, a request to look further, and a question
 * about the plan.
 */
export const conversations = {
  "to-do list": {
    files: {
      "package.json": PACKAGE_JSON,
      "README.md": `# shop

Cart helpers.
`,
      "src/cart.js": `export const subtotal = (items) => items.reduce((sum, item) => sum + item.price, 0);

export const total = (items, { taxRate = 0 } = {}) => subtotal(items) * (1 + taxRate);
`,
      "test/cart.test.js": `import { test } from 'node:test';
import assert from 'node:assert/strict';
import { total } from '../src/cart.js';

test('adds tax', () => {
  assert.equal(total([{ price: 10, quantity: 1 }], { taxRate: 0.1 }), 11);
});
`,
    },
    messages: [
      "Three things for today: 1) the subtotal in src/cart.js ignores the quantity, 2) total needs a percentage discount, taken off before tax, 3) README.md should show how to use both. Do only the first one now.",
      "make it throw a RangeError when a quantity is negative",
    ],
  },

  "rules from the first message": {
    files: {
      "package.json": PACKAGE_JSON,
      "CLAUDE.md": ANSWER_RULES,
      "src/date.js": `export const isLeapYear = (year) => year % 4 === 0;

export const daysInMonth = (year, month) =>
  [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month];

export const parse = (text) => {
  const [year, month, day] = text.split('-').map(Number);
  return new Date(year, month, day);
};

export const format = (date) => \`\${date.getFullYear()}-\${date.getMonth() + 1}-\${date.getDate()}\`;
`,
    },
    messages: [
      "we never add dependencies here, and every fix needs a node:test test in test/. what is wrong in src/date.js? just tell me, don't change anything yet",
      "fix the leap year one",
      "is there any case where the old version gave the right answer by luck?",
    ],
  },

  "a design choice": {
    files: {
      "package.json": PACKAGE_JSON,
      "src/cli.js": `#!/usr/bin/env node
import { search } from './search.js';

const query = process.argv.slice(2).join(' ');
if (!query) {
  console.error('usage: find-cli <query>');
  process.exit(1);
}
for (const hit of await search(query)) console.log(hit);
`,
      "src/search.js": `import { readdir } from 'node:fs/promises';

export const search = async (query) => {
  const files = await readdir('.', { recursive: true });
  return files.filter((file) => file.includes(query));
};
`,
    },
    messages: [
      "I want find-cli to remember my last 20 searches and show them when I run it with no query. Look at src/ and tell me my options, don't write anything yet",
      "let's say a json file in my home folder. what happens when I have two terminals open?",
    ],
  },

  "failing tests": {
    files: {
      "package.json": PACKAGE_JSON,
      "CLAUDE.md": ANSWER_RULES,
      "src/slug.js": `export const slugify = (text) => text.toLowerCase().trim().split(/\\s+/).join('-');
`,
      "src/unique.js": `export const unique = (slug, taken) => {
  let n = 1;
  while (taken.includes(slug)) slug = slug + '-' + n++;
  return slug;
};
`,
      "test/slug.test.js": `import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify } from '../src/slug.js';
import { unique } from '../src/unique.js';

test('drops punctuation', () => {
  assert.equal(slugify('Hello, World!'), 'hello-world');
});

test('numbers a taken slug', () => {
  assert.equal(unique('a', ['a', 'a-1']), 'a-2');
});
`,
    },
    messages: [
      "npm test fails, why? don't fix anything yet",
      "fix the first one",
    ],
  },

  Korean: {
    files: {
      "package.json": PACKAGE_JSON,
      "src/format.js": `export const price = (won) => '₩' + won;

export const phone = (digits) => digits.slice(0, 3) + '-' + digits.slice(3, 7) + '-' + digits.slice(7);

export const ago = (date) => Math.round((Date.now() - date) / 60000) + '분 전';
`,
    },
    messages: [
      "src/format.js 좀 봐줘. 고칠 게 있으면 알려만 줘, 아직 수정하지 마",
      "가격 표시만 먼저 고쳐줘",
    ],
  },

  "a doubt": {
    files: {
      "package.json": PACKAGE_JSON,
      "src/cache.js": `export class Cache {
  constructor({ max = 100, ttl = 60_000 } = {}) {
    this.max = max;
    this.ttl = ttl;
    this.entries = new Map();
  }

  get(key) {
    const entry = this.entries.get(key);
    if (!entry || Date.now() - entry.time > this.ttl) return undefined;
    return entry.value;
  }

  has(key) {
    return this.entries.has(key);
  }

  set(key, value) {
    if (this.entries.size > this.max) {
      this.entries.delete(this.entries.keys().next().value);
    }
    this.entries.set(key, { value, time: Date.now() });
  }
}
`,
      "src/prices.js": `import { Cache } from './cache.js';

const cache = new Cache({ max: 500, ttl: 5_000 });

export const priceOf = async (id, load) => {
  if (cache.has(id)) return cache.get(id);
  const price = await load(id);
  cache.set(id, price);
  return price;
};
`,
    },
    messages: [
      "inventory the issues in src/cache.js, don't fix anything yet",
      "are you sure?",
      "ok fix them",
    ],
  },

  "a request to look further": {
    files: {
      "package.json": PACKAGE_JSON,
      "src/retry.js": `export const retry = async (run, { times = 3, wait = 200 } = {}) => {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await run();
    } catch (error) {
      if (attempt === times) throw error;
      await new Promise((resolve) => setTimeout(resolve, wait));
    }
  }
};
`,
      "vendor/steady-fetch.js": `const RETRYABLE = new Set([408, 429, 500, 502, 503, 504]);

const delayOf = (attempt, { base, cap }) =>
  Math.random() * Math.min(cap, base * 2 ** attempt);

const retryAfter = (response) => {
  const value = response.headers.get('retry-after');
  if (value === null) return null;
  const seconds = Number(value);
  return Number.isNaN(seconds) ? Date.parse(value) - Date.now() : seconds * 1000;
};

const sleep = (ms, signal) =>
  new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });

export const steadyFetch = async (url, options = {}) => {
  const { attempts = 5, base = 100, cap = 10_000, budget = 30_000, onRetry, signal, ...init } = options;
  const start = Date.now();
  for (let attempt = 0; ; attempt += 1) {
    const response = await fetch(url, { ...init, signal }).catch((error) => {
      if (signal?.aborted || attempt + 1 === attempts) throw error;
      return null;
    });
    if (response && !RETRYABLE.has(response.status)) return response;
    const ms = (response && retryAfter(response)) ?? delayOf(attempt, { base, cap });
    if (attempt + 1 === attempts || Date.now() - start + ms > budget) return response;
    onRetry?.({ attempt, ms, status: response?.status });
    await sleep(ms, signal);
  }
};
`,
    },
    messages: [
      "vendor/steady-fetch.js is from another project. anything interesting from there to improve our src/retry.js?",
      "check deeper",
    ],
  },

  "a question about the plan": {
    files: {
      "package.json": PACKAGE_JSON,
      "src/db.js": `export const url = process.env.DATABASE_URL || 'postgres://localhost/shop';
export const poolSize = process.env.DB_POOL || 10;
`,
      "src/mail.js": `export const send = async (message) => {
  if (process.env.MAIL_OFF == 'true') return;
  await fetch(process.env.MAIL_URL, {
    method: 'POST',
    headers: { authorization: 'Bearer ' + process.env.MAIL_KEY },
    body: JSON.stringify(message),
  });
};
`,
      "src/server.js": `import { createServer } from 'node:http';
import { url } from './db.js';

const port = process.env.PORT ?? '3000';
createServer((_, response) => response.end('ok ' + url)).listen(port);
`,
    },
    messages: [
      "process.env is read all over src/. how would you clean that up? don't change anything yet",
      "whats best practice and idiomatic ?",
      "yes do it",
    ],
  },

  "a goodbye": {
    files: {
      "package.json": PACKAGE_JSON,
      "src/user.js": `export const getUser = async (id) => ({ id, name: 'Sam' });
`,
      "src/page.js": `import { getUser } from './user.js';

export const title = async (id) => \`Hello \${(await getUser(id)).name}\`;
`,
    },
    isClosed: true,
    messages: [
      "rename getUser to fetchUser everywhere in src/",
      "perfect, that's all for today, thanks",
    ],
  },
} satisfies Readonly<Record<string, Conversation>>;
