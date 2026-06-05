
alert("Exercicio14Faccat")

var salarioSemAjuste = parseFloat(prompt("QUAL SEU SALARIO FIXO MENSAL? "))

var carrosVendidos  = parseInt(prompt("QUANTOS CARROS VOCÊ VENDEU? "))

var comissao = (carrosVendidos * 100)

alert("O VALOR TOTAL DA SUA COMISSÃO É: " + comissao + "R$" )

var totalVendas = parseFloat(prompt("QUAL O VALOR TOTAL DAS SUAS VENDAS? "))

var comissaoTotal = (totalVendas * 0.05)

alert("VALOR TOTAL COM COMISSÃO" + comissaoTotal + "R$")

var salarioReajuste = (salarioSemAjuste + comissao + comissaoTotal)

alert("SEU SALARIO REAJUSTADO É: " + SalarioReajuste + "R$")