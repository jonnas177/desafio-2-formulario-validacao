document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formulario");
  if (!form) return;

  const nome = document.getElementById("nome");
  const nascimento = document.getElementById("nascimento");
  const cpf = document.getElementById("cpf");
  const sexo = document.getElementById("sexo");
  const email = document.getElementById("email");
  const telefone = document.getElementById("telefone");
  const consentimento = document.getElementById("consentimento");

  const campos = [nome, nascimento, cpf, sexo, email, telefone, consentimento].filter(Boolean);

  function mostrarErro(campo, mensagem) {
    if (!campo) return;
    campo.classList.add("invalido");
    const container = campo.closest(".campo");
    const spanErro = container ? container.querySelector(".erro") : null;
    if (spanErro) {
      spanErro.textContent = mensagem;
    }
  }

  function limparErro(campo) {
    if (!campo) return;
    campo.classList.remove("invalido");
    const container = campo.closest(".campo");
    const spanErro = container ? container.querySelector(".erro") : null;
    if (spanErro) {
      spanErro.textContent = "";
    }
  }

  function validarNome() {
    if (!nome) return true;
    const valor = nome.value.trim();
    const partes = valor.split(/\s+/).filter(Boolean);
    if (valor === "") {
      mostrarErro(nome, "Por favor, digite seu nome completo.");
      return false;
    }
    if (partes.length < 2) {
      mostrarErro(nome, "Digite nome e sobrenome.");
      return false;
    }
    limparErro(nome);
    return true;
  }

  function validarNascimento() {
    if (!nascimento) return true;
    if (nascimento.value === "") {
      mostrarErro(nascimento, "Informe sua data de nascimento.");
      return false;
    }
    limparErro(nascimento);
    return true;
  }

  function validarCpf() {
    if (!cpf) return true;
    const numeros = cpf.value.replace(/\D/g, "");
    if (numeros === "") {
      mostrarErro(cpf, "Por favor, digite seu CPF.");
      return false;
    }
    if (numeros.length !== 11) {
      mostrarErro(cpf, "O CPF deve conter 11 números.");
      return false;
    }
    limparErro(cpf);
    return true;
  }

  function validarSexo() {
    if (!sexo) return true;
    if (sexo.value === "") {
      mostrarErro(sexo, "Selecione uma opção.");
      return false;
    }
    limparErro(sexo);
    return true;
  }

  function validarEmail() {
    if (!email) return true;
    const valor = email.value.trim();
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (valor === "") {
      mostrarErro(email, "Por favor, digite seu e-mail.");
      return false;
    }
    if (!regexEmail.test(valor)) {
      mostrarErro(email, "Digite um e-mail válido.");
      return false;
    }
    limparErro(email);
    return true;
  }

  function validarTelefone() {
    if (!telefone) return true;
    const numeros = telefone.value.replace(/\D/g, "");
    if (numeros === "") {
      mostrarErro(telefone, "Por favor, digite seu telefone.");
      return false;
    }
    if (numeros.length < 10 || numeros.length > 11) {
      mostrarErro(telefone, "Digite um telefone válido com DDD.");
      return false;
    }
    limparErro(telefone);
    return true;
  }

  function validarConsentimento() {
    if (!consentimento) return true;
    if (!consentimento.checked) {
      mostrarErro(consentimento, "Você precisa aceitar os termos para continuar.");
      return false;
    }
    limparErro(consentimento);
    return true;
  }

  // Máscara de CPF
  if (cpf) {
    cpf.addEventListener("input", () => {
      let v = cpf.value.replace(/\D/g, "").slice(0, 11);
      v = v.replace(/(\d{3})(\d)/, "$1.$2");
      v = v.replace(/(\d{3})(\d)/, "$1.$2");
      v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
      cpf.value = v;
      limparErro(cpf);
    });
  }

  // Máscara de Telefone
  if (telefone) {
    telefone.addEventListener("input", () => {
      let v = telefone.value.replace(/\D/g, "").slice(0, 11);
      if (v.length > 10) {
        v = v.replace(/^(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
      } else if (v.length > 6) {
        v = v.replace(/^(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
      } else if (v.length > 2) {
        v = v.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
      }
      telefone.value = v;
      limparErro(telefone);
    });
  }

  // Limpar erro ao digitar/alterar e validar ao sair do campo (blur)
  campos.forEach((campo) => {
    campo.addEventListener("input", () => {
      if (campo !== cpf && campo !== telefone) {
        limparErro(campo);
      }
    });
    campo.addEventListener("change", () => limparErro(campo));
    campo.addEventListener("blur", () => {
      if (campo === nome) validarNome();
      if (campo === nascimento) validarNascimento();
      if (campo === cpf) validarCpf();
      if (campo === sexo) validarSexo();
      if (campo === email) validarEmail();
      if (campo === telefone) validarTelefone();
      if (campo === consentimento) validarConsentimento();
    });
  });

  // Limpar erros ao clicar em Cancelar (reset)
  form.addEventListener("reset", () => {
    campos.forEach(limparErro);
  });

  // Validar tudo ao enviar o formulário
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const resultados = [
      validarNome(),
      validarNascimento(),
      validarCpf(),
      validarSexo(),
      validarEmail(),
      validarTelefone(),
      validarConsentimento()
    ];

    const formularioValido = resultados.every(Boolean);

    if (formularioValido) {
      alert("Inscrição realizada com sucesso!");
      form.reset();
    } else {
      const primeiroInvalido = form.querySelector(".invalido");
      if (primeiroInvalido) {
        primeiroInvalido.focus();
      }
    }
  });
});