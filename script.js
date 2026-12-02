
// 1. CONTADOR DE NAMORO

const inicioNamoro = new Date(2026, 10, 2);

function atualizarContador() {
    const hoje = new Date();

    const inicio = new Date(2026, 10, 2);
    const dataHoje = new Date(
        hoje.getFullYear(),
        hoje.getMonth(),
        hoje.getDate()
    );

    const diferenca = dataHoje - inicio;
    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));

    const contador = document.getElementById("tempo");

    if (contador) {
        contador.textContent = dias < 0
            ? "Nossa história está prestes a começar! ❤️"
            : dias === 0
                ? "Nosso primeiro dia juntos! ❤️"
                : `${dias} dias de amor ❤️`;
    }
}

atualizarContador();


// 2. BOTÃO COMEÇAR

const botaoEntrar = document.getElementById("entrar");

if (botaoEntrar) {
    botaoEntrar.addEventListener("click", function() {
        document.querySelector(".contador").scrollIntoView({
            behavior: "smooth"
        });
    });
}


// 3. ABRIR E FECHAR A CARTA

const envelope = document.getElementById("envelope");
const selo = document.getElementById("selo");
const controleCarta = document.getElementById("controle-carta");
const instrucao = document.getElementById("instrucao-carta");

function abrirCarta() {
    envelope.classList.add("aberto");
    controleCarta.textContent = "Fechar carta";
    instrucao.textContent = "Uma mensagem especial para você ❤️";
}

function fecharCarta() {
    envelope.classList.remove("aberto");
    controleCarta.textContent = "Abrir carta";
    instrucao.textContent = "Rompa o selo para descobrir sua mensagem.";
}

if (envelope && selo && controleCarta && instrucao) {

    selo.addEventListener("click", abrirCarta);

    controleCarta.addEventListener("click", function() {
        if (envelope.classList.contains("aberto")) {
            fecharCarta();
        } else {
            abrirCarta();
        }
    });

}
// 4. SURPRESA ESCONDIDA

const botaoSurpresa = document.getElementById("surpresa");
const mensagemSurpresa = document.getElementById("mensagem-surpresa");

if (botaoSurpresa && mensagemSurpresa) {
    botaoSurpresa.addEventListener("click", function() {
        mensagemSurpresa.hidden = !mensagemSurpresa.hidden;

        botaoSurpresa.textContent = mensagemSurpresa.hidden
            ? "Clique aqui ❤️"
            : "Esconder surpresa";
    });
}

// SURPRESA FINAL DO CAÇA AO TESOURO

const botaoTesouro = document.getElementById("revelar-tesouro");
const tesouroEscondido = document.getElementById("tesouro-escondido");

if (botaoTesouro && tesouroEscondido) {

    botaoTesouro.addEventListener("click", function() {

        tesouroEscondido.hidden = false;

        botaoTesouro.textContent = "Você encontrou seu presente! ❤️";

        botaoTesouro.disabled = true;

        tesouroEscondido.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

}
