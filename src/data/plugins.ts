import fs from "node:fs";
import path from "node:path";
import fallbackData from "./plugins-fallback.json";

export interface PluginArtifact {
  url: string;
  sha256: string;
  size: number;
}

export interface PluginVersion {
  version: string;
  min_ide_version: string;
  release_notes?: string;
  artifacts: Record<string, PluginArtifact>;
}

export interface PluginEntry {
  id: string;
  name: string;
  publisher: string;
  publisher_name: string;
  description: string;
  description_locales?: Record<string, string>;
  category: string;
  icon_url?: string;
  local_icon_url?: string;
  homepage?: string;
  repository?: string;
  featured?: boolean;
  permissions?: string[];
  contributions?: string[];
  versions: PluginVersion[];
}

export interface PublisherInfo {
  name: string;
  website?: string;
  official?: boolean;
  public_keys?: string[];
}

export interface PluginsRegistry {
  schema_version: number;
  publishers: Record<string, PublisherInfo>;
  plugins: PluginEntry[];
  fetched_at?: string;
}

function loadRegistry(): PluginsRegistry {
  const livePath = path.resolve("src/data/plugins-live.json");
  if (fs.existsSync(livePath)) {
    try {
      return JSON.parse(fs.readFileSync(livePath, "utf8")) as PluginsRegistry;
    } catch {
      // Fall through to committed fallback
    }
  }
  return fallbackData as PluginsRegistry;
}

export const REGISTRY: PluginsRegistry = loadRegistry();

export function sanitizeExternalUrl(raw?: string): string {
  if (!raw || typeof raw !== "string") return "";
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" ? parsed.toString() : "";
  } catch {
    return "";
  }
}

const LOCAL_PLUGIN_ICON_RE = /^\/assets\/plugins\/[a-z0-9._-]+\.png$/i;

export function sanitizeIconUrl(localUrl?: string, remoteUrl?: string): string {
  if (
    localUrl &&
    typeof localUrl === "string" &&
    !localUrl.includes("..") &&
    LOCAL_PLUGIN_ICON_RE.test(localUrl)
  ) {
    return localUrl;
  }
  return sanitizeExternalUrl(remoteUrl);
}

export function getLatestVersion(plugin: PluginEntry): PluginVersion {
  return plugin.versions[0];
}

export function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return "—";
  const mib = bytes / (1024 * 1024);
  if (mib >= 1) return `${mib.toFixed(1)} MiB`;
  return `${Math.round(bytes / 1024)} KiB`;
}

export function getCategoryLabel(cat: string, lang: "en" | "zh"): string {
  const map: Record<string, { en: string; zh: string }> = {
    tools: { en: "Tools", zh: "效率工具" },
    frameworks: { en: "Frameworks", zh: "框架支持" },
    languages: { en: "Languages", zh: "语言扩展" },
    themes: { en: "Themes", zh: "主题图标" },
  };
  const key = cat.toLowerCase();
  return map[key] ? map[key][lang] : cat;
}
