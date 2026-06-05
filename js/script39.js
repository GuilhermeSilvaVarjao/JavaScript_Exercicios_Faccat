alert("Exercicio33Faccat")

let numeroConta = parseInt(prompt("Digite o numero da sua conta"))

let saldoConta = parseFloat(prompt("Digite o saldo da sua conta"))

let debitoConta = parseFloat(prompt("Digite o valor em debito"))

let creditoConta = parseFloat(prompt("Digite o valor em credito"))

let saldoAtual = (saldoConta - debitoConta + creditoConta)

if (saldoAtual >= 0 ){
    alert("Saldo Positivo")
}
else{
    alert("Saldo Negativo")
}