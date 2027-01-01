"use client";

import * as React from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface CardItem {
  id: string;
  category: string;
  title: ReactNode;
  bgColor: string;
  description?: string;
  explanation: string;
  features?: string[];
  pattern: "purple" | "crimson" | "indigo" | "emerald";
}

function CardWireframePattern({ variant }: { variant: CardItem["pattern"] }) {
  const stroke = "rgba(255, 255, 255, 0.28)";
  switch (variant) {
    case "purple":
      return (
        <svg
          viewBox="0 0 360 540"
          fill="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full pointer-events-none transition-transform duration-700 group-hover:scale-105"
          preserveAspectRatio="xMidYMid slice"
        >
          <path d="M-20 230 H120" stroke={stroke} strokeWidth="1" />
          <path d="M-20 230 L90 340" stroke={stroke} strokeWidth="1" />
          <path d="M40 355 C45 250 185 205 275 260" stroke={stroke} strokeWidth="1" />
          <circle cx="248" cy="360" r="76" stroke={stroke} strokeWidth="1" />
          <path d="M132 325 H182 A35 35 0 0 1 147 360 H132 Z" stroke={stroke} strokeWidth="1" />
          <path d="M-20 415 H172" stroke={stroke} strokeWidth="1" />
          <circle cx="332" cy="275" r="88" stroke={stroke} strokeWidth="1" />
          <path d="M312 405 L380 510" stroke={stroke} strokeWidth="1" />
          <path d="M190 540 L262 435" stroke={stroke} strokeWidth="1" />
        </svg>
      );
    case "crimson":
      return (
        <svg
          viewBox="0 0 360 540"
          fill="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full pointer-events-none transition-transform duration-700 group-hover:scale-105"
          preserveAspectRatio="xMidYMid slice"
        >
          <path d="M72 225 L-20 365" stroke={stroke} strokeWidth="1" />
          <path d="M72 225 L380 225" stroke={stroke} strokeWidth="1" />
          <path d="M150 330 C180 245 310 240 330 322 C350 415 260 455 195 408 C145 368 130 378 150 330 Z" stroke={stroke} strokeWidth="1" />
          <path d="M210 225 V270" stroke={stroke} strokeWidth="1" />
          <path d="M18 375 H148" stroke={stroke} strokeWidth="1" />
          <path d="M18 375 L-10 495" stroke={stroke} strokeWidth="1" />
          <path d="M170 392 V540" stroke={stroke} strokeWidth="1" />
          <path d="M315 398 L380 455" stroke={stroke} strokeWidth="1" />
          <path d="M0 295 A70 70 0 0 1 12 435" stroke={stroke} strokeWidth="1" />
        </svg>
      );
    case "indigo":
      return (
        <svg
          viewBox="0 0 360 540"
          fill="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full pointer-events-none transition-transform duration-700 group-hover:scale-105"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="105" cy="345" r="88" stroke={stroke} strokeWidth="1" />
          <circle cx="255" cy="395" r="66" stroke={stroke} strokeWidth="1" />
          <path d="M-10 255 H370" stroke={stroke} strokeWidth="1" />
          <path d="M195 255 L290 505" stroke={stroke} strokeWidth="1" />
          <path d="M105 255 V540" stroke={stroke} strokeWidth="1" />
          <path d="M255 329 C310 290 360 305 380 270" stroke={stroke} strokeWidth="1" />
          <path d="M0 465 Q130 420 220 540" stroke={stroke} strokeWidth="1" />
        </svg>
      );
    case "emerald":
      return (
        <svg
          viewBox="0 0 360 540"
          fill="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full pointer-events-none transition-transform duration-700 group-hover:scale-105"
          preserveAspectRatio="xMidYMid slice"
        >
          <path d="M-20 340 Q100 230 220 340 T420 300" stroke={stroke} strokeWidth="1" />
          <circle cx="275" cy="295" r="78" stroke={stroke} strokeWidth="1" />
          <path d="M135 230 V540" stroke={stroke} strokeWidth="1" />
          <path d="M0 435 H370" stroke={stroke} strokeWidth="1" />
          <circle cx="85" cy="435" r="54" stroke={stroke} strokeWidth="1" />
          <path d="M275 373 L360 540" stroke={stroke} strokeWidth="1" />
          <path d="M20 250 L135 325" stroke={stroke} strokeWidth="1" />
        </svg>
      );
  }
}

