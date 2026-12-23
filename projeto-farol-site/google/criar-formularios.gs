 /**
 * Cria de uma vez, na sua conta Google:
 *  - o formulário da EQUIPE (quem já participa)
 *  - o formulário das FAMÍLIAS (novos alunos)
 *  - a planilha PRIVADA que recebe as inscrições, com um painel de vagas
 *  - a planilha de CONTEÚDO, só com as aulas que aparecem no site
 *
 * Como usar: script.google.com > Novo projeto > cole este código > Executar "criarTudo".
 */
const TURMAS = ["Inglês", "Música (violão)", "Futebol", "Balé"];
const NAO_CONTINUA = "Não vai continuar";
const P_TURMA = "Quais aulas?";
const P_SITUACAO = "Situação para 2027";

function criarTudo() {
  const memoria = PropertiesService.getScriptProperties();
  if (memoria.getProperty("criado-2027")) {
    Logger.log("Já foi criado antes. Os links são:\n" + memoria.getProperty("criado-2027"));
    return;
  }

  const planilha = SpreadsheetApp.create("Projeto Farol - Inscrições 2027");
  planilha.setSpreadsheetLocale("pt_BR");
  planilha.setSpreadsheetTimeZone("America/Sao_Paulo");
  planilha.getSheets()[0].setName("Painel");

  const equipe = criarFormularioEquipe();
  ligar(equipe, planilha.getId(), "Já participam");

  const familias = criarFormularioFamilias();
  ligar(familias, planilha.getId(), "Novos");

  montarPainel(SpreadsheetApp.openById(planilha.getId()));

  const conteudo = criarPlanilhaConteudo();

  const links =
    "FAMÍLIAS (vai no config.js do site): " + familias.getPublishedUrl() + "\n" +
    "EQUIPE (só para a liderança): " + equipe.getPublishedUrl() + "\n" +
    "INSCRIÇÕES (PRIVADA, nunca publicar): " + planilha.getUrl() + "\n" +
    "CONTEÚDO DO SITE (a única que pode ser publicada): " + conteudo.getUrl();
  memoria.setProperty("criado-2027", links);
  Logger.log(links);
}

function criarFormularioEquipe() {
  const f = FormApp.create("Projeto Farol 2027 - Registro de quem já participa");
  f.setDescription("Uso interno da equipe. Não envie este link às famílias.");
  f.addTextItem().setTitle("Quem está registrando?").setRequired(true);
  adicionarDadosDaFamilia(f);
  f.addMultipleChoiceItem().setTitle(P_SITUACAO)
    .setChoiceValues(["Vai continuar", "A confirmar", NAO_CONTINUA]).setRequired(true);
  f.addMultipleChoiceItem().setTitle("O responsável autorizou o uso destes dados?")
    .setChoiceValues(["Sim", "Ainda não, vamos pedir"]).setRequired(true);
  f.setConfirmationMessage("Registro salvo.");
  f.setShowLinkToRespondAgain(true);
  return f;
}

function criarFormularioFamilias() {
  const f = FormApp.create("Projeto Farol 2027 - Pré-inscrição de novos alunos");
  f.setDescription("As aulas são gratuitas. Deve ser preenchido pelo pai, pela mãe ou pelo responsável. " +
    "A pré-inscrição não garante a vaga: a equipe entrará em contato para confirmar.");
  adicionarDadosDaFamilia(f);
  f.addCheckboxItem().setTitle("Autorização")
    .setHelpText("Os dados serão usados só para organizar as inscrições. " +
      "Você pode pedir à equipe para apagá-los quando quiser.")
    .setChoiceValues(["Sou o responsável pela criança e autorizo o uso destes dados para a inscrição."])
    .setRequired(true);
  f.setConfirmationMessage("Recebemos a pré-inscrição! A equipe entrará em contato.");
  return f;
}

