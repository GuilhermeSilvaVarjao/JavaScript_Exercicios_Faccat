alert("Exercicio11Faccat")

var totalEleitores = parseInt(prompt("Digite o número total de eleitores de um município"))

var votosBrancos = parseInt(prompt("Digite o número total de eleitores que votaram em branco"))

var votosNulos = parseInt(prompt("Digite o número total de eleitores que votaram em nulo"))

var votosValidos = parseInt(prompt("Digite o número total de eleitores que votaram de forma válida"))

var percentualBrancos = (votosBrancos / totalEleitores * 100)

var percentualNulos = (votosNulos / totalEleitores * 100)

var percentualValidos = (votosValidos / totalEleitores * 100)

alert("A porcentagem de votos brancos é de: " + percentualBrancos + "%")

alert("A porcentagem de votos nulos é de: " + percentualNulos + "%")

alert("A porcentagem de votos válidos é de: " + percentualValidos + "%")