const cards: CardItem[] = [
  {
    id: "1",
    category: "CLOUD & ARQUITETURA EM NUVEM",
    title: (
      <>
        Estruturação de
        <br />
        Cloud Computing
      </>
    ),
    description: "Migração para AWS, GCP e Cloudflare, infraestrutura como código e controle real de custos em nuvem.",
    explanation: "Desenhamos e operamos ambientes em nuvem pensados para aguentar pico de acesso sem estourar a fatura no fim do mês (FinOps).",
    features: [
      "Arquitetura e migração sem parada",
      "Infraestrutura como Código (IaC) e CI/CD",
      "Bancos gerenciados, backups e failover",
      "Redução e controle contínuo de custos",
    ],
    bgColor: "bg-[#460073]",
    pattern: "purple",
  },
  {
    id: "2",
    category: "ENGENHARIA DE SOFTWARE",
    title: (
      <>
        Desenvolvimento
        <br />
        Web & Aplicações
      </>
    ),
    description: "Sites rápidos, portais e sistemas internos feitos sob medida, com código limpo e fácil de evoluir.",
    explanation: "Projetos web construídos do zero — do site institucional ao sistema operacional interno — sem template pesado e sem depender de remendos.",
    features: [
      "Sites institucionais, portais e landing pages",
      "Sistemas internos, painéis e backoffices",
      "APIs REST e integração com bancos de dados",
      "SEO técnico e carregamento rápido",
    ],
    bgColor: "bg-[#E0002B]",
    pattern: "crimson",
  },
  {
    id: "3",
    category: "INTELIGÊNCIA ARTIFICIAL & MCP",
    title: (
      <>
        Criação de MCPs &
        <br />
        Agentes de IA
      </>
    ),
    description: "Servidores MCP próprios para conectar modelos de IA aos bancos, APIs e rotinas da sua empresa.",
    explanation: "Implementação do padrão Model Context Protocol (MCP) para que agentes de IA consultem e operem sistemas internos com permissão controlada.",
    features: [
      "Servidores MCP customizados",
      "Integração segura a bancos e APIs internas",
      "Ferramentas auditáveis para agentes de IA",
      "Sandboxing e controle fino de permissões",
    ],
    bgColor: "bg-[#0B2D82]",
    pattern: "indigo",
  },
  {
    id: "4",
    category: "AUTOMAÇÃO & OPERAÇÕES",
    title: (
      <>
        Automações
        <br />
        com IA
      </>
    ),
    description: "Fluxos entre WhatsApp, CRM, ERP e backoffice que tiram trabalho manual da equipe e rodam 24/7.",
    explanation: "Conectamos seus sistemas com IA, webhooks e regras determinísticas para acelerar triagem, cadastros e relatórios — com log de cada execução.",
    features: [
      "Triagem e atendimento assistido por IA",
      "Integração entre WhatsApp, CRM, ERP e planilhas",
      "Leitura de documentos, extração e alertas",
      "Logs completos e fallback determinístico",
    ],
    bgColor: "bg-[#005B52]",
    pattern: "emerald",
  },
];

const arrowClass =
  "shrink-0 grid place-items-center size-9 sm:size-12 lg:size-14 rounded-full border border-border bg-background/80 backdrop-blur-md text-foreground shadow-lg transition-all duration-300 hover:scale-110 hover:bg-foreground hover:text-background disabled:opacity-30 disabled:pointer-events-none cursor-pointer";

