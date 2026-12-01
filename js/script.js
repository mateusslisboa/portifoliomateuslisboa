// Aguarda o carregamento completo da estrutura HTML antes de executar o script
document.addEventListener("DOMContentLoaded", function () {

    // =========================================================
    // 1. ALTERNÂNCIA DE TEMA (CLARO / ESCURO)
    // =========================================================
    const btnTema = document.getElementById("btn-tema");

    btnTema.addEventListener("click", function () {
        document.body.classList.toggle("tema-escuro");

        // Atualiza o texto do botão conforme o tema ativo
        if (document.body.classList.contains("tema-escuro")) {
            btnTema.textContent = "Tema Claro";
        } else {
            btnTema.textContent = "Tema Escuro";
        }
    });

    // =========================================================
    // 2. MENU RESPONSIVO PARA DISPOSITIVOS MÓVEIS
    // =========================================================
    const btnMenu = document.getElementById("btn-menu");
    const menuNavegacao = document.getElementById("menu-navegacao");
    const linksMenu = menuNavegacao.querySelectorAll("a");

    btnMenu.addEventListener("click", function () {
        menuNavegacao.classList.toggle("ativo");
    });

    // Fecha o menu móvel automaticamente ao clicar em qualquer link
    linksMenu.forEach(function (link) {
        link.addEventListener("click", function () {
            menuNavegacao.classList.remove("ativo");
        });
    });

    // =========================================================
    // 3. VALIDAÇÃO DO FORMULÁRIO E SIMULAÇÃO DE ENVIO
    // =========================================================
    const formulario = document.getElementById("form-contato");
    const campoNome = document.getElementById("nome");
    const campoEmail = document.getElementById("email");
    const campoMensagem = document.getElementById("mensagem");

    const erroNome = document.getElementById("erro-nome");
    const erroEmail = document.getElementById("erro-email");
    const erroMensagem = document.getElementById("erro-mensagem");
    const feedbackEnvio = document.getElementById("feedback-envio");

    // Expressão regular para validar o formato padrão de e-mail (usuario@dominio.com)
    function validarFormatoEmail(email) {
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regexEmail.test(email);
    }

    formulario.addEventListener("submit", function (evento) {
        // Impede o recarregamento padrão da página ao enviar o formulário
        evento.preventDefault();

        // Limpa mensagens anteriores
        erroNome.textContent = "";
        erroEmail.textContent = "";
        erroMensagem.textContent = "";
        feedbackEnvio.style.display = "none";

        let formularioValido = true;

        const valorNome = campoNome.value.trim();
        const valorEmail = campoEmail.value.trim();
        const valorMensagem = campoMensagem.value.trim();

        // Validação do campo Nome
        if (valorNome === "") {
            erroNome.textContent = "Por favor, preencha o seu nome.";
            formularioValido = false;
        }

        // Validação do campo E-mail (preenchimento e formato)
        if (valorEmail === "") {
            erroEmail.textContent = "Por favor, informe o seu e-mail.";
            formularioValido = false;
        } else if (!validarFormatoEmail(valorEmail)) {
            erroEmail.textContent = "Informe um e-mail válido (exemplo: usuario@dominio.com).";
            formularioValido = false;
        }

        // Validação do campo Mensagem
        if (valorMensagem === "") {
            erroMensagem.textContent = "Por favor, escreva uma mensagem antes de enviar.";
            formularioValido = false;
        }

        // Se todos os campos estiverem válidos, simula o envio
        if (formularioValido) {
            formulario.reset(); // Limpa os campos do formulário
            feedbackEnvio.textContent = "Mensagem enviada com sucesso! Obrigado pelo contato, " + valorNome + ".";
            feedbackEnvio.style.display = "block";
            alert("Mensagem enviada com sucesso!");
        }
    });
});