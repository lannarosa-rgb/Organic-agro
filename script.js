// AgroForte - script.js

const tema = document.getElementById("tema");
const body = document.body;

// Alternar modo escuro
tema.addEventListener("click", () => {
    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {
        tema.textContent = "☀️";
    } else {
        tema.textContent = "🌙";
    }
});

// Botão voltar ao topo
const topo = document.getElementById("topo");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topo.classList.add("mostrar");
    } else {
        topo.classList.remove("mostrar");
    }
});

topo.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Botão de mensagem
const mensagem = document.getElementById("mensagem");

mensagem.addEventListener("click", () => {
    alert("Obrigado por apoiar a agricultura orgânica e um futuro sustentável! 🌱");
});

// Efeito de digitação no título
const titulo = document.getElementById("titulo");

const texto = "AgroForte";

titulo.textContent = "";

let i = 0;

function escrever() {
    if (i < texto.length) {
        titulo.textContent += texto.charAt(i);
        i++;
        setTimeout(escrever, 150);
    }
}

escrever();

// Animação ao aparecer na tela
const elementos = document.querySelectorAll(
".card, .lista div, .curiosidades div, .conteudo, .galeria img"
);

function revelar() {

    elementos.forEach((el) => {

        const posicao = el.getBoundingClientRect().top;

        if (posicao < window.innerHeight - 100) {

            el.classList.add("ativo");

        }

    });

}

window.addEventListener("scroll", revelar);

revelar();
