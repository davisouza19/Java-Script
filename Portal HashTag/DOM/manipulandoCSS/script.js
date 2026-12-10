let meuElemento = document.getElementById("meuElemento")
let mostrador = document.querySelector("#mostrador")

function tornarCirculo(){
    meuElemento.classList.add("circle")
    meuElemento.classList.remove("square")
    limparMostrador()
}

function tornarQuadrado(){
    meuElemento.classList.add("square")
    meuElemento.classList.remove("circle")
    limparMostrador()
}

function alternarFormato(){
    meuElemento.classList.toggle("circle")
    meuElemento.classList.toggle("square")
    limparMostrador()
}

function verificarClasse(){
    if(meuElemento.classList.contains("circle")){
        mostrador.innerHTML = "Círculo"
    }else{
        mostrador.innerHTML = "Quadrado"
    }
}

let limparMostrador = () => mostrador.innerHTML = ""