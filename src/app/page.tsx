import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { getMetadataForLang } from "@/lib/seo";

export const metadata: Metadata = getMetadataForLang("pt");

export default function HomePage() {
  return (
    <main>
      <Hero />
    </main>
  );
}
