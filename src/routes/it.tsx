import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { headForLang } from "@/lib/seo";

export const Route = createFileRoute("/it")({
  head: () => headForLang("it"),
  component: () => (
    <main>
      <Hero />
    </main>
  ),
});