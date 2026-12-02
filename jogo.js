
// FOTOS DO JOGO

const fotos = [
    "fotos-jogo/foto1.jpg.jpeg",
    "fotos-jogo/foto2.jpg.jpeg",
    "fotos-jogo/foto3.jpg.jpeg",
    "fotos-jogo/foto4.jpg.jpeg",
    "fotos-jogo/foto5.jpg.jpeg"
];

// ELEMENTOS DO HTML

const tabuleiro = document.getElementById("tabuleiro");
const contadorPares = document.getElementById("pares-encontrados");
const contadorTentativas = document.getElementById("tentativas");
const mensagemFinal = document.getElementById("mensagem-final");

// VARIÁVEIS

let cartasViradas = [];
let paresEncontrados = 0;
let tentativas = 0;
let bloqueado = false;

let cartas = [...fotos, ...fotos];

// EMBARALHAR CARTAS

function embaralhar(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}

// INICIAR JOGO

function iniciarJogo() {

    tabuleiro.innerHTML = "";

    // Garante que a mensagem de vitória comece escondida
    mensagemFinal.hidden = true;

    cartas = embaralhar([...fotos, ...fotos]);

    cartas.forEach((foto) => {

        const carta = document.createElement("button");

        carta.classList.add("carta-jogo");
        carta.type = "button";
        carta.setAttribute("aria-label", "Virar carta");

        carta.innerHTML = `
            <div class="carta-interior">
                <div class="frente-carta"></div>

                <div class="verso-carta">
                    <img src="${foto}" alt="Uma lembrança nossa">
                </div>
            </div>
        `;

        carta.addEventListener("click", function() {
            virarCarta(carta, foto);
        });

        tabuleiro.appendChild(carta);

    });
}

// VIRAR CARTA

function virarCarta(carta, foto) {

    if (bloqueado) return;
    if (carta.classList.contains("virada")) return;
    if (carta.classList.contains("encontrada")) return;

    carta.classList.add("virada");

    cartasViradas.push({
        elemento: carta,
        foto: foto
    });

    if (cartasViradas.length === 2) {

        tentativas++;
        contadorTentativas.textContent = tentativas;

        verificarPar();

    }
}

// VERIFICAR SE ENCONTROU UM PAR

function verificarPar() {

    const primeira = cartasViradas[0];
    const segunda = cartasViradas[1];

    if (primeira.foto === segunda.foto) {

        primeira.elemento.classList.add("encontrada");
        segunda.elemento.classList.add("encontrada");

        paresEncontrados++;

        contadorPares.textContent = paresEncontrados + " de 5";

        cartasViradas = [];

        // A VITÓRIA SÓ ACONTECE QUANDO ENCONTRAR OS 5 PARES
        if (paresEncontrados === 5) {
            finalizarJogo();
        }

    } else {

        bloqueado = true;

        setTimeout(() => {

            primeira.elemento.classList.remove("virada");
            segunda.elemento.classList.remove("virada");

            cartasViradas = [];
            bloqueado = false;

        }, 1000);

    }
}

// MOSTRAR A TELA DE VITÓRIA

function finalizarJogo() {

    mensagemFinal.hidden = false;

    setTimeout(() => {

        mensagemFinal.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 300);

}

// EXECUTAR O JOGO

iniciarJogo();
