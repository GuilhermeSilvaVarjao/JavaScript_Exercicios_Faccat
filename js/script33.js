let larguraComodo = parseFloat(prompt("Qual o valor da largura"))

let comprimentoComodo = parseFloat(prompt("Qual o valor do comprimento"))

let potenciaLampada= parseFloat(prompt("Digite a potencia da lampada"))

let area = larguraComodo * comprimentoComodo

alert("A dimensão do seu comodo é" + area )

let potenciaTotal = area * 18

alert("Sua potencia total é " + potenciaTotal)

let quantidade = potenciaTotal / potenciaLampada

alert("A quantidade de lampadas é" + quantidade)