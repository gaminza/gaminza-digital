import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n";

export const SITE_URL = "https://gaminza.com";
export const OG_IMAGE_URL = `${SITE_URL}/media/gaminza-logo.png`;

export const ALL_LANGS: Lang[] = ["pt", "en", "es", "ar", "de", "ru", "fr", "it"];

export const META: Record<Lang, { title: string; description: string; ogLocale: string }> = {
  pt: {
    title: "Gaminza | Desenvolvimento de Sites e Landing Pages de Elite",
    description:
      "Agência Gaminza — Criamos Websites, Landing Pages, E-commerces e Web Plataformas de alta performance com design premium e foco em conversão.",
    ogLocale: "pt_BR",
  },
  en: {
    title: "Gaminza | Elite Website & Landing Page Development",
    description:
      "Gaminza Agency — We craft high-performance Websites, Landing Pages, E-commerce and Web Platforms with premium design focused on conversion.",
    ogLocale: "en_US",
  },
  es: {
    title: "Gaminza | Desarrollo Elite de Sitios Web y Landing Pages",
    description:
      "Agencia Gaminza — Creamos Sitios Web, Landing Pages, E-commerce y Plataformas Web de alto rendimiento con diseño premium enfocado en la conversión.",
    ogLocale: "es_ES",
  },
  ar: {
    title: "Gaminza | تطوير مواقع وصفحات هبوط بمستوى النخبة",
    description:
      "وكالة Gaminza — نُصمّم مواقع وصفحات هبوط ومتاجر إلكترونية ومنصات ويب عالية الأداء بتصميم فاخر يركّز على التحويل.",
    ogLocale: "ar_AR",
  },
  de: {
    title: "Gaminza | Elite Website- und Landingpage-Entwicklung",
    description:
      "Gaminza Agency — Wir entwickeln performante Websites, Landing Pages, E-Commerce und Web-Plattformen mit Premium-Design und Fokus auf Conversion.",
    ogLocale: "de_DE",
  },
  ru: {
    title: "Gaminza | Элитная разработка сайтов и лендингов",
    description:
      "Агентство Gaminza — Создаём высокопроизводительные сайты, лендинги, интернет-магазины и веб-платформы с премиальным дизайном и фокусом на конверсию.",
    ogLocale: "ru_RU",
  },
  fr: {
    title: "Gaminza | Développement Élite de Sites Web et Landing Pages",
    description:
      "Agence Gaminza — Nous concevons des sites web, landing pages, e-commerces et plateformes web haute performance au design premium axé sur la conversion.",
    ogLocale: "fr_FR",
  },
  it: {
    title: "Gaminza | Sviluppo Elite di Siti Web e Landing Page",
    description:
      "Agenzia Gaminza — Realizziamo siti web, landing page, e-commerce e piattaforme web ad alte prestazioni con design premium orientato alla conversione.",
    ogLocale: "it_IT",
  },
};

export function pathForLangSeo(l: Lang): string {
  return l === "pt" ? "/" : `/${l}`;
}

export function hrefLangFor(l: Lang): string {
  return l === "pt" ? "pt-BR" : l;
}

export function getMetadataForLang(lang: Lang): Metadata {
  const m = META[lang] || META.pt;
  const url = `${SITE_URL}${pathForLangSeo(lang)}`;

  const alternateLanguages: Record<string, string> = {};
  for (const l of ALL_LANGS) {
    alternateLanguages[hrefLangFor(l)] = `${SITE_URL}${pathForLangSeo(l)}`;
  }
  alternateLanguages["x-default"] = `${SITE_URL}/`;

  return {
    title: m.title,
    description: m.description,
    authors: [{ name: "Gaminza" }],
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: url,
      languages: alternateLanguages,
    },
    openGraph: {
      title: m.title,
      description: m.description,
      url,
      locale: m.ogLocale,
      type: "website",
      siteName: "Gaminza",
      images: [
        {
          url: OG_IMAGE_URL,
          alt: "Gaminza",
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.description,
      images: [OG_IMAGE_URL],
      site: "@gaminzadigital",
    },
    icons: {
      icon: "/favicon.ico",
    },
  };
}
