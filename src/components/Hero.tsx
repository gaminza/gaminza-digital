import {
  ArrowRight,
  ExternalLink,
  Layout,
  ShoppingCart,
  Layers,
  Monitor,
  Check,
  Send,
  Menu,
  Instagram,
} from "lucide-react";
import { FaWhatsapp, FaTelegram } from "react-icons/fa";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { useState, useEffect, useCallback } from "react";
import { useI18n, type Lang } from "@/lib/i18n";
import logo from "@/assets/gaminza-logo.png.asset.json";
import p1 from "@/assets/portfolio/1.webp.asset.json";
import p2 from "@/assets/portfolio/2.webp.asset.json";
import p3 from "@/assets/portfolio/3.webp.asset.json";
import p4 from "@/assets/portfolio/4.webp.asset.json";
import p5 from "@/assets/portfolio/5.webp.asset.json";
import p6 from "@/assets/portfolio/6.webp.asset.json";
import pGusttavo from "@/assets/portfolio/gusttavo-lima.png.asset.json";
import pLoovi from "@/assets/portfolio/loovi.png.asset.json";
import pMari from "@/assets/portfolio/mari-maria-makeup.png.asset.json";
import pMetodo from "@/assets/portfolio/metodo-ip.png.asset.json";
import pWoufx from "@/assets/portfolio/woufx.png.asset.json";

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const header = document.querySelector("header");
  const headerHeight = header ? header.offsetHeight + 24 : 100;
  const top = el.getBoundingClientRect().top + window.scrollY - headerHeight;
  window.scrollTo({ top, behavior: "smooth" });
}

const projects = [
  { name: "Pablo Marçal", img: pMetodo.url },
  { name: "Gusttavo Lima", img: pGusttavo.url },
  { name: "WOUFX", img: pWoufx.url },
  { name: "Mari Maria Makeup", img: pMari.url },
  { name: "Loovi", img: pLoovi.url },
  { name: "Project 1", img: p1.url },
  { name: "Project 2", img: p2.url },
  { name: "Project 3", img: p3.url },
  { name: "Project 4", img: p4.url },
  { name: "Project 5", img: p5.url },
  { name: "Project 6", img: p6.url },
];
const mid = Math.ceil(projects.length / 2);
const row1 = [...projects.slice(0, mid), ...projects.slice(0, mid)];
const row2 = [...projects.slice(mid), ...projects.slice(mid)];

const marqueeItems = [
  "JavaScript",
  "PHP Development",
  "UI/UX Design",
  "Tailwind CSS",
  "MySQL Expert",
  "Next-Gen Web",
];

function LangSwitcher({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <div className="hidden sm:flex items-center gap-1 p-1 rounded-full glass border border-white/10 text-[10px] font-black uppercase tracking-widest">
      <button
        type="button"
        onClick={() => setLang("pt")}
        className={`px-2.5 py-1 rounded-full transition-all ${lang === "pt" ? "bg-[#4ade80] text-black" : "text-gray-400 hover:text-white"}`}
        aria-label="Português"
      >
        PT
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`px-2.5 py-1 rounded-full transition-all ${lang === "en" ? "bg-[#4ade80] text-black" : "text-gray-400 hover:text-white"}`}
        aria-label="English"
      >
        EN
      </button>
    </div>
  );
}

