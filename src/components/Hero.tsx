import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ShoppingCart,
  LayoutTemplate,
  Layers,
  Monitor,
  Send,
  Instagram,
  MessageCircle,
} from "lucide-react";

function Nav() {
  const items = ["Serviços", "Portfólio", "Planos", "Contato"];
  return (
    <header className="fixed left-1/2 top-4 z-50 w-[min(1100px,95%)] -translate-x-1/2 rounded-full border border-border bg-card/80 px-4 py-2 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 pl-2">
          <span className="text-primary text-xl">◆</span>
          <span className="font-bold tracking-wide">GAMINZA</span>
        </div>
        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          {items.map((i) => (
            <a key={i} href={`#${i.toLowerCase()}`} className="hover:text-foreground transition">
              {i}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button className="hidden items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground md:inline-flex">
            <span className="text-primary">●</span> Português <ChevronDown className="h-3 w-3" />
          </button>
          <Button size="sm" className="rounded-full">Iniciar Projeto</Button>
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden px-6 pt-40 pb-24 lg:px-16">
      <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 top-1/2 h-[400px] w-[400px] rounded-full bg-accent/10 blur-[120px]" />
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" /> AGÊNCIA DIGITAL
        </div>
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-end">
          <h1 className="text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-8xl">
            DESIGN QUE<br />TRANSFORMA<br />
            <span className="bg-gradient-to-b from-foreground/40 to-foreground/5 bg-clip-text text-transparent">
              PRÓXIMO NÍVEL.
            </span>
          </h1>
          <div className="space-y-6">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Websites, Landing Pages e Sistemas que unem estética premium com engenharia de alta performance para escalar seu negócio.
            </p>
            <div className="flex gap-8 border-t border-border pt-4">
              <div>
                <div className="text-3xl font-bold text-primary">+1.600</div>
                <div className="text-xs text-muted-foreground">projetos entregues</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">99%</div>
                <div className="text-xs text-muted-foreground">satisfação</div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button className="rounded-full px-6">Iniciar Projeto <ArrowRight className="h-4 w-4" /></Button>
          <Button variant="outline" className="rounded-full border-border bg-transparent px-6">
            Ver Portfólio <ArrowUpRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}

const services = [
  { icon: LayoutTemplate, title: "Landing Pages", desc: "Páginas de alta conversão otimizadas para transformar visitantes em vendas.", tags: ["Alta Conversão", "SEO Ready"] },
  { icon: ShoppingCart, title: "E-commerces", desc: "Lojas virtuais completas com integração de pagamentos e gestão de estoque.", tags: ["Pagamentos Seguros", "Gestão Completa"] },
  { icon: Layers, title: "Web Plataformas", desc: "Sistemas web personalizados com dashboards, painéis e integrações sob medida.", tags: ["APIs Customizadas", "Segurança Avançada"] },
  { icon: Monitor, title: "Sites", desc: "Sites institucionais elegantes com identidade visual marcante. Design premium e otimizado.", tags: ["Design Premium", "100% Responsivo"] },
];

function Services() {
  return (
    <section id="serviços" className="px-6 py-24 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-4 text-xs tracking-widest text-muted-foreground">NOSSA EXPERTISE</div>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="text-4xl font-bold leading-tight sm:text-5xl">
            Serviços focados em<br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Crescimento</span>
          </h2>
          <p className="max-w-md text-sm text-muted-foreground">
            Unimos design excepcional, tecnologia de ponta e estratégia para entregar projetos que ranqueiam, engajam e convertem.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div key={s.title} className="group rounded-2xl border border-border bg-card p-6 transition hover:border-primary/50">
              <div className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-secondary text-primary">
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              <ul className="mt-4 space-y-1.5 text-xs text-muted-foreground">
                {s.tags.map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-primary" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const techs = ["JAVASCRIPT", "PHP DEVELOPMENT", "UI/UX DESIGN", "TAILWIND CSS", "REACT", "NEXT.JS"];
  return (
    <div className="overflow-hidden border-y border-border py-8">
      <div className="flex animate-[marquee_30s_linear_infinite] gap-16 whitespace-nowrap px-8 text-3xl font-black text-muted-foreground/30 sm:text-5xl">
        {[...techs, ...techs].map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
    </div>
  );
}

function Portfolio() {
  const items = [
    "from-blue-900 to-blue-600",
    "from-red-900 to-rose-700",
    "from-slate-900 to-slate-700",
    "from-amber-800 to-orange-600",
    "from-slate-800 to-zinc-700",
    "from-amber-900 to-yellow-700",
    "from-emerald-900 to-lime-700",
    "from-purple-900 to-fuchsia-700",
  ];
  return (
    <section id="portfólio" className="px-6 py-24 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-4 text-xs tracking-widest text-muted-foreground">PORTFÓLIO</div>
        <h2 className="text-4xl font-bold sm:text-5xl">
          Projetos que<br />
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Impactam</span>
        </h2>
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {items.map((g, i) => (
            <div key={i} className={`aspect-[4/3] rounded-2xl bg-gradient-to-br ${g} border border-border`} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { n: "01", t: "Estratégia & UX", d: "Analisamos o mercado e desenhamos a jornada ideal antes de escrever uma linha de código." },
    { n: "02", t: "Design de Elite", d: "Criamos interfaces exclusivas com foco em estética premium e usabilidade impecável." },
    { n: "03", t: "Desenvolvimento", d: "Transformamos o design em código de alta performance, seguro, escalável e otimizado." },
  ];
  return (
    <section className="px-6 py-24 lg:px-16">
      <div className="mx-auto max-w-7xl text-center">
        <div className="mb-4 text-xs tracking-widest text-primary">COMO TRABALHAMOS</div>
        <h2 className="text-4xl font-bold sm:text-5xl">
          O Processo <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Gaminza</span>
        </h2>
        <div className="mt-16 grid gap-10 text-left md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n}>
              <div className="mb-3 text-xs text-primary">{s.n}</div>
              <h3 className="mb-3 text-xl font-semibold">{s.t}</h3>
              <p className="text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const plans = [
    {
      name: "PRO", type: "Landing Page", accent: "purple",
      desc: "Uma página focada em conversão. Ideal para lançamentos rápidos e campanhas.",
      delivery: "Entrega em 7 dias",
      features: ["Design responsivo focado em conversão", "Estrutura de landing pré-formatada", "Integração com formulário de contato", "Blog para engajamento avançada", "SEO on-page essencial"],
      btn: "bg-purple-500 hover:bg-purple-600 text-white", ring: "border-border",
    },
    {
      name: "ESPECIAL", type: "Site Institucional", accent: "primary", featured: true,
      desc: "Para empresas que precisam de credibilidade e presença institucional. A escolha de quem quer crescer com propósito.",
      delivery: "Entrega em até 15 dias",
      features: ["Tudo do plano PRO", "Até 5 páginas (Home, Sobre, Serviços, Contato...)", "Estrutura profissional de navegação", "SEO básico (Google)", "Integração com API", "Design completo e personalizado", "Criação de Copy", "Suporte 24/7 mensal"],
      btn: "bg-primary hover:bg-primary/90 text-primary-foreground", ring: "border-primary shadow-[0_0_60px_-10px_hsl(90_80%_50%/0.5)]",
    },
    {
      name: "ELITE", type: "Web Plataforma", accent: "amber",
      desc: "Sistemas web sob medida: dashboards, painéis, áreas de membros e ferramentas exclusivas.",
      delivery: "Entrega em 45+ dias",
      features: ["Tudo do plano ESPECIAL", "Área de Membros / Painel do usuário", "Integração com pagamentos", "Consultoria estratégica dedicada", "Configurações de infra", "Painel de vendas", "Treinamento pós-lançamento"],
      btn: "bg-amber-500 hover:bg-amber-600 text-black", ring: "border-border",
    },
  ];
  return (
    <section id="planos" className="px-6 py-24 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <div className="mb-4 text-xs tracking-widest text-muted-foreground">PLANOS DISPONÍVEIS</div>
          <h2 className="text-4xl font-bold sm:text-5xl">
            Um investimento que<br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">traz resultados.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
            Cada projeto é feito sob medida para você. Veja como podemos te ajudar.
          </p>
        </div>
        <div className="mt-16 grid items-start gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <div key={p.name} className={`relative rounded-3xl border ${p.ring} bg-card p-8 ${p.featured ? "lg:-mt-6 lg:mb-0" : "lg:mt-6"}`}>
              {p.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold text-primary-foreground">
                  MAIS ESCOLHIDO ★
                </div>
              )}
              <div className="text-2xl font-bold">{p.name}</div>
              <div className="mt-1 text-sm text-muted-foreground">{p.type}</div>
              <p className="mt-4 text-sm text-muted-foreground">{p.desc}</p>
              <div className="mt-4 flex items-center gap-2 text-sm text-primary">⚡ {p.delivery}</div>
              <Button className={`mt-6 w-full rounded-full ${p.btn}`}>QUERO ESSE PLANO</Button>
              <ul className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-muted-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contato" className="px-6 py-24 lg:px-16">
      <div className="mx-auto max-w-7xl rounded-3xl border border-border bg-card/50 p-8 md:p-12">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-4 text-xs tracking-widest text-primary">INICIE AGORA</div>
            <h2 className="text-4xl font-bold sm:text-5xl">
              Vamos construir algo<br />
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Épico?</span>
            </h2>
            <p className="mt-4 text-sm text-muted-foreground">
              Deixe a gente transformar sua ideia em um fenômeno digital de alta performance.
            </p>
            <div className="mt-8 space-y-3">
              {[
                { icon: Instagram, label: "INSTAGRAM", value: "@gaminzadigital", color: "bg-purple-500/20 text-purple-400" },
                { icon: MessageCircle, label: "WHATSAPP", value: "+55 35 99138-7493", color: "bg-emerald-500/20 text-emerald-400" },
                { icon: Send, label: "TELEGRAM", value: "@gaminzadigital", color: "bg-sky-500/20 text-sky-400" },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-4 rounded-2xl border border-border bg-background/50 p-4">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${c.color}`}>
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-[10px] tracking-widest text-muted-foreground">{c.label}</div>
                    <div className="text-sm font-medium">{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <form className="space-y-4">
            {[
              { l: "NOME", p: "Nome" },
              { l: "E-MAIL", p: "E-mail" },
            ].map((f) => (
              <div key={f.l}>
                <label className="mb-1 block text-[10px] tracking-widest text-muted-foreground">{f.l}</label>
                <input placeholder={f.p} className="w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm outline-none focus:border-primary" />
              </div>
            ))}
            <div>
              <label className="mb-1 block text-[10px] tracking-widest text-muted-foreground">TELEFONE</label>
              <input placeholder="(11) 90000-0000" className="w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm outline-none focus:border-primary" />
            </div>
            <div>
              <label className="mb-1 block text-[10px] tracking-widest text-muted-foreground">MENSAGEM</label>
              <textarea rows={4} placeholder="Conte um pouco sobre seu projeto..." className="w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm outline-none focus:border-primary" />
            </div>
            <Button className="w-full rounded-xl bg-foreground py-6 text-background hover:bg-foreground/90">
              ENVIAR MENSAGEM <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border px-6 py-8 lg:px-16">
      <div className="pointer-events-none absolute right-0 top-0 h-40 w-1/2 bg-gradient-to-l from-primary/20 to-transparent blur-3xl" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex items-center gap-2">
          <span className="text-primary text-xl">◆</span>
          <span className="font-bold">GAMINZA</span>
        </div>
        <div className="flex gap-6 text-xs text-muted-foreground">
          <a href="#" className="flex items-center gap-1.5"><Instagram className="h-3.5 w-3.5" /> Instagram</a>
          <a href="#" className="flex items-center gap-1.5"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</a>
          <a href="#" className="flex items-center gap-1.5"><Send className="h-3.5 w-3.5" /> Telegram</a>
        </div>
        <div className="text-xs text-muted-foreground">© 2024 Gaminza — Todos os direitos reservados.</div>
      </div>
    </footer>
  );
}

export function Hero() {
  return (
    <>
      <Nav />
      <HeroSection />
      <Services />
      <Marquee />
      <Portfolio />
      <Process />
      <Pricing />
      <Contact />
      <Footer />
    </>
  );
}