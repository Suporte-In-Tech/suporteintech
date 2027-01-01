"use client";

import * as React from "react";
import Image from "next/image";
import { ShieldCheck, Handshake, FileText, ArrowDownRight } from "lucide-react";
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

const commitments = [
  {
    icon: ShieldCheck,
    title: "Segurança e LGPD",
    text: "Controle de acesso, backups testados e proteção desde o desenho.",
  },
  {
    icon: Handshake,
    title: "Relação de longo prazo",
    text: "Acompanhamento contínuo para antecipar gargalos antes da crise.",
  },
  {
    icon: FileText,
    title: "Transparência no papel",
    text: "Escopo, prazos e entregas registrados com clareza.",
  },
];

export function AboutSection() {
  return (
    <section id="sobre" className="w-full py-14 sm:py-20 bg-background border-y border-border/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Bloco 1: Quem Somos no topo à esquerda + bloco do manifesto centralizado na página com texto alinhado à esquerda */}
        <Reveal className="pb-10 sm:pb-14 border-b border-border/70">
          <div className="mb-7 sm:mb-9">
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

        {/* Bloco 2: Posicionamento enxuto + Princípios centralizados verticalmente */}
        <div className="py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Coluna esquerda */}
          <Reveal className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-[1.15] text-foreground">
              Parceiro técnico,
              <br />
              não só fornecedor.
            </h2>
            <div className="mt-4 h-0.5 w-10 bg-yellow-500 dark:bg-yellow-300" />
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-muted-foreground max-w-md">
              <span className="text-foreground font-medium">
                Infraestrutura e software na mesma mão.
              </span>{" "}
              Quem desenha a nuvem entende o código que roda nela — sem jogo de empurra entre fornecedores.
            </p>
            <a
              href="#servicos"
              className="group mt-7 inline-flex items-center gap-2.5 text-sm font-semibold text-foreground hover:text-yellow-500 dark:hover:text-yellow-300 transition-colors"
            >
              <span>Ver o que fazemos na prática</span>
              <span className="flex items-center justify-center size-6 bg-foreground text-background group-hover:bg-yellow-500 dark:group-hover:bg-yellow-300 group-hover:text-neutral-950 transition-colors rounded-none">
                <ArrowDownRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </span>
            </a>
          </Reveal>

          {/* Princípios */}
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground block mb-4">
              Como trabalhamos na prática
            </span>
            <ol className="divide-y divide-border/70 border-y border-border/70">
              {principles.map((p, i) => (
                <li key={p.title} className="py-4 sm:py-5">
                  <Reveal delay={i * 50} className="group grid grid-cols-[2.25rem_1fr] sm:grid-cols-[3rem_1fr] gap-2 items-baseline">
                    <span className="font-mono text-xs sm:text-sm text-muted-foreground/70 transition-colors group-hover:text-yellow-500 dark:group-hover:text-yellow-300">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold tracking-tight text-foreground">{p.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Compromissos */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border/70 border-t border-border/70">
          {commitments.map(({ icon: Icon, title, text }, i) => (
            <Reveal
              key={title}
              delay={i * 80}
              className="py-6 md:py-8 md:px-8 first:md:pl-0 last:md:pr-0"
            >
              <div className="flex items-center gap-2.5">
                <Icon className="size-4.5 text-foreground shrink-0" strokeWidth={1.75} />
                <h3 className="text-sm sm:text-base font-semibold text-foreground">{title}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
