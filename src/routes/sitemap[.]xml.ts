import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { ALL_LANGS, SITE_URL } from "@/lib/seo";

function pathForLang(l: string) {
  return l === "pt" ? "/" : `/${l}`;
}

function hrefLangFor(l: string) {
  return l === "pt" ? "pt-BR" : l;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls = ALL_LANGS.map((lang) => {
          const loc = `${SITE_URL}${pathForLang(lang)}`;
          const alternates = ALL_LANGS.map(
            (l) =>
              `    <xhtml:link rel="alternate" hreflang="${hrefLangFor(l)}" href="${SITE_URL}${pathForLang(l)}"/>`,
          ).join("\n");
          return [
            `  <url>`,
            `    <loc>${loc}</loc>`,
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
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});