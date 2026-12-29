//Segundo desafio Lógica de programação DIO, Calculadora de Partidas ranqueadas
let victory = 15
let pointsVictory = 0
for(i = 0; i<victory; i++){
    pointsVictory += 3
}

let defeat = 10
let pointsDefeat = 0
for(i = 0; i<defeat; i++){
    pointsDefeat += 2
}

let saldo = resultadoRanqueada(pointsVictory,pointsDefeat)
let rank = ""

switch(true){
    case (saldo <= 10):
        rank = "Ferro"
        break
    case (saldo >= 11) && (saldo <= 20):
        rank = "Bronze"
        break
    case (saldo >= 21) && (saldo <= 50):
        rank = "Prata"
        break
    case (saldo >= 51) && (saldo <= 80):
        rank = "Ouro"
        break
    case (saldo >= 81) && (saldo <= 90):
        rank = "Diamante"
        break
    case (saldo >= 91) && (saldo <=100):
        rank = "Lendário"
        break
    case (saldo > 100):
        rank = "Imortal"
        break
}
let partidasTotal = victory + defeat
let porcentageWin = (victory/partidasTotal) * 100
console.log(`O herói tem saldo de ${saldo} e está no nível de ${rank} e possui uma taxa de vitória de ${porcentageWin}%`)

function resultadoRanqueada(win, defeat){
    let calculo = win - defeat
    if (calculo < 0){
        calculo = 0
    }
    return calculo
}
