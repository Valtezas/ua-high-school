import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Etiqueta, type CorEtiqueta } from "./Etiqueta";
import { Reveal } from "./Reveal";

export function TituloSecao({
  etiqueta,
  children,
  texto,
  cor = "amarelo",
  claro = false,
  className,
}: {
  etiqueta: string;
  children: ReactNode;
  texto?: string;
  cor?: CorEtiqueta;
  /** Use em blocos de fundo escuro. */
  claro?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <Etiqueta cor={cor}>{etiqueta}</Etiqueta>
      <h2 className="mt-5 text-4xl leading-[1.08] sm:text-5xl">{children}</h2>
      {texto && (
        <p
          className={cn(
            "mt-5 leading-relaxed sm:text-lg",
            claro ? "text-primary-foreground/85" : "text-muted-foreground",
          )}
        >
          {texto}
        </p>
      )}
    </Reveal>
  );
}
