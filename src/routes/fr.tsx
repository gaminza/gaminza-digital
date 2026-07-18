import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { headForLang } from "@/lib/seo";

export const Route = createFileRoute("/fr")({
  head: () => headForLang("fr"),
  component: () => (
    <main>
      <Hero />
    </main>
  ),
});