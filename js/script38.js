alert("Exercicio32Faccat")

let salarioFixo = parseFloat(prompt("Digite seu salario fixo"))

let valorVendas = parseFloat(prompt("Digite o valor das vendas"))

if (valorVendas <= 1500){
    comissao = valorVendas * 0.03
}
else{
    comissao = (1500 * 0.03) + (valorVendas - 1500) * 0.05
}
let salarioTotal = salarioFixo + comissao

alert("O salario total é " + salarioTotal)