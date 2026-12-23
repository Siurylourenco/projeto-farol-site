// Lê os dados de config.js e monta a página. Normalmente não precisa editar.
const pegar = (id) => document.getElementById(id);

function criar(tag, texto, classe) {
  const elemento = document.createElement(tag);
  if (texto) elemento.textContent = texto;
  if (classe) elemento.className = classe;
  return elemento;
}

const VAGAS = {
  "abertas": "Vagas abertas",
  "cheia": "Turma cheia",
  "a confirmar": "Vagas a confirmar"
};

function criarCartao(aula) {
  const item = criar("li", "", "aula");
  const titulo = criar("h4", aula.nome);
  titulo.style.backgroundColor = aula.cor;
  const detalhes = criar("dl");
  [["Para", aula.publico], ["Idade", aula.idade]].forEach(([nome, valor]) => {
    if (!valor) return;
    const linha = criar("div");
    linha.append(criar("dt", nome), criar("dd", valor));
    detalhes.append(linha);
  });
  item.append(titulo, criar("p", aula.descricao), detalhes, criar("p", VAGAS[aula.vagas] || "", "vaga"));
  return item;
}

// Junta as aulas que começam na mesma hora.
function mostrarAulas() {
  const horas = [...new Set(CONFIG.aulas.map((aula) => aula.hora))]
    .sort((a, b) => (parseInt(a) || 99) - (parseInt(b) || 99));
  horas.forEach((hora) => {
    const lista = criar("ul", "", "lista-aulas");
    CONFIG.aulas.filter((aula) => aula.hora === hora).forEach((aula) => lista.append(criarCartao(aula)));
    pegar("lista-aulas").append(criar("h3", CONFIG.dia + (/^\d/.test(hora) ? ", às " : ", ") + hora, "hora"), lista);
  });
}

function mostrarDuvidas() {
  CONFIG.duvidas.forEach((duvida) => {
    const bloco = criar("details");
    bloco.append(criar("summary", duvida.pergunta), criar("p", duvida.resposta));
    pegar("lista-duvidas").append(bloco);
  });
}

function prepararInscricao() {
  const linkValido = /^https:\/\/(docs\.google\.com\/forms|forms\.gle)\//.test(CONFIG.linkFormulario);
  if (CONFIG.inscricoesAbertas && linkValido) {
    pegar("botao-formulario").href = CONFIG.linkFormulario;
    pegar("botao-formulario").hidden = false;
    // O link completo (docs.google.com) aparece dentro da página. O curto (forms.gle) só abre pelo botão.
    if (/^https:\/\/docs\.google\.com\/forms\/.+\/viewform/.test(CONFIG.linkFormulario)) {
      pegar("quadro-formulario").src = CONFIG.linkFormulario.split("?")[0] + "?embedded=true";
      pegar("quadro-formulario").hidden = false;
    }
  } else {
    pegar("aviso-formulario").textContent = CONFIG.inscricoesAbertas
      ? "O formulário será aberto em breve."
      : "As inscrições estão fechadas no momento.";
    pegar("aviso-formulario").hidden = false;
  }
  if (CONFIG.whatsapp) {
    pegar("botao-whatsapp").href = "https://wa.me/" + CONFIG.whatsapp.replace(/\D/g, "");
    pegar("botao-whatsapp").hidden = false;
  }
}

function prepararInstagram() {
  if (!CONFIG.instagram) return;
  pegar("link-instagram").href = "https://www.instagram.com/" + CONFIG.instagram + "/";
  pegar("link-instagram").hidden = false;
}

function prepararBotaoLetra() {
  const botao = pegar("botao-letra");
  botao.addEventListener("click", () => {
    const grande = document.documentElement.classList.toggle("letra-grande");
    botao.setAttribute("aria-pressed", grande);
  });
}

// Lê uma tabela CSV, respeitando textos entre aspas.
function lerCSV(texto) {
  const linhas = [[""]];
  let aspas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    const linha = linhas[linhas.length - 1];
    if (aspas) {
      if (c === '"' && texto[i + 1] === '"') { linha[linha.length - 1] += '"'; i++; }
      else if (c === '"') aspas = false;
      else linha[linha.length - 1] += c;
    } else if (c === '"') aspas = true;
    else if (c === ",") linha.push("");
    else if (c === "\n") linhas.push([""]);
    else if (c !== "\r") linha[linha.length - 1] += c;
  }
  return linhas;
}

