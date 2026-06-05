alert("Exercicio43Faccat")

let litros = parseInt(prompt("Qual o número de litros vendidos"))

let tipoCombustivel = parseInt(prompt("Qual o tipo de combustível  1-álcool 2-gasolina"))


if (tipoCombustivel == "1") {
    preco = 2.90

    if (litros <= 20) {
        desconto = 0.03
    } else {
        desconto = 0.05
    }
}else if (tipoCombustivel == "2") {
    preco = 3.30

    if (litros <= 20) {
        desconto = 0.04
    } else {
        desconto = 0.06
    }
}


let valor = litros * preco

let valorFinal = valor - (valor * desconto)

alert("Valor a pagar: R$ " + valorFinal)
