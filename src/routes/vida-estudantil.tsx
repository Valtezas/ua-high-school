import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Palette, Sparkles, Trophy } from "lucide-react";

import { Adesivo } from "@/components/site/Adesivo";
import { Foto } from "@/components/site/Foto";
import { PageHero } from "@/components/site/PageHero";
import { Polaroid } from "@/components/site/Polaroid";
import { Provisorio } from "@/components/site/Provisorio";
import { Reveal } from "@/components/site/Reveal";
import { TituloSecao } from "@/components/site/TituloSecao";
import { imagens } from "@/content/imagens";
import { clubes, extracurriculares, festivais } from "@/content/paginas";
import { cabecalho } from "@/content/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/vida-estudantil")({
  head: () =>
    cabecalho(
      "Vida estudantil — U.A. High School",
      "Clubes, festivais, atividades extracurriculares, convivência e tradições: como é estudar na U.A. High School fora da sala de aula.",
    ),
  component: VidaEstudantil,
});

const iconesClube = [Palette, Trophy, BookOpen, Sparkles];
const coresClube = ["bg-sakura", "bg-sky", "bg-gold-soft", "bg-card"];

const convivencia = [
  { imagem: imagens.refeitorio, legenda: "refeitório: onde tudo se resolve", span: "md:col-span-7" },
  { imagem: imagens.terraco, legenda: "o terraço", span: "md:col-span-5" },
  { imagem: imagens.biblioteca, legenda: "silêncio (mais ou menos)", span: "md:col-span-5" },
  { imagem: imagens.entrada, legenda: "o caminho de todo dia", span: "md:col-span-7" },
];

