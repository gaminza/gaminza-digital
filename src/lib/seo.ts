import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n";

export const SITE_URL = "https://gaminza.com";
export const OG_IMAGE_URL = `${SITE_URL}/media/gaminza-logo.png`;

export const ALL_LANGS: Lang[] = ["pt", "en", "es", "ar", "de", "ru", "fr", "it"];

export const META: Record<
  Lang,
  {
    title: string;
    description: string;
    keywords: string[];
    ogLocale: string;
    langName: string;
  }
> = {
  pt: {
    title: "Gaminza | Desenvolvimento de Sites e Landing Pages de Elite",
    description:
      "Agência Gaminza — Criamos Websites, Landing Pages, E-commerces e Web Plataformas de alta performance com design premium e foco em conversão.",
    keywords: [
      "desenvolvimento de sites",
      "criação de landing pages",
      "agência web",
      "e-commerce de alta conversão",
      "plataformas web",
      "design premium",
      "Gaminza",
      "web design de elite",
    ],
    ogLocale: "pt_BR",
    langName: "Português",
  },
  en: {
    title: "Gaminza | Elite Website & Landing Page Development",
    description:
      "Gaminza Agency — We craft high-performance Websites, Landing Pages, E-commerce and Web Platforms with premium design focused on conversion.",
    keywords: [
      "website development",
      "landing page creation",
      "web agency",
      "high conversion ecommerce",
      "web platforms",
      "premium web design",
      "Gaminza",
      "elite software development",
    ],
    ogLocale: "en_US",
    langName: "English",
  },
  es: {
    title: "Gaminza | Desarrollo Elite de Sitios Web y Landing Pages",
    description:
      "Agencia Gaminza — Creamos Sitios Web, Landing Pages, E-commerce y Plataformas Web de alto rendimiento con diseño premium enfocado en la conversión.",
    keywords: [
      "desarrollo de sitios web",
      "creación de landing pages",
      "agencia web",
      "comercio electrónico alta conversión",
      "plataformas web",
      "diseño web premium",
      "Gaminza",
    ],
    ogLocale: "es_ES",
    langName: "Español",
  },
  ar: {
    title: "Gaminza | تطوير مواقع وصفحات هبوط بمستوى النخبة",
    description:
      "وكالة Gaminza — نُصمّم مواقع وصفحات هبوط ومتاجر إلكترونية ومنصات ويب عالية الأداء بتصميم فاخر يركّز على التحويل.",
    keywords: [
      "تطوير مواقع",
      "صفحات هبوط",
      "تصميم مواقع فاخرة",
      "متاجر إلكترونية",
      "وكالة تصميم ويب",
      "Gaminza",
    ],
    ogLocale: "ar_AR",
    langName: "العربية",
  },
  de: {
    title: "Gaminza | Elite Website- und Landingpage-Entwicklung",
    description:
      "Gaminza Agency — Wir entwickeln performante Websites, Landing Pages, E-Commerce und Web-Plattformen mit Premium-Design und Fokus auf Conversion.",
    keywords: [
      "Website-Entwicklung",
      "Landingpage Erstellung",
      "Webagentur",
      "E-Commerce Agentur",
      "Premium Webdesign",
      "Gaminza",
    ],
    ogLocale: "de_DE",
    langName: "Deutsch",
  },
  ru: {
    title: "Gaminza | Элитная разработка сайтов и лендингов",
    description:
      "Агентство Gaminza — Создаём высокопроизводительные сайты, лендинги, интернет-магазины и веб-платформы с премиальным дизайном и фокусом на конверсию.",
    keywords: [
      "разработка сайтов",
      "создание лендингов",
      "веб-агентство",
      "интернет магазины",
      "премиум веб дизайн",
      "Gaminza",
    ],
    ogLocale: "ru_RU",
    langName: "Русский",
  },
  fr: {
    title: "Gaminza | Développement Élite de Sites Web et Landing Pages",
    description:
      "Agence Gaminza — Nous concevons des sites web, landing pages, e-commerces et plateformes web haute performance au design premium axé sur la conversion.",
    keywords: [
      "développement de sites web",
      "création de landing pages",
      "agence web",
      "e-commerce haute conversion",
      "design web premium",
      "Gaminza",
    ],
    ogLocale: "fr_FR",
    langName: "Français",
  },
  it: {
    title: "Gaminza | Sviluppo Elite di Siti Web e Landing Page",
    description:
      "Agenzia Gaminza — Realizziamo siti web, landing page, e-commerce e piattaforme web ad alte prestazioni con design premium orientato alla conversione.",
    keywords: [
      "sviluppo siti web",
      "creazione landing page",
      "agenzia web",
      "e-commerce alta conversione",
      "design web premium",
      "Gaminza",
    ],
    ogLocale: "it_IT",
    langName: "Italiano",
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
    keywords: m.keywords,
    authors: [{ name: "Gaminza", url: SITE_URL }],
    creator: "Gaminza",
    publisher: "Gaminza",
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
          alt: "Gaminza — Elite Web Development Studio",
          width: 1200,
          height: 630,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.description,
      images: [OG_IMAGE_URL],
      site: "@gaminzadigital",
      creator: "@gaminzadigital",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    category: "technology",
    icons: {
      icon: [{ url: "/favicon.ico" }, { url: "/favicon.png", type: "image/png" }],
      apple: [{ url: "/apple-touch-icon.png" }],
    },
  };
}

export function getJsonLdForLang(lang: Lang) {
  const m = META[lang] || META.pt;
  const currentUrl = `${SITE_URL}${pathForLangSeo(lang)}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Gaminza",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}/#logo`,
          url: OG_IMAGE_URL,
          contentUrl: OG_IMAGE_URL,
          caption: "Gaminza",
        },
        image: OG_IMAGE_URL,
        sameAs: [
          "https://www.instagram.com/gaminzadigital",
          "https://t.me/gaminzadigital",
          "https://wa.me/5538991387495",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+55-38-99138-7495",
          contactType: "sales",
          availableLanguage: [
            "Portuguese",
            "English",
            "Spanish",
            "Arabic",
            "German",
            "Russian",
            "French",
            "Italian",
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Gaminza",
        description: m.description,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: hrefLangFor(lang),
      },
      {
        "@type": "WebPage",
        "@id": `${currentUrl}#webpage`,
        url: currentUrl,
        name: m.title,
        description: m.description,
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: hrefLangFor(lang),
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: "Gaminza",
        url: SITE_URL,
        image: OG_IMAGE_URL,
        priceRange: "$$$$",
        description: m.description,
        telephone: "+55-38-99138-7495",
      },
    ],
  };
}
