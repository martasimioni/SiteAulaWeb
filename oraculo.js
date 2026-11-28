// Baralho de Arcanos Maiores com correspondências na Psicologia Analítica
// Dica: se baixar as imagens localmente, troque as URLs por "img/0.webp", "img/1.webp", etc.
const arcanos = [
  {
    numero: "0",
    nome: "O Louco",
    arquetipo: "Criança Divina / Trickster",
    imagem: "https://tarotcenter.com.br/images/cartas/rider-waite/0.webp",
    alt: "Carta O Louco do Tarot Rider-Waite, um jovem à beira do precipício",
    significado: "Representa o início de um ciclo, potencial puro e abertura ao desconhecido sem o peso excessivo do controle.",
    reflexao: "Em que área da sua vida vale permitir-se dar o primeiro passo sem ter todas as respostas?"
  },
  {
    numero: "I",
    nome: "O Mago",
    arquetipo: "O Ego Consciente",
    imagem: "https://tarotcenter.com.br/images/cartas/rider-waite/1.webp",
    alt: "Carta O Mago do Tarot Rider-Waite com os símbolos dos quatro elementos sobre a mesa",
    significado: "Simboliza foco, vontade direcionada e capacidade de transformar ideias em ações concretas com os recursos disponíveis.",
    reflexao: "Quais ferramentas internas você já possui hoje, mas ainda hesita em colocar em prática?"
  },
  {
    numero: "II",
    nome: "A Sacerdotisa",
    arquetipo: "A Anima / Sabedoria Interior",
    imagem: "https://tarotcenter.com.br/images/cartas/rider-waite/2.webp",
    alt: "Carta A Sacerdotisa do Tarot Rider-Waite sentada entre dois pilares",
    significado: "Convida ao silêncio, à escuta intuitiva e à observação dos sinais sutis que emergem do inconsciente.",
    reflexao: "O que você já percebe intuitivamente sobre essa situação, mas está tentando racionalizar demais?"
  },
  {
    numero: "III",
    nome: "A Imperatriz",
    arquetipo: "A Grande Mãe",
    imagem: "https://tarotcenter.com.br/images/cartas/rider-waite/3.webp",
    alt: "Carta A Imperatriz do Tarot Rider-Waite em meio à natureza abundante",
    significado: "Expressa fertilidade criativa, autocuidado e o amadurecimento orgânico de projetos e vínculos.",
    reflexao: "O que precisa ser nutrido com mais paciência e gentileza na sua rotina agora?"
  },
  {
    numero: "IX",
    nome: "O Eremita",
    arquetipo: "O Velho Sábio",
    imagem: "https://tarotcenter.com.br/images/cartas/rider-waite/9.webp",
    alt: "Carta O Eremita do Tarot Rider-Waite segurando uma lanterna no alto de uma montanha",
    significado: "Aponta para o recolhimento saudável, a introspecção e a busca por lucidez longe do ruído externo.",
    reflexao: "Qual verdade aparece quando você se afasta das expectativas dos outros e ouve o próprio ritmo?"
  },
  {
    numero: "X",
    nome: "A Roda da Fortuna",
    arquetipo: "Sincronicidade e Ciclos",
    imagem: "https://tarotcenter.com.br/images/cartas/rider-waite/10.webp",
    alt: "Carta A Roda da Fortuna do Tarot Rider-Waite com figuras simbólicas ao redor",
    significado: "Lembra que a vida se move em ciclos constantes; nem toda mudança está sob controle, mas a postura diante dela está.",
    reflexao: "Que padrão repetitivo você consegue reconhecer agora para responder de um jeito diferente?"
  },
  {
    numero: "XIII",
    nome: "A Morte",
    arquetipo: "Transformação e Renascimento",
    imagem: "https://tarotcenter.com.br/images/cartas/rider-waite/13.webp",
    alt: "Carta A Morte do Tarot Rider-Waite com o sol nascendo ao fundo",
    significado: "Marca o encerramento natural de uma fase para abrir espaço ao novo no processo de individuação.",
    reflexao: "O que já cumpriu seu papel na sua trajetória e pede despedida consciente?"
  },
  {
    numero: "XV",
    nome: "O Diabo",
    arquetipo: "A Sombra",
    imagem: "https://tarotcenter.com.br/images/cartas/rider-waite/15.webp",
    alt: "Carta O Diabo do Tarot Rider-Waite com duas figuras acorrentadas em primeiro plano",
    significado: "Traz à luz desejos reprimidos, apegos ou medos que ganham força justamente quando são negados.",
    reflexao: "Qual corrente nessa situação parece externa, mas na verdade pode ser solta por uma escolha sua?"
  },
  {
    numero: "XVII",
    nome: "A Estrela",
    arquetipo: "Esperança e Renovação Psíquica",
    imagem: "https://tarotcenter.com.br/images/cartas/rider-waite/17.webp",
    alt: "Carta A Estrela do Tarot Rider-Waite derramando água sob um céu estrelado",
    significado: "Indica clareza após momentos turbulentos, reconexão com o propósito e confiança serena no caminho.",
    reflexao: "Qual pequeno sinal de alívio ou inspiração merece sua atenção hoje?"
  },
  {
    numero: "XXI",
    nome: "O Mundo",
    arquetipo: "O Self / Integração",
    imagem: "https://tarotcenter.com.br/images/cartas/rider-waite/21.webp",
    alt: "Carta O Mundo do Tarot Rider-Waite com uma figura dançante envolta por uma coroa de louros",
    significado: "Simboliza síntese, fechamento harmônico de um ciclo e integração das lições vividas.",
    reflexao: "Que conquista ou amadurecimento recente você ainda não reconheceu plenamente em si?"
  }
];

