import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { PageHero } from "@/components/site/PageHero";
import { Polaroid } from "@/components/site/Polaroid";
import { Provisorio } from "@/components/site/Provisorio";
import { Reveal } from "@/components/site/Reveal";
import { TituloSecao } from "@/components/site/TituloSecao";
import { imagens } from "@/content/imagens";
import { fichaEscola, valores } from "@/content/paginas";
import { cabecalho } from "@/content/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/instituicao")({
  head: () =>
    cabecalho(
      "A instituição — U.A. High School",
      "Conheça a U.A. High School: o que somos, os valores que guiam a escola e o campus onde se formam os heróis de amanhã.",
    ),
  component: Instituicao,
});

const coresValor = [
  "bg-primary text-primary-foreground",
  "bg-gold text-foreground",
  "bg-red text-primary-foreground",
  "bg-teal text-foreground",
];

function Instituicao() {
  return (
    <>
      <PageHero
        pagina="A instituição"
        etiqueta="Quem somos"
        titulo={
          <>
            Uma escola inteira dedicada a <span className="text-gold">ir além</span>.
          </>
        }
        texto="A U.A. é um colégio de ensino médio com um propósito raro: formar os heróis que vão cuidar das pessoas. E, no caminho, formar gente boa de conviver."
        tom="azul"
        kanji="校"
        imagem={imagens.fachada}
        legenda="o edifício principal"
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <TituloSecao etiqueta="A nossa história">
              Prestígio se constrói <span className="marca-texto">todos os dias</span>.
            </TituloSecao>
            <Reveal className="mt-7 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                A reputação da U.A. vem do que acontece aqui dentro: aulas exigentes, treinos de
                verdade e turmas que aprendem a contar umas com as outras.
              </p>
              <p>
                Cada geração deixa alguma coisa para a seguinte. É assim que uma escola vira
                tradição sem deixar de ser um lugar jovem.
              </p>
              <p>
                <Provisorio>Os marcos da nossa história chegam em breve</Provisorio>
              </p>
            </Reveal>
          </div>

          <Reveal delay={120} className="relative">
            <div className="caderno rotate-1 rounded-lg border-2 border-foreground bg-card p-7 shadow-papel sm:p-9">
              <p className="font-hand text-3xl leading-none text-red">ficha da escola</p>
              <dl className="mt-6 divide-y divide-dashed divide-foreground/30">
                {fichaEscola.map((item) => (
                  <div key={item.rotulo} className="grid gap-1 py-3 sm:grid-cols-[8rem_minmax(0,1fr)]">
                    <dt className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
                      {item.rotulo}
                    </dt>
                    <dd className="font-medium">
                      {item.valor ?? <Provisorio>Em breve</Provisorio>}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y-2 border-foreground bg-sky py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <TituloSecao etiqueta="No que acreditamos" cor="azul">
            Quatro ideias que cabem em qualquer mochila.
          </TituloSecao>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {valores.map((v, i) => (
              <li key={v.titulo}>
                <Reveal
                  delay={i * 90}
                  className={cn(
                    "h-full rounded-lg border-2 border-foreground p-6 shadow-papel",
                    i % 2 === 0 ? "-rotate-1" : "rotate-1",
                    coresValor[i] ?? "bg-card",
                  )}
                >
                  <p className="font-display text-5xl font-extrabold opacity-40">0{i + 1}</p>
                  <h3 className="mt-4 text-2xl">{v.titulo}</h3>
                  <p className="mt-2 leading-relaxed">{v.texto}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <TituloSecao
            etiqueta="O campus"
            texto="Torres de vidro, corredores cheios de luz e espaço de sobra para estudar, treinar e jogar conversa fora."
          >
            Um lugar que dá vontade de <span className="rabisco">ficar</span>.
          </TituloSecao>
          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
            <Reveal>
              <Polaroid imagem={imagens.corredor} legenda="corredores ao pôr do sol" className="-rotate-2" />
            </Reveal>
            <Reveal delay={100} className="md:mt-10">
              <Polaroid imagem={imagens.biblioteca} legenda="a biblioteca" className="rotate-1" />
            </Reveal>
            <Reveal delay={200}>
              <Polaroid imagem={imagens.refeitorio} legenda="hora do almoço" className="rotate-2" />
            </Reveal>
          </div>
          <div className="mt-14 flex flex-wrap gap-4">
            <Link
              to="/cursos"
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Conheça os cursos
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/vida-estudantil"
              className="inline-flex items-center rounded-full border-2 border-foreground px-7 py-4 text-sm font-bold transition-colors hover:bg-foreground hover:text-background"
            >
              Veja a vida na U.A.
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
