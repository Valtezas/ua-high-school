import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

import type { Imagem } from "@/content/imagens";
import { cn } from "@/lib/utils";

import { Etiqueta, type CorEtiqueta } from "./Etiqueta";
import { Polaroid } from "./Polaroid";

const escuro = {
  sub: "text-primary-foreground/90",
  etiqueta: "amarelo",
  voltar: "border-primary-foreground/70 hover:bg-primary-foreground hover:text-foreground",
} as const;

const claro = {
  sub: "text-muted-foreground",
  etiqueta: "azul",
  voltar: "border-foreground hover:bg-foreground hover:text-background",
} as const;

const tons: Record<
  string,
  { fundo: string; sub: string; etiqueta: CorEtiqueta; voltar: string }
> = {
  azul: { fundo: "bg-primary text-primary-foreground", ...escuro },
  navy: { fundo: "bg-navy-deep text-primary-foreground", ...escuro },
  vermelho: { fundo: "bg-red-deep text-primary-foreground", ...escuro },
  amarelo: { fundo: "bg-gold text-foreground", ...claro, sub: "text-foreground/85", etiqueta: "escuro" },
  sakura: { fundo: "bg-sakura text-foreground", ...claro },
  ceu: { fundo: "bg-sky text-foreground", ...claro },
  creme: { fundo: "bg-gold-soft text-foreground", ...claro, etiqueta: "vermelho" },
  papel: { fundo: "bg-secondary text-foreground", ...claro },
};

export type TomHero = "azul" | "navy" | "vermelho" | "amarelo" | "sakura" | "ceu" | "creme" | "papel";

/** Abertura das páginas internas: caminho de volta à página inicial, título e imagem. */
export function PageHero({
  pagina,
  etiqueta,
  titulo,
  texto,
  tom,
  kanji,
  imagem,
  legenda,
  children,
}: {
  pagina: string;
  etiqueta: string;
  titulo: ReactNode;
  texto: string;
  tom: TomHero;
  kanji?: string;
  imagem?: Imagem;
  legenda?: string;
  /** Substitui a imagem por uma composição própria da página. */
  children?: ReactNode;
}) {
  const t = tons[tom] ?? { fundo: "bg-primary text-primary-foreground", ...escuro };

  return (
    <section className={cn("relative isolate overflow-hidden border-b-2 border-foreground pt-28 md:pt-36", t.fundo)}>
      <div aria-hidden="true" className="pontilhado absolute inset-0 -z-10 opacity-50" />
      {kanji && (
        <p
          lang="ja"
          aria-hidden="true"
          className="absolute -right-6 top-20 -z-10 font-display text-[11rem] font-extrabold leading-none opacity-10 sm:text-[17rem]"
        >
          {kanji}
        </p>
      )}
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 sm:px-8 sm:pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="min-w-0">
          <nav aria-label="Você está aqui" className="flex flex-wrap items-center gap-3 text-sm font-bold">
            <Link
              to="/"
              className={cn(
                "group inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 transition-colors",
                t.voltar,
              )}
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Página inicial
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="opacity-80">
              {pagina}
            </span>
          </nav>
          <Etiqueta cor={t.etiqueta} className="mt-8">
            {etiqueta}
          </Etiqueta>
          <h1 className="mt-5 text-[2.6rem] font-extrabold leading-[1.02] sm:text-6xl">{titulo}</h1>
          <p className={cn("mt-6 max-w-xl text-base leading-relaxed sm:text-lg", t.sub)}>{texto}</p>
        </div>
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          {children ??
            (imagem && (
              <Polaroid imagem={imagem} prioridade className="rotate-2" {...(legenda ? { legenda } : {})} />
            ))}
        </div>
      </div>
    </section>
  );
}
