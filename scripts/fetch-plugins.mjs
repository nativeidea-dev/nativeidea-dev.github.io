import fs from "node:fs";
import path from "node:path";

const REGISTRY_URL = "https://raw.githubusercontent.com/nativeidea-dev/nativeidea-plugins/main/index.json";
const OUT_FILE = path.resolve("src/data/plugins-cache.json");
const FALLBACK_FILE = path.resolve("src/data/plugins-fallback.json");

async function main() {
  try {
    const res = await fetch(REGISTRY_URL, {
      headers: { Accept: "application/json", "User-Agent": "nativeidea-website-builder" },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}`);
    }
    const data = await res.json();
    if (!data || !Array.isArray(data.plugins)) {
      throw new Error("Invalid registry payload: missing plugins array");
    }
    const enriched = {
      ...data,
      fetched_at: new Date().toISOString(),
    };
    fs.writeFileSync(OUT_FILE, JSON.stringify(enriched, null, 2) + "\n", "utf8");
    // Keep fallback synchronized when live fetch succeeds
    fs.writeFileSync(FALLBACK_FILE, JSON.stringify(data, null, 2) + "\n", "utf8");
    console.log(`[fetch:plugins] Synced ${data.plugins.length} plugins from nativeidea-plugins/index.json`);
  } catch (err) {
    if (fs.existsSync(FALLBACK_FILE)) {
      const fallback = JSON.parse(fs.readFileSync(FALLBACK_FILE, "utf8"));
      fs.writeFileSync(
        OUT_FILE,
        JSON.stringify({ ...fallback, fetched_at: new Date().toISOString(), fallback: true }, null, 2) + "\n",
        "utf8"
      );
      console.warn(`[fetch:plugins] Live fetch failed (${err.message}); using committed fallback (${fallback.plugins?.length ?? 0} plugins).`);
    } else {
      console.error(`[fetch:plugins] Failed and no fallback exists:`, err);
      process.exit(1);
    }
  }
}

main();
