alert("Exercicio40Faccat")

let time1 = "Brasil"

let time2 = "Alemanha"

let golBrasil = parseInt(prompt("Quantos gols para o Brasil?"))
let golAlemanha = parseInt(prompt("Quantos gols para Alemanha ?"))

if (golBrasil > golAlemanha){
    alert("Brasil Vencedor ")
}
else if (golAlemanha > golBrasil) {
    alert("Alemanha Vencedor")
}
else{
    alert("Empate")
}