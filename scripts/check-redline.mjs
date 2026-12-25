import fs from "node:fs";
import path from "node:path";

const DIRS_TO_SCAN = ["src", "public", "dist", "scripts", ".github"];
const ROOT_FILES_TO_SCAN = ["astro.config.mjs", "package.json", "tsconfig.json"];
const TEXT_EXTS = new Set([
  ".html", ".css", ".js", ".mjs", ".cjs", ".ts", ".tsx", ".astro",
  ".md", ".mdx", ".json", ".xml", ".txt", ".yml", ".yaml", ".svg",
]);

// Dynamically construct forbidden patterns so no literal secrets or forbidden names exist in source.
const FORBIDDEN_BRAND = new RegExp(["op", "en", "id", "ea"].join(""), "i");
const FORBIDDEN_CSS_PREFIX = new RegExp("\\b" + ["o", "i", "-"].join("") + "[a-z]", "i");
const FORBIDDEN_EXT = new RegExp("\\." + ["o", "i", "plugin"].join(""), "i");
const FORBIDDEN_CDN = new RegExp(["mint", "cdn\\.com"].join(""), "i");
const FORBIDDEN_MAC_PATH = new RegExp("/" + "Users" + "/[A-Za-z0-9._-]+/");
const FORBIDDEN_LINUX_PATH = new RegExp("/" + "home" + "/[A-Za-z0-9._-]+/");
const FORBIDDEN_WIN_PATH = new RegExp("[A-Za-z]:\\\\" + "Users" + "\\\\[A-Za-z0-9._-]+\\\\", "i");
const FORBIDDEN_SECRET = new RegExp(
  [
    "gh" + "p_[A-Za-z0-9]{20,}",
    "github_" + "pat_[A-Za-z0-9_]{20,}",
    "gh" + "o_[A-Za-z0-9]{20,}",
    "sk" + "-[A-Za-z0-9_-]{24,}",
    "AK" + "IA[0-9A-Z]{16}",
    "-----BEGIN (?:RSA |EC |OPENSSH )?PRI" + "VATE KEY-----",
  ].join("|")
);

const CHECKS = [
  { name: "forbidden-brand", regex: FORBIDDEN_BRAND },
  { name: "forbidden-css-prefix", regex: FORBIDDEN_CSS_PREFIX },
  { name: "forbidden-plugin-ext", regex: FORBIDDEN_EXT },
  { name: "forbidden-external-cdn", regex: FORBIDDEN_CDN },
  { name: "machine-local-path-mac", regex: FORBIDDEN_MAC_PATH },
  { name: "machine-local-path-linux", regex: FORBIDDEN_LINUX_PATH },
  { name: "machine-local-path-win", regex: FORBIDDEN_WIN_PATH },
  { name: "secret-or-token", regex: FORBIDDEN_SECRET },
];

const violations = [];
let filesScanned = 0;

function scanFile(full) {
  if (!fs.existsSync(full) || !fs.statSync(full).isFile()) return;
  filesScanned++;
  const content = fs.readFileSync(full, "utf8");
  const lines = content.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    for (const chk of CHECKS) {
      if (chk.regex.test(lines[i])) {
        violations.push({
          file: full,
          line: i + 1,
          rule: chk.name,
          sample: lines[i].trim().slice(0, 140),
        });
      }
    }
  }
}

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git" || entry.name === "pagefind") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    const ext = path.extname(entry.name).toLowerCase();
    if (!TEXT_EXTS.has(ext) && entry.name !== "LICENSE") continue;
    scanFile(full);
  }
}

for (const rootFile of ROOT_FILES_TO_SCAN) {
  scanFile(rootFile);
}
for (const dir of DIRS_TO_SCAN) {
  walk(dir);
}

