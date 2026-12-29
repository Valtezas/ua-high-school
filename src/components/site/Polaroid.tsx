import type { Imagem } from "@/content/imagens";
import { cn } from "@/lib/utils";

import { Foto } from "./Foto";

/** Foto em moldura branca, presa com fita e com legenda escrita à mão. */
export function Polaroid({
  imagem,
  legenda,
  className,
  proporcao = "aspect-[4/3]",
  prioridade = false,
}: {
  imagem: Imagem;
  legenda?: string;
  className?: string;
  proporcao?: string;
  prioridade?: boolean;
}) {
  return (
    <figure
      className={cn(
        "relative rounded-md border-2 border-foreground bg-card p-3 text-foreground shadow-pop",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-3 bg-gold/85"
      />
      <div className="overflow-hidden rounded-sm">
        <Foto imagem={imagem} className={proporcao} prioridade={prioridade} />
      </div>
      {legenda && (
        <figcaption className="px-1 pt-2 text-center font-hand text-2xl leading-tight">
          {legenda}
        </figcaption>
      )}
    </figure>
  );
}
