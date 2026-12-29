import type { Imagem } from "@/content/imagens";
import { cn } from "@/lib/utils";

/** Imagem com espaço reservado; carrega sob demanda, exceto quando `prioridade`. */
export function Foto({
  imagem,
  className,
  prioridade = false,
}: {
  imagem: Imagem;
  className?: string;
  prioridade?: boolean;
}) {
  return (
    <img
      src={imagem.src}
      alt={imagem.alt}
      width={imagem.largura}
      height={imagem.altura}
      decoding="async"
      {...(prioridade ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      className={cn("size-full object-cover", className)}
    />
  );
}
