/**
 * Normalizes an optional static-hosting base path (e.g., "/portfolio" on GitLab Pages,
 * "" on root domains like yussf101.github.io).
 */
export function normalizeBasePath(raw?: string): string {
  const trimmed = (raw ?? "").trim();
  if (!trimmed || trimmed === "/") return "";
  const withLeading = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withLeading.replace(/\/+$/, "");
}

/**
 * Prefixes a root-relative public asset path (e.g., "/portrait.jpeg", "/cv/...")
 * with the active Next.js basePath so static exports work identically at "/" and "/<project>".
 */
export function withBasePath(assetPath: string, rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH): string {
  const base = normalizeBasePath(rawBasePath);
  const cleanAsset = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  return `${base}${cleanAsset}`;
}
