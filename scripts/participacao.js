// Validação do formulário de Participação
// Campos: estudante, atividade, função e descrição da contribuição

const formParticipacao = document.getElementById("form-participacao");
const campoEstudante = document.getElementById("participante");
const campoAtividade = document.getElementById("participacaoAtividade");
const campoFuncao = document.getElementById("funcao");
const campoContribuicao = document.getElementById("contribuicao");

// Mostra a mensagem de erro embaixo do campo e deixa o campo vermelho
function mostrarErro(campo, idMensagem, texto) {
  campo.classList.add("is-invalid");
  document.getElementById(idMensagem).textContent = texto;
}

// Tira a mensagem e o vermelho do campo
function limparErro(campo, idMensagem) {
  campo.classList.remove("is-invalid");
  document.getElementById(idMensagem).textContent = "";
}

// Estudante: precisa escolher uma opção (a primeira opção tem value vazio)
function validarEstudante() {
  if (campoEstudante.value === "") {
    mostrarErro(campoEstudante, "erro-estudante", "Escolha um estudante.");
    return false;
  }

  limparErro(campoEstudante, "erro-estudante");
  return true;
}

// Atividade: precisa escolher uma opção
function validarAtividade() {
  if (campoAtividade.value === "") {
    mostrarErro(campoAtividade, "erro-atividade", "Escolha uma atividade.");
    return false;
  }

  limparErro(campoAtividade, "erro-atividade");
  return true;
}

// Função: obrigatória e entre 3 e 60 caracteres
function validarFuncao() {
  const funcao = campoFuncao.value.trim();

  if (funcao === "") {
    mostrarErro(campoFuncao, "erro-funcao", "A função é obrigatória.");
    return false;
  }
  if (funcao.length < 3) {
    mostrarErro(campoFuncao, "erro-funcao", "A função precisa ter pelo menos 3 caracteres.");
    return false;
  }
  if (funcao.length > 60) {
    mostrarErro(campoFuncao, "erro-funcao", "A função pode ter no máximo 60 caracteres.");
    return false;
  }

  limparErro(campoFuncao, "erro-funcao");
  return true;
}

// Contribuição: obrigatória e entre 10 e 300 caracteres
function validarContribuicao() {
  const contribuicao = campoContribuicao.value.trim();

  if (contribuicao === "") {
    mostrarErro(campoContribuicao, "erro-contribuicao", "Descreva a contribuição do estudante.");
    return false;
  }
  if (contribuicao.length < 10) {
    mostrarErro(campoContribuicao, "erro-contribuicao", "A descrição precisa ter pelo menos 10 caracteres.");
    return false;
  }
  if (contribuicao.length > 300) {
    mostrarErro(campoContribuicao, "erro-contribuicao", "A descrição pode ter no máximo 300 caracteres.");
    return false;
  }

  limparErro(campoContribuicao, "erro-contribuicao");
  return true;
}

// Eventos das listas (usam change)
campoEstudante.addEventListener("change", validarEstudante);
campoAtividade.addEventListener("change", validarAtividade);

// Eventos dos campos de texto
// blur: valida quando o usuário sai do campo
// input: se o campo está com erro, valida de novo enquanto o usuário corrige
campoFuncao.addEventListener("blur", validarFuncao);
campoFuncao.addEventListener("input", function () {
  if (campoFuncao.classList.contains("is-invalid")) {
    validarFuncao();
  }
});

campoContribuicao.addEventListener("blur", validarContribuicao);
campoContribuicao.addEventListener("input", function () {
  if (campoContribuicao.classList.contains("is-invalid")) {
    validarContribuicao();
  }
});

// Evento de envio
formParticipacao.addEventListener("submit", function (evento) {
  let tudoValido = true;

  // chama todas as validações (sem parar na primeira) para mostrar todos os erros
  if (validarEstudante() === false) {
    tudoValido = false;
  }
  if (validarAtividade() === false) {
    tudoValido = false;
  }
  if (validarFuncao() === false) {
    tudoValido = false;
  }
  if (validarContribuicao() === false) {
    tudoValido = false;
  }

  // se tiver erro, impede o envio. Se estiver tudo certo, o formulário é enviado normalmente
  if (tudoValido === false) {
    evento.preventDefault();
  }
});
