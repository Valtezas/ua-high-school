import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { PageHero } from "@/components/site/PageHero";
import { Provisorio } from "@/components/site/Provisorio";
import { Retrato } from "@/components/site/Retrato";
import { Reveal } from "@/components/site/Reveal";
import { TituloSecao } from "@/components/site/TituloSecao";
import { docentes, equipeInstitucional } from "@/content/professores";
import { cabecalho } from "@/content/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/professores/")({
  head: () =>
    cabecalho(
      "Corpo docente — U.A. High School",
      "Os professores e a equipe institucional da U.A. High School: disciplinas, especializações, formação e trajetória.",
    ),
  component: Professores,
});

function Professores() {
  return (
    <>
      <PageHero
        pagina="Corpo docente"
        etiqueta="Professores"
        titulo={
          <>
            Quem ensina também já esteve <span className="marca-texto">do seu lado</span> da sala.
          </>
        }
        texto="Por trás de cada turma há profissionais que acompanham, cobram e torcem. Aqui você vai conhecer quem são, o que ensinam e de onde vêm."
        tom="ceu"
        kanji="師"
      >
        <div aria-hidden="true" className="flex items-end justify-center">
          <Retrato className="w-2/5 -rotate-6 rounded-md border-2 border-foreground shadow-pop" />
          <Retrato className="z-10 -mx-6 w-2/5 rounded-md border-2 border-foreground bg-gold-soft shadow-pop" />
          <Retrato className="w-2/5 rotate-6 rounded-md border-2 border-foreground shadow-pop" />
        </div>
      </PageHero>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <TituloSecao
            etiqueta="Os professores"
            cor="azul"
            texto="Cada ficha abre a página individual do professor, com especializações, formação e biografia."
          >
            Sala dos professores.
          </TituloSecao>
          <p className="mt-6">
        
          </p>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {docentes.map((d, i) => (
              <li key={d.id}>
                <Reveal delay={(i % 3) * 90} className="h-full">
                  <Link
                    to="/professores/$id"
                    params={{ id: d.id }}
                    className={cn(
                      "group block h-full overflow-hidden rounded-lg border-2 border-foreground bg-card shadow-pop transition-transform hover:-translate-y-1",
                      i % 2 === 0 ? "hover:-rotate-1" : "hover:rotate-1",
                    )}
                  >
                    <Retrato  src={d.imagem}
  alt={`Retrato de ${d.nome ?? "professor"}`}
  className="aspect-[4/3] border-b-2 border-foreground"
/>
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 p-6">
                      <div className="min-w-0">
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-red">
                          {d.disciplina ?? "Matéria em breve"}
                        </p>
                        <h3 className="mt-2 text-2xl">{d.nome ?? `Professor(a) ${String(i + 1).padStart(2, "0")}`}</h3>
                        <p className="mt-2 text-sm text-muted-foreground">
                          {d.departamento ?? "Departamento em breve"}
                        </p>
                      </div>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t-2 border-foreground bg-gold-soft py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <TituloSecao etiqueta="Equipe institucional" cor="vermelho">
            Quem faz a escola funcionar.
          </TituloSecao>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {equipeInstitucional.map((e, i) => (
              <li key={e.area}>
                <Reveal delay={i * 100} className="h-full rounded-lg border-2 border-foreground bg-card p-7">
                  <h3 className="text-2xl">{e.area}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{e.texto}</p>
                  <p className="mt-4">
                    <p className="mt-2 font-bold text-primary">  
                      {e.responsavel} </p>
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}