// Posições correspondentes aos métodos descritos em metodos.html
const posicoesPorMetodo = {
  1: ["Carta Única — Insight do Momento"],
  3: [
    "Carta 1 — A Sombra (O que pede consciência)",
    "Carta 2 — O Ego (Como você está lidando agora)",
    "Carta 3 — O Self (Caminho de integração)"
  ]
};

// Elementos do DOM
const formOraculo = document.querySelector("#form-oraculo");
const inputIntencao = document.querySelector("#intencao");
const selectMetodo = document.querySelector("#metodo");
const mensagemErro = document.querySelector("#mensagem-erro");
const btnReiniciar = document.querySelector("#btn-reiniciar");
const statusLeitura = document.querySelector("#status-leitura");
const mesaCartas = document.querySelector("#mesa-cartas");
const resultadoTiragem = document.querySelector("#resultado-tiragem");

// Estado atual da tiragem
let baralhoEmbaralhado = [];
let limiteCartas = 0;
let cartasEscolhidas = 0;

// Embaralhamento Fisher-Yates sem alterar o array original
const embaralharBaralho = (lista) => {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
};

const exibirErro = (texto) => {
  mensagemErro.textContent = texto;
  mensagemErro.classList.add("visivel");
};

const limparErro = () => {
  mensagemErro.textContent = "";
  mensagemErro.classList.remove("visivel");
};

const criarResumoIntencao = (intencao, quantidade) => {
  const resumo = document.createElement("div");
  resumo.classList.add("resumo-intencao");

  const tituloMetodo = quantidade === 1 ? "Tiragem Simples (1 carta)" : "A Tríade Psíquica (3 cartas)";
  const paragrafo = document.createElement("p");
  const destaque = document.createElement("strong");
  destaque.textContent = `${tituloMetodo} — Intenção: `;

  paragrafo.appendChild(destaque);
  paragrafo.appendChild(document.createTextNode(intencao));
  resumo.appendChild(paragrafo);

  resultadoTiragem.appendChild(resumo);
};

const renderizarCartaRevelada = (arcano, tituloPosicao) => {
  const card = document.createElement("article");
  card.classList.add("card-arcano");

  const selo = document.createElement("span");
  selo.classList.add("selo-arcano");
  selo.textContent = arcano.numero;

  const posicao = document.createElement("p");
  posicao.classList.add("posicao-carta");
  posicao.textContent = tituloPosicao;

  const titulo = document.createElement("h4");
  titulo.textContent = `${arcano.numero} - ${arcano.nome}`;

  const tagArquetipo = document.createElement("span");
  tagArquetipo.classList.add("arquetipo-tag");
  tagArquetipo.textContent = `Arquétipo: ${arcano.arquetipo}`;

  const figure = document.createElement("figure");
  const img = document.createElement("img");
  img.src = arcano.imagem;
  img.alt = arcano.alt;
  figure.appendChild(img);

  const significado = document.createElement("p");
  significado.textContent = arcano.significado;

  const reflexao = document.createElement("p");
  reflexao.classList.add("pergunta-reflexiva");
  reflexao.textContent = `Reflexão: ${arcano.reflexao}`;

  card.append(selo, posicao, titulo, tagArquetipo, figure, significado, reflexao);
  resultadoTiragem.appendChild(card);
};

