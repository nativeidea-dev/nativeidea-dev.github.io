import fs from "node:fs";
import path from "node:path";

const REGISTRY_URL = "https://raw.githubusercontent.com/nativeidea-dev/nativeidea-plugins/main/index.json";
const LIVE_FILE = path.resolve("src/data/plugins-live.json");
const FALLBACK_FILE = path.resolve("src/data/plugins-fallback.json");
const ICONS_DIR = path.resolve("public/assets/plugins");

const args = new Set(process.argv.slice(2));
const STRICT = args.has("--strict");
const UPDATE_FALLBACK = args.has("--update-fallback");

function assertHttpsUrl(raw, field) {
  if (typeof raw !== "string" || !raw.trim()) return "";
  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error(`Invalid URL in ${field}: ${raw}`);
  }
  if (parsed.protocol !== "https:") {
    throw new Error(`Non-HTTPS URL rejected in ${field}: ${raw}`);
  }
  return parsed.toString();
}

function sanitizeId(id) {
  return String(id || "plugin")
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "") || "plugin";
}

function isSafeSvg(text) {
  if (!text || text.length > 131072) return false;
  if (!/<svg\b/i.test(text)) return false;
  if (/<script\b/i.test(text)) return false;
  if (/<foreignObject\b/i.test(text)) return false;
  if (/\bon[a-z]+\s*=/i.test(text)) return false;
  if (/javascript\s*:/i.test(text)) return false;
  return true;
}

function validateRegistry(data) {
  if (!data || typeof data !== "object" || !Array.isArray(data.plugins) || data.plugins.length === 0) {
    throw new Error("Invalid registry payload: expected non-empty plugins array");
  }
  if (data.publishers && typeof data.publishers === "object") {
    for (const [pubKey, pub] of Object.entries(data.publishers)) {
      if (pub && pub.website) assertHttpsUrl(pub.website, `publishers.${pubKey}.website`);
    }
  }
  for (const p of data.plugins) {
    if (!p.id || !p.name) throw new Error("Plugin entry missing id or name");
    if (p.homepage) p.homepage = assertHttpsUrl(p.homepage, `${p.id}.homepage`);
    if (p.repository) p.repository = assertHttpsUrl(p.repository, `${p.id}.repository`);
    if (p.icon_url) p.icon_url = assertHttpsUrl(p.icon_url, `${p.id}.icon_url`);
    if (!Array.isArray(p.versions) || p.versions.length === 0) {
      throw new Error(`Plugin ${p.id} has no versions`);
    }
    for (const v of p.versions) {
      if (v.artifacts && typeof v.artifacts === "object") {
        for (const [target, art] of Object.entries(v.artifacts)) {
          if (art && art.url) {
            art.url = assertHttpsUrl(art.url, `${p.id}@${v.version}.artifacts.${target}.url`);
          }
        }
      }
    }
  }
  return data;
}

async function mirrorIcon(plugin) {
  if (!plugin.icon_url) return null;
  const baseName = sanitizeId(plugin.id);
  fs.mkdirSync(ICONS_DIR, { recursive: true });

  // Prefer sibling transparent vector icon.svg when upstream icon_url points to icon.png
  const candidates = [];
  if (/\/icon\.png$/i.test(plugin.icon_url)) {
    candidates.push({ url: plugin.icon_url.replace(/\/icon\.png$/i, "/icon.svg"), ext: "svg" });
  }
  const origExt = plugin.icon_url.toLowerCase().endsWith(".svg")
    ? "svg"
    : plugin.icon_url.toLowerCase().endsWith(".webp")
      ? "webp"
      : "png";
  candidates.push({ url: plugin.icon_url, ext: origExt });

  for (const cand of candidates) {
    try {
      const safeUrl = assertHttpsUrl(cand.url, `${plugin.id}.icon_mirror`);
      const res = await fetch(safeUrl, {
        headers: { "User-Agent": "nativeidea-website-builder" },
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) continue;

      if (cand.ext === "svg") {
        const svgText = await res.text();
        if (!isSafeSvg(svgText)) {
          console.warn(`[fetch:plugins] Rejected unsafe SVG for ${plugin.id} from ${safeUrl}`);
          continue;
        }
        const outName = `${baseName}.svg`;
        fs.writeFileSync(path.join(ICONS_DIR, outName), svgText, "utf8");
        return `/assets/plugins/${outName}`;
      } else {
        const buf = Buffer.from(await res.arrayBuffer());
        if (buf.length === 0 || buf.length > 524288) continue;
        const outName = `${baseName}.${cand.ext}`;
        fs.writeFileSync(path.join(ICONS_DIR, outName), buf);
        return `/assets/plugins/${outName}`;
      }
    } catch {
      // Try next candidate
    }
  }
  return null;
}

async function main() {
  try {
    const res = await fetch(REGISTRY_URL, {
      headers: { Accept: "application/json", "User-Agent": "nativeidea-website-builder" },
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}`);
    }
    const raw = await res.json();
    const data = validateRegistry(raw);

    for (const plugin of data.plugins) {
      const localIcon = await mirrorIcon(plugin);
      if (localIcon) {
        plugin.local_icon_url = localIcon;
      } else {
        // Fallback to any already-committed local icon
        const base = sanitizeId(plugin.id);
        for (const ext of ["svg", "png", "webp"]) {
          if (fs.existsSync(path.join(ICONS_DIR, `${base}.${ext}`))) {
            plugin.local_icon_url = `/assets/plugins/${base}.${ext}`;
            break;
          }
        }
      }
    }

    const enriched = {
      ...data,
      fetched_at: new Date().toISOString(),
    };
    fs.writeFileSync(LIVE_FILE, JSON.stringify(enriched, null, 2) + "\n", "utf8");
    if (UPDATE_FALLBACK) {
      fs.writeFileSync(FALLBACK_FILE, JSON.stringify(data, null, 2) + "\n", "utf8");
      console.log(`[fetch:plugins] Updated committed fallback ${FALLBACK_FILE}`);
    }
    console.log(
      `[fetch:plugins] Synced ${data.plugins.length} validated plugins & mirrored icons from nativeidea-plugins/index.json`
    );
  } catch (err) {
    if (STRICT) {
      console.error(`[fetch:plugins] STRICT mode failure:`, err);
      process.exit(1);
    }
    if (fs.existsSync(FALLBACK_FILE)) {
      const fallback = validateRegistry(JSON.parse(fs.readFileSync(FALLBACK_FILE, "utf8")));
      for (const plugin of fallback.plugins) {
        if (!plugin.local_icon_url) {
          const base = sanitizeId(plugin.id);
          for (const ext of ["svg", "png", "webp"]) {
            if (fs.existsSync(path.join(ICONS_DIR, `${base}.${ext}`))) {
              plugin.local_icon_url = `/assets/plugins/${base}.${ext}`;
              break;
            }
          }
        }
      }
      fs.writeFileSync(
        LIVE_FILE,
        JSON.stringify({ ...fallback, fetched_at: new Date().toISOString(), fallback: true }, null, 2) + "\n",
        "utf8"
      );
      console.warn(
        `[fetch:plugins] Live fetch failed (${err.message}); using committed fallback (${fallback.plugins.length} plugins).`
      );
    } else {
      console.error(`[fetch:plugins] Failed and no fallback exists:`, err);
      process.exit(1);
    }
  }
}

main();