function VidaEstudantil() {
  return (
    <>
      <PageHero
        pagina="Vida estudantil"
        etiqueta="Vida na U.A."
        titulo={
          <>
            Nem tudo aqui é sobre <span className="rabisco">salvar</span> o mundo.
          </>
        }
        texto="Tem clube depois da aula, festival para organizar, almoço que vira reunião de turma e amizade que começa no corredor. A U.A. também é isso."
        tom="creme"
        kanji="青"
      >
        <div className="relative mx-auto h-[23rem] max-w-md sm:h-[27rem]">
          <Polaroid
            imagem={imagens.festival}
            prioridade
            legenda="dia de festival!"
            className="absolute left-0 top-0 w-[68%] -rotate-6"
          />
          <Polaroid
            imagem={imagens.clube}
            legenda="sala do clube"
            className="absolute bottom-0 right-0 w-[62%] rotate-6"
          />
          <Adesivo className="absolute right-2 top-2 size-24 bg-primary">
            Plus
            <br />
            Ultra!
          </Adesivo>
        </div>
      </PageHero>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <TituloSecao
            etiqueta="Clubes estudantis"
            cor="azul"
            texto="Depois do último sinal, a escola muda de ritmo. Há espaço para todo tipo de interesse."
          >
            Ache a <span className="marca-texto">sua turma</span>.
          </TituloSecao>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {clubes.map((c, i) => {
              const Icone = iconesClube[i] ?? Sparkles;
              return (
                <li key={c.tipo}>
                  <Reveal
                    delay={i * 90}
                    className={cn(
                      "h-full rounded-lg border-2 border-foreground p-6 shadow-papel",
                      coresClube[i] ?? "bg-card",
                    )}
                  >
                    <span className="flex size-12 items-center justify-center rounded-full bg-foreground text-background">
                      <Icone className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-2xl">{c.tipo}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{c.texto}</p>
                  </Reveal>
                </li>
              );
            })}
          </ul>
          <p className="mt-8">
            <Provisorio>Inscrições e horários dos clubes em breve</Provisorio>
          </p>
        </div>
      </section>

      <section className="bg-primary py-20 text-primary-foreground sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative pb-6 pr-6">
            <div aria-hidden="true" className="absolute inset-0 left-6 top-6 rounded-lg bg-gold" />
            <div className="relative overflow-hidden rounded-lg border-2 border-foreground">
              <Foto imagem={imagens.festival} className="aspect-[4/3]" />
            </div>
          </Reveal>
          <div>
            <TituloSecao
              etiqueta="Festivais escolares"
              claro
              texto="São os dias em que o campus inteiro vira palco, e cada turma tem alguma coisa para mostrar."
            >
              O campus de cabeça para baixo.
            </TituloSecao>
            <ul className="mt-8 space-y-4">
              {festivais.map((f, i) => (
                <li key={f.titulo}>
                  <Reveal delay={i * 100} className="rounded-lg bg-card p-5 text-foreground">
                    <h3 className="text-xl">{f.titulo}</h3>
                    <p className="mt-1 text-muted-foreground">{f.texto}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
            <Link to="/eventos" className="group mt-8 inline-flex items-center gap-3 font-bold">
              <span className="border-b-2 border-gold pb-0.5">Veja o calendário de eventos</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <section className="caderno border-b-2 border-foreground bg-secondary py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <TituloSecao etiqueta="Atividades extracurriculares" cor="vermelho">
            Para quem sempre quer <span className="marca-texto">mais uma coisa</span>.
          </TituloSecao>
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {extracurriculares.map((e, i) => (
              <li key={e.titulo}>
                <Reveal delay={i * 100} className="h-full rounded-lg border-2 border-foreground bg-card p-7">
                  <p className="font-hand text-4xl leading-none text-red">{i + 1}.</p>
                  <h3 className="mt-3 text-2xl">{e.titulo}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{e.texto}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <TituloSecao
            etiqueta="Convivência"
            texto="As melhores conversas quase nunca acontecem na sala de aula. Estes são os lugares onde as turmas se misturam."
          >
            Onde a gente se encontra.
          </TituloSecao>
          <div className="mt-12 grid gap-5 md:grid-cols-12">
            {convivencia.map((c, i) => (
              <Reveal key={c.legenda} delay={(i % 2) * 100} className={c.span}>
                <figure className="group relative h-full overflow-hidden rounded-lg border-2 border-foreground">
                  <Foto
                    imagem={c.imagem}
                    className="aspect-[16/10] md:aspect-auto md:h-80"
                  />
                  <figcaption className="absolute bottom-4 left-4 -rotate-2 rounded-md bg-card px-3 py-1 font-hand text-2xl leading-tight">
                    {c.legenda}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t-2 border-foreground bg-sakura py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <TituloSecao
            etiqueta="Tradições da U.A."
            cor="vermelho"
            texto="Toda escola tem os seus costumes: os gritos de turma, as celebrações, as coisas que só quem estudou aqui entende."
          >
            Coisas que só a U.A. tem.
          </TituloSecao>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            <li>
              <Reveal className="h-full -rotate-1 rounded-lg border-2 border-foreground bg-gold p-7 shadow-papel">
                <p lang="ja" className="font-display text-2xl font-bold">
                  更に向こうへ
                </p>
                <h3 className="mt-2 text-4xl font-extrabold">Plus Ultra!</h3>
                <p className="mt-3 leading-relaxed">O lema da escola: ir sempre um pouco mais além.</p>
              </Reveal>
            </li>
            {[
  {
    titulo: "Desafio Plus Ultra",
    texto: "No início de cada ano letivo, os estudantes registram um objetivo pessoal. Ao final do período, a escola celebra aqueles que superaram seus próprios limites.",
  },
  {
    titulo: "Mural das Conquistas",
    texto: "Um espaço dedicado a registrar momentos marcantes da comunidade estudantil: conquistas, superações, atos de coragem e contribuições para a U.A.",
  },
].map((tradicao, i) => (
<li key={tradicao.titulo}>
  <Reveal
    delay={(i + 1) * 100}
    className="flex h-full flex-col justify-center rounded-lg border-2 border-solid border-foreground/60 bg-gold p-7"
  >
    <h3 className="text-2xl">{tradicao.titulo}</h3>

    <p className="mt-3 leading-relaxed text-muted-foreground">
      {tradicao.texto}
    </p>
  </Reveal>
</li>
))}
          </ul>
          <Reveal className="mt-14 flex flex-wrap items-center gap-4">
            <p className="font-hand text-3xl leading-tight">recém-chegado(a)?</p>
            <Link
              to="/guia-do-estudante"
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Abra o guia do estudante
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
