export type Projeto = {
  id: "ktalents" | "trilho" | "portal" | "atmus";
  nome: string;
  frase: string;
  resumo: string;
  pontos: string[];
  stack: string[];
  link?: string;
  aviso?: string;
};

export const PROJETOS: Projeto[] = [
  {
    id: "ktalents",
    nome: "Ktalents",
    frase: "Plataforma de recrutamento de ponta a ponta.",
    resumo: "Um site de vagas para o candidato e um sistema interno para o RH, ligados pelo mesmo banco. É o meu melhor projeto até aqui.",
    pontos: ["Pipeline de candidatos para cada vaga", "Banco de talentos por área de interesse", "Análise de currículos com IA"],
    stack: ["TypeScript", "React", "Node.js", "SQLite"],
    aviso: "Sistema interno do Klubi, por isso o código é privado.",
  },
  {
    id: "trilho",
    nome: "Trilho",
    frase: "Estude qualquer tema em um lugar só.",
    resumo: "App de desktop com visual de mapa de metrô: cada tema é uma linha, cada aula é uma estação, e a IA monta o trajeto.",
    pontos: ["Trilha de aulas criada pelo Gemini", "Sessões cronometradas, flashcards e revisão espaçada", "Dados no seu computador, com cópia de segurança diária"],
    stack: ["JavaScript", "Electron", "SQLite", "Gemini"],
    link: "https://github.com/Martinstein7/trilho",
  },
  {
    id: "portal",
    nome: "Portal de Ativos",
    frase: "Inventário de TI com histórico.",
    resumo: "Mostra quem está com cada notebook, celular e monitor alugado, em que situação ele está e quando o contrato vence.",
    pontos: ["Toda alteração registrada pelo próprio banco", "Lembretes de contratos perto do fim", "Três níveis de acesso e exportação para Excel"],
    stack: ["TypeScript", "Vite", "Supabase"],
    link: "https://github.com/Martinstein7/portal-ativos",
  },
  {
    id: "atmus",
    nome: "Atmus",
    frase: "Do clima em texto à playlist.",
    resumo: "Você descreve um momento, como “vampiro melancólico dirigindo de madrugada”, e a IA cria a playlist direto no seu Spotify.",
    pontos: ["Se uma IA falha, outra assume o pedido", "Expande playlists que você já tem", "Player de música a caminho"],
    stack: ["React", "Tauri", "Node.js", "Spotify"],
    link: "https://github.com/Martinstein7/atmus-music",
  },
];

export const TRAJETORIA = [
  { quando: "Desde agosto de 2026", onde: "Klubi", oque: "Aprendiz de TI, desenvolvendo sistemas internos" },
  { quando: "Até dezembro de 2028", onde: "UNIP", oque: "Ciência da Computação" },
  { quando: "Outubro de 2025", onde: "DXC Technology", oque: "Analista de Infraestrutura" },
  { quando: "2023", onde: "Correia Revestimentos", oque: "Auxiliar Administrativo" },
];

export const STACK = ["TypeScript", "React", "Node.js", "Java", "Python", "HTML5", "Git"];

export const LINKS = {
  github: "https://github.com/Martinstein7",
  linkedin: "https://www.linkedin.com/in/willianmartins-dev10/",
  curriculo: "https://github.com/Martinstein7/Martinstein7/blob/main/assets/curriculo-willian-martins.pdf",
};
