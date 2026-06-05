alert("Exercicio56Faccat")

let numero1 = parseInt(prompt("Digite um número"))

let numero2 = parseInt(prompt("Digite outro número"))

let opcao = parseInt(prompt("Digite a opção 1.Adição, 2.Subtração, 3.Divisão, 4.Multiplicação"))

let soma
let subtracao
let multiplicacao
let divisao


switch (opcao) {
case 1:
    alert("Adição")
    soma = numero1 + numero2
    alert("A soma dos números é" + soma)
    break;
case 2:
    alert("Subtração")
     subtracao = numero1 - numero2
     alert("A subtração dos números é" + subtracao)
    break;
case 3:
    alert("Divisão")
     divisao = numero1 / numero2
     alert("A divisão dos números é" + divisao)
    break;
case 4:
    alert("Multiplicação")
    multiplicacao = numero1* numero2
    alert("A multiplicação dos números é" + multiplicacao)
    break;
}



