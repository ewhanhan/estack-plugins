const MAX_LENGTH = 2048;

/**
 * The address of a file, for a link that opens it. Null when there is none that Claude
 * Code can draw: it takes no longer ones, and a relative path doesn't say from where.
 */
export const toFileUrl = (path: string) => {
  const segments = path.toWellFormed().split("/");
  const url = `file://${segments.map((name) => encodeURIComponent(name)).join("/")}`;

  return path.startsWith("/") && url.length <= MAX_LENGTH ? url : null;
};
