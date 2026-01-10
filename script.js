// ESTADOS DO JOGO
const estados = {
    cartas: [
        {id: 1, valor: "A", pareado: false}, 
        {id: 2, valor: "A", pareado: false}, 
        {id: 3, valor: "B", pareado: false},
        {id: 4, valor: "B", pareado: false},
        {id: 5, valor: "C", pareado: false},
        {id: 6, valor: "C", pareado: false},
        {id: 7, valor: "D", pareado: false},
        {id: 8, valor: "D", pareado: false},
        {id: 9, valor: "E", pareado: false},
        {id: 10, valor: "E", pareado: false}, 
        {id: 11, valor: "F", pareado: false}, 
        {id: 12, valor: "F", pareado: false}, 
    ],
    cartasViradas: [],
    paresEncontrados: 0,
    bloqueado: false,
    tentativas: 0
}
// FIM ESTADOS DO JOGO

// ------------------------------------------------ EXECUÇÕES DOM ----------------------------------------------

const cartas = document.querySelectorAll('.card')
cartas.forEach(domCarta => {
    domCarta.addEventListener("click", () => {
        if (jogoBloqueado()) return   // evita clique extra

        const cartaId = parseInt(domCarta.dataset.id)
        const carta = estados.cartas.find(c => c.id === cartaId)

        virarCarta(carta)

        domCarta.classList.add('flipped')

        if (cartaEstado.pareado) {
            domCarta.classList.add('pareado')
        }

        // atualizar tentativas e pares no front
        document.querySelector('.status-tentativas').innerText = `Tentativas: ${estados.tentativas}`
        document.querySelector('.status-pares').innerText = `Pares: ${estados.paresEncontrados}`

    })
})

const embaralharCartasDom = () => {
    estados.cartas.forEach((carta, index) => {
        const domCarta = Array.from(cartas).find(c => parseInt(c.dataset.id) === carta.id)
        if (domCarta) {
            domCarta.style.order = index
        }
    })
}
// ------------------------------------------------ EXECUÇÕES DOM ----------------------------------------------

// ------------------------------------------------ FUNÇÕES BASE ----------------------------------------------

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

const atualizarStatus = () => {
    document.querySelector(".status-pares").innerText = `Pares: ${estados.paresEncontrados}`
    document.querySelector(".status-tentativas").innerText = `Tentativas: ${estados.tentativas}`
}

const conferirJogada = function () {
    const [c1, c2] = estados.cartasViradas
    // console.log(c1, c2);
    if (limiteCartasAtingido()) {
        if (c1.valor === c2.valor) {
            //Ambas recebem se forem iguais
            c1.pareado = true
            c2.pareado = true

            //Imcrementa mais a cada par
            estados.paresEncontrados += 1
            atualizarStatus()

        }else{
            // console.log("erro 1");
            cartas.forEach(domCarta => {
                const cartaId = parseInt(domCarta.dataset.id)
                if (cartaId === c1.id || cartaId === c2.id) {
                    domCarta.classList.remove('flipped')
                }
                atualizarStatus()


            })
        }
    } else{
        // console.log("erro 2");
    }
    //Limpar o buffer temporário
    limparBufferTemporario()
}

const virarCarta = function(carta) {
    //Verificar se o game esta bloqueado
    if (jogoBloqueado()) return 

    // verificar se a carta em questão ja foi pareado
    if (cartaPareada(carta)) return

    // Verificação se a carta virada anteriormente pode ou não ser virada novamente 
    if (estados.cartasViradas.includes(carta)) return

    // adicionar no final de cartas viradas se tiver espaço
    estados.cartasViradas.push(carta)

    if (estados.cartasViradas.length === 2) {
        estados.bloqueado = true
        estados.tentativas += 1

        setTimeout(()=> {
            conferirJogada()
            estados.bloqueado = false            
        },800)
    }
}

// script para embaralhar as cartas
const embaralharCartas = () => {
    for (let i = estados.cartas.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [estados.cartas[i], estados.cartas[j]] = [estados.cartas[j], estados.cartas[i]]
    }
}

const resetarJogo = () => {
    // Resetando estados dos jogos
    estados.cartas.forEach( carta => {
        carta.pareado = false
    })
    estados.cartasViradas = []
    estados.paresEncontrados = 0
    estados.bloqueado = false
    estados.tentativas = 0

    cartas.forEach(domCarta => {
        domCarta.classList.remove('flipped', 'pareado')
    })

    atualizarStatus()

    // Embaralhar novamente
    embaralharCartas()
    embaralharCartasDom()
}

document.getElementById('resetar').addEventListener('click', resetarJogo)


embaralharCartas()
embaralharCartasDom() 
// ------------------------------------------------ FUNÇÕES BASE (FIM) ----------------------------------------------
