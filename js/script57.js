alert("Exercicio19Faccat")

let comprimentoCozinha = parseFloat(prompt("Digite o comprimento "))
let larguraCozinha = parseFloat(prompt("Digite a largura"))
let alturaCozinha = parseFloat(prompt("Digite a altura"))

let areaParedes = 2 * (comprimentoCozinha * alturaCozinha) + 2 * (larguraCozinha * alturaCozinha)

let caixas = areaParedes / 1.5

alert("Quantidade de caixas necessárias é" + caixas)