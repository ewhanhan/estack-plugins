/** Splits a path into the folder, with the slash at its end, and the name in it. */
export const splitPath = (path: string) => {
  const nameStart = Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\")) + 1;

  return { folder: path.slice(0, nameStart), name: path.slice(nameStart) };
};

const useSlashes = (path: string) => path.replaceAll("\\", "/");

/** Leaves out the folder of the project, when the path is in it. */
export const removeRoot = (path: string, root: string) =>
  useSlashes(path).startsWith(`${useSlashes(root)}/`)
    ? path.slice(root.length + 1)
    : path;
