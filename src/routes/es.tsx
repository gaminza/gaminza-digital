import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { headForLang } from "@/lib/seo";

export const Route = createFileRoute("/es")({
  head: () => headForLang("es"),
  component: () => (
    <main>
      <Hero />
    </main>
  ),
});