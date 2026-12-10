let lista = document.getElementById("list")

function adicionarItem(){
    let listIten = document.createElement("li")
    listIten.innerText = "item " + (lista.children.length + 1)

    lista.appendChild(listIten)
}

function removerItem(){
    let ultimoItem = lista.lastElementChild
    lista.removeChild(ultimoItem)
}