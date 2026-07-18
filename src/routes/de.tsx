import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { headForLang } from "@/lib/seo";

export const Route = createFileRoute("/de")({
  head: () => headForLang("de"),
  component: () => (
    <main>
      <Hero />
    </main>
  ),
});