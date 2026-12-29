// Conteúdo institucional local. Itens marcados como "provisório" aguardam os dados oficiais.

export const PROVISORIO = "Conteúdo provisório";

export const navegacao = [
  { rotulo: "A instituição", destino: "/instituicao" },
  { rotulo: "Cursos", destino: "/cursos" },
  { rotulo: "Treinamento", destino: "/treinamento" },
  { rotulo: "Professores", destino: "/professores" },
  { rotulo: "Vida na U.A.", destino: "/vida-estudantil" },
  { rotulo: "Admissões", destino: "/admissoes" },
  { rotulo: "Contato", destino: "/contato" },
] as const;

export const navEstudante = [
  { rotulo: "Guia do estudante", destino: "/guia-do-estudante" },
  { rotulo: "Eventos e calendário", destino: "/eventos" },
  { rotulo: "Notícias e comunicados", destino: "/noticias" },
] as const;

/** Todas as páginas internas, na ordem sugerida de visita. */
export const paginas = [
  { rotulo: "A instituição", destino: "/instituicao", resumo: "Quem somos e no que acreditamos" },
  { rotulo: "Cursos", destino: "/cursos", resumo: "Quatro departamentos, um só campus" },
  { rotulo: "Treinamento heroico", destino: "/treinamento", resumo: "Como se prepara um herói profissional" },
  { rotulo: "Corpo docente", destino: "/professores", resumo: "Quem ensina na U.A." },
  { rotulo: "Vida estudantil", destino: "/vida-estudantil", resumo: "Clubes, festivais e amizades" },
  { rotulo: "Guia do estudante", destino: "/guia-do-estudante", resumo: "O manual de quem acabou de chegar" },
  { rotulo: "Eventos e calendário", destino: "/eventos", resumo: "O ano letivo, mês a mês" },
  { rotulo: "Notícias e comunicados", destino: "/noticias", resumo: "O que está acontecendo na escola" },
  { rotulo: "Admissões", destino: "/admissoes", resumo: "As etapas do processo seletivo" },
  { rotulo: "Contato", destino: "/contato", resumo: "Fale com a secretaria" },
] as const;

export const pilares = [
  {
    numero: "一",
    titulo: "Rigor acadêmico",
    texto:
      "Uma formação geral exigente sustenta cada decisão tomada em campo. O conhecimento precede a ação.",
  },
  {
    numero: "二",
    titulo: "Treinamento prático",
    texto:
      "O domínio da individualidade é construído em exercícios supervisionados, progressivos e avaliados.",
  },
  {
    numero: "三",
    titulo: "Ética e responsabilidade",
    texto:
      "Ser herói é um compromisso público. Disciplina, respeito e serviço orientam toda a vida escolar.",
  },
];

export const cursos: { cor: "azul" | "amarelo" | "vermelho" | "verde"; sigla: string; nome: string; texto: string }[] = [
  {
    cor: "azul",
    sigla: "H",
    nome: "Departamento de Heróis",
    texto:
      "Formação de heróis profissionais, com ênfase em resgate, combate e atuação em situações reais.",
  },
  {
    cor: "amarelo",
    sigla: "S",
    nome: "Departamento de Suporte",
    texto: "Projeto e desenvolvimento de equipamentos e tecnologias de apoio à atividade heroica.",
  },
  {
    cor: "vermelho",
    sigla: "G",
    nome: "Departamento de Gestão",
    texto: "Administração, estratégia e gestão de agências e carreiras de heróis profissionais.",
  },
  {
    cor: "verde",
    sigla: "E",
    nome: "Estudos Gerais",
    texto: "Currículo de ensino médio completo, com sólida base acadêmica e formação cidadã.",
  },
];

export const etapas = [
  {
    titulo: "Inscrição",
    texto: "Envio da candidatura e da documentação exigida.",
  },
  {
    titulo: "Avaliação escrita",
    texto: "Exame de conhecimentos gerais do ensino fundamental.",
  },
  {
    titulo: "Avaliação prática",
    texto: "Prova de aptidão conduzida nas instalações da academia.",
  },
];

export const atalhos = [
  { numero: "1", titulo: "Conheça a escola", texto: "Quem somos e no que acreditamos", destino: "/instituicao" },
  { numero: "2", titulo: "Veja os cursos", texto: "Quatro departamentos, um campus", destino: "/cursos" },
  { numero: "3", titulo: "Saiba como entrar", texto: "As etapas do processo seletivo", destino: "/admissoes" },
] as const;

/** Eventos em destaque: aparecem na Home e em Notícias. Edite aqui. */
export const noticias = [
  {
    categoria: "Festival",
    titulo: "Show de Talentos",
    texto: "Um evento de integração para os estudantes da U.A.",
    data: "Data a definir",
  },
  {
    categoria: "Competição",
    titulo: "Torneio de Combate",
    texto: "Uma competição entre estudantes para testar suas habilidades.",
    data: "Data a definir",
  },
  {
    categoria: "Cerimônia",
    titulo: "Cerimônia da U.A.",
    texto: "Uma ocasião especial no calendário institucional da academia.",
    data: "Data a definir",
  },
];

/** Comunicados de exemplo, para substituir pelos oficiais. */
export const comunicados = [
  {
    numero: "01",
    titulo: "Uso do uniforme",
    texto: "Lembramos a todas as turmas que o uniforme deve estar completo durante as aulas.",
    data: "Data a definir",
  },
  {
    numero: "02",
    titulo: "Reserva das áreas de treino",
    texto: "O uso dos ginásios fora do horário de aula precisa de autorização de um professor.",
    data: "Data a definir",
  },
  {
    numero: "03",
    titulo: "Inscrições nos clubes",
    texto: "Quem quiser participar de um clube deve procurar a coordenação.",
    data: "Data a definir",
  },
];
