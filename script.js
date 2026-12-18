const form = document.getElementById("form");
const assunto = document.getElementById("assunto");
const campoQual = document.getElementById("campoQual");

// Mostra ou esconde o campo "Qual?"
assunto.addEventListener("change", function () {
  if (assunto.value === "Outro") {
    campoQual.style.display = "block";
  } else {
    campoQual.style.display = "none";
  }
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let valido = true;

  // Pegar os elementos
  const nome = document.getElementById("nome");
  const email = document.getElementById("email");
  const qual = document.getElementById("qual");
  const mensagem = document.getElementById("mensagem");
  const telefone = document.getElementById("telefone");
  const autorizo = document.getElementById("autorizo");
  const sucesso = document.getElementById("sucesso");

  // Limpar erros anteriores
  sucesso.textContent = "";
  const erros = document.querySelectorAll(".msg-erro");
  erros.forEach(el => el.textContent = "");
  const campos = [nome, email, assunto, qual, mensagem, telefone];
  campos.forEach(c => c.classList.remove("erro"));

  // 1. Nome
  if (nome.value.trim().length < 3) {
    nome.classList.add("erro");
    document.getElementById("erroNome").textContent = "Nome deve ter pelo menos 3 caracteres.";
    valido = false;
  }

  // 2. E-mail
  if (!email.value.includes("@") || !email.value.includes(".")) {
    email.classList.add("erro");
    document.getElementById("erroEmail").textContent = "Digite um e-mail válido.";
    valido = false;
  }

  // 3. Assunto e "Qual?"
  if (assunto.value === "") {
    assunto.classList.add("erro");
    document.getElementById("erroAssunto").textContent = "Escolha um assunto.";
    valido = false;
  } else if (assunto.value === "Outro" && qual.value.trim() === "") {
    qual.classList.add("erro");
    document.getElementById("erroQual").textContent = "Informe qual é o assunto.";
    valido = false;
  }

  // 4. Mensagem
  const tamMsg = mensagem.value.trim().length;
  if (tamMsg < 10 || tamMsg > 300) {
    mensagem.classList.add("erro");
    document.getElementById("erroMensagem").textContent = "Mensagem deve ter entre 10 e 300 caracteres.";
    valido = false;
  }

  // 5. Telefone (opcional)
  const formatoTel = /^\(\d{2}\) \d{5}-\d{4}$/;
  if (telefone.value.trim() !== "" && !formatoTel.test(telefone.value.trim())) {
    telefone.classList.add("erro");
    document.getElementById("erroTelefone").textContent = "Use o formato (99) 99999-9999.";
    valido = false;
  }

  // 6. Autorizo contato
  if (!autorizo.checked) {
    document.getElementById("erroAutorizo").textContent = "Você precisa autorizar o contato.";
    valido = false;
  }

  // Sucesso
  if (valido) {
    sucesso.textContent = "Enviado com sucesso! Obrigado, " + nome.value.trim() + ".";
  }
});
