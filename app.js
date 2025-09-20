//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
// 1. Variável do tipo array para armazenar os nomes
let nomes_amigos = [];

// 2. Função para adicionar um amigo à lista
function adicionarAmigo() {
    const campoNome = document.getElementById('amigo');
    const nome = campoNome.value.trim();

    if (nome === '') {
        alert("Por favor, insira um nome.");
        return;
    }
    if (nomes_amigos.includes(nome)) {
        alert("Este nome já foi adicionado.");
        return;
    }
    nomes_amigos.push(nome);
    campoNome.value = '';
    atualizarListaAmigos();
}

// 3. Função para exibir os amigos na página HTML
function atualizarListaAmigos() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = "";
    nomes_amigos.forEach((amigo, idx) => {
        lista.innerHTML += `<li>${amigo} <button onclick="removerAmigo(${idx})" title="Remover">&times;</button></li>`;
    });
}

function removerAmigo(index) {
    nomes_amigos.splice(index, 1);
    atualizarListaAmigos();
}

// 4. NOVA FUNÇÃO: Sortear um amigo
function sortearAmigo() {
    if (nomes_amigos.length === 0) {
        alert("Você precisa adicionar pelo menos um amigo para sortear!");
        return;
    }
    const indiceAleatorio = Math.floor(Math.random() * nomes_amigos.length);
    const amigoSorteado = nomes_amigos[indiceAleatorio];
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `<li>O amigo sorteado foi: <strong>${amigoSorteado}</strong></li>`;
}