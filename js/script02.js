

let custoFabrica = parseFloat(prompt("Digite o valor de fabrica"))

let valorDistribuidora = (custoFabrica * 0.28)

let valorImposto = (custoFabrica * 0.45)

let custoFinal = custoFabrica + valorDistribuidora + valorImposto

alert("O custo final do seu carro é:" + custoFinal)