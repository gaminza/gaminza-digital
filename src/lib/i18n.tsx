"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useTransition,
  type ReactNode,
} from "react";
import { useRouter, usePathname } from "next/navigation";

export type Lang = "pt" | "en" | "es" | "ar" | "de" | "ru" | "fr" | "it";

export const translations = {
  pt: {
    nav: {
      services: "Serviços",
      portfolio: "Portfólio",
      contact: "Contato",
      start: "Iniciar Projeto",
    },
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
        {
          title: "Estratégia & UX",
          desc: "Analisamos seu mercado e desenhamos a jornada ideal para o seu usuário.",
        },
        {
          title: "Design de Elite",
          desc: "Criamos interfaces exclusivas com foco em estética premium e conversão.",
        },
        {
          title: "Desenvolvimento",
          desc: "Transformamos o design em código performático, seguro e pronto para escalar seu negócio.",
        },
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
      successDesc:
        "Entraremos em contato em breve. Enquanto isso, sinta-se à vontade para falar direto pelo WhatsApp.",
      sendAnother: "Enviar outra mensagem",
      notInformed: "Não informado",
    },
    footer: { rights: "Todos os direitos reservados." },
    popup: {
      title: "Vamos construir algo épico?",
      subtitle: "Preencha o formulário abaixo e entraremos em contato.",
      close: "Fechar",
    },
  },
  en: {
    nav: {
      services: "Services",
      portfolio: "Portfolio",
      contact: "Contact",
      start: "Start Project",
    },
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
        {
          title: "Strategy & UX",
          desc: "We analyze your market and design the ideal journey for your user.",
        },
        {
          title: "Elite Design",
          desc: "We create exclusive interfaces focused on premium aesthetics and conversion.",
        },
        {
          title: "Development",
          desc: "We turn the design into performant, secure code ready to scale your business.",
        },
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
      successDesc:
        "We'll get back to you shortly. Meanwhile, feel free to reach us directly on WhatsApp.",
      sendAnother: "Send another message",
      notInformed: "Not provided",
    },
    footer: { rights: "All rights reserved." },
    popup: {
      title: "Let's build something epic?",
      subtitle: "Fill out the form below and we'll get in touch.",
      close: "Close",
    },
  },
  es: {
    nav: {
      services: "Servicios",
      portfolio: "Portafolio",
      contact: "Contacto",
      start: "Iniciar Proyecto",
    },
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
        {
          title: "Estrategia & UX",
          desc: "Analizamos tu mercado y diseñamos el recorrido ideal para tu usuario.",
        },
        {
          title: "Diseño de Elite",
          desc: "Creamos interfaces exclusivas enfocadas en estética premium y conversión.",
        },
        {
          title: "Desarrollo",
          desc: "Convertimos el diseño en código performático, seguro y listo para escalar tu negocio.",
        },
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
      successDesc:
        "Nos pondremos en contacto contigo pronto. Mientras tanto, no dudes en escribirnos por WhatsApp.",
      sendAnother: "Enviar otro mensaje",
      notInformed: "No informado",
    },
    footer: { rights: "Todos los derechos reservados." },
    popup: {
      title: "¿Construimos algo épico?",
      subtitle: "Completa el formulario y nos pondremos en contacto.",
      close: "Cerrar",
    },
  },
  ar: {
    nav: { services: "الخدمات", portfolio: "المعرض", contact: "اتصل بنا", start: "ابدأ المشروع" },
    hero: {
      badge: "استوديو التطوير",
      title1: "تصميم",
      title2: "يُحوّل",
      title3: "إلى مستوى آخر.",
      cta: "ابدأ المشروع",
      portfolio: "عرض الأعمال",
      desc: "مواقع ويب وصفحات هبوط وأنظمة تجمع بين جماليات مميزة وهندسة عالية الأداء لتوسيع نطاق عملك.",
      stat1: "مشاريع منجزة",
      stat2: "رضا العملاء",
    },
    services: {
      kicker: "خبرتنا",
      title1: "خدمات تركّز على",
      title2: "النمو",
      desc: "نستخدم أحدث التقنيات في السوق لضمان أن يكون موقعك سريعًا وآمنًا وقابلًا للتوسع.",
      landing: {
        title: "صفحات هبوط",
        desc: "صفحات عالية التحويل مُحسّنة لتحويل الزوار إلى عملاء مخلصين. تصميم يركّز على تجربة المستخدم ونصوص إقناعية.",
        f: ["تحويل عالٍ", "الجوال أولًا"],
      },
      ecom: {
        title: "التجارة الإلكترونية",
        desc: "متاجر إلكترونية قوية وقابلة للتوسع. إدارة المخزون وتكامل الدفع وتجربة تسوق سلسة.",
        f: ["مدفوعات آمنة", "لوحة تحكم"],
      },
      platform: {
        title: "منصات ويب",
        desc: "أنظمة ويب معقدة ومخصصة. بوابات و SaaS ولوحات معلومات مؤسسية بهندسة قابلة للتوسع.",
        f: ["واجهات API مخصصة", "أمان مؤسسي"],
      },
      sites: {
        title: "مواقع الويب",
        desc: "مواقع مؤسسية حديثة للشركات التي تسعى إلى الحضور الرقمي. تصميم متجاوب وسريع ومخصص بالكامل.",
        f: ["تصميم حصري", "محسّن لمحركات البحث"],
      },
    },
    portfolio: { kicker: "المعرض", title1: "مشاريع", title2: "مؤثّرة" },
    process: {
      kicker: "كيف نعمل",
      title1: "عملية",
      title2: "Gaminza",
      steps: [
        {
          title: "الاستراتيجية وتجربة المستخدم",
          desc: "نحلل السوق ونصمم الرحلة المثالية للمستخدم.",
        },
        { title: "تصميم نخبوي", desc: "نصنع واجهات حصرية بتركيز على الجمال والفاعلية في التحويل." },
        { title: "التطوير", desc: "نحوّل التصميم إلى كود عالي الأداء وآمن وجاهز لتوسيع عملك." },
      ],
    },
    contact: {
      badge: "ابدأ الآن",
      title1: "هل نبني شيئًا",
      title2: "ملحميًا؟",
      desc: "نحن جاهزون لتحويل رؤيتك إلى منصة رقمية عالية الأداء.",
      name: "الاسم",
      email: "البريد الإلكتروني",
      prefer: "كيف تفضل أن نتواصل معك؟",
      phone: "الهاتف",
      telegram: "تيليجرام",
      telegramPlaceholder: "@اسم_المستخدم",
      message: "الرسالة",
      messagePlaceholder: "أخبرنا قليلًا عن فكرتك...",
      send: "إرسال الرسالة",
      sending: "جارٍ الإرسال...",
      retry: "حاول مرة أخرى",
      errorTitle: "تعذّر الإرسال.",
      errorDesc: "حاول مرة أخرى أو تواصل عبر واتساب.",
      successTitle: "تم إرسال الرسالة!",
      successDesc: "سنتواصل معك قريبًا. في هذه الأثناء، يمكنك التواصل مباشرة عبر واتساب.",
      sendAnother: "إرسال رسالة أخرى",
      notInformed: "غير محدد",
    },
    footer: { rights: "جميع الحقوق محفوظة." },
    popup: {
      title: "هل نبني شيئًا ملحميًا؟",
      subtitle: "املأ النموذج أدناه وسنتواصل معك.",
      close: "إغلاق",
    },
  },
  de: {
    nav: {
      services: "Leistungen",
      portfolio: "Portfolio",
      contact: "Kontakt",
      start: "Projekt starten",
    },
    hero: {
      badge: "Development Studio",
      title1: "Design, das",
      title2: "transformiert",
      title3: "Nächste Stufe.",
      cta: "Projekt starten",
      portfolio: "Portfolio ansehen",
      desc: "Websites, Landing Pages und Systeme, die Premium-Ästhetik mit leistungsstarker Engineering-Kompetenz verbinden, um Ihr Unternehmen zu skalieren.",
      stat1: "Umgesetzte Projekte",
      stat2: "Zufriedenheit",
    },
    services: {
      kicker: "Unsere Expertise",
      title1: "Leistungen fokussiert auf",
      title2: "Wachstum",
      desc: "Wir nutzen die modernsten Technologien am Markt, damit Ihre Website schnell, sicher und skalierbar ist.",
      landing: {
        title: "Landing Pages",
        desc: "Conversion-starke Seiten, optimiert, um Besucher in treue Kunden zu verwandeln. UX-fokussiertes Design und überzeugendes Copywriting.",
        f: ["Hohe Conversion", "Mobile First"],
      },
      ecom: {
        title: "E-Commerce",
        desc: "Robuste und skalierbare Online-Shops. Bestandsverwaltung, Zahlungsintegration und ein reibungsloses Einkaufserlebnis.",
        f: ["Sichere Zahlungen", "Admin-Dashboard"],
      },
      platform: {
        title: "Web-Plattformen",
        desc: "Komplexe, maßgeschneiderte Websysteme. Portale, SaaS und Unternehmens-Dashboards mit skalierbarer Architektur.",
        f: ["Individuelle APIs", "Enterprise-Sicherheit"],
      },
      sites: {
        title: "Websites",
        desc: "Moderne Unternehmenswebsites für Firmen, die digitale Autorität suchen. Responsives, schnelles und vollständig individuelles Design.",
        f: ["Exklusives Design", "SEO-optimiert"],
      },
    },
    portfolio: { kicker: "Portfolio", title1: "Projekte, die", title2: "wirken" },
    process: {
      kicker: "So arbeiten wir",
      title1: "Der",
      title2: "Gaminza-Prozess",
      steps: [
        {
          title: "Strategie & UX",
          desc: "Wir analysieren Ihren Markt und entwerfen die ideale Reise für Ihre Nutzer.",
        },
        {
          title: "Elite-Design",
          desc: "Wir gestalten exklusive Interfaces mit Fokus auf Premium-Ästhetik und Conversion.",
        },
        {
          title: "Entwicklung",
          desc: "Wir verwandeln das Design in performanten, sicheren Code, bereit für die Skalierung Ihres Geschäfts.",
        },
      ],
    },
    contact: {
      badge: "Jetzt starten",
      title1: "Bauen wir etwas",
      title2: "Episches?",
      desc: "Wir sind bereit, Ihre Vision in eine leistungsstarke digitale Plattform zu verwandeln.",
      name: "Name",
      email: "E-Mail",
      prefer: "Wie möchten Sie kontaktiert werden?",
      phone: "Telefon",
      telegram: "Telegram",
      telegramPlaceholder: "@deinbenutzername",
      message: "Nachricht",
      messagePlaceholder: "Erzählen Sie uns kurz von Ihrer Idee...",
      send: "Nachricht senden",
      sending: "Wird gesendet...",
      retry: "Erneut versuchen",
      errorTitle: "Senden fehlgeschlagen.",
      errorDesc: "Versuchen Sie es erneut oder schreiben Sie uns über WhatsApp.",
      successTitle: "Nachricht gesendet!",
      successDesc:
        "Wir melden uns in Kürze. In der Zwischenzeit können Sie uns gerne direkt über WhatsApp kontaktieren.",
      sendAnother: "Weitere Nachricht senden",
      notInformed: "Nicht angegeben",
    },
    footer: { rights: "Alle Rechte vorbehalten." },
    popup: {
      title: "Bauen wir etwas Episches?",
      subtitle: "Fülle das Formular aus und wir melden uns bei dir.",
      close: "Schließen",
    },
  },
  ru: {
    nav: {
      services: "Услуги",
      portfolio: "Портфолио",
      contact: "Контакты",
      start: "Начать проект",
    },
    hero: {
      badge: "Development Studio",
      title1: "Дизайн, который",
      title2: "Трансформирует",
      title3: "Новый уровень.",
      cta: "Начать проект",
      portfolio: "Смотреть портфолио",
      desc: "Сайты, лендинги и системы, сочетающие премиальную эстетику и высокопроизводительную инженерию для масштабирования вашего бизнеса.",
      stat1: "Реализованных проектов",
      stat2: "Довольных клиентов",
    },
    services: {
      kicker: "Наша экспертиза",
      title1: "Услуги, ориентированные на",
      title2: "Рост",
      desc: "Мы используем самые современные технологии, чтобы ваш сайт был быстрым, безопасным и масштабируемым.",
      landing: {
        title: "Лендинги",
        desc: "Высококонверсионные страницы, превращающие посетителей в лояльных клиентов. Дизайн с фокусом на UX и убедительный копирайтинг.",
        f: ["Высокая конверсия", "Mobile First"],
      },
      ecom: {
        title: "Интернет-магазины",
        desc: "Надёжные и масштабируемые онлайн-магазины. Управление складом, интеграция платежей и плавный процесс покупки.",
        f: ["Безопасные платежи", "Панель админа"],
      },
      platform: {
        title: "Веб-платформы",
        desc: "Сложные и индивидуальные веб-системы. Порталы, SaaS и корпоративные дашборды с масштабируемой архитектурой.",
        f: ["Кастомные API", "Enterprise-безопасность"],
      },
      sites: {
        title: "Сайты",
        desc: "Современные корпоративные сайты для компаний, стремящихся к цифровому авторитету. Адаптивный, быстрый и полностью индивидуальный дизайн.",
        f: ["Эксклюзивный дизайн", "SEO-оптимизация"],
      },
    },
    portfolio: { kicker: "Портфолио", title1: "Проекты, которые", title2: "Впечатляют" },
    process: {
      kicker: "Как мы работаем",
      title1: "Процесс",
      title2: "Gaminza",
      steps: [
        {
          title: "Стратегия и UX",
          desc: "Мы анализируем ваш рынок и проектируем идеальный путь для вашего пользователя.",
        },
        {
          title: "Элитный дизайн",
          desc: "Создаём эксклюзивные интерфейсы с фокусом на премиальную эстетику и конверсию.",
        },
        {
          title: "Разработка",
          desc: "Превращаем дизайн в производительный, безопасный код, готовый масштабировать ваш бизнес.",
        },
      ],
    },
    contact: {
      badge: "Начать сейчас",
      title1: "Создадим что-то",
      title2: "Эпичное?",
      desc: "Мы готовы превратить ваше видение в высокопроизводительную цифровую платформу.",
      name: "Имя",
      email: "Эл. почта",
      prefer: "Как вам удобнее получить наш ответ?",
      phone: "Телефон",
      telegram: "Telegram",
      telegramPlaceholder: "@вашлогин",
      message: "Сообщение",
      messagePlaceholder: "Расскажите немного о вашей идее...",
      send: "Отправить сообщение",
      sending: "Отправка...",
      retry: "Попробовать снова",
      errorTitle: "Не удалось отправить.",
      errorDesc: "Попробуйте ещё раз или напишите нам в WhatsApp.",
      successTitle: "Сообщение отправлено!",
      successDesc:
        "Мы свяжемся с вами в ближайшее время. А пока можете написать нам напрямую в WhatsApp.",
      sendAnother: "Отправить другое сообщение",
      notInformed: "Не указано",
    },
    footer: { rights: "Все права защищены." },
    popup: {
      title: "Создадим что-то эпичное?",
      subtitle: "Заполните форму ниже, и мы свяжемся с вами.",
      close: "Закрыть",
    },
  },
  fr: {
    nav: {
      services: "Services",
      portfolio: "Portfolio",
      contact: "Contact",
      start: "Démarrer un projet",
    },
    hero: {
      badge: "Development Studio",
      title1: "Un design qui",
      title2: "Transforme",
      title3: "Votre niveau.",
      cta: "Démarrer un projet",
      portfolio: "Voir le portfolio",
      desc: "Sites web, Landing Pages et Systèmes alliant esthétique premium et ingénierie haute performance pour faire évoluer votre entreprise.",
      stat1: "Projets réalisés",
      stat2: "Satisfaction",
    },
    services: {
      kicker: "Notre expertise",
      title1: "Services axés sur la",
      title2: "Croissance",
      desc: "Nous utilisons les technologies les plus modernes du marché pour garantir un site rapide, sécurisé et évolutif.",
      landing: {
        title: "Landing Pages",
        desc: "Pages à fort taux de conversion optimisées pour transformer les visiteurs en clients fidèles. Design centré sur l'UX et copywriting persuasif.",
        f: ["Haute conversion", "Mobile First"],
      },
      ecom: {
        title: "E-commerces",
        desc: "Boutiques en ligne robustes et évolutives. Gestion des stocks, intégration des paiements et expérience d'achat fluide.",
        f: ["Paiements sécurisés", "Dashboard admin"],
      },
      platform: {
        title: "Plateformes Web",
        desc: "Systèmes web complexes et personnalisés. Portails, SaaS et tableaux de bord d'entreprise avec une architecture évolutive.",
        f: ["APIs personnalisées", "Sécurité Enterprise"],
      },
      sites: {
        title: "Sites Web",
        desc: "Sites institutionnels modernes pour les entreprises en quête d'autorité digitale. Design responsive, rapide et entièrement personnalisé.",
        f: ["Design exclusif", "SEO optimisé"],
      },
    },
    portfolio: { kicker: "Portfolio", title1: "Des projets qui", title2: "Impactent" },
    process: {
      kicker: "Comment nous travaillons",
      title1: "Le processus",
      title2: "Gaminza",
      steps: [
        {
          title: "Stratégie & UX",
          desc: "Nous analysons votre marché et concevons le parcours idéal pour votre utilisateur.",
        },
        {
          title: "Design d'élite",
          desc: "Nous créons des interfaces exclusives axées sur l'esthétique premium et la conversion.",
        },
        {
          title: "Développement",
          desc: "Nous transformons le design en code performant, sécurisé et prêt à faire évoluer votre entreprise.",
        },
      ],
    },
    contact: {
      badge: "Commencez maintenant",
      title1: "Construisons quelque chose",
      title2: "d'Épique?",
      desc: "Nous sommes prêts à transformer votre vision en une plateforme digitale haute performance.",
      name: "Nom",
      email: "E-mail",
      prefer: "Comment préférez-vous être contacté?",
      phone: "Téléphone",
      telegram: "Telegram",
      telegramPlaceholder: "@votreutilisateur",
      message: "Message",
      messagePlaceholder: "Parlez-nous un peu de votre idée...",
      send: "Envoyer le message",
      sending: "Envoi en cours...",
      retry: "Réessayer",
      errorTitle: "Envoi impossible.",
      errorDesc: "Réessayez ou contactez-nous par WhatsApp.",
      successTitle: "Message envoyé!",
      successDesc:
        "Nous vous répondrons bientôt. En attendant, n'hésitez pas à nous contacter directement sur WhatsApp.",
      sendAnother: "Envoyer un autre message",
      notInformed: "Non communiqué",
    },
    footer: { rights: "Tous droits réservés." },
    popup: {
      title: "Construisons quelque chose d'épique?",
      subtitle: "Remplissez le formulaire ci-dessous et nous vous contacterons.",
      close: "Fermer",
    },
  },
  it: {
    nav: {
      services: "Servizi",
      portfolio: "Portfolio",
      contact: "Contatti",
      start: "Avvia progetto",
    },
    hero: {
      badge: "Development Studio",
      title1: "Design che",
      title2: "Trasforma",
      title3: "Livello successivo.",
      cta: "Avvia progetto",
      portfolio: "Vedi portfolio",
      desc: "Siti web, Landing Page e Sistemi che uniscono estetica premium e ingegneria ad alte prestazioni per far crescere il tuo business.",
      stat1: "Progetti realizzati",
      stat2: "Soddisfazione",
    },
    services: {
      kicker: "La nostra esperienza",
      title1: "Servizi focalizzati sulla",
      title2: "Crescita",
      desc: "Utilizziamo le tecnologie più moderne sul mercato per garantire che il tuo sito sia veloce, sicuro e scalabile.",
      landing: {
        title: "Landing Page",
        desc: "Pagine ad alta conversione ottimizzate per trasformare i visitatori in clienti fedeli. Design focalizzato sull'UX e copywriting persuasivo.",
        f: ["Alta conversione", "Mobile First"],
      },
      ecom: {
        title: "E-commerce",
        desc: "Negozi online robusti e scalabili. Gestione dell'inventario, integrazione dei pagamenti e esperienza d'acquisto fluida.",
        f: ["Pagamenti sicuri", "Dashboard admin"],
      },
      platform: {
        title: "Piattaforme Web",
        desc: "Sistemi web complessi e personalizzati. Portali, SaaS e dashboard aziendali con architettura scalabile.",
        f: ["API personalizzate", "Sicurezza Enterprise"],
      },
      sites: {
        title: "Siti Web",
        desc: "Siti istituzionali moderni per aziende che cercano autorevolezza digitale. Design responsive, veloce e totalmente personalizzato.",
        f: ["Design esclusivo", "SEO ottimizzato"],
      },
    },
    portfolio: { kicker: "Portfolio", title1: "Progetti che", title2: "Impattano" },
    process: {
      kicker: "Come lavoriamo",
      title1: "Il processo",
      title2: "Gaminza",
      steps: [
        {
          title: "Strategia & UX",
          desc: "Analizziamo il tuo mercato e progettiamo il percorso ideale per il tuo utente.",
        },
        {
          title: "Design d'élite",
          desc: "Creiamo interfacce esclusive con focus su estetica premium e conversione.",
        },
        {
          title: "Sviluppo",
          desc: "Trasformiamo il design in codice performante, sicuro e pronto per far crescere il tuo business.",
        },
      ],
    },
    contact: {
      badge: "Inizia ora",
      title1: "Costruiamo qualcosa di",
      title2: "Epico?",
      desc: "Siamo pronti a trasformare la tua visione in una piattaforma digitale ad alte prestazioni.",
      name: "Nome",
      email: "Email",
      prefer: "Come preferisci essere contattato?",
      phone: "Telefono",
      telegram: "Telegram",
      telegramPlaceholder: "@tuoutente",
      message: "Messaggio",
      messagePlaceholder: "Raccontaci un po' della tua idea...",
      send: "Invia messaggio",
      sending: "Invio in corso...",
      retry: "Riprova",
      errorTitle: "Impossibile inviare.",
      errorDesc: "Riprova o contattaci su WhatsApp.",
      successTitle: "Messaggio inviato!",
      successDesc:
        "Ti risponderemo presto. Nel frattempo, sentiti libero di contattarci direttamente su WhatsApp.",
      sendAnother: "Invia un altro messaggio",
      notInformed: "Non specificato",
    },
    footer: { rights: "Tutti i diritti riservati." },
    popup: {
      title: "Costruiamo qualcosa di epico?",
      subtitle: "Compila il modulo qui sotto e ti contatteremo.",
      close: "Chiudi",
    },
  },
};

