document.addEventListener("DOMContentLoaded", function(){
    let formulario = document.getElementById("cadastro")
    formulario.addEventListener("submit", function(event){
        event.preventDefault() //Impede a página de recarregar
        
        let dados = new FormData(formulario)
        for(let [chave, valor] of dados.entries()){
            console.log(chave + ":" + valor)
        }
    })
})

/* 
 for...of: percorre os elementos de algo iterável, como arrays e os pares retornados por entries().

Diferença:
- for...in → percorre as chaves ou índices.
- for...of → percorre os valores de um iterável.

No FormData, cada item é um par ['nome', 'Davi'], e o [chave, valor] abre esse par em duas variáveis.
*/