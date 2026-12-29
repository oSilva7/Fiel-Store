
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

// Menu para celular
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    const isOpen = navLinks.classList.contains('active');

    menuToggle.setAttribute('aria-expanded', isOpen);
    menuToggle.textContent = isOpen ? '✕' : '☰';
});

// Fecha o menu ao clicar em um link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.textContent = '☰';
    });
});

// Ano automático no rodapé
document.getElementById('year').textContent =
    new Date().getFullYear();

// Produtos da loja
const produtos = [
    {
        id: 1,
        nome: 'Camisa Corinthians Retrô',
        preco: 149.90
    },
    {
        id: 2,
        nome: 'Camisa Corinthians 2025',
        preco: 199.90
    },
    {
        id: 3,
        nome: 'Jaqueta Corinthians',
        preco: 299.90
    }
];

// Carrinho
let carrinho = [];

const botoesAdicionar = document.querySelectorAll('.adicionar-carrinho');

const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const cartTotalItems = document.getElementById('cart-total-items');

// Formata os preços em reais
function formatarPreco(valor) {
    return valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

// Adiciona produto ao carrinho
function adicionarProduto(id) {
    const produto = produtos.find(item => item.id === id);

    const produtoExistente = carrinho.find(item => item.id === id);

    if (produtoExistente) {
        produtoExistente.quantidade++;
    } else {
        carrinho.push({
            ...produto,
            quantidade: 1
        });
    }

    atualizarCarrinho();
}

// Atualiza a sacola na tela
function atualizarCarrinho() {
    cartItems.innerHTML = '';

    let total = 0;
    let quantidadeTotal = 0;

    if (carrinho.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Sua sacola ainda está vazia.</p>';
    }

    carrinho.forEach(produto => {
        const subtotal = produto.preco * produto.quantidade;

        total += subtotal;
        quantidadeTotal += produto.quantidade;

        const item = document.createElement('div');
        item.classList.add('cart-item');

        item.innerHTML = `
            <div class="cart-item-info">
                <strong>${produto.nome}</strong>
                <span>${formatarPreco(produto.preco)} cada</span>
            </div>

            <div class="cart-item-actions">
                <button class="quantity-button"
                    onclick="alterarQuantidade(${produto.id}, -1)">−</button>

                <span>${produto.quantidade}</span>

                <button class="quantity-button"
                    onclick="alterarQuantidade(${produto.id}, 1)">+</button>

                <button class="remove-button"
                    onclick="removerProduto(${produto.id})">Remover</button>
            </div>
        `;

        cartItems.appendChild(item);
    });

    cartCount.textContent = quantidadeTotal;
    cartTotalItems.textContent =
        `${quantidadeTotal} ${quantidadeTotal === 1 ? 'item' : 'itens'}`;

    cartTotal.textContent = formatarPreco(total);
}

// Altera a quantidade de um produto
function alterarQuantidade(id, quantidade) {
    const produto = carrinho.find(item => item.id === id);

    if (!produto) return;

    produto.quantidade += quantidade;

    if (produto.quantidade <= 0) {
        removerProduto(id);
        return;
    }

    atualizarCarrinho();
}

// Remove um produto
function removerProduto(id) {
    carrinho = carrinho.filter(item => item.id !== id);

    atualizarCarrinho();
}

// Eventos dos botões de adicionar
botoesAdicionar.forEach(botao => {
    botao.addEventListener('click', () => {
        const id = Number(botao.dataset.id);

        adicionarProduto(id);

        const textoOriginal = botao.textContent;
        botao.textContent = 'Adicionado ✓';

        setTimeout(() => {
            botao.textContent = textoOriginal;
        }, 1000);
    });
});

// Finalização demonstrativa
document.getElementById('checkout-button').addEventListener('click', () => {
    if (carrinho.length === 0) {
        alert('Sua sacola está vazia!');
        return;
    }

    let mensagem = 'Olá! Gostaria de fazer um pedido:\n\n';

    carrinho.forEach(produto => {
        mensagem += `${produto.quantidade}x ${produto.nome}\n`;
    });

    mensagem += `\nTotal: ${cartTotal.textContent}`;

    const telefone = '5516991490045'; // Substitua pelo número desejado

    const link = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

    window.open(link, '_blank');
});

// Inicia o carrinho
atualizarCarrinho();
