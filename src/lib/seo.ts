import type { Lang } from "@/lib/i18n";
import logoAsset from "@/assets/gaminza-logo.png.asset.json";

export const SITE_URL = "https://gaminza-digital.lovable.app";
export const OG_IMAGE_URL = `${SITE_URL}${logoAsset.url}`;

export const ALL_LANGS: Lang[] = ["pt", "en", "es", "ar", "de", "ru", "fr", "it"];

const META: Record<Lang, { title: string; description: string; ogLocale: string }> = {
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

function pathForLangSeo(l: Lang): string {
  return l === "pt" ? "/" : `/${l}`;
}

function hrefLangFor(l: Lang): string {
  return l === "pt" ? "pt-BR" : l;
}

export function headForLang(lang: Lang) {
  const m = META[lang];
  const url = `${SITE_URL}${pathForLangSeo(lang)}`;
  return {
    meta: [
      { title: m.title },
      { name: "description", content: m.description },
      { property: "og:title", content: m.title },
      { property: "og:description", content: m.description },
      { property: "og:url", content: url },
      { property: "og:locale", content: m.ogLocale },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Gaminza" },
      { property: "og:image", content: OG_IMAGE_URL },
      { property: "og:image:alt", content: "Gaminza" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: m.title },
      { name: "twitter:description", content: m.description },
      { name: "twitter:image", content: OG_IMAGE_URL },
    ],
    links: [
      { rel: "canonical", href: url },
      ...ALL_LANGS.map((l) => ({
        rel: "alternate",
        hrefLang: hrefLangFor(l),
        href: `${SITE_URL}${pathForLangSeo(l)}`,
      })),
      { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}/` },
    ],
  };
}