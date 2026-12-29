import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { Foto } from "@/components/site/Foto";
import { PageHero } from "@/components/site/PageHero";
import { Provisorio } from "@/components/site/Provisorio";
import { Reveal } from "@/components/site/Reveal";
import { TituloSecao } from "@/components/site/TituloSecao";
import { imagens } from "@/content/imagens";
import { departamentos } from "@/content/paginas";
import { cabecalho } from "@/content/seo";
import { pilares } from "@/content/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/cursos")({
  head: () =>
    cabecalho(
      "Cursos — U.A. High School",
      "Os quatro departamentos da U.A. High School: Heróis, Suporte, Gestão e Estudos Gerais. Veja o que se estuda em cada um.",
    ),
  component: Cursos,
});

const coresSigla = [
  "bg-primary text-primary-foreground",
  "bg-gold text-foreground",
  "bg-red text-primary-foreground",
  "bg-teal text-foreground",
];
const fotos = [imagens.treino, imagens.oficina, imagens.biblioteca, imagens.sala];

function Cursos() {
  return (
    <>
      <PageHero
        pagina="Cursos"
        etiqueta="Formação"
        titulo={
          <>
            Quatro caminhos. <span className="rabisco">Um</span> só campus.
          </>
        }
        texto="Na linha de frente, na oficina, nos bastidores ou nos livros: cada departamento tem o seu jeito de fazer a diferença, e todos dividem os mesmos corredores."
        tom="amarelo"
        kanji="学"
        imagem={imagens.sala}
        legenda="a sua carteira está esperando"
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <TituloSecao etiqueta="Os departamentos" cor="azul">
            Qual é a <span className="marca-texto">sua</span> letra?
          </TituloSecao>

          <ol className="mt-14 space-y-10 sm:space-y-14">
            {departamentos.map((d, i) => {
              const foto = fotos[i] ?? imagens.sala;
              return (
                <li key={d.sigla}>
                  <Reveal className="grid overflow-hidden rounded-lg border-2 border-foreground bg-card shadow-pop lg:grid-cols-2">
                    <div className={cn("relative min-h-56", i % 2 === 1 && "lg:order-2")}>
                      <Foto imagem={foto} className="absolute inset-0" />
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute left-5 top-5 flex size-20 -rotate-6 items-center justify-center rounded-full border-2 border-foreground font-display text-4xl font-extrabold",
                          coresSigla[i] ?? "bg-card",
                        )}
                      >
                        {d.sigla}
                      </span>
                    </div>
                    <div className="p-7 sm:p-10">
                      <h3 className="text-3xl">{d.nome}</h3>
                      <p className="mt-4 leading-relaxed text-muted-foreground">{d.texto}</p>
                      <p className="mt-6 font-hand text-2xl leading-none text-red">o que se estuda</p>
                      <ul className="mt-3 space-y-2">
                        {d.estudos.map((e) => (
                          <li key={e} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 font-medium">
                            <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                            {e}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-6">
                        <Provisorio>Turmas e grade em breve</Provisorio>
                      </p>
                      {i === 0 && (
                        <Link
                          to="/treinamento"
                          className="group mt-6 inline-flex items-center gap-3 font-bold text-primary"
                        >
                          <span className="border-b-2 border-gold pb-0.5">Veja o treinamento heroico</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      )}
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="bg-primary py-20 text-primary-foreground sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <TituloSecao etiqueta="Para todas as turmas" claro texto="Seja qual for a letra na porta da sala, três coisas não mudam.">
            O que todo estudante da U.A. leva para a vida.
          </TituloSecao>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {pilares.map((p, i) => (
              <li key={p.titulo}>
                <Reveal delay={i * 100} className="h-full rounded-lg bg-card p-7 text-foreground">
                  <p lang="ja" aria-hidden="true" className="font-display text-3xl font-bold text-primary">
                    {p.numero}
                  </p>
                  <h3 className="mt-4 text-2xl">{p.titulo}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{p.texto}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20">
        <Reveal className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <p className="font-hand text-3xl text-red">já escolheu?</p>
          <h2 className="mt-2 text-4xl sm:text-5xl">O próximo passo é o processo seletivo.</h2>
          <Link
            to="/admissoes"
            className="group mt-8 inline-flex items-center gap-3 rounded-full border-2 border-foreground bg-gold px-7 py-4 text-sm font-bold shadow-pop transition-transform hover:-translate-y-0.5"
          >
            Como entrar na U.A.
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
