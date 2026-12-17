[hidden] {
    display: none !important;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: "Segoe UI", Arial, sans-serif;
    background: linear-gradient(135deg, #D7C0A8, #E5D3B3);
    background-attachment: fixed;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

main {
    flex: 1;
    padding: 30px 40px;
}

.container {
    max-width: 1200px;
    margin: auto;
}

h1 {
    text-align: center;
    margin-bottom: 40px;
    color: #3b2a1e;
}

a:focus-visible,
button:focus-visible,
input:focus-visible,
textarea:focus-visible {
    outline: 3px solid #c9a97c;
    outline-offset: 2px;
}


.navbar {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    background-color: #2b1810;
    padding: 15px 30px;
}

.nav-logo {
    color: #c9a97c;
    font-size: 22px;
    font-weight: bold;
    text-decoration: none;
}

.nav-links {
    display: flex;
    gap: 30px;
    list-style: none;
}

.nav-links a {
    color: #f0e0c8;
    text-decoration: none;
    font-weight: 600;
    transition: color 0.3s;
}

.nav-links a:hover {
    color: #c9a97c;
}


.categoria {
    margin-bottom: 50px;
}

.categoria h2 {
    margin-bottom: 20px;
    padding-bottom: 8px;
    color: #3b2a1e;
    border-bottom: 2px solid #8b5e3c;
}

.carrossel {
    position: relative;
}

.catalogo {
    display: flex;
    flex-wrap: wrap;
    gap: 25px;
    padding: 15px 5px 25px;
}

.carrossel .catalogo {
    flex-wrap: nowrap;
    overflow-x: auto;
    scroll-behavior: smooth;
    scroll-snap-type: x proximity;
    padding-bottom: 35px;
}

.seta {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 44px;
    height: 44px;
    border: none;
    border-radius: 50%;
    background-color: #5c4033;
    color: #fff;
    font-size: 26px;
    line-height: 1;
    cursor: pointer;
    z-index: 2;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
    transition: background 0.3s;
}

.seta:hover {
    background-color: #3b2a1e;
}

.seta-esq {
    left: -22px;
}

.seta-dire {
    right: -22px;
}

.livro {
    background-color: #fff;
    border-radius: 12px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    display: flex;
    flex-direction: column;
    flex: 0 0 260px;
    max-width: 100%;
    scroll-snap-align: start;
}

.livro:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 25px rgba(0, 0, 0, 0.15);
}

.livro img {
    width: 100%;
    aspect-ratio: 2 / 3;
    object-fit: cover;
}

.livro-info {
    padding: 15px;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-start;
}

.livro-info h3 {
    font-size: 18px;
    color: #333;
    margin-bottom: 6px;
}

.livro-autor {
    font-size: 14px;
    color: #666;
    margin-bottom: 10px;
}

.livro-preco {
    font-size: 20px;
    color: #1e8449;
    font-weight: bold;
    margin-bottom: 10px;
}


.btn {
    display: inline-block;
    padding: 10px 20px;
    border: none;
    border-radius: 6px;
    background-color: #8b5e3c;
    color: #fff;
    font-family: inherit;
    font-size: 15px;
    font-weight: bold;
    text-align: center;
    text-decoration: none;
    cursor: pointer;
    align-self: stretch;
    transition: background 0.3s;
}

.btn:hover {
    background-color: #6f4a2e;
}


footer {
    text-align: center;
    margin-top: 40px;
    padding: 15px 0;
    color: #3b2a1e;
    background: linear-gradient(135deg, #D7C0A8, #E5D3B3);
}


.carrinho {
    background-color: #fff;
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

.carrinho-vazio {
    text-align: center;
    padding: 30px 10px;
}

.carrinho-vazio h2 {
    color: #3b2a1e;
    margin-bottom: 15px;
}

.carrinho-vazio p {
    color: #666;
    margin-bottom: 25px;
}

.total-carrinho {
    border-top: 2px solid #e5d3b3;
    padding-top: 20px;
    margin-top: 25px;
    text-align: right;
}

.total-carrinho h3 {
    color: #1e8449;
    margin-bottom: 15px;
}

.item-carrinho {
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 20px;
    margin-bottom: 20px;
    background-color: #f8f3ed;
    border-radius: 10px;
}

.item-carrinho img {
    width: 100px;
    height: 140px;
    object-fit: cover;
    border-radius: 6px;
}

.item-carrinho > div {
    flex: 1;
}

.item-carrinho h3 {
    color: #3b2a1e;
    margin-bottom: 10px;
}

.item-carrinho p {
    color: #666;
    margin-bottom: 8px;
}

.item-carrinho button {
    margin-top: 8px;
}


.tabela-pedido {
    width: 100%;
    border-collapse: collapse;
}

.tabela-pedido th,
.tabela-pedido td {
    padding: 14px 10px;
    border-bottom: 1px solid #e5d3b3;
    text-align: left;
    color: #444;
}

.tabela-pedido th {
    background-color: #f8f3ed;
    color: #3b2a1e;
}

.tabela-pedido th:not(:first-child),
.tabela-pedido td:not(:first-child) {
    text-align: right;
}

.preco-total {
    margin-top: 20px;
    text-align: right;
    font-size: 22px;
    font-weight: bold;
    color: #1e8449;
}

.acoes {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 12px;
    margin-top: 25px;
}

.btn-voltar {
    background-color: #5c4033;
}

.btn-voltar:hover {
    background-color: #3b2a1e;
}


.contato {
    max-width: 650px;
    margin: auto;
    background-color: #fff;
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

.contato h2 {
    color: #3b2a1e;
    margin-bottom: 15px;
}

.contato p {
    color: #666;
    margin-bottom: 25px;
}

.contato .aviso-sucesso {
    margin: 20px 0 0;
    color: #1e8449;
    font-weight: bold;
}

.form-contato {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.form-contato label {
    color: #3b2a1e;
    font-weight: bold;
}

.form-contato input,
.form-contato textarea {
    padding: 12px;
    border: 1px solid #c9a97c;
    border-radius: 6px;
    font-family: inherit;
    font-size: 15px;
}

.form-contato input:focus,
.form-contato textarea:focus {
    outline: 2px solid #8b5e3c;
}

.form-contato textarea {
    resize: vertical;
}


@media (max-width: 768px) {
    main {
        padding: 20px 16px;
    }

    h1 {
        font-size: 26px;
        margin-bottom: 25px;
    }

    .navbar {
        grid-template-columns: 1fr;
        justify-items: center;
        gap: 10px;
        padding: 15px;
    }

    .nav-links {
        gap: 20px;
    }

    .seta {
        width: 36px;
        height: 36px;
        font-size: 22px;
    }

    .seta-esq {
        left: 0;
    }

    .seta-dire {
        right: 0;
    }

    .contato {
        padding: 20px;
    }
}

@media (max-width: 500px) {
    .item-carrinho {
        flex-direction: column;
        align-items: flex-start;
    }

    .item-carrinho img {
        width: 120px;
        height: 170px;
    }

    .tabela-pedido th,
    .tabela-pedido td {
        padding: 10px 6px;
        font-size: 14px;
    }

    .acoes .btn {
        flex: 1 1 100%;
    }
}
