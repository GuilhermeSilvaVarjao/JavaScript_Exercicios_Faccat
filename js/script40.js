alert("Exercicio34Faccat")

let quantidadeAtual = parseInt(prompt("Digite a quantidade atual de estoque"))

let quantidadeMaxima = parseInt(prompt("Digite a quantidade maxima de estoque"))

let quantidadeMinima = parseInt(prompt("Digite a quantidade minima de estoque"))

let quantidadeMedia = (quantidadeMaxima + quantidadeMinima) /2

if (quantidadeAtual >= quantidadeMedia){
    alert("Não efetuar compra")
}
else{
    alert("Efetuar compra")
}