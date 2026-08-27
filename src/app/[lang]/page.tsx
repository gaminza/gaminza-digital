import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/Hero";
import { getMetadataForLang, getJsonLdForLang } from "@/lib/seo";
import type { Lang } from "@/lib/i18n";

const supportedLangRoutes: Lang[] = ["en", "es", "ar", "de", "ru", "fr", "it"];

export function generateStaticParams() {
  return supportedLangRoutes.map((lang) => ({ lang }));
}

type Props = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!supportedLangRoutes.includes(lang as Lang)) {
    return {};
  }
  return getMetadataForLang(lang as Lang);
}

export default async function LangPage({ params }: Props) {
  const { lang } = await params;
  if (!supportedLangRoutes.includes(lang as Lang)) {
    notFound();
  }

  const jsonLd = getJsonLdForLang(lang as Lang);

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
