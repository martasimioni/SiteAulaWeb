const inputBusca = document.querySelector("#busca-arcano");
const btnLimparBusca = document.querySelector("#btn-limpar-busca");
const contadorBusca = document.querySelector("#contador-busca");
const semResultados = document.querySelector("#sem-resultados");
const cardsArcanos = document.querySelectorAll(".grid-cartas .card-arcano");
const btnTopo = document.querySelector("#btn-topo");

// Remove acentos e padrozina para minúsculas para facilitar a busca
const normalizarTexto = (texto) => {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
};

const filtrarCartas = () => {
  const termo = normalizarTexto(inputBusca.value.trim());
  let visiveis = 0;

  cardsArcanos.forEach((card) => {
    const conteudo = normalizarTexto(card.textContent);
    const corresponde = termo === "" || conteudo.includes(termo);

    card.hidden = !corresponde;
    if (corresponde) visiveis++;
  });

  contadorBusca.textContent = `Exibindo ${visiveis} de ${cardsArcanos.length} cartas`;
  semResultados.hidden = visiveis > 0;
};

const limparBusca = () => {
  inputBusca.value = "";
  filtrarCartas();
  inputBusca.focus();
};

const alternarBotaoTopo = () => {
  if (window.scrollY > 400) {
    btnTopo.classList.add("visivel");
  } else {
    btnTopo.classList.remove("visivel");
  }
};

inputBusca.addEventListener("input", filtrarCartas);
btnLimparBusca.addEventListener("click", limparBusca);

window.addEventListener("scroll", alternarBotaoTopo);
btnTopo.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
