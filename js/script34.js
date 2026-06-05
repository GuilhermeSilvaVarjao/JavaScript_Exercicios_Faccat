let comprimentoCozinha = parseInt(prompt("Qual o comprimente da cozinha"))

let larguraCozinha = parseInt(prompt("Qual a largura da cozinha"))

let alturaCozinha = parseInt(prompt("Qual a altura da cozinha"))

let areaTotal = 2*(comprimentoCozinha * alturaCozinha) + 2*(larguraCozinha * alturaCozinha)

let quantidadeCaixas = areaTotal / 1.5

alert("A quantidade de caixas de azulejos é " + quantidadeCaixas)