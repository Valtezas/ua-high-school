
import { cn } from "@/lib/utils";

type RetratoProps = {
  src?: string | undefined;
  alt?: string;
  className?: string;
};

/** Espaço para o retrato de um profissional. */
export function Retrato({
  src,
  alt = "Retrato do profissional",
  className,
}: RetratoProps) {
  return (
    <div
      className={cn(
        "slot-pattern flex aspect-[4/5] items-center justify-center overflow-hidden bg-secondary text-primary",
        className,
      )}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="font-hand text-xl">
          foto em breve
        </span>
      )}
    </div>
  );
}
