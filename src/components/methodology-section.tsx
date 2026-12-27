"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { METHODOLOGY_STEPS } from "@/lib/methodology-steps";

const Timeline = dynamic(() => import("@/components/ui/timeline"), {
  ssr: false,
  loading: () => (
    <div
      id="como-trabalhamos"
      className="h-[300vh] w-full bg-background"
      aria-hidden="true"
    />
  ),
});

export function MethodologySection() {
  return (
    <div className="w-full">
      {/* Cabeçalho da Metodologia - Mesma estrutura e alinhamento de Nossos Serviços */}
      <section className="w-full pt-16 sm:pt-24 pb-8 sm:pb-12 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="px-6 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-primary mb-2 block">
                Como Trabalhamos
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
                Metodologia & Processos
              </h2>
            </div>
            <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed max-w-md">
              Nossa esteira técnica combina rigor de engenharia com agilidade corporativa. Acompanhe o passo a passo da jornada que garante entregas com zero downtime e máxima estabilidade.
            </p>
          </div>
        </div>

        {/* Estrutura semântica SSR para indexação integral das 7 etapas pelos motores de busca */}
        <ol className="sr-only">
          {METHODOLOGY_STEPS.map((item) => (
            <li key={item.id}>
              <h3>
                {item.year}. {item.month}
              </h3>
              <p>{item.content}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Trilha Técnica Vertical Interativa com Scroll Pinned */}
      <Timeline
        title="Metodologia & Processos"
        periodLabel="Metodologia & Processo — SuporteInTech"
      />
    </div>
  );
}

export default MethodologySection;
