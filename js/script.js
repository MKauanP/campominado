window.onload = function () {
    let nome = prompt("Qual é o seu nome?");
    document.getElementById("mensagem").textContent = "Olá, " + nome + "! Há 40 bombas neste tabuleiro.";
}

const telaInicio = document.getElementById("tela-inicio");
const telaInstrucoes = document.getElementById("tela-instrucoes");
const telaJogo = document.getElementById("tela-jogo");

const btnJogar = document.getElementById("btn-jogar");
const btnInstrucoes = document.getElementById("btn-instrucoes");
const btnVoltar = document.getElementById("btn-voltar");

const container = document.getElementById("matriz-container");

const menu = document.getElementById("menu-acoes");
const btnBandeira = document.getElementById("btn-bandeira");
const btnPa = document.getElementById("btn-pa");

const tamanho = 16;
const quantidadeMinas = 40;

let tabuleiro = [];

let linhaSelecionada = 0;
let colunaSelecionada = 0;

btnJogar.addEventListener("click", () => {
    telaInicio.classList.add("escondido");
    telaJogo.classList.remove("escondido");

    iniciarJogo();
});

btnInstrucoes.addEventListener("click", () => {
    telaInicio.classList.add("escondido");
    telaInstrucoes.classList.remove("escondido");
});

btnVoltar.addEventListener("click", () => {
    telaInstrucoes.classList.add("escondido");
    telaInicio.classList.remove("escondido");
});

function iniciarJogo() {

    tabuleiro = [];
    container.innerHTML = "";

    criarTabuleiro();
    colocarMinas();
    calcularNumeros();
    desenharTabuleiro();

}

function criarTabuleiro() {

    for (let linha = 0; linha < tamanho; linha++) {

        tabuleiro[linha] = [];

        for (let coluna = 0; coluna < tamanho; coluna++) {

            tabuleiro[linha][coluna] = {
                mina: false,
                aberta: false,
                bandeira: false,
                numero: 0
            };

        }

    }

}

function colocarMinas() {

    let minas = 0;

    while (minas < quantidadeMinas) {

        let linha = Math.floor(Math.random() * tamanho);
        let coluna = Math.floor(Math.random() * tamanho);

        if (!tabuleiro[linha][coluna].mina) {

            tabuleiro[linha][coluna].mina = true;
            minas++;

        }

    }

}

function calcularNumeros() {

    for (let linha = 0; linha < tamanho; linha++) {

        for (let coluna = 0; coluna < tamanho; coluna++) {

            if (tabuleiro[linha][coluna].mina) {
                continue;
            }

            let total = 0;

            for (let i = -1; i <= 1; i++) {

                for (let j = -1; j <= 1; j++) {

                    let novaLinha = linha + i;
                    let novaColuna = coluna + j;

                    if (
                        novaLinha >= 0 &&
                        novaLinha < tamanho &&
                        novaColuna >= 0 &&
                        novaColuna < tamanho
                    ) {

                        if (tabuleiro[novaLinha][novaColuna].mina) {
                            total++;
                        }

                    }

                }

            }

            tabuleiro[linha][coluna].numero = total;

        }

    }

}

function desenharTabuleiro() {

    container.innerHTML = "";

    for (let linha = 0; linha < tamanho; linha++) {

        for (let coluna = 0; coluna < tamanho; coluna++) {

            const celula = document.createElement("div");
            celula.classList.add("celula");

            celula.addEventListener("click", (evento) => {

                linhaSelecionada = linha;
                colunaSelecionada = coluna;

                menu.classList.remove("escondido");

                menu.style.left = evento.pageX - 40 + "px";
                menu.style.top = evento.pageY - 70 + "px";

            });

            container.appendChild(celula);

        }

    }

}

btnPa.addEventListener("click", () => {

    abrirCelula(linhaSelecionada, colunaSelecionada);

    menu.classList.add("escondido");

});

btnBandeira.addEventListener("click", () => {

    const indice = linhaSelecionada * tamanho + colunaSelecionada;

    const div = container.children[indice];

    const celula = tabuleiro[linhaSelecionada][colunaSelecionada];

    if (celula.aberta) {
        return;
    }

    celula.bandeira = !celula.bandeira;

    if (celula.bandeira) {
        div.innerHTML = "(bandeira)";
    } else {
        div.innerHTML = "";
    }

    menu.classList.add("escondido");

});

function abrirCelula(linha, coluna) {

    const celula = tabuleiro[linha][coluna];

    if (celula.aberta || celula.bandeira) {
        return;
    }

    const indice = linha * tamanho + coluna;
    const div = container.children[indice];

    celula.aberta = true;

    div.classList.add("aberta");

    if (celula.mina) {

        revelarMinas();

        setTimeout(() => {
            alert("Você perdeu!");
        }, 100);

        return;
    }

    if (celula.numero > 0) {

        div.innerHTML = celula.numero;

    } else {

        for (let i = -1; i <= 1; i++) {

            for (let j = -1; j <= 1; j++) {

                let novaLinha = linha + i;
                let novaColuna = coluna + j;

                if (
                    novaLinha >= 0 &&
                    novaLinha < tamanho &&
                    novaColuna >= 0 &&
                    novaColuna < tamanho
                ) {

                    abrirCelula(
                        novaLinha,
                        novaColuna
                    );

                }

            }

        }

    }

    verificarVitoria();

}

function revelarMinas() {

    for (let linha = 0; linha < tamanho; linha++) {

        for (let coluna = 0; coluna < tamanho; coluna++) {

            if (tabuleiro[linha][coluna].mina) {

                const indice = linha * tamanho + coluna;

                const div = container.children[indice];

                div.innerHTML = "(bomba)";
                div.classList.add("mina");

            }

        }

    }

}

function verificarVitoria() {

    let abertas = 0;

    for (let linha = 0; linha < tamanho; linha++) {

        for (let coluna = 0; coluna < tamanho; coluna++) {

            if (tabuleiro[linha][coluna].aberta) {
                abertas++;
            }

        }

    }

    if (
        abertas ===
        (tamanho * tamanho) - quantidadeMinas
    ) {

        setTimeout(() => {
            alert("Parabéns! Você venceu!");
        }, 100);

    }

}

document.addEventListener("click", (evento) => {

    if (
        !menu.contains(evento.target) &&
        !evento.target.classList.contains("celula")
    ) {

        menu.classList.add("escondido");

    }

});