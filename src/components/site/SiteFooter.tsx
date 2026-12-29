import { Link } from "@tanstack/react-router";

import { navegacao, navEstudante } from "@/content/site";

import { Emblem } from "./Emblem";

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-primary-foreground">
      <div className="faixa-escola h-1.5" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Emblem className="h-11" />
            <div>
              <p className="font-display text-xl font-bold">U.A. High School</p>
              <p lang="ja" className="text-xs tracking-[0.3em] text-primary-foreground/60">
                雄英高等学校
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
            Academia japonesa de ensino médio dedicada à formação de heróis profissionais.
          </p>
          <p className="mt-6 inline-block -rotate-2 rounded-md bg-gold px-3 py-1 font-display text-lg font-extrabold text-foreground">Plus Ultra!</p>
        </div>

        <nav aria-label="Navegação do rodapé">
          <p className="eyebrow text-primary-foreground/50">A escola</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <Link to="/" className="text-primary-foreground/80 hover:text-gold">
                Página inicial
              </Link>
            </li>
            {navegacao.map((item) => (
              <li key={item.destino}>
                <Link to={item.destino} className="text-primary-foreground/80 hover:text-gold">
                  {item.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Para estudantes">
          <p className="eyebrow text-primary-foreground/50">Para estudantes</p>
          <ul className="mt-5 space-y-3 text-sm">
            {navEstudante.map((item) => (
              <li key={item.destino}>
                <Link to={item.destino} className="text-primary-foreground/80 hover:text-gold">
                  {item.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow text-primary-foreground/50">Contato</p>
          <dl className="mt-5 space-y-3 text-sm text-primary-foreground/80">
            <div>
              <dt className="text-primary-foreground/50">Endereço</dt>
              <dd>Em breve</dd>
            </div>
            <div>
              <dt className="text-primary-foreground/50">Secretaria</dt>
              <dd>Canais em breve</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="border-t border-navy-line">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs leading-relaxed text-primary-foreground/50 sm:px-8">
          Portal fictício criado para um RPG ambientado no universo de My Hero Academia. Sem vínculo
          oficial com a obra ou seus detentores de direitos.
        </p>
      </div>
    </footer>
  );
}
