import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { RELEASE } from "../data/release";

export const GET: APIRoute = async () => {
  const entries = await getCollection("docs");
  const basePaths = new Set<string>(["/", "/plugins/", "/changelog/"]);
  for (const entry of entries) {
    if (entry.id.startsWith("en/")) {
      const slug = entry.id.replace(/^en\//, "").replace(/\/index$/, "");
      basePaths.add(`/${slug}/`);
    }
  }

  const lastmod = RELEASE.date;
  const urls: string[] = [];
  for (const p of Array.from(basePaths).sort()) {
    const enUrl = `${RELEASE.siteUrl}${p}`;
    const zhUrl = p === "/" ? `${RELEASE.siteUrl}/zh/` : `${RELEASE.siteUrl}/zh${p}`;
    const prio = p === "/" ? "1.0" : p === "/plugins/" || p === "/guide/install/" ? "0.9" : "0.7";
    urls.push(
      `  <url>
    <loc>${enUrl}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}"/>
    <xhtml:link rel="alternate" hreflang="zh-Hans" href="${zhUrl}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}"/>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${prio}</priority>
  </url>
  <url>
    <loc>${zhUrl}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}"/>
    <xhtml:link rel="alternate" hreflang="zh-Hans" href="${zhUrl}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}"/>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${p === "/" ? "0.9" : prio}</priority>
  </url>`
    );
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
