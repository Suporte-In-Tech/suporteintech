"use client";

import * as React from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export const COOKIE_CONSENT_STORAGE_KEY = "sit_cookie_consent";
export const COOKIE_CONSENT_EVENT = "sit-cookie-consent-change";

export function CookieBanner() {
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    // Verificar consentimento prévio salvo no localStorage
    try {
      const consent = localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
      if (!consent) {
        const timer = setTimeout(() => {
          setIsVisible(true);
        }, 800);
        return () => clearTimeout(timer);
      }
    } catch {
      // Falha ao acessar localStorage (ex: navegação privada restrita)
    }
  }, []);

  const handleConsent = (level: "all" | "essential") => {
    try {
      localStorage.setItem(
        COOKIE_CONSENT_STORAGE_KEY,
        JSON.stringify({ level, date: new Date().toISOString() })
      );
      window.dispatchEvent(
        new CustomEvent(COOKIE_CONSENT_EVENT, { detail: { level } })
      );
    } catch {
      // Ignore
    }
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Consentimento de Cookies e Privacidade"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-[400px] z-50 animate-in fade-in slide-in-from-bottom-5 duration-500"
    >
      <div className="relative rounded-none border border-border/80 bg-background/95 dark:bg-[#0d0d0d]/95 backdrop-blur-xl p-5 sm:p-6 shadow-2xl shadow-black/40 text-foreground">
        {/* Botão de Fechar Rápido (Assume essenciais) */}
        <button
          onClick={() => handleConsent("essential")}
          aria-label="Fechar aviso de cookies e manter apenas essenciais"
          className="absolute top-4 right-4 rounded-none p-1.5 text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors cursor-pointer"
        >
          <X className="size-4" />
        </button>

        {/* Cabeçalho */}
        <div className="pr-8 mb-3.5">
          <div className="flex items-center gap-2">
            <Cookie className="size-4 text-foreground shrink-0" strokeWidth={1.75} />
            <h3 className="text-sm font-semibold text-foreground tracking-tight">
              Privacidade & Cookies
            </h3>
          </div>
          <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Em conformidade com a LGPD
          </span>
        </div>

        {/* Descrição */}
        <p className="text-xs text-muted-foreground leading-relaxed mb-4">
          Usamos cookies essenciais para manter o site seguro e estável, além de métricas anônimas para entender o acesso aos nossos serviços.
        </p>

        {/* Links Legais */}
        <div className="flex items-center gap-3 text-[11px] text-muted-foreground mb-4 pb-4 border-b border-border/70">
          <Link
            href="/politica-de-privacidade"
            className="hover:text-foreground transition-colors underline underline-offset-4"
          >
            Política de Privacidade
          </Link>
          <span className="text-border">•</span>
          <Link
            href="/termos-de-uso"
            className="hover:text-foreground transition-colors underline underline-offset-4"
          >
            Termos de Uso
          </Link>
        </div>

        {/* Ações */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <Button
            size="sm"
            onClick={() => handleConsent("all")}
            className="w-full h-9 rounded-none text-xs font-semibold cursor-pointer shadow-none"
          >
            Aceitar todos
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleConsent("essential")}
            className="w-full h-9 rounded-none border-border/80 bg-transparent hover:bg-foreground/5 text-xs font-semibold cursor-pointer"
          >
            Apenas essenciais
          </Button>
        </div>
      </div>
    </aside>
  );
}

export default CookieBanner;
