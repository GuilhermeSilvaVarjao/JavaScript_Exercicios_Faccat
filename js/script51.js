alert("Exercicio54Faccat")

let lados = parseInt(prompt("Digite um número de lados"))

let medida = parseInt(prompt("Digite a media do lado"))

if (lados == 3){
    let perimetro = medida * 3
    alert("Triangulo")
    alert("Perímetro:" + perimetro)
}
else if (lados == 4){
    let area = medida * medida
    alert("Quadrado")
    alert("Área :" + area)
}  
else if (lados == 5) {
    alert("Pentagono")
    
}