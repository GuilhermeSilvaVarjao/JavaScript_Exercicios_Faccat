alert("Exercicio29Faccat")

let inicioXadrez = parseInt(prompt("Digite o inicio do jogo de xadrez"))
let fimXadrez = parseInt(prompt("Digite o fim do jogo de xadrez"))

let duracaoJogo

if (fimXadrez > inicioXadrez){
    duracaoJogo = fimXadrez - inicioXadrez
}
else{
   duracaoJogo = (24 - inicioXadrez) + fimXadrez
}
alert("A duração do jogo foi de " + duracaoJogo + " horas ")