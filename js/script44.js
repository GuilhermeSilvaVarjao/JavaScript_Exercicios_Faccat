alert("Exercicio38Faccat")

let valor1 = parseInt(prompt("Digite o primeiro valor"))
let valor2 = parseInt(prompt("Digite o segundo valor"))
let valor3 = parseInt(prompt("Digite o terceiro valor"))

if (valor1 < valor2 && valor1 < valor3){
    if (valor2 < valor3){
        alert("1, 2, 3")
    }else{
    alert("1, 3, 2")
    }
}else if (valor2 < valor1 && valor2 < valor3){
    if (valor1 < valor3){
        alert("2, 1 , 3")
    }else{
        alert("2, 3, 1")
    }
}else{ 
    if (valor1 < valor2){
        alert("3 , 1 , 2")
    }else{
        alert("3, 2, 1")
    }


    

}

