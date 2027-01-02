import { readFile } from "node:fs/promises";

import { describe, expect, it } from "vite-plus/test";

import { readLetters } from "../src/font.ts";

const ARIMO = "../node_modules/@expo-google-fonts/arimo";

describe(readLetters, () => {
  it.each(["400Regular/Arimo_400Regular", "700Bold/Arimo_700Bold"])(
    "lists the letters of %s",
    async (name) => {
      const font = new URL(`${ARIMO}/${name}.ttf`, import.meta.url);
      const letters = readLetters(await readFile(font));
      const has = (letter: string) => letters.has(letter.codePointAt(0) ?? 0);

      expect(["A", "é", "Ω", "ж", "→", "≤", "«"].every(has)).toBeTruthy();
      expect(["✓", "完", "🎉"].some(has)).toBeFalsy();
    }
  );

  it("refuses what isn't a font", () => {
    expect(() => readLetters(new Uint8Array(64))).toThrow('no table "cmap"');
  });
});
