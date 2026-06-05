alert("Exercicio12Faccat")

var salarioMensal = parseFloat(prompt("Digite o valor do seu salário mensal: "))

var percentualReajuste = parseFloat(prompt("Digite o valor do percentual de reajuste: "))

var reajusteReal = (percentualReajuste * salarioMensal / 100)

alert("O valor do novo reajuste é : R$ " + reajusteReal)

var novoSalario = (reajusteReal + salarioMensal)

alert("O valor do novo salário é : R$ " + novoSalario)