alert("Exercicio43Faccat")

let tipo = prompt("A-Álcool G-Gasolina")

let litros = parseFloat(prompt("Digite o valor de litros"))


let preco

let desconto

tipo = tipo.toUpperCase()

if (tipo == "a") {
    alert("Você selecionou àlcool")
}
else if (tipo == "g") {
    alert("Você selecionou gasolina")
}

if (tipo == "A"){
    preco = 2.90
}
  if(litros <= 20){
        desconto = 3 /100
    }else {
        desconto = 5 /100
    }


if (tipo == "G"){
    preco = 3.30

  if (litros <= 20){
        desconto = 4 /100
    }else{
        desconto = 6 /100
    }
}

let valor = (litros * preco)

let valorDesconto = (valor * desconto)

let total = (valor - valorDesconto)

alert("O valor total final é:" + total)