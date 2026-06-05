alert("Exercicio39Faccat")

let  valorA = parseFloat(prompt("Digite o primeiro valor"))

let valorB = parseFloat(prompt("Digite o segunda valor"))

let valorC = parseFloat(prompt("Digite o terceiro valor"))

if (valorA < valorB + valorC && valorB < valorA + valorC && valorC < valorA + valorB){
     alert("Forma um triangulo")
}
else{
    alert("Não forma triangulo")
}
