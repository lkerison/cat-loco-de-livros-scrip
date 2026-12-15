
// Recupera os livros salvos no carrinho
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

// Seleciona os botões de comprar
const botoesComprar = document.querySelectorAll(".adicionar-carrinho");

// Adiciona os livros ao carrinho
botoesComprar.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const nome = botao.dataset.nome;
        const preco = Number(botao.dataset.preco);
        const imagem = botao.dataset.imagem;

        // Verifica se o livro já está no carrinho
        const livroExistente = carrinho.find(function(livro) {
            return livro.nome === nome;
        });

        if (livroExistente) {
            livroExistente.quantidade++;
        } else {
            carrinho.push({
                nome: nome,
                preco: preco,
                imagem: imagem,
                quantidade: 1
            });
        }

        // Salva os livros no navegador
        localStorage.setItem("carrinho", JSON.stringify(carrinho));

        alert("Livro adicionado ao carrinho!");
    });

});


// Exibe os livros na página do carrinho
const listaCarrinho = document.getElementById("lista-carrinho");

if (listaCarrinho) {

    const carrinhoVazio = document.querySelector(".carrinho-vazio");
    const totalCarrinho = document.querySelector(".total-carrinho h3");

    function mostrarCarrinho() {

        listaCarrinho.innerHTML = "";

        let total = 0;

        if (carrinho.length === 0) {
            carrinhoVazio.style.display = "block";
            totalCarrinho.textContent = "Total: R$ 0,00";
            return;
        }

        carrinhoVazio.style.display = "none";

        carrinho.forEach(function(livro, indice) {

            total += livro.preco * livro.quantidade;

            const item = document.createElement("div");
            item.classList.add("item-carrinho");

            const imagem = document.createElement("img");
            imagem.src = livro.imagem;
            imagem.alt = "Capa do livro " + livro.nome;

            const informacoes = document.createElement("div");

            const nome = document.createElement("h3");
            nome.textContent = livro.nome;

            const preco = document.createElement("p");
            preco.textContent = "Preço: " +
                livro.preco.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL"
                });

            const quantidade = document.createElement("p");
            quantidade.textContent = "Quantidade: " + livro.quantidade;

            const remover = document.createElement("button");
            remover.textContent = "Remover";
            remover.classList.add("btn");

            remover.addEventListener("click", function() {

                carrinho.splice(indice, 1);

                localStorage.setItem(
                    "carrinho",
                    JSON.stringify(carrinho)
                );

                mostrarCarrinho();
            });

            informacoes.appendChild(nome);
            informacoes.appendChild(preco);
            informacoes.appendChild(quantidade);
            informacoes.appendChild(remover);

            item.appendChild(imagem);
            item.appendChild(informacoes);

            listaCarrinho.appendChild(item);

        });

        totalCarrinho.textContent = "Total: " +
            total.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            });
    }

    mostrarCarrinho();
}