function Nav() {
  const { t, lang, setLang } = useI18n();
  const navLinks = [
    { id: "services", label: t.nav.services },
    { id: "portfolio", label: t.nav.portfolio },
    { id: "contact", label: t.nav.contact },
  ];
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [active, setActive] = useState("home");

  const handleNavClick = (id: string) => {
    setOpen(false);
    scrollToSection(id);
  };

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastY;
        setScrolled(currentY > 100);
        if (Math.abs(delta) > 6) {
          if (delta > 0 && currentY > 100) {
            setVisible(false);
          } else if (delta < 0) {
            setVisible(true);
          }
          lastY = currentY;
        }

        const sections = ["home", "services", "portfolio", "process", "contact"];
        const header = document.querySelector("header");
        const offset = header ? header.offsetHeight + 40 : 120;
        let current = "home";
        for (const id of sections) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= offset) {
            current = id;
          }
        }
        setActive(current);

        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? "header-scrolled" : ""} ${visible ? "translate-y-0" : "-translate-y-full"}`}>
      <nav className={`header-pill glass transition-all duration-300 ${scrolled ? "mt-4" : "mt-6 md:mt-10"}`}>
        <a href="#home" onClick={(e) => { e.preventDefault(); handleNavClick("home"); }} className="flex items-center gap-3 group">
          <img
            src={logo.url}
            alt="Gaminza"
            className="h-8 md:h-10 w-auto group-hover:rotate-12 transition-transform"
          />
          <span className="text-xl md:text-2xl font-black tracking-tighter uppercase italic">
            Gaminza
          </span>
        </a>
        <div className="hidden md:flex gap-10 items-center text-xs font-bold uppercase tracking-widest text-gray-400">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.id); }}
              className={`nav-link relative transition-colors ${active === link.id ? "text-[#4ade80]" : "hover:text-[#4ade80]"}`}
            >
              {link.label}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#4ade80] transition-all duration-300 ${active === link.id ? "w-full" : "w-0"}`} />
            </a>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <LangSwitcher lang={lang} setLang={setLang} />
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleNavClick("contact"); }}
            className="hidden sm:block px-6 py-2 bg-white text-black text-xs font-black rounded-full uppercase transition-all hover:bg-[#4ade80] hover:scale-105 active:scale-95"
          >
            {t.nav.start}
          </a>
          <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
            <Menu />
          </button>
        </div>
      </nav>
      {open && (
        <div className="absolute top-full left-0 w-full glass mt-2 p-6 flex flex-col gap-4 text-center font-bold uppercase tracking-widest text-sm z-40">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.id); }}
              className={`transition-colors ${active === link.id ? "text-[#4ade80]" : ""}`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-24 pb-12 relative overflow-hidden">
      <div className="glass-wave animate-wave">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#4ade80]/30 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#a855f7]/30 blur-3xl" />
      </div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <div className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#4ade80]/20 bg-[#4ade80]/5">
              <span className="w-2 h-2 rounded-full bg-[#4ade80] animate-pulse" />
              <span className="text-[#4ade80] font-bold uppercase tracking-widest text-[10px]">
                Development Studio
              </span>
            </div>
            <h1 className="hero-title mb-6">
              <span className="text-reveal">Design que</span>
              <span className="text-reveal">Transforma</span>
              <span className="text-outline">Próximo Nível.</span>
            </h1>
            <div className="flex flex-wrap gap-4 mt-10">
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); scrollToSection("contact"); }}
                className="btn-premium active:scale-95"
              >
                <span>Iniciar Projeto</span>
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#portfolio"
                onClick={(e) => { e.preventDefault(); scrollToSection("portfolio"); }}
                className="px-8 py-4 glass rounded-2xl font-bold hover:bg-white/5 transition-all flex items-center gap-2 group active:scale-95"
              >
                Ver Portfólio
                <ExternalLink className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>
          <div className="lg:col-span-4 lg:pl-12 flex flex-col gap-10">
            <p className="text-gray-400 text-lg md:text-xl leading-relaxed border-l-2 border-[#4ade80]/30 pl-6 py-2">
              Websites, Landing Pages e Sistemas que unem estética premium com engenharia
              de alta performance para escalar seu negócio.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="glass p-4 rounded-2xl">
                <span className="text-2xl font-black block text-[#4ade80]">+1.600</span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500">
                  Projetos Realizados
                </span>
              </div>
              <div className="glass p-4 rounded-2xl">
                <span className="text-2xl font-black block text-[#6366f1]">99%</span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500">
                  Satisfação
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type ServiceProps = {
  icon: React.ReactNode;
  color: string;
  title: string;
  desc: string;
  features: string[];
};

