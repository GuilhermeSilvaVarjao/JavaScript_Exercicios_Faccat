alert("Exercicio20Faccat")

let kmInicial = parseInt(prompt("Digite o odometro em km no inicio do dia "))
let kmFinal = parseInt(prompt("Digite o odometro em km no final do dia "))
let litrosCombustivel = parseInt(prompt("Qual o numero de litros de combustivel gasto"))
let valorRecebido = parseInt(prompt("Valor total recebidos dos passageiros"))



let distancia = kmFinal - kmInicial

let consumoMedio = distancia/litrosCombustivel

let custoCombustivel = litrosCombustivel * 2.90

let lucroLiquido = valorRecebido - custoCombustivel

alert("O custo medio do consumo do lucro líquido é" + lucroLiquido)

alert("O consumo de Km/L é" + custoCombustivel)

