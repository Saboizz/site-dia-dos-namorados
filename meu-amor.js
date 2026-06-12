const botaoSim = document.getElementById("sim");
const botaoNao = document.getElementById("nao");
const mensagem = document.getElementById("mensagem");

botaoSim.addEventListener("click", () => {

    mensagem.innerHTML = `
        <img src="amor.jpeg" class="foto-final">

        <h1>💖 Feliz Dia dos Namorados 💖</h1>

        <p>
            Obrigado por fazer parte da minha vida.
        </p>

        <p>
            Você é a melhor coisa que me aconteceu.
        </p>

        <p>
            Te amo hoje, amanhã e para sempre. ❤️
        </p>

        <h2>🥰 Eu te amo, Leticia! 🥰</h2>
    `;

    botaoSim.style.display = "none";
    botaoNao.style.display = "none";

    criarChuvaDeCoracoes();
});

botaoNao.addEventListener("mouseover", () => {
    const largura = window.innerWidth - 150;
    const altura = window.innerHeight - 100;

    const x = Math.random() * largura;
    const y = Math.random() * altura;

    botaoNao.style.position = "absolute";
    botaoNao.style.left = x + "px";
    botaoNao.style.top = y + "px";
});

function criarChuvaDeCoracoes() {

    const intervalo = setInterval(() => {

        const coracao = document.createElement("div");

        coracao.innerHTML = "❤️";
        coracao.classList.add("coracao");

        coracao.style.left =
            Math.random() * window.innerWidth + "px";

        coracao.style.top =
            window.innerHeight + "px";

        document.body.appendChild(coracao);

        setTimeout(() => {
            coracao.remove();
        }, 4000);

    }, 150);

    setTimeout(() => {
        clearInterval(intervalo);
    }, 10000);
}