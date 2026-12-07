const formInscricao = document.querySelector("#form-inscricao");
const inputNome = document.querySelector("#nome");
const inputEmail = document.querySelector("#email");
const inputTelefone = document.querySelector("#telefone");
const selectTurma = document.querySelector("#turma");
const erroInscricao = document.querySelector("#erro-inscricao");
const confirmacaoInscricao = document.querySelector("#confirmacao-inscricao");

const mostrarErro = (mensagem, campo) => {
  erroInscricao.textContent = mensagem;
  erroInscricao.classList.add("visivel");
  confirmacaoInscricao.hidden = true;
  if (campo) campo.focus();
};

const limparErro = () => {
  erroInscricao.textContent = "";
  erroInscricao.classList.remove("visivel");
};

const validarInscricao = (evento) => {
  evento.preventDefault();
  limparErro();

  const nome = inputNome.value.trim();
  const email = inputEmail.value.trim();
  const telefone = inputTelefone.value.trim();
  const turmaValor = selectTurma.value;

  if (nome.length < 2) {
    mostrarErro("Informe seu nome completo para concluir a inscrição.", inputNome);
    return;
  }

  const padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!padraoEmail.test(email)) {
    mostrarErro("Informe um endereço de e-mail válido (ex: nome@dominio.com).", inputEmail);
    return;
  }

  if (telefone !== "" && !/^\d{11}$/.test(telefone)) {
    mostrarErro("O WhatsApp deve conter exatamente 11 números com DDD (ex: 66999999999) ou ficar em branco.", inputTelefone);
    return;
  }

  if (turmaValor === "") {
    mostrarErro("Selecione uma preferência de horário da turma.", selectTurma);
    return;
  }

  const textoTurma = selectTurma.options[selectTurma.selectedIndex].text;
  const nivelMarcado = document.querySelector('input[name="nivel_experiencia"]:checked');
  const interessesMarcados = Array.from(
    document.querySelectorAll('input[name="interesses"]:checked')
  ).map((item) => {
    const label = document.querySelector(`label[for="${item.id}"]`);
    return label ? label.textContent : item.value;
  });

  // Monta o cartão de confirmação usando manipulação segura do DOM
  confirmacaoInscricao.innerHTML = "";

  const titulo = document.createElement("h3");
  titulo.textContent = "Inscrição registrada com sucesso!";

  const saudacao = document.createElement("p");
  saudacao.textContent = `Olá, ${nome}! Sua solicitação para o Grupo de Estudos de Psicologia Analítica e Tarot foi recebida.`;

  const detalhes = document.createElement("p");
  detalhes.textContent = `Turma escolhida: ${textoTurma} | E-mail de contato: ${email}.`;

  confirmacaoInscricao.append(titulo, saudacao, detalhes);

  if (nivelMarcado) {
    const labelNivel = document.querySelector(`label[for="${nivelMarcado.id}"]`);
    const infoNivel = document.createElement("p");
    infoNivel.textContent = `Nível informado: ${labelNivel ? labelNivel.textContent : nivelMarcado.value}.`;
    confirmacaoInscricao.appendChild(infoNivel);
  }

  if (interessesMarcados.length > 0) {
    const infoInteresses = document.createElement("p");
    infoInteresses.textContent = `Temas de interesse: ${interessesMarcados.join(", ")}.`;
    confirmacaoInscricao.appendChild(infoInteresses);
  }

  confirmacaoInscricao.hidden = false;
  confirmacaoInscricao.scrollIntoView({ behavior: "smooth", block: "nearest" });
  formInscricao.reset();
};

const btnLimpar = formInscricao.querySelector('button[type="reset"]');

formInscricao.addEventListener("submit", validarInscricao);

btnLimpar.addEventListener("click", () => {
  limparErro();
  confirmacaoInscricao.hidden = true;
  confirmacaoInscricao.innerHTML = "";
});
