import { openAsBlob } from "node:fs";
import path from "node:path";

import { z } from "zod";

const SIZES_LENGTH = 16;
const HEADER_LENGTH_AT = 12;
const HEADER_SIZE_AT = 4;
const FILES_AFTER_SIZE = 8;

const entrySchema = z.object({
  get files() {
    return z.record(z.string(), entrySchema).optional();
  },
  offset: z.string().optional(),
  size: z.number().default(0),
});

type Entry = z.infer<typeof entrySchema>;

/**
 * Opens an asar archive, in which Electron keeps the files of an app. It starts with
 * four numbers, then says in JSON where each file is, and then has the files. A link, or
 * a file that is beside the archive, has no place in it, and is left out here:
 * `read` gives null for it.
 */
export const openArchive = async (file: string) => {
  const archive = await openAsBlob(file);

  const readAt = async (position: number, length: number) =>
    Buffer.from(await archive.slice(position, position + length).arrayBuffer());

  const sizes = await readAt(0, SIZES_LENGTH);

  const header = await readAt(
    SIZES_LENGTH,
    sizes.readUInt32LE(HEADER_LENGTH_AT)
  );

  const filesAt = FILES_AFTER_SIZE + sizes.readUInt32LE(HEADER_SIZE_AT);
  const places = new Map<string, { offset: number; size: number }>();

  const addPlaces = ({ files = {}, offset, size }: Entry, name: string) => {
    if (offset !== undefined) {
      places.set(name, { offset: Number(offset), size });
    }

    for (const [child, entry] of Object.entries(files)) {
      addPlaces(entry, path.posix.join(name, child));
    }
  };

  addPlaces(entrySchema.parse(JSON.parse(header.toString())), "/");

  return {
    paths: [...places.keys()],
    read: async (name: string) => {
      const place = places.get(name);

      return place === undefined
        ? null
        : await readAt(filesAt + place.offset, place.size);
    },
  };
};

export type Archive = Awaited<ReturnType<typeof openArchive>>;
