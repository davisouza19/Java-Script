function CriarElemento(){
    let ul = document.querySelector('#lista')
    let novaLi = document.createElement('li')
    let novoIput = document.createElement("input")

    novaLi.appendChild(novoIput)
    ul.appendChild(novaLi) //adiciona um filho na lista 
}