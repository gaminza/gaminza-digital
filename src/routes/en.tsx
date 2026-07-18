import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { headForLang } from "@/lib/seo";

export const Route = createFileRoute("/en")({
  head: () => headForLang("en"),
  component: () => (
    <main>
      <Hero />
    </main>
  ),
});