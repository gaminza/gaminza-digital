import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { headForLang } from "@/lib/seo";

export const Route = createFileRoute("/ar")({
  head: () => headForLang("ar"),
  component: () => (
    <main>
      <Hero />
    </main>
  ),
});