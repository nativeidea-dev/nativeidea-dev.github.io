import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const REGISTRY_URL = "https://raw.githubusercontent.com/nativeidea-dev/nativeidea-plugins/main/index.json";
const OFFICIAL_SVG_PREFIX = "https://raw.githubusercontent.com/nativeidea-dev/nativeidea-official-plugins/main/plugins/";
const LIVE_FILE = path.resolve("src/data/plugins-live.json");
const FALLBACK_FILE = path.resolve("src/data/plugins-fallback.json");
const ICONS_OUT_DIR = path.resolve("public/assets/plugins");
const ICONS_FALLBACK_DIR = path.resolve("src/data/plugin-icons-fallback");
const LOCAL_ICON_RE = /^\/assets\/plugins\/[a-z0-9._-]+\.png$/i;

const args = new Set(process.argv.slice(2));
const STRICT = args.has("--strict");
const UPDATE_FALLBACK = args.has("--update-fallback");
const ENSURE_ONLY = args.has("--ensure-icons");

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
  const cleaned = String(id || "")
    .toLowerCase()
    .trim();
  if (!cleaned || cleaned.includes("..") || !/^[a-z0-9][a-z0-9._-]*[a-z0-9]$/.test(cleaned)) {
    throw new Error(`Invalid plugin ID for icon filename: ${JSON.stringify(id)}`);
  }
  return cleaned;
}

