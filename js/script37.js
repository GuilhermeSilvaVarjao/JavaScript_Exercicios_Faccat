alert("Exercicio25Faccat")

let notaAvaliacao1 = parseInt(prompt("Digite a nota da primeira avaliação"))

let notaAvaliacao2 = parseInt(prompt("Digite a nota da segunda avaliação"))

let notaFinal = (notaAvaliacao1 + notaAvaliacao2) /2 

if (notaFinal >= 6){
    alert("Aluno aprovado")
}
else {
    alert("Aluno reprovado")
}