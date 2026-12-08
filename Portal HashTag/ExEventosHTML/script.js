function mouse(elemento, cor){
    elemento.style.color = cor
}

function clicou(){
    window.alert("O botão foi clicado")
}

function foco(){
    let campo = document.getElementById("inputbox")
    campo.value = "focado"
}