function isSafeOfficialSvg(text) {
  if (!text || text.length > 131072) return false;
  if (!/<svg\b/i.test(text)) return false;
  if (/<!DOCTYPE\b/i.test(text)) return false;
  if (/<!ENTITY\b/i.test(text)) return false;
  if (/<\?/.test(text)) return false;
  if (/<script\b/i.test(text)) return false;
  if (/<foreignObject\b/i.test(text)) return false;
  if (/\bon[a-z]+\s*=/i.test(text)) return false;
  if (/javascript\s*:/i.test(text)) return false;
  // Reject external href / xlink:href and external url(...) references (only internal #id allowed)
  if (/(?:xlink:)?href\s*=\s*["']\s*(?!#)/i.test(text)) return false;
  if (/url\(\s*["']?\s*(?!#)/i.test(text)) return false;
  return true;
}

function isValidPngMagic(buf) {
  if (!buf || buf.length < 8) return false;
  const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  for (let i = 0; i < sig.length; i++) {
    if (buf[i] !== sig[i]) return false;
  }
  return true;
}

function isValidWebpMagic(buf) {
  if (!buf || buf.length < 12) return false;
  return (
    buf.toString("ascii", 0, 4) === "RIFF" &&
    buf.toString("ascii", 8, 12) === "WEBP"
  );
}

function validateLocalIconPath(p) {
  if (typeof p !== "string" || p.includes("..") || !LOCAL_ICON_RE.test(p)) {
    throw new Error(`Invalid local icon path: ${p}`);
  }
  return p;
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
  const seenBaseNames = new Set();
  for (const p of data.plugins) {
    if (!p.id || !p.name) throw new Error("Plugin entry missing id or name");
    const baseName = sanitizeId(p.id);
    if (seenBaseNames.has(baseName)) {
      throw new Error(`Plugin icon baseName collision detected: ${baseName}`);
    }
    seenBaseNames.add(baseName);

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

async function rasterizeToPng128(inputBuffer, isSvg = false) {
  const img = isSvg ? sharp(inputBuffer, { density: 288 }) : sharp(inputBuffer);
  return img
    .resize(128, 128, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png({ compressionLevel: 9 })
    .toBuffer();
}

function cleanIconsDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
  for (const entry of fs.readdirSync(dir)) {
    if (entry.toLowerCase().endsWith(".svg")) {
      fs.unlinkSync(path.join(dir, entry));
    }
  }
}

function hydrateIconsFromFallback() {
  cleanIconsDir(ICONS_OUT_DIR);
  if (!fs.existsSync(ICONS_FALLBACK_DIR)) return;
  for (const entry of fs.readdirSync(ICONS_FALLBACK_DIR)) {
    if (entry.toLowerCase().endsWith(".png")) {
      fs.copyFileSync(path.join(ICONS_FALLBACK_DIR, entry), path.join(ICONS_OUT_DIR, entry));
    }
  }
}

async function mirrorIconAsPng(plugin, publishers) {
  if (!plugin.icon_url) return null;
  const baseName = sanitizeId(plugin.id);
  const outFilename = `${baseName}.png`;
  const outPath = path.join(ICONS_OUT_DIR, outFilename);
  const localUrl = validateLocalIconPath(`/assets/plugins/${outFilename}`);

  const isOfficial = Boolean(publishers?.[plugin.publisher]?.official === true);
  const allowOfficialSvg =
    isOfficial &&
    plugin.icon_url.startsWith(OFFICIAL_SVG_PREFIX) &&
    /\/icon\.png$/i.test(plugin.icon_url);

  // 1. Official-only crisp sibling icon.svg -> rasterized to 128x128 transparent PNG via sharp
  if (allowOfficialSvg) {
    const svgUrl = assertHttpsUrl(plugin.icon_url.replace(/\/icon\.png$/i, "/icon.svg"), `${plugin.id}.official_svg`);
    try {
      const res = await fetch(svgUrl, {
        headers: { "User-Agent": "nativeidea-website-builder" },
        signal: AbortSignal.timeout(10000),
      });
      if (res.ok) {
        const svgText = await res.text();
        if (isSafeOfficialSvg(svgText)) {
          const pngBuf = await rasterizeToPng128(Buffer.from(svgText, "utf8"), true);
          fs.writeFileSync(outPath, pngBuf);
          return localUrl;
        }
        console.warn(`[fetch:plugins] Rejected unsafe official SVG for ${plugin.id}`);
      }
    } catch {
      // Fall through to raster PNG/WebP fetch
    }
  }

  // 2. Standard raster icon path (strictly image/png or image/webp + magic bytes + sharp re-encode)
  try {
    const safeUrl = assertHttpsUrl(plugin.icon_url, `${plugin.id}.icon_url`);
    if (/\.svg(?:$|\?)/i.test(safeUrl)) {
      console.warn(`[fetch:plugins] Blocked SVG icon URL for plugin ${plugin.id}: ${safeUrl}`);
      return null;
    }
    const res = await fetch(safeUrl, {
      headers: { "User-Agent": "nativeidea-website-builder" },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return null;

    const ct = (res.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
    if (ct !== "image/png" && ct !== "image/webp") {
      console.warn(`[fetch:plugins] Rejected disallowed Content-Type "${ct}" for ${plugin.id}`);
      return null;
    }

    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length === 0 || buf.length > 524288) return null;

    const magicOk = (ct === "image/png" && isValidPngMagic(buf)) || (ct === "image/webp" && isValidWebpMagic(buf));
    if (!magicOk) {
      console.warn(`[fetch:plugins] Rejected invalid magic bytes for ${plugin.id} (${ct})`);
      return null;
    }

    const pngBuf = await rasterizeToPng128(buf, false);
    fs.writeFileSync(outPath, pngBuf);
    return localUrl;
  } catch {
    return null;
  }
}

async function main() {
  if (ENSURE_ONLY) {
    // Hydrate gitignored public/assets/plugins/ from committed fallback if empty
    const hasPngs =
      fs.existsSync(ICONS_OUT_DIR) &&
      fs.readdirSync(ICONS_OUT_DIR).some((f) => f.toLowerCase().endsWith(".png"));
    if (!hasPngs) {
      hydrateIconsFromFallback();
    }
    return;
  }

  cleanIconsDir(ICONS_OUT_DIR);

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
      const baseName = sanitizeId(plugin.id);
      const localIcon = await mirrorIconAsPng(plugin, data.publishers);
      if (localIcon) {
        plugin.local_icon_url = localIcon;
      } else {
        // Fallback to tracked PNG if live icon download failed
        const fallbackPng = path.join(ICONS_FALLBACK_DIR, `${baseName}.png`);
        if (fs.existsSync(fallbackPng)) {
          fs.copyFileSync(fallbackPng, path.join(ICONS_OUT_DIR, `${baseName}.png`));
          plugin.local_icon_url = validateLocalIconPath(`/assets/plugins/${baseName}.png`);
        }
      }
    }

    const enriched = {
      ...data,
      fetched_at: new Date().toISOString(),
    };
    fs.writeFileSync(LIVE_FILE, JSON.stringify(enriched, null, 2) + "\n", "utf8");

    if (UPDATE_FALLBACK) {
      cleanIconsDir(ICONS_FALLBACK_DIR);
      for (const entry of fs.readdirSync(ICONS_OUT_DIR)) {
        if (entry.toLowerCase().endsWith(".png")) {
          fs.copyFileSync(path.join(ICONS_OUT_DIR, entry), path.join(ICONS_FALLBACK_DIR, entry));
        }
      }
      fs.writeFileSync(FALLBACK_FILE, JSON.stringify(data, null, 2) + "\n", "utf8");
      console.log(`[fetch:plugins] Updated committed fallback JSON and 128x128 PNG icons`);
    }

    console.log(
      `[fetch:plugins] Synced ${data.plugins.length} validated plugins & rasterized 128x128 PNG icons from nativeidea-plugins/index.json`
    );
  } catch (err) {
    if (STRICT) {
      console.error(`[fetch:plugins] STRICT mode failure:`, err);
      process.exit(1);
    }
    if (fs.existsSync(FALLBACK_FILE)) {
      const fallback = validateRegistry(JSON.parse(fs.readFileSync(FALLBACK_FILE, "utf8")));
      hydrateIconsFromFallback();
      for (const plugin of fallback.plugins) {
        const baseName = sanitizeId(plugin.id);
        if (fs.existsSync(path.join(ICONS_OUT_DIR, `${baseName}.png`))) {
          plugin.local_icon_url = validateLocalIconPath(`/assets/plugins/${baseName}.png`);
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
