import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { getMetadataForLang, getJsonLdForLang } from "@/lib/seo";

export const metadata: Metadata = getMetadataForLang("pt");

export default function HomePage() {
  const jsonLd = getJsonLdForLang("pt");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <Hero />
      </main>
    </>
  );
}
