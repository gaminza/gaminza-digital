import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { headForLang } from "@/lib/seo";

export const Route = createFileRoute("/ru")({
  head: () => headForLang("ru"),
  component: () => (
    <main>
      <Hero />
    </main>
  ),
});