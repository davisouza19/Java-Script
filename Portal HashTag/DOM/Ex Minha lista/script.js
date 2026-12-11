
function AddButton(){
    let input = document.getElementById("tasksInput")
    let tarefa = input.value
    if(tarefa === ""){
        window.alert("Digite uma tarefa para prosseguir")
    }else{
        let listIten = document.createElement("li")
        let lista = document.getElementById("lista")
        let Remove = document.createElement("button")
        Remove.addEventListener("click", RemoveButton)
        Remove.id = "Btnremover"
        Remove.innerHTML = "X"

        lista.appendChild(listIten)
        listIten.appendChild(Remove)
        listIten.appendChild(document.createTextNode(tarefa))
        input.value = ""
        input.focus()
    }
}

function RemoveButton(event){
    let botao = event.currentTarget
    let tarefa = botao.parentElement
    tarefa.remove()
}