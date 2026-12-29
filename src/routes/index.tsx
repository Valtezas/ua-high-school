import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Adesivo } from "@/components/site/Adesivo";
import { Etiqueta } from "@/components/site/Etiqueta";
import { Foto } from "@/components/site/Foto";
import { Polaroid } from "@/components/site/Polaroid";
import { Reveal } from "@/components/site/Reveal";
import { imagens } from "@/content/imagens";
import { atalhos, cursos, etapas, noticias, pilares } from "@/content/site";
import { cn } from "@/lib/utils";

const titulo = "U.A. High School — Academia de Formação de Heróis";
const descricao =
  "Conheça a U.A. High School: o colégio japonês que forma heróis profissionais. Cursos, campus, vida escolar e processo seletivo.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: titulo },
      { name: "description", content: descricao },
      { property: "og:title", content: titulo },
      { property: "og:description", content: descricao },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const coresCurso = {
  azul: "bg-primary text-primary-foreground",
  amarelo: "bg-gold text-foreground",
  vermelho: "bg-red text-primary-foreground",
  verde: "bg-teal text-foreground",
} as const;

const coresPilar = ["bg-primary", "bg-gold", "bg-red"];

function Index() {
  return (
    <>
      {/* Banner principal */}
      <section className="relative isolate overflow-hidden bg-navy-deep text-primary-foreground">
        <Foto
          imagem={imagens.hero}
          prioridade
          className="absolute inset-0 -z-20 object-[70%_center]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-r from-navy-deep/90 via-navy-deep/55 to-transparent"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy-deep/45 lg:hidden" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-navy-deep/70 to-transparent"
        />

        <div className="mx-auto flex min-h-[40rem] max-w-7xl flex-col justify-center px-5 pb-36 pt-36 sm:px-8 md:pt-44 lg:min-h-[min(92vh,52rem)] lg:pb-44 lg:pt-40">
          <div className="max-w-2xl">
            <Etiqueta>Colégio de formação de heróis</Etiqueta>
            <p className="mt-4 font-hand text-3xl leading-none text-gold">bem-vindo(a) à turma!</p>
            <h1 className="mt-3 text-[2.75rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
              Todo herói
              <br />
              já teve um
              <br />
              <span className="text-gold">primeiro dia de aula.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-primary-foreground/90 sm:text-lg">
              Na U.A. High School, o ensino médio é o começo de uma carreira heroica: aulas, treinos,
              amizades e desafios que levam cada estudante mais longe do que imaginava.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/admissoes"
                className="group inline-flex items-center gap-3 rounded-full bg-gold px-7 py-4 text-sm font-bold text-foreground transition-transform hover:-translate-y-0.5"
              >
                Como entrar na U.A.
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/instituicao"
                className="inline-flex items-center rounded-full border-2 border-primary-foreground/70 px-7 py-4 text-sm font-bold transition-colors hover:bg-primary-foreground hover:text-foreground"
              >
                Conheça a escola
              </Link>
            </div>
          </div>
        </div>

        <Adesivo className="absolute bottom-32 right-[8%] hidden size-32 text-base lg:flex">
          Plus
          <br />
          Ultra!
        </Adesivo>
      </section>

      {/* Atalhos: as três portas da entrada */}
      <nav aria-label="Comece por aqui" className="relative z-10 mx-auto -mt-24 max-w-7xl px-5 sm:px-8">
        <ul className="grid gap-4 md:grid-cols-3">
          {atalhos.map((a) => (
            <li key={a.numero}>
              <Link
                to={a.destino}
                className="group grid h-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-lg border-2 border-foreground bg-card p-5 shadow-pop transition-transform hover:-translate-y-1"
              >
                <span
                  aria-hidden="true"
                  className="flex h-14 w-11 items-center justify-center rounded-t-full bg-red font-display text-2xl font-extrabold text-gold"
                >
                  {a.numero}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-lg font-bold">{a.titulo}</span>
                  <span className="block text-sm text-muted-foreground">{a.texto}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div aria-hidden="true" className="mt-14 overflow-hidden py-4">
        <div className="-mx-8 -rotate-1 border-y-2 border-foreground bg-gold py-2.5">
          <p className="letreiro flex w-max gap-8 whitespace-nowrap font-display text-lg font-extrabold">
            {Array.from({ length: 8 }, (_, i) => (
              <span key={i} className="flex gap-8">
                Aulas ✦ Treinos ✦ Clubes ✦ Festivais ✦ Amizades ✦
              </span>
            ))}
          </p>
        </div>
      </div>

      {/* Apresentação */}
      <section id="instituicao" className="scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <Etiqueta>A nossa escola</Etiqueta>
            <h2 className="mt-5 text-4xl leading-[1.08] sm:text-5xl">
              Um colégio de verdade, com um sonho{" "}
              <span className="marca-texto">fora do comum</span>.
            </h2>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                A U.A. é uma das academias de heróis mais respeitadas do Japão, e também um lugar de
                corredores cheios, intervalos barulhentos e turmas que crescem juntas.
              </p>
              <p>
                Aqui, cada estudante aprende a conhecer a própria individualidade, a confiar nos
                colegas e a colocar o que sabe a serviço de quem precisa.
              </p>
            </div>
            <Link
              to="/instituicao"
              className="group mt-9 inline-flex items-center gap-3 font-bold text-primary"
            >
              <span className="border-b-2 border-gold pb-0.5">Conheça a nossa história</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <Reveal delay={120} className="relative pb-6 pr-6">
            <div aria-hidden="true" className="absolute inset-0 left-6 top-6 rounded-lg bg-gold" />
            <figure className="relative overflow-hidden rounded-lg border-2 border-foreground">
              <Foto imagem={imagens.fachada} className="aspect-[4/3]" />
              <figcaption className="absolute bottom-4 left-4 rounded-md bg-card px-3 py-1.5 text-sm font-bold">
                Edifício principal
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Mensagem de boas-vindas */}
      <section className="caderno border-y-2 border-foreground bg-secondary py-20 sm:py-24">
        <Reveal className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="relative rounded-lg border-2 border-foreground bg-card p-8 shadow-papel sm:p-12">
            <span
              aria-hidden="true"
              className="absolute -top-5 left-8 rounded-md bg-primary px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground"
            >
              Boas-vindas
            </span>
            <blockquote className="font-display text-2xl font-semibold leading-snug sm:text-3xl lg:text-4xl">
              “Ninguém chega aqui pronto. Você chega com vontade e nós cuidamos do resto, um dia de
              aula de cada vez.”
            </blockquote>
            <div className="mt-8 flex items-center gap-4">
              <span aria-hidden="true" className="h-1 w-12 rounded-full bg-gold" />
              <div>
                <p className="text-sm font-bold">Direção da U.A. High School</p>
                <p className="text-xs text-muted-foreground">
                  Assinatura em breve
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Excelência acadêmica e cursos */}
      <section id="formacao" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-3xl">
            <Etiqueta>Formação</Etiqueta>
            <h2 className="mt-5 text-4xl leading-[1.08] sm:text-5xl">
              Estudar muito, treinar de verdade,{" "}
              <span className="marca-texto">cuidar das pessoas</span>.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {pilares.map((p, i) => (
              <Reveal
                key={p.titulo}
                delay={i * 100}
                className="overflow-hidden rounded-lg border-2 border-foreground bg-card shadow-papel"
              >
                <div className={cn("h-2", coresPilar[i] ?? "bg-primary")} aria-hidden="true" />
                <div className="p-7">
                  <p lang="ja" aria-hidden="true" className="font-display text-3xl font-bold text-primary">
                    {p.numero}
                  </p>
                  <h3 className="mt-4 text-2xl">{p.titulo}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{p.texto}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-20 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <h3 className="text-3xl sm:text-4xl">Quatro departamentos, um só campus</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Cada turma tem a sua letra, o seu currículo e o seu jeito de fazer a diferença na
                linha de frente ou nos bastidores.
              </p>
            </Reveal>
            <ul className="grid gap-4 sm:grid-cols-2">
              {cursos.map((c, i) => (
                <li key={c.sigla}>
                  <Reveal
                    delay={i * 80}
                    className="grid h-full grid-cols-[auto_minmax(0,1fr)] gap-x-4 rounded-lg border-2 border-foreground bg-card p-5 shadow-papel sm:block sm:p-6"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "row-span-2 flex h-12 w-12 items-center justify-center rounded-full font-display text-xl font-extrabold",
                        coresCurso[c.cor],
                      )}
                    >
                      {c.sigla}
                    </span>
                    <h4 className="sm:mt-5 font-display text-xl font-bold">{c.nome}</h4>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{c.texto}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          <Reveal className="mt-12 flex flex-wrap gap-4">
            <Link
              to="/cursos"
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Ver todos os cursos
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/treinamento"
              className="inline-flex items-center rounded-full border-2 border-foreground px-7 py-4 text-sm font-bold transition-colors hover:bg-foreground hover:text-background"
            >
              Como é o treinamento heroico
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Vida na U.A. */}
      <section className="pontilhado border-y-2 border-foreground bg-gold-soft py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <Etiqueta cor="vermelho">Vida na U.A.</Etiqueta>
            <h2 className="mt-5 text-4xl leading-[1.08] sm:text-5xl">
              Depois do sinal, a escola <span className="rabisco">continua</span>.
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground sm:text-lg">
              Clubes, festivais, almoço com a turma e aquele terraço com a melhor vista do campus.
              Ser estudante da U.A. é muito mais do que treinar para ser herói.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/vida-estudantil"
                className="group inline-flex items-center gap-3 rounded-full border-2 border-foreground bg-gold px-7 py-4 text-sm font-bold shadow-pop transition-transform hover:-translate-y-0.5"
              >
                Veja a vida estudantil
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/guia-do-estudante"
                className="inline-flex items-center rounded-full border-2 border-foreground px-7 py-4 text-sm font-bold transition-colors hover:bg-foreground hover:text-background"
              >
                Guia do estudante
              </Link>
            </div>
          </Reveal>
          <Reveal delay={120} className="relative mx-auto h-[22rem] w-full max-w-md sm:h-[26rem]">
            <Polaroid
              imagem={imagens.festival}
              legenda="dia de festival!"
              className="absolute left-0 top-0 w-[66%] -rotate-6"
            />
            <Polaroid
              imagem={imagens.terraco}
              legenda="o terraço"
              className="absolute bottom-0 right-0 w-[62%] rotate-6"
            />
          </Reveal>
        </div>
      </section>

      {/* Infraestrutura */}
      <section
        id="infraestrutura"
        className="scroll-mt-24 bg-primary py-20 text-primary-foreground sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div>
              <Etiqueta>O campus</Etiqueta>
              <h2 className="mt-5 text-4xl leading-[1.08] sm:text-5xl">
                O lugar onde você vai passar os melhores anos.
              </h2>
            </div>
            <p className="leading-relaxed text-primary-foreground/85 sm:text-lg">
              Salas cheias de luz, corredores com vista para o pôr do sol, biblioteca, pistas e
              campos de treino: espaço de sobra para aprender, suar e conviver.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
            {(
              [
                [imagens.sala, "Salas de aula", "md:col-span-7"],
                [imagens.corredor, "Corredores", "md:col-span-5"],
                [imagens.biblioteca, "Biblioteca", "md:col-span-5"],
                [imagens.treino, "Áreas de treino", "md:col-span-7"],
              ] as const
            ).map(([img, legenda, span], i) => (
              <Reveal key={legenda} delay={(i % 2) * 100} className={span}>
                <figure className="group relative h-full overflow-hidden rounded-lg">
                  <Foto
                    imagem={img}
                    className="aspect-square md:aspect-auto md:h-80"
                  />
                  <figcaption className="absolute bottom-2 left-2 -rotate-2 rounded-md bg-card px-3 py-1 font-hand text-xl text-foreground md:bottom-4 md:left-4 md:text-2xl">
                    {legenda}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Processo seletivo */}
      <section id="processo-seletivo" className="scroll-mt-24 bg-sakura py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <Reveal className="relative pb-6 pl-6">
            <div aria-hidden="true" className="absolute inset-0 right-6 top-6 rounded-lg bg-red" />
            <div className="relative overflow-hidden rounded-lg border-2 border-foreground">
              <Foto imagem={imagens.entrada} className="aspect-[4/3]" />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <Etiqueta>Processo seletivo</Etiqueta>
              <h2 className="mt-5 text-4xl leading-[1.08] sm:text-5xl">
                O seu primeiro desafio começa no <span className="marca-texto">portão</span>.
              </h2>
              <p className="mt-6 leading-relaxed text-muted-foreground sm:text-lg">
                Entrar na U.A. exige estudo, preparo e coragem. Datas e requisitos serão
                publicados em breve.
              </p>
            </Reveal>
            <ol className="mt-10 space-y-4">
              {etapas.map((e, i) => (
                <li key={e.titulo}>
                  <Reveal
                    delay={i * 100}
                    className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 rounded-lg border-2 border-foreground bg-card p-5"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-14 w-11 items-center justify-center rounded-t-full bg-red font-display text-2xl font-extrabold text-gold"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-xl">{e.titulo}</h3>
                      <p className="mt-1 text-muted-foreground">{e.texto}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
            <Reveal className="mt-8">
              <Link
                to="/admissoes"
                className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Tudo sobre as admissões
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Notícias e eventos */}
      <section id="noticias" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <Etiqueta>Notícias e eventos</Etiqueta>
            <h2 className="mt-5 text-4xl leading-[1.08] sm:text-5xl">Acontece na U.A.</h2>
          </Reveal>
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            {noticias.slice(0, 1).map((n) => (
              <Reveal key={n.titulo}>
                <article className="overflow-hidden rounded-lg border-2 border-foreground bg-card shadow-pop">
                  <Foto imagem={imagens.estadio} className="aspect-[16/9]" />
                  <div className="p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-red">
                      {n.categoria} · {n.data}
                    </p>
                    <h3 className="mt-3 text-2xl sm:text-3xl">{n.titulo}</h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">
                      {n.texto}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
            <div className="grid content-start gap-5">
              {noticias.slice(1).map((n, i) => (
                <Reveal key={n.titulo} delay={(i + 1) * 100}>
                  <article className="rounded-lg border-2 border-foreground bg-card p-7 shadow-papel">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
                      {n.categoria} · {n.data}
                    </p>
                    <h3 className="mt-3 text-xl">{n.titulo}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {n.texto}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="mt-12 flex flex-wrap gap-4">
            <Link
              to="/noticias"
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Todas as notícias
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/eventos"
              className="inline-flex items-center rounded-full border-2 border-foreground px-7 py-4 text-sm font-bold transition-colors hover:bg-foreground hover:text-background"
            >
              Eventos e calendário
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
