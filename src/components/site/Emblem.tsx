import { cn } from "@/lib/utils";

/** Monograma "UA" redesenhado a partir do emblema de referência. */
export function Emblem({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 70"
      className={cn("h-9 w-auto", className)}
      fill="currentColor"
      fillRule="evenodd"
      aria-hidden="true"
    >
      <path d="M2 4H26L24 6V56H76V6L74 4H98L96 6V58L90 66H10L4 58V6Z" />
      <path d="M43 4H57L74 52H31ZM46.5 10L39.3 33H56.5ZM38 38H58.5L64 52H34.5Z" />
    </svg>
  );
}
