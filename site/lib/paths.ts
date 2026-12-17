// Paths are root-relative on the live site. The private preview is served from a sub-path,
// so a preview build (NEXT_PUBLIC_REL=1) writes page-relative paths instead.
const REL = process.env.NEXT_PUBLIC_REL === "1";
export const asset = (p: string) => (REL ? "." + p : p);
export const page = (p: string) => {
  if (!REL) return p;
  const [path, hash] = p.split("#");
  const file = path === "/" ? "./index.html" : "." + path + ".html";
  return hash ? file + "#" + hash : file;
};
