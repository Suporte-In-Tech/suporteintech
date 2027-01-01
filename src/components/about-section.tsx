"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";
import logoCompletaDark from "../../public/logo-completa-dark.png";
import logoCompletaLight from "../../public/logo-completa-light.png";

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const [isVisible, setIsVisible] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "-40px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: "700ms",
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={cn(
        "transition-all",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
        className
      )}
    >
      {children}
    </div>
  );
}

const principles = [
  {
    title: "Diagnóstico antes do orçamento",
    text: "Mapeamos gargalos e riscos antes de propor escopo ou valor.",
  },
  {
    title: "Um único ponto de contato",
    text: "Nuvem, software e automações na mão de uma só equipe.",
  },
  {
    title: "Tudo documentado, nada refém",
    text: "Arquitetura, acessos e histórico ficam registrados e pertencem à sua empresa.",
  },
  {
    title: "Mudança sem parar a operação",
    text: "Atualizações em janela planejada, com plano de retorno testado antes.",
  },
];

export function AboutSection() {
  return (
    <section id="sobre" className="w-full py-16 sm:py-24 bg-background border-t border-border/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Bloco 1: Quem Somos no topo à esquerda + bloco do manifesto centralizado na página com texto alinhado à esquerda */}
        <Reveal className="pb-12 sm:pb-16 border-b border-border/70">
          <div className="mb-8 sm:mb-10">
            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-primary block">
              Quem Somos
            </span>
            <div className="mt-3 h-0.5 w-10 bg-yellow-500 dark:bg-yellow-300" />
          </div>

          <div className="max-w-4xl mx-auto">
            <p className="text-2xl sm:text-3xl lg:text-[2.15rem] font-medium tracking-[-0.02em] leading-[1.35] text-foreground text-left">
              A{" "}
              <Image
                src={logoCompletaLight}
                alt="Suporte In Tech"
                className="inline-block h-[1.18em] w-auto align-[-0.18em] mx-1 dark:hidden"
              />
              <Image
                src={logoCompletaDark}
                alt="Suporte In Tech"
                className="hidden h-[1.18em] w-auto align-[-0.18em] mx-1 dark:inline-block"
              />{" "}
              nasceu para resolver um problema comum:{" "}
              <span className="text-yellow-500 dark:text-yellow-300 font-semibold">
                empresas que dependem de tecnologia, mas não têm com quem contar quando ela falha.
              </span>
            </p>
          </div>
        </Reveal>

        {/* Bloco 2: Posicionamento + 4 pilares em grade arquitetônica reta (mesma linguagem dos cards de serviços) */}
        <div className="pt-12 sm:pt-14">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-[1.15] text-foreground">
                Parceiro técnico, não só fornecedor.
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground max-w-2xl">
                <span className="text-foreground font-medium">
                  Infraestrutura e software na mesma mão.
                </span>{" "}
                Quem desenha a nuvem entende o código que roda nela — sem jogo de empurra entre fornecedores.
              </p>
            </div>

            <a
              href="#servicos"
              className="group shrink-0 inline-flex items-center gap-2.5 text-sm font-semibold text-foreground hover:text-yellow-500 dark:hover:text-yellow-300 transition-colors"
            >
              <span>Ver o que fazemos na prática</span>
              <span className="flex items-center justify-center size-7 bg-foreground text-background group-hover:bg-yellow-500 dark:group-hover:bg-yellow-300 group-hover:text-neutral-950 transition-colors rounded-none">
                <ArrowDownRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </span>
            </a>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-border/70 divide-y sm:divide-y-0 lg:divide-x divide-border/70">
            {principles.map((p, i) => (
              <Reveal
                key={p.title}
                delay={i * 60}
                className={cn(
                  "group relative p-6 sm:p-7 transition-colors duration-300 hover:bg-foreground/[0.025]",
                  i === 1 && "sm:border-l lg:border-l-0 border-border/70",
                  i >= 2 && "sm:border-t lg:border-t-0 border-border/70",
                  i === 3 && "sm:border-l lg:border-l-0 border-border/70"
                )}
              >
                <span className="absolute top-0 left-0 h-0.5 w-0 bg-foreground transition-all duration-300 group-hover:w-full" />
                <span className="font-mono text-xs text-muted-foreground/70 transition-colors group-hover:text-foreground block mb-5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-base font-semibold tracking-tight leading-snug text-foreground">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {p.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
