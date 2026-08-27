import { ALL_LANGS, SITE_URL, pathForLangSeo, hrefLangFor } from "@/lib/seo";

export async function GET() {
  const currentDate = new Date().toISOString().split("T")[0];

  const urls = ALL_LANGS.map((lang) => {
    const loc = `${SITE_URL}${pathForLangSeo(lang)}`;
    const alternates = ALL_LANGS.map(
      (l) =>
        `    <xhtml:link rel="alternate" hreflang="${hrefLangFor(l)}" href="${SITE_URL}${pathForLangSeo(l)}"/>`,
    ).join("\n");
    return [
      `  <url>`,
      `    <loc>${loc}</loc>`,
      `    <lastmod>${currentDate}</lastmod>`,
      alternates,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/"/>`,
      `    <changefreq>weekly</changefreq>`,
      `    <priority>${lang === "pt" ? "1.0" : "0.9"}</priority>`,
      `  </url>`,
    ].join("\n");
  }).join("\n");

  const xml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
    urls,
    `</urlset>`,
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
