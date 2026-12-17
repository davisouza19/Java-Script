document.addEventListener("DOMContentLoaded", function(){
    let formulario = document.getElementById("formulario")
    formulario.addEventListener("submit", function(event){
        LimparMensagemErro() 

        if(!validarCamposObrigatorios()){
            event.preventDefault() //impede que o formulário seja enviado se houver erros
        }

        if(!compararSenhas()){
            event.preventDefault()
        }
    })
    
    function validarCamposObrigatorios(){
        let camposObrigatorios = document.querySelectorAll(".obrigatorio")
        let campoPreenchido = true

        for(let i = 0; camposObrigatorios.length > i; i++){
            let campo = camposObrigatorios[i]

            if(campo.value === "" || campo.value === null){
                exibirErro(campo, "O campo é obrigatório")
                campoPreenchido = false
            }
        }
        return campoPreenchido
    }

    function compararSenhas(){
        const senha = document.getElementById("senha")
        const confirmarSenha = document.getElementById("ConfirmarSenha")
        if(senha.value !== confirmarSenha.value){
            exibirErro(confirmarSenha, "As senhas precisam ser iguais")
            return false 
        }
        return true
        
    }

    function exibirErro(elemento, mensagem){
        let mensagemErro = elemento.parentElement.querySelector(".error-message")
        mensagemErro.textContent = mensagem
        mensagemErro.style.display = "inline-block"
    }

    function LimparMensagemErro(){
        let mensagemErro = document.querySelectorAll(".error-message")
        for(let c = 0; c < mensagemErro.length; c++){
            mensagemErro[c].textContent = ""
            
        }
    }
})