// Perguntas iguais nos dois formulários.
function adicionarDadosDaFamilia(f) {
  f.addTextItem().setTitle("Nome e sobrenome da criança").setRequired(true);
  adicionarIdade(f);
  f.addCheckboxItem().setTitle(P_TURMA)
    .setHelpText("Pode marcar mais de uma aula 
    Inglês e música são às 9h. Futebol e balé são às 10h.")
    .setChoiceValues(TURMAS).setRequired(true);
  f.addTextItem().setTitle("Nome e sobrenome do responsável").setRequired(true);
  f.addTextItem().setTitle("WhatsApp do responsável, com DDD").setRequired(true);
  f.addTextItem().setTitle("Endereço").setHelpText("Rua, número e bairro.").setRequired(true);
}

function adicionarIdade(f) {
  const regra = FormApp.createTextValidation()
    .setHelpText("Digite só o número. Exemplo: 9")
    .requireNumberBetween(1, 99)
    .build();
  f.addTextItem().setTitle("Idade").setValidation(regra).setRequired(true);
}

// Liga o formulário à planilha e dá um nome claro à aba de respostas.
function ligar(formulario, idPlanilha, nomeAba) {
  const antes = SpreadsheetApp.openById(idPlanilha).getSheets().map((aba) => aba.getSheetId());
  formulario.setDestination(FormApp.DestinationType.SPREADSHEET, idPlanilha);
  for (let tentativa = 0; tentativa < 10; tentativa++) {
    SpreadsheetApp.flush();
    const nova = SpreadsheetApp.openById(idPlanilha).getSheets()
      .find((aba) => antes.indexOf(aba.getSheetId()) === -1);
    if (nova) {
      nova.setName(nomeAba);
      return;
    }
    Utilities.sleep(1000);
  }
  throw new Error("A aba de respostas não apareceu. Apague os arquivos criados e execute de novo.");
}

function letraDaColuna(aba, titulo) {
  const titulos = aba.getRange(1, 1, 1, aba.getLastColumn()).getValues()[0];
  const posicao = titulos.indexOf(titulo);
  if (posicao === -1) throw new Error("Coluna não encontrada: " + titulo);
  return String.fromCharCode(65 + posicao);
}

function montarPainel(planilha) {
  const painel = planilha.getSheetByName("Painel");
  const atuais = planilha.getSheetByName("Já participam");
  const turmaAtual = letraDaColuna(atuais, P_TURMA);
  const situacao = letraDaColuna(atuais, P_SITUACAO);
  const turmaNova = letraDaColuna(planilha.getSheetByName("Novos"), P_TURMA);

  painel.getRange(1, 1, 1, 6)
    .setValues([["Turma", "Vagas (digite aqui)", "Já participam", "Novos", "Total", "Vagas livres"]])
    .setFontWeight("bold").setBackground("#0d69b6").setFontColor("#ffffff");

  TURMAS.forEach((turma, i) => {
    const n = i + 2;
    painel.getRange(n, 1).setValue(turma);
    painel.getRange(n, 3).setFormula(
      `=COUNTIFS('Já participam'!${turmaAtual}:${turmaAtual};"*"&A${n}&"*";` +
      `'Já participam'!${situacao}:${situacao};"<>${NAO_CONTINUA}")`);
    painel.getRange(n, 4).setFormula(`=COUNTIF('Novos'!${turmaNova}:${turmaNova};"*"&A${n}&"*")`);
    painel.getRange(n, 5).setFormula(`=C${n}+D${n}`);
    painel.getRange(n, 6).setFormula(`=IF(B${n}="";"";B${n}-E${n})`);
  });
  painel.getRange(2, 2, TURMAS.length, 1).setBackground("#fff3cf");
  painel.setFrozenRows(1);
  painel.autoResizeColumns(1, 6);
}

// Planilha separada, SEM dados pessoais: é a única que pode ser publicada na web.
function criarPlanilhaConteudo() {
  const planilha = SpreadsheetApp.create("Projeto Farol - Conteúdo do site 2027 (pública)");
  const aba = planilha.getSheets()[0].setName("Aulas");
  const linhas = [
    ["Aula", "Descrição", "Para", "Idade", "Hora", "Vagas"],
    ["Inglês", "Conversas, jogos e palavras do dia a dia.", "", "A confirmar", "9h", "a confirmar"],
    ["Música (violão)", "Primeiros acordes e músicas simples para quem está começando.", "", "A confirmar", "9h", "a confirmar"],
    ["Futebol", "Treino, jogo em equipe e respeito dentro e fora do campo.", "Meninos", "A confirmar", "10h", "a confirmar"],
    ["Balé", "Postura, ritmo e expressão, no tempo de cada criança.", "Meninas", "A confirmar", "10h", "a confirmar"]
  ];
  aba.getRange(1, 1, 50, 6).setNumberFormat("@");
  aba.getRange(1, 1, linhas.length, 6).setValues(linhas);
  aba.getRange(1, 1, 1, 6).setFontWeight("bold").setBackground("#0d69b6").setFontColor("#ffffff");
  const opcoes = SpreadsheetApp.newDataValidation()
    .requireValueInList(["abertas", "cheia", "a confirmar"], true).build();
  aba.getRange(2, 6, 49, 1).setDataValidation(opcoes);
  aba.setFrozenRows(1);
  return planilha;
}
