// Baralho completo dos 22 Arcanos Maiores (imagens locais na pasta "imagens/")
const arcanos = [
  {
    numero: "0",
    nome: "O Louco",
    arquetipo: "Criança Divina / Trickster",
    imagem: "imagens/0_olouco.webp",
    alt: "Carta O Louco do Tarot Rider-Waite, um jovem à beira do precipício",
    significado: "Representa o início de um ciclo, liberdade, espontaneidade e abertura ao desconhecido sem o peso excessivo do controle.",
    reflexao: "Em que área da sua vida vale permitir-se dar o primeiro passo mesmo sem ter todas as respostas?"
  },
  {
    numero: "I",
    nome: "O Mago",
    arquetipo: "O Ego Consciente",
    imagem: "imagens/1_omago.webp",
    alt: "Carta O Mago do Tarot Rider-Waite",
    significado: "Simboliza foco, vontade direcionada e capacidade de transformar ideias em realidade usando os recursos já disponíveis.",
    reflexao: "Quais ferramentas internas você já possui hoje, mas ainda hesita em colocar em ação?"
  },
  {
    numero: "II",
    nome: "A Sacerdotisa",
    arquetipo: "A Anima / Sabedoria Interior",
    imagem: "imagens/2_asacerdotisa.webp",
    alt: "Carta A Sacerdotisa do Tarot Rider-Waite",
    significado: "Convida ao silêncio, à escuta intuitiva e à observação dos sinais sutis que emergem do inconsciente.",
    reflexao: "O que você já percebe intuitivamente sobre essa situação, mas está tentando racionalizar demais?"
  },
  {
    numero: "III",
    nome: "A Imperatriz",
    arquetipo: "A Grande Mãe",
    imagem: "imagens/3_aimperatriz.webp",
    alt: "Carta A Imperatriz do Tarot Rider-Waite",
    significado: "Expressa fertilidade criativa, abundância, autocuidado e o amadurecimento orgânico de projetos e relacionamentos.",
    reflexao: "O que precisa ser nutrido com mais paciência, presença e cuidado na sua rotina agora?"
  },
  {
    numero: "IV",
    nome: "O Imperador",
    arquetipo: "O Pai / Estrutura",
    imagem: "imagens/4_oimperador.webp",
    alt: "Carta O Imperador do Tarot Rider-Waite",
    significado: "Simboliza autoridade interna, estabilidade, organização e a importância de estabelecer limites claros.",
    reflexao: "Onde você precisa firmar um limite ou criar mais estrutura para sustentar seus planos?"
  },
  {
    numero: "V",
    nome: "O Hierofante",
    arquetipo: "O Mestre / Tradição",
    imagem: "imagens/5_ohierofante.webp",
    alt: "Carta O Hierofante do Tarot Rider-Waite",
    significado: "Representa a busca por sentido, valores éticos, aprendizado estruturado e a ponte entre sabedoria coletiva e consciência pessoal.",
    reflexao: "Quais valores ou ensinamentos realmente fazem sentido para você hoje, e quais você segue apenas por hábito?"
  },
  {
    numero: "VI",
    nome: "Os Enamorados",
    arquetipo: "A Escolha / União dos Opostos",
    imagem: "imagens/6_osenamorados.webp",
    alt: "Carta Os Enamorados do Tarot Rider-Waite",
    significado: "Aponta para decisões conscientes, alinhamento entre razão e desejo e vínculos construídos com autenticidade.",
    reflexao: "Qual escolha atual pede que você se comprometa de verdade com o que valoriza?"
  },
  {
    numero: "VII",
    nome: "O Carro",
    arquetipo: "O Herói / Direção do Ego",
    imagem: "imagens/7_ocarro.webp",
    alt: "Carta O Carro do Tarot Rider-Waite",
    significado: "Simboliza determinação, direcionamento de forças opostas e avanço consistente rumo a um objetivo.",
    reflexao: "Você está conduzindo as rédeas da sua direção atual ou apenas reagindo às urgências externas?"
  },
  {
    numero: "VIII",
    nome: "A Força",
    arquetipo: "Integração dos Instintos",
    imagem: "imagens/8_aforca.webp",
    alt: "Carta A Força do Tarot Rider-Waite",
    significado: "Revela coragem serena, paciência e domínio emocional construído pela compaixão, e não pela repressão.",
    reflexao: "Como você pode acolher uma emoção difícil hoje com firmeza e gentileza ao mesmo tempo?"
  },
  {
    numero: "IX",
    nome: "O Eremita",
    arquetipo: "O Velho Sábio",
    imagem: "imagens/9_oeremita.webp",
    alt: "Carta O Eremita do Tarot Rider-Waite",
    significado: "Convida ao recolhimento saudável, à introspecção e à busca por lucidez longe do ruído externo.",
    reflexao: "Qual verdade aparece quando você se afasta das expectativas alheias e escuta o próprio ritmo?"
  },
  {
    numero: "X",
    nome: "A Roda da Fortuna",
    arquetipo: "Sincronicidade e Ciclos",
    imagem: "imagens/10_arodadafortuna.webp",
    alt: "Carta A Roda da Fortuna do Tarot Rider-Waite",
    significado: "Lembra que a vida se move em ciclos constantes; nem toda mudança está sob controle, mas sua postura diante dela está.",
    reflexao: "Que padrão repetitivo você consegue reconhecer agora para responder de forma diferente?"
  },
  {
    numero: "XI",
    nome: "A Justiça",
    arquetipo: "Consciência e Equidade",
    imagem: "imagens/11_ajustica.webp",
    alt: "Carta A Justiça do Tarot Rider-Waite",
    significado: "Simboliza clareza, integridade, responsabilidade pelas próprias escolhas e busca por equilíbrio verdadeiro.",
    reflexao: "Em que ponto dessa situação vale olhar com mais honestidade e menos autoengano?"
  },
  {
    numero: "XII",
    nome: "O Enforcado",
    arquetipo: "Rendição e Nova Perspectiva",
    imagem: "imagens/12_oenforcado.webp",
    alt: "Carta O Enforcado do Tarot Rider-Waite",
    significado: "Indica uma pausa necessária, desapego do controle rígido e a chance de enxergar o problema sob outro ângulo.",
    reflexao: "O que muda se você parar de forçar uma solução imediata e observar a situação de outra perspectiva?"
  },
  {
    numero: "XIII",
    nome: "A Morte",
    arquetipo: "Transformação e Renascimento",
    imagem: "imagens/13_amorte.webp",
    alt: "Carta A Morte do Tarot Rider-Waite",
    significado: "Marca o encerramento natural de uma fase para abrir espaço ao novo no processo de individuação.",
    reflexao: "O que já cumpriu seu papel na sua trajetória e pede uma despedida consciente?"
  },
  {
    numero: "XIV",
    nome: "A Temperança",
    arquetipo: "Alquimia Psíquica / Função Transcendente",
    imagem: "imagens/14_atemperanca.webp",
    alt: "Carta A Temperança do Tarot Rider-Waite",
    significado: "Representa moderação, síntese de opostos e cura gradual através do equilíbrio e da paciência.",
    reflexao: "Quais extremos na sua vida atual precisam encontrar um ponto de encontro mais saudável?"
  },
  {
    numero: "XV",
    nome: "O Diabo",
    arquetipo: "A Sombra",
    imagem: "imagens/15_odiabo.webp",
    alt: "Carta O Diabo do Tarot Rider-Waite",
    significado: "Traz à luz desejos reprimidos, medos e amarras psicológicas que ganham poder justamente quando são ignorados.",
    reflexao: "Qual corrente nessa situação parece externa, mas pode ser solta a partir de uma escolha sua?"
  },
  {
    numero: "XVI",
    nome: "A Torre",
    arquetipo: "Queda da Persona / Ruptura",
    imagem: "imagens/16_atorre.webp",
    alt: "Carta A Torre do Tarot Rider-Waite",
    significado: "Simboliza o colapso de estruturas ilusórias ou rígidas demais, abrindo caminho para uma reconstrução mais autêntica.",
    reflexao: "Que certeza ou fachada já não se sustenta e precisa dar lugar a algo mais verdadeiro?"
  },
  {
    numero: "XVII",
    nome: "A Estrela",
    arquetipo: "Esperança e Renovação Psíquica",
    imagem: "imagens/17_aestrela.webp",
    alt: "Carta A Estrela do Tarot Rider-Waite",
    significado: "Indica clareza após momentos turbulentos, inspiração serena e reconexão com o próprio propósito.",
    reflexao: "Qual pequeno sinal de alívio ou inspiração merece sua atenção hoje?"
  },
  {
    numero: "XVIII",
    nome: "A Lua",
    arquetipo: "Inconsciente Profundo e Sonhos",
    imagem: "imagens/18_alua.webp",
    alt: "Carta A Lua do Tarot Rider-Waite",
    significado: "Explora o território das incertezas, dos sonhos, das projeções e das emoções ainda pouco nítidas.",
    reflexao: "O que você está temendo agora é um fato concreto ou uma projeção dos seus medos?"
  },
  {
    numero: "XIX",
    nome: "O Sol",
    arquetipo: "Consciência Iluminada / Vitalidade",
    imagem: "imagens/19_osol.webp",
    alt: "Carta O Sol do Tarot Rider-Waite",
    significado: "Expressa lucidez, alegria genuína, autoconfiança e realização quando você se permite aparecer por inteiro.",
    reflexao: "Onde você pode celebrar suas conquistas e expressar sua vitalidade sem diminuir a própria luz?"
  },
  {
    numero: "XX",
    nome: "O Julgamento",
    arquetipo: "Despertar / Chamado à Individuação",
    imagem: "imagens/20_ojulgamento.webp",
    alt: "Carta O Julgamento do Tarot Rider-Waite",
    significado: "Convida à revisão honesta do passado, ao perdão e à resposta madura a um novo chamado de propósito.",
    reflexao: "Que aprendizado do passado está pronto para ser integrado sem culpa para você seguir adiante?"
  },
  {
    numero: "XXI",
    nome: "O Mundo",
    arquetipo: "O Self / Totalidade",
    imagem: "imagens/21_omundo.webp",
    alt: "Carta O Mundo do Tarot Rider-Waite",
    significado: "Simboliza plenitude, encerramento harmônico de um ciclo e integração das lições vividas ao longo da jornada.",
    reflexao: "Qual amadurecimento recente você já conquistou, mas ainda não reconheceu plenamente em si?"
  }
];

