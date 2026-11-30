// Validação do formulário de Atividade
// Campos: título, tipo, descrição, data de início, data de fim, situação, ano e semestre

const formAtividade = document.getElementById("form-atividade");
const campoTitulo = document.getElementById("tituloAtividade");
const campoTipo = document.getElementById("tipoAtividade");
const campoDescricao = document.getElementById("descricaoAtividade");
const campoDataInicio = document.getElementById("dataInicio");
const campoDataFim = document.getElementById("dataFim");
const campoSituacao = document.getElementById("situacao");
const campoAno = document.getElementById("anoLetivo");
const campoSemestre = document.getElementById("semestreLetivo");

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

// Título: obrigatório e entre 3 e 100 caracteres
function validarTitulo() {
  const titulo = campoTitulo.value.trim();

  if (titulo === "") {
    mostrarErro(campoTitulo, "erro-titulo", "O título é obrigatório.");
    return false;
  }
  if (titulo.length < 3) {
    mostrarErro(campoTitulo, "erro-titulo", "O título precisa ter pelo menos 3 caracteres.");
    return false;
  }
  if (titulo.length > 100) {
    mostrarErro(campoTitulo, "erro-titulo", "O título pode ter no máximo 100 caracteres.");
    return false;
  }

  limparErro(campoTitulo, "erro-titulo");
  return true;
}

// Tipo: precisa escolher uma opção
function validarTipo() {
  if (campoTipo.value === "") {
    mostrarErro(campoTipo, "erro-tipo", "Escolha o tipo da atividade.");
    return false;
  }

  limparErro(campoTipo, "erro-tipo");
  return true;
}

// Descrição: obrigatória e entre 10 e 300 caracteres
function validarDescricao() {
  const descricao = campoDescricao.value.trim();

  if (descricao === "") {
    mostrarErro(campoDescricao, "erro-descricao", "A descrição é obrigatória.");
    return false;
  }
  if (descricao.length < 10) {
    mostrarErro(campoDescricao, "erro-descricao", "A descrição precisa ter pelo menos 10 caracteres.");
    return false;
  }
  if (descricao.length > 300) {
    mostrarErro(campoDescricao, "erro-descricao", "A descrição pode ter no máximo 300 caracteres.");
    return false;
  }

  limparErro(campoDescricao, "erro-descricao");
  return true;
}

// Data de início: obrigatória
function validarDataInicio() {
  if (campoDataInicio.value === "") {
    mostrarErro(campoDataInicio, "erro-data-inicio", "Informe a data de início.");
    return false;
  }

  limparErro(campoDataInicio, "erro-data-inicio");
  return true;
}

// Data de fim: obrigatória e não pode ser antes da data de início
function validarDataFim() {
  if (campoDataFim.value === "") {
    mostrarErro(campoDataFim, "erro-data-fim", "Informe a data de fim.");
    return false;
  }

  // só compara se a data de início também foi preenchida
  if (campoDataInicio.value !== "") {
    const inicio = new Date(campoDataInicio.value);
    const fim = new Date(campoDataFim.value);

    if (fim < inicio) {
      mostrarErro(campoDataFim, "erro-data-fim", "A data de fim não pode ser antes da data de início.");
      return false;
    }
  }

  limparErro(campoDataFim, "erro-data-fim");
  return true;
}

// Situação: precisa escolher uma opção
function validarSituacao() {
  if (campoSituacao.value === "") {
    mostrarErro(campoSituacao, "erro-situacao", "Escolha a situação da atividade.");
    return false;
  }

  limparErro(campoSituacao, "erro-situacao");
  return true;
}

// Ano letivo: obrigatório e entre 2000 e 2100
function validarAno() {
  if (campoAno.value === "") {
    mostrarErro(campoAno, "erro-ano", "Informe o ano letivo.");
    return false;
  }

  const ano = Number(campoAno.value);

  if (ano < 2000 || ano > 2100) {
    mostrarErro(campoAno, "erro-ano", "O ano precisa estar entre 2000 e 2100.");
    return false;
  }

  limparErro(campoAno, "erro-ano");
  return true;
}

// Semestre: precisa escolher uma opção
function validarSemestre() {
  if (campoSemestre.value === "") {
    mostrarErro(campoSemestre, "erro-semestre", "Escolha o semestre.");
    return false;
  }

  limparErro(campoSemestre, "erro-semestre");
  return true;
}

// Eventos dos campos de texto
// blur: valida quando o usuário sai do campo
// input: se o campo está com erro, valida de novo enquanto o usuário corrige
campoTitulo.addEventListener("blur", validarTitulo);
campoTitulo.addEventListener("input", function () {
  if (campoTitulo.classList.contains("is-invalid")) {
    validarTitulo();
  }
});

campoDescricao.addEventListener("blur", validarDescricao);
campoDescricao.addEventListener("input", function () {
  if (campoDescricao.classList.contains("is-invalid")) {
    validarDescricao();
  }
});

campoAno.addEventListener("blur", validarAno);
campoAno.addEventListener("input", function () {
  if (campoAno.classList.contains("is-invalid")) {
    validarAno();
  }
});

// Eventos das listas e das datas (usam change)
campoTipo.addEventListener("change", validarTipo);
campoSituacao.addEventListener("change", validarSituacao);
campoSemestre.addEventListener("change", validarSemestre);

campoDataInicio.addEventListener("change", function () {
  validarDataInicio();
  // a data de fim depende da data de início, então confere de novo se ela já foi preenchida
  if (campoDataFim.value !== "") {
    validarDataFim();
  }
});

campoDataFim.addEventListener("change", validarDataFim);

// Evento de envio
formAtividade.addEventListener("submit", function (evento) {
  let tudoValido = true;

  // chama todas as validações (sem parar na primeira) para mostrar todos os erros
  if (validarTitulo() === false) {
    tudoValido = false;
  }
  if (validarTipo() === false) {
    tudoValido = false;
  }
  if (validarDescricao() === false) {
    tudoValido = false;
  }
  if (validarDataInicio() === false) {
    tudoValido = false;
  }
  if (validarDataFim() === false) {
    tudoValido = false;
  }
  if (validarSituacao() === false) {
    tudoValido = false;
  }
  if (validarAno() === false) {
    tudoValido = false;
  }
  if (validarSemestre() === false) {
    tudoValido = false;
  }

  // se tiver erro, impede o envio. Se estiver tudo certo, o formulário é enviado normalmente
  if (tudoValido === false) {
    evento.preventDefault();
  }
});
