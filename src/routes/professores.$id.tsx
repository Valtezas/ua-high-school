import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { Etiqueta } from "@/components/site/Etiqueta";
import { Provisorio } from "@/components/site/Provisorio";
import { Retrato } from "@/components/site/Retrato";
import { docentes } from "@/content/professores";
import { cabecalho } from "@/content/seo";

export const Route = createFileRoute("/professores/$id")({
  loader: ({ params }) => {
    const indice = docentes.findIndex((d) => d.id === params.id);
    const docente = docentes[indice];
    if (!docente) throw notFound();
    return { docente, numero: indice + 1 };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      const base = cabecalho("Corpo docente — U.A. High School", "Perfil de professor da U.A. High School.");
      return { meta: [...base.meta, { name: "robots", content: "noindex" }] };
    }
    const nome = loaderData.docente.nome ?? `Docente ${loaderData.numero}`;
    return cabecalho(
      `${nome} — Corpo docente da U.A. High School`,
      `Perfil de ${nome}: disciplina, especializações, formação acadêmica e biografia.`,
    );
  },
  component: Perfil,
  notFoundComponent: SemPerfil,
  errorComponent: ErroPerfil,
});

function Aviso({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <div className="mx-auto max-w-2xl px-5 pb-24 pt-44 text-center sm:px-8">
      <h1 className="text-4xl sm:text-5xl">{titulo}</h1>
      <p className="mt-4 text-muted-foreground">{texto}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          to="/professores"
          className="rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground"
        >
          Ver o corpo docente
        </Link>
        <Link to="/" className="rounded-full border-2 border-foreground px-6 py-3 text-sm font-bold">
          Página inicial
        </Link>
      </div>
    </div>
  );
}

function SemPerfil() {
  return <Aviso titulo="Perfil não encontrado" texto="Não existe uma ficha de professor neste endereço." />;
}

function ErroPerfil({ error }: ErrorComponentProps) {
  console.error(error);
  return <Aviso titulo="Não foi possível abrir este perfil" texto="Tente novamente em instantes." />;
}

function Lista({ itens }: { itens: string[] }) {
  if (itens.length === 0) return <Provisorio>a definir</Provisorio>;
  return (
    <ul className="space-y-2">
      {itens.map((item) => (
        <li key={item} className="font-medium">
          {item}
        </li>
      ))}
    </ul>
  );
}

function Perfil() {
  const { docente, numero } = Route.useLoaderData();

  return (
    <div className="caderno bg-secondary pb-20 pt-28 md:pt-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <nav aria-label="Você está aqui" className="flex flex-wrap items-center gap-3 text-sm font-bold">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-card px-4 py-2 transition-colors hover:bg-foreground hover:text-background"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Página inicial
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/professores" className="underline decoration-gold decoration-2 underline-offset-4">
            Corpo docente
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="opacity-80">
            Ficha {numero}
          </span>
        </nav>

        <article className="mt-10 grid gap-10 rounded-lg border-2 border-foreground bg-card p-6 shadow-pop sm:p-10 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-14">
          <div className="relative mx-auto w-full max-w-xs">
            <span
              aria-hidden="true"
              className="absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-3 bg-gold/85"
            />
            <Retrato
  src={docente.imagem}
  alt={`Retrato de ${docente.nome ?? "professor"}`}
  className="-rotate-2 rounded-md border-2 border-foreground"
/>
            <p className="mt-5 text-center font-hand text-2xl leading-none text-red">
              ficha nº {String(numero).padStart(2, "0")}
            </p>
          </div>

          <div className="min-w-0">
            <Etiqueta cor="azul">{docente.disciplina ?? "Matéria em breve"}</Etiqueta>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] sm:text-5xl">
              {docente.nome ?? `Professor(a) ${String(numero).padStart(2, "0")}`}
            </h1>
            <p className="mt-3 text-muted-foreground">{docente.departamento ?? "Departamento em breve"}</p>
            {!docente.nome && (
              <p className="mt-4">
                <Provisorio>Ficha sendo preenchida</Provisorio>
              </p>
            )}

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <section>
                <h2 className="text-xl">Especializações</h2>
                <div className="mt-3">
                  <Lista itens={docente.especializacoes} />
                </div>
              </section>
              <section>
                <h2 className="text-xl">Formação acadêmica</h2>
                <div className="mt-3">
                  <Lista itens={docente.formacao} />
                </div>
              </section>
            </div>

            <section className="mt-8 border-t-2 border-dashed border-foreground/30 pt-8">
              <h2 className="text-xl">Biografia</h2>
              <div className="mt-3 leading-relaxed text-muted-foreground">
                {docente.biografia ?? <Provisorio>Trajetória e atuação: a definir</Provisorio>}
              </div>
            </section>

            <Link
              to="/professores"
              className="group mt-10 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Todos os professores
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
