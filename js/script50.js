alert("Exercicio44Faccat")

let homem1 = parseInt(prompt("Qual a idade do primeiro homem"))
let homem2 = parseInt(prompt("Qual a idade do segundo homem")
)
let mulher1 = parseInt(prompt("Qual a idade da primeira mulher"))
let mulher2 = parseInt(prompt("Qual a idade da segunda mulher"))

let homemMaisVelho
let homemMaisNovo

let mulherMaisVelha
let mulherMaisNova

//homens
if (homem1 > homem2) {
    homemMaisVelho = homem1
    homemMaisNovo = homem2
} else {
    homemMaisVelho = homem2
    homemMaisNovo = homem1
}

//mulheres
if (mulher1 > mulher2) {
    mulherMaisVelha = mulher1
    mulherMaisNova = mulher2
} else {
    mulherMaisVelha = mulher2
    mulherMaisNova = mulher1
}

let somaIdades = homemMaisVelho + mulherMaisNova

let multiplicacaoIdades = homemMaisNovo * mulherMaisVelha

alert("A soma das idades são:" + somaIdades)
alert("A multiplicação das idades são: " + multiplicacaoIdades)


