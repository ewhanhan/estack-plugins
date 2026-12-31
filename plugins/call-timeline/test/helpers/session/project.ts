import { Buffer } from "node:buffer";
import { writeFile } from "node:fs/promises";
import path from "node:path";

import {
  JPEG,
  PANORAMA,
  PHONE_SCREENSHOT,
  PICTURE,
} from "../../../plugin/test/pictures.ts";

const LONG_FILE_LINES = 1400;
const LARGE_BYTES = 120_000;

const SUM_CART = `import { formatMoney } from "@northwind/money";

/** Die Gutscheine eines Geschäftskunden, 割引 inklusive. */
export const sumCart = (items: readonly CartItem[]) => {
\tconst total = items.reduce((sum, { price, quantity }) => sum + price * quantity, 0);

\treturn total; // 👩🏽‍💻 ask bartholomew.fitzgerald@northwind-industries-holdings.example.com
};
`;

const NOTEBOOK = {
  cells: [
    {
      cell_type: "markdown",
      id: "title",
      metadata: {},
      source: ["# Q3 revenue by region"],
    },
    {
      cell_type: "code",
      execution_count: null,
      id: "sum",
      metadata: {},
      outputs: [],
      source: "df.head()",
    },
  ],
  metadata: { language_info: { name: "python" } },
  nbformat: 4,
  nbformat_minor: 5,
};

const PDF = `%PDF-1.4
1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj
2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj
3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 200 200]>>endobj
trailer<</Root 1 0 R>>
%%EOF
`;

/** The names of the files that the calls in `test/helpers/session/calls.ts` need. */
export const FILES = {
  chart: "chart.png",
  empty: "__init__.py",
  long: "long.ts",
  notebook: "revenue.ipynb",
  panorama: "panorama.png",
  pdf: "Q3 Board Deck — FINAL (revised) v12 [approved by legal].pdf",
  phone: "phone.png",
  photo: "IMG_20250914_183022_HDR_portrait_edited_edited.jpeg",
  picture: "small.png",
  short: "sum-cart.ts",
} as const;

const decode = (base64: string) => Buffer.from(base64, "base64");

const CONTENTS = {
  chart: Buffer.concat([decode(PICTURE), Buffer.alloc(LARGE_BYTES)]),
  empty: "",
  long: Array.from(
    { length: LONG_FILE_LINES },
    (_, index) => `export const line${index + 1} = ${index + 1};\n`
  ).join(""),
  notebook: JSON.stringify(NOTEBOOK, null, 1),
  panorama: decode(PANORAMA),
  pdf: PDF,
  phone: decode(PHONE_SCREENSHOT),
  photo: decode(JPEG),
  picture: decode(PICTURE),
  short: SUM_CART,
} satisfies Record<keyof typeof FILES, Buffer | string>;

const isFile = (name: string): name is keyof typeof FILES => name in FILES;

/** Puts the files of the project into a folder. */
export const writeProject = async (folder: string) => {
  await Promise.all(
    Object.keys(FILES)
      .filter(isFile)
      .map(async (name) => {
        await writeFile(path.join(folder, FILES[name]), CONTENTS[name]);
      })
  );
};
