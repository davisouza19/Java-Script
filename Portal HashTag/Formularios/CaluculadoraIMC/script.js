let formulario = document.getElementById("formulario")
formulario.addEventListener("submit", calcular)

function calcular(event){
    event.preventDefault()
    const nome = document.getElementById("nome").value
    const peso = Number(document.getElementById("peso").value)
    const altura = Number(document.getElementById("altura").value)
    const output = document.getElementById("output")

    output.classList.remove(
        "output-verde",
        "output-amarelo",
        "output-vermelho",
        "output-laranja"
    )

    let imc = peso / (altura * altura)
imc = imc.toFixed(2)
if(nome === "" || peso <= 0 || altura <= 0){
   window.alert("preencha todos os dados")
}else{ 
    let dados = new FormData(formulario)
     for(let [chave, valor] of dados.entries()){
            console.log(chave + ":" + valor)
    }

    if(imc < 18.5){
        output.classList.add("output-amarelo")
        output.innerHTML = `${nome}, seu IMC é: ${imc} <br>Você está abaixo do peso!`
    }else if(imc < 24.9){
        output.classList.add("output-verde")
        output.innerHTML = `${nome}, seu IMC é: ${imc} <br>Você está com o peso normal!`
    }else if(imc < 29.9){
        output.classList.add("output-vermelho")
        output.innerHTML = `${nome}, seu IMC é: ${imc} <br>Você está acima do peso!`
    }else{
        output.classList.add("output-laranja")
        output.innerHTML = `${nome}, seu IMC é: ${imc} <br>Você está obeso`
    }
}
}