// Enforce ZERO .svg files inside plugin icon directories (same-origin SVG XSS defense)
const pluginIconDirs = [
  path.resolve("public/assets/plugins"),
  path.resolve("dist/assets/plugins"),
  path.resolve("src/data/plugin-icons-fallback"),
];
for (const dir of pluginIconDirs) {
  if (!fs.existsSync(dir)) continue;
  for (const entry of fs.readdirSync(dir)) {
    if (entry.toLowerCase().endsWith(".svg")) {
      violations.push({
        file: path.join(dir, entry),
        line: 1,
        rule: "forbidden-same-origin-plugin-svg",
        sample: `Plugin icon must be rasterized PNG, found SVG: ${entry}`,
      });
    }
  }
}

// Verify all internal links inside dist/ resolve to real built files.
const distDir = path.resolve("dist");
const brokenLinks = [];
let linksChecked = 0;

function resolveDistTarget(href) {
  const clean = href.split("#")[0].split("?")[0];
  if (!clean || clean === "/") return path.join(distDir, "index.html");
  const rel = clean.replace(/^\/+/, "");
  const direct = path.join(distDir, rel);
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct;
  const asIndex = path.join(distDir, rel, "index.html");
  if (fs.existsSync(asIndex) && fs.statSync(asIndex).isFile()) return asIndex;
  return null;
}

function checkLinks(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "pagefind") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      checkLinks(full);
      continue;
    }
    if (!entry.name.endsWith(".html")) continue;
    const html = fs.readFileSync(full, "utf8");
    const hrefRegex = /\b(?:href|src)="(\/[^"]*)"/g;
    let m;
    while ((m = hrefRegex.exec(html)) !== null) {
      const target = m[1];
      if (target.startsWith("//") || target.startsWith("/pagefind/")) continue;
      linksChecked++;
      if (!resolveDistTarget(target)) {
        brokenLinks.push({ file: path.relative(distDir, full), target });
      }
    }
  }
}

checkLinks(distDir);

// Check preserved root files & mirrored PNG plugin icons exist in dist/
const REQUIRED_DIST = [
  "index.html",
  "zh/index.html",
  "plugins/index.html",
  "zh/plugins/index.html",
  "changelog/index.html",
  "zh/changelog/index.html",
  "sitemap.xml",
  "robots.txt",
  ".nojekyll",
  "BingSiteAuth.xml",
  "googled39ccbc511d19749.html",
  "LICENSE",
  "assets/icon.svg",
  "assets/nativeidea-islands-dark.png",
  "assets/nativeidea-islands-light.png",
  "assets/og-preview.png",
  "assets/plugins/nativeidea.database.png",
  "assets/plugins/nativeidea.mybatisx.png",
  "assets/plugins/nativeidea.vim.png",
  "pagefind/pagefind.js",
];

const missingRequired = REQUIRED_DIST.filter((p) => !fs.existsSync(path.join(distDir, p)));

if (violations.length > 0 || brokenLinks.length > 0 || missingRequired.length > 0) {
  if (violations.length > 0) {
    console.error(`\n[check:redline] FAILED — ${violations.length} redline violation(s):`);
    for (const v of violations.slice(0, 30)) {
      console.error(`  - ${v.file}:${v.line} [${v.rule}] ${v.sample}`);
    }
  }
  if (brokenLinks.length > 0) {
    console.error(`\n[check:redline] FAILED — ${brokenLinks.length} broken internal link(s):`);
    for (const b of brokenLinks.slice(0, 40)) {
      console.error(`  - ${b.file} -> ${b.target}`);
    }
  }
  if (missingRequired.length > 0) {
    console.error(`\n[check:redline] FAILED — missing required dist files:`);
    for (const m of missingRequired) console.error(`  - dist/${m}`);
  }
  process.exit(1);
}

console.log(
  `[check:redline] PASSED — scanned ${filesScanned} files (0 redline/secret/path/plugin-svg violations), verified ${linksChecked} internal links (0 broken), and confirmed all ${REQUIRED_DIST.length} required root/PNG-icon/pagefind artifacts.`
);
