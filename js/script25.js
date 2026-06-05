alert("Exercicio53Faccat")


var numero = parseInt(prompt("Digite um número positivo "))

var numero1 = parseInt(prompt("Digite outro número "))

var divisao = (numero / numero1)


let restoDaDivisao = numero % numero1

if (restoDaDivisao == 0){
    alert("Par")
}else if (restoDaDivisao == 1){
    alert("Ímpar")
}


alert("O resultado da divisão é " + divisao)
// alert("A parte interia da divisão é: " + divisaoInteira)
alert("O restante da divisão é: " + restoDaDivisao)