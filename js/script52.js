alert("Exercicio54Faccat")

let numeroLados = parseFloat(prompt("Digite o número de lados do polígono 3, 4 ou 5"))

let medidaLados = parseFloat(prompt("Digite o número da medida do lado em centimetros"))

let triangulo = numeroLados + medidaLados

let quadrado = 4 * numeroLados

let pentagono = 5 * numeroLados

if (numeroLados = 3){
    alert("Triângulo")
    alert("O perimetro é" + triangulo)
}
if (numeroLados = 4 ){
    alert("Quadrado")
    alert("O perimetro é " + quadrado)
}
if (numeroLados = 5){
    alert("Pentágono")
    alert("O perimetro é " + pentagono)
}

