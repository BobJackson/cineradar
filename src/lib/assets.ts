export const IS_STATIC_EXPORT =
  process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Prefixes local root-relative asset paths (e.g. `/posters/foo.jpg`)
 * with `NEXT_PUBLIC_BASE_PATH` when deployed to a GitHub Pages subpath
 * such as `/cineradar`.
 */
export function withBasePath(path: string): string {
  if (!path || !BASE_PATH) return path;
  if (/^https?:\/\//i.test(path) || path.startsWith("data:")) return path;
  if (path.startsWith(`${BASE_PATH}/`) || path === BASE_PATH) return path;
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
