const LOCAL_THEMES = process.env.NEXT_PUBLIC_THEME_ASSET_BASE || "http://localhost:4000/uploads/themes";
const BLOOMIVF_THEME_KEY = "bloom-ivf-20261228195713";

function themeKey(value: unknown) {
  return typeof value === "string" && /bloom-ivf/i.test(value) ? value.trim() : "";
}

function resolveThemeAssetKey() {
  if (typeof window !== "undefined") {
    const forced = (window as Window & { __LESTOW_THEME_ASSET_KEY__?: string }).__LESTOW_THEME_ASSET_KEY__;
    const fromForced = themeKey(forced);
    if (fromForced) return fromForced;
    const pathKey = window.location.pathname.match(/\/theme\/([^/?#]+)/i);
    const fromPath = themeKey(pathKey && pathKey[1] ? decodeURIComponent(pathKey[1]) : "");
    if (fromPath) return fromPath;
    try {
      const query = new URLSearchParams(window.location.search).get("templateId");
      const fromQuery = themeKey(query);
      if (fromQuery) return fromQuery;
    } catch {
      /* ignore */
    }
  }
  return BLOOMIVF_THEME_KEY;
}

export function bloomIvfAsset(path: string | undefined | null) {
  const raw = String(path || "").trim();
  if (!raw) return "";
  if (/^(https?:|data:|blob:)/i.test(raw)) return raw;
  const cleaned = raw.replace(/^\.\//, "").replace(/^\/+/, "").replace(/^assets\//i, "");
  const segments = cleaned.split("/").filter(Boolean).map((part) => encodeURIComponent(part));
  return LOCAL_THEMES + "/" + resolveThemeAssetKey() + "/assets/" + segments.join("/");
}

export const themeUploadAsset = bloomIvfAsset;

export function mapThemeUploadAssetsInData<T>(data: T): T {
  const walk = (value: unknown): unknown => {
    if (typeof value === "string") {
      if (/^(data:|blob:|#|mailto:|tel:)/i.test(value)) return value;
      if (/^https?:/i.test(value)) {
        if (/%[0-9a-f]{2}/i.test(value)) return value.replace(/\s/g, "%20");
        return /\s|\/themes\//i.test(value) ? encodeURI(value) : value;
      }
      if (/\.(png|jpe?g|webp|gif|svg|avif|mp4|webm)(\?|$)/i.test(value)) {
        const abs = value.match(/\/themes\/([^/]+)\/assets\/(.+)$/i);
        if (abs && /bloom-ivf/i.test(abs[1])) {
          if (typeof window !== "undefined") {
            (window as Window & { __LESTOW_THEME_ASSET_KEY__?: string }).__LESTOW_THEME_ASSET_KEY__ = abs[1];
          }
          return bloomIvfAsset(abs[2]);
        }
        // User uploads and other site-hosted media keep their own path.
        if (abs || /^\/?(api|api-backend|uploads|media|images|static|_next)\//i.test(value) || /\/uploads\//i.test(value)) return value;
        if (
          typeof window !== "undefined" &&
          (window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost") &&
          !window.location.pathname.match(/\/theme\//i) &&
          !(window as Window & { __LESTOW_THEME_ASSET_KEY__?: string }).__LESTOW_THEME_ASSET_KEY__ &&
          !/^https?:/i.test(value)
        ) {
          return "/assets/" + value.replace(/^\.\//, "").replace(/^\/+/, "").replace(/^assets\//i, "");
        }
        return bloomIvfAsset(value);
      }
      return value;
    }
    if (Array.isArray(value)) return value.map(walk);
    if (value && typeof value === "object") {
      const out: Record<string, unknown> = {};
      for (const [key, next] of Object.entries(value as Record<string, unknown>)) out[key] = walk(next);
      return out;
    }
    return value;
  };
  return walk(data) as T;
}