function ServiceCard({ icon, color, title, desc, features }: ServiceProps) {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };
  return (
    <div className="premium-card group" onMouseMove={handleMouseMove}>
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform"
        style={{ backgroundColor: `${color}1a`, color }}
      >
        {icon}
      </div>
      <h4 className="text-2xl font-bold mb-4">{title}</h4>
      <p className="text-gray-500 text-sm leading-relaxed mb-6">{desc}</p>
      <ul className="text-xs space-y-2 text-gray-400">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2">
            <Check className="w-3 h-3" style={{ color }} /> {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-[#4ade80] font-bold uppercase tracking-widest text-sm mb-4">
              Nossa Expertise
            </h2>
            <h3 className="text-4xl md:text-6xl font-bold leading-tight">
              Serviços focados em
              <br />
              <span className="text-gradient">Crescimento</span>
            </h3>
          </div>
          <p className="text-gray-500 md:w-1/3 mb-4">
            Utilizamos as tecnologias mais modernas do mercado para garantir que seu site
            seja rápido, seguro e escalável.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ServiceCard
            icon={<Layout className="w-8 h-8" />}
            color="#4ade80"
            title="Landing Pages"
            desc="Páginas de alta conversão otimizadas para transformar visitantes em clientes fiéis. Design focado em UX e copywriting persuasivo."
            features={["Alta Conversão", "Mobile First"]}
          />
          <ServiceCard
            icon={<ShoppingCart className="w-8 h-8" />}
            color="#6366f1"
            title="E-commerces"
            desc="Lojas virtuais robustas e escaláveis. Gestão de inventário, integração de pagamentos e experiência de compra fluida."
            features={["Pagamentos Seguros", "Dashboard Admin"]}
          />
          <ServiceCard
            icon={<Layers className="w-8 h-8" />}
            color="#a855f7"
            title="Web Plataformas"
            desc="Sistemas web complexos e personalizados. Portais, SaaS e dashboards corporativos com arquitetura escalável."
            features={["APIs Customizadas", "Segurança Enterprise"]}
          />
          <ServiceCard
            icon={<Monitor className="w-8 h-8" />}
            color="#3b82f6"
            title="Sites"
            desc="Sites institucionais modernos para empresas que buscam autoridade digital. Design responsivo, veloz e totalmente personalizado."
            features={["Design Exclusivo", "SEO Otimizado"]}
          />
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div className="py-12 border-y border-white/5 overflow-hidden">
      <div className="flex gap-20 whitespace-nowrap animate-marquee">
        {items.map((it, i) => (
          <span
            key={i}
            className="text-4xl md:text-6xl font-black text-white/10 uppercase tracking-tighter"
          >
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}

function Portfolio() {
  return (
    <section id="portfolio" className="py-20 md:py-32 bg-[#080808]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-[#4ade80] font-bold uppercase tracking-widest text-sm mb-4">
              Portfólio
            </h2>
            <h3 className="text-4xl md:text-6xl font-bold">
              Projetos que <br />
              <span className="text-gradient">Impactam</span>
            </h3>
          </div>
        </div>
      </div>
      <div className="mt-10 overflow-hidden">
        <div className="portfolio-marquee-wrapper">
          <div className="portfolio-marquee-track marquee-left">
            {row1.map((p, i) => (
              <div key={i} className="portfolio-card-marquee group">
                <img src={p.img} loading="lazy" alt={p.name} />
                <div className="portfolio-overlay">
                  <h4 className="text-xl font-bold text-white mb-2">{p.name}</h4>
                </div>
              </div>
            ))}
          </div>
          <div className="portfolio-marquee-track marquee-right">
            {row2.map((p, i) => (
              <div key={i} className="portfolio-card-marquee group">
                <img src={p.img} loading="lazy" alt={p.name} />
                <div className="portfolio-overlay">
                  <h4 className="text-xl font-bold text-white mb-2">{p.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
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
  ];
  return (
    <section id="process" className="py-20 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16 md:mb-24">
          <h2 className="text-[#4ade80] font-bold uppercase tracking-widest text-sm mb-4">
            Como Trabalhamos
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold">
            O Processo <span className="text-gradient">Gaminza</span>
          </h3>
        </div>
        <div className="grid md:grid-cols-3 gap-12 relative">
          {steps.map((s, i) => (
            <div key={i} className="relative z-10">
              <div className="text-8xl font-black text-white/5 absolute -top-10 -left-6 z-0">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="relative z-10">
                <h4 className="text-2xl font-bold mb-4">{s.title}</h4>
                <p className="text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [phone, setPhone] = useState("");
  const [hasWhatsapp, setHasWhatsapp] = useState(false);
  const [hasTelegram, setHasTelegram] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const telegram = hasTelegram ? String(data.get("telegram") ?? "") : "";
    const message = String(data.get("message") ?? "");

    const webhook = "https://discord.com/api/webhooks/1473937534311600208/x9mYzeJQ7AAqTqaGYXECaCT6hOgKIzy0JSswec1eQ7j0QACSHg4BZZrxCv_P-xItkZlX";

    setStatus("submitting");
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: "Gaminza • Contato",
          embeds: [
            {
              color: 0x4ade80,
              fields: [
                { name: "Nome", value: name || "—", inline: false },
                { name: "E-mail", value: email || "—", inline: false },
                { name: "WhatsApp", value: hasWhatsapp ? phone || "—" : "Não informado", inline: false },
                { name: "Telegram", value: hasTelegram ? telegram || "—" : "Não informado", inline: false },
                { name: "Mensagem", value: message || "—", inline: false },
              ],
              timestamp: new Date().toISOString(),
            },
          ],
        }),
      });
      if (!res.ok) throw new Error("Falha no envio");
      setStatus("success");
      form.reset();
      setPhone("");
      setHasWhatsapp(false);
      setHasTelegram(false);
    } catch {
      setStatus("error");
    }
  };

  const toggleClass = (active: boolean, color: string) =>
    `relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-300 ${active ? color : "bg-white/10"}`;

  return (
    <section id="contact" className="py-20 bg-[#050505] border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="inline-block px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-6">
              Inicie Agora
            </span>
            <h2 className="text-4xl md:text-5xl font-black mb-6 leading-[1.1]">
              Vamos construir algo <br />
              <span className="text-gradient">Épico?</span>
            </h2>
            <p className="text-gray-500 text-base mb-10 max-w-md">
              Estamos prontos para transformar sua visão em uma plataforma digital de alta
              performance.
            </p>
            <div className="space-y-5">
              <a
                href="https://www.instagram.com/gaminzadigital"
                target="_blank"
                rel="noreferrer"
                className="flex items-center p-4 glass rounded-3xl hover:border-[#a855f7]/50 hover:bg-white/5 transition-all group hover:-translate-y-2 duration-300"
              >
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-[#a855f7] shrink-0 mr-5 group-hover:bg-[#a855f7]/20 transition-all">
                  <Instagram className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-widest leading-none mb-1">
                    Instagram
                  </p>
                  <p className="text-base md:text-lg font-bold">@gaminzadigital</p>
                </div>
              </a>
              <a
                href="https://wa.me/5538991387495"
                target="_blank"
                rel="noreferrer"
                className="flex items-center p-4 glass rounded-3xl hover:border-green-500/50 hover:bg-white/5 transition-all group hover:-translate-y-2 duration-300"
              >
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-[#25D366] shrink-0 mr-5 group-hover:bg-[#25D366]/20 transition-all">
                  <FaWhatsapp className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-widest leading-none mb-1">
                    WhatsApp
                  </p>
                  <p className="text-base md:text-lg font-bold">+55 38 99138-7495</p>
                </div>
              </a>
              <a
                href="https://t.me/gaminzadigital"
                target="_blank"
                rel="noreferrer"
                className="flex items-center p-4 glass rounded-3xl hover:border-[#2AABEE]/50 hover:bg-white/5 transition-all group hover:-translate-y-2 duration-300"
              >
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-[#2AABEE] shrink-0 mr-5 group-hover:bg-[#2AABEE]/20 transition-all">
                  <FaTelegram className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-widest leading-none mb-1">
                    Telegram
                  </p>
                  <p className="text-base md:text-lg font-bold">@gaminzadigital</p>
                </div>
              </a>
            </div>
          </div>
          <div className="glass p-6 md:p-10 rounded-3xl relative min-h-[560px] flex flex-col justify-center">
            {status === "success" ? (
              <div className="text-center animate-in fade-in zoom-in-95 duration-500 bg-[#4ade80] rounded-3xl p-8 md:p-12 min-h-[480px] flex flex-col justify-center">
                <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-black/10 flex items-center justify-center">
                  <Check className="w-10 h-10 text-black" />
                </div>
                <h3 className="text-3xl md:text-4xl font-black mb-4 text-black">
                  Mensagem enviada!
                </h3>
                <p className="text-black/70 max-w-sm mx-auto mb-10">
                  Entraremos em contato em breve. Enquanto isso, sinta-se à vontade para falar direto pelo WhatsApp.
                </p>
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setPhone("");
                      setHasWhatsapp(false);
                      setHasTelegram(false);
                    }}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-black text-white font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-black/80 transition-all active:scale-95"
                  >
                    Enviar outra mensagem
                  </button>
                </div>
              </div>
            ) : (
              <form
                className="space-y-6 relative z-10 animate-in fade-in duration-500"
                onSubmit={handleSubmit}
              >
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-gray-500 ml-1">Nome</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Nome"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#4ade80] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-gray-500 ml-1">E-mail</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="E-mail"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#4ade80] transition-all"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase text-gray-500 ml-1">
                    Como prefere receber nosso contato?
                  </label>
                  <div className="flex flex-wrap gap-4">
                    <button
                      type="button"
                      onClick={() => setHasWhatsapp((v) => !v)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-2xl border transition-all duration-300 ${
                        hasWhatsapp
                          ? "bg-[#25D366]/10 border-[#25D366]/40 text-white"
                          : "bg-white/5 border-white/10 text-gray-400 hover:text-white"
                      }`}
                    >
                      <span className={toggleClass(hasWhatsapp, "bg-[#25D366]")}>
                        <span
                          className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-300 ${
                            hasWhatsapp ? "translate-x-6" : "translate-x-1"
                          }`}
                        />
                      </span>
                      <span className="text-sm font-bold flex items-center gap-2">
                        <FaWhatsapp className="w-4 h-4" /> WhatsApp
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setHasTelegram((v) => !v)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-2xl border transition-all duration-300 ${
                        hasTelegram
                          ? "bg-[#2AABEE]/10 border-[#2AABEE]/40 text-white"
                          : "bg-white/5 border-white/10 text-gray-400 hover:text-white"
                      }`}
                    >
                      <span className={toggleClass(hasTelegram, "bg-[#2AABEE]")}>
                        <span
                          className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-300 ${
                            hasTelegram ? "translate-x-6" : "translate-x-1"
                          }`}
                        />
                      </span>
                      <span className="text-sm font-bold flex items-center gap-2">
                        <FaTelegram className="w-4 h-4" /> Telegram
                      </span>
                    </button>
                  </div>
                </div>

                {hasWhatsapp && (
                  <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                    <label className="text-xs font-bold uppercase text-gray-500 ml-1">Telefone</label>
                    <PhoneInput
                      defaultCountry="br"
                      value={phone}
                      onChange={(value) => setPhone(value)}
                      inputClassName="phone-input-field"
                      countrySelectorStyleProps={{
                        buttonClassName: "phone-country-button",
                        dropdownStyleProps: { className: "phone-country-dropdown" },
                      }}
                      className="phone-input-wrapper"
                      name="phone"
                      required
                    />
                  </div>
                )}

                {hasTelegram && (
                  <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                    <label className="text-xs font-bold uppercase text-gray-500 ml-1">Telegram</label>
                    <input
                      type="text"
                      name="telegram"
                      required
                      placeholder="@seuusuario"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#4ade80] transition-all"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-gray-500 ml-1">Mensagem</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="Conte um pouco sobre sua ideia..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#4ade80] transition-all"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className={`w-full py-5 font-black uppercase tracking-widest rounded-2xl transition-all flex justify-center items-center gap-3 disabled:cursor-not-allowed ${
                    status === "error"
                      ? "bg-red-500/20 text-red-400 border border-red-500/30"
                      : "bg-white text-black hover:bg-[#4ade80]"
                  }`}
                >
                  {status === "submitting" ? (
                    <>
                      <span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                      <span>Enviando...</span>
                    </>
                  ) : status === "error" ? (
                    <>
                      <span>Tentar novamente</span>
                      <Send className="w-5 h-5" />
                    </>
                  ) : (
                    <>
                      <span>Enviar Mensagem</span>
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    status === "error" ? "max-h-24 opacity-100 mt-2" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400">
                    <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center shrink-0">
                      <span className="font-black">!</span>
                    </div>
                    <div>
                      <p className="font-bold text-sm">Não foi possível enviar.</p>
                      <p className="text-xs text-red-400/80">
                        Tente novamente ou fale pelo WhatsApp.
                      </p>
                    </div>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-20 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection("home"); }} className="flex items-center gap-3 group">
            <img
              src={logo.url}
              alt="Gaminza"
              className="h-8 w-auto grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all"
            />
            <span className="text-xl font-black tracking-tighter uppercase opacity-50 group-hover:opacity-100 transition-all">
              Gaminza
            </span>
          </a>
          <div className="flex gap-10 text-xs font-bold uppercase tracking-widest text-gray-500">
            <a
              href="https://www.instagram.com/gaminzadigital"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Instagram className="w-4 h-4" /> Instagram
            </a>
            <a
              href="https://wa.me/5538991387495"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <FaWhatsapp className="w-4 h-4" /> WhatsApp
            </a>
            <a
              href="https://t.me/gaminzadigital"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-[#2AABEE] transition-colors"
            >
              <FaTelegram className="w-4 h-4" /> Telegram
            </a>
          </div>
          <p className="text-gray-600 text-[10px] uppercase font-bold tracking-[0.2em]">
            © {new Date().getFullYear()} Gaminza — Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

export function Hero() {
  return (
    <div className="text-white min-h-screen relative">
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" style={{ background: "#050505" }}>
        <div className="bg-grid" />
        <div className="blob blob-1 animate-pulse-slow" />
        <div className="blob blob-2 animate-pulse-slow" style={{ animationDelay: "3s" }} />
      </div>
      <div className="relative z-10">
        <Nav />
        <main>
        <HeroSection />
        <Services />
        <Marquee />
        <Portfolio />
        <Process />
        <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
