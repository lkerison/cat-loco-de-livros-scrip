const CHAVE_CARRINHO = "carrinho";


function lerCarrinho() {
    try {
        const dados = JSON.parse(localStorage.getItem(CHAVE_CARRINHO));
        return Array.isArray(dados) ? dados : [];
    } catch (erro) {
        return [];
    }
}

function salvarCarrinho(carrinho) {
    try {
        localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
    } catch (erro) {
        console.error("Não foi possível salvar o carrinho:", erro);
    }
}

function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function adicionarAoCarrinho(livro) {
    const carrinho = lerCarrinho();
    const existente = carrinho.find(function (item) {
        return item.nome === livro.nome;
    });

    if (existente) {
        existente.quantidade++;
    } else {
        carrinho.push({
            nome: livro.nome,
            preco: livro.preco,
            imagem: livro.imagem,
            quantidade: 1
        });
    }

    salvarCarrinho(carrinho);
}

function removerDoCarrinho(indice) {
    const carrinho = lerCarrinho();
    carrinho.splice(indice, 1);
    salvarCarrinho(carrinho);
    renderizarCarrinho();
}

function confirmarPedido() {
    salvarCarrinho([]);
    document.getElementById("resumo-pedido").hidden = true;
    document.getElementById("pedido-confirmado").hidden = false;
}


function iniciarCatalogo() {
    document.querySelectorAll(".adicionar-carrinho").forEach(function (botao) {
        botao.addEventListener("click", function () {
            adicionarAoCarrinho({
                nome: botao.dataset.nome,
                preco: Number(botao.dataset.preco),
                imagem: botao.dataset.imagem
            });
            alert(botao.dataset.nome + " foi adicionado ao carrinho!");
        });
    });

    document.querySelectorAll(".carrossel").forEach(function (carrossel) {
        const catalogo = carrossel.querySelector(".catalogo");
        const setaEsquerda = carrossel.querySelector(".seta-esq");
        const setaDireita = carrossel.querySelector(".seta-dire");

        function rolar(sentido) {
            catalogo.scrollBy({
                left: sentido * catalogo.clientWidth * 0.8,
                behavior: "smooth"
            });
        }

        if (setaEsquerda) setaEsquerda.addEventListener("click", () => rolar(-1));
        if (setaDireita) setaDireita.addEventListener("click", () => rolar(1));
    });
}


function criarItemCarrinho(livro, indice) {
    const item = document.createElement("div");
    item.className = "item-carrinho";

    const imagem = document.createElement("img");
    imagem.src = livro.imagem;
    imagem.alt = "Capa do livro " + livro.nome;
    imagem.loading = "lazy";

    const informacoes = document.createElement("div");

    const nome = document.createElement("h3");
    nome.textContent = livro.nome;

    const preco = document.createElement("p");
    preco.textContent = "Preço: " + formatarPreco(livro.preco);

    const quantidade = document.createElement("p");
    quantidade.textContent = "Quantidade: " + livro.quantidade;

    const remover = document.createElement("button");
    remover.type = "button";
    remover.className = "btn";
    remover.textContent = "Remover";
    remover.addEventListener("click", function () {
        removerDoCarrinho(indice);
    });

    informacoes.append(nome, preco, quantidade, remover);
    item.append(imagem, informacoes);
    return item;
}

function renderizarCarrinho() {
    const lista = document.getElementById("lista-carrinho");
    const avisoVazio = document.getElementById("carrinho-vazio");
    const resumo = document.getElementById("total-carrinho");
    const valorTotal = document.getElementById("valor-total");

    const carrinho = lerCarrinho();
    lista.innerHTML = "";

    if (carrinho.length === 0) {
        avisoVazio.hidden = false;
        resumo.hidden = true;
        return;
    }

    avisoVazio.hidden = true;
    resumo.hidden = false;

    let total = 0;
    carrinho.forEach(function (livro, indice) {
        total += livro.preco * livro.quantidade;
        lista.appendChild(criarItemCarrinho(livro, indice));
    });

    valorTotal.textContent = formatarPreco(total);
}


function criarCelula(texto) {
    const celula = document.createElement("td");
    celula.textContent = texto;
    return celula;
}

function renderizarPedido() {
    const corpo = document.getElementById("itens-pedido");
    const resumo = document.getElementById("resumo-pedido");
    const avisoVazio = document.getElementById("pedido-vazio");
    const precoTotal = document.getElementById("preco-total");

    const carrinho = lerCarrinho();
    corpo.innerHTML = "";

    if (carrinho.length === 0) {
        resumo.hidden = true;
        avisoVazio.hidden = false;
        return;
    }

    resumo.hidden = false;
    avisoVazio.hidden = true;

    let total = 0;
    carrinho.forEach(function (livro) {
        const subtotal = livro.preco * livro.quantidade;
        total += subtotal;

        const celulaNome = document.createElement("td");
        const negrito = document.createElement("strong");
        negrito.textContent = livro.nome;
        celulaNome.appendChild(negrito);

        const linha = document.createElement("tr");
        linha.append(
            celulaNome,
            criarCelula(formatarPreco(livro.preco)),
            criarCelula(livro.quantidade),
            criarCelula(formatarPreco(subtotal))
        );
        corpo.appendChild(linha);
    });

    precoTotal.textContent = "Total: " + formatarPreco(total);
}

function iniciarPedido() {
    renderizarPedido();
    document.getElementById("confirmar-pedido").addEventListener("click", confirmarPedido);
}


function iniciarContato() {
    const formulario = document.querySelector(".form-contato");
    const aviso = document.getElementById("aviso-contato");
    if (!formulario || !aviso) return;

    formulario.addEventListener("submit", function (evento) {
        // Não há servidor: impede o recarregamento da página e confirma o envio
        evento.preventDefault();
        aviso.textContent = "Mensagem enviada com sucesso! Entraremos em contato em breve.";
        formulario.reset();
    });
}


document.addEventListener("DOMContentLoaded", function () {
    iniciarCatalogo();
    iniciarContato();

    if (document.getElementById("lista-carrinho")) {
        renderizarCarrinho();
    }

    if (document.getElementById("itens-pedido")) {
        iniciarPedido();
    }
});