export function AppleCardCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(true);
  const [flippedCards, setFlippedCards] = React.useState<Record<string, boolean>>({});
  const dragStartPos = React.useRef<{ x: number; y: number } | null>(null);

  React.useEffect(() => {
    if (!api) return;
    const update = () => {
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    };
    update();
    api.on("select", update);
    api.on("reInit", update);
    api.on("scroll", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
      api.off("scroll", update);
    };
  }, [api]);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartPos.current = { x: e.clientX, y: e.clientY };
  };

  const handleCardClick = (id: string, e: React.MouseEvent) => {
    if (dragStartPos.current) {
      const dx = Math.abs(e.clientX - dragStartPos.current.x);
      const dy = Math.abs(e.clientY - dragStartPos.current.y);
      if (dx > 10 || dy > 10) {
        return; // Detecção de arraste no carrossel para não alternar o card
      }
    }
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section id="servicos" className="w-full max-w-full py-16 sm:py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="px-6 sm:px-8 lg:px-12 mb-8 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-primary mb-2 block">
              Soluções Especializadas
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Nossos Serviços
            </h2>
          </div>
          <p className="text-muted-foreground text-sm sm:text-base max-w-md">
            Toque em qualquer card para ver o que entregamos na prática em cada frente.
          </p>
        </div>

        {/* Card Strip com Setas Flutuantes */}
        <div className="relative w-full">
          {/* Seta Flutuante Esquerda */}
          <button
            id="services-carousel-prev"
            type="button"
            onClick={() => api?.scrollPrev()}
            disabled={!canScrollPrev}
            aria-label="Serviço anterior"
            className={cn(
              arrowClass,
              "absolute left-2 sm:left-4 lg:left-6 top-1/2 -translate-y-1/2 z-30"
            )}
          >
            <ArrowLeft className="size-4 sm:size-5" />
          </button>

          {/* Carousel ocupando toda a largura */}
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              dragFree: false,
              breakpoints: {
                "(min-width: 640px)": {
                  align: "start",
                  containScroll: "trimSnaps",
                  dragFree: true,
                },
              },
            }}
            className="w-full"
          >
            <CarouselContent className="ml-0 sm:-ml-6 pl-0 sm:pl-8 lg:pl-12 pr-0 py-4">
              {cards.map((card) => {
                const isFlipped = !!flippedCards[card.id];

                return (
                  <CarouselItem
                    key={card.id}
                    className="basis-full sm:basis-auto flex justify-center sm:block pl-0 sm:pl-6 sm:last:pr-8 lg:last:pr-12"
                  >
                    <div
                      onPointerDown={handlePointerDown}
                      onClick={(e) => handleCardClick(card.id, e)}
                      className={cn(
                        "group relative w-[280px] h-[480px] sm:w-[325px] sm:h-[510px] lg:w-[360px] lg:h-[540px] border border-white/10 overflow-hidden rounded-none cursor-pointer shadow-lg hover:shadow-2xl select-none transition-all duration-300",
                        card.bgColor
                      )}
                    >
                      {/* FACE 1: COR SÓLIDA EDITORIAL COM WIREFRAME GEOMÉTRICO */}
                      <div
                        className={cn(
                          "absolute inset-0 flex flex-col justify-between p-5 sm:p-6 lg:p-7 transition-all duration-500 ease-in-out",
                          isFlipped
                            ? "opacity-0 scale-95 pointer-events-none -translate-y-3"
                            : "opacity-100 scale-100 pointer-events-auto translate-y-0"
                        )}
                      >
                        <CardWireframePattern variant={card.pattern} />

                        {/* Título e Breve Descrição */}
                        <div className="relative z-10 flex flex-col gap-2 sm:gap-2.5 text-white">
                          <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight leading-tight">
                            {card.title}
                          </h3>
                          {card.description && (
                            <p className="text-xs sm:text-sm text-white/85 font-normal leading-relaxed line-clamp-3 mt-1">
                              {card.description}
                            </p>
                          )}
                        </div>

                        {/* Botão Inferior com indicação de clique */}
                        <div className="relative z-10 flex items-center justify-between pt-4">
                          <span className="text-xs text-white/90 font-medium tracking-wide">
                            Toque para saber mais
                          </span>
                          <Button
                            size="icon"
                            type="button"
                            className="h-10 w-10 sm:h-11 sm:w-11 rounded-none shadow-md bg-white hover:bg-neutral-100 cursor-pointer flex items-center justify-center transition-transform group-hover:scale-105"
                            aria-label="Ver explicação do serviço"
                          >
                            <ArrowUpRight className="h-5 w-5 text-neutral-900 transition-transform duration-300 group-hover:rotate-45 will-change-transform" />
                          </Button>
                        </div>
                      </div>

                      {/* FACE 2: EXPLICAÇÃO DETALHADA */}
                      <div
                        className={cn(
                          "absolute inset-0 flex flex-col justify-between p-5 sm:p-6 lg:p-7 bg-[#121212] text-white transition-all duration-500 ease-in-out border border-white/10 rounded-none",
                          isFlipped
                            ? "opacity-100 scale-100 pointer-events-auto translate-y-0"
                            : "opacity-0 scale-105 pointer-events-none translate-y-3"
                        )}
                      >
                        {/* Gradiente radial sutil de acabamento */}
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent pointer-events-none" />

                        {/* Área Superior de Conteúdo */}
                        <div className="relative z-10 flex flex-col gap-2 sm:gap-2.5">
                          {/* Categoria / Tag Superior */}
                          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-neutral-400">
                            {card.category}
                          </span>

                          {/* Título Principal */}
                          <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white tracking-tight leading-snug">
                            {card.title}
                          </h3>

                          {/* Explicação breve do serviço */}
                          <p className="text-xs sm:text-[13px] lg:text-sm text-neutral-300 leading-relaxed font-normal">
                            {card.explanation}
                          </p>

                          {/* Lista de Recursos / Escopo do Serviço */}
                          {card.features && card.features.length > 0 && (
                            <ul className="flex flex-col gap-1.5 sm:gap-2 mt-1 sm:mt-2 pt-2.5 sm:pt-3 border-t border-white/10">
                              {card.features.map((feature, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-[11px] sm:text-xs lg:text-sm text-neutral-300 leading-snug">
                                  <span className="size-1.5 rounded-full bg-white shrink-0 mt-1 shadow-xs" />
                                  <span>{feature}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                        {/* Rodapé / Barra de Ação (Com "Voltar") */}
                        <div className="relative z-10 flex items-center justify-start pt-3 sm:pt-4 border-t border-white/10 mt-auto">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setFlippedCards((prev) => ({ ...prev, [card.id]: false }));
                            }}
                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors cursor-pointer"
                          >
                            <ArrowLeft className="size-3.5" />
                            <span>Voltar</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                );
              })}

            </CarouselContent>
          </Carousel>

          {/* Seta Flutuante Direita */}
          <button
            id="services-carousel-next"
            type="button"
            onClick={() => api?.scrollNext()}
            disabled={!canScrollNext}
            aria-label="Próximo serviço"
            className={cn(
              arrowClass,
              "absolute right-2 sm:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-30"
            )}
          >
            <ArrowRight className="size-4 sm:size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default AppleCardCarousel;
