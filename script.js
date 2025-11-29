// camelCase

// document que usamos aqui no JS se refere ao HTML. Depois vou anotar no caderno. Anotar também sobre o getElementById ~tem outras anotações que deixei no google gemini para anotar depois. anotar sobre o site heroicons 

// CÓDIGO DA AULA: app13  o link para validar o certificado está na descrição do vídeo!  JÁ VALIDEI O CERTIFICADO DA PRIMEIRA AULA !

//ACABAMOS A AULA, MAS AINDA RESTOU ALGUNS MINUTOS, PAUSA: 2:01

// const não pode mudar
const botaoPlayPause = document.getElementById("play-pause"); 
const botaoProximoCapitulo = document.getElementById("proximo"); 
const botaoCapituloAnterior = document.getElementById("anteiror"); 
const audio = document.getElementById("audio-capitulo");
const textoCapitulo = document.getElementById("capitulo");
const qtdCapitulos = 10;


let taTocando = false;  //let pode mudar
let capituloAtual = 1;
// console.log(audio);

function tocarFaixa() {
    console.log("Clicou!");
    audio.play();
    taTocando = true;
    console.log("Deu play!");

    botaoPlayPause.classList.add("tocando");
}

function pausarFaixa() {
    console.log("Clicou!");
    audio.pause();
    taTocando = false;
    console.log("Deu pause!");

    botaoPlayPause.classList.remove("tocando");

}

function tocarOuPausar() {
    if (taTocando === true) {
        pausarFaixa();
    } else {
        tocarFaixa();
    }
}

function proximoCapitulo() {
    pausarFaixa();

    if (capituloAtual < qtdCapitulos) {
        capituloAtual = capituloAtual + 1;
    } else {
        capituloAtual = 1;
    }

    audio.src = "./audios/" + capituloAtual + ".mp3";
    textoCapitulo.innerText = "Capítulo " + capituloAtual
}

function capituloAnterior() {
    pausarFaixa();
    if (capituloAtual === 1) {
        capituloAtual = qtdCapitulos;
    } else {
        capituloAtual = capituloAtual - 1;
    }

    audio.src = "./audios/" + capituloAtual + ".mp3";
    textoCapitulo.innerText = "Capítulo " + capituloAtual

}


botaoPlayPause.addEventListener("click", tocarOuPausar);
botaoProximoCapitulo.addEventListener("click", proximoCapitulo);
botaoCapituloAnterior.addEventListener("click", capituloanterior);