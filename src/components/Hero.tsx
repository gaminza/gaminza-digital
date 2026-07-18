import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      {/* Background gradient blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-[20%] -top-[10%] h-[600px] w-[600px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -right-[20%] top-[20%] h-[500px] w-[500px] rounded-full bg-accent/40 blur-3xl" />
        <div className="absolute bottom-[5%] left-[10%] h-[400px] w-[400px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <div className="mb-6 inline-flex items-center rounded-full border border-border bg-background/80 px-3 py-1 text-sm text-muted-foreground shadow-sm backdrop-blur">
          <span className="mr-2 flex h-2 w-2 rounded-full bg-emerald-500" />
          Transformando ideias em resultados digitais
        </div>

        <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Criamos experiências digitais que{" "}
          <span className="text-primary">impulsionam negócios</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Da estratégia ao lançamento, ajudamos marcas a crescer com design,
          tecnologia e marketing digital de alto impacto.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="group min-w-[200px]">
            Iniciar projeto
            <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Button>
          <Button variant="outline" size="lg" className="min-w-[200px]">
            <Play className="h-4 w-4" />
            Ver cases
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8 border-t border-border pt-10 sm:gap-16">
          <div>
            <div className="text-3xl font-bold text-foreground sm:text-4xl">+120</div>
            <div className="mt-1 text-sm text-muted-foreground">Projetos entregues</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-foreground sm:text-4xl">98%</div>
            <div className="mt-1 text-sm text-muted-foreground">Clientes satisfeitos</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-foreground sm:text-4xl">8+</div>
            <div className="mt-1 text-sm text-muted-foreground">Anos de experiência</div>
          </div>
        </div>
      </div>
    </section>
  );
}