const bloquearMesaRestante = () => {
  const botoesMesa = mesaCartas.querySelectorAll(".carta-virada");
  botoesMesa.forEach((botao) => {
    botao.disabled = true;
  });
};

const escolherCarta = (indice, botaoCarta) => {
  if (cartasEscolhidas >= limiteCartas) return;

  const arcanoSorteado = baralhoEmbaralhado[indice];
  const tituloPosicao = posicoesPorMetodo[limiteCartas][cartasEscolhidas];

  botaoCarta.disabled = true;
  botaoCarta.classList.add("escolhida");
  botaoCarta.textContent = arcanoSorteado.numero;

  renderizarCartaRevelada(arcanoSorteado, tituloPosicao);
  cartasEscolhidas++;

  if (cartasEscolhidas < limiteCartas) {
    const faltam = limiteCartas - cartasEscolhidas;
    const palavra = faltam === 1 ? "carta" : "cartas";
    statusLeitura.textContent = `Você revelou ${cartasEscolhidas} de ${limiteCartas}. Escolha mais ${faltam} ${palavra} na mesa.`;
  } else {
    bloquearMesaRestante();
    statusLeitura.textContent = "Leitura concluída. Leia as reflexões abaixo ou clique em 'Nova Tiragem' para consultar novamente.";
  }
};

const montarMesa = () => {
  mesaCartas.innerHTML = "";

  baralhoEmbaralhado.forEach((_, indice) => {
    const botaoCarta = document.createElement("button");
    botaoCarta.type = "button";
    botaoCarta.classList.add("carta-virada");
    botaoCarta.setAttribute("aria-label", `Escolher carta virada número ${indice + 1}`);
    botaoCarta.textContent = `Carta ${indice + 1}`;

    botaoCarta.addEventListener("click", () => {
      escolherCarta(indice, botaoCarta);
    });

    mesaCartas.appendChild(botaoCarta);
  });
};

const prepararTiragem = (evento) => {
  evento.preventDefault();
  limparErro();

  const intencao = inputIntencao.value.trim();
  const metodoSelecionado = parseInt(selectMetodo.value, 10);

  // Cláusulas de guarda para entradas vazias ou inválidas
  if (intencao === "") {
    exibirErro("Escreva uma pergunta ou intenção antes de embaralhar as cartas.");
    inputIntencao.focus();
    return;
  }

  if (intencao.length < 5) {
    exibirErro("Detalhe um pouco mais sua intenção (mínimo de 5 caracteres).");
    inputIntencao.focus();
    return;
  }

  if (isNaN(metodoSelecionado) || !posicoesPorMetodo[metodoSelecionado]) {
    exibirErro("Selecione um método de tiragem válido (Simples ou Tríade Psíquica).");
    selectMetodo.focus();
    return;
  }

  // Reinicia estado para suportar usos sucessivos
  limiteCartas = metodoSelecionado;
  cartasEscolhidas = 0;
  baralhoEmbaralhado = embaralharBaralho(arcanos);
  resultadoTiragem.innerHTML = "";

  criarResumoIntencao(intencao, limiteCartas);
  montarMesa();

  const palavra = limiteCartas === 1 ? "1 carta" : `${limiteCartas} cartas`;
  statusLeitura.textContent = `Mesa pronta! Concentre-se na sua questão e clique em ${palavra} abaixo para revelá-las.`;
};

const reiniciarTiragem = () => {
  formOraculo.reset();
  limparErro();
  mesaCartas.innerHTML = "";
  resultadoTiragem.innerHTML = "";
  statusLeitura.textContent = "";
  limiteCartas = 0;
  cartasEscolhidas = 0;
  inputIntencao.focus();
};

formOraculo.addEventListener("submit", prepararTiragem);
btnReiniciar.addEventListener("click", reiniciarTiragem);