// Busca as aulas na planilha da liderança. Se falhar, usa as do config.js.
async function buscarAulas() {
  if (!CONFIG.planilhaConteudo) return;
  try {
    const resposta = await fetch(CONFIG.planilhaConteudo, { signal: AbortSignal.timeout(6000) });
    if (!resposta.ok) throw new Error("Erro " + resposta.status);
    const [titulos, ...linhas] = lerCSV(await resposta.text());
    const coluna = (nome) => titulos.findIndex((t) => t.trim() === nome);
    if (["Aula", "Hora", "Vagas"].some((nome) => coluna(nome) === -1)) throw new Error("Colunas não encontradas");
    const valor = (linha, nome) => (linha[coluna(nome)] || "").trim();
    const cores = ["#ffe890", "#b3e58e", "#fbb584", "#89cff1", "#8ed3da"];
    const novas = linhas.filter((linha) => valor(linha, "Aula")).map((linha, i) => {
      const nome = valor(linha, "Aula");
      const antiga = CONFIG.aulas.find((aula) => aula.nome === nome);
      return {
        nome,
        descricao: valor(linha, "Descrição"),
        publico: valor(linha, "Para"),
        idade: valor(linha, "Idade"),
        hora: valor(linha, "Hora") || "horário a confirmar",
        vagas: valor(linha, "Vagas").toLowerCase(),
        cor: antiga ? antiga.cor : cores[i % cores.length]
      };
    });
    if (novas.length) CONFIG.aulas = novas;
  } catch (erro) {
    console.warn("Planilha de conteúdo indisponível, usando config.js:", erro.message);
  }
}

function mostrarSobre() {
  CONFIG.sobre.forEach((texto) => pegar("texto-sobre").append(criar("p", texto)));
  CONFIG.fotos.forEach((foto) => {
    const imagem = criar("img");
    imagem.src = foto.arquivo;
    imagem.alt = foto.descricao;
    imagem.loading = "lazy";
    pegar("fotos").append(imagem);
  });
  pegar("fotos").hidden = CONFIG.fotos.length === 0;
}

function mostrarContato() {
  pegar("local").textContent = CONFIG.local;
  pegar("link-mapa").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(CONFIG.local);
  if (CONFIG.telefone) {
    pegar("link-telefone").textContent = CONFIG.telefone;
    pegar("link-telefone").href = "tel:+55" + CONFIG.telefone.replace(/\D/g, "");
    pegar("linha-telefone").hidden = false;
  }
  if (CONFIG.email) {
    pegar("link-email").textContent = CONFIG.email;
    pegar("link-email").href = "mailto:" + CONFIG.email;
    pegar("linha-email").hidden = false;
  }
}

// Modo usado dentro do site da base (endereço terminado em ?base=1):
// esconde menu e rodapé e informa a altura para não criar rolagem dupla.
function prepararModoBase() {
  if (!new URLSearchParams(location.search).has("base")) return;
  document.documentElement.classList.add("dentro-da-base");
  const avisar = (dados) => parent.postMessage({ origem: "projeto-farol", ...dados }, "*");
  new ResizeObserver(() => avisar({ altura: Math.ceil(document.body.getBoundingClientRect().height) })).observe(document.body);
  document.addEventListener("click", (evento) => {
    const link = evento.target.closest('a[href^="#"]');
    if (!link) return;
    evento.preventDefault();
    avisar({ irPara: Math.round(document.querySelector(link.hash).getBoundingClientRect().top + scrollY) });
  });
}

async function iniciar() {
  pegar("aviso-demo").hidden = !CONFIG.demonstracao;
  pegar("texto-apresentacoes").textContent = CONFIG.apresentacoes;
  pegar("apresentacoes").hidden = !CONFIG.apresentacoes;
  mostrarSobre();
  mostrarContato();
  mostrarDuvidas();
  prepararInscricao();
  prepararInstagram();
  prepararBotaoLetra();
  prepararModoBase();
  await buscarAulas();
  mostrarAulas();
}

iniciar();
