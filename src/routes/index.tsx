import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { headForLang } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => headForLang("pt"),
  component: Index,
});

function Index() {
  return (
    <main>
      <Hero />
    </main>
  );
}
