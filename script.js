// ESTADOS DO JOGO
const estados = {
    cartas: [
        {id: 1, valor: "A", pareado: false}, // pareada exemplo
        {id: 2, valor: "A", pareado: false}, // pareada exemplo
        {id: 3, valor: "B", pareado: false},
        {id: 4, valor: "B", pareado: false},
        {id: 5, valor: "C", pareado: false},
        {id: 6, valor: "C", pareado: false},
        {id: 7, valor: "D", pareado: false},
        {id: 8, valor: "D", pareado: false},
        {id: 9, valor: "E", pareado: false},
        {id: 10, valor: "E", pareado: false}
    ],
    cartasViradas: [],
    paresEncontrados: 0,
    bloqueado: false,
    tentativas: 0
}
// FIM ESTADOS DO JOGO

// FUNÇÕES BASE (INICIO)
// VERIFICAR SE O JOGO TA BLOQUEADO (INÍCIO) 
const jogoBloqueado = () => estados.bloqueado === true

// jogoBloqueado()

// VERIFICAR SE A CARTA FOI PAREADA (INICIO)
const cartaPareada = (carta) => carta.pareado === true
// console.log(cartaPareada(carta1 = estados.cartas[4]));

// VERIFICAR SE 2 (DUAS) CARTA FOI VIRADA (INICIO)

const limiteCartasAtingido = function () {
    const numeroCartaVirada = estados.cartasViradas.length
    return numeroCartaVirada === 2
}
// console.log(limiteCartasAtingido())

const limparBufferTemporario = () => estados.cartasViradas = []
// FUNÇÕES BASE (FIM)

const conferirJogada = function () {
    if (limiteCartasAtingido()) {
        if (estados.cartasViradas[0].valor === estados.cartasViradas[1].valor) {
            //Ambas recebem se forem iguais
            estados.cartasViradas[0].pareado = true
            estados.cartasViradas[1].pareado = true

            //Imcrementa mais a cada par
            estados.paresEncontrados += 1

            // limpando buffer temporário
            limparBufferTemporario()
            console.log(estados);

        }else{
            console.log("erro 1");
            limparBufferTemporario()
        }
    } else{
        console.log("erro 2");
    }
        
}

const virarCarta = function(carta) {

    //Verificar se o game esta bloqueado
    if (jogoBloqueado()) return 

    // verificar se a carta em questão ja foi pareado
    if (cartaPareada(carta)) return

    // Verificar se ainda contém espaço para alocar carta
    if (estados.cartasViradas.length >= 2) return

    // adicionar no final de cartas viradas se tiver espaço
    estados.cartasViradas.push(carta)

    if (limiteCartasAtingido()) {
        estados.tentativas += 1
        estados.bloqueado = true
        setTimeout(()=> {
            conferirJogada()
            estados.bloqueado = false
        },800)
    }
}
// virarCarta(estados.cartas[6])


// script para embaralhar as cartas
const embaralharCartas = () => {
    for (let i = estados.cartas.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [estados.cartas[i], estados.cartas[j]] = [estados.cartas[j], estados.cartas[i]]
    }
}