type Dict = typeof translations.pt;
type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict };
const I18nContext = createContext<Ctx | null>(null);

const supportedLangs: Lang[] = ["pt", "en", "es", "ar", "de", "ru", "fr", "it"];

function isLang(v: string | null | undefined): v is Lang {
  return !!v && (supportedLangs as string[]).includes(v);
}

export function getLangFromPath(pathname: string): Lang | null {
  const seg = pathname.split("/").filter(Boolean)[0];
  return isLang(seg) ? seg : null;
}

export function pathForLang(l: Lang): string {
  return l === "pt" ? "/" : `/${l}`;
}

function detectBrowserLang(): Lang {
  if (typeof navigator === "undefined") return "pt";
  const raw = (
    navigator.language ||
    (navigator as unknown as { browserLanguage?: string }).browserLanguage ||
    "pt"
  ).toLowerCase();
  const primary = raw.split("-")[0];
  const map: Record<string, Lang> = {
    pt: "pt",
    en: "en",
    es: "es",
    ar: "ar",
    de: "de",
    ru: "ru",
    fr: "fr",
    it: "it",
  };
  return map[primary] || "pt";
}

export function langToHtmlLang(l: Lang) {
  return l === "pt" ? "pt-BR" : l;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [, startTransition] = useTransition();
  const langFromPath = getLangFromPath(pathname || "/");
  const [lang, setLangState] = useState<Lang>(langFromPath ?? "pt");

  // Route-driven: whenever the URL prefix changes, sync language.
  useEffect(() => {
    if (langFromPath) {
      setLangState(langFromPath);
      if (typeof window !== "undefined") localStorage.setItem("lang", langFromPath);
    }
  }, [langFromPath]);

  // First-visit auto-detect: only when on "/" without a stored preference.
  useEffect(() => {
    if (langFromPath) return;
    const saved =
      typeof window !== "undefined" ? (localStorage.getItem("lang") as Lang | null) : null;
    if (isLang(saved)) {
      if (saved !== "pt") {
        startTransition(() => {
          router.replace(pathForLang(saved));
        });
      } else {
        setLangState("pt");
      }
      return;
    }
    const detected = detectBrowserLang();
    if (detected !== "pt") {
      startTransition(() => {
        router.replace(pathForLang(detected));
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = langToHtmlLang(lang);
      document.documentElement.dir = "ltr";
    }
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("lang", l);
    startTransition(() => {
      router.push(pathForLang(l));
    });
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
