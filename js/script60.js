alert("Exercicio30Faccat")

let horaMes = parseInt(prompt("Quantas horas foram trabalhadas no mês"))
let salarioHora = parseFloat(prompt("Qual o salario por hora"))

let salarioBase = horaMes * salarioHora

if(horaMes > 40){
    horaExtra = horaMes -40
    valorExtra = horaExtra * salarioHora * 1.5
    salarioFinal = (40*salarioHora) + valorExtra
}
else{
    alert(salarioBase)
}
alert("O salario final é" + salarioFinal)