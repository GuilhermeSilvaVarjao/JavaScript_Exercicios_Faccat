alert("Exercicio37Faccat")

let valor1 = parseInt(prompt("Digite um valor"))
let valor2 = parseInt(prompt("Digite outro valor"))
let valor3 = parseInt(prompt("Digite outro valor"))

let soma

if (valor1 < valor2 && valor1 < valor3){
    soma = valor2 + valor3
}
else if (valor2 < valor1 && valor2 < valor3) {
   soma = valor1 + valor3
}
else{
   soma = valor1 + valor2
}
alert("Soma dos dois maiores:" + soma)

