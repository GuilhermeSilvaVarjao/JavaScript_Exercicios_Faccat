alert("Exercicio21Faccat")

let comprimentoPista = parseInt(prompt("Digite o comprimento da pista"))
let numeroVoltas = parseInt(prompt("Digite o número total de voltas"))
let numeroReabastecimento = parseInt(prompt("Digite o numero de reabastecimento desejado"))
let consumoCombustivel = parseInt(prompt("Digite o consumo de combustivel"))

let comprimentoKm = comprimentoPista /1000

let trechos = numeroReabastecimento + 1

let voltasPorTrecho = numeroVoltas / trechos

let distancia = voltasPorTrecho * comprimentoKm

let litrosMinimo = distancia / consumoCombustivel

alert("O litro mínimo é" + litrosMinimo)