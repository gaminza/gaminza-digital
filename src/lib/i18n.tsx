import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "pt" | "en" | "es";

export const translations = {
  pt: {
    nav: { services: "Serviços", portfolio: "Portfólio", contact: "Contato", start: "Iniciar Projeto" },
    hero: {
      badge: "Development Studio",
      title1: "Design que",
      title2: "Transforma",
      title3: "Próximo Nível.",
      cta: "Iniciar Projeto",
      portfolio: "Ver Portfólio",
      desc: "Websites, Landing Pages e Sistemas que unem estética premium com engenharia de alta performance para escalar seu negócio.",
      stat1: "Projetos Realizados",
      stat2: "Satisfação",
    },
    services: {
      kicker: "Nossa Expertise",
      title1: "Serviços focados em",
      title2: "Crescimento",
      desc: "Utilizamos as tecnologias mais modernas do mercado para garantir que seu site seja rápido, seguro e escalável.",
      landing: {
        title: "Landing Pages",
        desc: "Páginas de alta conversão otimizadas para transformar visitantes em clientes fiéis. Design focado em UX e copywriting persuasivo.",
        f: ["Alta Conversão", "Mobile First"],
      },
      ecom: {
        title: "E-commerces",
        desc: "Lojas virtuais robustas e escaláveis. Gestão de inventário, integração de pagamentos e experiência de compra fluida.",
        f: ["Pagamentos Seguros", "Dashboard Admin"],
      },
      platform: {
        title: "Web Plataformas",
        desc: "Sistemas web complexos e personalizados. Portais, SaaS e dashboards corporativos com arquitetura escalável.",
        f: ["APIs Customizadas", "Segurança Enterprise"],
      },
      sites: {
        title: "Sites",
        desc: "Sites institucionais modernos para empresas que buscam autoridade digital. Design responsivo, veloz e totalmente personalizado.",
        f: ["Design Exclusivo", "SEO Otimizado"],
      },
    },
    portfolio: { kicker: "Portfólio", title1: "Projetos que", title2: "Impactam" },
    process: {
      kicker: "Como Trabalhamos",
      title1: "O Processo",
      title2: "Gaminza",
      steps: [
        { title: "Estratégia & UX", desc: "Analisamos seu mercado e desenhamos a jornada ideal para o seu usuário." },
        { title: "Design de Elite", desc: "Criamos interfaces exclusivas com foco em estética premium e conversão." },
        { title: "Desenvolvimento", desc: "Transformamos o design em código performático, seguro e pronto para escalar seu negócio." },
      ],
    },
    contact: {
      badge: "Inicie Agora",
      title1: "Vamos construir algo",
      title2: "Épico?",
      desc: "Estamos prontos para transformar sua visão em uma plataforma digital de alta performance.",
      name: "Nome",
      email: "E-mail",
      prefer: "Como prefere receber nosso contato?",
      phone: "Telefone",
      telegram: "Telegram",
      telegramPlaceholder: "@seuusuario",
      message: "Mensagem",
      messagePlaceholder: "Conte um pouco sobre sua ideia...",
      send: "Enviar Mensagem",
      sending: "Enviando...",
      retry: "Tentar novamente",
      errorTitle: "Não foi possível enviar.",
      errorDesc: "Tente novamente ou fale pelo WhatsApp.",
      successTitle: "Mensagem enviada!",
      successDesc: "Entraremos em contato em breve. Enquanto isso, sinta-se à vontade para falar direto pelo WhatsApp.",
      sendAnother: "Enviar outra mensagem",
      notInformed: "Não informado",
    },
    footer: { rights: "Todos os direitos reservados." },
  },
  en: {
    nav: { services: "Services", portfolio: "Portfolio", contact: "Contact", start: "Start Project" },
    hero: {
      badge: "Development Studio",
      title1: "Design that",
      title2: "Transforms",
      title3: "Next Level.",
      cta: "Start Project",
      portfolio: "View Portfolio",
      desc: "Websites, Landing Pages and Systems that combine premium aesthetics with high-performance engineering to scale your business.",
      stat1: "Projects Delivered",
      stat2: "Satisfaction",
    },
    services: {
      kicker: "Our Expertise",
      title1: "Services focused on",
      title2: "Growth",
      desc: "We use the most modern technologies on the market to make sure your site is fast, secure and scalable.",
      landing: {
        title: "Landing Pages",
        desc: "High-conversion pages optimized to turn visitors into loyal customers. UX-focused design and persuasive copywriting.",
        f: ["High Conversion", "Mobile First"],
      },
      ecom: {
        title: "E-commerce",
        desc: "Robust and scalable online stores. Inventory management, payment integration and a smooth shopping experience.",
        f: ["Secure Payments", "Admin Dashboard"],
      },
      platform: {
        title: "Web Platforms",
        desc: "Complex, custom web systems. Portals, SaaS and corporate dashboards with scalable architecture.",
        f: ["Custom APIs", "Enterprise Security"],
      },
      sites: {
        title: "Websites",
        desc: "Modern institutional websites for companies seeking digital authority. Responsive, fast and fully customized design.",
        f: ["Exclusive Design", "SEO Optimized"],
      },
    },
    portfolio: { kicker: "Portfolio", title1: "Projects that", title2: "Impact" },
    process: {
      kicker: "How We Work",
      title1: "The",
      title2: "Gaminza Process",
      steps: [
        { title: "Strategy & UX", desc: "We analyze your market and design the ideal journey for your user." },
        { title: "Elite Design", desc: "We create exclusive interfaces focused on premium aesthetics and conversion." },
        { title: "Development", desc: "We turn the design into performant, secure code ready to scale your business." },
      ],
    },
    contact: {
      badge: "Start Now",
      title1: "Let's build something",
      title2: "Epic?",
      desc: "We're ready to turn your vision into a high-performance digital platform.",
      name: "Name",
      email: "Email",
      prefer: "How would you prefer to be contacted?",
      phone: "Phone",
      telegram: "Telegram",
      telegramPlaceholder: "@yourusername",
      message: "Message",
      messagePlaceholder: "Tell us a bit about your idea...",
      send: "Send Message",
      sending: "Sending...",
      retry: "Try again",
      errorTitle: "Couldn't send.",
      errorDesc: "Try again or reach us on WhatsApp.",
      successTitle: "Message sent!",
      successDesc: "We'll get back to you shortly. Meanwhile, feel free to reach us directly on WhatsApp.",
      sendAnother: "Send another message",
      notInformed: "Not provided",
    },
    footer: { rights: "All rights reserved." },
  },
  es: {
    nav: { services: "Servicios", portfolio: "Portafolio", contact: "Contacto", start: "Iniciar Proyecto" },
    hero: {
      badge: "Development Studio",
      title1: "Diseño que",
      title2: "Transforma",
      title3: "Siguiente Nivel.",
      cta: "Iniciar Proyecto",
      portfolio: "Ver Portafolio",
      desc: "Sitios web, Landing Pages y Sistemas que combinan estética premium con ingeniería de alto rendimiento para escalar tu negocio.",
      stat1: "Proyectos Realizados",
      stat2: "Satisfacción",
    },
    services: {
      kicker: "Nuestra Experiencia",
      title1: "Servicios enfocados en",
      title2: "Crecimiento",
      desc: "Usamos las tecnologías más modernas del mercado para garantizar que tu sitio sea rápido, seguro y escalable.",
      landing: {
        title: "Landing Pages",
        desc: "Páginas de alta conversión optimizadas para transformar visitantes en clientes fieles. Diseño enfocado en UX y copywriting persuasivo.",
        f: ["Alta Conversión", "Mobile First"],
      },
      ecom: {
        title: "E-commerce",
        desc: "Tiendas online robustas y escalables. Gestión de inventario, integración de pagos y experiencia de compra fluida.",
        f: ["Pagos Seguros", "Panel Admin"],
      },
      platform: {
        title: "Plataformas Web",
        desc: "Sistemas web complejos y personalizados. Portales, SaaS y dashboards corporativos con arquitectura escalable.",
        f: ["APIs Personalizadas", "Seguridad Enterprise"],
      },
      sites: {
        title: "Sitios Web",
        desc: "Sitios institucionales modernos para empresas que buscan autoridad digital. Diseño responsivo, veloz y totalmente personalizado.",
        f: ["Diseño Exclusivo", "SEO Optimizado"],
      },
    },
    portfolio: { kicker: "Portafolio", title1: "Proyectos que", title2: "Impactan" },
    process: {
      kicker: "Cómo Trabajamos",
      title1: "El Proceso",
      title2: "Gaminza",
      steps: [
        { title: "Estrategia & UX", desc: "Analizamos tu mercado y diseñamos el recorrido ideal para tu usuario." },
        { title: "Diseño de Elite", desc: "Creamos interfaces exclusivas enfocadas en estética premium y conversión." },
        { title: "Desarrollo", desc: "Convertimos el diseño en código performático, seguro y listo para escalar tu negocio." },
      ],
    },
    contact: {
      badge: "Comienza Ahora",
      title1: "¿Construimos algo",
      title2: "Épico?",
      desc: "Estamos listos para transformar tu visión en una plataforma digital de alto rendimiento.",
      name: "Nombre",
      email: "Correo",
      prefer: "¿Cómo prefieres recibir nuestro contacto?",
      phone: "Teléfono",
      telegram: "Telegram",
      telegramPlaceholder: "@tuusuario",
      message: "Mensaje",
      messagePlaceholder: "Cuéntanos un poco sobre tu idea...",
      send: "Enviar Mensaje",
      sending: "Enviando...",
      retry: "Intentar de nuevo",
      errorTitle: "No se pudo enviar.",
      errorDesc: "Intenta de nuevo o escríbenos por WhatsApp.",
      successTitle: "¡Mensaje enviado!",
      successDesc: "Nos pondremos en contacto contigo pronto. Mientras tanto, no dudes en escribirnos por WhatsApp.",
      sendAnother: "Enviar otro mensaje",
      notInformed: "No informado",
    },
    footer: { rights: "Todos los derechos reservados." },
  },
};

type Dict = typeof translations.pt;
type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict };
const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("pt");
  useEffect(() => {
    const saved = typeof window !== "undefined" ? (localStorage.getItem("lang") as Lang | null) : null;
    if (saved === "pt" || saved === "en" || saved === "es") setLangState(saved);
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("lang", l);
    if (typeof document !== "undefined")
      document.documentElement.lang = l === "pt" ? "pt-BR" : l === "es" ? "es" : "en";
  };
  return (
    <I18nContext.Provider value={{ lang, setLang, t: translations[lang] as Dict }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}