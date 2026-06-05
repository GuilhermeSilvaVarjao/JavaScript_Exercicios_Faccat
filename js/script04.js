alert("Exercicio18Faccat")


let potenciaLampada = parseInt(prompt("Digite a potencia da lampada"))
let largura = parseInt(prompt("Digite o valor da largura "))
let comprimento = parseInt(prompt("Digite o valor do comprimento"))

let area = largura * comprimento

let potenciaNecessaria = area * 18

let quantidadeLampadas = potenciaNecessaria / potenciaLampada

alert("A quantidade de lampadas necessarias é" + quantidadeLampadas)
