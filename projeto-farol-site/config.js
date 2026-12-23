// =====================================================
//  EDITE SOMENTE ESTE ARQUIVO para mudar o conteúdo.
//  Troque os textos entre aspas e salve (Ctrl + S).
//  NUNCA coloque aqui nomes ou dados das crianças.
// =====================================================
const CONFIG = {
  // Enquanto for true, aparece o aviso "Versão de demonstração".
  // Mude para false só quando a liderança aprovar tudo.
  demonstracao: true,

  // Cole aqui o link do formulário das FAMÍLIAS (nunca o da equipe).
  linkFormulario: "https://docs.google.com/forms/d/e/1FAIpQLSfQoHbt9rlimJwsXCcW8bL1nZjbAH7wvrAHordDojB5TDbZAA/viewform",

  // Mude para false quando quiser fechar as inscrições.
  inscricoesAbertas: true,

  // Só números, com 55 e DDD. Exemplo: "5545999999999". Vazio = não aparece.
  whatsapp: "",

  // Contatos publicados em jocumfoz.com.br/contato
  telefone: "(41) 99548-3110",
  email: "contato@jocumfoz.com.br",

  // Nome do perfil, sem @. Vazio = não aparece.
  instagram: "projetofarolfoz",

  local: "Av. Tancredo Neves, 5440, Polo Universitário, Foz do Iguaçu/PR, CEP 85870-583",

  sobre: [
    "O Projeto Farol nasceu para atender as crianças da comunidade com aulas fora do horário da escola. A ideia é ajudar cada uma a crescer por inteiro, inspirada em Lucas 2:52.",
    "Como um farol, o projeto também quer mostrar o caminho até Cristo e fazer diferença na vida das crianças, das famílias e do bairro."
  ],

  // Fotos: salve na pasta "fotos" e descreva aqui. Só use com autorização
  // da liderança e dos responsáveis pelas crianças. Exemplo:
  // { arquivo: "fotos/bale.jpg", descricao: "Aula de balé vista de costas" }
  fotos: [
    { arquivo: "fotos/futebol.jpg", descricao: "Jogo de futebol na quadra, visto de longe" },
    { arquivo: "fotos/violao.jpg", descricao: "Mão fazendo um acorde no braço do violão" },
    { arquivo: "fotos/jogo.jpg", descricao: "Mãos montando uma torre de blocos coloridos" }
  ],

  // PLANILHA DE CONTEÚDO: cole aqui o link CSV (veja o README, parte 5).
  // Com ele, a liderança muda aulas, horários e vagas pela planilha.
  // Vazio = o site usa a lista "aulas" abaixo.
  planilhaConteudo: "",

  // Horários tirados do Instagram do projeto. Falta confirmar idades e vagas.
  // vagas: "abertas", "cheia" ou "a confirmar"
  // publico é opcional: se apagar a linha, ela não aparece no site.
  // Aulas com a mesma hora aparecem juntas no site.
  dia: "Sábado",
  aulas: [
    {
      nome: "Inglês",
      descricao: "Conversas, jogos e palavras do dia a dia.",
      idade: "A confirmar",
      hora: "9h",
      cor: "#ffe890",
      vagas: "a confirmar"
    },
    {
      nome: "Música (violão)",
      descricao: "Primeiros acordes e músicas simples para quem está começando.",
      idade: "A confirmar",
      hora: "9h",
      cor: "#b3e58e",
      vagas: "a confirmar"
    },
    {
      nome: "Futebol",
      descricao: "Treino, jogo em equipe e respeito dentro e fora do campo.",
      publico: "Meninos",
      idade: "A confirmar",
      hora: "10h",
      cor: "#fbb584",
      vagas: "a confirmar"
    },
    {
      nome: "Balé",
      descricao: "Postura, ritmo e expressão, no tempo de cada criança.",
      publico: "Meninas",
      idade: "A confirmar",
      hora: "10h",
      cor: "#89cff1",
      vagas: "a confirmar"
    }
  ],

  // Texto sobre as apresentações. Vazio = não aparece.
  apresentacoes: "As turmas também se apresentam em igrejas e em programações da base abertas à comunidade.",

  duvidas: [
    {
      pergunta: "As aulas são gratuitas?",
      resposta: "Sim. Todas as aulas do Projeto Farol são gratuitas."
    },
    {
      pergunta: "Em que dia são as aulas?",
      resposta: "Aos sábados. Às 9h: inglês e música. Às 10h: futebol e balé."
    },
    {
      pergunta: "Quando as aulas voltam?",
      resposta: "O projeto está em recesso. A data de volta será publicada aqui."
    },
    {
      pergunta: "Precisa levar material?",
      resposta: "Resposta a confirmar com a liderança."
    },
    {
      pergunta: "Meu filho já participa. Preciso me inscrever de novo?",
      resposta: "Não. Este formulário é só para novos alunos. A equipe registra quem já participa."
    }
  ]
};
