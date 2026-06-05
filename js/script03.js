let salarioSemAjuste = parseFloat(prompt("Qual seu salario fixo mensal?"))

let carrosVendidos = parseFloat(prompt("Quantos carros você vendeu?"))

let comissao = carrosVendidos * 100

let totalVendas = parseFloat(prompt("Qual o valor total das duas vendas?"))

let comissaoTotalValor = totalVendas * 0.05

let salarioReajustado = salarioSemAjuste + comissao + comissaoTotalValor 

alert("Seu salario reajustado é " + salarioReajustado)