let caixaEntrada = document.getElementById("amigo");
let listaAmigos = document.getElementById("listaAmigos");
let resultado = document.getElementById("resultado");

let arrayAmigos = [];
let indexEscolhidos = [];




function adicionarAmigo(){
    let amigo = caixaEntrada.value;

    if(amigo == ''){
        alert("Erro! Insira um nome válido na caixa de entrada.");
        return;
    }

    arrayAmigos.push(amigo);

    listaAmigos.innerHTML +=`
    <li>${amigo}</li>
    `;
    caixaEntrada.value='';
  
}

function sortearAmigo(){

    let indexSelecionado = sortearIndex();
    if(indexEscolhidos.includes(indexSelecionado)){
        while (indexEscolhidos.includes(indexSelecionado)) {
            indexSelecionado = sortearIndex();
        }

    }
    let numeroDeParticipantes = arrayAmigos.length;

    if(indexEscolhidos.length == numeroDeParticipantes){
        resultado.innerHTML = `<li>Todos os participantes já foram sorteados, clique em sortear amigo para reiniciar</li>`;
        indexEscolhidos = [];
        return;
    }

    let amigoEscolhido = arrayAmigos[indexSelecionado];
    resultado.innerHTML = `<li>O amigo secreto sorteado é ${amigoEscolhido}!</li>`;
    indexEscolhidos.push(indexSelecionado);
}

function sortearIndex(){
    let numeroDeParticipantes = arrayAmigos.length;
    let index = parseInt((Math.random() * numeroDeParticipantes));
    return index;
}