export type Projeto = {
  id: "ktalents" | "trilho" | "janela" | "portal" | "prumo" | "atmus" | "cidadela";
  nome: string;
  frase: string;
  resumo: string;
  pontos: string[];
  detalhes: { titulo: string; texto: string }[];
  stack: string[];
  telas?: { src: string; legenda: string }[];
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
    detalhes: [
      {
        titulo: "O problema",
        texto: "Contratar envolve muita coisa espalhada: vaga em um lugar, currículo em outro, conversa em um terceiro. O Ktalents junta o caminho todo, da publicação da vaga até a contratação.",
      },
      {
        titulo: "Como funciona",
        texto: "O candidato busca vagas, se inscreve com o currículo ou entra no banco de talentos da área dele. Do outro lado, o RH arrasta cada pessoa pelas etapas da vaga, filtra por aderência, experiência ou cidade e acompanha tudo em relatórios. Quando abre uma vaga nova, quem já estava no banco com interesse na área entra nela sozinho.",
      },
      {
        titulo: "Por dentro",
        texto: "São três partes que conversam: a API em Node.js com SQLite, o sistema do RH e o site de vagas, os dois em React. A vaga publicada também sai pronta para o Google Jobs e o Indeed. As regras são cobertas por testes automatizados, inclusive de ponta a ponta.",
      },
    ],
    stack: ["TypeScript", "React", "Node.js", "SQLite"],
    telas: [
      { src: "/previas/ktalents-1.webp", legenda: "Pipeline da vaga" },
      { src: "/previas/ktalents-2.webp", legenda: "Site de vagas" },
    ],
    aviso: "Sistema interno do Klubi, por isso o código é privado.",
  },
  {
    id: "trilho",
    nome: "Trilho",
    frase: "Estude qualquer tema em um lugar só.",
    resumo: "App de desktop com visual de mapa de metrô: cada tema é uma linha, cada aula é uma estação, e a IA monta o trajeto.",
    pontos: ["Trilha de aulas criada pelo Gemini", "Sessões cronometradas, flashcards e revisão espaçada", "Dados no seu computador, com cópia de segurança diária"],
    detalhes: [
      {
        titulo: "O problema",
        texto: "Estudar sozinho quase sempre vira uma pilha de abas, vídeos salvos e anotações soltas, sem saber o que vem depois nem o que já foi esquecido.",
      },
      {
        titulo: "Como funciona",
        texto: "Você escolhe um tema e a IA monta a linha, com uma estação para cada aula. Cada parada tem explicação, materiais e uma sessão cronometrada. No fim vêm as perguntas: com 70% ou mais, o trem segue para a próxima estação; abaixo disso, o app reforça o que você errou. Nos dias seguintes, os flashcards voltam na hora de revisar.",
      },
      {
        titulo: "Por dentro",
        texto: "É um app Electron feito em JavaScript puro, sem framework. Os dados ficam em um banco SQLite no próprio computador, e a chave da IA é guardada criptografada pelo Windows. A IA também lê os textos e PDFs que você adiciona. Tem testes de unidade e roteiros que abrem o app de verdade e usam as telas.",
      },
    ],
    stack: ["JavaScript", "Electron", "SQLite", "Gemini"],
    telas: [
      { src: "/previas/trilho-1.webp", legenda: "Mapa das linhas" },
      { src: "/previas/trilho-2.webp", legenda: "Uma aula" },
    ],
    link: "https://github.com/Martinstein7/trilho",
  },
  {
    id: "janela",
    nome: "Janela",
    frase: "Viagens e eventos, do plano ao embarque.",
    resumo: "App de desktop em que cada viagem é uma janela de avião. A persiana sobe conforme você resolve as pendências e revela a vista.",
    pontos: ["Checklists, reservas, orçamento e roteiro em PDF", "Clima e câmbio do destino", "Sincroniza com o Google Agenda"],
    detalhes: [
      {
        titulo: "O problema",
        texto: "Planejar uma viagem espalha tudo: reserva no email, lista no bloco de notas, orçamento na planilha e o passaporte que ninguém lembrou de conferir.",
      },
      {
        titulo: "Como funciona",
        texto: "Cada viagem tem checklists com prazos que acompanham a data, reservas com anexos, roteiro dia a dia e orçamento do que foi pago e do que falta. O app mostra o clima e a cotação do destino, avisa se um documento vence antes da volta e põe na tela inicial o que resolver primeiro, somando todas as viagens.",
      },
      {
        titulo: "Por dentro",
        texto: "Feito com Electron, React e TypeScript, com tudo salvo em SQLite no computador. A agenda conversa com o Google nos dois sentidos: lê os compromissos e envia as viagens confirmadas. O backup é diário e automático, e um teste percorre o app compilado do começo ao fim.",
      },
    ],
    stack: ["TypeScript", "React", "Electron", "SQLite"],
    telas: [
      { src: "/previas/janela-1.webp", legenda: "Próximas viagens" },
      { src: "/previas/janela-2.webp", legenda: "Uma viagem" },
    ],
    aviso: "O código é privado por enquanto.",
  },
  {
    id: "portal",
    nome: "Portal de Ativos",
    frase: "Inventário de TI com histórico.",
    resumo: "Mostra quem está com cada notebook, celular e monitor alugado, em que situação ele está e quando o contrato vence.",
    pontos: ["Toda alteração registrada pelo próprio banco", "Lembretes de contratos perto do fim", "Três níveis de acesso e exportação para Excel"],
    detalhes: [
      {
        titulo: "O problema",
        texto: "Quando a empresa aluga dezenas de equipamentos, uma planilha não responde rápido quem está com cada máquina, o que aconteceu com ela e quando o contrato acaba.",
      },
      {
        titulo: "Como funciona",
        texto: "O inventário separa notebooks, celulares e monitores por situação: em uso, estoque, treinamento, defeito ou perdido. Ao digitar o número de série, os dados do contrato se preenchem sozinhos. Os lembretes reúnem entregas, retiradas e contratos que vencem em até três meses, e o relatório conta a história de cada equipamento.",
      },
      {
        titulo: "Por dentro",
        texto: "O registro de mudanças é feito por gatilhos no Postgres, então nada escapa, nem uma edição direta no banco. O navegador nunca acessa os dados sozinho: tudo passa pelo servidor. Os acessos são criados por link de convite, em três níveis: ver, editar e administrar.",
      },
    ],
    stack: ["TypeScript", "Vite", "Supabase"],
    telas: [
      { src: "/previas/portal-1.webp", legenda: "Inventário de notebooks" },
    ],
    link: "https://github.com/Martinstein7/portal-ativos",
  },
  {
    id: "prumo",
    nome: "Prumo",
    frase: "Documentos em dia para a construção civil.",
    resumo: "Plataforma para empreiteiras controlarem colaboradores, documentos e validades, com aviso antes de cada vencimento.",
    pontos: ["Separa um PDF com vários documentos, um por tipo", "Frequência, justificativas e relatório mensal", "Orçamentos e fichas gerados em PDF"],
    detalhes: [
      {
        titulo: "O problema",
        texto: "Na construção civil, cada colaborador precisa de exames, treinamentos e fichas em dia. Um documento vencido pode deixar a pessoa fora da obra.",
      },
      {
        titulo: "Como funciona",
        texto: "O painel mostra o que venceu e o que vence nos próximos 30 dias, e cada função tem a sua lista de documentos exigidos. Quando chega um PDF com tudo misturado, o Prumo sugere a separação por tipo, e uma pessoa confere antes de salvar. Também cuida da frequência, dos atestados e dos orçamentos em papel timbrado.",
      },
      {
        titulo: "Por dentro",
        texto: "A API é em Python com FastAPI, e as telas são em TypeScript. O sistema atende várias empresas, cada uma com os próprios dados. Ele gera fichas e orçamentos em PDF, lê listas de presença em planilha, monta o pacote de documentos de um colaborador em um zip e faz backup todos os dias.",
      },
    ],
    stack: ["Python", "FastAPI", "TypeScript"],
    telas: [{ src: "/previas/prumo-1.webp", legenda: "Painel de vencimentos" }],
    aviso: "O código é privado por enquanto.",
  },
  {
    id: "atmus",
    nome: "Atmus",
    frase: "Do clima em texto à playlist.",
    resumo: "Você descreve um momento, como “vampiro melancólico dirigindo de madrugada”, e a IA cria a playlist direto no seu Spotify.",
    pontos: ["Se uma IA falha, outra assume o pedido", "Expande playlists que você já tem", "Player de música a caminho"],
    detalhes: [
      {
        titulo: "O problema",
        texto: "Às vezes você sabe o clima que quer, mas não o nome das músicas. A busca comum pede artista ou gênero, não uma sensação.",
      },
      {
        titulo: "Como funciona",
        texto: "Você escreve o momento do seu jeito e escolhe de 5 a 50 músicas. A IA interpreta o pedido, monta a seleção e salva a playlist na sua conta. Também dá para ampliar uma playlist antiga mantendo o estilo, criar capas com IA e rever tudo o que já foi gerado, com o pedido original.",
      },
      {
        titulo: "Por dentro",
        texto: "A interface é em React e vira app de desktop com o Tauri. Uma API em Node.js faz a ponte com o Spotify, com login oficial, e com três provedores de IA: se o Gemini não responde, o Groq ou a OpenAI assumem. O projeto nasceu como SPG, na web, e o Atmus é a evolução dele.",
      },
    ],
    stack: ["React", "Tauri", "Node.js", "Spotify"],
    telas: [
      { src: "/previas/atmus-1.webp", legenda: "Pedido de uma playlist" },
    ],
    link: "https://github.com/Martinstein7/atmus-music",
  },
  {
    id: "cidadela",
    nome: "Iron Citadel",
    frase: "Fuja da fortaleza, em grupo, no Roblox.",
    resumo: "Obby multiplayer de 18 fases: os jogadores escapam juntos da cidadela do Emperor Vorax, com portas feitas para abrir em dupla.",
    pontos: ["Eventos do vilão a cada quatro minutos", "Final na sala do trono, com ranking", "Progresso salvo e checkpoints em sequência"],
    detalhes: [
      {
        titulo: "A ideia",
        texto: "Um obby pensado para fugir em grupo. Os jogadores atravessam 18 fases da fortaleza até a nave de resgate, com lasers, lava, esteiras e plataformas móveis no caminho.",
      },
      {
        titulo: "Como funciona",
        texto: "Algumas portas pedem duas pessoas: uma fica na placa para a outra passar, e quem passou puxa a alavanca do outro lado. A cada quatro minutos, o vilão interfere com lasers, alarme ou mudança de gravidade. No fim, a sala do trono roda em ciclos de um minuto: o grupo precisa ativar três painéis desviando dos ataques, e todos vencem juntos. O tempo da corrida vai para o ranking.",
      },
      {
        titulo: "Por dentro",
        texto: "O código é em Luau, dividido em serviços pequenos: progresso, fases, obstáculos, eventos e final. O Rojo sincroniza os arquivos com o Roblox Studio, o que permite usar Git e editor de código como em qualquer outro projeto.",
      },
    ],
    stack: ["Luau", "Roblox Studio", "Rojo"],
    aviso: "Em desenvolvimento, com código privado.",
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
  email: "willianmartinsgomes@gmail.com",
  whatsapp: "https://wa.me/5511989011585",
  github: "https://github.com/Martinstein7",
  linkedin: "https://www.linkedin.com/in/willianmartins-dev10/",
  curriculo: "https://github.com/Martinstein7/Martinstein7/blob/main/assets/curriculo-willian-martins.pdf",
};