// Elementos do DOM
const btnPreparar = document.querySelector("#btn-preparar");
const btnReiniciar = document.querySelector("#btn-reiniciar");
const mensagemErro = document.querySelector("#mensagem-erro");
const statusLeitura = document.querySelector("#status-leitura");
const mesaCartas = document.querySelector("#mesa-cartas");
const resultadoTiragem = document.querySelector("#resultado-tiragem");

// Estado atual da tiragem
let baralhoEmbaralhado = [];
let mesaAtiva = false;
let cartaJaEscolhida = false;

// Embaralhamento Fisher-Yates sem alterar o array original
const embaralharBaralho = (lista) => {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
};

const exibirMensagem = (texto) => {
  mensagemErro.textContent = texto;
  mensagemErro.classList.add("visivel");
};

const limparMensagem = () => {
  mensagemErro.textContent = "";
  mensagemErro.classList.remove("visivel");
};

const renderizarCartaRevelada = (arcano) => {
  resultadoTiragem.innerHTML = "";

  const card = document.createElement("article");
  card.classList.add("card-arcano");

  const selo = document.createElement("span");
  selo.classList.add("selo-arcano");
  selo.textContent = arcano.numero;

  const posicao = document.createElement("p");
  posicao.classList.add("posicao-carta");
  posicao.textContent = "Tiragem Simples — Arcano Revelado";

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

  // Leva o olhar do visitante diretamente para a carta revelada
  resultadoTiragem.scrollIntoView({ behavior: "smooth", block: "nearest" });
};

