// Validação do formulário de Estudante
// Campos: nome, minibio e foto

const formEstudante = document.getElementById("form-estudante");
const campoNome = document.getElementById("nomeEstudante");
const campoMinibio = document.getElementById("minibio");
const campoFoto = document.getElementById("foto");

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

// Nome: obrigatório e entre 3 e 80 caracteres
function validarNome() {
  const nome = campoNome.value.trim();

  if (nome === "") {
    mostrarErro(campoNome, "erro-nome", "O nome é obrigatório.");
    return false;
  }
  if (nome.length < 3) {
    mostrarErro(campoNome, "erro-nome", "O nome precisa ter pelo menos 3 caracteres.");
    return false;
  }
  if (nome.length > 80) {
    mostrarErro(campoNome, "erro-nome", "O nome pode ter no máximo 80 caracteres.");
    return false;
  }

  limparErro(campoNome, "erro-nome");
  return true;
}

// Minibio: obrigatória e entre 10 e 300 caracteres
function validarMinibio() {
  const minibio = campoMinibio.value.trim();

  if (minibio === "") {
    mostrarErro(campoMinibio, "erro-minibio", "A minibio é obrigatória.");
    return false;
  }
  if (minibio.length < 10) {
    mostrarErro(campoMinibio, "erro-minibio", "A minibio precisa ter pelo menos 10 caracteres.");
    return false;
  }
  if (minibio.length > 300) {
    mostrarErro(campoMinibio, "erro-minibio", "A minibio pode ter no máximo 300 caracteres.");
    return false;
  }

  limparErro(campoMinibio, "erro-minibio");
  return true;
}

// Foto: é opcional, mas se escolher um arquivo ele tem que ser imagem de até 2 MB
function validarFoto() {
  const arquivo = campoFoto.files[0];

  if (arquivo === undefined) {
    limparErro(campoFoto, "erro-foto");
    return true;
  }
  if (arquivo.type.startsWith("image/") === false) {
    mostrarErro(campoFoto, "erro-foto", "O arquivo precisa ser uma imagem.");
    return false;
  }
  if (arquivo.size > 2 * 1024 * 1024) {
    mostrarErro(campoFoto, "erro-foto", "A imagem pode ter no máximo 2 MB.");
    return false;
  }

  limparErro(campoFoto, "erro-foto");
  return true;
}

// Eventos dos campos
// blur: valida quando o usuário sai do campo
// input: se o campo está com erro, valida de novo enquanto o usuário corrige
campoNome.addEventListener("blur", validarNome);
campoNome.addEventListener("input", function () {
  if (campoNome.classList.contains("is-invalid")) {
    validarNome();
  }
});

campoMinibio.addEventListener("blur", validarMinibio);
campoMinibio.addEventListener("input", function () {
  if (campoMinibio.classList.contains("is-invalid")) {
    validarMinibio();
  }
});

// o campo de arquivo usa o evento change
campoFoto.addEventListener("change", validarFoto);

// Evento de envio
formEstudante.addEventListener("submit", function (evento) {
  let tudoValido = true;

  // chama todas as validações (sem parar na primeira) para mostrar todos os erros
  if (validarNome() === false) {
    tudoValido = false;
  }
  if (validarMinibio() === false) {
    tudoValido = false;
  }
  if (validarFoto() === false) {
    tudoValido = false;
  }

  // se tiver erro, impede o envio. Se estiver tudo certo, o formulário é enviado normalmente
  if (tudoValido === false) {
    evento.preventDefault();
  }
});