const bloquearMesa = () => {
  const botoesMesa = mesaCartas.querySelectorAll(".carta-virada");
  botoesMesa.forEach((botao) => {
    botao.disabled = true;
  });
};

const escolherCarta = (indice, botaoCarta) => {
  if (!mesaAtiva || cartaJaEscolhida) return;

  cartaJaEscolhida = true;
  const arcanoSorteado = baralhoEmbaralhado[indice];

  botaoCarta.classList.add("escolhida");
  botaoCarta.textContent = arcanoSorteado.numero;
  bloquearMesa();

  renderizarCartaRevelada(arcanoSorteado);
  statusLeitura.textContent = `Carta revelada: ${arcanoSorteado.nome}. Clique em "Nova Tiragem" para consultar o oráculo novamente.`;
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

const prepararTiragem = () => {
  limparMensagem();

  baralhoEmbaralhado = embaralharBaralho(arcanos);
  mesaAtiva = true;
  cartaJaEscolhida = false;
  resultadoTiragem.innerHTML = "";

  montarMesa();
  statusLeitura.textContent = "Os 22 Arcanos Maiores foram embaralhados. Concentre-se na sua questão e clique em 1 carta abaixo.";
};

const reiniciarTiragem = () => {
  if (!mesaAtiva && resultadoTiragem.innerHTML === "") {
    exibirMensagem("Nenhuma tiragem foi iniciada ainda. Clique em 'Embaralhar e Preparar Mesa' para começar.");
    return;
  }

  limparMensagem();
  mesaCartas.innerHTML = "";
  resultadoTiragem.innerHTML = "";
  statusLeitura.textContent = "Mesa limpa. Clique em 'Embaralhar e Preparar Mesa' quando quiser realizar uma nova consulta.";
  mesaAtiva = false;
  cartaJaEscolhida = false;
};

btnPreparar.addEventListener("click", prepararTiragem);
btnReiniciar.addEventListener("click", reiniciarTiragem);
